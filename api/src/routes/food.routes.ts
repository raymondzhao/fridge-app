// user.routes.ts
import { Router } from "express";
import { getFood, addFood } from "../controllers/food.controller";

const router = Router();

// GET /food
router.get("/", getFood);
// POST /food
router.post("/", addFood);

export default router;
