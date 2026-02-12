// src/types/Product.ts

export type ImageType = "nyc" | "choconinho" | "nutella" | "red_velvet";

export interface Product {
  id: number | string;
  category: string;
  subcategory?: string;
  name: string;
  description: string;
  price: string;
  tag?: string;
  profile: string[];
  ingredients: string[];
  obs: string;
  imageType: ImageType;
  videoUrl?: string;
  gallery?: string[];
  tags?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}
