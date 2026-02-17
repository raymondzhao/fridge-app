import { useState, useEffect } from "react";
import type { FoodCardType } from "../components/FoodCard";

export default function useFoodData(): {
  data: FoodCardType[];
  setData: React.Dispatch<FoodCardType[]>;
  error: string;
  isLoading: boolean;
} {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<FoodCardType[]>([]);

  useEffect(() => {
    let isMounted = true; // prevent strict mode race condition

    const controller = new AbortController(); // cleanup for outgoing requests
    const signal = controller.signal;

    setIsLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3000/food", {
          signal,
        });
        if (!response.ok) {
          throw new Error(
            `Error - status: ${response.status}, error: ${response.text}`,
          );
        }
        const result = await response.json();
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        if (err.name !== "AbortError" && isMounted) {
          setError(err.message);
        }
      } finally {
        // make sure this runs
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  return { data, setData, error, isLoading };
}
