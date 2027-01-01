import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin } from 'lucide-react';
import Logo from '@/components/Logo';
import { cn } from '@/lib/utils';
import { SITE } from '@/lib/site';
import { CLAIM } from '@/lib/messaging';

const BUILD_YEAR = typeof __BUILD_YEAR__ === 'number' ? __BUILD_YEAR__ : new Date().getFullYear();

const columns = [
  {
    title: 'Leistungen',
    links: [
      { label: 'Unterhaltsreinigung', href: '/leistungen/unterhaltsreinigung' },
      { label: 'Industriereinigung', href: '/leistungen/industrie-produktionsreinigung' },
      { label: 'Glas- & Fassadenreinigung', href: '/leistungen/glas-fassadenreinigung' },
      { label: 'Baureinigung', href: '/leistungen/baureinigung' },
      { label: 'Medizintechnik & Reinraum', href: '/leistungen/medizintechnik-reinigung' },
      { label: 'Sonderreinigung', href: '/leistungen/sonderreinigung-stillstandsservice' },
      { label: 'Winterdienst & Hausmeister', href: '/leistungen/winterdienst-hausmeisterservice' },
      { label: 'Küchenabluftreinigung', href: '/leistungen/kuechenabluftreinigung-vdi-2052' },
      { label: 'Alle Leistungen', href: '/leistungen' },
    ],
  },
  {
    title: 'Branchen',
    links: [
      { label: 'Industrie & Produktion', href: '/branchen/industrie-produktion' },
      { label: 'Medizintechnik', href: '/branchen/medizintechnik' },
      { label: 'Büro & Verwaltung', href: '/branchen/buero-verwaltung' },
      { label: 'Gewerbeobjekte', href: '/branchen/gewerbeobjekte' },
      { label: 'Hotellerie & Objektbetrieb', href: '/branchen/hotellerie-objektbetrieb' },
    ],
  },
  {
    title: 'Unternehmen',
    links: [
      { label: 'Über uns', href: '/unternehmen' },
      { label: 'Das AHAD System', href: '/ahad-system' },
      { label: 'Referenzen', href: '/referenzen' },
      { label: 'Karriere', href: '/karriere' },
      { label: 'Fachwissen', href: '/fachwissen' },
      { label: 'Aktuelles', href: '/aktuelles' },
      { label: 'Kontakt', href: '/kontakt' },
    ],
  },
  {
    // Lokale Relevanz & SEO: jede Standortseite ist von jeder Seite aus erreichbar.
    title: 'Einsatzgebiete',
    links: [
      { label: 'Villingen-Schwenningen', href: '/standorte/villingen-schwenningen' },
      { label: 'Donaueschingen', href: '/standorte/donaueschingen' },
      { label: 'Tuttlingen', href: '/standorte/tuttlingen' },
      { label: 'Konstanz', href: '/standorte/konstanz' },
      { label: 'Stuttgart', href: '/standorte/stuttgart' },
      { label: 'Alle Standorte', href: '/standorte' },
    ],
  },
];

// py-2.5 vergrößert die Trefferfläche je Link auf dem Handy auf gut 42 px.
const linkClass = 'inline-block py-2.5 lg:py-1.5 text-body-sm text-ondark/75 hover:text-white transition-colors';

interface FooterProps {
  /**
   * Nur Pflichtangaben und Kontakt: für die Formulare. Wer gerade etwas ausfüllt,
   * braucht keine 29 Links, die davon wegführen.
   */
  compact?: boolean;
  /** Platz für die feste Leiste am Handy; ohne Leiste bliebe dort nur eine leere Fläche. */
  roomForBar?: boolean;
}

export default function Footer({ compact = false, roomForBar = false }: FooterProps) {
  // Vorgerendert wird mit dem Build-Jahr; im Browser nach dem Laden das aktuelle
  // Jahr setzen. So weicht das HTML nach einem Jahreswechsel nicht vom Skript ab.
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);

  const legal = (
    <div className="flex flex-col gap-x-6 gap-y-1 text-caption text-ondark/75 md:flex-row md:items-center md:justify-between">
      <p>
        © {year} {SITE.legalName}
      </p>
      {/* Trefferflächen mindestens 44 px hoch (py-3) bzw. 44 × 44 px (Icons). */}
      <div className="flex flex-wrap items-center gap-x-5">
        <Link to="/impressum" className="py-3 hover:text-white transition-colors">
          Impressum
        </Link>
        <Link to="/datenschutz" className="py-3 hover:text-white transition-colors">
          Datenschutz
        </Link>
        {compact ? (
          <a href={SITE.emailHref} className="py-3 hover:text-white transition-colors">
            {SITE.email}
          </a>
        ) : (
          <>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AHAD Cleaning auf Instagram"
              className="-mx-2 grid h-11 w-11 place-items-center hover:text-white transition-colors"
            >
              <Instagram size={20} aria-hidden="true" />
            </a>
            <a
              href={SITE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AHAD Cleaning auf LinkedIn"
              className="-mx-2 grid h-11 w-11 place-items-center hover:text-white transition-colors"
            >
              <Linkedin size={20} aria-hidden="true" />
            </a>
          </>
        )}
      </div>
    </div>
  );

  if (compact) {
    return (
      <footer lang="de" dir="ltr" className="bg-navy-900 text-white">
        <div className="container-page py-4">{legal}</div>
      </footer>
    );
  }

  return (
    <footer lang="de" dir="ltr" className="bg-navy-900 text-white">
      <div className="container-page">
        <div className="section-y-sm grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10">
          {/* Marke und Anschrift */}
          <div className="col-span-2 lg:col-span-4">
            <Logo variant="dark" size={42} />
            {/* Marken-Claim als Signatur (Designbook: der eine Claim) */}
            <p className="mt-3 text-sm font-semibold text-mint">{CLAIM}</p>
            <address className="mt-5 not-italic text-body-sm leading-7 text-ondark/75">
              {SITE.address.street}
              <br />
              {SITE.address.zip} {SITE.address.city}
              <br />
              <a href={SITE.phoneHref} className="inline-block py-2 -my-0.5 font-semibold text-white hover:text-mint transition-colors">
                {SITE.phone}
              </a>
              <br />
              <a href={SITE.emailHref} className="inline-block py-2 -my-0.5 hover:text-white transition-colors">
                {SITE.email}
              </a>
              <br />
              {SITE.hours}
            </address>
          </div>

          {/* Navigationsspalten */}
          {columns.map((col) => (
            <nav key={col.title} className="lg:col-span-2" aria-label={col.title}>
              <p className="text-sm font-semibold text-white mb-2">{col.title}</p>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Zweites Geschäftsfeld der GmbH — bewusst dezent, kein Ablenken vom
            Cleaning-Conversion-Ziel. Wechselseitige Verlinkung stärkt beide Marken. */}
        <p className="py-4 border-t border-white/15 text-body-sm text-ondark/75">
          Unser zweites Geschäftsfeld:{' '}
          <a
            href={SITE.careUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2.5 font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white"
          >
            AHAD Care, Unterstützung im Alltag<span className="sr-only"> (öffnet neuen Tab)</span>
          </a>
        </p>

        {/* Extra Bodenabstand auf Mobile, damit die fixe Anfrage-Leiste die Rechtslinks nicht überdeckt. */}
        <div className={cn('border-t border-white/15 pt-2', roomForBar ? 'pb-24 sm:pb-2' : 'pb-2')}>{legal}</div>
      </div>
    </footer>
  );
}
