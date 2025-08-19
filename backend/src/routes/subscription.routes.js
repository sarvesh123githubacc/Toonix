import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { getUserChannelSubscribers, getAllSubscribedChannels, toggleSubscription } from "../controllers/subscription.controller.js";

const router = Router();

router.use(verifyJWT);

router.route("/c/:channel_id").post(toggleSubscription).get(getUserChannelSubscribers)
router.route("/u/:subscriber_id").get(getAllSubscribedChannels)

export default router