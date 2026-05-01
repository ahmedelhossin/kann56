// src/app/products/[slug]/page.tsx

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { createWhatsAppLink } from "@/lib/whatsapp";
import ProductCard from "@/components/product/ProductCard";

// correct version

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const image = product.images[0];

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-5 py-8 text-neutral-950 md:px-10">
      <Link href="/products" className="text-sm font-bold text-neutral-500">
        ← Back to products
      </Link>

      <section className="mt-6 grid gap-10 rounded-[36px] bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-neutral-100">
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-neutral-950 text-white">
              Coming Soon
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-violet-600">
            KANN Wear
          </p>

          <h1 className="mt-4 text-4xl font-black md:text-6xl">
            {product.name}
          </h1>

          <p className="mt-4 text-lg text-neutral-600">
            {product.description}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-3xl font-black">{product.price} EGP</span>
            {product.oldPrice && (
              <span className="text-lg text-neutral-400 line-through">
                {product.oldPrice} EGP
              </span>
            )}
          </div>

          <div className="mt-8 grid gap-4 rounded-[24px] bg-[#f7f5f0] p-5">
            <p><b>Category:</b> {product.category}</p>
            <p><b>Style:</b> {product.subcategory}</p>
            <p><b>Fit:</b> {product.fit}</p>
            <p><b>Material:</b> {product.material}</p>
            <p><b>Status:</b> {product.stock > 0 ? "Available" : "Coming Soon"}</p>
          </div>

          <div className="mt-6">
            <p className="font-black">Sizes</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <span key={size} className="rounded-full border bg-white px-4 py-2 font-bold">
                  {size}
                </span>
              ))}
            </div>
          </div>

          <a
            href={createWhatsAppLink(product)}
            target="_blank"
            className="mt-8 rounded-full bg-black px-8 py-4 text-center text-lg font-black text-white transition hover:bg-neutral-800"
          >
            Order on WhatsApp
          </a>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-3xl font-black">You may also like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}