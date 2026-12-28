/* =========================================================
   Miftah — home page (hero, learning path, skills, method, CTA)
   ========================================================= */
Object.assign(UI, {
  'home.lessonNext': T('التالي في المسار', 'Suivant dans le parcours', 'Next in the path'),
  'home.stepsKicker': T('أربع محطات لكل درس', 'Quatre étapes par leçon', 'Four stops per lesson'),
  'home.heroTag1': T('درس تفاعلي', 'Leçon interactive', 'Interactive lesson'),
  'home.heroTag2': T('بدون خبرة مسبقة', 'Aucun prérequis', 'No prior experience')
});

function homePathCard(id) {
  const les = LESSONS[id];
  const done = !!state.progress.lessons[id];
  const quizId = LESSON_QUIZ_ID[id] || id;
  const quiz = state.progress.quiz[quizId];
  const total = QUIZZES[quizId].questions.length;
  const servoDone = !!state.progress.lessons.servo;
  const isNext = id === 'motors' && servoDone && !done;
  const cta = done ? t('common.reviewLesson') : (isNext ? t('common.continueLesson') : t('common.startLesson'));
  const cover = id === 'servo' ? servoCoverHtml() : motorCoverHtml();
  const status = done ? t('home.lessonDone') : (isNext ? t('home.lessonNext') : t('home.lessonNotStarted'));
  const bestText = quiz.best != null ? t('home.quizPassed', { score: quiz.best, total }) : t('quiz.noBest');
  return `<article class="path-card accent-${les.accent} ${done ? 'is-done' : ''}">
    <div class="path-cover">${cover}</div>
    <div class="path-body">
      <div class="path-top">
        <span class="path-status ${done ? 'is-done' : ''}">${I(done ? 'checkCircle' : 'flag')}${esc(status)}</span>
        <span class="path-num" aria-hidden="true">${esc(les.num)}</span>
      </div>
      <h3>${esc(L(les.title))}</h3>
      <p class="path-sub">${esc(L(les.subtitle))}</p>
      <div class="path-meta">
        <span>${I('clock')}${esc(t('common.minutes', { n: les.minutes }))}</span>
        <span>${I('gauge')}${esc(L(les.level))}</span>
        <span>${I('quiz')}${esc(t('common.questions', { n: total }))}</span>
      </div>
      <div class="path-quiz ${quiz.best != null ? 'has-best' : ''}">${I('trophy')}<span>${esc(bestText)}</span></div>
      <div class="path-foot">
        <a class="btn btn-primary" href="#/lesson/${id}"><span>${esc(cta)}</span>${arrow('right')}</a>
      </div>
    </div>
  </article>`;
}

