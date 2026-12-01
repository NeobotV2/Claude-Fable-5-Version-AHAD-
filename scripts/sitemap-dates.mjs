/**
 * Änderungsdatum (lastmod) je Seite für die Sitemap.
 *
 * Ein Datum gilt nur, wenn es stimmt: Suchmaschinen ignorieren lastmod, sobald
 * es bei jedem Build auf „heute“ springt. Deshalb merkt sich
 * src/sitemap-dates.json je Seite einen Fingerabdruck des sichtbaren Textes
 * und das Datum, an dem er sich zuletzt geändert hat.
 *
 *   node scripts/sitemap-dates.mjs --check    Abweichungen melden (CI)
 *   node scripts/sitemap-dates.mjs --update   Datum geänderter Seiten setzen
 *
 * Beide brauchen einen fertigen Build in dist/. Fachartikel und Meldungen
 * übernehmen das Änderungsdatum aus ihren strukturierten Daten (dateModified),
 * damit Sitemap, Seite und Schema dasselbe Datum nennen.
 */
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DATES_FILE = path.resolve('src/sitemap-dates.json');

export async function readSitemapDates() {
  return JSON.parse(await readFile(DATES_FILE, 'utf8'));
}

/** Sitemap aus Manifest und Datumsdatei; ohne Eintrag bleibt lastmod weg. */
export function buildSitemap(routes, canonicalOrigin, dates) {
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes
      .filter((route) => route.index)
      .map((route) => {
        const lastmod = dates[route.path]?.lastmod;
        return (
          `  <url><loc>${canonicalOrigin}${route.path}</loc>` +
          (lastmod ? `<lastmod>${lastmod}</lastmod>` : '') +
          `<priority>${route.priority}</priority></url>`
        );
      })
      .join('\n') +
    '\n</urlset>\n'
  );
}

/** Fingerabdruck des sichtbaren Hauptinhalts: ohne Markup, Skripte und Dateinamen. */
export function contentHash(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i)?.[1] ?? '';
  const text = main
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return createHash('sha256').update(text).digest('hex').slice(0, 16);
}

/** dateModified aus den strukturierten Daten der Seite (Fachartikel, Meldungen). */
export function schemaModifiedDate(html) {
  for (const match of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    const date = match[1].match(/"dateModified":"(\d{4}-\d{2}-\d{2})/)?.[1];
    if (date) return date;
  }
  return null;
}

async function main() {
  const mode = process.argv.includes('--update') ? 'update' : 'check';
  const dateArg = process.argv.find((arg) => arg.startsWith('--date='))?.slice(7);
  const today = dateArg ?? new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error(`Ungültiges Datum: ${today}`);

  const dist = path.resolve('dist');
  const manifest = JSON.parse(await readFile(path.resolve('src/route-manifest.json'), 'utf8'));
  const siteConfig = JSON.parse(await readFile(path.resolve('src/site-config.json'), 'utf8'));
  const stored = await readSitemapDates().catch(() => ({}));
  const next = {};
  const changed = [];

  for (const route of manifest.pages.filter((page) => page.index)) {
    const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
    const html = await readFile(path.join(dist, file), 'utf8');
    const hash = contentHash(html);
    const fixedDate = schemaModifiedDate(html);
    const previous = stored[route.path];
    const lastmod = fixedDate ?? (previous?.hash === hash ? previous.lastmod : today);
    next[route.path] = { lastmod, hash };
    if (!previous || previous.hash !== hash || previous.lastmod !== lastmod) changed.push(route.path);
  }

  if (mode === 'check') {
    if (changed.length > 0) {
      console.error(
        `✗ Sitemap-Daten veraltet für ${changed.length} Seite(n):\n  ${changed.join('\n  ')}\n` +
          '  Inhalt hat sich geändert. Bitte „npm run sitemap:dates“ ausführen und die Dateien mit einchecken.',
      );
      process.exit(1);
    }
    console.log(`✓ Sitemap-Daten stimmen für ${Object.keys(next).length} Seiten.`);
    return;
  }

  await writeFile(DATES_FILE, `${JSON.stringify(next, null, 2)}\n`);
  const sitemap = buildSitemap(manifest.pages, siteConfig.canonicalOrigin, next);
  await writeFile(path.resolve('public/sitemap.xml'), sitemap);
  await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
  console.log(
    changed.length > 0
      ? `✓ Änderungsdatum gesetzt für ${changed.length} Seite(n):\n  ${changed.join('\n  ')}`
      : '✓ Keine Seite hat sich geändert.',
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await main();
}
