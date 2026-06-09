interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`neo-card p-6 ${hover ? "transition-shadow duration-150 hover:shadow-[6px_6px_0px_#000000]" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
