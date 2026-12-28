/* =========================================================
   Miftah — lesson page: layout, sections, wiring/code/demo bindings
   ========================================================= */
Object.assign(UI, {
  'lesson.mission': T('المطلوب', 'Ce qu’il faut faire', 'What we must do'),
  'lesson.constraints': T('شروط يجب احترامها', 'Contraintes à respecter', 'Constraints to respect'),
  'lesson.tabsAria': T('أقسام الدرس', 'Sections de la leçon', 'Lesson sections'),
  'lesson.demoTry': T('جرّب بنفسك', 'Essaie toi-même', 'Try it yourself'),
  'lesson.metaProjects': T('{n} مشاريع', '{n} projets', '{n} projects'),
  'lesson.nextFinal': T('الاختبار الشامل: 10 أسئلة', 'Examen global : 10 questions', 'Final exam: 10 questions'),
  'lesson.quizCta': T('اختبر نفسك في اختبار قصير', 'Teste-toi avec un quiz rapide', 'Test yourself with a quick quiz'),
  'code.tabChallenge': T('تحدٍّ', 'Défi', 'Challenge'),
  'code.lines': T('الأسطر {range}', 'Lignes {range}', 'Lines {range}'),
  'wiring.selected': T('التوصيلة المحدّدة', 'Connexion sélectionnée', 'Selected connection'),
  'wiring.tableCaption': T('كل صف يوضّح منفذ الأردوينو وطرف اللوحة ودور السلك.', 'Chaque ligne indique la broche Arduino, la borne du module et le rôle du fil.', 'Each row shows the Arduino pin, the board terminal and the wire’s purpose.')
});

const LESSONS = { servo: SERVO, motors: MOTORS };

function simpleText(les, key) {
  return les && les.simple && les.simple[key] ? L(les.simple[key]) : '';
}

function simpleCalloutHtml(text) {
  if (!text) return '';
  return `<div class="simple-callout">
    <span class="sc-ico" aria-hidden="true">${I('sparkles')}</span>
    <div class="sc-copy"><strong>${esc(t('simple.tag'))}</strong><p>${esc(text)}</p></div>
  </div>`;
}

function sectionHeading(num, icon, kicker, title, lead = '', simple = '') {
  return `<header class="section-head">
    <div class="sh-badge" aria-hidden="true">${I(icon)}<span>${esc(num)}</span></div>
    <div class="sh-copy">
      <span class="sh-kicker">${esc(kicker)}</span>
      <h2>${esc(title)}</h2>
      ${lead ? `<p class="sh-lead">${esc(lead)}</p>` : ''}
    </div>
  </header>${simpleCalloutHtml(simple)}`;
}

function renderLessonPage(id) {
  const les = LESSONS[id];
  const qz = QUIZZES[LESSON_QUIZ_ID[id] || id];
  const done = !!state.progress.lessons[id];
  const cover = id === 'servo' ? servoCoverHtml() : motorCoverHtml();
  const meta = [
    { icon: 'clock', text: t('common.minutes', { n: les.minutes }) },
    { icon: 'gauge', text: L(les.level) },
    { icon: 'layers', text: t('lesson.metaProjects', { n: les.examples.ids.length }) },
    { icon: 'quiz', text: t('common.questions', { n: qz.questions.length }) }
  ];
  const tabs = les.steps.map(s => `<button type="button" class="section-tab" data-scroll="sec-${id}-${s.id}">${I(s.icon)}<span>${esc(L(s.label))}</span></button>`).join('');
  const sections = les.steps.map((s, i) => renderLessonSection(id, s.id, String(i + 1).padStart(2, '0'))).join('\n');
  const sideName = L(id === 'servo' ? UI['side.lesson1'] : UI['side.lesson2']);
  return `<div class="page page-lesson accent-${les.accent}" data-lesson="${id}">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="#/home">${I('arrowLeft', 'flip-rtl')}<span>${esc(t('lesson.backHome'))}</span></a>
      <i>/</i><span>${esc(t('common.lessonOf', { n: les.num }))}</span>
    </nav>
    <header class="lesson-hero">
      <div class="hero-copy">
        <div class="eyebrow"><span class="dot"></span>${esc(L(les.heroKicker))}</div>
        <h1>${esc(L(les.title))}</h1>
        <p class="lead">${esc(L(les.subtitle))}</p>
        <div class="tag-row">${les.tags.map(x => `<span class="tag">${esc(L(x))}</span>`).join('')}</div>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" data-scroll="sec-${id}-sim">${I('sliders')}<span>${esc(t('lesson.heroSim'))}</span></button>
          <button type="button" class="btn btn-ghost" data-scroll="sec-${id}-problem">${I('target')}<span>${esc(t('common.startLesson'))}</span></button>
          <button type="button" class="btn btn-ghost tts-hero-btn" data-tts-toggle aria-pressed="false" title="${esc(t('tts.btnTip'))}">${I('volumeOn')}<span>${esc(t('tts.heroListen'))}</span></button>
        </div>
      </div>
      <div class="hero-art">${cover}</div>
    </header>
    <div class="meta-bar">
      <span class="meta-lesson"><b>${esc(les.num)}</b>${esc(sideName)}</span>
      ${meta.map(m => `<span class="meta-item">${I(m.icon)}${esc(m.text)}</span>`).join('')}
      <span class="meta-item meta-state ${done ? 'is-done' : ''}" id="metaState">${I(done ? 'checkCircle' : 'flag')}${esc(done ? t('lesson.completed') : t('home.lessonNotStarted'))}</span>
    </div>
    <nav class="section-tabs" id="sectionTabs" aria-label="${esc(t('lesson.tabsAria'))}">${tabs}</nav>
    <div class="lesson-body">
${sections}
    </div>
    ${renderFooter()}
  </div>`;
}

