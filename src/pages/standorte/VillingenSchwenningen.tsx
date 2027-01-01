import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CustomerProof from '@/components/CustomerProof';
import CTABand from '@/components/CTABand';
import FaqSection from '@/components/FaqSection';
import { LocationIntro, LocationLinks } from '@/components/LocationSections';
import RuleColumns from '@/components/ui/RuleColumns';
import SectionHeading from '@/components/ui/SectionHeading';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { HQ_LOCAL_BUSINESS_SCHEMA, ORG_REF, SITE } from '@/lib/site';
import { IMG } from '@/lib/images';

/** Lokale Leistungsblöcke — verknüpfen den Standort mit den Leistungsseiten
 *  (lokale Keyword-Tiefe + interne Verlinkung für Local SEO). */
const LOCAL_SERVICES = [
  {
    title: 'Unterhaltsreinigung',
    to: '/leistungen/unterhaltsreinigung',
    desc: 'Regelmäßige Reinigung von Büros, Verwaltungen und Gewerbeflächen mit festen Teams, digitaler Qualitätskontrolle und festem Ansprechpartner vor Ort.',
  },
  {
    title: 'Glas- & Fassadenreinigung',
    to: '/leistungen/glas-fassadenreinigung',
    desc: 'Fenster, Rahmen, Glasfronten und Fassaden, auch in der Höhe und im Osmose-Verfahren.',
  },
  {
    title: 'Industrie- & Produktionsreinigung',
    to: '/leistungen/industrie-produktionsreinigung',
    desc: 'Hallen, Maschinen und Produktionsflächen in den Industriegebieten der Stadt, im laufenden Betrieb, nach den Unfallverhütungsvorschriften und mit Nachweisen für Audits.',
  },
  {
    title: 'Baureinigung',
    to: '/leistungen/baureinigung',
    desc: 'Grob-, Fein- und Endreinigung für Neubau- und Sanierungsprojekte im Schwarzwald-Baar-Kreis.',
  },
  {
    title: 'Teppichreinigung',
    to: '/leistungen/teppichreinigung',
    desc: 'Teppichböden, Polster und Bürostühle in Büros, Hotels und Praxen, gereinigt außerhalb Ihrer Betriebszeit.',
  },
  {
    title: 'Winterdienst & Hausmeisterservice',
    to: '/leistungen/winterdienst-hausmeisterservice',
    desc: 'Räum- und Streudienst für Ihre Verkehrswege sowie Kontrollgänge und Kleinreparaturen im Objekt.',
  },
  {
    title: 'Sonder- & Grundreinigung',
    to: '/leistungen/sonderreinigung-stillstandsservice',
    desc: 'Intensiv-, Grund- und Sonderreinigung sowie Stillstandsservice für Unternehmen in der Region.',
  },
];

/** Branchen vor Ort — verknüpft den Standort mit den Branchenseiten und deckt
 *  lokale „Reinigung für …"-Suchanfragen in VS ab. */
const LOCAL_BRANCHEN = [
  {
    title: 'Büros, Verwaltung & öffentliche Einrichtungen',
    to: '/branchen/buero-verwaltung',
    desc: 'Verwaltungen, Behörden, Kanzleien und Bürogebäude in Villingen-Schwenningen. Wir reinigen diskret, auch im laufenden Betrieb.',
  },
  {
    title: 'Industrie & Produktion',
    to: '/branchen/industrie-produktion',
    desc: 'Hallen-, Maschinen- und Produktionsreinigung für Betriebe in den Industriegebieten, abgestimmt auf Ihre Schichten.',
  },
  {
    title: 'Medizintechnik, Praxen & Kliniken',
    to: '/branchen/medizintechnik',
    desc: 'In der Medizintechnik-Region Schwarzwald-Baar gelten hohe Hygieneanforderungen. Wir reinigen nach Ihren SOPs und Hygieneplänen und dokumentieren die Ausführung.',
  },
  {
    title: 'Handel & Gewerbeobjekte',
    to: '/branchen/gewerbeobjekte',
    desc: 'Märkte, Autohäuser, Ausstellungs- und Gewerbeflächen in der Stadt, mit besonderem Augenmerk auf die Kundenbereiche.',
  },
  {
    title: 'Hotellerie & Objektbetrieb',
    to: '/branchen/hotellerie-objektbetrieb',
    desc: 'Hotels, Gastronomie und Freizeiteinrichtungen in der Region. Wir reinigen abgestimmt auf den Gästebetrieb.',
  },
];

