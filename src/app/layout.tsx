import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { DemoBanner } from "@/components/DemoBanner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "Lexova (demo) · Software de gestión legal para despachos",
    template: "%s · Lexova",
  },
  description:
    "Expedientes, documentos con IA, agenda de plazos procesales, facturación y portal del cliente en una sola plataforma en español para despachos de 1 a 20 abogados.",
  openGraph: {
    title: "Lexova · Software de gestión legal para despachos",
    description:
      "Centraliza expedientes, plazos, documentos y cobranza de tu despacho. Onboarding en menos de un día.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen font-sans">
        {children}
        <DemoBanner />
      </body>
    </html>
  );
}
