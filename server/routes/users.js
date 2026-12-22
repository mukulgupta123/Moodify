import { Router } from "express";
import { getMe, updateMe } from "../controllers/userController.js";
import { auth } from "../middleware/auth.js";

const router = Router();
router.get("/me", auth, getMe);
router.patch("/me", auth, updateMe);
export default router;
