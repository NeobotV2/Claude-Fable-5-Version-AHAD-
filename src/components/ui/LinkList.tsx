import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import SmartImage from '@/components/ui/SmartImage';

export interface LinkItem {
  to: string;
  title: string;
  sub?: string;
  /** Kleines Foto links neben dem Eintrag. */
  image?: string;
}

interface LinkListProps {
  items: readonly LinkItem[];
  cols?: 1 | 2 | 3;
  /** Überschrift über der Liste (trägt dann die obere Linie). */
  heading?: string;
  /** Ebene dieser Überschrift: h2, wenn die Liste ein eigener Abschnitt ist. */
  headingAs?: 'h2' | 'h3';
  /** Ebene der Einträge, wenn die Liste der Hauptinhalt der Seite ist. */
  itemAs?: 'span' | 'h2' | 'h3' | 'h4';
  /** Größere Titel, z. B. für Hauptverzeichnisse. */
  large?: boolean;
  className?: string;
}

/**
 * Verzeichnis aus Links: eine Zeile je Eintrag, Haarlinien dazwischen,
 * Pfeil rechts. Ersetzt Kachel-Raster für „weitere …"-Listen.
 */
export default function LinkList({
  items,
  cols = 1,
  heading,
  headingAs: Heading = 'h3',
  itemAs: Item = 'span',
  large = false,
  className,
}: LinkListProps) {
  // Mit Fotos bleibt auf Tablets sonst zu wenig Platz für den Text daneben.
  const withImages = items.some((item) => item.image);
  const columns = {
    1: '',
    2: withImages ? 'lg:grid-cols-2' : 'md:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
  }[cols];

  return (
    <div className={className}>
      {heading && (
        <Heading className={cn('border-b border-navy', Heading === 'h2' ? 'display-md pb-5 text-navy' : 'pb-4 font-semibold text-navy')}>
          {heading}
        </Heading>
      )}
      <ul className={cn('grid grid-cols-1 gap-x-10', columns, !heading && 'border-t border-navy')}>
        {items.map((item) => (
          <li key={item.to} className="border-b border-line">
            <Link to={item.to} className={cn('group flex h-full gap-3 py-4 min-[360px]:gap-5', withImages ? 'items-center' : 'items-start')}>
              {item.image && (
                <SmartImage src={item.image} alt="" sizes="160px" className="aspect-[3/2] w-24 flex-shrink-0 sm:w-36" />
              )}
              <div className="min-w-0 flex-grow">
                <Item
                  className={cn(
                    'block text-navy transition-colors group-hover:text-accent',
                    large ? 'text-lg font-bold sm:text-xl' : 'text-base font-semibold',
                  )}
                >
                  {item.title}
                </Item>
                {item.sub && <span className="mt-0.5 block text-body-sm text-slate">{item.sub}</span>}
              </div>
              <ArrowRight size={17} className={cn('flex-shrink-0 text-accent', !withImages && 'mt-1')} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
