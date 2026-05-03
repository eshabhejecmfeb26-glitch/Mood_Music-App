import express from "express";
import {
  createPlaylist,
  getPlaylists,
  deletePlaylist
} from "../controllers/playlistController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createPlaylist);
router.get("/", authMiddleware, getPlaylists);
router.delete("/:id", authMiddleware, deletePlaylist);

export default router;