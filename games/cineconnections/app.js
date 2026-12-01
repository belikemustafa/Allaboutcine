(() => {
  'use strict';

  const STORAGE_KEY = 'cineconnections_solved_v1';
  const PUZZLES = window.CINE_CONNECTIONS_PUZZLES || [];
  const TIER_EMOJIS = ['🟨', '🟩', '🟦', '🟥'];
  const MAX_MISTAKES = 4;

  // DOM
  const solvedCountEl = document.getElementById('solved-count');
  const puzzleStrip = document.getElementById('puzzle-strip');
  const boardHeading = document.getElementById('board-heading');
  const toastEl = document.getElementById('toast');
  const solvedStack = document.getElementById('solved-stack');
  const tileGrid = document.getElementById('tile-grid');
  const mistakesRow = document.getElementById('mistakes-row');
  const mistakeDots = document.getElementById('mistake-dots');
  const actionRow = document.getElementById('action-row');
  const shuffleBtn = document.getElementById('shuffle-btn');
  const deselectBtn = document.getElementById('deselect-btn');
  const hintBtn = document.getElementById('hint-btn');
  const submitBtn = document.getElementById('submit-btn');
  const endCard = document.getElementById('end-card');
  const endTitle = document.getElementById('end-title');
  const endGrid = document.getElementById('end-grid');
  const shareBtn = document.getElementById('share-btn');
  const replayBtn = document.getElementById('replay-btn');
  const nextBoardBtn = document.getElementById('next-board-btn');

  // State
  let solvedPuzzleIds = new Set();
  let puzzleIndex = 0;
  let remainingTiles = [];
  let solvedGroups = [];
  let selected = new Set();
  let hintedTiles = new Set();
  let mistakesLeft = MAX_MISTAKES;
  let triedSignatures = new Set();
  let guessHistory = [];
  let gameEnded = false;
  let toastTimer = null;

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      solvedPuzzleIds = new Set(Array.isArray(saved) ? saved : []);
    } catch (_) {
      solvedPuzzleIds = new Set();
    }
    updateSolvedCount();
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...solvedPuzzleIds]));
    } catch (_) {}
    updateSolvedCount();
  }

  function updateSolvedCount() {
    solvedCountEl.textContent = `${solvedPuzzleIds.size}/${PUZZLES.length}`;
  }

  function shuffle(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function showToast(msg) {
    window.clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2200);
  }

  function renderPuzzleStrip() {
    puzzleStrip.innerHTML = '';
    PUZZLES.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'puzzle-pill';
      if (idx === puzzleIndex) btn.classList.add('is-active');
      const done = solvedPuzzleIds.has(p.id);
      btn.innerHTML = `${done ? '<span class="done-check">✓</span>' : ''}<span>${escapeHtml(p.title)}</span>`;
      btn.addEventListener('click', () => loadBoard(idx));
      puzzleStrip.appendChild(btn);
    });
  }

  function renderMistakes() {
    mistakeDots.innerHTML = '';
    for (let i = 0; i < MAX_MISTAKES; i++) {
      const dot = document.createElement('span');
      dot.className = 'm-dot';
      if (i >= mistakesLeft) dot.classList.add('is-used');
      mistakeDots.appendChild(dot);
    }
  }

  function renderSolvedStack() {
    solvedStack.innerHTML = '';
    solvedGroups.forEach((group) => {
      const row = document.createElement('div');
      row.className = `solved-row tier-${group.tier}`;
      row.innerHTML = `
        <div class="solved-cat">${escapeHtml(group.category)}</div>
        <div class="solved-items">${group.items.map(escapeHtml).join(' · ')}</div>
      `;
      solvedStack.appendChild(row);
    });
  }

  function renderTiles() {
    tileGrid.innerHTML = '';
    remainingTiles.forEach((tile) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tile-btn';
      btn.dataset.text = tile.text;
      if (selected.has(tile.text)) btn.classList.add('is-selected');
      if (hintedTiles.has(tile.text)) btn.classList.add('is-hinted');
      btn.textContent = tile.text;
      btn.addEventListener('click', () => toggleTile(tile.text));
      tileGrid.appendChild(btn);
    });

    deselectBtn.disabled = selected.size === 0 || gameEnded;
    submitBtn.disabled = selected.size !== 4 || gameEnded;
    hintBtn.disabled = remainingTiles.length === 0 || gameEnded;
    shuffleBtn.disabled = remainingTiles.length === 0 || gameEnded;
  }

  function toggleTile(text) {
    if (gameEnded) return;
    if (selected.has(text)) {
      selected.delete(text);
    } else {
      if (selected.size >= 4) return;
      selected.add(text);
    }
    renderTiles();
  }

  function handleSubmit() {
    if (gameEnded || selected.size !== 4) return;

    const chosen = [...selected];
    const sig = [...chosen].sort().join('||');
    if (triedSignatures.has(sig)) {
      showToast('Already tried that combination!');
      return;
    }
    triedSignatures.add(sig);

    const puzzle = PUZZLES[puzzleIndex];
    const tileMap = new Map(remainingTiles.map((t) => [t.text, t.tier]));
    guessHistory.push(chosen.map((txt) => TIER_EMOJIS[tileMap.get(txt) ?? 0]).join(''));

    // Check match against unsolved groups
    const matchedGroup = puzzle.groups.find((g) => chosen.every((txt) => g.items.includes(txt)));
    if (matchedGroup) {
      solvedGroups.push(matchedGroup);
      const matchedSet = new Set(matchedGroup.items);
      remainingTiles = remainingTiles.filter((t) => !matchedSet.has(t.text));
      selected.clear();
      hintedTiles.clear();

      renderSolvedStack();
      renderTiles();

      if (remainingTiles.length === 0) {
        finishBoard(true);
      } else {
        showToast('Clean connection!');
      }
      return;
    }

    // Check "One away!"
    const isOneAway = puzzle.groups.some((g) => chosen.filter((txt) => g.items.includes(txt)).length === 3);
    mistakesLeft -= 1;
    renderMistakes();

    // Shake selected tiles
    chosen.forEach((txt) => {
      const btn = tileGrid.querySelector(`[data-text="${CSS.escape(txt)}"]`);
      if (btn) {
        btn.classList.remove('is-shaking');
        void btn.offsetWidth;
        btn.classList.add('is-shaking');
      }
    });

    if (mistakesLeft <= 0) {
      // Reveal remaining groups in tier order
      const solvedCats = new Set(solvedGroups.map((g) => g.category));
      puzzle.groups
        .filter((g) => !solvedCats.has(g.category))
        .sort((a, b) => a.tier - b.tier)
        .forEach((g) => solvedGroups.push(g));
      remainingTiles = [];
      selected.clear();
      hintedTiles.clear();
      renderSolvedStack();
      renderTiles();
      finishBoard(false);
    } else {
      showToast(isOneAway ? 'One away!' : 'Not quite a match.');
    }
  }

  function giveHint() {
    if (gameEnded || remainingTiles.length === 0) return;
    const puzzle = PUZZLES[puzzleIndex];
    const solvedCats = new Set(solvedGroups.map((g) => g.category));
    const nextGroup = puzzle.groups.find((g) => !solvedCats.has(g.category));
    if (!nextGroup) return;

    hintedTiles = new Set(nextGroup.items.slice(0, 2));
    renderTiles();
    showToast(`Hint highlighted: 2 tiles from "${nextGroup.category}"`);
  }

  function finishBoard(won) {
    gameEnded = true;
    mistakesRow.style.display = 'none';
    actionRow.style.display = 'none';
    endCard.classList.add('is-visible');

    const puzzle = PUZZLES[puzzleIndex];
    if (won) {
      solvedPuzzleIds.add(puzzle.id);
      saveProgress();
      renderPuzzleStrip();
      endTitle.textContent =
        mistakesLeft === MAX_MISTAKES ? 'Flawless Director\'s Sweep!' : `Board Cleared · ${puzzle.title}`;
    } else {
      endTitle.textContent = `Out of Mistakes · ${puzzle.title}`;
    }
    endGrid.textContent = guessHistory.join('\n');
  }

  function loadBoard(idx) {
    puzzleIndex = (idx + PUZZLES.length) % PUZZLES.length;
    const puzzle = PUZZLES[puzzleIndex];

    remainingTiles = shuffle(
      puzzle.groups.flatMap((g) => g.items.map((text) => ({ text, tier: g.tier })))
    );
    solvedGroups = [];
    selected = new Set();
    hintedTiles = new Set();
    mistakesLeft = MAX_MISTAKES;
    triedSignatures = new Set();
    guessHistory = [];
    gameEnded = false;

    boardHeading.innerHTML = `<strong>${escapeHtml(puzzle.title)}</strong> — ${escapeHtml(puzzle.subtitle)}`;
    toastEl.classList.remove('is-visible');
    mistakesRow.style.display = 'flex';
    actionRow.style.display = 'flex';
    endCard.classList.remove('is-visible');

    renderPuzzleStrip();
    renderSolvedStack();
    renderMistakes();
    renderTiles();
  }

  function init() {
    loadProgress();

    shuffleBtn.addEventListener('click', () => {
      remainingTiles = shuffle(remainingTiles);
      renderTiles();
    });

    deselectBtn.addEventListener('click', () => {
      selected.clear();
      renderTiles();
    });

    hintBtn.addEventListener('click', giveHint);
    submitBtn.addEventListener('click', handleSubmit);
    replayBtn.addEventListener('click', () => loadBoard(puzzleIndex));
    nextBoardBtn.addEventListener('click', () => loadBoard(puzzleIndex + 1));

    shareBtn.addEventListener('click', () => {
      const puzzle = PUZZLES[puzzleIndex];
      const text = `CineConnections — ${puzzle.title}\n${guessHistory.join('\n')}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          shareBtn.textContent = 'Copied!';
          window.setTimeout(() => (shareBtn.textContent = 'Copy Grid'), 1600);
        });
      }
    });

    loadBoard(0);
  }

  init();
})();
