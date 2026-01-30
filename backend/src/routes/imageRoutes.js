import express from "express";
import { detectIngredients } from "../controllers/imageController.js";

const router = express.Router();
router.post("/detect", detectIngredients);
export default router;
