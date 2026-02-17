import { type FoodItem } from "../models/food.model";

const nameRegex = /^[A-Za-z\s]+$/;
// yyyy-mm-dd
const dateRegex = /^(19|20)\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;

function isValidName(name: string): boolean {
    return nameRegex.test(name.trim());
}
function isValidDate(date: string): boolean {
    if (!dateRegex.test(date.trim())) {
        return false;
    }
    const [year, month, day] = date.split("-").map(Number);
    const d = new Date(year, month - 1, day);
    if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) {
        return false
    }
    return true
}
// TODO: add validation for tags

export function validateFoodItem(item: FoodItem) {
    if (!isValidName(item.name)) {
        throw new Error("Food item name is invalid")
    }
    if (!isValidDate(item.expireDate)) {
        throw new Error("Food expire date is invalid")
    }
}