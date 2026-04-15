import Section from "@/components/Section";

export default function ContactPage() {
  return (
    <Section label="Contacto" divider={false}>
      <div className="max-w-lg">
        <h2 className="text-text-primary mb-4">Llevemos un producto complejo a algo claro.</h2>
        <p className="text-lg leading-relaxed mb-10">
          Trabajo en productos donde la complejidad viene del sistema: múltiples estados, reglas de negocio y decisiones que impactan en el producto real.
          <br />
          Si estás construyendo algo así y necesitás ordenar esa complejidad en una experiencia clara, podemos hablar.
        </p>

        {/* Canales de contacto */}
        <div className="flex flex-col gap-3">
          {[
            {
              type: "Email",
              value: "Escribime por mail (respuesta rápida)",
              href: "mailto:sergiomanuelmoreno018@gmail.com",
            },
            {
              type: "LinkedIn",
              value: "Perfil profesional y experiencia completa",
              href: "https://www.linkedin.com/in/sergiomanuelmoreno0/",
            },
          ].map((channel) => (
            <a
              key={channel.type}
              href={channel.href}
              target={channel.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="bg-surface border border-border rounded-card px-6 py-5
                         flex items-center justify-between
                         transition-all duration-150
                         hover:border-slate-300 hover:shadow-md"
            >
              <div>
                <div className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-1">
                  {channel.type}
                </div>
                <div className="text-base font-medium text-text-primary">{channel.value}</div>
              </div>
              <span className="text-slate-300 text-lg">↗</span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
