/* =========================================================
   Miftah — quiz hub + quiz engine
   ========================================================= */
/* lesson slug → quiz id (the motors lesson's quiz is keyed by its board) */
const LESSON_QUIZ_ID = { servo: 'servo', motors: 'l298n' };

function startQuizSession(id) {
  const qz = QUIZZES[id];
  if (!qz) return null;
  state.quizSessions[id] = {
    index: 0,
    answers: new Array(qz.questions.length).fill(null),
    selected: null,
    finished: false,
    score: 0
  };
  return state.quizSessions[id];
}
function getQuizSession(id) {
  if (!state.quizSessions[id]) startQuizSession(id);
  return state.quizSessions[id];
}

function quizHubCard(id, iconName, kickerKey, descObj) {
  const qz = QUIZZES[id];
  const total = qz.questions.length;
  const p = state.progress.quiz[id];
  const session = state.quizSessions[id];
  const inProgress = !!(session && !session.finished && (session.index > 0 || session.selected != null));
  const bestText = p.best != null ? t('quiz.best', { score: p.best, total }) : t('quiz.noBest');
  let cta = t('quiz.start');
  if (inProgress) cta = t('quiz.continue');
  else if (p.attempts > 0) cta = t('quiz.restart');
  return `<article class="hub-card accent-${qz.accent}">
    <div class="hub-card-top">
      <span class="hub-ico">${I(iconName)}</span>
      <span class="hub-num">${qz.num}</span>
    </div>
    <span class="hub-kicker">${esc(t(kickerKey))}</span>
    <h2>${esc(L(qz.title))}</h2>
    <p>${esc(L(descObj))}</p>
    <div class="hub-facts">
      <div><span>${I('quiz')}${esc(t('common.questions', { n: total }))}</span></div>
      <div><span>${I('trophy')}${esc(bestText)}</span></div>
      <div><span>${I('rotate')}${esc(t('quiz.attempts', { n: p.attempts }))}</span></div>
    </div>
    <a class="btn btn-primary hub-cta" href="#/quiz/${id}">
      ${inProgress ? `<span class="live-dot"></span>` : ''}${esc(cta)}${arrow('right')}
    </a>
  </article>`;
}

function renderQuizzesPage() {
  const fp = state.progress.quiz.final;
  const finalTotal = QUIZZES.final.questions.length;
  const finalSession = state.quizSessions.final;
  const finalInProgress = !!(finalSession && !finalSession.finished && (finalSession.index > 0 || finalSession.selected != null));
  const finalCta = finalInProgress ? t('quiz.continue') : fp.attempts > 0 ? t('hub.examRetake') : t('hub.examBtn');
  const finalBest = fp.best != null ? t('quiz.best', { score: fp.best, total: finalTotal }) : t('quiz.noBest');
  return `<div class="page page-quizzes">
    ${pageHead(t('hub.eyebrow'), t('hub.title'), t('hub.lead'))}
    <div class="hub-grid">
      ${quizHubCard('servo', 'servo', 'hub.lesson07', LESSONS.servo.title)}
      ${quizHubCard('l298n', 'motor', 'hub.lesson08', LESSONS.motors.title)}
    </div>
    <section class="final-card">
      <div class="final-copy">
        <div class="eyebrow eyebrow-oncolor"><span class="dot"></span>${esc(t('hub.examEyebrow'))}</div>
        <h2>${esc(t('hub.examTitle'))}</h2>
        <p>${esc(t('hub.examText'))}</p>
        <div class="final-facts">
          <span>${I('quiz')}${esc(t('common.questions', { n: finalTotal }))}</span>
          <span>${I('trophy')}${esc(finalBest)}</span>
          <span>${I('rotate')}${esc(t('quiz.attempts', { n: fp.attempts }))}</span>
        </div>
        <a class="btn btn-light" href="#/quiz/final">${finalInProgress ? '<span class="live-dot dark"></span>' : ''}${esc(finalCta)}${arrow('right')}</a>
      </div>
      <div class="final-art" aria-hidden="true">
        <div class="final-ring ring-1"></div>
        <div class="final-ring ring-2"></div>
        <div class="final-badge">${I('trophy')}<strong>${fp.best != null ? fp.best + '/' + finalTotal : '10'}</strong><span>${esc(t('hub.examEyebrow'))}</span></div>
        <span class="final-chip fc-a">SG90</span>
        <span class="final-chip fc-b">L298N</span>
        <span class="final-chip fc-c">PWM</span>
      </div>
    </section>
    <div class="callout callout-info hub-tip">
      <span class="callout-ico">${I('lightbulb')}</span>
      <div><strong>${esc(t('hub.tipTitle'))}</strong><p>${esc(t('hub.tipText'))}</p></div>
    </div>
    ${renderFooter()}
  </div>`;
}

