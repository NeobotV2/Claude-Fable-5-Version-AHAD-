import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { SITE } from '@/lib/site';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  recovering: boolean;
}

const RELOAD_GUARD_KEY = 'ahad:chunk-reload';

/**
 * Erkennt fehlgeschlagene dynamische Imports. Typischer Fall: Ein neuer Deploy
 * vergibt neue gehashte Chunk-Dateinamen; ein bereits geöffneter Tab fragt dann
 * eine alte, nicht mehr existierende Datei an → der lazy-Import schlägt fehl.
 */
function isChunkLoadError(error?: Error | null): boolean {
  if (!error) return false;
  const text = `${error.name}: ${error.message}`;
  return /ChunkLoadError|Loading chunk|dynamically imported module|Importing a module script failed|Failed to fetch/i.test(
    text,
  );
}

/** Einmaliges automatisches Neuladen erlauben (Schutz gegen Endlosschleife). */
function canReloadOnce(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_GUARD_KEY) || '0');
    return Date.now() - last > 10000;
  } catch {
    return false;
  }
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, recovering: false };
  }

  public static getDerivedStateFromError(error: Error): State {
    // Chunk-Ladefehler heilen wir still durch einmaliges Neuladen, statt dem
    // Nutzer die Fehlerseite zu zeigen.
    return { hasError: true, recovering: isChunkLoadError(error) && canReloadOnce() };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (this.state.recovering && typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
      } catch {
        /* sessionStorage nicht verfügbar — dann zeigt render() die Fehlerseite */
      }
      window.location.reload();
      return;
    }
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      // Neutraler Übergang, während mit frischen Dateien neu geladen wird.
      if (this.state.recovering) {
        return (
          <div className="flex min-h-[80vh] items-center justify-center bg-paper p-4 pt-20">
            <p role="status" className="text-slate">
              Die Seite wird aktualisiert …
            </p>
          </div>
        );
      }

      // Die technische Meldung steht in der Konsole (componentDidCatch), nicht auf der Seite.
      return (
        <div className="flex min-h-[80vh] items-center justify-center bg-paper p-4 pt-20">
          <div className="w-full max-w-md border border-line bg-white p-8">
            <h1 className="text-2xl font-bold text-navy">Die Seite konnte nicht geladen werden</h1>
            <p className="mt-3 mb-6 leading-relaxed text-slate">
              Bitte laden Sie die Seite neu. Wenn der Fehler bleibt, rufen Sie uns an:{' '}
              <a href={SITE.phoneHref} className="inline-link whitespace-nowrap">
                {SITE.phone}
              </a>{' '}
              <span className="whitespace-nowrap">({SITE.hours}).</span>
            </p>
            <Button size="lg" className="w-full" onClick={() => window.location.reload()}>
              Seite neu laden
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
