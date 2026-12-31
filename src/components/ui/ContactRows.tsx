import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { SITE } from '@/lib/site';

export interface ContactRow {
  label: string;
  content: ReactNode;
  /** Nur, was man vor dem Anruf oder Besuch wissen muss (Zeiten, Termin). */
  note?: ReactNode;
}

/** Link in einer Kontaktzeile: 44 px Trefferfläche, ohne die Zeile höher zu machen. */
export const contactLink = 'inline-link inline-block py-2.5 -my-2.5';

export const PHONE_ROW: ContactRow = {
  label: 'Telefon',
  content: (
    <a href={SITE.phoneHref} className={cn(contactLink, 'whitespace-nowrap text-lg')}>
      {SITE.phone}
    </a>
  ),
  note: SITE.hours,
};

export const EMAIL_ROW: ContactRow = {
  label: 'E-Mail',
  content: (
    <a href={SITE.emailHref} className={cn(contactLink, 'break-all')}>
      {SITE.email}
    </a>
  ),
};

/** Kontaktangaben als Zeilen: links die Bezeichnung, rechts der Weg. Überall dieselbe Liste. */
export default function ContactRows({ rows }: { rows: readonly ContactRow[] }) {
  return (
    <dl className="border-t border-navy">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-line py-3.5">
          <dt className="pt-0.5 text-body-sm text-slate">{row.label}</dt>
          <dd className="min-w-0">
            {row.content}
            {row.note && <p className="mt-1 text-body-sm text-slate">{row.note}</p>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
