// src/components/menu/MenuItemCard.tsx
import React from 'react';
import { ChevronRight } from 'lucide-react';
import ImagePlaceholder from '../common/ImagePlaceholder';
import type { MenuItem } from '../../types/MenuItem';

interface MenuItemCardProps {
  item: MenuItem;
  onClick: (item: MenuItem) => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onClick }) => (
  <div 
    onClick={() => onClick(item)}
    className="group relative bg-neutral-900/40 border border-white/5 hover:border-red-900/50 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(127,29,29,0.2)] flex flex-col h-full"
  >
    {item.tag && (
      <div className="absolute top-3 left-3 z-10">
        <span className="px-2 py-1 bg-black/60 backdrop-blur-sm border border-amber-900/30 text-amber-500/90 text-[10px] uppercase tracking-widest rounded-sm">
          {item.tag}
        </span>
      </div>
    )}

    <div className="h-40 relative overflow-hidden">
      <ImagePlaceholder type={item.imageType} className="group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent"></div>
    </div>

    <div className="p-5 flex-1 flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-neutral-100 font-serif text-lg leading-tight group-hover:text-amber-500 transition-colors">
          {item.name}
        </h3>
        <span className="text-neutral-500 text-sm whitespace-nowrap ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight size={16} />
        </span>
      </div>
      
      <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2 mb-4 flex-grow">
        {item.description}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
        <span className="text-amber-600 font-medium">R$ {item.price}</span>
        <span className="text-xs text-neutral-600 uppercase tracking-wider group-hover:text-neutral-400 transition-colors">Ver Perfil</span>
      </div>
    </div>
  </div>
);

export default MenuItemCard;