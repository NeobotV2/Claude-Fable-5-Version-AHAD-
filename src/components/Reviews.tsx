import { useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import FeaturedTestimonial from '@/components/FeaturedTestimonial';
import { FEATURED_TESTIMONIAL_PUBLISHABLE, REVIEWS, REVIEWS_SOURCE_URL, type Review } from '@/lib/site';

/** Ab dieser Länge wird eine Bewertung eingeklappt, damit die Spalten gleich hoch bleiben. */
const COLLAPSE_AFTER = 220;

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} von 5 Sternen`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={16} className={i <= rating ? 'fill-amber-500 text-amber-500' : 'text-navy/20'} aria-hidden="true" />
      ))}
    </div>
  );
}

/** Eine Bewertung im Wortlaut. `source={false}`, wenn ihre Herkunft nicht zur Nennung freigegeben ist. */
export function ReviewItem({ review, source = true }: { review: Review; source?: boolean }) {
  const [open, setOpen] = useState(false);
  const long = review.text.length > COLLAPSE_AFTER;

  return (
    <figure className="border-t border-navy pt-5">
      <Stars rating={review.rating} />
      {/* Der volle Wortlaut steht immer im DOM; eingeklappt wird nur optisch. */}
      <blockquote className={`mt-3 text-ink leading-relaxed ${long && !open ? 'line-clamp-5' : ''}`}>
        „{review.text}“
      </blockquote>
      {long && (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="text-link mt-3 text-body-sm"
        >
          {open ? 'Weniger anzeigen' : 'Ganze Bewertung lesen'}
        </button>
      )}
      <figcaption className="mt-4 text-body-sm">
        <span className="font-semibold text-navy">{review.author}</span>
        {review.role && <span className="text-slate"> · {review.role}</span>}
        {source && <span className="text-slate"> · {REVIEWS_SOURCE_URL ? 'Google-Bewertung' : 'Kundenstimme'}</span>}
      </figcaption>
    </figure>
  );
}

interface ReviewsProps {
  /** Höchstzahl der Bewertungen; ohne Angabe alle freigegebenen. */
  limit?: number;
  /** Stellt die namentliche Kundenstimme in derselben Sektion über die Bewertungen. */
  withTestimonial?: boolean;
  /** Kundenstimme im ganzen Wortlaut statt nur mit ihrem Anfang. */
  fullQuote?: boolean;
}

/**
 * Echte Google-Bewertungen im Wortlaut. Rendert nichts, solange keine Reviews
 * in site.ts stehen. Die Startseite zeigt eine Auswahl, die Referenzen-Seite alle.
 */
export default function Reviews({ limit, withTestimonial = false, fullQuote = false }: ReviewsProps) {
  const shown = REVIEWS.slice(0, limit);
  // Ohne freigegebene Bewertungen bleibt höchstens die Kundenstimme als eigene Sektion.
  if (shown.length === 0) return withTestimonial ? <FeaturedTestimonial /> : null;

  const lead = withTestimonial && FEATURED_TESTIMONIAL_PUBLISHABLE;
  const columns = shown.length <= 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="section-y border-t border-line bg-white">
      <div className="container-page">
        <div className="mb-8 flex flex-col justify-between gap-x-8 gap-y-3 lg:flex-row lg:items-end">
          <SectionHeading title="Was Kundinnen und Kunden über die Zusammenarbeit sagen" className="max-w-2xl" />
          {REVIEWS_SOURCE_URL && (
            <a href={REVIEWS_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="text-link flex-shrink-0">
              Alle Bewertungen auf Google ansehen
              <span className="sr-only"> (öffnet neuen Tab)</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
        </div>
        {lead && <FeaturedTestimonial embedded full={fullQuote} className="mb-12 border-t border-navy pt-8" />}
        <div className={`grid grid-cols-1 gap-x-14 gap-y-10 ${columns}`}>
          {shown.map((review) => (
            <ReviewItem key={review.author} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
