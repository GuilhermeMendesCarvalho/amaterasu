// src/types/CartItem.ts
import type { MenuItem } from './MenuItem';
import type { Combo } from './Combo';

// A cart item can be based on a Menu Item or a Combo
export type CartItemBase = MenuItem | Combo;

export type CartItem = CartItemBase & {
  quantity: number;
};