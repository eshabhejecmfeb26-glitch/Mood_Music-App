import db from "../config/db.js";

export const getSongsByMood = (req, res) => {
  const mood = req.params.mood;

  const sql = `
    SELECT id, mood, title, video_id, thumbnail, channel_title
    FROM songs
    WHERE mood = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [mood], (err, results) => {
    if (err) {
      console.error("Fetch songs by mood error:", err);
      return res.status(500).json({ message: "Failed to fetch songs" });
    }

    res.status(200).json(results);
  });
};