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

const SLUG = 'industrie-produktionsreinigung-ohne-prozessstoerung' as const;

const faqs: FAQItem[] = [
  {
    question: 'Kann Industriereinigung immer ohne Produktionsstillstand erfolgen?',
    answer:
      'Nein. Arbeiten außerhalb des Gefahrenbereichs können je nach Gefährdungsbeurteilung bei laufender Produktion möglich sein. In angrenzenden Bereichen können Abschottung oder ein Teilstillstand erforderlich werden. Eingriffe in Maschinen, Arbeiten an Energiequellen oder Tätigkeiten mit nicht beherrschbaren Emissionen erfordern regelmäßig eine gesicherte Abschaltung und Freigabe. Maßgeblich sind die objektbezogene Gefährdungsbeurteilung, Herstellerangaben und das Freigabeverfahren des Betreibers.',
  },
  {
    question: 'Welche Sicherheitsvorkehrungen sind bei der Industriereinigung wichtig?',
    answer:
      'Vor Arbeitsbeginn werden Arbeitsbereich, Gefährdungen, Energiequellen, Verkehrswege, Stoffe, Schutzmaßnahmen, Zuständigkeiten und Abbruchkriterien festgelegt. Je nach Aufgabe gehören dazu Permit-to-work, sichere Außerbetriebnahme und LOTO, Abschottung, Absaugung oder Lüftung, geeignete PSA, Unterweisung, Endkontrolle und eine dokumentierte Rückgabe an den Betreiber.',
  },
  {
    question: 'Welchen wirtschaftlichen Nutzen kann geplante Maschinenreinigung haben?',
    answer:
      'Geplante Reinigung kann Ablagerungen begrenzen, Inspektionen unterstützen und Reinigungsarbeiten mit Rüst- oder Wartungsfenstern bündeln. Ob dadurch Verfügbarkeit, Ausschuss oder Instandhaltungsaufwand verbessert werden, muss am konkreten Prozess mit geeigneten Kennzahlen geprüft werden; eine pauschale Einsparung lässt sich nicht zusagen.',
  },
  {
    question: 'Was sollte eine Industriereinigung dokumentieren?',
    answer:
      'Der notwendige Umfang folgt aus Auftrag und Gefährdungsbeurteilung. Typische Unterlagen sind Arbeits- und Freigabeschein, abgestimmte Schutzmaßnahmen, LOTO- oder Abschaltnachweis, eingesetzte Stoffe und Verfahren, Sicherheitsdatenblätter, Personal und Zeitfenster, Abweichungen, Entsorgungsnachweise, Endkontrolle sowie die dokumentierte Rückgabe des Bereichs oder der Anlage.',
  },
  {
    question: 'Welche Regeln sind bei Industriereinigung in Deutschland relevant?',
    answer:
      'Welche Vorschriften und technischen Regeln anzuwenden sind, hängt von Anlage, Tätigkeit, Stoffen und Branche ab. Regelmäßig zu prüfen sind unter anderem Arbeitsschutz, Betriebssicherheit, Gefahrstoffe und die Zusammenarbeit mehrerer Arbeitgeber. Betreiber und Reinigungsunternehmen müssen die Schutzmaßnahmen für den konkreten Auftrag abstimmen; branchenspezifische Hygiene- oder Produktanforderungen können hinzukommen.',
  },
  {
    question: 'Was kostet Industriereinigung im laufenden Betrieb?',
    answer:
      'Ein belastbarer Preis setzt eine Objekt- und Aufgabenaufnahme voraus. Kalkulationsrelevant sind unter anderem Fläche und Zugänglichkeit, Verschmutzung, Verfahren, Personalqualifikation, Schutz- und Freigabeaufwand, Schichtfenster, Entsorgung sowie Dokumentation. Ohne diese Angaben sind pauschale Quadratmeter- oder Stundensätze nicht vergleichbar.',
  },
];

