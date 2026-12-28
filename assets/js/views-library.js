/* =========================================================
   Miftah — shared page bits, project workshop, glossary
   ========================================================= */
function renderFooter() {
  return `<footer class="site-footer">
    <div class="footer-brand">${logoSvg(36)}<div><strong>${esc(t('brand.name'))}</strong><span>${esc(t('brand.tag'))}</span></div></div>
    <p>${esc(t('footer.note'))}</p>
    <div class="footer-links">
      <a href="#/lesson/servo">07 · ${esc(t('side.lesson1'))}</a>
      <a href="#/lesson/motors">08 · ${esc(t('side.lesson2'))}</a>
      <a href="#/quizzes">${esc(t('side.quizzes'))}</a>
      ${dlBtnHtml('dl-foot-btn', 'dl.short')}
      ${igBtnHtml('ig-foot-btn')}
    </div>
  </footer>`;
}

function pageHead(eyebrow, title, lead, extra = '') {
  return `<header class="page-head">
    <div class="eyebrow"><span class="dot"></span>${esc(eyebrow)}</div>
    <h1>${esc(title)}</h1>
    ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
    ${extra}
  </header>`;
}

/* ---------------- project workshop page ---------------- */
function projectCardHtml(p) {
  return `<article class="project-card accent-${p.accent}">
      <div class="project-top">
        <span class="project-ico">${I(p.icon)}</span>
        <span class="project-lesson">${esc(t('project.lessonTag', { n: p.num }))}</span>
      </div>
      <div class="project-meta">
        <span>${I('clock')}${esc(t('common.minutes', { n: p.minutes }))}</span>
        <span>${I('gauge')}${esc(L(p.level))}</span>
      </div>
      <h3>${esc(L(p.title))}</h3>
      <p>${esc(L(p.summary))}</p>
      <button class="btn btn-soft project-open" type="button" data-project="${p.id}">${esc(t('common.openProject'))}${arrow('right')}</button>
    </article>`;
}

function projectsGridHtml() {
  const list = PROJECTS.filter(p => state.projectFilter === 'all' || p.lesson === state.projectFilter);
  if (!list.length) return `<div class="empty-state">${I('projects')}<p>${esc(t('projectsPage.empty'))}</p></div>`;
  return list.map(projectCardHtml).join('');
}

function renderProjectsPage() {
  const filters = [
    ['all', t('common.all')], ['servo', t('common.servoCat')], ['motors', t('common.motorsCat')]
  ];
  const count = PROJECTS.filter(p => state.projectFilter === 'all' || p.lesson === state.projectFilter).length;
  return `<div class="page page-projects">
    ${pageHead(t('projectsPage.eyebrow'), t('projectsPage.title'), t('projectsPage.lead'))}
    <div class="filter-row">
      <div class="filter-chips" id="projectFilters" role="group" aria-label="${esc(t('common.all'))}">
        ${filters.map(([v, label]) => `<button type="button" class="filter-chip ${state.projectFilter === v ? 'is-active' : ''}" data-filter="${v}">${esc(label)}</button>`).join('')}
      </div>
      <span class="filter-count" id="projectCount">${esc(t('projectsPage.count', { n: count }))}</span>
    </div>
    <div class="projects-grid" id="projectsGrid">${projectsGridHtml()}</div>
    <div class="callout callout-info projects-note">
      <span class="callout-ico">${I('shield')}</span>
      <div><strong>${esc(t('projectsPage.noteTitle'))}</strong><p>${esc(t('projectsPage.noteText'))}</p></div>
    </div>
    ${renderFooter()}
  </div>`;
}

function bindProjectsPage() {
  $$('#projectFilters [data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.projectFilter = btn.dataset.filter;
      $$('#projectFilters [data-filter]').forEach(b => b.classList.toggle('is-active', b === btn));
      const grid = $('#projectsGrid');
      if (grid) grid.innerHTML = projectsGridHtml();
      const count = PROJECTS.filter(p => state.projectFilter === 'all' || p.lesson === state.projectFilter).length;
      const c = $('#projectCount');
      if (c) c.textContent = t('projectsPage.count', { n: count });
    });
  });
}

