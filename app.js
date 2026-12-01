(() => {
  'use strict';

  const STORAGE_LAST_GAME = 'allaboutcine_last_game_v1';

  const GAMES = [
    {
      id: 'cinespotle',
      name: 'CineSpotle',
      src: './games/cinespotle/index.html',
      description: 'Guess the daily or endless mystery movie, TV series & anime.',
      tags: 'Movies · TV Series · Anime',
      shortcut: '1',
      section: 'featured',
      icon: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="2.75" fill="currentColor" stroke="none" />
          <path d="M12 3.5v2.75M12 17.75v2.75M3.5 12h2.75M17.75 12h2.75" />
        </svg>
      `,
    },
    {
      id: 'cinepalette',
      name: 'CinePalette',
      src: './games/cinepalette/index.html',
      description: 'Identify iconic films from extracted color palettes and 3 stills.',
      tags: 'Color Palettes · 3 Stills',
      shortcut: '2',
      section: 'featured',
      icon: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3.5" y="5" width="4.5" height="14" rx="1.5" />
          <rect x="9.75" y="5" width="4.5" height="14" rx="1.5" />
          <rect x="16" y="5" width="4.5" height="14" rx="1.5" />
        </svg>
      `,
    },
    {
      id: 'pickoff',
      name: 'PickOff',
      src: './games/pickoff/index.html',
      description: 'Choice showdowns & personality battles across cinema & anime.',
      tags: 'Movies · TV · Actors · Directors · Anime',
      shortcut: '3',
      section: 'featured',
      icon: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="7.5" height="14" rx="2" />
          <rect x="13.5" y="5" width="7.5" height="14" rx="2" />
          <path d="M10.5 12h3" />
        </svg>
      `,
    },
    {
      id: 'guessasap',
      name: 'GuessASAP',
      src: './games/guessasap/index.html',
      description: '10 progressive clues across 50 seconds for movies, shows & icons.',
      tags: 'Movies · TV · Anime · Actors · Directors',
      shortcut: '4',
      section: 'featured',
      icon: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="13" r="7.5" />
          <path d="M12 9.5V13l2.5 1.75" />
          <path d="M9.5 3h5M12 3v2.5" />
        </svg>
      `,
    },
    {
      id: 'cinetimeline',
      name: 'CineTimeline',
      src: './games/cinetimeline/index.html',
      description: 'Place movies, TV series & anime in exact release-year order.',
      tags: '1,400+ Titles · Daily 10 & Endless',
      shortcut: '5',
      section: 'new',
      isNew: true,
      icon: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M7.5 6v12M16.5 6v12M3 10h4.5M16.5 10H21M3 14h4.5M16.5 14H21" />
        </svg>
      `,
    },
    {
      id: 'directorscut',
      name: "Director's Cut",
      src: './games/directorscut/index.html',
      description: 'Filmography clues, Spot the Impostor & 60s Auteur Blitz.',
      tags: '52 Global, Indian & Anime Auteurs',
      shortcut: '6',
      section: 'new',
      isNew: true,
      icon: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 9h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z" />
          <path d="M4 9l2.5-5h11L20 9" />
          <path d="M9.5 4L8 9M14.5 4L13 9" />
        </svg>
      `,
    },
    {
      id: 'cineconnections',
      name: 'CineConnections',
      src: './games/cineconnections/index.html',
      description: 'Find four hidden groups of four across 12 cinephile boards.',
      tags: '4×4 Grouping · Movies, TV & Anime',
      shortcut: '7',
      section: 'new',
      isNew: true,
      icon: `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
        </svg>
      `,
    },
  ];

  // DOM References
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const brandMenuBtn = document.getElementById('brand-menu-btn');
  const activeGameChip = document.getElementById('active-game-chip');
  const activeGameLabel = document.getElementById('active-game-label');
  const prevGameBtn = document.getElementById('prev-game-btn');
  const nextGameBtn = document.getElementById('next-game-btn');
  const reloadGameBtn = document.getElementById('reload-game-btn');
  const sidebar = document.getElementById('game-sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
  const sidebarReloadBtn = document.getElementById('sidebar-reload-btn');
  const gameNavList = document.getElementById('game-nav-list');
  const gameStage = document.getElementById('game-stage');
  const stageLoader = document.getElementById('stage-loader');
  const loaderTitle = document.getElementById('loader-title');
  const loaderSub = document.getElementById('loader-sub');

  // State
  const framesById = new Map();
  const loadedGames = new Set();
  const navButtonsById = new Map();
  let activeGameId = null;
  let sidebarOpen = false;
  let labelSwapTimer = null;
  let loaderFallbackTimer = null;

  function getGameById(id) {
    return GAMES.find((game) => game.id === id) || null;
  }

  function resolveInitialGameId() {
    const hashId = (window.location.hash || '').replace(/^#/, '').trim().toLowerCase();
    if (getGameById(hashId)) {
      return hashId;
    }
    try {
      const saved = localStorage.getItem(STORAGE_LAST_GAME);
      if (getGameById(saved)) {
        return saved;
      }
    } catch (_) {
      // Ignore storage access restrictions
    }
    return GAMES[0].id;
  }

  function renderSidebarItems() {
    const fragment = document.createDocumentFragment();
    let insertedNewDivider = false;

    GAMES.forEach((game, index) => {
      if (game.section === 'new' && !insertedNewDivider) {
        insertedNewDivider = true;
        const divider = document.createElement('li');
        divider.className = 'sidebar-divider-label';
        divider.setAttribute('aria-hidden', 'true');
        divider.textContent = 'New Originals';
        fragment.appendChild(divider);
      }

      const li = document.createElement('li');
      li.className = 'game-nav-item';
      li.style.setProperty('--index', String(index));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `nav-game-${game.id}`;
      btn.className = 'game-nav-btn';
      btn.dataset.gameId = game.id;
      btn.innerHTML = `
        <span class="game-emblem">${game.icon}</span>
        <span class="game-meta">
          <span class="game-meta-top">
            <span class="game-name">${game.name}</span>
            <span class="game-status">
              <span class="game-warm-dot" title="Loaded in background"></span>
              ${game.isNew ? '<span class="game-new-tag">New</span>' : ''}
              <span class="game-state-tag">Playing</span>
              <span class="game-kbd">${game.shortcut}</span>
            </span>
          </span>
          <p class="game-desc">${game.description}</p>
          <div class="game-tags">${game.tags}</div>
        </span>
      `;

      btn.addEventListener('click', () => {
        selectGame(game.id, { closeMenu: true });
      });

      navButtonsById.set(game.id, btn);
      li.appendChild(btn);
      fragment.appendChild(li);
    });

    gameNavList.appendChild(fragment);
  }

  function setSidebarOpen(nextOpen, { restoreFocus = false } = {}) {
    const target = Boolean(nextOpen);
    if (sidebarOpen === target) return;

    sidebarOpen = target;
    document.body.classList.toggle('sidebar-open', sidebarOpen);
    menuToggleBtn.setAttribute('aria-expanded', String(sidebarOpen));
    menuToggleBtn.setAttribute('aria-label', sidebarOpen ? 'Close games menu' : 'Open games menu');
    sidebar.setAttribute('aria-hidden', String(!sidebarOpen));
    sidebarBackdrop.setAttribute('aria-hidden', String(!sidebarOpen));

    if (sidebarOpen) {
      const activeNavBtn = navButtonsById.get(activeGameId);
      window.setTimeout(() => {
        if (sidebarOpen && activeNavBtn) {
          activeNavBtn.focus({ preventScroll: true });
        }
      }, 90);
    } else if (restoreFocus) {
      menuToggleBtn.focus({ preventScroll: true });
    }
  }

  function toggleSidebar() {
    setSidebarOpen(!sidebarOpen, { restoreFocus: sidebarOpen });
  }

  function showLoader(game, subtitle = 'Preparing stage…') {
    loaderTitle.textContent = `Loading ${game.name}`;
    loaderSub.textContent = subtitle;
    stageLoader.classList.add('is-visible');
    stageLoader.setAttribute('aria-hidden', 'false');
  }

  function hideLoader() {
    window.clearTimeout(loaderFallbackTimer);
    stageLoader.classList.remove('is-visible');
    stageLoader.setAttribute('aria-hidden', 'true');
  }

  function updateActiveLabel(name) {
    if (activeGameLabel.textContent === name) return;
    window.clearTimeout(labelSwapTimer);
    activeGameLabel.classList.add('is-swapping');
    labelSwapTimer = window.setTimeout(() => {
      activeGameLabel.textContent = name;
      activeGameLabel.classList.remove('is-swapping');
    }, 150);
  }

  function syncNavIndicators() {
    GAMES.forEach((game) => {
      const btn = navButtonsById.get(game.id);
      if (!btn) return;
      const isCurrent = game.id === activeGameId;
      if (isCurrent) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
      btn.classList.toggle('is-loaded', loadedGames.has(game.id));
    });
  }

  function attachFrameShortcuts(frame) {
    try {
      const win = frame.contentWindow;
      if (!win || win.__allAboutCineKeysBound) return;
      win.__allAboutCineKeysBound = true;
      win.addEventListener('keydown', handleGlobalKeydown);
    } catch (_) {
      // Safe fallback if browser restricts iframe window access
    }
  }

  function revealFrame(gameId) {
    if (activeGameId !== gameId) return;
    const frame = framesById.get(gameId);
    if (!frame) return;

    hideLoader();
    requestAnimationFrame(() => {
      if (activeGameId !== gameId) return;
      framesById.forEach((el, id) => {
        el.classList.toggle('is-active', id === gameId);
      });
    });
  }

  function createGameFrame(game) {
    const iframe = document.createElement('iframe');
    iframe.className = 'game-frame';
    iframe.id = `frame-${game.id}`;
    iframe.dataset.gameId = game.id;
    iframe.title = `${game.name} — AllAboutCine`;
    iframe.src = game.src;
    iframe.allow = 'clipboard-write; clipboard-read; autoplay; fullscreen';

    iframe.addEventListener('load', () => {
      loadedGames.add(game.id);
      attachFrameShortcuts(iframe);
      syncNavIndicators();
      revealFrame(game.id);
    });

    gameStage.appendChild(iframe);
    framesById.set(game.id, iframe);
    return iframe;
  }

  function armLoaderFallback(gameId, delayMs = 1800) {
    window.clearTimeout(loaderFallbackTimer);
    loaderFallbackTimer = window.setTimeout(() => {
      if (activeGameId === gameId) {
        loadedGames.add(gameId);
        syncNavIndicators();
        revealFrame(gameId);
      }
    }, delayMs);
  }

  function selectGame(gameId, { closeMenu = false, updateHash = true } = {}) {
    const game = getGameById(gameId);
    if (!game) return;

    const alreadyActive = activeGameId === game.id;
    if (closeMenu) {
      setSidebarOpen(false);
    }

    if (alreadyActive && framesById.has(game.id)) {
      revealFrame(game.id);
      return;
    }

    activeGameId = game.id;
    document.title = `${game.name} — AllAboutCine`;
    updateActiveLabel(game.name);
    syncNavIndicators();

    try {
      localStorage.setItem(STORAGE_LAST_GAME, game.id);
    } catch (_) {
      // Ignore storage restrictions
    }

    if (updateHash && window.location.hash !== `#${game.id}`) {
      if (window.history && window.history.pushState) {
        window.history.pushState({ gameId: game.id }, '', `#${game.id}`);
      } else {
        window.location.hash = game.id;
      }
    }

    const existingFrame = framesById.get(game.id);
    if (!existingFrame) {
      framesById.forEach((el) => el.classList.remove('is-active'));
      showLoader(game, 'Preparing stage…');
      createGameFrame(game);
      armLoaderFallback(game.id, 1800);
      return;
    }

    let docReady = false;
    try {
      const rs = existingFrame.contentDocument && existingFrame.contentDocument.readyState;
      docReady = rs === 'complete' || rs === 'interactive';
    } catch (_) {}

    if (loadedGames.has(game.id) || docReady) {
      loadedGames.add(game.id);
      syncNavIndicators();
      revealFrame(game.id);
    } else {
      framesById.forEach((el) => el.classList.remove('is-active'));
      showLoader(game, 'Loading…');
      armLoaderFallback(game.id, 1400);
    }
  }

  function cycleGame(delta) {
    const currentIdx = GAMES.findIndex((g) => g.id === activeGameId);
    const nextIdx = (currentIdx + delta + GAMES.length) % GAMES.length;
    selectGame(GAMES[nextIdx].id);
  }

  function reloadActiveGame() {
    const game = getGameById(activeGameId);
    if (!game) return;

    reloadGameBtn.classList.remove('is-spinning');
    void reloadGameBtn.offsetWidth;
    reloadGameBtn.classList.add('is-spinning');

    const oldFrame = framesById.get(game.id);
    if (oldFrame) {
      oldFrame.classList.remove('is-active');
      oldFrame.remove();
      framesById.delete(game.id);
    }
    loadedGames.delete(game.id);
    syncNavIndicators();

    showLoader(game, 'Restarting game…');
    createGameFrame(game);

    window.clearTimeout(loaderFallbackTimer);
    loaderFallbackTimer = window.setTimeout(() => {
      if (activeGameId === game.id) {
        loadedGames.add(game.id);
        syncNavIndicators();
        revealFrame(game.id);
      }
    }, 2400);
  }

  function handleGlobalKeydown(event) {
    if (event.key === 'Escape' && sidebarOpen) {
      event.preventDefault();
      setSidebarOpen(false, { restoreFocus: true });
      return;
    }

    if (event.altKey && !event.ctrlKey && !event.metaKey) {
      const key = event.key.toLowerCase();
      if (key === 'm') {
        event.preventDefault();
        toggleSidebar();
        return;
      }
      if (key === 'arrowleft') {
        event.preventDefault();
        cycleGame(-1);
        return;
      }
      if (key === 'arrowright') {
        event.preventDefault();
        cycleGame(1);
        return;
      }
      const num = parseInt(key, 10);
      if (num >= 1 && num <= GAMES.length) {
        event.preventDefault();
        selectGame(GAMES[num - 1].id, { closeMenu: true });
      }
    }
  }

  function initSidebarTouchSwipe() {
    let touchStartX = null;
    let touchStartY = null;

    sidebar.addEventListener(
      'touchstart',
      (e) => {
        if (!sidebarOpen || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    sidebar.addEventListener(
      'touchend',
      (e) => {
        if (touchStartX === null || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
        touchStartX = null;
        touchStartY = null;
        if (dx < -55 && dy < 70) {
          setSidebarOpen(false);
        }
      },
      { passive: true }
    );
  }

  function init() {
    renderSidebarItems();
    initSidebarTouchSwipe();

    menuToggleBtn.addEventListener('click', toggleSidebar);
    brandMenuBtn.addEventListener('click', toggleSidebar);
    activeGameChip.addEventListener('click', toggleSidebar);
    sidebarBackdrop.addEventListener('click', () => setSidebarOpen(false));
    sidebarCloseBtn.addEventListener('click', () => setSidebarOpen(false, { restoreFocus: true }));

    prevGameBtn.addEventListener('click', () => cycleGame(-1));
    nextGameBtn.addEventListener('click', () => cycleGame(1));
    reloadGameBtn.addEventListener('click', reloadActiveGame);
    sidebarReloadBtn.addEventListener('click', () => {
      setSidebarOpen(false);
      reloadActiveGame();
    });

    window.addEventListener('keydown', handleGlobalKeydown);
    window.addEventListener('message', (event) => {
      const data = event.data;
      if (data && data.type === 'allaboutcine:switch' && typeof data.gameId === 'string') {
        selectGame(data.gameId, { closeMenu: true });
      }
    });

    window.addEventListener('hashchange', () => {
      const hashId = (window.location.hash || '').replace(/^#/, '').trim().toLowerCase();
      if (getGameById(hashId) && hashId !== activeGameId) {
        selectGame(hashId, { closeMenu: true, updateHash: false });
      }
    });

    const initialId = resolveInitialGameId();
    activeGameLabel.textContent = getGameById(initialId).name;
    selectGame(initialId, { updateHash: false });
  }

  init();
})();
