// src/types/MenuItem.ts

export type ImageType = "nyc" | "choconinho" | "nutella" | "red_velvet";

export interface MenuItem {
  id: number;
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
}
