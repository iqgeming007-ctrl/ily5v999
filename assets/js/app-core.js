/* =========================================================
   Miftah — application core: state, routing, shell, events
   ========================================================= */
const PERSIST_KEY = 'miftah.persist.v1';
const DEFAULT_PROGRESS = {
  lessons: { servo: false, motors: false },
  quiz: {
    servo: { best: null, attempts: 0 },
    l298n: { best: null, attempts: 0 },
    final: { best: null, attempts: 0 }
  }
};

const state = {
  lang: 'ar',
  theme: 'light',
  prefs: { accent: 'orange', font: 'md', motion: 'normal', simple: true, sound: true, soundPack: 'studio' },
  notes: '',
  overlay: null,
  progress: JSON.parse(JSON.stringify(DEFAULT_PROGRESS)),
  quizSessions: {},
  lastRoute: null,
  servoSim: { mode: 'manual', angle: 0, running: false },
  motorSim: {
    mode: 'preset', move: 'stop', speed: 190, running: false,
    manualA: { dir: 'forward', speed: 180 },
    manualB: { dir: 'forward', speed: 180 }
  },
  servoCodeTab: 0,
  motorCodeTab: 0,
  barrierDemoOpen: false,
  wiring: { servo: 'signal', motors: 'ena' },
  projectFilter: 'all',
  glossaryCat: 'all',
  glossaryQuery: '',
  openProject: null
};

let timers = [];
let runGeneration = 0;
let activeObservers = [];

