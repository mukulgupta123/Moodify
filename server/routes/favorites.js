import { Router } from "express";
import { addFavorite, listFavorites, removeFavorite } from "../controllers/favoriteController.js";
import { auth } from "../middleware/auth.js";

const router = Router();
router.get("/", auth, listFavorites);
router.post("/", auth, addFavorite);
router.delete("/:videoId", auth, removeFavorite);
export default router;
