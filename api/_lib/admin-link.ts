import type { ValidLead } from './lead-validation.js';

/** Dieselben Wörter wie in src/pages/admin/address.ts. Ein Test prüft, dass der Link dort ankommt. */
const KIND: Record<ValidLead['type'], string> = {
  offer_lead: 'besichtigungen',
  contact: 'nachrichten',
  job_application: 'bewerbungen',
};

/** Adresse eines gespeicherten Eingangs in der Verwaltung. Zu sehen ist er nur nach der Anmeldung. */
export const adminLink = (type: ValidLead['type'], id: string) =>
  `https://www.ahad-cleaning.de/admin#eintrag=${KIND[type]}.${encodeURIComponent(id)}`;
