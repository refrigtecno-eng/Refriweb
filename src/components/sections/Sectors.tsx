import { Building2, Store, Factory, HardHat } from "lucide-react";
import { Badge, Card, CardContent } from "../ui";

export function Sectors() {
    const sectors = [
        {
            icon: <Building2 className="w-10 h-10" />,
            title: "Sector Empresarial",
            description: "Soluciones diseñadas para oficinas, instituciones, clínicas, centros educativos y espacios administrativos que requieren continuidad operativa y confort constante.",
            image: "/images/sectors/empresarial.png",
        },
        {
            icon: <Store className="w-10 h-10" />,
            title: "Sector Comercial",
            description: "Climatización eficiente para locales comerciales, plazas, restaurantes y espacios de alto flujo.",
            image: "/images/sectors/comercial.jpg",
        },
        {
            icon: <Factory className="w-10 h-10" />,
            title: "Sector Industrial",
            description: "Sistemas de alta capacidad diseñados para operación continua y exigencias técnicas superiores.",
            image: "/images/sectors/industrial.jpg",
        },
        {
            icon: <HardHat className="w-10 h-10" />,
            title: "Sector Construcción",
            description: "Acompañamiento técnico especializado desde la fase inicial del proyecto.",
            image: "/images/sectors/construccion.jpg",
        },
    ];

    return (
        <section id="sectores" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-blue-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <Badge className="mb-4">
                        <Building2 className="w-4 h-4 mr-2" />
                        Sectores
                    </Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Especialistas en diversos <span className="text-[#0ea5e9]">Sectores</span>
                    </h2>
                    <p className="text-slate-600">
                        Ofrecemos soluciones personalizadas adaptadas a las normativas y requerimientos técnicos específicos de cada industria.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {sectors.map((sector, index) => (
                        <Card
                            key={index}
                            className="group hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={sector.image}
                                    alt={sector.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                                <div className="absolute bottom-4 left-4 text-white">
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#0ea5e9] shadow-lg">
                                        {sector.icon}
                                    </div>
                                </div>
                            </div>
                            <CardContent className="p-6 flex-grow flex flex-col justify-center text-left">
                                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#0ea5e9] transition-colors">
                                    {sector.title}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {sector.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
