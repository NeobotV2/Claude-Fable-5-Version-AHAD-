import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CustomerProof from '@/components/CustomerProof';
import CTABand from '@/components/CTABand';
import FaqSection from '@/components/FaqSection';
import { LocationIntro, LocationLinks } from '@/components/LocationSections';
import SectionHeading from '@/components/ui/SectionHeading';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { BRANCH_OFFICES, branchSchema, ORG_REF, SITE } from '@/lib/site';
import { IMG } from '@/lib/images';

const LOCAL_SERVICES = [
  {
    title: 'Unterhaltsreinigung',
    to: '/leistungen/unterhaltsreinigung',
    desc: 'Regelmäßige Reinigung von Büros und Verwaltungsgebäuden im Großraum Stuttgart mit festen Teams und digitaler Qualitätskontrolle.',
  },
  {
    title: 'Industrie- & Produktionsreinigung',
    to: '/leistungen/industrie-produktionsreinigung',
    desc: 'Reinigung für Produktionsbetriebe der Region im laufenden Betrieb, nach den Unfallverhütungsvorschriften und mit Nachweisen für Audits.',
  },
  {
    title: 'Glas- & Fassadenreinigung',
    to: '/leistungen/glas-fassadenreinigung',
    desc: 'Glasflächen und Fassaden im Großraum Stuttgart, auch in der Höhe und im Osmose-Verfahren.',
  },
  {
    title: 'Baureinigung',
    to: '/leistungen/baureinigung',
    desc: 'Grob-, Fein- und Endreinigung für Neubau- und Sanierungsprojekte in der Landeshauptstadt und im Umland.',
  },
  {
    title: 'Winterdienst & Hausmeisterservice',
    to: '/leistungen/winterdienst-hausmeisterservice',
    desc: 'Räum- und Streudienst für Ihre Verkehrswege sowie Kontrollgänge und Kleinreparaturen im Objekt.',
  },
  {
    title: 'Sonder- & Grundreinigung',
    to: '/leistungen/sonderreinigung-stillstandsservice',
    desc: 'Intensiv-, Grund- und Sonderreinigung sowie Stillstandsservice für Unternehmen im Großraum Stuttgart.',
  },
];

/** Branchen vor Ort — verknüpft den Standort mit den Branchenseiten und deckt
 *  lokale „Reinigung für …"-Suchanfragen ab. */
const LOCAL_BRANCHEN = [
  {
    title: 'Büros, Verwaltung & Kanzleien',
    to: '/branchen/buero-verwaltung',
    desc: 'Bürogebäude, Verwaltungen und Kanzleien im Großraum Stuttgart. Wir reinigen diskret, auch im laufenden Betrieb.',
  },
  {
    title: 'Industrie & Produktion',
    to: '/branchen/industrie-produktion',
    desc: 'Fahrzeugbau, Maschinenbau und Zulieferer in den Industriegebieten der Region, abgestimmt auf Ihre Schichten.',
  },
  {
    title: 'Medizintechnik, Praxen & Kliniken',
    to: '/branchen/medizintechnik',
    desc: 'Reinigung hygienisch sensibler Bereiche, dokumentiert und mit Nachweisen für Audits.',
  },
  {
    title: 'Handel & Gewerbeobjekte',
    to: '/branchen/gewerbeobjekte',
    desc: 'Autohäuser, Märkte und Ausstellungsflächen, mit besonderem Augenmerk auf die Kundenbereiche.',
  },
  {
    title: 'Hotellerie & Objektbetrieb',
    to: '/branchen/hotellerie-objektbetrieb',
    desc: 'Hotels und Gastronomie in der Landeshauptstadt. Wir reinigen abgestimmt auf den Gästebetrieb.',
  },
];

const SERVICE_AREAS = [
  'Stuttgart',
  'Leinfelden-Echterdingen',
  'Filderstadt',
  'Esslingen',
  'Böblingen',
  'Sindelfingen',
  'Ludwigsburg',
  'Waiblingen',
  'Leonberg',
  'Fellbach',
  'Kornwestheim',
];

const OFFICE = BRANCH_OFFICES.stuttgart;
const OFFICE_SCHEMA = branchSchema('stuttgart');

