import express from "express";
import {
  saveFavorite,
  getFavorites,
  deleteFavorite
} from "../controllers/favoritesController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, saveFavorite);
router.get("/", authMiddleware, getFavorites);
router.delete("/:id", authMiddleware, deleteFavorite);

export default router;