import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CTABand from '@/components/CTABand';
import ButtonLink from '@/components/ui/Button';
import LinkList from '@/components/ui/LinkList';
import RuleColumns from '@/components/ui/RuleColumns';
import SectionHeading from '@/components/ui/SectionHeading';
import SmartImage from '@/components/ui/SmartImage';
import { AREA_SERVED, EMPLOYEE_COUNT, ORG_REF, SALES_CONTACT, SITE } from '@/lib/site';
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
  { to: '/leistungen/unterhaltsreinigung', title: 'Unterhaltsreinigung', sub: 'Büros, Praxen, Treppenhäuser', image: IMG.treppenhaus },
  { to: '/leistungen/glas-fassadenreinigung', title: 'Glas- & Fassadenreinigung', sub: 'Fenster, Glasfronten, Fassaden', image: IMG.bauDetail },
  { to: '/leistungen/industrie-produktionsreinigung', title: 'Industriereinigung', sub: 'Hallen, Lager, Produktion', image: IMG.industrie },
  { to: '/leistungen/baureinigung', title: 'Baureinigung', sub: 'Vom Rohbau bis zur Übergabe', image: IMG.baureinigung },
  { to: '/leistungen/sonderreinigung-stillstandsservice', title: 'Sonderreinigung', sub: 'Grundreinigung und Betriebsferien', image: IMG.sonderreinigung },
  { to: '/leistungen/kuechenabluftreinigung-vdi-2052', title: 'Küchenabluftreinigung', sub: 'Nach VDI 2052, mit Protokoll', image: IMG.kueche },
];

const DIGITAL = [
  {
    title: 'Digitale Planung',
    text: 'Objekte, Einsätze und Arbeitszeiten führen wir in einem System. So ist klar, wer wann bei Ihnen arbeitet.',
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
        description="Güntzel Objekt-Service gehört seit 1. September 2026 zu AHAD Cleaning: Winterdienst, Hausmeisterservice, Außenanlagen und Reinigung in Villingen-Schwenningen."
        schema={SERVICE_SCHEMA}
      />

      <PageHero
        titleSize="lg"
        title={
          <>
            <span className="whitespace-nowrap">Güntzel</span>{' '}
            <span className="whitespace-nowrap">Objekt-Service</span> ist jetzt Teil von AHAD Cleaning.
          </>
        }
        lead="Seit dem 1. September 2026 gehört der Betrieb zu uns. Winterdienst, Hausmeisterservice, Außenanlagen und Gebäudereinigung bekommen Sie in Villingen-Schwenningen jetzt aus einer Hand."
        image={IMG.heroMain}
        imageAlt="Fahrzeuge von AHAD Cleaning vor der Zentrale in Villingen-Schwenningen"
        crumbs={[{ label: 'Güntzel Objekt-Service' }]}
        cta={{ label: 'Kontakt aufnehmen', to: '/kontakt' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      <section className="section-y bg-paper">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              title={
                <>
                  <span className="block">Sie haben Güntzel gesucht? </span>
                  <span className="block">Hier sind Sie richtig.</span>
                </>
              }
            />
            <div className="mt-6 space-y-5 text-lg text-slate leading-relaxed max-w-2xl">
              <p>
                Güntzel Objekt-Service hat über 20 Jahre lang Immobilien in Villingen-Schwenningen, Bad
                Dürrheim, Donaueschingen, Rottweil, Tuttlingen und Umgebung betreut, nur ein paar hundert Meter
                von unserer Zentrale in der Max-Planck-Straße entfernt.
              </p>
              <p>
                Heute ist Güntzel ein Geschäftsbereich der AHAD Cleaning Company GmbH. Alle rund 25
                Mitarbeiterinnen und Mitarbeiter haben wir übernommen. Zusammen sind wir rund{' '}
                {EMPLOYEE_COUNT} Menschen.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 bg-white border border-line">
            <SmartImage
              src={IMG.team}
              alt="Die Geschäftsleitung von AHAD Cleaning in der Zentrale in Villingen-Schwenningen"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[16/9]"
              imgClassName="object-top"
            />
            <div className="p-6 sm:p-8">
              <p className="text-body-sm text-slate">Ihr Ansprechpartner</p>
              <h3 className="mt-1 text-xl font-bold text-navy">{SALES_CONTACT.name}</h3>
              <p className="text-slate">{SALES_CONTACT.role}</p>
              <div className="mt-5 flex flex-col gap-3">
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

      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            title="Winterdienst, Hausmeister und Reinigung von einem Betrieb."
            lead="Mit Güntzel haben wir unser Angebot bei Winterdienst, Hausmeisterservice und Außenanlagen erweitert."
            className="mb-12 max-w-4xl"
          />
          <RuleColumns cols={3} items={AUS_DEM_BETRIEB} />
          <LinkList heading="Dazu die Gebäudereinigung von AHAD" cols={2} items={REINIGUNG} className="mt-16" />
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-page grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-10 items-center">
          <SmartImage
            src={IMG.karriere}
            alt="Zwei Mitarbeitende von AHAD Cleaning reinigen ein Foyer"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[3/2]"
          />
          <div>
            <SectionHeading title="Digital geplant, vor Ort erledigt." />
            <dl className="mt-8">
              {DIGITAL.map((item) => (
                <div key={item.title} className="border-t border-line py-5">
                  <dt className="text-lg font-bold text-navy">{item.title}</dt>
                  <dd className="mt-1.5 text-slate leading-relaxed">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CTABand
        title="Ihr Objekt? Wir sehen es uns an."
        lead="Sie zeigen uns Flächen und Aufgaben vor Ort. Danach erhalten Sie ein Festpreisangebot."
      />
    </div>
  );
}
