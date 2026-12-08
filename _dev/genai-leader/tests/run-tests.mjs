// Testes do hub Generative AI Leader (Playwright, sem test runner).
// Uso: BANK_SOURCE=/caminho/bank_source.json node _dev/genai-leader/tests/run-tests.mjs
// Sobe um servidor local na raiz do repositório e roda os casos do PLANO_DE_TESTES.md.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const BASE = 'http://127.0.0.1:8765';
const HUB = `${BASE}/certification/ai/google-genai-leader`;
const SHOTS = process.env.SHOTS || '/tmp/genai-leader-shots';
const SALT = 'gl-309::', KEY = 'rodrigomatos.tech/genai-leader';
mkdirSync(SHOTS, { recursive: true });
const { chromium } = createRequire(import.meta.url)('playwright');

const source = JSON.parse(readFileSync(process.env.BANK_SOURCE, 'utf8')).questions.filter(q => q.tier === 'core_pool');
const byText = new Map(source.map(q => [q.question, q]));
const results = [];
const check = (id, ok, info = '') => { results.push({ id, ok, info }); console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${info}`); };

// ---------- banco ----------
const raw = readFileSync(path.join(ROOT, 'certification/ai/google-genai-leader/assets/bank.dat'), 'utf8');
const bin = Buffer.from(raw, 'base64'); const key = Buffer.from(KEY);
const dec = Buffer.alloc(bin.length); for (let n = 0; n < bin.length; n++) dec[n] = bin[n] ^ key[n % key.length] ^ (n * 31 & 255);
const bank = JSON.parse(dec.toString('utf8'));
const dc = [1, 2, 3, 4].map(d => bank.filter(q => q.d === d).length);
check('G1', bank.length === 126 && dc.join() === [1, 2, 3, 4].map(d => source.filter(q => Number(q.domain) === d).length).join(), `126 questões, domínios ${dc.join('/')}`);
const h = (id, l) => createHash('sha256').update(`${SALT}${id}:${l}`).digest('hex').slice(0, 20);
let g2 = true;
for (const q of bank) { const s = source.find(x => x.id === q.i); for (const L of 'ABCD') if ((h(q.i, L) === q.h) !== (L === s.correct)) g2 = false; }
check('G2', g2, 'hash aceita só a correta');
check('G3', !raw.includes('correct') && !raw.includes(source[0].question.slice(0, 25)) && !/[ ]{2}|\bthe\b/.test(raw), 'bank.dat sem texto legível');

// ---------- servidor ----------
const srv = spawn('python3', ['-m', 'http.server', '8765', '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 1200));
const browser = await chromium.launch();

async function answerExam(page, decide) {
  // decide(k, q) -> true para responder certo, false para errado
  const seen = [];
  for (let k = 0; k < 20; k++) {
    await page.waitForSelector('#qtext');
    const text = await page.textContent('#qtext');
    const tag = await page.textContent('.bar .tag');
    const q = byText.get(text);
    const correctText = q.options[q.correct];
    const opts = await page.$$eval('.opt', bs => bs.map(b => b.querySelector('span:last-child').textContent));
    const want = decide(k, q);
    const i = want ? opts.indexOf(correctText) : opts.findIndex(t => t !== correctText);
    await page.click(`.opt[data-i="${i}"]`);
    await page.waitForSelector('.fb');
    const fbTitle = await page.textContent('.fb h3');
    const okCount = await page.$$eval('.opt.ok', x => x.length);
    seen.push({ id: q.id, d: Number(tag.match(/Domain (\d)/)[1]), want, fbTitle, okCount, opts });
    await page.click('#next');
  }
  await page.waitForSelector('.band');
  return seen;
}

// F1–F5: um simulado com padrão conhecido
{
  const ctx = await browser.newContext(); const page = await ctx.newPage();
  await page.goto(`${HUB}/simulado/?seed=1&autostart`);
  const run = await answerExam(page, k => k < 16);
  const counts = [1, 2, 3, 4].map(d => run.filter(x => x.d === d).length).join('/');
  check('F1', counts === '6/7/4/3' && new Set(run.map(x => x.id)).size === 20, `domínios ${counts}`);
  check('F3', run.filter(x => x.want).every(x => x.fbTitle === 'Correct'), 'acerto mostra Correct');
  check('F4', run.filter(x => !x.want).every(x => x.fbTitle === 'Not quite' && x.okCount === 0), 'erro não revela a correta');
  const band = await page.textContent('.band'); const ring = await page.getAttribute('.ring', 'aria-label');
  check('F5', band === 'Ready for the exam' && ring === 'Score 80%', `${ring} · ${band}`);
  await page.screenshot({ path: `${SHOTS}/result-desktop.png`, fullPage: true });
  // F2: outra semente muda a ordem
  const p2 = await ctx.newPage(); await p2.goto(`${HUB}/simulado/?seed=99&autostart`); await p2.waitForSelector('#qtext');
  const first2 = await p2.textContent('#qtext');
  check('F2', first2 !== source.find(x => x.id === run[0].id).question, 'sementes diferentes mudam a ordem');
  await ctx.close();
}

// F6–F7: três simulados, sem repetição, e desbloqueio
{
  const ctx = await browser.newContext(); const page = await ctx.newPage();
  const all = [];
  for (const seed of [11, 12, 13]) { await page.goto(`${HUB}/simulado/?seed=${seed}&autostart`); all.push(...(await answerExam(page, () => true)).map(x => x.id)); }
  check('F6', new Set(all).size === 60, `${new Set(all).size} questões distintas em 60`);
  await page.goto(`${HUB}/`); await page.waitForSelector('#final-card');
  const locked = await page.$eval('#final-card', n => n.classList.contains('locked'));
  const link = await page.$('#final-actions a.btn');
  check('F7', !locked && !!link, 'teste final liberado após 3 simulados com 100%');
  await ctx.close();
}
{ // F7b: ainda bloqueado com média baixa
  const ctx = await browser.newContext(); const page = await ctx.newPage();
  for (const seed of [21, 22, 23]) { await page.goto(`${HUB}/simulado/?seed=${seed}&autostart`); await answerExam(page, k => k < 10); }
  await page.goto(`${HUB}/`); await page.waitForSelector('#final-card');
  check('F7b', await page.$eval('#final-card', n => n.classList.contains('locked')), 'continua bloqueado com média 50%');
  await ctx.close();
}

// F8, F9
{
  const ctx = await browser.newContext(); const page = await ctx.newPage();
  await page.goto(`${BASE}/genai-leader/`); await page.waitForURL(/google-genai-leader\/$/);
  check('F8', page.url().endsWith('/certification/ai/google-genai-leader/'), page.url());
  await page.goto(`${HUB}/guia/`);
  const secs = await page.$$eval('section.dom', s => s.map(x => x.id).join());
  const pdf = await page.request.get(`${HUB}/guia/Gen_AI_Leader_guia_complementar.pdf`);
  check('F9', secs === 'd1,d2,d3,d4' && pdf.status() === 200, `seções ${secs}, PDF ${pdf.status()}`);
  await ctx.close();
}

// E1: localStorage bloqueado
{
  const ctx = await browser.newContext(); await ctx.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); });
  const page = await ctx.newPage(); await page.goto(`${HUB}/simulado/?seed=5&autostart`);
  let ok = true; try { await answerExam(page, () => true); } catch (e) { ok = false; }
  await page.goto(`${HUB}/`); const hubOk = await page.$('#trail') !== null;
  check('E1', ok && hubOk, 'funciona sem localStorage');
  await ctx.close();
}
// E2: banco indisponível
{
  const ctx = await browser.newContext(); const page = await ctx.newPage();
  await page.route('**/bank.dat', r => r.abort());
  await page.goto(`${HUB}/simulado/`); await page.waitForSelector('.err');
  check('E2', (await page.textContent('.err h3')) === 'Could not load the questions', 'mensagem de erro com tentar de novo');
  await ctx.close();
}
// E3: domínio esgotado (126 questões; 7 simulados forçam reuso no domínio 4 com 21 questões)
{
  const ctx = await browser.newContext(); const page = await ctx.newPage(); let ok = true;
  try { for (let s = 31; s < 39; s++) { await page.goto(`${HUB}/simulado/?seed=${s}&autostart`); const r = await answerExam(page, () => true); if (new Set(r.map(x => x.id)).size !== 20) ok = false; } } catch (e) { ok = false; }
  check('E3', ok, '8 simulados seguidos sem quebrar e sem repetir dentro do simulado');
  await ctx.close();
}

// L1, L2: layout
for (const [name, vp] of [['mobile', { width: 390, height: 844 }], ['desktop', { width: 1280, height: 900 }]]) {
  const ctx = await browser.newContext({ viewport: vp }); const page = await ctx.newPage(); let ok = true; const info = [];
  for (const [label, url] of [['hub', `${HUB}/`], ['guia', `${HUB}/guia/`], ['simulado', `${HUB}/simulado/?seed=3&autostart`]]) {
    await page.goto(url); await page.waitForLoadState('networkidle'); await page.evaluate(() => document.fonts.ready);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > vp.width) { ok = false; info.push(`${label}:${sw}`); }
    await page.screenshot({ path: `${SHOTS}/${label}-${name}.png`, fullPage: label !== 'simulado' });
  }
  await page.goto(`${HUB}/simulado/?seed=4&autostart`); await answerExam(page, k => k % 3 !== 0);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth); if (sw > vp.width) { ok = false; info.push(`resultado:${sw}`); }
  await page.screenshot({ path: `${SHOTS}/result-${name}.png`, fullPage: true });
  check(name === 'mobile' ? 'L1' : 'L2', ok, info.join(' ') || 'sem rolagem lateral');
  await ctx.close();
}

await browser.close(); srv.kill();
const failed = results.filter(r => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passaram`);
process.exit(failed.length ? 1 : 0);
