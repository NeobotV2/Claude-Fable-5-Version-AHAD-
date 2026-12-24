import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import ButtonLink, { buttonClasses } from '@/components/ui/Button';
import SmartImage from '@/components/ui/SmartImage';
import LinkList from '@/components/ui/LinkList';
import RuleColumns from '@/components/ui/RuleColumns';
import Accordion, { faqSchemaFrom } from '@/components/ui/Accordion';
import CustomerProof from '@/components/CustomerProof';
import CTABand from '@/components/CTABand';
import { getService, type ServiceData } from '@/data/services';
import { SERVICE_PLANNING } from '@/data/service-planning';
import {
  EDITORIAL_ARTICLES,
  getEditorialArticlePath,
  type EditorialArticleSlug,
} from '@/data/editorial';
import { PROMISES, SITE, ORG_REF, AREA_SERVED } from '@/lib/site';

/** Passende Fachwissen-Artikel je Leistung — interne Verlinkung in den
 *  Wissensbereich (SEO + Verweildauer). Bewusst kuratiert statt automatisch. */
const FACHWISSEN_BY_SLUG: Record<string, EditorialArticleSlug[]> = {
  unterhaltsreinigung: [
    'was-kostet-gebaeudereinigung-stundensatz-preise',
    'unterhaltsreinigung-unternehmen-reinigungsintervalle',
    'leistungsverzeichnis-gebaeudereinigung-erstellen',
    'mindestlohn-gebaeudereinigung',
  ],
  'industrie-produktionsreinigung': [
    'industrie-produktionsreinigung-ohne-prozessstoerung',
    'iso-9001-iso-14001-gebaeudereinigung-unternehmen',
  ],
  'glas-fassadenreinigung': [
    'reinigungsfirma-wechseln-checkliste-tipps',
    'mindestlohn-gebaeudereinigung',
  ],
  baureinigung: [
    'leistungsverzeichnis-gebaeudereinigung-erstellen',
  ],
  'medizintechnik-reinigung': [
    'iso-9001-iso-14001-gebaeudereinigung-unternehmen',
    'unterhaltsreinigung-unternehmen-reinigungsintervalle',
  ],
  'sonderreinigung-stillstandsservice': [
    'industrie-produktionsreinigung-ohne-prozessstoerung',
  ],
  'winterdienst-hausmeisterservice': [
    'raeum-und-streupflicht-unternehmen',
    'reinigungsfirma-wechseln-checkliste-tipps',
  ],
  'kuechenabluftreinigung-vdi-2052': [
    'kuechenabluftreinigung-vdi-2052-pflicht-ablauf-nachweis',
  ],
};

/** Was Kunden dieser Leistung typischerweise auch brauchen. Je Seite andere Bilder und Links. */
const RELATED_BY_SLUG: Record<string, readonly [string, string, string]> = {
  unterhaltsreinigung: ['glas-fassadenreinigung', 'sonderreinigung-stillstandsservice', 'winterdienst-hausmeisterservice'],
  'industrie-produktionsreinigung': ['maschinenreinigung', 'sonderreinigung-stillstandsservice', 'unterhaltsreinigung'],
  maschinenreinigung: ['industrie-produktionsreinigung', 'sonderreinigung-stillstandsservice', 'unterhaltsreinigung'],
  'glas-fassadenreinigung': ['unterhaltsreinigung', 'baureinigung', 'winterdienst-hausmeisterservice'],
  baureinigung: ['glas-fassadenreinigung', 'sonderreinigung-stillstandsservice', 'unterhaltsreinigung'],
  'medizintechnik-reinigung': ['unterhaltsreinigung', 'industrie-produktionsreinigung', 'glas-fassadenreinigung'],
  'sonderreinigung-stillstandsservice': ['teppichreinigung', 'unterhaltsreinigung', 'kuechenabluftreinigung-vdi-2052'],
  teppichreinigung: ['sonderreinigung-stillstandsservice', 'unterhaltsreinigung', 'glas-fassadenreinigung'],
  'winterdienst-hausmeisterservice': ['unterhaltsreinigung', 'glas-fassadenreinigung', 'sonderreinigung-stillstandsservice'],
  'kuechenabluftreinigung-vdi-2052': ['sonderreinigung-stillstandsservice', 'unterhaltsreinigung', 'teppichreinigung'],
};

