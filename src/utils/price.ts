// src/utils/price.ts
export const formatPrice = (price: string): number => {
  if (typeof price !== "string") return 0;
  return parseFloat(price.replace(",", "."));
};