function renderLessonSection(lessonId, stepId, num) {
  const les = LESSONS[lessonId];
  switch (stepId) {
    case 'problem': return renderProblemSection(lessonId, num, les);
    case 'concepts': return renderConceptsSection(lessonId, num, les);
    case 'wiring': return renderWiringSection(lessonId, num, les);
    case 'code': return renderCodeSection(lessonId, num, les);
    case 'sim': return lessonId === 'servo' ? renderServoSimulator() : renderMotorsSimulator();
    case 'examples': return renderExamplesSection(lessonId, num, les);
    case 'summary': return renderSummarySection(lessonId, num, les);
    case 'quiz': return renderLessonQuizSection(lessonId, num, les);
    default: return '';
  }
}

/* ---------------- 01 · problem + interactive demo ---------------- */
function renderProblemSection(lessonId, num, les) {
  const sit = les.situation;
  const demo = lessonId === 'servo' ? servoDemoHtml() : motorsDemoHtml();
  return `<section class="lesson-section sec-problem" id="sec-${lessonId}-problem">
    ${sectionHeading(num, 'target', L(les.problemKicker), L(les.problemTitle), '', simpleText(les, 'problem'))}
    <div class="problem-grid">
      <div class="problem-card card">
        <span class="sit-label">${I('compass')}${esc(L(sit.kicker))}</span>
        <h3>${esc(L(sit.title))}</h3>
        <p class="sit-story">${esc(L(sit.story))}</p>
        <div class="mission-box">
          <span class="mission-tag">${I('target')}${esc(t('lesson.mission'))}</span>
          <p>${esc(L(sit.mission))}</p>
        </div>
        <div class="constraints">
          <span class="constraints-title">${I('shield')}${esc(t('lesson.constraints'))}</span>
          <ul>${sit.constraints.map(c => `<li>${I('checkCircle')}<span>${esc(L(c))}</span></li>`).join('')}</ul>
        </div>
      </div>
      ${demo}
    </div>
  </section>`;
}

function servoDemoHtml() {
  const demo = SERVO.situation.demo;
  const open = !!state.barrierDemoOpen;
  const angle = open ? 90 : 0;
  return `<div class="demo-card card ${open ? 'is-open' : ''}" id="servoDemo">
    <span class="demo-kicker">${I('mouse')}${esc(t('lesson.demoTry'))}</span>
    <div class="demo-stage">${barrierSceneSvg(angle, { id: 'bar-demo', armId: 'barDemoArm' })}</div>
    <div class="demo-foot">
      <div class="demo-state"><span class="live-dot ${open ? '' : 'is-off'}"></span><strong id="barDemoState">${esc(L(open ? demo.openState : demo.closedState))}</strong></div>
      <button type="button" class="btn btn-primary" id="barDemoBtn">${I(open ? 'arrowDown' : 'arrowUp')}<span>${esc(L(open ? demo.close : demo.open))}</span></button>
    </div>
    <p class="demo-caption">${I('lightbulb')}${esc(L(demo.caption))}</p>
  </div>`;
}

function motorWheelDemoSvg() {
  return `<svg class="motor-demo-svg" viewBox="0 0 240 210" aria-hidden="true">
    <defs>
      <radialGradient id="mdAuraGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#22B8A8" stop-opacity=".48"/>
        <stop offset="55%" stop-color="#F5B83D" stop-opacity=".18"/>
        <stop offset="100%" stop-color="#22B8A8" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="mdSpeedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#7FE3D7" stop-opacity="0"/>
        <stop offset="50%" stop-color="#7FE3D7" stop-opacity=".9"/>
        <stop offset="100%" stop-color="#F5B83D" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <!-- glowing energy aura behind wheel -->
    <circle class="md-aura" cx="120" cy="100" r="96" fill="url(#mdAuraGrad)"/>
    <circle class="md-pulse-ring" cx="120" cy="100" r="74" fill="none" stroke="#4FD1C5" stroke-width="2"/>
    <circle class="md-pulse-ring md-ring-2" cx="120" cy="100" r="74" fill="none" stroke="#F5B83D" stroke-width="1.6"/>
    <!-- animated speed lines / motion streaks -->
    <g class="md-streaks" stroke="url(#mdSpeedGrad)" stroke-linecap="round">
      <line x1="8" y1="62" x2="62" y2="62" stroke-width="2.5"/>
      <line x1="2" y1="100" x2="52" y2="100" stroke-width="3"/>
      <line x1="14" y1="138" x2="66" y2="138" stroke-width="2.2"/>
    </g>
    <!-- dynamic sparks orbiting the rim -->
    <g class="md-sparks">
      <circle cx="48" cy="168" r="2.8" fill="#F5B83D"/>
      <circle cx="64" cy="176" r="2" fill="#F46B3C"/>
      <circle cx="34" cy="156" r="1.8" fill="#7FE3D7"/>
      <circle cx="78" cy="178" r="2.2" fill="#FFE08A"/>
    </g>
    <!-- ground shadow + road shimmer -->
    <ellipse class="md-shadow" cx="120" cy="182" rx="80" ry="11" fill="#041517" opacity=".32"/>
    <line class="md-road" id="mdRoadLine" x1="24" y1="184" x2="216" y2="184" stroke="#7FE3D7" stroke-width="2.2" stroke-dasharray="14 14" stroke-linecap="round"/>
    <!-- counter-rotating turbine arc -->
    <circle class="md-orbit" id="mdOrbitRing" cx="120" cy="100" r="82" fill="none" stroke="#7FE3D7" stroke-width="2.2" stroke-dasharray="28 36" stroke-linecap="round"/>
    <!-- main spinning wheel (driven by smooth JS physics so it spins smoothly everywhere) -->
    <g class="md-wheel" id="mdWheelGroup" transform="rotate(0 120 100)">
      <circle class="md-tire" cx="120" cy="100" r="70" fill="#102A2B" stroke="#22B8A8" stroke-width="1.5" stroke-opacity=".35"/>
      <circle class="md-rim" cx="120" cy="100" r="59" fill="none" stroke="#F46B3C" stroke-width="6.5" stroke-dasharray="14 12" opacity=".95"/>
      <circle cx="120" cy="100" r="44" fill="#163538"/>
      <circle cx="120" cy="100" r="39" fill="none" stroke="#4FD1C5" stroke-width="1.2" opacity=".45"/>
      <g class="md-spokes" stroke="#CFE9E4" stroke-width="6" stroke-linecap="round">
        <path d="M120 66v68M86 100h68M96 76l48 48M144 76l-48 48"/>
      </g>
      <circle class="md-hub" cx="120" cy="100" r="14" fill="#F5B83D"/>
      <circle class="md-hub-core" cx="120" cy="100" r="5.5" fill="#102A2B"/>
    </g>
  </svg>`;
}

