import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import { SITE } from '@/lib/site';

/** Adresse eines Anbieters als Link, sichtbar bleibt die Adresse selbst. */
function ExternalUrl({ href, children }: { href: string; children?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-link">
      {children ?? href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}
      <span className="sr-only"> (öffnet neuen Tab)</span>
    </a>
  );
}

function MailLink() {
  return (
    <a href={SITE.emailHref} className="inline-link">
      {SITE.email}
    </a>
  );
}

export default function Datenschutz() {
  return (
    <div className="bg-white">
      <SEO
        title="Datenschutzerklärung | AHAD Cleaning"
        description="Informationen zum Datenschutz und zum Umgang mit Ihren Daten bei AHAD Cleaning."
        keywords="Datenschutz AHAD Cleaning, DSGVO, Datensicherheit"
      />
      <PageHero compact title="Datenschutzerklärung" crumbs={[{ label: 'Datenschutz' }]} />
      <div className="container-page pt-4 pb-section lg:pb-section-lg">
        <div className="text-page text-page--plain">
          <h2>1. Datenschutz auf einen Blick</h2>
          <h3>Allgemeine Hinweise</h3>
          <p>
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
          </p>
          <h2>2. Datenerfassung auf dieser Website</h2>
          <h3>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h3>
          <p>
            Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
          </p>
          <h3>Wie erfassen wir Ihre Daten?</h3>
          <p>
            Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
          </p>
          <h2>3. Analyse-Tools und Tools von Drittanbietern</h2>
          <h3>Vercel Web Analytics</h3>
          <p>
            Zur statistischen Auswertung der Websitenutzung verwenden wir Vercel Web Analytics, einen Dienst der
            Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Vercel Web Analytics arbeitet
            <strong> cookielos</strong> und ohne Wiedererkennung einzelner Besucher: Es werden weder Cookies gesetzt
            noch Daten im Browser gespeichert und kein geräteübergreifendes Tracking durchgeführt. Erfasst werden
            ausschließlich aggregierte, anonymisierte Nutzungsdaten (z. B. aufgerufene Seiten, verweisende Website, ungefähre
            Herkunftsregion, Gerätetyp und Browser). Eine Identifizierung Ihrer Person ist uns dadurch nicht möglich.
          </p>
          <p>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der
            datensparsamen, anonymen Analyse des Nutzungsverhaltens zur Verbesserung unseres Webangebots. Da keine
            personenbezogenen Profile gebildet und keine Cookies verwendet werden, erfolgt die Reichweitenmessung
            ohne Einwilligung. Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO). Weitere
            Informationen:{' '}
            <ExternalUrl href="https://vercel.com/docs/analytics/privacy-policy" />
            .
          </p>
          <h2>4. Hosting & Content-Delivery-Network</h2>
          <h3>Vercel (Hosting)</h3>
          <p>
            Wir hosten unsere Website bei der Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Beim
            Aufruf der Website verarbeitet Vercel technisch notwendige Daten in Server-Logfiles (u. a. IP-Adresse,
            Datum/Uhrzeit der Anfrage, abgerufene Datei, Browser-/Gerätedaten), um die Seite auszuliefern und deren
            Sicherheit und Stabilität zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
            Interesse an einer sicheren und effizienten Bereitstellung). Mit Vercel besteht ein Vertrag zur
            Auftragsverarbeitung (Art. 28 DSGVO); die Übermittlung in die USA erfolgt auf Basis der
            EU-Standardvertragsklauseln. Details:{' '}
            <ExternalUrl href="https://vercel.com/legal/privacy-policy" />
          </p>
          <h3>Cloudflare (CDN, DNS &amp; Sicherheit)</h3>
          <p>
            Zur schnellen und sicheren Auslieferung sowie zum Schutz vor Angriffen nutzen wir das Content-Delivery-
            und DNS-Netzwerk der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Cloudflare
            verarbeitet dabei technisch notwendige Verbindungsdaten (u. a. IP-Adresse und Anfragedaten).
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an Sicherheit und Performance).
            Es besteht ein Auftragsverarbeitungsvertrag; die Übermittlung in die USA erfolgt auf Basis der
            EU-Standardvertragsklauseln. Details:{' '}
            <ExternalUrl href="https://www.cloudflare.com/privacypolicy/" />
          </p>
          <h2>5. Kontaktformular</h2>
          <p>
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
          </p>
          <p>
            Zur technischen Verarbeitung der Formulardaten setzen wir Google Firebase (Cloud Firestore) ein, einen
            Dienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Die Verarbeitung
            erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Bearbeitung Ihrer Anfrage) bzw. Ihrer
            Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Weitere Informationen finden Sie in der
            Datenschutzerklärung von Google: <ExternalUrl href="https://policies.google.com/privacy" />
          </p>
          <p>
            Für die E-Mail-Benachrichtigung über eingegangene Anfragen nutzen wir zusätzlich den Versanddienst
            Resend (Resend, Inc., 2261 Market Street #5039, San Francisco, CA 94114, USA). Dabei werden die im
            Formular angegebenen Daten zur Zustellung der Benachrichtigung an uns verarbeitet. Geben Sie eine
            E-Mail-Adresse an, können wir Ihnen darüber auch eine Eingangsbestätigung mit den gewählten Eckdaten
            (z. B. Objektart und Leistungen) senden. Rechtsgrundlage ist
            Art. 6 Abs. 1 lit. b bzw. f DSGVO; die Übermittlung in die USA erfolgt auf Basis der
            EU-Standardvertragsklauseln. Details:{' '}
            <ExternalUrl href="https://resend.com/legal/privacy-policy" />
          </p>
          <p>
            <strong>Speicherdauer:</strong> Die über Kontakt-, Angebots- und Bewerbungsformulare übermittelten Daten
            speichern wir nur so lange, wie es für die Bearbeitung Ihres Anliegens erforderlich ist. Anfragedaten
            löschen wir spätestens nach Abschluss der Bearbeitung und Ablauf etwaiger Anschlussfragen;
            Bewerbungsdaten löschen wir spätestens sechs Monate nach Abschluss des Bewerbungsverfahrens, sofern
            keine Einstellung erfolgt und Sie keiner längeren Speicherung zugestimmt haben. Gesetzliche
            Aufbewahrungspflichten bleiben unberührt. Sie können jederzeit die Löschung Ihrer Daten verlangen
            (Kontakt: <MailLink />).
          </p>
          <p>
            <strong>Zwischenstand und Herkunft Ihrer Anfrage:</strong> Das Formular für die Besichtigung speichert bis zu zwei
            Stunden ausschließlich sachliche Auswahlen der ersten drei Schritte im Sitzungsspeicher des Browsers.
            Freitext, Name, Unternehmen, E-Mail, Telefon und Einsatzort werden nicht als Entwurf gespeichert; nach
            erfolgreicher Übermittlung wird der Zwischenstand sofort entfernt. Für die Zuordnung einer Anfrage
            merken wir uns die zuerst aufgerufene Seite, Leistung, Branche, Region, die Kampagnenangabe aus dem
            Link (UTM) und ausschließlich den Hostnamen der verweisenden Website nur im Arbeitsspeicher der geöffneten Seite. Dazu wird nichts auf Ihrem
            Gerät gespeichert; die Angaben entfallen beim Neuladen oder Schließen der Seite. URL-Abfragen und
            Kontaktinhalte werden nicht an die Webanalyse übergeben. Der Sitzungsspeicher endet spätestens mit
            dem Schließen des Browser-Tabs.
          </p>
          <h2>6. Schriftarten (lokal gehostet)</h2>
          <p>
            Diese Website nutzt zur einheitlichen Darstellung Schriftarten, die lokal auf unserem Server
            installiert sind. Eine Verbindung zu Servern von Google oder anderen Drittanbietern findet beim
            Laden der Schriftarten nicht statt; Ihre IP-Adresse wird hierfür nicht an Dritte übertragen.
          </p>
          <h2>7. Externe Bildinhalte</h2>
          <p>
            Sämtliche auf dieser Website dargestellten Fotos, Markenbilder und freigegebenen Referenzlogos werden
            von unserer eigenen Domain geladen. Beim Anzeigen dieser Bilder wird daher keine direkte Verbindung
            zu einem externen Bild- oder Logodienst aufgebaut.
          </p>
          <h2>8. Freiwillige Kontaktaufnahme über WhatsApp</h2>
          <p>
            Im Bewerbungsformular können Sie getrennt von der Bewerbung freiwillig auswählen, ob wir Sie über
            WhatsApp kontaktieren dürfen. Ohne diese Auswahl bearbeiten wir Ihre Bewerbung ausschließlich über
            die sonst angegebenen Kontaktwege. Bei einer WhatsApp-Kontaktaufnahme werden insbesondere Ihre
            Telefonnummer, Ihre WhatsApp-Profildaten sowie Kommunikations- und Metadaten durch WhatsApp Ireland
            Limited verarbeitet. Inhalte persönlicher Nachrichten sind Ende-zu-Ende verschlüsselt; WhatsApp
            verarbeitet daneben eigene Nutzungs-, Geräte- und Verbindungsdaten. Einzelheiten finden Sie in der{' '}
            <ExternalUrl href="https://www.whatsapp.com/legal/privacy-policy-eea">Datenschutzrichtlinie von WhatsApp</ExternalUrl>
            .
          </p>
          <p>
            Rechtsgrundlage für unsere Kontaktaufnahme ist Ihre freiwillige Einwilligung nach Art. 6 Abs. 1 lit. a
            DSGVO. Sie können diese jederzeit mit Wirkung für die Zukunft per E-Mail an <MailLink /> oder
            direkt im WhatsApp-Chat widerrufen. Der Widerruf berührt nicht die Bearbeitung Ihrer Bewerbung.
          </p>
        </div>
      </div>
    </div>
  );
}
