// src/components/ProductCard.tsx

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { createWhatsAppLink } from "@/lib/whatsapp";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];

  return (
    <div className="group overflow-hidden rounded-[28px] border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-neutral-950 text-white">
              <span className="text-sm uppercase tracking-[0.3em]">Coming Soon</span>
            </div>
          )}

          <div className="absolute left-4 top-4 flex gap-2">
            {product.isNew && (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-black">
                NEW
              </span>
            )}
            {product.isSale && (
              <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                SALE
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
          {product.category} / {product.subcategory}
        </p>

        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-2 text-lg font-black text-neutral-950">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-2">
          <span className="font-black">{product.price} EGP</span>
          {product.oldPrice && (
            <span className="text-sm text-neutral-400 line-through">
              {product.oldPrice} EGP
            </span>
          )}
        </div>

        <a
          href={createWhatsAppLink(product)}
          target="_blank"
          className="mt-4 block rounded-full bg-black px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-neutral-800"
        >
          Order on WhatsApp
        </a>
      </div>
    </div>
  );
}