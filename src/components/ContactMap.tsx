import { MapPin, Phone, Mail } from "lucide-react";

export function ContactMap() {
    return (
        <section id="contact" className="py-24 bg-white border-t border-stone-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Contact Details */}
                    <div className="space-y-8 max-w-lg">
                        <div>
                            <h2 className="text-sm font-bold tracking-[0.2em] text-stone-500 uppercase mb-4">Get In Touch</h2>
                            <h3 className="text-4xl font-serif text-stone-900 tracking-wide mb-6">Visit Our Salon</h3>
                            <p className="text-stone-600 leading-relaxed">
                                Whether you’re looking for a fresh cut, a complete colour transformation, or expert extensions, our doors are open. Get in touch to schedule a consultation.
                            </p>
                        </div>

                        <div className="space-y-6 pt-6 border-t border-stone-100">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-stone-100 rounded-full shrink-0">
                                    <MapPin className="text-stone-900" size={24} />
                                </div>
                                <div>
                                    <h4 className="font-medium text-stone-900 mb-1">Location</h4>
                                    <p className="text-stone-600">92 Holt Road<br />Liverpool, L7 2PR</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-stone-100 rounded-full shrink-0">
                                    <Phone className="text-stone-900" size={24} />
                                </div>
                                <div>
                                    <h4 className="font-medium text-stone-900 mb-1">Phone</h4>
                                    <a href="tel:01512634935" className="text-stone-600 hover:text-stone-900 transition-colors">
                                        0151 263 4935
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-stone-100 rounded-full shrink-0">
                                    <Mail className="text-stone-900" size={24} />
                                </div>
                                <div>
                                    <h4 className="font-medium text-stone-900 mb-1">Email</h4>
                                    <a href="mailto:hello@daisylambhair.com" className="text-stone-600 hover:text-stone-900 transition-colors">
                                        hello@daisylambhair.com
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Embed */}
                    <div className="w-full h-[400px] lg:h-[500px] bg-stone-200 rounded-sm overflow-hidden shadow-sm relative">
                        {/* Standard Google Maps iframe Embed */}
                        <iframe
                            src="https://maps.google.com/maps?q=92+Holt+Rd,+Liverpool+L7+2PR,+UK&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            className="w-full h-full border-0 absolute inset-0"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Daisy Lamb Hair Salon Location"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}
