import Image from "next/image";

export function Gallery() {
    const images = [
        "/images/gallery_1.png", // Blonde balayage
        "/images/gallery_2.png", // Extensions side
        "/images/gallery_3.png", // Updo
        "https://images.unsplash.com/photo-1501699169021-3759ee435d66?q=80&w=800&auto=format&fit=crop", // Brunette shine
        "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=800&auto=format&fit=crop", // Curls
        "/images/gallery_6.png", // Bob style
    ];

    return (
        <section id="gallery" className="py-24 bg-stone-950 text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-sm font-bold tracking-[0.2em] text-stone-400 uppercase mb-4">Transformations</h2>
                        <h3 className="text-4xl font-serif tracking-wide">Before & After Gallery</h3>
                        <p className="mt-4 text-stone-400">Discover the beautiful results created by our expert team.</p>
                    </div>
                    <a
                        href="https://instagram.com/daisylamb_hair_"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-stone-300 transition-colors uppercase tracking-widest text-sm font-semibold whitespace-nowrap"
                    >
                        Follow on Instagram →
                    </a>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4">
                    {images.map((src, index) => (
                        <div key={index} className="relative aspect-square overflow-hidden group cursor-pointer">
                            <Image
                                src={src}
                                alt={`Hair transformation gallery image ${index + 1}`}
                                fill
                                className="object-cover group-hover:scale-110 group-hover:opacity-80 transition-all duration-700 ease-out"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
