/* =========================================================
   ILY@5v999 — Read-Aloud (Text-to-Speech) page reader
   - One button reads the whole current page aloud in the
     language currently selected in the app.
   - Voice priority:
       1) installed system voice (Web Speech API) when a voice
          for the app language exists on the device;
       2) embedded offline neural voices (Piper, WASM) for
          Arabic / Darija / French — assets/js/piper-engine.js,
          loaded lazily, model files in assets/tts/piper/;
       3) embedded offline eSpeak NG voice (Arabic / Darija /
          French / English) as a last-resort fallback.
     Everything works with no internet and no extra Windows
     language pack.
   ========================================================= */
const TTS = {
  active: false,
  paused: false,
  loading: false,
  rate: 1.0,
  chunks: [],
  idx: 0,
  gen: 0,
  lang: 'ar',
  engine: '',          // 'system' | 'neural' | 'builtin'
  voice: null,
  voiceLabel: '',
  context: 'page',     // 'page' or 'modal:<kind>' being read
  utterance: null,
  _sysBusy: false,
  _sysPending: false,
  _pendingNext: false
};

const TTS_BUILTIN_SCRIPTS = ['assets/js/espeak-data.js', 'assets/js/espeak-engine.js'];
const TTS_NEURAL_SCRIPT = 'assets/js/piper-engine.js';
const TTS_NEURAL_LANGS = { ar: 'ar', ma: 'ar', fr: 'fr' };
let _ttsBuiltinEngine = null;
let _ttsScriptsPromise = null;
let _ttsNeuralPromise = null;
let _ttsPiperWired = false;
let _ttsAudio = null;
let _ttsAudioUrl = null;
let _ttsContextTimer = null;
let _ttsNextJob = null;   // prefetched next chunk { gen, idx, engine, done, wav, error, promise }
let _ttsToken = 0;        // invalidates in-flight audio jobs when the page/chunk/rate changes

// Warm up the system voice list early (WebView2 / Edge populate it asynchronously)
if ('speechSynthesis' in window) {
  try {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => { try { speechSynthesis.getVoices(); } catch (e) {} };
  } catch (e) {}
}

/* ---------- languages & voices ---------- */
function ttsLangLabel(code) {
  if (code === 'ma') return t('tts.langMa');
  if (code === 'ar') return t('tts.langAr');
  if (code === 'fr') return t('tts.langFr');
  return t('tts.langEn');
}

function ttsTargetBcp47(code) {
  if (code === 'ma') return 'ar-MA';
  if (code === 'ar') return 'ar-SA';
  if (code === 'fr') return 'fr-FR';
  return 'en-US';
}

function ttsWaitForVoices(timeoutMs = 1500) {
  return new Promise(resolve => {
    const synth = window.speechSynthesis;
    if (!synth) { resolve([]); return; }
    const now = synth.getVoices() || [];
    if (now.length) { resolve(now); return; }
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve((window.speechSynthesis && speechSynthesis.getVoices()) || []);
    };
    const timer = setTimeout(finish, timeoutMs);
    const prev = synth.onvoiceschanged;
    synth.onvoiceschanged = () => {
      clearTimeout(timer);
      if (typeof prev === 'function') { try { prev(); } catch (e) {} }
      finish();
    };
  });
}

function ttsPickVoice(langCode, voicesList) {
  const voices = voicesList || (window.speechSynthesis && speechSynthesis.getVoices()) || [];
  if (!voices.length) return null;
  const pick = (patterns) => {
    for (const re of patterns) {
      // Prefer Natural/Online voices first when available
      const natural = voices.find(v => re.test(v.lang) && /natural|online/i.test(v.name));
      if (natural) return natural;
      const any = voices.find(v => re.test(v.lang));
      if (any) return any;
    }
    return null;
  };
  if (langCode === 'ma') {
    return pick([/^ar-MA/i, /^ar-DZ/i, /^ar-TN/i, /^ar-EG/i, /^ar-SA/i, /^ar/i]);
  }
  if (langCode === 'ar') {
    return pick([/^ar-SA/i, /^ar-EG/i, /^ar-AE/i, /^ar-MA/i, /^ar-JO/i, /^ar-LB/i, /^ar/i]);
  }
  if (langCode === 'fr') {
    return pick([/^fr-FR/i, /^fr-MA/i, /^fr-CA/i, /^fr-BE/i, /^fr/i]);
  }
  return pick([/^en-US/i, /^en-GB/i, /^en/i]);
}

