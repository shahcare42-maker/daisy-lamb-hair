"use client";

import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Services", href: "#services" },
        { name: "Gallery", href: "#gallery" },
        { name: "Products", href: "#products" },
        { name: "Book Appointment", href: "#book", highlight: true },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header className="sticky top-0 z-50 w-full bg-stone-50/80 backdrop-blur-md border-b border-stone-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo / Brand */}
                    <div className="flex-shrink-0 flex items-center gap-3">
                        <div className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center text-white font-serif italic text-xl">
                            DL
                        </div>
                        <Link href="/" className="text-2xl font-serif text-stone-900 tracking-wide">
                            Daisy Lamb Hair
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-sm tracking-widest uppercase transition-colors duration-200 ${link.highlight
                                    ? "bg-stone-900 text-white px-5 py-2.5 rounded-full hover:bg-stone-800"
                                    : "text-stone-600 hover:text-stone-900"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Phone */}
                    <div className="hidden md:flex items-center gap-2 text-stone-600">
                        <Phone size={16} />
                        <a href="tel:01512634935" className="text-sm font-medium tracking-wider">
                            0151 263 4935
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-stone-600 hover:text-stone-900 focus:outline-none p-2"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-stone-50 border-t border-stone-200 absolute w-full max-h-[calc(100vh-5rem)] overflow-y-auto shadow-xl">
                    <div className="px-4 pt-2 pb-6 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className={`block px-3 py-4 text-base font-medium uppercase tracking-wider text-center border-b border-stone-100 ${link.highlight
                                    ? "text-stone-900 font-bold bg-stone-100/50 mt-4 rounded-lg border-none"
                                    : "text-stone-600 hover:text-stone-900 hover:bg-stone-100/50"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="flex items-center justify-center gap-2 text-stone-600 pt-6">
                            <Phone size={18} />
                            <a href="tel:01512634935" className="font-medium tracking-wider text-lg">
                                0151 263 4935
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
