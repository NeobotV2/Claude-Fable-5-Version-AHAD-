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

/** Einsatzgebiet ohne eigene Niederlassung: Tuttlingen und der Landkreis werden
 *  von der Zentrale in Villingen-Schwenningen aus betreut. Deshalb weder
 *  Filialadresse noch Geo-Koordinaten noch LocalBusiness-Markup. */

const LOCAL_SERVICES = [
  {
    title: 'Medizintechnik- & Reinraumreinigung',
    to: '/leistungen/medizintechnik-reinigung',
    desc: 'Produktions-, Labor- und Reinraumbereiche nach Ihren SOPs und Hygieneplänen, mit festem Team und Nachweisen für Audits.',
  },
  {
    title: 'Industrie- & Produktionsreinigung',
    to: '/leistungen/industrie-produktionsreinigung',
    desc: 'Hallen, Fertigungsflächen und Verkehrswege in metallverarbeitenden Betrieben, im laufenden Betrieb und abgestimmt auf Ihre Schichten.',
  },
  {
    title: 'Maschinenreinigung',
    to: '/leistungen/maschinenreinigung',
    desc: 'Maschinen, Anlagen und ihr Umfeld in der Fertigung, geplant auf Stillstände oder Wartungen und nach Ihren Arbeitsschutzvorgaben.',
  },
  {
    title: 'Unterhaltsreinigung',
    to: '/leistungen/unterhaltsreinigung',
    desc: 'Büros, Verwaltungen, Besprechungs- und Sozialräume im vereinbarten Intervall, mit dokumentierter Qualitätskontrolle.',
  },
  {
    title: 'Glas- & Fassadenreinigung',
    to: '/leistungen/glas-fassadenreinigung',
    desc: 'Fenster, Glasfronten und Lichtbänder in Büro- und Produktionsgebäuden, auch in der Höhe und im Osmose-Verfahren.',
  },
  {
    title: 'Baureinigung',
    to: '/leistungen/baureinigung',
    desc: 'Fein- und Endreinigung bei Neubau, Erweiterung und Umbau von Produktions- und Bürogebäuden, abgestimmt auf Übergabe und Inbetriebnahme.',
  },
];

/** Branchen im Einsatzgebiet: verknüpft die Seite mit den Branchenseiten. */
const LOCAL_BRANCHEN = [
  {
    title: 'Medizintechnik, Praxen & Kliniken',
    to: '/branchen/medizintechnik',
    desc: 'Hersteller, Zulieferer und Dienstleister der Medizintechnik in Tuttlingen sowie Praxen und Gesundheitseinrichtungen im Landkreis.',
  },
  {
    title: 'Industrie & Produktion',
    to: '/branchen/industrie-produktion',
    desc: 'Metallverarbeitende Betriebe und Zulieferer im Landkreis, gereinigt im laufenden Schichtbetrieb oder in Stillstandszeiten.',
  },
  {
    title: 'Büros, Verwaltung & Kanzleien',
    to: '/branchen/buero-verwaltung',
    desc: 'Verwaltungen, Vertriebs- und Entwicklungsbüros, gereinigt außerhalb der Kernarbeitszeit oder diskret im laufenden Betrieb.',
  },
  {
    title: 'Handel & Gewerbeobjekte',
    to: '/branchen/gewerbeobjekte',
    desc: 'Verkaufs- und Ausstellungsflächen, Showrooms und Kundenzentren, mit Vorrang für die Bereiche, die Besucher sehen.',
  },
  {
    title: 'Hotellerie & Objektbetrieb',
    to: '/branchen/hotellerie-objektbetrieb',
    desc: 'Hotels, Boardinghäuser und Gastronomie, gereinigt nach Belegung und abgestimmt auf den Gästebetrieb.',
  },
];

