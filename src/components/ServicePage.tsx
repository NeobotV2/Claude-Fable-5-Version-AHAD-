import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import SmartImage from '@/components/ui/SmartImage';
import LinkList from '@/components/ui/LinkList';
import { faqSchemaFrom } from '@/components/ui/Accordion';
import FaqSection from '@/components/FaqSection';
import CustomerProof from '@/components/CustomerProof';
import CTABand from '@/components/CTABand';
import { getService, type ServiceData } from '@/data/services';
import { SERVICE_PLANNING } from '@/data/service-planning';
import {
  EDITORIAL_ARTICLES,
  getEditorialArticlePath,
  type EditorialArticleSlug,
} from '@/data/editorial';
import { heroFocusFor } from '@/lib/images';
import { PROMISES, SITE, ORG_REF, AREA_SERVED } from '@/lib/site';
import { cn } from '@/lib/utils';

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
    'unterhaltsreinigung-unternehmen-reinigungsintervalle',
    'leistungsverzeichnis-gebaeudereinigung-erstellen',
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

/** Was auch in Frage kommt. Leistungen, die weiter oben unter „Nicht automatisch enthalten“ verlinkt sind, stehen hier nicht noch einmal. */
const RELATED_BY_SLUG: Record<string, readonly [string, string, string]> = {
  unterhaltsreinigung: ['teppichreinigung', 'baureinigung', 'kuechenabluftreinigung-vdi-2052'],
  'industrie-produktionsreinigung': ['medizintechnik-reinigung', 'glas-fassadenreinigung', 'winterdienst-hausmeisterservice'],
  maschinenreinigung: ['sonderreinigung-stillstandsservice', 'unterhaltsreinigung', 'medizintechnik-reinigung'],
  'glas-fassadenreinigung': ['sonderreinigung-stillstandsservice', 'teppichreinigung', 'winterdienst-hausmeisterservice'],
  baureinigung: ['teppichreinigung', 'industrie-produktionsreinigung', 'winterdienst-hausmeisterservice'],
  'medizintechnik-reinigung': ['maschinenreinigung', 'sonderreinigung-stillstandsservice', 'winterdienst-hausmeisterservice'],
  'sonderreinigung-stillstandsservice': ['teppichreinigung', 'industrie-produktionsreinigung', 'baureinigung'],
  teppichreinigung: ['glas-fassadenreinigung', 'winterdienst-hausmeisterservice', 'kuechenabluftreinigung-vdi-2052'],
  'winterdienst-hausmeisterservice': ['unterhaltsreinigung', 'glas-fassadenreinigung', 'sonderreinigung-stillstandsservice'],
  'kuechenabluftreinigung-vdi-2052': ['sonderreinigung-stillstandsservice', 'unterhaltsreinigung', 'teppichreinigung'],
};

