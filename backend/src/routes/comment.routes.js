import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { addComment, deleteComment, getAllComments, updateComment } from "../controllers/comment.controllers.js";

const router = Router();

router.use(verifyJWT)

router.route("/:video_id").post(addComment).get(getAllComments)
router.route("/c/:comment_id").patch(updateComment).delete(deleteComment)

export default router