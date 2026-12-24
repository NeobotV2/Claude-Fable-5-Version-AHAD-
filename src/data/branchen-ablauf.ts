/**
 * Ablauf und Reinigungsrhythmus je Branche. Getrennt von branchen.tsx, weil nur
 * die Branchenseiten diese Texte brauchen.
 *
 * Feste Kalenderfristen stehen hier nur, wo sie auch auf den Leistungsseiten
 * genannt sind (Glas, Fassade, Grundreinigung). Sonst nennen wir, wonach sich
 * der Rhythmus richtet.
 */
export interface BranchenAblauf {
  steps: readonly { title: string; text: string }[];
  rhythm: readonly { area: string; text: string; to?: string }[];
}

export const BRANCHEN_ABLAUF: Record<string, BranchenAblauf> = {
  'industrie-produktion': {
    steps: [
      { title: 'Besichtigung', text: 'Wir erfassen Flächen, Anlagen, Schichtzeiten und Risikobereiche.' },
      { title: 'Abstimmung', text: 'Objektleitung und Produktionsleitung legen Reinigungsfenster und Freigaben fest.' },
      { title: 'Einweisung', text: 'Das feste Team wird unterwiesen und in Ihrem Objekt eingearbeitet.' },
      { title: 'Reinigung und Nachweis', text: 'Wir reinigen nach Plan, kontrollieren und dokumentieren für Ihre Audits.' },
    ],
    rhythm: [
      { area: 'Hallenböden und Verkehrswege', text: 'Begleitend zur Schicht, je nach Verkehr und Verschmutzung.' },
      {
        area: 'Maschinen und Anlagen',
        text: 'Nach Herstellerangaben: im Betrieb, im Teilstillstand oder in der Betriebsruhe.',
        to: '/leistungen/maschinenreinigung',
      },
      { area: 'Sanitär- und Sozialräume', text: 'Fester Rhythmus, abgestimmt auf die Schichten.' },
      {
        area: 'Gruben, Förderanlagen, Grundreinigung',
        text: 'Im geplanten Stillstand, zum Beispiel zwischen den Jahren.',
        to: '/leistungen/sonderreinigung-stillstandsservice',
      },
    ],
  },
  medizintechnik: {
    steps: [
      { title: 'Besichtigung', text: 'Wir nehmen Zonen, Wege, SOPs und Hygieneplan auf.' },
      { title: 'Vorgaben übernehmen', text: 'Ihre Anforderungen kommen in unsere Reinigungspläne und Checklisten.' },
      { title: 'Einweisung', text: 'Das feste Team wird nach Ihren Verhaltensregeln eingewiesen, mit Nachweis.' },
      { title: 'Reinigung und Nachweis', text: 'Wir dokumentieren die Leistung je Zone und begleiten auf Wunsch Ihr Audit.' },
    ],
    rhythm: [
      { area: 'Produktion und Labore', text: 'Nach Ihrem Hygieneplan und Ihren SOPs.' },
      { area: 'Schleusen und Umkleiden', text: 'Nach Ihrer Zonenlogik, mit dokumentiertem Ablauf.' },
      {
        area: 'Büros und Nebenräume',
        text: 'Fester Rhythmus nach Nutzung der Räume.',
        to: '/leistungen/unterhaltsreinigung',
      },
      {
        area: 'Fenster und Glasflächen',
        text: 'Bei Bürogebäuden mindestens zwei- bis viermal im Jahr.',
        to: '/leistungen/glas-fassadenreinigung',
      },
    ],
  },
  'buero-verwaltung': {
    steps: [
      { title: 'Besichtigung', text: 'Wir erfassen Räume, Nutzung und mögliche Reinigungszeiten.' },
      { title: 'Festpreis', text: 'Sie erhalten ein Leistungsverzeichnis: welche Arbeit, wie oft, zu welchem Preis.' },
      { title: 'Start', text: 'Ein festes Team übernimmt, geführt von Ihrer Objektleitung.' },
      { title: 'Kontrolle', text: 'Wir prüfen regelmäßig und passen den Plan an, wenn sich die Nutzung ändert.' },
    ],
    rhythm: [
      { area: 'Sanitärräume', text: 'Fester Rhythmus, dazu Zwischenreinigung nach Bedarf.' },
      { area: 'Arbeitsplätze', text: 'Nach Belegung, etwa bei Homeoffice oder geteilten Schreibtischen.' },
      { area: 'Eingang und Flure', text: 'Nach Laufverkehr und Wetter, im Winter öfter.' },
      {
        area: 'Fenster innen und außen',
        text: 'Mindestens zwei- bis viermal im Jahr.',
        to: '/leistungen/glas-fassadenreinigung',
      },
      {
        area: 'Grundreinigung der Böden',
        text: 'Je nach Nutzung ein- bis zweimal im Jahr.',
        to: '/leistungen/sonderreinigung-stillstandsservice',
      },
    ],
  },
  gewerbeobjekte: {
    steps: [
      { title: 'Besichtigung', text: 'Wir sehen uns alle Flächen an: Halle, Verkauf, Büro und Außenbereich.' },
      { title: 'Kosten je Fläche', text: 'Das Angebot zeigt, was jeder Bereich kostet.' },
      { title: 'Ein Vertrag', text: 'Reinigung, Winterdienst und Hausmeisterservice laufen über eine Ansprechperson.' },
      { title: 'Betrieb und Kontrolle', text: 'Wir reinigen nach Plan, prüfen das Ergebnis und protokollieren jeden Winterdiensteinsatz.' },
    ],
    rhythm: [
      { area: 'Verkaufs- und Kundenflächen', text: 'Nach Öffnungszeiten und Besucherzahl.' },
      { area: 'Lager und Logistik', text: 'Große Böden maschinell, je nach Verkehr und Verschmutzung.' },
      {
        area: 'Wege, Zufahrten, Parkplätze',
        text: 'Im Winter nach Wetterlage, bei Bedarf ab 4\u00a0Uhr morgens.',
        to: '/leistungen/winterdienst-hausmeisterservice',
      },
      {
        area: 'Fassade',
        text: 'Meist alle ein bis drei Jahre, je nach Material und Umgebung.',
        to: '/leistungen/glas-fassadenreinigung',
      },
    ],
  },
  'hotellerie-objektbetrieb': {
    steps: [
      { title: 'Besichtigung', text: 'Wir nehmen Bereiche, Abläufe und Ihre Hausstandards auf.' },
      { title: 'Standards übernehmen', text: 'Ihre Vorgaben für Zimmer und Reinigung kommen in unsere Checklisten.' },
      { title: 'Einarbeitung', text: 'Die Teams werden nach Ihren Abläufen eingearbeitet.' },
      { title: 'Einsatz nach Belegung', text: 'Umfang und Zeiten richten sich nach Belegung und Saison. Die Qualität prüfen wir selbst.' },
    ],
    rhythm: [
      { area: 'Zimmer', text: 'Nach Belegung und Ihrem Standard.' },
      { area: 'Lobby, Flure, Sanitärräume', text: 'Fester Rhythmus, dazu Zwischenreinigung bei viel Betrieb.' },
      { area: 'Wellness und Gastronomie', text: 'Nach Ihren Betriebszeiten und Hygienevorgaben.' },
      {
        area: 'Teppiche und Polster',
        text: 'Eingänge und Laufwege brauchen eine Tiefenreinigung deutlich öfter als ruhige Bereiche.',
        to: '/leistungen/teppichreinigung',
      },
      {
        area: 'Küchenabluft',
        text: 'Nach Nutzung, Fettbelastung und Zustand der Anlage.',
        to: '/leistungen/kuechenabluftreinigung-vdi-2052',
      },
    ],
  },
};
