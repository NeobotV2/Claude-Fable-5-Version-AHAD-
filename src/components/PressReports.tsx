import { ExternalLink } from 'lucide-react';
import type { NewsSource } from '@/data/news';
import { formatDate } from '@/lib/dates';

/** Berichte anderer Medien: eine Zeile je Bericht, Link öffnet einen neuen Tab. */
export default function PressReports({ reports }: { reports: readonly NewsSource[] }) {
  return (
    <ul className="border-t border-navy">
      {reports.map((report) => (
        <li key={report.reference} className="border-b border-line">
          <a
            href={report.reference}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-5 py-4"
          >
            <span className="min-w-0">
              <span className="block text-body-sm text-slate">
                {report.publisher} · <time dateTime={report.date}>{formatDate(report.date)}</time>
              </span>
              <span className="block mt-1 font-semibold text-navy group-hover:text-accent transition-colors">
                {report.title}
              </span>
              <span className="sr-only"> (öffnet neuen Tab)</span>
            </span>
            <ExternalLink size={16} className="mt-1 flex-shrink-0 text-accent" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
