import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import ArticleBody from '@/components/ArticleBody';
import ArticleChangeLog from '@/components/ArticleChangeLog';
import ArticleFooter from '@/components/ArticleFooter';
import FaqSection from '@/components/FaqSection';
import CTABand from '@/components/CTABand';
import ButtonLink from '@/components/ui/Button';
import DataTable from '@/components/ui/DataTable';
import FactList from '@/components/ui/FactList';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { languages } from '@/constants/funnelLanguages';
import { buildArticleSchema, EDITORIAL_ARTICLES } from '@/data/editorial';
import { IMG } from '@/lib/images';

const SLUG = 'mindestlohn-gebaeudereinigung' as const;

/** Zeilenkopf der Lohntabellen: Darunter steht, für welche Arbeit die Lohngruppe gilt. */
const WAGE_GROUP_1 = (
  <>
    Lohngruppe 1{' '}
    <span className="block hyphens-none text-caption font-normal text-slate">Innen- und Unterhaltsreinigung</span>
  </>
);
const WAGE_GROUP_6 = (
  <>
    Lohngruppe 6{' '}
    <span className="block hyphens-none text-caption font-normal text-slate">Glas- und Fassadenreinigung</span>
  </>
);

const faqs: FAQItem[] = [
  {
    question: 'Wie hoch ist der Mindestlohn in der Gebäudereinigung 2027?',
    answer:
      'Ab dem 1. Januar 2027 gilt der gesetzliche Mindestlohn von 14,60 Euro als allgemeine Untergrenze. Der Branchenmindestlohn von 15,00 Euro (Lohngruppe 1) und 18,40 Euro (Lohngruppe 6) läuft am 31. Dezember 2026 aus, weil auch die vierte Tarifrunde am 8. Dezember 2026 ohne Ergebnis endete. Wer einen eigenen tariflichen Anspruch hat, kann weiterhin mehr verlangen.',
  },
  {
    question: 'Sinkt mein Lohn in der Gebäudereinigung ab Januar 2027?',
    answer:
      'Nicht automatisch. Was im Arbeitsvertrag vereinbart ist, gilt weiter. Sind Beschäftigte und Betrieb tarifgebunden, gelten die Tariflöhne nach § 4 Abs. 5 Tarifvertragsgesetz auch nach Ablauf weiter, bis eine andere Abmachung sie ersetzt. Für neue Verträge ohne Tarifbindung ist der gesetzliche Mindestlohn von 14,60 Euro die Untergrenze. Im Einzelfall hilft eine arbeitsrechtliche Beratung.',
  },
  {
    question: 'Wie hoch ist der Mindestlohn in der Gebäudereinigung 2026?',
    answer:
      'Seit dem 1. Januar 2026 beträgt das Mindeststundenentgelt in Lohngruppe 1 (Innen- und Unterhaltsreinigung) 15,00 Euro und in Lohngruppe 6 (Glas- und Fassadenreinigung) 18,40 Euro brutto. Grundlage ist die Zehnte Verordnung über zwingende Arbeitsbedingungen in der Gebäudereinigung, die bis zum 31. Dezember 2026 gilt.',
  },
  {
    question: 'Gilt der Branchenmindestlohn auch für Betriebe ohne Tarifbindung?',
    answer:
      'Ja, solange die Verordnung gilt, also bis zum 31. Dezember 2026. Sie beruht auf dem Arbeitnehmer-Entsendegesetz und erstreckt die tariflichen Mindestlöhne der Lohngruppen 1 und 6 auf alle Arbeitgeber der Branche, auch auf Arbeitgeber mit Sitz im Ausland. Für die übrigen Lohngruppen des Tarifvertrags gilt diese Erstreckung nicht.',
  },
  {
    question: 'Wie hoch ist der gesetzliche Mindestlohn 2027?',
    answer:
      'Nach der Fünften Verordnung zur Anpassung der Höhe des Mindestlohns (MiLoV5) steigt der allgemeine gesetzliche Mindestlohn zum 1. Januar 2027 von 13,90 Euro auf 14,60 Euro brutto je Zeitstunde. Liegt ein Branchenmindestlohn darüber, gilt der höhere Branchenwert.',
  },
  {
    question: 'Drohen 2027 Streiks in der Gebäudereinigung?',
    answer:
      'Möglich sind sie. Die Friedenspflicht endet am 31. Dezember 2026, und die IG BAU berät über Warnstreiks ab Januar 2027. Ein Termin war am 23. Dezember 2026 nicht bekannt. Auftraggeber sollten mit ihrem Dienstleister klären, wie wichtige Bereiche bei einem Ausfall gereinigt werden.',
  },
  {
    question: 'Darf eine Reinigungsfirma bei laufendem Vertrag die Preise erhöhen?',
    answer:
      'Das hängt vom Vertrag ab. Enthält er eine Lohngleit- oder Preisanpassungsklausel, regelt diese, wann und in welchem Umfang sich der Preis ändert. Ohne vertragliche Grundlage muss eine Anpassung in der Regel neu vereinbart werden. Ob eine konkrete Klausel wirksam ist, ist im Einzelfall rechtlich zu prüfen.',
  },
  {
    question: 'Haften Auftraggeber, wenn die Reinigungsfirma den Mindestlohn nicht zahlt?',
    answer:
      'Nach § 14 AEntG, auf den auch § 13 MiLoG verweist, haftet ein Unternehmer, der einen anderen Unternehmer mit Dienstleistungen beauftragt, für das Nettomindestentgelt wie ein Bürge. Das Bundesarbeitsgericht legt den Unternehmerbegriff eng aus: Erfasst ist vor allem, wer eigene Verpflichtungen gegenüber Kunden an Nachunternehmer weitergibt. Wie Ihr Unternehmen einzuordnen ist, sollten Sie im Einzelfall prüfen lassen.',
  },
];

