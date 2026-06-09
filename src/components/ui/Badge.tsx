interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "warning" | "danger" | "primary" | "secondary";
}

const variantStyles = {
  success: "bg-[var(--color-success)] text-white",
  warning: "bg-[var(--color-warning)] text-white",
  danger: "bg-[var(--color-danger)] text-white",
  primary: "bg-[var(--color-primary)] text-[var(--color-text)]",
  secondary: "bg-[var(--color-secondary)] text-white",
};

export default function Badge({ children, variant = "primary" }: BadgeProps) {
  return (
    <span className={`neo-badge inline-block px-3 py-1 rounded ${variantStyles[variant]}`}>
      {children}
    </span>
  );
}
