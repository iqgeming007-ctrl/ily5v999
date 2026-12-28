/* =========================================================
   Miftah — DC motors simulator (L298N logic + render)
   ========================================================= */
Object.assign(UI, {
  'sim.demoHint': T(
    'شغّل البرنامج لترى الروبوت ينفّذ التسلسل تلقائيًا: أمام، خلف، يسار، يمين، ثم توقّف.',
    'Lance le programme pour voir le robot exécuter la séquence : avant, arrière, gauche, droite, puis arrêt.',
    'Run the program to watch the robot follow the sequence: forward, backward, left, right, then stop.'
  ),
  'sim.manualHintMotors': T(
    'اختر اتجاه كل محرّك وسرعته. إذا اختلفت السرعتان ينحرف الروبوت نحو الجهة الأبطأ.',
    'Choisis le sens et la vitesse de chaque moteur. Si les vitesses diffèrent, le robot tire vers le côté le plus lent.',
    'Pick each motor’s direction and speed. If the speeds differ, the robot pulls toward the slower side.'
  ),
  'sim.dpadLabel': T('اتجاه الحركة', 'Sens du mouvement', 'Movement direction'),
  'sim.manualSpeedA': T('سرعة المحرّك A', 'Vitesse du moteur A', 'Motor A speed'),
  'sim.manualSpeedB': T('سرعة المحرّك B', 'Vitesse du moteur B', 'Motor B speed'),
  'sim.speedVal': T('السرعة', 'Vitesse', 'Speed'),
  'sim.demoTitle': T('تسلسل البرنامج', 'Séquence du programme', 'Program sequence'),
  'sim.pinMonitorNote': T(
    'القيم المعروضة هي ما يرسله الأردوينو فعلًا إلى L298N: HIGH أو LOW للمداخل، ورقم من 0 إلى 255 لمنفذَي ENA و ENB.',
    'Les valeurs affichées sont ce que l’Arduino envoie réellement au L298N : HIGH ou LOW aux entrées, et un nombre de 0 à 255 sur ENA et ENB.',
    'The values shown are what the Arduino really sends to the L298N: HIGH or LOW on the inputs, and a number from 0 to 255 on ENA and ENB.'
  )
});

const MOTOR_DEMO = [
  { move: 'forward', speed: 200, dur: 1700 },
  { move: 'backward', speed: 200, dur: 1700 },
  { move: 'left', speed: 180, dur: 1000 },
  { move: 'right', speed: 180, dur: 1000 },
  { move: 'stop', speed: null, dur: 950 }
];
const MOTOR_DIR_PINS = { forward: ['HIGH', 'LOW'], backward: ['LOW', 'HIGH'], stop: ['LOW', 'LOW'] };
const MOTOR_MOVE_LABEL = { forward: 'sim.moveForward', backward: 'sim.moveBackward', left: 'sim.turnLeft', right: 'sim.turnRight', stop: 'sim.stopMove' };
const MOTOR_MOVE_ICON = { forward: 'arrowUp', backward: 'arrowDown', left: 'arrowLeft', right: 'arrowRight', stop: 'stop' };
const MOTOR_STATUS_KEY = { forward: 'sim.statusForward', backward: 'sim.statusBackward', left: 'sim.statusLeft', right: 'sim.statusRight', stop: 'sim.statusStop' };

function motorMotionRun(aDir, aSpeed, bDir, bSpeed) {
  const a = aSpeed > 0 && aDir !== 'stop' ? (aDir === 'forward' ? 1 : -1) : 0;
  const b = bSpeed > 0 && bDir !== 'stop' ? (bDir === 'forward' ? 1 : -1) : 0;
  if (a === 0 && b === 0) return 'stop';
  if (a > 0 && b > 0) return 'forward';
  if (a < 0 && b < 0) return 'backward';
  return b > a ? 'left' : 'right';
}

