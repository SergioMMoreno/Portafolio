export default function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="container-main py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-text-tertiary m-0">Sergio Moreno | Product Designer — 2026</p>
        <div className="flex gap-6">
          <a
            href="mailto:sergiomanuelmoreno018@gmail.com"
            className="text-sm text-text-tertiary hover:text-text-primary transition-colors"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/sergiomanuelmoreno0/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-text-tertiary hover:text-text-primary transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
