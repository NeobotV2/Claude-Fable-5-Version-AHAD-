/**
 * Meldet geänderte Seiten nach einer Veröffentlichung über IndexNow an Bing und
 * die übrigen teilnehmenden Suchdienste (https://www.indexnow.org).
 *
 *   node scripts/indexnow.mjs            seit dem vorigen Stand geänderte Seiten
 *   node scripts/indexnow.mjs --all      alle Seiten der Sitemap
 *   node scripts/indexnow.mjs --dry-run  nur anzeigen, nichts senden
 *
 * Grundlage ist der Fingerabdruck je Seite in src/sitemap-dates.json. Gesendet
 * werden nur öffentliche Adressen. Der Schlüssel ist kein Geheimnis: Er liegt
 * als Textdatei auf der Website und belegt, dass die Meldung von hier kommt.
 */
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export const INDEXNOW_KEY = 'c2c963391a1d3d5280fc53890ae4f9fb';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const DATES_FILE = 'src/sitemap-dates.json';

/** Neue, geänderte und entfernte Seiten zwischen zwei Ständen der Datumsdatei. */
export function changedPaths(before, after) {
  const changed = Object.keys(after).filter((path) => before[path]?.hash !== after[path].hash);
  const removed = Object.keys(before).filter((path) => !(path in after));
  return [...changed, ...removed];
}

function previousDates() {
  try {
    return JSON.parse(execFileSync('git', ['show', `HEAD~1:${DATES_FILE}`], { encoding: 'utf8' }));
  } catch {
    throw new Error('Voriger Stand nicht lesbar. Checkout braucht mindestens zwei Commits (fetch-depth: 2).');
  }
}

async function main() {
  const { canonicalOrigin } = JSON.parse(await readFile('src/site-config.json', 'utf8'));
  const after = JSON.parse(await readFile(DATES_FILE, 'utf8'));
  const paths = process.argv.includes('--all') ? Object.keys(after) : changedPaths(previousDates(), after);
  if (paths.length === 0) {
    console.log('Keine Seite geändert, nichts zu melden.');
    return;
  }
  const urlList = paths.map((path) => `${canonicalOrigin}${path}`);
  console.log(`${urlList.length} Seite(n):\n${urlList.join('\n')}`);
  if (process.argv.includes('--dry-run')) return;

  const keyLocation = `${canonicalOrigin}/${INDEXNOW_KEY}.txt`;
  const keyFile = await fetch(keyLocation);
  if (!keyFile.ok || (await keyFile.text()).trim() !== INDEXNOW_KEY) {
    throw new Error(`Schlüsseldatei ist nicht erreichbar (HTTP ${keyFile.status}).`);
  }
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(canonicalOrigin).host, key: INDEXNOW_KEY, keyLocation, urlList }),
  });
  // 200: angenommen, 202: angenommen, Schlüssel wird noch geprüft.
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow antwortet mit HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
  }
  console.log(`Gemeldet (HTTP ${response.status}).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
