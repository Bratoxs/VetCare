import type { Metadata } from "next";
import { fontSans, fontHeading, fontMono } from "@/config/fonts";
import { ThemeProvider } from "@/components";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  title: "VetCare | Gestión Veterinaria",
  description: "Sistema integral de administración para clínicas veterinarias",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        fontSans.variable,
        fontHeading.variable,
        fontMono.variable
      )}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}