import { type FoodItem } from "../models/food.model";
import { data as initialData } from "./data";

export class MockDatabase {
  private items = [...initialData];

  getAll() {
    return this.items;
  }

  add(item: FoodItem) {
    this.items.push(item);
    return item;
  }

  deleteByName(name: string) {
    const index = this.items.findIndex(i => i.name === name);
    if (index === -1) return null;
    return this.items.splice(index, 1)[0];
  }
}

export const db = new MockDatabase();
