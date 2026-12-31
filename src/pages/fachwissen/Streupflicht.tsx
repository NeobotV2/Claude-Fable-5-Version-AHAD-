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

const SLUG = 'raeum-und-streupflicht-unternehmen' as const;

const faqs: FAQItem[] = [
  {
    question: 'Muss ein Unternehmen den öffentlichen Gehweg vor dem Gebäude räumen und streuen?',
    answer:
      'In Baden-Württemberg liegt die Räum- und Streupflicht auf öffentlichen Straßen zunächst bei der Gemeinde. Nach § 41 Abs. 2 Straßengesetz kann sie diese Pflicht für Gehwege per Satzung ganz oder teilweise den Straßenanliegern auferlegen. Ob Ihr Unternehmen als Anlieger verpflichtet ist, in welchem Umfang und zu welchen Zeiten, ergibt sich aus der Satzung Ihrer Gemeinde.',
  },
  {
    question: 'Bis wann müssen Gehwege in Villingen-Schwenningen geräumt und gestreut sein?',
    answer:
      'Nach der Streupflichtsatzung der Stadt in der Fassung vom 4. Dezember 2002 werktags bis 7.00 Uhr und an Sonn- und Feiertagen bis 8.30 Uhr. Die Pflicht endet um 20.00 Uhr. Prüfen Sie vor jeder Saison, ob die Satzung inzwischen geändert wurde. Für Objekte in anderen Gemeinden gelten deren eigene Zeiten.',
  },
  {
    question: 'Kann ich die Räum- und Streupflicht vollständig an einen Winterdienst abgeben?',
    answer:
      'Die Pflicht lässt sich nach der Rechtsprechung des Bundesgerichtshofs durch eine klare und eindeutige Vereinbarung übertragen. Der Dienstleister haftet dann selbst. Beim ursprünglich Verpflichteten bleibt eine Kontroll- und Überwachungspflicht. Für Vermieter hat der BGH 2025 zudem entschieden, dass ein beauftragter Dienstleister im Verhältnis zum Mieter als Erfüllungsgehilfe gilt.',
  },
  {
    question: 'Muss ein Firmen- oder Kundenparkplatz vollständig gestreut werden?',
    answer:
      'Nach einem Urteil des BGH vom 2. Juli 2019 (VI ZR 184/18) muss der Betreiber eines Parkplatzes im Rahmen des Zumutbaren streuen. Die Flächen zwischen abgestellten Fahrzeugen gehören in der Regel nicht dazu. Gesichert sein müssen die Hauptwege und Zugänge. Kurze Strecken über nicht gestreute Flächen sind den Nutzern zuzumuten.',
  },
  {
    question: 'Besteht die Streupflicht schon bei einzelnen glatten Stellen?',
    answer:
      'Grundvoraussetzung ist nach dem BGH eine allgemeine Glätte. Vereinzelte Glättestellen begründen eine Pflicht nur, wenn erkennbare Anhaltspunkte für eine ernsthaft drohende Gefahr bestehen (Urteil vom 12. Juni 2012, VI ZR 138/11). Die Pflicht steht zudem unter dem Vorbehalt des Zumutbaren.',
  },
  {
    question: 'Darf auf Gehwegen Streusalz verwendet werden?',
    answer:
      'Das regelt die Satzung der Gemeinde. § 41 Abs. 4 Straßengesetz Baden-Württemberg erlaubt den Gemeinden, Auftausalze und andere umweltschädliche Mittel einzuschränken oder auszuschließen. Legen Sie im Winterdienstvertrag fest, welche Streumittel auf welchen Flächen eingesetzt werden.',
  },
  {
    question: 'Was gehört in ein Einsatzprotokoll?',
    answer:
      'Mindestens Datum, Beginn und Ende des Einsatzes, Wetterlage, die bearbeiteten Flächen laut Lageplan, die Maßnahme mit Streumittel, Nachkontrollen, Besonderheiten wie zugeparkte Flächen sowie die ausführende Person. Das Protokoll sollte zeitnah geführt und für den Auftraggeber abrufbar sein.',
  },
];

