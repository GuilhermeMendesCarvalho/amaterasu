// src/components/menu/ComboCard.tsx
import React from 'react';
import ImagePlaceholder from '../common/ImagePlaceholder';
import type { Combo } from '../../types/Combo';

interface ComboCardProps {
  item: Combo;
  onClick: (item: Combo) => void;
}

const ComboCard: React.FC<ComboCardProps> = ({ item, onClick }) => (
  <div 
    onClick={() => onClick(item)}
    className="group relative bg-gradient-to-br from-neutral-900 to-neutral-950 border border-red-900/20 hover:border-amber-700/50 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-[0_20px_50px_-12px_rgba(180,83,9,0.15)] flex flex-col h-full"
  >
    {item.tag && (
      <div className="absolute top-0 right-0 z-20">
        <span className="inline-block px-3 py-1 bg-red-900 text-white text-[10px] uppercase tracking-widest font-bold rounded-bl-lg">
          {item.tag}
        </span>
      </div>
    )}

    <div className="h-48 relative overflow-hidden">
      <ImagePlaceholder type={item.imageType} className="group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/20 to-transparent"></div>
      
      <div className="absolute bottom-4 left-5 right-5">
        <h3 className="text-amber-100 font-serif text-2xl leading-tight group-hover:text-amber-400 transition-colors drop-shadow-lg">
          {item.name}
        </h3>
      </div>
    </div>

    <div className="p-6 pt-2 flex-1 flex flex-col">
      <p className="text-neutral-400 text-sm italic mb-4 border-b border-white/5 pb-3">
        "{item.description}"
      </p>

      <div className="space-y-1 mb-6 flex-grow">
        {item.items.map((comp, idx) => (
          <div key={idx} className="flex items-center gap-2 text-neutral-300 text-sm">
            <span className="w-1.5 h-1.5 bg-red-700 rounded-full"></span>
            <span>{comp}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-col">
          <span className="text-xs text-neutral-500 uppercase tracking-wider">A partir de</span>
          <span className="text-amber-500 font-medium text-xl">R$ {item.price}</span>
        </div>
        <button className="px-4 py-2 bg-white/5 group-hover:bg-amber-900/20 rounded border border-white/10 group-hover:border-amber-700/50 text-neutral-300 text-xs uppercase tracking-wider transition-colors">
          Ver Combo
        </button>
      </div>
    </div>
  </div>
);

export default ComboCard;