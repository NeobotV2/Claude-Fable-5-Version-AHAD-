import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const files = (dir: string): string[] =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : /\.(tsx?|txt)$/.test(entry.name) ? [join(dir, entry.name)] : [],
  );

// Entscheidung der Geschäftsführung: keine Reaktions- oder Terminfristen auf der Website.
const PROMISE =
  /\b(24|48|72)\s?(h\b|Std|Stunden)|\bnoch heute\b|\bam selben Tag\b|\b(binnen|innerhalb von) (\d+|einem|einer|eines|zwei|drei|wenige[nr]?|kürzester) (h\b|Stunden?|Minuten|Tag|Werktag|Woche|Zeit)|\brund um die Uhr\b|24\/7|\b(am|zum) nächsten (Morgen|Tag|Werktag|Service)\b/i;

test('no page promises a response or appointment time', () => {
  // Fachartikel dürfen Fristen erklären (z. B. aus Gesetzen); Kundenstimmen bleiben im Wortlaut.
  const checked = [...files('src'), 'public/llms.txt'].filter((file) => !file.includes('fachwissen') && !file.endsWith('data/editorial.ts'));
  assert.ok(checked.length > 50);
  const hits = checked.flatMap((file) =>
    readFileSync(join(root, file), 'utf8')
      .replace(/\u00a0|&nbsp;/g, ' ')
      .split('\n')
      .flatMap((line, index) => (PROMISE.test(line) ? [`${file}:${index + 1}: ${line.trim().slice(0, 120)}`] : [])),
  );
  assert.deepEqual(hits, []);
});
