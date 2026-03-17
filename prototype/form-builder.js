/* ─────────────────────────────────────────────────────────────────────────
   SurveyOS — Form Builder Engine
   ───────────────────────────────────────────────────────────────────────── */

const FB_TYPES = {
  // Text input types
  'short-text':    { label: 'Short Text',     cat: 'text',   icon: '≡',  placeholder: 'Short answer…' },
  'long-text':     { label: 'Long Text',      cat: 'text',   icon: '≣',  placeholder: 'Long answer…' },
  'email':         { label: 'Email',          cat: 'text',   icon: '@',  placeholder: 'name@example.com' },
  'number':        { label: 'Number',         cat: 'text',   icon: '#',  placeholder: '0' },
  'phone':         { label: 'Phone',          cat: 'text',   icon: '☎',  placeholder: '+1 (555) 000-0000' },
  // Choice types
  'single-choice': { label: 'Single Choice',  cat: 'choice', icon: '◉', opts: ['Option A', 'Option B', 'Option C'] },
  'multi-choice':  { label: 'Multi Select',   cat: 'choice', icon: '☑', opts: ['Option A', 'Option B', 'Option C'] },
  'dropdown':      { label: 'Dropdown',       cat: 'choice', icon: '▾', opts: ['Choice 1', 'Choice 2', 'Choice 3'] },
  'ranking':       { label: 'Ranking',        cat: 'choice', icon: '⇅', opts: ['Item 1', 'Item 2', 'Item 3'] },
  'image-choice':  { label: 'Image Choice',   cat: 'choice', icon: '⊞', opts: ['Option A', 'Option B', 'Option C', 'Option D'] },
  // Scale types
  'nps':           { label: 'NPS Scale',      cat: 'scale',  icon: '◈', low: 'Not at all likely', high: 'Extremely likely' },
  'star-rating':   { label: 'Star Rating',    cat: 'scale',  icon: '★', max: 5 },
  'numeric-rating':{ label: 'Number Rating',  cat: 'scale',  icon: '⊕', min: 1, max: 5 },
  'slider':        { label: 'Slider',         cat: 'scale',  icon: '◁▷', min: 0, max: 100, step: 1 },
  'matrix':        { label: 'Matrix / Grid',  cat: 'scale',  icon: '⊞', rows: ['Feature A', 'Feature B', 'Feature C'], cols: ['Poor', 'Fair', 'Good', 'Excellent'] },
  'likert':        { label: 'Likert Scale',   cat: 'scale',  icon: '▤', rows: ['Statement 1', 'Statement 2'], cols: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'] },
  // Data types
  'name':          { label: 'Name',           cat: 'data',   icon: '👤' },
  'address':       { label: 'Address',        cat: 'data',   icon: '📍' },
  'date':          { label: 'Date',           cat: 'data',   icon: '📅' },
  'time':          { label: 'Time',           cat: 'data',   icon: '🕐' },
  // Media
  'file-upload':   { label: 'File Upload',    cat: 'media',  icon: '↑' },
  'signature':     { label: 'Signature',      cat: 'media',  icon: '✒' },
  // Layout
  'section-break': { label: 'Section Break',  cat: 'layout', icon: '—', title: 'Section Title', desc: '' },
  'statement':     { label: 'Statement',      cat: 'layout', icon: '💬', text: 'This text is displayed to the respondent.' },
  'page-break':    { label: 'Page Break',     cat: 'layout', icon: '⊟' },
};

const FB_GROUPS = [
  { label: 'Text',   cat: 'text',   iconClass: 'qt-text' },
  { label: 'Choice', cat: 'choice', iconClass: 'qt-choice' },
  { label: 'Scale',  cat: 'scale',  iconClass: 'qt-scale' },
  { label: 'Data',   cat: 'data',   iconClass: 'qt-date' },
  { label: 'Media',  cat: 'media',  iconClass: 'qt-media' },
  { label: 'Layout', cat: 'layout', iconClass: 'qt-layout' },
];

const TEMPLATES = {
  onboarding: [
    { type: 'section-break', title: 'Welcome!', desc: 'Please complete this onboarding form. It takes about 3 minutes.' },
    { type: 'name',          question: 'What is your full name?', required: true },
    { type: 'email',         question: 'What is your work email?', required: true, hint: 'Use your company email address' },
    { type: 'single-choice', question: 'Which team are you joining?', required: true, opts: ['Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'Operations'] },
    { type: 'page-break' },
    { type: 'section-break', title: 'Equipment & Setup', desc: 'Tell us what you need to get started.' },
    { type: 'multi-choice',  question: 'Which equipment do you need?', opts: ['Laptop', 'Monitor', 'Keyboard', 'Mouse', 'Headset', 'Standing desk'] },
    { type: 'dropdown',      question: 'Preferred operating system?', required: true, opts: ['macOS', 'Windows 11', 'Linux (Ubuntu)', 'Linux (Other)'] },
    { type: 'long-text',     question: 'Any special requirements or accessibility needs?', hint: "We're committed to making your workspace comfortable" },
    { type: 'file-upload',   question: 'Please upload a copy of your signed offer letter', required: true },
    { type: 'slider',        question: 'How excited are you to join us?', min: 0, max: 100, step: 1, hint: '0 = nervous, 100 = extremely excited' },
    { type: 'signature',     question: 'Electronic signature to confirm accuracy', required: true },
  ],
  csat: [
    { type: 'section-break', title: 'How did we do?', desc: 'This takes less than a minute.' },
    { type: 'star-rating',   question: 'How satisfied are you with our service?', required: true, max: 5 },
    { type: 'single-choice', question: 'Which area does your feedback relate to?', opts: ['Support', 'Product', 'Onboarding', 'Billing', 'Other'] },
    { type: 'long-text',     question: 'Tell us more about your experience.', hint: 'What went well? What could be better?' },
  ],
  product: [
    { type: 'section-break', title: 'Product Feedback', desc: 'Help us improve. This takes about 2 minutes.' },
    { type: 'nps',           question: 'How likely are you to recommend our product?', required: true },
    { type: 'single-choice', question: 'Which feature do you use most?', opts: ['Dashboard', 'Reports', 'Integrations', 'API', 'Other'] },
    { type: 'likert',        question: 'Rate the following aspects:', rows: ['Ease of use', 'Performance', 'Documentation', 'Support'], cols: ['Poor', 'Fair', 'Good', 'Excellent'] },
    { type: 'long-text',     question: 'What is the one thing we should improve?', required: true },
  ],
  lead: [
    { type: 'section-break', title: 'Get in touch', desc: "Tell us about yourself and we'll be in touch." },
    { type: 'name',          question: 'Your name', required: true },
    { type: 'email',         question: 'Work email', required: true },
    { type: 'short-text',    question: 'Company name', required: true },
    { type: 'single-choice', question: 'Company size', opts: ['1–10', '11–50', '51–200', '201–1000', '1000+'] },
    { type: 'dropdown',      question: 'Industry', opts: ['SaaS / Tech', 'Financial Services', 'Healthcare', 'Retail / E-commerce', 'Manufacturing', 'Other'] },
    { type: 'long-text',     question: "What are you trying to solve?", hint: 'The more detail, the better we can help.' },
  ],
};

// ── FORM BUILDER ENGINE ──────────────────────────────────────────────────
const FB = (() => {
  let questions = [];
  let selectedId = null;
  let rightTab = 'question';
  let previewMode = 'single';
  let previewPage = 0;
  let convPage = 0;
  let title = 'Untitled Form';
  let desc = '';
  let formMode = 'single'; // 'single' | 'multi' | 'conversational'
  let isDirty = false;

  function newId() { return 'q' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }

  function setDirty() {
    isDirty = true;
    const el = document.getElementById('save-status');
    if (el) el.textContent = 'Unsaved changes';
  }

  // ── PUBLIC API ────────────────────────────────────────────────────────
  function init(saved) {
    if (saved && saved.questions && saved.questions.length) {
      questions = saved.questions;
      title = saved.title || 'Untitled Form';
      desc  = saved.desc  || '';
      formMode = saved.formMode || 'single';
    } else {
      const params = new URLSearchParams(window.location.search);
      const tpl = params.get('template');
      const tmpl = tpl && TEMPLATES[tpl] ? TEMPLATES[tpl] : null;
      if (tmpl) {
        questions = tmpl.map(q => ({ id: newId(), ...q }));
        title = tpl.charAt(0).toUpperCase() + tpl.slice(1).replace('-', ' ') + ' Form';
      } else {
        questions = [];
      }
      if (tpl) {
        const el = document.getElementById('form-title');
        if (el) el.value = title;
      }
    }
    renderPalette();
    render();
    initDrag();
  }

  function setTitle(val) {
    title = val;
    setDirty();
  }

  function save() {
    State.set('currentForm', { questions, title, desc, formMode });
    isDirty = false;
    const el = document.getElementById('save-status');
    if (el) {
      el.textContent = 'Saved';
      el.style.color = 'var(--accent3)';
      setTimeout(() => { el.textContent = ''; el.style.color = ''; }, 2000);
    }
  }

  function addQuestion(type) {
    const defaults = FB_TYPES[type] || {};
    const q = { id: newId(), type, question: '', required: false, hint: '', ...structuredClone(defaults) };
    delete q.label; delete q.cat; delete q.icon; delete q.iconClass;

    // Insert after selected, or at end
    if (selectedId) {
      const idx = questions.findIndex(q => q.id === selectedId);
      if (idx !== -1) { questions.splice(idx + 1, 0, q); }
      else questions.push(q);
    } else {
      questions.push(q);
    }
    selectedId = q.id;
    setDirty();
    render();
    renderRightPanel();
    renderStructurePanel();
    scrollToSelected();
  }

  function removeQuestion(id) {
    questions = questions.filter(q => q.id !== id);
    if (selectedId === id) { selectedId = null; }
    setDirty();
    render();
    renderRightPanel();
    renderStructurePanel();
  }

  function duplicateQuestion(id) {
    const idx = questions.findIndex(q => q.id === id);
    if (idx === -1) return;
    const copy = { ...structuredClone(questions[idx]), id: newId() };
    questions.splice(idx + 1, 0, copy);
    selectedId = copy.id;
    setDirty();
    render();
    renderRightPanel();
    renderStructurePanel();
    scrollToSelected();
  }

  function selectQuestion(id) {
    selectedId = id;
    // Highlight in canvas
    document.querySelectorAll('.fb-question').forEach(el => {
      el.classList.toggle('selected', el.dataset.id === id);
    });
    renderRightPanel();
    renderStructurePanel();
  }

  function updateQuestion(id, key, val) {
    const q = questions.find(q => q.id === id);
    if (!q) return;
    q[key] = val;
    setDirty();
    const structural = ['opts', 'rows', 'cols', 'type', 'max', 'min', 'required', 'allowOther', 'multiSelect'];
    if (structural.includes(key)) {
      render();
      selectQuestion(id);
    } else {
      // Lightweight: just update the label in the canvas card
      const card = document.querySelector(`.fb-question[data-id="${id}"]`);
      if (card) {
        const label = card.querySelector('.fb-q-label');
        if (label && key === 'question') label.textContent = val || 'Untitled question';
      }
    }
    renderStructurePanel();
  }

  function addOption(id) {
    const q = questions.find(q => q.id === id);
    if (!q || !q.opts) return;
    q.opts.push('Option ' + String.fromCharCode(65 + q.opts.length));
    setDirty();
    render();
    selectQuestion(id);
  }

  function removeOption(qid, idx) {
    const q = questions.find(q => q.id === qid);
    if (!q || !q.opts || q.opts.length <= 2) return;
    q.opts.splice(idx, 1);
    setDirty();
    render();
    selectQuestion(qid);
  }

  function updateOption(qid, idx, val) {
    const q = questions.find(q => q.id === qid);
    if (!q || !q.opts) return;
    q.opts[idx] = val;
    setDirty();
  }

  function addRow(id) {
    const q = questions.find(q => q.id === id);
    if (!q || !q.rows) return;
    q.rows.push('Row ' + (q.rows.length + 1));
    setDirty(); render(); selectQuestion(id);
  }

  function addCol(id) {
    const q = questions.find(q => q.id === id);
    if (!q || !q.cols) return;
    q.cols.push('Col ' + (q.cols.length + 1));
    setDirty(); render(); selectQuestion(id);
  }

  function moveQuestion(fromIdx, toIdx) {
    if (fromIdx === toIdx) return;
    const [moved] = questions.splice(fromIdx, 1);
    const insertAt = toIdx > fromIdx ? toIdx - 1 : toIdx;
    questions.splice(insertAt, 0, moved);
    setDirty();
    render();
    renderStructurePanel();
  }

  function setRightTab(tab, el) {
    rightTab = tab;
    document.querySelectorAll('.fb-right-tab').forEach(t => t.classList.remove('active'));
    if (el) el.classList.add('active');
    renderRightPanel();
  }

  function getQuestions() { return questions; }

  // ── RENDER CANVAS ─────────────────────────────────────────────────────
  function render() {
    const canvas = document.getElementById('fb-canvas');
    if (!canvas) return;
    canvas.innerHTML = '';

    if (questions.length === 0) {
      canvas.innerHTML = `
        <div class="fb-empty-canvas">
          <div style="font-size:32px;margin-bottom:12px">+</div>
          <h3>Add your first question</h3>
          <p style="font-size:13px;line-height:1.6;margin-top:4px">Click a question type in the left panel, or choose a template from the dashboard.</p>
        </div>`;
      updateCount();
      return;
    }

    let pageNum = 1;
    let qNum = 0;

    questions.forEach((q, i) => {
      if (q.type === 'page-break') {
        pageNum++;
        const pb = document.createElement('div');
        pb.className = 'fb-page-break';
        pb.dataset.id = q.id;
        pb.dataset.idx = i;
        pb.innerHTML = `
          <div class="fb-drag-handle" style="cursor:grab">⠿</div>
          <div class="fb-page-break-line"></div>
          <span class="fb-page-break-badge" title="Remove page break" onclick="FB.removeQuestion('${q.id}')">
            Page ${pageNum} starts here &nbsp;✕
          </span>
          <div class="fb-page-break-line"></div>`;
        canvas.appendChild(pb);
        return;
      }

      const isLayout = ['section-break', 'statement'].includes(q.type);
      if (!isLayout) qNum++;

      const el = document.createElement('div');
      el.className = 'fb-question' + (selectedId === q.id ? ' selected' : '');
      el.dataset.id = q.id;
      el.dataset.idx = i;
      el.onclick = () => selectQuestion(q.id);

      const typeInfo = FB_TYPES[q.type] || { label: q.type };
      const qLabel = q.type === 'section-break' ? (q.title || 'Section Break') :
                     q.type === 'statement'     ? (q.text  ? q.text.slice(0,60) + (q.text.length > 60 ? '…' : '') : 'Statement') :
                     (q.question || 'Untitled question');

      el.innerHTML = `
        <div class="fb-question-header">
          <span class="fb-drag-handle">⠿</span>
          ${!isLayout ? `<span class="fb-q-num">${qNum}</span>` : ''}
          <span class="fb-q-type">${typeInfo.label}</span>
          <span class="fb-q-label truncate">${qLabel}${q.required ? ' <span class="fb-q-required">*</span>' : ''}</span>
          <div class="fb-q-actions">
            ${!isLayout ? `<button class="btn btn-ghost btn-icon btn-sm" onclick="event.stopPropagation();FB.duplicateQuestion('${q.id}')" title="Duplicate">⧉</button>` : ''}
            <button class="btn btn-ghost btn-icon btn-sm" onclick="event.stopPropagation();FB.removeQuestion('${q.id}')" title="Delete">✕</button>
          </div>
        </div>
        ${renderQBody(q)}`;
      canvas.appendChild(el);
    });

    // Add question button
    const addBtn = document.createElement('div');
    addBtn.className = 'fb-add-question';
    addBtn.textContent = '+ Add question';
    addBtn.onclick = () => {
      // Switch to add tab and highlight it
      const ltab = document.getElementById('ltab-add');
      if (ltab) { ltab.click(); }
      document.getElementById('fb-center').scrollTop = 0;
      // Briefly flash the palette
      const palette = document.getElementById('left-panel-add');
      if (palette) { palette.style.background = 'rgba(79,124,255,.04)'; setTimeout(() => palette.style.background = '', 500); }
    };
    canvas.appendChild(addBtn);

    updateCount();
  }

  function renderQBody(q) {
    switch (q.type) {
      case 'short-text': case 'email': case 'phone': case 'number':
        return `<input class="input" type="text" placeholder="${FB_TYPES[q.type]?.placeholder || ''}" style="margin-top:6px;pointer-events:none" tabindex="-1">`;

      case 'long-text':
        return `<textarea class="textarea" placeholder="Long text answer…" style="min-height:56px;margin-top:6px;pointer-events:none" tabindex="-1"></textarea>`;

      case 'single-choice': {
        const opts = q.opts || [];
        return `<div class="q-option-list">
          ${opts.map(o => `<div class="q-option"><div class="q-option-bullet"></div><span class="q-option-text">${escHtml(o)}</span></div>`).join('')}
          <div class="q-add-option" onclick="event.stopPropagation();FB.addOption('${q.id}')">+ Add option</div>
        </div>`;
      }

      case 'multi-choice': case 'image-choice': {
        const opts = q.opts || [];
        return `<div class="q-option-list">
          ${opts.map(o => `<div class="q-option"><div class="q-option-square"></div><span class="q-option-text">${escHtml(o)}</span></div>`).join('')}
          <div class="q-add-option" onclick="event.stopPropagation();FB.addOption('${q.id}')">+ Add option</div>
        </div>`;
      }

      case 'dropdown': {
        const opts = q.opts || [];
        return `<select class="select" style="margin-top:6px;pointer-events:none" tabindex="-1">
          <option>Select…</option>${opts.map(o => `<option>${escHtml(o)}</option>`).join('')}
        </select>`;
      }

      case 'ranking': {
        const opts = q.opts || [];
        return `<div class="q-option-list" style="margin-top:6px">
          ${opts.map((o, i) => `<div class="q-option" style="background:var(--surface2);border:1px solid var(--border);border-radius:var(--radius-sm);padding:6px 10px">
            <span style="font-size:11px;color:var(--text3);min-width:18px;font-family:var(--mono)">${i + 1}.</span>
            <span class="q-option-text">${escHtml(o)}</span>
            <span style="color:var(--text3);margin-left:auto;font-size:11px">⠿</span>
          </div>`).join('')}
        </div>`;
      }

      case 'nps':
        return `<div style="margin-top:6px">
          <div style="display:flex;gap:3px">${[0,1,2,3,4,5,6,7,8,9,10].map(n => `<div class="rating-btn" style="flex:1">${n}</div>`).join('')}</div>
          <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--text3);margin-top:4px">
            <span>${escHtml(q.low || 'Not at all likely')}</span><span>${escHtml(q.high || 'Extremely likely')}</span>
          </div>
        </div>`;

      case 'star-rating': {
        const stars = q.max || 5;
        return `<div class="star-row" style="margin-top:6px">${Array.from({length: stars}, (_, i) => `<span class="star${i < 3 ? ' lit' : ''}">★</span>`).join('')}</div>`;
      }

      case 'numeric-rating': {
        const mn = q.min ?? 1, mx = q.max ?? 5;
        return `<div class="rating-row" style="margin-top:6px">${Array.from({length: mx - mn + 1}, (_, i) => `<div class="rating-btn">${mn + i}</div>`).join('')}</div>`;
      }

      case 'slider':
        return `<div style="margin-top:8px;padding:0 2px">
          <input type="range" min="${q.min??0}" max="${q.max??100}" value="${q.min??0}" style="width:100%;pointer-events:none" tabindex="-1">
          <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--text3)"><span>${q.min??0}</span><span>${q.max??100}</span></div>
        </div>`;

      case 'matrix': case 'likert': {
        const rows = q.rows || ['Row 1', 'Row 2'];
        const cols = q.cols || ['Col 1', 'Col 2', 'Col 3'];
        return `<table class="matrix-table" style="margin-top:8px">
          <thead><tr><th></th>${cols.map(c => `<th>${escHtml(c)}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(r => `<tr><td>${escHtml(r)}</td>${cols.map(() => '<td><input type="radio" style="pointer-events:none" tabindex="-1"></td>').join('')}</tr>`).join('')}</tbody>
        </table>`;
      }

      case 'name':
        return `<div class="name-fields" style="margin-top:6px">
          <div class="mock-input">First name</div><div class="mock-input">Last name</div>
        </div>`;

      case 'address':
        return `<div class="address-fields" style="margin-top:6px">
          <div class="mock-input">Street address</div>
          <div class="mock-input">City</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><div class="mock-input">State / Province</div><div class="mock-input">ZIP / Postal</div></div>
        </div>`;

      case 'date': case 'time':
        return `<input class="input" type="${q.type}" style="margin-top:6px;pointer-events:none;max-width:200px" tabindex="-1">`;

      case 'file-upload':
        return `<div class="upload-zone" style="margin-top:6px;pointer-events:none">
          <div style="font-size:20px;margin-bottom:4px">↑</div>
          <div>Drop files here or <span style="color:var(--accent)">browse</span></div>
        </div>`;

      case 'signature':
        return `<div class="signature-box" style="pointer-events:none">Sign here</div>`;

      case 'section-break':
        return `<div style="background:var(--surface2);border-radius:var(--radius-sm);padding:10px 12px;pointer-events:none">
          <div style="font-size:14px;font-weight:600;color:var(--text)">${escHtml(q.title || 'Section Title')}</div>
          ${q.desc ? `<div style="font-size:12px;color:var(--text3);margin-top:3px">${escHtml(q.desc)}</div>` : ''}
        </div>`;

      case 'statement':
        return `<div style="font-size:13px;color:var(--text2);font-style:italic;padding:4px 0;pointer-events:none">${escHtml(q.text || '')}</div>`;

      default:
        return `<div class="mock-input" style="margin-top:6px;pointer-events:none">[${q.type}]</div>`;
    }
  }

  // ── RENDER RIGHT PANEL ────────────────────────────────────────────────
  function renderRightPanel() {
    const body = document.getElementById('fb-right-body');
    if (!body) return;
    if (!selectedId) {
      body.innerHTML = `<div class="fb-no-selection"><div style="font-size:28px;margin-bottom:8px">←</div><p>Click any question on the canvas to edit its properties here.</p></div>`;
      return;
    }
    const q = questions.find(q => q.id === selectedId);
    if (!q) return;

    if (rightTab === 'question') body.innerHTML = renderPropsPanel(q);
    else if (rightTab === 'logic') body.innerHTML = renderLogicPanel(q);
    else if (rightTab === 'settings') body.innerHTML = renderSettingsPanel(q);
  }

  function renderPropsPanel(q) {
    const isLayout = ['section-break', 'statement', 'page-break'].includes(q.type);
    let html = '';

    // Question / title text
    if (q.type === 'section-break') {
      html += propGroup('Section Title', `<input class="input" value="${escAttr(q.title||'')}" oninput="FB.updateQuestion('${q.id}','title',this.value)" placeholder="Section title">`);
      html += propGroup('Description', `<textarea class="textarea" style="min-height:60px" oninput="FB.updateQuestion('${q.id}','desc',this.value)" placeholder="Optional description">${escHtml(q.desc||'')}</textarea>`);
    } else if (q.type === 'statement') {
      html += propGroup('Statement Text', `<textarea class="textarea" style="min-height:80px" oninput="FB.updateQuestion('${q.id}','text',this.value)" placeholder="Text shown to respondent">${escHtml(q.text||'')}</textarea>`);
    } else if (q.type !== 'page-break') {
      html += propGroup('Question Text', `<textarea class="textarea" style="min-height:72px" oninput="FB.updateQuestion('${q.id}','question',this.value)" placeholder="Your question">${escHtml(q.question||'')}</textarea>`);
      html += propGroup('Helper Text', `<input class="input" value="${escAttr(q.hint||'')}" oninput="FB.updateQuestion('${q.id}','hint',this.value)" placeholder="Optional sub-label">`);
    }

    // Type-specific properties
    if (['single-choice', 'multi-choice', 'dropdown', 'ranking', 'image-choice'].includes(q.type)) {
      const opts = q.opts || [];
      html += `<div class="fb-prop-group">
        <div class="fb-prop-label">Options</div>
        <div id="opts-list">
          ${opts.map((o, i) => `
            <div class="q-option" style="margin-bottom:5px">
              <span style="color:var(--text3);font-size:11px;min-width:18px;font-family:var(--mono)">${i+1}</span>
              <input class="input" value="${escAttr(o)}" style="flex:1;padding:5px 8px" oninput="FB.updateOption('${q.id}',${i},this.value)">
              ${opts.length > 2 ? `<button class="btn btn-ghost btn-icon btn-sm" onclick="FB.removeOption('${q.id}',${i})" title="Remove" style="width:24px;height:24px;font-size:11px">✕</button>` : ''}
            </div>`).join('')}
        </div>
        <div class="q-add-option" onclick="FB.addOption('${q.id}')">+ Add option</div>
        ${q.type !== 'dropdown' && q.type !== 'ranking' ? `
          <div style="margin-top:10px"><label class="toggle-wrap">
            <div class="toggle${q.allowOther?' on':''}" onclick="FB.updateQuestion('${q.id}','allowOther',${!q.allowOther})"></div>
            <span class="toggle-label" style="font-size:12px">Allow "Other" option</span>
          </label></div>` : ''}
      </div>`;
    }

    if (q.type === 'nps') {
      html += propGroup('Low label', `<input class="input" value="${escAttr(q.low||'Not at all likely')}" oninput="FB.updateQuestion('${q.id}','low',this.value)">`);
      html += propGroup('High label', `<input class="input" value="${escAttr(q.high||'Extremely likely')}" oninput="FB.updateQuestion('${q.id}','high',this.value)">`);
    }

    if (q.type === 'star-rating') {
      html += propGroup('Number of stars', `<select class="select" onchange="FB.updateQuestion('${q.id}','max',+this.value)">${[3,4,5,7,10].map(n=>`<option${(q.max||5)===n?' selected':''}>${n}</option>`).join('')}</select>`);
    }

    if (q.type === 'numeric-rating') {
      html += `<div class="fb-prop-group"><div class="fb-prop-label">Range</div>
        <div class="form-row">
          <div class="form-group">${propGroup('Min', `<input class="input" type="number" value="${q.min??1}" oninput="FB.updateQuestion('${q.id}','min',+this.value)">`, true)}</div>
          <div class="form-group">${propGroup('Max', `<input class="input" type="number" value="${q.max??5}" oninput="FB.updateQuestion('${q.id}','max',+this.value)">`, true)}</div>
        </div>
      </div>`;
    }

    if (q.type === 'slider') {
      html += `<div class="fb-prop-group"><div class="fb-prop-label">Range & Step</div>
        <div class="form-row">
          <div class="form-group">${propGroup('Min', `<input class="input" type="number" value="${q.min??0}" oninput="FB.updateQuestion('${q.id}','min',+this.value)">`, true)}</div>
          <div class="form-group">${propGroup('Max', `<input class="input" type="number" value="${q.max??100}" oninput="FB.updateQuestion('${q.id}','max',+this.value)">`, true)}</div>
          <div class="form-group">${propGroup('Step', `<input class="input" type="number" value="${q.step??1}" min="1" oninput="FB.updateQuestion('${q.id}','step',+this.value)">`, true)}</div>
        </div>
      </div>`;
    }

    if (['matrix', 'likert'].includes(q.type)) {
      const rows = q.rows || [];
      const cols = q.cols || [];
      html += `<div class="fb-prop-group">
        <div class="fb-prop-label">Rows <span class="text-muted">(statements)</span></div>
        ${rows.map((r, i) => `<div style="display:flex;gap:6px;margin-bottom:5px">
          <input class="input" value="${escAttr(r)}" style="flex:1;padding:5px 8px" oninput="FB.updateRow('${q.id}',${i},this.value)">
          ${rows.length > 2 ? `<button class="btn btn-ghost btn-icon btn-sm" onclick="FB.removeRow('${q.id}',${i})" style="width:24px;height:24px;font-size:11px">✕</button>` : ''}
        </div>`).join('')}
        <div class="q-add-option" onclick="FB.addRow('${q.id}')">+ Add row</div>
      </div>
      <div class="fb-prop-group">
        <div class="fb-prop-label">Columns <span class="text-muted">(scale)</span></div>
        ${cols.map((c, i) => `<div style="display:flex;gap:6px;margin-bottom:5px">
          <input class="input" value="${escAttr(c)}" style="flex:1;padding:5px 8px" oninput="FB.updateCol('${q.id}',${i},this.value)">
          ${cols.length > 2 ? `<button class="btn btn-ghost btn-icon btn-sm" onclick="FB.removeCol('${q.id}',${i})" style="width:24px;height:24px;font-size:11px">✕</button>` : ''}
        </div>`).join('')}
        <div class="q-add-option" onclick="FB.addCol('${q.id}')">+ Add column</div>
      </div>`;
    }

    // Required + common settings
    if (!isLayout) {
      html += `<div class="fb-prop-group" style="border-top:1px solid var(--border);padding-top:14px;margin-top:4px">
        <label class="toggle-wrap">
          <div class="toggle${q.required?' on':''}" onclick="FB.updateQuestion('${q.id}','required',${!q.required})"></div>
          <span class="toggle-label" style="font-size:12px">Required</span>
        </label>
        <label class="toggle-wrap" style="margin-top:8px">
          <div class="toggle${q.hidden?' on':''}" onclick="FB.updateQuestion('${q.id}','hidden',${!q.hidden})"></div>
          <span class="toggle-label" style="font-size:12px">Hidden field <span class="text-muted">(collect via URL param)</span></span>
        </label>
      </div>`;

      // Advanced: validation
      const advSection = document.querySelector('[data-adv-mode="true"]') || (typeof advMode !== 'undefined' && advMode);
      if (typeof advMode !== 'undefined' && advMode) {
        html += `<div class="fb-prop-group" style="border-top:1px solid var(--border);padding-top:14px;margin-top:4px">
          <div class="fb-prop-label">Validation</div>
          <select class="select mb-8" onchange="FB.updateValidation('${q.id}',this.value)">
            <option value="">None</option>
            ${q.type==='short-text'||q.type==='long-text'?'<option value="minLength">Min length</option><option value="maxLength">Max length</option><option value="regex">Regex pattern</option>':''}
            ${q.type==='number'?'<option value="minValue">Min value</option><option value="maxValue">Max value</option>':''}
          </select>
          ${q.validation ? `<input class="input" placeholder="Value" value="${escAttr(String(q.validation.value||''))}" oninput="FB.updateValidationValue('${q.id}',this.value)">` : ''}
        </div>
        <div class="fb-prop-group">
          <div class="fb-prop-label">Prefill URL Parameter</div>
          <input class="input" value="${escAttr(q.prefillParam||'')}" oninput="FB.updateQuestion('${q.id}','prefillParam',this.value)" placeholder="e.g. email">
          <div class="form-hint">Pre-fill this field via ?${q.prefillParam||'param'}= in the URL</div>
        </div>`;
      }
    }

    // Delete button
    html += `<div style="margin-top:16px">
      <button class="btn btn-danger btn-sm w-full" onclick="FB.removeQuestion('${q.id}')">Delete question</button>
    </div>`;

    return html;
  }

  function renderLogicPanel(q) {
    const isLayout = ['section-break', 'statement', 'page-break'].includes(q.type);
    if (isLayout) return `<div class="logic-empty">Logic rules don't apply to layout elements.</div>`;

    const rules = q.logic || [];
    let html = `<div style="font-size:12px;color:var(--text3);margin-bottom:12px;line-height:1.5">
      Show, skip, or redirect based on this question's answer.
    </div>`;

    if (rules.length === 0) {
      html += `<div class="logic-empty">No rules yet.</div>`;
    } else {
      rules.forEach((rule, ri) => {
        html += `<div class="logic-rule">
          <div class="logic-rule-header">
            Rule ${ri + 1}
            <button class="btn btn-ghost btn-sm" onclick="FB.removeLogicRule('${q.id}',${ri})" style="padding:2px 6px;font-size:11px">Remove</button>
          </div>
          <div style="font-size:12px;color:var(--text2)">
            If answer <strong>${rule.operator || 'equals'}</strong> <em>"${escHtml(String(rule.value||''))}"</em><br>
            → <strong>${rule.action?.type || 'skip_to'}</strong> ${rule.action?.targetQuestionId ? 'Q' + (questions.findIndex(q => q.id === rule.action.targetQuestionId) + 1) : ''}
          </div>
        </div>`;
      });
    }

    html += `<button class="btn btn-secondary btn-sm w-full" style="margin-top:8px" onclick="FB.addLogicRule('${q.id}')">+ Add rule</button>`;
    return html;
  }

  function renderSettingsPanel(q) {
    const isLayout = ['section-break', 'statement', 'page-break'].includes(q.type);
    if (isLayout) return `<div class="logic-empty" style="padding:16px 0">Layout elements don't have question-level settings.</div>`;

    return `
      <div class="fb-prop-group">
        <div class="fb-prop-label">Question ID</div>
        <input class="input" value="${escAttr(q.id)}" readonly style="color:var(--text3);font-family:var(--mono);font-size:11px">
        <div class="form-hint">Use this ID in API responses or branching logic.</div>
      </div>
      <div class="fb-prop-group">
        <div class="fb-prop-label">Internal Label</div>
        <input class="input" value="${escAttr(q.label||'')}" oninput="FB.updateQuestion('${q.id}','label',this.value)" placeholder="For your reference only">
      </div>`;
  }

  // ── RENDER PALETTE ────────────────────────────────────────────────────
  function renderPalette() {
    const el = document.getElementById('left-panel-add');
    if (!el) return;
    let html = '';
    for (const group of FB_GROUPS) {
      const types = Object.entries(FB_TYPES).filter(([_, t]) => t.cat === group.cat);
      html += `<div class="fb-type-group">
        <div class="fb-type-group-label">${group.label}</div>
        ${types.map(([key, t]) => `
          <div class="fb-type-item" onclick="FB.addQuestion('${key}')">
            <div class="fb-type-icon ${group.iconClass}">${t.icon}</div>
            ${t.label}
          </div>`).join('')}
      </div>`;
    }
    el.innerHTML = html;
  }

  // ── RENDER STRUCTURE PANEL ────────────────────────────────────────────
  function renderStructurePanel() {
    const el = document.getElementById('left-panel-structure');
    if (!el) return;
    let html = '';
    let pageNum = 1;
    let qNum = 0;

    html += `<div class="fb-structure-page">Page 1</div>`;

    questions.forEach(q => {
      if (q.type === 'page-break') {
        pageNum++;
        html += `<div class="fb-structure-page">Page ${pageNum}</div>`;
        return;
      }
      const isLayout = ['section-break', 'statement'].includes(q.type);
      if (!isLayout) qNum++;
      const typeInfo = FB_TYPES[q.type] || { label: q.type, icon: '?' };
      const label = q.type === 'section-break' ? (q.title || 'Section') :
                    q.type === 'statement' ? 'Statement' :
                    (q.question || 'Untitled');
      html += `<div class="fb-structure-item${selectedId === q.id ? ' active' : ''}" onclick="FB.selectQuestion('${q.id}');switchLeftTab('add')">
        <span class="item-num">${!isLayout ? qNum : ''}</span>
        <span style="font-size:11px;flex-shrink:0">${typeInfo.icon}</span>
        <span class="truncate" style="font-size:12px">${escHtml(label)}</span>
      </div>`;
    });

    if (questions.length === 0) html = `<div style="padding:16px 8px;font-size:12px;color:var(--text3)">No questions yet.</div>`;
    el.innerHTML = html;
  }

  // ── DRAG AND DROP ─────────────────────────────────────────────────────
  function initDrag() {
    const canvas = document.getElementById('fb-canvas');
    if (!canvas) return;

    let dragId = null;
    let dragIdx = null;

    // Only activate drag from handle mousedown
    canvas.addEventListener('mousedown', e => {
      const handle = e.target.closest('.fb-drag-handle');
      if (!handle) return;
      const card = handle.closest('[data-id]');
      if (card) card.draggable = true;
    });

    canvas.addEventListener('mouseup', () => {
      canvas.querySelectorAll('[data-id]').forEach(c => c.draggable = false);
    });

    canvas.addEventListener('dragstart', e => {
      const card = e.target.closest('[data-id]');
      if (!card || !card.draggable) return;
      dragId  = card.dataset.id;
      dragIdx = parseInt(card.dataset.idx, 10);
      e.dataTransfer.effectAllowed = 'move';
      requestAnimationFrame(() => card.classList.add('dragging'));
    });

    canvas.addEventListener('dragover', e => {
      e.preventDefault();
      if (!dragId) return;
      e.dataTransfer.dropEffect = 'move';
      const target = e.target.closest('[data-id]');
      canvas.querySelectorAll('[data-id]').forEach(c => {
        c.classList.remove('drag-over-above', 'drag-over-below');
      });
      if (target && target.dataset.id !== dragId) {
        const rect = target.getBoundingClientRect();
        const above = e.clientY < rect.top + rect.height / 2;
        target.classList.add(above ? 'drag-over-above' : 'drag-over-below');
      }
    });

    canvas.addEventListener('dragleave', e => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        canvas.querySelectorAll('[data-id]').forEach(c => {
          c.classList.remove('drag-over-above', 'drag-over-below');
        });
      }
    });

    canvas.addEventListener('drop', e => {
      e.preventDefault();
      if (!dragId) return;
      const target = e.target.closest('[data-id]');
      if (!target || target.dataset.id === dragId) return;

      const fromIdx = questions.findIndex(q => q.id === dragId);
      let toIdx = questions.findIndex(q => q.id === target.dataset.id);
      const rect = target.getBoundingClientRect();
      if (e.clientY > rect.top + rect.height / 2) toIdx++;

      moveQuestion(fromIdx, toIdx);
    });

    canvas.addEventListener('dragend', () => {
      canvas.querySelectorAll('[data-id]').forEach(c => {
        c.classList.remove('dragging', 'drag-over-above', 'drag-over-below');
        c.draggable = false;
      });
      dragId = null;
    });
  }

  // ── PREVIEW ───────────────────────────────────────────────────────────
  function openPreview() {
    previewPage = 0;
    convPage = 0;
    document.getElementById('preview-overlay').classList.add('open');
    renderPreview();
  }

  function closePreview() {
    document.getElementById('preview-overlay').classList.remove('open');
  }

  function setPreviewMode(mode, el) {
    previewMode = mode;
    previewPage = 0;
    convPage = 0;
    document.querySelectorAll('.preview-mode-tab').forEach(t => t.classList.remove('active'));
    if (el) el.classList.add('active');
    renderPreview();
  }

  function renderPreview() {
    const body = document.getElementById('preview-body');
    const progBar = document.getElementById('prev-progress-bar');
    if (!body) return;

    // Get real questions (no layout-only items) for conversational mode
    const realQs = questions.filter(q => !['page-break', 'section-break', 'statement'].includes(q.type));
    const pages = buildPages();

    if (previewMode === 'single') {
      progBar.style.display = 'none';
      body.innerHTML = `<div class="prev-single">
        <div class="prev-form-title">${escHtml(title)}</div>
        ${desc ? `<div class="prev-form-desc">${escHtml(desc)}</div>` : ''}
        ${questions.filter(q => q.type !== 'page-break').map(q => renderPreviewQ(q)).join('')}
        <button class="btn btn-primary" style="margin-top:8px">Submit</button>
      </div>`;

    } else if (previewMode === 'multi') {
      const page = pages[previewPage] || [];
      const progress = pages.length > 1 ? ((previewPage) / pages.length * 100) : 0;
      progBar.style.display = '';
      document.getElementById('prev-progress-fill').style.width = progress + '%';
      body.innerHTML = `<div class="prev-multi">
        <div class="prev-multi-content">
          ${page.map(q => renderPreviewQ(q)).join('')}
        </div>
        <div class="prev-multi-footer">
          <span class="prev-page-indicator">Page ${previewPage + 1} of ${pages.length}</span>
          <div style="display:flex;gap:8px">
            ${previewPage > 0 ? `<button class="btn btn-secondary btn-sm" onclick="FB._prevPage()">← Back</button>` : ''}
            ${previewPage < pages.length - 1
              ? `<button class="btn btn-primary btn-sm" onclick="FB._nextPage(${pages.length})">Continue →</button>`
              : `<button class="btn btn-primary btn-sm">Submit</button>`}
          </div>
        </div>
      </div>`;

    } else if (previewMode === 'conv') {
      const q = realQs[convPage];
      const progress = realQs.length > 0 ? (convPage / realQs.length * 100) : 0;
      progBar.style.display = '';
      document.getElementById('prev-progress-fill').style.width = progress + '%';
      if (!q) {
        body.innerHTML = `<div class="prev-conv"><div class="prev-conv-q" style="font-size:20px">Thank you! 🎉</div></div>`;
      } else {
        body.innerHTML = `<div class="prev-conv">
          <div class="prev-conv-q">${escHtml(q.question || 'Untitled question')}${q.required ? ' <span style="color:var(--danger)">*</span>' : ''}</div>
          ${q.hint ? `<div class="prev-conv-hint">${escHtml(q.hint)}</div>` : ''}
          <div style="width:100%;max-width:420px">${renderPreviewQInput(q)}</div>
          <div class="prev-conv-nav">
            ${convPage > 0 ? `<button class="btn btn-secondary btn-sm" onclick="FB._convPrev()">↑</button>` : ''}
            <button class="btn btn-primary btn-sm" onclick="FB._convNext(${realQs.length})">
              ${convPage < realQs.length - 1 ? 'OK →' : 'Submit →'}
            </button>
          </div>
          <div class="prev-conv-bottom">Press Enter ↵</div>
        </div>`;
      }
    }

    // Wire up preview interactions (selection toggling)
    body.querySelectorAll('.prev-option').forEach(el => {
      el.onclick = () => {
        const isMulti = el.closest('[data-multi]');
        if (!isMulti) el.closest('.prev-options')?.querySelectorAll('.prev-option').forEach(o => o.classList.remove('selected'));
        el.classList.toggle('selected');
      };
    });
  }

  function _prevPage() { previewPage = Math.max(0, previewPage - 1); renderPreview(); }
  function _nextPage(total) { previewPage = Math.min(total - 1, previewPage + 1); renderPreview(); }
  function _convPrev() { convPage = Math.max(0, convPage - 1); renderPreview(); }
  function _convNext(total) { convPage = Math.min(total, convPage + 1); renderPreview(); }

  function buildPages() {
    const pages = [[]];
    questions.forEach(q => {
      if (q.type === 'page-break') pages.push([]);
      else pages[pages.length - 1].push(q);
    });
    return pages.filter(p => p.length > 0);
  }

  function renderPreviewQ(q) {
    if (q.type === 'section-break') {
      return `<div class="prev-section-break">
        <div class="prev-section-title">${escHtml(q.title || '')}</div>
        ${q.desc ? `<div class="prev-section-desc">${escHtml(q.desc)}</div>` : ''}
      </div>`;
    }
    if (q.type === 'statement') {
      return `<div class="prev-question"><div style="font-size:14px;color:var(--text2);font-style:italic">${escHtml(q.text || '')}</div></div>`;
    }
    return `<div class="prev-question">
      <div class="prev-q-label">${escHtml(q.question || 'Untitled')}${q.required ? ' <span class="prev-q-required">*</span>' : ''}</div>
      ${q.hint ? `<div class="prev-q-hint">${escHtml(q.hint)}</div>` : ''}
      ${renderPreviewQInput(q)}
    </div>`;
  }

  function renderPreviewQInput(q) {
    switch (q.type) {
      case 'short-text': case 'email': case 'phone':
        return `<input class="prev-input" type="text" placeholder="${escAttr(FB_TYPES[q.type]?.placeholder||'')}">`;
      case 'number':
        return `<input class="prev-input" type="number" placeholder="0">`;
      case 'long-text':
        return `<textarea class="prev-input prev-textarea" placeholder="Your answer…"></textarea>`;
      case 'single-choice': {
        const opts = q.opts || [];
        return `<div class="prev-options">${opts.map(o => `
          <div class="prev-option" onclick="this.closest('.prev-options').querySelectorAll('.prev-option').forEach(x=>x.classList.remove('selected'));this.classList.add('selected')">
            <div class="prev-option-dot"></div>${escHtml(o)}
          </div>`).join('')}
          ${q.allowOther ? `<div class="prev-option"><div class="prev-option-dot"></div>Other: <input class="prev-input" style="margin-left:8px;padding:3px 8px;width:auto;flex:1" placeholder="Please specify"></div>` : ''}
        </div>`;
      }
      case 'multi-choice': {
        const opts = q.opts || [];
        return `<div class="prev-options" data-multi="1">${opts.map(o => `
          <div class="prev-option" onclick="this.classList.toggle('selected')">
            <div class="prev-option-sq">✓</div>${escHtml(o)}
          </div>`).join('')}
        </div>`;
      }
      case 'dropdown': {
        const opts = q.opts || [];
        return `<select class="prev-select"><option value="">Select…</option>${opts.map(o => `<option>${escHtml(o)}</option>`).join('')}</select>`;
      }
      case 'nps':
        return `<div>
          <div class="prev-nps">${[0,1,2,3,4,5,6,7,8,9,10].map(n => {
            const cls = n <= 6 ? 'det' : n <= 8 ? 'pass' : 'prom';
            return `<div class="prev-nps-btn" onclick="this.parentElement.querySelectorAll('.prev-nps-btn').forEach(b=>b.className='prev-nps-btn');this.classList.add('sel-${cls}')">${n}</div>`;
          }).join('')}</div>
          <div class="prev-nps-labels"><span>${escHtml(q.low||'Not at all likely')}</span><span>${escHtml(q.high||'Extremely likely')}</span></div>
        </div>`;
      case 'star-rating': {
        const stars = q.max || 5;
        const id = 'stars_' + q.id;
        return `<div class="prev-stars" id="${id}">${Array.from({length:stars},(_,i)=>`<span class="prev-star" data-val="${i+1}" onclick="[...document.getElementById('${id}').children].forEach((s,j)=>s.classList.toggle('lit',j<=${i}))"  >★</span>`).join('')}</div>`;
      }
      case 'numeric-rating': {
        const mn = q.min??1, mx = q.max??5;
        return `<div class="rating-row">${Array.from({length:mx-mn+1},(_,i)=>`<div class="rating-btn" onclick="this.parentElement.querySelectorAll('.rating-btn').forEach(b=>b.classList.remove('selected'));this.classList.add('selected')">${mn+i}</div>`).join('')}</div>`;
      }
      case 'slider':
        return `<div class="prev-slider-wrap">
          <input class="prev-slider" type="range" min="${q.min??0}" max="${q.max??100}" step="${q.step??1}" value="${q.min??0}" oninput="this.nextElementSibling.textContent=this.value">
          <div class="prev-slider-val">${q.min??0}</div>
        </div>`;
      case 'matrix': case 'likert': {
        const rows = q.rows||[]; const cols = q.cols||[];
        return `<table class="prev-matrix">
          <thead><tr><th></th>${cols.map(c=>`<th>${escHtml(c)}</th>`).join('')}</tr></thead>
          <tbody>${rows.map((r,ri)=>`<tr><td>${escHtml(r)}</td>${cols.map((_,ci)=>`<td><input type="radio" name="mat_${q.id}_${ri}" ${q.multiSelect?'type="checkbox"':''}></td>`).join('')}</tr>`).join('')}</tbody>
        </table>`;
      }
      case 'name':
        return `<div class="prev-name-fields"><div><div class="prev-field-label">First name</div><input class="prev-input"></div><div><div class="prev-field-label">Last name</div><input class="prev-input"></div></div>`;
      case 'address':
        return `<div style="display:flex;flex-direction:column;gap:8px"><input class="prev-input" placeholder="Street address"><input class="prev-input" placeholder="City"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><input class="prev-input" placeholder="State/Province"><input class="prev-input" placeholder="ZIP/Postal"></div></div>`;
      case 'date': case 'time':
        return `<input class="prev-date" type="${q.type}" style="max-width:220px">`;
      case 'file-upload':
        return `<div class="prev-upload"><div class="prev-upload-icon">📎</div><div class="prev-upload-text">Drop files here or <strong>browse</strong></div></div>`;
      case 'signature':
        return `<div class="prev-signature">✒ Sign here</div>`;
      default:
        return `<input class="prev-input" type="text">`;
    }
  }

  // ── MATRIX HELPERS ────────────────────────────────────────────────────
  function updateRow(id, idx, val) {
    const q = questions.find(q => q.id === id);
    if (!q || !q.rows) return;
    q.rows[idx] = val; setDirty();
  }
  function removeRow(id, idx) {
    const q = questions.find(q => q.id === id);
    if (!q || !q.rows || q.rows.length <= 2) return;
    q.rows.splice(idx, 1); setDirty(); render(); selectQuestion(id);
  }
  function updateCol(id, idx, val) {
    const q = questions.find(q => q.id === id);
    if (!q || !q.cols) return;
    q.cols[idx] = val; setDirty();
  }
  function removeCol(id, idx) {
    const q = questions.find(q => q.id === id);
    if (!q || !q.cols || q.cols.length <= 2) return;
    q.cols.splice(idx, 1); setDirty(); render(); selectQuestion(id);
  }

  // ── LOGIC HELPERS ─────────────────────────────────────────────────────
  function addLogicRule(id) {
    const q = questions.find(q => q.id === id);
    if (!q) return;
    if (!q.logic) q.logic = [];
    q.logic.push({ id: newId(), operator: 'equals', value: '', conditionLogic: 'all', action: { type: 'skip_to', targetQuestionId: null } });
    setDirty(); renderRightPanel();
  }
  function removeLogicRule(id, ruleIdx) {
    const q = questions.find(q => q.id === id);
    if (!q || !q.logic) return;
    q.logic.splice(ruleIdx, 1); setDirty(); renderRightPanel();
  }

  // ── VALIDATION HELPERS ────────────────────────────────────────────────
  function updateValidation(id, type) {
    const q = questions.find(q => q.id === id);
    if (!q) return;
    q.validation = type ? { type, value: '' } : null;
    setDirty(); renderRightPanel();
  }
  function updateValidationValue(id, val) {
    const q = questions.find(q => q.id === id);
    if (!q || !q.validation) return;
    q.validation.value = val; setDirty();
  }

  // ── MISC ──────────────────────────────────────────────────────────────
  function updateCount() {
    const el = document.getElementById('fb-q-count');
    if (!el) return;
    const realQs = questions.filter(q => !['page-break','section-break','statement'].includes(q.type)).length;
    const pages  = questions.filter(q => q.type === 'page-break').length + 1;
    el.textContent = `${realQs} question${realQs !== 1 ? 's' : ''} · ${pages} page${pages !== 1 ? 's' : ''}`;
  }

  function scrollToSelected() {
    setTimeout(() => {
      const el = document.querySelector('.fb-question.selected');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  return {
    init, setTitle, save,
    addQuestion, removeQuestion, duplicateQuestion, selectQuestion,
    updateQuestion, addOption, removeOption, updateOption,
    addRow, removeRow, updateRow, addCol, removeCol, updateCol,
    moveQuestion, getQuestions,
    setRightTab, render, renderRightPanel, renderStructurePanel,
    openPreview, closePreview, setPreviewMode,
    addLogicRule, removeLogicRule,
    updateValidation, updateValidationValue,
    _prevPage, _nextPage, _convPrev, _convNext,
  };
})();

// ── HELPERS ──────────────────────────────────────────────────────────────
function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function escAttr(s) {
  return String(s).replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
function propGroup(label, inputHtml, noWrap) {
  if (noWrap) return `<div class="fb-prop-label">${label}</div>${inputHtml}`;
  return `<div class="fb-prop-group"><div class="fb-prop-label">${label}</div>${inputHtml}</div>`;
}
