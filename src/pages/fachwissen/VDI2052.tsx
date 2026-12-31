import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import ArticleBody from '@/components/ArticleBody';
import ArticleFooter from '@/components/ArticleFooter';
import FaqSection from '@/components/FaqSection';
import CTABand from '@/components/CTABand';
import DataTable from '@/components/ui/DataTable';
import HeadlineText from '@/components/ui/HeadlineText';
import Note from '@/components/ui/Note';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { buildArticleSchema, EDITORIAL_ARTICLES } from '@/data/editorial';
import { IMG } from '@/lib/images';

const SLUG = 'kuechenabluftreinigung-vdi-2052-pflicht-ablauf-nachweis' as const;

const faqs: FAQItem[] = [
  {
    question: 'Welches Blatt der VDI 2052 behandelt die Küchenabluftreinigung?',
    answer:
      'VDI 2052 Blatt 2 behandelt die Reinigung von Abluftanlagen in gewerblichen Küchen. Blatt 1 ordnet Technik und Betrieb der Küchenlüftung ein; VDI-MT 2052 Blatt 3 beschreibt ein Schulungskonzept für Personen, die mit der Reinigung von Küchenabluftanlagen befasst sind.',
  },
  {
    question: 'Gibt es ein festes Reinigungsintervall für jede Küchenabluftanlage?',
    answer:
      'Nein. Das Prüf- und Reinigungsintervall ist objektbezogen aus Nutzung und Belastung, dokumentiertem Anlagenzustand, Herstellerangaben sowie den aktuellen behördlichen, vertraglichen und versicherungsbezogenen Vorgaben abzuleiten. Die Entwicklung zwischen zwei Prüfungen hilft, das Intervall anzupassen.',
  },
  {
    question: 'Ist Küchenabluftreinigung dasselbe wie Wartung?',
    answer:
      'Nein. Reinigung entfernt die im vereinbarten Umfang zugänglichen Ablagerungen. Wartung, technische Zustandsbewertung, Funktionsprüfung und Reparatur sind eigene Leistungen. Sie können gemeinsam beauftragt werden, müssen dann aber mit Zuständigkeit, Umfang und Abnahmekriterien getrennt beschrieben sein.',
  },
  {
    question: 'Wer darf die Anlage nach der Reinigung wieder in Betrieb nehmen?',
    answer:
      'Das muss der Betreiber vor Beginn festlegen. Die Wiederinbetriebnahme sollte durch die im betrieblichen Freigabeprozess benannte und dafür befugte Person erfolgen. Reinigungskraft, technischer Prüfer und freigabeberechtigte Person können unterschiedliche Rollen sein.',
  },
  {
    question: 'Was gehört in ein Reinigungsprotokoll?',
    answer:
      'Dokumentiert werden sollten mindestens Anlagenidentifikation, Datum, Ausgangszustand, vereinbarter und tatsächlich gereinigter Umfang, nicht zugängliche Bereiche, Verfahren und Mittel, Vorher-/Nachher-Fotos, Abweichungen, verantwortliche Personen sowie die getrennte Übergabe und Wiederinbetriebnahme. Zusätzliche Anforderungen sind objektbezogen festzulegen.',
  },
  {
    question: 'Reicht ein Reinigungsprotokoll automatisch für Behörde oder Versicherer?',
    answer:
      'Nicht automatisch. Welche Inhalte, Prüfschritte und Aufbewahrungsfristen gefordert sind, hängt von den für das Objekt geltenden Vorgaben und dem Versicherungsvertrag ab. Der benötigte Nachweisumfang sollte vor der Beauftragung mit den zuständigen Stellen geklärt werden.',
  },
];

