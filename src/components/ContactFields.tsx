import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TextField } from '@/components/ui/Form';
import { cn } from '@/lib/utils';

type Field = 'person' | 'company' | 'email' | 'phone' | 'message';
/** „channel“: E-Mail und Telefon fehlen beide. Der Hinweis gehört dann zu keinem der zwei Felder allein. */
type Errors = Partial<Record<Field | 'channel', string>>;
type FieldIds = Record<Exclude<Field, 'message'>, string> & { message?: string };

const FOCUS_ORDER = ['person', 'company', 'channel', 'email', 'phone', 'message'] as const;
const SERVER_FIELDS: Record<string, Field> = {
  contactPerson: 'person',
  company: 'company',
  companyName: 'company',
  email: 'email',
  phone: 'phone',
  message: 'message',
};

/**
 * Fehler der beiden Anfrageformulare (Kontakt und Besichtigung). Alle erscheinen auf einmal,
 * jeder an seinem Feld, und der Cursor springt zum ersten: Am Handy liegt es oft über dem
 * sichtbaren Ausschnitt.
 */
export function useContactErrors(ids: FieldIds) {
  const [errors, setErrors] = useState<Errors>({});

  const show = (next: Errors) => {
    setErrors(next);
    const first = FOCUS_ORDER.find((key) => next[key]);
    if (first) document.getElementById(ids[first === 'channel' ? 'email' : first] ?? '')?.focus();
    return !first;
  };

  return {
    errors,
    /** true, wenn alles Nötige da ist. Ohne `message` im Formular entfällt diese Prüfung. */
    check: (values: { person: string; email: string; phone: string; message?: string }) => {
      const email = document.getElementById(ids.email);
      const next: Errors = {};
      if (!values.person.trim()) next.person = 'Bitte geben Sie Ihren Namen an.';
      if (!values.email.trim() && !values.phone.trim()) next.channel = 'Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an.';
      if (email instanceof HTMLInputElement && email.validity.typeMismatch) next.email = 'Bitte prüfen Sie die E-Mail-Adresse.';
      if (values.message !== undefined && !values.message.trim()) next.message = 'Bitte schreiben Sie kurz, worum es geht.';
      return show(next);
    },
    /** Zeigt vom Server beanstandete Felder; zurück kommt, was in diesem Formular kein eigenes Feld hat. */
    reject: (fields: Record<string, string>) => {
      const known = Object.entries(fields).filter(([name]) => SERVER_FIELDS[name] && ids[SERVER_FIELDS[name]]);
      show(Object.fromEntries(known.map(([name, message]) => [SERVER_FIELDS[name], message])));
      return Object.fromEntries(Object.entries(fields).filter(([name]) => !known.some(([other]) => other === name)));
    },
    /** Beim Tippen verschwindet nur der Fehler, den die Eingabe beheben kann. */
    edited: (field: Field) => {
      const cleared: Errors = { [field]: undefined, ...(field === 'email' || field === 'phone' ? { channel: undefined } : {}) };
      if (Object.keys(cleared).some((key) => errors[key as keyof Errors])) setErrors((current) => ({ ...current, ...cleared }));
    },
    reset: () => setErrors({}),
  };
}

interface ContactFieldsProps {
  ids: FieldIds;
  values: { person: string; company: string; email: string; phone: string };
  onChange: (field: 'person' | 'company' | 'email' | 'phone', value: string) => void;
  form: ReturnType<typeof useContactErrors>;
}

/** Name, Unternehmen, E-Mail und Telefon: in beiden Anfrageformularen dieselben Felder. */
export default function ContactFields({ ids, values, onChange, form }: ContactFieldsProps) {
  const { errors } = form;
  const helpId = `${ids.email}-help`;
  const field = (name: 'person' | 'company' | 'email' | 'phone') => ({
    id: ids[name],
    value: values[name],
    error: errors[name],
    onChange: (value: string) => {
      form.edited(name);
      onChange(name, value);
    },
  });

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <TextField {...field('person')} label="Ihr Name" required autoComplete="name" />
      <TextField {...field('company')} label="Unternehmen" optional autoComplete="organization" />
      {/* Vor den Feldern: Sonst wirken beide wie Pflichtfelder, bis man an ihnen vorbei ist. */}
      <p
        id={helpId}
        role={errors.channel ? 'alert' : undefined}
        className={cn('-mb-3 text-sm sm:col-span-2', errors.channel ? 'font-semibold text-danger' : 'text-slate')}
      >
        {errors.channel || 'E-Mail oder Telefon genügt.'}
      </p>
      <TextField {...field('email')} label="E-Mail" type="email" autoComplete="email" describedBy={helpId} invalid={Boolean(errors.channel)} />
      <TextField {...field('phone')} label="Telefon" type="tel" autoComplete="tel" describedBy={helpId} invalid={Boolean(errors.channel)} />
    </div>
  );
}

/** Pflichthinweis über dem Absenden, in beiden Anfrageformularen gleich. */
export function PrivacyNote() {
  return (
    <p className="text-sm leading-relaxed text-slate">
      Wie wir Ihre Angaben verarbeiten, steht in der{' '}
      <Link to="/datenschutz" target="_blank" rel="noopener noreferrer" className="inline-link">
        Datenschutzerklärung<span className="sr-only"> (öffnet neuen Tab)</span>
      </Link>
      .
    </p>
  );
}