/* ---------- text extraction: "read everything" ---------- */
const TTS_SELECTOR = [
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'li', 'summary', 'blockquote',
  'dt', 'dd', 'th', 'td', 'figcaption', 'strong', 'small', 'b', 'kbd',
  '.quiz-option', '.quiz-counter', '.quiz-score',
  '.eyebrow', '.sh-kicker', '.gloss-count', '.gloss-tag',
  '.hub-kicker', '.hub-facts > div > span', '.final-facts > span',
  '.project-lesson', '.project-meta > span', '.meta-item',
  '.opt-seg button', '.opt-action-btn', '.opt-mini-btn', '.opt-keys-grid span', '.notes-meta span'
].join(',');
const TTS_SKIP = 'svg, script, style, noscript, pre, code, .code-window, .site-footer, .crumbs, .filter-row, .glossary-tools, .section-tabs, .lesson-tabs, .hero-actions, [hidden], [aria-hidden="true"]';

function ttsGetModal() {
  return document.querySelector('#modalRoot.is-open .modal-card, #overlayRoot.is-open .modal-card');
}

function ttsRoot() {
  return ttsGetModal() || document.querySelector('#view');
}

function ttsContextKey() {
  const modal = ttsGetModal();
  if (!modal) return 'page';
  const name = Array.from(modal.classList).filter(c => c !== 'modal-card').sort().join('.') || 'modal';
  return 'modal:' + name;
}

function ttsSplitChunk(text) {
  const out = [];
  String(text || '').split(/(?<=[.!?؟۔؛…:])\s+/).forEach(part => {
    let s = part.replace(/\s+/g, ' ').trim();
    if (!s) return;
    while (s.length > 170) {
      let cut = s.lastIndexOf(' ', 150);
      if (cut < 70) cut = 160;
      out.push(s.slice(0, cut).trim());
      s = s.slice(cut).trim();
    }
    if (s) out.push(s);
  });
  return out;
}

function ttsCollectText() {
  const root = ttsRoot();
  if (!root) return [];
  const chunks = [];
  const seen = new Set();
  const pushChunks = (text) => {
    ttsSplitChunk(text).forEach(s => chunks.push(s));
  };
  const noteBox = root.classList && root.classList.contains('notes-modal') ? root.querySelector('#notesTextarea') : null;
  const noteText = noteBox && typeof noteBox.value === 'string' ? noteBox.value.replace(/\s+/g, ' ').trim() : '';
  let noteAdded = !noteText;

  const matched = Array.from(root.querySelectorAll(TTS_SELECTOR)).filter(el => !el.closest(TTS_SKIP));
  matched.forEach(el => {
    // Notes modal: the user's note (textarea) comes before the action buttons
    if (!noteAdded && el.closest('.opt-mini-btn')) {
      noteAdded = true;
      if (!seen.has(noteText)) { seen.add(noteText); pushChunks(noteText); }
    }
    // Skip nested duplicates (e.g. a <p> already read as part of its parent <li>)
    if (matched.some(other => other !== el && other.contains(el))) return;
    let txt = (el.innerText || '').replace(/\s+/g, ' ').trim();
    if (!txt) {
      // Answers hidden inside closed FAQ / quiz-review accordions are still read aloud
      if (el.closest('.faq-a') || el.closest('.review-body')) {
        txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      } else {
        return; // hidden (display:none, closed panel, etc.)
      }
    }
    if (txt.length < 2) return;
    if (seen.has(txt)) return;
    seen.add(txt);
    pushChunks(txt);
  });
  if (!noteAdded && !seen.has(noteText)) { seen.add(noteText); pushChunks(noteText); }
  return chunks;
}

