// src/types/product.ts

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: "shirts" | "hoodies" | "caps";
  subcategory: string;
  price: number;
  oldPrice?: number;
  description: string;
  fit: string;
  material: string;
  sizes: string[];
  colors: string[];
  images: string[];
  isNew: boolean;
  isSale: boolean;
  isFeatured: boolean;
  stock: number;
};