/** Gemeinsames Layout für alle Leistungs-Detailseiten. */
export default function ServicePage({ service }: { service: ServiceData }) {
  const related = RELATED_BY_SLUG[service.slug].map(getService);
  const articles = (FACHWISSEN_BY_SLUG[service.slug] ?? []).map((slug) => ({
    title: EDITORIAL_ARTICLES[slug].listingTitle,
    to: getEditorialArticlePath(slug),
  }));

  const planning = SERVICE_PLANNING[service.slug];
  const faqs = [...service.faqs, ...planning.faqs];

  const offerUrl = `/angebot?service=${encodeURIComponent(service.slug)}`;
  const serviceUrl = `${SITE.url}/leistungen/${service.slug}`;
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    url: serviceUrl,
    name: service.name,
    serviceType: service.name,
    provider: ORG_REF,
    areaServed: AREA_SERVED,
    description: service.seoDescription,
  };

  return (
    <div>
      <SEO
        title={service.seoTitle}
        description={service.seoDescription}
        keywords={service.keywords}
        schema={[faqSchemaFrom(faqs), serviceSchema]}
      />

      <PageHero
        eyebrow={service.tag}
        title={service.heroTitle}
        lead={service.heroLead}
        image={service.image}
        // Fotos zeigen AHAD-Mitarbeitende, nicht immer genau diese Leistung: daher rein schmückend.
        imageAlt=""
        crumbs={[{ label: 'Leistungen', href: '/leistungen' }, { label: service.name }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: offerUrl }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      {/* Express-Banner: Telefon zuerst — für kurzfristige/dringende Einsätze */}
      {service.expressBanner && (
        <section className="bg-accent text-white">
          <div className="container-page py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-semibold text-body-sm">
              Kurzfristiger oder dringender Einsatz? Rufen Sie uns direkt an.
            </p>
            <a
              href={SITE.phoneHref}
              className={buttonClasses('white', 'md', 'flex-shrink-0')}
            >
              <Phone size={16} aria-hidden="true" />
              {SITE.phone}
            </a>
          </div>
        </section>
      )}

      {/* Versprechen-Leiste — nur, wenn das Claim-Register Servicelevel freigibt
          (sonst bliebe ein leerer weißer Streifen mit Trennlinie). */}
      {PROMISES.length > 0 && (
        <section className="bg-white border-b border-line">
          <ul className={`container-page grid grid-cols-1 divide-y sm:divide-y-0 sm:divide-x divide-line ${PROMISES.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
            {PROMISES.map((promise) => (
              <li key={promise.label} className="py-4 sm:py-6 sm:px-5 lg:px-8 sm:first:pl-0">
                <span className="block font-accent text-xl lg:text-2xl font-semibold text-navy tabular-nums">{promise.value}</span>
                <span className="block mt-1 text-body-sm text-slate leading-snug">{promise.label}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Schwerpunkte: drei Spalten mit Haarlinie, ohne Karten und Icons */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="Schwerpunkte" title={`${service.name}: So arbeiten wir`} className="mb-12" />
          <RuleColumns items={service.highlights.map(({ title, text }) => ({ title, text }))} />
        </div>
      </section>

      {/* Leistungsumfang */}
      <section className="section-y bg-paper border-y border-line">
        <div className="container-page grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 items-start">
          <div>
            <SectionHeading eyebrow="Leistungsumfang" title={service.scopeTitle} lead={service.scopeIntro} />
            <ul className="mt-9 border-t border-navy">
              {service.scope.map((item) => (
                <li key={item} className="py-3 border-b border-line text-navy font-medium">
                  {item}
                </li>
              ))}
            </ul>
            {service.detailLinks && (
              <p className="mt-6 text-body-sm text-slate">
                Mehr dazu:{' '}
                {service.detailLinks.map((link, i) => (
                  <span key={link.to}>
                    {i > 0 && ', '}
                    <Link to={link.to} className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dark">
                      {link.label}
                    </Link>
                  </span>
                ))}
              </p>
            )}
            <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
              <ButtonLink to={offerUrl} arrow>
                Kostenlose Besichtigung anfragen
              </ButtonLink>
              <ButtonLink to="/ahad-system" variant="outline">
                So sichern wir Qualität
              </ButtonLink>
            </div>
          </div>

          <figure>
            <SmartImage
              src={service.detailImage}
              alt="AHAD Cleaning im Einsatz"
              sizes="(min-width:1024px) 50vw, 100vw"
              className="aspect-[4/3]"
            />
            <figcaption className="mt-4 border-l-2 border-accent pl-4 text-body-sm text-slate leading-relaxed">
              <span className="font-semibold text-navy">Feste Objektleitung.</span> Eine feste Ansprechperson, die Ihr
              Objekt kennt und für die Ausführung verantwortlich ist.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Vor dem Angebot: Abgrenzung zu anderen Leistungen und Angaben des Kunden */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Vor dem Angebot"
            title="Was extra vereinbart wird und was wir von Ihnen brauchen"
            className="mb-10 max-w-3xl"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
            <div>
              <h3 className="pb-4 border-b border-navy font-semibold text-navy">Gesondert vereinbart</h3>
              <ul>
                {planning.separate.map((item) => (
                  <li key={item.title} className="py-3.5 border-b border-line">
                    {item.to ? (
                      <Link to={item.to} className="inline-block py-1 -my-1 font-medium text-accent underline underline-offset-4 hover:text-accent-dark">
                        {item.title}
                      </Link>
                    ) : (
                      <span className="font-medium text-navy">{item.title}</span>
                    )}
                    <span className="block mt-1 text-body-sm text-slate leading-relaxed">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="pb-4 border-b border-navy font-semibold text-navy">Das brauchen wir von Ihnen</h3>
              <ul>
                {planning.needs.map((need) => (
                  <li key={need} className="py-3.5 border-b border-line font-medium text-navy">
                    {need}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-body-sm text-slate leading-relaxed">
                Für die erste Anfrage reichen grobe Angaben. Den Rest klären wir bei der kostenlosen Besichtigung.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CustomerProof />

      {/* FAQ */}
      <section className="section-y bg-white border-t border-line">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Häufige Fragen" title={`Fragen und Antworten: ${service.name}`} narrowColumn />
            <a href={SITE.phoneHref} className="text-link mt-7">
              <Phone size={17} className="flex-shrink-0" aria-hidden="true" />
              {/* Die Nummer bleibt zusammen; umbrochen wird höchstens davor. */}
              <span>
                Direkt fragen: <span className="whitespace-nowrap">{SITE.phone}</span>
              </span>
            </a>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Verwandte Leistungen */}
      <section className="section-y bg-white border-t border-line">
        <div className="container-page">
          <div className="flex items-end justify-between gap-6 mb-10">
            <h2 className="display-md text-navy">Verwandte Leistungen</h2>
            <Link to="/leistungen" className="text-link hidden sm:inline-flex flex-shrink-0">
              Alle Leistungen <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-10">
            {related.map((rel) => (
              <Link key={rel.slug} to={rel.path} className="group block">
                <SmartImage src={rel.image} alt="" sizes="(min-width:640px) 33vw, 100vw" className="aspect-[3/2]" />
                <h3 className="mt-4 flex items-center justify-between gap-3 text-lg font-bold text-navy group-hover:text-accent transition-colors">
                  {rel.name}
                  <ArrowRight size={17} className="flex-shrink-0" aria-hidden="true" />
                </h3>
              </Link>
            ))}
          </div>
          <Link to="/leistungen" className="text-link mt-8 sm:hidden">
            Alle Leistungen <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Passende Fachwissen-Artikel — interne Verlinkung Leistung -> Wissensbereich */}
      {articles.length > 0 && (
        <section className="section-y-sm bg-paper border-t border-line">
          <div className="container-page">
            <LinkList
              heading="Fachbeiträge zum Thema"
              cols={2}
              items={articles.map((article) => ({ to: article.to, title: article.title }))}
            />
          </div>
        </section>
      )}

      <CTABand title={service.ctaTitle} lead={service.ctaLead} ctaTo={offerUrl} />
    </div>
  );
}
