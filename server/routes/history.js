import { Router } from "express";
import { listHistory } from "../controllers/historyController.js";
import { auth } from "../middleware/auth.js";

const router = Router();
router.get("/", auth, listHistory);
export default router;