function motorSnapshot(sim = state.motorSim) {
  let aDir = 'stop', bDir = 'stop', aSpeed = 0, bSpeed = 0;
  if (sim.mode === 'preset') {
    const v = Math.max(0, Math.min(255, sim.speed));
    if (sim.move === 'forward') { aDir = 'forward'; bDir = 'forward'; aSpeed = v; bSpeed = v; }
    else if (sim.move === 'backward') { aDir = 'backward'; bDir = 'backward'; aSpeed = v; bSpeed = v; }
    else if (sim.move === 'left') { aDir = 'backward'; bDir = 'forward'; aSpeed = v; bSpeed = v; }
    else if (sim.move === 'right') { aDir = 'forward'; bDir = 'backward'; aSpeed = v; bSpeed = v; }
  } else {
    aDir = sim.manualA.dir; bDir = sim.manualB.dir;
    aSpeed = aDir === 'stop' ? 0 : Math.max(0, Math.min(255, sim.manualA.speed));
    bSpeed = bDir === 'stop' ? 0 : Math.max(0, Math.min(255, sim.manualB.speed));
  }
  const pinsA = MOTOR_DIR_PINS[aDir] || MOTOR_DIR_PINS.stop;
  const pinsB = MOTOR_DIR_PINS[bDir] || MOTOR_DIR_PINS.stop;
  const motion = motorMotionRun(aDir, aSpeed, bDir, bSpeed);
  const moving = aSpeed > 0 || bSpeed > 0;
  let statusKey;
  if (sim.running) statusKey = 'sim.statusDemo';
  else if (!moving) statusKey = (aDir !== 'stop' || bDir !== 'stop') ? 'sim.statusZero' : 'sim.statusStop';
  else statusKey = MOTOR_STATUS_KEY[motion];
  return {
    aDir, bDir, aSpeed: Math.round(aSpeed), bSpeed: Math.round(bSpeed),
    in1: pinsA[0], in2: pinsA[1], in3: pinsB[0], in4: pinsB[1],
    motion, statusKey, moving,
    maxSpeed: Math.max(Math.round(aSpeed), Math.round(bSpeed)),
    presetSpeed: Math.round(Math.max(0, Math.min(255, sim.speed)))
  };
}

function motorTiming(snap) {
  const spd = snap.motion === 'stop' ? 0 : Math.max(snap.aSpeed, snap.bSpeed);
  return {
    spin: Math.round(760 - spd * 2.1),
    dur: Math.round(2600 - spd * 6.8),
    lane: Math.round(1250 - spd * 3.9)
  };
}

function motorDemoStepsHtml() {
  return MOTOR_DEMO.map((s, i) =>
    `<span class="demo-step" data-demo-step="${i}">${I(MOTOR_MOVE_ICON[s.move])}<span>${esc(t(MOTOR_MOVE_LABEL[s.move]))}</span></span>`
  ).join('');
}

