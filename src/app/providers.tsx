"use client";

import { ReactNode } from "react";
import { AdminProvider } from "../context/AdminContext";
import { CartProvider } from "../context/CartContext";
import { WishlistProvider } from "../context/WishlistContext";

export function Providers({ children }: { children: ReactNode }) {
    return (
        <AdminProvider>
            <CartProvider>
                <WishlistProvider>
                    {children}
                </WishlistProvider>
            </CartProvider>
        </AdminProvider>
    );
}
