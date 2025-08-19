import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import { deleteVideo, getAllVideos, getVideoById, publishAVideo, updateVideo } from "../controllers/video.controller.js";

const router = Router();

router.use(verifyJWT)

router.route("/publishVideo").post(
    upload.fields([
        {
            name: "videoFile",
            maxCount: 1
        },
        {
            name: "thumbnail",
            maxCount: 1
        },
    ]),
    publishAVideo
)

router.route("/allVideos").get(getAllVideos)

router.route("/:video_id").get(getVideoById).patch(upload.single("thumbnail"), updateVideo).delete(deleteVideo)


export default router