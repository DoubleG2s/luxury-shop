"use client";

import { useCart } from "@/context/CartContext";
import { useEffect } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function ConfirmationPage() {
    const { removeItem, items } = useCart();

    useEffect(() => {
        // Clear cart on mount
        items.forEach(item => removeItem(item.id));
    }, []);

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-white p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center mb-8"
            >
                <Check className="w-10 h-10" />
            </motion.div>

            <h1 className="font-serif text-4xl md:text-5xl mb-4 text-center">ORDER CONFIRMED</h1>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-8 max-w-md text-center leading-relaxed">
                Thank you for your purchase. Your order #LX-{Math.floor(Math.random() * 10000)} has been received and is being processed with the utmost care.
            </p>

            <Link href="/">
                <button className="px-12 py-4 border border-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                    Return Home
                </button>
            </Link>
        </main>
    );
}
