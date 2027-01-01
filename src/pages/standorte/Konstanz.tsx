import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CustomerProof from '@/components/CustomerProof';
import CTABand from '@/components/CTABand';
import FaqSection from '@/components/FaqSection';
import { LocationIntro, LocationLinks } from '@/components/LocationSections';
import { ReviewItem } from '@/components/Reviews';
import SectionHeading from '@/components/ui/SectionHeading';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { BRANCH_OFFICES, branchSchema, CLAIM_VERIFICATIONS, ORG_REF, SITE, canPublishVerification } from '@/lib/site';
import { IMG } from '@/lib/images';

const LOCAL_SERVICES = [
  {
    title: 'Unterhaltsreinigung',
    to: '/leistungen/unterhaltsreinigung',
    desc: 'Regelmäßige Reinigung von Büros, Praxen und Verwaltungen in Konstanz und am Bodensee mit festen Teams und dokumentierter Qualitätskontrolle.',
  },
  {
    title: 'Glas- & Fassadenreinigung',
    to: '/leistungen/glas-fassadenreinigung',
    desc: 'Glasflächen und Fassaden in Konstanz und am See, auch in der Höhe und im Osmose-Verfahren.',
  },
  {
    title: 'Industrie- & Produktionsreinigung',
    to: '/leistungen/industrie-produktionsreinigung',
    desc: 'Reinigung für Gewerbe- und Produktionsbetriebe der Bodenseeregion im laufenden Betrieb, mit Nachweisen für Audits.',
  },
  {
    title: 'Baureinigung',
    to: '/leistungen/baureinigung',
    desc: 'Grob-, Fein- und Endreinigung für Neubau- und Sanierungsprojekte am Bodensee.',
  },
  {
    title: 'Winterdienst & Hausmeisterservice',
    to: '/leistungen/winterdienst-hausmeisterservice',
    desc: 'Räum- und Streudienst für Ihre Verkehrswege sowie Kontrollgänge und Kleinreparaturen im Objekt.',
  },
  {
    title: 'Sonder- & Grundreinigung',
    to: '/leistungen/sonderreinigung-stillstandsservice',
    desc: 'Intensiv-, Grund- und Sonderreinigung für Hotellerie, Gastronomie und Unternehmen der Region.',
  },
];

/** Branchen vor Ort — verknüpft den Standort mit den Branchenseiten und deckt
 *  lokale „Reinigung für …"-Suchanfragen ab. */
const LOCAL_BRANCHEN = [
  {
    title: 'Hotellerie & Objektbetrieb',
    to: '/branchen/hotellerie-objektbetrieb',
    desc: 'Hotels, Gastronomie und Freizeitbäder am Bodensee. Wir reinigen abgestimmt auf den Gästebetrieb.',
  },
  {
    title: 'Büros, Verwaltung & Kanzleien',
    to: '/branchen/buero-verwaltung',
    desc: 'Verwaltungen, Kanzleien und Dienstleister in Konstanz, betreut von einer festen Objektleitung.',
  },
  {
    title: 'Medizintechnik, Praxen & Kliniken',
    to: '/branchen/medizintechnik',
    desc: 'Praxen und Gesundheitseinrichtungen der Region, mit dokumentierter Hygiene und Nachweisen für Audits.',
  },
  {
    title: 'Handel & Gewerbeobjekte',
    to: '/branchen/gewerbeobjekte',
    desc: 'Verkaufsflächen im Einzelhandel, auch bei hoher Kundenfrequenz durch den Grenzverkehr.',
  },
  {
    title: 'Industrie & Produktion',
    to: '/branchen/industrie-produktion',
    desc: 'Produktions- und Gewerbebetriebe rund um Konstanz, Radolfzell und Singen, im laufenden Betrieb.',
  },
];

const SERVICE_AREAS = [
  'Konstanz',
  'Radolfzell',
  'Singen',
  'Stockach',
  'Überlingen',
  'Meersburg',
  'Allensbach',
  'Reichenau',
  'Engen',
  'Friedrichshafen',
];

/** Öffentliche Google-Stimmen aus der Region Konstanz im Wortlaut; Wiedergabe freigegeben. Ob die Quelle genannt werden darf, ist offen. */
const KONSTANZ_REVIEW_CANDIDATES: Array<{ author: string; rating: number; text: string }> = [
  {
    author: 'Britta Zorn',
    rating: 5,
    text: 'Unsere Kanzlei sieht nach jedem Einsatz aus wie frisch eröffnet. Danke für die konstante Qualität!',
  },
  {
    author: 'Ingrid Guimaraes',
    rating: 5,
    text: 'Das Personal war sehr respektvoll, diskret und fleißig. Ich fühle mich gut aufgehoben.',
  },
  {
    author: 'Sophia Fischer',
    rating: 5,
    text: 'Super freundliches Team und blitzsaubere Arbeit! Die Wohnung war danach wie neu. Jederzeit wieder.',
  },
  {
    author: 'Денис Грушка',
    rating: 5,
    text: 'Ich hatte kurzfristig eine Grundreinigung benötigt – wurde sofort geholfen. Top!',
  },
];

const KONSTANZ_REVIEWS = canPublishVerification(CLAIM_VERIFICATIONS.customerReviews)
  ? KONSTANZ_REVIEW_CANDIDATES
  : [];

const OFFICE = BRANCH_OFFICES.konstanz;
const OFFICE_SCHEMA = branchSchema('konstanz');

