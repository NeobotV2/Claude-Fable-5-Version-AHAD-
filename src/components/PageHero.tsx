import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone } from 'lucide-react';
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
/** Ab hier steht das Foto neben dem Text statt darunter. */
const PHOTO_BESIDE_TEXT = '(min-width: 1024px)';

interface PageHeroProps {
  /** Nur, wenn die Zeile etwas sagt, das Brotkrumen und Titel nicht sagen (z. B. „Niederlassung · Bodenseeregion“). */
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  image?: string;
  imageAlt?: string;
  /** Gruppenfoto: steht bis xl in voller Breite unter dem Text, damit niemand abgeschnitten wird. */
  imageWide?: boolean;
  crumbs?: Crumb[];
  cta?: { label: string; to: string };
  secondaryCta?: { label: string; to?: string; href?: string; onClick?: (e: React.MouseEvent) => void; className?: string };
  children?: ReactNode;
  /**
   * Arbeits-, Text- und Übersichtsseiten: Der Inhalt darunter ist die Hauptsache.
   * Wenig Abstand, ohne Bild auch keine Trennlinie. Ein Foto erscheint erst neben dem
   * Text (ab lg); auf dem Handy schöbe es den Inhalt nur um einen Bildschirm nach unten.
   */
  compact?: boolean;
}

/**
 * Gemeinsamer Seitenkopf aller Unterseiten: Brotkrumen, Überschrift,
 * Einleitung und die Wege zur Anfrage — auf Weiß.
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
        'w-full px-4 sm:ps-[max(2rem,env(safe-area-inset-left))] sm:pe-8 print:px-0',
        image ? 'lg:max-w-[calc(40rem+8.333vw)] lg:pr-14' : 'max-w-7xl mx-auto',
        !compact && 'pt-6 pb-10 sm:pt-8 sm:pb-12 lg:py-12',
        compact && (image ? 'pt-5 pb-7 sm:pt-7 lg:py-10' : 'pt-5 pb-2 sm:pt-7'),
      )}
    >
      {crumbs && crumbs.length > 0 && (
        <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-x-2 text-caption text-slate mb-1 sm:mb-2">
          {/* py-3: Trefferfläche 44 px hoch, ohne die Zeile optisch zu vergrößern */}
          <Link to="/" className="py-3 hover:text-accent transition-colors">
            Start
          </Link>
          {crumbs.map((crumb, i) => (
            <span
              key={i}
              // Der letzte Punkt nennt nur die Seite selbst. Bei zwei Ebenen bräche er auf dem
              // Handy um, und der Titel steht ohnehin direkt darunter.
              className={cn('items-center gap-2', crumb.href || crumbs.length === 1 ? 'flex' : 'hidden sm:flex')}
            >
              <span aria-hidden="true" className="text-navy/30">
                /
              </span>
              {crumb.href ? (
                <Link to={crumb.href} className="py-3 hover:text-accent transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-navy">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>
      )}

      <div className={image ? undefined : 'max-w-[52rem]'}>
        {eyebrow && <p className="eyebrow text-accent mb-2">{eyebrow}</p>}
        <h1 className="display-lg text-navy">
          {typeof title === 'string' ? <HeadlineText text={title} /> : title}
        </h1>
        {lead && <p className="mt-4 text-lead sm:text-lg text-slate leading-relaxed max-w-2xl">{lead}</p>}

        {(cta || secondaryCta) && (
          <div data-main-cta={cta && 'head'} className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-7">
            {cta && (
              <ButtonLink to={cta.to} size="lg" arrow className="w-full sm:w-auto">
                {cta.label}
              </ButtonLink>
            )}
            {secondaryCta && (
              <ButtonLink
                to={secondaryCta.to}
                href={secondaryCta.href}
                onClick={secondaryCta.onClick}
                variant="outline"
                size="lg"
                className={cn('w-full sm:w-auto', secondaryCta.className)}
              >
                <span className="flex items-center gap-2.5">
                  {secondaryCta.href?.startsWith('tel:') && <Phone size={17} aria-hidden="true" />}
                  {secondaryCta.label}
                </span>
              </ButtonLink>
            )}
          </div>
        )}
      </div>

      {children}
    </div>
  );

  // Das Gruppenfoto füllt bis xl die ganze Breite.
  const sizes = imageWide ? '(min-width: 1280px) 75vw, 100vw' : HERO_SIZES;

  return (
    <section className={cn('bg-white pt-16', !(compact && !image) && 'border-b border-line')}>
      {breadcrumbSchema && (
        <Helmet>
          <script type="application/ld+json">{jsonLd(breadcrumbSchema)}</script>
        </Helmet>
      )}
      {/* LCP: Titelbild schon im <head> anstoßen, bevor der Parser das <img> erreicht
          und bevor das Skript die Seite übernimmt. */}
      {image && (
        <Helmet>
          <link
            rel="preload"
            as="image"
            href={image}
            imageSrcSet={srcSetFor(image)}
            imageSizes={sizes}
            media={compact ? PHOTO_BESIDE_TEXT : undefined}
          />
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
              compact && 'hidden lg:block',
            )}
          >
            <img
              src={image}
              srcSet={srcSetFor(image)}
              sizes={sizes}
              alt={imageAlt}
              {...intrinsicSizeFor(image)}
              className={cn('absolute inset-0 w-full h-full object-cover', heroFocusFor(image))}
              // Ausgeblendete Fotos lädt der Browser mit „lazy“ gar nicht erst.
              loading={compact ? 'lazy' : 'eager'}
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
