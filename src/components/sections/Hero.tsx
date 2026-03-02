"use client";

import Image from "next/image";
import { Snowflake, Building2, Store, Factory, HardHat, ChevronRight, Phone } from "lucide-react";
import { Button } from "../ui/Button";

export function Hero() {
    const sectors = [
        { icon: <Building2 className="w-6 h-6" />, label: "Empresarial" },
        { icon: <Store className="w-6 h-6" />, label: "Comercial" },
        { icon: <Factory className="w-6 h-6" />, label: "Industrial" },
        { icon: <HardHat className="w-6 h-6" />, label: "Construcción" },
    ];

    return (
        <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a4a7a] via-[#0d5a8f] to-[#0ea5e9]">
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                    }}
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 text-center">
                <div className="flex justify-center mb-8 animate-fade-in">
                    <div className="relative w-64 h-24 md:w-96 md:h-32">
                        <Image
                            src="/logo-v2.png"
                            alt="Refrigtecno SRL Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                    Refrigtecno <span className="text-brand-blue">SRL</span>
                </h1>

                <p className="text-2xl md:text-3xl font-semibold text-brand-blue mb-6 italic">
                    &quot;Tu confort es nuestro compromiso.&quot;
                </p>

                <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                    Soluciones integrales de climatización, refrigeración y mantenimiento programado. Brindamos servicios adaptados a cada sector, garantizando eficiencia, seguridad y continuidad operativa.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-10">
                    {sectors.map((sector, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all cursor-default"
                        >
                            {sector.icon}
                            <span className="text-white font-medium">{sector.label}</span>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        size="lg"
                        className="bg-white text-[#0a4a7a] hover:bg-white/90"
                        onClick={() => document.getElementById("soluciones")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        Nuestros Servicios
                        <ChevronRight className="w-5 h-5 ml-2" />
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="border-white text-white hover:bg-white/10"
                        onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        <Phone className="w-5 h-5 mr-2" />
                        Contáctanos
                    </Button>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
                <div className="w-8 h-12 rounded-full border-2 border-white flex items-start justify-center p-2">
                    <div className="w-1 h-2 bg-white rounded-full" />
                </div>
            </div>
        </section>
    );
}
