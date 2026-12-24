import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import ButtonLink from '@/components/ui/Button';
import LinkList from '@/components/ui/LinkList';
import RuleColumns from '@/components/ui/RuleColumns';
import Accordion, { faqSchemaFrom } from '@/components/ui/Accordion';
import CustomerProof from '@/components/CustomerProof';
import CTABand from '@/components/CTABand';
import { BRANCHEN, type BrancheData } from '@/data/branchen';
import { BRANCHEN_ABLAUF } from '@/data/branchen-ablauf';
import { SITE, ORG_REF, AREA_SERVED } from '@/lib/site';

/** Gemeinsames Layout für alle Branchen-Seiten: Problem → Lösung → Leistungen. */
export default function IndustryPage({ branche }: { branche: BrancheData }) {
  const others = BRANCHEN.filter((b) => b.slug !== branche.slug);
  const ablauf = BRANCHEN_ABLAUF[branche.slug];

  // Service-Schema je Branche — vorher hatten Branchenseiten nur FAQ-Schema
  // und blieben bei "Reinigung für [Branche]"-Suchen strukturell unsichtbar.
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}${branche.path}#service`,
    url: `${SITE.url}${branche.path}`,
    name: `Gebäudereinigung für ${branche.name}`,
    serviceType: 'Gebäudereinigung',
    audience: { '@type': 'BusinessAudience', name: branche.name },
    provider: ORG_REF,
    areaServed: AREA_SERVED,
    description: branche.seoDescription,
  };

  // Die Objektart ist auf dieser Seite schon klar: Schritt 1 im Formular entfällt.
  const offerUrl = `/angebot?objekt=${branche.slug}`;

  return (
    <div>
      <SEO
        title={branche.seoTitle}
        description={branche.seoDescription}
        keywords={branche.keywords}
        schema={[serviceSchema, faqSchemaFrom(branche.faqs)]}
      />

      <PageHero
        eyebrow={branche.claim}
        title={branche.heroTitle}
        lead={branche.heroLead}
        image={branche.image}
        imageAlt={branche.name}
        crumbs={[{ label: 'Branchen', href: '/branchen' }, { label: branche.name }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: offerUrl }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      {/* Ausgangslage: drei Probleme als nummerierte Spalten */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ausgangslage"
            title="Drei Probleme, die in dieser Branche häufig auftreten."
            className="mb-12 max-w-3xl"
          />
          <RuleColumns ordered items={branche.pains.map(({ title, text }) => ({ title, text }))} />
        </div>
      </section>

      {/* Unser Vorgehen */}
      <section className="section-y bg-navy text-white">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-mint mb-3">Unser Vorgehen</p>
            <h2 className="display-lg text-white">So lösen wir das für {branche.name}</h2>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <ButtonLink to={offerUrl} variant="white" arrow>
                Kostenlose Besichtigung anfragen
              </ButtonLink>
              <Link
                to="/ahad-system"
                className="py-2.5 font-semibold text-white underline decoration-mint decoration-2 underline-offset-4 hover:text-mint"
              >
                Mehr zum AHAD System
              </Link>
            </div>
          </div>
          <ul className="lg:col-span-7 border-t border-white/30">
            {branche.solutions.map((solution) => (
              <li key={solution} className="py-4 border-b border-white/15 text-lg font-medium text-ondark">
                {solution}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ablauf und Rhythmus */}
      <section className="section-y bg-paper border-b border-line">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-14">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent mb-3">Ablauf</p>
            <h2 className="display-md text-navy mb-8">So starten wir</h2>
            <ol className="border-t border-navy">
              {ablauf.steps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr] py-4 border-b border-line">
                  <span className="font-accent font-semibold text-accent" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold text-navy">{step.title}</span>
                    <span className="block mt-1 text-slate leading-relaxed">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent mb-3">Rhythmus</p>
            <h2 className="display-md text-navy mb-8">Was wie oft gereinigt wird</h2>
            <dl className="border-t border-navy">
              {ablauf.rhythm.map((row) => (
                <div key={row.area} className="grid sm:grid-cols-[13rem_1fr] gap-x-8 gap-y-1 py-4 border-b border-line">
                  <dt className="font-semibold text-navy">
                    {row.to ? (
                      <Link to={row.to} className="inline-block py-1 -my-1 text-accent underline underline-offset-4 hover:text-accent-dark">
                        {row.area}
                      </Link>
                    ) : (
                      row.area
                    )}
                  </dt>
                  <dd className="text-slate leading-relaxed">{row.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-body-sm text-slate leading-relaxed">
              Verbindlich ist der Plan für Ihr Objekt. Wie er entsteht, lesen Sie im Beitrag{' '}
              <Link
                to="/fachwissen/unterhaltsreinigung-unternehmen-reinigungsintervalle"
                className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dark"
              >
                Reinigungsintervalle objektbezogen festlegen
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Passende Leistungen */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Passende Leistungen"
            title={`Typische Leistungspakete für ${branche.name}`}
            className="mb-10"
          />
          <LinkList
            large
            cols={3}
            items={branche.services.map((service) => ({ to: service.path, title: service.name }))}
          />
        </div>
      </section>

      <CustomerProof />

      {/* FAQ */}
      <section className="section-y bg-paper border-t border-line">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Häufige Fragen" title="Was Entscheider uns fragen" />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={branche.faqs} />
          </div>
        </div>
      </section>

      {/* Weitere Branchen */}
      <section className="py-10 bg-white border-t border-line">
        <p className="container-page flex flex-wrap items-baseline gap-x-6 gap-y-2 text-body-sm">
          <span className="font-semibold text-navy">Weitere Branchen:</span>
          {others.map((other) => (
            <Link key={other.slug} to={other.path} className="py-2.5 -my-2.5 text-accent font-medium hover:underline underline-offset-4">
              {other.name}
            </Link>
          ))}
        </p>
      </section>

      <CTABand
        ctaTo={offerUrl}
        title={`Reinigung für ${branche.name} anfragen`}
        lead="Beschreiben Sie uns Objekt, Leistungen und Umfang. Den Termin für die Besichtigung stimmen wir persönlich mit Ihnen ab."
      />
    </div>
  );
}