function motorsSimRenderParts() {
  const sim = state.motorSim;
  const snap = motorSnapshot();
  const tmg = motorTiming(snap);
  const isPreset = sim.mode === 'preset';
  const pins = {
    ena: snap.aSpeed, in1: snap.in1, in2: snap.in2, in3: snap.in3, in4: snap.in4, enb: snap.bSpeed
  };
  const stageReadout = isPreset ? snap.presetSpeed : snap.maxSpeed;
  const pinCell = (id, name, pin, value, type) => {
    const isHigh = value === 'HIGH';
    const pct = Math.round((value / 255) * 100);
    const cls = type === 'pwm' ? (value > 0 ? 'is-pwm' : 'is-off') : (isHigh ? 'is-high' : 'is-low');
    return `<div class="pm-cell ${cls}" data-pin="${id}">
      <span class="pm-name">${esc(name)}<i>${esc(pin)}</i></span>
      <span class="pm-val" id="pin_${id}">${esc(String(value))}</span>
      ${type === 'pwm' ? `<span class="pm-bar"><i id="pin_${id}_bar" style="width:${pct}%"></i></span>` : ''}
    </div>`;
  };
  return `
    <div class="sim-stage motor-stage ${snap.motion === 'stop' ? 'is-idle' : ''}" id="motorStage"
      data-move="${snap.motion}" data-a="${snap.aSpeed > 0 ? snap.aDir : 'stop'}" data-b="${snap.bSpeed > 0 ? snap.bDir : 'stop'}"
      style="--spin:${tmg.spin}ms;--dur:${tmg.dur}ms;--lane:${tmg.lane}ms" role="img" aria-label="${esc(t('sim.robotAria'))}">
      <div class="stage-readout"><span>${esc(t('sim.pwmSpeed'))}</span><strong><span id="motorSpeedBig">${stageReadout}</span><small>/ 255</small></strong></div>
      <div class="stage-pill"><span class="live-dot"></span><span id="motorMovePill">${esc(t(MOTOR_MOVE_LABEL[snap.motion]))}</span></div>
      <div class="rover-arena">
        <div class="arena-glow" aria-hidden="true"></div>
        <div class="arena-lines" aria-hidden="true"></div>
        <div class="rover-mover"><div class="rover-tilt">${roverTopSvg('sim')}</div></div>
      </div>
    </div>
    <div class="pin-monitor card">
      <div class="pm-head"><h4>${I('cpu')}${esc(t('sim.pinsLive'))}</h4><span class="pm-chip">L298N</span></div>
      <div class="pm-group">
        <span class="pm-group-label">${esc(t('sim.motorA'))} · ENA · IN1 · IN2</span>
        <div class="pm-row">
          ${pinCell('ena', 'ENA', 'D9', pins.ena, 'pwm')}
          ${pinCell('in1', 'IN1', 'D8', pins.in1, 'in')}
          ${pinCell('in2', 'IN2', 'D7', pins.in2, 'in')}
        </div>
      </div>
      <div class="pm-group">
        <span class="pm-group-label">${esc(t('sim.motorB'))} · ENB · IN3 · IN4</span>
        <div class="pm-row">
          ${pinCell('enb', 'ENB', 'D3', pins.enb, 'pwm')}
          ${pinCell('in3', 'IN3', 'D4', pins.in3, 'in')}
          ${pinCell('in4', 'IN4', 'D2', pins.in4, 'in')}
        </div>
      </div>
      <p class="pm-note">${esc(t('sim.pinMonitorNote'))}</p>
    </div>`;
}

