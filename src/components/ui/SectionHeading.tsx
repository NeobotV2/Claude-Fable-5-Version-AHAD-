import HeadlineText from '@/components/ui/HeadlineText';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: ReactNode;
  /** Nur, wenn der Satz mehr sagt als Titel und Inhalt darunter. */
  lead?: ReactNode;
  dark?: boolean;
  id?: string;
  className?: string;
}

/** Einheitlicher Kopf eines Abschnitts: Titel, bei Bedarf ein Satz darunter. */
export default function SectionHeading({ title, lead, dark = false, id, className }: SectionHeadingProps) {
  return (
    <div className={className}>
      <h2 id={id} className={cn('display-md', dark ? 'text-white' : 'text-navy')}>
        {typeof title === 'string' ? <HeadlineText text={title} /> : title}
      </h2>
      {lead && (
        <p className={cn('mt-3 max-w-2xl text-lg leading-relaxed', dark ? 'text-ondark/85' : 'text-slate')}>{lead}</p>
      )}
    </div>
  );
}
