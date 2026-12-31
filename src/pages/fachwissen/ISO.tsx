import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import ArticleBody from '@/components/ArticleBody';
import ArticleFooter from '@/components/ArticleFooter';
import FaqSection from '@/components/FaqSection';
import CTABand from '@/components/CTABand';
import DataTable from '@/components/ui/DataTable';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { buildArticleSchema, EDITORIAL_ARTICLES } from '@/data/editorial';
import { IMG } from '@/lib/images';

const SLUG = 'iso-9001-iso-14001-gebaeudereinigung-unternehmen' as const;

const faqs: FAQItem[] = [
  {
    question: 'Was belegt ein ISO-9001-Zertifikat bei einer Reinigungsfirma?',
    answer:
      'Es dokumentiert, dass eine Zertifizierungsstelle das Qualitätsmanagementsystem der genannten Organisation im ausgewiesenen Geltungsbereich gegen die angegebene Normausgabe bewertet hat. Es belegt nicht automatisch die Qualität jeder einzelnen Reinigung oder jedes betreuten Objekts.',
  },
  {
    question: 'Was belegt ein ISO-14001-Zertifikat?',
    answer:
      'Es bezieht sich auf ein Umweltmanagementsystem im ausgewiesenen Geltungsbereich. Daraus folgt nicht automatisch, dass ein bestimmtes Reinigungsmittel eingesetzt, eine konkrete Verbrauchsmenge unterschritten oder eine bestimmte CO₂-Reduktion erreicht wird. Solche Ergebnisse benötigen eigene, objektbezogene Nachweise.',
  },
  {
    question: 'Welche Normausgaben sind aktuell?',
    answer:
      'Zum redaktionellen Prüfstand vom 13. Juli 2026 ist ISO 9001:2015 die veröffentlichte Ausgabe der ISO 9001; ISO 14001:2026 ist die veröffentlichte Ausgabe der ISO 14001. Weicht die Ausgabe auf einem Zertifikat ab, sollten Gültigkeit und mögliche Übergangsregeln direkt mit der Zertifizierungsstelle geprüft werden.',
  },
  {
    question: 'Wie prüft man ein ISO-Zertifikat?',
    answer:
      'Prüfen Sie Organisation und Standorte, Norm und Ausgabe, Zertifikatsnummer, Gültigkeit, Geltungsbereich, Zertifizierungsstelle und deren Akkreditierung. Gleichen Sie anschließend ab, wie das Managementsystem im konkreten Objekt umgesetzt wird, etwa über Leistungsverzeichnis, Kontrollplan, Reklamationsprozess und dokumentierte Korrekturmaßnahmen.',
  },
  {
    question: 'Braucht ein Reinigungsdienstleister ISO 9001 und ISO 14001?',
    answer:
      'Nicht pauschal. Welche Nachweise angemessen sind, hängt von den Qualitäts- und Umweltrisiken des Auftrags sowie von den Vergabe- und Vertragsunterlagen ab. Ein Zertifikat sollte nur verlangt und bewertet werden, wenn sein Geltungsbereich zur ausgeschriebenen Leistung passt.',
  },
  {
    question: 'Führt ein ISO-Zertifikat bei öffentlichen Vergaben automatisch zu einem Vorteil?',
    answer:
      'Nein. Ob und wie Managementsysteme als Nachweis berücksichtigt werden, ergibt sich aus den konkreten Vergabeunterlagen und den anwendbaren Regeln. Ein Zertifikat bewirkt weder automatisch zusätzliche Wertungspunkte noch einen Zuschlag; bei öffentlichen Vergaben können zudem gleichwertige Nachweise zu berücksichtigen sein.',
  },
];

