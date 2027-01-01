import { useEffect, useState } from 'react';
import { auth, sendEmailVerification, type FirebaseUser } from '@/firebase';
import { Button } from '@/components/ui/Button';
import { errorCode } from './feed';

/**
 * Angemeldet, aber die Firestore-Regeln lassen das Konto nicht lesen. Sie verlangen eine bestätigte
 * Adresse, und Firebase verlässt sich bei Google nur auf @gmail.com. Jede andere freigeschaltete
 * Adresse muss deshalb einmal per Mail bestätigt werden.
 */

/** Ist die Adresse inzwischen bestätigt, steht das erst im nächsten Anmelde-Token. Damit neu laden. */
async function enterIfConfirmed(user: FirebaseUser) {
  await user.reload();
  if (!user.emailVerified || (await user.getIdTokenResult()).claims.email_verified) return;
  await user.getIdToken(true);
  window.location.reload();
}

type Mail = 'idle' | 'sent' | 'open';

export default function NoAccess({ user, onSignOut }: { user: FirebaseUser; onSignOut: () => void }) {
  const [mail, setMail] = useState<Mail>('idle');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Der Link aus der Mail führt in einem neuen Tab hierher: Dort geht es ohne weiteren Klick weiter.
  useEffect(() => {
    enterIfConfirmed(user).catch((reason) => console.error('Token refresh failed', reason));
  }, [user]);

  const run = async (next: Mail, step: () => Promise<void>) => {
    if (busy) return;
    setError('');
    setBusy(true);
    try {
      await step();
      setMail(next);
    } catch (reason) {
      console.error('Email verification failed', reason);
      const code = errorCode(reason);
      setError(
        code === 'auth/too-many-requests'
          ? 'Gerade wurden zu viele Mails angefordert. Bitte in einigen Minuten erneut versuchen.'
          : `Das hat nicht geklappt. Bitte Verbindung prüfen und erneut versuchen.${code && ` (${code})`}`,
      );
    } finally {
      setBusy(false);
    }
  };
  const send = () =>
    run('sent', () => {
      auth.languageCode = 'de';
      return sendEmailVerification(user, { url: `${window.location.origin}/admin` });
    });
  const proceed = () => run('open', () => enterIfConfirmed(user));

  return (
    <div className="max-w-2xl px-gutter py-10 sm:px-gutter-sm lg:px-5">
      <p role="alert" className="font-semibold text-danger">
        Dieses Konto ({user.email}) hat keinen Zugriff auf die Anfragen.
      </p>
      {!user.emailVerified && (
        <p className="mt-4 text-slate">
          Die Adresse ist noch nicht bestätigt. Ist sie für die Verwaltung freigeschaltet, genügt es, sie einmal per Mail zu bestätigen.
        </p>
      )}
      <p role="status" className="text-navy not-empty:mt-4">
        {mail === 'sent' && `Mail an ${user.email} gesendet. Bitte den Link darin öffnen. Kommt nichts an, im Spam-Ordner nachsehen.`}
        {mail === 'open' && !user.emailVerified && 'Die Adresse ist noch nicht bestätigt. Bitte zuerst den Link in der Mail öffnen.'}
      </p>
      <p role="alert" className="font-medium text-danger not-empty:mt-4">
        {error}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {!user.emailVerified &&
          (mail === 'idle' ? (
            <Button onClick={() => void send()} aria-disabled={busy}>
              Bestätigungs-Mail senden
            </Button>
          ) : (
            <Button onClick={() => void proceed()} aria-disabled={busy}>
              Link geöffnet, weiter
            </Button>
          ))}
        <Button variant="outline" onClick={onSignOut}>
          Mit anderem Konto anmelden
        </Button>
      </div>
    </div>
  );
}
