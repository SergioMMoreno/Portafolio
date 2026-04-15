import Link from "next/link";

// ─── Tipos del componente ─────────────────────────────────────
interface ProjectCardProps {
  href: string;          // Ruta del case study
  industry: string;      // Ej: "Energía / Utilities"
  title: string;         // Nombre del proyecto
  roles: string[];       // Ej: ["Product Design", "Design System"]
  description: string;   // Descripción breve
  result: string;        // Resultado / impacto
  isConfidential?: boolean;
  industryColor?: "blue" | "sky"; // Variante de color del badge
}

export default function ProjectCard({
  href,
  industry,
  title,
  roles,
  description,
  result,
  isConfidential = false,
  industryColor = "blue",
}: ProjectCardProps) {

  // Color del badge de industria
  const badgeClass =
    industryColor === "sky"
      ? "text-sky-700 bg-sky-50 border border-sky-200"
      : "text-accent bg-blue-50 border border-blue-200";

  return (
    <Link href={href} className="project-card block">

      {/* Imagen / Preview del proyecto */}
      <div className="aspect-[16/8] bg-background border-b border-border flex items-center justify-center p-5">
        {/* Placeholder visual — reemplazar con <Image> cuando tengas capturas reales */}
        <div className="w-full flex flex-col gap-2">
          <div className="h-2 bg-border rounded-full w-3/4" />
          <div className="flex gap-2">
            <div className="flex-1 h-7 bg-surface border border-border rounded-md" />
            <div className="flex-1 h-7 bg-blue-50 border border-blue-200 rounded-md" />
          </div>
          <div className="grid grid-cols-3 gap-2 mt-1">
            <div className="h-12 bg-surface border border-border rounded-md" />
            <div className="h-12 bg-surface border border-border rounded-md" />
            <div className="h-12 bg-surface border border-border rounded-md" />
          </div>
        </div>
      </div>

      {/* Cuerpo de la card */}
      <div className="p-6">
        {/* Industria + flecha */}
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs font-medium rounded-md px-2 py-0.5 ${badgeClass}`}>
            {industry}
          </span>
          <span className="text-slate-300 text-base transition-colors group-hover:text-accent">↗</span>
        </div>

        {/* Título */}
        <h3 className="text-lg font-semibold text-text-primary mb-1">{title}</h3>

        {/* Roles */}
        <p className="text-xs text-text-tertiary mb-3">
          {roles.join(" · ")}
        </p>

        {/* Descripción */}
        <p className="text-sm text-text-secondary leading-relaxed mb-4">{description}</p>

        {/* Footer: resultado + confidencial */}
        <div className="flex items-center gap-2 pt-4 border-t border-border flex-wrap">
          <span className="result-badge">Impacto</span>
          <span className="text-xs text-text-tertiary">{result}</span>
          {isConfidential && (
            <span className="conf-badge ml-auto">Confidencial</span>
          )}
        </div>
      </div>
    </Link>
  );
}