/* ---------- embedded offline engine (eSpeak NG WASM) ---------- */
function ttsBuiltinSupported() {
  return typeof window.WebAssembly !== 'undefined'
    && typeof window.DecompressionStream !== 'undefined'
    && typeof window.Blob !== 'undefined'
    && typeof window.URL !== 'undefined'
    && typeof window.Audio !== 'undefined';
}

function ttsLoadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-tts-src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === '1') { resolve(); return; }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('load ' + src)), { once: true });
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.dataset.ttsSrc = src;
    s.onload = () => { s.dataset.loaded = '1'; resolve(); };
    s.onerror = () => reject(new Error('load ' + src));
    document.head.appendChild(s);
  });
}

function ttsGetBuiltinEngine() {
  if (_ttsBuiltinEngine) return Promise.resolve(_ttsBuiltinEngine);
  if (!_ttsScriptsPromise) {
    _ttsScriptsPromise = TTS_BUILTIN_SCRIPTS
      .reduce((p, src) => p.then(() => ttsLoadScript(src)), Promise.resolve())
      .then(() => {
        if (!window.EspeakTTS || typeof window.EspeakTTS.ensure !== 'function') throw new Error('eSpeak engine missing');
        return window.EspeakTTS.ensure();
      })
      .then(engine => { _ttsBuiltinEngine = engine; return engine; });
    _ttsScriptsPromise.catch(() => { _ttsScriptsPromise = null; });
  }
  return _ttsScriptsPromise;
}

/* ---------- embedded offline neural voices (Piper, WASM, in a worker) ---------- */
function ttsNeuralLang(lang) {
  const map = (window.PiperTTS && window.PiperTTS.langModel) || TTS_NEURAL_LANGS;
  return map[lang || TTS.lang] || '';
}

function ttsNeuralSupported(lang) {
  if (!ttsNeuralLang(lang)) return false;
  return typeof window.WebAssembly !== 'undefined'
    && typeof window.fetch === 'function'
    && typeof window.Promise === 'function'
    && typeof window.Blob !== 'undefined'
    && typeof window.URL !== 'undefined'
    && typeof window.Audio !== 'undefined';
}

function ttsWireNeuralStatus() {
  if (_ttsPiperWired || !window.PiperTTS) return;
  _ttsPiperWired = true;
  try {
    window.PiperTTS.onStatus = () => {
      if (TTS.active && TTS.loading && TTS.engine === 'neural') ttsUpdateUi();
    };
  } catch (e) { /* ignore */ }
}

function ttsGetNeuralEngine() {
  if (window.PiperTTS && typeof window.PiperTTS.synth === 'function') {
    ttsWireNeuralStatus();
    return Promise.resolve(window.PiperTTS);
  }
  if (!_ttsNeuralPromise) {
    _ttsNeuralPromise = ttsLoadScript(TTS_NEURAL_SCRIPT)
      .then(() => {
        if (!window.PiperTTS || typeof window.PiperTTS.synth !== 'function') throw new Error('neural engine missing');
        ttsWireNeuralStatus();
        return window.PiperTTS;
      });
    _ttsNeuralPromise.catch(() => { _ttsNeuralPromise = null; });
  }
  return _ttsNeuralPromise;
}

