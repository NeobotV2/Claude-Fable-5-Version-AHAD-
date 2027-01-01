import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import CTABand from '@/components/CTABand';
import PressReports from '@/components/PressReports';
import ContactRows, { contactLink, EMAIL_ROW, PHONE_ROW } from '@/components/ui/ContactRows';
import FactList from '@/components/ui/FactList';
import { SALES_CONTACT, SITE } from '@/lib/site';
import { buildNewsSchema, requireNewsItem } from '@/data/news';
import { formatDate } from '@/lib/dates';

const ITEM = requireNewsItem('guentzel-objekt-service-fortfuehrung');

/** Was sich für Kunden ändert — Wortlaut aus dem Kundenschreiben vom 31.08.2026. */
const FUER_KUNDEN = [
  {
    label: 'Ihre Teams bleiben',
    text: 'Sämtliche Mitarbeiterinnen und Mitarbeiter wurden übernommen. Die eingespielten Teams und Ihre gewohnten Ansprechpartner vor Ort bleiben.',
  },
  {
    label: 'Konditionen unverändert',
    text: 'Ihre Konditionen bleiben unverändert, ebenso der Name Güntzel. Ihre Leistungen laufen ohne Unterbrechung weiter.',
  },
  {
    label: 'Winterdienst gesichert',
    text: 'Der Winterdienst für die Saison 2026/27 ist gesichert. Die Einsatzplanung läuft unverändert weiter.',
  },
];

/** Eckdaten des Verfahrens, jeweils mit Datum aus den Originaldokumenten. */
const CHRONIK = [
  { label: '1. August 2026', text: 'Eröffnung des Insolvenzverfahrens über das Vermögen der Güntzel Objekt-Service GmbH & Co. KG (Amtsgericht Villingen-Schwenningen, Az. 1 IN 70/26). Der Geschäftsbetrieb läuft in vollem Umfang weiter.' },
  { label: '28. August 2026', text: 'Die AHAD Cleaning Company GmbH unterzeichnet den Kaufvertrag über den Geschäftsbetrieb.' },
  { label: '31. August 2026', text: 'Insolvenzverwalter Stefano Buck (Schultze & Braun) und die AHAD Cleaning Company informieren Kunden, Mitarbeitende und Öffentlichkeit.' },
  { label: '1. September 2026', text: 'Übergabe des Geschäftsbetriebs. Ab diesem Tag rechnet die AHAD Cleaning Company GmbH die Leistungen ab.' },
];

