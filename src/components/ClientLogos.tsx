import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { CLIENT_REFERENCES, type ClientReference } from '@/lib/site';
import { intrinsicSizeFor } from '@/lib/images';

/**
 * Logos der Referenzkunden — als Laufband (Startseite) oder als ruhiges Raster
 * (Referenzen, Unternehmen).
 *
 * Zeigt nur Referenzen MIT freigegebenem Logo (Einträge ohne Logo werden
 * ausgeblendet). Alle Logos werden in eine einheitliche Box normiert
 * (gleiche Höhe, gedeckelte Breite) — so wirken unterschiedlich
 * proportionierte Logos optisch gleich groß. Logos ohne erkennbaren Schriftzug
 * bekommen ihren Kurznamen daneben.
 *
 * WICHTIG: Nur Logos von Kunden verwenden, die der Nennung zugestimmt haben.
 */
const REFERENCES = CLIENT_REFERENCES.filter((r) => r.logo);

function ClientLogo({ item, inline = false }: { item: ClientReference; inline?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <li className={inline ? 'h-12 flex items-center gap-2.5 shrink-0' : 'h-12 flex items-center gap-2.5 min-w-0'}>
      {item.logo && !failed ? (
        <>
          {/* Farbig statt grau: in Graustufen waren kleine Logos kaum zu erkennen. */}
          <img
            src={item.logo}
            alt={item.name}
            {...intrinsicSizeFor(item.logo)}
            title={item.name}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            draggable={false}
            className={`h-full w-auto object-contain object-left select-none ${item.caption ? 'max-w-[3.25rem]' : 'max-w-[8.5rem]'}`}
          />
          {item.caption && (
            // Im Raster darf der Name umbrechen, sonst ragt er in die Nachbarspalte.
            <span aria-hidden="true" className={`font-semibold text-body-sm text-navy leading-tight ${inline ? 'whitespace-nowrap' : ''}`}>
              {item.caption}
            </span>
          )}
        </>
      ) : (
        <span title={item.name} className="font-semibold text-sm text-navy/60 leading-tight">
          {item.name}
        </span>
      )}
    </li>
  );
}

/** Gilt für die ganze Website: Wer das Band einmal anhält, will es nicht auf jeder Seite wieder tun. */
let marqueePaused = false;

interface ClientLogosProps {
  /** Laufband (Startseite, Leistungen, Orte) oder statisches Raster. */
  layout?: 'marquee' | 'grid';
  /** Kopfzeile mit Link „Alle Referenzen“; im Raster steht sie nur mit diesem Link. */
  allLink?: boolean;
}

/** Kopfzeile über den Logos: links die Beschriftung, rechts Link und Pause-Knopf. */
function LogosHeader({ allLink, children }: { allLink: boolean; children?: ReactNode }) {
  return (
    <div className="container-page mb-4 flex min-h-11 items-center justify-between gap-4">
      <p className="font-semibold text-navy">Einige unserer Auftraggeber</p>
      <div className="flex items-center gap-2">
        {allLink && (
          <Link to="/referenzen" className="text-link text-body-sm min-[340px]:whitespace-nowrap">
            Alle Referenzen
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
        {children}
      </div>
    </div>
  );
}

export default function ClientLogos({ layout = 'grid', allLink = false }: ClientLogosProps) {
  const [paused, setPaused] = useState(marqueePaused);
  if (REFERENCES.length === 0) return null;

  if (layout === 'marquee') {
    // Zwei identische Reihen laufen nacheinander durch; die zweite ist nur die
    // optische Fortsetzung und für Vorleseprogramme ausgeblendet. Pausiert bei
    // Maus über den Logos und per Knopf; bei „Bewegung reduzieren“
    // steht das Band still, und die Logos brechen in Zeilen um.
    return (
      <div className="marquee" data-paused={paused ? 'true' : 'false'}>
        <LogosHeader allLink={allLink}>
          <button
            type="button"
            onClick={() => {
              marqueePaused = !paused;
              setPaused(marqueePaused);
            }}
            aria-label={paused ? 'Logoband weiterlaufen lassen' : 'Logoband anhalten'}
            title={paused ? 'Logoband weiterlaufen lassen' : 'Logoband anhalten'}
            className="-me-3 grid h-11 w-11 shrink-0 motion-reduce:hidden place-items-center text-slate transition-colors hover:text-navy"
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </LogosHeader>
        <div className="marquee-track" role="region" aria-label="Referenzkunden von AHAD Cleaning">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-row" aria-hidden={copy > 0 || undefined}>
              {REFERENCES.map((ref) => (
                <ClientLogo key={ref.name} item={ref} inline />
              ))}
            </ul>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      {allLink && <LogosHeader allLink />}
      <ul
        className="container-page grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-10 gap-y-8 items-center"
        aria-label="Referenzkunden von AHAD Cleaning"
      >
        {REFERENCES.map((ref) => (
          <ClientLogo key={ref.name} item={ref} />
        ))}
      </ul>
    </>
  );
}
