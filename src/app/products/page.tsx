// src/app/products/page.tsx

"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

type SortType = "featured" | "new" | "price-low" | "price-high";

export default function ProductsPage() {
  const [category, setCategory] = useState("all");
  const [subcategory, setSubcategory] = useState("all");
  const [tag, setTag] = useState("all");
  const [sort, setSort] = useState<SortType>("featured");

  const activeCategory = categories.find((c) => c.value === category);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    if (subcategory !== "all") {
      result = result.filter((p) => p.subcategory === subcategory);
    }

    if (tag === "new") {
      result = result.filter((p) => p.isNew);
    }

    if (tag === "sale") {
      result = result.filter((p) => p.isSale);
    }

    if (tag === "available") {
      result = result.filter((p) => p.stock > 0);
    }

    if (sort === "featured") {
      result.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    if (sort === "new") {
      result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, subcategory, tag, sort]);

  function resetFilters() {
    setCategory("all");
    setSubcategory("all");
    setTag("all");
    setSort("featured");
  }

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-5 py-8 text-neutral-950 md:px-10">
      <section className="rounded-[36px] bg-neutral-950 px-6 py-12 text-white md:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.4em] text-violet-300">
          KANN Wear
        </p>
        <h1 className="mt-4 text-5xl font-black tracking-tight md:text-7xl">
          Shop the drop.
        </h1>
        <p className="mt-4 max-w-2xl text-neutral-300">
          Filter by category, style, new pieces, sale items, and order directly on WhatsApp.
        </p>
      </section>

      <section className="sticky top-0 z-20 mt-6 rounded-[28px] border border-neutral-200 bg-white/85 p-4 shadow-sm backdrop-blur-xl">
        <div className="grid gap-3 md:grid-cols-5">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSubcategory("all");
            }}
            className="rounded-full border px-4 py-3 font-semibold"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            value={subcategory}
            onChange={(e) => setSubcategory(e.target.value)}
            className="rounded-full border px-4 py-3 font-semibold"
          >
            {(activeCategory?.subcategories || ["all"]).map((sub) => (
              <option key={sub} value={sub}>
                {sub === "all" ? "All Styles" : sub}
              </option>
            ))}
          </select>

          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="rounded-full border px-4 py-3 font-semibold"
          >
            <option value="all">All Products</option>
            <option value="new">New In</option>
            <option value="sale">Sale</option>
            <option value="available">Available</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortType)}
            className="rounded-full border px-4 py-3 font-semibold"
          >
            <option value="featured">Featured</option>
            <option value="new">Newest</option>
            <option value="price-low">Price Low</option>
            <option value="price-high">Price High</option>
          </select>

          <button
            onClick={resetFilters}
            className="rounded-full bg-black px-4 py-3 font-bold text-white transition hover:bg-neutral-800"
          >
            Reset
          </button>
        </div>
      </section>

      <section className="mt-8 flex items-center justify-between">
        <h2 className="text-2xl font-black">
          {filteredProducts.length} Products
        </h2>
        <p className="text-sm text-neutral-500">No cart. WhatsApp order only.</p>
      </section>

      <section className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>

      {filteredProducts.length === 0 && (
        <div className="mt-16 rounded-[28px] bg-white p-10 text-center">
          <h3 className="text-2xl font-black">No products found</h3>
          <p className="mt-2 text-neutral-500">Try another filter.</p>
        </div>
      )}
    </main>
  );
}