/* ---------- tiny helpers ---------- */
function $(sel, root = document) { return root.querySelector(sel); }
function $$(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }
function L(v) {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  return v[state.lang] != null ? v[state.lang] : (v.ar != null ? v.ar : '');
}
function t(key, vars = {}) {
  const raw = UI[key];
  let s = raw ? L(raw) : key;
  return s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function sleep(ms) { return new Promise(resolve => { const id = setTimeout(resolve, ms); timers.push(id); }); }
function isRTL() { return state.lang === 'ar' || state.lang === 'ma'; }
function arrow(dir = 'right') { return I(dir === 'right' ? 'arrowRight' : 'arrowLeft', dir === 'right' ? 'flip-rtl' : 'flip-rtl'); }

/* ---------- Instagram follow button (handle ilyasv999) — shared by topbar, sidebar, footer ---------- */
const IG_HANDLE = 'ilyasv999';
const IG_URL = 'https://www.instagram.com/' + IG_HANDLE + '/';
function igBtnHtml(cls = '') {
  const follow = t('ig.follow');
  return `<a class="ig-btn ${cls}" href="${IG_URL}" target="_blank" rel="noopener noreferrer" aria-label="${esc(follow)}: ${IG_HANDLE}" title="${esc(follow)} · ${IG_HANDLE}">${I('instagram')}<span dir="ltr">${IG_HANDLE}</span>${I('external', 'ig-ext flip-rtl')}</a>`;
}

/* ---------- Download the Windows app (GitHub Releases asset) — hidden inside the .exe itself ---------- */
const DL_URL = 'https://github.com/iqgeming007-ctrl/ily5v999/releases/latest/download/ILY@5v999.exe';
function dlBtnHtml(cls = '', labelKey = 'dl.short', extra = '') {
  const label = t(labelKey);
  const tip = t('dl.aria');
  return `<a class="dl-btn ${cls}" href="${DL_URL}" target="_blank" rel="noopener noreferrer" aria-label="${esc(tip)}" title="${esc(tip)}">${I('download')}<span>${esc(label)}</span>${extra}</a>`;
}

/* ---------- persistence ---------- */
function loadSaved() {
  try {
    const raw = localStorage.getItem(PERSIST_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (['ar', 'ma', 'fr', 'en'].includes(saved.lang)) state.lang = saved.lang;
    if (['light', 'dark'].includes(saved.theme)) state.theme = saved.theme;
    if (saved.prefs && typeof saved.prefs === 'object') {
      if (['orange', 'teal', 'violet', 'ocean'].includes(saved.prefs.accent)) state.prefs.accent = saved.prefs.accent;
      if (['sm', 'md', 'lg'].includes(saved.prefs.font)) state.prefs.font = saved.prefs.font;
      if (['normal', 'reduced'].includes(saved.prefs.motion)) state.prefs.motion = saved.prefs.motion;
      if (typeof saved.prefs.simple === 'boolean') state.prefs.simple = saved.prefs.simple;
      if (typeof saved.prefs.sound === 'boolean') state.prefs.sound = saved.prefs.sound;
      if (['studio', 'marimba', 'minimal'].includes(saved.prefs.soundPack)) state.prefs.soundPack = saved.prefs.soundPack;
    }
    if (typeof saved.notes === 'string') state.notes = saved.notes;
    if (saved.progress) {
      const p = saved.progress;
      if (p.lessons) {
        state.progress.lessons.servo = !!p.lessons.servo;
        state.progress.lessons.motors = !!p.lessons.motors;
      }
      if (p.quiz) {
        Object.keys(state.progress.quiz).forEach(id => {
          const q = p.quiz[id];
          if (q) {
            state.progress.quiz[id].best = typeof q.best === 'number' ? q.best : null;
            state.progress.quiz[id].attempts = typeof q.attempts === 'number' ? q.attempts : 0;
          }
        });
      }
    }
  } catch (err) { /* private mode or corrupted data: start fresh */ }
}
function persist() {
  try {
    localStorage.setItem(PERSIST_KEY, JSON.stringify({
      lang: state.lang, theme: state.theme, prefs: state.prefs, notes: state.notes, progress: state.progress
    }));
  } catch (err) { /* ignore */ }
}
function saveProgress() { persist(); }

/* ---------- routing ---------- */
function getRoute() {
  const raw = (location.hash || '#/home').replace(/^#\/?/, '');
  const parts = raw.split('?')[0].split('/').filter(Boolean);
  const page = parts[0] || 'home';
  const param = parts[1] || '';
  return { page, param, path: param ? page + '/' + param : page };
}
function renderRoute(route) {
  switch (route.page) {
    case 'home': return renderHomePage();
    case 'lesson': return LESSONS[route.param] ? renderLessonPage(route.param) : renderHomePage();
    case 'projects': return renderProjectsPage();
    case 'quizzes': return renderQuizzesPage();
    case 'quiz': return QUIZZES[route.param] ? renderQuizPage(route.param) : renderQuizzesPage();
    case 'glossary': return renderGlossaryPage();
    default: return renderHomePage();
  }
}
function bindRoute(route) {
  switch (route.page) {
    case 'home': if (typeof bindHomePage === 'function') bindHomePage(); break;
    case 'lesson': if (LESSONS[route.param]) bindLessonPage(route.param); break;
    case 'projects': bindProjectsPage(); break;
    case 'quizzes': if (typeof bindQuizzesPage === 'function') bindQuizzesPage(); break;
    case 'quiz': if (QUIZZES[route.param]) bindQuizPage(route.param); break;
    case 'glossary': bindGlossaryPage(); break;
    default: break;
  }
}

/* ---------- shell: sidebar + topbar ---------- */
function renderSidebar(active) {
  const done = (state.progress.lessons.servo ? 1 : 0) + (state.progress.lessons.motors ? 1 : 0);
  const pct = Math.round((done / 2) * 100);
  const countText = done === 0 ? t('side.progressCountZero') : (done === 2 ? t('side.progressCountAll') : t('side.progressCount', { done }));
  const item = (key, href, iconName, title, sub, extra = '') => {
    const cls = ['side-link', active === key ? 'is-active' : ''].join(' ');
    return `<a class="${cls}" href="${href}" data-nav="${key}">
      <span class="side-ico">${I(iconName)}</span>
      <span class="side-txt"><strong>${title}</strong>${sub ? `<small>${sub}</small>` : ''}</span>${extra}
    </a>`;
  };
  const renderLessonLink = (key) => {
    const doneLesson = state.progress.lessons[key];
    const isActive = active === key;
    const num = key === 'servo' ? '07' : '08';
    const icon = key === 'servo' ? 'servo' : 'motor';
    const title = t(key === 'servo' ? 'side.lesson1' : 'side.lesson2');
    const sub = t(key === 'servo' ? 'side.lesson1Sub' : 'side.lesson2Sub');
    return `<a class="side-link side-lesson ${isActive ? 'is-active' : ''} ${doneLesson ? 'is-done' : ''}" href="#/lesson/${key}" data-nav="${key}">
      <span class="side-ico side-ico-accent ${key}">${I(icon)}</span>
      <span class="side-txt"><strong>${title}</strong><small>${sub}</small></span>
      <span class="side-num">${doneLesson ? I('check') : num}</span>
    </a>`;
  };
  const html = `
    <div class="sidebar-top">
      <a class="brand" href="#/home" aria-label="${esc(t('brand.name'))}">
        <span class="brand-mark">${logoSvg(44)}</span>
        <span class="brand-text"><strong>${esc(t('brand.name'))}</strong><small>${esc(t('brand.tag'))}</small></span>
      </a>
      <button class="side-close" data-close-nav aria-label="${esc(t('side.closeMenu'))}">${I('close')}</button>
    </div>
    ${igBtnHtml('ig-side-btn')}
    ${dlBtnHtml('dl-side-btn', 'dl.short', '<small dir="ltr">Windows</small>')}
    <nav class="side-nav" aria-label="${esc(t('side.learn'))}">
      <p class="side-label">${esc(t('side.learn'))}</p>
      ${item('home', '#/home', 'home', t('side.overview'), t('side.overviewSub'))}
      ${renderLessonLink('servo')}
      ${renderLessonLink('motors')}
      <p class="side-label">${esc(t('side.practice'))}</p>
      ${item('projects', '#/projects', 'projects', t('side.projects'), '')}
      ${item('quizzes', '#/quizzes', 'quiz', t('side.quizzes'), '')}
      ${item('glossary', '#/glossary', 'glossary', t('side.glossary'), '')}
    </nav>
    <div class="side-bottom">
      <div class="side-progress">
        <div class="sp-head"><span>${esc(t('side.progressTitle'))}</span><strong>${pct}%</strong></div>
        <div class="sp-bar"><span style="width:${pct}%"></span></div>
        <p class="sp-count">${esc(countText)}</p>
        <div class="sp-dots">
          <span class="${state.progress.lessons.servo ? 'done' : ''}">07</span>
          <i></i>
          <span class="${state.progress.lessons.motors ? 'done' : ''}">08</span>
        </div>
      </div>
      <div class="side-tools">
        <button class="side-reset" data-open-overlay="search">${I('search')}<span>${esc(t('top.search'))}</span></button>
        <button class="side-reset" data-open-overlay="notes">${I('note')}<span>${esc(t('top.notes'))}</span></button>
      </div>
      <button class="side-reset side-opt-btn" data-open-overlay="settings">${I('settings')}<span>${esc(t('top.settings'))}</span></button>
      <button class="side-reset" data-action="reset">${I('trash')}<span>${esc(t('side.reset'))}</span></button>
      <p class="side-foot">${esc(t('side.footer'))}</p>
    </div>`;
  $('#sidebar').innerHTML = html;
}

function topbarInfo(route) {
  if (route.page === 'lesson' && LESSONS[route.param]) {
    const les = LESSONS[route.param];
    return { eyebrow: t('topbar.learnEyebrow'), title: t('common.lessonOf', { n: les.num }) + ' · ' + L(route.param === 'servo' ? UI['side.lesson1'] : UI['side.lesson2']) };
  }
  if (route.page === 'projects') return { eyebrow: t('topbar.practiceEyebrow'), title: t('side.projects') };
  if (route.page === 'glossary') return { eyebrow: t('topbar.practiceEyebrow'), title: t('side.glossary') };
  if (route.page === 'quizzes') return { eyebrow: t('topbar.quizEyebrow'), title: t('topbar.quizTitle') };
  if (route.page === 'quiz' && QUIZZES[route.param]) {
    const qz = QUIZZES[route.param];
    return { eyebrow: t('topbar.quizEyebrow'), title: qz.kind === 'final' ? t('topbar.examTitle') : L(qz.title) };
  }
  return { eyebrow: t('topbar.homeEyebrow'), title: t('topbar.homeTitle') };
}

function renderTopbar(info) {
  const themeLabel = state.theme === 'dark' ? t('topbar.themeToLight') : t('topbar.themeToDark');
  const langs = [['ar', 'العربية'], ['ma', 'الدارجة المغربية'], ['fr', 'Français'], ['en', 'English']];
  const opts = langs.map(([code, label]) => `<option value="${code}" ${state.lang === code ? 'selected' : ''}>${label}</option>`).join('');
  $('#topbar').innerHTML = `
    <button class="icon-btn menu-btn" id="menuBtn" aria-label="${esc(t('topbar.menu'))}" aria-expanded="false">${I('menu')}</button>
    <a class="mobile-brand" href="#/home" aria-label="${esc(t('brand.name'))}">${logoSvg(34)}</a>
    <div class="topbar-title"><span>${esc(info.eyebrow)}</span><strong>${esc(info.title)}</strong></div>
    <div class="topbar-actions">
      ${igBtnHtml('ig-top-btn')}
      <button class="tts-top-btn" id="ttsBtn" type="button" aria-pressed="false" aria-label="${esc(t('tts.btn'))}" title="${esc(t('tts.btnTip'))}">${I('volumeOn')}<span>${esc(t('tts.short'))}</span></button>
      <button class="icon-btn top-tool-btn" id="searchBtn" aria-label="${esc(t('top.search'))}" title="${esc(t('top.search'))} (Ctrl+K)">${I('search')}</button>
      <button class="icon-btn top-tool-btn" id="notesBtn" aria-label="${esc(t('top.notes'))}" title="${esc(t('top.notes'))} (Ctrl+M)">${I('note')}</button>
      <label class="lang-switch" title="${esc(t('topbar.lang'))}">
        <span class="lang-ico">${I('globe')}</span>
        <select id="langSelect" aria-label="${esc(t('topbar.lang'))}">${opts}</select>
        ${I('chevronDown', 'lang-caret')}
      </label>
      <button class="icon-btn top-full-btn" id="fullBtn" aria-label="${esc(document.fullscreenElement ? t('top.exitFullscreen') : t('top.fullscreen'))}" title="${esc(document.fullscreenElement ? t('top.exitFullscreen') : t('top.fullscreen'))} (F11)">${I(document.fullscreenElement ? 'exitFullscreen' : 'fullscreen')}</button>
      <button class="icon-btn" id="themeBtn" aria-label="${esc(themeLabel)}" title="${esc(themeLabel)}">${I(state.theme === 'dark' ? 'sun' : 'moon')}</button>
      <button class="icon-btn" id="settingsBtn" aria-label="${esc(t('top.settings'))}" title="${esc(t('top.settings'))} (Ctrl+,)">${I('settings')}</button>
    </div>`;
  if (typeof ttsUpdateUi === 'function') ttsUpdateUi();
}

function applyDocAttrs() {
  const html = document.documentElement;
  html.lang = state.lang === 'ma' ? 'ar' : state.lang;
  html.dir = isRTL() ? 'rtl' : 'ltr';
  html.dataset.theme = state.theme;
  html.dataset.accent = (state.prefs && state.prefs.accent) || 'orange';
  html.dataset.font = (state.prefs && state.prefs.font) || 'md';
  html.dataset.motion = (state.prefs && state.prefs.motion) || 'normal';
  html.dataset.simple = state.prefs && state.prefs.simple === false ? 'hide' : 'show';
  document.body.dataset.lang = state.lang;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#081416' : '#F5F1E8');
}

/* ---------- project modal ---------- */
function renderModal() {
  const root = $('#modalRoot');
  if (!state.openProject) {
    root.innerHTML = '';
    root.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    if (typeof ttsContextChanged === 'function') ttsContextChanged();
    return;
  }
  const project = PROJECTS.find(p => p.id === state.openProject);
  if (!project) { state.openProject = null; renderModal(); return; }
  root.innerHTML = renderProjectModalHtml(project);
  root.classList.add('is-open');
  document.body.classList.add('modal-open');
  if (typeof ttsContextChanged === 'function') ttsContextChanged();
}
function openProjectModal(id) {
  if (!PROJECTS.some(p => p.id === id)) return;
  state.openProject = id;
  renderModal();
  const closeBtn = $('#modalRoot [data-close-modal]');
  if (closeBtn) closeBtn.focus({ preventScroll: true });
  bindProjectModalCode();
}
function closeProjectModal() {
  if (!state.openProject) return;
  state.openProject = null;
  renderModal();
}

/* ---------- navigation / theme / language / reset ---------- */
function toggleNav(open) {
  document.body.classList.toggle('nav-open', open);
  const btn = $('#menuBtn');
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  persist();
  applyDocAttrs();
  renderTopbar(topbarInfo(getRoute()));
}
function setLanguage(lang) {
  if (!['ar', 'ma', 'fr', 'en'].includes(lang) || lang === state.lang) return;
  const wasReading = typeof TTS !== 'undefined' && TTS.active;
  state.lang = lang;
  persist();
  renderApp({ preserveScroll: true });
  closeNavAfterNav();
  // If the reader was speaking, continue right away in the newly selected language
  if (wasReading && typeof ttsToggle === 'function') ttsToggle();
}
function resetProgress() {
  state.progress = JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
  state.quizSessions = {};
  state.lastRoute = null;
  state.openProject = null;
  persist();
  renderApp();
}
function closeNavAfterNav() { toggleNav(false); }

/* ---------- app render + cleanup ---------- */
function cleanupRuntime() {
  timers.forEach(id => clearTimeout(id));
  timers = [];
  runGeneration++;
  state.servoSim.running = false;
  state.motorSim.running = false;
  state.motorDemoOn = false;
  if (window._wheelRaf) { cancelAnimationFrame(window._wheelRaf); window._wheelRaf = null; }
  if (typeof simAudio !== 'undefined') simAudio.stopAll();
  if (typeof ttsStop === 'function') ttsStop(true);
  activeObservers.forEach(ob => { try { ob.disconnect(); } catch (err) {} });
  activeObservers = [];
}
function renderApp(opts = {}) {
  const y = window.scrollY;
  cleanupRuntime();
  applyDocAttrs();
  const route = getRoute();

  if (route.page === 'quiz' && QUIZZES[route.param]) {
    const key = 'quiz/' + route.param;
    if (state.lastRoute !== key) startQuizSession(route.param);
    state.lastRoute = key;
  } else {
    state.lastRoute = route.path;
  }

  const active = route.page === 'home' ? 'home'
    : route.page === 'lesson' ? route.param
    : route.page === 'projects' ? 'projects'
    : route.page === 'glossary' ? 'glossary'
    : 'quizzes';

  renderSidebar(active);
  renderTopbar(topbarInfo(route));
  const view = $('#view');
  view.innerHTML = renderRoute(route);
  bindRoute(route);
  if (typeof renderModal === 'function') renderModal();
  if (typeof renderOverlay === 'function') renderOverlay();
  if (state.openProject) bindProjectModalCode();
  closeNavAfterNav();

  if (opts.preserveScroll) {
    requestAnimationFrame(() => window.scrollTo(0, y));
  } else {
    window.scrollTo(0, 0);
  }
}

/* ---------- scrolling to lesson sections ---------- */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = window.innerWidth > 960 ? 132 : 112;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
  $$('.section-tab').forEach(btn => btn.classList.toggle('is-active', btn.dataset.scroll === id));
}

/* ---------- global events ---------- */
function bindGlobalEvents() {
  document.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === 'reset') {
        if (window.confirm(t('side.resetConfirm'))) resetProgress();
        return;
      }
      if (action === 'toggle-nav') { toggleNav(!document.body.classList.contains('nav-open')); return; }
      if (action === 'close-modal') { closeProjectModal(); return; }
    }
    if (e.target.closest('#menuBtn')) { toggleNav(true); return; }
    if (e.target.closest('[data-close-nav]') || e.target.id === 'scrim') { toggleNav(false); return; }
    if (e.target.closest('#themeBtn')) { toggleTheme(); return; }
    if (e.target.closest('#settingsBtn')) { if (typeof openOverlay === 'function') openOverlay('settings'); return; }
    if (e.target.closest('#searchBtn')) { if (typeof openOverlay === 'function') openOverlay('search'); return; }
    if (e.target.closest('#notesBtn')) { if (typeof openOverlay === 'function') openOverlay('notes'); return; }
    if (e.target.closest('#fullBtn')) { if (typeof toggleFullscreen === 'function') toggleFullscreen(); return; }
    if (e.target.closest('#ttsBtn, [data-tts-toggle]')) { if (typeof ttsToggle === 'function') ttsToggle(); return; }
    const openOv = e.target.closest('[data-open-overlay]');
    if (openOv) { if (typeof openOverlay === 'function') openOverlay(openOv.dataset.openOverlay); toggleNav(false); return; }
    const sideLink = e.target.closest('.side-link');
    if (sideLink) { toggleNav(false); return; }
    if (e.target.classList && e.target.classList.contains('modal-scrim')) { closeProjectModal(); return; }
    const projEl = e.target.closest('[data-project]');
    if (projEl) { e.preventDefault(); openProjectModal(projEl.dataset.project); return; }
    const scrollEl = e.target.closest('[data-scroll]');
    if (scrollEl) {
      e.preventDefault();
      const id = scrollEl.dataset.scroll;
      if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      else scrollToSection(id);
      return;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'langSelect') setLanguage(e.target.value);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (typeof openOverlay === 'function') openOverlay(state.overlay === 'search' ? null : 'search');
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === ',') {
      e.preventDefault();
      if (typeof openOverlay === 'function') openOverlay(state.overlay === 'settings' ? null : 'settings');
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'm') {
      e.preventDefault();
      if (typeof openOverlay === 'function') openOverlay(state.overlay === 'notes' ? null : 'notes');
      return;
    }
    if (e.key === 'Escape') {
      if (state.overlay && typeof closeOverlay === 'function') { closeOverlay(); return; }
      if (state.openProject) { closeProjectModal(); return; }
      if (document.body.classList.contains('nav-open')) toggleNav(false);
    }
  });

  document.addEventListener('fullscreenchange', () => {
    renderTopbar(topbarInfo(getRoute()));
  });

  window.addEventListener('hashchange', () => {
    state.openProject = null;
    renderApp();
  });
}

/* ---------- boot ---------- */
function initApp() {
  loadSaved();
  if (window.chrome && window.chrome.webview) document.documentElement.classList.add('in-shell');
  applyDocAttrs();
  bindGlobalEvents();
  if (!location.hash) history.replaceState(null, '', '#/home');
  renderApp();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();
