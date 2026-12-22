import { Phone, UserCheck } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import FactRow from '@/components/ui/FactRow';
import { cn } from '@/lib/utils';
import { GUARANTEES, PROOF_POINTS, OBJEKTLEITUNG, SITE } from '@/lib/site';

/**
 * Das AHAD-Versprechen: benannte Risikoumkehr (Nachbesserung, Festpreis,
 * faire Laufzeit) + operative Eckwerte + die Objektleitung.
 *
 * Gesetzt wie eine Vertragsübersicht: Eckwerte als Zahlenzeile, Zusagen als
 * Tabelle mit Haarlinien. Keine Karten, keine Icons.
 */
export default function Guarantee({ dark = false }: { dark?: boolean }) {
  // Fail-closed konsistent zu Ende gedacht: Solange die Zusagen im
  // Claim-Register nicht freigegeben sind (GUARANTEES leer), darf auch die
  // Überschrift „Drei Zusagen …" nicht stehen — sonst verspricht die Sektion
  // Inhalte, die darunter fehlen (leeres Loch im Layout).
  if (GUARANTEES.length === 0) return null;

  return (
    <section className={cn('section-y', dark ? 'bg-navy text-white' : 'bg-white border-t border-line')}>
      <div className="container-page">
        <SectionHeading
          eyebrow="Das AHAD-Versprechen"
          title="Drei Zusagen, auf die Sie sich berufen können."
          lead="Wenn etwas nicht stimmt, bessern wir kostenfrei nach."
          dark={dark}
          className="max-w-3xl mb-12"
        />

        {/* Eckwerte (eigenständig gegated — nur rendern, wenn freigegeben) */}
        {PROOF_POINTS.length > 0 && <FactRow framed dark={dark} items={PROOF_POINTS} className="mb-14" />}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-12">
          {/* Die Zusagen im Wortlaut */}
          <dl className={cn('lg:col-span-8 border-t', dark ? 'border-white/40' : 'border-navy')}>
            {GUARANTEES.map((g) => (
              <div key={g.title} className={cn('grid sm:grid-cols-[13rem_1fr] gap-x-8 gap-y-1 py-5 border-b', dark ? 'border-white/15' : 'border-line')}>
                <dt className={cn('font-semibold text-lg', dark ? 'text-white' : 'text-navy')}>{g.title}</dt>
                <dd className={cn('leading-relaxed', dark ? 'text-ondark' : 'text-slate')}>{g.promise}</dd>
              </div>
            ))}
          </dl>

          {/* Objektleitung */}
          <figure className={cn('lg:col-span-4 self-start border-l-2 pl-6', dark ? 'border-mint' : 'border-accent')}>
            <blockquote className={cn('text-lg font-medium leading-relaxed', dark ? 'text-white' : 'text-navy')}>„{OBJEKTLEITUNG.quote}“</blockquote>
            <figcaption className="mt-5 flex items-center gap-3.5">
              {OBJEKTLEITUNG.photo ? (
                <img
                  src={OBJEKTLEITUNG.photo}
                  alt={OBJEKTLEITUNG.name}
                  width={56}
                  height={56}
                  className="w-14 h-14 object-cover"
                  loading="lazy"
                />
              ) : (
                <span className={cn('w-11 h-11 grid place-items-center flex-shrink-0', dark ? 'bg-mint text-navy' : 'bg-navy text-mint')} aria-hidden="true">
                  <UserCheck size={20} />
                </span>
              )}
              <span className="text-body-sm">
                <span className={cn('block font-semibold', dark ? 'text-white' : 'text-navy')}>{OBJEKTLEITUNG.name}</span>
                <span className={cn('block', dark ? 'text-ondark/85' : 'text-slate')}>{OBJEKTLEITUNG.role}</span>
              </span>
            </figcaption>
            <div className={cn('mt-5 pt-4 border-t', dark ? 'border-white/15' : 'border-line')}>
              <a
                href={SITE.phoneHref}
                className={cn('inline-flex items-center gap-2 font-accent font-semibold transition-colors', dark ? 'text-white hover:text-mint' : 'text-navy hover:text-accent')}
              >
                <Phone size={16} className={cn('flex-shrink-0', dark ? 'text-mint' : 'text-accent')} aria-hidden="true" />
                {SITE.phone}
              </a>
              <p className={cn('text-caption mt-0.5', dark ? 'text-ondark/85' : 'text-slate')}>{SITE.hours}</p>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
