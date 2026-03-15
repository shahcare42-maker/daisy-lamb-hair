"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi there! I'm the Daisy Lamb Hair assistant. How can I help you today?", isBot: true }
    ]);
    const [inputText, setInputText] = useState("");

    const handleSend = () => {
        if (!inputText.trim()) return;

        // Add user message
        const newMessages = [...messages, { text: inputText, isBot: false }];
        setMessages(newMessages);
        setInputText("");

        // Bot response logic
        setTimeout(() => {
            let response = "I'm still learning! Please feel free to call us at 0151 263 4935 or use our contact form for anything specific.";
            const lowerInput = inputText.toLowerCase();

            if (lowerInput.includes("service") || lowerInput.includes("what do you do")) {
                response = "We offer hair colouring, hair extensions, hair styling, hair wanding, and specialized hair treatments.";
            } else if (lowerInput.includes("extension") || lowerInput.includes("how much")) {
                response = "Pricing for hair extensions varies based on length and volume. Please book an expert consultation for an accurate quote!";
            } else if (lowerInput.includes("book") || lowerInput.includes("appointment")) {
                response = "You can easily book an appointment by clicking the 'Book Appointment' button at the top of the page. You can choose to pay a 50% deposit or the full amount to secure your slot.";
            } else if (lowerInput.includes("location") || lowerInput.includes("where")) {
                response = "We are located at 92 Holt Road, Liverpool L7 2PR.";
            } else if (lowerInput.includes("hours") || lowerInput.includes("open")) {
                response = "Please check our booking calendar for available styling slots!";
            } else if (lowerInput.includes("deposit") || lowerInput.includes("pay")) {
                response = "To secure your appointment, you can either pay a 50% booking deposit or the full service amount when booking online. The remaining balance can be paid during your visit.";
            }

            setMessages((prev) => [...prev, { text: response, isBot: true }]);
        }, 600);
    };

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 p-4 bg-stone-900 text-white rounded-full shadow-2xl hover:bg-stone-800 transition-transform hover:scale-105 z-50 ${isOpen ? 'hidden' : 'flex'}`}
                aria-label="Open chat assistant"
            >
                <MessageCircle size={28} />
            </button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden border border-stone-200 flex flex-col h-[500px] max-h-[80vh]"
                    >
                        {/* Header */}
                        <div className="bg-stone-900 text-white p-4 flex justify-between items-center">
                            <div>
                                <h3 className="font-medium tracking-wide">Daisy Lamb Assistant</h3>
                                <p className="text-xs text-stone-300">Typically replies instantly</p>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-stone-300 hover:text-white hover:bg-white/10 p-1 rounded-md transition-colors"
                                aria-label="Close chat"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                                    <div
                                        className={`max-w-[85%] rounded-2xl p-3 text-sm ${msg.isBot
                                                ? 'bg-white border border-stone-200 text-stone-700 rounded-tl-sm shadow-sm'
                                                : 'bg-stone-900 text-white rounded-tr-sm shadow-sm'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-white border-t border-stone-200 flex gap-2">
                            <input
                                type="text"
                                placeholder="Type your message..."
                                className="flex-1 border border-stone-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent transition-all"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <button
                                onClick={handleSend}
                                className="bg-stone-900 text-white p-2 rounded-full hover:bg-stone-800 transition-colors flex items-center justify-center shrink-0"
                                aria-label="Send message"
                            >
                                <Send size={18} className="-ml-0.5" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
