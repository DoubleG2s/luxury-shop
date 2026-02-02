"use client";

import { useAdmin } from "@/context/AdminContext";
import { useCart } from "@/context/CartContext";
import { useParams } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Plus } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProductPage() {
    const { id } = useParams();
    const { products } = useAdmin();
    const { addItem, toggleCart } = useCart();

    const product = products.find((p) => p.id === id);

    if (!product) {
        return (
            <main className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="font-serif text-2xl mb-4">ITEM NOT FOUND</h1>
                    <Link href="/shop" className="text-xs uppercase underline">Return to Shop</Link>
                </div>
            </main>
        );
    }

    const handleAddToCart = () => {
        addItem(product);
        // Optionally open cart automatically
        // toggleCart(); 
    };

    return (
        <main className="min-h-screen bg-white pt-20">
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-5rem)]">

                {/* Left: Image (Sticky) */}
                <div className="relative h-[50vh] md:h-[calc(100vh-5rem)] bg-neutral-100 md:sticky md:top-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full h-full"
                    >
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-contain p-8 md:p-12"
                            priority
                        />
                    </motion.div>

                    <Link
                        href="/shop"
                        className="absolute top-24 left-6 md:left-12 z-10 p-3 bg-white/80 hover:bg-white transition-colors rounded-full"
                    >
                        <ArrowLeft className="w-4 h-4" />
                    </Link>

                </div>

                {/* Right: Info (Scrollable) */}
                <div className="flex flex-col justify-center px-6 md:px-20 py-24 bg-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <span className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-4 block">
                            {product.category}
                        </span>

                        <h1 className="font-serif text-4xl md:text-5xl uppercase tracking-tight leading-none mb-8">
                            {product.name}
                        </h1>

                        <p className="font-serif text-2xl mb-8">
                            ${product.price}
                        </p>

                        <div className="prose prose-sm prose-neutral mb-12">
                            <p className="text-gray-600 leading-relaxed max-w-md">
                                {product.description}
                            </p>
                            <p className="text-gray-600 leading-relaxed mt-4">
                                Designed with precision. Crafted from premium materials.
                                This item embodies the silent luxury philosophy—form following function
                                with zero compromise on aesthetic rigor.
                            </p>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            className="w-full md:max-w-xs h-14 bg-black text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-neutral-800 transition-all active:scale-[0.98] flex items-center justify-center gap-4 group"
                        >
                            Add to Cart
                            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                        </button>

                        <p className="mt-8 text-[10px] uppercase tracking-widest text-gray-400">
                            Free Shipping Worldwide • 30-Day Returns
                        </p>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
