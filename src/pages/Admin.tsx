import { useEffect, useRef, useState } from 'react';
import { auth, googleProvider, onAuthStateChanged, signInWithPopup, type FirebaseUser } from '@/firebase';
import Logo from '@/components/Logo';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/Button';
import { errorCode } from './admin/feed';
import Inbox from './admin/Inbox';

export default function Admin() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [checkingAccount, setCheckingAccount] = useState(true);
  const signedIn = useRef(false);

  useEffect(
    // Zugriffsschutz liegt bewusst NICHT im Client: Welche Konten lesen dürfen,
    // entscheiden allein die Firestore-Sicherheitsregeln (siehe firestore.rules).
    () =>
      onAuthStateChanged(auth, (firebaseUser) => {
        // Abgemeldet, hier oder in einem anderen Tab: Firestore behält Geladenes im Arbeitsspeicher.
        // Erst neu laden leert ihn für das nächste Konto an diesem Gerät.
        if (!firebaseUser && signedIn.current) return window.location.replace('/admin');
        signedIn.current = Boolean(firebaseUser);
        setUser(firebaseUser);
        setCheckingAccount(false);
      }),
    [],
  );

  if (checkingAccount) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        {/* Auch der Ladezweig braucht SEO: Er ist es, der beim Vorrendern
            ausgeliefert wird — ohne ihn bleibt der Seitentitel leer. */}
        <SEO title="Admin | AHAD Cleaning" description="Geschützter Verwaltungsbereich von AHAD Cleaning." noindex />
        <p role="status" className="text-slate">
          Anmeldung wird geprüft …
        </p>
      </div>
    );
  }

  // Je Konto ein eigener Eingang: Vom vorigen bleibt nichts stehen.
  return user ? <Inbox key={user.uid} user={user} /> : <Login />;
}

function Login() {
  const [state, setState] = useState<{ pending: boolean; error: string }>({ pending: false, error: '' });

  const handleLogin = async () => {
    if (state.pending) return;
    setState({ pending: true, error: '' });
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login error:', error);
      const code = errorCode(error);
      setState({
        pending: false,
        error:
          code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request'
            ? 'Anmeldung abgebrochen.'
            : code === 'auth/popup-blocked'
              ? 'Der Browser hat das Anmeldefenster blockiert. Bitte Pop-ups für diese Seite erlauben und erneut anmelden.'
              : // Der Code sagt, woran es liegt, z. B. eine nicht freigegebene Adresse oder ein gesperrtes Konto.
                `Anmeldung fehlgeschlagen. Bitte Verbindung prüfen und erneut versuchen.${code && ` (${code})`}`,
      });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper p-4">
      <SEO title="Anmelden | AHAD Cleaning" description="Geschützter Verwaltungsbereich von AHAD Cleaning." noindex />
      <div className="w-full max-w-sm border border-line bg-white p-8">
        <Logo size={34} />
        <h1 className="mt-8 text-2xl font-bold text-navy">Anfragen und Bewerbungen</h1>
        <p className="mt-2 mb-6 text-slate">Nur für freigeschaltete Google-Konten.</p>
        <Button size="lg" onClick={handleLogin} aria-disabled={state.pending} className="w-full">
          {state.pending ? 'Anmeldung läuft …' : 'Mit Google anmelden'}
        </Button>
        {state.error && (
          <p role="alert" className="mt-4 text-body-sm font-medium text-danger">
            {state.error}
          </p>
        )}
      </div>
    </div>
  );
}
