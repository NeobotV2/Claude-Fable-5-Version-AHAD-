// Eigene kleine Datei: Seiten, die nur die Sprachnamen zeigen, laden so nicht alle Übersetzungen mit.
export type Language = 'de' | 'ar' | 'tr' | 'ru' | 'ro' | 'pl' | 'it' | 'uk' | 'el' | 'fr' | 'en';

export const languages: { id: Language; label: string; rtl?: boolean }[] = [
  { id: 'de', label: 'Deutsch' },
  { id: 'en', label: 'English' },
  { id: 'ar', label: 'العربية', rtl: true },
  { id: 'tr', label: 'Türkçe' },
  { id: 'ru', label: 'Русский' },
  { id: 'uk', label: 'Українська' },
  { id: 'pl', label: 'Polski' },
  { id: 'ro', label: 'Română' },
  { id: 'it', label: 'Italiano' },
  { id: 'el', label: 'Ελληνικά' },
  { id: 'fr', label: 'Français' },
];
