"use client";

import { useAdmin } from "@/context/AdminContext";
import { ProductCard } from "@/components/domain/ProductCard";
import { useState } from "react";
import { Category } from "@/data/mockProducts";
import { motion } from "framer-motion";

const CATEGORIES: (Category | 'All')[] = ['All', 'Apparel', 'Accessories', 'Leather', 'Footwear', 'T-Shirts', 'Pants', 'Collections'];

export default function ShopPage() {
    const { products } = useAdmin();
    const [filter, setFilter] = useState<Category | 'All'>('All');

    const filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-[1600px] mx-auto bg-white">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-black/10 pb-8 gap-8">
                <div>
                    <h1 className="font-serif text-5xl md:text-7xl mb-4">CATALOG</h1>
                    <p className="text-xs uppercase tracking-widest text-gray-500">
                        {filteredProducts.length} Items
                    </p>
                </div>

                {/* Filters */}
                <div className="flex gap-6 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`text-xs uppercase tracking-widest whitespace-nowrap transition-colors ${filter === cat ? "text-black font-bold border-b border-black" : "text-gray-400 hover:text-black"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
            >
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </motion.div>
        </main>
    );
}
