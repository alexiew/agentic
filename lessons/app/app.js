const LESSONS = window.LESSONS_DATA || [];
const APP_PREFIX = 'agentic-engineering-app';
const IDENTITIES_KEY = `${APP_PREFIX}-identities-v2`;
const ACTIVE_SESSION_KEY = `${APP_PREFIX}-active-session-v2`;
const PROGRESS_PREFIX = `${APP_PREFIX}-progress-v2-`;

function createEmptyProgress() {
  return {
    currentLesson: 1,
    completedLessons: [],
    quizResults: {},
    quickCheckResults: {},
    locks: {},
  };
}

let state = createEmptyProgress();
let session = {
  mode: 'none',
  token: '',
  user: null,
};

const lessonNav = document.getElementById('lessonNav');
const lessonBody = document.getElementById('lessonBody');
const quizCard = document.getElementById('quizCard');
const heroTitle = document.getElementById('heroTitle');
const heroGuide = document.getElementById('heroGuide');
const lessonChip = document.getElementById('lessonChip');
const statusChip = document.getElementById('statusChip');
const progressLabel = document.getElementById('progressLabel');
const progressMeta = document.getElementById('progressMeta');
const progressPercent = document.getElementById('progressPercent');
const progressFill = document.getElementById('progressFill');
const lockBanner = document.getElementById('lockBanner');
const authForm = document.getElementById('authForm');
const authName = document.getElementById('authName');
const authEmail = document.getElementById('authEmail');
const authFeedback = document.getElementById('authFeedback');
const heroCard = document.getElementById('heroCard');
const signOutBtn = document.getElementById('signOutBtn');
const profileSummary = document.getElementById('profileSummary');
const authIntro = document.getElementById('authIntro');
const guestContinueBtn = document.getElementById('guestContinueBtn');
const profileNote = document.getElementById('profileNote');

