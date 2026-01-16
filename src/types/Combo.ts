// src/types/Combo.ts
import type { ImageType } from './MenuItem';

export interface Combo {
  id: string;
  category: 'Combo';
  name: string;
  description: string;
  price: string;
  tag?: string;
  profile: string; 
  items: string[];
  obs: string;
  imageType: ImageType;
}