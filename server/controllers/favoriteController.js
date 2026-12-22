import Favorite from "../models/Favorite.js";

export async function listFavorites(req, res) {
  const favorites = await Favorite.find({ userId: req.userId }).sort({ createdAt: -1 });
  res.json({ favorites });
}

export async function addFavorite(req, res) {
  const { videoId, title, thumbnail, channelTitle, url } = req.body;
  if (!videoId) return res.status(400).json({ message: "videoId is required" });
  const favorite = await Favorite.findOneAndUpdate(
    { userId: req.userId, videoId },
    { userId: req.userId, videoId, title, thumbnail, channelTitle, url },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  res.status(201).json({ favorite });
}

export async function removeFavorite(req, res) {
  await Favorite.deleteOne({ userId: req.userId, videoId: req.params.videoId });
  res.json({ success: true });
}
