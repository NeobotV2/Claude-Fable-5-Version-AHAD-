/**
 * Zentrale Bild-Bibliothek.
 *
 * Bevorzugt werden ECHTE AHAD-Fotos (web-optimierte WebP unter
 * /images/ahad/, erzeugt via scripts/process-photos.mjs aus uploads/).
 * Wo noch kein eigenes Detailmotiv existiert, wird ein thematisch nahes
 * lokales AHAD-Foto genutzt. Externe Bildabrufe und die damit verbundene
 * Übertragung von IP-/Referrer-Daten finden nicht statt.
 *
 * Fällt eine Quelle aus, greift <SmartImage> auf /images/fallback.jpg
 * (lokal generiertes, gebrandetes Bild) zurück.
 */

/** Lokales, web-optimiertes AHAD-Foto (berücksichtigt GitHub-Pages-Unterpfad). */
const local = (name: string) => `${import.meta.env.BASE_URL}images/ahad/${name}`;

export const FALLBACK_IMAGE = `${import.meta.env.BASE_URL}images/fallback.jpg`;

/** Responsives srcset für lokale AHAD-Fotos aus dem Varianten-Manifest. */
import VARIANTS from './image-variants.json';

type VariantEntry = { width: number; height?: number; variants: number[] };
const VARIANT_MAP = VARIANTS as Record<string, VariantEntry>;

/**
 * Originalmaße eines lokalen AHAD-Fotos für width/height am <img>. Damit kennt
 * der Browser das Seitenverhältnis schon vor dem Laden (kein Layoutsprung).
 */
/**
 * Eigenmaße der Kundenlogos (Pixel bzw. SVG-viewBox). Damit reserviert der
 * Browser den Platz, bevor das Logo geladen ist. Bei neuen Logos ergänzen.
 */
const CLIENT_LOGO_SIZES: Record<string, { width: number; height: number }> = {
  'aesthetify.svg': { width: 64, height: 64 },
  'allianz.svg': { width: 300, height: 134 },
  'bareiss.png': { width: 180, height: 180 },
  'bdt.svg': { width: 709, height: 298 },
  'bundesagentur-fuer-arbeit.png': { width: 200, height: 200 },
  'goldbeck.svg': { width: 283, height: 51 },
  'kaeppelehof.png': { width: 629, height: 200 },
  'koester.png': { width: 200, height: 200 },
  'kur-baeder-bad-duerrheim.png': { width: 184, height: 70 },
  'naturenergie-netze.svg': { width: 298, height: 58 },
  'sma-suedwest-messe.png': { width: 420, height: 98 },
};

export function intrinsicSizeFor(url: string): { width: number; height: number } | undefined {
  const logo = url.match(/images\/clients\/([^/?]+)$/);
  if (logo) return CLIENT_LOGO_SIZES[logo[1]];
  const match = url.match(/images\/ahad\/([^/?]+\.webp)$/);
  const entry = match ? VARIANT_MAP[match[1]] : undefined;
  return entry?.height ? { width: entry.width, height: entry.height } : undefined;
}

export function srcSetFor(url: string): string | undefined {
  const match = url.match(/images\/ahad\/([^/?]+\.webp)$/);
  if (!match) return undefined;
  const entry = VARIANT_MAP[match[1]];
  if (!entry || entry.variants.length === 0) return undefined;
  const stemUrl = url.replace(/\.webp$/, '');
  const parts = entry.variants.map((w) => `${stemUrl}-${w}.webp ${w}w`);
  parts.push(`${url} ${entry.width}w`);
  return parts.join(', ');
}

