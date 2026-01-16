// src/components/menu/CategorySection.tsx
import React from 'react';
import MenuItemCard from './MenuItemCard';
import type { MenuItem } from '../../types/MenuItem';

interface CategorySectionProps {
  title: string;
  items: MenuItem[];
  onSelect: (item: MenuItem) => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({ title, items, onSelect }) => (
  <div className="mb-16 animate-fade-in-up">
    <div className="flex items-center gap-4 mb-8">
      <div className="h-px bg-neutral-800 flex-1"></div>
      <h3 className="text-2xl font-serif text-neutral-300 tracking-wider uppercase text-center min-w-[150px]">{title}</h3>
      <div className="h-px bg-neutral-800 flex-1"></div>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map(item => (
        <MenuItemCard key={item.id} item={item} onClick={onSelect} />
      ))}
    </div>
  </div>
);

export default CategorySection;