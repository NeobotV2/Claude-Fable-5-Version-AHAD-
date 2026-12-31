import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { useMainCtaInView } from '@/lib/main-cta';
import { ctaFor, STICKY_CTA_HIDDEN_PATHS as HIDDEN_PATHS, SITE } from '@/lib/site';
import ButtonLink, { buttonClasses } from '@/components/ui/Button';

/**
 * Feste Leiste auf dem Handy: Anruf und Anfrage bleiben erreichbar.
 * Erscheint nach dem ersten Bildschirm und fehlt auf Formularseiten. Ab 640 px steht
 * derselbe Knopf in der Kopfzeile, und am Seitenende hat die Seite einen eigenen:
 * Dort wäre die Leiste doppelt.
 */
export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();
  const cta = ctaFor(pathname);
  const mainCtaInView = useMainCtaInView(pathname);
  const hidden = mainCtaInView || HIDDEN_PATHS.some((p) => pathname.startsWith(p));

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible || hidden || !cta) return null;

  return (
    <div
      data-page-action="mobile-sticky-cta"
      className="fixed bottom-0 inset-x-0 z-40 sm:hidden pb-[env(safe-area-inset-bottom)] bg-white border-t border-line animate-slide-up"
    >
      {/* auto+1fr statt 50/50: „Anrufen“ kompakt, der wichtigere Knopf bekommt die Restbreite
          und bleibt so auf gängigen Handys einzeilig. */}
      <div className="px-4 py-3 grid grid-cols-[auto_1fr] gap-3">
        <a href={SITE.phoneHref} aria-label={`AHAD Cleaning anrufen: ${SITE.phone}`} className={buttonClasses('outline', 'md', 'px-4 text-sm')}>
          <Phone size={17} className="flex-shrink-0" aria-hidden="true" />
          Anrufen
        </a>
        <ButtonLink to={cta.to} className="px-2 text-sm leading-snug">
          {cta.label}
        </ButtonLink>
      </div>
    </div>
  );
}
