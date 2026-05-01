// src/components/Navbar.tsx

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkStyle = (path: string) =>
    `text-sm font-semibold transition ${
      pathname.startsWith(path)
        ? "text-black"
        : "text-neutral-400 hover:text-black"
    }`;

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-neutral-200 bg-white/80 px-6 py-4 backdrop-blur-xl">
      
      {/* LOGO */}
      <Link href="/" className="text-xl font-black tracking-wide">
        KANN <span className="text-neutral-400">Wear</span>
      </Link>

      {/* LINKS */}
      <div className="hidden md:flex gap-8">
        <Link href="/products" className={linkStyle("/products")}>
          products
        </Link>
        <Link href="/" className={linkStyle("/")}>
          home
        </Link>
        <Link href="/about" className={linkStyle("/about")}>
          About
        </Link>
      </div>

      {/* CTA */}
      <a
        href="https://wa.me/+201221418042"
        target="_blank"
        className="rounded-full bg-black px-5 py-2 text-sm font-bold text-white transition hover:bg-neutral-800"
      >
        WhatsApp
      </a>
    </nav>
  );
}