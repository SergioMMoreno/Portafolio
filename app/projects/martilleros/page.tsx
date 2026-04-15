import Link from "next/link";
import Image from "next/image";

export default function MartillerosBaPage() {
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
        <span className="text-xs font-medium text-sky-700 bg-sky-50 border border-sky-200 rounded-md px-2 py-0.5">
          Sector Profesional
        </span>
        <span className="tag">UX/UI Designer</span>
        <span className="tag">Sitio institucional · WordPress</span>
      </div>

      {/* ── TÍTULO ───────────────────────────────────────────── */}
      <h1 className="text-3xl font-semibold text-text-primary leading-tight mb-4">
        Redefiniendo la experiencia digital del Colegio de Martilleros de la Provincia de Buenos Aires
      </h1>
      <p className="text-lg text-text-secondary leading-relaxed mb-12">
        Lideré la redefinición de la experiencia digital del colegio — desde la arquitectura de información hasta nuevas herramientas interactivas — para que los profesionales matriculados accedan a lo que necesitan sin fricción. <br />
        Este proyecto formó parte de un ecosistema más amplio que también incluyó la aplicación (mobile y desktop) y piezas de comunicación, aunque el sitio web fue el núcleo principal de la experiencia.
      </p>


      <span className="text-red-500">agregar img</span> <br /> <br />

      {/* ── META STRIP ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border border border-border rounded-card overflow-hidden mb-16">
        {[
          { label: "Industria", value: "Seguridad social · Profesional" },
          { label: "Tipo de producto", value: "Plataforma digital institucional" },
          { label: "Mi rol", value: "UX/UI Designer · Web, App y Comunicación" },
          { label: "Stack", value: "WordPress · Figma · App Design" },
        ].map((m) => (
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
        <p>El Colegio de Martilleros BA cuenta con una plataforma digital que combina funciones institucionales con acceso a información y servicios para profesionales matriculados.</p>
        <p>N o se trata solo de un sitio informativo: dentro del mismo entorno conviven contenidos públicos, consultas frecuentes y tareas clave para el ejercicio profesional, lo que exige una estructura clara y fácil de recorrer para distintos tipos de usuarios.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          {[
            { title: "Profesionales matriculados", body: "Necesitan acceder rápidamente a información administrativa, aportes y normativa." },
            { title: "Nuevos profesionales", body: "Personas en proceso de matriculación que necesitan una guía clara del proceso." },
            { title: "Sitio institucional", body: "Comunicación oficial, noticias del sector y representación ante el público general." },
            { title: "Herramientas digitales", body: "Mapa de colegios departamentales, normativa, aportes y duodécimos." },
          ].map((c) => <CsCard key={c.title} title={c.title} body={c.body} />)}
        </div>
      </CsSection>

      {/* 02 — THE PROBLEM */}
      <CsSection num="02" title="Información crítica, imposible de encontrar.">
        <p>El principal problema no era la falta de contenido, sino cómo estaba distribuido dentro de la plataforma. La información estaba dispersa, sin jerarquía clara y con múltiples puntos de acceso, lo que dificultaba encontrar lo importante, especialmente para quienes necesitaban resolver tareas concretas en poco tiempo.</p>
        <p>Además, funcionalidades clave como el pago de aportes convivían dentro del sitio junto con el resto del contenido institucional, lo que aumentaba la fricción y hacía que tareas críticas dependieran de una navegación poco clara. Esto no solo afectaba la experiencia general, sino que evidenciaba la necesidad de repensar qué debía resolverse desde la web y qué tenía más sentido unificar dentro de una aplicación.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { title: "Información dispersa", body: "El contenido estaba distribuido en múltiples páginas sin jerarquía clara. Encontrar datos básicos requería recorrer el sitio entero." },
            { title: "Navegación compleja", body: "La estructura del menú reflejaba la lógica interna de la caja, no los casos de uso de los profesionales." },
            { title: "Sin jerarquía visual", body: "Todo el contenido tenía el mismo peso. Aportes, duodécimos y normativa no se diferenciaban del contenido secundario." },
            { title: "Barrera para nuevos profesionales", body: "No había una guía clara del proceso de matriculación, lo que generaba consultas telefónicas que podían resolverse digitalmente." },
          ].map((c) => <CsCard key={c.title} title={c.title} body={c.body} />)}
        </div>
        <div className="callout">
          <p>El patrón más frecuente: los usuarios llegaban buscando información específica, recorrían varias páginas sin encontrarla y terminaban llamando a la caja/colegio. El sitio no estaba sirviendo su función principal.</p>
        </div>
      </CsSection>

      {/* 03 — MY ROLE */}
      <CsSection num="03" title="UX/UI Designer — del análisis a la implementación.">
        <p>Participé como UX/UI Designer con responsabilidad end-to-end: desde el análisis del problema hasta la implementación del sitio institucional y el diseño de una aplicación móvil para complementar la experiencia. <br /> <p>Además, trabajé en otras piezas del mismo ecosistema digital para mantener coherencia en la experiencia, incluyendo materiales gráficos para acompañar la comunicación del producto.</p>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <CsCard title="Análisis y estrategia" body="Análisis del sitio existente · Identificación de problemas · Mapeo de necesidades de usuarios · Definición de nueva arquitectura de información" />
          <CsCard title="Diseño y construcción" body="Diseño UX de nuevas secciones · Diseño UI de componentes · Optimización de navegación · Diseño y construcción de sitio institucional en WordPress" />
        </div>
      </CsSection>

      {/* 04 — DOMAIN */}
      <CsSection num="04" title="Un sitio institucional con lógica de producto.">
        <p>Los sitios institucionales de colegios profesionales tienen una complejidad propia: combinan comunicación pública con recursos administrativos específicos para sus matriculados.</p>
        <div className="callout">
          <p>Los profesionales matriculados llegan con consultas muy específicas: ¿cuánto debo pagar este mes? ¿Cuál es el colegio departamental de mi zona? El sitio tiene que responder esas preguntas en segundos, no en minutos.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          {[
            { title: "Aportes y duodécimos", body: "Dato de consulta frecuente y urgente. Requería acceso directo desde la navegación principal." },
            { title: "Normativa del colegio", body: "Documentación legal que los matriculados consultan periódicamente. Debía estar organizada y ser buscable." },
            { title: "Colegios departamentales", body: "La provincia tiene múltiples colegios. Los profesionales necesitan ubicar el suyo y acceder a sus datos rápidamente." },
            { title: "Proceso de matriculación", body: "Información para nuevos profesionales sobre requisitos, pasos y costos. Una guía clara, no un listado de documentos." },
          ].map((c) => <CsCard key={c.title} title={c.title} body={c.body} />)}
        </div>
      </CsSection>

      {/* 05 — PROCESS */}
      <CsSection num="05" title="Reorganizar sin perder lo que funcionaba.">
        <div className="border border-border rounded-card overflow-hidden">
          {[
            { n: "01", title: "Análisis del sitio existente", body: "Mapeé la estructura de navegación actual, identifiqué los puntos de fricción principales y documenté los contenidos más buscados.", tags: ["Auditoría de contenido", "Mapeo de navegación"] },
            { n: "02", title: "Redefinición de arquitectura de información", body: "Reorganicé el contenido priorizando los casos de uso reales de los profesionales por encima de la lógica interna del colegio.", tags: ["Card sorting conceptual", "Jerarquía de contenido", "Nueva estructura de secciones"] },
            { n: "03", title: "Diseño de nuevas secciones y componentes", body: "Diseñé las nuevas secciones con foco en claridad visual y acceso directo, priorizando la legibilidad y la reducción del ruido visual.", tags: ["Diseño de secciones", "Componentes", "Jerarquía tipográfica"] },
            { n: "04", title: "Mapa interactivo de colegios", body: "Diseñé e implementé un mapa interactivo de la provincia que permite explorar cada colegio departamental y acceder a su información directamente.", tags: ["Herramienta interactiva", "Visualización geográfica"] },
            { n: "05", title: "Iteración y refinamiento", body: "Múltiples iteraciones sobre la presentación del contenido para lograr mayor claridad sin perder completitud.", tags: ["Iteraciones de contenido", "WordPress"] },
          ].map((step, i, arr) => (
            <div key={step.n} className={`grid grid-cols-[40px_1fr] bg-surface ${i < arr.length - 1 ? "border-b border-border" : ""}`}>
              <div className="text-xs font-semibold text-text-tertiary border-r border-border flex items-start justify-center pt-5">{step.n}</div>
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
      <CsSection num="06" title="Decisiones que cambiaron la experiencia.">
        {[
          {
            title: "Organización: por caso de uso del profesional vs. lógica interna",
            chosen: { body: "Contenido reorganizado según las necesidades reales: acceso directo a aportes, normativa y colegios departamentales desde la navegación principal.", reason: "Los usuarios llegan con una consulta específica y urgente." },
            discarded: { body: "Mantener la estructura organizada por áreas administrativas internas.", reason: "La lógica interna raramente coincide con la lógica de búsqueda de los usuarios." },
          },
          {
            title: "Colegios departamentales: mapa interactivo vs. lista de texto",
            chosen: { body: "Mapa interactivo de la provincia que permite explorar visualmente cada colegio departamental.", reason: "Un mapa es más natural para ubicar el colegio propio que recorrer una lista de nombres." },
            discarded: { body: "Lista de texto con colegios y sus datos de contacto, como existía en el sitio anterior.", reason: "Requería conocer el nombre del colegio de antemano. Muchos usuarios no sabían a qué departamento pertenecían." },
          },
          {
            title: "Aportes: sección prominente vs. enterrada en navegación",
            chosen: { body: "Acceso directo a aportes y duodécimos desde la navegación principal y elementos de acceso rápido en el home.", reason: "Era el contenido más buscado. Ocultarlo generaba el patrón de abandono más frecuente." },
            discarded: { body: "Mantenerlo como sub-sección dentro de 'Servicios' o 'Información para matriculados'.", reason: "Requería 3-4 niveles de navegación para llegar a información con frecuencia mensual." },
          },
        ].map((d) => (
          <div key={d.title} className="border border-border rounded-card overflow-hidden mb-3">
            <div className="bg-background px-5 py-3 border-b border-border text-sm font-semibold text-text-primary">{d.title}</div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              {[
                { ...d.chosen, label: "Elegido", isChosen: true },
                { ...d.discarded, label: "Descartado", isChosen: false },
              ].map((col, i) => (
                <div key={i} className={`p-5 text-sm text-text-secondary ${i === 0 ? "md:border-r border-b md:border-b-0 border-border" : ""}`}>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-2 ${col.isChosen ? "text-green-700" : "text-red-600"}`}>{col.label}</div>
                  <p className="mb-2">{col.body}</p>
                  <p className="text-xs text-text-tertiary italic">{col.reason}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </CsSection>

      {/* 07 — OUTCOME */}
      <CsSection num="07" title="Un sitio institucional que funciona como producto.">
        <p>El resultado fue una plataforma más clara y organizada que reduce la fricción para los profesionales y mejora la imagen digital del colegio.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          {[
            { title: "Navegación más simple", body: "La restructuración redujo la cantidad de pasos para llegar a los contenidos más buscados." },
            { title: "Jerarquía visual clara", body: "Los contenidos críticos se diferencian visualmente. La página tiene una lectura más clara." },
            { title: "Mapa interactivo", body: "El mapa de colegios convirtió una consulta frustrante en una experiencia directa e intuitiva." },
            { title: "Punto central de referencia", body: "El sitio pasó de repositorio mal organizado a referencia principal para los profesionales." },
          ].map((c) => <CsCard key={c.title} title={c.title} body={c.body} />)}
        </div>
      </CsSection>

      {/* 08 — LEARNINGS */}
      <CsSection num="08" title="La arquitectura de información es diseño de producto.">
        <div className="border border-border rounded-card overflow-hidden">
          {[
            { icon: "🏛️", title: "Los sitios institucionales tienen lógica de producto", body: "Diseñar para un colegio profesional requiere el mismo pensamiento sistémico que una plataforma SaaS. Los usuarios llegan con tareas específicas y expectativas de eficiencia." },
            { icon: "🗂️", title: "La claridad estructural supera a la estética decorativa", body: "Las mejoras más impactantes no fueron visuales sino estructurales. Reorganizar la navegación y destacar la información correcta tuvo más impacto que cualquier cambio visual." },
            { icon: "🗺️", title: "Una herramienta bien ubicada puede transformar una sección entera", body: "El mapa de colegios demostró que una sola herramienta interactiva bien diseñada puede resolver completamente una consulta que antes generaba fricción." },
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

// ─── Componentes locales ─────────────────────────────────────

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
