import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import FaqSection from '@/components/FaqSection';
import SmartImage from '@/components/ui/SmartImage';
import LinkList from '@/components/ui/LinkList';
import CTABand from '@/components/CTABand';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { IMG } from '@/lib/images';
import { BRANCH_OFFICES, SITE } from '@/lib/site';

const standorte = [
  {
    name: 'Villingen-Schwenningen',
    path: '/standorte/villingen-schwenningen',
    art: 'Zentrale',
    adresse: SITE.address,
    text: 'Von hier aus steuern wir Einsatzplanung und Qualitätssicherung und betreuen den Schwarzwald-Baar-Kreis.',
    image: IMG.heroArchitecture,
  },
  {
    name: 'Stuttgart',
    path: '/standorte/stuttgart',
    art: 'Niederlassung',
    adresse: BRANCH_OFFICES.stuttgart,
    text: 'Für Bürogebäude und Produktionsstandorte in der Metropolregion Stuttgart.',
    image: IMG.stuttgart,
  },
  {
    name: 'Konstanz',
    path: '/standorte/konstanz',
    art: 'Niederlassung',
    adresse: BRANCH_OFFICES.konstanz,
    text: 'Für Gewerbe, Hotellerie und öffentliche Auftraggeber rund um den Bodensee.',
    image: IMG.bodensee,
  },
];

const einsatzorte = [
  'Villingen-Schwenningen', 'Stuttgart', 'Konstanz', 'Rottweil', 'Tuttlingen', 'Donaueschingen',
  'Bad Dürrheim', 'Singen', 'Freiburg', 'Offenburg', 'Balingen', 'Sindelfingen',
];

/** Orte ohne eigene Seite; die übrigen stehen auf der Seite schon als Link. */
const WEITERE_ORTE = einsatzorte.filter(
  (ort) => !['Villingen-Schwenningen', 'Stuttgart', 'Konstanz', 'Donaueschingen', 'Tuttlingen'].includes(ort),
);

const faqs: FAQItem[] = [
  {
    question: 'Können Sie mehrere Standorte gleichzeitig reinigen?',
    answer:
      'Ja. Wir betreuen Unternehmen mit mehreren Objekten nach einheitlichen Standards, mit einem zentralen Ansprechpartner und einer gemeinsamen Abrechnung.',
  },
  {
    question: 'Wer betreut unser Objekt, wenn es weiter von der Zentrale entfernt liegt?',
    answer:
      'Jedes Objekt hat eine feste Objektleitung als Ansprechpartner. Koordiniert wird der Einsatz von unserer Zentrale in Villingen-Schwenningen aus.',
  },
  {
    question: 'Können wir die Niederlassungen besuchen?',
    answer: `Ja, nach Terminvereinbarung. Die Niederlassungen liegen in ${BRANCH_OFFICES.stuttgart.city} bei Stuttgart und in ${BRANCH_OFFICES.konstanz.city}. Telefonisch erreichen Sie uns unter ${SITE.phone}, ${SITE.hours}.`,
  },
  {
    question: 'In welchen Orten ist AHAD Cleaning im Einsatz?',
    answer: `Unter anderem in ${einsatzorte.slice(0, -1).join(', ')} und ${einsatzorte[einsatzorte.length - 1]}, jeweils mit Umgebung. Auch außerhalb dieser Orte prüfen wir Anfragen.`,
  },
];

export default function Standorte() {
  return (
    <div>
      <SEO
        title="Standorte & Einsatzgebiete Süddeutschland | AHAD"
        description="Standorte von AHAD Cleaning: Zentrale in Villingen-Schwenningen, Niederlassungen bei Stuttgart und in Konstanz. Einsatz auch in Tuttlingen und Donaueschingen."
        keywords="Gebäudereinigung Standorte, Reinigungsfirma Villingen-Schwenningen, Gebäudereinigung Stuttgart, Reinigung Konstanz"
        schema={faqSchemaFrom(faqs)}
      />

      <PageHero
        title="Gebäudereinigung in Baden-Württemberg: unsere Standorte"
        lead="Unsere Zentrale liegt in Villingen-Schwenningen. Niederlassungen haben wir in Leinfelden-Echterdingen bei Stuttgart und in Konstanz. Wir betreuen Objekte in mehreren Regionen Süddeutschlands."
        image={IMG.schwarzwald}
        crumbs={[{ label: 'Standorte' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      <section className="section-y bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
            {standorte.map((standort) => (
              <Link key={standort.name} to={standort.path} className="group block">
                <SmartImage src={standort.image} alt="" sizes="(min-width:768px) 33vw, 100vw" className="aspect-[3/2]" />
                <h2 className="mt-5 flex items-start justify-between gap-3 text-xl font-bold leading-snug text-navy transition-colors group-hover:text-accent">
                  {standort.name}
                  <ArrowRight size={18} className="mt-1 flex-shrink-0 text-accent" aria-hidden="true" />
                </h2>
                <p className="mt-1 text-body-sm leading-relaxed text-slate">
                  {standort.art}, {standort.adresse.street}
                  <br />
                  {standort.adresse.zip} {standort.adresse.city}
                </p>
                <p className="mt-2 leading-relaxed text-slate">{standort.text}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-body-sm text-slate">Besuche nach Terminvereinbarung.</p>

          <LinkList
            heading="Von der Zentrale aus betreut"
            headingAs="h2"
            cols={2}
            className="mt-14"
            items={[
              { to: '/standorte/donaueschingen', title: 'Donaueschingen', sub: 'Mit Hüfingen, Bräunlingen und Umgebung' },
              { to: '/standorte/tuttlingen', title: 'Tuttlingen', sub: 'Stadt und Landkreis' },
            ]}
          />
          <p className="mt-6 max-w-3xl leading-relaxed text-slate">
            Weitere Einsatzorte: {WEITERE_ORTE.join(', ')} und Umgebung. Auch außerhalb dieser Orte prüfen wir Anfragen.
          </p>
        </div>
      </section>

      <FaqSection items={faqs} />

      <CTABand
        title="Ihr Objekt liegt in unserer Region?"
      />
    </div>
  );
}
