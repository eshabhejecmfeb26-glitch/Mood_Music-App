import express from "express";
import {
  addSongToPlaylist,
  getPlaylistSongs,
  deletePlaylistSong
} from "../controllers/playlistSongsController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:id/songs", authMiddleware, addSongToPlaylist);
router.get("/:id/songs", authMiddleware, getPlaylistSongs);
router.delete("/songs/:songId", authMiddleware, deletePlaylistSong);

export default router;