/* ---------- mini player UI ---------- */
function ttsUpdateUi() {
  const topBtn = $('#ttsBtn');
  if (topBtn) {
    topBtn.classList.toggle('is-active', TTS.active);
    topBtn.setAttribute('aria-pressed', TTS.active ? 'true' : 'false');
    topBtn.setAttribute('aria-label', TTS.active ? t('tts.stop') : t('tts.btn'));
    topBtn.title = TTS.active ? t('tts.stop') : t('tts.btnTip');
    const lbl = topBtn.querySelector('span');
    if (lbl) lbl.textContent = TTS.active ? t('tts.stop') : t('tts.short');
  }
  document.querySelectorAll('[data-tts-toggle]').forEach(b => {
    b.classList.toggle('is-active', TTS.active);
    b.setAttribute('aria-pressed', TTS.active ? 'true' : 'false');
    b.title = TTS.active ? t('tts.stop') : t('tts.btnTip');
    const lbl = b.querySelector('span');
    if (lbl) lbl.textContent = TTS.active ? t('tts.stop') : t('tts.heroListen');
  });
  if (document.body) document.body.classList.toggle('tts-on', TTS.active);

  const root = $('#ttsBarRoot');
  if (!root) return;
  if (!TTS.active) {
    root.classList.remove('is-open');
    root.innerHTML = '';
    return;
  }
  const total = TTS.chunks.length;
  const pct = total ? Math.round(((TTS.idx + 1) / total) * 100) : 0;
  let status = TTS.loading ? t('tts.loading') : (TTS.paused ? t('tts.paused') : t('tts.playing'));
  if (TTS.loading && TTS.engine === 'neural' && window.PiperTTS && window.PiperTTS.status) {
    const ps = window.PiperTTS.status;
    if (ps.stage === 'model' && ps.total > 0) {
      status += ' ' + Math.min(100, Math.round((ps.loaded / ps.total) * 100)) + '%';
    }
  }
  const meta = `${status} · ${TTS.idx + 1}/${total}${TTS.voiceLabel ? ` · ${TTS.voiceLabel}` : ''}`;
  const preview = TTS.chunks[TTS.idx] || '';
  const pauseLbl = TTS.paused ? t('tts.resume') : t('tts.pause');
  const focusedAct = document.activeElement && root.contains(document.activeElement)
    ? document.activeElement.getAttribute('data-tts-act') : null;

  root.innerHTML = `<div class="tts-bar${TTS.loading ? ' is-loading' : ''}${TTS.paused ? ' is-paused' : ''}" role="region" aria-label="${esc(t('tts.btn'))}">
    <div class="tts-bar-row">
      <div class="tts-bar-ico" aria-hidden="true">${I('volumeOn')}</div>
      <div class="tts-bar-info">
        <strong>${esc(meta)}</strong>
        <small>${esc(preview)}</small>
      </div>
      <div class="tts-bar-btns">
        <button type="button" class="tts-ctrl" data-tts-act="prev" aria-label="${esc(t('tts.prev'))}" title="${esc(t('tts.prev'))}" ${TTS.loading || TTS.idx <= 0 ? 'disabled' : ''}>${I('skipBack')}</button>
        <button type="button" class="tts-ctrl primary" data-tts-act="pause" aria-label="${esc(pauseLbl)}" title="${esc(pauseLbl)}" ${TTS.loading ? 'disabled' : ''}>${I(TTS.paused ? 'play' : 'pause')}</button>
        <button type="button" class="tts-ctrl" data-tts-act="next" aria-label="${esc(t('tts.next'))}" title="${esc(t('tts.next'))}" ${TTS.loading || TTS.idx >= total - 1 ? 'disabled' : ''}>${I('skipForward')}</button>
        <button type="button" class="tts-ctrl speed" data-tts-act="speed" aria-label="${esc(t('tts.speed'))}" title="${esc(t('tts.speed'))}" ${TTS.loading ? 'disabled' : ''}>${TTS.rate}×</button>
        <button type="button" class="tts-ctrl" data-tts-act="close" aria-label="${esc(t('tts.stop'))}" title="${esc(t('tts.stop'))}">${I('close')}</button>
      </div>
    </div>
    <div class="tts-progress"><i style="width:${pct}%"></i></div>
  </div>`;
  root.classList.add('is-open');

  if (focusedAct) {
    const again = root.querySelector(`[data-tts-act="${focusedAct}"]`);
    if (again && !again.disabled) again.focus({ preventScroll: true });
  }
  root.querySelectorAll('[data-tts-act]').forEach(b => {
    b.addEventListener('click', () => {
      const act = b.dataset.ttsAct;
      if (act === 'pause') ttsPauseResume();
      else if (act === 'speed') ttsCycleSpeed();
      else if (act === 'prev') ttsStep(-1);
      else if (act === 'next') ttsStep(1);
      else if (act === 'close') ttsStop();
    });
  });
}

