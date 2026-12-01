(() => {
  'use strict';

  const STATS_KEY = 'directorscut_stats_v1';
  const TMDB_API_KEY = '1114624ba1ff059194414aa9b0dcf9dd';
  const TMDB_POSTER = 'https://image.tmdb.org/t/p/w342';
  const TMDB_PROFILE = 'https://image.tmdb.org/t/p/w185';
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

  // Media Cache
  const photoCache = new Map();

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

  function initialsOf(name) {
    return String(name)
      .replace(/\(.*?\)/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');
  }

  function shuffle(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // =========================================================================
  // TMDB HD Photo Fetcher (Movies/TV Posters + Director Portraits)
  // =========================================================================
  async function fetchDirectorPhoto(name) {
    const key = `person:${name.toLowerCase()}`;
    if (photoCache.has(key)) return photoCache.get(key);
    photoCache.set(key, null);

    // Handle duo names cleanly (e.g., "Coen Brothers" -> "Joel Coen", "Baran bo Odar & Jantje Friese" -> "Baran bo Odar")
    let query = name;
    if (/coen brothers/i.test(name)) query = 'Joel Coen';
    else if (name.includes('&')) query = name.split('&')[0].trim();

    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/person?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`
      );
      if (res.ok) {
        const data = await res.json();
        const hit = data.results && data.results.find((r) => r.profile_path);
        if (hit && hit.profile_path) {
          const url = `${TMDB_PROFILE}${hit.profile_path}`;
          photoCache.set(key, url);
          return url;
        }
      }
    } catch (_) {}
    return null;
  }

  async function fetchWorkPoster(work) {
    const cleanTitle = work.title.replace(/\s*\(Key Episodes\)/i, '').trim();
    const key = `work:${cleanTitle.toLowerCase()}:${work.year}`;
    if (photoCache.has(key)) return photoCache.get(key);
    photoCache.set(key, null);

    try {
      let res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(cleanTitle)}&year=${work.year}`
      );
      let data = res.ok ? await res.json() : null;
      let hit = data && data.results && data.results.find((r) => r.poster_path);

      if (!hit) {
        res = await fetch(
          `https://api.themoviedb.org/3/search/tv?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(cleanTitle)}&first_air_date_year=${work.year}`
        );
        data = res.ok ? await res.json() : null;
        hit = data && data.results && data.results.find((r) => r.poster_path);
      }

      if (!hit) {
        res = await fetch(
          `https://api.themoviedb.org/3/search/multi?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(cleanTitle)}`
        );
        data = res.ok ? await res.json() : null;
        hit = data && data.results && data.results.find((r) => r.poster_path);
      }

      if (hit && hit.poster_path) {
        const url = `${TMDB_POSTER}${hit.poster_path}`;
        photoCache.set(key, url);
        return url;
      }
    } catch (_) {}
    return null;
  }

  function hydrateImg(imgEl, promise) {
    if (!imgEl) return;
    promise.then((url) => {
      if (!url || !imgEl.isConnected) return;
      imgEl.src = url;
      imgEl.onload = () => imgEl.classList.add('is-loaded');
      if (imgEl.complete && imgEl.naturalWidth > 0) imgEl.classList.add('is-loaded');
    });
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

  function pickDistractors(pool, target, count = 3) {
    const sameRegion = pool.filter((d) => d.name !== target.name && d.region === target.region);
    if (sameRegion.length >= count) {
      return shuffle(sameRegion).slice(0, count);
    }
    return shuffle(pool.filter((d) => d.name !== target.name)).slice(0, count);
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

  // =========================================================================
  // Mode 1: Filmography Clues (HD Poster Gallery + Director Portrait Options)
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
    return Math.max(40, 120 - (currentRound.revealed - 1) * 20 - (currentRound.showTrait ? 15 : 0));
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
      <div class="clue-posters">
        ${shownWorks
          .map(
            (w, idx) => `
          <div class="poster-clue-card">
            <div class="poster-clue-media">
              <span class="fallback-glyph" aria-hidden="true">🎬</span>
              <img data-work-idx="${idx}" alt="${escapeHtml(w.title)}" decoding="async" />
              <span class="poster-clue-yr">${w.year}</span>
            </div>
            <div class="poster-clue-title">${escapeHtml(w.title)}</div>
          </div>`
          )
          .join('')}
      </div>
      ${r.showTrait ? `<p class="trait-quote">Style note: ${escapeHtml(r.target.trait)}</p>` : ''}
      <div class="clue-actions">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="reveal-film-btn" type="button" class="btn-hint" ${!moreFilmsLeft || answered ? 'disabled' : ''}>
            + Reveal Another Poster (${r.revealed}/${r.works.length})
          </button>
          <button id="reveal-trait-btn" type="button" class="btn-hint" ${r.showTrait || answered ? 'disabled' : ''}>
            Style Hint
          </button>
        </div>
        <span class="points-preview">Worth +${cluesPoints()} pts</span>
      </div>
    `;

    shownWorks.forEach((w, idx) => {
      const img = promptCard.querySelector(`img[data-work-idx="${idx}"]`);
      hydrateImg(img, fetchWorkPoster(w));
    });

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
        <span class="opt-avatar">
          <span>${escapeHtml(initialsOf(dir.name))}</span>
          <img alt="${escapeHtml(dir.name)}" decoding="async" />
        </span>
        <span class="opt-text">
          <span class="opt-main">${escapeHtml(dir.name)}</span>
          <span class="opt-sub">${escapeHtml(dir.origin)}</span>
        </span>
      `;
      hydrateImg(btn.querySelector('.opt-avatar img'), fetchDirectorPhoto(dir.name));
      btn.addEventListener('click', () => handleAnswer(dir.name === correctName, btn, correctName));
      optionsGrid.appendChild(btn);
    });
  }

  // =========================================================================
  // Mode 2: Spot the Impostor (Featured Director Portrait + 4 Movie Posters)
  // =========================================================================
  function setupImpostorRound() {
    const pool = getPool();
    const target = pickDirector(pool, 3);
    const otherPool = pool.filter((d) => d.name !== target.name && d.region === target.region);
    const fallbackPool = otherPool.length ? otherPool : pool.filter((d) => d.name !== target.name);
    const otherDir = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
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
      <div class="director-spotlight">
        <div class="director-portrait-lg">
          <span>${escapeHtml(initialsOf(target.name))}</span>
          <img id="impostor-dir-img" alt="${escapeHtml(target.name)}" decoding="async" />
        </div>
        <div>
          <h2 class="prompt-heading">Which title was NOT directed by ${escapeHtml(target.name)}?</h2>
        </div>
      </div>
      <p class="trait-quote">${escapeHtml(target.trait)}</p>
    `;

    hydrateImg(document.getElementById('impostor-dir-img'), fetchDirectorPhoto(target.name));

    optionsGrid.innerHTML = '';
    choices.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.value = item.title;
      btn.innerHTML = `
        <span class="opt-avatar is-poster">
          <span>🎬</span>
          <img alt="${escapeHtml(item.title)}" decoding="async" />
        </span>
        <span class="opt-text">
          <span class="opt-main">${escapeHtml(item.title)}</span>
          <span class="opt-sub">${item.year}</span>
        </span>
      `;
      hydrateImg(btn.querySelector('.opt-avatar img'), fetchWorkPoster(item));
      btn.addEventListener('click', () =>
        handleAnswer(item.isImpostor, btn, fakeWork.title, `${fakeWork.title} (${fakeWork.year}) was directed by ${fakeWork.director}.`)
      );
      optionsGrid.appendChild(btn);
    });
  }

  // =========================================================================
  // Mode 3: 60s Auteur Blitz (Movie Poster + Director Portrait Options)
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
      <div class="blitz-feature">
        <div class="blitz-poster">
          <span>🎬</span>
          <img id="blitz-work-img" alt="${escapeHtml(work.title)}" decoding="async" />
        </div>
        <div>
          <h2 class="prompt-heading">${escapeHtml(work.title)}</h2>
          <div style="font-size:13px;color:var(--ink-soft);margin-top:6px;">Tap the director / creator as fast as you can.</div>
        </div>
      </div>
    `;

    hydrateImg(document.getElementById('blitz-work-img'), fetchWorkPoster(work));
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
      resultMsg.textContent = customExplanation
        ? `Nailed it! ${customExplanation} (+${pts} pts)`
        : `Correct! ${correctVal} (+${pts} pts)`;
    } else {
      streak = 0;
      resultBar.className = 'result-bar is-visible is-bad';
      resultMsg.textContent = customExplanation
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
