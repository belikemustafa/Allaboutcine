(() => {
  'use strict';

  // Linked directly to the 4 live original GitHub Pages deployments
  const GAMES = [
    {
      id: 'cinespotle',
      name: 'CineSpotle',
      repo: 'belikemustafa/CineMovies-v2',
      url: 'https://belikemustafa.github.io/CineMovies-v2/',
      description: 'Guess the daily or endless mystery movie, TV series & anime.',
      shortcut: '1',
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
      repo: 'belikemustafa/cinepalette',
      url: 'https://belikemustafa.github.io/cinepalette/',
      description: 'Identify iconic films from extracted color palettes & 3 stills.',
      shortcut: '2',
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
      repo: 'belikemustafa/Choice-game',
      url: 'https://belikemustafa.github.io/Choice-game/',
      description: 'Minimalist instinctual choice & personality showdowns.',
      shortcut: '3',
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
      repo: 'belikemustafa/guessasap',
      url: 'https://belikemustafa.github.io/guessasap/',
      description: '50-second, 10-clue progressive guessing game.',
      shortcut: '4',
      section: 'repos',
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
      repo: 'AllAboutCine Original · 1,400+ Titles',
      url: './games/cinetimeline/index.html',
      description: 'Order movies, TV series & anime by release year on a live reel.',
      shortcut: '5',
      section: 'originals',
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
      repo: 'AllAboutCine Original · 52 Auteurs',
      url: './games/directorscut/index.html',
      description: 'Poster clues, Spot the Impostor & 60s Blitz with director portraits.',
      shortcut: '6',
      section: 'originals',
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
      repo: 'AllAboutCine Original · 12 Boards',
      url: './games/cineconnections/index.html',
      description: '4×4 cinema grouping puzzle across movies, TV, actors & anime.',
      shortcut: '7',
      section: 'originals',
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

  // DOM
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const brandMenuBtn = document.getElementById('brand-menu-btn');
  const activeGameChip = document.getElementById('active-game-chip');
  const activeGameLabel = document.getElementById('active-game-label');
  const openExternalLink = document.getElementById('open-external-link');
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
    return GAMES.find((g) => g.id === id) || null;
  }

  function resolveInitialGameId() {
    const hashId = (window.location.hash || '').replace(/^#/, '').trim().toLowerCase();
    if (getGameById(hashId)) return hashId;
    // Always land on CineSpotle by default
    return 'cinespotle';
  }

  function renderSidebarItems() {
    const fragment = document.createDocumentFragment();
    let insertedDivider = false;

    GAMES.forEach((game, index) => {
      if (game.section === 'originals' && !insertedDivider) {
        insertedDivider = true;
        const divider = document.createElement('li');
        divider.className = 'sidebar-divider-label';
        divider.setAttribute('aria-hidden', 'true');
        divider.textContent = 'AllAboutCine Originals';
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
              <span class="game-warm-dot" title="Loaded"></span>
              ${game.isNew ? '<span class="game-new-tag">New</span>' : ''}
              <span class="game-state-tag">Active</span>
              <span class="game-kbd">${game.shortcut}</span>
            </span>
          </span>
          <p class="game-desc">${game.description}</p>
          <div class="game-repo-tag">${game.repo}</div>
        </span>
      `;
      btn.addEventListener('click', () => selectGame(game.id, { closeMenu: true }));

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
        if (sidebarOpen && activeNavBtn) activeNavBtn.focus({ preventScroll: true });
      }, 90);
    } else if (restoreFocus) {
      menuToggleBtn.focus({ preventScroll: true });
    }
  }

  function toggleSidebar() {
    setSidebarOpen(!sidebarOpen, { restoreFocus: sidebarOpen });
  }

  function showLoader(game) {
    loaderTitle.textContent = `Loading ${game.name}`;
    loaderSub.textContent = `Connecting to ${game.repo}…`;
    stageLoader.classList.add('is-visible');
    stageLoader.setAttribute('aria-hidden', 'false');
  }

  function hideLoader() {
    window.clearTimeout(loaderFallbackTimer);
    stageLoader.classList.remove('is-visible');
    stageLoader.setAttribute('aria-hidden', 'true');
  }

  function armLoaderFallback(gameId, delayMs = 2000) {
    window.clearTimeout(loaderFallbackTimer);
    loaderFallbackTimer = window.setTimeout(() => {
      if (activeGameId === gameId) {
        loadedGames.add(gameId);
        syncNavIndicators();
        revealFrame(gameId);
      }
    }, delayMs);
  }

  function updateActiveLabel(name) {
    if (activeGameLabel.textContent === name) return;
    window.clearTimeout(labelSwapTimer);
    activeGameLabel.classList.add('is-swapping');
    labelSwapTimer = window.setTimeout(() => {
      activeGameLabel.textContent = name;
      activeGameLabel.classList.remove('is-swapping');
    }, 140);
  }

  function syncNavIndicators() {
    GAMES.forEach((game) => {
      const btn = navButtonsById.get(game.id);
      if (!btn) return;
      if (game.id === activeGameId) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
      btn.classList.toggle('is-loaded', loadedGames.has(game.id));
    });
  }

  function revealFrame(gameId) {
    if (activeGameId !== gameId) return;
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
    iframe.title = `${game.name} — ${game.repo}`;
    iframe.src = game.url;
    iframe.allow = 'clipboard-write; clipboard-read; autoplay; fullscreen';

    iframe.addEventListener('load', () => {
      loadedGames.add(game.id);
      syncNavIndicators();
      revealFrame(game.id);
    });

    gameStage.appendChild(iframe);
    framesById.set(game.id, iframe);
    return iframe;
  }

  function selectGame(gameId, { closeMenu = false, updateHash = true } = {}) {
    const game = getGameById(gameId);
    if (!game) return;

    const alreadyActive = activeGameId === game.id;
    if (closeMenu) setSidebarOpen(false);
    if (alreadyActive && framesById.has(game.id)) {
      revealFrame(game.id);
      return;
    }

    activeGameId = game.id;
    document.title = `${game.name} — AllAboutCine`;
    updateActiveLabel(game.name);
    openExternalLink.href = game.url;
    syncNavIndicators();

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
      showLoader(game);
      createGameFrame(game);
      armLoaderFallback(game.id, 2200);
      return;
    }

    if (loadedGames.has(game.id)) {
      revealFrame(game.id);
    } else {
      framesById.forEach((el) => el.classList.remove('is-active'));
      showLoader(game);
      armLoaderFallback(game.id, 1400);
    }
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

    showLoader(game);
    createGameFrame(game);
    armLoaderFallback(game.id, 2200);
  }

  function initSidebarTouchSwipe() {
    let startX = null;
    let startY = null;
    sidebar.addEventListener(
      'touchstart',
      (e) => {
        if (!sidebarOpen || e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true }
    );
    sidebar.addEventListener(
      'touchend',
      (e) => {
        if (startX === null || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = Math.abs(e.changedTouches[0].clientY - startY);
        startX = null;
        startY = null;
        if (dx < -55 && dy < 70) setSidebarOpen(false);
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
    reloadGameBtn.addEventListener('click', reloadActiveGame);
    sidebarReloadBtn.addEventListener('click', () => {
      setSidebarOpen(false);
      reloadActiveGame();
    });

    window.addEventListener('keydown', (event) => {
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
        const num = parseInt(key, 10);
        if (num >= 1 && num <= GAMES.length) {
          event.preventDefault();
          selectGame(GAMES[num - 1].id, { closeMenu: true });
        }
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
