"use client";

import { useState } from "react";
import { CheckCircle2, CreditCard, Lock } from "lucide-react";

export function Booking() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        service: "",
        date: "",
        time: "",
        message: ""
    });
    const [paymentOption, setPaymentOption] = useState<"deposit" | "full" | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const services = [
        { name: "Hair Colouring", price: 70 },
        { name: "Hair Extensions", price: 150 },
        { name: "Hair Styling", price: 40 },
        { name: "Hair Wanding", price: 30 },
        { name: "Hair Treatments", price: 25 },
        { name: "Consultation", price: 0 }
    ];

    const selectedService = services.find(s => s.name === formData.service);
    const price = selectedService ? selectedService.price : 0;
    const deposit = price / 2;

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        if (step === 1 && formData.name && formData.phone && formData.service && formData.date && formData.time) {
            setStep(2);
        }
    };

    const handlePaymentSubmit = () => {
        if (!paymentOption) return;
        setStep(3); // Go to mock payment form
    };

    const handleMockCheckout = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        // Simulate network delay
        setTimeout(() => {
            setIsProcessing(false);
            setStep(4);
        }, 1500);
    };

    return (
        <section id="book" className="py-24 bg-stone-900 border-t border-stone-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 shadow-2xl rounded-sm">

                    <div className="text-center mb-10">
                        <h2 className="text-sm font-bold tracking-[0.2em] text-stone-500 uppercase mb-4">Secure Your Slot</h2>
                        <h3 className="text-3xl font-serif text-stone-900 tracking-wide">Book an Appointment</h3>
                    </div>

                    {/* Step 1: Booking Details */}
                    {step === 1 && (
                        <form onSubmit={handleNext} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Full Name *</label>
                                    <input required type="text" className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-stone-900"
                                        value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Phone Number *</label>
                                    <input required type="tel" className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-stone-900"
                                        value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                                    <input type="email" className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-stone-900"
                                        value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Service Selection *</label>
                                    <select required className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-stone-900 bg-white"
                                        value={formData.service} onChange={e => setFormData({ ...formData, service: e.target.value })}>
                                        <option value="" disabled>Select a service</option>
                                        {services.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Preferred Date *</label>
                                    <input required type="date" className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-stone-900"
                                        value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Preferred Time *</label>
                                    <input required type="time" className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-stone-900"
                                        value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">Additional Message (Optional)</label>
                                <textarea rows={4} className="w-full border border-stone-300 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-stone-900 resize-none"
                                    value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}></textarea>
                            </div>

                            <button type="submit" className="w-full bg-stone-900 text-white py-4 font-semibold tracking-widest uppercase text-sm hover:bg-stone-800 transition-colors">
                                Continue to Payment
                            </button>
                        </form>
                    )}

                    {/* Step 2: Payment Selection */}
                    {step === 2 && selectedService && (
                        <div className="space-y-8">
                            <div className="bg-stone-50 p-6 border border-stone-200 rounded-sm">
                                <h4 className="font-serif text-xl mb-4 text-stone-900">Appointment Summary</h4>
                                <div className="space-y-2 text-stone-600 text-sm">
                                    <p><span className="font-medium text-stone-900">Service:</span> {formData.service} (£{price})</p>
                                    <p><span className="font-medium text-stone-900">When:</span> {formData.date} at {formData.time}</p>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-medium text-stone-900 mb-4">Select Payment Option</h4>

                                <div className="space-y-4">
                                    <label className={`block border p-5 rounded-sm cursor-pointer transition-all ${paymentOption === 'deposit' ? 'border-stone-900 bg-stone-50 ring-1 ring-stone-900' : 'border-stone-200 hover:border-stone-400'}`}>
                                        <div className="flex items-start gap-4">
                                            <input type="radio" name="payment" className="mt-1" checked={paymentOption === 'deposit'} onChange={() => setPaymentOption('deposit')} />
                                            <div>
                                                <span className="block font-medium text-stone-900 mb-1">Pay 50% Deposit (£{deposit})</span>
                                                <span className="block text-sm text-stone-500">Pay half now to secure your slot. The remaining £{price - deposit} will be paid at the salon.</span>
                                            </div>
                                        </div>
                                    </label>

                                    <label className={`block border p-5 rounded-sm cursor-pointer transition-all ${paymentOption === 'full' ? 'border-stone-900 bg-stone-50 ring-1 ring-stone-900' : 'border-stone-200 hover:border-stone-400'}`}>
                                        <div className="flex items-start gap-4">
                                            <input type="radio" name="payment" className="mt-1" checked={paymentOption === 'full'} onChange={() => setPaymentOption('full')} />
                                            <div>
                                                <span className="block font-medium text-stone-900 mb-1">Pay Full Amount (£{price})</span>
                                                <span className="block text-sm text-stone-500">Pay 100% online now. No payment required in the salon.</span>
                                            </div>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button onClick={() => setStep(1)} className="w-1/3 border border-stone-300 text-stone-600 py-4 font-semibold tracking-widest uppercase text-sm hover:bg-stone-50 transition-colors">
                                    Back
                                </button>
                                <button onClick={handlePaymentSubmit} disabled={!paymentOption} className="w-2/3 bg-stone-900 text-white py-4 font-semibold tracking-widest uppercase text-sm hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                                    Proceed to Checkout
                                </button>
                            </div>

                        </div>
                    )}

                    {/* Step 3: Mock Payment Form */}
                    {step === 3 && (
                        <div className="space-y-8">
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center justify-center p-3 bg-stone-100 rounded-full mb-4">
                                    <Lock className="text-stone-900" size={24} />
                                </div>
                                <h4 className="text-xl font-serif text-stone-900 mb-2">Secure Payment</h4>
                                <p className="text-stone-500 text-sm">
                                    Amount due: <span className="font-medium text-stone-900">£{paymentOption === 'deposit' ? deposit : price}.00</span>
                                </p>
                            </div>

                            <form onSubmit={handleMockCheckout} className="max-w-md mx-auto space-y-6">
                                <div className="p-6 border border-stone-200 rounded-sm bg-stone-50 space-y-4">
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
                                            defaultValue={formData.name}
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button type="button" onClick={() => setStep(2)} className="w-1/3 border border-stone-300 text-stone-600 py-4 font-semibold tracking-widest uppercase text-sm hover:bg-stone-50 transition-colors" disabled={isProcessing}>
                                        Back
                                    </button>
                                    <button type="submit" disabled={isProcessing} className="w-2/3 flex justify-center items-center gap-2 bg-stone-900 text-white py-4 font-semibold tracking-widest uppercase text-sm hover:bg-stone-800 transition-colors disabled:bg-stone-400 disabled:cursor-not-allowed">
                                        {isProcessing ? "Processing..." : `Pay £${paymentOption === 'deposit' ? deposit : price}.00`}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Step 4: Success Confirmation */}
                    {step === 4 && (
                        <div className="text-center py-10 space-y-6 border border-stone-200 p-8 rounded-sm bg-stone-50">
                            <div className="flex justify-center text-green-700">
                                <CheckCircle2 size={64} />
                            </div>
                            <div>
                                <h4 className="text-2xl font-serif text-stone-900 mb-4">Payment Successful</h4>
                                <p className="text-stone-700 text-lg">Your appointment at Daisy Lamb Hair has been confirmed.</p>
                                {paymentOption === 'deposit' && (
                                    <p className="text-stone-500 mt-2">The remaining balance of £{price - deposit} will be paid during your visit.</p>
                                )}
                            </div>
                            <button onClick={() => { setStep(1); setFormData({ ...formData, service: "", date: "", time: "", message: "" }); setPaymentOption(null); }} className="mt-8 px-8 py-3 bg-stone-900 text-white rounded-sm text-sm tracking-widest uppercase hover:bg-stone-800 transition-colors">
                                Book Another Appointment
                            </button>
                        </div>
                    )}

                </div>
            </div>
        </section>
    );
}
