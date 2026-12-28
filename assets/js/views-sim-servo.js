/* =========================================================
   Miftah — Servo simulator (render + bindings)
   ========================================================= */
function fmtNum(n, digits = 2) {
  const s = Number(n).toFixed(digits);
  return state.lang === 'fr' ? s.replace('.', ',') : s;
}
function fmtMs(angle) { return fmtNum(1 + angle / 90, 2) + ' ms'; }

function servoScopeSvg(angle) {
  const w = 19.5 * (1 + angle / 90);
  const x2 = 64 + w;
  return `<svg class="scope-svg" viewBox="0 0 520 142" role="img" aria-label="${esc(t('sim.scopeTitle'))}">
    <g class="scope-grid">
      <line x1="64" y1="30" x2="64" y2="96"/><line x1="142" y1="30" x2="142" y2="96"/><line x1="220" y1="30" x2="220" y2="96"/><line x1="298" y1="30" x2="298" y2="96"/><line x1="376" y1="30" x2="376" y2="96"/><line x1="454" y1="30" x2="454" y2="96"/>
      <line x1="56" y1="38" x2="500" y2="38"/><line x1="56" y1="94" x2="500" y2="94"/>
    </g>
    <text x="14" y="43" class="scope-txt">${esc(t('sim.scopeHigh'))}</text>
    <text x="14" y="99" class="scope-txt">${esc(t('sim.scopeLow'))}</text>
    <path id="scopePulse" class="scope-wave" d="M64 94 V38 H${x2.toFixed(1)} V94 H454"/>
    <path id="scopeNext" class="scope-wave scope-wave-next" d="M454 94 V38 H${(454 + w).toFixed(1)}"/>
    <g class="scope-measure">
      <line id="scopeMeasureLine" x1="64" y1="17" x2="${x2.toFixed(1)}" y2="17"/>
      <text id="scopeWidthLabel" x="${(64 + w / 2).toFixed(1)}" y="12" text-anchor="middle">${fmtMs(angle)}</text>
    </g>
    <line x1="64" y1="116" x2="454" y2="116" class="scope-dim"/>
    <path d="M64 116l6-4v8zM454 116l-6-4v8z" fill="currentColor" opacity=".5"/>
    <rect x="236" y="107" width="46" height="16" rx="8" class="scope-tag"/><text x="259" y="119" text-anchor="middle" class="scope-txt">20 ms</text>
  </svg>`;
}

function servoStatusText(angle, running, mode) {
  if (running) return t('sim.runningNow');
  if (mode === 'code') return t('sim.pressRun');
  if (angle === 0) return t('servo.sim.statusClosed');
  if (angle === 90) return t('servo.sim.statusOpen');
  return t('servo.sim.statusMid');
}