function motorsSimPanelHtml() {
  const sim = state.motorSim;
  const isPreset = sim.mode === 'preset';
  const dirBtn = (key, d, k, ic) => `<button type="button" class="dir-btn ${sim[key].dir === d ? 'is-active' : ''}" data-motor-dir="${key}" data-dir="${d}">${I(ic)}<span>${esc(t(k))}</span></button>`;
  return `
    <div class="segmented" role="group" aria-label="${esc(t('sim.stageMove'))}">
      <button type="button" class="seg-btn ${isPreset ? 'is-active' : ''}" data-motor-mode="preset">${I('grid')}${esc(t('sim.presetMode'))}</button>
      <button type="button" class="seg-btn ${!isPreset ? 'is-active' : ''}" data-motor-mode="manual">${I('sliders')}${esc(t('sim.manualModeMotors'))}</button>
    </div>
    <div class="sim-box" id="motorPresetBox" ${isPreset ? '' : 'hidden'}>
      <p class="sim-note">${I('info')}<span>${esc(t('sim.presetIntro'))}</span></p>
      <div class="dpad" id="motorDpad" role="group" aria-label="${esc(t('sim.dpadLabel'))}">
        <button type="button" class="dpad-btn dpad-up ${sim.move === 'forward' ? 'is-active' : ''}" data-move="forward">${I('arrowUp')}<span>${esc(t('sim.moveForward'))}</span></button>
        <button type="button" class="dpad-btn dpad-left ${sim.move === 'left' ? 'is-active' : ''}" data-move="left">${I('arrowLeft')}<span>${esc(t('sim.turnLeft'))}</span></button>
        <button type="button" class="dpad-btn dpad-stop ${sim.move === 'stop' ? 'is-active' : ''}" data-move="stop">${I('stop')}<span>${esc(t('sim.stopMove'))}</span></button>
        <button type="button" class="dpad-btn dpad-right ${sim.move === 'right' ? 'is-active' : ''}" data-move="right">${I('arrowRight')}<span>${esc(t('sim.turnRight'))}</span></button>
        <button type="button" class="dpad-btn dpad-down ${sim.move === 'backward' ? 'is-active' : ''}" data-move="backward">${I('arrowDown')}<span>${esc(t('sim.moveBackward'))}</span></button>
      </div>
      <label class="sim-label" for="motorSpeed"><span>${I('gauge')}${esc(t('sim.speed'))}</span><output id="motorSpeedVal">${sim.speed}</output></label>
      <input class="sim-range" type="range" id="motorSpeed" min="0" max="255" step="1" value="${sim.speed}" aria-label="${esc(t('sim.speed'))}">
      <div class="range-scale"><span>0</span><span>64</span><span>128</span><span>192</span><span>255</span></div>
      <div class="demo-block">
        <span class="demo-label">${I('play')}${esc(t('sim.demoTitle'))}</span>
        <div class="demo-steps" id="motorDemoSteps">${motorDemoStepsHtml()}</div>
        <button type="button" class="btn btn-primary btn-block" id="motorDemoBtn">${I(sim.running ? 'stop' : 'play')}<span>${esc(sim.running ? t('sim.demoStop') : t('sim.demoRun'))}</span></button>
      </div>
      <p class="sim-note">${I('sparkles')}<span>${esc(t('sim.demoHint'))}</span></p>
    </div>
    <div class="sim-box" id="motorManualBox" ${isPreset ? 'hidden' : ''}>
      <p class="sim-note">${I('info')}<span>${esc(t('sim.manualIntro'))}</span></p>
      <div class="motor-ctl">
        <div class="mc-head"><span class="mc-badge a">A</span><strong>${esc(t('sim.motorA'))}</strong><em>${esc(t('sim.leftWheel'))}</em></div>
        <div class="dir-seg" role="group" aria-label="${esc(t('sim.motorA'))} · ${esc(t('sim.direction'))}">
          ${dirBtn('manualA', 'forward', 'sim.dirForward', 'arrowUp')}${dirBtn('manualA', 'stop', 'sim.dirStop', 'stop')}${dirBtn('manualA', 'backward', 'sim.dirBackward', 'arrowDown')}
        </div>
        <label class="sim-label" for="motorSpeedA"><span>${esc(t('sim.manualSpeedA'))}</span><output id="motorSpeedAVal">${sim.manualA.speed}</output></label>
        <input class="sim-range" type="range" id="motorSpeedA" min="0" max="255" step="1" value="${sim.manualA.speed}" aria-label="${esc(t('sim.manualSpeedA'))}">
      </div>
      <div class="motor-ctl">
        <div class="mc-head"><span class="mc-badge b">B</span><strong>${esc(t('sim.motorB'))}</strong><em>${esc(t('sim.rightWheel'))}</em></div>
        <div class="dir-seg" role="group" aria-label="${esc(t('sim.motorB'))} · ${esc(t('sim.direction'))}">
          ${dirBtn('manualB', 'forward', 'sim.dirForward', 'arrowUp')}${dirBtn('manualB', 'stop', 'sim.dirStop', 'stop')}${dirBtn('manualB', 'backward', 'sim.dirBackward', 'arrowDown')}
        </div>
        <label class="sim-label" for="motorSpeedB"><span>${esc(t('sim.manualSpeedB'))}</span><output id="motorSpeedBVal">${sim.manualB.speed}</output></label>
        <input class="sim-range" type="range" id="motorSpeedB" min="0" max="255" step="1" value="${sim.manualB.speed}" aria-label="${esc(t('sim.manualSpeedB'))}">
      </div>
      <p class="sim-note">${I('lightbulb')}<span>${esc(t('sim.manualHintMotors'))}</span></p>
    </div>
    <div class="sim-status" id="motorStatusText" aria-live="polite">${esc(t(motorSnapshot().statusKey))}</div>
    <p class="sim-footnote">${esc(t('sim.speedZeroNote'))}</p>`;
}

