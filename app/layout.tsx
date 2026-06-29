import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gallinita Lab | SolarApp",
  description:
    "SolarApp es una herramienta digital para trabajadores en ruta: registro de jornada, conducción, descansos, esperas, gastos, viáticos y reportes operacionales.",
  applicationName: "SolarApp",
  authors: [{ name: "Gallinita Lab" }],
  creator: "Gallinita Lab",
  publisher: "Gallinita Lab",
  keywords: [
    "SolarApp",
    "Gallinita Lab",
    "registro de jornada",
    "conductores",
    "transporte",
    "ruta",
    "viáticos",
    "reportes",
  ],
  metadataBase: new URL("https://www.gallinitalab.com"),
  openGraph: {
    title: "Gallinita Lab | SolarApp",
    description:
      "Registro operacional para trabajadores en ruta: jornada, conducción, descansos, esperas, gastos, viáticos y reportes.",
    url: "https://www.gallinitalab.com",
    siteName: "Gallinita Lab",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-950 text-white">{children}</body>
    </html>
  );
}