function motorsDemoHtml() {
  const demo = MOTORS.situation.demo;
  const on = !!state.motorDemoOn;
  return `<div class="demo-card card ${on ? 'is-on' : ''}" id="motorsDemo">
    <span class="demo-kicker">${I('mouse')}${esc(t('lesson.demoTry'))}</span>
    <div class="demo-stage motor-demo-stage">
      ${motorWheelDemoSvg()}
      <div class="md-badge"><span>ENA</span><b dir="ltr" id="mdEna">${on ? '200' : '0'}</b></div>
      <div class="md-badge md-badge-b"><span>IN1 / IN2</span><b dir="ltr" id="mdIn">${on ? 'HIGH / LOW' : 'LOW / LOW'}</b></div>
    </div>
    <div class="demo-foot">
      <div class="demo-state"><span class="live-dot ${on ? '' : 'is-off'}"></span><strong id="motorDemoState">${esc(L(on ? demo.openState : demo.closedState))}</strong></div>
      <button type="button" class="btn btn-primary" id="wheelDemoBtn">${I(on ? 'stop' : 'play')}<span>${esc(L(on ? demo.close : demo.open))}</span></button>
    </div>
    <p class="demo-caption">${I('lightbulb')}${esc(L(demo.caption))}</p>
  </div>`;
}

/* ---------------- 02 · concepts ---------------- */
function renderConceptsSection(lessonId, num, les) {
  return lessonId === 'servo' ? renderServoConcepts(les, num) : renderMotorsConcepts(les, num);
}
function pulseText(p) { return state.lang === 'fr' ? p : String(p).replace(',', '.'); }

function renderServoConcepts(les, num) {
  const c = les.concepts;
  const pwmRows = c.pwmRows.map(r => {
    const width = Math.round((r.pct / 75) * 100);
    return `<div class="pwm-row">
      <span class="pwm-angle" dir="ltr">${esc(r.angle)}</span>
      <div class="pwm-track"><span style="width:${width}%"></span></div>
      <span class="pwm-pulse" dir="ltr">${esc(pulseText(r.pulse))}</span>
      <span class="pwm-label">${esc(L(r.label))}</span>
    </div>`;
  }).join('');
  const wireCards = c.wires.map(w => `<div class="wire-card wc-${w.color}">
      <span class="wc-swatch" aria-hidden="true"></span>
      <div class="wc-copy"><strong>${esc(L(w.name))}</strong><small>${esc(L(w.role))}</small></div>
      <span class="wc-pin" dir="ltr">${esc(w.pin)}</span>
    </div>`).join('');
  return `<section class="lesson-section" id="sec-servo-concepts">
    ${sectionHeading(num, 'lightbulb', L(c.kicker), L(c.title), L(c.lead), simpleText(les, 'concepts'))}
    <div class="bento">
      <article class="concept-card card span-2 servo-def">
        <div class="cc-copy">
          <span class="cc-tag">${I('servo')}SG90 · 0° – 180°</span>
          <h3>${esc(L(c.defTitle))}</h3>
          <p>${esc(L(c.defText))}</p>
          <div class="chip-row">${c.defChips.map(x => `<span class="mini-chip">${I('check')}${esc(L(x))}</span>`).join('')}</div>
        </div>
        <div class="cc-visual dial-wrap">
          ${servoDialSvg()}
          <div class="dial-scale"><span dir="ltr">0°</span><span>${esc(t('sim.targetAngle'))}</span><span dir="ltr">180°</span></div>
        </div>
      </article>
      <article class="concept-card card span-2 pwm-card">
        <span class="cc-tag">${I('signal')}PWM · 50 Hz</span>
        <h3>${esc(L(c.pwmTitle))}</h3>
        <p>${esc(L(c.pwmText))}</p>
        <div class="pwm-list">${pwmRows}</div>
        <p class="cc-note">${I('info')}<span>${esc(L(c.pwmNote))}</span></p>
      </article>
      <article class="concept-card card wires-card span-2">
        <span class="cc-tag">${I('cpu')}${esc(t('wiring.tableSignal'))}</span>
        <h3>${esc(L(c.wiresTitle))}</h3>
        <div class="wire-cards">${wireCards}</div>
      </article>
      <article class="concept-card card care-card span-full">
        <div class="care-ico">${I('shield')}</div>
        <div class="care-copy">
          <h3>${esc(L(c.careTitle))}</h3>
          <p>${esc(L(c.careText))}</p>
          <ul class="care-list">${c.careBullets.map(b => `<li>${I('alert')}<span>${esc(L(b))}</span></li>`).join('')}</ul>
        </div>
      </article>
    </div>
  </section>`;
}

