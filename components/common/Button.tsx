interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  onClick?: () => void;
}

export default function Button({ children, variant = "primary", className = "", onClick }: ButtonProps) {
  const baseStyles = "px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 active:scale-95";
  
  const variants = {
    primary: "bg-black text-white hover:scale-105 hover:shadow-xl hover:shadow-black/20",
    secondary: "bg-white text-black border-2 border-gray-200 hover:border-black hover:shadow-lg",
    outline: "text-black border-2 border-gray-200 hover:border-black hover:shadow-lg",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
