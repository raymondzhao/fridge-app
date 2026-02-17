export type FoodItem = {
    name: string,
    expireDate: string,
    tags: Tag[],
}

export type Tag = {
    name: string,
    color: string
}