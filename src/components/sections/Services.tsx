import { Wrench, Building2, Store, Factory, HardHat, CheckCircle2 } from "lucide-react";
import { Badge, Card, CardContent } from "../ui";

export function Services() {
    const sectors = [
        {
            title: "Sector Empresarial",
            icon: <Building2 className="w-6 h-6" />,
            description: "Confort constante y continuidad operativa en espacios administrativos.",
            services: [
                "Instalación de sistemas Mini Split, Multi Split, Cassette y Piso Techo",
                "Desinstalación y traslado de equipos",
                "Mantenimiento preventivo y correctivo",
                "Mantenimiento programado",
                "Diagnóstico técnico y reparación",
                "Optimización de consumo energético",
                "Venta y suministro de equipos",
            ],
        },
        {
            title: "Sector Comercial",
            icon: <Store className="w-6 h-6" />,
            description: "Climatización eficiente para espacios de alto flujo comercial.",
            services: [
                "Instalación y reemplazo de equipos",
                "Mantenimiento integral",
                "Reparaciones eléctricas y mecánicas",
                "Instalación de cuartos fríos comerciales",
                "Sistemas de ventilación mecánica",
                "Servicio técnico de respuesta rápida",
            ],
        },
        {
            title: "Sector Industrial",
            icon: <Factory className="w-6 h-6" />,
            description: "Sistemas de alta capacidad para operación continua de alto nivel.",
            services: [
                "Instalación de sistemas de climatización industrial",
                "Mantenimiento de equipos de gran capacidad",
                "Manejadoras, fan coils y rooftop",
                "Sistemas de agua helada",
                "Ventilación industrial",
                "Aislamiento térmico especializado",
                "Corrección de condensación y sellado técnico",
                "Cuartos fríos industriales",
            ],
        },
        {
            title: "Sector Construcción",
            icon: <HardHat className="w-6 h-6" />,
            description: "Soporte técnico integral desde la etapa inicial de obra.",
            services: [
                "Preinstalación de tuberías frigoríficas",
                "Instalación de ductería y manejadoras",
                "Supervisión técnica especializada",
                "Puesta en marcha de sistemas",
                "Coordinación técnica con ingenieros y constructores",
            ],
        },
    ];

    return (
        <section id="servicios" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <Badge className="mb-4">
                        <Wrench className="w-4 h-4 mr-2" />
                        Servicios Especializados
                    </Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Soluciones por <span className="text-brand-blue">Sector de Actividad</span>
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {sectors.map((sector, index) => (
                        <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-[#0ea5e9] to-[#0a4a7a] text-white">
                                        {sector.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900">{sector.title}</h3>
                                </div>

                                <p className="text-slate-600 mb-6 italic">{sector.description}</p>

                                <ul className="grid sm:grid-cols-2 gap-4">
                                    {sector.services.map((service, sIdx) => (
                                        <li key={sIdx} className="flex items-start gap-2">
                                            <CheckCircle2 className="w-5 h-5 text-[#0ea5e9] shrink-0 mt-0.5" />
                                            <span className="text-slate-700 text-sm font-medium">{service}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-blue-50">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="w-20 h-20 rounded-2xl bg-[#0ea5e9]/10 flex items-center justify-center text-[#0a4a7a] shrink-0">
                            <Wrench className="w-10 h-10" />
                        </div>
                        <div className="flex-grow">
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Servicios Técnicos <span className="text-[#0ea5e9]">Especializados</span></h3>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
                                {[
                                    "Mantenimiento y reparación de plantas eléctricas",
                                    "Automatización básica de sistemas eléctricos",
                                    "Sistemas de ventilación mecánica",
                                    "Revisión técnica general",
                                    "Asesoría técnica especializada"
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[#0ea5e9]" />
                                        <span className="text-slate-700 font-medium text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
