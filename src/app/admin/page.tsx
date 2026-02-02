"use client";

import { useAdmin } from "@/context/AdminContext";
import { useState } from "react";
import { Category, Product } from "@/data/mockProducts";
import { Trash, Plus, AlertCircle } from "lucide-react";
import Image from "next/image";

export default function AdminPage() {
    const { role, products, deleteProduct, addProduct, resetDatabase } = useAdmin();
    const [showAddForm, setShowAddForm] = useState(false);

    // Simple Form State
    const [newProduct, setNewProduct] = useState<Partial<Product>>({
        name: "",
        price: 0,
        category: "Apparel",
        description: "",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" // Default placeholder
    });

    if (role !== "admin") {
        return (
            <main className="min-h-screen pt-32 flex items-center justify-center bg-white">
                <div className="text-center space-y-4">
                    <AlertCircle className="w-12 h-12 mx-auto text-gray-300" />
                    <h1 className="font-serif text-3xl">RESTRICTED ACCESS</h1>
                    <p className="text-xs uppercase tracking-widest text-gray-500">
                        Please switch to Admin Role in Navbar
                    </p>
                </div>
            </main>
        );
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newProduct.name || !newProduct.price) return;

        addProduct({
            ...(newProduct as Product),
            id: Math.random().toString(36).substr(2, 9),
        });

        setShowAddForm(false);
        setNewProduct({ ...newProduct, name: "", price: 0 });
    };

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-[1200px] mx-auto bg-white">
            <div className="flex justify-between items-end mb-12 border-b border-black/10 pb-8">
                <div>
                    <h1 className="font-serif text-4xl mb-2">DASHBOARD</h1>
                    <p className="text-xs uppercase tracking-widest text-gray-500">
                        Inventory Management
                    </p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={resetDatabase}
                        className="text-xs uppercase tracking-widest text-red-500 hover:underline"
                    >
                        Reset DB
                    </button>
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="flex items-center gap-2 bg-black text-white px-6 py-3 text-xs uppercase tracking-widest hover:bg-neutral-800"
                    >
                        <Plus className="w-4 h-4" /> Add Product
                    </button>
                </div>
            </div>

            {/* Add Form Overlay */}
            {showAddForm && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white p-8 w-full max-w-md shadow-2xl border border-black/10">
                        <h2 className="font-serif text-2xl mb-6">NEW ITEM</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                placeholder="Product Name"
                                className="w-full p-3 border border-gray-200 text-xs tracking-wide focus:outline-none focus:border-black"
                                value={newProduct.name}
                                onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                            />
                            <div className="flex gap-4">
                                <input
                                    type="number"
                                    placeholder="Price"
                                    className="w-1/2 p-3 border border-gray-200 text-xs tracking-wide focus:outline-none focus:border-black"
                                    value={newProduct.price || ''}
                                    onChange={e => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                                />
                                <select
                                    className="w-1/2 p-3 border border-gray-200 text-xs tracking-wide focus:outline-none focus:border-black bg-white"
                                    value={newProduct.category}
                                    onChange={e => setNewProduct({ ...newProduct, category: e.target.value as Category })}
                                >
                                    <option value="Apparel">Apparel</option>
                                    <option value="Footwear">Footwear</option>
                                    <option value="Accessories">Accessories</option>
                                    <option value="Leather">Leather</option>
                                </select>
                            </div>
                            <textarea
                                placeholder="Description"
                                className="w-full p-3 border border-gray-200 text-xs tracking-wide focus:outline-none focus:border-black h-24 resize-none"
                                value={newProduct.description}
                                onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                            />
                            <div className="flex gap-2 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowAddForm(false)}
                                    className="w-1/2 py-3 border border-black text-xs uppercase tracking-widest hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="w-1/2 py-3 bg-black text-white text-xs uppercase tracking-widest hover:bg-neutral-800"
                                >
                                    Save Item
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* List */}
            <div className="space-y-4">
                <div className="grid grid-cols-12 text-xs uppercase tracking-widest text-gray-400 pb-2 border-b border-gray-100">
                    <div className="col-span-1">Image</div>
                    <div className="col-span-5">Product</div>
                    <div className="col-span-2">Category</div>
                    <div className="col-span-2">Price</div>
                    <div className="col-span-2 text-right">Actions</div>
                </div>

                {products.map((product) => (
                    <div key={product.id} className="grid grid-cols-12 items-center py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors">
                        <div className="col-span-1 relative h-12 w-9 bg-gray-100">
                            <Image src={product.image} alt={product.name} fill className="object-cover" />
                        </div>
                        <div className="col-span-5 font-medium text-sm pl-4">{product.name}</div>
                        <div className="col-span-2 text-xs text-gray-500 uppercase">{product.category}</div>
                        <div className="col-span-2 font-serif">${product.price}</div>
                        <div className="col-span-2 text-right">
                            <button
                                onClick={() => deleteProduct(product.id)}
                                className="text-gray-300 hover:text-red-500 transition-colors"
                            >
                                <Trash className="w-4 h-4 ml-auto" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
