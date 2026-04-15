import type { Metadata } from "next";
import "../styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Product Designer — Portfolio",
  description:
    "Diseñador de producto enfocado en plataformas digitales, design systems y flujos de usuario complejos.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        {/* Navbar fija en la parte superior */}
        <Navbar />

        {/* Contenido principal con padding-top para compensar el navbar fijo */}
        <main className="pt-16">{children}</main>

        {/* Footer en todas las páginas */}
        <Footer />
      </body>
    </html>
  );
}