export default function FachwissenMindestlohn() {
  return (
    <article>
      <SEO
        ogType="article"
        title="Mindestlohn Gebäudereinigung 2027: Was jetzt gilt | AHAD"
        description="Mindestlohn Gebäudereinigung 2027: Die 15,00 € aus dem Branchentarif laufen aus, ab Januar gelten 14,60 €. Stand der Tarifrunde, Preise und Haftung."
        keywords="Mindestlohn Gebäudereinigung 2026, Mindestlohn Gebäudereinigung 2027, Tariflohn Gebäudereinigung, Lohngruppe 1 Gebäudereinigung, Tarifrunde Gebäudereinigung, Auftraggeberhaftung Mindestlohn"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="Mindestlohn in der Gebäudereinigung 2027: Was ab Januar gilt"
        lead="Ab 1. Januar 2027 gilt in der Gebäudereinigung der gesetzliche Mindestlohn von 14,60 Euro. Der Branchenmindestlohn von 15,00 Euro läuft Ende 2026 aus, weil am 8. Dezember auch die vierte Tarifrunde scheiterte."
        image={IMG.karriere}
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'Mindestlohn Gebäudereinigung' }]}
      />

      <ArticleBody slug={SLUG}>
        <ArticleChangeLog slug={SLUG} />

        <h2 id="gesetzlicher-mindestlohn-2027">Gesetzlicher Mindestlohn 2027: 14,60 Euro</h2>
        <p>
          Die Fünfte Mindestlohn&shy;anpassungs&shy;verordnung (MiLoV5) vom 5. November 2025 setzt den Beschluss der
          Mindestlohnkommission vom Juni 2025 um. Der allgemeine gesetzliche Mindestlohn beträgt danach 13,90 Euro ab
          dem 1. Januar 2026 und 14,60 Euro ab dem 1. Januar 2027, jeweils brutto je Zeitstunde.
        </p>
        <DataTable
          short
          caption="Lohnuntergrenzen im Überblick (brutto je Stunde, Stand 23. Dezember 2026)"
          head={['Untergrenze', '2026', '2027']}
          rows={[
            ['Gesetzlicher Mindestlohn', '13,90 €', <strong className="font-semibold text-navy">14,60 €</strong>],
            [WAGE_GROUP_1, '15,00 €', 'kein Branchen\u00admindest\u00adlohn'],
            [WAGE_GROUP_6, '18,40 €', 'kein Branchen\u00admindest\u00adlohn'],
          ]}
        />
        <p>
          Bis zum 31. Dezember 2026 geht der höhere Branchenmindestlohn vor. Für die Zeit danach gibt es ohne
          Tarifabschluss keine neue Branchenverordnung. Ab 1. Januar 2027 sind deshalb 14,60 Euro die allgemeine
          Untergrenze, 40 Cent weniger als bisher in Lohngruppe 1.
        </p>
        <p>
          Das heißt nicht, dass bestehende Löhne sinken. Arbeitsvertragliche Zusagen gelten weiter. Für beiderseits
          Tarifgebundene gelten die Regeln des ausgelaufenen Tarifvertrags nach § 4 Abs. 5 Tarifvertragsgesetz fort,
          bis eine andere Abmachung sie ersetzt. Die niedrigere Grenze betrifft vor allem neue Verträge ohne
          Tarifbindung.
        </p>

        {/* Viele Leser dieses Beitrags arbeiten selbst in der Reinigung: Stellenhinweis direkt nach den Lohnwerten. */}
        <aside
          className="grid gap-x-8 gap-y-6 bg-navy p-5 text-base leading-relaxed text-ondark sm:p-7 md:grid-cols-2 print:hidden"
          aria-label="Stellen bei AHAD"
          data-cta="article-jobs"
          data-main-cta="end"
        >
          <div>
            <p className="text-lg font-semibold leading-snug text-white">
              Sie arbeiten in der Gebäudereinigung oder möchten einsteigen?
            </p>
            <p className="mt-2">AHAD stellt ein: fest angestellt und sozialversichert, in festen Teams.</p>
            <ButtonLink to="/karriere" variant="white" arrow className="mt-5">
              Jobs bei AHAD ansehen
            </ButtonLink>
          </div>
          <div>
            <Link
              to="/karriere/bewerbung"
              className="inline-block font-semibold text-mint underline underline-offset-4 transition-colors hover:text-white"
            >
              In vier Schritten bewerben, in {languages.length} Sprachen und ohne Lebenslauf
            </Link>
            {/* Viele Leser lesen Deutsch nicht als erste Sprache: Der Name in eigener Schrift öffnet das Formular in ihr. */}
            <ul className="mt-3 grid grid-cols-3 gap-x-2 whitespace-nowrap text-body-sm">
              {languages.map((language) => (
                <li key={language.id}>
                  <Link
                    to={`/karriere/bewerbung#sprache=${language.id}`}
                    className="inline-block py-2.5 text-white underline underline-offset-4 transition-colors hover:text-mint"
                  >
                    <bdi lang={language.id}>{language.label}</bdi>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <h2 id="branchenmindestlohn-2026">
          <span className="sm:whitespace-nowrap">Branchenmindestlohn 2026:</span> Lohngruppe 1 und 6
        </h2>
        <p>
          Die Mindestlöhne der Gebäudereinigung beruhen auf dem Tarifvertrag zwischen der IG Bauen-Agrar-Umwelt (IG BAU)
          und dem Bundesinnungsverband des Gebäudereiniger-Handwerks. Mit der Zehnten Verordnung über zwingende
          Arbeitsbedingungen in der Gebäudereinigung (10. GebäudeArbbV) hat das Bundesministerium für Arbeit und Soziales
          die Mindeststundenentgelte für zwei Lohngruppen auf alle Arbeitgeber der Branche erstreckt. Sie gelten
          bundesweit einheitlich für gewerbliche Beschäftigte, unabhängig von einer Tarifbindung und auch für
          Arbeitgeber mit Sitz im Ausland.
        </p>
        <DataTable
          short
          caption="Mindeststundenentgelte nach der 10. GebäudeArbbV (brutto je Stunde)"
          head={['Lohngruppe', '2025', 'Seit 1. Januar 2026']}
          rows={[
            [WAGE_GROUP_1, '14,25 €', <strong className="font-semibold text-navy">15,00 €</strong>],
            [WAGE_GROUP_6, '17,65 €', <strong className="font-semibold text-navy">18,40 €</strong>],
          ]}
        />
        <p>
          Die Verordnung ist am 1. Februar 2025 in Kraft getreten und läuft mit Ablauf des 31. Dezember 2026 aus. Sie
          erfasst nur die Lohngruppen 1 und 6; die Werte weiterer Lohngruppen ergeben sich aus dem Tarifvertrag.
          Lohngruppe 1 liegt 2026 um 1,10 Euro über dem gesetzlichen Mindestlohn.
        </p>

        <h2 id="tarifrunde-2027">Tarifrunde für 2027: Stand der Verhandlungen</h2>
        <p>
          <strong>
            Stand <time dateTime="2026-12-23">23. Dezember 2026</time>:
          </strong>{' '}
          Es gibt keinen Tarifabschluss für 2027. Die Branchenmindestlöhne von 15,00 und 18,40 Euro gelten deshalb nur
          noch bis zum 31. Dezember 2026.
        </p>
        <FactList
          items={[
            {
              label: 'Forderung der IG BAU',
              text: '2,00 Euro mehr pro Stunde für alle Lohngruppen bei zwölf Monaten Laufzeit. Das ergäbe 17,00 Euro in Lohngruppe 1 und 20,40 Euro in Lohngruppe 6; in Lohngruppe 1 entspricht das gut 13 Prozent.',
            },
            {
              label: 'Angebot der Arbeitgeber',
              text: 'Der Bundesinnungsverband bot zuletzt 24 Monate Laufzeit ab Januar 2027 an: Lohngruppe 1 bis Ende April 2027 unverändert 15,00 Euro, ab 1. Mai 2027 15,47 Euro (plus 3,13 Prozent) und ab 1. Januar 2028 15,79 Euro (plus 2,07 Prozent). Die IG BAU lehnte ab.',
            },
            {
              label: '1. Verhandlungsrunde',
              text: '9. September 2026 in Düsseldorf, ohne Ergebnis. Nach Angaben der IG BAU legten die Arbeitgeber kein Angebot vor.',
            },
            {
              label: '2. Verhandlungsrunde',
              text: '22. Oktober 2026 in Köln, ohne Einigung. Die Arbeitgeber legten ein erstes Angebot vor.',
            },
            {
              label: '3. Verhandlungsrunde',
              text: '3. November 2026 in Köln, nach rund zwölf Stunden ohne Einigung.',
            },
            {
              label: '4. Verhandlungsrunde',
              text: '7. und 8. Dezember 2026 in Frankfurt am Main, ohne Ergebnis. Nach Angaben beider Seiten gibt es 2026 keine weitere Runde.',
            },
            {
              label: 'Wie es weitergeht',
              text: 'Tarifvertrag und Friedenspflicht enden am 31. Dezember 2026. Die IG BAU berät über Warnstreiks ab Januar 2027; ein Termin war am 23. Dezember 2026 nicht bekannt.',
            },
          ]}
        />
        <p>
          Ein neuer Branchenmindestlohn wird für alle Betriebe erst verbindlich, wenn sich die Tarifparteien einigen und
          das Bundesministerium für Arbeit und Soziales eine neue Verordnung erlässt. Zwischen Abschluss und
          Inkrafttreten kann Zeit vergehen: Die Zehnte Verordnung etwa trat erst am 1. Februar 2025 in Kraft.
        </p>

        <h2 id="stundensaetze-vertraege">Was Lohnänderungen für Stundensätze und Verträge bedeuten</h2>
        <p>
          Der Lohn ist der Ausgangspunkt für den Stundensatz einer Reinigungsleistung. Arbeitgeberbeiträge zur
          Sozialversicherung, bezahlte Ausfallzeiten und Zuschläge bauen darauf auf. Steigt der Mindestlohn, steigen
          diese lohngebundenen Kosten mit; Material, Maschinen und Verwaltung folgen eigenen Entwicklungen. Wie sich ein
          Stundensatz zusammensetzt, erläutert der Leitfaden{' '}
          <Link to="/fachwissen/was-kostet-gebaeudereinigung-stundensatz-preise" className="inline-link">
            „Was kostet Gebäudereinigung?“
          </Link>
          .
        </p>

        <aside
          className="border-y border-line py-5 text-base leading-relaxed print:hidden"
          aria-label="Angebot für Auftraggeber"
          data-cta="article-offer"
          data-main-cta="end"
        >
          <p className="font-semibold text-navy">Sie möchten wissen, was die Lohnänderung für Ihr Objekt bedeutet?</p>
          <p className="mt-1.5">
            Wir rechnen es bei einer kostenlosen Besichtigung für Ihre Flächen und Intervalle durch.
          </p>
          <ButtonLink to="/angebot" arrow className="mt-4 w-full sm:w-auto">
            Kostenlose Besichtigung anfragen
          </ButtonLink>
        </aside>

        <h3>Rechenbeispiel</h3>
        <p>
          Angenommen, der Lohn steigt um 4 Prozent und die lohngebundenen Kosten machen 75 Prozent des
          Stundenverrechnungssatzes aus. Dann ändert sich der Preis um rund 3 Prozent (4 % × 0,75). Beide Werte sind
          Rechenannahmen, weder Prognose für 2027 noch Branchenwert. Den tatsächlichen Lohnanteil kennt nur die
          Kalkulation des jeweiligen Angebots.
        </p>

        <h3>Preisanpassung im Vertrag</h3>
        <p>
          Reinigungsverträge können eine Lohngleitklausel enthalten, die den Preis an die Entwicklung der Lohnkosten
          koppelt. Klauseln, die den Preis nur insoweit anpassen, als die Kosten des Dienstleisters unmittelbar
          betroffen sind, sind als Kostenelementeklauseln vom Preisklauselverbot ausgenommen (§ 1 Abs. 2 Nr. 3
          Preisklauselgesetz). Ob eine konkrete Klausel wirksam ist, hängt von ihrer Formulierung ab. Ohne vertragliche
          Grundlage muss eine Preisänderung in der Regel neu vereinbart werden.
        </p>
        <p>
          Prüfen Sie jetzt die Bezugsgröße: Knüpft Ihre Klausel an den Branchenmindestlohn an, fehlt dieser Wert ab
          Januar 2027 zunächst. Klären Sie mit Ihrem Dienstleister schriftlich, was bis zu einem neuen Tarifabschluss
          gilt.
        </p>
        <p>Auf diese Punkte kommt es in der Klausel an:</p>
        <ul>
          <li>
            <strong>Bezugsgröße:</strong> auf welchen Lohn sich die Klausel bezieht, etwa den Branchenmindestlohn einer
            bestimmten Lohngruppe
          </li>
          <li>
            <strong>Anteil:</strong> welcher Teil des Preises an die Lohnentwicklung gekoppelt ist
          </li>
          <li>
            <strong>Zeitpunkt:</strong> ab wann die Anpassung gilt, zum Beispiel ab Inkrafttreten einer neuen Verordnung
          </li>
          <li>
            <strong>Nachweis und Ankündigung:</strong> welche Unterlagen der Dienstleister vorlegt und mit welchem
            Vorlauf er die Anpassung mitteilt
          </li>
          <li>
            <strong>Richtung:</strong> ob die Klausel nur Erhöhungen oder auch Senkungen abbildet
          </li>
        </ul>
        <p>
          Für die Budgetplanung 2027 hilft eine Spanne: ein Szenario ohne neue Branchenverordnung und eines mit einem
          Abschluss in unterschiedlicher Höhe. Bei Ausschreibungen schafft es Vergleichbarkeit, wenn alle Bieter den
          kalkulierten Lohn und ihre Regel zur Preisanpassung offenlegen.
        </p>

        <h2 id="auftraggeberhaftung">Auftraggeberhaftung nach § 13 MiLoG und § 14 AEntG</h2>
        <p>
          Nach § 14 Arbeitnehmer-Entsendegesetz (AEntG) haftet ein Unternehmer, der einen anderen Unternehmer mit Werk-
          oder Dienstleistungen beauftragt, für dessen Pflicht zur Zahlung des Mindestentgelts. Die Haftung erstreckt
          sich auch auf Nachunternehmer und beauftragte Verleiher.
        </p>
        <p>
          Der Auftraggeber haftet wie ein Bürge, der auf die Einrede der Vorausklage verzichtet hat: Beschäftigte können
          ihn direkt in Anspruch nehmen, ohne zuerst gegen ihren Arbeitgeber vorzugehen. Ein eigenes Verschulden ist
          nicht erforderlich. Erfasst ist das Nettoentgelt nach Abzug von Steuern und Beiträgen zur Sozialversicherung.
          Für den Branchenmindestlohn der Gebäudereinigung gilt § 14 AEntG unmittelbar; für den allgemeinen Mindestlohn
          verweist § 13 Mindestlohngesetz (MiLoG) darauf.
        </p>
        <p>
          Das Bundesarbeitsgericht legt den Begriff des Unternehmers einschränkend aus (Urteil vom 16. Oktober 2019,
          5 AZR 241/18). Erfasst ist danach vor allem, wer eine eigene vertragliche Verpflichtung gegenüber einem Kunden
          an einen Nachunternehmer weitergibt, oder wessen Geschäftsmodell solche Beauftragungen typischerweise mit sich
          bringt. Wer eine Leistung nur für den eigenen Bedarf vergibt, fiel in dem entschiedenen Fall nicht darunter.
          Nach Angaben des Zolls geht der Gesetzgeber davon aus, dass diese Rechtsprechung auch für § 13 MiLoG gilt.
        </p>
        <p>Typische Fälle lassen sich nach dieser Rechtsprechung so einordnen:</p>
        <FactList
          items={[
            {
              label: 'Facility-Management-Anbieter vergibt Reinigung an einen Nachunternehmer',
              text: 'Gibt eine eigene Kundenverpflichtung weiter; die Haftung kommt in Betracht.',
            },
            {
              label: 'Reinigungsfirma setzt einen Subunternehmer ein',
              text: 'Gibt eine eigene Kundenverpflichtung weiter; die Haftung kommt in Betracht.',
            },
            {
              label: 'Unternehmen beauftragt Reinigung nur für das eigene Gebäude',
              text: 'Nach der einschränkenden Auslegung typischerweise nicht erfasst; Einzelfall prüfen lassen.',
            },
          ]}
        />
        <p>
          Hinzu kommt ein Bußgeldtatbestand: Ordnungswidrig handelt nach § 21 Abs. 2 MiLoG und § 23 Abs. 2 AEntG, wer
          als Unternehmer Werk- oder Dienstleistungen in erheblichem Umfang von einem anderen Unternehmer ausführen
          lässt, von dem er weiß oder fahrlässig nicht weiß, dass dieser den Mindestlohn nicht zahlt. Das Gesetz sieht
          dafür Geldbußen bis zu 500.000 Euro vor. Auch hier wendet der Zoll den engen Unternehmerbegriff an.
        </p>

        <h3>Prüfpunkte für den Vertrag</h3>
        <ul>
          <li>
            Zusicherung, dass mindestens der jeweils geltende Mindestlohn gezahlt wird, gesetzlich oder für die Branche
          </li>
          <li>Einsatz von Nachunternehmern nur nach vorheriger Zustimmung und mit derselben Zusicherung</li>
          <li>Vereinbarte Nachweise, etwa eine schriftliche Bestätigung des Dienstleisters</li>
          <li>Freistellung im Innenverhältnis und Kündigungsrecht bei Verstößen</li>
        </ul>
        <p>
          Eine Freistellungsklausel regelt nur den Rückgriff zwischen den Vertragsparteien. Die Haftung gegenüber den
          Beschäftigten bleibt davon unberührt.
        </p>
      </ArticleBody>

      <FaqSection id="faq" items={faqs} />

      <ArticleFooter slug={SLUG} />

      <CTABand
        title="Reinigungsleistung für 2027 kalkulieren"
        lead="Wir besichtigen Ihr Objekt und kalkulieren das Angebot nachvollziehbar auf Basis des vereinbarten Leistungsumfangs."
      />
    </article>
  );
}
