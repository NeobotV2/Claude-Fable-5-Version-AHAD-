import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import { SITE } from '@/lib/site';

export default function Impressum() {
  return (
    <div className="bg-white">
      <SEO
        title="Impressum | AHAD Cleaning"
        description="Rechtliche Informationen und Impressum der AHAD Cleaning Company GmbH, Villingen-Schwenningen."
        keywords="Impressum AHAD Cleaning, Rechtliches, Kontaktinformationen"
      />
      <PageHero compact title="Impressum" crumbs={[{ label: 'Impressum' }]} />
      <div className="container-page pt-4 pb-section lg:pb-section-lg">
        <div className="text-page text-page--plain">
          <h2>Angaben gemäß § 5 DDG</h2>
          <p>
            AHAD Cleaning Company GmbH<br />
            Max-Planck-Straße 11<br />
            78052 Villingen-Schwenningen
          </p>
          <h2>Vertreten durch</h2>
          <p>Geschäftsführerin: Nurhan Yerlikaya</p>
          <h2>Kontakt</h2>
          <p>
            Telefon: <a href={SITE.phoneHref} className="inline-link">{SITE.phone}</a><br />
            E-Mail: <a href={SITE.emailHref} className="inline-link">{SITE.email}</a>
          </p>
          <h2>Registereintrag</h2>
          <p>
            Eintragung im Handelsregister.<br />
            Registergericht: Amtsgericht Freiburg im Breisgau<br />
            Registernummer: HRB 712961
          </p>
          <h2>Umsatzsteuer-ID</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
            DE301347274
          </p>
          {/* § 55 Abs. 2 RStV ist seit 2020 durch den Medienstaatsvertrag abgelöst. */}
          <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>
            Nurhan Yerlikaya<br />
            Max-Planck-Straße 11<br />
            78052 Villingen-Schwenningen
          </p>
        </div>
      </div>
    </div>
  );
}
