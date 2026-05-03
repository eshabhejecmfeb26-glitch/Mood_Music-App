import express from "express";
import {
  detectMood,
  getMoodHistory
} from "../controllers/moodController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, detectMood);
router.get("/history", authMiddleware, getMoodHistory);

export default router;