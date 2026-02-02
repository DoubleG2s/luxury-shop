"use client";

import { useAdmin } from "@/context/AdminContext";
import { ProductCard } from "@/components/domain/ProductCard";
import { motion } from "framer-motion";

export default function OffersPage() {
    const { products } = useAdmin();

    // Filter only products with a discount (originalPrice > price)
    const offers = products.filter(
        (p) => p.originalPrice && p.originalPrice > p.price
    );

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-[1600px] mx-auto bg-white">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-black/10 pb-8 gap-8">
                <div>
                    <h1 className="font-serif text-5xl md:text-7xl mb-4 text-red-600">OFFERS</h1>
                    <p className="text-xs uppercase tracking-widest text-gray-500">
                        Exclusive Selection • {offers.length} Items
                    </p>
                </div>
            </div>

            {/* Grid */}
            {offers.length > 0 ? (
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
                >
                    {offers.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </motion.div>
            ) : (
                <div className="h-40 flex items-center justify-center">
                    <p className="text-xs uppercase tracking-widest text-gray-400">No active offers at the moment.</p>
                </div>
            )}
        </main>
    );
}
