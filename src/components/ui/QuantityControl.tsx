// src/components/ui/QuantityControl.tsx
import React from "react";
import { Minus, Plus } from "lucide-react";

interface QuantityControlProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  size?: "sm" | "md" | "lg";
}

const QuantityControl: React.FC<QuantityControlProps> = ({
  quantity,
  onIncrease,
  onDecrease,
  size = "md",
}) => {
  const sizes = {
    sm: "h-8 text-xs",
    md: "h-10 text-sm",
    lg: "h-12 text-base",
  };

  return (
    <div
      className={`flex items-center bg-stone-800 rounded border border-stone-700 ${sizes[size]}`}
    >
      <button
        onClick={onDecrease}
        className="h-full px-3 text-stone-400 hover:text-white hover:bg-stone-700 transition-colors"
      >
        <Minus size={size === "sm" ? 12 : 16} />
      </button>

      <span className="w-10 text-center font-medium text-stone-200 select-none">
        {quantity}
      </span>

      <button
        onClick={onIncrease}
        className="h-full px-3 text-stone-400 hover:text-white hover:bg-stone-700 transition-colors"
      >
        <Plus size={size === "sm" ? 12 : 16} />
      </button>
    </div>
  );
};

export default QuantityControl;
