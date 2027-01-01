import { SALES_CONTACT, SITE } from '@/lib/site';

interface SalesContactProps {
  /** Mit seinem veröffentlichten Zitat (Seite „Unternehmen“). */
  withQuote?: boolean;
  /** Telefon und E-Mail dazu; entfällt, wo beides direkt darunter steht. */
  withLinks?: boolean;
  className?: string;
}

/** Der Mensch hinter dem Angebot: Name, Funktion und der Weg zu ihm. */
export default function SalesContact({ withQuote = false, withLinks = false, className }: SalesContactProps) {
  return (
    <div className={className}>
      <p className="text-body-sm text-slate">Ihr Ansprechpartner für Angebote</p>
      <p className="mt-1 text-lg font-semibold text-navy">{SALES_CONTACT.name}</p>
      <p className="text-body-sm text-slate">{SALES_CONTACT.role}</p>
      {withLinks && (
        <p className="mt-2 leading-relaxed">
          <a href={SITE.phoneHref} className="inline-link inline-block py-2">
            {SITE.phone}
          </a>
          <br />
          <a href={SITE.emailHref} className="inline-link inline-block py-2">
            {SITE.email}
          </a>
        </p>
      )}
      {withQuote && <blockquote className="mt-4 leading-relaxed text-slate">„{SALES_CONTACT.quote}“</blockquote>}
    </div>
  );
}
