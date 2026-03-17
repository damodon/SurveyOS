/* ─────────────────────────────────────────────────────────────────────────
   SurveyOS — Shared Navigation
   Renders the sidebar and handles the popout-to-second-screen feature.
   ───────────────────────────────────────────────────────────────────────── */

const NAV_ITEMS = [
  { section: 'Overview' },
  { id: 'index',        label: 'Dashboard',      icon: '⬡',    href: 'index.html' },
  { section: 'Campaigns' },
  { id: 'campaigns',    label: 'All Campaigns',  icon: '📬',   href: 'campaigns.html', badge: null },
  { id: 'campaign-new', label: 'New Campaign',   icon: '✦',    href: 'campaign-new.html' },
  { id: 'close-loop',   label: 'Close the Loop', icon: '🔁',   href: 'close-loop.html', badge: '7', badgeClass: 'warn' },
  { section: 'Forms' },
  { id: 'forms',        label: 'All Forms',      icon: '◧',    href: 'forms.html' },
  { id: 'form-builder', label: 'Form Builder',   icon: '✦',    href: 'form-builder.html' },
  { section: 'Analytics' },
  { id: 'analytics',    label: 'Analytics',      icon: '◈',    href: 'analytics.html' },
  { id: 'responses',    label: 'Responses',      icon: '◫',    href: 'responses.html' },
  { section: 'Settings' },
  { id: 'settings',     label: 'Settings',       icon: '⚙',    href: 'settings.html' },
  { id: 'api',          label: 'API & Integrations', icon: '</>', href: 'api.html' },
];

let _navPopped = false;
let _navWindow = null;

function renderNav(activeId) {
  const nav = document.getElementById('nav');
  if (!nav) return;

  let html = `
    <div class="nav-logo">
      <div class="nav-logo-mark">S</div>
      <span class="nav-logo-text">SurveyOS</span>
      <button class="nav-popout-btn" title="Pop out navigation to second screen" onclick="popoutNav()">↗</button>
    </div>`;

  for (const item of NAV_ITEMS) {
    if (item.section) {
      html += `<div class="nav-section">${item.section}</div>`;
      continue;
    }
    const active = item.id === activeId ? ' active' : '';
    const badge  = item.badge ? `<span class="nav-badge${item.badgeClass ? ' ' + item.badgeClass : ''}">${item.badge}</span>` : '';
    html += `<a class="nav-item${active}" href="${item.href}"><span class="nav-icon">${item.icon}</span>${item.label}${badge}</a>`;
  }

  html += `
    <div class="nav-bottom">
      <div class="persona-switcher">
        <div class="persona-switcher-label">Signed in as</div>
        <div class="persona-current">
          <div class="persona-avatar" style="background:linear-gradient(135deg,#4f7cff,#7c5cfc)">A</div>
          <div><div class="persona-name">Alex Carter</div><div class="persona-role">Admin</div></div>
        </div>
      </div>
    </div>`;

  nav.innerHTML = html;

  // Re-open nav if it was popped (user refreshed, can't auto-reopen)
  if (State.get('navPopped')) {
    // Show restore bar instead — can't auto window.open on load
    const bar = document.getElementById('nav-restore-bar');
    if (bar) {
      nav.classList.add('hidden');
      bar.classList.add('visible');
      _navPopped = true;
    }
    State.remove('navPopped');
  }

  // Listen for nav clicks from popout window
  SyncBus.addHandler(data => {
    if (data.type === 'nav-click' && data.href) {
      window.location.href = data.href;
    }
    if (data.type === 'page-change') {
      // highlight active item in popout (handled there)
    }
  });
}

function toggleNav() {
  if (_navPopped) return;
  const nav = document.getElementById('nav');
  if (nav) nav.classList.toggle('hidden');
}

function popoutNav() {
  if (_navWindow && !_navWindow.closed) {
    _navWindow.focus();
    return;
  }
  _navPopped = true;
  const nav = document.getElementById('nav');
  if (nav) nav.classList.add('hidden');
  const bar = document.getElementById('nav-restore-bar');
  if (bar) bar.classList.add('visible');

  _navWindow = window.open('', 'surveyos-nav', 'width=260,height=720,resizable=yes,scrollbars=yes');
  _navWindow.document.write(buildNavPopoutHTML());
  _navWindow.document.close();

  const poll = setInterval(() => {
    if (!_navWindow || _navWindow.closed) {
      clearInterval(poll);
      _navPopped = false;
      if (nav) nav.classList.remove('hidden');
      if (bar) bar.classList.remove('visible');
    }
  }, 500);
}

function restoreNavInline() {
  if (_navWindow && !_navWindow.closed) _navWindow.close();
  _navPopped = false;
  const nav = document.getElementById('nav');
  if (nav) nav.classList.remove('hidden');
  const bar = document.getElementById('nav-restore-bar');
  if (bar) bar.classList.remove('visible');
}

