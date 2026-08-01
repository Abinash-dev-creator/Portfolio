import { CONTACT } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="section-container flex flex-col items-center justify-between gap-4 text-sm text-ink-muted md:flex-row">
        <p>© {new Date().getFullYear()} {CONTACT.name}. Built for a journey, not a portfolio.</p>
        <div className="flex items-center gap-6">
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink-primary">
            LinkedIn
          </a>
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink-primary">
            GitHub
          </a>
          <a href={`mailto:${CONTACT.email}`} className="hover:text-ink-primary">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
