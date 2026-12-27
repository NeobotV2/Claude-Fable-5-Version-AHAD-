import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CTABand from '@/components/CTABand';
import ButtonLink from '@/components/ui/Button';
import LinkList from '@/components/ui/LinkList';
import RuleColumns from '@/components/ui/RuleColumns';
import SectionHeading from '@/components/ui/SectionHeading';
import Accordion, { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { AREA_SERVED, ORG_REF, SALES_CONTACT, SITE } from '@/lib/site';
import { IMG } from '@/lib/images';

/**
 * Zielseite für Besucher von guentzel-service.de und für das Google-Profil.
 * Die Meldung unter /aktuelles bleibt das Dokument zum Ereignis, diese Seite
 * erklärt, wer heute zuständig ist und welche Leistungen es gibt.
 *
 * Bewusst ohne Aussage zu Preisen, Konditionen und einzelnen Verträgen.
 * Übernommen wurde der Geschäftsbetrieb, nicht die Gesellschaft.
 */
const WINTERDIENST = '/leistungen/winterdienst-hausmeisterservice';
const MELDUNG = '/aktuelles/guentzel-objekt-service-fortfuehrung';

const AUS_DEM_BETRIEB = [
  {
    title: 'Winterdienst',
    text: 'Räumen und Streuen von Gehwegen, Zufahrten, Höfen und Parkflächen. Jeder Einsatz wird protokolliert.',
    link: { label: 'Zum Winterdienst', to: WINTERDIENST },
  },
  {
    title: 'Hausmeisterservice',
    text: 'Kontrollgänge, Kleinreparaturen und die laufende Betreuung Ihrer Immobilie.',
    link: { label: 'Zum Hausmeisterservice', to: WINTERDIENST },
  },
  {
    title: 'Außenanlagenpflege',
    text: 'Pflege von Grünanlagen, dazu die Reinigung von Höfen, Wegen, Parkplätzen und Tiefgaragen.',
    link: { label: 'Außenanlagen anfragen', to: '/kontakt' },
  },
];

const REINIGUNG = [
  { to: '/leistungen/unterhaltsreinigung', title: 'Unterhaltsreinigung', sub: 'Büros, Praxen, Treppenhäuser' },
  { to: '/leistungen/glas-fassadenreinigung', title: 'Glas- & Fassadenreinigung', sub: 'Fenster, Glasfronten, Fassaden' },
  { to: '/leistungen/industrie-produktionsreinigung', title: 'Industriereinigung', sub: 'Hallen, Lager, Produktion' },
  { to: '/leistungen/baureinigung', title: 'Baureinigung', sub: 'Vom Rohbau bis zur Übergabe' },
  { to: '/leistungen/sonderreinigung-stillstandsservice', title: 'Sonderreinigung', sub: 'Grundreinigung und Betriebsferien' },
  { to: '/leistungen/kuechenabluftreinigung-vdi-2052', title: 'Küchenabluftreinigung', sub: 'Nach VDI 2052, mit Protokoll' },
];

const DIGITAL = [
  {
    title: 'Digitale Planung',
    text: 'Objekte, Einsätze und Arbeitszeiten führen wir in einem System. So ist klar, wer wann bei Ihnen eingeplant ist.',
  },
  {
    title: 'Digitale Qualitätskontrolle',
    text: 'Die Objektleitung prüft mit digitalen Checklisten. Abweichungen werden erfasst und behoben.',
  },
  {
    title: 'Nachweise auf Wunsch',
    text: 'Sie erhalten Berichte über erbrachte Leistungen, zum Beispiel für Eigentümer, Verwaltung oder Audit.',
  },
];

const FAQS: FAQItem[] = [
  {
    question: 'Gibt es Güntzel Objekt-Service noch?',
    answer:
      'Ja, als Geschäftsbereich der AHAD Cleaning Company GmbH. Wir haben den Geschäftsbetrieb der Güntzel Objekt-Service GmbH & Co. KG zum 1. September 2026 übernommen und führen ihn weiter. Die frühere Gesellschaft selbst haben wir nicht übernommen.',
  },
  {
    question: 'An wen wende ich mich als bisheriger Güntzel-Kunde?',
    answer: `Direkt an uns: telefonisch unter ${SITE.phone} oder per E-Mail an ${SITE.email}. Nennen Sie am besten die Adresse Ihres Objekts, dann können wir Ihr Anliegen gleich zuordnen. Das gilt auch für Fragen zu Ihrem Vertrag.`,
  },
  {
    question: 'Von wem kommt die Rechnung?',
    answer:
      'Leistungen ab dem 1. September 2026 rechnet die AHAD Cleaning Company GmbH ab. Leistungen bis einschließlich 31. August 2026 rechnet die Insolvenzverwaltung ab.',
  },
  {
    question: 'In welchen Orten sind Sie im Einsatz?',
    answer:
      'Von Villingen-Schwenningen aus betreuen wir Objekte in Bad Dürrheim, Donaueschingen, Rottweil, Tuttlingen und Umgebung, außerdem im Raum Konstanz und Stuttgart. Für weiter entfernte Objekte klären wir die Einsatzplanung vor dem Angebot.',
  },
];

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Güntzel Objekt-Service',
  serviceType: 'Winterdienst, Hausmeisterservice, Außenanlagenpflege und Gebäudereinigung',
  url: `${SITE.url}/guentzel`,
  provider: ORG_REF,
  areaServed: AREA_SERVED,
};

