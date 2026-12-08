// Gera o banco codificado usado pelo simulado.
// Uso: node encode-bank.mjs <bank_source.json> <saida bank.dat>
// O arquivo de origem (legível) NÃO deve ser versionado no repositório público.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('uso: node encode-bank.mjs <bank_source.json> <bank.dat>'); process.exit(1); }

// Precisam ser iguais aos de certification/ai/google-genai-leader/assets/quiz.js
const SALT = 'gl-309::';
const KEY = 'rodrigomatos.tech/genai-leader';

const hash = (id, letter) => createHash('sha256').update(`${SALT}${id}:${letter}`).digest('hex').slice(0, 20);

const bank = JSON.parse(readFileSync(src, 'utf8'));
const qs = bank.questions.filter(q => q.tier === 'core_pool');

const items = qs.map(q => ({
  i: q.id,
  d: Number(q.domain),
  t: q.topic,
  q: q.question,
  // Cada alternativa leva um texto de retorno: a explicação, se for a correta, ou o motivo de não servir.
  o: Object.entries(q.options).map(([k, text]) => [text, k === q.correct ? q.explanation : q.feedback[k], k]),
  h: hash(q.id, q.correct),
}));

// "h" é o hash da letra correta; o cliente calcula o hash da letra escolhida e compara.
const json = Buffer.from(JSON.stringify(items), 'utf8');
const key = Buffer.from(KEY, 'utf8');
const x = Buffer.alloc(json.length);
for (let n = 0; n < json.length; n++) x[n] = json[n] ^ key[n % key.length] ^ (n * 31 & 255);
writeFileSync(out, x.toString('base64'));
console.log(`ok: ${items.length} questões → ${out}`);
