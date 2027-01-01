import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CTABand from '@/components/CTABand';
import LinkList from '@/components/ui/LinkList';
import SectionHeading from '@/components/ui/SectionHeading';
import { formatDate } from '@/lib/dates';
import { SITE } from '@/lib/site';
import {
  EDITORIAL_ARTICLE_LIST,
  EDITORIAL_ARTICLES,
  EDITORIAL_CLUSTERS,
  EDITORIAL_CLUSTER_ORDER,
  getEditorialArticlePath,
  type EditorialArticleSlug,
} from '@/data/editorial';

const rolePaths: Array<{
  title: string;
  focus: string;
  articles: readonly EditorialArticleSlug[];
}> = [
  {
    title: 'Facility Management',
    focus: 'Bedarf, Intervalle und Qualität im Objekt steuern',
    articles: [
      'unterhaltsreinigung-unternehmen-reinigungsintervalle',
      'leistungsverzeichnis-gebaeudereinigung-erstellen',
    ],
  },
  {
    title: 'Einkauf',
    focus: 'Leistungen einheitlich beschreiben und Angebote nachvollziehbar vergleichen',
    articles: ['checkliste-reinigungsangebot', 'was-kostet-gebaeudereinigung-stundensatz-preise'],
  },
  {
    title: 'Geschäftsführung',
    focus: 'Risiken bei Versorgung, Qualität und Recht einordnen',
    articles: [
      'reinigungsfirma-wechseln-checkliste-tipps',
      'iso-9001-iso-14001-gebaeudereinigung-unternehmen',
    ],
  },
];

const knowledgeSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Fachwissen Gebäudereinigung für Auftraggeber',
  description: 'Entscheidungshilfen zu Planung, Vergabe, Anbieterwechsel, Qualität und Compliance.',
  url: `${SITE.url}/fachwissen`,
  inLanguage: 'de-DE',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: EDITORIAL_ARTICLE_LIST.map((article, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: article.listingTitle,
      url: `${SITE.url}${getEditorialArticlePath(article.slug)}`,
    })),
  },
};

export default function Fachwissen() {
  return (
    <div>
      <SEO
        title="Fachwissen Gebäudereinigung für Entscheider | AHAD Cleaning"
        description="Entscheidungshilfen für Facility Management, Einkauf und Geschäftsführung: Kosten planen, Leistungen ausschreiben, Anbieter wechseln und Nachweise prüfen."
        keywords="Fachwissen Gebäudereinigung, Reinigungskosten kalkulieren, Reinigungsangebot vergleichen, Leistungsverzeichnis Reinigung, Anbieterwechsel"
        schema={knowledgeSchema}
      />

      <PageHero
        compact
        title="Gebäudereinigung sicher entscheiden"
        lead="Leitfäden für Facility Management, Einkauf und Geschäftsführung zu Kalkulation, Ausschreibung, Anbieterwechsel und Nachweisen."
        crumbs={[{ label: 'Fachwissen' }]}
      />

      {/* Alle Leitfäden, nach Thema gegliedert: links das Thema, rechts die Beiträge als Liste. */}
      <section aria-labelledby="alle-leitfaeden" className="bg-white pt-4 pb-section lg:pb-section-lg">
        <div className="container-page">
          <h2 id="alle-leitfaeden" className="sr-only">
            Leitfäden nach Thema
          </h2>
          <nav aria-label="Themenpfade" className="flex flex-wrap items-center gap-x-7 border-y border-line">
            {EDITORIAL_CLUSTER_ORDER.map((clusterKey) => (
              <a
                key={clusterKey}
                href={`#${clusterKey}`}
                className="flex min-h-11 items-center text-body-sm font-semibold text-accent underline-offset-4 hover:text-accent-dark hover:underline"
              >
                {EDITORIAL_CLUSTERS[clusterKey].shortTitle}
              </a>
            ))}
          </nav>

          {EDITORIAL_CLUSTER_ORDER.map((clusterKey) => (
            <section
              key={clusterKey}
              id={clusterKey}
              aria-labelledby={`${clusterKey}-titel`}
              className="grid grid-cols-1 gap-x-14 gap-y-5 pt-10 lg:grid-cols-12 lg:pt-12"
            >
              <h3 id={`${clusterKey}-titel`} className="text-xl font-bold leading-snug text-navy lg:col-span-4 lg:text-2xl">
                {EDITORIAL_CLUSTERS[clusterKey].title}
              </h3>
              <LinkList
                large
                itemAs="h4"
                className="lg:col-span-8"
                items={EDITORIAL_ARTICLE_LIST.filter((article) => article.cluster === clusterKey).map((article) => ({
                  to: getEditorialArticlePath(article.slug),
                  title: article.listingTitle,
                  // Ein Datum steht nur dort, wo sich der Stand laufend ändert.
                  sub: article.changeLog
                    ? `${article.decisionQuestion} Aktualisiert am ${formatDate(article.dateModified)}.`
                    : article.decisionQuestion,
                }))}
              />
            </section>
          ))}

          <p className="mt-10 max-w-2xl text-slate leading-relaxed">
            Jeder Leitfaden nennt Quellen, Herausgeber und Prüfdatum. Preise, Intervalle und Fristen sind
            Orientierungswerte und müssen für das Objekt geprüft werden. Ihr Thema fehlt?{' '}
            <Link to="/kontakt?anliegen=praxisfrage" className="inline-link">
              Praxisfrage senden
            </Link>
          </p>
        </div>
      </section>

      {/* Einstieg nach Rolle */}
      <section aria-labelledby="rollen-einstieg" className="section-y bg-paper border-t border-line">
        <div className="container-page">
          <SectionHeading id="rollen-einstieg" title="Empfohlene Einstiege für Ihre Rolle" className="mb-8" />
          <div className="grid gap-x-10 gap-y-10 md:grid-cols-3 md:gap-y-0">
            {rolePaths.map((role, index) => (
              <section
                key={role.title}
                aria-labelledby={`rolle-${index}`}
                // Gemeinsame Zeilen: Die Listen beginnen auch bei verschieden langen Texten auf einer Höhe.
                className="md:row-span-3 md:grid md:grid-rows-subgrid"
              >
                <h3 id={`rolle-${index}`} className="text-xl font-bold text-navy">
                  {role.title}
                </h3>
                <p className="mt-1.5 mb-5 text-slate leading-relaxed">{role.focus}</p>
                <LinkList
                  items={role.articles.map((slug) => ({
                    to: getEditorialArticlePath(slug),
                    title: EDITORIAL_ARTICLES[slug].listingTitle,
                  }))}
                />
              </section>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        lead="Flächen, Nutzung und Qualitätsziel klären wir vor Ort. Danach erhalten Sie unser Angebot."
      />
    </div>
  );
}
