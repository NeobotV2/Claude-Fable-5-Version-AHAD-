import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import ButtonLink from '@/components/ui/Button';
import SmartImage from '@/components/ui/SmartImage';
import FactRow from '@/components/ui/FactRow';
import RuleColumns from '@/components/ui/RuleColumns';
import ClientLogos from '@/components/ClientLogos';
import CTABand from '@/components/CTABand';
import SalesContact from '@/components/SalesContact';
import { IMG } from '@/lib/images';
import { PRESS_REPORTS, PRESS_SCHEMA } from '@/data/news';
import Accordion, { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import {
  BRANCH_OFFICES,
  CLIENT_REFERENCES,
  EMPLOYEE_COUNT,
  ISO_CERTIFICATES,
  ISO_CERTIFICATE_DETAILS,
  ORGANIZATION_SCHEMA,
  SALES_CONTACT,
  SITE,
  STATS,
} from '@/lib/site';

const values = [
  {
    title: 'Verbindlichkeit',
    text: 'Wir stimmen Leistungen, Zuständigkeiten und Termine mit Ihnen ab und halten Vereinbarungen nachvollziehbar fest.',
  },
  {
    title: 'Nachweisbarkeit',
    text: 'Wir dokumentieren, was wir leisten, damit sich jede Leistung und jede Kontrolle belegen lässt.',
  },
  {
    title: 'Partnerschaft',
    text: 'Faire Verträge ohne Knebelklauseln, feste Ansprechpartner und ein respektvoller Umgang mit Kunden und Mitarbeitenden.',
  },
  {
    title: 'Verantwortung',
    text: 'Umweltmanagement nach ISO 14001, faire Arbeitsbedingungen und regionale Verwurzelung in Süddeutschland.',
  },
];

const milestones = [
  { year: '2015', text: 'Start als regionaler Reinigungsdienst im Schwarzwald-Baar-Kreis.' },
  { year: 'Wachstum', text: 'Ausbau des Einsatzgebiets für gewerbliche Kunden in Süddeutschland.' },
  { year: 'System', text: 'Entwicklung des AHAD-Systems mit den Schritten Analyse, Handling, Audit und Dokumentation als festem Ablauf.' },
  {
    year: 'September 2026',
    text: 'Übernahme des Geschäftsbetriebs von Güntzel Objekt-Service aus Villingen-Schwenningen. Alle rund 25 Mitarbeitenden wurden übernommen, der Name Güntzel bleibt.',
  },
  { year: 'Heute', text: `Rund ${EMPLOYEE_COUNT} Mitarbeiterinnen und Mitarbeiter in der Region Schwarzwald-Baar-Heuberg, zertifiziert nach ISO 9001 und ISO 14001.` },
];

const isoCertified = ISO_CERTIFICATES.length === 2;
const officeAddress = (office: { street: string; zip: string; city: string }) => `${office.street}, ${office.zip} ${office.city}`;

/** Feste Unternehmensangaben an einer Stelle: dieselben Werte wie Impressum und strukturierte Daten. */
const companyFacts: { label: string; value: string }[] = [
  { label: 'Firma', value: SITE.legalName },
  { label: 'Sitz', value: `${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}` },
  { label: 'Niederlassungen', value: `Stuttgart: ${officeAddress(BRANCH_OFFICES.stuttgart)} · Konstanz: ${officeAddress(BRANCH_OFFICES.konstanz)}` },
  { label: SITE.management.role, value: SITE.management.name },
  { label: 'Gegründet', value: String(SITE.foundingYear) },
  { label: 'Mitarbeitende', value: `rund ${EMPLOYEE_COUNT}` },
  ...(isoCertified
    ? [
        {
          label: 'Zertifizierungen',
          value: `${ISO_CERTIFICATES.map((c) => `${c.norm} (${c.topic}), Zertifikat Nr.\u00a0${c.number}`).join(' · ')}. Ausgestellt von der ${ISO_CERTIFICATE_DETAILS.issuer}, gültig bis ${ISO_CERTIFICATE_DETAILS.validUntilText}. Geltungsbereich: ${ISO_CERTIFICATE_DETAILS.scope}.`,
        },
      ]
    : []),
  { label: 'Handelsregister', value: `${SITE.register.court}, ${SITE.register.number}` },
  { label: 'USt-IdNr.', value: SITE.vatId },
];

/** Antworten auf Fragen, die Einkäufer und Suchdienste zur Firma stellen. Nur Angaben, die oben belegt sind. */
const faqs: FAQItem[] = [
  {
    question: 'Wer führt AHAD Cleaning?',
    answer: `${SITE.management.role} der ${SITE.legalName} ist ${SITE.management.name}. Ansprechpartner für Angebote ist ${SALES_CONTACT.name}, ${SALES_CONTACT.role}.`,
  },
  {
    question: 'Seit wann gibt es AHAD Cleaning und wie viele Menschen arbeiten dort?',
    answer: `AHAD Cleaning ist seit ${SITE.foundingYear} am Markt und beschäftigt rund ${EMPLOYEE_COUNT} Mitarbeiterinnen und Mitarbeiter. Im September 2026 hat AHAD den Geschäftsbetrieb von Güntzel Objekt-Service aus Villingen-Schwenningen übernommen.`,
  },
  {
    question: 'Wo hat AHAD Cleaning Standorte?',
    answer: `Die Zentrale liegt in der ${SITE.address.street} in ${SITE.address.zip} ${SITE.address.city}. Niederlassungen gibt es in ${BRANCH_OFFICES.stuttgart.city} bei Stuttgart und in ${BRANCH_OFFICES.konstanz.city}.`,
  },
  ...(isoCertified
    ? [
        {
          question: 'Ist AHAD Cleaning zertifiziert?',
          answer: `Ja, nach ISO 9001:2015 für Qualitätsmanagement und ISO 14001:2015 für Umweltmanagement. Die Zertifikate hat die ${ISO_CERTIFICATE_DETAILS.issuer}, ausgestellt. Sie gelten bis ${ISO_CERTIFICATE_DETAILS.validUntilText}, die erste Zertifizierung war 2015.`,
        },
      ]
    : []),
];

const { '@context': _context, ...organization } = ORGANIZATION_SCHEMA;
const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${SITE.url}/unternehmen#webpage`,
  url: `${SITE.url}/unternehmen`,
  name: 'Über AHAD Cleaning',
  inLanguage: 'de-DE',
  mainEntity: { ...organization, subjectOf: PRESS_SCHEMA },
};

