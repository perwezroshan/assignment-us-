import express from "express";
import { getRecipes } from "../controllers/recipeController.js";

const router = express.Router();
router.post("/match", getRecipes);
export default router;
