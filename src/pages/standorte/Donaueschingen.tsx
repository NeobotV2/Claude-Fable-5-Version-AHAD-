import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CustomerProof from '@/components/CustomerProof';
import CTABand from '@/components/CTABand';
import FaqSection from '@/components/FaqSection';
import { LocationIntro, LocationLinks } from '@/components/LocationSections';
import { contactLink } from '@/components/ui/ContactRows';
import RuleColumns from '@/components/ui/RuleColumns';
import SectionHeading from '@/components/ui/SectionHeading';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { ORG_REF, SITE } from '@/lib/site';
import { IMG } from '@/lib/images';

/** Einsatzgebiet ohne eigene Niederlassung: Donaueschingen und die Baar werden
 *  von der Zentrale in Villingen-Schwenningen aus betreut. Deshalb weder
 *  Filialadresse noch Geo-Koordinaten noch LocalBusiness-Markup. */

const LOCAL_SERVICES = [
  {
    title: 'Unterhaltsreinigung',
    to: '/leistungen/unterhaltsreinigung',
    desc: 'Büros, Verwaltungen, Praxen und Sozialräume in Donaueschingen und Hüfingen, gereinigt im vereinbarten Intervall und nach einem festen Reinigungsplan.',
  },
  {
    title: 'Fenster- & Glasreinigung',
    to: '/leistungen/glas-fassadenreinigung',
    desc: 'Fenster, Rahmen, Glasfronten und Fassadenflächen von Büro- und Gewerbebauten, auch in der Höhe und im Osmose-Verfahren.',
  },
  {
    title: 'Teppichreinigung',
    to: '/leistungen/teppichreinigung',
    desc: 'Teppichböden, Polster und Bürostühle. Nach dem Winter entfernen wir auch Streusalzränder in Eingangsbereichen und auf Laufstraßen.',
  },
  {
    title: 'Winterdienst & Hausmeisterservice',
    to: '/leistungen/winterdienst-hausmeisterservice',
    desc: 'Räumen und Streuen von Zufahrten, Gehwegen und Parkflächen mit Einsatzprotokoll, dazu Kontrollgänge und Kleinreparaturen im Objekt.',
  },
  {
    title: 'Industrie- & Produktionsreinigung',
    to: '/leistungen/industrie-produktionsreinigung',
    desc: 'Hallen-, Lager- und Produktionsflächen sowie Sozialräume auf der Baar, abgestimmt auf Ihre Schichtzeiten und Arbeitsschutzvorgaben.',
  },
  {
    title: 'Baureinigung',
    to: '/leistungen/baureinigung',
    desc: 'Grob-, Fein- und Endreinigung für Neubau und Sanierung, terminiert auf Übergabe und Abnahme mit der Bauleitung.',
  },
];

/** Branchen im Einsatzgebiet: verknüpft die Seite mit den Branchenseiten. */
const LOCAL_BRANCHEN = [
  {
    title: 'Büros, Verwaltung & öffentliche Einrichtungen',
    to: '/branchen/buero-verwaltung',
    desc: 'Verwaltungen, Kanzleien, Schulungs- und Besprechungsräume in Donaueschingen, Hüfingen und Bräunlingen, gereinigt vor oder nach Ihren Bürozeiten.',
  },
  {
    title: 'Handel & Gewerbeobjekte',
    to: '/branchen/gewerbeobjekte',
    desc: 'Märkte, Autohäuser und Fachhandel. Eingänge, Verkaufsflächen und Kundentoiletten haben dabei Vorrang, im Winter besonders die Sauberlaufzonen.',
  },
  {
    title: 'Industrie & Produktion',
    to: '/branchen/industrie-produktion',
    desc: 'Fertigungs- und Lagerbetriebe auf der Baar, gereinigt im laufenden Betrieb oder gebündelt in Stillstands- und Ferienzeiten.',
  },
  {
    title: 'Hotellerie & Objektbetrieb',
    to: '/branchen/hotellerie-objektbetrieb',
    desc: 'Hotels, Gastronomie und Tagungsstätten. Zimmer, Gasträume und Seminarräume reinigen wir nach Belegungsplan.',
  },
  {
    title: 'Medizintechnik, Praxen & Kliniken',
    to: '/branchen/medizintechnik',
    desc: 'Arztpraxen, Therapiezentren und Pflegeeinrichtungen, gereinigt nach Ihrem Hygieneplan und mit dokumentierter Ausführung.',
  },
];