export default function AktuellesGuentzelUebernahme() {
  return (
    <div>
      <SEO
        ogType="article"
        title="Güntzel Objekt-Service: jetzt Teil von AHAD Cleaning"
        description="Güntzel Objekt-Service wird seit 1. September 2026 von AHAD Cleaning fortgeführt: Name, rund 25 Mitarbeitende und Verträge bleiben. Antworten für Kunden."
        keywords="Güntzel Objekt-Service, AHAD Cleaning Übernahme, Gebäudereinigung Villingen-Schwenningen, Betriebsfortführung"
        schema={buildNewsSchema(ITEM)}
      />

      <PageHero
        compact
        title={
          <>
            {/* Der Bindestrich wäre sonst eine Umbruchstelle und zerrisse den
                Markennamen auf schmalen Displays. */}
            AHAD Cleaning führt Güntzel <span className="whitespace-nowrap">Objekt-Service</span> fort.
          </>
        }
        lead="Der Geschäftsbetrieb ist zum 1. September 2026 auf die AHAD Cleaning Company GmbH übergegangen. Alle Mitarbeitenden wurden übernommen, der Name Güntzel bleibt."
        image="/images/ahad/team.webp"
        crumbs={[{ label: 'Aktuelles', href: '/aktuelles' }, { label: 'Güntzel Objekt-Service' }]}
        secondaryCta={{ label: 'Ansprechpartner für Güntzel-Objekte', href: '#ansprechpartner', className: 'lg:hidden' }}
      />

      <article className="bg-white pt-8 pb-section lg:pt-section-sm-lg lg:pb-section-lg">
        <div className="container-page grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="text-page min-w-0 lg:col-span-7">
            <p>
              <strong>
                Villingen-Schwenningen, <time dateTime={ITEM.datePublished}>{formatDate(ITEM.datePublished)}</time>.
              </strong>{' '}
              Über das Vermögen der Güntzel Objekt-Service GmbH &amp; Co. KG wurde am 1. August 2026 das
              Insolvenzverfahren eröffnet. Der Geschäftsbetrieb wurde seither in vollem Umfang fortgeführt.
              Mit Kaufvertrag vom 28. August 2026 hat die AHAD Cleaning Company GmbH den Geschäftsbetrieb
              erworben, die Übergabe erfolgte zum 1. September 2026.
            </p>
            <p>
              Damit ist die Zukunft des Industrie- und Gebäudereinigungsspezialisten gesichert. Alle rund 25
              Arbeitsplätze bleiben erhalten. Güntzel Objekt-Service betreut seit über 20 Jahren Kunden in
              Villingen-Schwenningen, Bad Dürrheim, Donaueschingen, Rottweil, Tuttlingen, Tübingen, Albstadt,
              Konstanz und Umgebung. Nach der Übernahme beschäftigt AHAD rund 90 Mitarbeiterinnen und
              Mitarbeiter in der Region Schwarzwald-Baar-Heuberg.
            </p>

            <figure className="my-8">
              <blockquote className="text-xl font-medium leading-relaxed text-navy">
                „Wir sind selbst ein Familienbetrieb aus Villingen-Schwenningen und kennen diese Arbeit.
                Deshalb war für uns von Anfang an klar, dass wir den Betrieb mit allen Mitarbeiterinnen und
                Mitarbeitern übernehmen. Für die Kunden ändert sich nichts: Die eingespielten Teams bleiben,
                und der Winterdienst für die kommende Saison ist gesichert.“
              </blockquote>
              <figcaption className="mt-3 text-body-sm text-slate">
                <span className="font-semibold text-navy">Muhammet Ali Yerlikaya</span>, Prokurist und
                Vertriebsleiter, AHAD Cleaning Company GmbH
              </figcaption>
            </figure>

            <h2>Was das für Kunden bedeutet</h2>
            <FactList items={FUER_KUNDEN} />

            {/* Der eine hervorgehobene Kasten der Seite: Sonst ginge Geld auf das falsche Konto. */}
            <section className="bg-navy p-6 text-white">
              <h2 className="text-xl font-bold">Zur Abrechnung</h2>
              <p className="mt-2 text-base leading-relaxed text-ondark">
                Leistungen bis einschließlich 31. August 2026 werden durch die Insolvenzverwaltung
                abgerechnet. Zahlungen für diesen Zeitraum richten Sie bitte weiterhin an die Ihnen bekannte
                Bankverbindung der Insolvenzverwaltung. Leistungen ab dem 1. September 2026 rechnet die AHAD
                Cleaning Company GmbH ab.
              </p>
            </section>

            <h2>Der Ablauf</h2>
            <FactList items={CHRONIK} />

            <figure className="my-8">
              <blockquote className="text-xl font-medium leading-relaxed text-navy">
                „Ich freue mich sehr darüber, dass wir mit der AHAD Cleaning Company einen Übernehmer aus der
                Branche gefunden haben. Die Mitarbeitenden können nun nach einer herausfordernden Zeit wieder
                positiv in die Zukunft schauen.“
              </blockquote>
              <figcaption className="mt-3 text-body-sm text-slate">
                <span className="font-semibold text-navy">Rechtsanwalt Stefano Buck</span>, Insolvenzverwalter,
                Schultze &amp; Braun
              </figcaption>
            </figure>
          </div>

          <aside className="space-y-12 lg:col-span-5 lg:border-l lg:border-line lg:pl-10">
            <section id="ansprechpartner" aria-labelledby="ansprechpartner-titel">
              <h2 id="ansprechpartner-titel" className="text-xl font-bold text-navy">
                Ihr Ansprechpartner für Güntzel-Objekte
              </h2>
              <p className="mt-2 mb-5 leading-relaxed text-slate">
                {SALES_CONTACT.name}, {SALES_CONTACT.role}, beantwortet Ihre Fragen zur Fortführung, zur
                Vertragsübernahme und zur Abrechnung persönlich.
              </p>
              <ContactRows
                rows={[
                  {
                    label: 'Mobil',
                    content: (
                      <a href={`tel:+${SITE.whatsapp}`} className={`${contactLink} whitespace-nowrap text-lg`}>
                        +49 174 3926183
                      </a>
                    ),
                  },
                  { ...PHONE_ROW, label: 'Büro' },
                  EMAIL_ROW,
                ]}
              />
            </section>

            {ITEM.press && (
              <section>
                <h2 className="mb-4 text-xl font-bold text-navy">In der Presse</h2>
                <PressReports reports={ITEM.press} />
              </section>
            )}

            <Link to="/aktuelles" className="text-link">
              Alle Meldungen <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </article>

      <CTABand />
    </div>
  );
}
