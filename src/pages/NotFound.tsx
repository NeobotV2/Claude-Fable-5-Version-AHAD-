import { Link } from 'react-router-dom';
import { Home, ArrowRight, Sparkles } from 'lucide-react';
import SEO from '@/components/SEO';
import ButtonLink from '@/components/ui/Button';

const quickLinks = [
  { label: 'Unsere Leistungen', href: '/leistungen' },
  { label: 'Einsatzgebiete', href: '/standorte' },
  { label: 'Karriere', href: '/karriere' },
  { label: 'Kontakt', href: '/kontakt' },
];

export default function NotFound() {
  return (
    <div className="relative min-h-[100svh] flex items-center bg-navy text-white overflow-hidden pt-16">
      <SEO
        title="Seite nicht gefunden (404) | AHAD Cleaning"
        description="Diese Seite existiert nicht mehr oder wurde verschoben."
        noindex
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-8 py-40 text-center">
        <span className="eyebrow text-mint justify-center mb-6">
          <Sparkles size={14} aria-hidden="true" />
          Seite nicht gefunden
        </span>
        <h1 className="font-logo font-black text-[clamp(6rem,20vw,12rem)] leading-none tracking-tighter text-white/95">
          404
        </h1>
        <p className="text-xl text-ondark/85 font-medium mt-6 mb-10 max-w-xl mx-auto">
          Diese Seite existiert nicht mehr oder wurde verschoben. Über die folgenden Links kommen Sie weiter.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
          <ButtonLink to="/" variant="mint" size="lg" arrow>
            <span className="inline-flex items-center gap-2">
              <Home size={17} aria-hidden="true" />
              Zur Startseite
            </span>
          </ButtonLink>
          <ButtonLink to="/angebot" variant="outline-light" size="lg">
            Kostenlose Besichtigung anfragen
          </ButtonLink>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="inline-flex items-center gap-1.5 text-caption font-semibold text-ondark/75 hover:text-mint bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-md transition-colors"
            >
              {link.label}
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
