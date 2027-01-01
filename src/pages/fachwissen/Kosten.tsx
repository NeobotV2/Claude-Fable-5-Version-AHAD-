import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import ArticleBody from '@/components/ArticleBody';
import ArticleFooter from '@/components/ArticleFooter';
import FaqSection from '@/components/FaqSection';
import CTABand from '@/components/CTABand';
import DataTable from '@/components/ui/DataTable';
import FactList from '@/components/ui/FactList';
import HeadlineText from '@/components/ui/HeadlineText';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { buildArticleSchema, EDITORIAL_ARTICLES } from '@/data/editorial';
import { IMG } from '@/lib/images';

const SLUG = 'was-kostet-gebaeudereinigung-stundensatz-preise' as const;

const faqs: FAQItem[] = [
  {
    question: 'Was kostet Gebäudereinigung pro Stunde?',
    answer:
      'Der Stundensatz einer Reinigungsfirma liegt über dem Lohn der Reinigungskraft. Er deckt auch Sozialabgaben, bezahlte Ausfallzeiten, Material, Maschinen, Objektleitung, Versicherung und Gewinn. Die Untergrenze für den Lohn ist seit dem 1. Januar 2027 der gesetzliche Mindestlohn von 14,60 € brutto. Dieser Leitfaden rechnet mit angenommenen 34 € je Stunde. Das ist ein Rechenwert und kein Angebot von AHAD Cleaning. Einen verbindlichen Festpreis erhalten Sie nach der kostenlosen Besichtigung.',
  },
  {
    question: 'Was kostet Büroreinigung pro Quadratmeter?',
    answer:
      'Im Rechenbeispiel kosten Büro- und Verkehrsflächen 0,14 € je m² und Durchgang, Sanitär- und Küchenflächen 0,45 €. Grundlage sind angenommene 34 € je Stunde und 250 m² beziehungsweise 75 m² pro Stunde. Die Formel lautet: Stundensatz geteilt durch Fläche pro Stunde. Für Ihr Objekt gelten andere Werte, denn Möblierung, Bodenbelag und Sanitäranteil verändern die Leistung pro Stunde.',
  },
  {
    question: 'Wie setzt sich der Stundensatz in der Gebäudereinigung zusammen?',
    answer:
      'Zu einer Kalkulation gehören der aktuell geltende Mindestlohn (gesetzlich oder für die Branche), Lohnneben- und Ausfallkosten sowie je nach Auftrag Material, Maschinen, Anfahrt, Objektleitung, Qualitätskontrolle, Verwaltung, Versicherung, Wagnis und Gewinn. Die aktuelle Lohnuntergrenze sollte direkt beim BMAS geprüft werden.',
  },
  {
    question: 'Warum sind sehr billige Reinigungsangebote riskant?',
    answer:
      'Ein niedriger Preis allein belegt keinen Verstoß. Prüfen Sie, ob Leistungsumfang, Zeitansatz, Leistungswert und relevante Nachweise nachvollziehbar sind und ob alle Angebote dieselbe Grundlage verwenden. Rechtliche Haftungsfragen sollten im Einzelfall fachlich geprüft werden.',
  },
  {
    question: 'Festpreis oder Abrechnung nach Stunden: Was ist besser?',
    answer:
      'Ein Festpreis kann bei klar definiertem Leistungsverzeichnis Planbarkeit schaffen; Stundenabrechnung kann für noch nicht sicher quantifizierbare Zusatzleistungen sinnvoll sein. Welche Form passt, hängt von Umfang, Änderungsregeln und Risikoverteilung des konkreten Auftrags ab.',
  },
  {
    question: 'Wie bekomme ich einen verbindlichen Preis für mein Objekt?',
    answer:
      'Über eine Objektbesichtigung: Dabei werden Flächen, Bodenbeläge, Nutzung und gewünschte Intervalle aufgenommen und in einem Leistungsverzeichnis festgehalten. Auf dieser Basis wird das verbindliche Angebot für Ihr Objekt erstellt.',
  },
];

