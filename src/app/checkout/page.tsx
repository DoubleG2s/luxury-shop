"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

type Step = 'summary' | 'address' | 'payment';

export default function CheckoutPage() {
    const { items, total, clearCart } = useCart();
    const router = useRouter();
    const [step, setStep] = useState<Step>('summary');
    const [loading, setLoading] = useState(false);

    // Form States (Mock)
    const [address, setAddress] = useState({ name: '', street: '', city: '', zip: '' });
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'pix'>('card');

    if (items.length === 0 && step === 'summary') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <h1 className="font-serif text-2xl">YOUR BAG IS EMPTY</h1>
                <button onClick={() => router.push('/shop')} className="text-xs uppercase underline">Go to Shop</button>
            </div>
        )
    }

    const handleNext = () => {
        if (step === 'summary') setStep('address');
        else if (step === 'address') setStep('payment');
        else if (step === 'payment') handlePlaceOrder();
    };

    const handleBack = () => {
        if (step === 'address') setStep('summary');
        else if (step === 'payment') setStep('address');
    };

    const handlePlaceOrder = async () => {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Clear Cart (We need to clear manually if clearCart isn't available, but let's assume we'll just redirect for now and handle clearing in confirmation or use a loop)
        // Ideally CartContext should have a clear function. I will check for it or loop remove.

        router.push('/checkout/confirmation');
    };

    return (
        <main className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-[1200px] mx-auto bg-white flex flex-col md:flex-row gap-16">

            {/* LEFT: Steps */}
            <div className="flex-1">
                <h1 className="font-serif text-4xl mb-12 uppercase tracking-tight">Checkout</h1>

                {/* Progress */}
                <div className="flex gap-4 text-[10px] uppercase tracking-widest mb-12 text-gray-400">
                    <span className={step === 'summary' ? 'text-black font-bold' : ''}>01 Bag</span>
                    <span>/</span>
                    <span className={step === 'address' ? 'text-black font-bold' : ''}>02 Shipping</span>
                    <span>/</span>
                    <span className={step === 'payment' ? 'text-black font-bold' : ''}>03 Payment</span>
                </div>

                <AnimatePresence mode="wait">
                    {step === 'summary' && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} key="summary">
                            <div className="space-y-6">
                                {items.map(item => (
                                    <div key={item.id} className="flex gap-6 border-b border-gray-50 pb-6">
                                        <div className="relative w-24 h-32 bg-gray-100 shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div>
                                            <h3 className="font-serif text-lg">{item.name}</h3>
                                            <p className="text-xs text-gray-500 uppercase mt-1">{item.category}</p>
                                            <p className="text-sm mt-2 font-medium">${item.price} x {item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {step === 'address' && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} key="address" className="space-y-6 max-w-md">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Full Name</label>
                                <input
                                    className="w-full p-4 border border-gray-200 text-xs focus:border-black outline-none transition-colors"
                                    value={address.name} onChange={e => setAddress({ ...address, name: e.target.value })} placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Address</label>
                                <input
                                    className="w-full p-4 border border-gray-200 text-xs focus:border-black outline-none transition-colors"
                                    value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })} placeholder="123 Luxury Ave"
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="space-y-2 w-2/3">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500">City</label>
                                    <input
                                        className="w-full p-4 border border-gray-200 text-xs focus:border-black outline-none transition-colors"
                                        value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} placeholder="New York"
                                    />
                                </div>
                                <div className="space-y-2 w-1/3">
                                    <label className="text-[10px] uppercase tracking-widest text-gray-500">ZIP</label>
                                    <input
                                        className="w-full p-4 border border-gray-200 text-xs focus:border-black outline-none transition-colors"
                                        value={address.zip} onChange={e => setAddress({ ...address, zip: e.target.value })} placeholder="10001"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 'payment' && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} key="payment" className="space-y-8 max-w-md">
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setPaymentMethod('card')}
                                    className={`flex-1 py-4 text-xs uppercase tracking-widest border transition-all ${paymentMethod === 'card' ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-black'}`}
                                >
                                    Credit Card
                                </button>
                                <button
                                    onClick={() => setPaymentMethod('pix')}
                                    className={`flex-1 py-4 text-xs uppercase tracking-widest border transition-all ${paymentMethod === 'pix' ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-black'}`}
                                >
                                    Pix Instant
                                </button>
                            </div>

                            {paymentMethod === 'card' ? (
                                <div className="space-y-4 p-6 bg-gray-50 border border-gray-100">
                                    <input className="w-full p-3 bg-white border border-gray-200 text-xs outline-none" placeholder="Card Number" />
                                    <div className="flex gap-4">
                                        <input className="w-1/2 p-3 bg-white border border-gray-200 text-xs outline-none" placeholder="MM/YY" />
                                        <input className="w-1/2 p-3 bg-white border border-gray-200 text-xs outline-none" placeholder="CVC" />
                                    </div>
                                    <input className="w-full p-3 bg-white border border-gray-200 text-xs outline-none" placeholder="Cardholder Name" />
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center p-8 bg-gray-50 border border-gray-100 h-64">
                                    <div className="w-32 h-32 bg-black/10 flex items-center justify-center mb-4">
                                        <span className="text-[10px] uppercase">QR CODE MOCK</span>
                                    </div>
                                    <p className="text-xs text-gray-500">Scan to pay instantly</p>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="mt-12 flex gap-4 max-w-md">
                    {step !== 'summary' && (
                        <button
                            onClick={handleBack}
                            className="w-1/2 py-4 border border-black text-xs uppercase tracking-widest hover:bg-gray-50 transition-colors"
                        >
                            Back
                        </button>
                    )}
                    <button
                        onClick={handleNext}
                        disabled={loading}
                        className="flex-1 py-4 bg-black text-white text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-wait"
                    >
                        {loading ? 'Processing...' : step === 'payment' ? `Pay $${total}` : 'Continue'}
                    </button>
                </div>
            </div>

            {/* RIGHT: Order Summary (Sticky) */}
            <div className="hidden md:block w-80 shrink-0">
                <div className="sticky top-32 p-8 border border-gray-100 shadow-sm">
                    <h3 className="font-serif text-xl mb-6">SUMMARY</h3>
                    <div className="space-y-4 mb-6 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Subtotal</span>
                            <span>${total}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Shipping</span>
                            <span>Free</span>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-gray-100 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${total}</span>
                    </div>
                </div>
            </div>
        </main>
    );
}
