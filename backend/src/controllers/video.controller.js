import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { deleteFromCloudinary, uploadOnCloudinary } from "../utils/cloudinary.js";
import {Video} from "../models/video.model.js"
import { ApiResponse } from "../utils/ApiResponse.js";

const publishAVideo = asyncHandler(async(req, res) => {
    // console.log(req.body)
    const {title, description} = req.body;

    if (
        [title, description].some((field) => 
        field?.trim() === "")
    ) {
        throw new ApiError(400, "All fields are required")
    }

    const videoPath = req.files?.videoFile[0]?.path;
    const thumbnailPath = req.files?.thumbnail[0]?.path;
    console.log("🌿", videoPath)
    if (!videoPath ) {
        throw new ApiError(400, "video local path not found")
    }

    if (!thumbnailPath) {
        throw new ApiError(400, "thumbnail local path not found")
    }

    const videoFile = await uploadOnCloudinary(videoPath);
    const thumbnail = await uploadOnCloudinary(thumbnailPath);
    console.log(videoFile)

    // console.log(duration)

    if(!videoFile){
        throw new ApiError(400, "Video is not found")
    }

    if(!thumbnail){
        throw new ApiError(400, "thumbnail is not found")
    }

    const duration = videoFile.duration;

    const video = await Video.create({
        title,
        description,
        videoFile: videoFile.url,
        thumbnail: thumbnail.url,
        duration,
        publicId: videoFile.public_id,
        owner: req.user?._id,
        thumbnailPublicId: thumbnail.public_id
    })

    const uploadedVideo = await Video.findById(video._id).populate("User")
    console.log("📍⭐", uploadedVideo)

    if (!video) {
        throw new ApiError(400, "Something went wrong while uploading video")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(200, uploadedVideo, "Video uploaded Successfully!!")
    );

});

const getAllVideos = asyncHandler(async (req, res) => {
     try {
    const {
      page = 1,
      limit = 10,
    } = req.query;

    const matchStage = {};

    // // Search by title (case-insensitive)
    // if (query) {
    //   matchStage.title = { $regex: query, $options: "i" };
    // }

    // Filter by uploader
    // if (userId) {
    //   matchStage.owner = userId;
    // }


    // Aggregation pipeline
    const aggregateQuery = Video.aggregate([
      { $match: matchStage },

      // Lookup to get owner info
      {
        $lookup: {
          from: "users", // exact MongoDB collection name (usually lowercase plural)
          localField: "owner",
          foreignField: "_id",
          as: "owner"
        }
      },
      { $unwind: "$owner" },

      // Optional projection
    //   {
    //     $project: {
    //       title: 1,
    //       url: 1,
    //       views: 1,
    //       createdAt: 1,
    //       "owner.username": 1,
    //       "owner.avatar": 1
    //     }
    //   },

    //   // Sorting
    //   { $sort: { [sortBy]: parseInt(sortType) } }
    ]);

    const options = {
      page: parseInt(page),
      limit: parseInt(limit)
    };

    const result = await Video.aggregatePaginate(aggregateQuery, options)


    return res
    .status(200)
    .json(new ApiResponse(
        200, result, "Videos fetched Successfully!!"
    ));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching videos", error: err.message });
  }
})

// const getAllVideos = asyncHandler(async(req,res)=>{

// })

const getVideoById = asyncHandler(async (req, res) => {
    const {video_id} = req.params;

    if (!video_id) {
        throw new ApiError(400, "Video id is missing");
    }

    const video = await Video.findByIdAndUpdate(
    video_id,
    { $inc: { views: 1 } },
    { new: true }
    ).populate("owner");

    if(!video){
        throw new ApiError(404, "video not found");
    }

    const videoData = {
        thumbnail: video.thumbnail,
        videoFile: video.videoFile,
        title: video.title,
        description: video.description,
        duration: video.duration,
        views: video.views,
        owner: video.owner
    }

    return res
    .status(200)
    .json(new ApiResponse(
        200, videoData, "video fetched Successfully!!"
    ))

})

const updateVideo = asyncHandler(async (req, res) => {
    const {video_id} = req.params;
    
    if (!video_id) {
        throw new ApiError(400, "Video id not found")
    }

    const {title, description} = req.body;

    if (!title || !description) {
        throw new ApiError(400, "Title or description are missing")
    }

    const thumbnailPath = req.file?.path;

    if (!thumbnailPath) {
        throw new ApiError(400, "Thumbnail path is missing")
    }

    const thumbnail = await uploadOnCloudinary(thumbnailPath);

    if (!thumbnail) {
        throw new ApiError(400, "Error in uplading new thumbnail to cloudinary")
    }

    const video = await Video.findByIdAndUpdate(
        video_id,
        {
            $set:{
                title: title,
                description: description,
                thumbnail: thumbnail.url
            }
        },
        {new: true}
    )

    return res
    .status(200)
    .json(new ApiResponse (
        200, video, "Video updated Successfully!!"
    ))
})

const deleteVideo = asyncHandler( async(req, res) => {
    const {video_id} = req.params;
    const user_id = req.user._id;

    const video = await Video.findById(video_id);

    if (!video) {
        throw new ApiError(400, "Video not found")
    }

    if (video.owner.toString() != user_id.toString()) {
        throw new ApiError(403, "You dont have the permissions to delete this video")
    }
    try {

        if (!video.publicId) {
            throw new ApiError(403, "couldnt get video public id")
        }
    
        await deleteFromCloudinary(video.publicId, "video");
        await deleteFromCloudinary(video.thumbnailPublicId);
    
        await Video.findByIdAndDelete(video_id);
    
        return res
        .status(200)
        .json(new ApiResponse(
            200, {}, "Video deleted Successfully!!"
        ))
        
} catch (error) {
        throw new ApiError(500, "Error deleting video: " + error.message);
    }
})


export {
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    getAllVideos
}