function renderMotorsSimulator() {
  return `<section class="lesson-section" id="sec-motors-sim">
    ${sectionHeading('05', 'sliders', L(MOTORS.sim.kicker), L(MOTORS.sim.title), L(MOTORS.sim.lead), simpleText(MOTORS, 'sim'))}
    <div class="sim-grid motors-sim-grid">
      <div class="sim-visual-col" id="motorsSimVisual">${motorsSimRenderParts()}</div>
      <div class="sim-panel card" id="motorsSimPanel">${motorsSimPanelHtml()}</div>
    </div>
  </section>`;
}

/* ---------- live updates ---------- */
function setPwmPin(id, val) {
  const el = document.getElementById('pin_' + id);
  const bar = document.getElementById('pin_' + id + '_bar');
  if (el) el.textContent = String(val);
  if (bar) bar.style.width = Math.round((val / 255) * 100) + '%';
  const cell = el && el.closest('.pm-cell');
  if (cell) {
    cell.classList.toggle('is-pwm', val > 0);
    cell.classList.toggle('is-off', val <= 0);
  }
}
function setLogicPin(id, val) {
  const el = document.getElementById('pin_' + id);
  if (!el) return;
  el.textContent = val;
  const cell = el.closest('.pm-cell');
  if (cell) {
    cell.classList.toggle('is-high', val === 'HIGH');
    cell.classList.toggle('is-low', val !== 'HIGH');
  }
}
function updateMotorDemoBtn() {
  const btn = $('#motorDemoBtn');
  if (!btn) return;
  const sim = state.motorSim;
  btn.innerHTML = `${I(sim.running ? 'stop' : 'play')}<span>${esc(sim.running ? t('sim.demoStop') : t('sim.demoRun'))}</span>`;
}
function markMotorDemoStep(idx) {
  $$('#motorDemoSteps .demo-step').forEach(el => el.classList.toggle('is-active', Number(el.dataset.demoStep) === idx));
}
function stopMotorDemo() {
  const sim = state.motorSim;
  if (!sim.running) return;
  sim.running = false;
  runGeneration++;
  sim.move = 'stop';
  markMotorDemoStep(-1);
  updateMotorDemoBtn();
  if (typeof simAudio !== 'undefined') simAudio.stopAll();
}

function updateMotorsSimDom() {
  const sim = state.motorSim;
  const snap = motorSnapshot();
  const stage = $('#motorStage');
  if (!stage) return;
  const tmg = motorTiming(snap);
  stage.dataset.move = snap.motion;
  stage.dataset.a = snap.aSpeed > 0 ? snap.aDir : 'stop';
  stage.dataset.b = snap.bSpeed > 0 ? snap.bDir : 'stop';
  stage.classList.toggle('is-idle', snap.motion === 'stop');
  stage.style.setProperty('--spin', tmg.spin + 'ms');
  stage.style.setProperty('--dur', tmg.dur + 'ms');
  stage.style.setProperty('--lane', tmg.lane + 'ms');

  const big = $('#motorSpeedBig');
  if (big) big.textContent = sim.mode === 'preset' ? snap.presetSpeed : snap.maxSpeed;
  const pill = $('#motorMovePill');
  if (pill) pill.textContent = t(MOTOR_MOVE_LABEL[snap.motion]);

  setPwmPin('ena', snap.aSpeed);
  setPwmPin('enb', snap.bSpeed);
  setLogicPin('in1', snap.in1);
  setLogicPin('in2', snap.in2);
  setLogicPin('in3', snap.in3);
  setLogicPin('in4', snap.in4);

  const sp = $('#motorSpeed');
  if (sp) {
    if (sp.value !== String(sim.speed)) sp.value = sim.speed;
    sp.style.setProperty('--val', (sim.speed / 255 * 100) + '%');
  }
  const spv = $('#motorSpeedVal');
  if (spv) spv.textContent = sim.speed;
  const sa = $('#motorSpeedA');
  if (sa) {
    if (sa.value !== String(sim.manualA.speed)) sa.value = sim.manualA.speed;
    sa.style.setProperty('--val', (sim.manualA.speed / 255 * 100) + '%');
  }
  const sav = $('#motorSpeedAVal');
  if (sav) sav.textContent = sim.manualA.speed;
  const sb = $('#motorSpeedB');
  if (sb) {
    if (sb.value !== String(sim.manualB.speed)) sb.value = sim.manualB.speed;
    sb.style.setProperty('--val', (sim.manualB.speed / 255 * 100) + '%');
  }
  const sbv = $('#motorSpeedBVal');
  if (sbv) sbv.textContent = sim.manualB.speed;

  const st = $('#motorStatusText');
  if (st) st.textContent = t(snap.statusKey);

  $$('#motorDpad [data-move]').forEach(b => b.classList.toggle('is-active', b.dataset.move === sim.move));
  $$('[data-motor-dir]').forEach(b => {
    const key = b.dataset.motorDir;
    b.classList.toggle('is-active', sim[key] && sim[key].dir === b.dataset.dir);
  });

  if (typeof simAudio !== 'undefined') simAudio.motorUpdate(snap);
}

