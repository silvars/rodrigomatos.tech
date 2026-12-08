// Generative AI Leader practice exam. Static, no backend.
{
  // Must match _dev/genai-leader/tools/encode-bank.mjs
  const SALT = 'gl-309::';
  const KEY = 'rodrigomatos.tech/genai-leader';
  const BANK_URL = '../assets/bank.dat';
  const MIX = { 1: 6, 2: 7, 3: 4, 4: 3 };
  const DOMAINS = {
    1: { name: 'Generative AI fundamentals', short: 'Fundamentals', cls: 'cb', color: 'var(--b)' },
    2: { name: 'Google Cloud gen AI solutions', short: 'Google Cloud solutions', cls: 'cg', color: 'var(--g)' },
    3: { name: 'Techniques to improve responses', short: 'Improve responses', cls: 'cy', color: 'var(--y)' },
    4: { name: 'Business strategy & responsible AI', short: 'Strategy & responsible AI', cls: 'cr', color: 'var(--r)' },
  };
  const OFFICIAL = 'https://cloud.google.com/learn/certification/generative-ai-leader';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const app = document.getElementById('app');

  // ---------- helpers ----------
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids) if (c != null) n.append(c);
    return n;
  }
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function shuffle(arr, rand) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  async function sha(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 20);
  }
  function decode(b64) {
    const bin = atob(b64.trim());
    const key = new TextEncoder().encode(KEY);
    const out = new Uint8Array(bin.length);
    for (let n = 0; n < bin.length; n++) out[n] = bin.charCodeAt(n) ^ key[n % key.length] ^ (n * 31 & 255);
    return JSON.parse(new TextDecoder().decode(out));
  }
  const icon = (path) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = path; return s; };

  // ---------- state ----------
  let bank = [];
  let exam = [];
  let idx = 0;
  let answers = [];
  const params = new URLSearchParams(location.search);
  const seedParam = params.get('seed');

  function pick(rand) {
    const p = window.GLProgress.load();
    const seen = new Set(p.seen);
    let chosen = [];
    const exhausted = new Set();
    for (const d of [1, 2, 3, 4]) {
      const pool = bank.filter(q => q.d === d);
      const fresh = shuffle(pool.filter(q => !seen.has(q.i)), rand);
      let take = fresh.slice(0, MIX[d]);
      if (take.length < MIX[d]) { // domain exhausted: start a new cycle for it
        exhausted.add(d);
        const ids = new Set(take.map(q => q.i));
        take = take.concat(shuffle(pool.filter(q => !ids.has(q.i)), rand).slice(0, MIX[d] - take.length));
      }
      chosen = chosen.concat(take);
    }
    if (exhausted.size) {
      const domainOf = new Map(bank.map(q => [q.i, q.d]));
      window.GLProgress.setSeen(p.seen.filter(id => !exhausted.has(domainOf.get(id))));
    }
    return shuffle(chosen, rand).map(q => ({ ...q, opts: shuffle(q.o.map((o, k) => ({ text: o[0], fb: o[1], letter: o[2], k })), rand) }));
  }

  // ---------- screens ----------
  function intro() {
    const s = window.GLProgress.status();
    app.replaceChildren(
      el('p', { class: 'brand' }, el('span', { class: 'dots' }, el('i'), el('i'), el('i'), el('i')), 'Practice exam'),
      el('h1', { text: 'Generative AI Leader practice exam' }),
      el('p', { class: 'lede', text: '20 questions, weighted like the real exam. After each answer you see why it works, or why your choice does not fit, without giving the answer away.' }),
      el('div', { class: 'mix' }, ...[1, 2, 3, 4].map(d => el('div', { class: DOMAINS[d].cls }, el('b', { text: String(MIX[d]) }), DOMAINS[d].short))),
      el('ul', { class: 'intro-list' },
        el('li', null, el('span', { class: 'ic cb' }, icon('<path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/>')), 'No timer. Take your time and read each scenario carefully.'),
        el('li', null, el('span', { class: 'ic cg' }, icon('<path d="M4 12h16M12 4v16"/>')), 'Questions and options are shuffled every time.'),
        el('li', null, el('span', { class: 'ic cy' }, icon('<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>')), `Complete ${s.required} practice exams with an average of ${s.target}% to unlock the official sample questions.`)
      ),
      s.runs ? el('p', { class: 'sub', text: `Your progress: ${Math.min(s.recent, s.required)} of ${s.required} recent exams, average ${s.avg}%.` }) : null,
      el('div', { class: 'actions' }, el('button', { class: 'btn', type: 'button', id: 'start', onclick: start, text: 'Start practice exam' }), el('a', { class: 'btn ghost', href: '../guia/', text: 'Review the study guide first' }))
    );
    document.getElementById('start').focus();
  }

  function start() {
    const seed = seedParam ? Number(seedParam) : Math.floor(Math.random() * 2 ** 31);
    exam = pick(rng(seed));
    idx = 0; answers = [];
    question();
  }

  function question() {
    const q = exam[idx];
    const D = DOMAINS[q.d];
    const fbBox = el('div', { id: 'feedback' });
    const nextBox = el('div', { class: 'next' });
    const opts = q.opts.map((o, i) => el('button', { class: 'opt', type: 'button', 'data-i': i, onclick: () => choose(i) }, el('span', { class: 'l', text: LETTERS[i] }), el('span', { text: o.text })));
    app.replaceChildren(
      el('div', { class: 'bar' }, el('span', { text: `Question ${idx + 1} of ${exam.length}` }), el('span', { class: 'tag', text: `Domain ${q.d} · ${q.t}` })),
      el('div', { class: 'track', 'aria-hidden': 'true' }, el('i', { style: `width:${(idx) / exam.length * 100}%` })),
      el('p', { class: 'qtext', id: 'qtext', tabindex: '-1', text: q.q }),
      el('div', { class: 'opts', role: 'group', 'aria-labelledby': 'qtext' }, ...opts),
      fbBox, nextBox
    );
    document.getElementById('qtext').focus({ preventScroll: true });
    window.scrollTo({ top: 0 });

    async function choose(i) {
      if (answers[idx]) return;
      const o = q.opts[i];
      const ok = (await sha(`${SALT}${q.i}:${o.letter}`)) === q.h;
      answers[idx] = { ok, i };
      opts.forEach((b, k) => { b.disabled = true; if (k === i) b.classList.add(ok ? 'ok' : 'bad'); else b.classList.add('dim'); });
      fbBox.replaceChildren(el('div', { class: 'fb ' + (ok ? 'ok' : 'bad') },
        el('h3', { text: ok ? 'Correct' : 'Not quite' }),
        el('p', { text: o.fb }),
        ok ? null : el('p', { class: 'sub' }, 'Review: ', el('a', { href: `../guia/#d${q.d}`, target: '_blank', rel: 'noopener', text: `Domain ${q.d} in the study guide` }), ' (in Portuguese).')
      ));
      const last = idx === exam.length - 1;
      const nb = el('button', { class: 'btn', type: 'button', id: 'next', text: last ? 'See my results' : 'Next question →', onclick: () => { if (last) results(); else { idx++; question(); } } });
      nextBox.replaceChildren(nb);
      nb.focus({ preventScroll: true });
    }
  }

  function band(pct) {
    if (pct >= 80) return { label: 'Ready for the exam', text: 'Strong result. Confirm it with a couple more practice exams and the official sample questions.', color: 'var(--g)' };
    if (pct >= 65) return { label: 'Almost there', text: 'You know the core. Review the domains below, then try again.', color: 'var(--y)' };
    return { label: 'Keep studying', text: 'Go back to the official courses and the study guide for the weaker domains, then retry.', color: 'var(--r)' };
  }

  function ring(pct, color) {
    const r = 52, c = 2 * Math.PI * r;
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 130 130'); s.setAttribute('class', 'ring'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', `Score ${pct}%`);
    s.innerHTML = `<circle cx="65" cy="65" r="${r}" fill="none" stroke="var(--soft)" stroke-width="14"/><circle cx="65" cy="65" r="${r}" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c * pct / 100} ${c}" transform="rotate(-90 65 65)"/><text x="65" y="74" text-anchor="middle" font-size="28" font-weight="700" fill="var(--ink)" font-family="inherit">${pct}%</text>`;
    return s;
  }

  function results() {
    const correct = answers.filter(a => a.ok).length;
    const pct = Math.round(correct / exam.length * 100);
    const byDomain = {};
    for (const d of [1, 2, 3, 4]) byDomain[d] = [0, 0];
    exam.forEach((q, k) => { byDomain[q.d][1]++; if (answers[k].ok) byDomain[q.d][0]++; });
    const st = window.GLProgress.addRun({ date: new Date().toISOString(), pct, correct, total: exam.length, byDomain }, exam.map(q => q.i));
    const b = band(pct);
    const missed = exam.map((q, k) => ({ q, a: answers[k] })).filter(x => !x.a.ok);

    const rows = [1, 2, 3, 4].map(d => {
      const [c, t] = byDomain[d]; const p = t ? Math.round(c / t * 100) : 0;
      return el('div', { class: 'row' },
        el('span', null, el('b', { text: `${d} · ` }), DOMAINS[d].short),
        el('span', { class: 't' }, el('i', { style: `width:${p}%;background:${DOMAINS[d].color}` })),
        el('span', { class: 'v', text: `${c}/${t}` }));
    });

    const unlockBox = st.unlocked
      ? el('div', { class: 'card unlock' }, el('span', { class: 'ic cg' }, icon('<path d="M5 12l5 5 9-10"/>')), el('div', null, el('h3', { text: 'Official sample questions unlocked' }), el('p', { class: 'sub', text: `Average of ${st.avg}% over your last ${st.required} exams.` }), el('a', { class: 'btn', href: OFFICIAL, target: '_blank', rel: 'noopener', text: 'Open the official sample questions ↗' })))
      : el('div', { class: 'card unlock' }, el('span', { class: 'ic cy' }, icon('<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>')), el('div', null, el('h3', { text: 'Final step: official sample questions' }), el('p', { class: 'sub', text: `${Math.min(st.recent, st.required)} of ${st.required} recent exams done · average ${st.avg}% · target ${st.target}%.` })));

    app.replaceChildren(
      el('p', { class: 'brand' }, el('span', { class: 'dots' }, el('i'), el('i'), el('i'), el('i')), 'Your result'),
      el('div', { class: 'score' }, ring(pct, b.color), el('div', null, el('p', { class: 'band', text: b.label }), el('p', { text: `${correct} of ${exam.length} correct.` }), el('p', { class: 'sub', text: b.text }))),
      el('h2', { style: 'margin-top:30px', text: 'By domain' }),
      el('div', { class: 'rows' }, ...rows),
      el('div', { style: 'margin-top:26px' }, unlockBox),
      missed.length ? el('h2', { style: 'margin-top:30px', text: `To review (${missed.length})` }) : null,
      missed.length ? el('p', { class: 'sub', text: 'The right answers stay hidden on purpose: revisit the topic in the guide and try again in a new practice exam.' }) : null,
      missed.length ? el('div', { class: 'miss' }, ...missed.map(({ q, a }) => el('div', { class: 'card' },
        el('span', { class: 'tag', text: `Domain ${q.d} · ${q.t}` }),
        el('p', { class: 'q', text: q.q }),
        el('p', { class: 'y' }, el('b', { text: 'Your answer: ' }), q.opts[a.i].text),
        el('p', { class: 'y' }, el('b', { text: 'Why not: ' }), q.opts[a.i].fb, ' ', el('a', { href: `../guia/#d${q.d}`, target: '_blank', rel: 'noopener', text: 'Review in the guide' }))))) : null,
      el('div', { class: 'actions' }, el('button', { class: 'btn', type: 'button', id: 'again', onclick: start, text: 'New practice exam' }), el('a', { class: 'btn ghost', href: '../', text: 'Back to the study hub' }))
    );
    window.scrollTo({ top: 0 });
  }

  function fail() {
    app.replaceChildren(el('div', { class: 'err' }, el('h3', { text: 'Could not load the questions' }), el('p', { text: 'Check your connection and try again.' }), el('button', { class: 'btn', type: 'button', onclick: load, text: 'Try again' })));
  }

  document.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input,textarea')) return;
    const k = e.key.toUpperCase();
    const n = ['1', '2', '3', '4'].indexOf(k) >= 0 ? Number(k) - 1 : LETTERS.indexOf(k);
    if (n >= 0) { const b = app.querySelector(`.opt[data-i="${n}"]:not([disabled])`); if (b) { b.click(); e.preventDefault(); } }
  });

  async function load() {
    try {
      if (!(window.crypto && crypto.subtle)) throw new Error('crypto');
      const r = await fetch(BANK_URL, { cache: 'no-cache' });
      if (!r.ok) throw new Error('http ' + r.status);
      bank = decode(await r.text());
      if (!Array.isArray(bank) || bank.length < 20) throw new Error('bank');
      if (params.has('autostart')) start(); else intro();
    } catch (e) { fail(); }
  }
  load();
}
