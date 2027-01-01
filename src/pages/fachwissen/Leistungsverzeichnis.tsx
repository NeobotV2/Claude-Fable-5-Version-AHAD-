import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import ArticleBody from '@/components/ArticleBody';
import ArticleFooter from '@/components/ArticleFooter';
import FaqSection from '@/components/FaqSection';
import CTABand from '@/components/CTABand';
import DataTable from '@/components/ui/DataTable';
import HeadlineText from '@/components/ui/HeadlineText';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { buildArticleSchema, EDITORIAL_ARTICLES } from '@/data/editorial';
import { IMG } from '@/lib/images';

const SLUG = 'leistungsverzeichnis-gebaeudereinigung-erstellen' as const;

const faqs: FAQItem[] = [
  {
    question: 'Was ist ein Leistungsverzeichnis in der Gebäudereinigung?',
    answer:
      'Ein Leistungsverzeichnis (LV) ist die strukturierte, objektbezogene Beschreibung der zu erbringenden Reinigungsleistungen. Es benennt etwa Raumgruppe, Fläche, Tätigkeit, Turnus und Qualitätsziel. Für einen vollständigen Vertrag werden Service-Level, kaufmännische Regeln und geforderte Nachweise getrennt ergänzt.',
  },
  {
    question: 'Was gehört in ein Leistungsverzeichnis für die Reinigung?',
    answer:
      'Zum LV gehören vor allem Objektdaten, Flächen und Raumgruppen, Bodenbeläge, konkrete Tätigkeiten, Turnusse oder Bedarfsauslöser, Qualitätsziele und abgegrenzte Sonderleistungen. Service-Level wie Reaktions- und Eskalationszeiten, Preise und Abrechnungsregeln sowie Eignungs- oder Versicherungsnachweise sollten als eigene Vertragsbausteine erkennbar bleiben.',
  },
  {
    question: 'Was ist der Unterschied zwischen verrichtungsorientiertem und ergebnisorientiertem Leistungsverzeichnis?',
    answer:
      'Beim verrichtungsorientierten LV werden Tätigkeit und Turnus vorgegeben. Beim ergebnisorientierten Modell wird ein prüfbares Ergebnis beschrieben und der Ausführungsweg innerhalb vereinbarter Grenzen dem Dienstleister überlassen. Beide Modelle benötigen eindeutige Kontrolle und Zuständigkeiten; welche Kombination geeignet ist, hängt von Raumgruppe, Hygieneanforderung, Risiko und Vertragsziel ab.',
  },
  {
    question: 'Warum ist ein Leistungsverzeichnis für den Preisvergleich wichtig?',
    answer:
      'Ein gemeinsames, objektbezogenes LV verbessert die Vergleichbarkeit, weil Anbieter dieselben Flächen, Tätigkeiten, Turnusse und Qualitätsziele kalkulieren. Zusätzlich müssen kaufmännische Annahmen und Ausschlüsse vergleichbar ausgewiesen sein. Ein niedriger Preis allein erlaubt noch keine Aussage über Qualität oder Rechtskonformität.',
  },
  {
    question: 'Wer erstellt das Leistungsverzeichnis: Auftraggeber oder Reinigungsfirma?',
    answer:
      'Beides ist üblich. Größere Auftraggeber und öffentliche Ausschreibungen geben das LV selbst (oft mit einem Berater) vor, damit alle Bieter dieselbe Grundlage haben. Kleinere Unternehmen lassen das LV häufig im Rahmen der Objektbegehung vom Reinigungsdienstleister erstellen. In beiden Fällen sollte das LV objektbezogen, nachvollziehbar und prüfbar sein; eine unveränderte Standardvorlage erfüllt das nicht.',
  },
];

