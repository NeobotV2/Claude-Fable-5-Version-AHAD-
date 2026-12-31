import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import FaqSection from '@/components/FaqSection';
import SectionHeading from '@/components/ui/SectionHeading';
import { faqSchemaFrom, type FAQItem } from '@/components/ui/Accordion';
import CTABand from '@/components/CTABand';
import { IMG } from '@/lib/images';
import { SITE } from '@/lib/site';

const steps = [
  {
    letter: 'A',
    title: 'Analyse',
    description:
      'Vor dem ersten Einsatz erfassen wir Flächen, Nutzungsintensität, Risikozonen, Schichtzeiten und Ihre internen Anforderungen.',
    deliverables: ['Flächenaufstellung Ihres Objekts', 'Leistungsverzeichnis mit Festpreis'],
  },
  {
    letter: 'H',
    title: 'Handling',
    description:
      'Eingespielte Teams arbeiten unter einer festen Objektleitung nach festgelegten Abläufen. Jeder im Team kennt seine Aufgaben und weiß, wer verantwortlich ist.',
    deliverables: ['Festes Reinigungsteam', 'Objektleitung als Ansprechpartner'],
  },
  {
    letter: 'A',
    title: 'Audit',
    description:
      'Wir kontrollieren die Leistung regelmäßig und dokumentieren das Ergebnis. Abweichungen halten wir mit Maßnahme und Verantwortlichem fest und beheben sie.',
    deliverables: ['Digitale Qualitätskontrollen in vereinbarten Intervallen'],
  },
  {
    letter: 'D',
    title: 'Dokumentation',
    description:
      'Erbrachte Leistungen und Kontrollen halten wir in Checklisten fest. Die Nachweise können Sie für Ihr Qualitätsmanagement und für Audits verwenden.',
    deliverables: ['Leistungsnachweise und Kontrollberichte'],
  },
];

/** Systemvergleich — macht den Unterschied zwischen "irgendeine Reinigungsfirma"
 *  und dem AHAD-System auf einen Blick greifbar. Bewusst generisch formuliert
 *  ("Reinigung ohne System"), keine Herabsetzung konkreter Wettbewerber. */
const VERGLEICH = [
  { thema: 'Ansprechpartner', ohne: 'Wechselnde Kontakte, niemand fühlt sich zuständig', ahad: 'Feste Objektleitung je Objekt' },
  { thema: 'Qualität', ohne: 'Fällt erst auf, wenn sich jemand beschwert', ahad: 'Dokumentierte Audits in vereinbarten Intervallen' },
  { thema: 'Angebot', ohne: 'Pauschalpreis ohne definierten Leistungsumfang', ahad: 'Festpreis auf Basis eines Leistungsverzeichnisses' },
  { thema: 'Reklamation', ohne: 'Lange Diskussionen, Mängel treten wieder auf', ahad: 'Dokumentierter Meldeweg und vereinbarte Nachbesserung' },
  { thema: 'Personal', ohne: 'Anonyme Kolonnen, häufige Wechsel', ahad: 'Fest angestellte, geschulte Teams' },
  { thema: 'Nachweise', ohne: 'Keine, Sauberkeit lässt sich nicht belegen', ahad: 'Leistungs- und Qualitätsnachweise für Audits' },
];

const faqs: FAQItem[] = [
  {
    question: 'Wer prüft die Qualität der Reinigung?',
    answer:
      'Die Objektleitung kontrolliert das Objekt in vereinbarten Prüfintervallen und hält das Ergebnis digital fest. Abweichungen werden mit Maßnahme und Verantwortlichem erfasst und behoben.',
  },
  {
    // Von der Geschäftsführung am 25.12.2026 bestätigt, gleicher Wortlaut wie auf der Seite Unterhaltsreinigung.
    question: 'Was passiert, wenn eine Reinigungskraft ausfällt?',
    answer:
      'Für jedes Objekt ist eine Vertretung eingewiesen. Fällt jemand aus, organisiert Ihre Objektleitung den Ersatz.',
  },
  {
    question: 'Welche Nachweise bekommen wir?',
    answer:
      'Sie erhalten Checklisten, Leistungsnachweise und Kontrollberichte. Diese Unterlagen können Sie für Ihr Qualitätsmanagement und für Audits verwenden.',
  },
  {
    question: 'Was ist das AHAD System?',
    answer:
      'Das AHAD System ist der feste Ablauf, nach dem AHAD Cleaning jedes Objekt reinigt. Es hat vier Schritte: Analyse der Flächen und Anforderungen, Handling mit festem Team und fester Objektleitung, Audit mit regelmäßigen Kontrollen und Dokumentation aller Leistungen.',
  },
];

