import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import ClientLogos from '@/components/ClientLogos';
import {
  CLIENT_REFERENCES,
  FEATURED_TESTIMONIAL as T,
  FEATURED_TESTIMONIAL_PUBLISHABLE,
  GOOGLE_RATING,
} from '@/lib/site';

/**
 * Kundenbelege für Leistungs-, Branchen- und Standortseiten. Viele Besucher
 * landen über die Suche direkt dort und sehen die Startseite nie.
 *
 * Ein Abschnitt mit drei freigegebenen Belegen: Auszug der namentlichen
 * Kundenstimme, Google-Bewertung, Kundenlogos. Fehlt eine Freigabe, entfällt
 * der jeweilige Teil; fehlen alle, entfällt der Abschnitt.
 */
export default function CustomerProof() {
  const testimonial = FEATURED_TESTIMONIAL_PUBLISHABLE ? T : null;
  if (!testimonial && !GOOGLE_RATING && CLIENT_REFERENCES.length === 0) return null;

  return (
    <section className="section-y-sm bg-white border-t border-line" aria-label="Kundenstimme und Auftraggeber">
      {(testimonial || GOOGLE_RATING) && (
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10">
          {testimonial && (
            <figure className="lg:col-span-8">
              <p className="eyebrow text-accent mb-4">Kundenstimme</p>
              <blockquote className="text-xl lg:text-2xl leading-[1.5] font-medium text-navy">
                „{testimonial.excerpt}“
              </blockquote>
              <figcaption className="mt-5 text-body-sm text-slate">
                <span className="font-semibold text-navy">{testimonial.person}</span>, {testimonial.personRole},{' '}
                {testimonial.company}
              </figcaption>
            </figure>
          )}
          {GOOGLE_RATING && (
            <div className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10 self-center">
              <p className="flex items-center gap-3 font-accent text-4xl font-semibold text-navy tabular-nums">
                {GOOGLE_RATING.value.toFixed(1).replace('.', ',')}
                <Star size={26} className="fill-amber-500 text-amber-500" aria-hidden="true" />
              </p>
              <p className="mt-1.5 text-body-sm text-slate">von 5 bei {GOOGLE_RATING.count} Google-Bewertungen</p>
              <Link to="/referenzen" className="text-link mt-3">
                Alle Referenzen
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      )}
      {CLIENT_REFERENCES.length > 0 && (
        <div className="mt-12">
          <div className="container-page mb-6">
            <p className="eyebrow text-slate">Einige unserer Auftraggeber</p>
          </div>
          <ClientLogos layout="marquee" />
        </div>
      )}
    </section>
  );
}
