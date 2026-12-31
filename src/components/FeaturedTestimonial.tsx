import { FEATURED_TESTIMONIAL as T, FEATURED_TESTIMONIAL_PUBLISHABLE } from '@/lib/site';
import { cn } from '@/lib/utils';
import { intrinsicSizeFor } from '@/lib/images';

interface FeaturedTestimonialProps {
  /** Ohne eigene Sektion: für die gemeinsame Kundenstimmen-Sektion (siehe Reviews). */
  embedded?: boolean;
  /** Ganzes Zitat statt des Anfangs (Referenzen-Seite). */
  full?: boolean;
  className?: string;
}

/**
 * Hervorgehobene, echte Kundenstimme (Südwest Messe) — das stärkste
 * Vertrauenselement: namentlich, detailliert, mit Kundenlogo und Freigabe.
 * Links wer spricht, rechts der unveränderte Wortlaut.
 */
export default function FeaturedTestimonial({ embedded = false, full = false, className }: FeaturedTestimonialProps) {
  if (!FEATURED_TESTIMONIAL_PUBLISHABLE || !T) return null;

  const figure = (
    <figure
      className={cn('grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-8', !embedded && 'container-page', className)}
    >
      <figcaption className="lg:col-span-4 lg:order-1 order-2">
        <img
          src={T.logo}
          alt={`Logo ${T.shortName}`}
          {...intrinsicSizeFor(T.logo)}
          title={T.company}
          loading="lazy"
          decoding="async"
          className="h-14 w-auto max-w-[13rem] object-contain object-left mb-5"
        />
        <p className="font-semibold text-navy">{T.person}</p>
        <p className="text-body-sm text-slate leading-relaxed">
          {T.personRole}
          <br />
          {T.company}
        </p>
        <p className="mt-2 text-body-sm text-slate">
          {T.relationship} · {T.location}
        </p>
      </figcaption>

      <blockquote
        className={cn(
          'order-1 font-medium text-navy lg:order-2 lg:col-span-8',
          // Der ganze Wortlaut ist zehn Zeilen lang: kleiner, damit man ihn wirklich liest.
          full ? 'text-lg leading-relaxed' : 'text-xl leading-[1.5] lg:text-2xl',
        )}
      >
        „{full ? T.quote : T.excerpt}“
      </blockquote>
    </figure>
  );

  if (embedded) return figure;

  return (
    <section className="section-y bg-white border-t border-line" aria-label="Kundenstimme">
      {figure}
    </section>
  );
}