function renderHomePage() {
  const stats = HOME.stats.map(s => `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(t(s.key))}</span></div>`).join('');
  const skills = HOME.skills.map((s, i) => `<article class="skill-card ${i < 3 ? 'accent-orange' : 'accent-teal'}">
      <span class="skill-no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <span class="skill-ico">${I(i < 3 ? 'servo' : 'motor')}</span>
      <p>${esc(L(s))}</p>
    </article>`).join('');
  const steps = HOME.steps.map(s => `<article class="method-card">
      <div class="method-top"><span class="method-no" dir="ltr">${esc(s.n)}</span><span class="method-ico">${I(s.icon)}</span></div>
      <h3>${esc(L(s.t))}</h3>
      <p>${esc(L(s.d))}</p>
    </article>`).join('');

  return `<div class="page page-home">
    <section class="home-hero">
      <div class="hero-copy">
        <div class="eyebrow"><span class="dot"></span>${esc(t('home.eyebrow'))}</div>
        <h1>${esc(t('home.titleA'))} <span class="hl">${esc(t('home.titleHl'))}</span></h1>
        <p class="lead">${esc(t('home.lead'))}</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="#/lesson/servo">${I('rocket')}<span>${esc(t('home.cta1'))}</span>${arrow('right')}</a>
          <a class="btn btn-ghost btn-lg" href="#/projects">${I('projects')}<span>${esc(t('home.cta2'))}</span></a>
          ${dlBtnHtml('btn btn-dl btn-lg', 'dl.btn')}
        </div>
        <div class="hero-tags">
          <span>${I('checkCircle')}${esc(t('home.heroTag1'))}</span>
          <span>${I('checkCircle')}${esc(t('home.heroTag2'))}</span>
        </div>
      </div>
      <div class="hero-stage" role="img" aria-label="${esc(t('home.artAria'))}">
        <div class="hero-stage-bg" aria-hidden="true"><i class="blob blob-a"></i><i class="blob blob-b"></i><i class="hero-grid"></i></div>
        <div class="hero-robot">${heroRobotSvg()}</div>
        <div class="float-card fc-servo">
          <span class="fc-ico">${I('servo')}</span>
          <div class="fc-copy"><strong>${esc(t('home.heroBadge1'))}</strong><small dir="ltr">SERVO · 0°–180°</small></div>
          <svg class="fc-wave" viewBox="0 0 64 28" aria-hidden="true"><path d="M2 24V10h18V24h14V14h16V24h12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div class="float-card fc-motor">
          <span class="fc-ico">${I('motor')}</span>
          <div class="fc-copy"><strong>${esc(t('home.heroBadge2'))}</strong><small dir="ltr">DUAL H-BRIDGE</small></div>
          <div class="fc-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        </div>
        <span class="hero-chip">${I('signal')}<span>${esc(t('home.heroChip'))}</span></span>
      </div>
    </section>

    <div class="stat-row">${stats}</div>

    <section class="home-section home-path">
      <div class="home-head">
        <div class="eyebrow"><span class="dot"></span>${esc(t('home.pathEyebrow'))}</div>
        <h2>${esc(t('home.pathTitle'))}</h2>
        <p>${esc(t('home.pathLead'))}</p>
      </div>
      <div class="path-grid">${homePathCard('servo')}${homePathCard('motors')}</div>
    </section>

    <section class="home-section home-skills">
      <div class="home-head">
        <div class="eyebrow"><span class="dot"></span>${esc(t('home.skillsEyebrow'))}</div>
        <h2>${esc(t('home.skillsTitle'))}</h2>
        <p>${esc(t('home.skillsLead'))}</p>
      </div>
      <div class="skills-grid">${skills}</div>
    </section>

    <section class="home-section home-method">
      <div class="home-head">
        <div class="eyebrow"><span class="dot"></span>${esc(t('home.stepsEyebrow'))}</div>
        <h2>${esc(t('home.stepsTitle'))}</h2>
      </div>
      <div class="method-grid">${steps}</div>
    </section>

    <section class="home-cta">
      <div class="home-cta-copy">
        <span class="cta-kicker">${I('trophy')}${esc(t('hub.examEyebrow'))}</span>
        <h2>${esc(t('home.ctaTitle'))}</h2>
        <p>${esc(t('home.ctaText'))}</p>
        <div class="cta-actions">
          <a class="btn btn-light btn-lg" href="#/quiz/final">${I('trophy')}<span>${esc(t('home.ctaButton'))}</span>${arrow('right')}</a>
          <a class="btn btn-outline-light btn-lg" href="#/glossary">${I('glossary')}<span>${esc(t('home.ctaGhost'))}</span></a>
        </div>
      </div>
      <div class="home-cta-art" aria-hidden="true">
        <div class="cta-ring r1"></div><div class="cta-ring r2"></div><div class="cta-ring r3"></div>
        <span class="cta-chip c1" dir="ltr">SG90</span>
        <span class="cta-chip c2" dir="ltr">L298N</span>
        <span class="cta-chip c3" dir="ltr">PWM</span>
        <span class="cta-chip c4" dir="ltr">H-bridge</span>
        <div class="cta-core">${I('compass')}</div>
      </div>
    </section>

    ${renderFooter()}
  </div>`;
}

function bindHomePage() { /* static page: navigation is handled globally */ }
