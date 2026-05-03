import express from "express";
import { saveMoodHistory, getMoodHistory } from "../controllers/historyController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, saveMoodHistory);
router.get("/", authMiddleware, getMoodHistory);

export default router;