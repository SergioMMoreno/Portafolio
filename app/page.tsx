import Link from "next/link";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";

// ─── HOME ─────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <div className="container-main bg-[#F3F3F3]">
        <div className="min-h-[calc(75vh-64px)] flex flex-col justify-center py-20 max-w-3xl">

          {/* Eyebrow */}
          <div className="flex items-center gap-2 text-sm font-medium text-text-secondary mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Product Designer
          </div>

          {/* Título principal */}
          <h1 className="text-text-primary mb-6">
            Diseñando productos digitales complejos que se sienten simples.
          </h1>

          {/* Subtítulo */}
          <p className="text-lg text-text-secondary leading-relaxed max-w-xl mb-8">
            Diseño productos donde la complejidad está en el sistema, no en la interfaz. trabajo alineando negocio, tecnología y experiencia para construir soluciones claras y escalables.
          </p>

          {/* Tags de especialidades */}
          <div className="flex flex-wrap gap-2 mb-10">
            {["Product Design", "Sistemas complejos", "Lógica de negocio", "Design Systems"].map(
              (tag) => (
                <span
                  key={tag}
                  className="text-sm font-medium text-text-secondary bg-surface border border-border rounded-md px-3 py-1.5"
                >
                  {tag}
                </span>
              )
            )}
          </div>

          {/* CTAs */}
          <div className="flex gap-3">
            <Link href="/work" className="btn-primary">Ver proyectos →</Link>
            <Link href="/about" className="btn-secondary">Mi enfoque</Link>
          </div>
        </div>
      </div>

      {/* ── PROYECTOS DESTACADOS ──────────────────────────────── */}
      <Section label="Proyectos seleccionados">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProjectCard
            href="/projects/oficina-virtual"
            industry="Energía / Utilities"
            title="Plataforma digital para gestión energética (Oficina Virtual)"
            roles={["Product Design", "Design System", "UX/UI"]}
            description="Diseño de una plataforma white-label para digitalizar trámites críticos y gestionar el consumo energético, integrando múltiples estados del suministro y lógica de negocio."
            result="100% de trámites críticos digitalizados"
            isConfidential
          />
          <ProjectCard
            href="/projects/martilleros"
            industry="Sector Profesional"
            title="Plataforma digital para Colegio de Martilleros BA"
            roles={["UX/UI Design", "Arquitectura de información", "WordPress"]}
            description="Creación de una plataforma digital para el colegio de martilleros de la provincia de buenos aires, simplificando la gestión de aportes y acercando herramientas digitales a profesionales no nativos."
            result="Simplificación de la navegación y acceso directo a información crítica"
            industryColor="sky"
          />
        </div>
      </Section>

      {/* ── CÓMO TRABAJO ─────────────────────────────────────── */}
      <Section label="Cómo diseño producto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              num: "01",
              title: "Entender el problema",
              body: "Analizo el contexto, las restricciones del sistema y la lógica de negocio antes de diseñar, para evitar soluciones superficiales y tomar decisiones con impacto real.",
            },
            {
              num: "02",
              title: "Diseñar el sistema",
              body: "Defino arquitectura, flujos y componentes reutilizables que responden a múltiples estados y escalan con el producto en el tiempo.",
            },
            {
              num: "03",
              title: "Iterar con desarrollo",
              body: "Valido en producto real, trabajando con desarrollo para asegurar que lo diseñado no solo se vea bien, sino que funcione como fue pensado.",
            },
          ].map((block) => (
            <div
              key={block.num}
              className="bg-surface border border-border rounded-card p-7"
            >
              <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">
                {block.num}
              </div>
              <h3 className="text-base font-semibold text-text-primary mb-2">{block.title}</h3>
              <p className="text-sm">{block.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── SOBRE MÍ SNIPPET ─────────────────────────────────── */}
      <Section label="Sobre mí">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-center">
          <div className="md:col-span-2">
            <p className="text-lg leading-relaxed mb-6">
              Mi enfoque está en traducir lógica de negocio y restricciones técnicas en experiencias utilizables, priorizando claridad, consistencia y escalabilidad. <br /> Entiendo el producto como un sistema, donde cada decisión de diseño impacta en cómo funciona, se mantiene y evoluciona en el tiempo. Por eso trabajo alineando diseño, tecnología y negocio, buscando soluciones que no solo se vean bien, sino que funcionen en contextos reales y aporten valor al producto.
            </p>
            <Link href="/about" className="btn-secondary">Ver mi enfoque →</Link>
          </div>
          <div className="flex flex-col gap-3">
            <div className="bg-surface border border-border rounded-card p-4">
              <div className="text-xs text-text-tertiary mb-1">Disponible para</div>
              <div className="text-sm font-medium text-text-primary"> Roles de product design · UX/UI en equipos de producto · Freelance selectivo </div>
            </div>
            <div className="bg-surface border border-border rounded-card p-4">
              <div className="text-xs text-text-tertiary mb-1">Stack de trabajo</div>
              <div className="text-sm font-medium text-text-primary">Design Systems · Lógica de producto · Colaboración con desarrollo · IA aplicada</div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── CONTACTO SNIPPET ─────────────────────────────────── */}
      <Section label="Contacto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div>
            <h2 className="text-text-primary mb-2">¿Trabajamos juntos?</h2>
            <p>Disponible para roles de product design y proyectos freelance donde pueda aportar en la definición de producto, lógica de negocio y experiencia de usuario. <br />
              Abierto a nuevas oportunidades y conversaciones, respondo en menos de 24 hs.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="mailto:[sergiomanuelmoreno018@gmail.com]" className="btn-primary">Contactarme ↗</a>
            <a href="https://www.linkedin.com/in/sergiomanuelmoreno0/" target="_blank" rel="noopener noreferrer" className="btn-secondary">Ver perfil en LinkedIn ↗</a>
          </div>
        </div>
      </Section>
    </>
  );
}
