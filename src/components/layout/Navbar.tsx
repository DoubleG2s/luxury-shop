"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAdmin } from "@/context/AdminContext";
import { ShoppingBag, Menu, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export function Navbar() {
    const { count, toggleCart } = useCart();
    const { role, toggleRole } = useAdmin();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <>
            <nav className="fixed top-0 left-0 w-full h-20 bg-white/90 border-b border-black/5 z-40 flex items-center justify-between px-6 md:px-12 backdrop-blur-none">
                {/* Left: Mobile Menu Trigger (Visible only on mobile) */}
                <button
                    className="md:hidden"
                    onClick={() => setMobileMenuOpen(true)}
                >
                    <Menu className="w-6 h-6 stroke-[1.5px]" />
                </button>

                {/* Center: Brand (Absolute Center) */}
                <Link
                    href="/"
                    className="absolute left-1/2 -translate-x-1/2 font-serif text-2xl tracking-tighter hover:opacity-70 transition-opacity"
                >
                    LUXURY
                </Link>

                {/* Desktop Links (Hidden on Mobile) */}
                <div className="hidden md:flex gap-8 text-xs font-medium tracking-widest uppercase items-center">
                    <Link href="/" className="hover:text-gray-500 transition-colors">Home</Link>
                    <Link href="/shop" className="hover:text-gray-500 transition-colors">Shop</Link>
                    <Link href="/offers" className="hover:text-red-500 transition-colors text-red-600 font-bold">Offers</Link>
                    {role === 'admin' && (
                        <Link href="/admin" className="hover:text-gray-500 transition-colors">Dashboard</Link>
                    )}
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-6">
                    <button
                        onClick={toggleRole}
                        className="hidden md:flex items-center gap-2 text-xs uppercase tracking-widest hover:text-gray-500 transition-colors"
                        title="Switch Role"
                    >
                        {role === 'admin' ? <Shield className="w-4 h-4" /> : null}
                        <span className={role === 'admin' ? "font-bold" : ""}>{role}</span>
                    </button>

                    <button
                        onClick={toggleCart}
                        className="relative group"
                    >
                        <ShoppingBag className="w-5 h-5 stroke-[1.5px] group-hover:stroke-gray-500 transition-colors" />
                        {count > 0 && (
                            <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center">
                                {count}
                            </span>
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center gap-8"
                    >
                        <button
                            onClick={() => setMobileMenuOpen(false)}
                            className="absolute top-6 right-6 text-xl"
                        >
                            ✕
                        </button>
                        <Link href="/" onClick={() => setMobileMenuOpen(false)} className="font-serif text-3xl">Home</Link>
                        <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="font-serif text-3xl">Shop</Link>
                        <button onClick={toggleRole} className="text-xs uppercase tracking-widest border border-black px-4 py-2">
                            Switch to {role === 'admin' ? 'User' : 'Admin'}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
