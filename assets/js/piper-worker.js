/* ILY@5v999 — Web Worker hosting the offline Piper neural voice core (piper-core.js).
   Keeps WASM inference off the UI thread. Protocol: postMessage({type,id,...}) / reply. */
importScripts('piper-core.js');

var _core = null;
var _chain = Promise.resolve();
var _entries = [];
var _lastStatusPost = 0;

function _errText(err) { return String((err && err.message) || err || 'piper error'); }

function _reply(m) { self.postMessage(m); }

function _sendStatus(force) {
  if (!_core) return;
  var now = Date.now();
  if (!force && now - _lastStatusPost < 150) return;
  _lastStatusPost = now;
  var s = _core.status;
  _reply({ type: 'status', status: { stage: s.stage, model: s.model, loaded: s.loaded, total: s.total } });
}

function _runSynth(entry) {
  if (entry.cancelled) return Promise.resolve();
  entry.started = true;
  return _core.synth(entry.text, entry.lang, entry.rate).then(function (r) {
    if (entry.cancelled) return;
    _sendStatus(true);
    self.postMessage({ type: 'reply', id: entry.id, ok: true, result: { wav: r.wav, sampleRate: r.sampleRate, duration: r.duration, phonemes: r.phonemes } }, [r.wav]);
  }, function (err) {
    if (entry.cancelled) return;
    _reply({ type: 'reply', id: entry.id, ok: false, error: _errText(err) });
  });
}

self.onmessage = function (ev) {
  var m = ev.data || {};
  if (m.type === 'init') {
    try {
      if (!self.PiperCore) throw new Error('PiperCore missing');
      _core = self.PiperCore.create({
        base: m.base,
        onStatus: function (s) {
          // model download progress (throttled), then stage changes immediately
          _sendStatus(false);
        }
      });
      _reply({ type: 'reply', id: m.id, ok: true, result: _core.info() });
    } catch (err) {
      _reply({ type: 'reply', id: m.id, ok: false, error: _errText(err) });
    }
    return;
  }
  if (!_core) {
    if (m.id) _reply({ type: 'reply', id: m.id, ok: false, error: 'piper worker not initialised' });
    return;
  }
  if (m.type === 'ensure') {
    _core.ensure(m.lang).then(function (ok) {
      _reply({ type: 'reply', id: m.id, ok: true, result: ok });
    }, function (err) {
      _reply({ type: 'reply', id: m.id, ok: false, error: _errText(err) });
    });
    return;
  }
  if (m.type === 'synth') {
    var entry = { id: m.id, text: m.text, lang: m.lang, rate: m.rate, cancelled: false, started: false };
    _entries.push(entry);
    var run = function () {
      // yield to the worker event loop first so a queued "cancel" message is applied
      return new Promise(function (res) { setTimeout(res, 0); })
        .then(function () { return _runSynth(entry); })
        .then(function () { var i = _entries.indexOf(entry); if (i >= 0) _entries.splice(i, 1); });
    };
    _chain = _chain.then(run, run).catch(function () {});
    return;
  }
  if (m.type === 'cancel') {
    var upto = Number(m.upto) || 0;
    for (var i = 0; i < _entries.length; i++) {
      var e = _entries[i];
      if (!e.started && !e.cancelled && e.id <= upto) {
        e.cancelled = true;
        _reply({ type: 'reply', id: e.id, ok: false, error: 'cancelled', cancelled: true });
      }
    }
    return;
  }
  if (m.id) _reply({ type: 'reply', id: m.id, ok: false, error: 'unknown message type' });
};
