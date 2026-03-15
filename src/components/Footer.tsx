import Link from "next/link";
import { Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-stone-950 text-stone-300 py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">

                    {/* Brand & About */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-serif text-white tracking-wide">Daisy Lamb Hair</h3>
                        <p className="text-stone-400 leading-relaxed max-w-sm">
                            Daisy Lamb Hair is a professional Liverpool hair salon specialising in hair colouring, extensions and modern styling. Our experienced stylists are passionate about helping every client achieve beautiful and confident results.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://instagram.com/daisylamb_hair_" target="_blank" rel="noopener noreferrer" className="p-2 bg-stone-900 rounded-full hover:bg-stone-800 transition-colors text-white" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6 md:px-8">
                        <h4 className="text-lg uppercase tracking-widest text-white font-medium">Quick Links</h4>
                        <ul className="space-y-3">
                            {['Services', 'Gallery', 'Products', 'Book Appointment', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-white transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div className="space-y-6">
                        <h4 className="text-lg uppercase tracking-widest text-white font-medium">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="shrink-0 mt-1 text-stone-500" size={18} />
                                <span>92 Holt Road<br />Liverpool, L7 2PR</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="shrink-0 text-stone-500" size={18} />
                                <a href="tel:01512634935" className="hover:text-white transition-colors">0151 263 4935</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="shrink-0 text-stone-500" size={18} />
                                <a href="mailto:hello@daisylambhair.com" className="hover:text-white transition-colors">hello@daisylambhair.com</a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="mt-16 pt-8 border-t border-stone-800 text-center text-sm text-stone-500">
                    <p>&copy; {new Date().getFullYear()} Daisy Lamb Hair. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
