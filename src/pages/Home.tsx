import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Star } from 'lucide-react';
import SEO from '@/components/SEO';
import FaqSection from '@/components/FaqSection';
import SectionHeading from '@/components/ui/SectionHeading';
import ButtonLink from '@/components/ui/Button';
import SmartImage from '@/components/ui/SmartImage';
import FactRow from '@/components/ui/FactRow';
import LinkList from '@/components/ui/LinkList';
import RuleColumns from '@/components/ui/RuleColumns';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import ClientLogos from '@/components/ClientLogos';
import CTABand from '@/components/CTABand';
import Guarantee from '@/components/Guarantee';
import Reviews from '@/components/Reviews';
import { IMG, intrinsicSizeFor, srcSetFor } from '@/lib/images';
import {
  CLIENT_REFERENCES,
  GOOGLE_RATING,
  HQ_LOCAL_BUSINESS_SCHEMA,
  ISO_CERTIFICATES,
  KEY_FACTS,
  ORGANIZATION_SCHEMA,
  WEBSITE_SCHEMA,
} from '@/lib/site';
import { DETAIL_SERVICES, SERVICES } from '@/data/services';

const FEATURED_PATHS = [
  '/leistungen/unterhaltsreinigung',
  '/leistungen/industrie-produktionsreinigung',
  '/leistungen/glas-fassadenreinigung',
];

/** Die übrigen Leistungen plus Maschinenreinigung (6 Einträge im symmetrischen 3×2-Raster). */
const moreServices = [
  ...SERVICES.filter((service) => !FEATURED_PATHS.includes(service.path)),
  ...DETAIL_SERVICES.filter((service) => service.slug === 'maschinenreinigung'),
];

const featuredServices = [
  {
    title: 'Unterhaltsreinigung',
    outcome: 'Saubere Flächen nach festem Plan. Die Steuerung übernehmen wir.',
    path: '/leistungen/unterhaltsreinigung',
    image: IMG.unterhaltsreinigung,
  },
  {
    title: 'Industrie- & Produktionsreinigung',
    outcome: 'Wir reinigen im laufenden Betrieb, ohne die Produktion zu stören.',
    path: '/leistungen/industrie-produktionsreinigung',
    image: IMG.industrie,
    // Die Webadresse auf der Weste sitzt links im Bild; mittig beschnitten
    // blieb davon nur „…aning.de" übrig.
    imagePosition: 'object-left',
    // Hochformatiger Ausschnitt aus einem breiten Foto: Es wird größer gebraucht als die Karte.
    imageSizes: '(min-width:1024px) 50vw, (min-width:768px) 65vw, 110vw',
  },
  {
    title: 'Glas- & Fassadenreinigung',
    outcome: 'Wir reinigen Fenster, Glasfronten und Fassaden streifenfrei, auch in der Höhe.',
    path: '/leistungen/glas-fassadenreinigung',
    image: IMG.glasfassade,
  },
];

const industries = [
  { title: 'Industrie & Produktion', path: '/branchen/industrie-produktion', image: IMG.industrieDetail, claim: 'Im Schichtbetrieb' },
  { title: 'Medizintechnik', path: '/branchen/medizintechnik', image: IMG.brancheMedizin, claim: 'Mit Nachweisen für Audits' },
  { title: 'Büro & Verwaltung', path: '/branchen/buero-verwaltung', image: IMG.brancheBuero, claim: 'Passend zu Ihren Bürozeiten' },
  { title: 'Gewerbeobjekte', path: '/branchen/gewerbeobjekte', image: IMG.brancheGewerbe, claim: 'Große Flächen nach Plan' },
  { title: 'Hotellerie & Objektbetrieb', path: '/branchen/hotellerie-objektbetrieb', image: IMG.brancheHotel, claim: 'Hotels, Kur- und Freizeitbetriebe' },
];

