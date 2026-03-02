"use client";

import { Settings, Target, Calendar, ClipboardCheck, CheckCircle2, Award, Snowflake } from "lucide-react";
import { Badge, Card, CardContent } from "../ui";

export function Maintenance() {
    const benefits = [
        "Mayor vida útil de los equipos",
        "Reducción de costos por averías imprevistas",
        "Disminución del consumo energético",
        "Continuidad operativa",
        "Seguimiento técnico documentado",
        "Mejor rendimiento del sistema",
    ];

    const frequencies = ["Mensual", "Bimestral", "Trimestral", "Semestral"];

    const items = [
        "Limpieza profunda de evaporadoras y condensadoras",
        "Verificación y corrección de fugas",
        "Revisión y ajuste de presión de refrigerante",
        "Inspección eléctrica integral",
        "Limpieza de drenajes y filtros",
        "Informe técnico detallado por visita",
        "Recomendaciones de mejora y optimización",
    ];

    return (
        <section id="mantenimiento" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <Badge className="mb-4">
                        <Settings className="w-4 h-4 mr-2" />
                        Mantenimiento Programado
                    </Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Planes de <span className="text-[#0ea5e9]">Mantenimiento Preventivo</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        En Refrigtecno SRL diseñamos estrategias de mantenimiento que garantizan la continuidad de su negocio en República Dominicana.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    <Card className="border-0 shadow-xl bg-slate-50">
                        <CardContent>
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Target className="w-6 h-6 text-[#0ea5e9]" />
                                ¿Por qué un Plan?
                            </h3>
                            <div className="space-y-4">
                                {benefits.map((benefit, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                        <span className="text-slate-700 text-sm font-medium">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-xl bg-slate-50">
                        <CardContent>
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Calendar className="w-6 h-6 text-[#0ea5e9]" />
                                Frecuencias Disponibles
                            </h3>
                            <p className="text-slate-600 mb-6 text-sm italic">
                                Ajustamos las visitas según el nivel de uso y criticidad del ambiente a climatizar.
                            </p>
                            <div className="grid grid-cols-2 gap-3">
                                {frequencies.map((freq, index) => (
                                    <div key={index} className="flex items-center gap-2 p-4 bg-white rounded-xl shadow-sm border border-blue-50 text-center justify-center">
                                        <span className="font-bold text-[#0a4a7a]">{freq}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-xl bg-slate-50">
                        <CardContent>
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <ClipboardCheck className="w-6 h-6 text-[#0ea5e9]" />
                                Protocolo de Servicio
                            </h3>
                            <div className="space-y-3">
                                {items.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <Snowflake className="w-4 h-4 text-[#0ea5e9] shrink-0" />
                                        <span className="text-slate-600 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-12 p-8 bg-gradient-to-r from-[#0a4a7a] to-[#0ea5e9] rounded-2xl text-white flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <Award className="w-12 h-12 text-[#7dd3fc]" />
                        <div>
                            <h3 className="text-xl font-bold">Respaldo Técnico Profesional</h3>
                            <p className="text-white/80">Todos nuestros contratos incluyen informes técnicos digitales detallados por visita.</p>
                        </div>
                    </div>
                    <button
                        className="px-8 py-3 bg-white text-[#0a4a7a] rounded-full font-bold hover:bg-blue-50 transition-colors whitespace-nowrap"
                        onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        Solicitar Plan
                    </button>
                </div>
            </div>
        </section>
    );
}
