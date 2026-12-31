import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LinkList from '@/components/ui/LinkList';
import SectionHeading from '@/components/ui/SectionHeading';
import ContactRows, { EMAIL_ROW, PHONE_ROW, type ContactRow } from '@/components/ui/ContactRows';

/** Bausteine der Ortsseiten. Die Seiten selbst liefern nur, was am Ort anders ist. */

interface LocationIntroProps {
  title: string;
  /** Anschrift oder zuständiger Standort; Telefon und E-Mail sind überall gleich. */
  office: ContactRow;
  children: ReactNode;
}

/** Was den Ort ausmacht, daneben der Kontakt. */
export function LocationIntro({ title, office, children }: LocationIntroProps) {
  return (
    <section className="section-y bg-white">
      <div className="container-page grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="space-y-4 text-lg leading-relaxed text-slate lg:col-span-7">
          <h2 className="display-md text-navy">{title}</h2>
          {children}
        </div>
        <div className="lg:col-span-5">
          <h2 className="mb-4 text-xl font-bold text-navy">Kontakt</h2>
          <ContactRows rows={[office, PHONE_ROW, EMAIL_ROW]} />
        </div>
      </div>
    </section>
  );
}

interface LocationLink {
  title: string;
  to: string;
  desc: string;
}

interface LocationLinksProps {
  title: string;
  lead?: string;
  items: readonly LocationLink[];
  /** Nur wenn die Liste nicht vollständig ist: Link zur Übersicht. */
  all?: { title: string; to: string };
  surface: 'white' | 'paper';
}

/** Leistungen oder Branchen am Ort, jeweils mit Link zur ausführlichen Seite. */
export function LocationLinks({ title, lead, items, all, surface }: LocationLinksProps) {
  return (
    <section className={`section-y border-t border-line ${surface === 'paper' ? 'bg-paper' : 'bg-white'}`}>
      <div className="container-page">
        <SectionHeading title={title} lead={lead} className="mb-6" />
        <LinkList cols={2} itemAs="h3" items={items.map((item) => ({ to: item.to, title: item.title, sub: item.desc }))} />
        {all && (
          <Link to={all.to} className="text-link mt-6">
            {all.title}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