/** Gemeinsames Layout für alle Leistungs-Detailseiten. */
export default function ServicePage({ service }: { service: ServiceData }) {
  const articles = (FACHWISSEN_BY_SLUG[service.slug] ?? []).map((slug) => ({
    title: EDITORIAL_ARTICLES[slug].listingTitle,
    to: getEditorialArticlePath(slug),
  }));

  const planning = SERVICE_PLANNING[service.slug];
  // Preis und Ablauf zuerst: danach fragen Kunden am häufigsten.
  const faqs = [...planning.faqs, ...service.faqs];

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

  const scopeHeading = <SectionHeading title={service.scopeTitle} lead={service.scopeIntro} />;
  const scopeList = (
    <>
      <ul className="border-t border-navy">
        {service.scope.map((item) => (
          <li key={item} className="border-b border-line py-3 text-navy">
            {item}
          </li>
        ))}
      </ul>
      <Link to="/ahad-system" className="text-link mt-6">
        So arbeiten wir: das AHAD System
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </>
  );

  return (
    <div>
      <SEO
        title={service.seoTitle}
        description={service.seoDescription}
        keywords={service.keywords}
        schema={[faqSchemaFrom(faqs), serviceSchema]}
      />

      <PageHero
        title={service.heroTitle}
        lead={service.heroLead}
        image={service.image}
        crumbs={[{ label: 'Leistungen', href: '/leistungen' }, { label: service.name }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: offerUrl }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      >
        {service.urgentCall && (
          <p className="mt-4 text-body-sm text-slate">Kurzfristiger oder dringender Einsatz? Rufen Sie uns direkt an.</p>
        )}
      </PageHero>

      {/* Zusagen — nur, wenn das Claim-Register Servicelevel freigibt. */}
      {PROMISES.length > 0 && (
        <section className="border-b border-line bg-white" aria-label="Unsere Zusagen">
          <ul className="container-page grid gap-x-10 gap-y-3 py-6 sm:grid-cols-3">
            {PROMISES.map((promise) => (
              <li key={promise.label} className="text-body-sm leading-snug text-slate">
                <span className="block text-base font-semibold text-navy">{promise.value}</span>
                {promise.label}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Leistungsumfang */}
      <section className="section-y bg-white">
        <div className="container-page grid grid-cols-1 items-start gap-x-14 gap-y-6 lg:grid-cols-12">
          {service.detailImage ? (
            <>
              <div className="lg:col-span-7">
                <div className="mb-6">{scopeHeading}</div>
                {scopeList}
              </div>
              {/* Schmückend: Das Foto zeigt AHAD-Mitarbeitende, der Inhalt steht in der Liste daneben.
                  h-0 mit min-h-full: Die Liste bestimmt die Höhe, auch bei Fotos im Hochformat. */}
              <SmartImage
                src={service.detailImage}
                alt=""
                // Höher als breit: Gebraucht wird das Querformat größer als die sichtbare Breite.
                sizes="(min-width:1280px) 50vw, (min-width:1024px) 85vw, 100vw"
                imgClassName={heroFocusFor(service.detailImage)}
                className="mt-4 aspect-[3/2] lg:col-span-5 lg:mt-0 lg:h-0 lg:min-h-full lg:aspect-auto"
              />
            </>
          ) : (
            <>
              <div className="lg:col-span-4">{scopeHeading}</div>
              <div className="lg:col-span-8">{scopeList}</div>
            </>
          )}
        </div>
      </section>

      {/* Abgrenzung zu anderen Leistungen und Angaben des Kunden */}
      <section className="section-y border-t border-line bg-paper">
        <div className="container-page grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="display-md text-navy">Nicht automatisch enthalten</h2>
            <ul className="mt-6 border-t border-navy">
              {planning.separate.map((item) => (
                <li key={item.title} className="border-b border-line py-3.5">
                  {item.to ? (
                    <Link to={item.to} className="inline-link -my-2.5 inline-block py-2.5">
                      {item.title}
                    </Link>
                  ) : (
                    <span className="font-semibold text-navy">{item.title}</span>
                  )}
                  <span className="mt-1 block text-body-sm leading-relaxed text-slate">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display-md text-navy">Das brauchen wir von Ihnen</h2>
            <ul className="mt-6 border-t border-navy">
              {planning.needs.map((need) => (
                <li key={need} className="border-b border-line py-3.5 text-navy">
                  {need}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-body-sm leading-relaxed text-slate">
              Für die erste Anfrage reichen grobe Angaben. Den Rest klären wir vor Ort.
            </p>
          </div>
        </div>
      </section>

      <CustomerProof />

      <FaqSection items={faqs} />

      {/* Weiter: verwandte Leistungen und passende Leitfäden */}
      <section className="section-y-sm border-t border-line bg-white">
        <div className={cn('container-page grid grid-cols-1 gap-x-14 gap-y-12', articles.length > 0 && 'lg:grid-cols-2')}>
          <div>
            <LinkList
              heading="Weitere Leistungen"
              headingAs="h2"
              items={RELATED_BY_SLUG[service.slug].map(getService).map((rel) => ({ to: rel.path, title: rel.name, sub: rel.short }))}
            />
            <Link to="/leistungen" className="text-link mt-6">
              Alle Leistungen
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {articles.length > 0 && <LinkList heading="Passende Leitfäden" headingAs="h2" items={articles} />}
        </div>
      </section>

      <CTABand title={service.ctaTitle} lead={service.ctaLead} ctaTo={offerUrl} />
    </div>
  );
}
