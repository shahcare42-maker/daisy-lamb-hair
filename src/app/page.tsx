import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { Products } from "@/components/Products";
import { Booking } from "@/components/Booking";
import { CancellationPolicy } from "@/components/CancellationPolicy";
import { InstagramFeed } from "@/components/InstagramFeed";
import { ContactMap } from "@/components/ContactMap";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Products />
      <Booking />
      <CancellationPolicy />
      <InstagramFeed />
      <ContactMap />
    </div>
  );
}
