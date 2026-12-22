import User from "../models/User.js";

export async function getMe(req, res) {
  const user = await User.findById(req.userId).select("-password");
  res.json({ user });
}

export async function updateMe(req, res) {
  const allowed = ["name", "profileImage"];
  const updates = {};
  for (const key of allowed) if (typeof req.body[key] === "string") updates[key] = req.body[key].trim();

  if (req.body.preferences) {
    updates.preferences = {};
    for (const key of ["language", "genre", "energy"]) {
      if (typeof req.body.preferences[key] === "string") updates.preferences[key] = req.body.preferences[key];
    }
  }

  const user = await User.findByIdAndUpdate(req.userId, { $set: updates }, { new: true, runValidators: true }).select("-password");
  res.json({ user });
}
