import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import FactList from '@/components/ui/FactList';
import SectionHeading from '@/components/ui/SectionHeading';
import LinkList from '@/components/ui/LinkList';
import RuleColumns from '@/components/ui/RuleColumns';
import { faqSchemaFrom } from '@/components/ui/Accordion';
import FaqSection from '@/components/FaqSection';
import CustomerProof from '@/components/CustomerProof';
import CTABand from '@/components/CTABand';
import { BRANCHEN, type BrancheData } from '@/data/branchen';
import { BRANCHEN_ABLAUF } from '@/data/branchen-ablauf';
import { getService } from '@/data/services';
import { SITE, ORG_REF, AREA_SERVED } from '@/lib/site';

/** Gemeinsames Layout für alle Branchen-Seiten: Problem → Lösung → Ablauf → Leistungen. */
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
        title={branche.heroTitle}
        lead={branche.heroLead}
        image={branche.image}
        crumbs={[{ label: 'Branchen', href: '/branchen' }, { label: branche.name }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: offerUrl }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      {/* Ausgangslage: drei Probleme als Spalten */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading title="Häufige Probleme" className="mb-8" />
          <RuleColumns items={branche.pains.map(({ title, text }) => ({ title, text }))} />
        </div>
      </section>

      {/* Unser Vorgehen */}
      <section className="section-y bg-navy text-white">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10">
          <div className="lg:col-span-5">
            <h2 className="display-md text-white">So lösen wir das</h2>
            <Link to="/ahad-system" className="text-link-light mt-5">
              So arbeiten wir: das AHAD System
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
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
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-12">
          <div className="lg:col-span-5">
            <h2 className="display-md text-navy mb-6">So starten wir</h2>
            <ol className="border-t border-navy">
              {ablauf.steps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr] py-4 border-b border-line">
                  <span className="font-semibold text-accent" aria-hidden="true">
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
            <h2 className="display-md text-navy mb-6">Was wie oft gereinigt wird</h2>
            <FactList
              items={ablauf.rhythm.map((row) => ({
                // Leistungen aus „Passende Leistungen“ direkt darunter nicht zweimal verlinken.
                label: row.to && !branche.services.some((slug) => row.to === `/leistungen/${slug}`) ? (
                  <Link to={row.to} className="inline-link -my-2.5 inline-block py-2.5">
                    {row.area}
                  </Link>
                ) : (
                  row.area
                ),
                text: row.text,
              }))}
            />
            <p className="mt-5 text-body-sm text-slate leading-relaxed">
              Verbindlich ist der Plan für Ihr Objekt. Wie er entsteht, lesen Sie im Leitfaden{' '}
              <Link
                to="/fachwissen/unterhaltsreinigung-unternehmen-reinigungsintervalle"
                className="inline-link"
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
          <LinkList
            heading="Passende Leistungen"
            headingAs="h2"
            cols={3}
            items={branche.services.map(getService).map((service) => ({ to: service.path, title: service.name, sub: service.short }))}
          />
        </div>
      </section>

      <CustomerProof />

      <FaqSection items={branche.faqs} />

      {/* Weitere Branchen */}
      <section className="section-y-sm border-t border-line bg-white">
        <div className="container-page">
          <LinkList
            heading="Weitere Branchen"
            headingAs="h2"
            cols={2}
            items={others.map((other) => ({ to: other.path, title: other.name, sub: other.claim }))}
          />
        </div>
      </section>

      <CTABand
        ctaTo={offerUrl}
        title={`Reinigung für ${branche.name} anfragen`}
      />
    </div>
  );
}
