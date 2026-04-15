import Link from "next/link";

// ─── Datos del case study ────────────────────────────────────
// Modificá este objeto para actualizar el contenido sin tocar el JSX.
const CS = {
  title: "Convirtiendo una plataforma técnica en un producto de autogestión para distribuidoras eléctricas",
  lead: "Lideré la definición y el diseño end-to-end de una oficina virtual white-label — transformando una solución técnica en un producto usable, escalable y preparado para la comercialización. Actuando desde la investigación del dominio y la arquitectura hasta el design system y el handoff a producción.",
  meta: [
    { label: "Industria", value: "Energía / Utilities" },
    { label: "Tipo de producto", value: "Web App · White-label" },
    { label: "Mi rol", value: "Único Product Designer" },
    { label: "Alcance", value: "UX · UI · DS · Docs · QA" },
  ],
};

export default function OficinasVirtualPage() {
  return (
    <div className="max-w-prose mx-auto px-8 py-16">

      {/* ── BACK ─────────────────────────────────────────────── */}
      <Link
        href="/work"
        className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors mb-10"
      >
        ← Volver a proyectos
      </Link>

      {/* ── BADGES ───────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="industry-badge">Energía / Utilities</span>
        <span className="tag">Único Product Designer</span>
        <span className="tag">Web App · Mobile First</span>
        <span className="conf-badge">Confidencial — marca omitida</span>
      </div>

      {/* ── TÍTULO ───────────────────────────────────────────── */}
      <h1 className="text-3xl font-semibold text-text-primary leading-tight mb-4">
        {CS.title}
      </h1>
      <p className="text-lg text-text-secondary leading-relaxed mb-12">{CS.lead}</p>

      {/* ── META STRIP ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border border border-border rounded-card overflow-hidden mb-16">
        {CS.meta.map((m) => (
          <div key={m.label} className="bg-surface px-5 py-4">
            <div className="text-xs font-medium text-text-tertiary uppercase tracking-wider mb-1">{m.label}</div>
            <div className="text-sm font-medium text-text-primary">{m.value}</div>
          </div>
        ))}
      </div>

      {/* ════════════════════════════════════════════════════════
          SECCIONES DEL CASE STUDY
      ════════════════════════════════════════════════════════ */}

      {/* 01 — OVERVIEW */}
      <CsSection num="01" title="La plataforma">
        <p>La empresa desarrolla tecnología para distribuidoras eléctricas y grandes clientes industriales. El producto — una "Oficina Virtual" — permite a los usuarios finales gestionar su suministro eléctrico sin tener que ir a una oficina física.</p>
        <p>El sistema fue diseñado como un producto white-label: una plataforma pensada para escalar entre múltiples distribuidoras, cada una con su propia marca. Cubre tres variantes principales que comparten la misma base arquitectónica.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          {[
            { title: "OVT — Técnica", body: "Para empresas con medidores inteligentes. La variante más compleja en gestión de datos de consumo." },
            { title: "OVP — Prepaga", body: "Para usuarios con energía prepaga. Flujos de recarga y gestión del saldo en tiempo real." },
            { title: "OVR — Residencial", body: "Para usuarios residenciales. El segmento más amplio — requirió mayor simplificación del lenguaje técnico." },
            { title: "Arquitectura white-label", body: "Una sola base de producto, theming por distribuidora sin modificar componentes." },
          ].map((c) => <CsCard key={c.title} title={c.title} body={c.body} />)}
        </div>
      </CsSection>

      {/* 02 — THE PROBLEM */}
      <CsSection num="02" title="El producto existía. La experiencia, no.">
        <p>Cuando me incorporé, la plataforma estaba en desarrollo activo pero sin una visión de experiencia unificada. El negocio quería escalarla a múltiples distribuidoras — algo imposible con lo que había.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          {[
            { title: "Experiencia fragmentada", body: "Módulos distribuidos en sistemas distintos sin coherencia de principio a fin." },
            { title: "Sin autogestión real", body: "Altas, reconexiones y cambios de titularidad requerían ir a una oficina física." },
            { title: "Sin design system", body: "Cada módulo era visualmente diferente. Imposible escalar a nuevas distribuidoras." },
            { title: "Lenguaje técnico sin filtrar", body: "La terminología del sector llegaba cruda al usuario. El producto hablaba como un técnico." },
          ].map((c) => <CsCard key={c.title} title={c.title} body={c.body} />)}
        </div>
      </CsSection>

      {/* 03 — MY ROLE */}
      <CsSection num="03" title="Único diseñador. Ownership del producto sin el título.">
        <p>Fui el único diseñador del proyecto, con responsabilidad directa sobre la definición de la experiencia, la arquitectura de información, el diseño de interfaces, el design system y la coherencia del producto.</p>
        <div className="callout">
          <p>"No lo traté como un rol de entrega sino como ownership. Si una decisión afectaba la coherencia del producto, la tomaba y la documentaba."</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <CsCard
            title="Responsabilidades de diseño"
            body="UX research · Arquitectura de información · Flujos condicionales · UI design · Prototipado · Design system · Documentación · QA"
          />
          <CsCard
            title="Responsabilidades de producto"
            body="Flujos funcionales con lógica de negocio · Negociación de scope · Comunicación con distribuidoras · Alineación comercial ↔ ingeniería"
          />
        </div>
      </CsSection>

      {/* 04 — DOMAIN */}
      <CsSection num="04" title="No se puede simplificar lo que no se entiende.">
        <p>Antes de diseñar una sola pantalla, dediqué tiempo a entender la lógica del negocio energético: tipos de suministro, escalas tarifarias (T1/T2/T3), estados del suministro, condiciones comerciales y regulatorias, y el ciclo de vida completo de procesos complejos como planes de pagos, altas servicios, reconexiones y cambios de titularidad, entre otros.</p>
        <div className="callout">
          <p>También realicé benchmarking de oficinas virtuales de distribuidoras eléctricas y plataformas de utilities internacionales — enfocándome en cómo resuelven la visualización de consumo y los flujos de reclamos.</p>
        </div>
      </CsSection>

      {/* 05 — PROCESS */}
      <CsSection num="05" title="Entrar a un sistema en movimiento y crear orden desde adentro.">
        <p>El proceso no fue un sprint UX de libro. El producto ya estaba en desarrollo cuando me incorporé. Tuve que construir estructura mientras el sistema seguía avanzando.</p>
        <div className="border border-border rounded-card overflow-hidden mt-6">
          {[
            { n: "01", title: "Inmersión en el dominio energético", body: "Estudié el negocio a través de expertos internos, mapas de procesos y documentación regulatoria. Construí un vocabulario compartido con el equipo para reducir la ambigüedad.", tags: ["Investigación de dominio", "Entrevistas internas"] },
            { n: "02", title: "Benchmarking competitivo", body: "Analicé plataformas de utilities a nivel nacional e internacional. El objetivo no fue copiar sino identificar qué patrones resuelven bien problemas similares.", tags: ["Análisis competitivo", "Referencias internacionales"] },
            { n: "03", title: "Arquitectura de flujos condicionales", body: "El mayor desafío: cada trámite tenía múltiples caminos según el estado del suministro y el tipo de usuario. Construí matrices de condiciones antes de comenzar wireframes.", tags: ["Matrices de condiciones", "Flujos ramificados", "Alineación con ingeniería"] },
            { n: "04", title: "Dashboard orientado a estado", body: "En vez de un dashboard genérico, diseñé un panel que prioriza la situación actual del usuario — mostrando la acción correcta según su estado (deuda, suspensión, validación pendiente).", tags: ["Diseño orientado a estados", "Comunicación proactiva"] },
            { n: "05", title: "Design system como infraestructura", body: "Construí el design system desde cero con un enfoque de producto. El sistema de theming basado en tokens permite que cada distribuidora personalice su marca sin tocar la arquitectura de componentes.", tags: ["Design tokens", "Theming white-label", "Documentación técnica"] },
          ].map((step, i, arr) => (
            <div key={step.n} className={`grid grid-cols-[40px_1fr] bg-surface ${i < arr.length - 1 ? "border-b border-border" : ""}`}>
              <div className="text-xs font-semibold text-text-tertiary border-r border-border flex items-start justify-center pt-6">{step.n}</div>
              <div className="p-5">
                <h4 className="text-sm font-semibold text-text-primary mb-1.5">{step.title}</h4>
                <p className="text-sm mb-3">{step.body}</p>
                <div className="flex flex-wrap gap-1">
                  {step.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CsSection>

      {/* 06 — KEY DECISIONS */}
      <CsSection num="06" title="Qué elegí no construir — y por qué.">
        <p>Las decisiones que descarté definen mi pensamiento de producto tanto como las que mantuve.</p>
        {[
          {
            title: "Dashboard: orientado a estado vs. menú genérico",
            chosen: { label: "Elegido", body: "Dashboard que prioriza el estado actual del suministro y sugiere acciones contextuales según la situación del usuario.", reason: "Los usuarios no gestionan su electricidad por placer — llegan porque algo pasó." },
            discarded: { label: "Descartado", body: "Dashboard genérico con acceso igual a todas las funciones independientemente del contexto del usuario.", reason: "Los usuarios en situaciones críticas no sabían qué hacer primero." },
          },
          {
            title: "Design system: theming centralizado vs. overrides por distribuidora",
            chosen: { label: "Elegido", body: "Tokens de diseño centralizados que separan la marca (colores, tipografía) de la estructura de componentes.", reason: "Onboarding de una nueva distribuidora en horas, no semanas. Sin ramas del producto." },
            discarded: { label: "Descartado", body: "Sistema de overrides donde cada distribuidora personaliza componentes individuales.", reason: "Imposible de mantener. Cada implementación se volvería una rama separada." },
          },
          {
            title: "Trámites: divulgación progresiva vs. formulario completo",
            chosen: { label: "Elegido", body: "Mostrar solo lo necesario en cada paso del flujo, con contexto y ayuda en el momento justo.", reason: "El dominio energético es complejo para usuarios no técnicos. La exposición total causaba abandono." },
            discarded: { label: "Descartado", body: "Formularios completos con todos los campos visibles desde el inicio.", reason: "Era replicar la lógica interna de la empresa en la interfaz del usuario." },
          },
        ].map((d) => (
          <div key={d.title} className="border border-border rounded-card overflow-hidden mb-3">
            <div className="bg-background px-5 py-3 border-b border-border text-sm font-semibold text-text-primary">{d.title}</div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              {[d.chosen, d.discarded].map((col, i) => (
                <div key={i} className={`p-5 text-sm text-text-secondary ${i === 0 ? "md:border-r border-b md:border-b-0 border-border" : ""}`}>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-2 ${i === 0 ? "text-green-700" : "text-red-600"}`}>{col.label}</div>
                  <p className="mb-2">{col.body}</p>
                  <p className="text-xs text-text-tertiary italic">{col.reason}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </CsSection>

      {/* 07 — DESIGN SYSTEM */}
      <CsSection num="07" title="Design System: construido para un producto, no para un proyecto.">
        <p>El design system no era un entregable — era la infraestructura que hacía posible todo lo demás. Lo construí desde cero con la escalabilidad y la flexibilidad white-label como restricciones de primer orden.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          {[
            { title: "Tokens de diseño", body: "Color, tipografía, espaciado y radius definidos como tokens — cambiar un tema no requiere modificar componentes." },
            { title: "Librería de componentes", body: "Componentes reutilizables con todos los estados: default, hover, active, disabled, error, loading." },
            { title: "Theming white-label", body: "Cada distribuidora aplica su marca (colores, tipografía, imágenes) sin tocar la arquitectura. Onboarding en horas." },
            { title: "Documentación técnica", body: "Cada componente documentado con guías de uso, variantes y specs para desarrollo. Redujo el tiempo de handoff." },
          ].map((c) => <CsCard key={c.title} title={c.title} body={c.body} />)}
        </div>
      </CsSection>

      {/* 08 — OUTCOME */}
      <CsSection num="08" title="De plataforma técnica a producto comercial.">
        <p>El impacto fue en tres dimensiones: experiencia de usuario, velocidad de ingeniería y posicionando la solución como un producto replicable y adaptable a distintos distribuidores.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          {[
            { value: "3×", label: "variantes sobre una sola base de diseño" },
            { value: "100%", label: "de trámites críticos sin visita presencial" },
            { value: "N+", label: "distribuidoras pueden adoptar sin rediseño" },
          ].map((m) => (
            <div key={m.label} className="bg-surface border border-border rounded-card p-6 text-center">
              <span className="block text-4xl font-bold text-text-primary tracking-tight mb-2">
                {m.value.replace(/[×+%]/, "")}
                <span className="text-accent">{m.value.match(/[×+%]/)?.[0]}</span>
              </span>
              <span className="text-sm text-text-secondary leading-snug">{m.label}</span>
            </div>
          ))}
        </div>
      </CsSection>

      {/* 09 — LEARNINGS */}
      <CsSection num="09" title="Lo que haría diferente.">
        <div className="border border-border rounded-card overflow-hidden">
          {[
            { icon: "🎯", title: "Definir métricas de éxito antes del primer sprint", body: "No tuvimos métricas de UX definidas desde el inicio. Sin una línea de base, es difícil demostrar mejora incremental. Hoy es lo primero que establezco." },
            { icon: "👥", title: "Involucrar usuarios reales más temprano", body: "Pasé tiempo comprendiendo el dominio desde adentro, pero tardé en validar esa comprensión con usuarios reales. Dos rondas de entrevistas tempranas habrían acelerado decisiones clave." },
            { icon: "📝", title: "Documentar decisiones, no solo componentes", body: "El design system documenta el qué, pero no el por qué. Cuando el equipo rotó, ese contexto perdido generó inconsistencias. Hoy incorporo decision logs en la documentación." },
          ].map((r, i, arr) => (
            <div key={r.title} className={`grid grid-cols-[32px_1fr] gap-4 p-5 bg-surface ${i < arr.length - 1 ? "border-b border-border" : ""}`}>
              <span className="text-base pt-0.5">{r.icon}</span>
              <div>
                <h4 className="text-sm font-semibold text-text-primary mb-1">{r.title}</h4>
                <p className="text-sm">{r.body}</p>
              </div>
            </div>
          ))}
        </div>
      </CsSection>

    </div>
  );
}

// ─── Componentes locales del case study ──────────────────────

function CsSection({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mb-16">
      <div className="cs-section-num">— {num}</div>
      <h2 className="text-2xl font-semibold text-text-primary mb-4">{title}</h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}

function CsCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-surface border border-border rounded-card p-5">
      <h4 className="text-sm font-semibold text-text-primary mb-2">{title}</h4>
      <p className="text-sm m-0">{body}</p>
    </div>
  );
}
