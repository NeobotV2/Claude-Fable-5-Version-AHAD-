import { useId, useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import HeadlineText from '@/components/ui/HeadlineText';
import { cn } from '@/lib/utils';

export interface FAQItem {
  question: string;
  answer: string;
}

/**
 * FAQ-Eintrag (echte Buttons → tastaturbedienbar). Die Antwort steht immer im
 * DOM und wird nur ein-/ausgeblendet: So deckt sich das FAQPage-Markup mit dem
 * sichtbaren Seiteninhalt, Screenreader finden über aria-controls ein Ziel und
 * die Seite bleibt ohne JavaScript vollständig lesbar.
 *
 * Gestaltung: eine Liste mit Haarlinien statt einzelner Karten.
 */
export function AccordionItem({ item, defaultOpen = false }: { item: FAQItem; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  return (
    <div className="border-b border-line">
      {/* Als Überschrift, damit Screenreader von Frage zu Frage springen können. */}
      <h3>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-start justify-between gap-6 py-5 text-left"
        >
          <span className="text-lg font-semibold text-navy transition-colors group-hover:text-accent">
            <HeadlineText text={item.question} />
          </span>
          <span className="mt-1 flex-shrink-0 text-navy transition-colors group-hover:text-accent print:hidden" aria-hidden="true">
            {open ? <Minus size={20} /> : <Plus size={20} />}
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        className={cn(
          'grid transition-opacity duration-200 ease-out motion-reduce:transition-none',
          // Gedruckt stehen alle Antworten da: Auf Papier lässt sich nichts aufklappen.
          'print:grid-rows-[1fr] print:opacity-100',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <p className="pb-6 pr-10 text-slate leading-relaxed max-w-[42rem]">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function Accordion({ items }: { items: readonly FAQItem[] }) {
  return (
    <div className="border-t border-navy">
      {items.map((item, i) => (
        <AccordionItem key={i} item={item} defaultOpen={i === 0} />
      ))}
    </div>
  );
}

/** Erzeugt das schema.org-FAQPage-Markup aus denselben Daten. */
export function faqSchemaFrom(items: readonly FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
