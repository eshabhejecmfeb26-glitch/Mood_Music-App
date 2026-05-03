import express from "express";
import { getSongsByMood } from "../controllers/songsController.js";

const router = express.Router();

router.get("/:mood", getSongsByMood);

export default router;