function rotorSvg() {
  return `<svg class="rotor-svg" viewBox="0 0 180 180" aria-hidden="true">
    <circle cx="90" cy="90" r="80" fill="#0E2B2C"/>
    <circle cx="90" cy="90" r="64" fill="none" stroke="#F46B3C" stroke-width="7" stroke-dasharray="16 12" opacity=".9"/>
    <g class="rotor-spin">
      <circle cx="90" cy="90" r="47" fill="#16393C"/>
      <path d="M90 50v80M50 90h80M62 62l56 56M118 62l-56 56" stroke="#CFE9E4" stroke-width="7" stroke-linecap="round"/>
      <circle cx="90" cy="90" r="14" fill="#F5B83D"/><circle cx="90" cy="90" r="5" fill="#102A2B"/>
    </g>
  </svg>`;
}

function renderMotorsConcepts(les, num) {
  const c = les.concepts;
  const specs = c.l298Specs.map(s => `<div class="spec"><span>${esc(L(s.label))}</span><strong dir="ltr">${esc(s.value)}</strong></div>`).join('');
  const compare = c.compare.map(r => `<div class="cmp-row tone-${r.tone}">
      <div class="cmp-head"><span>${esc(L(r.label))}</span><strong dir="ltr">${esc(r.value)}</strong></div>
      <div class="cmp-track"><span style="width:${r.pct}%"></span></div>
    </div>`).join('');
  const scale = c.speedScale.map(s => `<div class="scale-item">
      <div class="scale-bar"><span style="height:${Math.max(8, s.pct)}%"></span></div>
      <strong dir="ltr">${esc(s.v)}</strong><small>${esc(L(s.label))}</small>
    </div>`).join('');
  const iconMap = { up: 'arrowUp', down: 'arrowDown', stop: 'stop', lock: 'lock', off: 'close' };
  const truthRows = c.truthRows.map(r => `<tr class="tone-${r.tone}">
      <td><code dir="ltr">${esc(r.ena)}</code></td>
      <td><code dir="ltr">${esc(r.in1)}</code></td>
      <td><code dir="ltr">${esc(r.in2)}</code></td>
      <td><span class="truth-res">${I(iconMap[r.icon] || 'info')}<span>${esc(L(r.result))}</span></span></td>
    </tr>`).join('');
  return `<section class="lesson-section" id="sec-motors-concepts">
    ${sectionHeading(num, 'lightbulb', L(c.kicker), L(c.title), L(c.lead), simpleText(les, 'concepts'))}
    <div class="bento">
      <article class="concept-card card dc-card">
        <div class="cc-copy">
          <span class="cc-tag">${I('motor')}DC</span>
          <h3>${esc(L(c.dcTitle))}</h3>
          <p>${esc(L(c.dcText))}</p>
          <div class="chip-row">${c.dcChips.map(x => `<span class="mini-chip">${I('check')}${esc(L(x))}</span>`).join('')}</div>
        </div>
        <div class="cc-visual rotor-wrap">${rotorSvg()}</div>
      </article>
      <article class="concept-card card compare-card">
        <span class="cc-tag">${I('bolt')}mA</span>
        <h3>${esc(L(c.directTitle))}</h3>
        <p>${esc(L(c.directText))}</p>
        <div class="cmp-list">${compare}</div>
        <p class="cc-note">${I('info')}<span>${esc(L(c.compareNote))}</span></p>
      </article>
      <article class="concept-card card hbridge-card span-2">
        <div class="hb-copy">
          <span class="cc-tag">${I('layers')}H</span>
          <h3>${esc(L(c.hbridgeTitle))}</h3>
          <p>${esc(L(c.hbridgeText))}</p>
          <div class="hb-states">${c.hbridgeStates.map((s, i) => `<span class="hb-state"><i>${i + 1}</i>${esc(L(s))}</span>`).join('')}</div>
        </div>
        <div class="cc-visual hb-visual">${hBridgeSvg()}</div>
      </article>
      <article class="concept-card card l298-card">
        <span class="cc-tag">${I('cpu')}L298N</span>
        <h3>${esc(L(c.l298Title))}</h3>
        <p>${esc(L(c.l298Text))}</p>
        <div class="spec-grid">${specs}</div>
      </article>
      <article class="concept-card card speed-card">
        <span class="cc-tag">${I('gauge')}PWM</span>
        <h3>${esc(L(c.speedTitle))}</h3>
        <p>${esc(L(c.speedText))}</p>
        <div class="scale-row">${scale}</div>
      </article>
      <article class="concept-card card truth-card span-2">
        <span class="cc-tag">${I('grid')}${esc(L(c.truthTitle))}</span>
        <div class="truth-scroll">
          <table class="truth-table">
            <thead><tr>${c.truthCols.map(h => `<th>${esc(L(h))}</th>`).join('')}</tr></thead>
            <tbody>${truthRows}</tbody>
          </table>
        </div>
        <p class="cc-note">${I('info')}<span>${esc(L(c.truthNote))}</span></p>
      </article>
    </div>
  </section>`;
}

