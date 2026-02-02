"use client";

import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function CartDrawer() {
    const { isOpen, toggleCart, items, removeItem, updateQuantity, total } = useCart();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white z-50 shadow-2xl flex flex-col border-l border-black/10"
                    >
                        {/* Header */}
                        <div className="h-20 flex items-center justify-between px-8 border-b border-black/5">
                            <h2 className="font-serif text-xl tracking-tight">YOUR SELECTION</h2>
                            <button
                                onClick={toggleCart}
                                className="hover:scale-110 transition-transform"
                            >
                                <X className="w-6 h-6 stroke-[1.5px]" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-8 space-y-8">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4">
                                    <span className="text-4xl">Empty</span>
                                    <p className="text-xs uppercase tracking-widest">Discover our collection</p>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex gap-6">
                                        {/* Image */}
                                        <div className="relative w-24 h-32 bg-gray-100 shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover grayscale"
                                            />
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <h3 className="font-medium text-sm tracking-wide uppercase max-w-[140px] leading-tight">
                                                        {item.name}
                                                    </h3>
                                                    <span className="text-sm font-serif">
                                                        ${item.price}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-1">{item.category}</p>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                <div className="flex items-center border border-black/10 h-8">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="w-8 h-full flex items-center justify-center hover:bg-gray-50"
                                                    >
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="w-8 text-center text-xs">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="w-8 h-full flex items-center justify-center hover:bg-gray-50"
                                                    >
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>

                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-xs underline text-gray-400 hover:text-red-500 transition-colors"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-8 border-t border-black/5 bg-gray-50">
                                <div className="flex justify-between items-end mb-6">
                                    <span className="text-xs uppercase tracking-widest text-gray-500">Total</span>
                                    <span className="font-serif text-3xl">${total}</span>
                                </div>
                                <Link href="/checkout" onClick={toggleCart}>
                                    <button className="w-full h-14 bg-black text-white uppercase tracking-widest text-xs hover:bg-neutral-800 transition-colors">
                                        Checkout
                                    </button>
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