const LOCAL_FAQS: FAQItem[] = [
  {
    question: 'Hat AHAD Cleaning eine Niederlassung bei Stuttgart?',
    answer: `Ja. Unsere Niederlassung liegt in der ${OFFICE.street} in ${OFFICE.zip} ${OFFICE.city}. Besuche sind nach Terminvereinbarung möglich. Die Zentrale ist in Villingen-Schwenningen.`,
  },
  {
    question: 'Welche Reinigungsleistungen bietet AHAD in Stuttgart?',
    answer:
      'Im Großraum Stuttgart bieten wir Unternehmen Unterhaltsreinigung, Industrie- und Produktionsreinigung, Glas- und Fassadenreinigung, Baureinigung, Sonder- und Grundreinigung sowie Winterdienst und Hausmeisterservice an. Alle Leistungen koordiniert eine feste Objektleitung.',
  },
  {
    question: 'Kommen Sie für die Besichtigung nach Stuttgart?',
    answer:
      'Ja. Der Großraum Stuttgart gehört zu unserem Einsatzgebiet. Den Termin stimmen wir persönlich mit Ihnen ab.',
  },
  {
    question: 'Reinigen Sie auch Produktions- und Industriebetriebe im Raum Stuttgart?',
    answer:
      'Ja. Wir sind auf Industrie- und Produktionsreinigung im laufenden Betrieb spezialisiert. Wir arbeiten nach Ihrem Schichtplan und nach den Unfallverhütungsvorschriften (UVV) und dokumentieren so, wie es Zulieferer und Mittelständler der Region für ihre Audits brauchen.',
  },
  {
    question: 'Übernehmen Sie Büro- und Verwaltungsgebäude in Stuttgart?',
    answer:
      'Ja. Für Büro- und Verwaltungsgebäude, auch in der Innenstadt, bieten wir Unterhaltsreinigung mit abgestimmter Einsatzplanung, dokumentierten Kontrollen und klarer Zuständigkeit.',
  },
];

export default function StandortStuttgart() {
  const regionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Gebäudereinigung im Großraum Stuttgart',
    serviceType: 'Gebäudereinigung',
    '@id': `${SITE.url}/standorte/stuttgart#service`,
    url: `${SITE.url}/standorte/stuttgart`,
    provider: ORG_REF,
    areaServed: SERVICE_AREAS.map((name) => ({ '@type': 'City', name })),
  };

  return (
    <div>
      <SEO
        title="Gebäudereinigung Stuttgart | AHAD Cleaning"
        description="Gebäudereinigung in Stuttgart mit Niederlassung in Leinfelden-Echterdingen: Unterhalts-, Industrie-, Glas-, Bau- und Sonderreinigung für Unternehmen."
        keywords="Gebäudereinigung Stuttgart, Reinigungsfirma Stuttgart, Büroreinigung Stuttgart, Industriereinigung Stuttgart, Unterhaltsreinigung Stuttgart"
        schema={[regionalServiceSchema, faqSchemaFrom(LOCAL_FAQS), ...(OFFICE_SCHEMA ? [OFFICE_SCHEMA] : [])]}
      />
      <PageHero
        eyebrow="Niederlassung"
        title="Gebäudereinigung in Stuttgart"
        lead="AHAD Cleaning reinigt Büros, Produktionshallen und Gewerbeobjekte im Großraum Stuttgart, von Ludwigsburg und Waiblingen über Esslingen bis Böblingen, Sindelfingen und Leonberg. Zum Angebot gehören Unterhalts-, Industrie-, Glas-, Bau- und Sonderreinigung, betreut von einer festen Objektleitung."
        image={IMG.stuttgart}
        imageAlt="Stuttgart — Schlossplatz mit Neuem Schloss"
        crumbs={[{ label: 'Standorte', href: '/standorte' }, { label: 'Stuttgart' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot?ort=stuttgart' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      <LocationIntro
        title="Vor Ort im Raum Stuttgart"
        office={{
          label: 'Niederlassung',
          content: (
            <span className="font-semibold text-navy">
              {OFFICE.street}
              <br />
              {OFFICE.zip} {OFFICE.city}
            </span>
          ),
          note: 'Besuche nach Terminvereinbarung',
        }}
      >
        <p>
          Wir erstellen für jedes Objekt ein eigenes Reinigungskonzept und planen jeden Einsatz nach Nutzung und
          vereinbartem Zeitfenster.
        </p>
      </LocationIntro>

      <LocationLinks surface="paper" title="Unsere Leistungen in Stuttgart" items={LOCAL_SERVICES} all={{ title: 'Alle Leistungen', to: '/leistungen' }} />
      <LocationLinks surface="white" title="Branchen, die wir in Stuttgart betreuen" items={LOCAL_BRANCHEN} />

      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading title="Einsatzgebiete im Großraum Stuttgart" lead="In diesen Städten können Sie uns anfragen:" />
          <p className="mt-3 max-w-4xl text-lg leading-relaxed text-navy">{SERVICE_AREAS.join(', ')}</p>
        </div>
      </section>

      <CustomerProof />

      <FaqSection items={LOCAL_FAQS} />

      <CTABand
        ctaTo="/angebot?ort=stuttgart"
        title="Ihr Objekt im Großraum Stuttgart?"
      />
    </div>
  );
}
