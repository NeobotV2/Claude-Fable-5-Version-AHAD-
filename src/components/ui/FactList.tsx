import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface Fact {
  label: ReactNode;
  text: ReactNode;
}

interface FactListProps {
  items: readonly Fact[];
  className?: string;
}

/**
 * Bezeichnung und Text in Zeilen mit Haarlinie: für Eckdaten, Zusagen, Rhythmen.
 * Ersetzt zweispaltige Tabellen; auf dem Handy steht der Text unter der Bezeichnung.
 */
export default function FactList({ items, className }: FactListProps) {
  return (
    <dl className={cn('border-t border-navy text-base', className)}>
      {items.map((item, i) => (
        <div key={i} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
          <dt className="font-semibold text-navy">{item.label}</dt>
          <dd className="leading-relaxed text-slate">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
