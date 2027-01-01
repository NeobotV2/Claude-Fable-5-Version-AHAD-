import type { ReactNode } from 'react';
import Accordion, { type FAQItem } from '@/components/ui/Accordion';
import SectionHeading from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

interface FaqSectionProps {
  items: readonly FAQItem[];
  /** Sprungziel, z. B. für die Inhaltsübersicht eines Leitfadens. */
  id?: string;
  /** Hintergrund im Wechsel mit dem Abschnitt davor. */
  surface?: 'white' | 'paper';
  /** Nächster Schritt: am Desktop unter dem Titel, am Handy nach den Fragen. */
  children?: ReactNode;
}

/** Häufige Fragen: links der Titel, rechts die Liste. Auf allen Seiten derselbe Abschnitt. */
export default function FaqSection({ items, id, surface = 'paper', children }: FaqSectionProps) {
  return (
    <section id={id} className={cn('section-y border-t border-line', surface === 'paper' ? 'bg-paper' : 'bg-white')}>
      <div className="container-page grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <SectionHeading title="Häufige Fragen" className="lg:col-span-4" />
        <div className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
          <Accordion items={items} />
        </div>
        {children && <div className="lg:col-span-4 lg:row-start-2">{children}</div>}
      </div>
    </section>
  );
}
