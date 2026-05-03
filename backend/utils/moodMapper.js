const moodMapper = (mood) => {
  const moodMap = {
    happy: "upbeat party songs",
    sad: "emotional acoustic songs",
    angry: "rock workout songs",
    relaxed: "lofi chill beats",
    romantic: "romantic love songs",
    energetic: "high energy pop songs"
  };

  return moodMap[mood.toLowerCase()] || "trending music";
};

export default moodMapper;