/** Typische Zonen in Medizintechnik-Objekten und wie wir dort arbeiten. */
const ZONEN = [
  {
    title: 'Produktion und Montage',
    text: 'Fertigungs- und Montageflächen, Arbeitsplätze und Böden, mit freigegebenen Reinigungsmitteln und in dem Intervall, das Ihr Hygieneplan vorgibt.',
  },
  {
    title: 'Reinräume und Schleusen',
    text: 'Reihenfolge, Mittel, Einwirkzeiten und Bekleidungsregeln legen Sie in Ihrer SOP fest. Wir setzen sie mit eingewiesenem Personal um und dokumentieren jede Ausführung.',
  },
  {
    title: 'Labore und Prüfbereiche',
    text: 'Labor- und Prüfflächen reinigen wir nach Absprache mit Ihrer Laborleitung. Welche Flächen, Abzüge und Geräteoberflächen dazugehören, legen wir vorher gemeinsam fest.',
  },
  {
    title: 'Büro, Sozial- und Besucherbereiche',
    text: 'Verwaltung, Besprechungsräume, Kantine, Sanitär- und Umkleidebereiche sowie der Empfang, an dem Kunden und Auditoren ankommen.',
  },
];

const SERVICE_AREAS = [
  'Tuttlingen',
  'Wurmlingen',
  'Spaichingen',
  'Trossingen',
  'Immendingen',
  'Mühlheim an der Donau',
  'Neuhausen ob Eck',
  'Geisingen',
  'Landkreis Tuttlingen',
];

const LOCAL_FAQS: FAQItem[] = [
  {
    question: 'Bieten Sie Reinraumreinigung in Tuttlingen an?',
    answer:
      'Ja. Wir reinigen Reinräume, Schleusen und reinraumnahe Bereiche nach Ihren SOPs. Reihenfolge, Reinigungs- und Desinfektionsmittel, Intervalle und Bekleidungsregeln geben Sie vor. Welche Bereiche und Anforderungen wir übernehmen, klären wir bei der Besichtigung anhand Ihrer Unterlagen.',
  },
  {
    question: 'Reinigen Sie nach unseren QM- und SOP-Vorgaben?',
    answer:
      'Ja. Ihre SOPs und Hygienepläne sind für uns verbindlich. Wir übernehmen sie in unsere Checklisten, weisen das Team dokumentiert ein und stellen Leistungsnachweise, Schulungsprotokolle und Kontrollberichte für Ihre Audits bereit. Auf Wunsch nimmt Ihre Objektleitung am Audit teil.',
  },
  {
    question: 'Setzen Sie in sensiblen Bereichen wechselndes Personal ein?',
    answer:
      'Nein. In Reinräumen und hygienisch sensiblen Bereichen arbeiten feste, eingewiesene Mitarbeitende. Personalwechsel kündigen wir an, und neue Kräfte werden dokumentiert eingewiesen, bevor sie im Bereich arbeiten.',
  },
  {
    question: 'Übernehmen Sie auch Büro- und Industriereinigung in Tuttlingen?',
    answer:
      'Ja. Neben sensiblen Bereichen reinigen wir Büros, Sozialräume, Produktionshallen und Maschinen. Ein Objekt mit unterschiedlichen Zonen wird so von einem Dienstleister mit einer Objektleitung betreut.',
  },
  {
    question: 'Haben Sie eine Niederlassung in Tuttlingen?',
    answer:
      'Nein. Wir betreuen Tuttlingen und den Landkreis von unserer Zentrale in Villingen-Schwenningen aus. Besichtigungen, Qualitätskontrollen und Abstimmungstermine finden bei Ihnen im Objekt statt.',
  },
  {
    question: 'In welchen Orten im Landkreis Tuttlingen sind Sie im Einsatz?',
    answer:
      'Neben der Kernstadt mit Möhringen, Nendingen und Eßlingen gehören Wurmlingen, Spaichingen, Trossingen, Immendingen, Mühlheim an der Donau, Neuhausen ob Eck und Geisingen zu unserem Einsatzgebiet. Winterdienst und Einsätze in weiteren Orten prüfen wir objektbezogen vor dem Angebot.',
  },
];

