import { Router } from "express";
import { detect, saveHistory } from "../controllers/moodController.js";
import { auth } from "../middleware/auth.js";

const router = Router();
router.post("/detect", detect);
router.post("/history", auth, saveHistory);
export default router;