function clampLesson(number) {
  if (!LESSONS.length) return 1;
  const value = Number(number);
  if (!Number.isFinite(value)) return 1;
  return Math.min(Math.max(Math.round(value), 1), LESSONS.length);
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function normalizeProfile(name, email) {
  return {
    name: String(name || '').trim().replace(/\s+/g, ' '),
    email: String(email || '').trim().toLowerCase(),
  };
}

function getIdentityKey(name, email) {
  const normalized = normalizeProfile(name, email);
  return `${normalized.name.toLowerCase()}::${normalized.email}`;
}

function getProgressKey(token) {
  return `${PROGRESS_PREFIX}${token}`;
}

function createToken() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function cleanupExpiredLocks() {
  Object.keys(state.locks || {}).forEach((lessonNumber) => {
    if (Number(state.locks[lessonNumber]) <= Date.now()) {
      delete state.locks[lessonNumber];
    }
  });
}

function syncCompletedLessons() {
  cleanupExpiredLocks();
  const completed = LESSONS.filter((lesson) => {
    const quickCheck = state.quickCheckResults[lesson.number];
    return quickCheck?.submitted && quickCheck.wrongCount === 0;
  }).map((lesson) => lesson.number);
  state.completedLessons = completed;
  state.currentLesson = clampLesson(state.currentLesson);
}

function loadProgress(token) {
  const parsed = readJson(getProgressKey(token), null);
  if (!parsed) return createEmptyProgress();
  return {
    currentLesson: clampLesson(parsed.currentLesson || 1),
    completedLessons: Array.isArray(parsed.completedLessons)
      ? [...new Set(parsed.completedLessons.map((value) => clampLesson(value)))]
      : [],
    quizResults: parsed.quizResults || {},
    quickCheckResults: parsed.quickCheckResults || {},
    locks: parsed.locks || {},
  };
}

function saveProgress() {
  if (session.mode !== 'saved' || !session.token) return;
  syncCompletedLessons();
  writeJson(getProgressKey(session.token), {
    currentLesson: clampLesson(state.currentLesson),
    completedLessons: state.completedLessons,
    quizResults: state.quizResults,
    quickCheckResults: state.quickCheckResults,
    locks: state.locks,
  });
}

function loadIdentities() {
  return readJson(IDENTITIES_KEY, {});
}

function saveIdentities(identities) {
  writeJson(IDENTITIES_KEY, identities);
}

function persistSession() {
  if (session.mode === 'none') {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
    return;
  }

  writeJson(ACTIVE_SESSION_KEY, {
    mode: session.mode,
    token: session.token,
    user: session.user,
  });
}

function restoreSession() {
  const savedSession = readJson(ACTIVE_SESSION_KEY, null);
  if (!savedSession?.mode) return;

  if (savedSession.mode === 'saved' && savedSession.token && savedSession.user?.name && savedSession.user?.email) {
    session = {
      mode: 'saved',
      token: savedSession.token,
      user: savedSession.user,
    };
    state = loadProgress(savedSession.token);
    syncCompletedLessons();
    return;
  }

  if (savedSession.mode === 'guest') {
    session = {
      mode: 'guest',
      token: '',
      user: { name: 'Guest', email: '' },
    };
    state = createEmptyProgress();
  }
}

function getRequestedLessonNumber() {
  const params = new URLSearchParams(window.location.search);
  const lesson = Number(params.get('lesson'));
  if (lesson && lesson >= 1 && lesson <= LESSONS.length) return lesson;
  return null;
}

function getCurrentLessonNumber() {
  return getRequestedLessonNumber() || clampLesson(state.currentLesson || 1);
}

function setCurrentLessonNumber(number) {
  const lessonNumber = clampLesson(number);
  const params = new URLSearchParams(window.location.search);
  params.set('lesson', String(lessonNumber));
  history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
}

function isLessonLocked(number) {
  const until = Number(state.locks[number]);
  return Boolean(until && Date.now() < until);
}

function hasPerfectPreviousQuickCheck(number) {
  if (number === 1) return true;
  const previous = state.quickCheckResults[number - 1];
  return Boolean(previous?.submitted && previous.wrongCount === 0);
}

function getLessonStatus(lesson) {
  if (isLessonLocked(lesson.number)) return 'locked';
  if (!hasPerfectPreviousQuickCheck(lesson.number)) return 'locked';
  if (state.quizResults[lesson.number]?.submitted || lesson.number === 1) return 'done';
  return 'ready';
}

function guideForLesson(lesson) {
  const prompts = {
    1: 'Start with what the system must remember. That is the seed crystal for the rest.',
    9: 'Bad module boundaries make every future change feel sticky.',
    10: 'If the contract is fuzzy, your agent will invent one for you. Usually badly.',
    13: 'Survival and order are different questions. Test both.',
    14: 'A failure that leaves no evidence is not a useful failure.',
    19: 'Do not worship the symptom. Hunt the first broken stage.',
    21: 'Shipping means cutting scope harder than your ambition wants.',
  };
  return prompts[lesson.number] || 'Use the quiz gate, then treat the TinyLab like a mechanism: change one thing and watch the consequence.';
}

function renderProfileState() {
  const hasSession = session.mode !== 'none';
  const showEntryForm = session.mode === 'none';

  signOutBtn.classList.toggle('hidden', !hasSession);
  authIntro.classList.toggle('hidden', hasSession);
  authForm.classList.toggle('hidden', !showEntryForm);
  authFeedback.classList.toggle('hidden', !showEntryForm || !authFeedback.textContent);
  profileNote.classList.toggle('hidden', !showEntryForm);
  profileSummary.classList.toggle('hidden', !hasSession);

  if (session.mode === 'saved' && session.user) {
    signOutBtn.textContent = 'Switch learner';
    profileSummary.innerHTML = `<strong>${escapeHtml(session.user.name)}</strong><br>${escapeHtml(session.user.email)}<br>Progress saves locally in this browser.`;
    return;
  }

  if (session.mode === 'guest') {
    signOutBtn.textContent = 'Save locally / switch';
    profileSummary.innerHTML = '<strong>Guest mode</strong><br>Browse freely. Progress will not be saved.';
    return;
  }

  profileSummary.textContent = '';
}

function renderNav(currentNumber) {
  lessonNav.innerHTML = '';
  LESSONS.forEach((lesson) => {
    const button = document.createElement('button');
    const status = getLessonStatus(lesson);
    button.className = `lesson-nav-item ${lesson.number === currentNumber ? 'active' : ''}`;
    button.innerHTML = `
      <div>
        <div><strong>${String(lesson.number).padStart(2, '0')}</strong> — ${lesson.title}</div>
        <div class="lesson-nav-meta">Lesson ${lesson.number}</div>
      </div>
      <span class="badge ${status}">${status}</span>
    `;
    button.addEventListener('click', () => {
      goToLesson(lesson.number);
    });
    lessonNav.appendChild(button);
  });
}

function renderProgress(currentLesson) {
  syncCompletedLessons();
  const completed = state.completedLessons.length;
  const pct = Math.max(5, Math.round((currentLesson.number / LESSONS.length) * 100));
  progressLabel.textContent = `Lesson ${currentLesson.number} of ${LESSONS.length}`;
  progressPercent.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;

  if (session.mode === 'saved' && session.user) {
    progressMeta.textContent = `${completed} lesson${completed === 1 ? '' : 's'} completed. Saved locally for ${session.user.name}.`;
    return;
  }

  if (session.mode === 'guest') {
    progressMeta.textContent = `${completed} lesson${completed === 1 ? '' : 's'} completed in this session. Guest mode will not save progress.`;
    return;
  }

  progressMeta.textContent = 'Browse freely now, or enter name + email to save progress locally in this browser.';
}

function renderHero(lesson) {
  heroCard.classList.remove('hidden');
  heroTitle.textContent = lesson.title;
  heroGuide.textContent = guideForLesson(lesson);
  lessonChip.textContent = `Lesson ${lesson.number}`;
  const status = getLessonStatus(lesson);
  statusChip.textContent = status;
  statusChip.className = `chip chip-muted ${status}`;
}

function renderLockBanner(lesson) {
  if (isLessonLocked(lesson.number)) {
    const until = new Date(Number(state.locks[lesson.number]));
    lockBanner.className = 'card banner error';
    lockBanner.innerHTML = `<strong>Lesson locked.</strong><br />This lesson is locked until ${until.toLocaleString()} because the previous lesson quiz had 2 or more wrong answers.`;
    return;
  }

  if (!hasPerfectPreviousQuickCheck(lesson.number)) {
    lockBanner.className = 'card banner warn';
    lockBanner.innerHTML = '<strong>Lesson not unlocked yet.</strong><br />To move to this lesson, you must complete the previous lesson\'s bottom Quick check with all answers correct.';
    return;
  }

  lockBanner.className = 'card banner hidden';
  lockBanner.innerHTML = '';
}

function renderQuiz(lesson) {
  const locked = isLessonLocked(lesson.number) || !hasPerfectPreviousQuickCheck(lesson.number);
  const questions = lesson.previousQuiz || [];
  const priorResult = state.quizResults[lesson.number];
  if (!questions.length) {
    quizCard.className = 'card hidden';
    quizCard.innerHTML = '';
    return;
  }

  quizCard.className = 'card';
  const submitted = Boolean(priorResult?.submitted);
  const body = questions.map((question, index) => {
    const feedback = priorResult?.answers?.[index] || {};
    const selectedId = feedback.selectedId;
    return `
      <div class="quiz-question">
        <div class="question-title">${index + 1}. ${question.prompt}</div>
        ${question.options.map((option) => {
          const classes = ['option'];
          if (submitted && option.correct) classes.push('correct');
          if (submitted && selectedId === option.id && !option.correct) classes.push('incorrect');
          return `
            <label class="${classes.join(' ')}">
              <input ${submitted ? 'disabled' : ''} type="radio" name="prev-quiz-${index}" value="${option.id}" ${selectedId === option.id ? 'checked' : ''} />
              <span><strong>${option.id}.</strong> ${option.text}</span>
            </label>
          `;
        }).join('')}
      </div>
    `;
  }).join('');

  let footer = '<div class="button-row">';
  if (!submitted && !locked) footer += '<button class="primary" id="submitPrevQuizBtn">Submit quiz</button>';
  footer += '</div>';

  if (submitted) {
    footer += `<div class="feedback ${priorResult.wrongCount >= 2 ? 'error' : 'success'}"><strong>${priorResult.wrongCount} wrong.</strong> Feedback shown above. Lesson unlocked.${priorResult.wrongCount >= 2 ? ' The next lesson is locked for 24 hours.' : ''}</div>`;
  } else if (locked) {
    footer += '<div class="feedback error">This lesson is temporarily locked.</div>';
  }

  quizCard.innerHTML = `<h3>Previous lesson quiz</h3><p class="muted">Answer the previous lesson quiz to unlock this lesson.</p>${body}${footer}`;
  const submitBtn = document.getElementById('submitPrevQuizBtn');
  if (submitBtn) submitBtn.addEventListener('click', () => submitPrevQuiz(lesson));
}

function submitPrevQuiz(lesson) {
  const questions = lesson.previousQuiz || [];
  const answers = [];
  let unanswered = 0;
  let wrongCount = 0;

  questions.forEach((question, index) => {
    const selected = document.querySelector(`input[name="prev-quiz-${index}"]:checked`);
    if (!selected) {
      unanswered += 1;
      answers.push({ selectedId: null });
      return;
    }

    const correct = question.options.find((option) => option.correct);
    const selectedId = selected.value;
    const isCorrect = selectedId === correct?.id;
    if (!isCorrect) wrongCount += 1;
    answers.push({ selectedId, correctId: correct?.id, isCorrect });
  });

  if (unanswered > 0) {
    window.alert('Answer all quiz questions before continuing.');
    return;
  }

  state.quizResults[lesson.number] = { submitted: true, wrongCount, answers, submittedAt: Date.now() };
  if (wrongCount >= 2 && lesson.number < LESSONS.length) {
    state.locks[lesson.number + 1] = Date.now() + 24 * 60 * 60 * 1000;
  }

  saveProgress();
  renderApp(lesson.number);
}

function tinylabSrc(path) {
  if (!path) return '';
  return `../${path.replace(/^lessons\//, '')}`;
}

function sectionCard(title, bodyHtml, extraClass = '') {
  return `<section class="section-card ${extraClass}"><h3>${title}</h3>${bodyHtml}</section>`;
}

function renderQuickCheck(lesson) {
  if (!lesson.quickCheck?.length) return '';
  const priorResult = state.quickCheckResults[lesson.number];
  const reviewed = Boolean(priorResult?.submitted);
  const perfected = Boolean(priorResult?.submitted && priorResult.wrongCount === 0);
  const questionsHtml = lesson.quickCheck.map((question, index) => {
    const feedback = priorResult?.answers?.[index] || {};
    const selectedId = feedback.selectedId;
    return `
      <div class="quiz-question">
        <div class="question-title">${index + 1}. ${question.prompt}</div>
        ${question.options.map((option) => {
          const classes = ['option'];
          if (reviewed && option.correct) classes.push('correct');
          if (reviewed && selectedId === option.id && !option.correct) classes.push('incorrect');
          return `
            <label class="${classes.join(' ')}">
              <input ${perfected ? 'disabled' : ''} type="radio" name="quick-${lesson.number}-${index}" value="${option.id}" ${selectedId === option.id ? 'checked' : ''} />
              <span><strong>${option.id}.</strong> ${option.text}</span>
            </label>
          `;
        }).join('')}
      </div>
    `;
  }).join('');

  let footer = '';
  if (perfected) {
    footer = '<div class="feedback success"><strong>Perfect.</strong> All answers correct. The next lesson is now eligible to unlock.</div>';
  } else {
    footer = '<div class="button-row"><button class="primary" id="submitQuickCheckBtn">Check answers</button></div><div id="quickCheckFeedback">';
    if (reviewed && priorResult.wrongCount > 0) {
      footer += `<div class="feedback error"><strong>${priorResult.wrongCount} wrong.</strong> Answers are shown above. Fix them and check again to unlock the next lesson.</div>`;
    }
    footer += '</div>';
  }

  return sectionCard('Quick check', `${questionsHtml}${footer}`);
}

function renderLessonBody(lesson) {
  const unlocked = lesson.number === 1 || Boolean(state.quizResults[lesson.number]?.submitted);
  lessonBody.className = `lesson-body ${unlocked ? '' : 'lesson-locked'}`;
  const tinyLabEmbed = lesson.tinyLabPath
    ? `<iframe class="tinylab-frame" src="${tinylabSrc(lesson.tinyLabPath)}" title="TinyLab for lesson ${lesson.number}"></iframe>`
    : '<div class="notice warn">No TinyLab linked for this lesson yet.</div>';

  lessonBody.innerHTML = [
    sectionCard('Core idea', lesson.coreIdeaHtml),
    sectionCard('Why it matters', lesson.whyItMattersHtml),
    sectionCard('In practice', lesson.inPracticeHtml),
    sectionCard('TinyLab', `<div class="raccoon-callout"><div class="raccoon-face">🦝</div><div><strong>Code the Raccoon</strong><p>Try the wrong version first. Seeing the system misbehave is part of the lesson.</p></div></div>${lesson.tinyLabHtml}<div class="copy-area">${tinyLabEmbed}</div>`),
    sectionCard('Prompt your agent', `<pre><code id="prompt-code">${escapeHtml(lesson.promptYourAgent)}</code></pre><div class="copy-row"><button class="success" data-copy="prompt-code">Copy prompt</button></div>`),
    sectionCard('Add to your instructions', `<div class="raccoon-callout"><div class="raccoon-face">🦝</div><div><strong>Code the Raccoon</strong><p>That belongs in your durable instructions. Future-you should not have to rediscover it.</p></div></div><pre><code id="instruction-code">${escapeHtml(lesson.addToInstructions)}</code></pre><div class="copy-row"><button class="success" data-copy="instruction-code">Copy instruction</button></div>`),
    renderQuickCheck(lesson),
    sectionCard('Next connection', lesson.nextConnectionHtml),
    `<section class="section-card"><div class="nav-controls"><button ${lesson.number === 1 ? 'disabled' : ''} id="prevLessonBtn">← Previous</button><button ${(lesson.number === LESSONS.length || !hasPerfectPreviousQuickCheck(lesson.number + 1)) ? 'disabled' : ''} id="nextLessonBtn">Next →</button></div></section>`,
  ].join('');

  lessonBody.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const target = document.getElementById(button.dataset.copy);
      if (!target) return;
      await navigator.clipboard.writeText(target.textContent);
      button.textContent = 'Copied';
      window.setTimeout(() => {
        button.textContent = button.dataset.copy === 'prompt-code' ? 'Copy prompt' : 'Copy instruction';
      }, 1200);
    });
  });

  const submitQuickCheckBtn = document.getElementById('submitQuickCheckBtn');
  if (submitQuickCheckBtn) submitQuickCheckBtn.addEventListener('click', () => submitQuickCheck(lesson));

  const prevBtn = document.getElementById('prevLessonBtn');
  const nextBtn = document.getElementById('nextLessonBtn');
  if (prevBtn) prevBtn.addEventListener('click', () => goToLesson(lesson.number - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToLesson(lesson.number + 1));
}

