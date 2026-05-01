// src/app/about/page.tsx

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] text-neutral-950 px-6 py-10 md:px-10">

      {/* HERO */}
      <section className="rounded-[36px] bg-neutral-950 px-6 py-16 text-white md:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.4em] text-violet-300">
          About
        </p>

        <h1 className="mt-4 text-5xl font-black tracking-tight md:text-7xl">
          KANN Wear
        </h1>

        <p className="mt-6 max-w-2xl text-neutral-300 text-lg">
          A brand built on identity, confidence, and bold presence.
        </p>
      </section>

      {/* STORY */}
      <section className="mx-auto mt-16 max-w-3xl text-center">
        <h2 className="text-3xl font-black">Our Story</h2>

        <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
          KANN Wear is more than just clothing — it’s a statement.
          We design pieces that stand out, feel premium, and represent individuality.
        </p>

        <p className="mt-4 text-lg text-neutral-600 leading-relaxed">
          Every drop is carefully crafted with attention to detail, 
          modern aesthetics, and strong identity — made for those who want to be seen.
        </p>
      </section>

      {/* VALUES */}
      <section className="mt-20 grid gap-8 md:grid-cols-3">
        
        <div className="rounded-[28px] bg-white p-6 text-center shadow-sm">
          <h3 className="text-xl font-black">Identity</h3>
          <p className="mt-3 text-neutral-500">
            Wear who you are. KANN reflects your personality.
          </p>
        </div>

        <div className="rounded-[28px] bg-white p-6 text-center shadow-sm">
          <h3 className="text-xl font-black">Quality</h3>
          <p className="mt-3 text-neutral-500">
            Premium materials and clean finishing in every piece.
          </p>
        </div>

        <div className="rounded-[28px] bg-white p-6 text-center shadow-sm">
          <h3 className="text-xl font-black">Style</h3>
          <p className="mt-3 text-neutral-500">
            Minimal, bold, and designed to stand out.
          </p>
        </div>

      </section>

      {/* CTA */}
      <section className="mt-20 rounded-[36px] bg-black py-14 text-center text-white">
        <h2 className="text-3xl font-black">
          Join the KANN movement
        </h2>

        <p className="mt-4 text-neutral-300">
          Discover the latest drops and express your style.
        </p>

        <div className="mt-6 flex flex-col items-center gap-4 md:flex-row md:justify-center">
          
          <Link
            href="/products"
            className="rounded-full bg-white px-8 py-3 font-bold text-black"
          >
            Shop Now
          </Link>

          <a
            href="https://wa.me/201000000000"
            target="_blank"
            className="rounded-full border border-white px-8 py-3 font-bold"
          >
            Contact on WhatsApp
          </a>

        </div>
      </section>

    </main>
  );
}