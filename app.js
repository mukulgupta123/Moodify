import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.js";
import moodRoutes from "./routes/mood.js";
import musicRoutes from "./routes/music.js";
import favoriteRoutes from "./routes/favorites.js";
import historyRoutes from "./routes/history.js";
import userRoutes from "./routes/users.js";
import { errorHandler, notFound } from "./middleware/error.js";

const app = express();
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: false
}));
app.use(express.json({ limit: "200kb" }));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: true });
app.use("/api", limiter);

app.get("/api/health", (req, res) => res.json({ status: "ok", service: "moodify-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/mood", moodRoutes);
app.use("/api/music", musicRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
