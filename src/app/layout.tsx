import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Refrigtecno SRL - Climatización y Refrigeración Profesional en RD",
    description: "Soluciones integrales de climatización, refrigeración y mantenimiento programado para sectores empresarial, comercial, industrial y construcción. Tu confort es nuestro compromiso.",
    keywords: [
        "Refrigeración industrial RD",
        "Climatización empresarial",
        "Mantenimiento programado aire acondicionado",
        "Instalación HVAC República Dominicana",
        "Cuartos fríos industriales",
        "Refrigtecno",
        "Mantenimiento preventivo climatización"
    ],
    authors: [{ name: "Refrigtecno SRL" }],
    openGraph: {
        title: "Refrigtecno SRL | Expertos en Climatización Profesional",
        description: "Servicios técnicos especializados de alta capacidad. Instalación y mantenimiento en todo el país.",
        url: "https://refrigtecno.com",
        siteName: "Refrigtecno SRL",
        locale: "es_DO",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className="scroll-smooth">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
