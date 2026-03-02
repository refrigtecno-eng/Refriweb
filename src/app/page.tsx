import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Sectors } from "@/components/sections/Sectors";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Solutions } from "@/components/sections/Solutions";
import { Services } from "@/components/sections/Services";
import { Maintenance } from "@/components/sections/Maintenance";
import { Equipment } from "@/components/sections/Equipment";
import { Contact } from "@/components/sections/Contact";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
    return (
        <main className="relative min-h-screen bg-white">
            <Navbar />
            <Hero />
            <About />
            <Sectors />
            <WhyChooseUs />
            <Solutions />
            <Services />
            <Maintenance />
            <Equipment />
            {/* Why Choose Us could be a small component or part of About/Hero, but for now we follow the design provided */}
            <Contact />
            <WhatsAppButton phoneNumber="18094928529" message="Hola, me gustaría más información sobre sus servicios." />
        </main>
    );
}
