import db from "../config/db.js";
import moodMapper from "../utils/moodMapper.js";

export const detectMood = (req, res) => {
  const { mood } = req.body;
  const userId = req.user.id;

  if (!mood) {
    return res.status(400).json({ message: "Mood is required" });
  }

  const mappedKeyword = moodMapper(mood);

  const sql = `
    INSERT INTO mood_history (user_id, mood, mapped_keyword)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [userId, mood, mappedKeyword], (err) => {
    if (err) {
      console.error("Mood save error:", err);
      return res.status(500).json({ message: "Failed to save mood history" });
    }

    res.status(200).json({
      selectedMood: mood,
      mappedKeyword
    });
  });
};

export const getMoodHistory = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT id, mood, mapped_keyword, searched_at
    FROM mood_history
    WHERE user_id = ?
    ORDER BY searched_at DESC
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Fetch mood history error:", err);
      return res.status(500).json({ message: "Failed to fetch mood history" });
    }

    res.status(200).json(results);
  });
};