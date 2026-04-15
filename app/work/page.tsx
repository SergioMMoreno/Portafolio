import Link from "next/link";
import Section from "@/components/Section";

// ─── Data de proyectos ────────────────────────────────────────
const projects = [
  {
    href: "/projects/oficina-virtual",
    industry: "Energía / Utilities",
    industryColor: "blue" as const,
    title: "Oficina Virtual",
    roles: ["Product Design", "Design System", "UX/UI", "Web App · White-label"],
    description:
      "Plataforma de autogestión para distribuidoras eléctricas — desde la arquitectura de información hasta el design system escalable.",
    isConfidential: true,
  },
  {
    href: "/projects/martilleros",
    industry: "Sector Profesional",
    industryColor: "sky" as const,
    title: "Martilleros BA",
    roles: ["UX/UI Design", "Arquitectura de información", "WordPress"],
    description:
      "Rediseño de la plataforma digital del Colegio de Martilleros de la Provincia de Buenos Aires — reorganización de contenido, navegación y herramientas interactivas.",
    isConfidential: false,
  },
];

export default function WorkPage() {
  return (
    <Section label="Todos los proyectos" divider={false}>
      <div className="flex flex-col gap-4">
        {projects.map((p) => {
          const badgeClass =
            p.industryColor === "sky"
              ? "text-sky-700 bg-sky-50 border border-sky-200"
              : "text-accent bg-blue-50 border border-blue-200";

          return (
            <Link
              key={p.href}
              href={p.href}
              className="bg-surface border border-border rounded-card
                         flex flex-col md:flex-row overflow-hidden
                         transition-all duration-200 hover:-translate-y-px
                         hover:shadow-md hover:border-slate-300"
            >
              {/* Preview visual */}
              <div className="md:w-64 shrink-0 bg-background border-b md:border-b-0 md:border-r border-border flex items-center justify-center p-6">
                <div className="w-full flex flex-col gap-2">
                  <div className="h-2 rounded-full bg-border w-3/4" />
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-8 bg-surface border border-border rounded-md" />
                    <div className="h-8 bg-blue-50 border border-blue-200 rounded-md" />
                  </div>
                  <div className="h-5 bg-border rounded-full w-4/5" />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 p-7 flex flex-col justify-center gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs font-medium rounded-md px-2 py-0.5 ${badgeClass}`}>
                    {p.industry}
                  </span>
                  {p.isConfidential && <span className="conf-badge">Confidencial</span>}
                </div>
                <h3 className="text-xl font-semibold text-text-primary">{p.title}</h3>
                <p className="text-xs text-text-tertiary">{p.roles.join(" · ")}</p>
                <p className="text-sm text-text-secondary leading-relaxed max-w-lg">{p.description}</p>
              </div>

              {/* Flecha */}
              <div className="hidden md:flex items-center px-8 text-slate-300 text-xl transition-colors hover:text-accent">
                ↗
              </div>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
