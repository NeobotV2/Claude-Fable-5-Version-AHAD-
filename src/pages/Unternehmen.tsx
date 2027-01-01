import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import FaqSection from '@/components/FaqSection';
import SectionHeading from '@/components/ui/SectionHeading';
import SmartImage from '@/components/ui/SmartImage';
import FactList, { type Fact } from '@/components/ui/FactList';
import RuleColumns from '@/components/ui/RuleColumns';
import ClientLogos from '@/components/ClientLogos';
import CTABand from '@/components/CTABand';
import SalesContact from '@/components/SalesContact';
import { IMG } from '@/lib/images';
import { PRESS_REPORTS, PRESS_SCHEMA } from '@/data/news';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import {
  BRANCH_OFFICES,
  canPublishVerification,
  CLAIM_VERIFICATIONS,
  CLIENT_REFERENCES,
  EMPLOYEE_COUNT,
  ISO_CERTIFICATES,
  ISO_CERTIFICATE_DETAILS,
  ORGANIZATION_SCHEMA,
  SALES_CONTACT,
  SITE,
} from '@/lib/site';

const isoCertified = ISO_CERTIFICATES.length === 2;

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
    // Ohne gültige Zertifikate entfällt der Hinweis auf die Norm von selbst.
    text: `${isoCertified ? 'Umweltmanagement nach ISO\u00a014001 und faire' : 'Faire'} Arbeitsbedingungen.`,
  },
];

const milestones: Fact[] = [
  { label: String(SITE.foundingYear), text: 'Start als regionaler Reinigungsdienst im Schwarzwald-Baar-Kreis.' },
  {
    label: 'September 2026',
    text: 'Übernahme des Geschäftsbetriebs von Güntzel Objekt-Service aus Villingen-Schwenningen. Alle rund 25 Mitarbeitenden wurden übernommen, der Name Güntzel bleibt.',
  },
];

const officeAddress = (office: { street: string; zip: string; city: string }) => `${office.street}, ${office.zip} ${office.city}`;

/** Feste Unternehmensangaben an einer Stelle: dieselben Werte wie Impressum und strukturierte Daten. */
const companyFacts: Fact[] = [
  { label: 'Firma', text: SITE.legalName },
  { label: 'Zentrale', text: officeAddress(SITE.address) },
  { label: 'Niederlassung Stuttgart', text: officeAddress(BRANCH_OFFICES.stuttgart) },
  { label: 'Niederlassung Konstanz', text: officeAddress(BRANCH_OFFICES.konstanz) },
  { label: SITE.management.role, text: SITE.management.name },
  { label: 'Gegründet', text: String(SITE.foundingYear) },
  { label: 'Mitarbeitende', text: `rund ${EMPLOYEE_COUNT}` },
  ...(isoCertified
    ? [
        ...ISO_CERTIFICATES.map((c) => ({ label: c.norm, text: `${c.topic}, Zertifikat Nr.\u00a0${c.number}` })),
        {
          label: 'Zertifizierungsstelle',
          text: `${ISO_CERTIFICATE_DETAILS.issuer}. Gültig bis ${ISO_CERTIFICATE_DETAILS.validUntilText}. Geltungsbereich: ${ISO_CERTIFICATE_DETAILS.scope}.`,
        },
      ]
    : []),
  // Für viele Einkäufer ein Pflichtpunkt.
  ...(canPublishVerification(CLAIM_VERIFICATIONS.insurance)
    ? [{ label: 'Versicherung', text: 'Betriebshaftpflichtversicherung' }]
    : []),
  { label: 'Handelsregister', text: `${SITE.register.court}, ${SITE.register.number}` },
  { label: 'USt-IdNr.', text: SITE.vatId },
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
        title="Inhabergeführte Gebäudereinigung aus Villingen-Schwenningen"
        lead="AHAD Cleaning organisiert die Reinigung Ihrer Gebäude so, dass Sie sich nicht selbst darum kümmern müssen."
        image={IMG.team}
        imageWide
        crumbs={[{ label: 'Unternehmen' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      <section className="section-y bg-white">
        <div className="container-page grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              title="Unsere Geschichte"
              lead="Wir sind vor allem durch Empfehlungen unserer Kunden gewachsen."
            />
            <FactList items={milestones} className="mt-6" />
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-5">
              <Link to="/guentzel" className="text-link">
                Leistungen von Güntzel Objekt-Service
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/aktuelles/guentzel-objekt-service-fortfuehrung" className="text-link">
                Meldung zu Güntzel Objekt-Service
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-3 text-body-sm leading-relaxed text-slate">
              Berichte dazu:{' '}
              {PRESS_REPORTS.map((report, i) => (
                <span key={report.reference}>
                  {i > 0 && ', '}
                  <a href={report.reference} target="_blank" rel="noopener noreferrer" className="inline-link">
                    {report.publisher}
                    <span className="sr-only"> (öffnet neuen Tab)</span>
                  </a>
                </span>
              ))}
            </p>
          </div>
          <SmartImage
            src={IMG.teamMeeting}
            alt="Besprechungsraum in der Zentrale in Villingen-Schwenningen"
            sizes="(min-width:1024px) 42vw, 100vw"
            className="aspect-[3/2] lg:col-span-5"
          />
        </div>
      </section>

      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading title="Wofür wir stehen" className="mb-8" />
          <RuleColumns cols={4} items={values} />
        </div>
      </section>

      {/* Unternehmensdaten: eine Stelle mit festen Angaben, die sich wörtlich zitieren lässt */}
      <section className="section-y border-t border-line bg-white">
        <div className="container-page grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading title="Die AHAD Cleaning Company GmbH" />
            <SalesContact withQuote withLinks className="mt-6" />
          </div>
          <FactList items={companyFacts} className="lg:col-span-8" />
        </div>
      </section>

      <FaqSection items={faqs} />

      {CLIENT_REFERENCES.length > 0 && (
        <section className="section-y-sm border-t border-line bg-white" aria-label="Auftraggeber">
          <ClientLogos allLink />
        </section>
      )}

      <section className="border-t border-line bg-white">
        <div className="container-page flex flex-col justify-between gap-x-8 gap-y-3 py-8 sm:flex-row sm:items-center">
          <p className="leading-relaxed text-slate">
            <span className="font-semibold text-navy">Arbeiten bei AHAD:</span> Wir stellen Reinigungskräfte,
            Vorarbeitende und Objektleitungen ein.
          </p>
          <Link to="/karriere" className="text-link flex-shrink-0">
            Jobs bei AHAD ansehen
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CTABand />
    </div>
  );
}
