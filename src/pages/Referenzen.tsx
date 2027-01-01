import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import FaqSection from '@/components/FaqSection';
import SectionHeading from '@/components/ui/SectionHeading';
import CTABand from '@/components/CTABand';
import ButtonLink from '@/components/ui/Button';
import ClientLogos from '@/components/ClientLogos';
import LinkList from '@/components/ui/LinkList';
import Reviews from '@/components/Reviews';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { IMG } from '@/lib/images';
import { CLIENT_REFERENCES, SITE } from '@/lib/site';
import { BRANCHEN } from '@/data/branchen';

/** Beispiele aus der freigegebenen Kundenliste; ohne Freigabe entfällt die Antwort. */
const namedClients = CLIENT_REFERENCES.slice(0, 4).map((client) => client.name);

const faqs: FAQItem[] = [
  ...(namedClients.length === 4
    ? [
        {
          question: 'Für wen arbeitet AHAD Cleaning?',
          answer: `Für Unternehmen aus Industrie, Verwaltung und Mittelstand. Zu den Auftraggebern gehören zum Beispiel ${namedClients.slice(0, 3).join(', ')} und ${namedClients[3]}.`,
        },
      ]
    : []),
  {
    question: 'Können wir vor dem Auftrag mit einem Ihrer Kunden sprechen?',
    answer:
      'Ja. Auf Anfrage stellen wir den Kontakt zu einem Bestandskunden her, dessen Objekt zu Ihrem passt: gleiche Branche, ähnliche Fläche, dieselbe Leistung.',
  },
  {
    question: 'Welche Unterlagen können wir vorab prüfen?',
    answer:
      'Bei der Besichtigung zeigen wir Ihnen anonymisierte Leistungsverzeichnisse, Prüfprotokolle und Qualitätsdokumentation aus laufenden Objekten.',
  },
];

export default function Referenzen() {
  return (
    <div>
      <SEO
        title="Kundenstimmen & Referenzen | AHAD Cleaning"
        description="Auftraggeber, Kundenstimmen und Bewertungen zu den Gebäudedienstleistungen von AHAD Cleaning aus Villingen-Schwenningen."
        keywords="Referenzen Gebäudereinigung, Auftraggeber AHAD Cleaning, Reinigungsfirma Referenzen Süddeutschland"
        schema={faqSchemaFrom(faqs)}
      />

      <PageHero
        title="Unsere Auftraggeber und was sie über uns sagen."
        lead="Wir reinigen für Industrie, Verwaltung und Mittelstand."
        image={IMG.glasfassade}
        crumbs={[{ label: 'Referenzen' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      {/* Auftraggeber — echte Kundenlogos, einheitlich normiert (nur mit Freigabe) */}
      {CLIENT_REFERENCES.length > 0 && (
        <section className="section-y bg-white">
          <SectionHeading title="Unternehmen, die wir betreuen" className="container-page mb-10" />
          <ClientLogos />
        </section>
      )}

      {/* Referenzgespräch direkt unter den Logos: der stärkste Nachweis für vorsichtige Einkäufer */}
      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading
            title="Sprechen Sie mit einem unserer Kunden"
            lead="Auf Anfrage stellen wir den Kontakt zu einem Bestandskunden mit vergleichbarem Objekt her: gleiche Branche, ähnliche Fläche, dieselbe Leistung."
          />
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink to="/kontakt?anliegen=referenzgespraech" variant="outline" size="lg" arrow className="w-full sm:w-auto">
              Referenzgespräch anfragen
            </ButtonLink>
            <p className="text-slate">
              oder telefonisch:{' '}
              <a href={SITE.phoneHref} className="inline-link inline-block whitespace-nowrap py-2">
                {SITE.phone}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Namentliche Kundenstimme im ganzen Wortlaut, darunter alle Google-Bewertungen */}
      <Reviews withTestimonial fullQuote />

      <section className="section-y border-t border-line bg-white">
        <div className="container-page">
          <LinkList
            heading="Branchen, für die wir arbeiten"
            headingAs="h2"
            cols={3}
            items={BRANCHEN.map((branche) => ({ to: branche.path, title: branche.name, sub: branche.claim }))}
          />
        </div>
      </section>

      <FaqSection items={faqs} />

      <CTABand />
    </div>
  );
}