export default function FachwissenKosten() {
  return (
    <article>
      <SEO
        ogType="article"
        title="Gebäudereinigung Kosten: Stundensatz & m²-Preise | AHAD"
        description="Was kostet Gebäudereinigung? Stundensatz, Leistungswerte und m²-Preise erklärt, mit Rechenbeispielen und offengelegten Annahmen für Ihr Objekt."
        keywords="Was kostet Gebäudereinigung, Gebäudereinigung Kosten, Büroreinigung Kosten pro m², Stundensatz Gebäudereinigung, Unterhaltsreinigung Preis, Reinigung Preise Villingen-Schwenningen, AHAD Cleaning"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="Was kostet Gebäudereinigung? Stundensatz, m²-Preise und Beispiele"
        lead="Eine Büroetage mit 500 m² zu reinigen dauert im Rechenbeispiel rund 2,75 Stunden. Bei angenommenen 34 € je Stunde sind das 93,50 € pro Durchgang, also rund 0,19 € je m². Den tatsächlichen Preis bestimmen Stundensatz, Fläche pro Stunde und Reinigungsintervall."
        image={IMG.unterhaltDetail}
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'Reinigungskosten kalkulieren' }]}
      />

      <ArticleBody slug={SLUG}>
        <h2 id="kostenbestandteile">Der Stundensatz und seine Kostenbestandteile</h2>
        <p>
          Für die folgenden Formeln verwenden wir <strong>34 € pro Reinigungsstunde als Annahme</strong>. Sie ist
          weder Marktspanne noch Preisversprechen. Entscheidend ist, welche Leistungen und Kostenbestandteile ein
          konkret angebotenes Stundenentgelt abdeckt:
        </p>
        <FactList
          items={[
            {
              label: 'Tariflohn und Lohnnebenkosten',
              text: 'Aktuell geltender Mindestlohn (gesetzlich oder für die Branche) plus Sozialversicherung und Umlagen; den jeweils aktuellen Wert weist das Bundesministerium für Arbeit und Soziales (BMAS) aus.',
            },
            {
              label: 'Ausfallzeiten',
              text: 'Urlaub, Krankheit und Feiertage werden bezahlt, sind aber nicht produktiv. Sie müssen auf die geleisteten Stunden umgelegt werden.',
            },
            {
              label: 'Material und Maschinen',
              text: 'Reinigungsmittel, Verbrauchsmaterial, Abschreibung und Wartung der Maschinen.',
            },
            {
              label: 'Objektleitung und Qualität',
              text: 'Fester Ansprechpartner, Einarbeitung, dokumentierte Qualitätskontrollen, Vertretungsorganisation.',
            },
            {
              label: 'Verwaltung, Versicherung, Gewinn',
              text: 'Betriebshaftpflicht, Lohnabrechnung, Disposition und ein angemessener Unternehmergewinn.',
            },
          ]}
        />
        <p>
          Ein Stundenpreis lässt sich deshalb nur zusammen mit Leistungsumfang, Zeitansatz und Kostenbestandteilen
          bewerten. Ein Preis allein belegt weder Qualität noch einen Verstoß.
        </p>

        <h2 id="leistungswert">
          <HeadlineText text="Vom Stundensatz zum m²-Preis: der Leistungswert" />
        </h2>
        <p>
          Für die Kosten je m² ist neben dem Stundensatz der <strong>Leistungswert</strong> maßgeblich, also der für
          eine konkrete Tätigkeit und Fläche angesetzte Quadratmeterumfang je Arbeitsstunde. Er muss aus Verfahren,
          Zugänglichkeit, Möblierung, Verschmutzung und Qualitätsziel objektbezogen begründet werden.
        </p>
        <DataTable
          short
          caption="Rechenbeispiele bei einem angenommenen Stundensatz von 34 €"
          head={['Fläche', 'Angenommener Leistungswert', 'Kosten je m²']}
          rows={[
            ['Büro und Verkehrs\u00adflächen', '250 m²/h', '0,14 €'],
            ['Sanitär und Küche', '75 m²/h', '0,45 €'],
          ]}
        />
        <p>Formel: Stundensatz ÷ Leistungswert = Kosten je m² und Reinigungsdurchgang.</p>

        <h2 id="rechenbeispiel">Rechenbeispiel: Büroetage mit 500 m²</h2>
        <p>
          Annahmen: 420 m² Büro- und Verkehrsfläche mit 250 m²/h, 80 m² Sanitär- und Küchenfläche mit 75 m²/h,
          Stundensatz 34 €.
        </p>
        <DataTable
          short
          caption="Zeit und Kosten für einen vollständigen Durchgang"
          head={['Schritt', 'Rechnung', 'Ergebnis']}
          rows={[
            ['Büro und Verkehrsflächen', '420 ÷ 250', '1,68 Std.'],
            ['Sanitär und Küche', '80 ÷ 75', '1,07 Std.'],
            ['Gesamtzeit', '1,68 + 1,07', '2,75 Std.'],
            ['Kosten', '2,75 × 34 €', <strong className="font-semibold text-navy">93,50 €</strong>],
          ]}
        />
        <p>
          Ein Monatswert lässt sich erst bilden, wenn der Turnus jeder Raumgruppe feststeht. Büro-, Sanitär- und
          Küchenleistungen dürfen nicht pauschal mit derselben Frequenz hochgerechnet werden. Die tatsächliche
          Kalkulation folgt dem{' '}
          <Link to="/fachwissen/leistungsverzeichnis-gebaeudereinigung-erstellen" className="inline-link">
            Leistungsverzeichnis
          </Link>{' '}
          nach der Besichtigung.
        </p>

        <h2 id="preistreiber">Was den Preis nach oben oder unten bewegt</h2>
        <ul>
          <li>
            <strong>Reinigungsintervall:</strong> Eine bedarfsorientierte Taktung kann gegenüber einem festen Turnus
            Stunden reduzieren, wenn Hygiene- und Qualitätsziele eingehalten werden.
          </li>
          <li>
            <strong>Sanitäranteil:</strong> Kleinteilige Ausstattung, definierte Hygieneschritte und
            Verbrauchsmaterial können den Zeitansatz erhöhen.
          </li>
          <li>
            <strong>Möblierung und Bodenbelag:</strong> Teppich, viele Arbeitsplätze und Hindernisse senken den
            Leistungswert.
          </li>
          <li>
            <strong>Reinigungszeiten:</strong> Arbeit in Randzeiten kann Zuschläge auslösen, Tagdienst im laufenden
            Betrieb in der Regel nicht.
          </li>
          <li>
            <strong>Flächenzuschnitt und Wege:</strong> Zusammenhängende Reviere können Wege- und Rüstzeiten
            verringern; Etagen, Zutritte und weite Wege können sie erhöhen.
          </li>
          <li>
            <strong>Zusatzleistungen:</strong> Glasreinigung, Grundreinigung und Winterdienst werden separat kalkuliert.
          </li>
        </ul>

        <h3>Prüfpunkte bei auffällig niedrigen Angeboten</h3>
        <ul>
          <li>
            <strong>Nicht erklärte Kalkulation:</strong> Preis, Zeitansatz, Leistungswert und enthaltene
            Kostenbestandteile bleiben unklar.
          </li>
          <li>
            <strong>Pauschalpreis ohne Leistungsverzeichnis:</strong> Ohne gemeinsame Leistungsgrundlage bleibt unklar,
            welche Umfänge im Preis enthalten sind.
          </li>
          <li>
            <strong>Unklare Nachweise:</strong> Relevante Entgelt-, Versicherungs- und Sozialversicherungsnachweise
            sollten aktuell, plausibel und auf den Auftrag bezogen sein.
          </li>
          <li>
            <strong>Nicht begründete Leistungswerte:</strong> Werte müssen zu Fläche, Möblierung, Tätigkeit, Verfahren
            und Qualitätsziel passen.
          </li>
        </ul>

        <h2>Warum Angebote trotz gleicher Lohnuntergrenze abweichen</h2>
        <p>
          Die gesetzliche beziehungsweise tarifliche Lohnuntergrenze ist nur ein Baustein. Unterschiede entstehen unter
          anderem durch Flächenzuschnitt, Rüst- und Wegezeiten, Zutrittsregeln, Schicht- oder Randzeiten, Maschinen- und
          Materialbedarf, Vertretungsorganisation, gewünschte Qualitätskontrollen sowie abgegrenzte Sonderleistungen.
          Vergleichbar werden Angebote daher erst, wenn alle Anbieter dieselben Objektdaten, Leistungen, Turnusse und
          Qualitätsziele kalkulieren.
        </p>
      </ArticleBody>

      <FaqSection id="faq" items={faqs} />

      <ArticleFooter slug={SLUG} />

      <CTABand
        title="Was kostet die Reinigung Ihres Objekts?"
        lead="Wir besichtigen Ihr Objekt und kalkulieren das Angebot nachvollziehbar nach dem vereinbarten Leistungsumfang."
      />
    </article>
  );
}
