import { type FoodCardType } from "./components/FoodCard";
import { useRef, useState } from "react";
import FoodCardGrid from "./components/FoodCardGrid";
import AddFoodModal from "./components/AddFoodModal";
import useFoodData from "./util/useFoodData";

export default function App() {
  const [filter, setFilter] = useState("");
  const modalRef = useRef<HTMLDialogElement | null>(null);

  const { data, setData, error, isLoading } = useFoodData();

  const filteredItems =
    data?.filter((item) =>
      item.name.toLowerCase().includes(filter.toLowerCase()),
    ) ?? [];

  const handleSearch = (e) => {
    e.preventDefault(); // prevent reload of page
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search") as string;
    setFilter(query);
  };

  const createFood = async (foodItem: FoodCardType) => {
    const res = await fetch("http://localhost:3000/food", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(foodItem),
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new Error(errorBody || "Failed to create item");
    }
    setData([...data, foodItem]);
  };

  return (
    <>
      <header>
        <h1>Fridge Tracker</h1>
        <p>A humble fridge tracker</p>
      </header>
      <main>
        <div role="group">
          <button
            disabled={isLoading}
            onClick={() => {
              modalRef.current?.showModal();
            }}
          >
            Add Food
          </button>
        </div>
        <form role="search" onSubmit={handleSearch}>
          <input name="search" type="search" placeholder="Search" />
          <input type="submit" value="Search" disabled={isLoading} />
        </form>
        {isLoading ? (
          <article aria-busy="true">Loading...</article>
        ) : (
          <FoodCardGrid items={filteredItems} />
        )}
        {error != "" && (
          <article>
            Error happened on API:
            <kbd>{error}</kbd>
          </article>
        )}
        <AddFoodModal modalRef={modalRef} onSubmit={createFood} />
      </main>
    </>
  );
}
