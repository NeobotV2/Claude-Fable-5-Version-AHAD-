import { EDITORIAL_ARTICLES, type EditorialArticle, type EditorialArticleSlug } from '@/data/editorial';
import { formatDate } from '@/lib/dates';

/**
 * Datierte Änderungen eines Beitrags mit laufendem Stand, neueste zuerst.
 * Wiederkehrende Leser sehen so auf einen Blick, was seit ihrem letzten Besuch neu ist.
 */
export default function ArticleChangeLog({ slug }: { slug: EditorialArticleSlug }) {
  const article: EditorialArticle = EDITORIAL_ARTICLES[slug];
  const changes = article.changeLog;
  if (!changes?.length) return null;

  return (
    <section aria-labelledby={`${slug}-aenderungen`} className="border-t border-navy">
      <h2 id={`${slug}-aenderungen`} className="pt-4 pb-1 text-base font-bold text-navy">
        Letzte Änderungen
      </h2>
      <ol>
        {changes.map((change) => (
          <li
            key={change.date}
            className="grid gap-x-6 gap-y-1 border-b border-line py-3 text-body-sm leading-relaxed sm:grid-cols-[10.5rem_1fr]"
          >
            <time dateTime={change.date} className="font-semibold text-navy tabular-nums">
              {formatDate(change.date)}
            </time>
            <p className="text-slate">
              {change.text}
              {change.sectionId && (
                <>
                  {' '}
                  <a href={`#${change.sectionId}`} className="inline-link whitespace-nowrap">
                    Zum Abschnitt
                  </a>
                </>
              )}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
