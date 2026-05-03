import db from "../config/db.js";

// Save mood history
export const saveMoodHistory = (req, res) => {
  const userId = req.user.id;
  const { mood } = req.body;

  if (!mood) {
    return res.status(400).json({ message: "Mood is required" });
  }

  const sql = `
    INSERT INTO mood_history (user_id, mood)
    VALUES (?, ?)
  `;

  db.query(sql, [userId, mood], (err) => {
    if (err) {
      console.error("Save mood history error:", err);
      return res.status(500).json({ message: "Failed to save mood history" });
    }

    res.status(201).json({
      message: "Mood saved successfully"
    });
  });
};

// Get mood history
export const getMoodHistory = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT id, mood, searched_at
    FROM mood_history
    WHERE user_id = ?
    ORDER BY searched_at DESC
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("History fetch error:", err);
      return res.status(500).json({ message: "Failed to fetch history" });
    }

    res.status(200).json(results);
  });
};