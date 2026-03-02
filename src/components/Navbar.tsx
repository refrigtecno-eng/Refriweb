"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "./ui/Button";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Inicio", href: "#inicio" },
        { name: "Nosotros", href: "#nosotros" },
        { name: "Servicios", href: "#servicios" },
        { name: "Equipos", href: "#equipos" },
        { name: "Mantenimiento", href: "#mantenimiento" },
        { name: "Contacto", href: "#contacto" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-2" : "bg-transparent py-4"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    <a href="#inicio" className="flex items-center gap-2">
                        <div className="relative w-48 h-12 md:w-64 md:h-16">
                            <Image
                                src="/logo-v2.png"
                                alt="Refrigtecno SRL Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </a>

                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all hover:bg-white/10 ${isScrolled ? "text-slate-700 hover:text-[#0a4a7a] hover:bg-slate-100" : "text-white/90 hover:text-white"
                                    }`}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    <div className="hidden lg:block">
                        <Button className="bg-gradient-to-r from-[#0ea5e9] to-[#0a4a7a] hover:opacity-90 text-white">
                            <Phone className="w-4 h-4 mr-2" />
                            809-492-8529
                        </Button>
                    </div>

                    <button
                        className="lg:hidden p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? (
                            <X className={`w-6 h-6 ${isScrolled ? "text-slate-700" : "text-white"}`} />
                        ) : (
                            <Menu className={`w-6 h-6 ${isScrolled ? "text-slate-700" : "text-white"}`} />
                        )}
                    </button>
                </div>

                {isMenuOpen && (
                    <div className="lg:hidden bg-white rounded-xl shadow-xl mt-2 p-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="block px-4 py-3 text-slate-700 hover:text-[#0a4a7a] hover:bg-slate-50 rounded-lg transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <Button className="w-full mt-4 bg-gradient-to-r from-[#0ea5e9] to-[#0a4a7a] text-white">
                            <Phone className="w-4 h-4 mr-2" />
                            809-492-8529
                        </Button>
                    </div>
                )}
            </div>
        </nav>
    );
}
