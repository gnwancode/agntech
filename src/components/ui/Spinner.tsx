export default function Spinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-5 h-5", md: "w-8 h-8", lg: "w-12 h-12" };
  return (
    <div
      className={`${sizes[size]} border-3 border-[var(--color-border)] border-t-[var(--color-primary)] rounded-full animate-spin`}
      role="status"
      aria-label="Loading"
    />
  );
}
