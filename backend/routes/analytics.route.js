import express from "express"
import { adminRoute, protectRoute } from "../middleware/auth.middleware.js";
import { getAllAnalyticsData } from "../controllers/analytics.controller.js";

const router = express.Router();

router.get("/", protectRoute, adminRoute, getAllAnalyticsData   )

export default router;