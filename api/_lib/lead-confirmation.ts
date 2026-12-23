/**
 * Eingangsbestätigung an den Absender einer Anfrage.
 *
 * Die Adresse stammt aus einem öffentlichen Formular und kann jemand anderem
 * gehören. Deshalb:
 * - kein frei eingegebener Text in der Mail (Name, Nachricht, Ort), nur Werte aus
 *   den festen Auswahllisten – das Formular taugt so nicht zum Versand fremder Inhalte
 * - höchstens eine Bestätigung je Adresse, Formular und Tag (Idempotenzschlüssel)
 * - Versand nur über die eigene, bei Resend bestätigte Domain
 */
import { createHash } from 'node:crypto';
import type { ValidLead } from './lead-validation.js';

const OWN_DOMAIN = 'ahad-cleaning.de';
const REPLY_TO = 'info@ahad-cleaning.de';

export interface ConfirmationMail {
  to: string;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  idempotencyKey: string;
}

/** Absenderdomain aus „Name <adresse>“ oder „adresse“. */
export function senderDomain(from: string): string {
  const address = from.match(/<([^<>]+)>\s*$/)?.[1] ?? from;
  return address.trim().toLowerCase().split('@')[1] ?? '';
}

/**
 * Absender der Bestätigung: `RESEND_FROM`, sobald es auf der eigenen Domain liegt, sonst
 * die Firmenadresse. Die internen Mails behalten unabhängig davon ihren Absender: Ist die
 * Domain bei Resend (noch) nicht bestätigt, fällt nur die Bestätigung aus, nie die Meldung
 * an AHAD.
 */
export function confirmationSender(configured: string | undefined): string {
  const value = configured?.trim() ?? '';
  return confirmationEnabled(value, undefined) ? value : `AHAD Cleaning <${REPLY_TO}>`;
}

export function confirmationEnabled(from: string | undefined, flag: string | undefined): boolean {
  if (flag?.trim().toLowerCase() === 'off') return false;
  const domain = senderDomain(from ?? '');
  return domain === OWN_DOMAIN || domain.endsWith(`.${OWN_DOMAIN}`);
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const FOOTER = [
  'AHAD Cleaning Company GmbH',
  'Max-Planck-Straße 11, 78052 Villingen-Schwenningen',
  'Geschäftsführerin: Nurhan Yerlikaya',
  'Amtsgericht Freiburg im Breisgau, HRB 712961',
];

export function confirmationFor(
  lead: ValidLead,
  options: { from: string | undefined; flag?: string; now?: Date },
): ConfirmationMail | null {
  if (lead.type === 'job_application' || !lead.data.email) return null;
  if (!options.from || !confirmationEnabled(options.from, options.flag)) return null;

  const offer = lead.type === 'offer_lead';
  const summary: [string, string][] = offer
    ? [
        ['Objekt', lead.data.objectType],
        ['Leistungen', lead.data.services.join(', ')],
        ['Fläche', lead.data.areaSize],
        ['Häufigkeit', lead.data.frequency],
      ]
    : [];
  const steps = offer
    ? [
        'Wir prüfen Ihre Angaben.',
        'Wir melden uns persönlich und stimmen den Termin für die Besichtigung ab. Sie ist kostenlos und unverbindlich.',
        'Nach der Besichtigung erstellen wir Ihr Angebot.',
      ]
    : ['Wir prüfen Ihre Nachricht.', 'Wir melden uns persönlich bei Ihnen.'];
  const intro = offer
    ? 'vielen Dank für Ihre Anfrage. Sie ist bei uns eingegangen.'
    : 'vielen Dank für Ihre Nachricht. Sie ist bei uns eingegangen.';
  const contact =
    'Möchten Sie etwas ergänzen? Antworten Sie auf diese E-Mail oder rufen Sie an: +49 7721 944 79 15 (Mo–Fr, 08:00–17:00 Uhr).';
  const notYou = 'Sie haben uns nicht geschrieben? Dann wurde Ihre Adresse irrtümlich angegeben. Sie können diese E-Mail ignorieren.';

  const text = [
    'Guten Tag,',
    intro,
    ...(summary.length ? [`Ihre Auswahl:\n${summary.map(([label, value]) => `${label}: ${value}`).join('\n')}`] : []),
    `So geht es weiter:\n${steps.map((step, index) => `${index + 1}. ${step}`).join('\n')}`,
    contact,
    'Freundliche Grüße\nIhr Team von AHAD Cleaning',
    notYou,
    FOOTER.join('\n'),
  ].join('\n\n');

  const paragraph = (value: string) => `<p style="margin:0 0 16px">${escapeHtml(value)}</p>`;
  const html = `<div lang="de" style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#0B2240;max-width:560px;padding:24px">
${paragraph('Guten Tag,')}
${paragraph(intro)}
${summary.length ? `<table role="presentation" style="border-collapse:collapse;margin:0 0 16px">${summary
    .map(([label, value]) => `<tr><td style="padding:4px 16px 4px 0;color:#4B5563;vertical-align:top">${escapeHtml(label)}</td><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`)
    .join('')}</table>` : ''}
<p style="margin:0 0 8px"><strong>So geht es weiter</strong></p>
<ol style="margin:0 0 16px;padding-left:20px">${steps.map((step) => `<li style="margin:0 0 6px">${escapeHtml(step)}</li>`).join('')}</ol>
${paragraph(contact)}
<p style="margin:0 0 24px">Freundliche Grüße<br>Ihr Team von AHAD Cleaning</p>
<p style="margin:0 0 12px;font-size:13px;color:#4B5563">${escapeHtml(notYou)}</p>
<p style="margin:0;padding-top:12px;border-top:1px solid #DCE3EA;font-size:13px;color:#4B5563">${FOOTER.map(escapeHtml).join('<br>')}</p>
</div>`;

  const day = (options.now ?? new Date()).toISOString().slice(0, 10);
  const recipientKey = createHash('sha256').update(`${lead.type}:${lead.data.email}:${day}`).digest('base64url').slice(0, 40);
  return {
    to: lead.data.email,
    from: options.from,
    replyTo: REPLY_TO,
    subject: offer ? 'Ihre Anfrage bei AHAD Cleaning ist eingegangen' : 'Ihre Nachricht an AHAD Cleaning ist eingegangen',
    text,
    html,
    idempotencyKey: `confirm/${recipientKey}`,
  };
}
