import type { FoodCardType } from "./FoodCard";
import FoodCard from "./FoodCard";

export default function FoodCardGrid({ items }: { items: FoodCardType[] }) {
  if (items.length == 0) {
    return <p>No items to show</p>;
  }
  return (
    <section className="food-grid">
      {items.map((foodItem: FoodCardType) => (
        <FoodCard
          name={foodItem.name}
          expireDate={foodItem.expireDate}
          tags={foodItem.tags}
        />
      ))}
    </section>
  );
}