/* ---------- system voice playback (Web Speech API) ---------- */
function ttsSpeakSystem(myGen) {
  if (!TTS.active || myGen !== TTS.gen || TTS.engine !== 'system') return;
  if (TTS.idx >= TTS.chunks.length || !('speechSynthesis' in window)) { ttsStop(true); return; }
  const text = TTS.chunks[TTS.idx];
  const u = new SpeechSynthesisUtterance(text);
  const voice = TTS.voice || ttsPickVoice(TTS.lang);
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang || ttsTargetBcp47(TTS.lang);
  } else {
    u.lang = ttsTargetBcp47(TTS.lang);
  }
  u.rate = Math.max(0.5, Math.min(2, TTS.rate));
  u.pitch = 1.0;
  u.onend = () => {
    TTS._sysBusy = false;
    if (!TTS.active || myGen !== TTS.gen || TTS.engine !== 'system') return;
    if (TTS.paused) { TTS._sysPending = true; return; }
    TTS.idx += 1;
    ttsUpdateUi();
    ttsSpeakSystem(myGen);
  };
  u.onerror = (ev) => {
    TTS._sysBusy = false;
    if (!TTS.active || myGen !== TTS.gen || TTS.engine !== 'system') return;
    const err = ev && ev.error;
    if (err === 'interrupted' || err === 'canceled') return;
    // A listed system voice failed at runtime → continue offline with the embedded voice
    ttsFallbackToBuiltin();
  };
  TTS.utterance = u;
  TTS._sysBusy = true;
  TTS._sysPending = false;
  ttsUpdateUi();
  try {
    speechSynthesis.speak(u);
  } catch (err) {
    TTS._sysBusy = false;
    ttsFallbackToBuiltin();
  }
}

function ttsFallbackToBuiltin() {
  if (!TTS.active) return;
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
  TTS.gen += 1;
  const myGen = TTS.gen;
  TTS.voice = null;
  TTS.utterance = null;
  TTS._sysBusy = false;
  TTS._sysPending = false;
  TTS._pendingNext = false;
  TTS.paused = false;
  TTS.loading = true;
  ttsDropJobs();
  if (ttsNeuralSupported()) {
    TTS.engine = 'neural';
    TTS.voiceLabel = t('tts.neural');
    ttsUpdateUi();
    ttsStartNeural(myGen);
    return;
  }
  if (!ttsBuiltinSupported()) {
    ttsStop(true);
    showToast(t('tts.noVoice', { lang: ttsLangLabel(TTS.lang) }), 'alert');
    return;
  }
  TTS.engine = 'builtin';
  TTS.voiceLabel = t('tts.builtin');
  ttsUpdateUi();
  ttsStartBuiltin(myGen);
}

/* ---------- embedded voice playback (neural Piper / eSpeak NG WAV chunks) ---------- */
function ttsAudioEngineActive() {
  return TTS.engine === 'neural' || TTS.engine === 'builtin';
}

function ttsSilenceAudio() {
  if (!_ttsAudio) return;
  try {
    _ttsAudio.onended = null;
    _ttsAudio.onerror = null;
    _ttsAudio.pause();
  } catch (e) {}
}

function ttsReleaseAudio() {
  ttsSilenceAudio();
  if (_ttsAudio) {
    try { _ttsAudio.removeAttribute('src'); } catch (e) {}
  }
  if (_ttsAudioUrl) {
    try { URL.revokeObjectURL(_ttsAudioUrl); } catch (e) {}
    _ttsAudioUrl = null;
  }
}

function ttsDropJobs() {
  _ttsNextJob = null;
  _ttsToken += 1;
  if (window.PiperTTS && typeof window.PiperTTS.cancelPending === 'function') {
    try { window.PiperTTS.cancelPending(); } catch (e) {}
  }
}