function renderServoSimulator() {
  const sim = state.servoSim;
  const isManual = sim.mode === 'manual';
  return `<section class="lesson-section" id="sec-servo-sim">
    ${sectionHeading('05', 'sliders', L(SERVO.sim.kicker), L(SERVO.sim.title), L(SERVO.sim.lead), simpleText(SERVO, 'sim'))}
    <div class="sim-grid">
      <div class="sim-visual-col">
        <div class="sim-stage servo-stage" id="servoStage" data-mode="${sim.mode}" aria-label="${esc(L(SERVO.sim.aria))}">
          <div class="stage-readout"><span>${esc(t('sim.targetAngle'))}</span><strong id="servoAngleBig">${sim.angle}°</strong></div>
          <div class="stage-pill"><span class="live-dot"></span><span id="servoPulsePill">${esc(t('sim.pulseWidth'))}: ${fmtMs(sim.angle)}</span></div>
          ${simBarrierSvg()}
        </div>
        <div class="scope-card">
          <div class="scope-head">
            <h4>${I('signal')} ${esc(t('sim.scopeTitle'))}</h4>
            <span>${esc(t('sim.scopePeriod'))}</span>
          </div>
          ${servoScopeSvg(sim.angle)}
          <div class="scope-foot"><span>${esc(t('sim.formula'))}</span><strong id="servoFormulaVal">${fmtMs(sim.angle)}</strong></div>
        </div>
      </div>
      <div class="sim-panel card">
        <div class="segmented" role="group" aria-label="${esc(t('lesson.tabSim'))}">
          <button type="button" class="seg-btn ${isManual ? 'is-active' : ''}" data-servo-mode="manual">${I('sliders')}${esc(t('sim.manualMode'))}</button>
          <button type="button" class="seg-btn ${!isManual ? 'is-active' : ''}" data-servo-mode="code">${I('code')}${esc(t('sim.codeMode'))}</button>
        </div>
        <div class="sim-box" id="servoManualBox" ${isManual ? '' : 'hidden'}>
          <label class="sim-label" for="servoSlider"><span>${esc(t('sim.sliderLabel'))}</span><output id="servoSliderVal">${sim.angle}°</output></label>
          <input class="sim-range" type="range" id="servoSlider" min="0" max="180" step="1" value="${sim.angle}" aria-label="${esc(t('sim.sliderLabel'))}">
          <div class="range-scale"><span>0°</span><span>45°</span><span>90°</span><span>135°</span><span>180°</span></div>
          <div class="preset-row" role="group" aria-label="${esc(t('sim.presetsLabel'))}">
            ${[0, 45, 90, 135, 180].map(a => `<button type="button" class="preset-btn ${sim.angle === a ? 'is-active' : ''}" data-servo-angle="${a}">${a}°</button>`).join('')}
          </div>
          <p class="sim-note">${I('info')}<span>${esc(t('servo.sim.note'))}</span></p>
        </div>
        <div class="sim-box" id="servoCodeBox" ${isManual ? 'hidden' : ''}>
          <div class="code-steps" id="servoCodeSteps">
            <div class="code-step" data-step="0"><span class="cs-no">1</span><div class="cs-code"><code>barrier.write(0);</code><code>delay(2000);</code></div><span class="cs-label">${esc(t('sim.stepClosed'))}</span></div>
            <div class="code-step" data-step="1"><span class="cs-no">2</span><div class="cs-code"><code>barrier.write(90);</code><code>delay(3000);</code></div><span class="cs-label">${esc(t('sim.stepOpen'))}</span></div>
          </div>
          <button type="button" class="btn btn-primary btn-block" id="servoRunBtn">${sim.running ? I('stop') : I('play')}<span>${esc(sim.running ? t('sim.stopCode') : t('sim.runCode'))}</span></button>
          <p class="sim-note">${I('info')}<span>${esc(t('sim.pressRun'))}</span></p>
        </div>
        <div class="sim-status" id="servoStatusText" aria-live="polite">${esc(servoStatusText(sim.angle, sim.running, sim.mode))}</div>
        <p class="sim-footnote">${esc(t('sim.speedNote'))}</p>
      </div>
    </div>
  </section>`;
}

function updateServoStatusDom() {
  const sim = state.servoSim;
  const st = $('#servoStatusText');
  if (st) st.textContent = servoStatusText(sim.angle, sim.running, sim.mode);
}

function updateServoRunButton() {
  const btn = $('#servoRunBtn');
  if (!btn) return;
  btn.innerHTML = `${state.servoSim.running ? I('stop') : I('play')}<span>${esc(state.servoSim.running ? t('sim.stopCode') : t('sim.runCode'))}</span>`;
}

