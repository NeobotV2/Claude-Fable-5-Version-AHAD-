import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { buildSemicolonCsv } from '@/lib/csv';
import { cn } from '@/lib/utils';
import type { Feed } from './feed';
import { AREA, AREAS, CSV_COLUMNS, type AdminRecord, type Area } from './records';

/** CSV mit Semikolon und BOM: öffnet mit richtigen Umlauten in deutschem Excel. */
function downloadCsv(area: Area, items: readonly AdminRecord[]) {
  const csv = buildSemicolonCsv(CSV_COLUMNS[area], items.map((item) => item.csv));
  const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${AREA[area].name.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

/** Was die Datei enthält. Eine „0“ stünde für „keine“, nicht für „noch nicht da“. */
const contents = ({ state, records, end }: Feed) =>
  state === 'ready' || records.length > 0 ? `${end ? 'die neuesten ' : ''}${records.length}` : 'nicht geladen';

/** Je Art eine Datei, weil sie verschiedene Spalten haben. Exportiert wird, was geladen ist. */
export default function ExportMenu({ feeds }: { feeds: Record<Area, Feed> }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={box}
      // Mit Tab hinaus schließt auch. Safari meldet beim Klick kein Ziel; dann schließt der Klick selbst.
      onBlur={({ currentTarget, relatedTarget }) => relatedTarget && !currentTarget.contains(relatedTarget) && setOpen(false)}
      // ms-auto: Auch in einer eigenen Zeile steht der Knopf rechts, das Menü bleibt damit im Bild.
      className="relative ms-auto"
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex min-h-11 items-center gap-1.5 whitespace-nowrap text-body-sm font-semibold text-accent transition-colors hover:text-accent-dark"
      >
        CSV exportieren
        <ChevronDown size={16} className={cn('transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>
      {open && (
        <ul className="absolute end-0 top-full z-20 w-72 max-w-[calc(100vw-2rem)] border border-line bg-white py-1 shadow-lifted">
          {AREAS.map((area) => (
            <li key={area}>
              <button
                type="button"
                disabled={feeds[area].records.length === 0}
                onClick={() => {
                  downloadCsv(area, feeds[area].records);
                  setOpen(false);
                  button.current?.focus();
                }}
                className="flex min-h-11 w-full items-center justify-between gap-4 px-4 text-start text-body-sm font-semibold text-navy transition-colors hover:bg-paper focus-visible:-outline-offset-2 disabled:font-normal disabled:text-slate"
              >
                {AREA[area].name}
                <span className="font-normal text-slate">{contents(feeds[area])}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
