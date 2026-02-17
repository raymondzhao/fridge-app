import Tag, { type TagType } from "./Tag";

export type FoodCardType = {
  name: string;
  expireDate: string;
  tags: TagType[];
};

export default function FoodCard({ name, expireDate, tags }: FoodCardType) {
  return (
    <article>
      <h3>{name}</h3>
      <p>
        Expires on <kbd>{expireDate}</kbd>
      </p>
      <footer className="tags">
        {tags.map((tag: TagType) => (
          <Tag name={tag.name} color={tag.color} />
        ))}
      </footer>
    </article>
  );
}