function setMotorMode(mode) {
  const sim = state.motorSim;
  if (sim.mode === mode) return;
  if (sim.running) stopMotorDemo();
  sim.mode = mode;
  $$('[data-motor-mode]').forEach(b => b.classList.toggle('is-active', b.dataset.motorMode === mode));
  const pBox = $('#motorPresetBox'), mBox = $('#motorManualBox');
  if (pBox) pBox.hidden = mode !== 'preset';
  if (mBox) mBox.hidden = mode !== 'manual';
  updateMotorsSimDom();
}

async function toggleMotorDemo() {
  const sim = state.motorSim;
  if (sim.running) {
    stopMotorDemo();
    if (typeof simAudio !== 'undefined') simAudio.simStop();
    updateMotorsSimDom();
    return;
  }
  sim.running = true;
  if (typeof simAudio !== 'undefined') simAudio.simStart();
  const gen = ++runGeneration;
  updateMotorDemoBtn();
  updateMotorsSimDom();
  for (let i = 0; i < MOTOR_DEMO.length; i++) {
    if (!sim.running || gen !== runGeneration) return;
    const step = MOTOR_DEMO[i];
    sim.move = step.move;
    if (step.speed != null) sim.speed = step.speed;
    markMotorDemoStep(i);
    updateMotorsSimDom();
    await sleep(step.dur);
    if (gen !== runGeneration) return;
  }
  if (gen === runGeneration) {
    sim.running = false;
    sim.move = 'stop';
    markMotorDemoStep(-1);
    updateMotorDemoBtn();
    updateMotorsSimDom();
  }
}

function bindMotorsSimulator() {
  $$('[data-motor-mode]').forEach(btn => btn.addEventListener('click', () => setMotorMode(btn.dataset.motorMode)));
  $$('#motorDpad [data-move]').forEach(btn => btn.addEventListener('click', () => {
    const sim = state.motorSim;
    if (sim.running) stopMotorDemo();
    sim.move = btn.dataset.move;
    updateMotorsSimDom();
  }));
  const speed = $('#motorSpeed');
  if (speed) speed.addEventListener('input', () => {
    const sim = state.motorSim;
    if (sim.running) stopMotorDemo();
    sim.speed = Number(speed.value);
    updateMotorsSimDom();
  });
  const demoBtn = $('#motorDemoBtn');
  if (demoBtn) demoBtn.addEventListener('click', toggleMotorDemo);
  $$('[data-motor-dir]').forEach(btn => btn.addEventListener('click', () => {
    const sim = state.motorSim;
    const group = sim[btn.dataset.motorDir];
    if (group) group.dir = btn.dataset.dir;
    updateMotorsSimDom();
  }));
  [['motorSpeedA', 'manualA'], ['motorSpeedB', 'manualB']].forEach(([id, key]) => {
    const el = $('#' + id);
    if (el) el.addEventListener('input', () => {
      state.motorSim[key].speed = Number(el.value);
      updateMotorsSimDom();
    });
  });
  updateMotorsSimDom();
}