/* ---------------- 03 · wiring ---------------- */
function getSelectedWire(lessonId) {
  const wires = LESSONS[lessonId].wiring.wires;
  if (!wires.some(x => x.id === state.wiring[lessonId])) state.wiring[lessonId] = wires[0].id;
  return state.wiring[lessonId];
}

function wireDetailHtml(lessonId, wireId) {
  const w = LESSONS[lessonId].wiring;
  const x = w.wires.find(i => i.id === wireId) || w.wires[0];
  const sig = x.tabSignal != null ? `<span class="wd-sig" dir="ltr">${esc(L(x.tabSignal))}</span>` : '';
  return `<span class="wd-kicker">${I('info')}${esc(t('wiring.selected'))}</span>
    <div class="wd-head"><span class="wd-dot color-${x.color}" aria-hidden="true"></span><h3>${esc(L(x.name))}</h3>${sig}</div>
    <div class="wd-pins">
      <span class="wd-pin"><small>${esc(t('wiring.tableArduino'))}</small><b dir="ltr">${esc(L(x.tabPin))}</b></span>
      <span class="wd-pin"><small>${esc(t('wiring.tableModule'))}</small><b dir="ltr">${esc(L(x.tabModule))}</b></span>
    </div>
    <p class="wd-role">${esc(L(x.role))}</p>`;
}

function renderWiringSection(lessonId, num, les) {
  const w = les.wiring;
  const selId = getSelectedWire(lessonId);
  const diagram = lessonId === 'servo' ? servoWiringSvg() : motorWiringSvg();
  const chips = w.wires.map(x => `<button type="button" class="wire-chip color-${x.color} ${x.id === selId ? 'is-active' : ''}" data-wire-btn="${x.id}">
      <span class="wc-dot" aria-hidden="true"></span><span>${esc(L(x.name))}</span></button>`).join('');
  const rows = w.wires.map(x => `<tr data-wire-row="${x.id}" class="${x.id === selId ? 'is-active' : ''}" tabindex="0" role="button" aria-pressed="${x.id === selId ? 'true' : 'false'}">
      <td class="c-name"><span class="wd-dot color-${x.color}" aria-hidden="true"></span><span>${esc(L(x.name))}</span></td>
      <td><code dir="ltr">${esc(L(x.tabPin))}</code></td>
      <td><code dir="ltr">${esc(L(x.tabModule))}</code></td>
      <td class="c-role">${esc(L(x.role))}</td>
    </tr>`).join('');
  const parts = les.parts.map(p => `<div class="part-card"><span class="part-ico">${I(p.icon)}</span><div><strong>${esc(L(p.name))}</strong><small>${esc(L(p.note))}</small></div></div>`).join('');
  return `<section class="lesson-section" id="sec-${lessonId}-wiring">
    ${sectionHeading(num, 'cpu', L(w.kicker), L(w.title), L(w.lead), simpleText(les, 'wiring'))}
    <div class="wiring-grid">
      <div class="wiring-col-main">
        <div class="wiring-diagram card">
          <div class="canvas-label">${I('compass')}<span>${esc(t('wiring.diagramTitle'))}</span></div>
          <div class="wiring-canvas has-selection" id="wiringCanvas">${diagram}</div>
          <p class="wiring-hint">${I('mouse')}<span>${esc(t('wiring.hint'))}</span></p>
          <div class="wire-chipbar" role="group" aria-label="${esc(t('wiring.tableSignal'))}">${chips}</div>
        </div>
        <div class="wire-table-wrap card">
          <div class="table-head">
            <h3>${I('grid')}${esc(t('wiring.tableSignal'))}</h3>
            <p>${esc(t('wiring.tableCaption'))}</p>
          </div>
          <div class="table-scroll">
            <table class="wire-table">
              <thead><tr><th>${esc(t('wiring.tableSignal'))}</th><th>${esc(t('wiring.tableArduino'))}</th><th>${esc(t('wiring.tableModule'))}</th><th>${esc(t('wiring.tableRole'))}</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>
        ${wireChecklistHtml(w)}
      </div>
      <aside class="wiring-col-side">
        <div class="wire-detail card" id="wireDetail" aria-live="polite">${wireDetailHtml(lessonId, selId)}</div>
        <div class="callout callout-warn wiring-tip"><span class="callout-ico">${I('shield')}</span><div><strong>${esc(t('wiring.tipTitle'))}</strong><p>${esc(L(w.tip))}</p></div></div>
      </aside>
    </div>
    <div class="parts-strip">
      <span class="parts-title">${I('layers')}${esc(t('wiring.partsTitle'))}</span>
      <div class="parts-row">${parts}</div>
    </div>
  </section>`;
}

/* ---------------- 04 · code ---------------- */
function codeTabStateKey(lessonId) { return lessonId === 'servo' ? 'servoCodeTab' : 'motorCodeTab'; }