/** Industrie- & Gewerbegebiete in VS — gezielte lokale Keyword-Tiefe. */
const INDUSTRIE_GEBIETE = [
  'Gewerbegebiet Schwenningen (Salinensee / Neckarstraße)',
  'Industriegebiet Villingen-Wöschhalde',
  'Gewerbepark Auf Herdenen',
  'Gewerbegebiet Marbach / Vockenhausen',
];

/** Einsatzgebiete ab Zentrale VS — deckt lokale Suchanfragen der Umgebung ab. */
const SERVICE_AREAS = [
  'Villingen-Schwenningen',
  'Donaueschingen',
  'Bad Dürrheim',
  'St.\u00a0Georgen',
  'Königsfeld',
  'Dauchingen',
  'Brigachtal',
  'Mönchweiler',
  'Unterkirnach',
  'Vöhrenbach',
  'Hüfingen',
  'Bräunlingen',
  'Furtwangen',
  'Trossingen',
  'Tuttlingen',
  'Rottweil',
  'Schwarzwald-Baar-Kreis',
];

/** Umland nach Lage gruppiert: eigene Absätze statt dünner Einzelseiten je Ort. */
const UMLAND: { title: string; text: string; link?: { label: string; to: string } }[] = [
  {
    title: 'St.\u00a0Georgen, Königsfeld, Mönchweiler und Unterkirnach',
    text: 'Für Betriebe, Praxen und Verwaltungen auf der Schwarzwaldseite übernehmen wir Unterhalts- und Fensterreinigung. Im Winter räumen und streuen wir Zufahrten und Parkflächen. Die Einsätze planen wir so, dass die Flächen vor Betriebsbeginn geräumt sind; auf den höher gelegenen Strecken beginnen wir dafür früher.',
  },
  {
    title: 'Bad Dürrheim, Dauchingen und Brigachtal',
    text: 'Kurze Wege von unserer Zentrale: Hier betreuen wir Büros, Gewerbeflächen sowie Hotel- und Kurbetriebe mit Unterhaltsreinigung, Glasreinigung und Hausmeisterservice.',
  },
  {
    title: 'Donaueschingen, Hüfingen und Bräunlingen',
    link: { label: 'Gebäudereinigung in Donaueschingen', to: '/standorte/donaueschingen' },
    text: 'In den Gewerbegebieten auf der Baar reinigen wir Produktions- und Lagerflächen, Büros und Sozialräume. Baureinigung und Bauendreinigung stimmen wir mit der Bauleitung auf den Abnahmetermin ab.',
  },
  {
    title: 'Rottweil, Trossingen und Tuttlingen',
    link: { label: 'Gebäudereinigung in Tuttlingen', to: '/standorte/tuttlingen' },
    text: 'Für Industrie und Medizintechnik in den Nachbarkreisen reinigen wir nach Ihren Hygiene- und QM-Vorgaben und dokumentieren jede Leistung für Audits.',
  },
];

const LOCAL_FAQS: FAQItem[] = [
  {
    question: 'Welche Reinigungsleistungen bietet AHAD in Villingen-Schwenningen?',
    answer:
      'Von unserer Zentrale in Villingen-Schwenningen aus bieten wir Unternehmen Unterhaltsreinigung, Glas- und Fassadenreinigung, Industrie- und Produktionsreinigung, Baureinigung, Sonder- und Grundreinigung sowie Winterdienst und Hausmeisterservice an. Alle Leistungen koordiniert eine feste Objektleitung.',
  },
  {
    question: 'Wie nah ist AHAD an meinem Betrieb?',
    answer:
      'Unsere Zentrale liegt in der Max-Planck-Straße 11 in Villingen-Schwenningen. Von hier aus betreuen wir den Schwarzwald-Baar-Kreis.',
  },
  {
    question: 'Reinigen Sie auch in den Industrie- und Gewerbegebieten rund um Villingen-Schwenningen?',
    answer:
      'Ja. Wir betreuen Unternehmen in ganz Villingen-Schwenningen und der Region Schwarzwald-Baar, unter anderem in Donaueschingen, Bad Dürrheim, St.\u00a0Georgen, Trossingen, Tuttlingen und Rottweil, inklusive der dortigen Industrie- und Gewerbegebiete.',
  },
  {
    question: 'Übernehmen Sie Unterhaltsreinigung im laufenden Betrieb?',
    answer:
      'Ja. Unsere fest angestellten Teams richten sich nach Ihren Betriebs- und Schichtzeiten. Die Qualitätskontrolle wird dokumentiert, direkter Ansprechpartner ist eine feste Objektleitung.',
  },
  {
    question: 'Bieten Sie auch Winterdienst in Villingen-Schwenningen an?',
    answer:
      'Ja. Wir räumen und streuen Verkehrswege, Zufahrten und Parkflächen Ihres Objekts, bei Bedarf schon in den frühen Morgenstunden.',
  },
];