export default function FachwissenISO() {
  return (
    <article>
      <SEO
        ogType="article"
        title="ISO 9001 & ISO 14001 bei Reinigungsfirmen prüfen | AHAD"
        description="Was ISO-9001- und ISO-14001-Zertifikate belegen, wo ihre Grenzen liegen und wie Einkauf und FM Zertifikat, Geltungsbereich und Objektnachweise prüfen."
        keywords="ISO 9001 Gebäudereinigung, ISO 14001 Reinigung, Zertifikat prüfen, Qualitätsmanagement Reinigung, Umweltmanagement Gebäudereinigung"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="ISO 9001 und ISO 14001: Was Zertifikate belegen"
        lead="Ein Zertifikat bewertet ein Managementsystem im angegebenen Geltungsbereich. Für die Auswahl eines Reinigungsdienstleisters müssen Auftraggeber zusätzlich prüfen, wie die Anforderungen im konkreten Objekt umgesetzt und nachgewiesen werden."
        image={IMG.treppenhaus}
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'ISO-Zertifikate prüfen' }]}
      />

      <ArticleBody slug={SLUG}>
        <h2 id="iso-9001-einordnen">ISO 9001 richtig einordnen</h2>
        <p>
          Die ISO 9001 beschreibt Anforderungen an ein Qualitätsmanagementsystem. Mit Stand vom 13. Juli 2026 ist{' '}
          <strong>ISO 9001:2015</strong> die veröffentlichte Ausgabe. Ein Zertifikat dokumentiert, welche Organisation,
          Standorte und Tätigkeiten eine Zertifizierungsstelle innerhalb des ausgewiesenen Geltungsbereichs bewertet
          hat.
        </p>
        <p>
          Für Auftraggeber ist das ein nützlicher Systemnachweis. Ob die vereinbarte Leistung in einem konkreten Büro,
          einer Produktion oder einem sensiblen Bereich erreicht wird, zeigen erst objektbezogene Vorgaben und
          Nachweise: Leistungsverzeichnis, Kontrollplan, Prüfergebnisse, Abweichungen und Korrekturmaßnahmen.
        </p>

        <h3>Zwei Fragen an jedes Zertifikat</h3>
        <ul>
          <li>Deckt der Geltungsbereich unsere Leistung ab?</li>
          <li>Mit welchen Kontrollen im Objekt wird das System in unserem Auftrag wirksam?</li>
        </ul>

        <h2 id="normen-vergleichen">ISO 9001 und ISO 14001 vergleichen</h2>
        <p>
          ISO 9001 und ISO 14001 sind Managementsystemnormen mit unterschiedlichen Schwerpunkten. Die im April 2026
          veröffentlichte <strong>ISO 14001:2026</strong> betrifft Umweltmanagement. Auch sie schreibt nicht automatisch
          ein bestimmtes Reinigungsmittel, Dosiersystem oder Verbrauchsergebnis vor. Maßgeblich sind die im System
          bewerteten Umweltaspekte, Ziele, Maßnahmen und messbaren Ergebnisse.
        </p>
        <DataTable
          caption="ISO 9001 und ISO 14001 aus Sicht eines Auftraggebers"
          head={['Prüfpunkt', 'ISO 9001:2015', 'ISO 14001:2026']}
          rows={[
            ['Gegenstand', 'Qualitätsmanagementsystem', 'Umweltmanagementsystem'],
            [
              'Zertifikat unterstützt',
              'Einordnung definierter Prozesse und Verantwortlichkeiten im Geltungsbereich',
              'Einordnung des Umgangs mit relevanten Umweltaspekten im Geltungsbereich',
            ],
            [
              'Belegt nicht automatisch',
              'Mangelfreie Reinigung, feste Reaktionszeit oder Qualität jedes Objekts',
              'Bestimmte Mittel, konkrete Einsparungen, Emissionswerte oder vollständige Rechtskonformität',
            ],
            [
              'Zusätzlich objektbezogen prüfen',
              'Qualitätsziel, Prüfmethode, Reklamations- und Korrekturprozess',
              'Produkte, Dosierung, Verbräuche, Entsorgung und vereinbarte Umweltkennzahlen',
            ],
          ]}
        />

        <h2 id="beschaffung">Zertifikate in der Beschaffung nutzen</h2>
        <p>
          Bei der Anbieterbewertung sollten System- und Objektnachweise getrennt betrachtet werden. Erst beide zusammen
          zeigen, ob der Dienstleister die ausgeschriebene Leistung steuern und die vereinbarte Qualität im Objekt
          nachweisen kann.
        </p>
        <DataTable
          // Weiche Trennstellen (\u00ad) im Text greifen nur, solange die Spalten schmal sind.
          className="xl:[&_td]:hyphens-none"
          caption="Aussagekraft verschiedener Nachweise"
          head={['Nachweis', 'Unterstützt die Bewertung von', 'Belegt nicht']}
          rows={[
            [
              'ISO-9001-Zertifikat',
              'Geprüftem Qualitätsmanagement\u00adsystem im genannten Geltungsbereich',
              'Qualität jedes einzelnen Reinigungsergebnisses',
            ],
            [
              'ISO-14001-Zertifikat',
              'Geprüftem Umweltmanagement\u00adsystem im genannten Geltungsbereich',
              'Bestimmtes Produkt oder messbare Reduktion im Auftrag',
            ],
            [
              'Leistungsverzeichnis und Qualitätsvereinbarung',
              'Vereinbarten Tätigkeiten, Ergebnissen, Kontrollen und Zuständigkeiten',
              'Dass die Vorgaben bereits wirksam ausgeführt werden',
            ],
            [
              'Objekt- und Abweichungsprotokolle',
              'Tatsächlichen Kontrollen, Feststellungen und Korrekturen im Objekt',
              'Unternehmensweite Reife des Managementsystems',
            ],
            [
              'Verbrauchs- und Umweltdaten',
              'Messwerten innerhalb einer definierten Systemgrenze',
              'Dass eine Veränderung allein durch die Zertifizierung verursacht wurde',
            ],
          ]}
        />

        <h3>Hinweis für öffentliche Vergaben</h3>
        <p>
          <a
            href="https://www.gesetze-im-internet.de/vgv_2016/__49.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            § 49 der Vergabeverordnung (VgV)
            <span className="sr-only"> (öffnet neuen Tab)</span>
          </a>{' '}
          regelt den Nachweis von Qualitäts- und Umweltmanagementnormen, wenn ein öffentlicher Auftraggeber
          entsprechende Bescheinigungen verlangt. Dabei können unter den gesetzlichen Voraussetzungen gleichwertige
          Bescheinigungen oder andere gleichwertige Unterlagen anzuerkennen sein. Ob ein Nachweis Eignung oder Wertung
          betrifft, bestimmen die Vergabeunterlagen; ein Zertifikat erzeugt keine automatische Zuschlagswirkung. Diese
          Einordnung ersetzt keine vergaberechtliche Prüfung.
        </p>

        <h2 id="zertifikat-pruefen">Zertifikat und Objektumsetzung in sieben Schritten prüfen</h2>
        <p>
          Die Prüfung beginnt beim Dokument und endet bei der Umsetzung im Objekt. Offene Punkte sollten vor der
          Beauftragung geklärt und vertraglich festgehalten werden.
        </p>
        <ol>
          <li>
            <strong>Organisation abgleichen:</strong> Firmenname, Rechtsform und die für den Auftrag relevanten
            Standorte mit dem Angebot vergleichen.
          </li>
          <li>
            <strong>Norm und Ausgabe lesen:</strong> Angegebene Normausgabe prüfen; bei Abweichungen Gültigkeit oder
            Übergangsregeln direkt klären.
          </li>
          <li>
            <strong>Gültigkeit prüfen:</strong> Zertifikatsnummer, Ausstellungs- und Ablaufdatum sowie aktuellen
            Zertifikatsstatus kontrollieren.
          </li>
          <li>
            <strong>Geltungsbereich lesen:</strong> Prüfen, ob der Geltungsbereich die relevante Reinigungsleistung und
            Organisationseinheit umfasst.
          </li>
          <li>
            <strong>Stelle und Akkreditierung prüfen:</strong> Zertifizierungsstelle und deren Akkreditierung
            nachvollziehen. Ein Logo auf dem Dokument genügt nicht.
          </li>
          <li>
            <strong>Objektumsetzung belegen:</strong> Leistungsverzeichnis, Kontrollplan, Zuständigkeiten, Abweichungs-
            und Korrekturprozess für das konkrete Objekt anfordern.
          </li>
          <li>
            <strong>Lücken vertraglich schließen:</strong> Fehlende Nachweise, Berichte, Kennzahlen und Prüftermine
            eindeutig vereinbaren.
          </li>
        </ol>
      </ArticleBody>

      <FaqSection id="faq" items={faqs} />

      <ArticleFooter slug={SLUG} />

      <CTABand
        title="Zertifikate und Objektnachweise abgleichen"
        lead="Wir klären mit Ihnen, welche Qualitäts- und Umweltnachweise für Ihr Objekt relevant sind."
      />
    </article>
  );
}