export default function StandortTuttlingen() {
  const regionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Gebäudereinigung und Reinraumreinigung in Tuttlingen',
    serviceType: 'Gebäudereinigung',
    '@id': `${SITE.url}/standorte/tuttlingen#service`,
    url: `${SITE.url}/standorte/tuttlingen`,
    provider: ORG_REF,
    areaServed: SERVICE_AREAS.map((name) => ({
      '@type': name.startsWith('Landkreis ') ? 'AdministrativeArea' : 'City',
      name,
    })),
  };

  return (
    <div>
      <SEO
        title="Gebäudereinigung Tuttlingen & Medizintechnik | AHAD"
        description="Gebäudereinigung und Reinraumreinigung in Tuttlingen: Reinigung für Medizintechnik nach Ihren SOPs, dazu Büro- und Industriereinigung mit Nachweisen für Audits."
        keywords="Gebäudereinigung Tuttlingen, Reinraumreinigung Tuttlingen, Reinigungsfirma Tuttlingen, Medizintechnik Reinigung Tuttlingen, Industriereinigung Tuttlingen, Büroreinigung Tuttlingen"
        schema={[regionalServiceSchema, faqSchemaFrom(LOCAL_FAQS)]}
      />
      <PageHero
        eyebrow="Einsatzgebiet"
        title="Gebäudereinigung und Reinraumreinigung in Tuttlingen"
        lead="AHAD Cleaning reinigt Medizintechnik-Betriebe, Büros und Produktionshallen in Tuttlingen und im Landkreis. Reinräume, Schleusen und Labore reinigt ein eingewiesenes Team nach den Hygiene- und QM-Vorgaben des Betriebs und dokumentiert jede Ausführung. Betreut wird jedes Objekt von der Zentrale in Villingen-Schwenningen."
        image={IMG.brancheMedizin}
        imageAlt="Hygienische Flächendesinfektion mit Einweghandschuhen"
        crumbs={[{ label: 'Standorte', href: '/standorte' }, { label: 'Tuttlingen' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot?ort=tuttlingen' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      <LocationIntro
        title="Reinigung im Umfeld der Medizintechnik"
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
          Tuttlingen gilt als Weltzentrum der Medizintechnik. Mehrere hundert Betriebe in der Stadt und im
          Umland stellen chirurgische Instrumente, Endoskope und weitere Medizinprodukte her oder liefern Teile
          und Dienstleistungen dafür zu.
        </p>
        <p>
          Für die Gebäudereinigung heißt das: Neben Büro und Lager gibt es in vielen Objekten Bereiche, für die
          Hygienepläne, Zonenkonzepte oder Reinraumvorgaben gelten.
        </p>
      </LocationIntro>

      {/* Zonen in Medizintechnik-Objekten */}
      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading
            title="Was wir in Medizintechnik-Betrieben reinigen"
            lead="Für jede Zone vereinbaren wir mit Ihnen Verfahren, Mittel und Intervalle und halten sie im Reinigungsplan fest."
            className="mb-8"
          />
          <RuleColumns cols={2} items={ZONEN} />
          <h3 className="mt-12 text-xl font-bold text-navy">Nachweise für Ihr Qualitätsmanagement</h3>
          <p className="mt-2 max-w-3xl leading-relaxed text-slate">
            Wenn Ihr QM-System Nachweise über ausgelagerte Tätigkeiten verlangt, erhalten Sie von uns
            Leistungsnachweise, Unterweisungs- und Schulungsprotokolle sowie Kontrollberichte. Änderungen an
            Ihren SOPs übernehmen wir nach Freigabe in die Checklisten und weisen das Team erneut ein. Auf Wunsch
            nimmt Ihre AHAD-Objektleitung an Audits teil.
          </p>
        </div>
      </section>

      <LocationLinks
        surface="white"
        title="Unsere Leistungen in Tuttlingen"
        lead="Sie können einzelne Leistungen beauftragen oder alle Zonen eines Standorts in einem Vertrag mit einer Objektleitung zusammenfassen."
        items={LOCAL_SERVICES}
        all={{ title: 'Alle Leistungen', to: '/leistungen' }}
      />
      <LocationLinks surface="paper" title="Branchen, für die wir in Tuttlingen reinigen" items={LOCAL_BRANCHEN} />

      <section className="section-y border-t border-line bg-white">
        <div className="container-page">
          <SectionHeading title="Einsatzgebiete im Landkreis Tuttlingen" lead="In diesen Orten können Sie Einsätze bei uns anfragen:" />
          <p className="mt-3 max-w-4xl text-lg leading-relaxed text-navy">{SERVICE_AREAS.join(', ')}</p>
        </div>
      </section>

      <CustomerProof />

      <FaqSection items={LOCAL_FAQS} />

      <CTABand
        ctaTo="/angebot?ort=tuttlingen"
        title="Ihr Objekt in Tuttlingen?"
        lead="Ihre Hygiene- und Dokumentationsvorgaben besprechen wir vertraulich."
      />
    </div>
  );
}
