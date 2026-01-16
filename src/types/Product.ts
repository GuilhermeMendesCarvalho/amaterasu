// src/types/Product.ts
import type { ImageType } from './MenuItem';

// Interface unificada para facilitar o carrinho
export interface Product {
  id: string | number;
  name: string;
  price: string;
  description: string;
  category: string;
  imageType: ImageType;
  // Novos campos para a UX Rica
  gallery?: string[]; // Array de URLs para o carrossel
  videoUrl?: string;  // URL para vídeo demonstrativo
  tags?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}