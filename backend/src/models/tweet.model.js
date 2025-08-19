import mongoose, { Schema } from "mongoose";

const tweetSchema = new Schema({
    owner: {
        _id: {type: Schema.Types.ObjectId,
        ref: 'User'},
        username: String,
        fullName: String,
        avatar: String
    },
    content: {
        type: String,
        required: true
    }

}, {timestamps: true})

export const Tweet = mongoose.model("Tweet", tweetSchema);