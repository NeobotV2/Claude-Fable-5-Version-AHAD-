import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DataTableProps {
  /** Steht sichtbar über der Tabelle und benennt sie für Screenreader. */
  caption: string;
  /** Spaltenköpfe. Der erste gehört zur Zeilenbezeichnung. */
  head: readonly string[];
  /** Je Zeile: Bezeichnung, danach die Werte. */
  rows: readonly (readonly ReactNode[])[];
  /** Höchstens drei Spalten mit kurzen Werten, meist Beträgen: bleibt auch auf dem Handy eine Tabelle. */
  short?: boolean;
  className?: string;
}

/** Auf schmalem Raum bekommen lange Wörter einen Trennstrich; als Tabelle sind die Spalten breit genug. */
const HYPHENATE = 'hyphens-auto [hyphenate-limit-chars:12_5_5] tabular:hyphens-manual';

/**
 * Tabelle mit Haarlinien. Auf schmalem Raum steht jede Zeile als Block: oben die
 * Bezeichnung, darunter jeder Wert mit seinem Spaltennamen. So ist alles zu sehen,
 * ohne seitlich zu wischen. Die role-Angaben erhalten die Tabelle für Screenreader,
 * obwohl sie dort als Block angezeigt wird.
 */
export default function DataTable({ caption, head, rows, short = false, className }: DataTableProps) {
  const four = head.length > 3;
  const text = !short && HYPHENATE;
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className={cn('overflow-x-auto', four ? '@container/four-cols' : '@container/three-cols', className)}
    >
      <table role="table" className={cn('w-full border-collapse text-left text-body-sm leading-relaxed', !short && 'block tabular:table')}>
        <caption className={cn('pb-3 text-left text-base font-semibold text-navy', !short && 'block tabular:table-caption')}>{caption}</caption>
        <thead role="rowgroup" className={cn(!short && 'hidden tabular:table-header-group')}>
          <tr role="row" className="border-y border-navy">
            {head.map((label, i) => (
              <th
                key={label}
                role="columnheader"
                scope="col"
                className={cn('py-3 pe-3 align-bottom font-semibold text-navy last:pe-0 sm:pe-6', text, i === 0 && (four ? 'w-[18%]' : 'w-[28%]'))}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={cn(!short && 'block border-t border-navy tabular:table-row-group tabular:border-t-0')}>
          {rows.map((row, r) => (
            <tr key={r} role="row" className={cn('border-b border-line', !short && 'block py-4 tabular:table-row tabular:py-0')}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th
                    key={i}
                    role="rowheader"
                    scope="row"
                    className={cn(
                      'font-semibold text-navy',
                      text,
                      short
                        ? 'py-3 pe-3 align-top sm:pe-6'
                        : 'block text-base tabular:table-cell tabular:py-3.5 tabular:pe-6 tabular:align-top tabular:text-body-sm',
                    )}
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={i}
                    role="cell"
                    className={cn(
                      'text-slate last:pe-0',
                      text,
                      short
                        ? 'py-3 pe-3 align-top tabular-nums sm:pe-6'
                        : 'mt-2 grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-x-4 @max-[21rem]:grid-cols-1 tabular:mt-0 tabular:table-cell tabular:py-3.5 tabular:pe-6 tabular:align-top',
                    )}
                  >
                    {short ? (
                      cell
                    ) : (
                      <>
                        <span className="pt-px text-caption tabular:hidden">{head[i]}</span>
                        {/* Leerzeichen für alle, die den Text ohne Gestaltung lesen: „2027 14,60 €“ statt „202714,60 €“. */}{' '}
                        <span>{cell}</span>
                      </>
                    )}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
