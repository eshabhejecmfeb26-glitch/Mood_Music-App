import db from "../config/db.js";

export const createPlaylist = (req, res) => {
  const userId = req.user.id;
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Playlist name is required" });
  }

  const sql = `
    INSERT INTO playlists (user_id, name)
    VALUES (?, ?)
  `;

  db.query(sql, [userId, name], (err, result) => {
    if (err) {
      console.error("Create playlist error:", err);
      return res.status(500).json({ message: "Failed to create playlist" });
    }

    res.status(201).json({
      message: "Playlist created successfully"
    });
  });
};

export const getPlaylists = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT id, name, created_at
    FROM playlists
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Fetch playlists error:", err);
      return res.status(500).json({ message: "Failed to fetch playlists" });
    }

    res.status(200).json(results);
  });
};

export const deletePlaylist = (req, res) => {
  const userId = req.user.id;
  const playlistId = req.params.id;

  const sql = `
    DELETE FROM playlists
    WHERE id = ? AND user_id = ?
  `;

  db.query(sql, [playlistId, userId], (err, result) => {
    if (err) {
      console.error("Delete playlist error:", err);
      return res.status(500).json({ message: "Failed to delete playlist" });
    }

    res.status(200).json({
      message: "Playlist deleted successfully"
    });
  });
};