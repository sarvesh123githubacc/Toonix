import { asyncHandler } from "../utils/asyncHandler.js";
import {Comment} from "../models/comment.model.js"
import {User} from "../models/user.model.js"
import {ApiError} from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose from "mongoose";

const addComment = asyncHandler(async(req, res) =>{
    const {content} = req.body;
    const owner_id = req.user._id;
    const {video_id} = req.params;

    if (!content || !owner_id || !video_id) {
        throw new ApiError(403, "content or ownerId or video_id not found")
    }

    try {
        const owner = await User.findById(owner_id);
        
    
        const comment = await Comment.create({
            content: content,
            video: video_id,
            owner: {
                username: owner.username,
                _id: owner._id,
                avatar: owner.avatar
            }
        })

        const createdComment = await Comment.findById(comment._id)
    
        return res.status(200)
        .json(new ApiResponse(
            200, createdComment, "Comment added Successfully!!"
        ))
    } catch (error) {
        throw new ApiError(400, "Something went wrong while posting a comment")
    }

})

const updateComment = asyncHandler(async(req, res) => {
    const {newComment} = req.body;
    const {comment_id} = req.params;

    if (!comment_id) {
        throw new ApiError(403, "comment not found")
        
    }

    try {
        const comment = await Comment.findByIdAndUpdate(
            comment_id,
            {
                $set: {
                    content: newComment
                }
            },
            {new: true}
        )
    
        return res.status(200)
        .json(new ApiResponse(
            200, comment, "Comment updated Successfully!!"
        ))
    } catch (error) {
        throw new ApiError(400, "Something went wrong while updating the comment")
    }

    
})

const deleteComment = asyncHandler(async(req, res) => {
    const {comment_id} = req.params;
    const user_id = req.user._id;

    if (!comment_id || !user_id) {
        throw new ApiError(403, "Couldn't get comment id or user id")
    }

    const comment = await Comment.findById(comment_id)

    if (!comment) {
        throw new ApiError(403, "comment not found")
    }

    if (user_id.toString() != comment.owner._id.toString()) {
        throw new ApiError(402, "You don't have the permissions to delete this comment")
    }

    await Comment.findByIdAndDelete(comment_id)

    return res.status(200)
    .json(new ApiResponse(
        200, {}, "Comment deleted Successfully"
    ))
})

const getAllComments = asyncHandler(async(req, res) => {
    const {video_id} = req.params;
    const {page = 1, limit = 10} = req.query;

    if (!video_id) {
        throw new ApiError(403, "Error in getting video")
    }

    try {
        const aggregate = Comment.aggregate([
            {$match: {
                video: new mongoose.Types.ObjectId(video_id)
            }}
        ])
    
        const options = {
            page: parseInt(page),
            limit: parseInt(limit)
        }
    
        const result = await Comment.aggregatePaginate(aggregate, options);
    
        return res.status(200)
        .json(new ApiResponse(
            200, result, "All comments fetched Successfully!!"
        ))
    } catch (error) {
        throw new ApiError(400, "something went wrong while fetching the comments" + error);
    }
})

export {
    addComment,
    updateComment,
    deleteComment,
    getAllComments
}