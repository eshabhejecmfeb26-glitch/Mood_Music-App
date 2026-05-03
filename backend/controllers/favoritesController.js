import db from "../config/db.js";

export const saveFavorite = (req, res) => {
  const userId = req.user.id;
  const { title, video_id, thumbnail, channel_title } = req.body;

  if (!title || !video_id || !thumbnail || !channel_title) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = `
    INSERT INTO favorites (user_id, title, video_id, thumbnail, channel_title)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [userId, title, video_id, thumbnail, channel_title], (err) => {
    if (err) {
      console.error("Save favorite error:", err);
      return res.status(500).json({ message: "Failed to save favorite song" });
    }

    res.status(201).json({ message: "Song added to favorites" });
  });
};

export const getFavorites = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT id, title, video_id, thumbnail, channel_title, created_at
    FROM favorites
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Fetch favorites error:", err);
      return res.status(500).json({ message: "Failed to fetch favorites" });
    }

    res.status(200).json(results);
  });
};

export const deleteFavorite = (req, res) => {
  const userId = req.user.id;
  const favoriteId = req.params.id;

  const sql = `
    DELETE FROM favorites
    WHERE id = ? AND user_id = ?
  `;

  db.query(sql, [favoriteId, userId], (err, result) => {
    if (err) {
      console.error("Delete favorite error:", err);
      return res.status(500).json({ message: "Failed to delete favorite" });
    }

    res.status(200).json({ message: "Favorite removed successfully" });
  });
};