export default function FachwissenVDI2052() {
  return (
    <article>
      <SEO
        ogType="article"
        title="Küchenabluft nach VDI 2052: Intervall & Nachweis | AHAD"
        description="VDI 2052 Blatt 2 in der Praxis: objektbezogene Intervalle, abgegrenzter Reinigungsumfang, geregelte Übergabe und ein Musterprotokoll für die Küchenabluft."
        keywords="Küchenabluftreinigung VDI 2052 Blatt 2, Küchenlüftung reinigen, Reinigungsintervall Küchenabluft, Reinigungsprotokoll Abluftanlage"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="Küchenabluft nach VDI 2052 Blatt 2 prüfen und dokumentieren"
        lead="Belastung, Anlagenzustand und geltende Vorgaben bestimmen, wann und in welchem Umfang gereinigt wird. Dazu gehören eine festgelegte Leistungsgrenze, geregelte Freigaben und ein Protokoll, das auch nicht zugängliche Bereiche ausweist."
        image={IMG.kueche}
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'VDI 2052 Blatt 2' }]}
      />

      <ArticleBody slug={SLUG}>
        <h2 id="vdi-einordnung">
          <HeadlineText text="Die VDI-2052-Reihe einordnen" />
        </h2>
        <p>
          „Nach VDI 2052“ ist ohne Blattangabe zu ungenau. Für die konkrete Ausschreibung sollte deshalb benannt werden,
          welches Blatt und welche Leistung gemeint sind.
        </p>
        <DataTable
          caption="Die drei Blätter der Richtlinienreihe VDI 2052"
          head={['Dokument', 'Schwerpunkt', 'Bedeutung für den Auftrag']}
          rows={[
            [
              'VDI 2052 Blatt 1',
              'Technik und Betrieb raumlufttechnischer Anlagen in Küchen',
              'Rahmenbedingungen der vorhandenen Anlage und ihres Betriebs einordnen',
            ],
            [
              'VDI 2052 Blatt 2',
              'Reinigung von Abluftanlagen in gewerblichen Küchen',
              'Prüfung, Reinigungsumfang, Verfahren und Dokumentation beschreiben',
            ],
            [
              'VDI-MT 2052 Blatt 3',
              'Schulungskonzept für mit der Reinigung befasste Personen',
              'Benötigte Qualifikation passend zu Rolle und Leistungsumfang prüfen',
            ],
          ]}
        />

        <h3>Richtlinie, Vertrag und Objekt zusammen lesen</h3>
        <p>
          Eine VDI-Richtlinie ist keine pauschale Aussage zu jeder Betreiberpflicht. Maßgeblich sind die für das Objekt
          anwendbaren gesetzlichen und behördlichen Vorgaben, Herstellerunterlagen, Versicherungsbedingungen und
          vertraglichen Zuständigkeiten in ihrer aktuellen Fassung.
        </p>

        <h2 id="intervall-festlegen">
          <HeadlineText text="Prüf- und Reinigungsintervall objektbezogen festlegen" />
        </h2>
        <p>
          Eine allgemeine Kalenderfrist kann die Zustandsprüfung nicht ersetzen. Der Plan verbindet das Belastungsprofil
          der Küche mit dokumentierten Feststellungen an der konkreten Anlage. Nachfolgende Prüfungen zeigen, ob das
          angesetzte Intervall beibehalten, verkürzt oder verlängert werden kann.
        </p>
        <ol>
          <li>
            <strong>Ausgangslage erfassen:</strong> Anlage, Nutzung, Zugänglichkeit und vorhandene Vorgaben
            dokumentieren.
          </li>
          <li>
            <strong>Erstprüfung durchführen:</strong> Definierte Bauteile und Prüfstellen nachvollziehbar bewerten.
          </li>
          <li>
            <strong>Intervall vorläufig festlegen:</strong> Termin und Begründung aus Belastung, Zustand und Vorgaben
            ableiten.
          </li>
          <li>
            <strong>Nachprüfung auswerten:</strong> Verlauf vergleichen und Intervall dokumentiert anpassen.
          </li>
        </ol>
        <DataTable
          caption="Faktoren und Nachweise für das Prüf- und Reinigungsintervall"
          head={['Faktor', 'Zu klärende Frage', 'Sinnvoller Nachweis']}
          rows={[
            [
              'Nutzung und Belastung',
              'Wann, wie lange und mit welchen Zubereitungsarten wird die Küche betrieben?',
              'Nutzungsprofil und dokumentierte Änderungen im Küchenbetrieb',
            ],
            [
              'Anlagenzustand',
              'Welche Bauteile wurden wie geprüft und welche Ablagerungen festgestellt?',
              'Datierte Zustandsaufnahme mit eindeutig zugeordneten Fotos',
            ],
            [
              'Zugänglichkeit',
              'Welche Hauben, Abscheider, Kanalabschnitte und Ventilatoren sind erreichbar?',
              'Anlagenskizze, Revisionsöffnungen und dokumentierte Prüflücken',
            ],
            [
              'Hersteller und Instandhaltung',
              'Welche Vorgaben gelten für Bauteile, Verfahren und Wartung?',
              'Aktuelle Betriebs-, Hersteller- und Wartungsunterlagen',
            ],
            [
              'Weitere Vorgaben',
              'Welche Anforderungen stellen Behörde, Brandschutz, Hygieneorganisation oder Versicherer?',
              'Objektbezogene Bescheide, Konzepte, Verträge und Abstimmungen',
            ],
            [
              'Verlauf',
              'Wie hat sich der Zustand seit der letzten Prüfung oder Reinigung verändert?',
              'Vergleichbare Protokolle mit identifizierten Prüfstellen',
            ],
          ]}
        />

        <h2 id="reinigungsablauf">Reinigungsablauf und Verantwortlichkeiten trennen</h2>
        <p>
          Vor Arbeitsbeginn müssen Umfang, Zugänge, Schutzmaßnahmen und Freigaben feststehen. Reinigung, Wartung,
          technische Funktionsprüfung und Wiederinbetriebnahme sind verschiedene Leistungen. Sie können in einem Auftrag
          kombiniert werden, benötigen dann aber jeweils eine benannte verantwortliche Person und eindeutige
          Abnahmekriterien.
        </p>
        <Note title="Keine stillschweigende technische Freigabe">
          <p>
            Ein sauberes Bauteil ist nicht automatisch technisch geprüft. Wer Montage, Dichtheit, Funktion und
            Wiederinbetriebnahme bewertet, muss vorab im betrieblichen Freigabeprozess benannt sein.
          </p>
        </Note>
        <DataTable
          caption="Ablauf, Verantwortlichkeit und Dokumentation einer Küchenabluftreinigung"
          head={['Schritt', 'Vorab zu regeln', 'Zu dokumentieren']}
          rows={[
            [
              '1. Umfang und Zugang',
              'Anlagenteile, Revisionsöffnungen, Ausschlüsse und Arbeitsbereich',
              'Vereinbarter Umfang und bekannte nicht zugängliche Bereiche',
            ],
            [
              '2. Außerbetriebnahme und Freigabe',
              'Befugte Person, Abschaltung, Sicherung und Freigabe des Arbeitsbereichs',
              'Zeitpunkt, Zustand und verantwortliche freigebende Person',
            ],
            [
              '3. Schutz und Reinigung',
              'Abschirmung, Verfahren, Mittel, Entsorgung und Arbeitsschutz',
              'Tatsächlich bearbeitete Teile, Verfahren und festgestellte Abweichungen',
            ],
            [
              '4. Reinigungsabnahme',
              'Erwarteter Reinigungszustand und Umgang mit nicht erreichbaren Stellen',
              'Ergebnis, Fotos, Restbefunde, Schäden und offene Punkte',
            ],
            [
              '5. Technik und Wiederinbetriebnahme',
              'Separater Auftrag für Montagekontrolle, Funktion, Wartung oder Reparatur',
              'Prüfende und freigebende Person, Ergebnis und Übergabezeitpunkt',
            ],
          ]}
        />

        <h2 id="nachweis">Ein nachvollziehbares Reinigungsprotokoll aufbauen</h2>
        <p>
          Ein Protokoll hilft bei Entscheidungen, wenn der dokumentierte Umfang eindeutig zur Anlage passt. Neben den
          erledigten Arbeiten gehören Grenzen, Abweichungen und die getrennte Übergabe an den Betreiber hinein. Ob der
          Bericht für eine Behörde, Versicherung oder interne Hygieneorganisation ausreicht, ist anhand deren konkreter
          Anforderungen zu prüfen.
        </p>
        <DataTable
          caption="Musterfelder für das Reinigungsprotokoll"
          head={['Protokollfeld', 'Erforderliche Zuordnung', 'Warum es hilft']}
          rows={[
            [
              'Objekt und Anlage',
              'Standort, Anlagen-ID, Bereich und Anlagenskizze',
              'Verhindert die Zuordnung zum falschen System',
            ],
            [
              'Ausgangszustand',
              'Datum, Prüfstellen, Befund und referenzierte Fotos',
              'Macht die Intervall\u00adentscheidung später vergleichbar',
            ],
            [
              'Leistungsumfang',
              'Gereinigte Bauteile und ausdrücklich nicht bearbeitete Bereiche',
              'Vermeidet einen vermeintlichen Vollnachweis',
            ],
            [
              'Verfahren und Mittel',
              'Eingesetztes Verfahren, Produkte und relevante Schutzmaßnahmen',
              'Unterstützt Nachvollziehbarkeit und spätere Ursachenklärung',
            ],
            [
              'Ergebnis und Abweichungen',
              'Nachher-Fotos, Restbefunde, Schäden und empfohlene Folgearbeiten',
              'Macht Grenzen und offene Entscheidungen sichtbar',
            ],
            [
              'Übergabe und Folgetermin',
              'Verantwortliche Personen, getrennte Freigaben und begründeter Prüftermin',
              'Sichert Verantwortungswechsel und weitere Planung',
            ],
          ]}
        />

        <h3>Vor dem Angebot klären</h3>
        <ul>
          <li>Welche Anlagenteile gehören zum Auftrag?</li>
          <li>Wo fehlen sichere Zugänge?</li>
          <li>Wer schaltet ab und gibt frei?</li>
          <li>Welche technische Prüfung ist separat nötig?</li>
          <li>Wer nimmt Reinigung und Technik ab?</li>
          <li>Welcher Nachweisumfang wird verlangt?</li>
        </ul>
        <p>
          Mehr zu unserer Leistung:{' '}
          <Link to="/leistungen/kuechenabluftreinigung-vdi-2052" className="inline-link">
            Küchenabluftreinigung
          </Link>
        </p>
      </ArticleBody>

      <FaqSection id="faq" items={faqs} />

      <ArticleFooter slug={SLUG} />

      <CTABand
        ctaTo="/angebot?service=kuechenabluftreinigung-vdi-2052"
        title="Prüfumfang und Reinigung Ihrer Küchenabluft klären"
        lead="Wir erfassen Anlage, Zugänglichkeit und Nutzung, grenzen den Reinigungsumfang ab und stimmen die benötigte Dokumentation vor dem Einsatz mit Ihnen ab."
      />
    </article>
  );
}
