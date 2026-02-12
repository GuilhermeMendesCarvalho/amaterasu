// src/components/dish/DishCard.tsx
import React from "react";
import { Plus } from "lucide-react";
import ImagePlaceholder from "../common/ImagePlaceholder";
import type { Product } from "../../types/Product";

interface DishCardProps {
  item: Product;
  onClick: (item: Product) => void;
}

const DishCard: React.FC<DishCardProps> = ({ item, onClick }) => (
  <div
    onClick={() => onClick(item)}
    className="group relative bg-stone-900 border border-stone-800 rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover:border-rose-500/30 hover:shadow-[0_10px_40px_-10px_rgba(244,63,94,0.15)] flex flex-col h-full"
  >
    <div className="h-56 relative overflow-hidden">
      <ImagePlaceholder
        type={item.imageType}
        className="group-hover:scale-110 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-linear-to-t from-stone-950 via-transparent to-transparent opacity-80" />

      <div className="absolute top-3 right-3 translate-x-10 group-hover:translate-x-0 transition-transform duration-300">
        <button className="w-10 h-10 bg-white text-rose-600 rounded-full flex items-center justify-center shadow-lg hover:bg-rose-50 transition-colors">
          <Plus size={20} />
        </button>
      </div>
    </div>

    <div className="p-6 flex-1 flex flex-col relative">
      <div className="absolute top-0 left-6 w-12 h-0.5 bg-rose-500/50 group-hover:w-full transition-all duration-500" />

      <h3 className="text-xl font-serif text-stone-100 mb-2 group-hover:text-rose-400 transition-colors">
        {item.name}
      </h3>

      <p className="text-stone-400 text-sm font-light leading-relaxed line-clamp-2 mb-4 grow">
        {item.description}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <span className="text-lg font-medium text-stone-200">
          R$ {item.price}
        </span>
        <span className="text-xs text-stone-500 uppercase tracking-widest group-hover:text-rose-300 transition-colors">
          Ver detalhes
        </span>
      </div>
    </div>
  </div>
);

export default DishCard;