function submitQuickCheck(lesson) {
  const questions = lesson.quickCheck || [];
  const answers = [];
  let unanswered = 0;
  let wrongCount = 0;

  questions.forEach((question, index) => {
    const selected = document.querySelector(`input[name="quick-${lesson.number}-${index}"]:checked`);
    if (!selected) {
      unanswered += 1;
      answers.push({ selectedId: null });
      return;
    }

    const correct = question.options.find((option) => option.correct);
    const selectedId = selected.value;
    const isCorrect = selectedId === correct?.id;
    if (!isCorrect) wrongCount += 1;
    answers.push({ selectedId, correctId: correct?.id, isCorrect });
  });

  const feedbackEl = document.getElementById('quickCheckFeedback');
  if (unanswered > 0) {
    if (feedbackEl) feedbackEl.innerHTML = '<div class="feedback error">Answer all quick check questions before checking answers.</div>';
    return;
  }

  state.quickCheckResults[lesson.number] = { submitted: true, wrongCount, answers, submittedAt: Date.now() };
  saveProgress();
  renderApp(lesson.number);
}

function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function goToLesson(number) {
  if (number < 1 || number > LESSONS.length) return;
  state.currentLesson = clampLesson(number);
  saveProgress();
  setCurrentLessonNumber(number);
  renderApp(number);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderApp(number = getCurrentLessonNumber()) {
  const lesson = LESSONS.find((item) => item.number === clampLesson(number)) || LESSONS[0];
  if (!lesson) return;

  state.currentLesson = lesson.number;
  syncCompletedLessons();
  saveProgress();
  setCurrentLessonNumber(lesson.number);
  renderProfileState();
  renderNav(lesson.number);
  renderProgress(lesson);
  renderHero(lesson);
  renderLockBanner(lesson);
  renderQuiz(lesson);
  renderLessonBody(lesson);
}

function startSavedSession(name, email) {
  const profile = normalizeProfile(name, email);
  if (!profile.name || !profile.email) {
    throw new Error('Enter both your name and email.');
  }

  const identities = loadIdentities();
  const identityKey = getIdentityKey(profile.name, profile.email);
  const existing = identities[identityKey];
  const token = existing?.token || createToken();

  identities[identityKey] = {
    name: profile.name,
    email: profile.email,
    token,
    createdAt: existing?.createdAt || Date.now(),
    lastUsedAt: Date.now(),
  };

  saveIdentities(identities);
  session = {
    mode: 'saved',
    token,
    user: { name: profile.name, email: profile.email },
  };
  state = loadProgress(token);
  state.currentLesson = getRequestedLessonNumber() || clampLesson(state.currentLesson || 1);
  persistSession();
  saveProgress();
}

function startGuestSession() {
  const currentLesson = getCurrentLessonNumber();
  session = {
    mode: 'guest',
    token: '',
    user: { name: 'Guest', email: '' },
  };
  state = createEmptyProgress();
  state.currentLesson = getRequestedLessonNumber() || currentLesson;
  persistSession();
}

function openProfileEntry() {
  const currentLesson = getCurrentLessonNumber();
  if (session.mode === 'saved' && session.user) {
    authName.value = session.user.name;
    authEmail.value = session.user.email;
  }
  session = { mode: 'none', token: '', user: null };
  state = createEmptyProgress();
  state.currentLesson = currentLesson;
  authFeedback.textContent = '';
  persistSession();
  renderApp(state.currentLesson);
}

function handleAuthSubmit(event) {
  event.preventDefault();
  authFeedback.textContent = 'Saving your local learner profile…';

  try {
    startSavedSession(authName.value, authEmail.value);
    authFeedback.textContent = '';
    renderApp(getCurrentLessonNumber());
  } catch (error) {
    authFeedback.textContent = error.message || 'Could not create your local learner profile.';
  }
}

function initializeApp() {
  authForm.addEventListener('submit', handleAuthSubmit);
  guestContinueBtn.addEventListener('click', () => {
    authFeedback.textContent = '';
    startGuestSession();
    renderApp(getCurrentLessonNumber());
  });
  signOutBtn.addEventListener('click', openProfileEntry);

  restoreSession();
  renderApp(getCurrentLessonNumber());
}

initializeApp();