/* ---------------- standalone quiz page ---------------- */
function renderQuizPage(id) {
  const qz = QUIZZES[id];
  const isFinal = qz.kind === 'final';
  const lead = isFinal ? t('hub.examText') : L(LESSONS[qz.lessonId].subtitle);
  return `<div class="page page-quiz accent-${qz.accent}">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="#/quizzes">${I('arrowLeft', 'flip-rtl')}${esc(t('quiz.backQuizzes'))}</a>
      <span>/</span><span>${esc(L(qz.title))}</span>
    </nav>
    <header class="quiz-hero">
      <div class="quiz-hero-copy">
        <div class="eyebrow"><span class="dot"></span>${esc(isFinal ? t('hub.examEyebrow') : t('topbar.quizEyebrow'))}</div>
        <h1>${esc(L(qz.title))}</h1>
        <p class="lead">${esc(lead)}</p>
      </div>
      <div class="quiz-hero-badge" aria-hidden="true">${I(isFinal ? 'trophy' : 'quiz')}<strong>${qz.questions.length}</strong><span>${esc(t('common.questions', { n: qz.questions.length }))}</span></div>
    </header>
    <div id="quizMount" class="quiz-mount"></div>
    ${renderFooter()}
  </div>`;
}
function bindQuizPage(id) {
  const mount = $('#quizMount');
  if (mount) mountQuiz(mount, id, 'standalone');
}

/* ---------------- quiz rendering + interaction ---------------- */
const QUIZ_LETTERS = { ar: ['أ', 'ب', 'ج', 'د'], fr: ['A', 'B', 'C', 'D'], en: ['A', 'B', 'C', 'D'] };

function quizResultInfo(pct) {
  if (pct >= 80) return { title: t('quiz.resultExcellent'), theme: 'great' };
  if (pct >= 50) return { title: t('quiz.resultGood'), theme: 'good' };
  return { title: t('quiz.resultRetry'), theme: 'retry' };
}

