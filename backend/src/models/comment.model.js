import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const commentSchema = new Schema({
    owner: {
        _id: { type: Schema.Types.ObjectId, ref: 'User' },
        username: String,
        avatar: String
    },
    video: {
        type: Schema.Types.ObjectId,
        ref: "Video"
    },
    content: {
        type: String,
        required: true
    }

}, { timestamps: true })

commentSchema.plugin(mongooseAggregatePaginate);
export const Comment = mongoose.model("Comment", commentSchema)