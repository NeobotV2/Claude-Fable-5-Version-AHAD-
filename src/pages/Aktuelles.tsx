import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CTABand from '@/components/CTABand';
import PressReports from '@/components/PressReports';
import { SITE } from '@/lib/site';
import { NEWS_BY_DATE, PRESS_REPORTS, newsUrl } from '@/data/news';
import { formatDate } from '@/lib/dates';

/**
 * Übersicht der Unternehmensmeldungen. Als CollectionPage ausgezeichnet, die
 * einzelnen Meldungen tragen ihr eigenes NewsArticle-Markup.
 */
const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE.url}/aktuelles#collection`,
  url: `${SITE.url}/aktuelles`,
  name: 'Aktuelles von AHAD Cleaning',
  inLanguage: 'de-DE',
  isPartOf: { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name },
  hasPart: NEWS_BY_DATE.map((item) => ({
    '@type': 'NewsArticle',
    headline: item.headline,
    datePublished: item.datePublished,
    url: newsUrl(item),
  })),
};

export default function Aktuelles() {
  return (
    <div>
      <SEO
        title="Aktuelles aus der Gebäudereinigung | AHAD Cleaning"
        description="Unternehmensmeldungen der AHAD Cleaning Company GmbH aus Villingen-Schwenningen zu Übernahmen, Standorten und der Entwicklung des Unternehmens."
        keywords="AHAD Cleaning Neuigkeiten, Gebäudereinigung Villingen-Schwenningen aktuell, Unternehmensmeldung"
        schema={SCHEMA}
      />

      <PageHero compact title="Meldungen aus dem Unternehmen." crumbs={[{ label: 'Aktuelles' }]} />

      <section className="bg-white pt-6 pb-section lg:pb-section-lg">
        <div className="container-page grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-12">
          <ul className="border-t border-navy lg:col-span-7">
            {NEWS_BY_DATE.map((item) => (
              <li key={item.slug} className="border-b border-line">
                <Link to={`/aktuelles/${item.slug}`} className="group block py-6">
                  <time dateTime={item.datePublished} className="text-body-sm text-slate">
                    {formatDate(item.datePublished)}
                  </time>
                  <h2 className="mt-1 flex items-start justify-between gap-4 text-xl font-bold leading-snug text-navy transition-colors group-hover:text-accent sm:text-2xl">
                    {item.headline}
                    <ArrowRight size={20} className="mt-1 flex-shrink-0 text-accent" aria-hidden="true" />
                  </h2>
                  <p className="mt-2 leading-relaxed text-slate">{item.summary}</p>
                </Link>
              </li>
            ))}
          </ul>

          {PRESS_REPORTS.length > 0 && (
            <div className="lg:col-span-5">
              <h2 className="mb-4 text-xl font-bold text-navy">In der Presse</h2>
              <PressReports reports={PRESS_REPORTS} />
            </div>
          )}
        </div>
      </section>

      <CTABand title="Sprechen wir über Ihr Objekt" />
    </div>
  );
}