/** Lagebezogene Besonderheiten der Baar, die die Reinigungsplanung beeinflussen. */
const BAAR_FAKTOREN = [
  {
    title: 'Frühe Frostperiode',
    text: 'Die Baar gilt als einer der Kältepole Deutschlands. Frost setzt im Mittel früher ein als im umliegenden Schwarzwald. Den Winterdienst planen wir so, dass Zufahrten, Gehwege und Parkflächen vor Betriebsbeginn geräumt und gestreut sind, bei Bedarf ab 4 Uhr.',
  },
  {
    title: 'Streusalz im Eingangsbereich',
    text: 'Was im Winter an den Schuhen hereinkommt, landet auf Teppichböden und in Sauberlaufzonen. Auf Wunsch reinigen wir diese Flächen in der Wintersaison in kürzeren Intervallen und entfernen im Frühjahr die Salzränder, damit der Belag länger hält.',
  },
  {
    title: 'Kurze Anbindung an die Zentrale',
    text: 'Bei Donaueschingen treffen B 27, B 31 und B 33 aufeinander, über die A 864 besteht Anschluss an die A 81. Von unserer Zentrale in Villingen-Schwenningen sind es über die B 27 etwa 15 bis 17 Kilometer.',
  },
];

const SERVICE_AREAS = [
  'Donaueschingen',
  'Hüfingen',
  'Bräunlingen',
  'Blumberg',
  'Brigachtal',
  'Bad Dürrheim',
  'Geisingen',
  'Schwarzwald-Baar-Kreis',
];

/** Umland nach Lage gruppiert, jeweils mit eigenem Text statt Einzelseiten je Ort. */
const UMLAND = [
  {
    title: 'Hüfingen und Bräunlingen',
    text: 'Beide Städte liegen nur wenige Kilometer von Donaueschingen entfernt. Für Büros, Praxen und Betriebe dort gelten dieselben Abläufe: eine Objektleitung, ein Reinigungsplan und dieselbe Dokumentation, auch wenn Sie Objekte in mehreren Orten haben.',
  },
  {
    title: 'Brigachtal und Bad Dürrheim',
    text: 'Beide Gemeinden liegen nur wenige Kilometer von unserer Zentrale in Villingen-Schwenningen entfernt. Neben Unterhalts- und Glasreinigung übernehmen wir hier auch Sonder- und Grundreinigungen nach Absprache.',
  },
  {
    title: 'Blumberg und Geisingen',
    text: 'Für Objekte im Süden und Osten der Baar stimmen wir Leistungsumfang, Intervalle und Einsatzzeiten bei der Besichtigung ab. Beim Winterdienst prüfen wir vor dem Angebot, wie sich Ihre Flächen in die Räumtouren einplanen lassen.',
  },
];

const LOCAL_FAQS: FAQItem[] = [
  {
    question: 'Welche Reinigungsleistungen bietet AHAD in Donaueschingen?',
    answer:
      'In Donaueschingen, Hüfingen und Bräunlingen übernehmen wir Unterhaltsreinigung, Fenster- und Glasreinigung, Teppichreinigung, Industrie- und Produktionsreinigung, Baureinigung sowie Winterdienst und Hausmeisterservice. Koordiniert wird jedes Objekt von unserer Zentrale in Villingen-Schwenningen aus, Ihr Ansprechpartner ist eine feste Objektleitung.',
  },
  {
    question: 'Bieten Sie Winterdienst in Donaueschingen an?',
    answer:
      'Ja. Donaueschingen gehört zu unserem Einsatzgebiet im Winterdienst. Wir räumen und streuen die vereinbarten Flächen, bei Bedarf ab 4 Uhr, und protokollieren jeden Einsatz mit Zeit, Fläche und Maßnahme. Weil der Frost auf der Baar früh einsetzt, sollten Sie den Winterdienst möglichst vor Saisonbeginn vereinbaren.',
  },
  {
    question: 'Haben Sie eine Niederlassung in Donaueschingen?',
    answer:
      'Nein. Wir betreuen Donaueschingen und die Nachbarorte von unserer Zentrale in Villingen-Schwenningen aus. Besichtigung, Qualitätskontrollen und Abstimmungstermine finden bei Ihnen im Objekt statt.',
  },
  {
    question: 'Übernehmen Sie auch Aufträge in Hüfingen, Bräunlingen oder Blumberg?',
    answer:
      'Ja. Hüfingen, Bräunlingen, Blumberg und Brigachtal gehören zu unserem Einsatzgebiet. Leistungsumfang und Einsatzzeiten stimmen wir für jedes Objekt bei der Besichtigung ab.',
  },
  {
    question: 'Reinigen Sie Teppichböden nach dem Winter?',
    answer:
      'Ja. Wir entfernen Streusalzränder und reinigen Teppichböden, Laufstraßen und Sauberlaufzonen außerhalb Ihrer Betriebszeit. Vorab sagen wir Ihnen, ab wann die Flächen wieder begehbar sind.',
  },
  {
    question: 'Wie kommt ein Angebot für ein Objekt in Donaueschingen zustande?',
    answer:
      'Nach Ihrer Anfrage vereinbaren wir einen Termin zur Besichtigung. Wir sehen uns Flächen, Beläge, Nutzung und gewünschte Zeitfenster an und erstellen danach ein Angebot mit Reinigungsplan.',
  },
];

