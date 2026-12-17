/// <reference types="node" />
// Asserts the theme against the brand:
//   1. every theme colour equals kristy-ios Brand/tokens.json (non-dark_* tokens, both ways),
//      and every derived colour sits on a real token;
//   2. every font cut is static (no fvar) and its PostScript name is unique and equals its filename.
// Usage (from app/):  node scripts/check-theme.ts [path/to/tokens.json]
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { derived, tokens } from '../src/theme/palette.ts';

const here = dirname(fileURLToPath(import.meta.url));
const tokensPath = process.argv[2] ?? join(here, '..', '..', '..', 'kristy-ios', 'Brand', 'tokens.json');
const fontsDir = join(here, '..', 'assets', 'fonts');
const EXPECTED_FONTS = 8;

const failures: string[] = [];
const fail = (msg: string) => failures.push(msg);

// --- Colours ---------------------------------------------------------------------------
// No fallback: a missing brand file fails loudly rather than checking against nothing.
const brand: Record<string, string> = JSON.parse(readFileSync(tokensPath, 'utf8')).tokens;
const brandLight = Object.fromEntries(Object.entries(brand).filter(([k]) => !k.startsWith('dark_')));
const theme: Record<string, string> = tokens;

if (Object.keys(brandLight).length === 0) fail('tokens.json has no light tokens: check would pass vacuously');
for (const [name, hex] of Object.entries(brandLight)) {
  if (!(name in theme)) fail(`theme is missing token ${name}`);
  else if (theme[name].toUpperCase() !== hex.toUpperCase()) fail(`${name}: theme ${theme[name]} != tokens.json ${hex}`);
}
for (const name of Object.keys(theme)) {
  if (name.startsWith('dark_')) fail(`theme carries dark token ${name}`);
  else if (!(name in brandLight)) fail(`theme colour ${name} is not in tokens.json`);
}
for (const [name, d] of Object.entries(derived)) {
  if (!(d.token in brandLight)) fail(`derived ${name} sits on ${d.token}, which is not a token`);
  if (!(d.alpha > 0 && d.alpha <= 1)) fail(`derived ${name} alpha ${d.alpha} out of range`);
}

// --- Fonts -----------------------------------------------------------------------------
function tables(buf: Buffer): Map<string, { offset: number; length: number }> {
  const n = buf.readUInt16BE(4);
  const map = new Map<string, { offset: number; length: number }>();
  for (let i = 0; i < n; i++) {
    const rec = 12 + i * 16;
    map.set(buf.toString('latin1', rec, rec + 4), { offset: buf.readUInt32BE(rec + 8), length: buf.readUInt32BE(rec + 12) });
  }
  return map;
}

function nameRecord(buf: Buffer, nameId: number): string | undefined {
  const t = tables(buf).get('name');
  if (!t) return undefined;
  const count = buf.readUInt16BE(t.offset + 2);
  const strings = t.offset + buf.readUInt16BE(t.offset + 4);
  for (let i = 0; i < count; i++) {
    const r = t.offset + 6 + i * 12;
    const [platform, , , id, length, offset] = [0, 2, 4, 6, 8, 10].map((o) => buf.readUInt16BE(r + o));
    if (id !== nameId) continue;
    const raw = buf.subarray(strings + offset, strings + offset + length);
    if (platform === 3) return Buffer.from(raw).swap16().toString('utf16le');
    if (platform === 1) return raw.toString('latin1');
  }
  return undefined;
}

const fontFiles = readdirSync(fontsDir).filter((f) => f.endsWith('.ttf'));
if (fontFiles.length !== EXPECTED_FONTS) fail(`expected ${EXPECTED_FONTS} font cuts, found ${fontFiles.length}`);
const psNames = new Map<string, string>();
const families = new Map<string, string>();
for (const file of fontFiles) {
  const buf = readFileSync(join(fontsDir, file));
  if (tables(buf).has('fvar')) fail(`${file} still has an fvar table: it is variable, not a static cut`);
  const ps = nameRecord(buf, 6);
  const family = nameRecord(buf, 1);
  if (!ps) { fail(`${file} has no PostScript name`); continue; }
  if (`${ps}.ttf` !== file) fail(`${file}: PostScript name ${ps} does not match filename`);
  if (psNames.has(ps)) fail(`PostScript name ${ps} shared by ${psNames.get(ps)} and ${file}`);
  psNames.set(ps, file);
  if (family && families.has(family)) fail(`family ${family} shared by ${families.get(family)} and ${file}`);
  if (family) families.set(family, file);
}

if (failures.length) {
  console.error(`check-theme FAILED (${failures.length}):\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-theme OK: ${Object.keys(brandLight).length} colours match tokens.json, ${Object.keys(derived).length} derived on tokens; ${psNames.size} static fonts, unique PostScript names: ${[...psNames.keys()].join(', ')}`);
