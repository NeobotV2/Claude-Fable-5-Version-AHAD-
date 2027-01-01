import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import ArticleBody from '@/components/ArticleBody';
import ArticleFooter from '@/components/ArticleFooter';
import FaqSection from '@/components/FaqSection';
import CTABand from '@/components/CTABand';
import DataTable from '@/components/ui/DataTable';
import FactList from '@/components/ui/FactList';
import Note from '@/components/ui/Note';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { buildArticleSchema, EDITORIAL_ARTICLES } from '@/data/editorial';

const SLUG = 'reinigungsfirma-wechseln-checkliste-tipps' as const;

const faqs: FAQItem[] = [
  {
    question: 'Wann sollte man einen Wechsel der Reinigungsfirma prüfen?',
    answer:
      'Ein Wechsel ist eine mögliche Option, wenn vereinbarte Qualitätsziele wiederholt verfehlt werden, Maßnahmen ohne nachhaltige Wirkung bleiben oder der aktuelle Leistungsumfang nicht mehr zum Objekt passt. Vor der Entscheidung sollten Auftraggeber Abweichungen dokumentieren, den Vertrag prüfen und bewerten, ob Nachsteuerung, eine neue Leistungsbeschreibung oder ein Anbieterwechsel den Bedarf am besten löst.',
  },
  {
    question: 'Worauf muss ich bei der Kündigung des Reinigungsvertrags achten?',
    answer:
      'Maßgeblich ist der konkrete Vertrag. Zu prüfen sind insbesondere Laufzeit, Kündigungsfrist, Kündigungstermin, Verlängerung, vereinbarte Form und Zugang. Bei einer außerordentlichen Kündigung oder unklaren Klauseln ist eine rechtliche Einzelfallprüfung sinnvoll. Dieser Leitfaden ersetzt keine Rechtsberatung.',
  },
  {
    question: 'Wie lassen sich Angebote für Gebäudereinigung vergleichen?',
    answer:
      'Alle Anbieter sollten dieselbe objektbezogene Leistungsbeschreibung erhalten. Verglichen werden sollten neben dem Gesamtpreis auch Leistungsumfang, Zeit- und Produktivitätsannahmen, Ausschlüsse, Preisänderungsregeln, Objektleitung, Vertretung, Qualitätskontrolle, Reaktionszeiten und geforderte Nachweise.',
  },
  {
    question: 'Welche Kündigungsfristen gelten bei Reinigungsverträgen?',
    answer:
      'Eine allgemeingültige Frist gibt es nicht. Der Zeitplan muss vom vertraglichen Kündigungstermin rückwärts aufgebaut werden und zusätzlich Auswahl, Beauftragung und Mobilisierung des neuen Dienstleisters berücksichtigen.',
  },
  {
    question: 'Gilt § 613a BGB beim Wechsel der Reinigungsfirma?',
    answer:
      'Ein möglicher Betriebsübergang nach § 613a BGB ist ein Einzelfall-Prüfpunkt, keine automatische Folge jedes Dienstleisterwechsels. Die tatsächlichen Umstände sollten frühzeitig erhoben und bei Relevanz arbeitsrechtlich bewertet werden. Auftraggeber und beteiligte Dienstleister sollten dafür Zuständigkeiten und benötigte Informationen abstimmen.',
  },
  {
    question: 'Wie viel Vorlauf braucht ein Anbieterwechsel?',
    answer:
      'Der Vorlauf hängt von Kündigungstermin, Vergabeprozess, Objektgröße, Sicherheitsanforderungen, Material- und Personalplanung sowie den vereinbarten Freigaben ab. Eine pauschale Wochenangabe hilft wenig. Planen Sie rückwärts mit Terminen für Entscheidung, Beauftragung, Mobilisierung, Tag 0 sowie Kontrollen an Tag 7 und Tag 30.',
  },
];

/**
 * Zeitpunkt mit seinem Dokument darunter: Als fünfte Spalte bliebe zu wenig Breite für den Text.
 * Die erste Spalte dieser Tabelle ist deshalb breiter als sonst.
 */
