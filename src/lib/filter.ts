// lib/filter.ts
import { Product } from "@/types/product";

export const filterProducts = (
  products: Product[],
  category?: string,
  type?: "new" | "sale"
) => {
  return products.filter((p) => {
    if (category && p.category !== category) return false;
    if (type === "new" && !p.isNew) return false;
    if (type === "sale" && !p.isSale) return false;
    return true;
  });
};