export default function AHADSystem() {
  return (
    <div>
      <SEO
        title="Das AHAD System: So arbeiten wir | AHAD Cleaning"
        description="Analyse, Handling, Audit, Dokumentation: So organisiert AHAD Cleaning die Gebäudereinigung, mit festen Teams, regelmäßigen Kontrollen und Leistungsnachweisen."
        keywords="AHAD System, Qualitätsmanagement Gebäudereinigung, dokumentierte Reinigung, Qualitätssicherung Reinigung"
        schema={faqSchemaFrom(faqs)}
      />

      <PageHero
        title="Das AHAD System: Gebäudereinigung in vier Schritten."
        lead="AHAD steht für Analyse, Handling, Audit und Dokumentation. Nach diesen vier Schritten planen, führen und prüfen wir die Reinigung Ihres Objekts."
        image={IMG.heroArchitecture}
        crumbs={[{ label: 'AHAD System' }]}
        cta={{ label: 'Kostenlose Besichtigung anfragen', to: '/angebot' }}
        secondaryCta={{ label: SITE.phone, href: SITE.phoneHref }}
      />

      {/* Die 4 Schritte — je Buchstabe der Wortmarke eine Zeile */}
      <section className="section-y bg-white" aria-label="Die vier Schritte">
        <div className="container-page">
          <ol className="border-y border-navy">
            {steps.map((step) => (
              <li
                key={step.title}
                className="grid grid-cols-[3.5rem_1fr] gap-x-6 gap-y-5 border-b border-line py-8 last:border-b-0 lg:grid-cols-12 lg:gap-x-10"
              >
                <span className="font-logo text-6xl font-black leading-none text-navy lg:col-span-2 lg:text-7xl" aria-hidden="true">
                  {step.letter}
                </span>
                <div className="lg:col-span-6">
                  <h2 className="display-md text-navy">{step.title}</h2>
                  <p className="mt-3 leading-relaxed text-slate">{step.description}</p>
                </div>
                <div className="col-start-2 lg:col-span-4 lg:col-start-9">
                  <p className="font-semibold text-navy">Das bekommen Sie</p>
                  <ul className="mt-1.5 list-disc space-y-1 ps-5 text-slate marker:text-accent">
                    {step.deliverables.map((deliverable) => (
                      <li key={deliverable}>{deliverable}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Systemvergleich */}
      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading
            title="Reinigung mit und ohne festes System"
            lead="Der Stundenpreis ist oft ähnlich. Den Unterschied merken Sie bei Mängeln, bei der Zuständigkeit und im Audit."
            className="mb-8"
          />
          <div
            className="overflow-x-auto border-t border-navy"
            role="region"
            aria-label="Vergleich: Reinigung ohne System und mit dem AHAD System"
            tabIndex={0}
          >
            {/* Am Handy steht das Thema als eigene Zeile, darunter beide Spalten gleich breit:
                So ist der Vergleich ohne seitliches Wischen zu sehen. */}
            <table role="table" className="block w-full border-collapse text-left text-body-sm sm:table">
              <thead role="rowgroup" className="block sm:table-header-group">
                <tr role="row" className="grid grid-cols-2 sm:table-row">
                  <th role="columnheader" scope="col" className="hidden py-4 pr-5 sm:table-cell sm:w-[22%]">
                    <span className="sr-only">Thema</span>
                  </th>
                  <th role="columnheader" scope="col" className="py-4 pr-3 font-semibold text-slate sm:w-[39%] sm:px-5">
                    Reinigung ohne System
                  </th>
                  <th role="columnheader" scope="col" className="bg-navy px-3 py-4 font-semibold text-white sm:w-[39%] sm:px-5">
                    Das AHAD System
                  </th>
                </tr>
              </thead>
              <tbody role="rowgroup" className="block divide-y divide-line sm:table-row-group">
                {VERGLEICH.map((row) => (
                  <tr role="row" key={row.thema} className="grid grid-cols-2 sm:table-row">
                    <th role="rowheader" scope="row" className="col-span-2 pt-4 pb-2 align-top font-semibold text-navy sm:py-4 sm:pr-5">
                      {row.thema}
                    </th>
                    <td role="cell" className="hyphens-auto pr-3 pt-2 pb-4 align-top text-slate [hyphenate-limit-chars:14_5_5] sm:px-5 sm:py-4">
                      {row.ohne}
                    </td>
                    <td role="cell" className="hyphens-auto bg-white px-3 pt-2 pb-4 align-top font-medium text-navy [hyphenate-limit-chars:14_5_5] sm:px-5 sm:py-4">
                      {row.ahad}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link to="/referenzen" className="text-link mt-8">
            Referenzen ansehen
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FaqSection items={faqs} surface="white" />

      <CTABand title="Das AHAD System für Ihr Objekt" />
    </div>
  );
}
