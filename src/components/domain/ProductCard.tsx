"use client";

import Image from "next/image";
import { Product } from "@/data/mockProducts";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Plus, Heart } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function ProductCard({ product }: { product: Product }) {
    const { addItem } = useCart();
    const { toggleFavorite, isFavorite } = useWishlist();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative flex flex-col gap-4 cursor-pointer"
        >
            <Link href={`/product/${product.id}`} className="contents">
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Quick Add Overlay */}
                    <button
                        onClick={(e) => {
                            e.preventDefault(); // Prevent navigation when clicking quick add
                            e.stopPropagation();
                            addItem(product);
                        }}
                        className="absolute bottom-0 right-0 p-4 bg-white text-black opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white z-20"
                    >
                        <Plus className="w-5 h-5" />
                    </button>

                    {product.isNew && (
                        <span className="absolute top-4 left-4 text-[10px] items-center justify-center font-bold tracking-widest uppercase bg-white px-2 py-1">
                            New
                        </span>
                    )}

                    {product.originalPrice && product.originalPrice > product.price && (
                        <span className={`absolute top-4 ${product.isNew ? 'left-16' : 'left-4'} text-[10px] items-center justify-center font-bold tracking-widest uppercase bg-black text-white px-2 py-1`}>
                            Sale
                        </span>
                    )}

                    {/* Wishlist Button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(product.id);
                        }}
                        className="absolute top-4 right-4 text-black hover:scale-110 transition-transform active:scale-95 z-20"
                    >
                        <Heart
                            className={`w-5 h-5 transition-colors ${isFavorite(product.id) ? 'fill-black stroke-black' : 'stroke-black fill-transparent'}`}
                            strokeWidth={1.5}
                        />
                    </button>
                </div>

                {/* Info */}
                <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                        <h3 className="font-serif text-lg leading-none uppercase tracking-tight group-hover:underline decoration-1 underline-offset-4">
                            {product.name}
                        </h3>
                        <p className="text-xs text-gray-400 uppercase tracking-widest">
                            {product.category}
                        </p>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className={`font-medium text-sm ${product.originalPrice ? 'text-red-600' : ''}`}>
                            ${product.price}
                        </span>
                        {product.originalPrice && (
                            <span className="text-xs text-gray-400 line-through">
                                ${product.originalPrice}
                            </span>
                        )}
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
