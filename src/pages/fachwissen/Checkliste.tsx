import { useEffect, useRef, useState } from 'react';
import { Printer } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import ArticleBody from '@/components/ArticleBody';
import ArticleFooter from '@/components/ArticleFooter';
import CTABand from '@/components/CTABand';
import { Button } from '@/components/ui/Button';
import { controlClasses } from '@/components/ui/Form';
import { buildArticleSchema, EDITORIAL_ARTICLES } from '@/data/editorial';
import { formatDate } from '@/lib/dates';
import { recallForm, rememberForm, SHARED_CONTACT } from '@/lib/form-memory';
import { SITE } from '@/lib/site';
import { cn } from '@/lib/utils';

const SLUG = 'checkliste-reinigungsangebot' as const;

/**
 * Angebots-Checkliste für Objektverantwortliche und Einkäufer: am Bildschirm ausfüllen
 * oder leer ausdrucken. Druck und PDF laufen über den Browser (window.print).
 */
const GRUPPEN = [
  {
    id: 'objektdaten',
    titel: '1. Objektdaten bereitlegen',
    punkte: [
      'Flächen in m², grob je Nutzungsart (Büro, Sanitär, Verkehrsflächen, Küche, Lager)',
      'Bodenbeläge (Hartboden, Teppich, Naturstein …)',
      'Nutzungszeiten / Schichtbetrieb und gewünschte Reinigungszeiten',
      'Besonderheiten: Zugangsregelung, Alarmanlage, sensible Bereiche',
    ],
  },
  {
    id: 'leistung-definieren',
    titel: '2. Leistung definieren',
    punkte: [
      'Welche Bereiche sollen wie oft gereinigt werden? (täglich / wöchentlich / nach Bedarf)',
      'Hygienekritische Zonen (Sanitär, Küche) separat festhalten',
      'Zusatzleistungen: Glasreinigung, Grundreinigung, Winterdienst, Verbrauchsmaterial',
      'Bestehendes Leistungsverzeichnis vorhanden? An alle Bieter identisch versenden.',
    ],
  },
  {
    id: 'angebote-vergleichen',
    titel: '3. Angebote vergleichbar machen',
    punkte: [
      'Liegt jedem Angebot dasselbe Leistungsverzeichnis zugrunde?',
      'Stundenverrechnungssatz und seine Kostenbestandteile nachvollziehbar ausgewiesen?',
      'Leistungswerte mit Objekt, Tätigkeit, Verfahren und Qualitätsziel begründet?',
      'Bei Festpreis: Ist der enthaltene Leistungsumfang definiert?',
    ],
  },
  {
    id: 'anbieter-pruefen',
    titel: '4. Anbieter prüfen',
    punkte: [
      'Feste Objektleitung mit Name und Erreichbarkeit zugesagt?',
      'Personaleinsatz, Einarbeitung und Vertretungsregelung nachvollziehbar beschrieben?',
      'Geforderte Eignungs- und Versicherungsnachweise aktuell und für den Auftrag passend?',
      'Genannte Zertifikate: Aussteller, Laufzeit und Geltungsbereich geprüft?',
      'Dokumentierte Qualitätskontrollen und definierter Reklamationsweg?',
      'Referenzen aus vergleichbaren Objekten oder Branchen?',
    ],
  },
  {
    id: 'zusammenarbeit-regeln',
    titel: '5. Zusammenarbeit regeln',
    punkte: [
      'Reaktionszeit bei Meldungen vertraglich festgehalten?',
      'Vertragslaufzeit, Verlängerung, Kündigungsfrist und vereinbarte Form eindeutig geregelt?',
      'Übergabeprozess vom bisherigen Dienstleister geklärt?',
      'Ansprechpartner und Weg bei Problemen auf beiden Seiten benannt?',
    ],
  },
];

const ECKDATEN = [
  { name: 'objekt', label: 'Objekt / Standort', type: 'text' },
  { name: 'ansprechperson', label: 'Ansprechperson', type: 'text' },
  { name: 'angebotsfrist', label: 'Angebotsfrist', type: 'date' },
  { name: 'leistungsstart', label: 'Geplanter Leistungsstart', type: 'date' },
] as const;

const MATRIX_KOPF = ['Bieter', 'Preis / Abrechnung', 'Prüfstatus', 'Objektleitung / Service-Level', 'Offene Punkte'];

const matrixCell =
  'block pt-4 font-normal lg:table-cell lg:py-4 lg:pe-4 lg:align-top print:table-cell print:py-2 print:pe-3 print:align-top';

type Values = Record<string, string | boolean>;

interface EntryProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'date';
  /** Mehrzeilig, mit so vielen Zeilen. */
  lines?: number;
  labelClassName?: string;
  className?: string;
}

/**
 * Ausfüllfeld. Auf Papier steht statt des Feldes sein ganzer Text, denn ein Eingabefeld
 * druckt nur, was gerade zu sehen ist. Leer bleibt eine Linie zum Beschriften.
 */