export default function Unternehmen() {
  return (
    <div>
      <SEO
        title="Über uns: Das Unternehmen | AHAD Cleaning"
        description="AHAD Cleaning aus Villingen-Schwenningen: inhabergeführte Gebäudereinigung für Gewerbekunden in Süddeutschland, mit festen Abläufen und persönlicher Betreuung."
        keywords="AHAD Cleaning Unternehmen, Gebäudereinigung Firma Villingen-Schwenningen, Reinigungsunternehmen Süddeutschland"
        schema={[aboutSchema, faqSchemaFrom(faqs)]}
      />

      <PageHero
        eyebrow="Über uns"
        title="Inhabergeführte Gebäudereinigung aus Villingen-Schwenningen"
        lead="Wir halten Wort. AHAD Cleaning organisiert die Reinigung Ihrer Gebäude so, dass Sie sich nicht selbst darum kümmern müssen."
        image={IMG.team}
        imageWide
        crumbs={[{ label: 'Unternehmen' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot' }}
        secondaryCta={{ label: 'Karriere bei AHAD', to: '/karriere' }}
      />

      {/* Zahlen */}
      {STATS.length > 0 && (
        <section className="bg-navy text-white" aria-label="AHAD in Zahlen">
          <FactRow
            dark
            className="container-page"
            items={STATS.map((stat) => ({ value: `${stat.value}${stat.suffix}`, label: stat.label }))}
          />
        </section>
      )}

      {/* Geschichte: Zeitleiste als Tabelle neben dem Foto */}
      <section className="section-y bg-white">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Unsere Geschichte"
              title="Vom regionalen Dienstleister zum System-Anbieter."
              lead="Wir haben als kleiner Reinigungsbetrieb angefangen und sind vor allem durch Empfehlungen unserer Kunden gewachsen."
            />
            <dl className="mt-10 border-t border-navy">
              {milestones.map((milestone) => (
                <div key={milestone.year} className="grid sm:grid-cols-[9rem_1fr] gap-x-8 gap-y-1 py-4 border-b border-line">
                  <dt className="font-accent font-semibold text-accent">{milestone.year}</dt>
                  <dd className="text-slate leading-relaxed">{milestone.text}</dd>
                </div>
              ))}
            </dl>
            <Link to="/aktuelles/guentzel-objekt-service-fortfuehrung" className="text-link mt-7">
              Zur Meldung über die Fortführung von Güntzel Objekt-Service
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <br />
            <Link to="/guentzel" className="text-link mt-3">
              Leistungen von Güntzel Objekt-Service bei AHAD
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <p className="mt-3 text-body-sm text-slate leading-relaxed">
              Berichte dazu:{' '}
              {PRESS_REPORTS.map((report, i) => (
                <span key={report.reference}>
                  {i > 0 && ', '}
                  <a
                    href={report.reference}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dark"
                  >
                    {report.publisher}
                    <span className="sr-only"> (öffnet neuen Tab)</span>
                  </a>
                </span>
              ))}
            </p>
          </div>

          <figure className="lg:col-span-5">
            <SmartImage
              src={IMG.teamMeeting}
              alt="Das AHAD Team bei der Einsatzplanung"
              sizes="(min-width:1024px) 42vw, 100vw"
              className="aspect-[4/5] lg:aspect-[4/4.5]"
            />
            <figcaption className="mt-4 border-l-2 border-accent pl-4 text-body-sm font-medium text-navy leading-relaxed">
              Verwurzelt in Villingen-Schwenningen, im Einsatz in ganz Süddeutschland.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Werte */}
      <section className="section-y bg-paper border-t border-line">
        <div className="container-page">
          <SectionHeading
            eyebrow="Wofür wir stehen"
            title="Vier Werte, an denen Sie uns messen können."
            className="mb-12 max-w-3xl"
          />
          <RuleColumns cols={4} items={values} />
        </div>
      </section>

      {/* Unternehmensdaten: eine Stelle mit festen Angaben, die sich wörtlich zitieren lässt */}
      <section className="section-y bg-white border-t border-line" aria-labelledby="unternehmensdaten">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-8">
          <div className="lg:col-span-4">
            <p className="eyebrow text-brand mb-3">Auf einen Blick</p>
            <h2 id="unternehmensdaten" className="display-md text-navy">
              Die AHAD Cleaning Company GmbH
            </h2>
            <SalesContact className="mt-8" />
          </div>
          <dl className="lg:col-span-8 border-t border-navy">
            {companyFacts.map((fact) => (
              <div key={fact.label} className="grid sm:grid-cols-[12rem_1fr] gap-x-8 gap-y-1 py-3.5 border-b border-line">
                <dt className="font-semibold text-navy">{fact.label}</dt>
                <dd className="text-slate leading-relaxed">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Häufige Fragen zur Firma */}
      <section className="section-y bg-paper border-t border-line">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Häufige Fragen" title="Fragen zu AHAD Cleaning" />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Auftraggeber */}
      {CLIENT_REFERENCES.length > 0 && (
        <section className="section-y-sm bg-white border-t border-line">
          <div className="container-page mb-8 flex items-baseline justify-between gap-4">
            <p className="eyebrow text-slate">Unternehmen, die uns vertrauen</p>
            <Link to="/referenzen" className="text-link text-body-sm flex-shrink-0">
              Alle Referenzen <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <ClientLogos />
        </section>
      )}

      {/* Karriere-Hinweis */}
      <section className="section-y-sm bg-navy text-white">
        <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-8 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow text-mint mb-3">Karriere</p>
            <h2 className="display-md text-white mb-4">Wir suchen Kolleginnen und Kollegen, die sorgfältig arbeiten.</h2>
            <p className="text-lg text-ondark">Wir stellen Reinigungskräfte, Vorarbeiter:innen und Objektleitungen ein.</p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-x-4 gap-y-3">
            <ButtonLink to="/karriere" variant="white" arrow>
              Jobs bei AHAD ansehen
            </ButtonLink>
            <ButtonLink to="/karriere/bewerbung" variant="outline-light">
              In vier Schritten bewerben
            </ButtonLink>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
