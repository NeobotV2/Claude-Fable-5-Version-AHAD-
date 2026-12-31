import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import LinkList from '@/components/ui/LinkList';
import CTABand from '@/components/CTABand';
import { BRANCHEN } from '@/data/branchen';
import { IMG } from '@/lib/images';

export default function Branchen() {
  return (
    <div>
      <SEO
        title="Branchenlösungen für Gebäudereinigung | AHAD Cleaning"
        description="Reinigungskonzepte nach Branche: Industrie & Produktion, Medizintechnik, Büro & Verwaltung, Gewerbeobjekte und Hotellerie in Süddeutschland."
        keywords="Gebäudereinigung Branchen, Industriereinigung, Büroreinigung, Hotelreinigung, Reinigung Medizintechnik"
      />

      <PageHero
        compact
        title="Gebäudereinigung nach Branche: jede mit eigenen Anforderungen."
        lead="Schichtbetrieb, Hygienezonen, Publikumsverkehr oder Gästebetrieb: Wir kennen die kritischen Punkte Ihrer Branche und planen die Reinigung danach."
        image={IMG.branchen}
        crumbs={[{ label: 'Branchen' }]}
      />

      <section className="section-y-sm bg-white">
        <div className="container-page">
          <LinkList
            large
            cols={2}
            itemAs="h2"
            items={BRANCHEN.map((branche) => ({
              to: branche.path,
              title: branche.name,
              sub: branche.claim,
              image: branche.image,
            }))}
          />
        </div>
      </section>

      <CTABand
        title="Ihre Branche ist nicht dabei?"
        lead="Beschreiben Sie uns Ihr Objekt und Ihre Abläufe. Wir schlagen Ihnen ein passendes Konzept vor."
      />
    </div>
  );
}
