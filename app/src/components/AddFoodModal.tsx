import type { FoodCardType } from "./FoodCard";
import type { TagType } from "./Tag";
import { TagToColor } from "../util/TagToColor";
import { useRef, useState } from "react";

export default function AddFoodModal({
  modalRef,
  onSubmit,
}: {
  modalRef: React.RefObject<HTMLDialogElement | null>;
  onSubmit: (data: FoodCardType) => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      const formData = new FormData(e.currentTarget);
      await onSubmit({
        name: formData.get("name") as string,
        expireDate: String(formData.get("expireDate")).replace("/", "-"),
        tags: formData.getAll("tags").map((tag) => {
          const tagName = tag as string;
          return { name: tagName, color: TagToColor.get(tagName) };
        }) as TagType[],
      });
      formRef.current?.reset();
      modalRef.current?.close();
    } catch (e) {
      setError(e.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <dialog ref={modalRef}>
      <article>
        <header>
          <h2>Add Food</h2>
        </header>
        <form ref={formRef} onSubmit={handleSubmit}>
          <label>Food Name</label>
          <input
            type="text"
            name="name"
            placeholder="E.g. Banana"
            aria-label="Name"
            required
          ></input>
          <label>Expire Date</label>
          <input
            type="date"
            name="expireDate"
            aria-label="Expire Date"
            required
          ></input>
          <label>Tags</label>
          <select
            name="tags"
            aria-label="Select your tags..."
            multiple
            size={5}
          >
            <option disabled>Select your tags...</option>
            <option>Vegetable</option>
            <option>Fruit</option>
            <option>Meat</option>
            <option>Dairy</option>
            <option>Grain</option>
          </select>
          {error != "" && (
            <>
              <p>{error}</p>
            </>
          )}
          <footer role="group">
            <button
              className="secondary"
              type="button"
              onClick={() => {
                modalRef.current?.close();
              }}
            >
              Cancel
            </button>
            <button
              aria-busy={isSubmitting}
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "Working..." : "Add"}
            </button>
          </footer>
        </form>
      </article>
    </dialog>
  );
}
