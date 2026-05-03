import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import moodRoutes from "./routes/moodRoutes.js";
import favoritesRoutes from "./routes/favoritesRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";
import playlistRoutes from "./routes/playlistRoutes.js";
import playlistSongsRoutes from "./routes/playlistSongsRoutes.js";
import recentlyPlayedRoutes from "./routes/recentlyPlayedRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import songsRoutes from "./routes/songsRoutes.js";

import authMiddleware from "./middleware/authMiddleware.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/mood", moodRoutes);
app.use("/api/favorites", favoritesRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/playlists", playlistRoutes);
app.use("/api/playlists", playlistSongsRoutes);
app.use("/api/recently-played", recentlyPlayedRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/songs", songsRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("Mood Music API is running...");
});

// Protected Test Route
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});