function codeBodyHtml(lessonId) {
  const c = LESSONS[lessonId].code;
  const key = codeTabStateKey(lessonId);
  const idx = Math.min(state[key] || 0, c.examples.length - 1);
  const ex = c.examples[idx];
  const explains = ex.explain.map((e, i) => {
    const range = e.lines[0] === e.lines[1] ? String(e.lines[0]) : e.lines[0] + '–' + e.lines[1];
    return `<button type="button" class="explain-item" data-explain="${i}">
      <span class="ex-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <span class="ex-copy">
        <strong><span>${esc(L(e.title))}</span><em>\u2066${esc(t('code.lines', { range }))}\u2069</em></strong>
        <span class="ex-text">${esc(L(e.text))}</span>
      </span>
    </button>`;
  }).join('');
  return `<div class="code-layout">
      ${renderCodeWindow(ex.code, { file: ex.file, extraClass: ex.challenge ? 'is-challenge' : '' })}
      <div class="explain-panel card">
        <div class="ex-head">${I('lightbulb')}<h3>${esc(t('code.explainTitle'))}</h3></div>
        <div class="explain-list">${explains}</div>
      </div>
    </div>`;
}

function renderCodeSection(lessonId, num, les) {
  const c = les.code;
  const key = codeTabStateKey(lessonId);
  const idx = Math.min(state[key] || 0, c.examples.length - 1);
  const tabs = c.examples.map((ex, i) => `<button type="button" role="tab" aria-selected="${i === idx ? 'true' : 'false'}" class="code-tab ${i === idx ? 'is-active' : ''} ${ex.challenge ? 'is-challenge' : ''}" data-code-tab="${i}">
      ${I(ex.challenge ? 'rocket' : 'code')}<span>${esc(L(ex.tab))}</span>${ex.challenge ? `<i class="tab-flag">${esc(t('code.tabChallenge'))}</i>` : ''}
    </button>`).join('');
  return `<section class="lesson-section" id="sec-${lessonId}-code">
    ${sectionHeading(num, 'code', L(c.kicker), L(c.title), L(c.lead), simpleText(les, 'code'))}
    <div class="code-tabs" role="tablist" aria-label="${esc(L(c.kicker))}">${tabs}</div>
    <div id="codeBody">${codeBodyHtml(lessonId)}</div>
    <div class="callout callout-tip code-tip"><span class="callout-ico">${I('lightbulb')}</span><div><strong>${esc(t('code.tipTitle'))}</strong><p>${esc(L(c.tip))}</p></div></div>
  </section>`;
}

/* ---------------- 06 · examples ---------------- */
function renderExamplesSection(lessonId, num, les) {
  const p = lessonId === 'servo' ? 'servo' : 'motors';
  const list = les.examples.ids.map(id => PROJECTS.find(x => x.id === id)).filter(Boolean);
  return `<section class="lesson-section" id="sec-${lessonId}-examples">
    ${sectionHeading(num, 'layers', t(p + '.examplesKicker'), t(p + '.examplesTitle'), t(p + '.examplesLead'), simpleText(les, 'examples'))}
    <div class="projects-grid">${list.map(projectCardHtml).join('')}</div>
    <div class="examples-more">
      <a class="btn btn-ghost" href="#/projects">${I('projects')}<span>${esc(t('side.projects'))}</span>${arrow('right')}</a>
    </div>
  </section>`;
}

/* ---------------- 07 · summary + completion ---------------- */
function completeCardHtml(lessonId) {
  const done = !!state.progress.lessons[lessonId];
  const nextLink = lessonId === 'servo'
    ? `<a class="btn btn-primary" href="#/lesson/motors">${I('motor')}<span>${esc(t('lesson.nextLesson'))}</span>${arrow('right')}</a>`
    : `<a class="btn btn-primary" href="#/quiz/final">${I('trophy')}<span>${esc(t('lesson.nextFinal'))}</span>${arrow('right')}</a>`;
  if (done) {
    return `<div class="cc-ico">${I('checkCircle')}</div>
      <h3>${esc(t('lesson.completed'))}</h3>
      <p>${esc(t('lesson.completeText'))}</p>
      <div class="next-links">${nextLink}<a class="btn btn-ghost" href="#/home">${I('home')}<span>${esc(t('lesson.backHome'))}</span></a></div>`;
  }
  return `<div class="cc-ico">${I('flag')}</div>
    <h3>${esc(t('lesson.completeTitle'))}</h3>
    <p>${esc(t('lesson.completeText'))}</p>
    <button type="button" class="btn btn-primary btn-block" id="lessonCompleteBtn">${I('check')}<span>${esc(t('lesson.completeBtn'))}</span></button>
    <div class="next-links">${nextLink}<a class="btn btn-ghost" href="#/home">${I('home')}<span>${esc(t('lesson.backHome'))}</span></a></div>`;
}

function wireChecklistHtml(w) {
  if (!w || !Array.isArray(w.checklist) || !w.checklist.length) return '';
  const items = w.checklist.map((step, i) => `<li>
      <span class="wcl-num" aria-hidden="true">${i + 1}</span>
      <p>${esc(L(step))}</p>
    </li>`).join('');
  return `<div class="card wire-checklist">
    <div class="wcl-head"><span class="wcl-ico" aria-hidden="true">${I('checkCircle')}</span><h3>${esc(t('wiring.checklistTitle'))}</h3></div>
    <ol class="wcl-list">${items}</ol>
  </div>`;
}