function ttsStartNeural(myGen) {
  ttsGetNeuralEngine().then(() => {
    if (!TTS.active || myGen !== TTS.gen || TTS.engine !== 'neural') return;
    ttsStartAudio(myGen);
  }, () => {
    if (!TTS.active || myGen !== TTS.gen || TTS.engine !== 'neural') return;
    // Neural engine could not start (e.g. a file:// page): use the embedded eSpeak voice instead.
    if (!ttsBuiltinSupported()) {
      ttsStop(true);
      showToast(t('tts.noVoice', { lang: ttsLangLabel(TTS.lang) }), 'alert');
      return;
    }
    TTS.engine = 'builtin';
    TTS.voiceLabel = t('tts.builtin');
    TTS.loading = true;
    ttsUpdateUi();
    ttsStartBuiltin(myGen);
  });
}

function ttsStartBuiltin(myGen) {
  ttsGetBuiltinEngine().then(() => {
    if (!TTS.active || myGen !== TTS.gen || TTS.engine !== 'builtin') return;
    TTS.loading = true;
    ttsStartAudio(myGen);
  }, () => {
    if (myGen !== TTS.gen) return;
    ttsStop(true);
    showToast(t('tts.engineError'), 'alert');
  });
}

function ttsMakeJob(myGen, idx, engine) {
  const job = { gen: myGen, idx, engine, done: false, wav: null, error: null, promise: null };
  if (engine === 'neural') {
    let p;
    try {
      p = window.PiperTTS.synth(TTS.chunks[idx], TTS.lang, TTS.rate).then((r) => r.wav);
    } catch (err) {
      p = Promise.reject(err);
    }
    job.promise = p.then(
      (wav) => { job.done = true; job.wav = wav; return wav; },
      (err) => { job.done = true; job.error = err || new Error('synth failed'); throw job.error; }
    );
    job.promise.catch(() => {});
    return job;
  }
  // eSpeak NG: synchronous synthesis, ready immediately
  try {
    const out = _ttsBuiltinEngine.synth(TTS.chunks[idx], TTS.lang, TTS.rate);
    job.wav = out.wav;
    job.done = true;
    job.promise = Promise.resolve(out.wav);
  } catch (err) {
    job.error = err || new Error('synth failed');
    job.done = true;
    job.promise = Promise.reject(job.error);
    job.promise.catch(() => {});
  }
  return job;
}

function ttsPrefetchNext(myGen, engine, nextIdx) {
  if (nextIdx >= TTS.chunks.length) return;
  if (_ttsNextJob && _ttsNextJob.gen === myGen && _ttsNextJob.idx === nextIdx && _ttsNextJob.engine === engine) return;
  _ttsNextJob = ttsMakeJob(myGen, nextIdx, engine);
}

function ttsAudioFailure(myGen) {
  if (!TTS.active || myGen !== TTS.gen) return;
  if (TTS.engine === 'neural') {
    // Neural voice failed at runtime → continue from the same chunk with the embedded eSpeak voice.
    ttsReleaseAudio();
    ttsDropJobs();
    TTS._pendingNext = false;
    TTS.paused = false;
    if (ttsBuiltinSupported()) {
      TTS.engine = 'builtin';
      TTS.voiceLabel = t('tts.builtin');
      TTS.loading = true;
      ttsUpdateUi();
      ttsStartBuiltin(myGen);
      return;
    }
  }
  ttsStop(true);
  showToast(t('tts.engineError'), 'alert');
}

