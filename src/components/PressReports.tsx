import { ExternalLink } from 'lucide-react';
import { formatNewsDate, type NewsSource } from '@/data/news';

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
              <span className="block text-sm font-semibold text-accent">
                {report.publisher} · <time dateTime={report.date}>{formatNewsDate(report.date)}</time>
              </span>
              <span className="block mt-1 font-semibold text-navy group-hover:text-accent transition-colors">
                {report.title}
              </span>
              <span className="sr-only"> (öffnet neuen Tab)</span>
            </span>
            <ExternalLink size={16} className="mt-1 flex-shrink-0 text-navy/40 group-hover:text-accent" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