export default function FachwissenLeistungsverzeichnis() {
  return (
    <article>
      <SEO
        ogType="article"
        title="Leistungsverzeichnis Gebäudereinigung erstellen | AHAD"
        description="Leistungsverzeichnis (LV) für die Gebäudereinigung erstellen: Aufbau, Bestandteile, verrichtungs- oder ergebnisorientierte Beschreibung, vergleichbare Angebote."
        keywords="Leistungsverzeichnis Gebäudereinigung, LV Reinigung erstellen, Reinigung ausschreiben, Reinigungsleistung Vergleich, ergebnisorientierte Reinigung, DIN EN 13549, AHAD Cleaning"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="Leistungsverzeichnis erstellen: Reinigungsangebote besser vergleichen"
        lead="Ein Leistungsverzeichnis (LV) beschreibt je Raumgruppe Fläche, Tätigkeit, Turnus und Qualitätsziel. Service-Level, Preise und Nachweise gehören in eigene Vertragsbausteine."
        image={IMG.teamMeeting}
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'Leistungsverzeichnis erstellen' }]}
      />

      <ArticleBody slug={SLUG}>
        <h2 id="lv-grundlagen">Welche Funktion ein Leistungsverzeichnis erfüllt</h2>
        <p>
          Konflikte entstehen häufig durch unklare Erwartungen. Das Leistungsverzeichnis übersetzt den Bedarf in
          konkrete Vorgaben und kann als gemeinsame Kalkulationsgrundlage Angebote besser vergleichbar machen. Für die
          spätere Steuerung werden zusätzlich Service-Level, kaufmännische Regeln und Nachweise benötigt. Zusammen
          bilden diese Bausteine den Maßstab der{' '}
          <Link to="/ahad-system" className="inline-link">
            Qualitätskontrolle
          </Link>
          .
        </p>
        <DataTable
          caption="Beispiel einer konkreten LV-Zeile"
          head={['Raumgruppe und Fläche', 'Tätigkeit', 'Turnus', 'Qualitätskriterium']}
          rows={[
            [
              'Büro 1. OG · 420\u00a0m² Teppich',
              'Freie Bodenflächen saugen; erreichbare Randzonen einbeziehen',
              'Mo., Mi. und Fr.; Zusatzleistung nach dokumentiertem Ereignis',
              'Kein loser sichtbarer Schmutz bei vereinbarter Stichprobe',
            ],
          ]}
        />
        <p>Zugänglichkeit, Ausschlüsse und Messverfahren sind bei Bedarf zu ergänzen.</p>

        <h2 id="leistungsmodelle">
          <HeadlineText text="Verrichtungs- oder ergebnisorientiert?" />
        </h2>
        <p>
          Ein LV lässt sich nach zwei Logiken aufbauen. Die Wahl bestimmt, wie viel Spielraum der Dienstleister hat und
          wie Sie die Qualität messen.
        </p>
        <DataTable
          caption="Vergleich der beiden Leistungsmodelle"
          head={['Kriterium', 'Verrichtungsorientiert', 'Ergebnisorientiert']}
          rows={[
            [
              'Vorgabe',
              'Konkrete Tätigkeit und Häufigkeit („Boden täglich wischen“)',
              'Definiertes Sauberkeitsergebnis (Qualitätsniveau)',
            ],
            [
              'Flexibilität',
              'Durch die vereinbarten Tätigkeiten und Turnusse begrenzt',
              'Innerhalb definierter Ergebnis-, Kontroll- und Verfahrensgrenzen',
            ],
            [
              'Kontrolle',
              'Ausführung und vereinbartes Ergebnis prüfen',
              'Prüfbares Qualitäts- und Bewertungsverfahren vereinbaren',
            ],
            [
              'Kalkulation',
              'Mengen und Häufigkeiten sind vorgegeben',
              'Aufwand hängt auch von Mess-, Steuerungs- und Dokumentationslogik ab',
            ],
            [
              'Auswahl',
              'Geeignet, wenn Tätigkeit und Turnus eindeutig vorgegeben werden sollen',
              'Geeignet, wenn Ergebnis und Entscheidungsspielraum belastbar messbar sind',
            ],
          ]}
        />
        <p>
          Eine Kombination kann sinnvoll sein: fest definierte Tätigkeiten dort, wo feste Abläufe erforderlich sind, und
          ergebnisorientierte Steuerung dort, wo Kriterien und Kontrolle tragfähig sind. Die Entscheidung richtet sich
          nach Raumgruppe, Nutzung, Hygiene- und Qualitätsanforderung sowie den{' '}
          <Link to="/fachwissen/unterhaltsreinigung-unternehmen-reinigungsintervalle" className="inline-link">
            Reinigungsintervallen
          </Link>{' '}
          im konkreten Objekt.
        </p>

        <h2 id="lv-bestandteile">
          <HeadlineText text="LV, Service-Level, Konditionen und Nachweise trennen" />
        </h2>
        <p>
          Nicht jede Vertragsanforderung gehört in dieselbe Tabelle. Die Trennung verhindert, dass eine fachliche
          Leistungsänderung unbemerkt kaufmännische oder organisatorische Folgen auslöst. Die konkrete
          Dokumentenstruktur richtet sich nach Vergabe und Vertrag; folgende Abgrenzung eignet sich als Ausgangsbasis:
        </p>
        <DataTable
          caption="Abgrenzung der Vertragsbausteine"
          head={['Baustein', 'Typische Inhalte', 'Prüffrage']}
          rows={[
            [
              'Leistungsverzeichnis',
              'Objekt, Raumgruppe, Fläche, Belag, Tätigkeit, Turnus oder Auslöser, Qualitätsziel, Leistungsgrenzen und Sonderleistungen',
              'Kalkulieren alle Anbieter denselben fachlichen Umfang?',
            ],
            [
              'Service-Level und Qualität',
              'Messverfahren, Stichprobe, Toleranz, Meldung, Reaktions- und Eskalationszeit, Zuständigkeit und Abnahme',
              'Wie werden Ergebnis und Umgang mit Abweichungen geprüft?',
            ],
            [
              'Kaufmännische Regelungen',
              'Preisblatt, Abrechnungsmodell, Laufzeit, Preisänderung, Zusatzauftrag, Mengenänderung und Abgrenzung von Verbrauchsmaterial',
              'Sind Preisannahmen, Optionen und Änderungsfolgen vergleichbar?',
            ],
            [
              'Eignung und Nachweise',
              'Nur auftragsbezogen geforderte Erklärungen, Versicherungsnachweise, Referenzen, Zertifikate und sonstige Eignungsbelege',
              'Sind Anforderung, Stichtag, Geltungsbereich und Prüfmethode eindeutig?',
            ],
          ]}
        />

        <h2 id="lv-erstellen">Schritt für Schritt zum eigenen Leistungsverzeichnis</h2>
        <ol>
          <li>
            <strong>Objekt begehen und Flächen aufmessen:</strong> Räume nach Nutzungsart gliedern und in m² erfassen.
          </li>
          <li>
            <strong>Bodenbeläge und Ausstattung dokumentieren:</strong> Je Belag und Sanitärobjekt die Pflegeanforderung
            notieren.
          </li>
          <li>
            <strong>Nutzungsprofil festlegen:</strong> Mitarbeiterzahl, Besucherfrequenz, Schicht- oder Öffnungszeiten,
            Homeoffice-Quote.
          </li>
          <li>
            <strong>Raumgruppen bilden und Intervalle definieren:</strong> Was wird täglich, wöchentlich, monatlich oder
            quartalsweise gereinigt?
          </li>
          <li>
            <strong>Hygiene- und Nutzungsanforderungen prüfen:</strong> Tätigkeiten und Turnusse aus den Objektvorgaben
            ableiten.
          </li>
          <li>
            <strong>Geeignete Flächen ergebnisorientiert beschreiben:</strong> Qualitätsziel, Messung und
            Entscheidungsspielraum gemeinsam definieren.
          </li>
          <li>
            <strong>Sonderleistungen separat ausweisen:</strong> Glasreinigung, Grundreinigung, Bauschlussreinigung und
            Winterdienst getrennt kalkulierbar machen.
          </li>
          <li>
            <strong>Qualitätssicherung verankern:</strong> Sichtkontrollen, Begehungsprotokolle, Ansprechpartner und
            Eskalationsweg.
          </li>
          <li>
            <strong>Auftragsbezogene Nachweise separat definieren:</strong> Anforderung, Geltungsbereich, Stichtag und
            Prüfmethode benennen.
          </li>
        </ol>

        <h3>Häufige Fehler im Leistungsverzeichnis</h3>
        <ul>
          <li>
            <strong>Standardvorlage ohne Objektprüfung:</strong> Eine Vorlage kann die Struktur liefern, muss aber mit
            Flächen, Nutzung, Belägen und Leistungszielen des Objekts abgeglichen werden.
          </li>
          <li>
            <strong>Unklare Mengengrundlage:</strong> Fehlende oder uneinheitliche Flächen- und Mengenangaben erhöhen
            die Kalkulationsunsicherheit und erschweren den Vergleich.
          </li>
          <li>
            <strong>Kein Qualitäts- oder Kontrollmaßstab:</strong> Ohne definiertes Ergebnis und Prüfverfahren bleiben
            Abweichungen schwer nachvollziehbar.
          </li>
          <li>
            <strong>Vermischte Vertragsbausteine:</strong> Leistung, Service-Level, Konditionen und Nachweise sollten
            erkennbar getrennt sein, damit Änderungen gezielt bewertet werden können.
          </li>
        </ul>

        <h2>Ausschreibungsstand und Änderungen dokumentieren</h2>
        <p>
          Stellen Sie allen Bietern denselben Stand bereit und versehen Sie die Unterlagen mit Version und Datum. Führen
          Sie Bieterfragen zentral und geben Sie Klarstellungen allen Beteiligten in gleicher Form weiter. Änderungen an
          Fläche, Turnus oder Qualitätsziel sollten mit der betroffenen LV-Position sowie möglichen Auswirkungen auf
          Service-Level und Preis dokumentiert werden. Dadurch bleibt erkennbar, auf welchem Stand ein Angebot beruht.
        </p>
      </ArticleBody>

      <FaqSection id="faq" items={faqs} />

      <ArticleFooter slug={SLUG} />

      <CTABand
        title="Reinigungsleistungen ausschreiben"
        lead="Wir erstellen mit Ihnen ein Leistungsverzeichnis für Ihr Gebäude, das alle Anbieter auf derselben Grundlage kalkulieren können."
      />
    </article>
  );
}