function ttsStartAudio(myGen) {
  if (!TTS.active || myGen !== TTS.gen || !ttsAudioEngineActive()) return;
  if (TTS.idx >= TTS.chunks.length) { ttsStop(true); return; }
  const engine = TTS.engine;
  const idx = TTS.idx;
  const token = ++_ttsToken;
  let job = null;
  if (_ttsNextJob && _ttsNextJob.gen === myGen && _ttsNextJob.idx === idx && _ttsNextJob.engine === engine) {
    job = _ttsNextJob;
    _ttsNextJob = null;
  }
  if (!job) job = ttsMakeJob(myGen, idx, engine);

  const beginPlayback = (wav) => {
    if (!TTS.active || myGen !== TTS.gen || token !== _ttsToken || engine !== TTS.engine) return;
    const audio = _ttsAudio || (_ttsAudio = new Audio());
    ttsReleaseAudio();
    _ttsAudioUrl = URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }));
    audio.onended = () => {
      if (!TTS.active || myGen !== TTS.gen || token !== _ttsToken || !ttsAudioEngineActive()) return;
      if (TTS.paused) { TTS._pendingNext = true; return; }
      TTS.idx += 1;
      if (TTS.idx >= TTS.chunks.length) { ttsStop(true); return; }
      ttsStartAudio(myGen);
    };
    audio.onerror = () => {
      if (!TTS.active || myGen !== TTS.gen || token !== _ttsToken) return;
      ttsAudioFailure(myGen);
    };
    audio.src = _ttsAudioUrl;
    audio.playbackRate = 1.0;
    TTS._pendingNext = false;
    TTS.loading = false;
    ttsUpdateUi();
    try {
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          if (!TTS.active || myGen !== TTS.gen || token !== _ttsToken) return;
          if (TTS.paused || (err && err.name === 'AbortError')) return;
          ttsAudioFailure(myGen);
        });
      }
    } catch (err) {
      ttsAudioFailure(myGen);
      return;
    }
    ttsPrefetchNext(myGen, engine, idx + 1);
  };

  if (job.done) {
    if (job.error) { ttsAudioFailure(myGen); return; }
    beginPlayback(job.wav);
    return;
  }
  if (!TTS.paused) { TTS.loading = true; ttsUpdateUi(); }
  job.promise.then((wav) => {
    beginPlayback(wav);
  }, (err) => {
    if (!TTS.active || myGen !== TTS.gen || token !== _ttsToken || engine !== TTS.engine) return;
    if (err && err.cancelled) return;
    ttsAudioFailure(myGen);
  });
}

/* ---------- follow the reading context (page ↔ modal) ---------- */
function ttsContextChanged() {
  if (!TTS.active) return;
  if (_ttsContextTimer) clearTimeout(_ttsContextTimer);
  _ttsContextTimer = setTimeout(() => {
    _ttsContextTimer = null;
    if (!TTS.active) return;
    if (ttsContextKey() === TTS.context) return;
    ttsStop(true);
    ttsToggle();
  }, 80);
}

/* ---------- controls ---------- */
async function ttsToggle() {
  if (TTS.active) { ttsStop(); return; }
  const chunks = ttsCollectText();
  if (!chunks.length) { showToast(t('tts.empty'), 'info'); return; }

  const lang = state.lang;
  const myGen = ++TTS.gen;
  TTS.active = true;
  TTS.paused = false;
  TTS.loading = true;
  TTS.engine = '';
  TTS.chunks = chunks;
  TTS.idx = 0;
  TTS.lang = lang;
  TTS.voice = null;
  TTS.voiceLabel = '';
  TTS.context = ttsContextKey();
  TTS.utterance = null;
  TTS._sysBusy = false;
  TTS._sysPending = false;
  TTS._pendingNext = false;
  ttsUpdateUi();

  // 1) Prefer an installed system voice in the app's current language
  let voice = null;
  if ('speechSynthesis' in window) {
    const voices = await ttsWaitForVoices();
    if (!TTS.active || myGen !== TTS.gen) return;
    voice = ttsPickVoice(lang, voices);
  }
  if (voice) {
    try { speechSynthesis.cancel(); } catch (e) {}
    TTS.engine = 'system';
    TTS.loading = false;
    TTS.voice = voice;
    TTS.voiceLabel = voice.lang || ttsTargetBcp47(lang);
    ttsSpeakSystem(myGen);
    return;
  }

  // 2) Otherwise use the embedded offline neural voice (ar / ma / fr)
  if (ttsNeuralSupported(lang)) {
    TTS.engine = 'neural';
    TTS.voiceLabel = t('tts.neural');
    TTS.loading = true;
    ttsUpdateUi();
    ttsStartNeural(myGen);
    return;
  }

  // 3) Last resort: embedded offline eSpeak NG voice (also covers en without a system voice)
  if (!ttsBuiltinSupported()) {
    ttsStop(true);
    showToast(t('tts.noVoice', { lang: ttsLangLabel(lang) }), 'alert');
    return;
  }
  TTS.engine = 'builtin';
  TTS.voiceLabel = t('tts.builtin');
  TTS.loading = true;
  ttsUpdateUi();
  ttsStartBuiltin(myGen);
}

