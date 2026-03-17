/* ─────────────────────────────────────────────────────────────────────────
   SurveyOS — Campaigns Data & Rendering
   ───────────────────────────────────────────────────────────────────────── */

const CAMPAIGN_TYPES = {
  nps:           { label: 'Relationship NPS', icon: '📊', bg: 'rgba(0,212,170,.15)' },
  transactional: { label: 'Transactional NPS', icon: '⚡', bg: 'rgba(79,124,255,.15)' },
  csat:          { label: 'CSAT',              icon: '😊', bg: 'rgba(124,92,252,.15)' },
  ces:           { label: 'CES',               icon: '🎯', bg: 'rgba(255,159,74,.15)' },
  survey:        { label: 'Survey',            icon: '📋', bg: 'rgba(90,98,120,.15)' },
};

const STATUS_BADGE = {
  active:    { label: 'Active',    cls: 'badge-green' },
  sending:   { label: 'Sending',   cls: 'badge-green' },
  scheduled: { label: 'Scheduled', cls: 'badge-blue' },
  paused:    { label: 'Paused',    cls: 'badge-orange' },
  completed: { label: 'Completed', cls: 'badge-gray' },
  draft:     { label: 'Draft',     cls: 'badge-gray' },
};

// Seed data — in a real app this comes from State.get('campaigns')
const CAMPAIGNS = [
  {
    id: 'c1', type: 'nps', status: 'active',
    name: 'Q1 2026 Relationship NPS',
    audience: 'All customers', audienceSize: 4210,
    sentDate: 'Mar 1, 2026', subject: 'Quick question for you — 30 seconds',
    stats: { sent: 4210, delivered: 4105, opened: 1642, responded: 1180, nps: 47, promoters: 58, passives: 24, detractors: 18, openDetractors: 7 },
  },
  {
    id: 'c2', type: 'transactional', status: 'active',
    name: 'Post-Onboarding NPS',
    audience: 'New customers (Day 30)', audienceSize: 180,
    sentDate: 'Ongoing trigger', subject: "How's your first month with us?",
    stats: { sent: 840, delivered: 831, opened: 512, responded: 310, nps: 52, promoters: 62, passives: 21, detractors: 17, openDetractors: 0 },
  },
  {
    id: 'c3', type: 'csat', status: 'completed',
    name: 'Support CSAT — February 2026',
    audience: 'Support ticket closures', audienceSize: 1840,
    sentDate: 'Feb 28, 2026', subject: 'How did we handle your request?',
    stats: { sent: 1840, delivered: 1820, opened: 940, responded: 612, nps: null, csat: 4.3, promoters: 0, passives: 0, detractors: 0, openDetractors: 0 },
  },
  {
    id: 'c4', type: 'nps', status: 'scheduled',
    name: 'Q2 2026 Relationship NPS',
    audience: 'All customers', audienceSize: 4800,
    sentDate: 'Scheduled: Jun 1, 2026', subject: 'Quick question for you — 30 seconds',
    stats: { sent: 0, delivered: 0, opened: 0, responded: 0, nps: null },
  },
  {
    id: 'c5', type: 'survey', status: 'draft',
    name: 'Spring Product Feedback',
    audience: 'Business tier customers', audienceSize: 1200,
    sentDate: 'Not yet sent', subject: 'Tell us what you think',
    stats: { sent: 0, delivered: 0, opened: 0, responded: 0, nps: null },
  },
  {
    id: 'c6', type: 'nps', status: 'completed',
    name: 'Q4 2025 Relationship NPS',
    audience: 'All customers', audienceSize: 3870,
    sentDate: 'Dec 1, 2025', subject: 'End-of-year check-in',
    stats: { sent: 3870, delivered: 3791, opened: 1510, responded: 1082, nps: 43, promoters: 55, passives: 26, detractors: 19, openDetractors: 0 },
  },
];

function renderCampaignList(filter) {
  const el = document.getElementById('campaign-list');
  if (!el) return;

  const list = filter === 'all' ? CAMPAIGNS : CAMPAIGNS.filter(c => c.status === filter);

  if (list.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">📭</div><div class="empty-title">No campaigns here</div><div class="text-muted text-sm">Campaigns matching this filter will appear here.</div></div>`;
    return;
  }

  el.innerHTML = list.map(c => {
    const type = CAMPAIGN_TYPES[c.type] || CAMPAIGN_TYPES.survey;
    const status = STATUS_BADGE[c.status] || STATUS_BADGE.draft;
    const mainStat = c.stats.nps !== null && c.stats.nps !== undefined
      ? { val: (c.stats.nps >= 0 ? '+' : '') + c.stats.nps, lbl: 'NPS Score' }
      : c.stats.csat
      ? { val: c.stats.csat + '/5', lbl: 'Avg CSAT' }
      : { val: '—', lbl: 'No data' };

    const responseRate = c.stats.sent > 0 ? Math.round(c.stats.responded / c.stats.sent * 100) : 0;

    return `<a class="campaign-card" href="campaign-detail.html?id=${c.id}">
      <div class="campaign-icon" style="background:${type.bg}">${type.icon}</div>
      <div class="campaign-body">
        <div class="campaign-name">${escHtml(c.name)}</div>
        <div class="campaign-meta">
          <span class="badge ${status.cls}" style="margin-right:8px">${status.label}</span>
          ${escHtml(type.label)} &nbsp;·&nbsp; ${escHtml(c.audience)} &nbsp;·&nbsp; ${escHtml(c.sentDate)}
        </div>
      </div>
      <div class="campaign-stats">
        ${c.stats.sent > 0 ? `
          <div class="c-stat"><div class="c-stat-val">${c.stats.responded.toLocaleString()}</div><div class="c-stat-lbl">Responses</div></div>
          <div class="c-stat"><div class="c-stat-val">${responseRate}%</div><div class="c-stat-lbl">Response rate</div></div>
        ` : `
          <div class="c-stat"><div class="c-stat-val" style="color:var(--text3)">${c.audienceSize.toLocaleString()}</div><div class="c-stat-lbl">Audience</div></div>
        `}
        <div class="c-stat">
          <div class="c-stat-val" style="color:${c.stats.nps >= 50 ? 'var(--accent3)' : c.stats.nps >= 30 ? 'var(--warn)' : c.stats.nps !== null ? 'var(--danger)' : 'var(--text3)'}">${mainStat.val}</div>
          <div class="c-stat-lbl">${mainStat.lbl}</div>
        </div>
      </div>
    </a>`;
  }).join('');
}

function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
