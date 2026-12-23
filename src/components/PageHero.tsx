import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ButtonLink from '@/components/ui/Button';
import HeadlineText from '@/components/ui/HeadlineText';
import { SITE } from '@/lib/site';
import { heroFocusFor, intrinsicSizeFor, srcSetFor } from '@/lib/images';
import { jsonLd } from '@/lib/jsonld';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Ab lg füllt das Foto 42 % der Seite, ist dort aber höher als breit. Querformate werden
 * dafür deutlich größer gebraucht als ihre sichtbare Breite, sonst wirken sie unscharf.
 */
const HERO_SIZES = '(min-width: 1024px) 75vw, 100vw';

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  image?: string;
  imageAlt?: string;
  /** Gruppenfoto: steht bis xl in voller Breite unter dem Text, damit niemand abgeschnitten wird. */
  imageWide?: boolean;
  crumbs?: Crumb[];
  cta?: { label: string; to: string };
  secondaryCta?: { label: string; to?: string; href?: string; onClick?: (e: React.MouseEvent) => void };
  children?: ReactNode;
  compact?: boolean;
  titleSize?: 'xl' | 'lg';
}

/**
 * Gemeinsamer Seitenkopf aller Unterseiten: Brotkrumen, Rubrikzeile,
 * Überschrift, Einleitung und die Wege zur Anfrage — auf Weiß.
 *
 * Mit Bild ist der Kopf zweispaltig: Text links, das Foto rechts in voller
 * Farbe bis an den Seitenrand (auf kleinen Bildschirmen darunter). Auf dem
 * Foto steht kein Text und keine Überlagerung. pt-16 = Höhe der Kopfzeile.
 */
export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt = '',
  imageWide = false,
  crumbs,
  cta,
  secondaryCta,
  children,
  compact = false,
  titleSize = 'xl',
}: PageHeroProps) {
  const { pathname } = useLocation();

  // BreadcrumbList-Schema aus den sichtbaren Brotkrumen — stärkt
  // Suchergebnis-Darstellung (Sitelinks) und Kontext für LLM-Crawler.
  const breadcrumbSchema =
    crumbs && crumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Start', item: `${SITE.url}/` },
            ...crumbs.map((crumb, i) => ({
              '@type': 'ListItem',
              position: i + 2,
              name: crumb.label,
              item: `${SITE.url}${crumb.href ?? pathname}`,
            })),
          ],
        }
      : null;

  const text = (
    <div
      className={cn(
        'w-full px-4 sm:px-8',
        image ? 'lg:max-w-[calc(40rem+8.333vw)] lg:pr-14' : 'max-w-7xl mx-auto',
        compact ? 'py-9 sm:section-y-sm' : 'py-10 sm:section-y-sm'
      )}
    >
      {crumbs && crumbs.length > 0 && (
        <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-x-2 text-caption text-slate mb-3">
          {/* py-3: Trefferfläche 44 px hoch, ohne die Zeile optisch zu vergrößern */}
          <Link to="/" className="py-3 hover:text-accent transition-colors">
            Start
          </Link>
          {crumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-navy/30">
                /
              </span>
              {crumb.href ? (
                <Link to={crumb.href} className="py-3 hover:text-accent transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-navy">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}

      <div className={image ? undefined : 'max-w-[52rem]'}>
        {eyebrow && <p className="eyebrow text-accent mb-3">{eyebrow}</p>}
        <h1 className={cn(titleSize === 'lg' ? 'display-lg' : 'display-xl page-title', 'text-navy')}>
          {typeof title === 'string' ? <HeadlineText text={title} /> : title}
        </h1>
        {lead && <p className="mt-5 sm:mt-6 text-lead sm:text-xl text-slate leading-relaxed max-w-2xl">{lead}</p>}

        {(cta || secondaryCta) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-8">
            {cta && (
              <ButtonLink to={cta.to} size="lg" arrow className="w-full sm:w-auto">
                {cta.label}
              </ButtonLink>
            )}
            {secondaryCta && (
              <ButtonLink
                to={secondaryCta.to}
                href={secondaryCta.href ?? (secondaryCta.to ? undefined : SITE.phoneHref)}
                onClick={secondaryCta.onClick}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                {secondaryCta.label}
              </ButtonLink>
            )}
          </div>
        )}
      </div>

      {children}
    </div>
  );

  return (
    <section className="bg-white border-b border-line pt-16">
      {breadcrumbSchema && (
        <Helmet>
          <script type="application/ld+json">{jsonLd(breadcrumbSchema)}</script>
        </Helmet>
      )}
      {/* LCP: Titelbild schon im <head> anstoßen, bevor der Parser das <img> erreicht
          und bevor das Skript die Seite übernimmt. */}
      {image && (
        <Helmet>
          <link rel="preload" as="image" href={image} imageSrcSet={srcSetFor(image)} imageSizes={HERO_SIZES} />
        </Helmet>
      )}

      {image ? (
        <div
          className={cn(
            'grid grid-cols-1',
            imageWide ? 'xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]',
          )}
        >
          <div className={cn('flex', imageWide ? 'xl:justify-end' : 'lg:justify-end')}>{text}</div>
          <div
            className={cn(
              'relative aspect-[3/2] bg-navy/5',
              imageWide ? 'lg:aspect-[2/1] xl:aspect-auto' : 'lg:aspect-auto',
            )}
          >
            <img
              src={image}
              srcSet={srcSetFor(image)}
              sizes={HERO_SIZES}
              alt={imageAlt}
              {...intrinsicSizeFor(image)}
              className={cn('absolute inset-0 w-full h-full object-cover', heroFocusFor(image))}
              loading="eager"
              // LCP-Kandidat jeder Unterseite – React 18 reicht nur lowercase `fetchpriority` durch
              {...{ fetchpriority: 'high' }}
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      ) : (
        text
      )}
    </section>
  );
}
