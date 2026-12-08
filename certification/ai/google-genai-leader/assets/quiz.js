// Generative AI Leader practice exam. Static, no backend.
{
  // Must match _dev/genai-leader/tools/encode-bank.mjs
  const SALT = 'gl-309::';
  const KEY = 'rodrigomatos.tech/genai-leader';
  const BANK_URL = '../assets/bank.dat';
  const MIX = { 1: 6, 2: 7, 3: 4, 4: 3 };
  // Domain metadata: css class/color are fixed, short labels are localized below.
  const DOMAINS = {
    1: { cls: 'cb', color: 'var(--b)' },
    2: { cls: 'cg', color: 'var(--g)' },
    3: { cls: 'cy', color: 'var(--y)' },
    4: { cls: 'cr', color: 'var(--r)' },
  };
  const DOMAIN_SHORT = {
    pt: { 1: 'Fundamentos', 2: 'Soluções do Google Cloud', 3: 'Melhorar respostas', 4: 'Estratégia e IA responsável' },
    en: { 1: 'Fundamentals', 2: 'Google Cloud solutions', 3: 'Improve responses', 4: 'Strategy & responsible AI' },
  };
  // Chrome strings around the quiz. The questions, options and feedback themselves
  // always stay in English (they come from the question bank, see langNote below).
  const T = {
    pt: {
      brand: 'Simulado',
      h1: 'Simulado: Generative AI Leader',
      lede: '20 questões, com o mesmo peso do exame real. Depois de cada resposta você vê por que ela funciona, ou por que sua escolha não se encaixa, sem entregar a resposta certa.',
      langNote: 'As perguntas e alternativas do simulado são em inglês, como na prova oficial.',
      noTimer: 'Sem cronômetro. Vá no seu ritmo e leia cada cenário com calma.',
      shuffled: 'As perguntas e alternativas embaralham a cada tentativa.',
      toUnlock: (req, target) => `Complete ${req} simulados com média de ${target}% para liberar as questões oficiais de exemplo.`,
      yourProgress: (done, req, avg) => `Seu progresso: ${done} de ${req} simulados recentes, média ${avg}%.`,
      start: 'Começar simulado',
      reviewGuideFirst: 'Revisar o guia de estudo antes',
      question: (n, total) => `Pergunta ${n} de ${total}`,
      domain: (d) => `Domínio ${d}`,
      correct: 'Correto',
      notQuite: 'Quase lá',
      reviewPrefix: 'Revisar: ',
      reviewLink: (d) => `Domínio ${d} no guia de estudo`,
      next: 'Próxima pergunta →',
      seeResults: 'Ver meu resultado',
      bandReady: { label: 'Pronto para a prova', text: 'Resultado forte. Confirme com mais alguns simulados e as questões oficiais de exemplo.' },
      bandAlmost: { label: 'Quase lá', text: 'Você domina o essencial. Revise os domínios abaixo e tente de novo.' },
      bandStudy: { label: 'Continue estudando', text: 'Volte aos cursos oficiais e ao guia de estudo nos domínios mais fracos, depois tente de novo.' },
      score: (pct) => `Pontuação ${pct}%`,
      yourResult: 'Seu resultado',
      correctCount: (c, tt) => `${c} de ${tt} corretas.`,
      byDomain: 'Por domínio',
      unlockedTitle: 'Questões oficiais de exemplo liberadas',
      unlockedSub: (avg, req) => `Média de ${avg}% nos últimos ${req} simulados.`,
      openOfficial: 'Abrir as questões oficiais de exemplo ↗',
      lockedTitle: 'Última etapa: questões oficiais de exemplo',
      lockedSub: (done, req, avg, target) => `${done} de ${req} simulados recentes feitos · média ${avg}% · meta ${target}%.`,
      toReview: (n) => `Para revisar (${n})`,
      toReviewSub: 'As respostas certas ficam escondidas de propósito: revise o tema no guia e tente de novo em um novo simulado.',
      yourAnswer: 'Sua resposta: ',
      whyNot: 'Por que não: ',
      reviewInGuide: 'Revisar no guia',
      newExam: 'Novo simulado',
      backToHub: 'Voltar ao hub de estudo',
      failTitle: 'Não foi possível carregar as perguntas',
      failBody: 'Verifique sua conexão e tente de novo.',
      tryAgain: 'Tentar de novo',
    },
    en: {
      brand: 'Practice exam',
      h1: 'Generative AI Leader practice exam',
      lede: '20 questions, weighted like the real exam. After each answer you see why it works, or why your choice does not fit, without giving the answer away.',
      langNote: 'The practice exam questions and answer choices are in English, just like the real exam.',
      noTimer: 'No timer. Take your time and read each scenario carefully.',
      shuffled: 'Questions and options are shuffled every time.',
      toUnlock: (req, target) => `Complete ${req} practice exams with an average of ${target}% to unlock the official sample questions.`,
      yourProgress: (done, req, avg) => `Your progress: ${done} of ${req} recent exams, average ${avg}%.`,
      start: 'Start practice exam',
      reviewGuideFirst: 'Review the study guide first',
      question: (n, total) => `Question ${n} of ${total}`,
      domain: (d) => `Domain ${d}`,
      correct: 'Correct',
      notQuite: 'Not quite',
      reviewPrefix: 'Review: ',
      reviewLink: (d) => `Domain ${d} in the study guide`,
      next: 'Next question →',
      seeResults: 'See my results',
      bandReady: { label: 'Ready for the exam', text: 'Strong result. Confirm it with a couple more practice exams and the official sample questions.' },
      bandAlmost: { label: 'Almost there', text: 'You know the core. Review the domains below, then try again.' },
      bandStudy: { label: 'Keep studying', text: 'Go back to the official courses and the study guide for the weaker domains, then retry.' },
      score: (pct) => `Score ${pct}%`,
      yourResult: 'Your result',
      correctCount: (c, tt) => `${c} of ${tt} correct.`,
      byDomain: 'By domain',
      unlockedTitle: 'Official sample questions unlocked',
      unlockedSub: (avg, req) => `Average of ${avg}% over your last ${req} exams.`,
      openOfficial: 'Open the official sample questions ↗',
      lockedTitle: 'Final step: official sample questions',
      lockedSub: (done, req, avg, target) => `${done} of ${req} recent exams done · average ${avg}% · target ${target}%.`,
      toReview: (n) => `To review (${n})`,
      toReviewSub: 'The right answers stay hidden on purpose: revisit the topic in the guide and try again in a new practice exam.',
      yourAnswer: 'Your answer: ',
      whyNot: 'Why not: ',
      reviewInGuide: 'Review in the guide',
      newExam: 'New practice exam',
      backToHub: 'Back to the study hub',
      failTitle: 'Could not load the questions',
      failBody: 'Check your connection and try again.',
      tryAgain: 'Try again',
    },
  };
  function lang() { return window.GLLang === 'en' ? 'en' : 'pt'; }
  function t() { return T[lang()]; }
  function domainShort(d) { return DOMAIN_SHORT[lang()][d]; }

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
  // replaceChildren() stringifies non-Node args (so a plain `null` becomes the
  // text "null"); filter those out first for conditional optional children.
  function render(node, ...kids) { node.replaceChildren(...kids.filter(k => k != null)); }

  // ---------- state ----------
  let bank = [];
  let exam = [];
  let idx = 0;
  let answers = [];
  const params = new URLSearchParams(location.search);
  const seedParam = params.get('seed');
  // Tracks the currently visible screen so it can re-render in place when the
  // PT/EN toggle changes, without losing exam progress.
  let currentRender = null;
  function show(fn) { currentRender = fn; fn(); }
  document.addEventListener('gl-lang-change', () => { if (currentRender) currentRender(); });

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
    render(app,
      el('p', { class: 'brand' }, el('span', { class: 'dots' }, el('i'), el('i'), el('i'), el('i')), t().brand),
      el('h1', { text: t().h1 }),
      el('p', { class: 'lede', text: t().lede }),
      el('p', { class: 'sub tag', style: 'display:inline-block;margin-bottom:18px', text: t().langNote }),
      el('div', { class: 'mix' }, ...[1, 2, 3, 4].map(d => el('div', { class: DOMAINS[d].cls }, el('b', { text: String(MIX[d]) }), domainShort(d)))),
      el('ul', { class: 'intro-list' },
        el('li', null, el('span', { class: 'ic cb' }, icon('<path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/>')), t().noTimer),
        el('li', null, el('span', { class: 'ic cg' }, icon('<path d="M4 12h16M12 4v16"/>')), t().shuffled),
        el('li', null, el('span', { class: 'ic cy' }, icon('<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>')), t().toUnlock(s.required, s.target))
      ),
      s.runs ? el('p', { class: 'sub', text: t().yourProgress(Math.min(s.recent, s.required), s.required, s.avg) }) : null,
      el('div', { class: 'actions' }, el('button', { class: 'btn', type: 'button', id: 'start', onclick: start, text: t().start }), el('a', { class: 'btn ghost', href: '../guia/', text: t().reviewGuideFirst }))
    );
    document.getElementById('start').focus();
  }

  function start() {
    const seed = seedParam ? Number(seedParam) : Math.floor(Math.random() * 2 ** 31);
    exam = pick(rng(seed));
    idx = 0; answers = [];
    show(question);
  }

  function question() {
    const q = exam[idx];
    const fbBox = el('div', { id: 'feedback' });
    const nextBox = el('div', { class: 'next' });
    const opts = q.opts.map((o, i) => el('button', { class: 'opt', type: 'button', 'data-i': i, onclick: () => choose(i) }, el('span', { class: 'l', text: LETTERS[i] }), el('span', { text: o.text })));
    render(app,
      el('div', { class: 'bar' }, el('span', { text: t().question(idx + 1, exam.length) }), el('span', { class: 'tag', text: `${t().domain(q.d)} · ${q.t}` })),
      el('div', { class: 'track', 'aria-hidden': 'true' }, el('i', { style: `width:${(idx) / exam.length * 100}%` })),
      el('p', { class: 'qtext', id: 'qtext', tabindex: '-1', text: q.q }),
      el('div', { class: 'opts', role: 'group', 'aria-labelledby': 'qtext' }, ...opts),
      fbBox, nextBox
    );
    document.getElementById('qtext').focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
    // Re-answer immediately if this question was already answered before a
    // language switch re-rendered the screen.
    if (answers[idx]) choose(answers[idx].i, true);

    async function choose(i, silent) {
      if (!silent && answers[idx]) return;
      const o = q.opts[i];
      const ok = silent ? answers[idx].ok : (await sha(`${SALT}${q.i}:${o.letter}`)) === q.h;
      answers[idx] = { ok, i };
      opts.forEach((b, k) => { b.disabled = true; if (k === i) b.classList.add(ok ? 'ok' : 'bad'); else b.classList.add('dim'); });
      fbBox.replaceChildren(el('div', { class: 'fb ' + (ok ? 'ok' : 'bad') },
        el('h3', { text: ok ? t().correct : t().notQuite }),
        el('p', { text: o.fb }),
        ok ? null : el('p', { class: 'sub' }, t().reviewPrefix, el('a', { href: `../guia/#d${q.d}`, target: '_blank', rel: 'noopener', text: t().reviewLink(q.d) }), '.')
      ));
      const last = idx === exam.length - 1;
      const nb = el('button', { class: 'btn', type: 'button', id: 'next', text: last ? t().seeResults : t().next, onclick: () => { if (last) show(results); else { idx++; show(question); } } });
      nextBox.replaceChildren(nb);
      if (!silent) nb.focus({ preventScroll: true });
    }
  }

  function band(pct) {
    if (pct >= 80) return { ...t().bandReady, color: 'var(--g)' };
    if (pct >= 65) return { ...t().bandAlmost, color: 'var(--y)' };
    return { ...t().bandStudy, color: 'var(--r)' };
  }

  function ring(pct, color) {
    const r = 52, c = 2 * Math.PI * r;
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 130 130'); s.setAttribute('class', 'ring'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', t().score(pct));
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
      const [c, dtotal] = byDomain[d]; const p = dtotal ? Math.round(c / dtotal * 100) : 0;
      return el('div', { class: 'row' },
        el('span', null, el('b', { text: `${d} · ` }), domainShort(d)),
        el('span', { class: 't' }, el('i', { style: `width:${p}%;background:${DOMAINS[d].color}` })),
        el('span', { class: 'v', text: `${c}/${dtotal}` }));
    });

    const unlockBox = st.unlocked
      ? el('div', { class: 'card unlock' }, el('span', { class: 'ic cg' }, icon('<path d="M5 12l5 5 9-10"/>')), el('div', null, el('h3', { text: t().unlockedTitle }), el('p', { class: 'sub', text: t().unlockedSub(st.avg, st.required) }), el('a', { class: 'btn', href: OFFICIAL, target: '_blank', rel: 'noopener', text: t().openOfficial })))
      : el('div', { class: 'card unlock' }, el('span', { class: 'ic cy' }, icon('<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>')), el('div', null, el('h3', { text: t().lockedTitle }), el('p', { class: 'sub', text: t().lockedSub(Math.min(st.recent, st.required), st.required, st.avg, st.target) })));

    render(app,
      el('p', { class: 'brand' }, el('span', { class: 'dots' }, el('i'), el('i'), el('i'), el('i')), t().yourResult),
      el('div', { class: 'score' }, ring(pct, b.color), el('div', null, el('p', { class: 'band', text: b.label }), el('p', { text: t().correctCount(correct, exam.length) }), el('p', { class: 'sub', text: b.text }))),
      el('h2', { style: 'margin-top:30px', text: t().byDomain }),
      el('div', { class: 'rows' }, ...rows),
      el('div', { style: 'margin-top:26px' }, unlockBox),
      missed.length ? el('h2', { style: 'margin-top:30px', text: t().toReview(missed.length) }) : null,
      missed.length ? el('p', { class: 'sub', text: t().toReviewSub }) : null,
      missed.length ? el('div', { class: 'miss' }, ...missed.map(({ q, a }) => el('div', { class: 'card' },
        el('span', { class: 'tag', text: `${t().domain(q.d)} · ${q.t}` }),
        el('p', { class: 'q', text: q.q }),
        el('p', { class: 'y' }, el('b', { text: t().yourAnswer }), q.opts[a.i].text),
        el('p', { class: 'y' }, el('b', { text: t().whyNot }), q.opts[a.i].fb, ' ', el('a', { href: `../guia/#d${q.d}`, target: '_blank', rel: 'noopener', text: t().reviewInGuide }))))) : null,
      el('div', { class: 'actions' }, el('button', { class: 'btn', type: 'button', id: 'again', onclick: start, text: t().newExam }), el('a', { class: 'btn ghost', href: '../', text: t().backToHub }))
    );
    window.scrollTo({ top: 0 });
  }

  function fail() {
    app.replaceChildren(el('div', { class: 'err' }, el('h3', { text: t().failTitle }), el('p', { text: t().failBody }), el('button', { class: 'btn', type: 'button', onclick: load, text: t().tryAgain })));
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
      if (params.has('autostart')) show(start); else show(intro);
    } catch (e) { show(fail); }
  }
  load();
}
