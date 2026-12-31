import { Outlet, useLocation } from 'react-router-dom';
import ErrorBoundary from './ErrorBoundary';
import Header from './Header';
import Footer from './Footer';
import PageProgress from './PageProgress';
import StickyCTA from './StickyCTA';
import WhatsAppButton from './WhatsAppButton';
import { CONVERSION_HIDDEN_PATHS, STICKY_CTA_HIDDEN_PATHS } from '@/lib/site';
import { cn } from '@/lib/utils';

export default function Layout() {
  const { pathname } = useLocation();
  // In den Formularen bleibt vom Fuß nur, was rechtlich nötig ist.
  const inForm = CONVERSION_HIDDEN_PATHS.some((path) => pathname.startsWith(path));
  // Der interne Bereich ist ein Arbeitsplatz, keine Werbeseite: ohne Menü, Anfrage-Knopf
  // und Fuß. Seine eigene Kopfzeile bringt er selbst mit.
  const internal = pathname.startsWith('/admin');

  return (
    // Intern füllt die Seite den Bildschirm genau: dvh, damit sie auch mit eingeblendeter Browserleiste nicht scrollt.
    <div className={cn('flex flex-col', internal ? 'min-h-dvh' : 'min-h-screen')}>
      <a
        href="#main-content"
        className="skip-link"
        lang="de"
        dir="ltr"
        // Als normaler Sprung stünde „#main-content“ im Verlauf: Die Dankeseite eines Formulars
        // verschwände, und in der Verwaltung gingen Filter und offene Anfrage verloren.
        // Dort führt der Sprung an der Liste vorbei in die Anfrage (RecordDetail.tsx).
        onClick={(event) => {
          event.preventDefault();
          (document.getElementById('anfrage') ?? document.getElementById('main-content'))?.focus();
        }}
      >
        Zum Inhalt springen
      </a>
      {!internal && <Header />}
      <PageProgress />
      {/* Kein globales Padding: Jede Seite bringt den Versatz für die feste Kopfzeile selbst mit. */}
      <main id="main-content" tabIndex={-1} className="flex-grow bg-white">
        {/* Geht eine Seite nicht auf, bleiben Menü und Fuß stehen; die nächste Seite versucht es neu. */}
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      {!internal && (
        <>
          <Footer compact={inForm} roomForBar={!STICKY_CTA_HIDDEN_PATHS.some((path) => pathname.startsWith(path))} />
          <StickyCTA />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
}
