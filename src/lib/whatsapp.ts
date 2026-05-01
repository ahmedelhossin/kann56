// src/lib/whatsapp.ts

import { Product } from "@/types/product";

export function createWhatsAppLink(product: Product) {
  const phone = "+201221418042"; // حط رقمك هنا

  const message = `
Hello KANN Wear 👋

I want to order this product:

Product: ${product.name}
Code: ${product.id}
Category: ${product.category}
Subcategory: ${product.subcategory}
Price: ${product.price} EGP
Available Sizes: ${product.sizes.join(", ")}
Colors: ${product.colors.join(", ")}
Fit: ${product.fit}
Material: ${product.material}
Stock: ${product.stock > 0 ? "Available" : "Coming soon / Out of stock"}

Please confirm:
Size:
Color:
Name:
Phone:
Address:
`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}