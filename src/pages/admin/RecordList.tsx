import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { AREA, formatWhen, mailMissing, rowId, statusLabel, type AdminRecord } from './records';
import type { SaveState } from './useRecords';

interface RecordRowProps {
  record: AdminRecord;
  /** Wohin der Klick führt und was er im Browserverlauf hinterlässt. */
  link: Pick<LinkProps, 'to' | 'replace' | 'state' | 'onClick'>;
  current: boolean;
  save?: SaveState;
  now: number;
}

/** Ein Eintrag in der Liste: wer, wann, worum es geht und wie weit es ist. */
export function RecordRow({ record, link, current, save, now }: RecordRowProps) {
  const isNew = record.status === 'new';
  const problem = save === 'failed' ? 'Nicht gespeichert' : save === 'deleteFailed' ? 'Nicht gelöscht' : '';
  return (
    <li className="border-b border-line">
      <Link
        {...link}
        id={rowId(record)}
        aria-current={current || undefined}
        className={cn(
          'block px-gutter py-3.5 transition-colors focus-visible:-outline-offset-2 sm:px-gutter-sm lg:px-5',
          // Der Balken trägt die Auswahl auch dort, wo die helle Fläche nicht zu erkennen ist.
          current ? 'bg-accent/8 lg:border-s-4 lg:border-accent lg:ps-4' : 'hover:bg-paper',
        )}
      >
        <span className="flex items-baseline justify-between gap-3">
          <span className="min-w-0 font-semibold leading-snug text-navy [overflow-wrap:anywhere]">{record.title || 'Ohne Namen'}</span>
          <span className="shrink-0 text-caption text-slate">{formatWhen(record.createdAt, now)}</span>
        </span>
        <span className="mt-0.5 block truncate text-body-sm text-slate">
          {AREA[record.area].kind}
          {record.preview && `: ${record.preview}`}
        </span>
        <span className="mt-1 block truncate text-caption font-semibold text-slate">
          {problem ? (
            // Wer schon beim nächsten Eintrag ist, erfährt hier, dass die Änderung davor nicht ankam.
            <span className="text-danger">{problem}</span>
          ) : (
            <>
              <span className={cn(isNew && 'text-accent')}>
                {isNew && <span aria-hidden="true" className="me-1.5 inline-block h-2 w-2 rounded-full bg-accent" />}
                {statusLabel(record.area, record.status)}
              </span>
              {save === 'saving' && ' · wird gespeichert …'}
              {isNew && mailMissing(record, now) && <span className="text-notice"> · keine E-Mail an uns</span>}
              {record.place && <span className="font-normal"> · {record.place}</span>}
            </>
          )}
        </span>
      </Link>
    </li>
  );
}
