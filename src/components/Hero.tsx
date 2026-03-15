import Image from "next/image";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image Setup */}
            <div className="absolute inset-0 z-0">
                {/* Placeholder image from a reliable URL for hair styling */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2000&auto=format&fit=crop')" }}
                />
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply" />
            </div>

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white max-w-4xl tracking-tight leading-tight mb-6">
                    Luxury Hair Styling & Extensions in Liverpool
                </h1>

                <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-10 font-light tracking-wide leading-relaxed">
                    Daisy Lamb Hair offers professional hair colouring, extensions and styling services delivered by fully qualified stylists dedicated to helping you achieve your perfect look.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-4">
                    <Link
                        href="#book"
                        className="px-8 py-4 bg-white text-stone-900 hover:bg-stone-100 transition-colors uppercase tracking-widest text-sm font-semibold min-w-[200px]"
                    >
                        Book Appointment
                    </Link>
                    <Link
                        href="#services"
                        className="px-8 py-4 bg-transparent border border-white text-white hover:bg-white/10 transition-colors uppercase tracking-widest text-sm font-semibold min-w-[200px]"
                    >
                        View Services
                    </Link>
                </div>
            </div>
        </section>
    );
}
