import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CTABand from '@/components/CTABand';
import ButtonLink from '@/components/ui/Button';
import LinkList from '@/components/ui/LinkList';
import RuleColumns from '@/components/ui/RuleColumns';
import SectionHeading from '@/components/ui/SectionHeading';
import { AREA_SERVED, ORG_REF, SALES_CONTACT, SITE } from '@/lib/site';
import { IMG } from '@/lib/images';

/**
 * Zielseite für Besucher von guentzel-service.de und für das Google-Profil.
 * Sie zeigt nur, dass Güntzel bei AHAD integriert ist und welche Leistungen es gibt.
 *
 * Bewusst ohne Aussage zu Preisen, Konditionen und Verträgen, auch nicht über
 * einen Link auf die Meldung unter /aktuelles (Entscheidung vom 27.12.2026).
 * Übernommen wurde der Geschäftsbetrieb, nicht die Gesellschaft.
 */
const WINTERDIENST = '/leistungen/winterdienst-hausmeisterservice';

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
        title="Güntzel Objekt-Service ist jetzt Teil von AHAD Cleaning"
        description="AHAD Cleaning hat den Betrieb von Güntzel Objekt-Service übernommen: Winterdienst, Hausmeisterservice, Außenanlagen und Reinigung in Villingen-Schwenningen."
        schema={SERVICE_SCHEMA}
      />

      <PageHero
        eyebrow="Güntzel Objekt-Service"
        titleSize="lg"
        title={
          <>
            <span className="whitespace-nowrap">Güntzel</span>{' '}
            <span className="whitespace-nowrap">Objekt-Service</span> ist jetzt Teil von AHAD Cleaning.
          </>
        }
        lead="Wir haben den Betrieb zum 1. September 2026 übernommen und bei uns in Villingen-Schwenningen integriert. Winterdienst, Hausmeisterservice, Außenanlagen und Reinigung bekommen Sie jetzt aus einer Hand."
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
                Seit dem 1. September 2026 ist Güntzel ein Geschäftsbereich der AHAD Cleaning Company GmbH.
                Alle rund 25 Mitarbeiterinnen und Mitarbeiter haben wir übernommen. Heute arbeiten bei AHAD
                rund 90 Menschen.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white border border-line p-7 sm:p-9">
              <h2 className="text-xl font-bold text-navy">Sie haben Güntzel gesucht?</h2>
              <p className="mt-3 text-slate leading-relaxed">
                Dann sind Sie hier richtig. Ihr Ansprechpartner ist {SALES_CONTACT.name}, {SALES_CONTACT.role}.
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

      <CTABand
        title="Ihr Objekt? Wir sehen es uns an."
        lead="Sie zeigen uns Flächen und Aufgaben vor Ort. Danach erhalten Sie ein Festpreisangebot."
      />
    </div>
  );
}