export default function StandortDonaueschingen() {
  const regionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Gebäudereinigung in Donaueschingen, Hüfingen und Bräunlingen',
    serviceType: 'Gebäudereinigung',
    '@id': `${SITE.url}/standorte/donaueschingen#service`,
    url: `${SITE.url}/standorte/donaueschingen`,
    provider: ORG_REF,
    areaServed: SERVICE_AREAS.map((name) => ({ '@type': name.endsWith('-Kreis') ? 'AdministrativeArea' : 'City', name })),
  };

  return (
    <div>
      <SEO
        title="Gebäudereinigung Donaueschingen | AHAD Cleaning"
        description="Gebäudereinigung in Donaueschingen, Hüfingen und Bräunlingen: Büro-, Fenster- und Teppichreinigung sowie Winterdienst für Unternehmen, ab Zentrale in VS."
        keywords="Gebäudereinigung Donaueschingen, Reinigungsfirma Donaueschingen, Reinigungsservice Donaueschingen, Winterdienst Donaueschingen, Büroreinigung Hüfingen, Gebäudereinigung Bräunlingen"
        schema={[regionalServiceSchema, faqSchemaFrom(LOCAL_FAQS)]}
      />
      <PageHero
        eyebrow="Einsatzgebiet"
        title="Gebäudereinigung in Donaueschingen und Hüfingen"
        lead="Von unserer Zentrale in Villingen-Schwenningen aus übernehmen wir die Reinigung von Büros, Praxen, Gewerbe- und Produktionsflächen in Donaueschingen, Hüfingen, Bräunlingen und den umliegenden Gemeinden der Baar."
        image={IMG.hausmeister}
        imageAlt="AHAD-Fahrzeuge vor der Zentrale in Villingen-Schwenningen"
        crumbs={[{ label: 'Standorte', href: '/standorte' }, { label: 'Donaueschingen' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot?ort=donaueschingen' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      <LocationIntro
        title="Reinigungsfirma für Donaueschingen und die Baar"
        office={{
          label: 'Betreut von',
          content: (
            <Link to="/standorte/villingen-schwenningen" className={contactLink}>
              Zentrale Villingen-Schwenningen
            </Link>
          ),
        }}
      >
        <p>
          Donaueschingen liegt im Schwarzwald-Baar-Kreis, im selben Landkreis wie unsere Zentrale. Wir planen
          Unterhaltsreinigung, Glasreinigung und Winterdienst für Ihr Objekt von Villingen-Schwenningen aus und schicken
          feste Teams, die Ihr Objekt und Ihre Abläufe kennen.
        </p>
        <p>
          Ob Bürogebäude in der Innenstadt, Praxis in Hüfingen oder Lagerhalle in Bräunlingen: Für jedes Objekt
          gibt es einen Reinigungsplan mit Leistungen, Intervallen und Zeitfenstern sowie eine Objektleitung, die
          Qualitätskontrollen durchführt und Änderungen mit Ihnen abstimmt.
        </p>
      </LocationIntro>

      {/* Lage und Klima der Baar */}
      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading
            title="Was die Lage auf der Baar für Ihre Reinigung bedeutet"
            lead="Donaueschingen liegt dort, wo Brigach und Breg zur Donau zusammenfließen, auf der Hochfläche der Baar. Klima und Verkehrslage wirken sich auf Winterdienst, Bodenpflege und Einsatzplanung aus."
            className="mb-8"
          />
          <RuleColumns cols={3} items={BAAR_FAKTOREN} />
        </div>
      </section>

      <LocationLinks
        surface="white"
        title="Unsere Leistungen in Donaueschingen"
        lead="Sie können einzelne Leistungen beauftragen oder mehrere in einem Vertrag zusammenfassen."
        items={LOCAL_SERVICES}
        all={{ title: 'Alle Leistungen', to: '/leistungen' }}
      />
      <LocationLinks surface="paper" title="Branchen, für die wir in Donaueschingen reinigen" items={LOCAL_BRANCHEN} />

      <section className="section-y border-t border-line bg-white">
        <div className="container-page">
          <SectionHeading
            title="Einsatzgebiete rund um Donaueschingen"
            lead="In diesen Orten können Sie Reinigung und Winterdienst bei uns anfragen:"
          />
          <p className="mt-3 max-w-4xl text-lg leading-relaxed text-navy">{SERVICE_AREAS.join(', ')}</p>
          <RuleColumns cols={3} className="mt-10" items={UMLAND} />
        </div>
      </section>

      <CustomerProof />

      <FaqSection items={LOCAL_FAQS} />

      <CTABand
        ctaTo="/angebot?ort=donaueschingen"
        title="Ihr Objekt in Donaueschingen oder Hüfingen?"
      />
    </div>
  );
}
