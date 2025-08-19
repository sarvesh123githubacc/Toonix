import {v2 as cloudinary} from "cloudinary"
import fs from "fs"
import { ApiError } from "./ApiError.js";

cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
    api_key: process.env.CLOUDINARY_API_KEY, 
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null
        
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        })
        // console.log("File is uploaded on cloudinary", response.url);
        fs.unlinkSync(localFilePath)
        return response;
    } catch (error) {
        fs.unlinkSync(localFilePath) //remove the locally saved temp file as the upload operation got failed
        return null;
    }
}

// const deleteFromCloudinary = async (public_id) => {
//     try {
//         if (!public_id) {
//             throw new ApiError(400, "Public Id missing")
//         }

//         await cloudinary.uploader.destroy(public_id, {
//             resource_type: "auto"
//         })
//     } catch (error) {
//         throw new ApiError(500, "Problem in deleting file from cloudinary")
//     }
// }

const deleteFromCloudinary = async (public_id, resouce_type) => {
  try {
    if (!public_id) {
      throw new ApiError(400, "Public Id missing");
    }

    const result = await cloudinary.uploader.destroy(public_id, {
      resource_type: resouce_type
    });

    if (result.result !== "ok" && result.result !== "not found") {
      throw new ApiError(500, `Cloudinary deletion failed: ${result.result}`);
    }
  } catch (error) {
    throw new ApiError(500, `Problem deleting file from Cloudinary: ${error.message}`);
  }
};


export {
    uploadOnCloudinary,
    deleteFromCloudinary
}



