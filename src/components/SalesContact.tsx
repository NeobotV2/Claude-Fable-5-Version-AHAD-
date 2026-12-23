import { Link } from 'react-router-dom';
import { SALES_CONTACT } from '@/lib/site';
import { cn } from '@/lib/utils';

/** Der Mensch hinter dem Angebot: Name, Funktion und sein veröffentlichtes Zitat. */
export default function SalesContact({ className }: { className?: string }) {
  return (
    <figure className={cn('border-l-2 border-accent pl-5', className)}>
      <figcaption>
        <p className="text-body-sm text-slate">Ihr Ansprechpartner für Angebote</p>
        <p className="mt-1 text-lg font-semibold text-navy">{SALES_CONTACT.name}</p>
        <p className="text-body-sm text-slate">{SALES_CONTACT.role}</p>
      </figcaption>
      <blockquote className="mt-4 font-medium text-navy leading-relaxed">„{SALES_CONTACT.quote}“</blockquote>
      <Link
        to={SALES_CONTACT.quoteSource}
        className="mt-1 inline-block py-2 text-caption text-slate underline underline-offset-4 hover:text-accent"
      >
        Aus unserer Meldung zu Güntzel Objekt-Service
      </Link>
    </figure>
  );
}
