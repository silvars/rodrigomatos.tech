// Progresso salvo só no navegador. Sem cadastro, sem envio para servidor.
(function () {
  const KEY = 'gl309-progress-v1';
  const REQUIRED_RUNS = 3;
  const REQUIRED_AVG = 70;

  function empty() { return { seen: [], runs: [], skipped: false }; }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return empty();
      const p = JSON.parse(raw);
      return { seen: Array.isArray(p.seen) ? p.seen : [], runs: Array.isArray(p.runs) ? p.runs : [], skipped: !!p.skipped };
    } catch (e) { return empty(); }
  }

  function save(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); return true; } catch (e) { return false; }
  }

  function status(p) {
    p = p || load();
    const last = p.runs.slice(-REQUIRED_RUNS);
    const avg = last.length ? Math.round(last.reduce((s, r) => s + r.pct, 0) / last.length) : 0;
    const unlocked = last.length >= REQUIRED_RUNS && avg >= REQUIRED_AVG;
    return { runs: p.runs.length, recent: last.length, avg, unlocked, skipped: p.skipped, required: REQUIRED_RUNS, target: REQUIRED_AVG };
  }

  function addRun(run, seenIds) {
    const p = load();
    p.runs.push(run);
    if (p.runs.length > 30) p.runs = p.runs.slice(-30);
    p.seen = Array.from(new Set(p.seen.concat(seenIds)));
    save(p);
    return status(p);
  }

  function setSeen(ids) { const p = load(); p.seen = ids; save(p); }
  function skip() { const p = load(); p.skipped = true; save(p); }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }

  window.GLProgress = { load, save, status, addRun, setSeen, skip, reset, REQUIRED_RUNS, REQUIRED_AVG };
})();
