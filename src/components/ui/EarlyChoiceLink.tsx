import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EarlyChoiceLinkProps {
  /** Name und Wert der Auswahl in der Adresse, siehe useEarlyChoice. */
  name: string;
  value: string;
  onChoose: () => void;
  /** false, solange das Formular Klicks noch nicht selbst verarbeiten kann. */
  ready?: boolean;
  pressed?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Auswahlkachel, deren Klick auch vor der Hydration zählt: Die Seite ist
 * vorgerendert und sichtbar, bevor React Klicks annimmt. Ein <button> wäre bis
 * dahin wirkungslos, ein Link funktioniert immer.
 *
 * Der Link ändert nur den Teil hinter „#“. Der Browser hängt ihn an die aktuelle
 * Adresse an: Suchparameter (service, ort, utm_*) bleiben stehen, die das
 * vorgerenderte HTML nicht kennen kann, und es wird nichts neu geladen.
 *
 * Nach der Hydration verhält sich die Kachel wie ein Knopf: kein Adresswechsel,
 * Rolle und Leertaste wie bei <button>.
 */
export default function EarlyChoiceLink({ name, value, onChoose, ready = true, pressed, className, children }: EarlyChoiceLinkProps) {
  return (
    <a
      href={`#${name}=${encodeURIComponent(value)}`}
      role="button"
      aria-pressed={pressed}
      draggable={false}
      onClick={(event) => {
        if (!ready) return;
        event.preventDefault();
        onChoose();
      }}
      onKeyDown={(event) => {
        if (event.key === ' ') event.preventDefault();
      }}
      onKeyUp={(event) => {
        if (event.key === ' ') event.currentTarget.click();
      }}
      className={cn('cursor-default select-none', className)}
    >
      {children}
    </a>
  );
}
