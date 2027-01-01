import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/a11y';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import FaqSection from '@/components/FaqSection';
import SectionHeading from '@/components/ui/SectionHeading';
import ButtonLink from '@/components/ui/Button';
import LinkList from '@/components/ui/LinkList';
import RuleColumns from '@/components/ui/RuleColumns';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import { languages } from '@/constants/funnelLanguages';
import { IMG } from '@/lib/images';
import { JOB_PROFILES } from '@/data/jobs';

const benefits = [
  {
    title: 'Klare Vergütung',
    text: 'Lohn, Arbeitszeit und mögliche Zuschläge vereinbaren wir mit Ihnen vor dem ersten Einsatz.',
  },
  {
    title: 'Planbare Arbeitszeiten',
    text: 'Sie arbeiten in festen Objekten und auf festen Touren. So können Sie Ihre Zeit planen, auch für die Familie.',
  },
  {
    title: 'Festes Team',
    text: 'Sie arbeiten in eingespielten Teams mit einer Objektleitung, die für Sie erreichbar ist und Sie unterstützt.',
  },
  {
    title: 'Gute Ausrüstung',
    text: 'Ordentliche Arbeitskleidung und modernes Material.',
  },
];

const faqs: FAQItem[] = [
  {
    question: 'Brauche ich für die Bewerbung einen Lebenslauf?',
    answer: 'Nein. Die Bewerbung besteht aus vier kurzen Schritten im Online-Formular. Ein Lebenslauf ist nicht nötig.',
  },
  {
    question: 'Kann ich mich ohne Erfahrung bewerben?',
    answer:
      'Ja. Im Formular können Sie angeben, dass Sie noch keine Erfahrung haben. Neue Mitarbeitende arbeitet eine erfahrene Kollegin oder ein erfahrener Kollege ein.',
  },
  {
    question: 'In welchen Sprachen kann ich mich bewerben?',
    answer:
      'In elf Sprachen: Deutsch, Englisch, Arabisch, Türkisch, Russisch, Ukrainisch, Polnisch, Rumänisch, Italienisch, Griechisch und Französisch. Die Sprache wählen Sie im Formular.',
  },
  {
    question: 'Welche Arbeitszeiten sind möglich?',
    answer:
      'Je nach Einsatzgebiet Minijob, Teilzeit oder Vollzeit mit 39\u00a0Stunden pro Woche. Sie arbeiten in festen Objekten und auf festen Touren.',
  },
  {
    question: 'Wann erfahre ich, was ich verdiene?',
    answer:
      'Vor dem ersten Einsatz. Vergütung, Arbeitszeit und mögliche Zuschläge besprechen wir vorher verbindlich mit Ihnen.',
  },
];

export default function Karriere() {
  return (
    <div>
      <SEO
        title="Jobs Reinigungskraft Villingen-Schwenningen | AHAD"
        description="Jobs in der Gebäudereinigung in Villingen-Schwenningen und Region: Minijob, Teilzeit oder Vollzeit. Bewerbung in vier kurzen Schritten, ganz ohne Lebenslauf."
        keywords="Jobs Gebäudereinigung, Reinigungskraft Job Villingen-Schwenningen, Objektleiter Stelle, Karriere Reinigungsfirma"
        schema={faqSchemaFrom(faqs)}
      />

      <PageHero
        title={
          <>
            Jobs in der Gebäudereinigung{' '}
            <span className="mt-2 block font-sans text-xl font-semibold tracking-normal text-slate sm:text-2xl">
              Arbeit, die gesehen wird.
            </span>
          </>
        }
        lead="Unsere Teams reinigen täglich Betriebe in Süddeutschland. Sie bewerben sich in vier kurzen Schritten, ohne Lebenslauf. Das Formular gibt es in elf Sprachen."
        image={IMG.karriere}
        crumbs={[{ label: 'Karriere' }]}
        cta={{ label: 'In vier Schritten bewerben', to: '/karriere/bewerbung' }}
        secondaryCta={{
          label: 'Tätigkeiten ansehen',
          href: '#offene-stellen',
          // Am Desktop stehen die Tätigkeiten schon auf dem ersten Bildschirm.
          className: 'lg:hidden',
          // Sanfter In-Page-Scroll statt Hash-Navigation — funktioniert in
          // beiden Router-Modi (Browser- und Hash-Router der Datei-Vorschau).
          onClick: (e) => {
            e.preventDefault();
            document.getElementById('offene-stellen')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          },
        }}
      >
        {/* Wer Deutsch nicht als erste Sprache liest, findet hier seinen Einstieg: Der Name
            der Sprache steht in ihrer eigenen Schrift und öffnet das Formular in ihr. */}
        <ul aria-label="Bewerbung in Ihrer Sprache starten" className="mt-5 flex flex-wrap gap-x-5">
          {languages.map((language) => (
            <li key={language.id}>
              <Link to={`/karriere/bewerbung#sprache=${language.id}`} className="inline-link inline-block py-2.5">
                <bdi lang={language.id}>{language.label}</bdi>
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <section id="offene-stellen" className="section-y bg-white">
        <div className="container-page grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-12">
          <SectionHeading
            title="Für diese Tätigkeiten können Sie sich bewerben"
            lead="Ob an Ihrem Wunschort und in Ihrem Arbeitsmodell gerade eine Stelle frei ist, klären wir persönlich mit Ihnen."
            className="lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <LinkList
              large
              itemAs="h3"
              items={[
                ...JOB_PROFILES.filter((job) => job.status !== 'closed').map((job) => ({
                  to: `/karriere/bewerbung?profile=${job.id}`,
                  title: job.title,
                  sub: `${job.employment} · ${job.region}`,
                })),
                {
                  to: '/karriere/bewerbung',
                  title: 'Initiativ bewerben',
                  sub: 'Zum Beispiel für Hausmeisterservice, Grünpflege oder Baureinigung. Eine bestimmte Stelle können wir nicht zusagen.',
                },
              ]}
            />
            <a
              href="https://join.com/companies/ahad-cleaning"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-6"
            >
              Offene Stellen auf JOIN ansehen
              <span className="sr-only"> (öffnet neuen Tab)</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading title="Was wir unseren Mitarbeitenden bieten" className="mb-8" />
          <RuleColumns cols={4} items={benefits} />
        </div>
      </section>

      <section className="section-y border-t border-line bg-white">
        <div className="container-page">
          <SectionHeading title="Vom Einstieg zur Objektleitung" className="mb-8" />
          <RuleColumns
            ordered
            cols={3}
            items={[
              { title: 'Einstieg', text: 'Eine erfahrene Kollegin oder ein erfahrener Kollege arbeitet Sie ein. Dazu kommen Maschinenschulungen.' },
              { title: 'Vorarbeit', text: 'Verantwortung für Team und Qualität im Objekt, mit Schulungen und mehr Gehalt.' },
              { title: 'Objektleitung', text: 'Eigene Objekte, Kundenkontakt und Führungsverantwortung.' },
            ]}
          />
        </div>
      </section>

      <FaqSection items={faqs}>
        <div data-main-cta="end">
          <ButtonLink to="/karriere/bewerbung" size="lg" arrow className="w-full sm:w-auto">
            In vier Schritten bewerben
          </ButtonLink>
        </div>
      </FaqSection>
    </div>
  );
}
