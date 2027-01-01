import { Phone } from 'lucide-react';
import ButtonLink, { buttonClasses } from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import { SITE } from '@/lib/site';

interface CTABandProps {
  title?: string;
  lead?: string;
  ctaTo?: string;
}

/**
 * Abschluss am Seitenende: eine Fläche in AHAD Grün, links der nächste Schritt
 * in einem Satz, rechts die zwei Wege (Formular oder Telefon).
 */
export default function CTABand({
  title = 'Zeigen Sie uns Ihr Objekt',
  lead = 'Bei der Besichtigung zeigen wir Ihnen anonymisierte Prüfprotokolle und Leistungsverzeichnisse aus laufenden Objekten. Danach erstellen wir Ihr Angebot.',
  ctaTo = '/angebot',
}: CTABandProps) {
  return (
    <section className="bg-accent text-white print:hidden">
      <div className="container-page section-y-sm grid grid-cols-1 items-center gap-x-14 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading dark title={title} />
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-white/90">{lead}</p>
        </div>

        <div data-main-cta="end" className="flex flex-col gap-3 lg:col-span-5 xl:ps-8">
          <ButtonLink to={ctaTo} variant="white" size="lg" arrow className="w-full">
            Kostenlose Besichtigung anfragen
          </ButtonLink>
          <a href={SITE.phoneHref} className={buttonClasses('outline-light', 'lg', 'w-full')}>
            <Phone size={17} aria-hidden="true" />
            {SITE.phone}
          </a>
          <p className="text-sm text-white/90">{SITE.hours}</p>
        </div>
      </div>
    </section>
  );
}