const LOCAL_FAQS: FAQItem[] = [
  {
    question: 'Hat AHAD Cleaning eine Niederlassung in Konstanz?',
    answer: `Ja. Unsere Niederlassung liegt in der ${OFFICE.street} in ${OFFICE.zip} ${OFFICE.city}. Besuche sind nach Terminvereinbarung möglich. Die Zentrale ist in Villingen-Schwenningen.`,
  },
  {
    question: 'Welche Reinigungsleistungen bietet AHAD in Konstanz?',
    answer:
      'In Konstanz und der Bodenseeregion bieten wir Unterhaltsreinigung, Glas- und Fassadenreinigung, Industrie- und Produktionsreinigung, Baureinigung, Sonder- und Grundreinigung sowie Winterdienst und Hausmeisterservice an. Alle Leistungen koordiniert eine feste Objektleitung.',
  },
  {
    question: 'Reinigen Sie auch Hotellerie und Gastronomie am Bodensee?',
    answer:
      'Ja. Wir kennen die Anforderungen an Hygiene und Erscheinungsbild im Tourismus und arbeiten mit eingespielten Teams, die diskret im laufenden Gästebetrieb reinigen.',
  },
  {
    question: 'In welchem Gebiet rund um Konstanz sind Sie im Einsatz?',
    answer:
      'Wir betreuen Kunden von Radolfzell über Singen und Stockach bis Überlingen und Meersburg, dazu Reichenau, Allensbach und Engen sowie die weitere Bodenseeregion.',
  },
  {
    question: 'Wie wählen Sie Reinigungsmittel und Verfahren aus?',
    answer:
      'Die geeigneten Reinigungsmittel und Verfahren legen wir abhängig von Oberfläche, Nutzung, Hygieneanforderungen und den vereinbarten Umweltkriterien fest.',
  },
];

export default function StandortKonstanz() {
  const regionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Gebäudereinigung in Konstanz und der Bodenseeregion',
    serviceType: 'Gebäudereinigung',
    '@id': `${SITE.url}/standorte/konstanz#service`,
    url: `${SITE.url}/standorte/konstanz`,
    provider: ORG_REF,
    areaServed: SERVICE_AREAS.map((name) => ({ '@type': 'City', name })),
  };

  return (
    <div>
      <SEO
        title="Gebäudereinigung Konstanz & Bodensee | AHAD Cleaning"
        description="Gebäudereinigung in Konstanz, Singen und am Bodensee: Büro- und Unterhaltsreinigung, Fenster-, Industrie-, Bauend- und Sonderreinigung für Unternehmen."
        keywords="Gebäudereinigung Konstanz, Reinigungsfirma Konstanz, Büroreinigung Konstanz, Gebäudereinigung Bodensee, Unterhaltsreinigung Konstanz"
        schema={[regionalServiceSchema, faqSchemaFrom(LOCAL_FAQS), ...(OFFICE_SCHEMA ? [OFFICE_SCHEMA] : [])]}
      />
      <PageHero
        eyebrow="Niederlassung"
        title="Gebäudereinigung in Konstanz"
        lead="AHAD Cleaning reinigt Büros, Gewerbe- und Industrieobjekte in Konstanz und der Bodenseeregion, von Radolfzell und Singen über Stockach und Überlingen bis Meersburg. Zum Angebot gehören Büro- und Unterhaltsreinigung sowie Fenster-, Industrie-, Bauend- und Sonderreinigung."
        image={IMG.bodensee}
        imageAlt="Konstanz am Bodensee — Luftaufnahme der Stadt"
        crumbs={[{ label: 'Standorte', href: '/standorte' }, { label: 'Konstanz' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot?ort=konstanz' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      <LocationIntro
        title="Gebäudereinigung am Bodensee"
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
          Wir planen die Reinigung nach den Anforderungen des jeweiligen Objekts, mit Teams, die die Besonderheiten der Region kennen, etwa die
          Logistik in der Altstadt.
        </p>
      </LocationIntro>

      <LocationLinks surface="paper" title="Unsere Leistungen in Konstanz und am Bodensee" items={LOCAL_SERVICES} all={{ title: 'Alle Leistungen', to: '/leistungen' }} />
      <LocationLinks surface="white" title="Branchen, die wir in Konstanz und am Bodensee betreuen" items={LOCAL_BRANCHEN} />

      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading title="Einsatzgebiete rund um Konstanz" />
          <p className="mt-3 max-w-4xl text-lg leading-relaxed text-navy">{SERVICE_AREAS.join(', ')}</p>
        </div>
      </section>

      {/* Einzelne Kundenstimmen nur mit dokumentierter Wiedergabefreigabe */}
      {KONSTANZ_REVIEWS.length > 0 && (
        <section className="section-y border-t border-line bg-white">
          <div className="container-page">
            <SectionHeading
              title="Das sagen Kundinnen und Kunden in Konstanz"
              lead="Einzelne Bewertungen aus der Region, unverändert wiedergegeben."
              className="mb-8"
            />
            <div className="grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
              {KONSTANZ_REVIEWS.map((review) => (
                <ReviewItem key={review.author} review={review} source={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CustomerProof withQuote={KONSTANZ_REVIEWS.length === 0} />

      <FaqSection items={LOCAL_FAQS} />

      <CTABand
        ctaTo="/angebot?ort=konstanz"
        title="Ihr Objekt am Bodensee?"
      />
    </div>
  );
}
