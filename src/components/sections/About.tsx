import { Snowflake, Building2, Award, Users, Leaf } from "lucide-react";
import { Badge, Card, CardContent } from "../ui";

export function About() {
    const commitments = [
        {
            icon: <Award className="w-7 h-7" />,
            title: "Calidad Técnica",
            description: "Aplicamos procedimientos profesionales y cumplimiento normativo en cada instalación y servicio.",
        },
        {
            icon: <Users className="w-7 h-7" />,
            title: "Responsabilidad Social",
            description: "Promovemos la seguridad laboral, la capacitación constante y el desarrollo responsable en cada comunidad donde operamos.",
        },
        {
            icon: <Leaf className="w-7 h-7" />,
            title: "Compromiso Ambiental",
            description: "Fomentamos el uso responsable de refrigerantes, la eficiencia energética y la correcta disposición de materiales, contribuyendo a la sostenibilidad.",
        },
    ];

    return (
        <section id="nosotros" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Badge className="mb-4">
                            <Building2 className="w-4 h-4 mr-2" />
                            Quiénes Somos
                        </Badge>

                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                            Expertos en <span className="text-brand-blue">Climatización</span> y Refrigeración
                        </h2>

                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            <strong>Refrigtecno SRL</strong> es una empresa dominicana especializada en soluciones integrales de climatización y refrigeración para los sectores empresarial, comercial, industrial y construcción.
                        </p>

                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            Diseñamos, instalamos y mantenemos sistemas con altos estándares técnicos, garantizando eficiencia energética, seguridad operativa y continuidad en cada proyecto.
                        </p>

                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Combinamos experiencia técnica, responsabilidad profesional y atención personalizada para ofrecer resultados confiables y duraderos.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-[#0ea5e9]/20 to-[#0a4a7a]/20 rounded-3xl blur-2xl opacity-50" />
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-100 to-slate-200 h-80 flex items-center justify-center">
                            <Snowflake className="w-32 h-32 text-[#0ea5e9]/20 animate-pulse" />
                            {/* Optional: Add a real image here later */}
                        </div>
                    </div>
                </div>

                <div className="mt-16">
                    <div className="text-center mb-10">
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900">Nuestro Compromiso Con Usted</h3>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {commitments.map((item, index) => (
                            <Card key={index} className="hover:border-[#0ea5e9]/30 transition-all duration-300">
                                <CardContent>
                                    <div className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-[#0ea5e9] to-[#0a4a7a] text-white mb-4">
                                        {item.icon}
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h4>
                                    <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
