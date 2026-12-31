import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import ArticleBody from '@/components/ArticleBody';
import ArticleFooter from '@/components/ArticleFooter';
import FaqSection from '@/components/FaqSection';
import CTABand from '@/components/CTABand';
import DataTable from '@/components/ui/DataTable';
import FactList from '@/components/ui/FactList';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { buildArticleSchema, EDITORIAL_ARTICLES } from '@/data/editorial';
import { IMG } from '@/lib/images';

const SLUG = 'unterhaltsreinigung-unternehmen-reinigungsintervalle' as const;

const faqs: FAQItem[] = [
  {
    question: 'Wie oft sollte ein Büro gereinigt werden?',
    answer:
      'Eine allgemeingültige Häufigkeit gibt es nicht. Der Plan sollte Nutzung, Verschmutzung, Bodenbelag, betriebliche Hygienevorgaben und das vereinbarte Qualitätsziel je Raumgruppe berücksichtigen. Feste Aufgaben können mit dokumentierten Bedarfsprüfungen für geeignete, weniger sensible Flächen kombiniert werden.',
  },
  {
    question: 'Was bedeutet bedarfsorientierte Reinigung?',
    answer:
      'Bedarfsorientierte Reinigung ergänzt einen definierten Basisplan. Geeignete Leistungen werden anhand vereinbarter Kriterien wie Belegung, Sichtkontrolle oder dokumentierter Verschmutzung ausgelöst. Hygiene- oder vertraglich festgelegte Aufgaben bleiben davon unberührt; Abweichungen sollten nachvollziehbar dokumentiert werden.',
  },
  {
    question: 'Welche Faktoren beeinflussen das Reinigungsintervall?',
    answer:
      'Wichtige Faktoren sind die Anzahl der Mitarbeiter, die Besucherfrequenz, die Art der Bodenbeläge (Teppich vs. Hartboden), die Jahreszeit (im Winter wird mehr Schmutz hereingetragen) und der Repräsentationsanspruch des Unternehmens.',
  },
  {
    question: 'Wie oft sollten Sanitäranlagen im Unternehmen gereinigt werden?',
    answer:
      'Für Sanitäranlagen sollte der Betreiber ein objektbezogenes Reinigungs- und Kontrollintervall aus Nutzung, Öffnungs- oder Schichtzeiten, Verschmutzung und betrieblichen Hygienevorgaben ableiten. Zwischenreinigungen können bei hoher Nutzung sinnvoll sein. Ob eine routinemäßige Desinfektion erforderlich ist, richtet sich nach Hygieneplan, Gefährdung und konkretem Anlass.',
  },
  {
    question: 'Wie wirkt sich der Tariflohn auf die Reinigungskosten aus?',
    answer:
      'Der jeweils geltende Mindestlohn, gesetzlich oder für die Branche, ist ein wichtiger Kalkulationsbestandteil, aber nicht der einzige. Zum Angebot gehören unter anderem Lohnneben- und Ausfallkosten, Objektleitung, Material, Maschinen, Anfahrt und Wagnis. Veränderte Intervalle wirken zunächst auf die geplanten Arbeitsstunden; ihre Wirkung auf den Gesamtpreis muss für den konkreten Leistungsumfang berechnet werden.',
  },
  {
    question: 'Was ist der Unterschied zwischen starrer und dynamischer (bedarfsorientierter) Reinigung?',
    answer:
      'Bei einer festen Logik werden Tätigkeit und Turnus vorab vereinbart. Eine adaptive Logik löst geeignete Leistungen anhand definierter Bedarfskriterien aus. Welche Raumgruppen fest oder adaptiv gesteuert werden können, ergibt sich aus Nutzung, Hygieneplan, Qualitätsziel und Vertrag. Das Konzept benennt außerdem Kontrolle, Dokumentation und Eskalation bei Abweichungen.',
  },
];

