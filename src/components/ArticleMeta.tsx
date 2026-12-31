import {
  EDITORIAL_ARTICLES,
  EDITORIAL_SECTIONS,
  reviewerFor,
  type EditorialArticle,
  type EditorialArticleSlug,
} from '@/data/editorial';
import { formatDate } from '@/lib/dates';
import { cn } from '@/lib/utils';

interface ArticleMetaProps {
  slug: EditorialArticleSlug;
  className?: string;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .filter((_, index, all) => index === 0 || index === all.length - 1)
    .join('');

/** Stand und Inhalt eines Leitfadens: ab lg neben dem Text, darunter als kurze Zeilen davor. */
export default function ArticleMeta({ slug, className }: ArticleMetaProps) {
  const article: EditorialArticle = EDITORIAL_ARTICLES[slug];
  const reviewer = reviewerFor(article);
  // Bei Leitfäden zu Pflichten und Verträgen gehört der Hinweis an den Anfang, nicht nur zu den Quellen.
  const legalTopic = article.format === 'Leitfaden' && /keine Rechtsberatung/i.test(article.orientationNote);

  return (
    <div className={cn('text-body-sm text-slate', className)}>
      <p>
        Fachredaktion AHAD Cleaning, {article.dateModified === article.datePublished ? 'veröffentlicht' : 'aktualisiert'} am{' '}
        <time dateTime={article.dateModified} className="whitespace-nowrap">
          {formatDate(article.dateModified)}
        </time>
        {legalTopic && '. Keine Rechtsberatung.'}
      </p>

      {reviewer && (
        <div className="mt-4 flex items-center gap-4">
          {reviewer.photo ? (
            <img
              src={reviewer.photo}
              alt={reviewer.name}
              width={64}
              height={64}
              className="h-16 w-16 flex-shrink-0 rounded-full object-cover"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <span
              className="grid h-16 w-16 flex-shrink-0 place-items-center rounded-full bg-navy text-lg font-bold text-white"
              aria-hidden="true"
            >
              {initials(reviewer.name)}
            </span>
          )}
          <p>
            Fachlich geprüft von
            <strong className="block text-base text-navy">{reviewer.name}</strong>
            {reviewer.degree && <span className="block">{reviewer.degree}</span>}
            <span className="block">
              {reviewer.role} ·{' '}
              <span className="whitespace-nowrap">
                geprüft am{' '}
                <time dateTime={reviewer.verifiedAt.slice(0, 10)}>{formatDate(reviewer.verifiedAt.slice(0, 10))}</time>
              </span>
            </span>
          </p>
        </div>
      )}

      <nav aria-label="Inhaltsübersicht" className="mt-4 border-y border-line lg:border-y-0 lg:border-t lg:border-navy print:hidden">
        <ol className="flex flex-wrap gap-x-6 lg:block">
          {EDITORIAL_SECTIONS[slug].map((section) => (
            <li key={section.id} className="lg:border-b lg:border-line">
              <a
                href={`#${section.id}`}
                className="flex min-h-11 items-center py-2 font-semibold text-accent transition-colors hover:text-accent-dark hover:underline underline-offset-4 lg:text-navy lg:hover:text-accent lg:hover:no-underline"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
