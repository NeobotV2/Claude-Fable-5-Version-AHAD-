import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file: string) => readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const manifest = JSON.parse(read('src/route-manifest.json'));
const siteConfig = JSON.parse(read('src/site-config.json'));

test('route manifest has unique canonical paths without trailing slashes', () => {
  const paths = manifest.pages.map((page: { path: string }) => page.path);
  assert.equal(new Set(paths).size, paths.length);
  for (const pagePath of paths) {
    assert.match(pagePath, /^\//);
    if (pagePath !== '/') assert.equal(pagePath.endsWith('/'), false);
  }
});

test('committed sitemap is generated exactly from the manifest and the recorded change dates', () => {
  const dates = JSON.parse(read('src/sitemap-dates.json')) as Record<string, { lastmod: string; hash: string }>;
  const indexable = manifest.pages.filter((page: { index: boolean }) => page.index);
  const today = new Date().toISOString().slice(0, 10);

  // Jede indexierbare Seite hat genau einen Eintrag mit echtem Datum, das nicht in der Zukunft liegt.
  assert.deepEqual(Object.keys(dates).sort(), indexable.map((page: { path: string }) => page.path).sort());
  for (const [pagePath, entry] of Object.entries(dates)) {
    assert.match(entry.lastmod, /^\d{4}-\d{2}-\d{2}$/, pagePath);
    assert.ok(entry.lastmod <= today, `${pagePath}: Datum liegt in der Zukunft`);
    assert.match(entry.hash, /^[0-9a-f]{16}$/, pagePath);
  }

  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    indexable
      .map(
        (page: { path: string; priority: string }) =>
          `  <url><loc>${siteConfig.canonicalOrigin}${page.path}</loc><lastmod>${dates[page.path].lastmod}</lastmod><priority>${page.priority}</priority></url>`,
      )
      .join('\n') +
    '\n</urlset>\n';

  assert.equal(read('public/sitemap.xml'), sitemap);
  assert.equal(siteConfig.canonicalOrigin, 'https://www.ahad-cleaning.de');
});

test('robots.txt keeps the site open for search and AI crawlers and only shuts out Bytespider', () => {
  const groups = read('public/robots.txt')
    .split(/\n\s*\n/)
    .map((block) => block.split('\n').filter((line) => line && !line.startsWith('#')));
  const rulesFor = (agent: string) => groups.find((lines) => lines.includes(`User-agent: ${agent}`)) ?? [];

  assert.deepEqual(rulesFor('*'), ['User-agent: *', 'Allow: /', 'Disallow: /admin']);
  assert.deepEqual(rulesFor('Bytespider'), ['User-agent: Bytespider', 'Disallow: /']);
  // Kein anderer Crawler wird ausgesperrt (GPTBot, ClaudeBot, PerplexityBot, Google-Extended …).
  assert.equal(groups.filter((lines) => lines.includes('Disallow: /')).length, 1);
  assert.ok(read('public/robots.txt').includes(`Sitemap: ${siteConfig.canonicalOrigin}/sitemap.xml`));
});

test('funnels are prerendered but explicitly excluded from indexing', () => {
  for (const route of ['/angebot', '/karriere/bewerbung']) {
    const page = manifest.pages.find((candidate: { path: string }) => candidate.path === route);
    assert.ok(page, `${route} must be registered`);
    assert.equal(page.index, false);
  }
});

test('Vercel enforces clean no-slash URLs and legacy redirects land on indexable pages', () => {
  const config = JSON.parse(read('vercel.json'));
  assert.equal(config.cleanUrls, true);
  assert.equal(config.trailingSlash, false);
  assert.equal(config.rewrites, undefined, 'a catch-all rewrite would create soft 404s');

  const indexablePaths = new Set(
    manifest.pages.filter((page: { index: boolean }) => page.index).map((page: { path: string }) => page.path),
  );
  for (const redirect of config.redirects as { source: string; destination: string; statusCode: number }[]) {
    assert.equal(redirect.statusCode, 301, `${redirect.source} must be a permanent redirect`);
    assert.ok(
      indexablePaths.has(redirect.destination),
      `${redirect.source} → ${redirect.destination} must land on an indexable page (link equity)`,
    );
  }

  // Client-side mirror of the legacy aliases stays in sync with the edge config.
  for (const alias of manifest.redirects as { from: string; to: string }[]) {
    assert.ok(
      config.redirects.some(
        (redirect: { source: string; destination: string }) => redirect.source === alias.from && redirect.destination === alias.to,
      ),
      `${alias.from} must redirect to ${alias.to} in vercel.json as well`,
    );
  }
});

test('self-serving Organization and LocalBusiness rating markup stays disabled', () => {
  const sources = [read('src/lib/site.ts'), read('src/pages/standorte/Konstanz.tsx')].join('\n');
  assert.equal(sources.includes("'@type': 'AggregateRating'"), false);
  assert.equal(sources.includes('"@type": "AggregateRating"'), false);
});

test('llms.txt links every indexable page of the route manifest', () => {
  const llms = read('public/llms.txt');
  const missing = manifest.pages
    .filter((page: { index: boolean }) => page.index)
    .map((page: { path: string }) => page.path)
    .filter((pagePath: string) => !llms.includes(`](${siteConfig.canonicalOrigin}${pagePath})`));
  assert.deepEqual(missing, [], `In public/llms.txt fehlen: ${missing.join(', ')}`);
});

test('Organization schema services point to indexable pages', () => {
  const site = read('src/lib/site.ts');
  const block = site.slice(site.indexOf('export const ORG_SERVICES'), site.indexOf('] as const;', site.indexOf('export const ORG_SERVICES')));
  const paths = [...block.matchAll(/path: '([^']+)'/g)].map((m) => m[1]);
  assert.ok(paths.length >= 10, 'ORG_SERVICES erwartet');
  const indexable = new Set(
    manifest.pages.filter((page: { index: boolean }) => page.index).map((page: { path: string }) => page.path),
  );
  for (const p of paths) assert.ok(indexable.has(p), `${p} ist keine indexierbare Seite`);
});

test('eigene Schriftgrößen-Tokens sind bei tailwind-merge angemeldet', () => {
  // Jede --text-* Größe aus index.css muss in cn() als Schriftgröße bekannt sein,
  // sonst verdrängt sie Textfarben (z. B. text-white auf Schaltflächen).
  const css = read('src/index.css');
  const utils = read('src/lib/utils.ts');
  const tokens = [...css.matchAll(/^\s*--text-([a-z-]+):/gm)].map((m) => m[1]);
  assert.ok(tokens.length >= 5, 'Schriftgrößen-Tokens erwartet');
  for (const token of tokens) assert.ok(utils.includes(`'${token}'`), `text-${token} fehlt in src/lib/utils.ts`);
});
