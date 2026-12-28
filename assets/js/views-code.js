/* =========================================================
   Miftah — syntax-highlighted code windows + copy helper
   ========================================================= */
function highlightLine(line) {
  let comment = '';
  const cIdx = line.indexOf('//');
  if (cIdx >= 0) { comment = line.slice(cIdx); line = line.slice(0, cIdx); }
  const re = /(#\w+)|\b(void|const|int|char|bool|if|else|for|while|return|true|false)\b|\b(Servo|SoftwareSerial|Serial)\b|\b([A-Za-z_]\w*)(?=\s*\()|\b(OUTPUT|INPUT|INPUT_PULLUP|HIGH|LOW)\b|\b(\d+)\b|(<[^>]+>)/g;
  let out = '', last = 0, m;
  while ((m = re.exec(line))) {
    out += esc(line.slice(last, m.index));
    const tok = m[0];
    let cls = '';
    if (m[1]) cls = 'tok-pre';
    else if (m[2]) cls = 'tok-key';
    else if (m[3]) cls = 'tok-type';
    else if (m[4]) {
      cls = /^(digitalWrite|analogWrite|digitalRead|analogRead|pinMode|delay|attach|write|begin|available|read|print|println|map|moteurs|avancer|reculer|tournerGauche|tournerDroite|arreter)$/.test(tok) ? 'tok-fn' : 'tok-plain';
    }
    else if (m[5]) cls = 'tok-const';
    else if (m[6]) cls = 'tok-num';
    else if (m[7]) cls = 'tok-str';
    out += cls ? `<span class="${cls}">${esc(tok)}</span>` : esc(tok);
    last = re.lastIndex;
  }
  out += esc(line.slice(last));
  if (comment) out += `<span class="tok-com">${esc(comment)}</span>`;
  return out || ' ';
}

function codeToHtml(code) {
  return code.split('\n').map((line, i) =>
    `<span class="code-line" data-line="${i + 1}"><span class="ln" aria-hidden="true">${i + 1}</span><span class="lc">${highlightLine(line)}</span></span>`
  ).join('');
}

function renderCodeWindow(code, opts = {}) {
  const file = opts.file || 'sketch.ino';
  return `<div class="code-window ${opts.extraClass || ''}">
    <div class="code-head">
      <span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="code-file">${esc(file)}</span>
      <button class="copy-btn" type="button" data-copy-btn>${I('copy')}<span>${esc(t('code.copy'))}</span></button>
    </div>
    <pre class="code-pre" dir="ltr" tabindex="0" aria-label="${esc(file)}"><code>${codeToHtml(code)}</code></pre>
  </div>`;
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch (err) { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (err) { return false; }
}

function bindCopyButton(btn, getCode) {
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const code = typeof getCode === 'function' ? getCode() : getCode;
    const ok = await copyToClipboard(code);
    if (!ok) return;
    const label = btn.querySelector('span');
    const old = label.textContent;
    btn.classList.add('is-copied');
    label.textContent = t('code.copied');
    if (typeof playTone === 'function') playTone('copy');
    if (typeof showToast === 'function') showToast(t('code.copied'), 'check');
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => { btn.classList.remove('is-copied'); label.textContent = old; }, 1600);
  });
}
