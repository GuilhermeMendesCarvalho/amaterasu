// src/utils/price.ts

export const formatPrice = (price: string): number => {
  return parseFloat(price.replace(',', '.'));
};