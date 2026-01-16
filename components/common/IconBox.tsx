import { ReactNode } from "react";

interface IconBoxProps {
  icon: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function IconBox({ icon, size = "md", className = "" }: IconBoxProps) {
  const sizes = {
    sm: "w-14 h-14",
    md: "w-16 h-16",
    lg: "w-20 h-20",
  };

  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  return (
    <div
      className={`bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 text-gray-700 ${sizes[size]} ${className}`}
    >
      <span className={iconSizes[size]}>{icon}</span>
    </div>
  );
}
