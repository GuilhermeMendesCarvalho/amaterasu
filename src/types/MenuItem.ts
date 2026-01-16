// src/types/MenuItem.ts

export type ImageType = 
  | 'salmon' | 'fried' | 'nigiri' | 'nigiri_kani' 
  | 'hossomaki_salmon' | 'hossomaki_cucumber' 
  | 'uramaki_california' | 'uramaki_phila' 
  | 'hot_phila' | 'combo_starter' | 'combo_basic' 
  | 'combo_medium' | 'combo_temaki_1' | 'combo_temaki_2' 
  | 'combo_temaki_3' | 'combo_large';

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