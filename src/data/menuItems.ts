// src/data/menuItems.ts
import type { MenuItem } from '../types/MenuItem';

export const MENU_ITEMS: MenuItem[] = [
  // --- TEMAKIS ATUALIZADOS ---
  {
    id: 1,
    category: 'Temaki',
    name: 'Temaki Filadélfia',
    description: 'O clássico indispensável. Cubos generosos de salmão fresco, cream cheese de alta densidade e cebolinha.',
    price: '32,90',
    tag: 'Clássico',
    profile: ['temaki'],
    ingredients: ['Salmão fresco', 'Cream Cheese', 'Cebolinha', 'Arroz Shari', 'Gergelim'],
    obs: 'Cru • Tamanho Grande',
    imageType: 'salmon'
  },
  {
    id: 2,
    category: 'Temaki',
    name: 'Temaki Salmão Grelhado',
    description: 'Sabor defumado e intenso. Salmão grelhado desfiado, cream cheese, tarê e gergelim.',
    price: '34,90',
    tag: 'Quente',
    profile: ['temaki', 'hot'],
    ingredients: ['Salmão Grelhado', 'Cream Cheese', 'Tarê', 'Arroz Shari', 'Gergelim'],
    obs: 'Maçaricado • Recheio Morno',
    imageType: 'fried'
  },

  // --- SUSHIS TRADICIONAIS (Perfil Fresco) ---
  {
    id: 10,
    category: 'Tradicionais',
    subcategory: 'Nigiri',
    name: 'Nigiri de Salmão',
    description: 'A elegância simples. Lâmina de salmão fresco sobre arroz shari moldado à mão.',
    price: '24,90',
    tag: 'Tradicional',
    profile: ['fresco'],
    ingredients: ['Salmão Premium', 'Arroz Shari'],
    obs: 'Dupla (2 unidades)',
    imageType: 'nigiri'
  },
  {
    id: 11,
    category: 'Tradicionais',
    subcategory: 'Nigiri',
    name: 'Nigiri Kani',
    description: 'Suavidade e sabor. Bastão de kani premium sobre arroz temperado.',
    price: '18,90',
    tag: 'Leve',
    profile: ['fresco'],
    ingredients: ['Kani-Kama', 'Arroz Shari', 'Nori (cinta)'],
    obs: 'Dupla (2 unidades)',
    imageType: 'nigiri_kani'
  },
  {
    id: 12,
    category: 'Tradicionais',
    subcategory: 'Hossomaki',
    name: 'Hossomaki de Salmão',
    description: 'O roll fino clássico. Arroz por fora, alga por fora, recheio de salmão. 8 Unidades.',
    price: '22,00',
    tag: 'Bestseller',
    profile: ['fresco'],
    ingredients: ['Salmão', 'Shari', 'Nori'],
    obs: '8 Unidades',
    imageType: 'hossomaki_salmon'
  },
  {
    id: 13,
    category: 'Tradicionais',
    subcategory: 'Hossomaki',
    name: 'Hossomaki de Pepino',
    description: 'Kappa Maki. Refrescante, crocante e totalmente vegetariano. 8 Unidades.',
    price: '18,00',
    tag: 'Vegetariano',
    profile: ['fresco'],
    ingredients: ['Pepino Japonês', 'Gergelim', 'Shari', 'Nori'],
    obs: '8 Unidades',
    imageType: 'hossomaki_cucumber'
  },
  {
    id: 14,
    category: 'Tradicionais',
    subcategory: 'Uramaki',
    name: 'Uramaki Califórnia',
    description: 'Arroz por fora com gergelim. Recheio leve de manga, kani e pepino. 8 Unidades.',
    price: '24,00',
    tag: 'Agridoce',
    profile: ['fresco'],
    ingredients: ['Manga', 'Kani', 'Pepino', 'Gergelim', 'Arroz'],
    obs: '8 Unidades',
    imageType: 'uramaki_california'
  },
  {
    id: 15,
    category: 'Tradicionais',
    subcategory: 'Uramaki',
    name: 'Uramaki Filadélfia',
    description: 'O favorito. Salmão e cream cheese envoltos em arroz com gergelim. 8 Unidades.',
    price: '28,00',
    tag: 'Favorito',
    profile: ['fresco'],
    ingredients: ['Salmão', 'Cream Cheese', 'Arroz', 'Gergelim'],
    obs: '8 Unidades',
    imageType: 'uramaki_phila'
  },

  // --- HOT (Perfil Hot) ---
  {
    id: 20,
    category: 'Hot',
    name: 'Hot Philadelphia',
    description: 'O roll empanado mais amado. Salmão e cream cheese, frito até a perfeição. 8 Unidades.',
    price: '29,90',
    tag: 'Quente',
    profile: ['hot'],
    ingredients: ['Salmão', 'Cream Cheese', 'Panko', 'Tarê', 'Cebolinha'],
    obs: '8 Unidades • Crocante',
    imageType: 'hot_phila'
  }
];