import Image from "next/image";
import { Instagram } from "lucide-react";

export function InstagramFeed() {
    const posts = [
        { id: 1, image: "/images/gallery_1.png", link: "https://instagram.com/daisylamb_hair_" },
        { id: 2, image: "/images/hair_colour.png", link: "https://instagram.com/daisylamb_hair_" },
        { id: 3, image: "/images/gallery_2.png", link: "https://instagram.com/daisylamb_hair_" },
        { id: 4, image: "/images/gallery_3.png", link: "https://instagram.com/daisylamb_hair_" },
        { id: 5, image: "/images/conditioner.png", link: "https://instagram.com/daisylamb_hair_" },
        { id: 6, image: "/images/gallery_6.png", link: "https://instagram.com/daisylamb_hair_" },
    ];

    return (
        <section className="py-24 bg-white border-t border-stone-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="flex justify-center mb-4 text-stone-900">
                        <Instagram size={32} />
                    </div>
                    <h2 className="text-sm font-bold tracking-[0.2em] text-stone-500 uppercase mb-4">@daisylamb_hair_</h2>
                    <h3 className="text-4xl font-serif text-stone-900 tracking-wide">Follow Our Work on Instagram</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
                    {posts.map((post) => (
                        <a
                            key={post.id}
                            href={post.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative aspect-square overflow-hidden group block"
                        >
                            <Image
                                src={post.image}
                                alt={`Instagram post ${post.id}`}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="text-white flex flex-col items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <Instagram size={24} />
                                    <span className="uppercase tracking-widest text-sm font-semibold">View on Instagram</span>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <a
                        href="https://instagram.com/daisylamb_hair_"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-8 py-4 bg-stone-900 text-white hover:bg-stone-800 transition-colors uppercase tracking-widest text-sm font-semibold"
                    >
                        Follow Us
                    </a>
                </div>
            </div>
        </section>
    );
}
