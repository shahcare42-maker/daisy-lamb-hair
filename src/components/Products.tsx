"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckCircle2, CreditCard, Lock, X } from "lucide-react";

export function Products() {
    const products = [
        {
            name: "Professional Shampoo",
            price: "£24.00",
            image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "Hydrating Conditioner",
            price: "£26.00",
            image: "/images/conditioner.png"
        },
        {
            name: "Hair Treatment Mask",
            price: "£35.00",
            image: "/images/conditioner.png"
        },
        {
            name: "Styling Heat Spray",
            price: "£22.00",
            image: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "Nourishing Hair Oil",
            price: "£32.00",
            image: "/images/conditioner.png"
        },
        {
            name: "Extension Care Kit",
            price: "£45.00",
            image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop"
        }
    ];

    const [selectedProduct, setSelectedProduct] = useState<{ name: string, price: string, image: string } | null>(null);
    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleMockCheckout = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setStep(2);
        }, 1500);
    };

    const closeCheckout = () => {
        setSelectedProduct(null);
        setStep(1);
    };

    return (
        <section id="products" className="py-24 bg-stone-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-[0.2em] text-stone-500 uppercase mb-4">Retail Collection</h2>
                    <h3 className="text-4xl font-serif text-stone-900 tracking-wide">Take The Salon Home</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16">
                    {products.map((product, index) => (
                        <div key={index} className="group flex flex-col items-center text-center">
                            <div className="w-full aspect-[4/5] bg-stone-100 overflow-hidden mb-6 relative rounded-sm flex items-center justify-center p-8">
                                <div className="relative w-full h-full transform group-hover:-translate-y-2 transition-transform duration-500">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-contain mix-blend-multiply"
                                    />
                                </div>
                            </div>
                            <h4 className="text-lg font-serif text-stone-900 mb-2">{product.name}</h4>
                            <p className="text-stone-500 mb-4">{product.price}</p>
                            <button
                                onClick={() => setSelectedProduct(product)}
                                className="px-6 py-2 border border-stone-900 text-stone-900 text-xs tracking-widest uppercase hover:bg-stone-900 hover:text-white transition-colors"
                                aria-label={`Buy ${product.name}`}
                            >
                                Buy Now
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mock Checkout Modal */}
            {selectedProduct && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-sm shadow-2xl max-w-md w-full p-8 relative max-h-[90vh] overflow-y-auto">

                        <button
                            onClick={closeCheckout}
                            className="absolute top-4 right-4 text-stone-400 hover:text-stone-900 transition-colors"
                            aria-label="Close checkout"
                        >
                            <X size={24} />
                        </button>

                        {step === 1 && (
                            <div className="space-y-6">
                                <div className="text-center mb-6">
                                    <div className="inline-flex items-center justify-center p-3 bg-stone-100 rounded-full mb-4">
                                        <Lock className="text-stone-900" size={24} />
                                    </div>
                                    <h4 className="text-xl font-serif text-stone-900 mb-2">Secure Checkout</h4>
                                    <p className="text-stone-500 text-sm">
                                        <span className="font-medium text-stone-900">{selectedProduct.name}</span> — {selectedProduct.price}
                                    </p>
                                </div>

                                <form onSubmit={handleMockCheckout} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 uppercase tracking-widest mb-2">Card Information</label>
                                        <div className="relative">
                                            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                                            <input
                                                required
                                                type="text"
                                                placeholder="0000 0000 0000 0000"
                                                className="w-full pl-10 pr-4 py-3 border border-stone-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-stone-900"
                                                defaultValue="4242 4242 4242 4242"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <input
                                                required
                                                type="text"
                                                placeholder="MM / YY"
                                                className="w-full px-4 py-3 border border-stone-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-stone-900"
                                                defaultValue="12 / 28"
                                            />
                                        </div>
                                        <div>
                                            <input
                                                required
                                                type="text"
                                                placeholder="CVC"
                                                className="w-full px-4 py-3 border border-stone-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-stone-900"
                                                defaultValue="123"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-stone-500 uppercase tracking-widest mb-2 mt-4">Name on Card</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="Name on card"
                                            className="w-full px-4 py-3 border border-stone-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-stone-900"
                                        />
                                    </div>

                                    <button type="submit" disabled={isProcessing} className="w-full flex justify-center items-center gap-2 bg-stone-900 text-white py-4 mt-4 font-semibold tracking-widest uppercase text-sm hover:bg-stone-800 transition-colors disabled:bg-stone-400 disabled:cursor-not-allowed">
                                        {isProcessing ? "Processing..." : `Pay ${selectedProduct.price}`}
                                    </button>
                                </form>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="text-center py-6 space-y-4">
                                <div className="flex justify-center text-green-700 mb-4">
                                    <CheckCircle2 size={64} />
                                </div>
                                <h4 className="text-2xl font-serif text-stone-900">Order Confirmed</h4>
                                <p className="text-stone-700">Thank you for purchasing <span className="font-semibold">{selectedProduct.name}</span>.</p>
                                <p className="text-stone-500 text-sm">You will receive an email confirmation shortly.</p>

                                <button onClick={closeCheckout} className="mt-8 px-8 py-3 w-full bg-stone-900 text-white rounded-sm text-sm tracking-widest uppercase hover:bg-stone-800 transition-colors">
                                    Continue Shopping
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

        </section>
    );
}
