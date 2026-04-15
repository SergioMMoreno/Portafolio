// ─── SectionContainer ────────────────────────────────────────
// Wrapper genérico para secciones con padding consistente
// y una línea divisora opcional en la parte superior.

interface SectionProps {
  label?: string;           // Texto del label superior (ej: "Proyectos")
  children: React.ReactNode;
  divider?: boolean;        // Mostrar línea divisora arriba
  className?: string;
}

export default function Section({
  label,
  children,
  divider = true,
  className = "",
}: SectionProps) {
  return (
    <section className={`py-20 ${divider ? "section-divider" : ""} ${className}`}>
      <div className="container-main">
        {/* Label de sección */}
        {label && <div className="section-label">{label}</div>}

        {children}
      </div>
    </section>
  );
}
