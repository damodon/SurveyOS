/* ─────────────────────────────────────────────────────────────────────────
   SurveyOS — Shared State (localStorage-backed)
   ───────────────────────────────────────────────────────────────────────── */

const State = (() => {
  const NS = 'surveyos:';
  return {
    get(key, fallback = null) {
      try {
        const v = localStorage.getItem(NS + key);
        return v !== null ? JSON.parse(v) : fallback;
      } catch (_) { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem(NS + key, JSON.stringify(val)); } catch (_) {}
    },
    remove(key) {
      try { localStorage.removeItem(NS + key); } catch (_) {}
    }
  };
})();

// ── SYNCBUS ─────────────────────────────────────────────────────────────
// BroadcastChannel + localStorage fallback (Safari / file:// compat)
const SyncBus = (() => {
  const STORAGE_KEY = 'surveyos-sync-msg';
  let bc = null;
  const handlers = [];

  try {
    bc = new BroadcastChannel('surveyos-sync');
    bc.onmessage = e => handlers.forEach(h => h(e.data));
  } catch (_) { bc = null; }

  window.addEventListener('storage', e => {
    if (e.key === STORAGE_KEY && e.newValue) {
      try {
        const data = JSON.parse(e.newValue);
        handlers.forEach(h => h(data));
      } catch (_) {}
    }
  });

  return {
    postMessage(data) {
      if (bc) try { bc.postMessage(data); } catch (_) {}
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setTimeout(() => localStorage.removeItem(STORAGE_KEY), 100);
      } catch (_) {}
    },
    addHandler(fn) { handlers.push(fn); },
    close() { if (bc) try { bc.close(); } catch (_) {} }
  };
})();
