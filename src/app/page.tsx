// src/app/page.tsx

import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";

export default function HomePage() {
  const featured = products.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <main className="bg-[#f7f5f0] text-neutral-950">

      {/* HERO */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <Image
          src="/products/shirts/1.jpeg"
          alt="KANN Wear"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white text-center">
          <h1 className="text-6xl md:text-8xl font-black tracking-tight">
            KANN
          </h1>

          <p className="mt-4 text-lg text-neutral-300">
            Wear your identity.
          </p>

          <Link
            href="/products"
            className="mt-8 rounded-full bg-white px-8 py-3 font-bold text-black transition hover:bg-neutral-200"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-6 py-16 md:px-10">
        <h2 className="text-3xl font-black">Explore</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          
          {["shirts", "hoodies", "caps"].map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${cat}`}
              className="group relative h-64 overflow-hidden rounded-[30px]"
            >
              <div className="absolute inset-0 bg-black/40 z-10" />

              <Image
                src="/products/shirts/1.jpeg"
                alt={cat}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 z-20 flex items-center justify-center text-white text-2xl font-black uppercase">
                {cat}
              </div>
            </Link>
          ))}

        </div>
      </section>

      {/* FEATURED */}
      <section className="px-6 md:px-10">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black">Featured</h2>

          <Link
            href="/products"
            className="text-sm font-bold text-neutral-500 hover:text-black"
          >
            View all →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="mx-auto mt-20 max-w-3xl px-6 text-center">
        <h2 className="text-4xl font-black">KANN Wear</h2>

        <p className="mt-6 text-lg text-neutral-600">
          KANN is more than clothing — it’s identity, confidence, and presence.
          Every piece is designed to make you stand out.
        </p>
      </section>

      {/* CTA */}
      <section className="mt-20 bg-black py-16 text-center text-white">
        <h2 className="text-3xl font-black">
          Ready to wear KANN?
        </h2>

        <a
          href="https://wa.me/201000000000"
          target="_blank"
          className="mt-6 inline-block rounded-full bg-white px-8 py-4 font-bold text-black"
        >
          Order on WhatsApp
        </a>
      </section>

    </main>
  );
}