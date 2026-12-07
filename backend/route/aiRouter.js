import express from "express";
import { askGemini } from "../controller/aiController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();

router.post("/ask", authMiddleware, aiRateLimiter, askGemini);

export default router;
