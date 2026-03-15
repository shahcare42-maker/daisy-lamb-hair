import { ShieldAlert } from "lucide-react";

export function CancellationPolicy() {
    return (
        <section className="py-20 bg-stone-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 shadow-sm rounded-sm border-t-4 border-stone-900">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <ShieldAlert className="text-stone-900" size={28} />
                        <h3 className="text-2xl font-serif text-stone-900">Cancellation Policy</h3>
                    </div>

                    <div className="space-y-4 text-stone-600 text-center leading-relaxed">
                        <p>
                            To secure your appointment at Daisy Lamb Hair, a booking deposit of 50% may be required at the time of booking.
                        </p>
                        <p>
                            Appointments cancelled with <span className="font-semibold text-stone-900">less than 24 hours notice</span> may result in the deposit being non-refundable.
                        </p>
                        <p className="text-sm text-stone-500 pt-4 mt-4 border-t border-stone-100">
                            This policy helps protect our stylists’ time and ensures fair availability for all our clients. Thank you for your understanding.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
