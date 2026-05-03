import db from "../config/db.js";

export const getProfile = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT id, name, email, profile_image
    FROM users
    WHERE id = ?
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Fetch profile error:", err);
      return res.status(500).json({ message: "Failed to fetch profile" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(results[0]);
  });
};

export const updateProfile = (req, res) => {
  const userId = req.user.id;
  const { name, profile_image } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  const sql = `
    UPDATE users
    SET name = ?, profile_image = ?
    WHERE id = ?
  `;

  db.query(sql, [name, profile_image || null, userId], (err) => {
    if (err) {
      console.error("Update profile error:", err);
      return res.status(500).json({ message: "Failed to update profile" });
    }

    res.status(200).json({
      message: "Profile updated successfully"
    });
  });
};