export const IMG = {
  // ── Hero & Stimmung (echte AHAD-Fotos) ────────────────────────────
  heroMain: local('hero-hq-wide.webp'),        // Fuhrpark vor der Zentrale
  heroArchitecture: local('hero-hq.webp'),     // Zentrale Villingen-Schwenningen
  heroLowAngle: local('brand-back.webp'),      // „AHAD – Die Hygieneprofis"

  // ── Leistungen ─────────────────────────────────────────────────────
  unterhaltsreinigung: local('unterhalt.webp'),         // Flächenreinigung Foyer
  unterhaltDetail: local('unterhalt-detail.webp'),      // Flächenwischen, Brustlogo
  industrie: local('industrie.webp'),                   // Aufsitz-Scheuersaugmaschine
  industrieDetail: local('industrie-detail.webp'),      // Hände am Maschinensteuer
  industrieFahrerin: local('industrie-fahrerin.webp'),  // Fahrerin von vorn, Brustlogo
  // Übergang: Küche mit Spüle. Ein eigenes Foto von Haube, Filter oder Kanal fehlt noch.
  kueche: local('kueche.webp'),
  // glas.webp und bau.webp zeigen dieselbe Aufnahme in zwei Ausschnitten: nie nebeneinander verwenden.
  glasfassade: local('glas.webp'),                      // Glasfassade Atrium
  glasDetail: local('glas-detail.webp'),                // Glasreinigung innen
  baureinigung: local('bau.webp'),                      // Glasreinigung Neubau/Atrium
  bauDetail: local('glas-aussen.webp'),                 // Fensterreinigung außen
  treppenhaus: local('treppenhaus.webp'),               // Geländer im Treppenhaus
  sonderreinigung: local('sonder.webp'),                // Sanitär-Grundreinigung
  sonderDusche: local('sonder-dusche.webp'),            // Grundreinigung Sanitärwand
  teppich: local('sonder-detail.webp'),                 // Saugdüse auf Teppich
  teppichSauger: local('teppich-sauger.webp'),          // Sauger mit AHAD-Logo
  winterdienst: local('brand-back.webp'),
  hausmeister: local('fuhrpark.webp'),                  // Fahrzeuge im Freien

  // ── Branchen ───────────────────────────────────────────────────────
  brancheIndustrie: local('branche-industrie.webp'),             // Aufsitz-Scheuersaugmaschine (echt)
  brancheMedizin: local('branche-medizin.webp'),                 // Hygiene mit Mundschutz & Handschuhen (echt)
  brancheBuero: local('treppenhaus.webp'),                       // Treppenhaus eines Verwaltungsgebäudes
  brancheGewerbe: local('gewerbe.webp'),                         // Markt/Großfläche (echt)
  brancheHotel: local('branche-buero.webp'),                     // Sitzbereich Lounge/Gastronomie (echt)
  branchen: local('spiegel.webp'),                               // Spiegelreinigung Umkleide

  // ── Unternehmen / Team / Karriere (echte AHAD-Fotos) ──────────────
  team: local('team.webp'),                              // Geschäftsführung
  teamMeeting: local('meeting.webp'),                    // Besprechung Zentrale
  karriere: local('karriere.webp'),                      // Team mit Reinigungswagen

  // ── Standorte / Region ────────────────────────────────────────────
  schwarzwald: local('fuhrpark.webp'),
  bodensee: local('konstanz.webp'),   // echtes Konstanz-Stadtfoto (Luftaufnahme Bodensee)
  stuttgart: local('stuttgart.webp'), // echtes Stuttgart-Stadtfoto (Schlossplatz)

} as const;


/**
 * Bildausschnitt für Seitenköpfe und Fotos neben einer Liste. Dort ist die Fläche höher als
 * breit, mittig beschnitten verlöre das Foto links Schriftzug oder Gesicht. Klassen statt style-Attribut (CSP).
 */
const HERO_FOCUS: Record<string, string> = {
  [IMG.heroLowAngle]: 'object-left',           // Rückenlogo vollständig
  [IMG.brancheIndustrie]: 'object-left',       // „ahad-cleaning.de“ auf der Weste
  [IMG.sonderreinigung]: 'object-[22%_50%]',   // Gesicht nicht am Rand
  [IMG.branchen]: 'object-[36%_50%]',          // Gesicht und Hand im Bild
  [IMG.industrie]: 'object-[6%_50%]',          // „ahad-cleaning.de“ auf der Weste
  [IMG.bauDetail]: 'object-[12%_50%]',         // Rückenlogo vollständig
  [IMG.karriere]: 'object-[22%_50%]',          // beide Personen im Bild
};

export const heroFocusFor = (url: string): string => HERO_FOCUS[url] ?? 'object-center';
