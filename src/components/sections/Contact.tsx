import { Snowflake, Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { Separator } from "../ui";
import Image from "next/image";

export function Contact() {
    return (
        <section id="contacto" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0a4a7a] via-[#0d5a8f] to-[#0ea5e9] text-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="animate-fade-in-up">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur-sm border border-white/20">
                                <Snowflake className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-extrabold tracking-tight">Refrigtecno SRL</h2>
                                <p className="text-[#a5e1ff] font-medium tracking-wide">Climatización y Refrigeración Profesional</p>
                            </div>
                        </div>

                        <p className="text-2xl text-[#7dd3fc] font-bold mb-8 italic">
                            &quot;Tu confort es nuestro compromiso&quot;
                        </p>

                        <div className="space-y-8">
                            <a href="tel:8094928529" className="flex items-center gap-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#0ea5e9] group-hover:scale-110 transition-all duration-300">
                                    <Phone className="w-7 h-7" />
                                </div>
                                <div>
                                    <div className="text-sm text-blue-200 uppercase tracking-tighter">Línea de Atención Directa</div>
                                    <div className="font-extrabold text-2xl group-hover:text-[#7dd3fc] transition-colors">809-492-8529</div>
                                </div>
                            </a>

                            <a href="mailto:info@refrigtecno.com" className="flex items-center gap-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#0ea5e9] group-hover:scale-110 transition-all duration-300">
                                    <Mail className="w-7 h-7" />
                                </div>
                                <div>
                                    <div className="text-sm text-blue-200 uppercase tracking-tighter">Correo Corporativo</div>
                                    <div className="font-bold text-xl group-hover:text-[#7dd3fc] transition-colors">info@refrigtecno.com</div>
                                </div>
                            </a>

                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                                    <MapPin className="w-7 h-7 text-[#7dd3fc]" />
                                </div>
                                <div>
                                    <div className="text-sm text-blue-200 uppercase tracking-tighter">Sede Central</div>
                                    <div className="font-bold text-xl">Santo Domingo, República Dominicana</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/10 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-[#0ea5e9]/20 rounded-full blur-3xl group-hover:bg-[#0ea5e9]/30 transition-all" />

                        <div className="text-center relative z-10">
                            <Snowflake className="w-20 h-20 mx-auto mb-6 text-[#7dd3fc] animate-pulse" />
                            <h3 className="text-3xl font-extrabold mb-4">¿Tiene un Proyecto?</h3>
                            <p className="text-blue-100 mb-8 text-lg">
                                Solicite su levantamiento técnico o cotización personalizada hoy mismo. Nuestro equipo de ingenieros le atenderá de inmediato.
                            </p>
                            <Separator className="bg-white/10 my-8" />
                            <div className="space-y-4">
                                <a
                                    href="tel:8094928529"
                                    className="inline-flex items-center justify-center w-full px-8 py-5 bg-white text-[#0a4a7a] rounded-2xl font-black text-xl hover:bg-[#7dd3fc] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl"
                                >
                                    <Phone className="w-6 h-6 mr-3" />
                                    LLAMAR AHORA
                                </a>
                                    <div className="flex flex-col items-center gap-4 pt-6 border-t border-white/10 mt-6">
                                        <span className="text-blue-200/60 text-xs font-bold tracking-[0.2em] uppercase">Síguenos</span>
                                        <a 
                                            href="https://instagram.com/refrigtecnord" 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="group flex items-center gap-4 p-2 pr-6 bg-white/5 rounded-full hover:bg-white/10 transition-all border border-white/10"
                                        >
                                            <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-full shadow-lg group-hover:scale-110 transition-transform">
                                                <Instagram className="w-6 h-6 text-white" />
                                            </div>
                                            <div className="flex flex-col items-start leading-none gap-1">
                                                <span className="text-white font-bold text-lg group-hover:text-blue-300 transition-colors">@refrigtecnord</span>
                                                <span className="text-blue-200/40 text-[10px] font-medium uppercase tracking-widest">Instagram</span>
                                            </div>
                                        </a>
                                    </div>
                            </div>
                        </div>
                    </div>
                </div>

                <footer className="mt-20 pt-10 border-t border-white/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center gap-3">
                            <div className="relative w-40 h-10">
                                <Image
                                    src="/logo-v2.png"
                                    alt="Refrigtecno SRL Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </div>
                        <p className="text-sm text-blue-200/60 font-medium">
                            © {new Date().getFullYear()} Refrigtecno SRL. Soluciones técnicas con responsabilidad, eficiencia y garantía.
                        </p>
                        <div className="flex gap-10 text-xs font-bold text-blue-100/40 uppercase tracking-widest">
                            <a href="#" className="hover:text-white transition-colors">Términos</a>
                            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
                        </div>
                    </div>
                </footer>
            </div>
        </section>
    );
}