function faqBlockHtml(les) {
  if (!les || !Array.isArray(les.faq) || !les.faq.length) return '';
  const items = les.faq.map((f, i) => `<details class="faq-item card">
      <summary>
        <span class="faq-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <span class="faq-q">${esc(L(f.q))}</span>
        <span class="faq-caret" aria-hidden="true">${I('chevronDown')}</span>
      </summary>
      <div class="faq-a"><p>${esc(L(f.a))}</p></div>
    </details>`).join('');
  return `<div class="faq-block">
    <div class="faq-head">
      <span class="faq-kicker">${I('book')}${esc(t('faq.kicker'))}</span>
      <h3>${esc(t('faq.title'))}</h3>
      <p class="faq-lead">${esc(t('faq.lead'))}</p>
    </div>
    <div class="faq-list">${items}</div>
  </div>`;
}

function renderSummarySection(lessonId, num, les) {
  const s = les.summary;
  const done = !!state.progress.lessons[lessonId];
  return `<section class="lesson-section" id="sec-${lessonId}-summary">
    ${sectionHeading(num, 'check', L(s.kicker), L(s.title), '', simpleText(les, 'summary'))}
    <div class="summary-grid">
      <div class="summary-card card">
        <ol class="takeaways">${s.items.map((it, i) => `<li><span class="tk-num" aria-hidden="true">${i + 1}</span><p>${esc(L(it))}</p></li>`).join('')}</ol>
        <div class="conclusion"><span class="concl-tag">${I('sparkles')}${esc(L(s.kickerOutro))}</span><p>${esc(L(s.conclusion))}</p></div>
      </div>
      <div class="complete-card card ${done ? 'is-done' : ''}" id="completeCard">${completeCardHtml(lessonId)}</div>
    </div>
    ${faqBlockHtml(les)}
  </section>`;
}

function markLessonComplete(lessonId) {
  state.progress.lessons[lessonId] = true;
  saveProgress();
  const route = getRoute();
  const active = route.page === 'lesson' ? route.param : 'home';
  renderSidebar(active);
  const card = $('#completeCard');
  if (card) { card.classList.add('is-done'); card.innerHTML = completeCardHtml(lessonId); }
  const meta = $('#metaState');
  if (meta) { meta.classList.add('is-done'); meta.innerHTML = `${I('checkCircle')}${esc(t('lesson.completed'))}`; }
}

/* ---------------- 08 · quiz ---------------- */
function renderLessonQuizSection(lessonId, num, les) {
  return `<section class="lesson-section" id="sec-${lessonId}-quiz">
    ${sectionHeading(num, 'quiz', t(lessonId + '.quizKicker'), t(lessonId + '.quizTitle'), t(lessonId + '.quizLead'))}
    <div id="lessonQuizMount" class="quiz-mount"></div>
  </section>`;
}

/* =========================================================
   bindings for the lesson page
   ========================================================= */
function bindProblemDemo(lessonId) {
  if (lessonId === 'servo') {
    const btn = $('#barDemoBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      state.barrierDemoOpen = !state.barrierDemoOpen;
      const open = state.barrierDemoOpen;
      const demo = SERVO.situation.demo;
      const arm = $('#barDemoArm');
      if (arm) arm.setAttribute('transform', `rotate(${open ? -90 : 0} 84 170)`);
      const st = $('#barDemoState');
      if (st) st.textContent = L(open ? demo.openState : demo.closedState);
      btn.innerHTML = `${I(open ? 'arrowDown' : 'arrowUp')}<span>${esc(L(open ? demo.close : demo.open))}</span>`;
      const card = $('#servoDemo');
      if (card) {
        card.classList.toggle('is-open', open);
        const dot = card.querySelector('.demo-state .live-dot');
        if (dot) dot.classList.toggle('is-off', !open);
      }
      if (typeof simAudio !== 'undefined') simAudio.servoMove(open ? 0 : 90, open ? 90 : 0, { force: true });
    });
  } else {
    const btn = $('#wheelDemoBtn');
    if (!btn) return;
    let wheelAngle = 0;
    let orbitAngle = 0;
    let roadOffset = 0;
    let wheelSpeed = state.motorDemoOn ? 620 : 0; // deg/sec
    let lastTs = 0;

    function tickWheel(ts) {
      const wheelEl = $('#mdWheelGroup');
      if (!wheelEl) { window._wheelRaf = null; return; }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;

      const targetSpeed = state.motorDemoOn ? 640 : 0; // fast crisp spin when ON
      const accel = state.motorDemoOn ? 5.2 : 2.8;     // snappy launch, realistic coast-down
      wheelSpeed += (targetSpeed - wheelSpeed) * Math.min(1, dt * accel);

      if (wheelSpeed < 0.8 && !state.motorDemoOn) {
        wheelSpeed = 0;
        window._wheelRaf = null;
        return;
      }

      wheelAngle = (wheelAngle + wheelSpeed * dt) % 360;
      orbitAngle = (orbitAngle - wheelSpeed * 0.42 * dt) % 360;
      roadOffset = (roadOffset + wheelSpeed * 0.14 * dt) % 28;

      wheelEl.setAttribute('transform', `rotate(${wheelAngle.toFixed(1)} 120 100)`);
      const orbitEl = $('#mdOrbitRing');
      if (orbitEl) orbitEl.setAttribute('transform', `rotate(${orbitAngle.toFixed(1)} 120 100)`);
      const roadEl = $('#mdRoadLine');
      if (roadEl) roadEl.setAttribute('stroke-dashoffset', roadOffset.toFixed(1));

      window._wheelRaf = requestAnimationFrame(tickWheel);
    }

    function ensureWheelLoop() {
      if (window._wheelRaf) return;
      lastTs = 0;
      window._wheelRaf = requestAnimationFrame(tickWheel);
    }

    btn.addEventListener('click', () => {
      state.motorDemoOn = !state.motorDemoOn;
      const on = !!state.motorDemoOn;
      const demo = MOTORS.situation.demo;
      const card = $('#motorsDemo');
      if (card) {
        card.classList.toggle('is-on', on);
        const dot = card.querySelector('.demo-state .live-dot');
        if (dot) dot.classList.toggle('is-off', !on);
      }
      const st = $('#motorDemoState');
      if (st) st.textContent = L(on ? demo.openState : demo.closedState);
      const ena = $('#mdEna');
      if (ena) ena.textContent = on ? '200' : '0';
      const inp = $('#mdIn');
      if (inp) inp.textContent = on ? 'HIGH / LOW' : 'LOW / LOW';
      btn.innerHTML = `${I(on ? 'stop' : 'play')}<span>${esc(L(on ? demo.close : demo.open))}</span>`;
      ensureWheelLoop();
      if (typeof simAudio !== 'undefined') {
        if (on) {
          simAudio.simStart();
          simAudio.motorUpdate({ aDir: 'forward', bDir: 'forward', aSpeed: 200, bSpeed: 200, motion: 'forward' });
        } else {
          simAudio.motorUpdate({ aDir: 'stop', bDir: 'stop', aSpeed: 0, bSpeed: 0, motion: 'stop' });
          simAudio.simStop();
        }
      }
    });
    if (state.motorDemoOn) ensureWheelLoop();
  }
}

