import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface NoteProps {
  title?: string;
  /** Gelb nur, wenn jemand zu Schaden kommen kann. */
  warning?: boolean;
  children: ReactNode;
}

/** Hinweis im Lesetext, der aus dem Fluss heraustreten soll. Höchstens einer je Abschnitt. */
export default function Note({ title, warning = false, children }: NoteProps) {
  return (
    <aside
      className={cn(
        'border-y py-5 text-base leading-relaxed text-ink',
        warning ? 'border-notice-line bg-notice-surface px-5' : 'border-line',
      )}
    >
      {title && <p className="mb-1.5 font-semibold text-navy">{title}</p>}
      {children}
    </aside>
  );
}
