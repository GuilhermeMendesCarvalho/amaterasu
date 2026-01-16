// src/components/common/ImagePlaceholder.tsx
import React from 'react';
import type { ImageType } from '../../types/MenuItem';

interface ImagePlaceholderProps {
  type: ImageType;
  className?: string;
}

const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({ type, className }) => {
  const imageUrls: Record<ImageType, string> = {
    salmon: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
    fried: "https://images.unsplash.com/photo-1615361200141-f45040f367be?w=800",
    nigiri: "https://images.unsplash.com/photo-1617196034438-61e8c1482c8e?w=800", 
    nigiri_kani: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800", 
    hossomaki_salmon: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800", 
    hossomaki_cucumber: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800",
    uramaki_california: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=800", 
    uramaki_phila: "https://images.unsplash.com/photo-1617196034438-61e8c1482c8e?w=800", 
    hot_phila: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800", 
    combo_starter: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?w=800",
    combo_basic: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800",
    combo_medium: "https://images.unsplash.com/photo-1563612116625-3012372fccce?w=800",
    combo_temaki_1: "https://images.unsplash.com/photo-1604908177522-432a7b0c9a8b?w=800", 
    combo_temaki_2: "https://images.unsplash.com/photo-1509924603848-21669e74cd43?w=800", 
    combo_temaki_3: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800", 
    combo_large: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?w=800"
  };

  const src = imageUrls[type] || imageUrls.salmon;

  return (
    <div className={`w-full h-full relative overflow-hidden bg-neutral-900 ${className}`}>
      <img 
        src={src} 
        alt="Amaterasu Dish" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-neutral-900/10 mix-blend-multiply pointer-events-none"></div>
    </div>
  );
};

export default ImagePlaceholder;