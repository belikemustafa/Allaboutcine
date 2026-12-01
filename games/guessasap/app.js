(function () {
  'use strict';

  const { CLUE_LABELS, CATEGORIES, DIFFICULTIES, PEOPLE } = window.GUESSASAP_DATA;
  const INDIVIDUAL_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id);

  const TOTAL_CLUES = 10;
  const DEFAULT_CLUE_SEC = 5;
  const DEFAULT_TOTAL_SECONDS = TOTAL_CLUES * DEFAULT_CLUE_SEC; // 50s
  const MIN_TOTAL_SECONDS = 20;
  const MAX_TOTAL_SECONDS = 150;
  const STEP_SECONDS = 10;
  const TIMER_PRESETS = [30, 50, 80, 100];

  const MIN_CLUE_SEC = 1;
  const MAX_CLUE_SEC = 20;
  const CLUE_QUICK_PRESETS = [2, 3, 5, 8, 10];
  const CLUE_PACING_TEMPLATES = {
    equal: { label: 'Equal (5s)', values: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5] },
    ramp: { label: 'Ramp Up', values: [3, 3, 3, 4, 5, 5, 6, 7, 7, 7] },
    blitz: { label: 'Fast Start', values: [2, 2, 2, 3, 4, 5, 6, 8, 8, 10] },
    sprint: { label: 'Sprint (3s)', values: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3] }
  };

  function makeEqualClues(sec = DEFAULT_CLUE_SEC) {
    return Array.from({ length: TOTAL_CLUES }, () => sec);
  }

  // --- STATE ---
  const state = {
    phase: 'start', // 'start' | 'playing' | 'won' | 'lost'
    difficulty: 'all', // 'all' | 'easy' | 'hard'
    selectedCategories: new Set(),
    // Timer settings
    defaultSeconds: DEFAULT_TOTAL_SECONDS,
    sectionTimers: {}, // e.g. { Kannada: 80, History: 30 }
    clueDurations: makeEqualClues(DEFAULT_CLUE_SEC), // per-clue durations in seconds
    customCluesActive: false,
    activeTimerTab: 'sections', // 'sections' | 'clues'
    // Active round timing schedule
    roundDurations: makeEqualClues(DEFAULT_CLUE_SEC),
    roundStarts: Array.from({ length: TOTAL_CLUES }, (_, i) => i * DEFAULT_CLUE_SEC),
    roundEnds: Array.from({ length: TOTAL_CLUES }, (_, i) => (i + 1) * DEFAULT_CLUE_SEC),
    roundTotalSeconds: DEFAULT_TOTAL_SECONDS,
    roundTimerSource: '',
    wasPausedBeforeModal: false,
    deck: [],
    lastPersonName: null,
    currentPerson: null,
    elapsedMs: 0,
    revealedCount: 0,
    paused: false,
    soundEnabled: true,
    theme: 'light',
    score: 0,
    streak: 0,
    bestScore: 0,
    attempts: [],
    lastFrameTs: 0,
    rafId: null,
    endedAtTs: 0
  };

  // --- TIMING HELPERS ---
  function sumArr(arr) {
    return arr.reduce((acc, v) => acc + v, 0);
  }

  function clampTotalSeconds(val) {
    const n = Math.round(Number(val) / STEP_SECONDS) * STEP_SECONDS;
    if (Number.isNaN(n)) return DEFAULT_TOTAL_SECONDS;
    return Math.max(MIN_TOTAL_SECONDS, Math.min(MAX_TOTAL_SECONDS, n));
  }

  function clampClueSec(val) {
    const n = Math.round(Number(val));
    if (Number.isNaN(n)) return DEFAULT_CLUE_SEC;
    return Math.max(MIN_CLUE_SEC, Math.min(MAX_CLUE_SEC, n));
  }

  function formatSec(sec) {
    const rounded = Math.round(sec * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }

  function scaleDurationsToTotal(baseDurations, targetTotal) {
    const baseSum = sumArr(baseDurations) || DEFAULT_TOTAL_SECONDS;
    const scaled = baseDurations.map((d) => Math.max(0.5, Math.round((d * targetTotal / baseSum) * 10) / 10));
    const currentSum = Math.round(sumArr(scaled) * 10) / 10;
    const diff = Math.round((targetTotal - currentSum) * 10) / 10;
    scaled[scaled.length - 1] = Math.max(0.5, Math.round((scaled[scaled.length - 1] + diff) * 10) / 10);
    return scaled;
  }

  function buildScheduleFromDurations(durations) {
    const starts = [];
    const ends = [];
    let cursor = 0;
    for (let i = 0; i < TOTAL_CLUES; i++) {
      const d = durations[i];
      starts.push(Math.round(cursor * 10) / 10);
      cursor += d;
      ends.push(Math.round(cursor * 10) / 10);
    }
    return {
      durations: [...durations],
      starts,
      ends,
      totalSeconds: Math.round(cursor * 10) / 10
    };
  }

  function getBaseTotalSeconds() {
    return state.customCluesActive ? sumArr(state.clueDurations) : state.defaultSeconds;
  }

  function getEffectiveSectionSeconds(sectionId) {
    if (Object.prototype.hasOwnProperty.call(state.sectionTimers, sectionId)) {
      return state.sectionTimers[sectionId];
    }
    return getBaseTotalSeconds();
  }

  function hasCustomTimers() {
    return (
      state.customCluesActive ||
      state.defaultSeconds !== DEFAULT_TOTAL_SECONDS ||
      Object.keys(state.sectionTimers).length > 0
    );
  }

  function isUniformDurations(arr) {
    return arr.every((v) => v === arr[0]);
  }

  function resolveRoundSchedule(person) {
    const personCats = person?.categories || (person?.category ? [person.category] : []);
    const relevantCats =
      state.selectedCategories.size > 0
        ? personCats.filter((c) => state.selectedCategories.has(c))
        : personCats;

    const overridden = relevantCats.filter((c) =>
      Object.prototype.hasOwnProperty.call(state.sectionTimers, c)
    );

    let source = '';
    let durations;

    if (overridden.length > 0) {
      let chosen = overridden[0];
      if (person?.category && overridden.includes(person.category)) {
        chosen = person.category;
      } else {
        chosen = overridden.reduce((best, cur) =>
          state.sectionTimers[cur] > state.sectionTimers[best] ? cur : best
        );
      }
      source = chosen;
      const targetSec = state.sectionTimers[chosen];
      durations = state.customCluesActive
        ? scaleDurationsToTotal(state.clueDurations, targetSec)
        : makeEqualClues(targetSec / TOTAL_CLUES);
    } else if (state.customCluesActive) {
      durations = [...state.clueDurations];
    } else {
      durations = makeEqualClues(state.defaultSeconds / TOTAL_CLUES);
    }

    return {
      ...buildScheduleFromDurations(durations),
      source
    };
  }

  function getRoundTotalMs() {
    return state.roundTotalSeconds * 1000;
  }

  // --- STORAGE & THEME ---
  function loadPreferences() {
    try {
      const savedBest = parseInt(localStorage.getItem('guessasap_best') || '0', 10);
      if (!Number.isNaN(savedBest) && savedBest > 0) state.bestScore = savedBest;

      const savedSound = localStorage.getItem('guessasap_sound');
      if (savedSound === 'off') state.soundEnabled = false;

      const savedDiff = localStorage.getItem('guessasap_difficulty');
      if (savedDiff === 'all' || savedDiff === 'easy' || savedDiff === 'hard') {
        state.difficulty = savedDiff;
      }

      const savedCats = JSON.parse(localStorage.getItem('guessasap_sections') || '[]');
      if (Array.isArray(savedCats)) {
        savedCats.forEach((c) => {
          if (INDIVIDUAL_CATEGORIES.includes(c)) state.selectedCategories.add(c);
        });
        if (state.selectedCategories.size === INDIVIDUAL_CATEGORIES.length) {
          state.selectedCategories.clear();
        }
      }

      const savedTimers = JSON.parse(localStorage.getItem('guessasap_timers_v1') || 'null');
      if (savedTimers && typeof savedTimers === 'object') {
        if (typeof savedTimers.defaultSeconds === 'number') {
          state.defaultSeconds = clampTotalSeconds(savedTimers.defaultSeconds);
        }
        if (Array.isArray(savedTimers.clueDurations) && savedTimers.clueDurations.length === TOTAL_CLUES) {
          state.clueDurations = savedTimers.clueDurations.map(clampClueSec);
          state.customCluesActive = Boolean(savedTimers.customCluesActive);
        }
        if (savedTimers.sectionTimers && typeof savedTimers.sectionTimers === 'object') {
          Object.entries(savedTimers.sectionTimers).forEach(([catId, secs]) => {
            if (INDIVIDUAL_CATEGORIES.includes(catId) && typeof secs === 'number') {
              const clamped = clampTotalSeconds(secs);
              if (clamped !== getBaseTotalSeconds()) {
                state.sectionTimers[catId] = clamped;
              }
            }
          });
        }
      }

      const savedTheme = localStorage.getItem('guessasap_theme');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        state.theme = savedTheme;
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        state.theme = 'dark';
      }
    } catch (_) {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        state.theme = 'dark';
      }
    }
    applyTheme();
  }

  function saveSelectedSections() {
    try {
      localStorage.setItem('guessasap_sections', JSON.stringify([...state.selectedCategories]));
    } catch (_) {}
  }

  function saveDifficulty() {
    try {
      localStorage.setItem('guessasap_difficulty', state.difficulty);
    } catch (_) {}
  }

  function saveTimers() {
    try {
      localStorage.setItem(
        'guessasap_timers_v1',
        JSON.stringify({
          defaultSeconds: state.defaultSeconds,
          sectionTimers: state.sectionTimers,
          clueDurations: state.clueDurations,
          customCluesActive: state.customCluesActive
        })
      );
    } catch (_) {}
  }

  function saveBestScore() {
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      try {
        localStorage.setItem('guessasap_best', String(state.bestScore));
      } catch (_) {}
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    els.themeSunIcon.classList.toggle('hidden', state.theme !== 'dark');
    els.themeMoonIcon.classList.toggle('hidden', state.theme === 'dark');
  }

  // --- SUBTLE WEB AUDIO ---
  let audioCtx = null;

  function getAudioContext() {
    if (!state.soundEnabled) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, duration, type = 'sine', gainVal = 0.04, delay = 0) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfxUnlock() {
    playTone(587.33, 0.12, 'sine', 0.032);
  }

  function sfxWin() {
    playTone(523.25, 0.16, 'sine', 0.045, 0);
    playTone(659.25, 0.16, 'sine', 0.045, 0.08);
    playTone(783.99, 0.28, 'sine', 0.05, 0.16);
  }

  function sfxWrong() {
    playTone(210, 0.12, 'triangle', 0.035);
  }

  function sfxTimeout() {
    playTone(330, 0.18, 'sine', 0.038, 0);
    playTone(261.63, 0.28, 'sine', 0.038, 0.14);
  }

  // --- FUZZY MATCHING ---
  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = new Array(n + 1);
    for (let j = 0; j <= n; j++) dp[j] = j;
    for (let i = 1; i <= m; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const temp = dp[j];
        if (a[i - 1] === b[j - 1]) {
          dp[j] = prev;
        } else {
          dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
        }
        prev = temp;
      }
    }
    return dp[n];
  }

  function evaluateGuess(rawInput, person) {
    const guess = normalize(rawInput);
    if (!guess) return 'empty';

    const targets = [normalize(person.name), ...(person.aliases || []).map(normalize)];

    for (const t of targets) {
      if (guess === t) return 'correct';
    }

    let minDist = Infinity;
    for (const t of targets) {
      const dist = levenshtein(guess, t);
      if (dist < minDist) minDist = dist;
      const maxAllowed = t.length >= 9 ? 2 : t.length >= 5 ? 1 : 0;
      if (dist <= maxAllowed && Math.abs(guess.length - t.length) <= maxAllowed) {
        return 'correct';
      }
    }

    const nameParts = normalize(person.name).split(' ');
    if (nameParts.length > 1 && nameParts.some((p) => p.length >= 4 && guess === p)) {
      return 'close';
    }

    if (minDist <= 3 && guess.length >= 4) {
      return 'close';
    }

    return 'wrong';
  }

  // --- DIFFICULTY + MULTI-SELECT POOL & SHUFFLE BAG ---
  function personInCategory(person, catId) {
    if (catId === 'all') return true;
    const cats = person.categories || [person.category];
    return cats.includes(catId);
  }

  function matchesDifficulty(person, diffId = state.difficulty) {
    if (diffId === 'all') return true;
    return person.difficulty === diffId;
  }

  function getSectionFilteredPool() {
    if (state.selectedCategories.size === 0) return PEOPLE;
    return PEOPLE.filter((p) => {
      const cats = p.categories || [p.category];
      return cats.some((c) => state.selectedCategories.has(c));
    });
  }

  function getFilteredPool() {
    return getSectionFilteredPool().filter((p) => matchesDifficulty(p, state.difficulty));
  }

  function getSelectionLabel() {
    if (state.selectedCategories.size === 0) return 'All Sections';
    const names = CATEGORIES.filter((c) => state.selectedCategories.has(c.id)).map((c) => c.label);
    if (names.length <= 2) return names.join(' + ');
    return `${names.slice(0, 2).join(', ')} +${names.length - 2}`;
  }

  function setDifficulty(diffId) {
    if (diffId !== 'all' && diffId !== 'easy' && diffId !== 'hard') return;
    if (state.difficulty === diffId) return;
    state.difficulty = diffId;
    state.deck = [];
    saveDifficulty();
    renderDifficultyPills();
    renderCategoryPills();
    updatePoolIndicator();
  }

  function toggleCategory(catId) {
    if (catId === 'all') {
      state.selectedCategories.clear();
    } else {
      if (state.selectedCategories.has(catId)) {
        state.selectedCategories.delete(catId);
      } else {
        state.selectedCategories.add(catId);
      }
      if (state.selectedCategories.size === INDIVIDUAL_CATEGORIES.length) {
        state.selectedCategories.clear();
      }
    }
    state.deck = [];
    saveSelectedSections();
    renderDifficultyPills();
    renderCategoryPills();
    updatePoolIndicator();
    updateTimerIndicators();
  }

  function refillDeck() {
    const pool = [...getFilteredPool()];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    if (pool.length > 1 && pool[pool.length - 1].name === state.lastPersonName) {
      [pool[0], pool[pool.length - 1]] = [pool[pool.length - 1], pool[0]];
    }
    state.deck = pool;
  }

  function drawRandomPerson() {
    if (state.deck.length === 0) refillDeck();
    const next = state.deck.pop();
    state.lastPersonName = next.name;
    return next;
  }

  // --- DOM REFERENCES ---
  const els = {
    homeBtn: document.getElementById('home-btn'),
    statScore: document.getElementById('stat-score'),
    statStreak: document.getElementById('stat-streak'),
    statBest: document.getElementById('stat-best'),
    pauseBtn: document.getElementById('pause-btn'),
    pauseIcon: document.getElementById('pause-icon'),
    pauseLabel: document.getElementById('pause-label'),
    timersBtn: document.getElementById('timers-btn'),
    timersDot: document.getElementById('timers-dot'),
    soundBtn: document.getElementById('sound-btn'),
    soundOnIcon: document.getElementById('sound-on-icon'),
    soundOffIcon: document.getElementById('sound-off-icon'),
    themeBtn: document.getElementById('theme-btn'),
    themeSunIcon: document.getElementById('theme-sun-icon'),
    themeMoonIcon: document.getElementById('theme-moon-icon'),

    startView: document.getElementById('start-view'),
    gameView: document.getElementById('game-view'),
    heroEyebrow: document.getElementById('hero-eyebrow'),
    previewTitle: document.getElementById('preview-title'),
    previewIncrement: document.getElementById('preview-increment'),
    previewBars: document.getElementById('preview-bars'),
    previewMid: document.getElementById('preview-mid'),
    previewEnd: document.getElementById('preview-end'),
    difficultyPills: document.getElementById('difficulty-pills'),
    difficultyHint: document.getElementById('difficulty-hint'),
    inlineDifficultyPills: document.getElementById('inline-difficulty-pills'),
    categoryPills: document.getElementById('category-pills'),
    inlineCategoryPills: document.getElementById('inline-category-pills'),
    selectedSummary: document.getElementById('selected-summary'),
    openTimersInlineBtn: document.getElementById('open-timers-inline-btn'),
    inlineTimersLabel: document.getElementById('inline-timers-label'),
    openTimersResultBtn: document.getElementById('open-timers-result-btn'),
    startGameBtn: document.getElementById('start-game-btn'),
    startBtnLabel: document.getElementById('start-btn-label'),

    clueCounterBadge: document.getElementById('clue-counter-badge'),
    activeClueName: document.getElementById('active-clue-name'),
    roundTimerBadge: document.getElementById('round-timer-badge'),
    segmentCountdown: document.getElementById('segment-countdown'),
    totalClock: document.getElementById('total-clock'),
    mobilePauseBtn: document.getElementById('mobile-pause-btn'),
    timelineSegments: document.getElementById('timeline-segments'),
    timelinePlayhead: document.getElementById('timeline-playhead'),
    timelineRuler: document.getElementById('timeline-ruler'),
    latestSpotlight: document.getElementById('latest-spotlight'),
    spotlightTag: document.getElementById('spotlight-tag'),
    spotlightValue: document.getElementById('spotlight-value'),
    pausedBanner: document.getElementById('paused-banner'),
    resumeInlineBtn: document.getElementById('resume-inline-btn'),

    resultCard: document.getElementById('result-card'),
    resultStatusLabel: document.getElementById('result-status-label'),
    resultCategoryLabel: document.getElementById('result-category-label'),
    resultTimeLabel: document.getElementById('result-time-label'),
    resultName: document.getElementById('result-name'),
    resultSummary: document.getElementById('result-summary'),
    resultPoints: document.getElementById('result-points'),
    resultPointsSub: document.getElementById('result-points-sub'),
    nextRoundBtn: document.getElementById('next-round-btn'),

    dossierSection: document.querySelector('.dossier-section'),
    dossierHeading: document.getElementById('dossier-heading'),
    poolIndicator: document.getElementById('pool-indicator'),
    cluesGrid: document.getElementById('clues-grid'),

    guessDock: document.getElementById('guess-dock'),
    guessForm: document.getElementById('guess-form'),
    guessInput: document.getElementById('guess-input'),
    clearInputBtn: document.getElementById('clear-input-btn'),
    guessSubmitBtn: document.getElementById('guess-submit-btn'),
    feedbackMessage: document.getElementById('feedback-message'),
    skipClueBtn: document.getElementById('skip-clue-btn'),
    giveUpBtn: document.getElementById('give-up-btn'),
    attemptsRow: document.getElementById('attempts-row'),
    attemptsList: document.getElementById('attempts-list'),
    resultFooter: document.getElementById('result-footer'),

    timersModal: document.getElementById('timers-modal'),
    timersList: document.getElementById('timers-list'),
    tabSections: document.getElementById('tab-sections'),
    tabClues: document.getElementById('tab-clues'),
    closeTimersBtn: document.getElementById('close-timers-btn'),
    resetTimersBtn: document.getElementById('reset-timers-btn'),
    doneTimersBtn: document.getElementById('done-timers-btn')
  };

  // --- TIME LIMITS MODAL (BY SECTION + BY CLUE) ---
  function isTimersModalOpen() {
    return !els.timersModal.classList.contains('hidden');
  }

  function openTimersModal(initialTab = null) {
    if (initialTab === 'sections' || initialTab === 'clues') {
      state.activeTimerTab = initialTab;
    }
    if (state.phase === 'playing' && !state.paused) {
      state.wasPausedBeforeModal = false;
      togglePause();
    } else {
      state.wasPausedBeforeModal = true;
    }
    renderTimersModal();
    els.timersModal.classList.remove('hidden');
  }

  function closeTimersModal() {
    els.timersModal.classList.add('hidden');
    if (state.phase === 'playing' && state.paused && !state.wasPausedBeforeModal) {
      togglePause();
    }
  }

  function switchTimerTab(tab) {
    state.activeTimerTab = tab;
    renderTimersModal();
  }

  function setDefaultTimer(newSec) {
    state.defaultSeconds = clampTotalSeconds(newSec);
    // Applying a global Default total sets equal pacing unless custom clue pacing is active;
    // if custom clue pacing is active, scale it cleanly to the new default total!
    if (state.customCluesActive) {
      const scaled = scaleDurationsToTotal(state.clueDurations, state.defaultSeconds).map(clampClueSec);
      state.clueDurations = scaled;
    } else {
      state.clueDurations = makeEqualClues(state.defaultSeconds / TOTAL_CLUES);
    }
    Object.keys(state.sectionTimers).forEach((catId) => {
      if (state.sectionTimers[catId] === getBaseTotalSeconds()) {
        delete state.sectionTimers[catId];
      }
    });
    saveTimers();
    renderTimersModal();
    renderCategoryPills();
    updateTimerIndicators();
  }

  function setSectionTimer(catId, newSec) {
    const clamped = clampTotalSeconds(newSec);
    if (clamped === getBaseTotalSeconds()) {
      delete state.sectionTimers[catId];
    } else {
      state.sectionTimers[catId] = clamped;
    }
    saveTimers();
    renderTimersModal();
    renderCategoryPills();
    updateTimerIndicators();
  }

  function setClueDuration(index, newSec) {
    const clamped = clampClueSec(newSec);
    state.clueDurations[index] = clamped;
    const isDefaultEqual = state.clueDurations.every((v) => v === DEFAULT_CLUE_SEC);
    state.customCluesActive = !isDefaultEqual;
    if (isDefaultEqual) {
      state.defaultSeconds = DEFAULT_TOTAL_SECONDS;
    }
    saveTimers();
    renderTimersModal();
    renderCategoryPills();
    updateTimerIndicators();
  }

  function applyClueTemplate(templateKey) {
    const tpl = CLUE_PACING_TEMPLATES[templateKey];
    if (!tpl) return;
    state.clueDurations = [...tpl.values];
    const isDefaultEqual = state.clueDurations.every((v) => v === DEFAULT_CLUE_SEC);
    state.customCluesActive = !isDefaultEqual;
    if (isDefaultEqual) {
      state.defaultSeconds = DEFAULT_TOTAL_SECONDS;
    }
    saveTimers();
    renderTimersModal();
    renderCategoryPills();
    updateTimerIndicators();
  }

  function resetAllTimers() {
    state.defaultSeconds = DEFAULT_TOTAL_SECONDS;
    state.sectionTimers = {};
    state.clueDurations = makeEqualClues(DEFAULT_CLUE_SEC);
    state.customCluesActive = false;
    saveTimers();
    renderTimersModal();
    renderCategoryPills();
    updateTimerIndicators();
  }

  function renderTimersModal() {
    const isSections = state.activeTimerTab === 'sections';
    els.tabSections.classList.toggle('active', isSections);
    els.tabSections.setAttribute('aria-selected', String(isSections));
    els.tabClues.classList.toggle('active', !isSections);
    els.tabClues.setAttribute('aria-selected', String(!isSections));

    if (isSections) {
      renderSectionTimersTab();
    } else {
      renderClueTimersTab();
    }
  }

  function renderSectionTimersTab() {
    const rows = [];
    const baseTotal = getBaseTotalSeconds();
    const defPerClue = baseTotal / TOTAL_CLUES;
    const defIsCustom = state.defaultSeconds !== DEFAULT_TOTAL_SECONDS || state.customCluesActive;
    const readoutDetail = state.customCluesActive && !isUniformDurations(state.clueDurations)
      ? `${baseTotal}s · custom clue pacing`
      : `${baseTotal}s · ${formatSec(defPerClue)}s / clue`;

    rows.push(`
      <div class="timer-row is-default-row ${defIsCustom ? 'is-custom' : ''}">
        <div class="timer-row-top">
          <div class="timer-row-name-wrap">
            <span class="timer-row-name">Default (All Sections)</span>
            <span class="timer-row-badge">${defIsCustom ? 'Custom' : 'Standard'}</span>
          </div>
          <span class="timer-row-readout">${readoutDetail}</span>
        </div>
        <div class="timer-row-controls">
          <div class="timer-presets">
            ${TIMER_PRESETS.map(
              (p) => `<button type="button" class="timer-preset-btn ${baseTotal === p ? 'active' : ''}" data-timer-target="default" data-timer-set="${p}">${p}s</button>`
            ).join('')}
          </div>
          <div class="timer-stepper">
            <button type="button" class="stepper-btn" data-timer-target="default" data-timer-delta="-${STEP_SECONDS}" ${baseTotal <= MIN_TOTAL_SECONDS ? 'disabled' : ''} aria-label="Decrease default time">−</button>
            <button type="button" class="stepper-btn" data-timer-target="default" data-timer-delta="${STEP_SECONDS}" ${baseTotal >= MAX_TOTAL_SECONDS ? 'disabled' : ''} aria-label="Increase default time">+</button>
          </div>
        </div>
      </div>
    `);

    CATEGORIES.filter((c) => c.id !== 'all').forEach((cat) => {
      const hasOverride = Object.prototype.hasOwnProperty.call(state.sectionTimers, cat.id);
      const sec = getEffectiveSectionSeconds(cat.id);
      const perClue = sec / TOTAL_CLUES;
      const perText = state.customCluesActive && !isUniformDurations(state.clueDurations)
        ? `${sec}s · scaled clues`
        : `${sec}s · ${formatSec(perClue)}s / clue`;

      rows.push(`
        <div class="timer-row ${hasOverride ? 'is-custom' : ''}">
          <div class="timer-row-top">
            <div class="timer-row-name-wrap">
              <span class="timer-row-name">${cat.label}</span>
              <span class="timer-row-badge">${hasOverride ? 'Custom' : 'Default'}</span>
            </div>
            <span class="timer-row-readout">${perText}</span>
          </div>
          <div class="timer-row-controls">
            <div class="timer-presets">
              ${TIMER_PRESETS.map(
                (p) => `<button type="button" class="timer-preset-btn ${hasOverride && sec === p ? 'active' : ''}" data-timer-target="${cat.id}" data-timer-set="${p}">${p}s</button>`
              ).join('')}
              ${
                hasOverride
                  ? `<button type="button" class="timer-reset-link" data-timer-reset="${cat.id}">Use default</button>`
                  : ''
              }
            </div>
            <div class="timer-stepper">
              <button type="button" class="stepper-btn" data-timer-target="${cat.id}" data-timer-delta="-${STEP_SECONDS}" ${sec <= MIN_TOTAL_SECONDS ? 'disabled' : ''} aria-label="Decrease ${cat.label} time">−</button>
              <button type="button" class="stepper-btn" data-timer-target="${cat.id}" data-timer-delta="${STEP_SECONDS}" ${sec >= MAX_TOTAL_SECONDS ? 'disabled' : ''} aria-label="Increase ${cat.label} time">+</button>
            </div>
          </div>
        </div>
      `);
    });

    els.timersList.innerHTML = rows.join('');
  }

  function renderClueTimersTab() {
    const activeDurations = state.customCluesActive
      ? state.clueDurations
      : makeEqualClues(state.defaultSeconds / TOTAL_CLUES);
    const totalSec = sumArr(activeDurations);

    const rows = [];

    // Summary & 1-tap pacing templates
    rows.push(`
      <div class="clue-pacing-summary">
        <div class="clue-pacing-top">
          <span class="timer-row-name">Clue Pacing Schedule</span>
          <span class="clue-pacing-total">Total: ${formatSec(totalSec)}s</span>
        </div>
        <div class="timer-presets">
          ${Object.entries(CLUE_PACING_TEMPLATES)
            .map(([key, tpl]) => {
              const matches = tpl.values.every((v, idx) => Math.round(activeDurations[idx]) === v);
              return `<button type="button" class="timer-preset-btn ${matches ? 'active' : ''}" data-clue-template="${key}">${tpl.label}</button>`;
            })
            .join('')}
        </div>
        <span class="clue-pacing-note">Each clue can be set from ${MIN_CLUE_SEC}s to ${MAX_CLUE_SEC}s. Section total overrides scale these proportions automatically.</span>
      </div>
    `);

    // Individual Clue 1..10 rows
    let cumulativeStart = 0;
    for (let i = 0; i < TOTAL_CLUES; i++) {
      const dur = clampClueSec(activeDurations[i]);
      const startLabel = formatSec(cumulativeStart);
      const endLabel = formatSec(cumulativeStart + dur);
      cumulativeStart += dur;
      const isModified = state.customCluesActive && dur !== DEFAULT_CLUE_SEC;

      rows.push(`
        <div class="timer-row ${isModified ? 'is-custom' : ''}">
          <div class="timer-row-top">
            <div class="timer-row-name-wrap">
              <span class="clue-timer-num">${String(i + 1).padStart(2, '0')}</span>
              <span class="timer-row-name">${CLUE_LABELS[i]}</span>
            </div>
            <span class="timer-row-readout">${dur}s (${startLabel}s–${endLabel}s)</span>
          </div>
          <div class="timer-row-controls">
            <div class="timer-presets">
              ${CLUE_QUICK_PRESETS.map(
                (p) => `<button type="button" class="timer-preset-btn ${dur === p ? 'active' : ''}" data-clue-idx="${i}" data-clue-set="${p}">${p}s</button>`
              ).join('')}
            </div>
            <div class="timer-stepper">
              <button type="button" class="stepper-btn" data-clue-idx="${i}" data-clue-delta="-1" ${dur <= MIN_CLUE_SEC ? 'disabled' : ''} aria-label="Decrease ${CLUE_LABELS[i]} time">−</button>
              <button type="button" class="stepper-btn" data-clue-idx="${i}" data-clue-delta="1" ${dur >= MAX_CLUE_SEC ? 'disabled' : ''} aria-label="Increase ${CLUE_LABELS[i]} time">+</button>
            </div>
          </div>
        </div>
      `);
    }

    els.timersList.innerHTML = rows.join('');
  }

  function updateTimerIndicators() {
    const customSectionCount = Object.keys(state.sectionTimers).length;
    const anyCustom = hasCustomTimers();

    els.timersDot.classList.toggle('hidden', !anyCustom);
    els.openTimersInlineBtn.classList.toggle('has-custom', anyCustom);

    const statusBits = [];
    if (state.customCluesActive) {
      const clueSum = sumArr(state.clueDurations);
      statusBits.push(
        isUniformDurations(state.clueDurations)
          ? `Clues: ${state.clueDurations[0]}s each`
          : `Custom clue pacing (${clueSum}s)`
      );
    } else if (state.defaultSeconds !== DEFAULT_TOTAL_SECONDS) {
      statusBits.push(`Default: ${state.defaultSeconds}s`);
    }
    if (customSectionCount > 0) {
      const secParts = Object.entries(state.sectionTimers)
        .slice(0, 2)
        .map(([k, v]) => `${k}: ${v}s`);
      const extra = customSectionCount > 2 ? ` +${customSectionCount - 2}` : '';
      statusBits.push(`${secParts.join(' · ')}${extra}`);
    }

    els.inlineTimersLabel.textContent = statusBits.length
      ? `Timers — ${statusBits.join(' · ')}`
      : 'Customize timers by section or per clue (Default: 50s)';

    // Update Start Screen preview card & proportional preview bar
    let previewDurations = state.customCluesActive
      ? [...state.clueDurations]
      : makeEqualClues(state.defaultSeconds / TOTAL_CLUES);
    let previewLabelSuffix = '';

    if (state.selectedCategories.size === 1) {
      const onlyCat = [...state.selectedCategories][0];
      if (Object.prototype.hasOwnProperty.call(state.sectionTimers, onlyCat)) {
        const target = state.sectionTimers[onlyCat];
        previewDurations = state.customCluesActive
          ? scaleDurationsToTotal(state.clueDurations, target)
          : makeEqualClues(target / TOTAL_CLUES);
        previewLabelSuffix = ` (${onlyCat})`;
      }
    }

    const previewSched = buildScheduleFromDurations(previewDurations);
    const uniform = isUniformDurations(previewSched.durations);

    els.previewBars.style.gridTemplateColumns = previewSched.durations.map((d) => `${d}fr`).join(' ');
    els.heroEyebrow.textContent = uniform
      ? `10 Clues · ${formatSec(previewSched.durations[0])} Seconds Each · ${formatSec(previewSched.totalSeconds)} Seconds Total`
      : `10 Clues · Custom Clue Pacing · ${formatSec(previewSched.totalSeconds)} Seconds Total`;
    els.previewTitle.textContent = `${formatSec(previewSched.totalSeconds)}-second timeline${previewLabelSuffix}`;
    els.previewIncrement.textContent = uniform
      ? `10 × ${formatSec(previewSched.durations[0])}s increments`
      : `${formatSec(Math.min(...previewSched.durations))}s–${formatSec(Math.max(...previewSched.durations))}s per clue`;
    els.previewMid.textContent = `${formatSec(previewSched.starts[3])}s · Profession`;
    els.previewEnd.textContent = `${formatSec(previewSched.totalSeconds)}s · Finish`;
  }

  // --- BUILD PROPORTIONAL TIMELINE DOM ---
  const segmentFillEls = [];
  const segmentWrapEls = [];

  function buildTimelineDOM() {
    const totalSec = state.roundTotalSeconds;
    const durations = state.roundDurations;
    const starts = state.roundStarts;
    const ends = state.roundEnds;

    const colTemplate = durations.map((d) => `${d}fr`).join(' ');
    els.timelineSegments.style.gridTemplateColumns = colTemplate;
    els.timelineRuler.style.gridTemplateColumns = colTemplate;

    els.timelineSegments.setAttribute('aria-valuemax', String(totalSec));
    els.timelineSegments.setAttribute('aria-label', `${formatSec(totalSec)}-second game timer`);
    els.timelineSegments.innerHTML = '';
    els.timelineRuler.innerHTML = '';
    segmentFillEls.length = 0;
    segmentWrapEls.length = 0;

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const segDur = durations[i];
      const segStart = starts[i];
      const segEnd = ends[i];

      const seg = document.createElement('div');
      seg.className = 'timeline-seg';
      seg.title = `Clue ${i + 1}: ${CLUE_LABELS[i]} (${formatSec(segDur)}s · ${formatSec(segStart)}s–${formatSec(segEnd)}s)`;

      // Clean sub-ticks inside each segment
      const tickDivisions = segDur <= 8 ? Math.max(1, Math.round(segDur)) : 5;
      for (let tick = 1; tick < tickDivisions; tick++) {
        const tMark = document.createElement('span');
        tMark.className = 'timeline-seg-tick';
        tMark.style.left = `${(tick / tickDivisions) * 100}%`;
        seg.appendChild(tMark);
      }

      const fill = document.createElement('div');
      fill.className = 'timeline-seg-fill';
      seg.appendChild(fill);

      els.timelineSegments.appendChild(seg);
      segmentWrapEls.push(seg);
      segmentFillEls.push(fill);

      const rCell = document.createElement('div');
      rCell.className = 'ruler-cell';

      const leftLabel = document.createElement('span');
      leftLabel.textContent = `${formatSec(segStart)}s`;
      if (i % 2 !== 0) leftLabel.className = 'ruler-hide-mobile';
      rCell.appendChild(leftLabel);

      if (i === TOTAL_CLUES - 1) {
        const endLabel = document.createElement('span');
        endLabel.textContent = `${formatSec(totalSec)}s`;
        rCell.appendChild(endLabel);
      }
      els.timelineRuler.appendChild(rCell);
    }
  }

  // --- DIFFICULTY SWITCH & MULTI-SELECT CATEGORY PILLS ---
  function renderDifficultyPills() {
    const sectionPool = getSectionFilteredPool();
    const activeObj = DIFFICULTIES.find((d) => d.id === state.difficulty) || DIFFICULTIES[0];
    els.difficultyHint.textContent = `${activeObj.label} · ${activeObj.hint}`;

    els.difficultyPills.innerHTML = '';
    DIFFICULTIES.forEach((d) => {
      const count = sectionPool.filter((p) => matchesDifficulty(p, d.id)).length;
      const isSelected = state.difficulty === d.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.diff = d.id;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.className = `diff-btn ${isSelected ? 'selected' : ''}`;
      btn.innerHTML = `<span class="diff-btn-label">${d.label}</span><span class="diff-btn-sub">${count}</span>`;
      btn.addEventListener('click', () => setDifficulty(d.id));
      els.difficultyPills.appendChild(btn);
    });

    els.inlineDifficultyPills.innerHTML = '';
    DIFFICULTIES.forEach((d) => {
      const isSelected = state.difficulty === d.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.className = `pill compact ${isSelected ? 'selected' : ''}`;
      btn.textContent = d.id === 'all' ? 'All Modes' : d.label;
      btn.addEventListener('click', () => setDifficulty(d.id));
      els.inlineDifficultyPills.appendChild(btn);
    });
  }

  function renderCategoryPills() {
    const isAllSelected = state.selectedCategories.size === 0;

    const renderInto = (container, compact) => {
      container.innerHTML = '';
      CATEGORIES.forEach((cat) => {
        const count =
          cat.id === 'all'
            ? PEOPLE.filter((p) => matchesDifficulty(p, state.difficulty)).length
            : PEOPLE.filter((p) => personInCategory(p, cat.id) && matchesDifficulty(p, state.difficulty)).length;

        const isSelected =
          cat.id === 'all' ? isAllSelected : state.selectedCategories.has(cat.id);

        const customSec =
          cat.id !== 'all' && Object.prototype.hasOwnProperty.call(state.sectionTimers, cat.id)
            ? state.sectionTimers[cat.id]
            : null;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(isSelected));
        btn.className = [
          'pill',
          compact ? 'compact' : '',
          isSelected ? 'selected' : ''
        ]
          .filter(Boolean)
          .join(' ');

        const check = isSelected && cat.id !== 'all' ? '✓ ' : '';
        const timerBadge = customSec ? `<span class="pill-timer-tag">${customSec}s</span>` : '';

        btn.innerHTML = compact
          ? `<span>${check}${cat.label}</span>${timerBadge}`
          : `<span>${check}${cat.label}</span><span class="pill-count">${count}</span>${timerBadge}`;

        btn.addEventListener('click', () => toggleCategory(cat.id));
        container.appendChild(btn);
      });
    };

    renderInto(els.categoryPills, false);
    renderInto(els.inlineCategoryPills, true);
  }

  function updatePoolIndicator() {
    const count = getFilteredPool().length;
    const label = getSelectionLabel();
    const diffTag =
      state.difficulty === 'easy'
        ? 'Easy · '
        : state.difficulty === 'hard'
        ? 'Hard · '
        : '';
    els.poolIndicator.textContent = `${diffTag}${label} · ${count} entries`;
    els.selectedSummary.textContent = `${diffTag}${label} · ${count} entries`;
    els.startBtnLabel.textContent =
      count > 0 ? `Start Round · ${count} entries` : 'No matches — pick another section';
    els.startGameBtn.disabled = count === 0;
  }

  function getClueLabel(person, index) {
    if (person && Array.isArray(person.clueLabels) && person.clueLabels[index]) {
      return person.clueLabels[index];
    }
    return CLUE_LABELS[index] || `Clue ${index + 1}`;
  }

  function updateHeaderStats() {
    els.statScore.textContent = state.score.toLocaleString();
    els.statStreak.textContent = String(state.streak);
    els.statBest.textContent = state.bestScore.toLocaleString();
  }

  function updateSoundButton() {
    els.soundOnIcon.classList.toggle('hidden', !state.soundEnabled);
    els.soundOffIcon.classList.toggle('hidden', state.soundEnabled);
  }

  function updatePauseButton() {
    const show = state.phase === 'playing';
    els.pauseBtn.classList.toggle('hidden', !show);
    els.pausedBanner.classList.toggle('hidden', !(show && state.paused));

    const svgMarkup = state.paused
      ? '<polygon points="6 4 20 12 6 20 6 4"></polygon>'
      : '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>';

    els.pauseIcon.innerHTML = svgMarkup;
    els.pauseLabel.textContent = state.paused ? 'Resume' : 'Pause';

    const mobileSvg = els.mobilePauseBtn?.querySelector('svg');
    if (mobileSvg) mobileSvg.innerHTML = svgMarkup;
  }

  // --- CLUE CARDS & LATEST SPOTLIGHT ---
  const clueCardEls = [];

  function buildClueSlots() {
    els.cluesGrid.innerHTML = '';
    clueCardEls.length = 0;

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const card = document.createElement('div');
      card.className = 'clue-card is-locked';
      // Newest unlocked clue appears at the top on mobile screens while staying 01 -> 10 on desktop
      card.style.setProperty('--mobile-order', String(-(i + 1)));

      const top = document.createElement('div');
      top.className = 'clue-card-top';

      const title = document.createElement('div');
      title.className = 'clue-card-title';

      const num = document.createElement('span');
      num.className = 'clue-num tabular';
      num.textContent = String(i + 1).padStart(2, '0');

      const label = document.createElement('span');
      label.className = 'clue-label';
      label.textContent = CLUE_LABELS[i];

      title.appendChild(num);
      title.appendChild(label);

      const meta = document.createElement('span');
      meta.className = 'clue-time tabular';
      meta.textContent = `${formatSec(state.roundStarts[i])}s`;

      top.appendChild(title);
      top.appendChild(meta);

      const val = document.createElement('div');
      val.className = 'clue-value';
      val.textContent = '—';

      card.appendChild(top);
      card.appendChild(val);
      els.cluesGrid.appendChild(card);

      clueCardEls.push({ card, label, meta, val });
    }
  }

  function updateSpotlight(animate = false) {
    const person = state.currentPerson;
    const isPlaying = state.phase === 'playing';
    els.latestSpotlight.classList.toggle('hidden', !isPlaying || state.paused || !person);
    if (!isPlaying || state.paused || !person) return;

    const idx = Math.max(0, state.revealedCount - 1);
    const dur = state.roundDurations[idx];
    els.spotlightTag.textContent = `${String(idx + 1).padStart(2, '0')} · ${getClueLabel(person, idx)} (${formatSec(dur)}s)`;
    els.spotlightValue.textContent = person.clues[idx];

    if (animate) {
      els.latestSpotlight.classList.remove('clue-reveal');
      void els.latestSpotlight.offsetWidth;
      els.latestSpotlight.classList.add('clue-reveal');
    }
  }

  function renderClueStates(newlyUnlockedIndex = -1) {
    const person = state.currentPerson;
    if (!person) return;
    const isFinished = state.phase === 'won' || state.phase === 'lost';
    const isPaused = state.phase === 'playing' && state.paused;

    updateSpotlight(newlyUnlockedIndex >= 0);

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const slot = clueCardEls[i];
      if (slot.label) slot.label.textContent = getClueLabel(person, i);
      const isUnlocked = i < state.revealedCount;
      const isLatest = i === state.revealedCount - 1 && state.phase === 'playing';
      const isNext = i === state.revealedCount && state.phase === 'playing';
      const unlockAt = `${formatSec(state.roundStarts[i])}s`;
      const durTag = `${formatSec(state.roundDurations[i])}s`;

      slot.card.className = 'clue-card';
      slot.meta.className = 'clue-time tabular';
      slot.val.className = 'clue-value';

      if (isPaused) {
        slot.card.classList.add('is-locked');
        slot.val.classList.add('is-paused');
        slot.val.textContent = isUnlocked ? 'Hidden while paused' : '—';
        slot.meta.textContent = unlockAt;
        continue;
      }

      if (isUnlocked) {
        slot.val.textContent = person.clues[i];
        slot.val.classList.add('is-revealed');
        if (isLatest) {
          slot.card.classList.add('is-latest');
          slot.meta.textContent = `Active · ${durTag}`;
          slot.meta.classList.add('is-active');
        } else {
          slot.card.classList.add('is-revealed');
          slot.meta.textContent = unlockAt;
        }
        if (i === newlyUnlockedIndex) {
          void slot.card.offsetWidth;
          slot.card.classList.add('clue-reveal');
        }
      } else if (isFinished) {
        slot.card.classList.add('is-unseen');
        slot.val.textContent = person.clues[i];
        slot.meta.textContent = 'Unseen';
      } else if (isNext) {
        slot.card.classList.add('is-next');
        slot.val.textContent = `Unlocks at ${unlockAt}...`;
        slot.meta.textContent = `${unlockAt} · ${durTag}`;
      } else {
        slot.card.classList.add('is-locked');
        slot.val.textContent = '—';
        slot.meta.textContent = `${unlockAt} · ${durTag}`;
      }
    }

    // Keep newest clue scrolled to top in the mobile clue pane
    if (newlyUnlockedIndex >= 0 && els.dossierSection && window.innerWidth <= 640) {
      els.dossierSection.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // --- 60FPS TIMELINE RENDERING ---
  function findActiveClueIndex(elapsedSec) {
    let idx = 0;
    for (let i = 0; i < TOTAL_CLUES; i++) {
      if (elapsedSec >= state.roundStarts[i]) idx = i;
      else break;
    }
    return idx;
  }

  function renderTimelineVisuals() {
    const totalSec = state.roundTotalSeconds;
    const elapsedSec = Math.min(state.elapsedMs / 1000, totalSec);
    const pctTotal = totalSec > 0 ? (elapsedSec / totalSec) * 100 : 0;

    els.timelineSegments.setAttribute('aria-valuenow', elapsedSec.toFixed(1));
    els.timelinePlayhead.style.left = `${pctTotal}%`;

    const fillColor =
      state.phase === 'won'
        ? 'var(--success)'
        : state.phase === 'lost'
        ? 'var(--error)'
        : 'var(--accent)';

    els.timelinePlayhead.style.backgroundColor =
      state.phase === 'won'
        ? 'var(--success)'
        : state.phase === 'lost'
        ? 'var(--error)'
        : 'var(--fg)';

    const activeSegIndex = findActiveClueIndex(elapsedSec);

    for (let i = 0; i < TOTAL_CLUES; i++) {
      const segStart = state.roundStarts[i];
      const segDur = state.roundDurations[i];
      const segElapsed = Math.max(0, Math.min(segDur, elapsedSec - segStart));
      const segPct = segDur > 0 ? (segElapsed / segDur) * 100 : 100;

      segmentFillEls[i].style.width = `${segPct}%`;
      segmentFillEls[i].style.backgroundColor = fillColor;
      segmentWrapEls[i].classList.toggle('is-active', state.phase === 'playing' && i === activeSegIndex);
    }

    const shownClueNum = Math.max(1, state.revealedCount);
    els.clueCounterBadge.textContent = `Clue ${shownClueNum} / ${TOTAL_CLUES}`;
    els.activeClueName.textContent = getClueLabel(state.currentPerson, shownClueNum - 1);

    const padLen = totalSec >= 100 ? 5 : 4;
    const formattedTotal = elapsedSec.toFixed(1).padStart(padLen, '0');
    els.totalClock.textContent = `${formattedTotal}s / ${formatSec(totalSec)}s`;

    if (state.phase === 'playing') {
      if (state.paused) {
        els.segmentCountdown.textContent = 'Paused';
      } else {
        const nextBoundarySec = state.roundEnds[shownClueNum - 1] ?? totalSec;
        const remainingInSeg = Math.max(0, nextBoundarySec - elapsedSec);
        els.segmentCountdown.textContent =
          shownClueNum < TOTAL_CLUES
            ? `Next in ${remainingInSeg.toFixed(1)}s`
            : `Final ${remainingInSeg.toFixed(1)}s`;
      }
    } else if (state.phase === 'won') {
      els.segmentCountdown.textContent = `Solved at Clue ${shownClueNum}`;
    } else if (state.phase === 'lost') {
      els.segmentCountdown.textContent = 'Time up';
    }

    if (state.phase === 'playing' && !state.paused && state.revealedCount < TOTAL_CLUES) {
      const nextSlot = clueCardEls[state.revealedCount];
      const nextSec = state.roundStarts[state.revealedCount];
      const left = Math.max(0, nextSec - elapsedSec);
      nextSlot.val.textContent = `Unlocks in ${left.toFixed(1)}s`;
    }

    if (state.revealedCount < TOTAL_CLUES) {
      const nextDur = state.roundDurations[state.revealedCount];
      els.skipClueBtn.textContent = `Next Clue (${formatSec(nextDur)}s)`;
    } else {
      els.skipClueBtn.textContent = 'Final Clue';
    }

    els.skipClueBtn.disabled =
      state.phase !== 'playing' || state.revealedCount >= TOTAL_CLUES || state.paused;
  }

  // --- GAME LOOP ---
  function stopLoop() {
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function tick(now) {
    if (state.phase !== 'playing') {
      state.rafId = null;
      return;
    }

    if (!state.paused) {
      const totalMs = getRoundTotalMs();
      const dt = Math.min(now - state.lastFrameTs, 100);
      state.elapsedMs = Math.min(totalMs, state.elapsedMs + dt);

      const elapsedSec = state.elapsedMs / 1000;
      const targetRevealed = Math.min(TOTAL_CLUES, findActiveClueIndex(elapsedSec) + 1);

      if (targetRevealed > state.revealedCount) {
        const unlockedIdx = targetRevealed - 1;
        state.revealedCount = targetRevealed;
        renderClueStates(unlockedIdx);
        sfxUnlock();
      }

      renderTimelineVisuals();

      if (state.elapsedMs >= totalMs) {
        finishRound(false, 'timeout');
        return;
      }
    }

    state.lastFrameTs = now;
    state.rafId = requestAnimationFrame(tick);
  }

  // --- MOBILE VISUAL VIEWPORT LOCK (Keeps Timer + Clues + Input Visible Above Phone Keyboard) ---
  let baselineViewportHeight = window.innerHeight || 0;
  let lastViewportWidth = window.innerWidth || 0;

  function setMobilePlayLock(locked) {
    document.documentElement.classList.toggle('mobile-play-lock', locked);
    document.body.classList.toggle('mobile-play-lock', locked);
    if (!locked) {
      document.body.classList.remove('keyboard-open');
    }
    syncVisualViewport();
  }

  function syncVisualViewport() {
    const vv = window.visualViewport;
    const widthNow = window.innerWidth || 0;
    if (Math.abs(widthNow - lastViewportWidth) > 40) {
      // Orientation changed — reset baseline height
      lastViewportWidth = widthNow;
      baselineViewportHeight = vv ? vv.height : window.innerHeight;
    }

    const vh = vv ? vv.height : window.innerHeight;
    const vTop = vv ? vv.offsetTop : 0;

    if (vh > baselineViewportHeight) {
      baselineViewportHeight = vh;
    }

    document.documentElement.style.setProperty('--vv-height', `${Math.round(vh)}px`);
    document.documentElement.style.setProperty('--vv-top', `${Math.round(vTop)}px`);

    const isMobileWidth = widthNow <= 640;
    const shrankForKeyboard = baselineViewportHeight - vh > 110;
    const inputFocusedOnTouch = isTouchDevice() && document.activeElement === els.guessInput;
    const kbOpen =
      isMobileWidth &&
      state.phase === 'playing' &&
      (shrankForKeyboard || inputFocusedOnTouch);

    document.body.classList.toggle('keyboard-open', kbOpen);

    // Prevent iOS Safari from drifting the outer document scroll while locked
    if (isMobileWidth && state.phase === 'playing' && window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }
  }

  // --- ROUND LIFECYCLE ---
  function isTouchDevice() {
    return window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  }

  function startRound() {
    stopLoop();
    state.currentPerson = drawRandomPerson();
    const sched = resolveRoundSchedule(state.currentPerson);
    state.roundDurations = sched.durations;
    state.roundStarts = sched.starts;
    state.roundEnds = sched.ends;
    state.roundTotalSeconds = sched.totalSeconds;
    state.roundTimerSource = sched.source;

    state.phase = 'playing';
    state.elapsedMs = 0;
    state.revealedCount = 1;
    state.paused = false;
    state.attempts = [];

    els.startView.classList.add('hidden');
    els.gameView.classList.remove('hidden');
    els.resultCard.classList.add('hidden');
    els.resultFooter.classList.add('hidden');
    els.guessDock.classList.remove('hidden');
    els.attemptsRow.classList.add('hidden');
    els.attemptsList.innerHTML = '';
    els.dossierHeading.textContent = 'All 10 Clues';

    const customPacing = !isUniformDurations(state.roundDurations);
    if (state.roundTimerSource) {
      els.roundTimerBadge.textContent = `${state.roundTimerSource} · ${formatSec(state.roundTotalSeconds)}s`;
      els.roundTimerBadge.classList.remove('hidden');
    } else if (customPacing || state.roundTotalSeconds !== DEFAULT_TOTAL_SECONDS) {
      els.roundTimerBadge.textContent = customPacing
        ? `Custom clues · ${formatSec(state.roundTotalSeconds)}s`
        : `${formatSec(state.roundTotalSeconds)}s`;
      els.roundTimerBadge.classList.remove('hidden');
    } else {
      els.roundTimerBadge.classList.add('hidden');
    }

    els.guessInput.value = '';
    els.clearInputBtn.classList.add('hidden');
    els.guessInput.disabled = false;
    els.guessSubmitBtn.disabled = false;
    setFeedback('Guess anytime — earlier answers earn more points.', 'muted');

    setMobilePlayLock(true);
    buildTimelineDOM();
    buildClueSlots();
    renderClueStates(0);
    renderTimelineVisuals();
    updatePauseButton();
    updatePoolIndicator();

    window.scrollTo({ top: 0, behavior: 'instant' });
    if (els.dossierSection) els.dossierSection.scrollTop = 0;
    sfxUnlock();

    state.lastFrameTs = performance.now();
    state.rafId = requestAnimationFrame(tick);

    if (!isTouchDevice()) {
      setTimeout(() => {
        els.guessInput.focus();
      }, 40);
    }
  }

  function finishRound(won, reason) {
    stopLoop();
    state.phase = won ? 'won' : 'lost';
    state.paused = false;
    state.endedAtTs = performance.now();

    const totalSec = state.roundTotalSeconds;
    if (!won && reason === 'timeout') {
      state.elapsedMs = getRoundTotalMs();
      state.revealedCount = TOTAL_CLUES;
    }

    const person = state.currentPerson;
    const elapsedSec = state.elapsedMs / 1000;

    if (document.activeElement === els.guessInput) {
      els.guessInput.blur();
    }

    setMobilePlayLock(false);

    let earnedPoints = 0;
    const isHardPerson = person.difficulty === 'hard';
    if (won) {
      const baseCluePoints = (TOTAL_CLUES - state.revealedCount + 1) * 100;
      const speedBonus = totalSec > 0 ? Math.round(((totalSec - elapsedSec) / totalSec) * 50) : 0;
      const hardBonus = isHardPerson ? 100 : 0;
      earnedPoints = baseCluePoints + speedBonus + hardBonus;
      state.score += earnedPoints;
      state.streak += 1;
      saveBestScore();
      sfxWin();
    } else {
      state.streak = 0;
      sfxTimeout();
    }

    updateHeaderStats();
    updatePauseButton();
    renderTimelineVisuals();
    renderClueStates(-1);

    els.resultCard.classList.remove('hidden', 'is-won', 'is-lost');
    els.resultCard.classList.add(won ? 'is-won' : 'is-lost');

    els.resultStatusLabel.textContent = won
      ? 'Correct Guess'
      : reason === 'giveup'
      ? 'Revealed'
      : "Time's Up";
    els.resultStatusLabel.style.color = won ? 'var(--success)' : 'var(--error)';

    const diffLabel = isHardPerson ? 'Hard' : 'Easy';
    const catsLabel = (person.categories || [person.category]).join(' · ');
    els.resultCategoryLabel.textContent = `${diffLabel} · ${catsLabel}`;
    els.resultTimeLabel.textContent = `${elapsedSec.toFixed(1)}s / ${formatSec(totalSec)}s · Clue ${state.revealedCount} of ${TOTAL_CLUES}`;
    els.resultName.textContent = person.name;
    els.resultSummary.textContent = person.summary;

    if (won) {
      els.resultPoints.textContent = `+${earnedPoints} pts`;
      els.resultPointsSub.textContent = isHardPerson
        ? `Streak: ${state.streak} (+100 Hard)`
        : `Streak: ${state.streak}`;
    } else {
      els.resultPoints.textContent = '0 pts';
      els.resultPointsSub.textContent = 'Streak reset';
    }

    els.dossierHeading.textContent = 'Full 10-Clue Dossier';
    els.guessDock.classList.add('hidden');
    els.resultFooter.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setFeedback(text, tone = 'muted') {
    els.feedbackMessage.textContent = text;
    els.feedbackMessage.className = 'feedback-message';
    if (tone === 'warn') els.feedbackMessage.classList.add('is-warn');
    if (tone === 'error') els.feedbackMessage.classList.add('is-error');
  }

  function addAttemptPill(guessText) {
    state.attempts.push(guessText);
    els.attemptsRow.classList.remove('hidden');
    const pill = document.createElement('span');
    pill.className = 'attempt-pill';
    pill.textContent = guessText;
    els.attemptsList.appendChild(pill);
  }

  // --- EVENTS ---
  els.startGameBtn.addEventListener('click', startRound);
  els.nextRoundBtn.addEventListener('click', startRound);

  els.homeBtn.addEventListener('click', () => {
    stopLoop();
    state.phase = 'start';
    state.paused = false;
    setMobilePlayLock(false);
    els.gameView.classList.add('hidden');
    els.startView.classList.remove('hidden');
    updatePauseButton();
    updateTimerIndicators();
  });

  // Timers modal triggers & tab switching
  els.timersBtn.addEventListener('click', () => openTimersModal());
  els.openTimersInlineBtn.addEventListener('click', () => openTimersModal());
  els.openTimersResultBtn.addEventListener('click', () => openTimersModal());
  els.closeTimersBtn.addEventListener('click', closeTimersModal);
  els.doneTimersBtn.addEventListener('click', closeTimersModal);
  els.resetTimersBtn.addEventListener('click', resetAllTimers);
  els.tabSections.addEventListener('click', () => switchTimerTab('sections'));
  els.tabClues.addEventListener('click', () => switchTimerTab('clues'));
  els.timersModal.addEventListener('click', (e) => {
    if (e.target === els.timersModal) closeTimersModal();
  });

  els.timersList.addEventListener('click', (e) => {
    // Per-clue pacing template
    const tplBtn = e.target.closest('[data-clue-template]');
    if (tplBtn) {
      applyClueTemplate(tplBtn.dataset.clueTemplate);
      return;
    }

    // Per-clue preset
    const clueSetBtn = e.target.closest('[data-clue-set]');
    if (clueSetBtn) {
      const idx = Number(clueSetBtn.dataset.clueIdx);
      const val = Number(clueSetBtn.dataset.clueSet);
      setClueDuration(idx, val);
      return;
    }

    // Per-clue stepper
    const clueDeltaBtn = e.target.closest('[data-clue-delta]');
    if (clueDeltaBtn) {
      const idx = Number(clueDeltaBtn.dataset.clueIdx);
      const delta = Number(clueDeltaBtn.dataset.clueDelta);
      const current = state.customCluesActive
        ? state.clueDurations[idx]
        : Math.round(state.defaultSeconds / TOTAL_CLUES);
      setClueDuration(idx, current + delta);
      return;
    }

    // Per-section reset
    const resetBtn = e.target.closest('[data-timer-reset]');
    if (resetBtn) {
      const catId = resetBtn.dataset.timerReset;
      delete state.sectionTimers[catId];
      saveTimers();
      renderTimersModal();
      renderCategoryPills();
      updateTimerIndicators();
      return;
    }

    // Per-section preset
    const setBtn = e.target.closest('[data-timer-set]');
    if (setBtn) {
      const target = setBtn.dataset.timerTarget;
      const val = Number(setBtn.dataset.timerSet);
      if (target === 'default') setDefaultTimer(val);
      else setSectionTimer(target, val);
      return;
    }

    // Per-section stepper
    const deltaBtn = e.target.closest('[data-timer-delta]');
    if (deltaBtn) {
      const target = deltaBtn.dataset.timerTarget;
      const delta = Number(deltaBtn.dataset.timerDelta);
      if (target === 'default') setDefaultTimer(getBaseTotalSeconds() + delta);
      else setSectionTimer(target, getEffectiveSectionSeconds(target) + delta);
    }
  });

  els.guessInput.addEventListener('input', () => {
    els.clearInputBtn.classList.toggle('hidden', !els.guessInput.value.length);
  });

  els.clearInputBtn.addEventListener('click', () => {
    els.guessInput.value = '';
    els.clearInputBtn.classList.add('hidden');
    els.guessInput.focus();
  });

  els.guessForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.phase !== 'playing' || state.paused) return;

    const raw = els.guessInput.value.trim();
    if (!raw) return;

    const verdict = evaluateGuess(raw, state.currentPerson);
    if (verdict === 'correct') {
      finishRound(true, 'solved');
      return;
    }

    sfxWrong();
    addAttemptPill(raw);
    els.guessInput.value = '';
    els.clearInputBtn.classList.add('hidden');
    els.guessInput.focus();

    els.guessInput.classList.remove('shake');
    void els.guessInput.offsetWidth;
    els.guessInput.classList.add('shake');

    if (verdict === 'close') {
      setFeedback('Very close — try the full name or check spelling.', 'warn');
    } else {
      setFeedback(`Not "${raw}" — keep going!`, 'error');
    }
  });

  els.skipClueBtn.addEventListener('click', () => {
    if (state.phase !== 'playing' || state.paused) return;
    if (state.revealedCount >= TOTAL_CLUES) return;

    const nextBoundaryMs = state.roundStarts[state.revealedCount] * 1000;
    state.elapsedMs = nextBoundaryMs;
    state.revealedCount += 1;
    state.lastFrameTs = performance.now();

    renderClueStates(state.revealedCount - 1);
    renderTimelineVisuals();
    sfxUnlock();
  });

  els.giveUpBtn.addEventListener('click', () => {
    if (state.phase !== 'playing') return;
    finishRound(false, 'giveup');
  });

  function togglePause() {
    if (state.phase !== 'playing') return;
    state.paused = !state.paused;
    state.lastFrameTs = performance.now();
    els.guessInput.disabled = state.paused;
    els.guessSubmitBtn.disabled = state.paused;
    updatePauseButton();
    renderClueStates(-1);
    renderTimelineVisuals();
    if (!state.paused && !isTouchDevice()) {
      els.guessInput.focus();
    }
  }

  els.pauseBtn.addEventListener('click', togglePause);
  els.mobilePauseBtn?.addEventListener('click', togglePause);
  els.resumeInlineBtn.addEventListener('click', togglePause);

  // Sync visual viewport smoothly when mobile keyboard opens/closes or Safari scrolls
  els.guessInput.addEventListener('focus', () => {
    syncVisualViewport();
    setTimeout(syncVisualViewport, 120);
    setTimeout(syncVisualViewport, 320);
  });
  els.guessInput.addEventListener('blur', () => {
    setTimeout(syncVisualViewport, 80);
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncVisualViewport);
    window.visualViewport.addEventListener('scroll', syncVisualViewport);
  }
  window.addEventListener('resize', syncVisualViewport);

  els.soundBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    updateSoundButton();
    try {
      localStorage.setItem('guessasap_sound', state.soundEnabled ? 'on' : 'off');
    } catch (_) {}
    if (state.soundEnabled) sfxUnlock();
  });

  els.themeBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    try {
      localStorage.setItem('guessasap_theme', state.theme);
    } catch (_) {}
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isTimersModalOpen()) {
      closeTimersModal();
      return;
    }
    if (isTimersModalOpen()) return;

    if (e.key === 'Enter') {
      if (state.phase === 'start') {
        e.preventDefault();
        startRound();
      } else if (
        (state.phase === 'won' || state.phase === 'lost') &&
        performance.now() - state.endedAtTs > 280
      ) {
        e.preventDefault();
        startRound();
      }
    } else if (
      e.key === ' ' &&
      state.phase === 'playing' &&
      document.activeElement !== els.guessInput
    ) {
      e.preventDefault();
      togglePause();
    }
  });

  // --- INIT ---
  syncVisualViewport();
  loadPreferences();
  buildTimelineDOM();
  renderDifficultyPills();
  renderCategoryPills();
  updateHeaderStats();
  updateSoundButton();
  updatePauseButton();
  updatePoolIndicator();
  updateTimerIndicators();
})();
