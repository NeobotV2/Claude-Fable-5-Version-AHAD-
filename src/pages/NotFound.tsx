import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import LinkList from '@/components/ui/LinkList';

export default function NotFound() {
  return (
    <div className="bg-white">
      <SEO
        title="Seite nicht gefunden (404) | AHAD Cleaning"
        description="Diese Seite existiert nicht mehr oder wurde verschoben."
        noindex
      />
      <PageHero
        compact
        title="Seite nicht gefunden"
        lead="Diese Seite gibt es nicht mehr, oder sie wurde verschoben."
        cta={{ label: 'Zur Startseite', to: '/' }}
      />
      <div className="container-page pt-10 pb-section lg:pb-section-lg">
        <LinkList
          cols={2}
          items={[
            { to: '/leistungen', title: 'Leistungen' },
            { to: '/standorte', title: 'Standorte' },
            { to: '/karriere', title: 'Karriere' },
            { to: '/kontakt', title: 'Kontakt' },
          ]}
        />
      </div>
    </div>
  );
}
