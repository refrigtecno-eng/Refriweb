import { Settings, CheckCircle2, TrendingUp, Shield, Zap, Clock, Wrench } from "lucide-react";
import { Badge, Card, CardContent } from "../ui";

export function Solutions() {
    const services = [
        "Instalación de sistemas de climatización y refrigeración",
        "Desinstalación técnica de equipos",
        "Traslado y reinstalación",
        "Mantenimiento preventivo",
        "Mantenimiento correctivo",
        "Mantenimiento programado",
        "Diagnóstico y reparación especializada",
        "Venta y suministro de equipos",
    ];

    const benefits = [
        { icon: <TrendingUp className="w-6 h-6" />, text: "Mayor vida útil de los equipos" },
        { icon: <Shield className="w-6 h-6" />, text: "Reducción de fallas inesperadas" },
        { icon: <Zap className="w-6 h-6" />, text: "Optimización del consumo energético" },
        { icon: <Clock className="w-6 h-6" />, text: "Continuidad operativa en su empresa" },
    ];

    return (
        <section id="soluciones" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <Badge className="mb-4">
                        <Settings className="w-4 h-4 mr-2" />
                        Soluciones Integrales
                    </Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Soluciones <span className="text-[#0ea5e9]">Integrales</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Abarcamos todas las etapas del sistema: desde la instalación hasta el mantenimiento continuo y la optimización del rendimiento.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-6">Nuestros Servicios de Refrigeración:</h3>
                        <div className="space-y-3">
                            {services.map((service, index) => (
                                <div key={index} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors">
                                    <CheckCircle2 className="w-5 h-5 text-[#0ea5e9] shrink-0" />
                                    <span className="text-slate-700 font-medium">{service}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Shield className="w-6 h-6 text-[#0ea5e9]" />
                                Enfoque Profesional Garantizado
                            </h3>
                            <p className="text-slate-600 mb-6">
                                Trabajamos bajo estrictos protocolos técnicos internacionales, asegurando la máxima calidad en cada intervención.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4">
                                {benefits.map((benefit, index) => (
                                    <Card key={index} className="border-0 shadow-md bg-white">
                                        <CardContent className="p-5 flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-[#0ea5e9]/10 flex items-center justify-center text-[#0a4a7a]">
                                                {benefit.icon}
                                            </div>
                                            <span className="font-semibold text-slate-700 text-sm">{benefit.text}</span>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        <div className="p-6 bg-gradient-to-r from-[#0ea5e9]/10 to-[#0a4a7a]/10 rounded-xl border border-blue-100">
                            <div className="flex items-center gap-3 mb-2">
                                <Wrench className="w-6 h-6 text-[#0a4a7a]" />
                                <span className="font-bold text-slate-900">Tecnología de Vanguardia</span>
                            </div>
                            <p className="text-slate-600 text-sm">
                                Utilizamos herramientas de diagnóstico digital de última generación para detectar anomalías antes de que se conviertan en fallas costosas.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
