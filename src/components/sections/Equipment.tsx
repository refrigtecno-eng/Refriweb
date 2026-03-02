import { Wind, Snowflake, Droplets, Package, CheckCircle2, Factory, Building2 } from "lucide-react";
import { Badge, Card, CardContent } from "../ui";

export function Equipment() {
    const residential = [
        { name: "Sistemas Mini Split", icon: <Wind className="w-5 h-5" /> },
        { name: "Sistemas Multi Split", icon: <Wind className="w-5 h-5" /> },
        { name: "Unidades Cassette", icon: <Wind className="w-5 h-5" /> },
        { name: "Unidades Piso Techo", icon: <Wind className="w-5 h-5" /> },
    ];

    const industrial = [
        { name: "Fan Coil Units", icon: <Wind className="w-5 h-5" /> },
        { name: "Manejadoras de Aire", icon: <Wind className="w-5 h-5" /> },
        { name: "Unidades Rooftop", icon: <Wind className="w-5 h-5" /> },
        { name: "Chillers (Agua Helada)", icon: <Droplets className="w-5 h-5" /> },
        { name: "Cuartos Fríos (Industriales y Comerciales)", icon: <Snowflake className="w-5 h-5" /> },
    ];

    const sales = [
        "Venta de Sistemas Inverter",
        "Suministro de Repuestos Originales",
        "Unidades de Alta Eficiencia",
        "Garantía de Fábrica Extendida",
    ];

    return (
        <section id="equipos" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <Badge className="mb-4">
                        <Package className="w-4 h-4 mr-2" />
                        Catálogo de Equipos
                    </Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Tecnología en <span className="text-brand-blue">Climatización</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Trabajamos con las marcas líderes del mercado para ofrecer soluciones de alta eficiencia energética en República Dominicana.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    <Card className="border-0 shadow-lg">
                        <CardContent>
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-[#0ea5e9]" />
                                Línea Comercial y Residencial
                            </h3>
                            <div className="space-y-4">
                                {residential.map((item, index) => (
                                    <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-blue-50 transition-all">
                                        <div className="w-10 h-10 rounded-lg bg-[#0ea5e9]/10 flex items-center justify-center text-[#0a4a7a]">
                                            {item.icon}
                                        </div>
                                        <span className="font-semibold text-slate-700">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-lg">
                        <CardContent>
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Factory className="w-5 h-5 text-[#0ea5e9]" />
                                Línea Semi-Industrial e Industrial
                            </h3>
                            <div className="space-y-4">
                                {industrial.map((item, index) => (
                                    <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-blue-50 transition-all">
                                        <div className="w-10 h-10 rounded-lg bg-[#0ea5e9]/10 flex items-center justify-center text-[#0a4a7a]">
                                            {item.icon}
                                        </div>
                                        <span className="font-semibold text-slate-700">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-lg bg-gradient-to-br from-[#0a4a7a] to-[#0ea5e9] text-white">
                        <CardContent>
                            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                                <Package className="w-5 h-5 text-[#7dd3fc]" />
                                Suministro e Instalación Venta
                            </h3>
                            <p className="text-white/80 text-sm mb-6">
                                Ofrecemos asesoría técnica personalizada para la selección de sus equipos, asegurando que la capacidad y eficiencia sean las óptimas para su espacio.
                            </p>
                            <div className="space-y-3">
                                {sales.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2 p-3 bg-white/10 rounded-lg border border-white/10">
                                        <CheckCircle2 className="w-5 h-5 text-[#7dd3fc]" />
                                        <span className="text-sm font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-6 border-t border-white/20">
                                <p className="text-white/60 text-xs italic">
                                    * Instalación profesional incluida en todos nuestros suministros de equipos nuevos.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
