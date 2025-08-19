import mongoose from "mongoose";
import { Subscription } from "../models/subscription.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


const toggleSubscription = asyncHandler(async(req, res) => {
    const subscriber_id = req.user?._id
    const {channel_id} = req.params

    if (subscriber_id === channel_id) {
        new ApiError(401, "You cannot subscribe your own channel")
    }

    const existingSubscribtion = await Subscription.findOne({
        subscriber: subscriber_id,
        channel: channel_id
    });

    try {
        if (existingSubscribtion) {
            await Subscription.deleteOne({_id: existingSubscribtion._id})
            const [{ count = 0 } = {}] = await Subscription.aggregate([
                    { $match: { channel: new mongoose.Types.ObjectId(channel_id) } },
                    { $count: "count" }
                ]);
            
            return res.status(200).json(new ApiResponse(
                200, {
                    isSubscribed: false,
                    count: count
                },
                "channel Unsubscribed Successfully"
            ))
        }else{
            await Subscription.create({
                    subscriber: subscriber_id,
                    channel: channel_id,
                });
    
                // Count subscribers after addition
                const [{ count = 0 } = {}] = await Subscription.aggregate([
                    { $match: { channel: new mongoose.Types.ObjectId(channel_id) } },
                    { $count: "count" }
                ]);
                return res.status(200).json(new ApiResponse(
                    200, {
                        isSubscribed: true,
                        count: count
                    },
                    "Subscribed Successfully"
    
                ))
        }
    } catch (error) {
        throw new ApiError(402, "Something got Wrong in toggle subscription" + error)
    }
})

const getAllSubscribedChannels = asyncHandler(async(req, res) =>{
    const {subscriber_id} = req.params;

        if (!subscriber_id) {
        throw new ApiError(403, "User Id not found for finding subscribed Channels")
    }

    try {
        const subscribingTo = await Subscription.find({subscriber: subscriber_id}).populate("channel");
    
        return res.status(200)
        .json( new ApiResponse(
            200, subscribingTo, "user subscribed channels fetched successfully!!" 
        ))
    } catch (error) {
        throw new ApiError(404, "Error while fetching user subscribed channels")
    }

})

const getUserChannelSubscribers = asyncHandler(async(req, res) => {
    const {channel_id} = req.params;

    if (!channel_id) {
        throw new ApiError(403, "channel Id not found")
    }

    try {
        const userSubscribers = await Subscription.find({channel : channel_id}).populate("subscriber")
    
        return res.status(200)
        .json(new ApiResponse(
            200, userSubscribers, "user channel subscribers fetched successfully!!"
        ))
    } catch (error) {
        throw new ApiError(404, "Some error caused while fetching subscribers")
    }
})

export {
    toggleSubscription,
    getAllSubscribedChannels,
    getUserChannelSubscribers
}