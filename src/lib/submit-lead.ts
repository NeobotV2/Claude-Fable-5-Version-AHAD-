import { readAttribution, rememberAttribution } from './analytics';
import { plainDigits } from './phone';

/**
 * Gemeinsamer Übermittlungsweg für Kontaktformular, Angebots- und Karriere-Funnel.
 * Bündelt, was vorher dreifach kopiert war: Idempotenzschlüssel, JSON-Parsing,
 * Fehlerklassen des Servers (Feldfehler, Rate-Limit, Schlüsselkonflikt).
 */
export type LeadType = 'contact' | 'offer_lead' | 'job_application';

export type SubmitLeadResult =
  | { ok: true; duplicate: boolean; notificationSent: boolean; confirmationSent: boolean }
  | { ok: false; kind: 'validation'; message: string; fields: Record<string, string> }
  | { ok: false; kind: 'rate_limited' | 'rejected' | 'network'; message: string; code: string };

type ApiPayload = {
  success?: boolean;
  accepted?: boolean;
  duplicate?: boolean;
  notificationSent?: boolean;
  /** Der Absender hat eine Eingangsbestätigung per E-Mail bekommen. */
  confirmationSent?: boolean;
  error?: { code?: string; message?: string; fields?: Record<string, string> };
};

const FIELD_LABELS: Record<string, string> = {
  contactPerson: 'Name',
  company: 'Unternehmen',
  companyName: 'Unternehmen',
  email: 'E-Mail',
  phone: 'Telefon',
  message: 'Nachricht',
  serviceType: 'Leistung',
  services: 'Leistungen',
  objectType: 'Objektart',
  areaSize: 'Fläche',
  frequency: 'Häufigkeit',
  location: 'Einsatzort',
  preferredTime: 'Zeitfenster',
  name: 'Name',
  startDate: 'Startdatum',
  jobType: 'Stelle',
  department: 'Bereich',
  mobility: 'Mobilität',
  experience: 'Erfahrung',
};

/** Länger als die Funktion auf dem Server regulär braucht (Speichern, zwei E-Mails). */
const SUBMIT_TIMEOUT_MS = 30_000;

export const GENERIC_SUBMIT_ERROR =
  'Die Anfrage konnte nicht übermittelt werden. Bitte versuchen Sie es erneut oder rufen Sie uns direkt an.';

export function newIdempotencyKey(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Aktuelle Attribution (Session) – fällt auf einen frischen Datensatz zurück. */
export function currentAttribution() {
  return readAttribution() || rememberAttribution(window.location.href);
}

/** Serverseitige Feldfehler als lesbaren Hinweis („E-Mail: Ungültige E-Mail-Adresse.“). */
export function describeFieldErrors(fields: Record<string, string>): string {
  return Object.entries(fields)
    .filter(([field]) => field !== 'formStartedAt' && field !== 'attribution' && field !== 'privacyNoticeAccepted')
    .map(([field, message]) => `${FIELD_LABELS[field] ?? field}: ${message}`)
    .join(' ');
}

export async function submitLead(input: {
  type: LeadType;
  /** Formulardaten des jeweiligen Typs – serverseitig vollständig validiert. */
  data: object;
  website: string;
  formStartedAt: number;
  /** Ref-artiger Halter, damit der Schlüssel über Wiederholungen stabil bleibt. */
  idempotency: { current: string };
  keyPrefix: string;
}): Promise<SubmitLeadResult> {
  input.idempotency.current ||= newIdempotencyKey(input.keyPrefix);
  // Sonst weist der Server gültige Nummern ab, die auf einer arabischen Tastatur getippt
  // oder mit unsichtbaren Zeichen aus einer anderen App kopiert wurden.
  const data =
    'phone' in input.data && typeof input.data.phone === 'string'
      ? { ...input.data, phone: plainDigits(input.data.phone) }
      : input.data;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    let response: Response;
    // Ohne Grenze bliebe bei hängender Verbindung ewig „Wird übermittelt…“ stehen.
    // Eine Wiederholung nutzt denselben Schlüssel und erzeugt keine doppelte Anfrage.
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
    try {
      response = await fetch('/api/send-email', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': input.idempotency.current },
        body: JSON.stringify({
          type: input.type,
          data,
          website: input.website,
          formStartedAt: input.formStartedAt,
          idempotencyKey: input.idempotency.current,
        }),
      });
    } catch {
      return { ok: false, kind: 'network', message: GENERIC_SUBMIT_ERROR, code: controller.signal.aborted ? 'TIMEOUT' : 'NETWORK' };
    } finally {
      window.clearTimeout(timeout);
    }

    const result = (await response.json().catch(() => null)) as ApiPayload | null;
    if (response.ok && result?.success === true && result.accepted === true) {
      return {
        ok: true,
        duplicate: result.duplicate === true,
        notificationSent: result.notificationSent === true,
        confirmationSent: result.confirmationSent === true,
      };
    }

    const code = result?.error?.code;
    if (response.status === 409 && code === 'IDEMPOTENCY_REUSE' && attempt === 0) {
      // Der Schlüssel gehört zu einem früher gespeicherten, inzwischen geänderten
      // Datensatz (z. B. Antwort verloren, dann Eingabe korrigiert): neuer Schlüssel,
      // genau eine Wiederholung – statt dauerhaft in den Fehler zu laufen.
      input.idempotency.current = newIdempotencyKey(input.keyPrefix);
      continue;
    }
    if (response.status === 400 && code === 'VALIDATION_ERROR') {
      return {
        ok: false,
        kind: 'validation',
        message: result?.error?.message || 'Bitte prüfen Sie Ihre Eingaben.',
        fields: result?.error?.fields ?? {},
      };
    }
    if (response.status === 429) {
      return {
        ok: false,
        kind: 'rate_limited',
        message: 'Zu viele Anfragen in kurzer Zeit. Bitte versuchen Sie es in einer Minute erneut oder rufen Sie uns an.',
        code: 'RATE_LIMITED',
      };
    }
    // Fehlercode des Servers (oder HTTP-Status) mitgeben, damit ein Abbruch im
    // Formular benennbar ist, statt nur „hat nicht geklappt“.
    return { ok: false, kind: 'rejected', message: GENERIC_SUBMIT_ERROR, code: code || `HTTP_${response.status}` };
  }

  return { ok: false, kind: 'rejected', message: GENERIC_SUBMIT_ERROR, code: 'IDEMPOTENCY_REUSE' };
}
