interface TagProps {
  children: string;
}

export default function Tag({ children }: TagProps) {
  return (
    <span
      className="inline-flex rounded-full px-3 py-1 text-xs font-medium"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      {children}
    </span>
  );
}
