import { useId, type Ref } from 'react';
import { buttonClasses } from '@/components/ui/Button';
import { SelectField } from '@/components/ui/Form';
import { whatsappNumber } from '@/lib/phone';
import { cn } from '@/lib/utils';
import { AREA, callHref, formatDay, formatReceived, isClosed, mailMissing, type AdminRecord } from './records';
import type { SaveState } from './useRecords';

const SAVE_TEXT: Record<SaveState, string> = {
  saving: 'Wird gespeichert …',
  saved: 'Gespeichert',
  failed: 'Nicht gespeichert. Bitte noch einmal wählen.',
  deleting: 'Wird gelöscht …',
  deleteFailed: 'Nicht gelöscht. Bitte noch einmal versuchen.',
};

/** Immer im DOM und mit fester Höhe: Vorleseprogramme bekommen die Änderung mit, und nichts springt. */
function SaveNote({ state }: { state?: SaveState }) {
  const problem = state === 'failed' || state === 'deleteFailed';
  const text = state ? SAVE_TEXT[state] : '';
  return (
    <div className="min-h-6 text-body-sm">
      <p role="status" className="text-slate">
        {!problem && text}
      </p>
      <p role="alert" className="font-medium text-danger">
        {problem && text}
      </p>
    </div>
  );
}

interface RecordDetailProps {
  record: AdminRecord;
  /** Liste und Eintrag nebeneinander: Platz für einen Knopf je Status. */
  wide: boolean;
  save?: SaveState;
  now: number;
  titleRef: Ref<HTMLHeadingElement>;
  onStatus: (status: string) => void;
  onDelete: () => void;
}

/** Ein geöffneter Eingang: erst wer und wie erreichbar, dann der Stand, dann die Angaben. */
export default function RecordDetail({ record, wide, save, now, titleRef, onStatus, onDelete }: RecordDetailProps) {
  const id = useId();
  const { kind, noun, received, statuses } = AREA[record.area];
  const call = callHref(record.phone);
  const whatsapp = record.whatsapp ? whatsappNumber(record.phone) : null;
  const deleting = save === 'deleting';
  const aboutDeletion = deleting || save === 'deleteFailed';
  const facts = [
    { label: 'Telefon', text: record.phone },
    { label: 'E-Mail', text: record.email },
    ...record.facts,
  ].filter((fact) => fact.text);

  return (
    <article aria-labelledby={`${id}-title`} className="max-w-4xl px-gutter pt-5 pb-28 sm:px-gutter-sm sm:pb-10 lg:px-10 lg:pt-7 low:pb-10">
      <p id={`${id}-received`} className="text-body-sm text-slate">
        {record.createdAt === null ? `${kind}, Zeitpunkt unbekannt` : `${received} ${formatReceived(record.createdAt)}`}
      </p>
      <h2
        id={`${id}-title`}
        ref={titleRef}
        tabIndex={-1}
        aria-describedby={`${id}-received`}
        className="mt-1 text-xl font-bold leading-snug text-navy outline-none [overflow-wrap:anywhere] sm:text-2xl"
      >
        {record.title || 'Ohne Namen'}
      </h2>
      {record.person && <p className="mt-1 text-slate">{record.person}</p>}

      {(call || record.email || whatsapp) && (
        // Am Handy eine feste Leiste unten, in Reichweite des Daumens; sonst und bei wenig Höhe stehen die Knöpfe beim Namen.
        <div className="flex flex-row-reverse gap-3 max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-20 max-sm:border-t max-sm:border-line max-sm:bg-white max-sm:px-gutter max-sm:pt-3 max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:mt-5 sm:flex-row sm:flex-wrap low:static low:mt-5 low:border-0 low:p-0 print:hidden">
          {call && (
            <a href={call} className={buttonClasses('primary', 'md', 'max-sm:flex-1')}>
              <span className="sm:hidden">Anrufen</span>
              <span className="max-sm:hidden">{record.phone} anrufen</span>
            </a>
          )}
          {record.email && (
            <a href={`mailto:${record.email}`} className={buttonClasses(call ? 'outline' : 'primary', 'md', 'max-sm:flex-1')}>
              <span>
                E-Mail<span className="max-sm:hidden"> schreiben</span>
              </span>
            </a>
          )}
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses('outline', 'md', 'max-sm:flex-1')}
            >
              WhatsApp
              <span className="sr-only"> (öffnet neuen Tab)</span>
            </a>
          )}
        </div>
      )}

      {mailMissing(record, now) && (
        <p className="mt-5 bg-notice-surface px-4 py-3 text-body-sm font-medium text-notice">
          Keine E-Mail-Benachrichtigung verschickt. Dieser Eingang steht nur hier.
        </p>
      )}

      <div className="mt-6 print:hidden">
        {wide ? (
          <div role="group" aria-labelledby={`${id}-status`} className="flex flex-wrap items-center gap-2">
            <span id={`${id}-status`} className="me-2 text-body-sm text-slate">
              Status
            </span>
            {statuses.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={record.status === value}
                onClick={() => record.status !== value && !deleting && onStatus(value)}
                className={cn(
                  'min-h-11 rounded-md border px-3.5 text-body-sm font-semibold transition-colors',
                  record.status === value
                    ? // In Kontrastdesigns fallen Farbflächen weg: dort die Auswahlfarbe des Systems.
                      'border-navy bg-navy text-white forced-colors:forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]'
                    : 'border-navy/30 text-navy hover:border-navy hover:bg-paper',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        ) : (
          <SelectField id={`${id}-status`} label="Status" value={record.status} onChange={(value) => !deleting && onStatus(value)}>
            {statuses.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </SelectField>
        )}
        <div className="mt-1.5 flex flex-wrap gap-x-5">
          {/* Mit dem Abschluss beginnt die kürzere Frist. Deshalb steht das Datum dort, wo man ihn setzt. */}
          {isClosed(record.status) && record.expiresAt !== null && (
            <p className="text-body-sm text-slate">Löschdatum: {formatDay(record.expiresAt)}</p>
          )}
          <SaveNote state={aboutDeletion ? undefined : save} />
        </div>
      </div>

      {record.message && (
        <div className="mt-3 border-t border-navy pt-5">
          <p className="max-w-2xl whitespace-pre-line leading-relaxed text-ink [overflow-wrap:anywhere]">{record.message}</p>
        </div>
      )}
      {facts.length > 0 && (
        <dl className={cn('border-t border-navy', record.message ? 'mt-6' : 'mt-3')}>
          {facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-x-4 border-b border-line py-3 sm:grid-cols-[10rem_minmax(0,1fr)]">
              <dt className="text-body-sm text-slate">{fact.label}</dt>
              <dd className="font-medium whitespace-pre-line text-navy [overflow-wrap:anywhere]">{fact.text}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-5 print:hidden">
        <button
          type="button"
          // Nicht „disabled“: Damit verlöre der Knopf den Fokus, und wer die Tastatur benutzt, stünde wieder am Anfang.
          aria-disabled={deleting}
          onClick={() => !deleting && onDelete()}
          className="min-h-11 text-body-sm font-semibold text-danger underline underline-offset-4 aria-disabled:cursor-progress aria-disabled:opacity-60"
        >
          {noun} löschen
        </button>
      </div>
      <SaveNote state={aboutDeletion ? save : undefined} />
    </article>
  );
}
