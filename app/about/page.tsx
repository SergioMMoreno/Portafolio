import Link from "next/link";
import Section from "@/components/Section";

// ─── Skills agrupadas ────────────────────────────────────────
const SKILLS = [
  {
    group: "Diseño de producto",
    items: ["Investigación de usuarios", "Arquitectura de información", "Flujos de usuario", "Testing de usabilidad"],
  },
  {
    group: "Sistemas y UI",
    items: ["Design Systems", "Librerías de componentes", "Design Tokens", "Diseño responsive"],
  },
  {
    group: "Colaboración",
    items: ["Handoff a desarrollo", "Revisiones de QA", "Alineación de stakeholders", "Documentación de producto"],
  },
  {
    group: "Dominios",
    items: ["Plataformas enterprise", "Utilities / Energía", "Dashboards B2B", "Flujos condicionales"],
  },
];

// ─── Experiencia ─────────────────────────────────────────────
const EXPERIENCE = [
  {
    period: "2022 — hoy",
    role: "Product Designer",
    description: "Plataformas digitales para el sector energético. Design system, arquitectura de flujos complejos, white-label.",
  },
  {
    period: "2020 — 2022",
    role: "UX/UI Designer",
    description: "Experiencia en diseño de interfaces y flujos para productos digitales, trabajando en la definición de soluciones y soporte a desarrollo.",
  },
];

export default function AboutPage() {
  return (
    <Section label="Sobre mí" divider={false}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* ── Texto ─────────────────────────────────────────── */}
        <div>
          <h2 className="text-text-primary mb-6">Diseño productos, no pantallas.</h2>

          <p className="mb-4">
            Construyo productos digitales complejos desde cero, en la intersección del UX, los sistemas y la estrategia de producto. traduzco problemas de negocio ambiguos en experiencias claras, usables y escalables.
          </p>
          <p className="mb-4">
            En varios proyectos fui el único diseñador, definiendo arquitectura, construyendo design systems y trabajando con desarrollo para influenciar decisiones de producto.
          </p>
          <p className="mb-8">
            Trabajo en dominios complejos: plataformas enterprise, servicios de energía y dashboards con múltiples roles, donde entender la lógica del sistema es tan importante como diseñar la interfaz.
          </p>

          {/* Experiencia */}
          <div className="border-t border-border pt-6 mt-6 flex flex-col gap-0">
            {EXPERIENCE.map((exp, i) => (
              <div
                key={exp.role}
                className={`grid grid-cols-[120px_1fr] gap-6 py-5 ${i > 0 ? "border-t border-border" : ""}`}
              >
                <div className="text-sm text-text-tertiary pt-0.5">{exp.period}</div>
                <div>
                  <h4 className="text-sm font-semibold text-text-primary mb-1">{exp.role}</h4>
                  <p className="text-sm m-0">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link href="/contact" className="btn-primary">Contactame →</Link>
          </div>
        </div>

        {/* ── Skills ───────────────────────────────────────── */}
        <div className="flex flex-col gap-3">
          {SKILLS.map((sg) => (
            <div
              key={sg.group}
              className="bg-surface border border-border rounded-card overflow-hidden"
            >
              <div className="text-xs font-semibold text-text-tertiary uppercase tracking-widest px-4 py-2.5 bg-background border-b border-border">
                {sg.group}
              </div>
              <div className="flex flex-wrap gap-1.5 p-4">
                {sg.items.map((item) => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </Section>
  );
}