function Entry({ name, label, value, onChange, type = 'text', lines, labelClassName, className }: EntryProps) {
  const id = `checkliste-${name}`;
  const shared = { id, name, value, autoComplete: 'off' };
  return (
    <div className={className}>
      <label htmlFor={id} className={cn('mb-1.5 block text-body-sm font-semibold text-navy', labelClassName)}>
        {label}
      </label>
      {lines ? (
        <textarea {...shared} rows={lines} onChange={(e) => onChange(e.target.value)} className={cn(controlClasses, 'resize-y py-2.5 print:hidden')} />
      ) : (
        <input {...shared} type={type} onChange={(e) => onChange(e.target.value)} className={cn(controlClasses, 'h-12 print:hidden')} />
      )}
      <p className={cn('hidden whitespace-pre-wrap border-b border-slate text-body-sm font-normal print:block', lines ? 'min-h-14' : 'min-h-7')}>
        {type === 'date' && value ? formatDate(value) : value}
      </p>
    </div>
  );
}

function Check({ name, label, checked, onChange }: { name: string; label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2.5 text-base leading-relaxed text-ink print:min-h-0 print:py-1 print:text-body-sm">
      <input name={name} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-5 w-5 flex-shrink-0 accent-accent" />
      {label}
    </label>
  );
}

function PrintButton({ className }: { className?: string }) {
  return (
    <Button variant="outline" size="lg" onClick={() => window.print()} className={cn('w-full sm:w-auto', className)}>
      <Printer size={18} aria-hidden="true" />
      Drucken oder als PDF speichern
    </Button>
  );
}

