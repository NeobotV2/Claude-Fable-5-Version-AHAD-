import type { FAQItem } from '@/components/ui/Accordion';

/**
 * Ergänzende Angaben je Leistung: was als eigene Position vereinbart wird, was
 * wir vom Kunden brauchen und weitere Fragen. Getrennt von services.tsx, weil
 * nur die Leistungsseiten diese Texte brauchen und die Startseite schlank
 * bleiben soll.
 *
 * Alle Angaben stammen aus den Leistungsseiten und Fachartikeln. Neue Zusagen
 * gehören nicht hierher.
 */
export interface PlanningItem {
  title: string;
  text: string;
  /** Seite, auf der die separate Leistung beschrieben ist. */
  to?: string;
}

export interface ServicePlanning {
  separate: readonly PlanningItem[];
  needs: readonly string[];
  faqs: readonly FAQItem[];
}

export const SERVICE_PLANNING: Record<string, ServicePlanning> = {
  unterhaltsreinigung: {
    separate: [
      {
        title: 'Fenster und Fassade',
        text: 'Eigener Rhythmus und eigener Preis im Angebot.',
        to: '/leistungen/glas-fassadenreinigung',
      },
      {
        title: 'Grundreinigung von Böden',
        text: 'Kommt ein- bis zweimal im Jahr oder nach Bedarf dazu.',
        to: '/leistungen/sonderreinigung-stillstandsservice',
      },
      {
        title: 'Winterdienst und Hausmeisterservice',
        text: 'Auf Wunsch mit demselben Ansprechpartner.',
        to: '/leistungen/winterdienst-hausmeisterservice',
      },
      { title: 'Verbrauchsmaterial', text: 'Liefern wir auf Wunsch mit.' },
    ],
    needs: [
      'Art der Räume und ungefähre Fläche',
      'Zeiten, in denen gereinigt werden kann',
      'Zutritt zum Gebäude und ein Platz für Geräte und Material',
      'Ihr Leistungsverzeichnis, falls es schon eines gibt',
    ],
    faqs: [
      {
        question: 'Was kostet eine Unterhaltsreinigung?',
        answer:
          'Der Preis hängt von Fläche, Nutzung, Reinigungsrhythmus, Anteil der Sanitärräume und Reinigungszeiten ab. Nach der kostenlosen Besichtigung erhalten Sie ein Leistungsverzeichnis mit festem Preis.',
      },
      {
        question: 'Zu welchen Zeiten reinigen Sie?',
        answer:
          'Früh morgens, abends oder tagsüber in ruhigen Zeiten. Das Zeitfenster legen wir gemeinsam fest, damit die Reinigung Ihren Betrieb nicht stört.',
      },
      {
        // Von der Geschäftsführung am 25.12.2026 bestätigt, gleicher Wortlaut wie auf /ahad-system.
        question: 'Was passiert, wenn eine Reinigungskraft ausfällt?',
        answer:
          'Für jedes Objekt ist eine Vertretung eingewiesen. Fällt jemand aus, organisiert Ihre Objektleitung den Ersatz.',
      },
    ],
  },
  'industrie-produktionsreinigung': {
    separate: [
      {
        title: 'Büros und Sozialräume',
        text: 'Laufen als Unterhaltsreinigung mit eigenem Rhythmus.',
        to: '/leistungen/unterhaltsreinigung',
      },
      {
        title: 'Gründliche Reinigung einzelner Maschinen',
        text: 'Mit Freigabe und Protokoll je Anlage.',
        to: '/leistungen/maschinenreinigung',
      },
      {
        title: 'Grundreinigung im Stillstand',
        text: 'Wird nach Aufwand kalkuliert und als Festpreis angeboten.',
        to: '/leistungen/sonderreinigung-stillstandsservice',
      },
    ],
    needs: [
      'Schichtplan und mögliche Zeitfenster',
      'Sicherheitsregeln des Standorts und eine Person, die Arbeiten freigibt',
      'Herstellerangaben zu den Anlagen, die gereinigt werden',
      'Art der Rückstände, etwa Späne, Öl oder Emulsion',
    ],
    faqs: [
      {
        question: 'Was kostet eine Industriereinigung?',
        answer:
          'Das hängt von Fläche, Verschmutzung, Zugänglichkeit und Zeitfenster ab. Wir sehen uns Halle und Anlagen vor Ort an und machen Ihnen danach ein Festpreisangebot.',
      },
      {
        question: 'Welche Arbeiten sind nur im Stillstand möglich?',
        answer:
          'Arbeiten in Maschinen, an Energiequellen oder hinter Schutzeinrichtungen. Dafür muss die Anlage abgeschaltet, gegen Wiedereinschalten gesichert und freigegeben sein. Die Freigabe liegt bei Ihren Verantwortlichen.',
      },
    ],
  },
  'glas-fassadenreinigung': {
    separate: [
      {
        title: 'Folienentfernung nach dem Bau',
        text: 'Gehört zur Baureinigung.',
        to: '/leistungen/baureinigung',
      },
      {
        title: 'Laufende Reinigung der Räume',
        text: 'Übernehmen wir als Unterhaltsreinigung.',
        to: '/leistungen/unterhaltsreinigung',
      },
      { title: 'Hubsteiger, Gerüst oder Industriekletterer', text: 'Ob sie nötig sind, klären wir bei der Besichtigung. In der Höhe arbeiten wir nach den Unfallverhütungsvorschriften (UVV).' },
    ],
    needs: [
      'Ungefähre Größe und Höhe der Flächen, gern mit Fotos per E-Mail',
      'Material der Fassade, falls bekannt',
      'Freier Zugang zu den Fenstern innen und Platz für Technik außen',
      'Gewünschter Rhythmus oder Termin',
    ],
    faqs: [
      {
        question: 'Was kostet eine Glasreinigung für Unternehmen?',
        answer:
          'Der Preis richtet sich nach Glasfläche, Höhe, Zugänglichkeit, Verschmutzung und Rhythmus. Wir sehen uns das Gebäude kostenlos an und nennen Ihnen danach einen festen Preis.',
      },
      {
        question: 'Welche Fassaden reinigen Sie?',
        answer:
          'Fassaden aus Metall, Stein, Putz und Eloxal. Wir prüfen zuerst das Material und wählen dann ein Verfahren, das die Oberfläche nicht dauerhaft schädigt.',
      },
    ],
  },
  baureinigung: {
    separate: [
      {
        title: 'Fassade und Glasdächer',
        text: 'Übernehmen wir als Glas- und Fassadenreinigung.',
        to: '/leistungen/glas-fassadenreinigung',
      },
      {
        title: 'Beschichtung von Böden',
        text: 'Gehört zur Sonderreinigung.',
        to: '/leistungen/sonderreinigung-stillstandsservice',
      },
      {
        title: 'Laufende Reinigung nach dem Einzug',
        text: 'Übernehmen wir auf Wunsch als Unterhaltsreinigung.',
        to: '/leistungen/unterhaltsreinigung',
      },
    ],
    needs: [
      'Bauzeitenplan und Abnahmetermin',
      'Fläche, Geschosse und Bodenbeläge',
      'Sicherheitsanforderungen der Baustelle',
      'Eine Ansprechperson in der Bauleitung',
    ],
    faqs: [
      {
        question: 'Welche Phasen der Baureinigung gibt es?',
        answer:
          'Drei: Die Baugrobreinigung entfernt Bauschutt und groben Schmutz. Die Baufeinreinigung reinigt alle Oberflächen, wenn die Gewerke fertig sind. Die Endreinigung kommt unmittelbar vor Übergabe und Abnahme.',
      },
      {
        question: 'Was ist der Unterschied zwischen besenrein und bezugsfertig?',
        answer:
          'Besenrein heißt: Bauschutt und grober Schmutz sind entfernt, die Böden sind gefegt. Bezugsfertig heißt: Alle Oberflächen, Fenster und Sanitärobjekte sind gereinigt und das Objekt ist bereit für die Abnahme.',
      },
    ],
  },
  'medizintechnik-reinigung': {
    separate: [
      {
        title: 'Büros und Verwaltung am Standort',
        text: 'Laufen als Unterhaltsreinigung mit eigenem Plan.',
        to: '/leistungen/unterhaltsreinigung',
      },
      {
        title: 'Hallen außerhalb der sensiblen Bereiche',
        text: 'Übernehmen wir als Industriereinigung.',
        to: '/leistungen/industrie-produktionsreinigung',
      },
      {
        title: 'Fenster und Fassade',
        text: 'Eigener Rhythmus und eigener Preis im Angebot.',
        to: '/leistungen/glas-fassadenreinigung',
      },
    ],
    needs: [
      'Ihre SOPs und den Hygieneplan',
      'Zonenplan mit Wegen und Schleusen',
      'Liste der freigegebenen Reinigungsmittel',
      'Eine Ansprechperson im Qualitätsmanagement',
    ],
    faqs: [
      {
        question: 'Wie halten Sie Hygienezonen getrennt?',
        answer:
          'Wir übernehmen Ihre Zonen so in unsere Reinigungspläne, wie Sie sie vorgeben: mit getrennter Ausrüstung je Zone, festgelegten Wegen und dokumentierten Schleusenprozessen.',
      },
      {
        question: 'Welche Reinigungsmittel verwenden Sie in sensiblen Bereichen?',
        answer:
          'Nur Mittel und Verfahren, die Sie freigegeben haben. Sie stehen in den Checklisten, nach denen unser festes Team arbeitet.',
      },
    ],
  },
  'sonderreinigung-stillstandsservice': {
    separate: [
      {
        title: 'Laufende Reinigung',
        text: 'Übernehmen wir als Unterhaltsreinigung.',
        to: '/leistungen/unterhaltsreinigung',
      },
      {
        title: 'Reinigung von Maschinen',
        text: 'Mit Freigabe und Protokoll je Anlage.',
        to: '/leistungen/maschinenreinigung',
      },
      {
        title: 'Küchenabluft',
        text: 'Eigene Leistung mit Fotos und Reinigungsprotokoll.',
        to: '/leistungen/kuechenabluftreinigung-vdi-2052',
      },
    ],
    needs: [
      'Art und Ursache der Verschmutzung, gern mit Fotos per E-Mail',
      'Bodenbelag oder Material, falls vorhanden mit Pflegehinweisen',
      'Mögliches Zeitfenster, etwa Betriebsferien oder Wochenende',
      'Angaben zur Möblierung der Räume',
    ],
    faqs: [
      {
        question: 'Was kostet eine Sonderreinigung?',
        answer:
          'Wir kalkulieren nach Aufwand: Fläche, Material, Verschmutzung und Zeitfenster. Danach nennen wir Ihnen einen verbindlichen Preis ohne versteckte Nachträge.',
      },
      {
        question: 'Was ist der Unterschied zwischen Unterhaltsreinigung und Grundreinigung?',
        answer:
          'Die Unterhaltsreinigung läuft regelmäßig und hält Flächen sauber. Die Grundreinigung löst festsitzenden Schmutz und bereitet strapazierte Böden wieder auf. Sie ist je nach Nutzung ein- bis zweimal im Jahr sinnvoll.',
      },
    ],
  },
  'winterdienst-hausmeisterservice': {
    separate: [
      { title: 'Arbeiten durch Fachfirmen', text: 'Wir koordinieren die Fachfirma, sie führt die Arbeit aus.' },
      { title: 'Einsätze außerhalb des Plans', text: 'Nach Absprache, soweit Kapazität frei ist.' },
      {
        title: 'Kontrollpflicht',
        text: 'Auch nach der Übertragung bleibt die Pflicht zur Kontrolle bei Eigentümer oder Betreiber.',
        to: '/fachwissen/raeum-und-streupflicht-unternehmen',
      },
    ],
    needs: [
      'Lageplan mit Wegen, Zufahrten, Stellflächen und Grundstücksgrenze',
      'Betriebsbeginn, Schichtzeiten und Anlieferungen',
      'Welche Flächen zuerst frei sein müssen, etwa Eingänge, Treppen und Rampen',
      'Vorgaben zum Streumittel, zum Beispiel aus der Satzung Ihrer Gemeinde',
    ],
    faqs: [
      {
        question: 'Bis wann müssen Gehwege in Villingen-Schwenningen geräumt sein?',
        answer:
          'Werktags bis 7:00\u00a0Uhr, an Sonn- und Feiertagen bis 8:30\u00a0Uhr. Die Pflicht endet jeweils um 20:00\u00a0Uhr, bei neuem Schnee oder Glätte muss bis dahin nachgearbeitet werden. Das steht in der Streupflichtsatzung der Stadt, Fassung vom 4.\u00a0Dezember 2002. Prüfen Sie vor jeder Saison, ob sich die Satzung geändert hat.',
      },
      {
        question: 'Wann sollten wir den Winterdienst beauftragen?',
        answer:
          'Am besten vor Saisonbeginn. Dann lassen sich Flächen, Reihenfolge und Räumzeiten in Ruhe festlegen und die Räumkapazität ist reserviert. Kurzfristige Einsätze übernehmen wir, soweit Kapazität frei ist.',
      },
    ],
  },
  'kuechenabluftreinigung-vdi-2052': {
    separate: [
      { title: 'Wartung, Funktionsprüfung und Reparatur', text: 'Sind eigene Leistungen und gehören nicht zur Reinigung.' },
      { title: 'Wiederinbetriebnahme', text: 'Gibt eine von Ihnen benannte und befugte Person frei.' },
      { title: 'Nicht zugängliche Abschnitte', text: 'Halten wir im Protokoll fest, damit der Nachweis stimmt.' },
    ],
    needs: [
      'Skizze der Anlage und Lage der Revisionsöffnungen, falls vorhanden',
      'Betriebszeiten und Art der Zubereitung',
      'Das letzte Reinigungsprotokoll, falls es eines gibt',
      'Vorgaben Ihrer Versicherung oder der Behörde',
      'Eine Person, die die Anlage abschaltet und freigibt',
    ],
    faqs: [
      {
        question: 'Ist Küchenabluftreinigung dasselbe wie Wartung?',
        answer:
          'Nein. Die Reinigung entfernt Fett und Ablagerungen aus den zugänglichen Teilen der Anlage. Wartung, Funktionsprüfung und Reparatur sind eigene Leistungen und sollten im Auftrag getrennt beschrieben sein.',
      },
      {
        question: 'Was steht im Reinigungsprotokoll?',
        answer:
          'Datum, gereinigte Bauteile, nicht zugängliche Bereiche, Fotos vorher und nachher und eine Empfehlung für das nächste Intervall. Ob das Ihrer Versicherung oder Behörde genügt, klären Sie bitte vorab mit ihr.',
      },
    ],
  },
  maschinenreinigung: {
    separate: [
      {
        title: 'Hallenböden und Logistikflächen im Alltag',
        text: 'Laufen als Industriereinigung mit eigenem Rhythmus.',
        to: '/leistungen/industrie-produktionsreinigung',
      },
      { title: 'Abschaltung und Freigabe', text: 'Bleiben bei Ihren Verantwortlichen.' },
      { title: 'Nicht vereinbarte Bereiche', text: 'Was gereinigt wird und was nicht, legen wir vorab je Anlage fest.' },
    ],
    needs: [
      'Liste der Anlagen und ihr Standort',
      'Reinigungshinweise des Herstellers',
      'Art der Rückstände, etwa Späne, Kühlschmierstoff oder Öl',
      'Mögliche Zeitfenster',
      'Eine Person für Freigabe und Übergabe',
    ],
    faqs: [
      {
        question: 'Was kostet eine Maschinenreinigung?',
        answer:
          'Das hängt von Anlage, Verschmutzung, Zugänglichkeit und Zeitfenster ab. Wir sehen uns die Maschinen vor Ort an und machen Ihnen danach ein Festpreisangebot.',
      },
      {
        question: 'Welche Maschinen und Anlagen reinigen Sie?',
        answer:
          'Bearbeitungszentren und Werkzeugmaschinen außen und im Arbeitsraum, Fertigungs- und Montagelinien, Förderbänder sowie Transport- und Verpackungsanlagen. Dazu kommen Maschinenumfeld, Gruben und Hallenböden.',
      },
      {
        question: 'Bekommen wir einen Nachweis für Audits?',
        answer:
          'Ja. Wir halten je Anlage schriftlich fest, welche Bereiche gereinigt wurden, welche Abweichungen es gab und wie übergeben wurde. Das Protokoll können Sie im Audit vorlegen.',
      },
    ],
  },
  teppichreinigung: {
    separate: [
      {
        title: 'Regelmäßiges Absaugen',
        text: 'Gehört zur Unterhaltsreinigung.',
        to: '/leistungen/unterhaltsreinigung',
      },
      {
        title: 'Grundreinigung von Hartböden',
        text: 'Übernehmen wir als Sonderreinigung.',
        to: '/leistungen/sonderreinigung-stillstandsservice',
      },
      { title: 'Vollständige Entfernung alter Flecken', text: 'Ob ein Fleck ganz herausgeht, sehen wir uns vorab vor Ort an.' },
    ],
    needs: [
      'Fläche und Belagsart, falls bekannt',
      'Art und Alter der Flecken',
      'Ein Zeitfenster, in dem der Boden trocknen kann',
      'Angaben zur Möblierung der Räume',
    ],
    faqs: [
      {
        question: 'Was kostet eine Teppichreinigung im Büro?',
        answer:
          'Der Preis hängt von Fläche, Belag, Verschmutzung und Möblierung ab. Wir messen die Flächen vor Ort auf und nennen Ihnen danach einen verbindlichen Festpreis.',
      },
      {
        question: 'Welche Teppichböden reinigen Sie?',
        answer:
          'Schlinge, Velours, Nadelfilz und Teppichfliesen. Wir prüfen zuerst Belag und Verschmutzung und wählen danach das Verfahren. Polstermöbel und Bürostühle reinigen wir ebenfalls.',
      },
    ],
  },
};