const REGION_LINKS = [
  {
    title: 'Villingen-Schwenningen & Schwarzwald-Baar',
    to: '/standorte/villingen-schwenningen',
    places: 'St.\u00a0Georgen, Bad Dürrheim, Donaueschingen, Königsfeld, Dauchingen, Trossingen, Rottweil und Tuttlingen',
  },
  {
    title: 'Konstanz & Bodensee',
    to: '/standorte/konstanz',
    places: 'Konstanz, Radolfzell, Singen und die Bodenseeregion',
  },
  {
    title: 'Region Stuttgart',
    to: '/standorte/stuttgart',
    places: 'Stuttgart, Filderstadt, Esslingen, Böblingen, Sindelfingen, Ludwigsburg, Waiblingen und Leonberg',
  },
];

const faqs: FAQItem[] = [
  {
    question: 'Wie setzen sich Ihre Preise zusammen?',
    answer:
      'Grundlage ist ein Leistungsverzeichnis. Wir kalkulieren nach Aufwand, Quadratmetern und Reinigungsintervallen. Sie erhalten ein verbindliches Festpreisangebot, in dem alle Kosten aufgeführt sind.',
  },
  {
    question: 'Wie läuft ein Anbieterwechsel ab?',
    answer:
      'Ohne Unterbrechung Ihres Betriebs. Wir übernehmen den gesamten Wechsel: Bestandsaufnahme, Einarbeitung des Personals und Einführung unseres Qualitätsmanagements.',
  },
  {
    question: 'Gibt es lange Mindestlaufzeiten?',
    answer:
      'Nein. Nach einer Probezeit vereinbaren wir flexible Laufzeiten, die zu Ihrem Betrieb passen.',
  },
  {
    question: 'Wie sind Haftung und Sicherheit geregelt?',
    answer:
      'Wir haben eine Betriebshaftpflichtversicherung. Unsere Teams sind fest angestellt und sozialversichert. Schlüssel und Zugangscodes verwalten wir nach festen Sicherheitsregeln.',
  },
  {
    question: 'Wie läuft die Objektbesichtigung ab?',
    answer:
      'Den Termin stimmen wir persönlich mit Ihnen ab. Die Besichtigung ist kostenlos und unverbindlich. Anschließend erstellen wir ein objektbezogenes Angebot.',
  },
  {
    question: 'Arbeiten Sie mit festen Ansprechpartnern?',
    answer:
      'Ja. Jedes Objekt hat eine feste Objektleitung. Sie ist Ihr direkter Ansprechpartner für alle Anliegen.',
  },
  {
    question: 'Wie wird die Qualität dokumentiert?',
    answer:
      'Wir nutzen digitale Checklisten, und unsere Objektleiter führen regelmäßig Audits durch. Auf Wunsch erhalten Sie Berichte über alle erbrachten Leistungen.',
  },
  {
    question: 'Übernehmen Sie auch Objekte im laufenden Betrieb?',
    answer:
      'Ja. Unsere Teams sind geschult, sich nach Ihren Schichten und Abläufen zu richten, ohne den Betrieb zu stören.',
  },
];

/** Das Hero-Bild läuft in jeder Breite über die ganze Seite. */
const HERO_SIZES = '100vw';

