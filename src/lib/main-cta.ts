import { useEffect, useState } from 'react';

/**
 * Ein gefüllter Knopf je Ansicht: true, solange ein Hauptknopf der Seite zu sehen ist
 * (`data-main-cta`, etwa im Seitenkopf oder am Schluss). Dann ist derselbe Knopf in der
 * Kopfzeile nur umrandet, und die feste Leiste am Handy macht Platz.
 *
 * null, bis gemessen ist: So lange entscheidet index.css nach dem Aufbau der Seite,
 * damit der Knopf in der Kopfzeile beim Laden nicht umspringt.
 */
export function useMainCtaInView(pathname: string): boolean | null {
  const [inView, setInView] = useState<boolean | null>(null);

  useEffect(() => {
    const buttons = document.querySelectorAll('[data-main-cta]');
    if (buttons.length === 0) return setInView(false);
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setInView(visible.size > 0);
      },
      // Was unter der festen Kopfzeile verschwunden ist, zählt nicht mehr.
      { rootMargin: '-64px 0px 0px' },
    );
    buttons.forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [pathname]);

  return inView;
}
