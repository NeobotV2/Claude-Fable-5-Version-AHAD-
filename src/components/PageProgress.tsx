import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** Kürzere Wartezeiten nimmt niemand wahr; ein aufblitzender Balken würde nur stören. */
const SHOW_AFTER_MS = 250;

/**
 * Schmaler Balken unter der Kopfzeile, wenn die nächste Seite auf sich warten lässt.
 * React Router lässt die alte Seite stehen, bis die neue geladen ist. Bei langsamer
 * Verbindung sähe es sonst aus, als sei der Klick nicht angekommen.
 */
export default function PageProgress() {
  // Wechselt erst mit der neuen Seite; die Adresszeile ist dann schon weiter.
  const { pathname } = useLocation();
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    setWaiting(false);
    const shown = window.location.pathname;
    let timer = 0;
    const check = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setWaiting(window.location.pathname !== shown), SHOW_AFTER_MS);
    };
    document.addEventListener('click', check);
    window.addEventListener('popstate', check);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('click', check);
      window.removeEventListener('popstate', check);
    };
  }, [pathname]);

  // Der leere Bereich bleibt im DOM, damit Vorleseprogramme die Meldung mitbekommen.
  return (
    <div role="status" lang="de" className="pointer-events-none fixed inset-x-0 top-16 z-50">
      {waiting && (
        <>
          <div className="h-0.5 origin-left animate-page-progress bg-accent" />
          <span className="sr-only">Seite wird geladen …</span>
        </>
      )}
    </div>
  );
}