export default function Home() {
  return (
    <div>
      <SEO
        title="Gebäudereinigung Villingen-Schwenningen | AHAD Cleaning"
        description={`Reinigungsfirma aus Villingen-Schwenningen: Büro-, Industrie- und Fensterreinigung, Winterdienst für Unternehmen. ${
          ISO_CERTIFICATES.length === 2 ? 'ISO 9001 & 14001, kostenlose' : 'Kostenlose'
        } Besichtigung.`}
        keywords="Gebäudereinigung Villingen-Schwenningen, Industriereinigung Stuttgart, Unterhaltsreinigung, Glasreinigung Konstanz, Gebäudedienstleistungen"
        schema={[
          ORGANIZATION_SCHEMA,
          WEBSITE_SCHEMA,
          ...(HQ_LOCAL_BUSINESS_SCHEMA ? [HQ_LOCAL_BUSINESS_SCHEMA] : []),
          faqSchemaFrom(faqs),
        ]}
      />
      {/* LCP: Hero-Bild schon im <head> anstoßen, bevor der Parser das <img> erreicht. */}
      <Helmet>
        <link rel="preload" as="image" href={IMG.heroMain} imageSrcSet={srcSetFor(IMG.heroMain)} imageSizes={HERO_SIZES} />
      </Helmet>

      {/* ── HERO ────────────────────────────────────────────────────────
          Das Foto der Zentrale liegt hinter der Aussage, abgedunkelt durch
          einen dunkelblauen Verlauf (.hero--photo in index.css), am Handy wie
          am Desktop. pt-16 = Höhe der festen Kopfzeile. */}
      <section className="hero--photo pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="hero-copy flex lg:justify-end">
            <div className="w-full lg:max-w-[40rem] px-4 sm:px-8 lg:pr-14 py-10 sm:py-14 lg:py-20">
              {/* Keyword im H1 (SEO) + Schmerzpunkt der Zielgruppe (Conversion).
                  Statisch gerendert: steht im vorgerenderten HTML → schneller LCP. */}
              <h1 className="display-xl text-white" lang="de">
                {/* Ortsbezug im H1: Die Startseite rankt für die VS-Suchanfragen
                    (Search Console). Optisch die Rubrikzeile. */}
                <span className="eyebrow mb-3 text-mint sm:mb-4">
                  Reinigungsfirma in <span className="whitespace-nowrap">Villingen-Schwenningen</span>
                </span>{' '}
                <span className="whitespace-nowrap">Gebäudereinigung,</span>{' '}
                <span className="whitespace-nowrap">die Sie</span> nicht mehr <span className="text-mint">nachsteuern</span> müssen.
              </h1>

              <p className="mt-5 max-w-xl text-lead leading-relaxed text-ondark sm:text-xl">
                Feste Teams und eine feste Objektleitung übernehmen Ausführung, Qualitätskontrolle und Nachweise.
              </p>

              <div data-main-cta="head" className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-8">
                <ButtonLink to="/angebot" variant="mint" size="lg" arrow className="w-full sm:w-auto sm:whitespace-nowrap">
                  Kostenlose Besichtigung anfragen
                </ButtonLink>
                <Link to="/ahad-system" className="text-link-light">
                  Wie das AHAD System arbeitet
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              {GOOGLE_RATING && (
                <a
                  href={GOOGLE_RATING.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/rating mt-7 inline-flex items-center gap-2 py-2.5 text-body-sm text-ondark transition-colors hover:text-mint sm:mt-9"
                >
                  <Star size={16} className="flex-shrink-0 fill-mint text-mint" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-white">
                      {GOOGLE_RATING.value.toFixed(1).replace('.', ',')} von 5
                    </span>{' '}
                    <span className="underline decoration-white/35 underline-offset-4 group-hover/rating:decoration-mint">
                      bei {GOOGLE_RATING.count} Google-Bewertungen
                    </span>
                    <span className="sr-only"> (öffnet neuen Tab)</span>
                  </span>
                </a>
              )}
            </div>
          </div>

          <figure className="hero-media">
            <img
              src={IMG.heroMain}
              srcSet={srcSetFor(IMG.heroMain)}
              sizes={HERO_SIZES}
              alt="AHAD-Fuhrpark vor der Zentrale in Villingen-Schwenningen"
              {...intrinsicSizeFor(IMG.heroMain)}
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
              // React 18 reicht nur lowercase `fetchpriority` an das DOM durch
              {...{ fetchpriority: 'high' }}
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <figcaption className="absolute left-0 bottom-0 hidden bg-navy px-4 py-2 text-caption font-medium text-white lg:block">
              Unsere Zentrale in Villingen-Schwenningen
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── ECKDATEN ─────────────────────────────────────────────────── */}
      {KEY_FACTS.length > 0 && (
        <section className="bg-navy text-white" aria-label="AHAD in Zahlen">
          <FactRow items={KEY_FACTS} />
        </section>
      )}

      {/* ── AUFTRAGGEBER ─────────────────────────────────────────────── */}
      {CLIENT_REFERENCES.length > 0 && (
        <section className="border-b border-line bg-white py-8" aria-label="Referenzen">
          <ClientLogos layout="marquee" allLink />
        </section>
      )}

      {/* ── LEISTUNGEN ───────────────────────────────────────────────── */}
      <section className="section-y bg-white">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-x-8 gap-y-3 lg:flex-row lg:items-end">
            <SectionHeading title="Reinigung für Büro, Produktion und Fassade" />
            <Link to="/leistungen" className="text-link flex-shrink-0">
              Alle {SERVICES.length + DETAIL_SERVICES.length} Leistungen
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Drei Schwerpunkte als Foto-Karten: Bild über die ganze Karte, unten ein
              dunkler Verlauf, darauf der Text in Weiß. */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {featuredServices.map((service) => (
              <Link
                key={service.title}
                to={service.path}
                className="group relative block overflow-hidden bg-navy aspect-[5/4] max-[343px]:aspect-square sm:aspect-[16/9] md:aspect-[2/3] lg:aspect-[1/1]"
              >
                <SmartImage
                  src={service.image}
                  alt=""
                  sizes={service.imageSizes ?? '(min-width:768px) 33vw, 100vw'}
                  className="absolute inset-0 h-full"
                  imgClassName={`transition-transform duration-500 ease-out group-hover:scale-[1.04] ${service.imagePosition ?? ''}`}
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-navy from-25% via-navy/60 via-50% to-navy/0"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-4 lg:p-6">
                  <h3 className="flex items-end justify-between gap-4 text-xl font-bold leading-snug text-white md:text-lg lg:text-xl">
                    {service.title}
                    {/* Auf Tablets fehlt neben „Produktionsreinigung“ der Platz. */}
                    <ArrowRight size={20} className="mb-1 flex-shrink-0 text-mint md:hidden lg:block" aria-hidden="true" />
                  </h3>
                  <p className="mt-2 leading-relaxed text-ondark">{service.outcome}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Alle weiteren Leistungen als Liste — nichts bleibt unsichtbar. */}
          <LinkList
            heading="Weitere Leistungen"
            cols={3}
            className="mt-10"
            items={moreServices.map((service) => ({ to: service.path, title: service.name, sub: service.short }))}
          />
        </div>
      </section>

      {/* ── AHAD-VERSPRECHEN: die stärksten Argumente direkt nach den Leistungen ── */}
      <Guarantee />

      {/* ── BRANCHEN ─────────────────────────────────────────────────────
          Als Verzeichnis: links die Aussage, rechts die Liste mit Foto. */}
      <section className="section-y bg-paper border-t border-line">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-8">
          <div className="lg:col-span-4">
            <SectionHeading title="Gebäudereinigung nach Branche" />
          </div>

          <div className="lg:col-span-8">
            <LinkList
              large
              items={industries.map((industry) => ({
                to: industry.path,
                title: industry.title,
                sub: industry.claim,
                image: industry.image,
              }))}
            />
          </div>
        </div>
      </section>

      {/* ── KUNDENSTIMMEN: namentliches Testimonial und Google-Reviews in einem Abschnitt ── */}
      <Reviews limit={2} withTestimonial />

      {/* ── EINSATZGEBIET (Ortsbezug + Links auf die Standortseiten) ──── */}
      <section className="section-y bg-paper border-t border-line" aria-label="Einsatzgebiet">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-x-8 gap-y-3 lg:flex-row lg:items-end">
            <SectionHeading
              title="Reinigungsfirma in Villingen-Schwenningen und Umgebung"
              lead="Unsere Zentrale steht in der Max-Planck-Straße in Villingen-Schwenningen. Von hier aus betreuen wir Betriebe im Schwarzwald-Baar-Kreis und in den Nachbarkreisen, dazu Objekte rund um unsere Niederlassungen in Konstanz und bei Stuttgart."
              className="max-w-3xl"
            />
            <Link to="/standorte" className="text-link flex-shrink-0">
              Alle Standorte
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <RuleColumns
            cols={3}
            items={REGION_LINKS.map((region) => ({ title: region.title, text: region.places, to: region.to }))}
          />
          <p className="mt-8 border-t border-line pt-5 text-body-sm text-slate">
            Weitere Orte:{' '}
            <Link to="/standorte/donaueschingen" className="inline-link inline-block py-2.5">
              Donaueschingen
            </Link>
            {' · '}
            <Link to="/standorte/tuttlingen" className="inline-link inline-block py-2.5">
              Tuttlingen
            </Link>
          </p>
        </div>
      </section>

      <FaqSection items={faqs} surface="white" />

      <CTABand />
    </div>
  );
}
