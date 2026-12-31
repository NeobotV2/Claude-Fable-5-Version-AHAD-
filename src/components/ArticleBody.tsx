import type { ReactNode } from 'react';
import ArticleMeta from '@/components/ArticleMeta';
import type { EditorialArticleSlug } from '@/data/editorial';

/**
 * Text eines Leitfadens im Raster der übrigen Seiten: links Stand und Inhalt (bleiben
 * beim Lesen stehen), rechts der Text. Häufige Fragen und Quellen darunter nutzen
 * dieselben Spalten, alles beginnt also an denselben Kanten.
 */
export default function ArticleBody({ slug, children }: { slug: EditorialArticleSlug; children: ReactNode }) {
  return (
    <section className="bg-white pt-6 pb-section lg:pt-section-sm-lg lg:pb-section-lg">
      <div className="container-page grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-12">
        <ArticleMeta slug={slug} className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start" />
        <div className="text-page min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
