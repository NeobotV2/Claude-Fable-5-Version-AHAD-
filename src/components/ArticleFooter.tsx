import { ExternalLink } from 'lucide-react';
import HeadlineText from '@/components/ui/HeadlineText';
import LinkList from '@/components/ui/LinkList';
import SectionHeading from '@/components/ui/SectionHeading';
import { EDITORIAL_ARTICLES, getEditorialArticlePath, type EditorialArticleSlug } from '@/data/editorial';
import { formatDate } from '@/lib/dates';

/** Nach dem Text: zuerst die passenden Leitfäden, dann Einordnung und Quellen. */
export default function ArticleFooter({ slug }: { slug: EditorialArticleSlug }) {
  const article = EDITORIAL_ARTICLES[slug];
  // Meist tragen alle Quellen dasselbe Prüfdatum. Dann steht es einmal da, nicht an jeder.
  const checkedDays = new Set(article.sources.map((source) => source.checkedAt));
  const checkedOnce = checkedDays.size === 1 ? article.sources[0].checkedAt : null;

  return (
    <>
      <section className="section-y-sm border-t border-line bg-white print:hidden">
        <nav aria-labelledby={`${slug}-weiterlesen`} className="container-page grid grid-cols-1 gap-x-14 gap-y-6 lg:grid-cols-12">
          <SectionHeading id={`${slug}-weiterlesen`} title="Weiterlesen" className="lg:col-span-4" />
          <LinkList
            className="lg:col-span-8"
            items={article.related.map((relatedSlug) => ({
              to: getEditorialArticlePath(relatedSlug),
              title: EDITORIAL_ARTICLES[relatedSlug].listingTitle,
            }))}
          />
        </nav>
      </section>

      <section aria-labelledby={`${slug}-quellen`} className="section-y-sm border-t border-line bg-white">
        <div className="container-page grid grid-cols-1 gap-x-14 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id={`${slug}-quellen`} className="display-md text-navy">
              Quellen &amp; Prüfstand
            </h2>
            <p className="mt-3 text-body-sm leading-relaxed text-slate">
              {article.orientationNote}
              {checkedOnce && ` Quellen geprüft am ${formatDate(checkedOnce)}.`} Für Ihren Auftrag gelten Gesetze, Normen
              und Richtlinien in der jeweils aktuellen Fassung.
            </p>
          </div>
          <ul className="border-t border-navy lg:col-span-8">
            {article.sources.map((source) => (
              <li key={source.url} className="border-b border-line">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 py-3 text-body-sm"
                >
                  <span className="min-w-0">
                    <span className="font-semibold leading-snug text-navy transition-colors group-hover:text-accent">
                      <HeadlineText text={source.title} />
                    </span>
                    <span className="mt-0.5 block text-caption text-slate">
                      {source.publisher}
                      {!checkedOnce && ` · geprüft am ${formatDate(source.checkedAt)}`}
                    </span>
                  </span>
                  <ExternalLink size={16} className="mt-0.5 flex-shrink-0 text-accent" aria-hidden="true" />
                  <span className="sr-only"> (öffnet neuen Tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
