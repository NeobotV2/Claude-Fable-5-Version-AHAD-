import { useId } from 'react';
import { MessageCircle } from 'lucide-react';
import { Select } from '@/components/ui/Form';
import { whatsappNumber } from '@/lib/phone';
import { cn } from '@/lib/utils';
import { AREA, callHref, formatDay, formatReceived, isClosed, recordElementId, type AdminRecord, type Area } from './records';

/** Zustand der letzten Änderung an einem Datensatz, direkt an ihm gezeigt. */
export type SaveState = 'saving' | 'saved' | 'failed' | 'deleting' | 'deleteFailed';

const SAVE_TEXT: Record<SaveState, string> = {
  saving: 'Wird gespeichert …',
  saved: 'Gespeichert',
  failed: 'Nicht gespeichert. Bitte noch einmal wählen.',
  deleting: 'Wird gelöscht …',
  deleteFailed: 'Nicht gelöscht. Bitte noch einmal versuchen.',
};

interface RecordItemProps {
  area: Area;
  record: AdminRecord;
  save?: SaveState;
  onStatus: (status: string) => void;
  onDelete: () => void;
}

const contactLink = 'inline-link inline-flex min-h-11 items-center gap-2 [overflow-wrap:anywhere]';

/** Ein Eingang: links wer und was, rechts Eingang, Status und Löschen. Immer in derselben Reihenfolge. */
export default function RecordItem({ area, record, save, onStatus, onDelete }: RecordItemProps) {
  const statusId = useId();
  const titleId = useId();
  const call = callHref(record.phone);
  const whatsapp = record.whatsapp ? whatsappNumber(record.phone) : null;
  const problem = save === 'failed' || save === 'deleteFailed';
  const isNew = record.status === 'new';

  return (
    <article
      id={recordElementId(record.id)}
      tabIndex={-1}
      aria-labelledby={titleId}
      className="grid gap-x-10 gap-y-5 border-t border-line py-6 lg:grid-cols-[minmax(0,1fr)_17rem]"
    >
      <div className="min-w-0">
        <p className="mb-1 text-body-sm text-slate">{formatReceived(record.createdAt)}</p>
        <h2 id={titleId} className="flex items-baseline gap-2.5 text-lg font-bold leading-snug text-navy [overflow-wrap:anywhere]">
          {isNew && (
            <span className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-accent">
              <span className="sr-only">Neu: </span>
            </span>
          )}
          {record.title || 'Ohne Namen'}
        </h2>
        {record.person && <p className="text-slate">{record.person}</p>}

        <p className="mt-1 flex flex-wrap gap-x-6">
          {call ? (
            <a href={call} className={contactLink}>
              {record.phone}
            </a>
          ) : (
            record.phone && <span className="flex min-h-11 items-center">{record.phone}</span>
          )}
          {record.email && (
            <a href={`mailto:${record.email}`} className={contactLink}>
              {record.email}
            </a>
          )}
          {whatsapp && (
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className={contactLink}>
              <MessageCircle size={17} aria-hidden="true" />
              Per WhatsApp schreiben
              <span className="sr-only"> (öffnet neuen Tab)</span>
            </a>
          )}
          {record.whatsapp === false && <span className="flex min-h-11 items-center text-slate">WhatsApp nicht erlaubt</span>}
        </p>

        {record.mailMissing && (
          <p className="mt-2 inline-block bg-notice-surface px-3 py-2 text-body-sm font-medium text-notice">
            Keine E-Mail-Benachrichtigung verschickt. Dieser Eingang steht nur hier.
          </p>
        )}

        {record.facts.length > 0 && (
          <dl className="mt-3 grid max-w-3xl gap-x-10 gap-y-1 text-body-sm xl:max-w-none xl:grid-cols-2">
            {record.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4">
                <dt className="text-slate">{fact.label}</dt>
                <dd className="whitespace-pre-line text-ink [overflow-wrap:anywhere]">{fact.text}</dd>
              </div>
            ))}
          </dl>
        )}
        {record.message && (
          <p className="mt-3 max-w-2xl whitespace-pre-line leading-relaxed text-ink [overflow-wrap:anywhere]">{record.message}</p>
        )}
      </div>

      <div>
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <label htmlFor={statusId} className="sr-only">
              Status von {record.title}
            </label>
            <Select
              id={statusId}
              value={record.status}
              onChange={(event) => onStatus(event.target.value)}
              className={cn('h-11', isNew && 'font-semibold text-accent')}
            >
              {AREA[area].statuses.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
          <button
            type="button"
            onClick={onDelete}
            disabled={save === 'deleting'}
            className="min-h-11 text-body-sm text-slate underline underline-offset-4 transition-colors hover:text-danger disabled:opacity-60"
          >
            Löschen<span className="sr-only">: {record.title}</span>
          </button>
        </div>
        {/* Immer im DOM und mit fester Höhe: Vorleseprogramme bekommen die Änderung mit, und nichts springt. */}
        <p role={problem ? 'alert' : 'status'} className={cn('mt-1.5 min-h-5 text-body-sm', problem ? 'font-medium text-danger' : 'text-slate')}>
          {save ? SAVE_TEXT[save] : ''}
        </p>
        {isClosed(record.status) && formatDay(record.expiresAt) && (
          <p className="text-body-sm text-slate">Löschdatum: {formatDay(record.expiresAt)}</p>
        )}
      </div>
    </article>
  );
}
