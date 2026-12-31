import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import FaqSection from '@/components/FaqSection';
import LinkList from '@/components/ui/LinkList';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import CTABand from '@/components/CTABand';
import { getService } from '@/data/services';
import { IMG } from '@/lib/images';

/** Reihenfolge der Übersicht: nach Nachfrage, Verwandtes nebeneinander. */
const ORDER = [
  'unterhaltsreinigung',
  'industrie-produktionsreinigung',
  'glas-fassadenreinigung',
  'maschinenreinigung',
  'baureinigung',
  'medizintechnik-reinigung',
  'winterdienst-hausmeisterservice',
  'sonderreinigung-stillstandsservice',
  'teppichreinigung',
  'kuechenabluftreinigung-vdi-2052',
];

const faqs: FAQItem[] = [
  {
    question: 'Können mehrere Leistungen kombiniert werden?',
    answer:
      'Ja, das ist bei uns der Regelfall. Sie erhalten ein gemeinsames Leistungsverzeichnis, eine feste Objektleitung und eine Rechnung für alle gebuchten Leistungen.',
  },
  {
    question: 'Wie werden die Reinigungsintervalle festgelegt?',
    answer:
      'Nach einer Besichtigung vor Ort. Intervalle und Leistungsverzeichnis richten sich danach, wie Ihre Flächen genutzt werden und wie Ihr Betrieb läuft, zum Beispiel nach Ihren Schichtplänen.',
  },
  {
    question: 'Bieten Sie auch spezialisierte Reinigungen für die Industrie an?',
    answer:
      'Ja. Wir reinigen Produktionshallen, Maschinen und Anlagen fachgerecht und entfetten Industrieböden. Dabei halten wir die Unfallverhütungsvorschriften (UVV) ein.',
  },
  {
    question: 'Welche Reinigungsleistungen bietet AHAD Cleaning an?',
    answer:
      'AHAD Cleaning übernimmt Unterhaltsreinigung für Büros, Industrie- und Produktionsreinigung, Glas- und Fassadenreinigung, Baureinigung, Medizintechnik- und Reinraumreinigung, Küchenabluftreinigung nach VDI 2052, Sonderreinigungen sowie Winterdienst und Hausmeisterservice.',
  },
];

export default function Leistungen() {
  return (
    <div>
      <SEO
        title="Gebäudereinigung Leistungen & Services | AHAD Cleaning"
        description="Gebäudereinigung: Unterhaltsreinigung, Industriereinigung, Glas- & Fassadenreinigung, Baureinigung, Medizintechnik, Sonderreinigung, Winterdienst."
        keywords="Gebäudereinigung Leistungen, Reinigungsservices Unternehmen, Reinigungsfirma Leistungen"
        schema={faqSchemaFrom(faqs)}
      />

      <PageHero
        compact
        title="Gebäudereinigung: zehn Leistungen, ein Qualitätssystem"
        lead="Ob Büro, Halle oder Baustelle: Jede Leistung läuft über das AHAD System aus Analyse, Handling, Audit und Dokumentation."
        image={IMG.heroLowAngle}
        crumbs={[{ label: 'Leistungen' }]}
      />

      <section className="section-y-sm bg-white">
        <div className="container-page">
          <LinkList
            large
            cols={2}
            itemAs="h2"
            items={ORDER.map(getService).map((service) => ({
              to: service.path,
              title: service.name,
              sub: service.short,
              image: service.image,
            }))}
          />
        </div>
      </section>

      <FaqSection items={faqs} />

      <CTABand />
    </div>
  );
}