export default function StandortVS() {
  const regionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Gebäudereinigung in Villingen-Schwenningen',
    serviceType: 'Gebäudereinigung',
    '@id': `${SITE.url}/standorte/villingen-schwenningen#service`,
    url: `${SITE.url}/standorte/villingen-schwenningen`,
    provider: ORG_REF,
    areaServed: SERVICE_AREAS.map((name) => ({ '@type': name.endsWith('-Kreis') ? 'AdministrativeArea' : 'City', name })),
  };

  return (
    <div>
      <SEO
        title="Reinigungsfirma VS & Schwarzwald-Baar-Kreis | AHAD Cleaning"
        description="Reinigungsfirma für Villingen-Schwenningen und Umgebung: Büro-, Fenster- und Industriereinigung sowie Winterdienst in St. Georgen, Bad Dürrheim und Königsfeld."
        keywords="Gebäudereinigung Villingen-Schwenningen, Reinigungsfirma Villingen-Schwenningen, Unterhaltsreinigung Villingen-Schwenningen, Industriereinigung Villingen-Schwenningen, Glasreinigung VS, Schwarzwald-Baar-Kreis"
        schema={[
          regionalServiceSchema,
          // Hauptsitz: Adresse und Öffnungszeiten als Unternehmenseintrag (nur mit Freigabe).
          ...(HQ_LOCAL_BUSINESS_SCHEMA ? [HQ_LOCAL_BUSINESS_SCHEMA] : []),
          faqSchemaFrom(LOCAL_FAQS),
        ]}
      />
      <PageHero
        eyebrow="Zentrale"
        title="Reinigungsfirma für Villingen-Schwenningen und Umgebung"
        lead="AHAD Cleaning ist eine Reinigungsfirma mit Sitz in Villingen-Schwenningen. Von hier aus betreuen wir Unternehmen im Schwarzwald-Baar-Kreis und in den Nachbarkreisen: von St.&nbsp;Georgen und Königsfeld über Bad Dürrheim und Donaueschingen bis Rottweil und Tuttlingen."
        image={IMG.heroArchitecture}
        imageAlt="AHAD Cleaning Zentrale in Villingen-Schwenningen"
        crumbs={[{ label: 'Standorte', href: '/standorte' }, { label: 'Villingen-Schwenningen' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot?ort=villingen-schwenningen' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      <LocationIntro
        title="Vor Ort in Villingen-Schwenningen"
        office={{
          label: 'Zentrale',
          content: (
            <span className="font-semibold text-navy">
              {SITE.address.street}
              <br />
              {SITE.address.zip} {SITE.address.city}
            </span>
          ),
          note: 'Besuche nach Terminvereinbarung',
        }}
      >
        <p>
          Wir sind ein Unternehmen aus der Region und kennen die Betriebe hier. Unsere Wege zu Ihnen sind kurz,
          und unsere Objektleitungen betreuen Sie persönlich vor Ort.
        </p>
      </LocationIntro>

      <LocationLinks surface="paper" title="Unsere Leistungen in Villingen-Schwenningen" items={LOCAL_SERVICES} all={{ title: 'Alle Leistungen', to: '/leistungen' }} />
      <LocationLinks surface="white" title="Branchen, die wir in Villingen-Schwenningen betreuen" items={LOCAL_BRANCHEN} />

      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading title="Einsatzgebiete rund um Villingen-Schwenningen" />
          <p className="mt-3 max-w-4xl text-lg leading-relaxed text-navy">{SERVICE_AREAS.join(', ')}</p>
          <RuleColumns cols={2} className="mt-10" items={UMLAND} />

          <h3 className="mt-14 text-xl font-bold text-navy">Industrie- und Gewerbegebiete in Villingen-Schwenningen</h3>
          <p className="mt-2 max-w-2xl leading-relaxed text-slate">
            Besonders häufig arbeiten wir hier für Produktion, Logistik und Verwaltung:
          </p>
          <ul className="mt-5 grid gap-x-10 border-t border-navy sm:grid-cols-2">
            {INDUSTRIE_GEBIETE.map((gebiet) => (
              <li key={gebiet} className="border-b border-line py-3 text-navy">
                {gebiet}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CustomerProof />

      <FaqSection items={LOCAL_FAQS} />

      <CTABand
        ctaTo="/angebot?ort=villingen-schwenningen"
        title="Ihr Objekt in Villingen-Schwenningen?"
      />
    </div>
  );
}
