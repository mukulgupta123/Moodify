import { Router } from "express";
import { searchMusic } from "../controllers/musicController.js";

const router = Router();
router.get("/search", searchMusic);
export default router;
