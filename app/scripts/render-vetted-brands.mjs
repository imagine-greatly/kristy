// Render check: vetted_brands on the web export shows name, why and the note only; a home card
// shows no block. Cards are route-fulfilled fixtures; nothing reaches the live server.
// Usage: npx expo export --platform web --output-dir <dir>; then
//   PW_REQUIRE=<global node_modules>/playwright/package.json node scripts/render-vetted-brands.mjs <dir> <shots dir>
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(process.env.PW_REQUIRE);
const { chromium } = require('playwright');
const [root, out] = process.argv.slice(2);
const types = { '.js': 'text/javascript', '.html': 'text/html', '.ttf': 'font/ttf', '.png': 'image/png', '.css': 'text/css' };
const server = createServer(async (req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  try {
    const file = resolve(root, '.' + p);
    if (!file.startsWith(resolve(root) + sep)) throw new Error('outside root');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(200, { 'content-type': 'text/html' }).end(await readFile(join(root, 'index.html')));
  }
}).listen(8082, 'localhost');

const card = (slug, kind) => ({
  slug, kind, section: 'eggs_dairy', eyebrow: 'Fixture eyebrow', headline: 'Fixture headline.', tier: 'established',
  tier_note: 'Fixture tier sentence for the test card.', do: 'Fixture do line.',
  why: 'Fixture why.', look_for: ['Fixture check'],
  vetted_brands: [
    { name: 'Alpha Dairy', why: 'Alpha why line.', source: 'SRC-LEAK-1', owner: 'OWNER-LEAK-1', stores: ['STORE-LEAK-1'] },
    { name: 'Beta Farm', why: 'Beta why line.', owner: 'OWNER-LEAK-2' },
  ],
});
const fixtures = { fixture_brands: card('fixture_brands', 'shelf'), fixture_home: card('fixture_home', 'home') };

const b = await chromium.launch({ channel: 'chrome', args: ['--disable-web-security'] });
const page = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await page.route('**/api/counter/cards/fixture_*', (r) => r.fulfill({ json: fixtures[r.request().url().split('/').pop()] }));
const check = (cond, msg) => { if (!cond) { console.log('FAIL', msg); process.exitCode = 1; } else console.log('ok  ', msg); };

await page.goto('http://localhost:8082/counter/card/fixture_brands');
await page.getByTestId('card.brands').waitFor({ timeout: 20000 });
check((await page.getByTestId('card.brand').count()) === 2, 'exactly 2 brand rows');
const t = await page.locator('body').innerText();
for (const s of ['Alpha Dairy', 'Alpha why line.', 'Beta Farm', 'Beta why line.', 'These are examples, not the only list.']) check(t.includes(s), `renders "${s}"`);
for (const s of ['SRC-LEAK-1', 'OWNER-LEAK-1', 'OWNER-LEAK-2', 'STORE-LEAK-1']) check(!t.includes(s), `does not render ${s}`);
check(t.indexOf('Beta why line.') < t.indexOf('Why'), 'brands sit above the Why disclosure (What to look for)');
await page.screenshot({ path: join(out, 'web-07-vetted-brands.png'), fullPage: true });

await page.goto('http://localhost:8082/counter/card/fixture_home');
await page.getByTestId('card.headline').waitFor({ timeout: 20000 });
check((await page.getByTestId('card.brands').count()) === 0, 'home card renders no brands block');
await b.close();
server.close();
