import express from "express";
import {
  saveRecentlyPlayed,
  getRecentlyPlayed
} from "../controllers/recentlyPlayedController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, saveRecentlyPlayed);
router.get("/", authMiddleware, getRecentlyPlayed);

export default router;