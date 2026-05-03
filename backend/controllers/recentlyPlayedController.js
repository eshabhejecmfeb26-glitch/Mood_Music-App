import db from "../config/db.js";

export const saveRecentlyPlayed = (req, res) => {
  const userId = req.user.id;
  const { title, video_id, thumbnail, channel_title } = req.body;

  if (!title || !video_id || !thumbnail || !channel_title) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const deleteSql = `
    DELETE FROM recently_played
    WHERE user_id = ? AND video_id = ?
  `;

  db.query(deleteSql, [userId, video_id], (deleteErr) => {
    if (deleteErr) {
      console.error("Delete duplicate recently played error:", deleteErr);
      return res.status(500).json({ message: "Failed to update recently played" });
    }

    const insertSql = `
      INSERT INTO recently_played (user_id, title, video_id, thumbnail, channel_title)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(insertSql, [userId, title, video_id, thumbnail, channel_title], (insertErr) => {
      if (insertErr) {
        console.error("Save recently played error:", insertErr);
        return res.status(500).json({ message: "Failed to save recently played song" });
      }

      res.status(201).json({
        message: "Recently played song saved successfully"
      });
    });
  });
};

export const getRecentlyPlayed = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT id, title, video_id, thumbnail, channel_title, played_at
    FROM recently_played
    WHERE user_id = ?
    ORDER BY played_at DESC
    LIMIT 20
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Fetch recently played error:", err);
      return res.status(500).json({ message: "Failed to fetch recently played songs" });
    }

    res.status(200).json(results);
  });
};