function renderQuizInner(id, session, context) {
  const qz = QUIZZES[id];
  const total = qz.questions.length;
  const letters = QUIZ_LETTERS[state.lang] || QUIZ_LETTERS.en;

  if (session.finished) {
    const score = session.score;
    const pct = Math.round((score / total) * 100);
    const info = quizResultInfo(pct);
    const actionLinks = context === 'inline'
      ? `<a class="btn btn-ghost" href="#/quizzes">${esc(t('quiz.backQuizzes'))}${arrow('right')}</a>`
      : `${qz.lessonId ? `<a class="btn btn-primary" href="#/lesson/${qz.lessonId}">${esc(t('quiz.relatedLesson'))}${arrow('right')}</a>` : ''}<a class="btn btn-ghost" href="#/quizzes">${esc(t('quiz.backQuizzes'))}</a>`;
    const review = qz.questions.map((q, i) => {
      const given = session.answers[i];
      const ok = given === q.answer;
      return `<details class="review-item ${ok ? 'is-ok' : 'is-ko'}">
        <summary>
          <span class="review-status">${I(ok ? 'checkCircle' : 'close')}</span>
          <span class="review-q"><b>${i + 1}.</b> ${esc(L(q.question))}</span>
          <span class="review-pill">${esc(ok ? t('quiz.shortCorrect') : t('quiz.shortWrong'))}</span>
          ${I('chevronDown', 'review-caret')}
        </summary>
        <div class="review-body">
          <p class="review-ans ${ok ? 'ok' : 'ko'}">${esc(t('quiz.yourAnswer', { answer: given != null ? letters[given] + '. ' + L(q.options[given]) : '—' }))}</p>
          ${!ok ? `<p class="review-ans right">${esc(t('quiz.correctAnswer', { answer: letters[q.answer] + '. ' + L(q.options[q.answer]) }))}</p>` : ''}
          <p class="review-explain">${esc(L(q.explain))}</p>
        </div>
      </details>`;
    }).join('');

    return `<div class="quiz-result theme-${info.theme}" role="status">
      <div class="result-top">
        <div class="score-ring" style="--p:${pct}">
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ring-bg" cx="60" cy="60" r="50"/><circle class="ring-val" cx="60" cy="60" r="50" style="stroke-dashoffset:${(314.16 * (1 - pct / 100)).toFixed(2)}"/></svg>
          <div class="score-center"><strong>${score}/${total}</strong><span>${pct}%</span></div>
        </div>
        <div class="result-copy">
          <span class="result-kicker">${esc(t('quiz.bestShort'))} · ${pct}%</span>
          <h3>${esc(info.title)}</h3>
          <p>${esc(t('quiz.resultText', { score, total }))}</p>
          <div class="result-actions">
            <button type="button" class="btn btn-primary" data-quiz-retry>${I('rotate')}${esc(t('quiz.retry'))}</button>
            ${actionLinks}
          </div>
        </div>
      </div>
      <div class="review-head"><h4>${esc(t('quiz.review'))}</h4><span>${esc(t('common.questions', { n: total }))}</span></div>
      <div class="review-list">${review}</div>
    </div>`;
  }

  const idx = session.index;
  const q = qz.questions[idx];
  const selected = session.selected;
  const answered = selected != null;
  const liveScore = session.answers.reduce((acc, ans, i) => acc + (ans != null && ans === qz.questions[i].answer ? 1 : 0), 0);
  const options = q.options.map((opt, i) => {
    let cls = 'quiz-option';
    let mark = '';
    if (answered) {
      if (i === q.answer) { cls += ' is-correct'; mark = I('check'); }
      else if (i === selected) { cls += ' is-wrong'; mark = I('close'); }
      else cls += ' is-muted';
    }
    return `<button type="button" class="${cls}" data-opt="${i}" ${answered ? 'disabled' : ''}>
      <span class="opt-key">${letters[i]}</span>
      <span class="opt-text">${esc(L(opt))}</span>
      <span class="opt-mark">${mark}</span>
    </button>`;
  }).join('');

  const correct = answered && selected === q.answer;
  const feedback = answered ? `<div class="quiz-feedback ${correct ? 'is-ok' : 'is-ko'}" role="status">
      <span class="feedback-ico">${I(correct ? 'checkCircle' : 'info')}</span>
      <div>
        <strong>${esc(correct ? t('quiz.correct') : t('quiz.wrong'))}</strong>
        ${!correct ? `<p class="feedback-answer">${esc(t('quiz.correctAnswer', { answer: letters[q.answer] + '. ' + L(q.options[q.answer]) }))}</p>` : ''}
        <p class="feedback-explain">${esc(L(q.explain))}</p>
      </div>
    </div>` : '';

  return `<div class="quiz-card">
    <div class="quiz-top">
      <span class="quiz-counter">${esc(t('quiz.questionOf', { i: idx + 1, n: total }))}</span>
      <div class="quiz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${idx + 1}"><span style="width:${Math.round(((idx + (answered ? 1 : 0)) / total) * 100)}%"></span></div>
      <span class="quiz-score">${esc(t('quiz.score'))}: <strong>${liveScore}</strong></span>
    </div>
    <h3 class="quiz-question">${esc(L(q.question))}</h3>
    <div class="quiz-options" role="group">${options}</div>
    ${feedback}
    <div class="quiz-actions">
      <span class="quiz-hint"></span>
      <button type="button" class="btn btn-primary" id="quizNext" ${answered ? '' : 'disabled'}>${esc(idx === total - 1 ? t('quiz.showResult') : t('quiz.next'))}${arrow('right')}</button>
    </div>
  </div>`;
}

function finishQuiz(id, session) {
  const qz = QUIZZES[id];
  const total = qz.questions.length;
  session.score = session.answers.reduce((acc, ans, i) => acc + (ans === qz.questions[i].answer ? 1 : 0), 0);
  session.finished = true;
  const p = state.progress.quiz[id];
  p.attempts += 1;
  if (p.best == null || session.score > p.best) p.best = session.score;
  saveProgress();
}

function mountQuiz(container, id, context) {
  if (!container) return;
  const session = getQuizSession(id);
  container.innerHTML = renderQuizInner(id, session, context);
  const remount = (focusNext) => {
    mountQuiz(container, id, context);
    if (focusNext) { const next = container.querySelector('#quizNext'); if (next) next.focus({ preventScroll: true }); }
  };
  container.querySelectorAll('[data-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (session.selected != null) return;
      session.selected = Number(btn.dataset.opt);
      session.answers[session.index] = session.selected;
      if (typeof playTone === 'function') {
        const isOk = session.selected === QUIZZES[id].questions[session.index].answer;
        playTone(isOk ? 'correct' : 'wrong');
      }
      remount(true);
    });
  });
  const nextBtn = container.querySelector('#quizNext');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (session.selected == null) return;
      if (session.index < QUIZZES[id].questions.length - 1) {
        session.index += 1; session.selected = null;
        remount(false);
        const top = container.getBoundingClientRect().top + window.scrollY - 110;
        if (context === 'standalone') window.scrollTo({ top: Math.min(top, window.scrollY), behavior: 'smooth' });
      } else {
        finishQuiz(id, session);
        if (typeof playTone === 'function') playTone('finish');
        mountQuiz(container, id, context);
        const top = container.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  }
  const retry = container.querySelector('[data-quiz-retry]');
  if (retry) {
    retry.addEventListener('click', () => {
      startQuizSession(id);
      mountQuiz(container, id, context);
      const top = container.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  }
}