export default function FachwissenIntervalle() {
  return (
    <article>
      <SEO
        ogType="article"
        title="Reinigungsintervalle im Büro: Wie oft putzen? | AHAD"
        description="Reinigungsintervalle im Büro festlegen: feste Basisleistungen, Bedarfskriterien je Raumgruppe, Kontrolle und Wirkung des Turnus auf die Arbeitsstunden."
        keywords="Reinigungsintervalle, Unterhaltsreinigung Intervalle, Büroreinigung Taktung, wie oft Büro reinigen, Reinigungsplan Büro, AHAD Cleaning"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="Reinigungsintervalle in Unternehmen festlegen"
        lead="Eine allgemeingültige Häufigkeit gibt es nicht. Ein Reinigungsplan legt je Raumgruppe fest, was einen festen Turnus braucht, was nach Bedarf gereinigt wird und wie das Ergebnis kontrolliert wird."
        image={IMG.unterhaltDetail}
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'Reinigungsintervalle' }]}
      />

      <ArticleBody slug={SLUG}>
        <h2 id="intervalllogik">Fixe und adaptive Leistungen kombinieren</h2>
        <p>
          In der{' '}
          <Link to="/leistungen/unterhaltsreinigung" className="inline-link">
            Unterhaltsreinigung
          </Link>{' '}
          verbindet der Reinigungsplan definierte Basisleistungen mit objektbezogenen Bedarfskriterien. Feste Turnusse
          schaffen Verlässlichkeit; adaptive Leistungen können für geeignete Flächen auf tatsächliche Nutzung oder
          Verschmutzung reagieren. Welche Logik passt, wird je Raumgruppe und Tätigkeit festgelegt, einschließlich
          Kontrolle und Vorgehen bei Abweichungen.
        </p>

        <h3>Vier Entscheidungen pro Raumgruppe</h3>
        <FactList
          items={[
            {
              label: 'Leistungsziel',
              text: 'Welcher Zustand beziehungsweise welche konkrete Tätigkeit ist vereinbart?',
            },
            {
              label: 'Auslöser',
              text: 'Gilt ein fester Turnus oder ein dokumentiertes Bedarfskriterium?',
            },
            {
              label: 'Kontrolle',
              text: 'Wer prüft Bedarf und Ergebnis, in welchem Rhythmus und mit welchem Nachweis?',
            },
            {
              label: 'Eskalation',
              text: 'Wann wird zusätzlich gereinigt oder der Grundturnus angepasst?',
            },
          ]}
        />

        <h2 id="orientierungswerte">Planungsansätze nach Bereich</h2>
        <p>
          Für typische Raumgruppen lässt sich prüfen, ob eine feste oder eine adaptive Steuerung in Frage kommt.
          Maßgeblich bleiben Objekt, Hygieneplan, Nutzung und vereinbartes Qualitätsziel.
        </p>
        <DataTable
          caption="Planungslogik und Prüfpunkte je Raumgruppe"
          head={['Bereich', 'Mögliche Planungslogik', 'Objektbezogen zu prüfen']}
          rows={[
            [
              'Sanitäranlagen',
              'Definierter Grundturnus plus Kontroll- oder Zwischenreinigung nach Bedarf',
              'Nutzung, Öffnungs- oder Schichtzeiten, Hygieneplan und Ausstattung; Desinfektion nur bei entsprechender Vorgabe oder Anlass',
            ],
            [
              'Büro und Arbeitsplätze',
              'Fester Basisplan oder adaptive Auslösung für eindeutig definierte Tätigkeiten',
              'Belegung, Desk-Sharing, Bodenbelag, Papierkörbe, freie beziehungsweise belegte Oberflächen',
            ],
            [
              'Verkehrsflächen und Eingänge',
              'Basisplan mit saisonalen oder ereignisbezogenen Zusatzleistungen',
              'Laufverkehr, Wetter, Sauberlaufzone, Sicherheitsrisiken durch Nässe und repräsentative Anforderungen',
            ],
            [
              'Küche und Teeküche',
              'Definierte Basisleistungen; Zusatzreinigung nach Nutzung oder Ereignis',
              'Nutzungsart, Lebensmittelkontakt, Müllkonzept, Betreiberpflichten und Zuständigkeitsgrenzen',
            ],
            [
              'Glasflächen innen',
              'Grundturnus plus bedarfsabhängige Griffspurenentfernung',
              'Kontaktintensität, Sichtbarkeit, Repräsentationsziel und Zugänglichkeit',
            ],
            [
              'Grund- und Intensivreinigung',
              'Separater, zustands- oder kalenderbezogener Leistungsbaustein',
              'Belag, Herstellerangaben, Zustand, Nutzung und vereinbartes Pflegeziel',
            ],
          ]}
        />
        <p>
          Verbindlich ist das objektbezogene{' '}
          <Link to="/fachwissen/leistungsverzeichnis-gebaeudereinigung-erstellen" className="inline-link">
            Leistungsverzeichnis
          </Link>{' '}
          mit festgelegter Leistungs-, Kontroll- und Anpassungslogik.
        </p>

        <h2>Faktoren für die Intervallplanung</h2>
        <p>
          Ein Plan sollte nicht aus einer unveränderten Standardvorlage übernommen werden. Für die{' '}
          <Link to="/branchen/buero-verwaltung" className="inline-link">
            Büroreinigung
          </Link>{' '}
          sind unter anderem folgende Faktoren relevant:
        </p>
        <ul>
          <li>
            <strong>Besucherfrequenz und Zahl der Mitarbeitenden</strong> auf der Fläche
          </li>
          <li>
            <strong>Bodenbelagsart:</strong> Teppichboden benötigt andere Intervalle als Hartboden.
          </li>
          <li>
            <strong>Nutzungsart der Räume:</strong> Ein Konferenzraum verschmutzt anders als ein Einzelbüro.
          </li>
          <li>
            <strong>Jahreszeitliche Einflüsse:</strong> Im Winter wird mehr Schmutz und Nässe hereingetragen.
          </li>
          <li>
            <strong>Repräsentationsanspruch des Unternehmens:</strong> Kundenbereiche erfordern eine höhere Taktung.
          </li>
        </ul>

        <h2 id="kostenwirkung">Wie Turnusse den Stundenbedarf verändern</h2>
        <p>
          Der Turnus beeinflusst unmittelbar die geplanten Ausführungsstunden einer Tätigkeit. Daraus folgt jedoch kein
          pauschaler Prozentsatz für den Gesamtpreis: Feste Basisleistungen, Lohnneben- und Ausfallkosten,
          Objektleitung, Material, Maschinen und weitere Auftragsbedingungen bleiben separat zu kalkulieren.
        </p>

        <h3>Hypothetisches Beispiel: abgegrenzte Büroflächenleistung</h3>
        <p>
          Angenommen, eine definierte Tätigkeit benötigt pro Auslösung 1,5 Stunden. Bei festem Turnus wird sie fünfmal pro
          Woche ausgelöst, bei einer zulässigen adaptiven Steuerung dreimal, jeweils dokumentiert.
        </p>
        <DataTable
          short
          caption="Stundenbedarf dieser Tätigkeit pro Woche"
          head={['Steuerung', 'Rechnung', 'Ergebnis']}
          rows={[
            ['Fünf feste Auslösungen', '5 × 1,5 Std.', '7,5 Std.'],
            ['Drei dokumentierte Auslösungen', '3 × 1,5 Std.', '4,5 Std.'],
            [
              'Differenz nur für diese Tätigkeit',
              '7,5 − 4,5 Std.',
              <strong className="font-semibold text-navy">3,0 Std.</strong>,
            ],
          ]}
        />
        <p>
          Ob drei Auslösungen fachlich und vertraglich genügen, ist vorab festzulegen und anschließend zu kontrollieren.
        </p>

        <h2 id="reinigungsplan">Reinigungsplan erstellen</h2>
        <ul>
          <li>
            <strong>Intervall je Bereich definieren:</strong> Was wird täglich, wöchentlich, monatlich oder
            quartalsweise gereinigt?
          </li>
          <li>
            <strong>Hygiene- und Nutzungsanforderungen festlegen:</strong> Grundturnus, Kontrollen und mögliche
            Zwischenreinigungen je Bereich definieren.
          </li>
          <li>
            <strong>Grundreinigung und Sonderleistungen planen:</strong> Glasreinigung, Teppich-Intensivreinigung und
            Bauschlussreinigung separat ausweisen.
          </li>
          <li>
            <strong>Reinigungszeiten abstimmen:</strong> Tagdienst, Randzeiten oder außerhalb der Betriebszeiten
            festlegen.
          </li>
        </ul>
        <p>
          Flächen, Bodenbeläge, Nutzung, Qualitätskontrolle und Nachweise gehören ebenfalls dazu. Wie Sie alles so
          beschreiben, dass Angebote vergleichbar werden, steht im Leitfaden{' '}
          <Link to="/fachwissen/leistungsverzeichnis-gebaeudereinigung-erstellen" className="inline-link">
            Leistungsverzeichnis erstellen
          </Link>
          .
        </p>

        <h2>Saison und Nutzung als Anpassungssignale</h2>
        <p>
          Nässe, Laub oder Streumittel können den Schmutzeintrag in Eingangs- und Verkehrsflächen zeitweise erhöhen;
          Belegungswechsel, Veranstaltungen oder Schichtpläne verändern die Nutzung. Ein anpassbares Konzept definiert
          solche Signale, die zuständige Entscheidung und die Dauer einer engeren oder reduzierten Taktung. So bleibt
          jede Änderung prüfbar.
        </p>
      </ArticleBody>

      <FaqSection id="faq" items={faqs} />

      <ArticleFooter slug={SLUG} />

      <CTABand
        ctaTo="/angebot?service=unterhaltsreinigung"
        title="Reinigungsintervalle für Ihr Objekt festlegen"
        lead="Wir erfassen Flächen und Nutzung Ihres Objekts und erstellen daraus ein Leistungsverzeichnis mit Intervallen je Raumgruppe."
      />
    </article>
  );
}
