import { type FoodItem } from "../models/food.model";
import { db } from "../db/mock-database";

export function getFood(): FoodItem[] {
    const items = db.getAll();
    return items;
}

export function addFood(item: FoodItem): FoodItem {
    const addedItem = db.add(item);
    return addedItem;
}

