import { MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import SalesContact from '@/components/SalesContact';
import { buttonClasses } from '@/components/ui/Button';
import ContactRows, { contactLink, EMAIL_ROW, PHONE_ROW, type ContactRow } from '@/components/ui/ContactRows';
import { HQ_LOCAL_BUSINESS_SCHEMA, SITE, WHATSAPP_HREF } from '@/lib/site';

const CHANNELS: ContactRow[] = [
  PHONE_ROW,
  EMAIL_ROW,
  {
    label: 'WhatsApp',
    content: (
      <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={contactLink}>
        Direkt schreiben<span className="sr-only"> (öffnet neuen Tab)</span>
      </a>
    ),
  },
  {
    label: 'Besichtigung',
    content: (
      <Link to="/angebot" className={contactLink}>
        In vier Schritten anfragen
      </Link>
    ),
  },
  {
    label: 'Zentrale',
    content: (
      <span className="font-semibold text-navy">
        {SITE.address.street}
        <br />
        {SITE.address.zip} {SITE.address.city}
      </span>
    ),
    note: 'Besuche nach Terminvereinbarung',
  },
];

export default function Kontakt() {
  return (
    <div className="bg-white">
      <SEO
        title="Kontakt: Angebot & Beratung | AHAD Cleaning"
        description="Kontaktieren Sie AHAD Cleaning für eine unverbindliche Anfrage oder Objektbesichtigung. Wir klären Bedarf, Termin und Angebot persönlich."
        keywords="Kontakt Gebäudereinigung, Angebot anfordern Reinigung, AHAD Cleaning Kontakt"
        schema={HQ_LOCAL_BUSINESS_SCHEMA ?? undefined}
      />

      <PageHero
        compact
        title="Sprechen wir über Ihr Objekt."
        lead="Schreiben Sie uns oder rufen Sie an. Wir melden uns persönlich bei Ihnen."
        crumbs={[{ label: 'Kontakt' }]}
      >
        {/* Am Handy steht die Kontaktliste erst nach dem Formular. Wer lieber anruft oder
            schreibt, soll nicht so weit scrollen müssen. */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:flex lg:hidden">
          <a href={SITE.phoneHref} aria-label={`Anrufen: ${SITE.phone}`} className={buttonClasses('outline')}>
            <Phone size={17} aria-hidden="true" />
            Anrufen
          </a>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={buttonClasses('outline')}>
            <MessageCircle size={17} aria-hidden="true" />
            WhatsApp<span className="sr-only"> (öffnet neuen Tab)</span>
          </a>
        </div>
      </PageHero>

      <section className="pt-6 pb-section lg:pb-section-lg">
        <div className="container-page grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5 lg:border-s lg:border-line lg:ps-10" aria-label="Direkt erreichen">
            <SalesContact className="mb-6" />
            <ContactRows rows={CHANNELS} />
          </aside>
        </div>
      </section>
    </div>
  );
}