export default function FachwissenIndustrieProzess() {
  return (
    <article>
      <SEO
        ogType="article"
        title="Industriereinigung ohne Stillstand planen | AHAD"
        description="Industriereinigung im Betrieb planen: Wahl zwischen laufender Anlage, Abschottung, Teilstillstand und gesicherter Abschaltung mit dokumentierter Freigabe."
        keywords="Industriereinigung Prozess, Reinigung ohne Stillstand, Produktionsreinigung Strategie, Maschinenreinigung laufender Betrieb, AHAD Cleaning"
        schema={[buildArticleSchema(EDITORIAL_ARTICLES[SLUG]), faqSchemaFrom(faqs)]}
      />

      <PageHero
        compact
        title="Industriereinigung im Betrieb: Was läuft weiter, was muss stehen?"
        lead="Eine Reinigung ohne Stillstand ist nicht immer sicher oder technisch möglich. Gefährdungsbeurteilung, Arbeitsbereich und Betreiberfreigabe entscheiden, ob bei laufender Anlage, abgeschottet oder nur im gesicherten Stillstand gereinigt wird."
        image="/images/ahad/industrie-detail.webp"
        crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'Industriereinigung im Betrieb' }]}
      />

      <ArticleBody slug={SLUG}>
        <h2 id="prozessabstimmung">Prozesse abstimmen: zuerst über die zulässige Betriebsart entscheiden</h2>
        <p>
          Industriereinigung lässt sich nur dann parallel zur Produktion ausführen, wenn Gefährdungen für Beschäftigte,
          Anlage und Produkt beherrscht sind. Für jede Tätigkeit ist deshalb festzulegen, in welchem Bereich und unter
          welchen freigegebenen Bedingungen sie stattfindet. Betreiber, Facility Management, Produktion und{' '}
          <Link to="/leistungen/industrie-produktionsreinigung" className="inline-link">
            Reinigungsdienstleister
          </Link>{' '}
          müssen diese Entscheidung vor der Ausführung treffen.
        </p>
        <Note warning title="Wann die Anlage stehen muss">
          <p>
            Eingriffe hinter Schutzeinrichtungen, Arbeiten an Energiequellen oder Tätigkeiten mit nicht ausreichend
            beherrschbaren Emissionen gehören nicht neben eine ungesichert laufende Anlage. In solchen Fällen sind
            Abschaltung, Sicherung gegen Wiederanlauf und dokumentierte Freigabe Teil der Arbeitsvorbereitung.
          </p>
        </Note>
        <DataTable
          caption="Drei Betriebsarten für die Arbeitsfreigabe"
          head={['Betriebsart', 'Möglicher Einsatz', 'Erforderliche Grenze', 'Freigabe']}
          rows={[
            [
              'Laufende Anlage',
              'Freigegebene Arbeiten außerhalb von Gefahren- und Produkteinflussbereichen',
              'Sicherer Abstand, getrennte Wege, beherrschte Stoffe und keine Eingriffe in Schutzeinrichtungen',
              'Nur wenn Gefährdungsbeurteilung und betriebliche Regeln die Tätigkeit zulassen',
            ],
            [
              'Angrenzend\u00a0/ Teilbereich',
              'Reinigung eines räumlich oder organisatorisch trennbaren Abschnitts',
              'Abschottung, Verkehrsregelung, Produkt- und Emissionsschutz sowie definierte Schnittstellen',
              'Teilfreigabe mit dokumentierten Grenzen und Abbruchkriterien',
            ],
            [
              'Gesicherter Stillstand',
              'Arbeiten in Maschinen, an Energiequellen oder hinter trennenden Schutzeinrichtungen',
              'Außerbetriebnahme, LOTO (Sperren und Kennzeichnen) nach Betriebsverfahren, Restenergien beherrschen und Wiederanlauf verhindern',
              'Freigabe vor Beginn und Rückgabe vor Wiederinbetriebnahme durch befugte Personen',
            ],
          ]}
        />

        <h3>Fünf Angaben vor jeder Terminplanung</h3>
        <ul>
          <li>Abgegrenzter Arbeitsbereich und gewünschtes Reinigungsergebnis</li>
          <li>Betriebszustände, Energiequellen, Restenergien und Herstellerangaben</li>
          <li>Stoffe, Verschmutzung, Produkt- und Hygieneanforderungen</li>
          <li>Gleichzeitig arbeitende Personen, Verkehrswege und Nachbarprozesse</li>
          <li>Befugte Personen für Arbeitsfreigabe, Abschaltung und Rückgabe</li>
        </ul>

        <h2 id="schutzmassnahmen">Schutzmaßnahmen und Verantwortungen vor Beginn festlegen</h2>
        <p>
          Betreiber und Fremdfirma haben jeweils eigene Pflichten und müssen bei wechselseitigen Gefährdungen
          zusammenarbeiten. Im betrieblichen Freigabeprozess werden deshalb Arbeitsumfang, Schutzmaßnahmen,
          Verantwortliche und Rückgabe gemeinsam festgehalten.
        </p>
        <DataTable
          caption="Verantwortungen im Freigabe- und Rückgabeprozess"
          head={['Aufgabe', 'Betreiber / Produktion', 'Reinigungs\u00adunternehmen', 'Gemeinsamer Nachweis']}
          rows={[
            [
              'Gefährdungen abstimmen',
              'Anlagen-, Prozess- und Standortgefahren mitteilen',
              'Gefahren aus Verfahren, Stoffen und Arbeitsmitteln mitteilen',
              'Abgestimmte Gefährdungsbeurteilung\u00a0/ Arbeitsplan',
            ],
            [
              <HeadlineText text="Arbeitsfreigabe (Permit-to-work)" />,
              'Befugte Freigabeperson und betriebliche Bedingungen benennen',
              'Umfang, Personal, Verfahren und Schutzmaßnahmen bestätigen',
              'Arbeits- oder Freigabeschein mit Geltungsdauer',
            ],
            [
              'LOTO / Abschaltung',
              'Energiequellen nach Betriebsverfahren isolieren und Anlagenzustand freigeben',
              'Freigabe prüfen, eigene Sicherungen nach Verfahren anwenden und keine fremden Sperren entfernen',
              'Kennzeichnung, Sperrpunkte und Freigabestatus',
            ],
            [
              'Abschottung',
              'Produkt, Anlagen und betriebliche Verkehrswege berücksichtigen',
              'Barrieren, Einhausung, Absaugung oder Lüftung wie freigegeben umsetzen',
              'Lageplan und Kontrollpunkte',
            ],
            [
              'Rückgabe',
              'Endzustand prüfen und Wiederinbetriebnahme autorisieren',
              'Werkzeuge, Rückstände und Schutzmittel entfernen; Bereich als fertig melden',
              'Endkontrolle und dokumentierte Anlagenrückgabe',
            ],
          ]}
        />

        <h3>Vor Arbeitsbeginn</h3>
        <p>
          Freigabestatus, Unterweisung, persönliche Schutzausrüstung (PSA), Rettungs- und Alarmweg, Abschottung, Stoffe
          sowie Kommunikations- und Abbruchsignal gemeinsam prüfen.
        </p>

        <h3>Arbeit unterbrechen</h3>
        <p>
          Bei geändertem Anlagenzustand, beschädigter Abschottung, unklarer Freigabe, unerwarteten Stoffen oder
          überschrittenen Schutzgrenzen wird die Arbeit gestoppt und neu bewertet.
        </p>

        <h2 id="reinigungsfenster">Reinigungsfenster bis zur dokumentierten Rückgabe planen</h2>
        <p>
          Pausen, Rüstvorgänge und Wartungsfenster sind mögliche Zeitbausteine, aber noch keine Arbeitsfreigabe. Erst
          wenn Umfang, Schutzmaßnahmen und Rückgabe in das verfügbare Fenster passen, wird daraus ein belastbarer
          Ablauf. Reicht das Fenster nicht aus, müssen Aufgabe, Abschnitt oder Betriebszustand neu geplant werden.
        </p>
        <DataTable
          caption="Ablauf relativ zum freigegebenen Reinigungsfenster"
          head={['Zeitpunkt', 'Entscheidung / Tätigkeit', 'Abschlusskriterium']}
          rows={[
            [
              'Vor dem Fenster',
              'Aufgabe, Betriebsart, Personal, Verfahren, Freigaben und Zeitreserve abstimmen',
              'Vollständiger Arbeitsplan und benannte Freigabepersonen',
            ],
            [
              'Fensterbeginn',
              'Anlagenzustand feststellen, LOTO und Abschottung prüfen, Arbeitsfreigabe aktivieren',
              'Dokumentierte Startfreigabe',
            ],
            [
              'Während der Arbeit',
              'Schutzgrenzen überwachen, Abweichungen melden und Abbruchkriterien anwenden',
              'Arbeit bleibt innerhalb des freigegebenen Umfangs',
            ],
            [
              'Arbeitsende',
              'Rückstände, Werkzeuge und temporäre Hilfsmittel entfernen; Ergebnis kontrollieren',
              'Bereich vollständig und ohne offene Abweichung gemeldet',
            ],
            [
              'Rückgabe',
              'Gemeinsame Endkontrolle; Sperren nur nach festgelegtem Verfahren aufheben',
              'Dokumentierte Rückgabe und Freigabe zur Wiederinbetriebnahme',
            ],
          ]}
        />

        <h3>Wirtschaftlichkeit mit Betriebsdaten bewerten</h3>
        <p>
          Ob die Prozessintegration wirtschaftlich wirkt, lässt sich erst mit betrieblichen Daten beurteilen. Geeignete
          Vergleichsgrößen können geplante und ungeplante Stillstandszeit, Zusatzfreigaben, Nachreinigung,
          Qualitätsabweichungen oder der tatsächliche Aufwand je freigegebenem Fenster sein. Die Ausgangslage und der
          Messzeitraum müssen dabei gleich definiert sein.
        </p>

        <h2 id="verfahren-auswaehlen">Verfahren nach Rückstand, Emission und Schutzbedarf auswählen</h2>
        <p>
          Ob ein Reinigungsverfahren im laufenden Betrieb eingesetzt werden kann, hängt vom Material, der
          Verschmutzung, dem gewünschten Ergebnis, den Herstellerangaben und den Gefährdungen des Verfahrens ab. Eine
          Probefläche oder technische Freigabe kann erforderlich sein.
        </p>
        <DataTable
          // Weiche Trennstellen (\u00ad) im Text greifen nur, solange die Spalten schmal sind.
          className="xl:[&_td]:hyphens-none"
          caption="Verfahrenswahl mit typischen Prüf- und Schutzpunkten"
          head={['Verfahrensgruppe', 'Zu prüfen', 'Mögliche Schutzpunkte', 'Zu beachten']}
          rows={[
            [
              'Wischen / Saugen',
              'Staubklasse, Aufwirbelung, Zugänglichkeit und bewegte Anlagenteile',
              'Geeignete Absaugung, sichere Wege und Bereichstrennung',
              'Auch scheinbar einfache Arbeiten sind nicht automatisch neben jeder Anlage zulässig',
            ],
            [
              'Nass / Hochdruck',
              'Wassereintrag, Aerosole, Elektrik, Korrosion, Rutsch- und Abwasserrisiko',
              'Abschottung, Auffangung, Entsorgung und häufig gesicherter Betriebszustand',
              '„Mit Wasser abwaschbar“ bedeutet nicht, dass die Anlage betriebsbereit bleiben darf',
            ],
            [
              'Strahlverfahren\u00a0/ Trockeneis',
              'CO₂, Lärm, Sicht, weggeschleuderte Partikel, Material\u00adverträglichkeit und gelöster Schmutz',
              'Lüftung oder Absaugung, Abschottung, PSA, Zugangskontrolle und Rückstandsentfernung',
              'Trockeneis ist weder emissionsfrei noch automatisch rückstands- oder gefahrlos',
            ],
            [
              'Chemische Verfahren',
              'Gefahrstoffe, Reaktion, Einwirkzeit, Material, Spülung und Produktkontakt',
              'Substitution, Dosierung, Lüftung, Stofffreigabe und Entsorgungsweg',
              'Ein Sicherheitsdatenblatt ersetzt nicht die tätigkeitsbezogene Gefährdungsbeurteilung',
            ],
          ]}
        />

        <h3>In das Leistungsverzeichnis übernehmen</h3>
        <p>
          Betriebsart, Schnittstellen, Arbeitsfreigabe, LOTO-Verantwortung, Abschottung, Abbruchkriterien, Endkontrolle
          und Rückgabe gehören als objektbezogene Anforderungen in das{' '}
          <Link to="/fachwissen/leistungsverzeichnis-gebaeudereinigung-erstellen" className="inline-link">
            Leistungsverzeichnis
          </Link>
          . Dann können Auftraggeber neben dem Preis auch den vorgesehenen Schutz- und Freigabeaufwand vergleichen.
        </p>
      </ArticleBody>

      <FaqSection id="faq" items={faqs} />

      <ArticleFooter slug={SLUG} />

      <CTABand
        ctaTo="/angebot?service=industrie-produktionsreinigung"
        title="Reinigungsfenster und Freigaben vor Ort planen"
        lead="Bei der Besichtigung trennen wir Aufgaben für den laufenden Betrieb von Arbeiten mit Abschottung oder Stillstand."
      />
    </article>
  );
}
