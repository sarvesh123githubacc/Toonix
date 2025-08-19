import { Router } from "express";
import { getVideoLikers, toggleVideoLike } from "../controllers/like.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(verifyJWT)

router.route("/:video_id").post(toggleVideoLike).get(getVideoLikers)

export default router