function selectWire(lessonId, wireId) {
  const wires = LESSONS[lessonId].wiring.wires;
  if (!wires.some(x => x.id === wireId)) return;
  state.wiring[lessonId] = wireId;
  $$('[data-wire-btn]').forEach(b => b.classList.toggle('is-active', b.dataset.wireBtn === wireId));
  $$('[data-wire-row]').forEach(r => {
    const on = r.dataset.wireRow === wireId;
    r.classList.toggle('is-active', on);
    r.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  $$('#wiringCanvas .wire-group').forEach(g => g.classList.toggle('is-active', g.dataset.wire === wireId));
  const detail = $('#wireDetail');
  if (detail) detail.innerHTML = wireDetailHtml(lessonId, wireId);
}

function bindWiring(lessonId) {
  $$('[data-wire-btn]').forEach(btn => btn.addEventListener('click', () => selectWire(lessonId, btn.dataset.wireBtn)));
  $$('#wiringCanvas .wire-group').forEach(g => g.addEventListener('click', () => selectWire(lessonId, g.dataset.wire)));
  $$('[data-wire-row]').forEach(row => {
    row.addEventListener('click', () => selectWire(lessonId, row.dataset.wireRow));
    row.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectWire(lessonId, row.dataset.wireRow); }
    });
  });
  selectWire(lessonId, getSelectedWire(lessonId));
}

function bindCode(lessonId) {
  const key = codeTabStateKey(lessonId);
  const c = LESSONS[lessonId].code;
  const bindBody = () => {
    const body = $('#codeBody');
    if (!body) return;
    const idx = Math.min(state[key] || 0, c.examples.length - 1);
    bindCopyButton(body.querySelector('[data-copy-btn]'), c.examples[idx].code);
    const setExplain = (btn, scroll) => {
      const i = Number(btn.dataset.explain);
      const wasActive = btn.classList.contains('is-active');
      $$('.explain-item', body).forEach(b => b.classList.remove('is-active'));
      $$('.code-line', body).forEach(l => l.classList.remove('is-hl'));
      if (wasActive) return;
      btn.classList.add('is-active');
      const lines = c.examples[idx].explain[i].lines;
      let first = null;
      $$('.code-line', body).forEach(l => {
        const n = Number(l.dataset.line);
        if (n >= lines[0] && n <= lines[1]) { l.classList.add('is-hl'); if (!first) first = l; }
      });
      if (scroll && first && first.scrollIntoView) first.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    $$('.explain-item', body).forEach(btn => btn.addEventListener('click', () => setExplain(btn, true)));
    const firstItem = body.querySelector('.explain-item');
    if (firstItem) setExplain(firstItem, false);
  };
  $$('[data-code-tab]').forEach(tab => tab.addEventListener('click', () => {
    const i = Number(tab.dataset.codeTab);
    state[key] = i;
    $$('[data-code-tab]').forEach(b => {
      const on = b === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const body = $('#codeBody');
    if (body) body.innerHTML = codeBodyHtml(lessonId);
    bindBody();
  }));
  bindBody();
}

function bindLessonPage(lessonId) {
  bindProblemDemo(lessonId);
  bindWiring(lessonId);
  bindCode(lessonId);
  if (lessonId === 'servo') bindServoSimulator(); else bindMotorsSimulator();
  mountQuiz($('#lessonQuizMount'), LESSON_QUIZ_ID[lessonId] || lessonId, 'inline');
  const completeBtn = $('#lessonCompleteBtn');
  if (completeBtn) completeBtn.addEventListener('click', () => markLessonComplete(lessonId));

  const sections = $$('.lesson-section');
  const tabs = $$('.section-tab');
  if (tabs.length) tabs[0].classList.add('is-active');
  if ('IntersectionObserver' in window && sections.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const sid = en.target.id;
        tabs.forEach(tb => tb.classList.toggle('is-active', tb.dataset.scroll === sid));
      });
    }, { rootMargin: '-170px 0px -55% 0px', threshold: 0 });
    sections.forEach(s => obs.observe(s));
    activeObservers.push(obs);
  }
}
