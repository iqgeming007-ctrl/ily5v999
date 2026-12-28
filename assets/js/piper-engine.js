/* =========================================================
   ILY@5v999 — offline neural voices (Piper) — main-thread facade
   Exposes window.PiperTTS = { hasVoice, ensure, synth, cancelPending, onStatus, status }.
   - Runs synthesis in a Web Worker (piper-worker.js + piper-core.js) so the
     page stays responsive; falls back to the main thread when workers are
     unavailable (e.g. some file:// contexts).
   - Voice files, ORT wasm and the phonemizer live in assets/tts/piper/ and are
     loaded on demand (no internet needed).
   ========================================================= */
(function () {
  'use strict';

  const ASSET_BASE = new URL('assets/tts/piper/', document.baseURI).href;
  const WORKER_URL = 'assets/js/piper-worker.js';
  const CORE_URL = 'assets/js/piper-core.js';
  const LANG_MODEL = { ar: 'ar', ma: 'ar', fr: 'fr' };

  const S = {
    mode: '',              // 'worker' | 'inline'
    worker: null,
    core: null,
    readyPromise: null,
    seq: 1,
    pending: new Map(),
    status: { stage: '', model: '', loaded: 0, total: 0 },
    lastError: ''
  };

  function modelForLang(lang) { return LANG_MODEL[lang] || null; }

  function setStatus(st) {
    if (!st) return;
    S.status.stage = st.stage || '';
    S.status.model = st.model || '';
    S.status.loaded = Number(st.loaded) || 0;
    S.status.total = Number(st.total) || 0;
    if (typeof api.onStatus === 'function') {
      try { api.onStatus(S.status); } catch (e) { /* ignore */ }
    }
  }

  function errText(err) { return String((err && err.message) || err || 'piper error'); }

  function removeScript() { /* nothing to clean for the worker */ }

  function initWorker() {
    return new Promise((resolve, reject) => {
      let w;
      try { w = new Worker(WORKER_URL); } catch (err) { reject(err); return; }
      let settled = false;
      let initId = 0;
      const fail = (err) => {
        if (settled) return;
        settled = true;
        try { w.terminate(); } catch (e) { /* ignore */ }
        reject(err instanceof Error ? err : new Error(String(err)));
      };
      w.onerror = (ev) => {
        const err = new Error('worker error: ' + ((ev && ev.message) || 'failed'));
        if (!settled) { fail(err); return; }
        // worker died later: reject everything in flight and allow a clean re-init
        S.worker = null; S.mode = ''; S.readyPromise = null;
        const pend = Array.from(S.pending.values());
        S.pending.clear();
        pend.forEach((p) => { try { p.reject(err); } catch (e) { /* ignore */ } });
        try { w.terminate(); } catch (e) { /* ignore */ }
      };
      w.onmessageerror = () => { if (!settled) fail(new Error('worker message error')); };
      w.onmessage = (ev) => {
        const m = ev.data || {};
        if (m.type === 'status') { setStatus(m.status); return; }
        if (m.type !== 'reply') return;
        const p = S.pending.get(m.id);
        if (!p) return;
        S.pending.delete(m.id);
        if (m.ok) p.resolve(m.result);
        else {
          const e = new Error(m.error || 'piper error');
          e.cancelled = !!m.cancelled;
          p.reject(e);
        }
      };
      initId = S.seq++;
      S.pending.set(initId, {
        resolve: (r) => {
          if (settled) return;
          settled = true;
          S.worker = w; S.mode = 'worker';
          resolve(r);
        },
        reject: fail
      });
      try { w.postMessage({ type: 'init', id: initId, base: ASSET_BASE }); }
      catch (err) { fail(err); }
    });
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-piper-core="1"]');
      if (existing) {
        if (existing.dataset.loaded === '1' || window.PiperCore) { resolve(); return; }
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Failed to load ' + src)), { once: true });
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.dataset.piperCore = '1';
      s.onload = () => { s.dataset.loaded = '1'; resolve(); };
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
  }

  function initInline() {
    return loadScript(CORE_URL).then(() => {
      if (!window.PiperCore || typeof window.PiperCore.create !== 'function') throw new Error('PiperCore missing');
      S.core = window.PiperCore.create({ base: ASSET_BASE, onStatus: setStatus });
      S.mode = 'inline';
      return S.core.info();
    });
  }

  function init() {
    if (S.readyPromise) return S.readyPromise;
    S.readyPromise = initWorker()
      .catch((err) => { S.lastError = errText(err); S.worker = null; return initInline(); })
      .catch((err) => { S.lastError = errText(err); S.readyPromise = null; throw err; });
    return S.readyPromise;
  }

  function workerCall(msg, transfer) {
    return new Promise((resolve, reject) => {
      if (!S.worker || S.mode !== 'worker') { reject(new Error('piper worker not ready')); return; }
      const id = S.seq++;
      S.pending.set(id, { resolve, reject });
      try { S.worker.postMessage(Object.assign({ id }, msg), transfer || []); }
      catch (err) { S.pending.delete(id); reject(err); }
    });
  }

  const api = {
    version: '1.0.0',
    models: ['ar', 'fr'],
    langModel: Object.assign({}, LANG_MODEL),
    status: S.status,
    onStatus: null,

    hasVoice(lang) { return !!modelForLang(lang); },

    mode() { return S.mode; },

    ready() {
      return init().then((info) => ({ mode: S.mode, version: (info && info.version) || '1.0.0' }));
    },

    ensure(lang) {
      if (!modelForLang(lang)) return Promise.resolve(false);
      return init().then(() => {
        if (S.mode === 'worker') return workerCall({ type: 'ensure', lang });
        return S.core.ensure(lang);
      });
    },

    synth(text, lang, rate) {
      if (!modelForLang(lang)) return Promise.reject(new Error('No neural voice for language: ' + lang));
      return init().then(() => {
        if (S.mode === 'worker') {
          return workerCall({ type: 'synth', text: String(text || ''), lang, rate: Number(rate) || 1 });
        }
        return S.core.synth(String(text || ''), lang, Number(rate) || 1);
      });
    },

    cancelPending() {
      if (S.mode === 'worker' && S.worker) {
        try { S.worker.postMessage({ type: 'cancel', upto: S.seq - 1 }); } catch (e) { /* ignore */ }
      }
    }
  };

  window.PiperTTS = api;
})();
