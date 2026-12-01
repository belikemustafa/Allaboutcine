(() => {
  'use strict';

  const STATS_KEY = 'cinetimeline_stats_v1';
  const DAILY_TOTAL = 10;
  const TMDB_API_KEY = '1114624ba1ff059194414aa9b0dcf9dd';
  const TMDB_IMG = 'https://image.tmdb.org/t/p/w342';

  const FALLBACK_CATALOG = [
    { id: 'movie:the godfather', title: 'The Godfather', year: 1972, medium: 'movie', genre: 'Crime', emoji: '🌹' },
    { id: 'movie:empire strikes back', title: 'Star Wars: The Empire Strikes Back', year: 1980, medium: 'movie', genre: 'Sci-Fi', emoji: '🚀' },
    { id: 'anime:my neighbor totoro', title: 'My Neighbor Totoro', year: 1988, medium: 'anime', genre: 'Fantasy', emoji: '🍃' },
    { id: 'movie:pulp fiction', title: 'Pulp Fiction', year: 1994, medium: 'movie', genre: 'Crime', emoji: '🎬' },
    { id: 'anime:evangelion', title: 'Neon Genesis Evangelion', year: 1995, medium: 'anime', genre: 'Mecha', emoji: '🤖' },
    { id: 'tv:the sopranos', title: 'The Sopranos', year: 1999, medium: 'tv', genre: 'Mafia Drama', emoji: '🦆' },
    { id: 'movie:the matrix', title: 'The Matrix', year: 1999, medium: 'movie', genre: 'Sci-Fi', emoji: '💊' },
    { id: 'anime:spirited away', title: 'Spirited Away', year: 2001, medium: 'anime', genre: 'Fantasy', emoji: '🐉' },
    { id: 'anime:death note', title: 'Death Note', year: 2006, medium: 'anime', genre: 'Psychological', emoji: '📓' },
    { id: 'movie:the dark knight', title: 'The Dark Knight', year: 2008, medium: 'movie', genre: 'Action', emoji: '🦇' },
    { id: 'tv:breaking bad', title: 'Breaking Bad', year: 2008, medium: 'tv', genre: 'Crime Drama', emoji: '🧪' },
    { id: 'movie:inception', title: 'Inception', year: 2010, medium: 'movie', genre: 'Sci-Fi', emoji: '🌀' },
    { id: 'anime:attack on titan', title: 'Attack on Titan', year: 2013, medium: 'anime', genre: 'Dark Fantasy', emoji: '🧱' },
    { id: 'movie:interstellar', title: 'Interstellar', year: 2014, medium: 'movie', genre: 'Sci-Fi', emoji: '🪐' },
    { id: 'tv:dark', title: 'Dark', year: 2017, medium: 'tv', genre: 'German Sci-Fi', emoji: '⏳' },
    { id: 'tv:succession', title: 'Succession', year: 2018, medium: 'tv', genre: 'Drama', emoji: '🚁' },
    { id: 'movie:parasite', title: 'Parasite', year: 2019, medium: 'movie', genre: 'Thriller', emoji: '🍑' },
    { id: 'anime:jujutsu kaisen', title: 'Jujutsu Kaisen', year: 2020, medium: 'anime', genre: 'Supernatural', emoji: '🔥' },
    { id: 'movie:rrr', title: 'RRR', year: 2022, medium: 'movie', genre: 'Action Epic', emoji: '⚔️' },
    { id: 'movie:oppenheimer', title: 'Oppenheimer', year: 2023, medium: 'movie', genre: 'Biography', emoji: '💥' }
  ];

  // DOM
  const scoreEl = document.getElementById('stat-score');
  const streakEl = document.getElementById('stat-streak');
  const bestEl = document.getElementById('stat-best');
  const livesPill = document.getElementById('lives-pill');
  const deckStage = document.getElementById('deck-stage');
  const deckPrompt = document.getElementById('deck-prompt');
  const activeCardSlot = document.getElementById('active-card-slot');
  const feedbackEl = document.getElementById('feedback-banner');
  const summaryPanel = document.getElementById('summary-panel');
  const summaryTitle = document.getElementById('summary-title');
  const summarySub = document.getElementById('summary-sub');
  const summaryEmojis = document.getElementById('summary-emojis');
  const timelineCount = document.getElementById('timeline-count');
  const timelineTrack = document.getElementById('timeline-track');
  const newRunBtn = document.getElementById('new-run-btn');
  const playAgainBtn = document.getElementById('play-again-btn');
  const shareBtn = document.getElementById('share-btn');

  // State — start pre-seeded with FALLBACK_CATALOG so UI never crashes before async load
  let catalog = [...FALLBACK_CATALOG];
  const posterCache = new Map();
  let category = 'all';
  let mode = 'endless';
  let deck = [];
  let placed = [];
  let currentCard = null;
  let score = 0;
  let streak = 0;
  let bestScore = 0;
  let lives = 3;
  let historyMarks = [];
  let locked = false;
  let feedbackTimer = null;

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

  async function fetchPoster(item) {
    if (!item || !item.id) return null;
    if (posterCache.has(item.id)) return posterCache.get(item.id);
    posterCache.set(item.id, null);

    try {
      const endpoint = item.medium === 'movie' ? 'movie' : 'tv';
      const yrParam = item.medium === 'movie' ? `&year=${item.year}` : `&first_air_date_year=${item.year}`;
      let res = await fetch(
        `https://api.themoviedb.org/3/search/${endpoint}?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(item.title)}${yrParam}`
      );
      let data = res.ok ? await res.json() : null;
      let hit = data && data.results && data.results.find((r) => r.poster_path);

      if (!hit) {
        res = await fetch(
          `https://api.themoviedb.org/3/search/multi?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(item.title)}`
        );
        data = res.ok ? await res.json() : null;
        hit = data && data.results && data.results.find((r) => r.poster_path);
      }

      if (hit && hit.poster_path) {
        const url = `${TMDB_IMG}${hit.poster_path}`;
        posterCache.set(item.id, url);
        return url;
      }
    } catch (_) {}
    return null;
  }

  function hydratePoster(imgEl, item) {
    if (!imgEl || !item) return;
    const cached = posterCache.get(item.id);
    if (cached) {
      imgEl.src = cached;
      imgEl.onload = () => imgEl.classList.add('is-loaded');
      if (imgEl.complete) imgEl.classList.add('is-loaded');
      return;
    }
    fetchPoster(item).then((url) => {
      if (!url || !imgEl.isConnected) return;
      imgEl.src = url;
      imgEl.onload = () => imgEl.classList.add('is-loaded');
    });
  }

  function parseEntries(rawList, medium) {
    if (!Array.isArray(rawList)) return [];
    const seen = new Set();
    const out = [];
    for (const row of rawList) {
      if (!Array.isArray(row)) continue;
      const [title, tag = '', emoji = '🎬', group = 'global', yearStr = ''] = row;
      const matchYear = String(yearStr || tag).match(/\b(19[2-9]\d|20[0-2]\d)\b/);
      if (!title || !matchYear) continue;
      const year = parseInt(matchYear[1], 10);
      const key = `${medium}:${String(title).toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const cleanGenre =
        String(tag)
          .replace(/\b(19\d\d|20\d\d)\b/g, '')
          .replace(/^[\s·•-]+|[\s·•-]+$/g, '')
          .trim() || (medium === 'anime' ? 'Anime Series' : medium === 'tv' ? 'TV Series' : 'Feature Film');

      out.push({
        id: key,
        title: String(title),
        year,
        medium,
        genre: cleanGenre,
        region: group && group !== 'all' ? String(group) : '',
        emoji: emoji || (medium === 'anime' ? '✨' : medium === 'tv' ? '📺' : '🎬')
      });
    }
    return out;
  }

  async function loadCatalog() {
    const sources = [
      ['../pickoff/movies.json', 'movie'],
      ['../pickoff/tv-serials.json', 'tv'],
      ['../pickoff/anime.json', 'anime']
    ];
    const results = await Promise.all(
      sources.map(async ([url, med]) => {
        try {
          const res = await fetch(url);
          if (!res.ok) return [];
          const json = await res.json();
          return parseEntries(json, med);
        } catch (_) {
          return [];
        }
      })
    );
    const merged = results.flat();
    if (merged.length >= 20) {
      catalog = merged;
    }
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function shuffle(list, rng = Math.random) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function mediumLabel(med) {
    if (med === 'tv') return 'TV Series';
    if (med === 'anime') return 'Anime';
    return 'Movie';
  }

  function regionLabel(reg) {
    if (!reg || reg === 'global' || reg === 'all') return '';
    if (reg === 'south-india') return 'South Indian';
    return reg.charAt(0).toUpperCase() + reg.slice(1);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showFeedback(text, isOk) {
    window.clearTimeout(feedbackTimer);
    feedbackEl.textContent = text;
    feedbackEl.className = `feedback is-visible ${isOk ? 'is-ok' : 'is-bad'}`;
    feedbackTimer = window.setTimeout(() => {
      feedbackEl.classList.remove('is-visible');
    }, 2600);
  }

  function renderLives() {
    livesPill.style.display = mode === 'daily' ? 'none' : 'inline-flex';
    const dots = livesPill.querySelectorAll('.life-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-lost', idx >= lives);
    });
  }

  function renderStats() {
    scoreEl.textContent = String(score);
    streakEl.textContent = String(streak);
    renderLives();
    timelineCount.textContent =
      mode === 'daily'
        ? `Card ${Math.min(historyMarks.length + 1, DAILY_TOTAL)} / ${DAILY_TOTAL} · ${placed.length} on reel`
        : `${placed.length} ${placed.length === 1 ? 'card' : 'cards'} on reel`;
  }

  function renderActiveCard() {
    if (!currentCard) {
      activeCardSlot.innerHTML = '';
      return;
    }
    const reg = regionLabel(currentCard.region);
    const metaText = reg ? `${currentCard.genre} · ${reg}` : currentCard.genre;
    activeCardSlot.innerHTML = `
      <article class="active-card" draggable="true">
        <div class="poster-box">
          <span class="poster-fallback" aria-hidden="true">${currentCard.emoji}</span>
          <img alt="" decoding="async" />
        </div>
        <div class="active-card-info">
          <div class="card-top">
            <span class="medium-badge medium-${currentCard.medium}">${mediumLabel(currentCard.medium)}</span>
            <span class="year-mystery">????</span>
          </div>
          <h2 class="active-card-title">${escapeHtml(currentCard.title)}</h2>
          <div class="active-card-meta">${escapeHtml(metaText)}</div>
          <div class="drag-hint">Click any + slot below or drag this card onto the timeline</div>
        </div>
      </article>
    `;

    const cardEl = activeCardSlot.querySelector('.active-card');
    const imgEl = activeCardSlot.querySelector('.poster-box img');
    hydratePoster(imgEl, currentCard);

    if (cardEl) {
      cardEl.addEventListener('dragstart', (e) => {
        cardEl.classList.add('is-dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', currentCard.id);
        }
      });
      cardEl.addEventListener('dragend', () => {
        cardEl.classList.remove('is-dragging');
        timelineTrack.querySelectorAll('.drop-slot.is-dragover').forEach((s) => s.classList.remove('is-dragover'));
      });
    }
  }

  function slotRangeLabel(index) {
    if (!placed.length) return 'Place Here';
    if (index === 0) return `Before ${placed[0].year}`;
    if (index === placed.length) return `After ${placed[placed.length - 1].year}`;
    const prevY = placed[index - 1].year;
    const nextY = placed[index].year;
    if (prevY === nextY) return `${prevY}`;
    return `${prevY} – ${nextY}`;
  }

  function renderTimeline(highlightId = null, highlightState = null) {
    timelineTrack.innerHTML = '';
    const isFinished = !currentCard;

    for (let i = 0; i <= placed.length; i++) {
      if (!isFinished) {
        const slotIdx = i;
        const slotBtn = document.createElement('button');
        slotBtn.type = 'button';
        slotBtn.className = 'drop-slot';
        slotBtn.dataset.slotIndex = String(slotIdx);
        slotBtn.disabled = locked;
        slotBtn.setAttribute('aria-label', `Place ${slotRangeLabel(slotIdx)}`);
        slotBtn.innerHTML = `
          <span class="drop-plus" aria-hidden="true">+</span>
          <span class="drop-cta">Place Here</span>
          <span class="drop-range">${slotRangeLabel(slotIdx)}</span>
        `;
        slotBtn.addEventListener('click', () => handlePlacement(slotIdx));

        // Drag-and-drop listeners
        slotBtn.addEventListener('dragover', (e) => {
          e.preventDefault();
          if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
          slotBtn.classList.add('is-dragover');
        });
        slotBtn.addEventListener('dragleave', () => {
          slotBtn.classList.remove('is-dragover');
        });
        slotBtn.addEventListener('drop', (e) => {
          e.preventDefault();
          slotBtn.classList.remove('is-dragover');
          handlePlacement(slotIdx);
        });

        timelineTrack.appendChild(slotBtn);
      }

      if (i < placed.length) {
        const item = placed[i];
        const card = document.createElement('div');
        card.className = 'placed-card';
        if (item.isAnchor) card.classList.add('is-anchor');
        if (highlightId && item.id === highlightId) {
          card.classList.add(highlightState === 'ok' ? 'is-new-ok' : 'is-new-bad');
        }
        card.innerHTML = `
          <div class="placed-poster">
            <span class="poster-fallback" aria-hidden="true">${item.emoji}</span>
            <img alt="" decoding="async" />
            <span class="placed-year-badge">${item.year}</span>
          </div>
          <div class="placed-body">
            <div class="placed-title">${escapeHtml(item.title)}</div>
            <div class="placed-sub">
              <span>${mediumLabel(item.medium)}</span>
              <span>${item.emoji}</span>
            </div>
          </div>
        `;
        timelineTrack.appendChild(card);
        hydratePoster(card.querySelector('.placed-poster img'), item);

        if (highlightId && item.id === highlightId) {
          requestAnimationFrame(() => {
            card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          });
        }
      }
    }
  }

  function handlePlacement(slotIndex) {
    if (locked || !currentCard) return;
    locked = true;

    const minYear = slotIndex === 0 ? -Infinity : placed[slotIndex - 1].year;
    const maxYear = slotIndex === placed.length ? Infinity : placed[slotIndex].year;
    const isCorrect = currentCard.year >= minYear && currentCard.year <= maxYear;

    const placedCard = { ...currentCard, isAnchor: false };

    if (isCorrect) {
      placed.splice(slotIndex, 0, placedCard);
      streak += 1;
      const pts = 100 + Math.min(streak - 1, 5) * 20;
      score += pts;
      historyMarks.push('🟩');
      saveBest();
      showFeedback(`Spot on! ${placedCard.title} (${placedCard.year}) · +${pts}`, true);
    } else {
      let trueIdx = placed.findIndex((p) => p.year > placedCard.year);
      if (trueIdx === -1) trueIdx = placed.length;
      placed.splice(trueIdx, 0, placedCard);
      streak = 0;
      if (mode === 'endless') lives -= 1;
      historyMarks.push('🟥');
      showFeedback(`Actually ${placedCard.year} — slid into its true spot on the reel.`, false);
    }

    const doneDaily = mode === 'daily' && historyMarks.length >= DAILY_TOTAL;
    const outOfLives = mode === 'endless' && lives <= 0;
    const outOfCards = deck.length === 0;

    if (doneDaily || outOfLives || outOfCards) {
      currentCard = null;
      renderStats();
      renderTimeline(placedCard.id, isCorrect ? 'ok' : 'bad');
      showSummary();
      locked = false;
      return;
    }

    currentCard = deck.shift();
    locked = false;
    renderStats();
    renderActiveCard();
    renderTimeline(placedCard.id, isCorrect ? 'ok' : 'bad');
  }

  function showSummary() {
    deckStage.style.display = 'none';
    summaryPanel.classList.remove('hidden');

    const correctCount = historyMarks.filter((m) => m === '🟩').length;
    const total = historyMarks.length;

    if (mode === 'daily') {
      summaryTitle.textContent = `Daily 10 Complete · ${correctCount}/${total}`;
      summarySub.textContent = `Final score: ${score} pts (${getTodayKey()})`;
    } else {
      summaryTitle.textContent = `Reel Complete · ${score} pts`;
      summarySub.textContent = `You placed ${correctCount} of ${total} titles accurately across ${placed.length} cards.`;
    }
    summaryEmojis.textContent = historyMarks.join(' ');
  }

  function startRun() {
    const filtered = category === 'all' ? catalog : catalog.filter((c) => c.medium === category);
    const pool = filtered.length >= 2 ? filtered : catalog;
    if (pool.length < 2) return;

    const rng =
      mode === 'daily'
        ? mulberry32(hashString(`cinetimeline:${getTodayKey()}:${category}`))
        : Math.random;

    const shuffled = shuffle(pool, rng);
    const anchor = { ...shuffled[0], isAnchor: true };
    deck = mode === 'daily' ? shuffled.slice(1, DAILY_TOTAL + 1) : shuffled.slice(1);
    placed = [anchor];
    currentCard = deck.shift() || null;

    score = 0;
    streak = 0;
    lives = 3;
    historyMarks = [];
    locked = false;

    deckStage.style.display = 'flex';
    summaryPanel.classList.add('hidden');
    feedbackEl.classList.remove('is-visible');
    deckPrompt.textContent =
      mode === 'daily'
        ? `Daily 10 (${getTodayKey()}) — Place each title in release order`
        : 'Where on the timeline was this released?';

    renderStats();
    renderActiveCard();
    renderTimeline();
  }

  function bindControls() {
    document.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        category = btn.dataset.cat;
        document.querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
        startRun();
      });
    });

    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
        startRun();
      });
    });

    newRunBtn.addEventListener('click', startRun);
    playAgainBtn.addEventListener('click', startRun);

    shareBtn.addEventListener('click', () => {
      const correctCount = historyMarks.filter((m) => m === '🟩').length;
      const header =
        mode === 'daily'
          ? `CineTimeline Daily (${getTodayKey()}) · ${correctCount}/${historyMarks.length} · ${score} pts`
          : `CineTimeline (${category.toUpperCase()}) · ${score} pts · ${correctCount}/${historyMarks.length}`;
      const text = `${header}\n${historyMarks.join('')}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          shareBtn.textContent = 'Copied!';
          window.setTimeout(() => (shareBtn.textContent = 'Copy Result'), 1600);
        });
      }
    });
  }

  async function init() {
    loadBest();
    bindControls();
    startRun();
    await loadCatalog();
    // Upgrade silently to the full 1,400+ catalog if user hasn't started placing yet
    if (historyMarks.length === 0) {
      startRun();
    }
  }

  init();
})();