function buildNavPopoutHTML() {
  const items = NAV_ITEMS.map(item => {
    if (item.section) return `<div class="section">${item.section}</div>`;
    const badge = item.badge ? `<span class="badge${item.badgeClass ? ' ' + item.badgeClass : ''}">${item.badge}</span>` : '';
    return `<div class="item" data-href="${item.href}" onclick="nav('${item.href}')"><span class="icon">${item.icon}</span>${item.label}${badge}</div>`;
  }).join('');

  return `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>SurveyOS — Navigation</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:opsz,wght@9..144,600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'DM Sans',sans-serif;background:#0d0f14;color:#e8eaf0;font-size:14px;height:100vh;display:flex;flex-direction:column;overflow:hidden}
.logo{padding:16px 18px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #2a2f3f;flex-shrink:0}
.logo-mark{width:28px;height:28px;border-radius:7px;background:linear-gradient(135deg,#4f7cff,#7c5cfc);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff}
.logo-text{font-family:'Fraunces',serif;font-size:16px;font-weight:600}
.sync{display:flex;align-items:center;gap:6px;padding:8px 16px;background:rgba(0,212,170,.06);border-bottom:1px solid rgba(0,212,170,.15);font-size:11px;color:#00d4aa;flex-shrink:0}
.dot{width:7px;height:7px;border-radius:50%;background:#00d4aa;animation:p 2s infinite;flex-shrink:0}
@keyframes p{0%{box-shadow:0 0 0 0 rgba(0,212,170,.4)}70%{box-shadow:0 0 0 5px rgba(0,212,170,0)}100%{box-shadow:0 0 0 0 rgba(0,212,170,0)}}
.nav-body{flex:1;overflow-y:auto;padding:8px 0}
.nav-body::-webkit-scrollbar{width:4px}
.nav-body::-webkit-scrollbar-thumb{background:#353a4e;border-radius:2px}
.section{padding:12px 10px 4px;font-size:10px;font-weight:600;letter-spacing:.1em;color:#5a6278;text-transform:uppercase}
.item{display:flex;align-items:center;gap:10px;padding:8px 12px;margin:1px 8px;border-radius:6px;cursor:pointer;color:#9ba3b8;font-size:13.5px;transition:all .18s}
.item:hover{background:#1a1e28;color:#e8eaf0}
.item.active{background:rgba(79,124,255,.12);color:#4f7cff;font-weight:500}
.icon{font-size:15px;width:20px;text-align:center;flex-shrink:0}
.badge{margin-left:auto;background:#4f7cff;color:#fff;font-size:10px;font-weight:600;padding:1px 6px;border-radius:10px}
.badge.warn{background:#ff9f4a}
.bottom{padding:12px;border-top:1px solid #2a2f3f;flex-shrink:0}
.restore-btn{width:100%;padding:8px;border-radius:8px;background:rgba(79,124,255,.08);border:1px solid rgba(79,124,255,.2);color:#4f7cff;font-family:'DM Sans',sans-serif;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}
.restore-btn:hover{background:rgba(79,124,255,.15)}
</style></head>
<body>
<div class="logo"><div class="logo-mark">S</div><span class="logo-text">SurveyOS</span></div>
<div class="sync"><div class="dot"></div>Synced with main window</div>
<div class="nav-body">${items}</div>
<div class="bottom">
  <button class="restore-btn" onclick="restore()">← Restore nav to main window</button>
</div>
<script>
const SK = 'surveyos-sync-msg';
let bc = null;
try { bc = new BroadcastChannel('surveyos-sync'); } catch(e){}

function post(data) {
  if (bc) try { bc.postMessage(data); } catch(_){}
  try { localStorage.setItem(SK, JSON.stringify(data)); setTimeout(()=>localStorage.removeItem(SK),100); } catch(_){}
}

function nav(href) {
  post({ type: 'nav-click', href });
  document.querySelectorAll('.item').forEach(i => i.classList.remove('active'));
  const el = document.querySelector('[data-href="'+href+'"]');
  if (el) el.classList.add('active');
}

function restore() {
  if (window.opener && window.opener.restoreNavInline) window.opener.restoreNavInline();
  window.close();
}

if (bc) bc.onmessage = e => highlightCurrent(e.data);
window.addEventListener('storage', e => {
  if (e.key === SK && e.newValue) try { highlightCurrent(JSON.parse(e.newValue)); } catch(_){}
});

function highlightCurrent(data) {
  if (data.type !== 'page-active') return;
  document.querySelectorAll('.item').forEach(i => {
    i.classList.toggle('active', i.dataset.href === data.href);
  });
}

window.onbeforeunload = () => post({ type: 'nav-closed' });
<\/script>
</body></html>`;
}
