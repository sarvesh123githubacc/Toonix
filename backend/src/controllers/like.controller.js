import { asyncHandler } from "../utils/asyncHandler.js";
import { Like } from "../models/like.model.js"
import mongoose from "mongoose";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

const toggleVideoLike = asyncHandler(async (req, res) => {
    const { video_id } = req.params;
    const user_id = req.user._id;

     if (!video_id || !user_id) {
        throw new ApiError(403, "Couldn't get video id or user id")
    }
try {
    const existingLike = await Like.findOne({
        likedBy: user_id,
        video: video_id
    })

    
        if (existingLike) {
            await Like.deleteOne({ _id: existingLike._id })
            const [{ count = 0 } = {}] = await Like.aggregate([
                {
                    $match: {
                        video: new mongoose.Types.ObjectId(video_id)
                    }
                },
                {
                    $count: "count"
                }
            ]);
    
            return res.status(200).json(new ApiResponse(
                200, {
                isLikedVideo: false,
                count: count
            },
                "Video disliked Successfully"
            ))
        }else{
            await Like.create({
                likedBy: user_id,
                video: video_id
            });
    
            const [{ count = 0 } = {}] = await Like.aggregate([
                { $match: { video: new mongoose.Types.ObjectId(video_id) } },
                { $count: "count" }
            ]);
             return res.status(200).json(new ApiResponse(
                200, {
                isLikedVideo: true,
                count: count
            },
                "Video liked Successfully"
            ))
        }
    } catch (error) {
        throw new ApiError(400, "Something went wrong while toggling like for this video")
    }

})

const getVideoLikers = asyncHandler(async(req, res) => {
    const {video_id} = req.params;
    const videos = await Like.find({
        video: video_id
    })

    if (!videos) {
        throw new ApiError(404, "This video is not liked by anyone")
    }
    return res.json(new ApiResponse(
        200, videos, "Likes fetched on this video"
    ))

})

export {
    toggleVideoLike,
    getVideoLikers
}