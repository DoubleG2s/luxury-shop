"use client";

import { useAdmin } from "@/context/AdminContext";
import { ProductCard } from "@/components/domain/ProductCard";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const { products } = useAdmin();
  const featuredProducts = products.slice(0, 3); // Top 3

  return (
    <main className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[15vw] leading-[0.8] tracking-tighter text-center whitespace-nowrap z-10 mix-blend-difference text-white"
        >
          SILENT <br /> LUXURY
        </motion.h1>

        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/20 z-10" />
          {/* Abstract/Mood Background Video or Image would go here. Using CSS Pattern for now. */}
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-125" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-0 w-full flex justify-between px-12 text-white text-xs uppercase tracking-widest z-20"
        >
          <span>Est. 2026</span>
          <span>Scroll to Discover</span>
        </motion.div>
      </section>

      {/* CURATED COLLECTION */}
      <section className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="flex justify-between items-end mb-16 border-b border-black/10 pb-4">
          <h2 className="text-sm uppercase tracking-widest font-bold">Curated Selection</h2>
          <Link href="/shop" className="text-xs underline hover:text-gray-500">View All</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* STATEMENT BANNER */}
      <section className="py-32 bg-neutral-100 flex items-center justify-center text-center px-4">
        <div className="max-w-2xl">
          <h3 className="font-serif text-4xl italic mb-6">"True luxury is the absence of noise."</h3>
          <p className="text-xs uppercase tracking-widest text-gray-500">
            Designed for the modern ascetic.
          </p>
          <Link href="/shop">
            <button className="mt-8 px-12 py-4 bg-black text-white text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors">
              Explore Collection
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
