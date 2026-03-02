import { Users, Wrench, Zap, Scale, ShieldCheck, ClipboardCheck } from "lucide-react";
import { Badge } from "../ui";

export function WhyChooseUs() {
    const reasons = [
        {
            icon: <Users className="w-6 h-6" />,
            title: "Técnicos capacitados",
            description: "Personal con amplia experiencia y formación continua en sistemas de climatización."
        },
        {
            icon: <Wrench className="w-6 h-6" />,
            title: "Herramientas profesionales",
            description: "Utilizamos tecnología de diagnóstico y herramientas de alta calidad para resultados precisos."
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: "Respuesta rápida",
            description: "Entendemos la importancia de la continuidad operativa y actuamos con agilidad."
        },
        {
            icon: <Scale className="w-6 h-6" />,
            title: "Transparencia en presupuestos",
            description: "Presupuestos claros, detallados y sin sorpresas, basados en necesidades reales."
        },
        {
            icon: <ShieldCheck className="w-6 h-6" />,
            title: "Garantía en cada trabajo",
            description: "Respaldamos nuestras intervenciones con garantía técnica para su tranquilidad."
        },
        {
            icon: <ClipboardCheck className="w-6 h-6" />,
            title: "Planificación técnica",
            description: "Cada intervención es planificada y documentada con informes técnicos detallados."
        }
    ];

    return (
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-brand-blue rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0ea5e9] rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <Badge className="mb-4 bg-white/10 text-white border-white/20">
                        Valor Agregado
                    </Badge>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        ¿Por qué elegir <span className="text-[#0ea5e9]">Refrigtecno SRL</span>?
                    </h2>
                    <p className="text-lg text-blue-100/70">
                        Combinamos experiencia técnica, responsabilidad profesional y atención personalizada para construir relaciones a largo plazo con nuestros clientes.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reasons.map((item, index) => (
                        <div
                            key={index}
                            className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#0ea5e9]/20 flex items-center justify-center text-[#0ea5e9] mb-6 group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                            <p className="text-blue-100/60 leading-relaxed text-sm">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
