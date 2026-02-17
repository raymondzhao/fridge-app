export type TagType = {
  name: string;
  color?: string;
};

export default function Tag({ name, color }: TagType) {
  return (
    <span
      className="tag"
      style={{ background: color || "var(--muted-color)", color: "white" }}
    >
      {name}
    </span>
  );
}