/* ---------------- project modal ---------------- */
function renderProjectModalHtml(p) {
  return `<div class="modal-scrim" data-close-modal="scrim">
    <article class="modal-card accent-${p.accent}" role="dialog" aria-modal="true" aria-labelledby="projectModalTitle">
      <button class="modal-close" type="button" data-action="close-modal" data-close-modal aria-label="${esc(t('project.close'))}">${I('close')}</button>
      <header class="modal-hero">
        <div class="modal-badge"><span class="project-ico">${I(p.icon)}</span><span>${esc(t('project.lessonTag', { n: p.num }))}</span></div>
        <h2 id="projectModalTitle">${esc(L(p.title))}</h2>
        <p>${esc(L(p.summary))}</p>
        <div class="project-meta modal-meta">
          <span>${I('clock')}${esc(t('common.minutes', { n: p.minutes }))}</span>
          <span>${I('gauge')}${esc(L(p.level))}</span>
        </div>
      </header>
      <div class="modal-body">
        <section class="modal-section">
          <h3>${I('layers')}${esc(t('project.components'))}</h3>
          <div class="component-chips">${p.components.map((c, i) => `<span>${esc(typeof c === 'string' ? c : L(c))}</span>`).join('')}</div>
        </section>
        <section class="modal-section">
          <h3>${I('wrench')}${esc(t('project.steps'))}</h3>
          <ol class="modal-steps">${p.steps.map((s, i) => `<li><span class="step-num">${i + 1}</span><div><strong>${esc(L(s.title))}</strong><p>${esc(L(s.text))}</p></div></li>`).join('')}</ol>
        </section>
        <section class="modal-section">
          <h3>${I('code')}${esc(t('project.code'))}</h3>
          ${renderCodeWindow(p.code, { file: p.id.replace(/-/g, '_') + '.ino', extraClass: 'code-window-modal' })}
        </section>
        <section class="challenge-box">
          <span class="callout-ico">${I('rocket')}</span>
          <div><strong>${esc(t('project.challengeTitle'))}</strong><p>${esc(L(p.challenge))}</p></div>
        </section>
      </div>
    </article>
  </div>`;
}

function bindProjectModalCode() {
  const p = PROJECTS.find(x => x.id === state.openProject);
  if (!p) return;
  const btn = $('#modalRoot [data-copy-btn]');
  bindCopyButton(btn, p.code);
}

/* ---------------- glossary ---------------- */
function glossaryListHtml() {
  const q = state.glossaryQuery.trim().toLowerCase();
  const list = GLOSSARY.filter(item => {
    if (state.glossaryCat === 'servo' && !(item.cat === 'servo' || item.cat === 'both')) return false;
    if (state.glossaryCat === 'motors' && !(item.cat === 'motors' || item.cat === 'both')) return false;
    if (!q) return true;
    const hay = [item.term.ar, item.term.fr, item.term.en, item.def.ar, item.def.fr, item.def.en].join(' ').toLowerCase();
    return hay.includes(q);
  });
  if (!list.length) return `<div class="empty-state">${I('search')}<p>${esc(t('glossary.empty'))}</p></div>`;
  return list.map(item => {
    const catLabel = item.cat === 'servo' ? t('glossary.servo') : item.cat === 'motors' ? t('glossary.motors') : t('common.all');
    return `<article class="gloss-card cat-${item.cat}">
      <div class="gloss-top"><span class="gloss-tag">${esc(catLabel)}</span><span class="gloss-mark">${I(item.cat === 'motors' ? 'motor' : item.cat === 'servo' ? 'servo' : 'bolt')}</span></div>
      <h3>${esc(L(item.term))}</h3>
      <p>${esc(L(item.def))}</p>
    </article>`;
  }).join('');
}

function renderGlossaryPage() {
  const filters = [
    ['all', t('glossary.all')], ['servo', t('glossary.servo')], ['motors', t('glossary.motors')]
  ];
  return `<div class="page page-glossary">
    ${pageHead(t('glossary.eyebrow'), t('glossary.title'), t('glossary.lead'))}
    <div class="glossary-tools">
      <label class="search-box">
        <span>${I('search')}</span>
        <input type="search" id="glossarySearch" value="${esc(state.glossaryQuery)}" placeholder="${esc(t('glossary.searchPlaceholder'))}" autocomplete="off" aria-label="${esc(t('glossary.searchPlaceholder'))}">
      </label>
      <div class="filter-chips" id="glossaryFilters" role="group">
        ${filters.map(([v, label]) => `<button type="button" class="filter-chip ${state.glossaryCat === v ? 'is-active' : ''}" data-gcat="${v}">${esc(label)}</button>`).join('')}
      </div>
    </div>
    <div class="gloss-count" id="glossCount"></div>
    <div class="glossary-grid" id="glossaryGrid">${glossaryListHtml()}</div>
    ${renderFooter()}
  </div>`;
}
function glossaryCountHtml() {
  const grid = document.getElementById('glossaryGrid');
  const n = grid ? grid.querySelectorAll('.gloss-card').length : 0;
  const el = document.getElementById('glossCount');
  if (el) el.textContent = t('glossary.count', { n });
}

function bindGlossaryPage() {
  const input = $('#glossarySearch');
  const refresh = () => {
    const grid = $('#glossaryGrid');
    if (grid) grid.innerHTML = glossaryListHtml();
    glossaryCountHtml();
  };
  glossaryCountHtml();
  if (input) {
    input.addEventListener('input', () => { state.glossaryQuery = input.value; refresh(); });
  }
  $$('#glossaryFilters [data-gcat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.glossaryCat = btn.dataset.gcat;
      $$('#glossaryFilters [data-gcat]').forEach(b => b.classList.toggle('is-active', b === btn));
      refresh();
    });
  });
}
