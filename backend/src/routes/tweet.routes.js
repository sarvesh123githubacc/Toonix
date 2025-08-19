import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createTweet, deleteTweet, getTweetsOfSubscribedChannels, getUserTweets, updateTweet } from "../controllers/tweet.controllers.js";

const router = Router();

router.use(verifyJWT)

router.route("/").post(createTweet).get(getTweetsOfSubscribedChannels)
router.route("/user/:user_id").get(getUserTweets)
router.route("/:tweet_id").patch(updateTweet).delete(deleteTweet)

export default router