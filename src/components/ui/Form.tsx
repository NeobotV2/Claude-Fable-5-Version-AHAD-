import type { InputHTMLAttributes, ReactNode, Ref, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import { plainDigits } from '@/lib/phone';
import { cn } from '@/lib/utils';
import { SITE } from '@/lib/site';

/**
 * Bausteine der drei Formulare (Kontakt, Besichtigung, Bewerbung): Felder,
 * Auswahlflächen, Fortschritt, Fehler und Erfolg an einer Stelle.
 */

// 16 px Schrift: Bei kleinerer Schrift zoomt Safari am iPhone beim Antippen in das Feld hinein.
export const controlClasses =
  // scroll-mt: Springt der Cursor nach einem Fehler hierher, bleibt die Beschriftung unter der Kopfzeile sichtbar.
  'block w-full scroll-mt-12 rounded-lg border border-field bg-white px-3.5 text-base text-ink placeholder:text-placeholder ' +
  // outline-hidden: In Kontrastdesigns fällt der grüne Ring weg, dort zeigt dann ein Rahmen den Fokus.
  'focus:outline-hidden transition-[border-color,box-shadow] focus:border-accent focus:ring-4 focus:ring-accent/15 ' +
  'aria-invalid:border-danger aria-invalid:focus:border-danger aria-invalid:focus:ring-danger/15';

interface FieldShell {
  id: string;
  label: string;
  /** Nur freiwillige Felder werden gekennzeichnet; alles andere ist nötig. */
  optional?: boolean;
  /** Fehler dieses Feldes; steht direkt darunter. */
  error?: string;
  /** Hinweis, der zu mehreren Feldern gehört, und ob er gerade ein Fehler ist. */
  describedBy?: string;
  invalid?: boolean;
  className?: string;
}

function Label({ id, label, optional }: Pick<FieldShell, 'id' | 'label' | 'optional'>) {
  return (
    <label htmlFor={id} className="mb-1.5 block text-body-sm font-semibold text-navy">
      {label}
      {optional && <span className="font-normal text-slate"> (optional)</span>}
    </label>
  );
}

const ariaFor = ({ id, error, describedBy, invalid }: Pick<FieldShell, 'id' | 'error' | 'describedBy' | 'invalid'>) => ({
  'aria-describedby': [error && `${id}-error`, describedBy].filter(Boolean).join(' ') || undefined,
  'aria-errormessage': error ? `${id}-error` : invalid ? describedBy : undefined,
  'aria-invalid': invalid || Boolean(error) || undefined,
});

/** Fehlertext in allen Formularen: am Feld oder an der Frage, nie gesammelt am Knopf. */
export function ErrorText({ id, children }: { id?: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-semibold text-danger">
      {children}
    </p>
  );
}

type TextFieldProps = FieldShell & {
  onChange: (value: string) => void;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'onChange' | 'className'>;

export function TextField({ id, label, optional, error, describedBy, invalid, className, onChange, ...input }: TextFieldProps) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      <input
        id={id}
        name={id}
        autoComplete="off"
        spellCheck={input.type === 'email' ? false : undefined}
        {...input}
        {...ariaFor({ id, error, describedBy, invalid })}
        // Arabische Ziffern stünden im Telefonfeld in falscher Reihenfolge.
        onChange={(event) => onChange(input.type === 'tel' ? plainDigits(event.target.value) : event.target.value)}
        className={cn(controlClasses, 'h-12')}
      />
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

/** Auswahlfeld ohne Beschriftung. Eigener Pfeil, damit der Text wie in den anderen Feldern beginnt. */
export function Select({ className, children, ...select }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className="relative block">
      <select {...select} className={cn(controlClasses, 'appearance-none pe-11', className)}>
        {children}
      </select>
      <ChevronDown size={18} className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 text-slate" aria-hidden="true" />
    </span>
  );
}

type SelectFieldProps = FieldShell & { onChange: (value: string) => void } & Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    'id' | 'onChange' | 'className'
  >;

export function SelectField({ id, label, optional, error, describedBy, invalid, className, onChange, children, ...select }: SelectFieldProps) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      <Select
        id={id}
        name={id}
        {...select}
        {...ariaFor({ id, error, describedBy, invalid })}
        onChange={(event) => onChange(event.target.value)}
        className="h-12"
      >
        {children}
      </Select>
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

type TextAreaFieldProps = FieldShell & { onChange: (value: string) => void } & Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    'id' | 'onChange' | 'className'
  >;

export function TextAreaField({ id, label, optional, error, describedBy, invalid, className, onChange, ...textarea }: TextAreaFieldProps) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      <textarea
        id={id}
        name={id}
        {...textarea}
        {...ariaFor({ id, error, describedBy, invalid })}
        onChange={(event) => onChange(event.target.value)}
        className={cn(controlClasses, 'min-h-32 resize-y py-3 leading-relaxed')}
      />
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

/** Frage mit Antworten zum Anklicken. `id` ist das Ziel, wenn die Antwort fehlt. */
export function Question({ id, legend, error, children }: { id: string; legend: string; error?: string; children: ReactNode }) {
  return (
    <fieldset id={id}>
      <legend className="mb-2.5 text-body-sm font-semibold text-navy">{legend}</legend>
      {error && (
        <div className="-mt-3 mb-2.5">
          <ErrorText>{error}</ErrorText>
        </div>
      )}
      {children}
    </fieldset>
  );
}

/** Fläche einer Auswahl: gleiche Höhe, gleicher Rahmen, gleiche Hervorhebung in allen Formularen. */
export const choiceClasses = (active: boolean, className?: string) =>
  cn(
    'flex min-h-13 w-full scroll-mt-20 items-center gap-3 rounded-lg border px-4 py-3 text-start transition-colors duration-150',
    active ? 'border-accent bg-accent/6 ring-1 ring-accent' : 'border-navy/30 bg-white hover:border-navy hover:bg-paper',
    className,
  );

/**
 * Zeigt schon vor dem Klick, was er tut: „next“ führt sofort weiter (Pfeil),
 * „many“ setzt einen Haken und lässt weitere Antworten zu (Kästchen).
 */
export function ChoiceMark({ kind, active }: { kind: 'next' | 'many'; active: boolean }) {
  if (kind === 'next') {
    return active ? (
      <Check size={18} className="ms-auto shrink-0 text-accent" aria-hidden="true" />
    ) : (
      <ChevronRight size={18} className="ms-auto shrink-0 text-navy/50 rtl:rotate-180" aria-hidden="true" />
    );
  }
  return (
    <span
      className={cn(
        'grid h-5 w-5 shrink-0 place-items-center rounded-sm border transition-colors',
        active ? 'border-accent bg-accent text-white' : 'border-field bg-white text-transparent',
      )}
      aria-hidden="true"
    >
      <Check size={14} strokeWidth={3} />
    </span>
  );
}

interface FormProgressProps {
  step: number;
  total: number;
  /** Name des Balkens für Vorleseprogramme. */
  label: string;
  /** Text zum Stand, z. B. „Schritt 2 von 4: Leistungen“. */
  valueText: string;
  /** Zeile über dem Balken. */
  children: ReactNode;
}

/** Fortschritt eines mehrstufigen Formulars: eine Textzeile und ein schmaler Balken. */
export function FormProgress({ step, total, label, valueText, children }: FormProgressProps) {
  return (
    <div>
      {/* Die progressbar-Rolle liegt nur auf dem Balken: Auf der ganzen Gruppe würde sie die
          Schritte darüber (Knöpfe, aria-current) vor Vorleseprogrammen verstecken. */}
      <div className="mb-2 flex min-h-11 items-center justify-between gap-x-4">{children}</div>
      <div
        className="h-1 overflow-hidden bg-line"
        role="progressbar"
        aria-label={label}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={step}
        aria-valuetext={valueText}
      >
        <div className="h-full bg-accent transition-[width] duration-200" style={{ width: `${(step / total) * 100}%` }} />
      </div>
    </div>
  );
}

/** Fehler beim Absenden, immer mit dem Ausweg Telefon. `code` hilft uns, wenn jemand deswegen anruft. */
export function FormError({ children, code, detail }: { children: ReactNode; code?: string | null; detail?: string }) {
  return (
    <div role="alert" className="bg-danger-surface px-4 py-3 text-body-sm font-medium text-danger">
      {children}{' '}
      <a href={SITE.phoneHref} className="-my-1.5 inline-block py-2.5 font-semibold underline underline-offset-4">
        <bdi dir="ltr" className="whitespace-nowrap">{SITE.phone}</bdi>
      </a>
      {(detail || code) && (
        <span className="mt-1 block text-caption font-normal" lang="de" dir="ltr">
          {detail || `Code: ${code}`}
        </span>
      )}
    </div>
  );
}

interface FormSuccessProps {
  title: string;
  /** Bekommt nach dem Absenden den Fokus, damit die Bestätigung vorgelesen wird. */
  titleRef: Ref<HTMLHeadingElement>;
  as?: 'h1' | 'h2' | 'h3';
  children: ReactNode;
}

export function FormSuccess({ title, titleRef, as: Heading = 'h1', children }: FormSuccessProps) {
  return (
    <div role="status">
      <Heading ref={titleRef} tabIndex={-1} className="display-md flex items-start gap-3 text-navy outline-none">
        <Check size={28} className="-mt-0.5 shrink-0 text-accent lg:mt-1" aria-hidden="true" />
        {title}
      </Heading>
      {children}
    </div>
  );
}

/**
 * Falle für Spam-Programme: für Menschen unsichtbar, für Programme ein normales Feld.
 * sr-only statt weit nach links geschoben: In arabischer Leserichtung ließ sich die
 * Seite sonst 10.000 px zur Seite scrollen.
 */
export function Honeypot({ id, value, onChange }: { id: string; value: string; onChange: (value: string) => void }) {
  return (
    <div className="sr-only" aria-hidden="true">
      <label htmlFor={id}>Website</label>
      <input id={id} type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}
