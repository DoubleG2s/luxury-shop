"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product, initialProducts } from "../data/mockProducts";

type Role = "user" | "admin";

interface AdminContextType {
    role: Role;
    products: Product[];
    toggleRole: () => void;
    addProduct: (product: Product) => void;
    deleteProduct: (id: string) => void;
    resetDatabase: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
    const [role, setRole] = useState<Role>("user");
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [isInitialized, setIsInitialized] = useState(false);

    // Load from LocalStorage
    useEffect(() => {
        const savedRole = localStorage.getItem("luxury-role") as Role;
        const savedProducts = localStorage.getItem("luxury-products-v2");

        if (savedRole) setRole(savedRole);
        if (savedProducts) {
            try {
                setProducts(JSON.parse(savedProducts));
            } catch (e) {
                console.error("Failed to parse products", e);
            }
        }
        setIsInitialized(true);
    }, []);

    // Save Role
    useEffect(() => {
        if (isInitialized) localStorage.setItem("luxury-role", role);
    }, [role, isInitialized]);

    // Save Products
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem("luxury-products-v2", JSON.stringify(products));
        }
    }, [products, isInitialized]);

    const toggleRole = () => setRole((prev) => (prev === "user" ? "admin" : "user"));

    const addProduct = (product: Product) => {
        setProducts((prev) => [product, ...prev]);
    };

    const deleteProduct = (id: string) => {
        setProducts((prev) => prev.filter((p) => p.id !== id));
    };

    const resetDatabase = () => {
        setProducts(initialProducts);
        localStorage.removeItem("luxury-products-v2");
    };

    return (
        <AdminContext.Provider
            value={{ role, products, toggleRole, addProduct, deleteProduct, resetDatabase }}
        >
            {children}
        </AdminContext.Provider>
    );
}

export const useAdmin = () => {
    const context = useContext(AdminContext);
    if (!context) throw new Error("useAdmin must be used within an AdminProvider");
    return context;
};