function updateServoVisuals(angle) {
  const a = Math.max(0, Math.min(180, Math.round(angle)));
  const w = 19.5 * (1 + a / 90);
  const big = $('#servoAngleBig'); if (big) big.textContent = a + '°';
  const slider = $('#servoSlider'); if (slider) slider.value = a;
  const out = $('#servoSliderVal'); if (out) out.textContent = a + '°';
  if (slider) { slider.style.setProperty('--val', (a / 180 * 100) + '%'); }
  $$('.preset-btn').forEach(b => b.classList.toggle('is-active', Number(b.dataset.servoAngle) === a));
  const arm = $('#servoGateArm'); if (arm) arm.setAttribute('transform', `rotate(${-a} 151 252)`);
  const pulse = $('#scopePulse');
  if (pulse) {
    pulse.setAttribute('d', `M64 94 V38 H${(64 + w).toFixed(1)} V94 H454`);
    const next = $('#scopeNext'); if (next) next.setAttribute('d', `M454 94 V38 H${(454 + w).toFixed(1)}`);
    const line = $('#scopeMeasureLine'); if (line) { line.setAttribute('x2', (64 + w).toFixed(1)); }
    const lbl = $('#scopeWidthLabel'); if (lbl) { lbl.setAttribute('x', (64 + w / 2).toFixed(1)); lbl.textContent = fmtMs(a); }
  }
  const pill = $('#servoPulsePill'); if (pill) pill.textContent = `${t('sim.pulseWidth')}: ${fmtMs(a)}`;
  const fv = $('#servoFormulaVal'); if (fv) fv.textContent = fmtMs(a);
  updateServoStatusDom();
}

function setServoAngle(angle, opts = {}) {
  const prev = state.servoSim.angle;
  const next = Math.max(0, Math.min(180, Math.round(angle)));
  state.servoSim.angle = next;
  updateServoVisuals(next);
  if (typeof simAudio !== 'undefined' && !opts.silent) {
    simAudio.servoMove(prev, next, opts);
  }
}

function setServoMode(mode) {
  const sim = state.servoSim;
  if (sim.mode === mode) return;
  sim.running = false; runGeneration++;
  sim.mode = mode;
  $$('[data-servo-mode]').forEach(b => b.classList.toggle('is-active', b.dataset.servoMode === mode));
  const mBox = $('#servoManualBox'), cBox = $('#servoCodeBox');
  if (mBox) mBox.hidden = mode !== 'manual';
  if (cBox) cBox.hidden = mode !== 'code';
  $$('#servoCodeSteps .code-step').forEach(el => el.classList.remove('is-active'));
  updateServoRunButton();
  updateServoStatusDom();
}

async function toggleServoAuto() {
  const sim = state.servoSim;
  if (sim.running) {
    sim.running = false; runGeneration++;
    if (typeof simAudio !== 'undefined') simAudio.simStop();
    $$('#servoCodeSteps .code-step').forEach(el => el.classList.remove('is-active'));
    updateServoRunButton(); updateServoStatusDom();
    return;
  }
  sim.running = true;
  if (typeof simAudio !== 'undefined') simAudio.simStart();
  const gen = ++runGeneration;
  updateServoRunButton(); updateServoStatusDom();
  let step = 0;
  while (sim.running && gen === runGeneration) {
    const isClosed = step % 2 === 0;
    setServoAngle(isClosed ? 0 : 90);
    $$('#servoCodeSteps .code-step').forEach(el => el.classList.toggle('is-active', Number(el.dataset.step) === (isClosed ? 0 : 1)));
    await sleep(isClosed ? 1500 : 2200);
    step++;
  }
}

function bindServoSimulator() {
  $$('[data-servo-mode]').forEach(btn => btn.addEventListener('click', () => setServoMode(btn.dataset.servoMode)));
  const slider = $('#servoSlider');
  if (slider) slider.addEventListener('input', () => setServoAngle(Number(slider.value), { drag: true }));
  $$('.preset-btn').forEach(btn => btn.addEventListener('click', () => setServoAngle(Number(btn.dataset.servoAngle), { force: true })));
  const runBtn = $('#servoRunBtn');
  if (runBtn) runBtn.addEventListener('click', toggleServoAuto);
  updateServoVisuals(state.servoSim.angle);
}
