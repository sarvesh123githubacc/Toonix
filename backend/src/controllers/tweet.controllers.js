import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {User} from "../models/user.model.js";
import {Tweet} from "../models/tweet.model.js"
import {ApiResponse} from "../utils/ApiResponse.js";
import { Subscription } from "../models/subscription.model.js";


const createTweet = asyncHandler(async(req, res) => {
    const {tweet_content} = req.body;
    const owner_id = req.user?._id;

    if (!tweet_content) {
        throw new ApiError(403, "Enter some content to tweet")
    }

    if (!owner_id) {
        throw new ApiError(403, "User Id not found")
    }

    try {
        const owner = await User.findById(owner_id);
    
        const tweeet = await Tweet.create({
            content: tweet_content,
            owner: {
                _id: owner._id,
                username: owner.username,
                fullName: owner.fullName,
                avatar: owner.avatar
            }
        }) 
    
        const createdTweet = await Tweet.findById(tweeet._id);
    
        return res
        .status(200)
        .json(new ApiResponse(
            200, createdTweet, "Tweet created Successfully!!"
        ))
    } catch (error) {
        throw new ApiError(400, "Something went wrong while creating a tweet")
    }

})

const updateTweet = asyncHandler(async(req, res) =>{
    const {tweet_id} = req.params;
    const {updatedTweetContent} = req.body;
    const user_id = req.user?._id;

    if (!tweet_id) {
        throw new ApiError(403, "Tweet Id not found")
    }

    if (!user_id) {
        throw new ApiError(403, "User Id not found")
    }

    const tweet = await Tweet.findById(tweet_id)

    if (user_id != tweet.owner._id) {
        throw new ApiError(402, "You dont have the permissions to update this tweet")
    }

    const updatedTweet = await Tweet.findByIdAndUpdate(
        tweet_id,
        {
            $set: {
                content: updatedTweetContent
            }
        },
        {new: true}
    )

    return res
    .status(200)
    .json(new ApiResponse(
        200, updatedTweet, "Tweet updated Successfully!!"
    ))

})

const deleteTweet = asyncHandler(async(req, res) => {
    const {tweet_id} = req.params;
    const user_id = req.user?._id;

    if (!tweet_id) {
        throw new ApiError(403, "Tweet Id not found")
    }

    if (!user_id) {
        throw new ApiError(403, "User Id not found")
    }

    const tweet = await Tweet.findById(tweet_id)

    if (user_id != tweet.owner._id) {
        throw new ApiError(402, "You dont have the permissions to delete this tweet")
    }

    await Tweet.findByIdAndDelete(tweet_id)

    return res
    .status(200)
    .json(new ApiResponse(
        200, {}, "Tweet deleted Successfully!!"
    ))
})

const getUserTweets = asyncHandler(async(req, res) => {
    const {user_id} = req.params;

    if (!user_id) {
        throw new ApiError(403, "user Id not found")
    }
    const tweets = await Tweet.find({'owner._id' : user_id}).sort({createdAt: -1});

    return res.status(200)
    .json(new ApiResponse(
        200, tweets, "User tweets fetched Successfully!!"
    ))

})

const getTweetsOfSubscribedChannels = asyncHandler(async(req, res) =>{
    const user_id = req.user?._id
    const tweets = await Tweet.find()
    if (!tweets) {
        throw new ApiError(403, "Tweets not found")
    }
    return res.status(201).json(new ApiResponse(
        201,
        tweets,
        "Tweets fetched Successfully!!"
    ))
})

export {
    createTweet,
    updateTweet,
    deleteTweet,
    getUserTweets,
    getTweetsOfSubscribedChannels
}