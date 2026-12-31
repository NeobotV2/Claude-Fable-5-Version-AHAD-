import SectionHeading from '@/components/ui/SectionHeading';
import { canPublishVerification, CLAIM_VERIFICATIONS, GUARANTEES } from '@/lib/site';

/**
 * Das AHAD-Versprechen: Nachbesserung, Festpreis und faire Laufzeit im Wortlaut,
 * gesetzt wie eine Vertragsübersicht.
 */
export default function Guarantee() {
  // Ohne Freigabe im Claim-Register entfällt der ganze Abschnitt: Die Überschrift
  // verspräche sonst Zusagen, die darunter fehlen.
  if (GUARANTEES.length === 0) return null;

  return (
    <section className="section-y bg-navy text-white">
      <div className="container-page grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-12">
        <SectionHeading
          dark
          title="Drei Zusagen, auf die Sie sich berufen können"
          lead={`Stimmt etwas nicht, erreichen Sie Ihre Objektleitung direkt am Telefon, ohne Ticketsystem und Warteschleife.${
            canPublishVerification(CLAIM_VERIFICATIONS.insurance)
              ? ' Für Schäden haben wir eine Betriebshaftpflichtversicherung.'
              : ''
          }`}
          className="lg:col-span-5"
        />
        <dl className="border-t border-white/40 lg:col-span-7">
          {GUARANTEES.map((g) => (
            <div key={g.title} className="grid gap-x-8 gap-y-1 border-b border-white/15 py-5 sm:grid-cols-[10rem_1fr]">
              <dt className="text-lg font-semibold text-white">{g.title}</dt>
              <dd className="leading-relaxed text-ondark">{g.promise}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
