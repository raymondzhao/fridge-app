import { Request, Response } from "express";
import { validateFoodItem } from "../util/validateFood";
import { getFood as getFoodDto, addFood as addFoodDto } from "../services/food.service";
import { type FoodItem } from "../models/food.model"

export async function getFood(_req: Request, res: Response<FoodItem[]>) {
    await sleep(3000);
    const foodItems = await getFoodDto();
    res.status(200).json(foodItems);
}

export async function addFood(
    req: Request<{}, {}, FoodItem>,
    res: Response<FoodItem | { error: string }>)
{
    await sleep(3000);
    try {
        validateFoodItem(req.body)
        const user = await addFoodDto(req.body);
        res.status(201).json(user);
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : "Invalid food item";
        res.status(400).json({ error: message });
    }
}

// helper function to simulate delay
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
