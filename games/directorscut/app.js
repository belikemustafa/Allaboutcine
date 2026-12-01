(() => {
  'use strict';

  const STATS_KEY = 'directorscut_stats_v1';
  const DB = window.DIRECTORS_CUT_DB || [];

  // DOM
  const scoreEl = document.getElementById('stat-score');
  const streakEl = document.getElementById('stat-streak');
  const bestEl = document.getElementById('stat-best');
  const promptCard = document.getElementById('prompt-card');
  const optionsGrid = document.getElementById('options-grid');
  const resultBar = document.getElementById('result-bar');
  const resultMsg = document.getElementById('result-msg');
  const nextRoundBtn = document.getElementById('next-round-btn');
  const playArea = document.getElementById('play-area');
  const blitzBarWrap = document.getElementById('blitz-bar-wrap');
  const blitzTimerText = document.getElementById('blitz-timer-text');
  const blitzComboText = document.getElementById('blitz-combo-text');
  const blitzFill = document.getElementById('blitz-fill');
  const blitzSummary = document.getElementById('blitz-summary');
  const blitzScoreBig = document.getElementById('blitz-score-big');
  const blitzSummaryText = document.getElementById('blitz-summary-text');
  const blitzRestartBtn = document.getElementById('blitz-restart-btn');

  // State
  let mode = 'clues'; // 'clues' | 'impostor' | 'blitz'
  let region = 'all';
  let score = 0;
  let streak = 0;
  let bestScore = 0;
  let answered = false;
  let currentRound = null;
  let lastDirectorName = '';

  // Blitz timer state
  let blitzInterval = null;
  let blitzRemainingMs = 60000;
  let blitzCorrect = 0;
  let blitzTotal = 0;

  function loadBest() {
    try {
      const saved = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
      bestScore = Number(saved.bestScore) || 0;
    } catch (_) {
      bestScore = 0;
    }
    bestEl.textContent = String(bestScore);
  }

  function saveBest() {
    if (score > bestScore) {
      bestScore = score;
      bestEl.textContent = String(bestScore);
      try {
        localStorage.setItem(STATS_KEY, JSON.stringify({ bestScore }));
      } catch (_) {}
    }
  }

  function updateStats() {
    scoreEl.textContent = String(score);
    streakEl.textContent = String(streak);
    saveBest();
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function getPool() {
    const filtered = region === 'all' ? DB : DB.filter((d) => d.region === region);
    return filtered.length >= 4 ? filtered : DB;
  }

  function pickDirector(pool, minWorks = 1) {
    const valid = pool.filter((d) => d.works.length >= minWorks && d.name !== lastDirectorName);
    const list = valid.length ? valid : pool.filter((d) => d.works.length >= minWorks);
    const chosen = list[Math.floor(Math.random() * list.length)];
    lastDirectorName = chosen.name;
    return chosen;
  }

  function stopBlitzTimer() {
    if (blitzInterval) {
      window.clearInterval(blitzInterval);
      blitzInterval = null;
    }
  }

  function startBlitz() {
    stopBlitzTimer();
    score = 0;
    streak = 0;
    blitzCorrect = 0;
    blitzTotal = 0;
    blitzRemainingMs = 60000;
    updateStats();

    playArea.style.display = 'block';
    blitzSummary.classList.remove('is-visible');
    blitzBarWrap.classList.add('is-visible');
    updateBlitzBar();

    const startTime = Date.now();
    blitzInterval = window.setInterval(() => {
      blitzRemainingMs = Math.max(0, 60000 - (Date.now() - startTime));
      updateBlitzBar();
      if (blitzRemainingMs <= 0) {
        stopBlitzTimer();
        finishBlitz();
      }
    }, 100);

    nextRound();
  }

  function updateBlitzBar() {
    const secs = (blitzRemainingMs / 1000).toFixed(1);
    const pct = (blitzRemainingMs / 60000) * 100;
    const mult = Math.min(4, 1 + Math.floor(streak / 3));
    blitzTimerText.textContent = `${secs}s remaining`;
    blitzComboText.textContent = `×${mult} Combo`;
    blitzFill.style.width = `${pct}%`;
    blitzFill.classList.toggle('is-low', blitzRemainingMs <= 12000);
  }

  function finishBlitz() {
    playArea.style.display = 'none';
    blitzSummary.classList.add('is-visible');
    blitzScoreBig.textContent = String(score);
    const acc = blitzTotal ? Math.round((blitzCorrect / blitzTotal) * 100) : 0;
    blitzSummaryText.textContent = `${blitzCorrect} correct out of ${blitzTotal} questions (${acc}% accuracy).`;
    saveBest();
  }

  function pickDistractors(pool, target, count = 3) {
    const sameRegion = pool.filter((d) => d.name !== target.name && d.region === target.region);
    if (sameRegion.length >= count) {
      return shuffle(sameRegion).slice(0, count);
    }
    return shuffle(pool.filter((d) => d.name !== target.name)).slice(0, count);
  }

  // =========================================================================
  // Mode 1: Filmography Clues
  // =========================================================================
  function setupCluesRound() {
    const pool = getPool();
    const target = pickDirector(pool, 3);
    const distractors = pickDistractors(pool, target, 3);
    const options = shuffle([target, ...distractors]);
    const works = shuffle(target.works);

    currentRound = {
      type: 'clues',
      target,
      works,
      revealed: 1,
      showTrait: false,
      options
    };

    renderCluesCard();
    renderDirectorOptions(options, target.name);
  }

  function cluesPoints() {
    if (!currentRound) return 100;
    const base = Math.max(40, 120 - (currentRound.revealed - 1) * 20 - (currentRound.showTrait ? 15 : 0));
    return base;
  }

  function renderCluesCard() {
    const r = currentRound;
    const shownWorks = r.works.slice(0, r.revealed);
    const moreFilmsLeft = r.revealed < r.works.length;

    promptCard.innerHTML = `
      <div class="prompt-kicker">
        <span>Filmography Clues</span>
        <span>${answered ? escapeHtml(r.target.origin) : `Clue ${r.revealed} of ${r.works.length}`}</span>
      </div>
      <h2 class="prompt-heading">Who directed ${shownWorks.length === 1 ? 'this work' : 'these works'}?</h2>
      <div class="clue-chips">
        ${shownWorks
          .map(
            (w) => `
          <span class="clue-chip">
            <span>${escapeHtml(w.title)}</span>
            <span class="yr">${w.year}</span>
          </span>`
          )
          .join('')}
      </div>
      ${r.showTrait ? `<p class="trait-quote">Style note: ${escapeHtml(r.target.trait)}</p>` : ''}
      <div class="clue-actions">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="reveal-film-btn" type="button" class="btn-hint" ${!moreFilmsLeft || answered ? 'disabled' : ''}>
            + Reveal Another Title (${r.revealed}/${r.works.length})
          </button>
          <button id="reveal-trait-btn" type="button" class="btn-hint" ${r.showTrait || answered ? 'disabled' : ''}>
            Style Hint
          </button>
        </div>
        <span class="points-preview">Worth +${cluesPoints()} pts</span>
      </div>
    `;

    const revealFilmBtn = document.getElementById('reveal-film-btn');
    const revealTraitBtn = document.getElementById('reveal-trait-btn');
    if (revealFilmBtn) {
      revealFilmBtn.addEventListener('click', () => {
        if (answered || r.revealed >= r.works.length) return;
        r.revealed += 1;
        renderCluesCard();
      });
    }
    if (revealTraitBtn) {
      revealTraitBtn.addEventListener('click', () => {
        if (answered || r.showTrait) return;
        r.showTrait = true;
        renderCluesCard();
      });
    }
  }

  function renderDirectorOptions(options, correctName) {
    optionsGrid.innerHTML = '';
    options.forEach((dir) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.value = dir.name;
      btn.innerHTML = `
        <span class="opt-main">${escapeHtml(dir.name)}</span>
        <span class="opt-sub">${escapeHtml(dir.origin)}</span>
      `;
      btn.addEventListener('click', () => handleAnswer(dir.name === correctName, btn, correctName));
      optionsGrid.appendChild(btn);
    });
  }

  // =========================================================================
  // Mode 2: Spot the Impostor
  // =========================================================================
  function setupImpostorRound() {
    const pool = getPool();
    const target = pickDirector(pool, 3);
    const otherPool = pool.filter((d) => d.name !== target.name);
    const otherDir = otherPool[Math.floor(Math.random() * otherPool.length)];
    const realWorks = shuffle(target.works).slice(0, 3).map((w) => ({
      ...w,
      director: target.name,
      isImpostor: false
    }));
    const fakeWork = {
      ...otherDir.works[Math.floor(Math.random() * otherDir.works.length)],
      director: otherDir.name,
      isImpostor: true
    };
    const choices = shuffle([...realWorks, fakeWork]);

    currentRound = {
      type: 'impostor',
      target,
      fakeWork,
      choices
    };

    promptCard.innerHTML = `
      <div class="prompt-kicker">
        <span>Spot the Impostor</span>
        <span>${escapeHtml(target.origin)}</span>
      </div>
      <h2 class="prompt-heading">Which title was NOT directed by ${escapeHtml(target.name)}?</h2>
      <p class="trait-quote">${escapeHtml(target.trait)}</p>
    `;

    optionsGrid.innerHTML = '';
    choices.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.value = item.title;
      btn.innerHTML = `
        <span class="opt-main">${escapeHtml(item.title)}</span>
        <span class="opt-sub">${item.year}</span>
      `;
      btn.addEventListener('click', () =>
        handleAnswer(item.isImpostor, btn, fakeWork.title, `${fakeWork.title} (${fakeWork.year}) was directed by ${fakeWork.director}.`)
      );
      optionsGrid.appendChild(btn);
    });
  }

  // =========================================================================
  // Mode 3: 60s Auteur Blitz
  // =========================================================================
  function setupBlitzRound() {
    const pool = getPool();
    const target = pickDirector(pool, 1);
    const work = target.works[Math.floor(Math.random() * target.works.length)];
    const distractors = pickDistractors(pool, target, 3);
    const options = shuffle([target, ...distractors]);

    currentRound = {
      type: 'blitz',
      target,
      work,
      options
    };

    promptCard.innerHTML = `
      <div class="prompt-kicker">
        <span>60s Auteur Blitz</span>
        <span>${work.year}</span>
      </div>
      <h2 class="prompt-heading">${escapeHtml(work.title)}</h2>
      <div style="font-size:13px;color:var(--ink-soft);">Tap the director / creator as fast as you can.</div>
    `;

    renderDirectorOptions(options, target.name);
  }

  // =========================================================================
  // Answer Handling
  // =========================================================================
  function handleAnswer(isCorrect, clickedBtn, correctVal, customExplanation = '') {
    if (answered) return;
    answered = true;

    const allBtns = [...optionsGrid.querySelectorAll('.option-btn')];
    allBtns.forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.value === correctVal) {
        btn.classList.add('is-correct');
      } else if (btn === clickedBtn && !isCorrect) {
        btn.classList.add('is-wrong');
      } else {
        btn.classList.add('is-dim');
      }
    });

    if (mode === 'blitz') {
      blitzTotal += 1;
      if (isCorrect) {
        blitzCorrect += 1;
        streak += 1;
        const mult = Math.min(4, 1 + Math.floor((streak - 1) / 3));
        score += 50 * mult;
      } else {
        streak = 0;
      }
      updateStats();
      updateBlitzBar();
      window.setTimeout(() => {
        if (mode === 'blitz' && blitzRemainingMs > 0) nextRound();
      }, 360);
      return;
    }

    if (mode === 'clues') {
      renderCluesCard();
    }

    if (isCorrect) {
      streak += 1;
      const pts = mode === 'clues' ? cluesPoints() : 100 + Math.min(streak - 1, 4) * 15;
      score += pts;
      resultBar.className = 'result-bar is-visible is-ok';
      resultMsg.textContent =
        customExplanation
          ? `Nailed it! ${customExplanation} (+${pts} pts)`
          : `Correct! ${correctVal} (+${pts} pts)`;
    } else {
      streak = 0;
      resultBar.className = 'result-bar is-visible is-bad';
      resultMsg.textContent =
        customExplanation
          ? `Not quite — ${customExplanation}`
          : `Not quite — it was ${correctVal}.`;
    }

    updateStats();
  }

  function nextRound() {
    answered = false;
    resultBar.className = 'result-bar';

    if (mode === 'clues') {
      blitzBarWrap.classList.remove('is-visible');
      setupCluesRound();
    } else if (mode === 'impostor') {
      blitzBarWrap.classList.remove('is-visible');
      setupImpostorRound();
    } else {
      setupBlitzRound();
    }
  }

  function switchMode(newMode) {
    stopBlitzTimer();
    mode = newMode;
    score = 0;
    streak = 0;
    updateStats();
    playArea.style.display = 'block';
    blitzSummary.classList.remove('is-visible');

    document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('is-active', b.dataset.mode === mode));
    if (mode === 'blitz') {
      startBlitz();
    } else {
      blitzBarWrap.classList.remove('is-visible');
      nextRound();
    }
  }

  function init() {
    loadBest();

    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });

    document.querySelectorAll('[data-region]').forEach((btn) => {
      btn.addEventListener('click', () => {
        region = btn.dataset.region;
        document.querySelectorAll('[data-region]').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (mode === 'blitz') startBlitz();
        else nextRound();
      });
    });

    nextRoundBtn.addEventListener('click', nextRound);
    blitzRestartBtn.addEventListener('click', startBlitz);

    nextRound();
  }

  init();
})();