export default function FachwissenStreupflicht() {
  return (
    <article>
      <SEO
        ogType="article"
        title="Räum- und Streupflicht für Unternehmen | AHAD"
        description="Räum- und Streupflicht in Baden-Württemberg: Satzung, Gehweg, Zufahrt und Parkplatz, Übertragung an den Winterdienst, Kontrollpflicht und Einsatzprotokoll."
        keywords="Räumpflicht Unternehmen, Streupflicht Gewerbe, Streupflichtsatzung Villingen-Schwenningen, Verkehrssicherungspflicht Winterdienst, Winterdienst übertragen Haftung, Einsatzprotokoll Winterdienst"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="Räum- und Streupflicht für Unternehmen: Was gilt, wer haftet?"
        lead="Wer Flächen für Beschäftigte, Kunden oder Lieferverkehr öffnet, muss sie bei Schnee und Glätte im zumutbaren Umfang sichern. Die Pflicht lässt sich an einen Winterdienst übertragen. Kontrolle und Überwachung bleiben beim Unternehmen."
        image={IMG.winterdienst}
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'Räum- und Streupflicht' }]}
      />

      <ArticleBody slug={SLUG}>
        <h2 id="rechtsgrundlagen-bw">
          <HeadlineText text="Rechtsgrundlagen in Baden-Württemberg: Gesetz, Satzung, Verkehrssicherung" />
        </h2>
        <p>
          Für öffentliche Straßen innerhalb der geschlossenen Ortslage weist § 41 Abs. 1 des Straßengesetzes für
          Baden-Württemberg (StrG BW) die Pflicht zum Reinigen, Schneeräumen und Streuen den Gemeinden zu. Sie gilt im
          Rahmen des Zumutbaren und soweit polizeiliche Gründe es erfordern. Nach § 41 Abs. 2 StrG BW können die
          Gemeinden diese Pflichten für Gehwege durch Satzung ganz oder teilweise den Straßenanliegern auferlegen.
          Viele Gemeinden, darunter Villingen-Schwenningen, haben dafür eine Streupflichtsatzung erlassen. Wer im
          Einzelnen verpflichtet ist, etwa Eigentümer oder auch Besitzer eines Grundstücks, regelt die Satzung.
        </p>
        <p>
          Für nicht öffentliche Flächen auf dem Betriebsgelände gilt die Satzung nicht. Hier greift die allgemeine
          Verkehrssicherungspflicht: Wer einen Verkehr eröffnet, muss die zumutbaren Vorkehrungen gegen Gefahren
          treffen. Für Beschäftigte kommt das Arbeitsschutzrecht hinzu. Nach der Technischen Regel für Arbeitsstätten
          ASR A1.8 müssen Verkehrswege im Freien, insbesondere Treppen, Laderampen sowie Gebäudeein- und{' '}
          <span className="whitespace-nowrap">-ausgänge</span>, sicher benutzbar sein; als Schutzmaßnahme nennt die
          Regel ausdrücklich einen Winterdienst. Welche Maßnahmen nötig sind, legt der Arbeitgeber in der
          Gefährdungsbeurteilung fest.
        </p>
        <p>
          Auslöser der Pflicht ist nach der Rechtsprechung des Bundesgerichtshofs eine allgemeine Glätte. Einzelne
          glatte Stellen genügen nur, wenn erkennbare Anhaltspunkte für eine ernsthaft drohende Gefahr bestehen (BGH,
          Urteil vom 12. Juni 2012, VI ZR 138/11).
        </p>
        <DataTable
          caption="Welche Regel gilt für welche Fläche?"
          head={['Fläche', 'Grundlage', 'Verantwortlich']}
          rows={[
            [
              'Öffentlicher Gehweg vor dem Grundstück',
              '§ 41 StrG BW und Streupflichtsatzung der Gemeinde',
              'Straßenanlieger, soweit die Satzung die Pflicht überträgt; Umfang, Zeiten und Streumittel laut Satzung',
            ],
            [
              'Fahrbahn der öffentlichen Straße',
              '§ 41 Abs. 1 StrG BW',
              'Gemeinde im Rahmen des Zumutbaren',
            ],
            [
              'Zufahrt, Werksweg, Eingang, Treppe, Rampe',
              'Verkehrssicherungspflicht; für Beschäftigte zusätzlich ASR A1.8',
              'Eigentümer oder Betreiber, je nach Miet- oder Nutzungsvertrag',
            ],
            [
              'Firmen- oder Kundenparkplatz',
              'Verkehrssicherungspflicht im Rahmen des Zumutbaren',
              'Betreiber des Parkplatzes',
            ],
          ]}
        />

        <h2 id="flaechen-zuordnen">Gehweg, Zufahrt und Parkplatz eindeutig zuordnen</h2>
        <p>
          Für jede Fläche sollte feststehen, wer sie räumt und streut. Ein Lageplan mit allen Wegen, Zufahrten und
          Stellflächen, der Grundstücksgrenze und der Zuständigkeit je Fläche hält das fest. Er ist zugleich die
          Grundlage für den Winterdienstvertrag.
        </p>

        <h3>Gehweg</h3>
        <p>
          Für den öffentlichen Gehweg ist die Satzung maßgeblich. Das Straßengesetz erlaubt den Gemeinden, auch Flächen
          am Fahrbahnrand ohne Gehweg und gemeinsame Rad- und Gehwege einzubeziehen. Hat die Gemeinde die Pflicht für
          den öffentlichen Gehweg nicht übertragen, muss ein Vermieter nach einem Urteil des BGH vom 21. Februar 2018
          (VIII ZR 255/16) in der Regel keine Teile des öffentlichen Gehwegs jenseits der Grundstücksgrenze räumen und
          streuen. Ausnahmen kommen nur unter außergewöhnlichen Umständen in Betracht.
        </p>

        <h3>Zufahrt, Eingänge und Wege</h3>
        <p>
          Auf dem Betriebsgelände sind die Wege zu sichern, die Beschäftigte, Besucher und Lieferanten erkennbar nutzen:
          Zufahrten, Hauptwege, Gebäudeeingänge, Treppen und Rampen. Wie weit die Pflicht reicht, richtet sich nach
          Verkehrsbedeutung und Zumutbarkeit.
        </p>

        <h3>Parkplatz</h3>
        <p>
          Für einen Supermarktparkplatz hat der BGH am 2. Juli 2019 (VI ZR 184/18) entschieden, dass die Flächen
          zwischen abgestellten Fahrzeugen nicht gestreut werden müssen. Es genügt, die Hauptwege und Zugänge zu
          sichern; kurze Wege über nicht gestreute Flächen sind den Nutzern zuzumuten. Diese Grundsätze gelten nach dem
          Urteil auch für private Parkplätze, wenn die örtlichen Verhältnisse vergleichbar sind.
        </p>

        <h3>Mögliche Reihenfolge im Einsatzplan</h3>
        <ol>
          <li>Gebäudeein- und -ausgänge, Treppen, Rampen und Laderampen</li>
          <li>Öffentlicher Gehweg im Umfang der Satzung, mit Blick auf deren Uhrzeiten</li>
          <li>Zufahrten und Hauptwege, einschließlich der Wege über den Parkplatz zum Eingang</li>
          <li>Weitere Fahr- und Stellflächen nach Bedarf und Vereinbarung</li>
        </ol>

        <h2 id="zeiten-streumittel">Zeiten und Streumittel: was die Satzung festlegt</h2>
        <p>
          Die Uhrzeiten für öffentliche Gehwege legt jede Gemeinde in ihrer Satzung selbst fest. Für
          Villingen-Schwenningen gelten nach der Streupflichtsatzung in der Fassung vom 4. Dezember 2002 die folgenden
          Zeiten. Prüfen Sie vor jeder Saison, ob die Stadt die Satzung geändert hat.
        </p>
        <DataTable
          short
          caption="Villingen-Schwenningen: Zeiten für öffentliche Gehwege"
          head={['Tag', 'Geräumt und gestreut bis', 'Pflicht endet']}
          rows={[
            ['Werktags', '7.00 Uhr', '20.00 Uhr'],
            ['Sonn- und Feiertage', '8.30 Uhr', '20.00 Uhr'],
          ]}
        />
        <p>
          Innerhalb dieses Zeitfensters ist bei neuem Schneefall oder erneuter Glätte nachzuarbeiten. Für nicht
          öffentliche Betriebsflächen gibt es keine Satzungszeiten. Der Einsatzplan richtet sich dort nach der Nutzung,
          also nach Schichtbeginn, Öffnungszeiten und Anlieferungen.
        </p>

        <h3>Streumittel</h3>
        <p>
          Abstumpfende Mittel wie Splitt, Sand oder Granulat erhöhen die Griffigkeit. Auftauende Mittel wie Streusalz
          lösen Eis und Schnee. § 41 Abs. 4 StrG BW erlaubt den Gemeinden, Auftausalze und andere Mittel mit möglichen
          Umweltschäden in der Satzung einzuschränken oder auszuschließen. Welches Mittel auf dem öffentlichen Gehweg
          zulässig ist, steht deshalb in der örtlichen Satzung. Für Betriebsflächen sollte der Vertrag je Fläche
          festlegen, welches Streumittel eingesetzt wird und wer es nach dem Winter wieder aufnimmt.
        </p>

        <h2 id="winterdienst-beauftragen">Pflicht an einen Winterdienst übertragen: was beim Unternehmen bleibt</h2>
        <p>
          Die Verkehrssicherungspflicht lässt sich vertraglich auf einen Dienstleister übertragen. Nach dem Urteil des
          BGH vom 22. Januar 2008 (VI ZR 126/07) muss die Übertragung klar und eindeutig vereinbart sein. Der
          Dienstleister haftet dann selbst. Beim ursprünglich Verpflichteten verkürzt sich die Pflicht auf Kontrolle und
          Überwachung; sie entfällt nicht.
        </p>
        <p>
          Was die Kontrollpflicht konkret verlangt, hängt vom Einzelfall ab. In der Praxis gehören dazu die Auswahl
          eines geeigneten Dienstleisters, Stichproben an Einsatztagen, die regelmäßige Durchsicht der Einsatzprotokolle
          und eine Reaktion auf gemeldete Mängel.
        </p>
        <p>
          Benennen Sie dafür intern eine verantwortliche Person und halten Sie Stichproben und Mängelmeldungen
          schriftlich fest. Diese Unterlagen zeigen, dass die verbleibende Überwachungspflicht wahrgenommen wurde.
        </p>

        <h3>Sonderfall Vermietung</h3>
        <p>
          Mit Urteil vom 6. August 2025 (VIII ZR 250/23) hat der BGH entschieden, dass ein vermietender
          Wohnungseigentümer für einen Sturz seines Mieters auf vereistem Gemeinschaftsgrund haftet, wenn die Räum- und
          Streupflicht verletzt wurde. Der beauftragte Dienstleister gilt im Verhältnis zum Mieter als Erfüllungsgehilfe;
          sein Verschulden wird dem Vermieter zugerechnet. Eine Beschränkung auf Überwachungspflichten reichte hier
          nicht. Die Entscheidung betrifft eine Wohnungsmiete. Ob sie auf gewerbliche Mietverhältnisse übertragbar ist,
          sollten Vermieter rechtlich prüfen lassen.
        </p>

        <h2 id="einsatzprotokoll-vertrag">Einsatzprotokoll und Vertrag: Nachweise und Checkliste</h2>
        <p>
          Nach einem Sturz geht es meist um die Frage, wann welche Fläche geräumt und gestreut wurde. Ein zeitnah
          geführtes Einsatzprotokoll macht das nachvollziehbar und dient dem Auftraggeber zugleich als Grundlage für
          seine Kontrolle. Diese Angaben gehören hinein:
        </p>
        <FactList
          items={[
            { label: 'Zeit', text: 'Datum, Beginn und Ende des Einsatzes' },
            {
              label: 'Wetterlage',
              text: 'Schneefall, Eisregen, Reifglätte oder überfrierende Nässe, soweit beobachtet',
            },
            { label: 'Flächen', text: 'Bearbeitete Flächen mit Bezug zum Lageplan' },
            { label: 'Maßnahme', text: 'Geräumt, gestreut oder beides; eingesetztes Streumittel' },
            { label: 'Nacharbeit', text: 'Kontrollgänge und wiederholte Einsätze mit Uhrzeit' },
            {
              label: 'Besonderheiten',
              text: 'Nicht zugängliche Flächen, etwa durch abgestellte Fahrzeuge, und gemeldete Mängel',
            },
            { label: 'Ausführung', text: 'Name der ausführenden Person oder Kolonne' },
          ]}
        />

        <h3>Checkliste für den Winterdienstvertrag</h3>
        <ul>
          <li>Flächen mit Lageplan, Grundstücksgrenze und Reihenfolge der Bearbeitung</li>
          <li>
            Ausdrückliche Übertragung der Räum- und Streupflicht für genau diese Flächen, einschließlich des Gehwegs nach
            Satzung
          </li>
          <li>
            Zeitfenster je Fläche: Satzungszeiten für den Gehweg, Schicht- und Öffnungszeiten für das Betriebsgelände
          </li>
          <li>Einsatzauslöser, Wetterbeobachtung und Bereitschaft, auch an Sonn- und Feiertagen</li>
          <li>Zulässige Streumittel je Fläche und die Aufnahme abstumpfender Mittel nach der Saison</li>
          <li>Ablageflächen für geräumten Schnee, die keine Wege, Ausgänge oder Stellflächen blockieren</li>
          <li>Form, Inhalt und Abruf der Einsatzprotokolle</li>
          <li>Ansprechpartner, Meldeweg für Mängel und vereinbarte Reaktion</li>
          <li>Nachweis der Haftpflichtversicherung des Dienstleisters</li>
          <li>Einsatz von Nachunternehmern nur nach vorheriger Zustimmung</li>
          <li>Saisonbeginn und -ende, Laufzeit und Vergütungsmodell</li>
        </ul>

        <h3>Winterdienst durch AHAD</h3>
        <p>
          Im{' '}
          <Link to="/leistungen/winterdienst-hausmeisterservice" className="inline-link">
            Winterdienst und Hausmeisterservice
          </Link>{' '}
          übernehmen wir die Räum- und Streupflicht für die vereinbarten Flächen vertraglich. Wir beobachten die
          Wetterlage, beginnen bei Bedarf ab 4 Uhr und protokollieren jeden Einsatz mit Zeit, Fläche und Maßnahme. Die
          Kontroll- und Überwachungspflicht bleibt beim Eigentümer oder Betreiber; die Protokolle unterstützen ihn
          dabei.
        </p>
      </ArticleBody>

      <FaqSection id="faq" items={faqs} />

      <ArticleFooter slug={SLUG} />

      <CTABand
        ctaTo="/angebot?service=winterdienst-hausmeisterservice"
        title="Winterdienst für Ihre Betriebsflächen planen"
        lead="Wir nehmen Gehwege, Zufahrten und Parkflächen mit Ihnen auf und stimmen Reihenfolge, Zeitfenster und Protokollierung ab."
      />
    </article>
  );
}
