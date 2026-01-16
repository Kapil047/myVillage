interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-3xl p-6 border border-gray-100 shadow-sm ${
        hover ? "hover:shadow-2xl hover:shadow-black/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
