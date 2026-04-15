"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import iconSvg from "@/app/icon.svg";

// ─── Links de navegación ──────────────────────────────────────
const NAV_LINKS = [
  { href: "/work", label: "Proyectos" },
  { href: "/about", label: "Mi enfoque" },
  { href: "/contact", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container-main h-16 flex items-center justify-between">

        {/* Logo / Nombre */}
        <Link
          href="/"
          className="text-sm font-semibold text-text-primary tracking-tight hover:text-accent transition-colors flex items-center gap-2"
        >
          <Image src={iconSvg} alt="Logo" width={20} height={20} />
          Sergio Moreno — Product Designer
        </Link>

        {/* Links desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-150 ${pathname === link.href
                ? "text-text-primary"
                : "text-text-secondary hover:text-text-primary"
                }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Indicador de disponibilidad */}
          <div className="flex items-center gap-2 text-sm font-medium text-green-700">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_0_3px_rgba(34,197,94,0.2)]" />
            Disponible para nuevos desafíos
          </div>
        </nav>

        {/* Botón hamburguesa mobile */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span className={`block w-5 h-px bg-text-primary transition-transform duration-200 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block w-5 h-px bg-text-primary transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-px bg-text-primary transition-transform duration-200 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Menú mobile */}
      {menuOpen && (
        <div className="md:hidden bg-surface border-b border-border px-8 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-text-primary py-2 border-b border-border"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
