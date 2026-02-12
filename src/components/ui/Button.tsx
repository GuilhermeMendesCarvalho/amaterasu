// src/components/ui/Button.tsx
import React from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  isLoading?: boolean;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  isLoading,
  icon,
  className = "",
  ...props
}) => {
  const baseStyles =
    "relative flex items-center justify-center gap-2 px-6 py-3 rounded text-sm font-medium uppercase tracking-widest transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-rose-600 hover:bg-rose-500 text-white shadow-lg hover:shadow-rose-600/30 border border-transparent",
    secondary:
      "bg-stone-800 hover:bg-stone-700 text-white shadow-lg border border-stone-700",
    outline:
      "bg-transparent border border-stone-700 hover:border-rose-500/50 text-stone-300 hover:text-white",
    ghost:
      "bg-transparent text-stone-400 hover:text-white hover:bg-stone-800/50",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? <Loader2 className="animate-spin w-4 h-4" /> : icon}
      {children}
    </button>
  );
};

export default Button;