function ttsPauseResume() {
  if (!TTS.active || TTS.loading) return;
  if (ttsAudioEngineActive()) {
    if (!TTS.paused) {
      if (!_ttsAudio) return;
      TTS.paused = true;
      try { _ttsAudio.pause(); } catch (e) {}
      ttsUpdateUi();
    } else {
      TTS.paused = false;
      if (TTS._pendingNext) {
        TTS._pendingNext = false;
        TTS.idx += 1;
        ttsUpdateUi();
        ttsStartAudio(TTS.gen);
        return;
      }
      try {
        const p = _ttsAudio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (e) {}
      ttsUpdateUi();
    }
    return;
  }
  if (!('speechSynthesis' in window)) return;
  if (!TTS.paused) {
    TTS.paused = true;
    try { speechSynthesis.pause(); } catch (e) {}
  } else {
    TTS.paused = false;
    try { speechSynthesis.resume(); } catch (e) {}
    if (TTS._sysPending || !TTS._sysBusy) {
      TTS._sysPending = false;
      ttsSpeakSystem(TTS.gen);
      return;
    }
  }
  ttsUpdateUi();
}

function ttsCycleSpeed() {
  if (TTS.loading) return;
  const speeds = [0.8, 1.0, 1.25, 1.5];
  TTS.rate = speeds[(speeds.indexOf(TTS.rate) + 1) % speeds.length];
  if (TTS.active && !TTS.paused) {
    TTS.gen += 1;
    const myGen = TTS.gen;
    TTS._sysBusy = false;
    TTS._sysPending = false;
    TTS._pendingNext = false;
    if (TTS.engine === 'system' && 'speechSynthesis' in window) {
      try { speechSynthesis.cancel(); } catch (e) {}
      ttsSpeakSystem(myGen);
    } else if (ttsAudioEngineActive()) {
      ttsSilenceAudio();
      ttsDropJobs();
      TTS.loading = true;
      ttsStartAudio(myGen);
    } else {
      ttsUpdateUi();
    }
  } else {
    ttsUpdateUi();
  }
}

function ttsStep(delta) {
  if (!TTS.active || TTS.loading) return;
  const total = TTS.chunks.length;
  const next = TTS.idx + delta;
  if (next < 0) return;
  if (next >= total) { ttsStop(); return; }
  TTS.idx = next;
  TTS.paused = false;
  TTS.gen += 1;
  const myGen = TTS.gen;
  TTS._sysBusy = false;
  TTS._sysPending = false;
  TTS._pendingNext = false;
  if (TTS.engine === 'system' && 'speechSynthesis' in window) {
    try { speechSynthesis.resume(); } catch (e) {}
    try { speechSynthesis.cancel(); } catch (e) {}
    ttsSpeakSystem(myGen);
  } else if (ttsAudioEngineActive()) {
    ttsSilenceAudio();
    ttsDropJobs();
    TTS.loading = true;
    ttsStartAudio(myGen);
  } else {
    ttsUpdateUi();
  }
}

function ttsStop(silent = false) {
  TTS.active = false;
  TTS.paused = false;
  TTS.loading = false;
  TTS.engine = '';
  TTS.gen += 1;
  TTS.utterance = null;
  TTS._sysBusy = false;
  TTS._sysPending = false;
  TTS._pendingNext = false;
  if (_ttsContextTimer) { clearTimeout(_ttsContextTimer); _ttsContextTimer = null; }
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (err) {}
  ttsDropJobs();
  ttsReleaseAudio();
  ttsUpdateUi();
  if (!silent) playTone('toggle');
}
