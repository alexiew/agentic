const LESSONS = window.LESSONS_DATA || [];
const STORAGE_KEY = 'agentic-engineering-app-state-v1';

const state = loadState();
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
const profileInput = document.getElementById('profileInput');
const profileStatus = document.getElementById('profileStatus');
const saveProfileBtn = document.getElementById('saveProfileBtn');
const loadProfileBtn = document.getElementById('loadProfileBtn');
const copyProfileLinkBtn = document.getElementById('copyProfileLinkBtn');
const PROFILE_KEY = 'agentic-engineering-sync-profile';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { quizResults: {}, quickCheckResults: {}, locks: {} };
    const parsed = JSON.parse(raw);
    return {
      quizResults: parsed.quizResults || {},
      quickCheckResults: parsed.quickCheckResults || {},
      locks: parsed.locks || {},
    };
  } catch {
    return { quizResults: {}, quickCheckResults: {}, locks: {} };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function normalizeProfile(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function getStoredProfile() {
  const urlProfile = normalizeProfile(new URLSearchParams(window.location.search).get('profile'));
  return urlProfile || normalizeProfile(localStorage.getItem(PROFILE_KEY));
}

function setStoredProfile(profile) {
  const normalized = normalizeProfile(profile);
  if (normalized) localStorage.setItem(PROFILE_KEY, normalized);
  else localStorage.removeItem(PROFILE_KEY);
  return normalized;
}

function currentProfile() {
  return normalizeProfile(profileInput?.value || '');
}

function setProfileStatus(message, tone = 'muted') {
  if (!profileStatus) return;
  profileStatus.className = `small ${tone === 'error' ? 'notice error' : tone === 'success' ? 'notice success' : tone === 'warn' ? 'notice warn' : 'muted'}`;
  profileStatus.textContent = message;
}

async function loadProgressFromServer(profile) {
  const normalized = normalizeProfile(profile);
  if (!normalized) {
    setProfileStatus('Choose a profile key first.', 'warn');
    return false;
  }
  const response = await fetch(`/api/progress?profile=${encodeURIComponent(normalized)}`, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Load failed (${response.status})`);
  const data = await response.json();
  if (data.progress) {
    state.quizResults = data.progress.quizResults || {};
    state.quickCheckResults = data.progress.quickCheckResults || {};
    state.locks = data.progress.locks || {};
    saveState();
    setProfileStatus(`Loaded synced progress for ${normalized}.`, 'success');
  } else {
    setProfileStatus(`No saved progress yet for ${normalized}.`, 'warn');
  }
  return true;
}

async function saveProgressToServer(profile) {
  const normalized = normalizeProfile(profile);
  if (!normalized) {
    setProfileStatus('Choose a profile key first.', 'warn');
    return false;
  }
  const response = await fetch('/api/progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      profile: normalized,
      progress: {
        quizResults: state.quizResults,
        quickCheckResults: state.quickCheckResults,
        locks: state.locks,
      },
    }),
  });
  if (!response.ok) throw new Error(`Save failed (${response.status})`);
  setProfileStatus(`Saved synced progress for ${normalized}.`, 'success');
  return true;
}

async function autoSyncProgress() {
  const profile = currentProfile();
  if (!profile) return;
  try {
    await saveProgressToServer(profile);
  } catch (error) {
    setProfileStatus(`Could not sync automatically: ${error.message}`, 'error');
  }
}

function updateProfileQuery(profile) {
  const params = new URLSearchParams(window.location.search);
  if (profile) params.set('profile', profile);
  else params.delete('profile');
  history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
}

function getCurrentLessonNumber() {
  const params = new URLSearchParams(window.location.search);
  const lesson = Number(params.get('lesson'));
  if (lesson && lesson >= 1 && lesson <= LESSONS.length) return lesson;
  return 1;
}

function setCurrentLessonNumber(number) {
  const params = new URLSearchParams(window.location.search);
  params.set('lesson', String(number));
  history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
}

function isLessonLocked(number) {
  const until = state.locks[number];
  return until && Date.now() < until;
}

function hasPerfectPreviousQuickCheck(number) {
  if (number === 1) return true;
  const previous = state.quickCheckResults[number - 1];
  return !!previous?.submitted && previous.wrongCount === 0;
}

function getLessonStatus(lesson) {
  if (isLessonLocked(lesson.number)) return 'locked';
  if (!hasPerfectPreviousQuickCheck(lesson.number)) return 'locked';
  if (state.quizResults[lesson.number]?.submitted || lesson.number === 1) return 'done';
  return 'ready';
}

function countUnlockedLessons() {
  return LESSONS.filter((lesson) => getLessonStatus(lesson) === 'done').length;
}

function guideForLesson(lesson) {
  const prompts = {
    1: 'Start with what the system must remember. That is the seed crystal for the rest.',
    9: 'Bad module boundaries make every future change feel sticky.',
    10: 'If the contract is fuzzy, your agent will invent one for you. Usually badly.',
    13: 'Survival and order are different questions. Test both.',
    14: 'A failure that leaves no evidence is not a useful failure.',
    19: 'Do not worship the symptom. Hunt the first broken stage.',
    21: 'Shipping means cutting scope harder than your ambition wants.'
  };
  return prompts[lesson.number] || 'Use the quiz gate, then treat the TinyLab like a mechanism: change one thing and watch the consequence.';
}

function renderNav(currentNumber) {
  lessonNav.innerHTML = '';
  LESSONS.forEach((lesson) => {
    const button = document.createElement('button');
    button.className = `lesson-nav-item ${lesson.number === currentNumber ? 'active' : ''}`;
    button.innerHTML = `
      <div>
        <div><strong>${String(lesson.number).padStart(2, '0')}</strong> — ${lesson.title}</div>
        <div class="lesson-nav-meta">Lesson ${lesson.number}</div>
      </div>
      <span class="badge ${getLessonStatus(lesson)}">${getLessonStatus(lesson)}</span>
    `;
    button.addEventListener('click', () => {
      setCurrentLessonNumber(lesson.number);
      renderApp(lesson.number);
    });
    lessonNav.appendChild(button);
  });
}

function renderProgress(currentLesson) {
  const completed = countUnlockedLessons();
  const pct = Math.max(5, Math.round((currentLesson.number / LESSONS.length) * 100));
  progressLabel.textContent = `Lesson ${currentLesson.number} of ${LESSONS.length}`;
  progressPercent.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;
  progressMeta.textContent = `${completed} lesson${completed === 1 ? '' : 's'} completed or unlocked in this browser.`;
}

function renderHero(lesson) {
  heroTitle.textContent = lesson.title;
  heroGuide.textContent = guideForLesson(lesson);
  lessonChip.textContent = `Lesson ${lesson.number}`;
  const status = getLessonStatus(lesson);
  statusChip.textContent = status;
  statusChip.className = `chip chip-muted ${status}`;
}

function renderLockBanner(lesson) {
  if (isLessonLocked(lesson.number)) {
    const until = new Date(state.locks[lesson.number]);
    lockBanner.className = 'card banner error';
    lockBanner.innerHTML = `<strong>Lesson locked.</strong><br />This lesson is locked until ${until.toLocaleString()} because the previous lesson quiz had 2 or more wrong answers.`;
    return;
  }

  if (!hasPerfectPreviousQuickCheck(lesson.number)) {
    lockBanner.className = 'card banner warn';
    lockBanner.innerHTML = '<strong>Lesson not unlocked yet.</strong><br />To move to this lesson, you must complete the previous lesson\'s bottom Quick check with all answers correct.';
    return;
  }

  lockBanner.classList.add('hidden');
  lockBanner.innerHTML = '';
}

function renderQuiz(lesson) {
  const locked = isLessonLocked(lesson.number) || !hasPerfectPreviousQuickCheck(lesson.number);
  const questions = lesson.previousQuiz || [];
  const priorResult = state.quizResults[lesson.number];

  if (!questions.length) {
    quizCard.className = 'card hidden';
    return;
  }

  quizCard.className = 'card';

  const submitted = !!priorResult?.submitted;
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

  quizCard.innerHTML = `
    <h3>Previous lesson quiz</h3>
    <p class="muted">Answer the previous lesson quiz to unlock this lesson.</p>
    ${body}
    ${footer}
  `;

  const submitBtn = document.getElementById('submitPrevQuizBtn');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => submitPrevQuiz(lesson));
  }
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
    alert('Answer all quiz questions before continuing.');
    return;
  }

  state.quizResults[lesson.number] = {
    submitted: true,
    wrongCount,
    answers,
    submittedAt: Date.now(),
  };

  if (wrongCount >= 2 && lesson.number < LESSONS.length) {
    state.locks[lesson.number + 1] = Date.now() + 24 * 60 * 60 * 1000;
  }

  saveState();
  autoSyncProgress();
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
  const reviewed = !!priorResult?.submitted;
  const perfected = !!priorResult?.submitted && priorResult.wrongCount === 0;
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
    footer = `<div class="feedback success"><strong>Perfect.</strong> All answers correct. The next lesson is now eligible to unlock.</div>`;
  } else {
    footer = `<div class="button-row"><button class="primary" id="submitQuickCheckBtn">Check answers</button></div><div id="quickCheckFeedback">`;
    if (reviewed && priorResult.wrongCount > 0) {
      footer += `<div class="feedback error"><strong>${priorResult.wrongCount} wrong.</strong> Answers are shown above. Fix them and check again to unlock the next lesson.</div>`;
    }
    footer += '</div>';
  }

  return sectionCard('Quick check', `${questionsHtml}${footer}`);
}

function renderLessonBody(lesson) {
  const unlocked = lesson.number === 1 || !!state.quizResults[lesson.number]?.submitted;
  lessonBody.className = `lesson-body ${unlocked ? '' : 'lesson-locked'}`;

  const tinyLabEmbed = lesson.tinyLabPath
    ? `<iframe class="tinylab-frame" src="${tinylabSrc(lesson.tinyLabPath)}" title="TinyLab for lesson ${lesson.number}"></iframe>`
    : '<div class="notice warn">No TinyLab linked for this lesson yet.</div>';

  lessonBody.innerHTML = [
    sectionCard('Core idea', lesson.coreIdeaHtml),
    sectionCard('Why it matters', lesson.whyItMattersHtml),
    sectionCard('In practice', lesson.inPracticeHtml),
    sectionCard('TinyLab', `
      <div class="raccoon-callout">
        <div class="raccoon-face">🦝</div>
        <div><strong>Code the Raccoon</strong><p>Try the wrong version first. Seeing the system misbehave is part of the lesson.</p></div>
      </div>
      ${lesson.tinyLabHtml}
      <div class="copy-area">${tinyLabEmbed}</div>
    `),
    sectionCard('Prompt your agent', `
      <pre><code id="prompt-code">${escapeHtml(lesson.promptYourAgent)}</code></pre>
      <div class="copy-row"><button class="success" data-copy="prompt-code">Copy prompt</button></div>
    `),
    sectionCard('Add to your instructions', `
      <div class="raccoon-callout">
        <div class="raccoon-face">🦝</div>
        <div><strong>Code the Raccoon</strong><p>That belongs in your durable instructions. Future-you should not have to rediscover it.</p></div>
      </div>
      <pre><code id="instruction-code">${escapeHtml(lesson.addToInstructions)}</code></pre>
      <div class="copy-row"><button class="success" data-copy="instruction-code">Copy instruction</button></div>
    `),
    renderQuickCheck(lesson),
    sectionCard('Next connection', lesson.nextConnectionHtml),
    `<section class="section-card"><div class="nav-controls"><button ${lesson.number === 1 ? 'disabled' : ''} id="prevLessonBtn">← Previous</button><button ${(lesson.number === LESSONS.length || !hasPerfectPreviousQuickCheck(lesson.number + 1)) ? 'disabled' : ''} id="nextLessonBtn">Next →</button></div></section>`
  ].join('');

  lessonBody.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const target = document.getElementById(button.dataset.copy);
      if (!target) return;
      await navigator.clipboard.writeText(target.textContent);
      button.textContent = 'Copied';
      setTimeout(() => { button.textContent = button.dataset.copy === 'prompt-code' ? 'Copy prompt' : 'Copy instruction'; }, 1200);
    });
  });

  const submitQuickCheckBtn = document.getElementById('submitQuickCheckBtn');
  if (submitQuickCheckBtn) {
    submitQuickCheckBtn.addEventListener('click', () => submitQuickCheck(lesson));
  }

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

  state.quickCheckResults[lesson.number] = {
    submitted: true,
    wrongCount,
    answers,
    submittedAt: Date.now(),
  };
  saveState();
  autoSyncProgress();
  renderApp(lesson.number);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function goToLesson(number) {
  if (number < 1 || number > LESSONS.length) return;
  setCurrentLessonNumber(number);
  renderApp(number);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderApp(number = getCurrentLessonNumber()) {
  const lesson = LESSONS.find((item) => item.number === number) || LESSONS[0];
  if (!lesson) return;
  renderNav(lesson.number);
  renderProgress(lesson);
  renderHero(lesson);
  renderLockBanner(lesson);
  renderQuiz(lesson);
  renderLessonBody(lesson);
}

async function initializeApp() {
  const initialProfile = getStoredProfile();
  if (profileInput) profileInput.value = initialProfile || '';
  if (initialProfile) {
    updateProfileQuery(initialProfile);
    try {
      await loadProgressFromServer(initialProfile);
    } catch (error) {
      setProfileStatus(`Could not load synced progress: ${error.message}`, 'error');
    }
  } else {
    setProfileStatus('Local progress only until you choose a profile key.', 'warn');
  }

  saveProfileBtn?.addEventListener('click', async () => {
    const profile = setStoredProfile(currentProfile());
    if (!profile) {
      setProfileStatus('Choose a profile key first.', 'warn');
      return;
    }
    profileInput.value = profile;
    updateProfileQuery(profile);
    try {
      await saveProgressToServer(profile);
    } catch (error) {
      setProfileStatus(`Could not save synced progress: ${error.message}`, 'error');
    }
  });

  loadProfileBtn?.addEventListener('click', async () => {
    const profile = setStoredProfile(currentProfile());
    if (!profile) {
      setProfileStatus('Choose a profile key first.', 'warn');
      return;
    }
    profileInput.value = profile;
    updateProfileQuery(profile);
    try {
      await loadProgressFromServer(profile);
      renderApp();
    } catch (error) {
      setProfileStatus(`Could not load synced progress: ${error.message}`, 'error');
    }
  });

  copyProfileLinkBtn?.addEventListener('click', async () => {
    const profile = setStoredProfile(currentProfile());
    if (!profile) {
      setProfileStatus('Choose a profile key first.', 'warn');
      return;
    }
    profileInput.value = profile;
    updateProfileQuery(profile);
    const lesson = getCurrentLessonNumber();
    const url = `${window.location.origin}${window.location.pathname}?lesson=${lesson}&profile=${encodeURIComponent(profile)}`;
    await navigator.clipboard.writeText(url);
    setProfileStatus('Sync link copied.', 'success');
  });

  renderApp();
}

initializeApp();