export default function Guentzel() {
  return (
    <div>
      <SEO
        title="Güntzel Objekt-Service gehört jetzt zu AHAD Cleaning"
        description="AHAD Cleaning hat den Betrieb von Güntzel Objekt-Service übernommen: Winterdienst, Hausmeisterservice, Außenanlagen und Reinigung in Villingen-Schwenningen."
        schema={[SERVICE_SCHEMA, faqSchemaFrom(FAQS)]}
      />

      <PageHero
        eyebrow="Güntzel Objekt-Service"
        titleSize="lg"
        title={
          <>
            <span className="whitespace-nowrap">Güntzel</span>{' '}
            <span className="whitespace-nowrap">Objekt-Service</span> gehört jetzt zu AHAD Cleaning.
          </>
        }
        lead="Wir haben den Betrieb zum 1. September 2026 übernommen und führen ihn in Villingen-Schwenningen weiter. Winterdienst, Hausmeisterservice, Außenanlagen und Reinigung bekommen Sie jetzt aus einer Hand."
        image={IMG.heroMain}
        imageAlt="Fahrzeuge von AHAD Cleaning vor der Zentrale in Villingen-Schwenningen"
        crumbs={[{ label: 'Güntzel Objekt-Service' }]}
        cta={{ label: 'Kontakt aufnehmen', to: '/kontakt' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Leistungen"
            title="Das übernehmen wir rund um Ihr Gebäude."
            lead="Mit dem Güntzel-Betrieb haben wir unser Angebot bei Winterdienst, Hausmeisterservice und Außenanlagen erweitert."
            className="mb-12"
          />
          <RuleColumns cols={3} items={AUS_DEM_BETRIEB} />
          <LinkList heading="Dazu die Gebäudereinigung von AHAD" cols={2} items={REINIGUNG} className="mt-16" />
        </div>
      </section>

      <section className="section-y bg-paper border-t border-line">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Die Übernahme" title="Ein Betrieb aus derselben Straße." />
            <div className="mt-6 space-y-5 text-lg text-slate leading-relaxed max-w-2xl">
              <p>
                Güntzel Objekt-Service hat über 20 Jahre lang Immobilien in der Region betreut, nur ein paar
                hundert Meter von unserer Zentrale in der Max-Planck-Straße entfernt.
              </p>
              <p>
                Alle rund 25 Mitarbeiterinnen und Mitarbeiter haben wir übernommen. Mit ihnen kam die
                Erfahrung mit den Objekten und den Touren zu uns. Heute arbeiten bei AHAD rund 90 Menschen.
              </p>
            </div>
            <Link to={MELDUNG} className="text-link mt-7">
              Zur Meldung über die Übernahme
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white border border-line p-7 sm:p-9">
              <h2 className="text-xl font-bold text-navy">Sie sind Güntzel-Kunde?</h2>
              <p className="mt-3 text-slate leading-relaxed">
                Ihr Ansprechpartner ist {SALES_CONTACT.name}, {SALES_CONTACT.role}.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink href={SITE.phoneHref} size="lg" className="w-full">
                  {SITE.phone}
                </ButtonLink>
                <ButtonLink href={SITE.emailHref} variant="outline" size="lg" className="w-full">
                  {SITE.email}
                </ButtonLink>
              </div>
              <p className="mt-4 text-body-sm text-slate">{SITE.hours}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-white border-t border-line">
        <div className="container-page">
          <SectionHeading
            eyebrow="Arbeitsweise"
            title="Digital geplant, vor Ort erledigt."
            lead="Wir planen und dokumentieren mit digitalen Werkzeugen. Das merken Sie an drei Stellen."
            className="mb-12"
          />
          <RuleColumns cols={3} items={DIGITAL} />
        </div>
      </section>

      <section className="section-y bg-paper border-t border-line">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10">
          <SectionHeading eyebrow="Fragen" title="Was Güntzel-Kunden wissen wollen." className="lg:col-span-5" />
          <div className="lg:col-span-7">
            <Accordion items={FAQS} />
          </div>
        </div>
      </section>

      <CTABand
        title="Neues Objekt? Wir sehen es uns an."
        lead="Sie zeigen uns Flächen und Aufgaben vor Ort. Danach erhalten Sie ein Festpreisangebot."
      />
    </div>
  );
}
