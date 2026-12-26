import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";

// Fuente principal para interfaz, tablas y formularios (alta legibilidad)
export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Fuente elegante para títulos, encabezados y marca
export const fontHeading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

// Opcional: ideal para códigos de historia clínica, precios y facturas
export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});