const milestone = (day: string, record: string) => (
  <>
    {day}{' '}
    <span className="mt-1 block text-body-sm font-normal text-slate">Dokument: {record}</span>
  </>
);

export default function FachwissenAnbieterwechsel() {
  return (
    <article>
      <SEO
        ogType="article"
        title="Reinigungsfirma wechseln: Checkliste für Unternehmen | AHAD"
        description="Reinigungsfirma wechseln: Bedarf prüfen, Fristen objektbezogen planen, Angebote vergleichbar bewerten und die Übergabe an Tag 0, 7 und 30 steuern."
        keywords="Reinigungsfirma wechseln, Kündigung Reinigungsvertrag, Ausschreibung Gebäudereinigung, Checkliste Reinigungswechsel"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="Reinigungsfirma wechseln: den Übergang vorbereiten"
        lead="Eine Reinigungsfirma wechseln Sie in fünf Schritten: Mängel dokumentieren, Vertrag und Kündigungsfrist prüfen, Leistungsverzeichnis aktualisieren, Angebote auf gleicher Grundlage vergleichen und die Übergabe mit Kontrollen an Tag 0, 7 und 30 planen. Wie lange das dauert, bestimmt vor allem der Kündigungstermin im bestehenden Vertrag."
        image="/images/ahad/meeting.webp"
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'Anbieterwechsel' }]}
      />

      <ArticleBody slug={SLUG}>
        <h2 id="wechselbedarf-pruefen">Wechselbedarf prüfen: zuerst Ursache und Ziel klären</h2>
        <p>
          Ein Anbieterwechsel ist dann sachlich begründbar, wenn die aktuelle Leistung trotz vereinbarter Korrekturen
          nicht zum Qualitätsziel passt oder sich der Bedarf des Objekts wesentlich verändert hat. Die Entscheidung
          sollte nicht allein auf einzelnen Beschwerden beruhen. Facility Management (FM) und Einkauf benötigen ein
          gemeinsames Bild aus Leistungsverzeichnis, Kontrollergebnissen, Reklamationen, Reaktionszeiten und
          Vertragslage. Daraus ergibt sich, welcher Weg passt:
        </p>
        <FactList
          items={[
            {
              label: 'Nachsteuern',
              text: 'Wenn die Leistung eindeutig vereinbart ist und konkrete Korrekturmaßnahmen noch nicht geprüft wurden.',
            },
            {
              label: 'Leistung neu ordnen',
              text: 'Wenn Flächen, Nutzung, Intervalle oder Qualitätsziele nicht mehr zum bestehenden Vertrag passen.',
            },
            {
              label: 'Wechsel vorbereiten',
              text: 'Wenn relevante Abweichungen wiederholt auftreten oder die benötigte Leistung dauerhaft nicht bereitgestellt wird.',
            },
          ]}
        />

        <h3>Entscheidungsgrundlage dokumentieren</h3>
        <ul>
          <li>Abweichung mit Datum, Bereich, vereinbartem Soll und beobachtetem Ist festhalten.</li>
          <li>Reklamationsweg, Reaktionszeit und Ergebnis der Korrektur dokumentieren.</li>
          <li>Prüfen, ob das Leistungsverzeichnis die heutige Nutzung und die Qualitätsziele noch abbildet.</li>
          <li>Laufzeit, Kündigungstermin, Frist, Form und Verlängerung aus dem konkreten Vertrag erfassen.</li>
          <li>Versorgungskritische Bereiche und eine zulässige Unterbrechung ausdrücklich benennen.</li>
        </ul>

        <Note title="Vertrag vor Terminentscheidung prüfen">
          <p>
            Eine allgemeine Kündigungsfrist oder sichere Standardreihenfolge gibt es nicht. Der konkrete Vertrag und
            die Versorgungskontinuität bestimmen, wann Ausschreibung, Beauftragung und Kündigung sinnvoll koordiniert
            werden. Bei unklaren Klauseln oder einer außerordentlichen Kündigung ist rechtliche Beratung angezeigt.
          </p>
        </Note>

        <h2 id="wechsel-planen">Wechsel vom Zieltermin rückwärts planen</h2>
        <p>
          Der Starttermin des neuen Dienstleisters (Tag 0) ist der feste Bezugspunkt. Von dort wird rückwärts geplant:
          Mobilisierung braucht eine abgeschlossene Leistungsdefinition und Beauftragung; die Auswahl braucht
          vergleichbare Angebote; und die Beendigung des Altvertrags muss zu den individuell geprüften
          Vertragsterminen passen. Ein aktuelles{' '}
          <Link to="/fachwissen/leistungsverzeichnis-gebaeudereinigung-erstellen" className="inline-link">
            Leistungsverzeichnis
          </Link>{' '}
          ist dabei die gemeinsame Datengrundlage.
        </p>
        <DataTable
          caption="Phasen relativ zu Vertragstermin und geplantem Tag 0"
          head={['Meilenstein', 'Voraussetzung', 'Ergebnis', 'Federführung']}
          rows={[
            [
              'Entscheidungspunkt',
              'Vertragstermine und dokumentierter Handlungsbedarf',
              'Ziel, Budgetrahmen und zulässige Versorgungslücke',
              'Geschäftsführung, FM, Einkauf',
            ],
            [
              'Auswahl vor Beauftragung',
              'Einheitliches Leistungsverzeichnis, Bewertungskriterien und Begehungsdaten',
              'Nachvollziehbare Auswahlentscheidung und geklärte Ausschlüsse',
              'Einkauf und FM',
            ],
            [
              'Vertragskoordination',
              'Geprüfte Fristen, Freigaben und Entscheidungsbefugnisse',
              'Abgestimmtes Ende, Startdatum und Eskalationsplan',
              'Auftraggeber, bei Bedarf Rechtsberatung',
            ],
            [
              'Mobilisierung bis Tag 0',
              'Beauftragter Umfang und benannte Verantwortliche',
              'Personal-, Zugangs-, Material-, Sicherheits- und Kontrollplan',
              'Neuer Dienstleister und FM',
            ],
          ]}
        />

        <h3>§ 613a BGB als möglichen Einzelfallpunkt behandeln</h3>
        <p>
          Ein Dienstleisterwechsel löst nicht automatisch einen Betriebsübergang aus. Ob § 613a BGB relevant sein kann,
          hängt von den tatsächlichen Umständen ab und sollte bei Anhaltspunkten arbeitsrechtlich geprüft werden. Im
          Projektplan genügt dafür zunächst ein eigener Prüfpunkt: Wer erhebt welche Informationen, wer bewertet sie
          und bis wann muss das Ergebnis für Vergabe und Mobilisierung vorliegen?
        </p>

        <h2 id="angebote-vergleichen">Angebote auf gleicher Grundlage vergleichen</h2>
        <p>
          Ein Endpreis ist erst aussagekräftig, wenn Umfang, Häufigkeit, Zeitansatz, Ausschlüsse und
          Qualitätssteuerung vergleichbar sind. Allgemeine m²-Leistungswerte reichen dafür nicht aus: Sie müssen zu
          Raumarten, Möblierung, Verfahren, Zugänglichkeit und vereinbartem Ergebnis passen.
        </p>
        <DataTable
          caption="Kriterien für den Angebotsvergleich"
          head={['Kriterium', 'Zu klärende Frage', 'Geeigneter Nachweis']}
          rows={[
            [
              'Leistungsumfang',
              'Sind Tätigkeiten, Intervalle, Raumgruppen und Sonderleistungen identisch?',
              'Ausgefülltes Leistungsverzeichnis mit Ausschlüssen',
            ],
            [
              'Kalkulationslogik',
              'Welche Einsatzzeit und welche Objektannahmen liegen zugrunde?',
              'Zeitansatz je Raumgruppe oder Revier',
            ],
            [
              'Gesamtkosten',
              'Welche Zuschläge, Materialien und Preisänderungen sind enthalten?',
              'Preisblatt über die geplante Vertragsdauer',
            ],
            [
              'Betriebsorganisation',
              'Wer leitet das Objekt und wie ist Vertretung geregelt?',
              'Organigramm, Erreichbarkeit und Eskalationsweg',
            ],
            [
              'Qualität',
              'Wie werden Soll, Kontrolle, Abweichung und Korrektur dokumentiert?',
              'Kontrollplan, Musterreport und Reaktionszeiten',
            ],
            [
              'Mobilisierung',
              'Sind Personal, Zutritt, Geräte und Einweisung bis Tag 0 gesichert?',
              'Verbindlicher Mobilisierungsplan',
            ],
          ]}
        />
        <p>
          Nutzen Sie für alle Bieter dieselbe{' '}
          <Link to="/fachwissen/checkliste-reinigungsangebot" className="inline-link">
            Angebots-Checkliste
          </Link>
          . Formeln und Kostenbestandteile erläutert der{' '}
          <Link to="/fachwissen/was-kostet-gebaeudereinigung-stundensatz-preise" className="inline-link">
            Kosten-Leitfaden
          </Link>
          .
        </p>

        <h2 id="uebergabe-sichern">Übergabe mit Aufgaben für Tag 0, 7 und 30 sichern</h2>
        <p>
          Zuständigkeiten sollten im Projekt- oder Übergabeplan ausdrücklich vereinbart werden. Die folgende Matrix ist
          ein Ausgangspunkt; vertragliche Pflichten des bisherigen und neuen Dienstleisters können davon abweichen.
        </p>
        <DataTable
          className="[&_thead_th:first-child]:w-[26%]"
          caption="Aufgabenmatrix rund um den Starttermin"
          head={['Zeitpunkt', 'Auftraggeber / FM', 'Bisheriger Dienstleister', 'Neuer Dienstleister']}
          rows={[
            [
              milestone('Vor Tag 0', 'Mobilisierungs- und Übergabeplan'),
              'Zutritt, Regeln, Lager, Ansprechpartner und Freigaben bereitstellen',
              'Vertraglich geschuldete Rückgaben und Abschlussinformationen abstimmen',
              'Personal einweisen, Geräte und Material disponieren, Reviere planen',
            ],
            [
              milestone('Tag 0', 'unterzeichnetes Startprotokoll'),
              'Start freigeben und bekannte Ausgangsmängel bestätigen',
              'Vereinbarte Schlüssel, Räume oder Gegenstände übergeben',
              'Leistung starten, Anwesenheit und Abweichungen melden',
            ],
            [
              milestone('Tag 7', 'Maßnahmenliste mit Termin und Verantwortlichen'),
              'Nutzerfeedback bündeln und erste Begehung durchführen',
              'Nur noch vereinbarte Restpunkte bearbeiten',
              'Revierzeiten, Material und Einweisung anhand der Befunde korrigieren',
            ],
            [
              milestone('Tag 30', '30-Tage-Review und aktualisierter Kontrollplan'),
              'Soll-Ist-Bewertung und Regelbetrieb freigeben oder nachsteuern',
              'Keine Rolle, sofern keine offenen Vertragspunkte bestehen',
              'Qualitätsbericht, Trends und offene Risiken vorlegen',
            ],
          ]}
        />

        <h3>Betreuungsfähigkeit bewerten</h3>
        <p>
          Der Unternehmenssitz allein belegt weder Reaktionsgeschwindigkeit noch Vertretungssicherheit.
          Aussagekräftiger sind Kriterien, die sich vertraglich messen lassen: zugesagte Erreichbarkeit, Reaktions- und
          Wiederherstellungszeiten, Kapazität für Vertretungen, Befugnisse der Objektleitung, dokumentierte Eskalation
          und die Häufigkeit gemeinsamer Qualitätsbegehungen.
        </p>
      </ArticleBody>

      <FaqSection id="faq" items={faqs} />

      <ArticleFooter slug={SLUG} />

      <CTABand
        title="Besichtigung für den Anbieterwechsel vereinbaren"
        lead="Vor Ort erfassen wir anhand von Zieltermin, bekannten Qualitätsproblemen und vorhandenem Leistungsverzeichnis den künftigen Umfang für das Angebot."
      />
    </article>
  );
}
