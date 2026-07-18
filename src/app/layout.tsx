import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Lux Café · Café de especialidad en Bello Monte, Caracas",
  description:
    "Lux Café es una cafetería de especialidad en Bello Monte, Caracas. Cafés de autor, latte de vainilla, empanadas, postres, desayunos y brunch. Abierto desde las 6:30 am. Dine-in, para llevar, delivery y drive-through.",
  keywords: [
    "Lux Café",
    "café Caracas",
    "café de especialidad Caracas",
    "cafetería Bello Monte",
    "brunch Caracas",
    "desayuno Caracas",
    "empanadas Caracas",
    "latte vainilla Caracas",
    "café Calle Baldo",
    "delivery café Caracas",
  ],
  authors: [{ name: "Lux Café" }],
  openGraph: {
    title: "Lux Café · Café de especialidad en Bello Monte, Caracas",
    description:
      "Café de autor, latte de vainilla, empanadas y postres en el corazón de Bello Monte. Abierto desde las 6:30 am.",
    url: "https://luxcafe.cc",
    siteName: "Lux Café",
    locale: "es_VE",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}>
      <head>
        {/* No-JS fallback: keep reveal content visible even if JS is disabled */}
        <noscript>
          <style>{`.reveal { opacity: 1 !important; animation: none !important; }`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
