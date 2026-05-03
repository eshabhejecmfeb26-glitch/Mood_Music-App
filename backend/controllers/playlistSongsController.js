import db from "../config/db.js";

export const addSongToPlaylist = (req, res) => {
  const playlistId = req.params.id;
  const { title, video_id, thumbnail, channel_title } = req.body;

  if (!title || !video_id || !thumbnail || !channel_title) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = `
    INSERT INTO playlist_songs (playlist_id, title, video_id, thumbnail, channel_title)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [playlistId, title, video_id, thumbnail, channel_title], (err) => {
    if (err) {
      console.error("Add song to playlist error:", err);
      return res.status(500).json({ message: "Failed to add song to playlist" });
    }

    res.status(201).json({
      message: "Song added to playlist successfully"
    });
  });
};

export const getPlaylistSongs = (req, res) => {
  const playlistId = req.params.id;

  const sql = `
    SELECT id, title, video_id, thumbnail, channel_title, added_at
    FROM playlist_songs
    WHERE playlist_id = ?
    ORDER BY added_at DESC
  `;

  db.query(sql, [playlistId], (err, results) => {
    if (err) {
      console.error("Fetch playlist songs error:", err);
      return res.status(500).json({ message: "Failed to fetch playlist songs" });
    }

    res.status(200).json(results);
  });
};

export const deletePlaylistSong = (req, res) => {
  const songId = req.params.songId;

  const sql = `
    DELETE FROM playlist_songs
    WHERE id = ?
  `;

  db.query(sql, [songId], (err, result) => {
    if (err) {
      console.error("Delete playlist song error:", err);
      return res.status(500).json({ message: "Failed to delete playlist song" });
    }

    res.status(200).json({
      message: "Song removed from playlist successfully"
    });
  });
};