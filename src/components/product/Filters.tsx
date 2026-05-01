// components/product/ProductFilters.tsx
"use client";

type Props = {
  setCategory: (c: string) => void;
  setType: (t: "new" | "sale" | null) => void;
};

export default function ProductFilters({ setCategory, setType }: Props) {
  return (
    <div className="flex gap-3 flex-wrap mb-6">
      <button onClick={() => setCategory("basic")}>Basic</button>
      <button onClick={() => setCategory("oversized")}>Oversized</button>

      <button onClick={() => setType("new")}>New</button>
      <button onClick={() => setType("sale")}>Sale</button>
    </div>
  );
}