export default function FachwissenCheckliste() {
  // Bleibt erhalten, solange die Website offen ist (nur im Arbeitsspeicher, siehe form-memory.ts).
  const [values, setValues] = useState<Values>(() => recallForm<Values>('checklist') as Values);
  const unsaved = useRef(false);
  const text = (name: string) => String(values[name] ?? '');
  const set = (name: string, value: string | boolean) => {
    unsaved.current = true;
    setValues((current) => ({ ...current, [name]: value }));
    // Dieselben Angaben stehen im Anfrageformular: nicht zweimal tippen lassen. Nur beim Tippen,
    // sonst käme beim nächsten Öffnen der Checkliste der alte Stand zurück.
    if (name === 'objekt') rememberForm('offer', { ...recallForm('offer'), location: value });
    if (name === 'ansprechperson') rememberForm(SHARED_CONTACT, { ...recallForm(SHARED_CONTACT), person: value });
  };

  useEffect(() => {
    rememberForm('checklist', values);
  }, [values]);

  // Neu laden oder schließen löscht die Einträge. Nach dem Drucken sind sie gesichert.
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (unsaved.current) event.preventDefault();
    };
    const saved = () => {
      unsaved.current = false;
    };
    window.addEventListener('beforeunload', warn);
    window.addEventListener('afterprint', saved);
    return () => {
      window.removeEventListener('beforeunload', warn);
      window.removeEventListener('afterprint', saved);
    };
  }, []);

  return (
    <article>
      <SEO
        ogType="article"
        title="Checkliste: Reinigungsangebot vergleichen | AHAD"
        description="Kostenlose, druckbare Checkliste für Objektverantwortliche: Objektdaten bereitlegen, Angebote vergleichbar machen und Reinigungsanbieter prüfen."
        keywords="Checkliste Reinigungsangebot, Gebäudereinigung Angebot einholen, Reinigungsfirma vergleichen, Ausschreibung Reinigung Checkliste, AHAD Cleaning"
        schema={buildArticleSchema(EDITORIAL_ARTICLES[SLUG])}
      />

      <div className="print:hidden">
        <PageHero
          compact
          title="Die Angebots-Checkliste für Objektverantwortliche"
          lead="Fünf Schritte von den Objektdaten bis zur Vertragsregelung, dazu eine Bietermatrix für bis zu drei Angebote."
          crumbs={[{ label: 'Fachwissen', href: '/fachwissen' }, { label: 'Angebots-Checkliste' }]}
        >
          <PrintButton className="mt-6" />
        </PageHero>
      </div>

      <div className="hidden print:block">
        <p className="text-2xl font-bold text-navy">AHAD Cleaning · Angebots-Checkliste Gebäudereinigung</p>
        <p className="mt-1 text-sm text-slate">
          {SITE.url.replace(/^https?:\/\/(www\.)?/, '')} · {SITE.phone} · {SITE.email}
        </p>
      </div>

      <ArticleBody slug={SLUG}>
        <h2 id="checkliste-eckdaten">Eckdaten Ihrer Anfrage</h2>
        <div className="grid gap-x-6 gap-y-5 text-base sm:grid-cols-2 print:grid-cols-2">
          {ECKDATEN.map((field) => (
            <Entry key={field.name} {...field} value={text(field.name)} onChange={(value) => set(field.name, value)} />
          ))}
          <Entry
            name="notizen"
            label="Besondere Rahmenbedingungen / offene Fragen"
            lines={3}
            value={text('notizen')}
            onChange={(value) => set('notizen', value)}
            className="sm:col-span-2 print:col-span-2"
          />
        </div>

        {GRUPPEN.map((gruppe) => (
          <section key={gruppe.id} className="print:break-inside-avoid">
            <h2 id={gruppe.id} className="display-md text-navy print:text-xl">
              {gruppe.titel}
            </h2>
            <ul className="mt-4 divide-y divide-line border-y border-line border-t-navy print:mt-2 print:divide-y-0 print:border-0">
              {gruppe.punkte.map((punkt, index) => {
                const name = `check-${gruppe.id}-${index}`;
                return (
                  <li key={punkt}>
                    <Check name={name} label={punkt} checked={values[name] === true} onChange={(checked) => set(name, checked)} />
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </ArticleBody>

      {/* Fünf Spalten brauchen die ganze Seitenbreite. Darunter steht jeder Bieter als eigener Block. */}
      <section className="border-t border-line bg-white pt-section-sm pb-section print:break-inside-avoid print:border-0 print:py-0">
        <div className="container-page">
          <h2 id="bietermatrix" className="display-md text-navy print:text-xl">
            Bietermatrix
          </h2>
          <p className="mt-3 max-w-2xl text-lead leading-relaxed text-ink sm:text-lg print:text-body-sm">
            Tragen Sie nur Angebote ein, die auf demselben Stand des Leistungsverzeichnisses beruhen. Abweichungen,
            Optionen und Ausschlüsse gehören zu „Offene Punkte“.
          </p>
          <div role="region" aria-label="Bietermatrix zum Angebotsvergleich" tabIndex={0} className="mt-6 overflow-x-auto">
            <table role="table" className="block w-full border-collapse text-left lg:table print:table">
              <caption className="sr-only">Vergleichsmatrix für bis zu drei Reinigungsangebote</caption>
              <thead role="rowgroup" className="hidden lg:table-header-group print:table-header-group">
                <tr role="row" className="border-y border-navy text-body-sm">
                  {MATRIX_KOPF.map((title) => (
                    <th key={title} role="columnheader" scope="col" className="py-3 pe-4 font-semibold text-navy print:text-xs">
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody role="rowgroup" className="block border-t border-navy lg:table-row-group lg:border-t-0 print:table-row-group">
                {['A', 'B', 'C'].map((bieter) => (
                  <tr key={bieter} role="row" className="block border-b border-line py-6 lg:table-row lg:py-0 print:table-row print:py-0">
                    <th role="rowheader" scope="row" className={cn(matrixCell, 'pt-0 lg:w-[21%] print:w-[22%]')}>
                      <Entry
                        name={`bieter-${bieter}`}
                        label={`Bieter ${bieter}`}
                        value={text(`bieter-${bieter}`)}
                        onChange={(value) => set(`bieter-${bieter}`, value)}
                        labelClassName="lg:sr-only"
                      />
                    </th>
                    <td role="cell" className={cn(matrixCell, 'lg:w-[18%] print:w-[18%]')}>
                      <Entry
                        name={`preis-${bieter}`}
                        label={MATRIX_KOPF[1]}
                        value={text(`preis-${bieter}`)}
                        onChange={(value) => set(`preis-${bieter}`, value)}
                        labelClassName="lg:sr-only print:sr-only"
                      />
                    </td>
                    <td role="cell" className={cn(matrixCell, 'lg:w-[13%]')}>
                      <p className="text-body-sm font-semibold text-navy lg:sr-only print:sr-only">{MATRIX_KOPF[2]}</p>
                      <div className="flex gap-x-8 lg:block print:block">
                        {['Umfang', 'Nachweise'].map((label) => {
                          const name = `${label.toLowerCase()}-${bieter}`;
                          return <Check key={name} name={name} label={label} checked={values[name] === true} onChange={(checked) => set(name, checked)} />;
                        })}
                      </div>
                    </td>
                    <td role="cell" className={matrixCell}>
                      <Entry
                        name={`service-${bieter}`}
                        label={MATRIX_KOPF[3]}
                        lines={3}
                        value={text(`service-${bieter}`)}
                        onChange={(value) => set(`service-${bieter}`, value)}
                        labelClassName="lg:sr-only print:sr-only"
                      />
                    </td>
                    <td role="cell" className={cn(matrixCell, 'lg:pe-0')}>
                      <Entry
                        name={`offen-${bieter}`}
                        label={MATRIX_KOPF[4]}
                        lines={3}
                        value={text(`offen-${bieter}`)}
                        onChange={(value) => set(`offen-${bieter}`, value)}
                        labelClassName="lg:sr-only print:sr-only"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PrintButton className="mt-8 print:hidden" />
          <p className="mt-6 hidden text-xs text-slate print:block">
            Kostenlose Besichtigung: ahad-cleaning.de/angebot · {SITE.legalName}, {SITE.address.street}, {SITE.address.zip}{' '}
            {SITE.address.city}
          </p>
        </div>
      </section>

      <div className="print:hidden">
        <ArticleFooter slug={SLUG} />
      </div>

      <CTABand
        title="Anforderungen am Objekt prüfen"
        lead="Bei der Besichtigung klären wir Ihre offenen Punkte. Objekt und Ansprechperson aus der Checkliste stehen dann schon im Formular."
      />
    </article>
  );
}
