import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Services() {
    const servicesList = [
        {
            name: "Hair Colouring",
            description: "Expert balayage, highlights, full tints, and colour corrections using premium salon products.",
            price: "From £70",
            image: "/images/hair_colour.png"
        },
        {
            name: "Hair Extensions",
            description: "Professional fitting, maintenance, and removal using top-tier natural hair extensions.",
            price: "By Consultation",
            image: "/images/gallery_2.png"
        },
        {
            name: "Hair Styling",
            description: "Signature blow dries, updos, and styling for special events and everyday glam.",
            price: "From £40",
            image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "Hair Wanding",
            description: "Beautiful, long-lasting curls and waves created with professional heated styling tools.",
            price: "From £30",
            image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "Hair Treatments",
            description: "Deep conditioning and restorative treatments to bring life and shine back to your hair.",
            price: "From £25",
            image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "Consultations",
            description: "Sit down with an expert stylist to discuss your hair goals before committing to a service.",
            price: "Free",
            image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop"
        }
    ];

    return (
        <section id="services" className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-[0.2em] text-stone-500 uppercase mb-4">Our Expertise</h2>
                    <h3 className="text-4xl font-serif text-stone-900 tracking-wide">Signature Services</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
                    {servicesList.map((service, index) => (
                        <div key={index} className="group flex flex-col items-center text-center">
                            <div className="w-full aspect-[4/5] overflow-hidden mb-6 relative">
                                <Image
                                    src={service.image}
                                    alt={service.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                                />
                            </div>
                            <h4 className="text-2xl font-serif text-stone-900 mb-2">{service.name}</h4>
                            <p className="text-stone-600 mb-4 px-4 text-sm leading-relaxed max-w-sm">
                                {service.description}
                            </p>
                            <div className="text-stone-900 font-medium mb-4 tracking-wider uppercase text-sm">
                                {service.price}
                            </div>
                            <Link
                                href="#book"
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-500 hover:text-stone-900 transition-colors"
                                aria-label={`Book ${service.name} appointment`}
                            >
                                Book Appointment <ArrowRight size={16} />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
