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
      '14,60 Euro brutto je Stunde. Das ist seit dem 1. Januar 2027 der gesetzliche Mindestlohn. Der Branchenmindestlohn von 15,00 Euro (Lohngruppe 1) und 18,40 Euro (Lohngruppe 6) ist am 31. Dezember 2026 ausgelaufen. Einen neuen gibt es nicht (Stand 31. Dezember 2026), weil auch die vierte Verhandlungsrunde am 8. Dezember ohne Ergebnis endete. Steht im Arbeitsvertrag ein höherer Lohn, gilt dieser.',
  },
  {
    question: 'Sinkt mein Lohn in der Gebäudereinigung 2027?',
    answer:
      'Nicht automatisch. Ein fester Betrag über 14,60 Euro im Arbeitsvertrag gilt weiter. Steht dort nur „Mindestlohn“ oder ein Betrag unter 14,60 Euro, sind seit dem 1. Januar 2027 nur 14,60 Euro sicher. Verweist der Vertrag auf den Tarifvertrag, kann der alte Tariflohn weitergelten. Das ist auch möglich, wenn Sie schon vorher im Betrieb und in der Gewerkschaft IG BAU waren und der Betrieb tarifgebunden war (§ 4 Abs. 5 Tarifvertragsgesetz). Im Einzelfall hilft eine arbeitsrechtliche Beratung.',
  },
  {
    question: 'Wie hoch war der Mindestlohn in der Gebäudereinigung 2026?',
    answer:
      '2026 waren es 15,00 Euro brutto je Stunde in Lohngruppe 1 (Innen- und Unterhaltsreinigung) und 18,40 Euro in Lohngruppe 6 (Glas- und Fassadenreinigung). Grundlage war die Zehnte Verordnung über zwingende Arbeitsbedingungen in der Gebäudereinigung. Wer für Arbeit aus dieser Zeit weniger bekommen hat, kann den Rest nur innerhalb einer Frist verlangen: Der Anspruch verfällt in der Regel, wenn er nicht innerhalb von sechs Monaten nach Fälligkeit vor Gericht geltend gemacht wird. Fällig ist der Lohn spätestens am 15. des Folgemonats; bei Arbeitszeitkonten gelten andere Regeln.',
  },
  {
    question: 'Gilt der Branchenmindestlohn auch für Betriebe ohne Tarifbindung?',
    answer:
      'Die Verordnung ist am 31. Dezember 2026 ausgelaufen. Bis dahin galt der Branchenmindestlohn nach dem Arbeitnehmer-Entsendegesetz für alle Arbeitgeber der Branche, auch für Arbeitgeber mit Sitz im Ausland. Der Wert der Lohngruppe 1 galt als Untergrenze auch für die Lohngruppen 2 bis 4, der Wert der Lohngruppe 6 auch ab Lohngruppe 7. Die höheren Tariflöhne dieser Gruppen waren nicht für alle Betriebe verbindlich.',
  },
  {
    question: 'Wie hoch ist der gesetzliche Mindestlohn 2027?',
    answer:
      'Seit dem 1. Januar 2027 beträgt er 14,60 Euro brutto je Stunde, vorher waren es 13,90 Euro. Grundlage ist die Fünfte Verordnung zur Anpassung der Höhe des Mindestlohns (MiLoV5). Einen neuen Branchenmindestlohn für die Gebäudereinigung gibt es nicht (Stand 31. Dezember 2026).',
  },
  {
    question: 'Drohen 2027 Streiks in der Gebäudereinigung?',
    answer:
      'Ja. Die Friedenspflicht ist am 31. Dezember 2026 ausgelaufen, seitdem sind Warnstreiks möglich. Die IG BAU hat sie angekündigt, Beginn in der zweiten Januarhälfte 2027 (dpa-Meldung vom 23. Dezember 2026). Tage und Orte waren am 31. Dezember 2026 noch nicht bekannt. Auftraggeber sollten mit ihrem Dienstleister klären, wie wichtige Bereiche bei einem Ausfall gereinigt werden.',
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
        description="Mindestlohn Gebäudereinigung 2027: Seit Januar gelten 14,60 €. Der Branchenmindestlohn von 15,00 € ist ausgelaufen. Stand der Tarifrunde, Preise, Haftung."
        keywords="Mindestlohn Gebäudereinigung 2026, Mindestlohn Gebäudereinigung 2027, Tariflohn Gebäudereinigung, Lohngruppe 1 Gebäudereinigung, Tarifrunde Gebäudereinigung, Auftraggeberhaftung Mindestlohn"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="Mindestlohn in der Gebäudereinigung 2027: Was jetzt gilt"
        lead="Seit dem 1. Januar 2027 gilt in der Gebäudereinigung der gesetzliche Mindestlohn von 14,60 Euro. Der Branchenmindestlohn von 15,00 Euro ist Ende 2026 ausgelaufen. Einen neuen gibt es nicht, weil auch die vierte Verhandlungsrunde scheiterte."
        image={IMG.karriere}
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'Mindestlohn Gebäudereinigung' }]}
      />

      <ArticleBody slug={SLUG}>
        <ArticleChangeLog slug={SLUG} />

        <h2 id="gesetzlicher-mindestlohn-2027">Gesetzlicher Mindestlohn 2027: 14,60 Euro</h2>
        <p>
          Seit dem 1. Januar 2027 beträgt der allgemeine gesetzliche Mindestlohn 14,60 Euro brutto je Stunde, 2026
          waren es 13,90 Euro. Grundlage ist die Fünfte Mindestlohn&shy;anpassungs&shy;verordnung (MiLoV5) vom
          5. November 2025. Sie setzt den Beschluss der Mindestlohnkommission vom Juni 2025 um.
        </p>
        <DataTable
          short
          caption="Lohnuntergrenzen im Überblick (brutto je Stunde)"
          head={['Untergrenze', '2026', '2027']}
          rows={[
            ['Gesetzlicher Mindestlohn', '13,90 €', <strong className="font-semibold text-navy">14,60 €</strong>],
            [WAGE_GROUP_1, '15,00 €', '14,60 € (gesetzlich)'],
            [WAGE_GROUP_6, '18,40 €', '14,60 € (gesetzlich)'],
          ]}
        />
        <p>
          Für Arbeit bis zum 31. Dezember 2026 gilt noch der höhere Branchenmindestlohn, auch wenn der Lohn erst später
          gezahlt wird. Ohne Tarifabschluss gibt es keinen neuen Branchenmindestlohn. Seit dem 1. Januar 2027 sind
          deshalb 14,60 Euro die allgemeine Untergrenze: 40 Cent weniger als 2026 in Lohngruppe 1 und 3,80 Euro weniger
          in Lohngruppe 6.
        </p>
        <p>Bestehende Löhne sinken dadurch nicht automatisch. Es kommt darauf an, was vereinbart ist:</p>
        <ul>
          <li>
            <strong>Fester Betrag über 14,60 Euro im Arbeitsvertrag:</strong> Er gilt weiter.
          </li>
          <li>
            <strong>Nur „Mindestlohn“ oder ein Betrag unter 14,60 Euro:</strong> Sicher sind nur noch 14,60 Euro.
          </li>
          <li>
            <strong>Verweis auf den Tarifvertrag:</strong> Der alte Tariflohn kann weitergelten. Es kommt auf die Klausel
            an.
          </li>
          <li>
            <strong>Mitglied der Gewerkschaft IG BAU in einem tarifgebundenen Betrieb:</strong> Der alte Tariflohn kann
            weitergelten, bis eine andere Abmachung ihn ersetzt (§ 4 Abs. 5 Tarifvertragsgesetz). Arbeitsverhältnis,
            Mitgliedschaft und Tarifbindung müssen schon vor dem 1. Januar 2027 bestanden haben.
          </li>
        </ul>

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
          Die Mindestlöhne der Gebäudereinigung beruhten auf dem Tarifvertrag zwischen der IG Bauen-Agrar-Umwelt (IG BAU)
          und dem Bundesinnungsverband des Gebäudereiniger-Handwerks. Mit der Zehnten Verordnung über zwingende
          Arbeitsbedingungen in der Gebäudereinigung (10. GebäudeArbbV) hatte das Bundesministerium für Arbeit und Soziales
          die Mindeststundenentgelte für zwei Lohngruppen auf alle Arbeitgeber der Branche erstreckt. Sie galten
          bundesweit einheitlich für gewerbliche Beschäftigte, unabhängig von einer Tarifbindung und auch für
          Arbeitgeber mit Sitz im Ausland.
        </p>
        <DataTable
          short
          caption="Mindeststundenentgelte von Februar 2025 bis Dezember 2026 (brutto je Stunde)"
          head={['Lohngruppe', '2025', '2026']}
          rows={[
            [WAGE_GROUP_1, '14,25 €', <strong className="font-semibold text-navy">15,00 €</strong>],
            [WAGE_GROUP_6, '17,65 €', <strong className="font-semibold text-navy">18,40 €</strong>],
          ]}
        />
        <p>
          Die Verordnung galt vom 1. Februar 2025 bis zum 31. Dezember 2026. Der Wert der Lohngruppe 1 galt als
          Untergrenze auch für die Lohngruppen 2 bis 4, der Wert der Lohngruppe 6 auch ab Lohngruppe 7. Die höheren
          Tariflöhne dieser Gruppen waren nicht für alle Betriebe verbindlich. Lohngruppe 1 lag 2026 um 1,10 Euro über
          dem gesetzlichen Mindestlohn.
        </p>

        <h2 id="tarifrunde-2027">Tarifrunde für 2027: Stand der Verhandlungen</h2>
        <p>
          <strong>
            Stand <time dateTime="2026-12-31">31. Dezember 2026</time>:
          </strong>{' '}
          Es gibt keinen Tarifabschluss für 2027 und damit keinen neuen Branchenmindestlohn. Ein neuer
          Verhandlungstermin ist nicht bekannt.
        </p>
        <FactList
          items={[
            {
              label: 'Forderung der IG BAU',
              text: '2,00 Euro mehr pro Stunde für alle Lohngruppen bei zwölf Monaten Laufzeit. Das ergäbe 17,00 Euro in Lohngruppe 1 und 20,40 Euro in Lohngruppe 6; in Lohngruppe 1 entspricht das gut 13 Prozent.',
            },
            {
              label: 'Letztes Angebot der Arbeitgeber (abgelehnt)',
              text: 'Der Bundesinnungsverband bot in der vierten Runde 24 Monate Laufzeit ab Januar 2027 an: Lohngruppe 1 bis Ende April 2027 unverändert 15,00 Euro, dann 15,47 Euro ab 1. Mai 2027 (plus 3,13 Prozent) und 15,79 Euro ab 1. Januar 2028 (plus 2,07 Prozent).',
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
              text: '7. und 8. Dezember 2026 in Frankfurt am Main, ohne Ergebnis.',
            },
            {
              label: 'Wie es weitergeht',
              text: 'Lohntarifvertrag und Friedenspflicht sind am 31. Dezember 2026 ausgelaufen. Die IG BAU hat Warnstreiks angekündigt, Beginn in der zweiten Januarhälfte 2027 (dpa-Meldung vom 23. Dezember 2026). Tage und Orte waren am 31. Dezember 2026 noch nicht bekannt.',
            },
          ]}
        />
        <p>
          Ein neuer Branchenmindestlohn wird für alle Betriebe erst verbindlich, wenn sich die Tarifparteien einigen und
          das Bundesministerium für Arbeit und Soziales eine neue Verordnung erlässt. Zwischen Abschluss und
          Inkrafttreten kann Zeit vergehen: Der letzte Tarifvertrag war vom 15. November 2024, die Verordnung dazu galt ab
          dem 1. Februar 2025.
        </p>

        <h2 id="stundensaetze-vertraege">Was Lohnänderungen für Stundensätze und Verträge bedeuten</h2>
        <p>
          Der Lohn ist der Ausgangspunkt für den Stundensatz einer Reinigungsleistung. Arbeitgeberbeiträge zur
          Sozialversicherung, bezahlte Ausfallzeiten und Zuschläge bauen darauf auf. Steigt der Lohn, steigen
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
          Prüfen Sie jetzt die Bezugsgröße: Knüpft Ihre Klausel an den Branchenmindestlohn an, fehlt dieser Wert seit
          dem 1. Januar 2027. Klären Sie mit Ihrem Dienstleister schriftlich, was gilt, bis es einen neuen Wert gibt.
        </p>
        <p>Auf diese Punkte kommt es in der Klausel an:</p>
        <ul>
          <li>
            <strong>Bezugsgröße:</strong> auf welchen Lohn sich die Klausel bezieht, etwa den gesetzlichen Mindestlohn oder
            den Tariflohn einer bestimmten Lohngruppe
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
          Für die Budgetplanung 2027 hilft eine Spanne: ein Szenario ohne neuen Branchenmindestlohn und eines mit einem
          Tarifabschluss zwischen dem letzten Angebot und der Forderung der IG BAU. Bei Ausschreibungen schafft es
          Vergleichbarkeit, wenn alle Bieter den kalkulierten Lohn und ihre Regel zur Preisanpassung offenlegen.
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
          Für den gesetzlichen Mindestlohn verweist § 13 Mindestlohngesetz (MiLoG) auf § 14 AEntG. Für offene Löhne
          aus der Zeit des Branchenmindestlohns, also bis Ende 2026, gilt § 14 AEntG unmittelbar.
        </p>
        <p>
          Das Bundesarbeitsgericht legt den Begriff des Unternehmers einschränkend aus (Urteil vom 16. Oktober 2019,
          5 AZR 241/18). Erfasst ist danach vor allem, wer eine eigene vertragliche Verpflichtung gegenüber einem Kunden
          an einen Nachunternehmer weitergibt. Das gilt auch für künftige Verpflichtungen gegenüber Kunden, die zum
          Geschäftsmodell gehören. Wer eine Leistung nur für den eigenen Bedarf vergibt, fiel in dem entschiedenen Fall
          nicht darunter. Nach Angaben des Zolls geht der Gesetzgeber davon aus, dass diese Rechtsprechung auch für
          § 13 MiLoG gilt.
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
