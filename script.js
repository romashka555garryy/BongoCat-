
(() => {
  const STORAGE_KEY = 'bongo-cat-deluxe-v17';
  const INTRO_MIN_MS = 2200;
  const AUTO_BG_MS = 120000;
  const CLICK_COOLDOWN_MS = 95;
  const BOOST_THRESHOLD = 8;
  const BOOST_MS = 6500;
  const FINALE_SCORE = 12000;
  const MUSIC_CANDIDATES = ['assets/music/music.mp3', 'assets/music/loop.mp3', 'assets/music/bgm.mp3', 'assets/music/bgm.ogg', 'assets/music/theme.mp3', 'assets/music/theme.ogg'];
  const SFX_PATHS = {
    tap: ['assets/sounds/tap.mp3'],
    shock: ['assets/sounds/shock.mp3'],
    money: ['assets/sounds/money.mp3'],
    ydar: ['assets/sounds/ydar.mp3'],
    meny: ['assets/sounds/meny.mp3']
  };
  const SHOP_BOOSTS = [
    { id: 'double15', name: { ru: 'Клик x2 на 15 минут', en: 'x2 clicks for 15 min' }, price: 720, kind: 'double', duration: 15 * 60 * 1000, illustration: ['assets/boosts/repo.png'], description: { ru: 'Удваивает силу клика и награды.', en: 'Doubles click power and rewards.' } },
    { id: 'space15', name: { ru: 'Пробел бурст 15 секунд', en: 'Space burst for 15 sec' }, price: 560, kind: 'space', duration: 15 * 1000, illustration: ['assets/boosts/repo2.png'], description: { ru: 'Удержание пробела даёт всплеск монет.', en: 'Holding Space gives a short coin burst.' } },
    { id: 'coinboost', name: { ru: 'Монетный дождь', en: 'Coin Rain' }, price: 1280, kind: 'coins', duration: 30 * 1000, illustration: ['assets/boosts/repo3.png'], description: { ru: 'На 30 секунд немного повышает доход.', en: 'Slightly boosts earnings for 30 seconds.' } }
  ];

  const TEXT = {
    ru: {
      play: 'Играть',
      next: 'Дальше',
      back: 'Назад',
      settings: 'Настройки',
      author: 'Made with ChatGPT',
      shop: 'Магазин',
      worlds: 'Миры',
      mini: 'Мини-игры',
      menu: 'Главное меню',
      close: 'Закрыть',
      buy: 'Купить',
      equip: 'Выбрать',
      owned: 'Куплено',
      pin: 'Закрепить',
      unpin: 'Открепить',
      locked: 'Закрыто',
      notEnough: 'Недостаточно монет',
      saved: 'Сохранено',
      resetAsk: 'Сбросить весь прогресс?',
      returnIntro: 'Вернуться в начало',
      blackStyle: 'Чёрный стиль',
      open: 'Открыть'
    },
    en: {
      play: 'Play',
      next: 'Next',
      back: 'Back',
      settings: 'Settings',
      author: 'Made with ChatGPT',
      shop: 'Shop',
      worlds: 'Worlds',
      mini: 'Mini games',
      menu: 'Main menu',
      close: 'Close',
      buy: 'Buy',
      equip: 'Equip',
      owned: 'Owned',
      pin: 'Pin',
      unpin: 'Unpin',
      locked: 'Locked',
      notEnough: 'Not enough coins',
      saved: 'Saved',
      resetAsk: 'Reset all progress?',
      returnIntro: 'Return to start',
      blackStyle: 'Black style',
      open: 'Open'
    }
  };

  const INTRO_PAGES = [
    'Привет. Меня зовут Пушок. Это моя история. Я когда-то жил дома, где было тепло и спокойно. У меня были люди, которых я считал своими. Один из них был особенно добрым — с ним я чувствовал себя в безопасности.',
    'Но со временем всё изменилось. Жизнь у людей стала сложнее, и однажды я оказался там, где всё стало чужим и непонятным. Потом — на улице. Я не понял, что произошло. Просто в один момент мой мир стал большим, холодным и шумным.',
    'Но я не сдался. Я начал свой путь — искать то место, где снова будет тепло. Где меня будут ждать. Где я снова почувствую, что я дома.',
    'И теперь я иду вперёд. Может быть, мой дом всё ещё где-то есть. Может быть, мой человек всё ещё меня помнит. Если ты это читаешь — возможно, ты сможешь мне помочь найти дорогу обратно.\n\nМяу.'
  ];

  const FINAL_PAGES = [
    'Прошло много времени с того дня, как я оказался один. Я видел холодные улицы, тёмные переулки и бесконечные дороги.',
    'Иногда было страшно. Иногда казалось, что сил больше не осталось. Но я продолжал идти. На своём пути я встретил много всего: шумные города, дождливые ночи и тех, кто тоже искал своё место в этом мире.',
    'Были дни, когда мне хотелось просто остановиться. Но где-то глубоко внутри я помнил тепло своего дома и голос человека, который когда-то гладил меня и называл хорошим котиком.',
    'Именно это помогало мне двигаться дальше. Путь был тяжёлым. Очень тяжёлым. Но однажды я увидел знакомую улицу, знакомый забор и дверь, которую я никогда не смог бы забыть.',
    'Сначала я не поверил. Я просто стоял и смотрел. Сердце билось так быстро, будто хотело выпрыгнуть наружу. А потом дверь открылась...',
    '— Пушок?.. Это был он. Мой хозяин. Он узнал меня сразу, несмотря на долгий путь, усталость и следы дороги. А я узнал его по голосу — тому самому, который всё это время хранил моя память.',
    'Он опустился на колени и крепко прижал меня к себе. И впервые за долгое время я снова почувствовал себя дома. Спасибо тебе, мой верный друг. Ты был рядом, помог пройти этот путь и вернул меня туда, где мне хорошо. Мяу.'
  ];

  const state = loadState();
  state.introPage = 0;
  state.selectedWorldId = state.selectedWorldId || 'world1';
  const dom = {};
  const assets = {
    imageCache: new Map(),
    missingLogged: new Set(),
    catCache: new Map(),
    dogCache: new Map(),
    bgCache: new Map(),
    worldCache: new Map(),
    fallbackCache: new Map(),
    sfxCache: new Map()
  };

  const runtime = {
    scene: 'intro',
    introReady: false,
    introPage: state.introPage || 0,
    lastClickAt: 0,
    boostUntil: 0,
    clickStreak: 0,
    musicOn: false,
    audioCtx: null,
    masterGain: null,
    musicGain: null,
    musicTimer: null,
    musicAudio: null,
    musicLoadPromise: null,
    musicMode: 'synth',
    bgTimer: null,
    raf: 0,
    activeMini: null,
    mini: null,
    finalShown: false,
    finalMode: 'story',
    finalPage: 0,
    fpsAccumulator: 0,
    lastFrame: performance.now(),
    catSpeechTimer: 0,
    introMinWaitTimer: 0,
    loadingTimer: 0,
    loadingProgress: 0,
    bootComplete: false,
    pressedKeys: new Set(),
    stageHintText: ''
  };

  const cycleBackgroundIds = ['day', 'evening', 'night', 'morning'];

  init();

  function init() {
    cacheDom();
    bindUi();
    applySettingsToDom();
    runtime.stageHintText = getHint();
    applyScene('loading');
    startBootSequence();
  }

  function cacheDom() {
    const ids = [
      'backgroundLayer', 'backgroundFade', 'fxLayer', 'toastLayer',
      'loadingScene', 'loadingBarFill', 'loadingStatus',
      'introScene', 'introPageText', 'introPrevButton', 'introNextButton', 'introPlayButton',
      'introSettingsButton', 'introAuthorButton',
      'gameScene', 'hudCoins', 'hudScore', 'hudWorldName', 'hudBoost', 'hudBoostBar', 'hudComboValue', 'hudComboFill', 'hudProgressFill',
      'hudWorldProgress', 'hudBackgroundName', 'hudBest', 'catStage', 'catSpeech', 'catImage', 'catFallback',
      'worldArt', 'stageHint', 'gameSettingsButton', 'gameMenuButton', 'gameWorldsButton', 'gameShopButton', 'gameMiniButton', 'musicDockButton',
      'hotbarWorldStatus',
      'shopModal', 'worldsModal', 'worldDetailModal', 'settingsModal', 'miniModal', 'musicModal', 'finalModal', 'promoModal',
      'shopCats', 'shopBoosts', 'worldsGrid', 'worldDetailImage', 'worldDetailTitle', 'worldDetailDesc', 'worldDetailGoal', 'worldDetailStatus', 'worldDetailAction',
      'musicFileInput', 'musicPanelVolume', 'musicPanelSpeed', 'musicStatus', 'musicToggleButton', 'musicResetButton', 'musicCloseButton', 'musicLibraryList', 'musicVisualizer',
      'settingVolume', 'settingMusic', 'settingFullscreen', 'settingFps', 'settingEffects', 'settingLanguage', 'settingMotion',
      'resetButton', 'settingsPromoButton', 'settingsCloseButton',
      'miniHub', 'miniViewport', 'miniCloseButton',
      'finalText', 'finalTitle', 'finalPrevButton', 'finalNextButton', 'finalCloseButton', 'finalCatImage', 'finalCatFallback',
      'promoCommand', 'promoStatus', 'promoActivateButton', 'promoDeactivateButton', 'promoCloseButton', 'hotbarFill'
    ];
    for (const id of ids) dom[id] = document.getElementById(id);
    dom.introButtons = [dom.introPrevButton, dom.introNextButton, dom.introPlayButton];
  }

  function t(key) {
    const lang = state.settings.language || 'ru';
    return (TEXT[lang] && TEXT[lang][key]) || TEXT.ru[key] || key;
  }

  function resolveText(value) {
    if (!value) return '';
    if (typeof value === 'string') return value;
    const lang = state.settings.language || 'ru';
    return value[lang] || value.ru || value.en || '';
  }

  function cloneDefaultState() {
    return {
      coins: 0,
      score: 0,
      bestScore: 0,
      level: 1,
      xp: 0,
      catId: 'kot',
      selectedWorldId: 'world1',
      selectedBackgroundId: 'day',
      pinnedBackgroundId: null,
      ownedCats: { kot: true },
      ownedBackgrounds: {},
      settings: { ...window.APP_SETTINGS_DEFAULTS },
      introPage: 0,
      introSeen: false,
      finalSeen: false,
      finalPage: 0,
      audioUnlocked: false,
      boostUntil: 0,
      clickStreak: 0,
      lastClickAt: 0,
      totalScore: 0,
      activeWorldId: 'world1',
      maxUnlockedWorld: 0,
      promoActive: false,
      promoSnapshot: null,
      autoBgIndex: 0,
      shopTab: 'cats',
      boosts: { doubleUntil: 0, spaceUntil: 0, coinUntil: 0 },
      musicTrackName: '',
      musicTrackId: null,
      musicLibrary: [],
      version: 17
    };
  }

  function loadState() {
    const base = cloneDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      const merged = { ...base, ...saved };
      merged.settings = { ...base.settings, ...(saved.settings || {}) };
      merged.ownedCats = { ...base.ownedCats, ...(saved.ownedCats || {}) };
      merged.ownedBackgrounds = { ...base.ownedBackgrounds, ...(saved.ownedBackgrounds || {}) };
      merged.boosts = { ...base.boosts, ...(saved.boosts || {}) };
      merged.introPage = Math.max(0, saved.introPage || 0);
      return merged;
    } catch (err) {
      console.warn('[save] load failed', err);
      return base;
    }
  }

  function saveState(showToast = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (showToast) toast(t('saved'));
    } catch (err) {
      console.warn('[save] save failed', err);
    }
  }

  function persistSoon() {
    clearTimeout(persistSoon.timer);
    persistSoon.timer = setTimeout(saveState, 450);
  }

  function toast(text, timeout = 1200) {
    const now = Date.now();
    const msg = String(text || '');
    if (runtime.lastToast === msg && (now - runtime.lastToastAt) < 900) return;
    runtime.lastToast = msg;
    runtime.lastToastAt = now;
    const n = document.createElement('div');
    n.className = 'toast';
    n.textContent = msg;
    dom.toastLayer.appendChild(n);
    while (dom.toastLayer.children.length > 3) dom.toastLayer.removeChild(dom.toastLayer.firstElementChild);
    requestAnimationFrame(() => n.classList.add('show'));
    setTimeout(() => {
      n.classList.remove('show');
      setTimeout(() => n.remove(), 180);
    }, timeout);
  }

  function startBootSequence() {
    runtime.loadingProgress = 0;
    renderLoading(0, 'Проверяем картинки...');
    const fakeSteps = [12, 28, 44, 61, 77, 88, 96];
    let i = 0;
    runtime.loadingTimer = setInterval(() => {
      if (i < fakeSteps.length) {
        renderLoading(fakeSteps[i], i < fakeSteps.length - 1 ? 'Подгружаем сцены...' : 'Готовим старт...');
        i += 1;
      }
    }, 140);

    Promise.allSettled([
      preloadVisibleAssets(),
      loadMusicLibrary(),
      delay(1200)
    ]).then(() => {
      clearInterval(runtime.loadingTimer);
      renderLoading(100, 'Готово');
      setTimeout(() => {
        hideLoading();
        applyScene('intro');
        state.introPage = 0;
        renderIntro(true);
        refreshActiveBackground(true);
        runtime.bootComplete = true;
        runtime.raf = requestAnimationFrame(loop);
        setInterval(() => saveState(false), 8000);
      }, 320);
    }).catch(() => {
      clearInterval(runtime.loadingTimer);
      renderLoading(100, 'Готово');
      setTimeout(() => {
        hideLoading();
        applyScene('intro');
        state.introPage = 0;
        renderIntro(true);
        refreshActiveBackground(true);
        runtime.bootComplete = true;
        runtime.raf = requestAnimationFrame(loop);
        setInterval(() => saveState(false), 8000);
      }, 320);
    });
  }

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function renderLoading(percent, status) {
    if (!dom.loadingScene) return;
    dom.loadingScene.classList.remove('hidden');
    dom.loadingScene.setAttribute('aria-hidden', 'false');
    dom.loadingBarFill.style.width = `${clamp(percent, 0, 100)}%`;
    dom.loadingStatus.textContent = status || 'Загрузка...';
  }

  function hideLoading() {
    if (!dom.loadingScene) return;
    dom.loadingScene.classList.add('hidden');
    dom.loadingScene.setAttribute('aria-hidden', 'true');
  }

  function bindUi() {
    dom.introPrevButton.addEventListener('click', () => {
      if (state.introPage > 0) {
        state.introPage -= 1;
        renderIntro(true);
        persistSoon();
      }
    });

    dom.introNextButton.addEventListener('click', () => {
      if (state.introPage < INTRO_PAGES.length - 1) {
        state.introPage += 1;
        renderIntro(true);
        persistSoon();
      }
    });

    dom.introPlayButton.addEventListener('click', () => {
      if (state.introPage < INTRO_PAGES.length - 1) return;
      startGame();
    });

    dom.introSettingsButton.addEventListener('click', () => openModal('settings'));
    dom.introAuthorButton.addEventListener('click', () => openAuthor());

    dom.catStage.addEventListener('pointerdown', onCatClick);

    dom.gameSettingsButton.addEventListener('click', () => openModal('settings'));
    dom.gameMenuButton.dataset.sfx = 'none';
    dom.gameMenuButton.addEventListener('click', () => goToIntro());
    dom.gameWorldsButton.addEventListener('click', () => {
      renderWorlds();
      openModal('worlds');
    });
    dom.gameShopButton.addEventListener('click', () => {
      renderShop();
      openModal('shop');
    });
    dom.gameMiniButton.addEventListener('click', () => {
      renderMiniHub();
      openModal('mini');
    });
    dom.musicDockButton?.addEventListener('click', () => openModal('music'));
    dom.musicToggleButton?.addEventListener('click', toggleMusicPlayback);
    dom.musicResetButton?.addEventListener('click', resetMusicSource);
    dom.musicFileInput?.addEventListener('change', handleMusicFilePick);
    dom.musicPanelVolume?.addEventListener('input', () => {
      state.settings.music = Number(dom.musicPanelVolume.value || 0);
      syncAudio();
      renderMusicPanel();
      renderHud();
      persistSoon();
    });
    dom.musicPanelSpeed?.addEventListener('input', () => {
      state.settings.musicRate = Number(dom.musicPanelSpeed.value || 1);
      syncAudio();
      renderMusicPanel();
      persistSoon();
    });

    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });

    document.querySelectorAll('.modal').forEach(modal => {
      modal.addEventListener('click', e => {
        if (e.target.classList.contains('modal-backdrop')) closeModal(modal.id.replace('Modal', ''));
      });
    });

    document.querySelectorAll('[data-shop-tab]').forEach(tab => {
      tab.addEventListener('click', () => switchShopTab(tab.dataset.shopTab));
    });

    document.querySelectorAll('[data-mini-start]').forEach(btn => {
      btn.addEventListener('click', () => startMiniGame(btn.dataset.miniStart));
    });

    dom.miniCloseButton.addEventListener('click', () => closeModal('mini'));
    dom.worldDetailAction?.addEventListener('click', () => {
      const id = dom.worldDetailAction.dataset.worldId;
      const world = getWorld(id);
      if (world) {
        if (selectWorld(world)) {
          closeModal('worldDetail');
          closeModal('worlds');
          renderAll();
        }
      }
    });

    dom.promoActivateButton.addEventListener('click', activatePromoCode);
    dom.promoDeactivateButton.addEventListener('click', deactivatePromoCode);
    dom.promoCloseButton.addEventListener('click', () => closeModal('promo'));

    dom.settingVolume.addEventListener('input', e => {
      state.settings.volume = parseFloat(e.target.value);
      syncAudio();
      persistSoon();
    });
    dom.settingMusic.addEventListener('input', e => {
      state.settings.music = parseFloat(e.target.value);
      syncAudio();
      persistSoon();
    });
    dom.settingFullscreen.addEventListener('change', e => {
      state.settings.fullscreen = !!e.target.checked;
      applyFullscreen();
      persistSoon();
    });
    dom.settingFps.addEventListener('change', e => {
      state.settings.fpsLimit = parseInt(e.target.value, 10);
      persistSoon();
    });
    dom.settingEffects.addEventListener('change', e => {
      state.settings.effectsQuality = e.target.value;
      persistSoon();
    });
    dom.settingLanguage.addEventListener('change', e => {
      state.settings.language = e.target.value;
      renderAll();
      persistSoon();
    });
    dom.settingMotion.addEventListener('change', e => {
      state.settings.reducedMotion = !!e.target.checked;
      document.documentElement.style.setProperty('--motion', state.settings.reducedMotion ? '.4' : '1');
      persistSoon();
    });

    dom.resetButton.addEventListener('click', resetProgress);
    dom.settingsPromoButton.addEventListener('click', () => openModal('promo'));
    dom.settingsCloseButton.addEventListener('click', () => closeModal('settings'));

    dom.finalPrevButton?.addEventListener('click', () => {
      if (runtime.finalMode !== 'story') return;
      runtime.finalPage = Math.max(0, (runtime.finalPage || 0) - 1);
      renderFinal();
    });
    dom.finalNextButton?.addEventListener('click', () => {
      if (runtime.finalMode === 'story') {
        if ((runtime.finalPage || 0) < FINAL_PAGES.length - 1) {
          runtime.finalPage += 1;
          renderFinal();
        } else {
          runtime.finalMode = 'farewell';
          renderFinal();
        }
        return;
      }
      if (runtime.finalMode === 'farewell') {
        runtime.finalMode = 'credits';
        renderFinal();
        return;
      }
      wipeProgressAndReturn();
    });
    dom.finalCloseButton.addEventListener('click', () => {
      wipeProgressAndReturn();
    });

    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp, { passive: false });
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('resize', () => {
      if (runtime.activeMini) resizeMiniCanvas();
    });

    document.addEventListener('click', e => {
      const btn = e.target?.closest?.('button');
      if (!btn || btn.disabled) return;
      const sfx = btn.dataset?.sfx;
      if (sfx === 'none') return;
      const key = sfx === 'menu' ? 'meny' : (sfx === 'click' ? 'tap' : (sfx === 'money' ? 'money' : 'ydar'));
      playSfx(key);
    }, true);
  }

  function onKeyUp(e) {
    runtime.pressedKeys.delete(e.code);
    if (e.code === 'Space') stopSpaceBurst();
  }

  function adminChordActive() {
    const alt = runtime.pressedKeys.has('AltLeft') || runtime.pressedKeys.has('AltRight');
    return runtime.pressedKeys.has('KeyF') && runtime.pressedKeys.has('KeyG') && runtime.pressedKeys.has('Space') && alt;
  }

  function isTypingTarget(target) {
    const node = target || document.activeElement;
    if (!node || node === document.body) return false;
    const tag = (node.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || node.isContentEditable;
  }

  function onKeyDown(e) {
    if (isTypingTarget(e.target)) {
      if (e.key === 'Escape') {
        const open = getOpenModal();
        if (open) closeModal(open);
      }
      if (e.key === 'Enter' && !dom.promoModal.classList.contains('hidden')) {
        activatePromoCode();
      }
      return;
    }

    runtime.pressedKeys.add(e.code);

    if (runtime.scene === 'final') {
      if (e.key === 'Escape') e.preventDefault();
      return;
    }

    if (adminChordActive()) {
      e.preventDefault();
      openModal('promo');
      renderPromo();
      setTimeout(() => dom.promoCommand?.focus(), 0);
      return;
    }
    if (e.repeat) return;
    if (e.code === 'Escape') {
      const open = getOpenModal();
      if (open) {
        closeModal(open);
        e.preventDefault();
        return;
      }
      if (runtime.scene === 'game') {
        goToIntro();
        e.preventDefault();
        return;
      }
      return;
    }

    if ((e.code === 'Space' || e.key === ' ') && runtime.scene === 'game') {
      e.preventDefault();
      onCatClick();
      if (Date.now() < (state.boosts?.spaceUntil || 0)) startSpaceBurst();
      return;
    }

    if (runtime.activeMini === 'fish') {
      if (e.code === 'Space') {
        miniFishBurst();
      }
    }
  }

  function getOpenModal() {
    const ids = ['shopModal', 'worldsModal', 'worldDetailModal', 'settingsModal', 'miniModal', 'musicModal', 'finalModal', 'promoModal'];
    return ids.find(id => !dom[id].classList.contains('hidden')) || null;
  }

  function normalizeModalId(name) {
    if (!name) return null;
    return name.endsWith('Modal') ? name : `${name}Modal`;
  }

  function openModal(name) {
    ['shopModal', 'worldsModal', 'worldDetailModal', 'settingsModal', 'miniModal', 'musicModal', 'finalModal', 'promoModal'].forEach(id => closeModalById(id));
    const id = normalizeModalId(name);
    const modal = dom[id];
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    const base = id.replace('Modal', '');
    if (base === 'settings') renderSettings();
    if (base === 'shop') renderShop();
    if (base === 'worlds') renderWorlds();
    if (base === 'mini') renderMiniHub();
    if (base === 'music') renderMusicPanel();
    if (base === 'final') renderFinal();
    if (base === 'promo') { renderPromo(); setTimeout(() => dom.promoCommand?.focus(), 0); }
    if (base === 'worldDetail') renderWorldDetail();
  }

  function closeModal(name) {
    const id = normalizeModalId(name);
    closeModalById(id);
    if (id === 'miniModal') stopMiniGame();
    if (id === 'worldDetailModal') { if (dom.worldDetailAction) dom.worldDetailAction.dataset.worldId = ''; }
  }

  function closeModalById(id) {
    const modal = dom[id];
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }

  function renderPromo() {
    if (!dom.promoModal) return;
    dom.promoCommand.value = '';
    dom.promoStatus.textContent = state.promoActive ? 'Активно' : 'Закрыто';
    dom.promoDeactivateButton.disabled = !state.promoActive;
    setTimeout(() => dom.promoCommand?.focus(), 0);
  }

  function activatePromoCode() {
    const value = normalizePromoCode(dom.promoCommand.value);
    if (value !== 'BONGACAT') {
      toast('Неверный промокод');
      return;
    }
    if (!state.promoActive) {
      state.promoSnapshot = JSON.parse(JSON.stringify({
        coins: state.coins,
        score: state.score,
        totalScore: state.totalScore,
        bestScore: state.bestScore,
        level: state.level,
        xp: state.xp,
        catId: state.catId,
        selectedWorldId: state.selectedWorldId,
        activeWorldId: state.activeWorldId,
        maxUnlockedWorld: state.maxUnlockedWorld,
        ownedCats: state.ownedCats,
        ownedBackgrounds: state.ownedBackgrounds,
        boosts: state.boosts,
        pinnedBackgroundId: state.pinnedBackgroundId,
        settings: state.settings,
        musicLibrary: state.musicLibrary
      }));
    }
    state.promoActive = true;
    state.coins = Math.max(state.coins, 100000);
    state.maxUnlockedWorld = window.APP_WORLDS_DATA.length - 1;
    for (const cat of window.APP_CATS_DATA) state.ownedCats[cat.id] = true;
    state.activeWorldId = state.activeWorldId || window.APP_WORLDS_DATA[0]?.id;
    state.selectedWorldId = state.activeWorldId;
    renderAll();
    closeModal('promo');
    persistSoon();
    toast('Промокод активирован');
  }

  function deactivatePromoCode() {
    if (!state.promoActive) return;
    if (state.promoSnapshot) {
      const snap = state.promoSnapshot;
      state.coins = snap.coins;
      state.score = snap.score;
      state.totalScore = snap.totalScore;
      state.bestScore = snap.bestScore;
      state.level = snap.level;
      state.xp = snap.xp;
      state.catId = snap.catId;
      state.selectedWorldId = snap.selectedWorldId;
      state.activeWorldId = snap.activeWorldId;
      state.maxUnlockedWorld = snap.maxUnlockedWorld;
      state.ownedCats = snap.ownedCats;
      state.ownedBackgrounds = snap.ownedBackgrounds;
      state.boosts = snap.boosts;
      state.pinnedBackgroundId = snap.pinnedBackgroundId;
      state.settings = snap.settings;
      state.musicLibrary = snap.musicLibrary;
    }
    state.promoActive = false;
    state.promoSnapshot = null;
    renderAll();
    closeModal('promo');
    persistSoon();
    toast('Промокод деактивирован');
  }

  function renderAll() {
    refreshUnlockedWorlds({ silent: true });
    renderIntro();
    renderHud();
    renderSettings();
    renderShop();
    renderWorlds();
    renderPromo();
    renderMusicPanel();
    refreshActiveBackground(true);
    updateGameVisuals().catch(() => {});
  }

  function applyScene(scene) {
    runtime.scene = scene;
    dom.loadingScene?.classList.toggle('hidden', scene !== 'loading');
    dom.introScene.classList.toggle('hidden', scene !== 'intro');
    dom.gameScene.classList.toggle('hidden', scene !== 'game');
  }

  function renderIntro(force = false) {
    const atLast = state.introPage >= INTRO_PAGES.length - 1;
    dom.introPageText.textContent = INTRO_PAGES[state.introPage || 0];
    dom.introPrevButton.disabled = state.introPage <= 0;
    dom.introPrevButton.classList.toggle('hidden', state.introPage <= 0);
    dom.introNextButton.classList.toggle('hidden', atLast);
    dom.introPlayButton.classList.toggle('hidden', !atLast);
    dom.introPlayButton.disabled = !atLast;
    dom.introPlayButton.textContent = t('play');
    dom.introPrevButton.textContent = t('back');
    dom.introNextButton.textContent = t('next');
    dom.introSettingsButton.textContent = t('settings');
    dom.introAuthorButton.textContent = t('author');
    if (force) {
      dom.introPageText.classList.remove('page-flip');
      void dom.introPageText.offsetWidth;
      dom.introPageText.classList.add('page-flip');
    }
  }

  function renderHud() {
    dom.hudCoins.textContent = fmt(state.coins);
    dom.hudScore.textContent = fmt(state.score);
    dom.hudBest.textContent = fmt(state.bestScore);

    const world = getCurrentWorld();
    const target = Math.max(1, Number(getWorldGoal(world) || 1000));
    const progress = clamp(state.score || 0, 0, target);
    const pct = Math.min(100, (progress / target) * 100);
    if (dom.hudProgressFill) dom.hudProgressFill.style.width = `${pct}%`;
    if (dom.hotbarFill) dom.hotbarFill.style.width = `${pct}%`;
    if (dom.hotbarWorldStatus) dom.hotbarWorldStatus.textContent = `${Math.round(pct)}%`;
    dom.hudWorldProgress.textContent = `${fmt(progress)} / ${fmt(target)}`;
    dom.hudWorldName.textContent = resolveText(world.name);

    const boostActive = Date.now() < runtime.boostUntil;
    const shopBoostActive = Date.now() < (state.boosts?.doubleUntil || 0);
    const coinBoostActive = Date.now() < (state.boosts?.coinUntil || 0);
    const boostLabel = boostActive || shopBoostActive ? `x${boostActive && shopBoostActive ? 4 : 2}` : coinBoostActive ? 'x1.5' : 'x1';
    if (dom.hudBoost) dom.hudBoost.textContent = boostLabel;
    if (dom.hudBoostBar) dom.hudBoostBar.textContent = boostLabel;
    if (dom.hudComboValue) dom.hudComboValue.textContent = String(runtime.clickStreak || 0);
    if (dom.hudComboFill) dom.hudComboFill.style.width = `${Math.min(100, (runtime.clickStreak || 0) / BOOST_THRESHOLD * 100)}%`;
    dom.hudBackgroundName.textContent = resolveText(world.name) || t('blackStyle');
    if (!runtime.stageHintText) runtime.stageHintText = getHint();
    dom.stageHint.textContent = runtime.stageHintText;
  }

  function renderSettings() {
    dom.settingVolume.value = state.settings.volume;
    dom.settingMusic.value = state.settings.music;
    dom.settingFullscreen.checked = !!state.settings.fullscreen;
    dom.settingFps.value = String(state.settings.fpsLimit || 60);
    dom.settingEffects.value = state.settings.effectsQuality || 'high';
    dom.settingLanguage.value = state.settings.language || 'ru';
    dom.settingMotion.checked = !!state.settings.reducedMotion;
  }

function renderShop() {
    if (!dom.shopCats) return;
    dom.shopCats.innerHTML = '';
    if (dom.shopBoosts) dom.shopBoosts.innerHTML = '';
    const currentCat = getCurrentCat().id;

    for (const cat of window.APP_CATS_DATA) {
      const owned = !!state.ownedCats[cat.id];
      const active = currentCat === cat.id;
      const card = document.createElement('article');
      card.className = 'item-card';
      card.innerHTML = `
        <div class="item-hero">
          <div class="item-preview">
            <img data-cat-preview="${cat.id}" alt="${escapeHtml(resolveText(cat.name))}" />
            <div data-cat-fallback="${cat.id}" class="cat-fallback">${escapeHtml(cat.fallback || '🐱')}</div>
          </div>
          <div class="overlay"></div>
        </div>
        <div class="item-body">
          <div class="item-row">
            <div>
              <h4>${escapeHtml(resolveText(cat.name))}</h4>
              <div class="item-meta">${escapeHtml(resolveText(cat.description))}<br>${escapeHtml(`Сила клика: ${cat.power || 1}`)}</div>
            </div>
            <div class="item-price">${cat.price ? `${fmt(cat.price)} ₵` : '0 ₵'}</div>
          </div>
          <div class="item-actions">
            <button class="btn btn-primary" data-cat-action="${owned ? 'equip' : 'buy'}" data-id="${cat.id}">${owned ? (active ? t('owned') : t('equip')) : t('buy')}</button>
          </div>
        </div>
      `;
      dom.shopCats.appendChild(card);
      const img = card.querySelector(`[data-cat-preview="${cat.id}"]`);
      const fb = card.querySelector(`[data-cat-fallback="${cat.id}"]`);
      resolveCatSprite(cat).then(url => {
        img.src = url;
        img.style.display = 'block';
        fb.style.display = 'none';
      });
    }

    if (dom.shopBoosts) {
      for (const boost of SHOP_BOOSTS) {
        const activeUntil = boost.kind === 'double' ? (state.boosts?.doubleUntil || 0) : boost.kind === 'space' ? (state.boosts?.spaceUntil || 0) : (state.boosts?.coinUntil || 0);
        const active = Date.now() < activeUntil;
        const card = document.createElement('article');
        card.className = 'boost-card';
        card.innerHTML = `
          <div class="boost-illustration">
            <div class="boost-art-shell">
              <img alt="" data-boost-art="${boost.id}" class="boost-art" />
            </div>
          </div>
          <div class="boost-head">
            <h4>${escapeHtml(resolveText(boost.name))}</h4>
            <div class="item-price">${fmt(boost.price)} ₵</div>
          </div>
          <div class="item-meta">${escapeHtml(resolveText(boost.description))}</div>
          <div class="boost-meta">${active ? 'Активно' : `Длительность: ${Math.ceil(boost.duration / 1000)}с`}</div>
          <div class="item-actions">
            <button class="btn btn-primary" data-boost-buy="${boost.id}">${active ? 'Продлить' : 'Купить'}</button>
          </div>
        `;
        dom.shopBoosts.appendChild(card);
        const img = card.querySelector('[data-boost-art]');
        const path = (boost.illustration || [])[0];
        if (img && path) {
          resolveSprite(path, 'ui', resolveText(boost.name)).then(src => {
            img.src = src;
          });
        }
      }
    }

    dom.shopCats.querySelectorAll('[data-cat-action]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const cat = getCat(btn.dataset.id);
        if (!cat) return;
        if (btn.dataset.catAction === 'buy') {
          if (state.coins < cat.price) return toast(t('notEnough'));
          state.coins -= cat.price;
          state.ownedCats[cat.id] = true;
        }
        state.catId = cat.id;
        unlockAudio();
        renderAll();
        persistSoon();
      });
    });

    dom.shopBoosts?.querySelectorAll('[data-boost-buy]').forEach(btn => {
      btn.addEventListener('click', () => buyBoost(btn.dataset.boostBuy));
    });
  }

  function switchShopTab(tab) {
    renderShop();
  }

  function getBoostById(id) {
    return SHOP_BOOSTS.find(boost => boost.id === id) || null;
  }

  function getBoostUntil(boost) {
    if (!boost) return 0;
    if (boost.kind === 'double') return state.boosts?.doubleUntil || 0;
    if (boost.kind === 'space') return state.boosts?.spaceUntil || 0;
    return state.boosts?.coinUntil || 0;
  }

  function setBoostUntil(boost, until) {
    if (!boost) return;
    if (!state.boosts) state.boosts = { doubleUntil: 0, spaceUntil: 0, coinUntil: 0 };
    if (boost.kind === 'double') state.boosts.doubleUntil = until;
    else if (boost.kind === 'space') state.boosts.spaceUntil = until;
    else state.boosts.coinUntil = until;
  }

  function buyBoost(boostId) {
    const boost = getBoostById(boostId);
    if (!boost) return;
    const now = Date.now();
    const activeUntil = getBoostUntil(boost);
    if (state.coins < boost.price) {
      toast(t('notEnough'));
      return;
    }
    state.coins -= boost.price;
    const startFrom = Math.max(now, activeUntil);
    setBoostUntil(boost, startFrom + boost.duration);
    renderHud();
    renderShop();
    persistSoon();
    toast(`${resolveText(boost.name)} ${activeUntil > now ? 'продлено' : 'куплено'}`);
  }

function renderWorlds() {
    dom.worldsGrid.innerHTML = '';
    const current = getCurrentWorld();
    for (const world of window.APP_WORLDS_DATA) {
      const unlocked = isWorldUnlocked(world);
      const remaining = Math.max(0, Number(world.threshold || 0) - Number(state.score || 0));
      const card = document.createElement('article');
      card.className = `world-card ${unlocked ? 'is-open' : 'is-locked'}`;
      card.dataset.worldCard = world.id;
      card.innerHTML = `
        <div class="world-card-hero">
          <img data-world-art="${world.id}" alt="${escapeHtml(resolveText(world.name))}" />
          <div class="world-card-gradient"></div>
          <div class="world-card-badge">${unlocked ? 'Открыт' : t('locked')}</div>
        </div>
        <div class="world-body">
          <div class="world-row">
            <div>
              <h4>${escapeHtml(resolveText(world.name))}</h4>
              <div class="item-meta">${escapeHtml(resolveText(world.speech[0]))}</div>
            </div>
            <div class="item-price">${world.threshold ? `${fmt(world.threshold)} pts` : '0 pts'}</div>
          </div>
          <p class="world-desc">${escapeHtml(resolveText(world.speech[0]))}</p>
          <div class="world-actions">
            <button class="btn ${unlocked ? 'btn-primary' : ''}" data-world-select="${world.id}" ${unlocked ? '' : 'disabled'}>${unlocked ? (current.id === world.id ? 'Текущий' : t('open')) : `${t('locked')} / ${fmt(world.threshold)}`}</button>
          </div>
        </div>
      `;
      dom.worldsGrid.appendChild(card);
      const img = card.querySelector(`[data-world-art="${world.id}"]`);
      resolveWorldArt(world).then(url => { img.src = url; });
      card.addEventListener('dblclick', () => openWorldDetail(world.id));
    }

    dom.worldsGrid.querySelectorAll('[data-world-select]').forEach(btn => {
      btn.addEventListener('click', () => {
        const world = getWorld(btn.dataset.worldSelect || btn.getAttribute('data-world-select'));
        if (!world) return;
        if (!selectWorld(world)) return toast(t('locked'));
        closeModal('worlds');
        renderAll();
      });
    });
  }

  function openWorldDetail(worldId) {
    openModal('worldDetail');
    renderWorldDetail(worldId);
  }

  function renderWorldDetail(worldId = dom.worldDetailAction?.dataset.worldId || state.selectedWorldId) {
    const world = getWorld(worldId) || getCurrentWorld();
    if (!world) return;
    const unlocked = isWorldUnlocked(world);
    const remaining = Math.max(0, Number(world.threshold || 0) - Number(state.score || 0));
    dom.worldDetailTitle.textContent = resolveText(world.name);
    dom.worldDetailDesc.textContent = resolveText(world.speech[0]);
    dom.worldDetailStatus.textContent = unlocked ? (world.finale ? 'Финальный мир' : 'Открыт') : 'Закрыт';
    dom.worldDetailGoal.textContent = unlocked ? '0' : fmt(remaining);
    dom.worldDetailAction.textContent = unlocked ? (state.activeWorldId === world.id ? 'Текущий мир' : 'Открыть') : `${t('locked')} / ${fmt(remaining)}`;
    dom.worldDetailAction.disabled = !unlocked;
    dom.worldDetailAction.dataset.worldId = world.id;
    if (dom.worldDetailImage) {
      resolveWorldArt(world).then(url => { dom.worldDetailImage.src = url; });
    }
  }

  function renderMiniHub() {
    dom.miniViewport.classList.add('hidden');
    dom.miniViewport.innerHTML = '';
    dom.miniHub.classList.remove('hidden');
    dom.miniCloseButton.textContent = t('close');
  }

  function openAuthor() {
    unlockAudio();
    const url = 'https://chat.openai.com/';
    try {
      if (window.electron && typeof window.electron.openExternal === 'function') {
        window.electron.openExternal(url);
        return;
      }
    } catch (err) {
      console.warn(err);
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function startGame() {
    state.introSeen = true;
    runtime.scene = 'game';
    applyScene('game');
    unlockAudio();
    ensureMusic();
    state.activeWorldId = state.activeWorldId || window.APP_WORLDS_DATA[0]?.id || 'world1';
    runtime.activeWorldId = state.activeWorldId;
    runtime.stageHintText = 'Кликайте по коту, чтобы двигаться дальше.';
    renderAll();
    updateGameVisuals().catch(() => {});
    speak('Мяу. Игра началась.');
    persistSoon();
  }

  function goToIntro() {
    playSfx('meny');
    stopMiniGame();
    closeAllModals();
    runtime.scene = 'intro';
    applyScene('intro');
    state.introPage = 0;
    renderIntro(true);
    persistSoon();
  }

  function closeAllModals() {
    ['shopModal', 'worldsModal', 'worldDetailModal', 'settingsModal', 'miniModal', 'musicModal', 'finalModal', 'promoModal'].forEach(id => closeModalById(id));
    stopMiniGame();
  }

  function resetProgress() {
    if (!confirm(t('resetAsk'))) return;
    runtime.finalMode = 'story';
    runtime.finalPage = 0;
    const fresh = cloneDefaultState();
    Object.keys(state).forEach(key => delete state[key]);
    Object.assign(state, fresh);
    localStorage.removeItem(STORAGE_KEY);
    applySettingsToDom();
    renderAll();
    refreshActiveBackground(true);
    toast('Готово');
    persistSoon();
  }

  function wipeProgressAndReturn() {
    playSfx('meny');
    runtime.finalMode = 'story';
    runtime.finalPage = 0;
    const fresh = cloneDefaultState();
    Object.keys(state).forEach(key => delete state[key]);
    Object.assign(state, fresh);
    localStorage.removeItem(STORAGE_KEY);
    applySettingsToDom();
    renderAll();
    applyScene('intro');
    state.introPage = 0;
    renderIntro(true);
    refreshActiveBackground(true);
    toast('Coming Soon');
  }

  function speak(text) {
    const normalized = ensureMeow(text);
    dom.catSpeech.textContent = normalized;
    dom.catSpeech.classList.add('is-visible');
    clearTimeout(runtime.catSpeechTimer);
    runtime.catSpeechTimer = setTimeout(() => dom.catSpeech.classList.remove('is-visible'), 1400);
  }

  function speakWorld(world) {
    const phrase = choice(world.speech);
    speak(resolveText(phrase));
  }

  function ensureMeow(text) {
    const value = String(text || '').trim();
    if (!value) return 'Мяу.';
    return /мяу/i.test(value) ? value : `${value.replace(/[.!?…\s]+$/, '')} мяу.`;
  }

  function getCat(id = state.catId) {
    return window.APP_CATS_DATA.find(cat => cat.id === id) || window.APP_CATS_DATA[0];
  }

  function getCurrentCat() {
    return getCat(state.catId);
  }

  function getBackground(id = state.selectedBackgroundId) {
    const list = window.APP_BACKGROUNDS_DATA || [];
    return list.find(bg => bg.id === id) || null;
  }

  function getWorld(id = state.selectedWorldId) {
    return window.APP_WORLDS_DATA.find(w => w.id === id) || window.APP_WORLDS_DATA[0];
  }

  function getCurrentWorld() {
    const active = getWorld(state.activeWorldId) || getWorld(state.selectedWorldId);
    if (active) return active;
    const unlocked = window.APP_WORLDS_DATA[Math.max(0, state.maxUnlockedWorld || 0)] || window.APP_WORLDS_DATA[0];
    return unlocked || window.APP_WORLDS_DATA[0];
  }

  function getWorldIndex(id) {
    return window.APP_WORLDS_DATA.findIndex(w => w.id === id);
  }

  function getWorldGoal(world = getCurrentWorld()) {
    if (!world) return 1000;
    if (world.finalThreshold) return Number(world.finalThreshold || 1000);
    const idx = getWorldIndex(world?.id);
    if (idx < 0) return 1000;
    const next = window.APP_WORLDS_DATA[idx + 1];
    return next ? Number(next.threshold || 1000) : Number(world?.threshold || 1000);
  }

  function normalizePromoCode(value) {
    return String(value || '').replace(/\s+/g, '').toUpperCase();
  }

  function refreshUnlockedWorlds({ silent = false } = {}) {
    const prev = state.maxUnlockedWorld || 0;
    let unlocked = 0;
    const score = Number(state.score || 0);
    for (let i = 1; i < window.APP_WORLDS_DATA.length; i++) {
      if (score >= Number(window.APP_WORLDS_DATA[i].threshold || 0)) unlocked = i;
      else break;
    }
    if (state.promoActive) unlocked = window.APP_WORLDS_DATA.length - 1;
    state.maxUnlockedWorld = Math.max(prev, unlocked);
    if (!silent && state.maxUnlockedWorld > prev) {
      const world = window.APP_WORLDS_DATA[state.maxUnlockedWorld];
      if (world) toast(`${resolveText(world.name)} открыт`);
    }
  }

  function isWorldUnlocked(world) {
    if (!world) return false;
    if (state.promoActive) return true;
    const idx = getWorldIndex(world.id);
    return idx >= 0 && idx <= (state.maxUnlockedWorld || 0);
  }

  function selectWorld(world, { resetScore = true, silent = false } = {}) {
    if (!world) return false;
    if (!isWorldUnlocked(world) && !state.promoActive) return false;
    state.activeWorldId = world.id;
    state.selectedWorldId = world.id;
    runtime.stageHintText = choice([
      'Кликайте по коту, чтобы заработать монеты.',
      'Миры открываются по очкам.',
      'Полоса в хотбаре заполняется слева направо.',
      'Музыку можно загрузить и сохранить.',
      'Промокод прячется в настройках.'
    ]);
    if (resetScore) state.score = 0;
    runtime.clickStreak = 0;
    runtime.boostUntil = 0;
    runtime.finalShown = false;
    refreshActiveBackground(true, world).catch(() => {});
    updateGameVisuals(world).catch(() => {});
    renderHud();
    if (!silent) speakWorld(world);
    persistSoon();
    return true;
  }

  function getActiveBackground() {
    const world = getCurrentWorld();
    if (!world) return null;
    return {
      id: world.id,
      name: world.name,
      image: world.art,
      label: resolveText(world.name)
    };
  }

  function getActiveBackgroundId() {
    return getActiveBackground()?.id || 'world1';
  }

  async function refreshActiveBackground(instant = false, forcedWorld = null) {
    const world = forcedWorld || getCurrentWorld();
    dom.hudBackgroundName.textContent = world ? resolveText(world.name) : t('blackStyle');
    if (world) {
      const url = await resolveWorldArt(world);
      setBackground(url, instant);
    } else {
      setBackground(null, instant);
    }
  }

  function setBackground(url, instant = false) {
    if (!url) {
      document.documentElement.style.setProperty('--bg-image', 'none');
      return;
    }
    if (!instant) dom.backgroundFade.classList.add('is-active');
    document.documentElement.style.setProperty('--bg-image', `url("${url}")`);
    setTimeout(() => dom.backgroundFade.classList.remove('is-active'), instant ? 0 : 220);
  }

  async function preloadVisibleAssets() {
    const tasks = [];
    tasks.push(resolveCatSprite(getCat()));
    const bg = getActiveBackground();
    if (bg) tasks.push(resolveSprite(bg.image, 'world', bg.label || resolveText(bg.name)));
    const world = getCurrentWorld();
    if (world) tasks.push(resolveWorldArt(world));
    for (const car of ['assets/cars/car1.jpg', 'assets/cars/car2.jpg', 'assets/cars/car3.jpg']) {
      tasks.push(resolveSprite(car, 'car'));
    }
    for (const boostImg of ['assets/boosts/repo.png', 'assets/boosts/repo2.png', 'assets/boosts/repo3.png']) {
      tasks.push(resolveSprite(boostImg, 'ui', 'boost'));
    }
    await Promise.allSettled(tasks);
  }

  async function resolveSprite(src, kind = 'generic', label = '') {
    const cache = kind === 'cat' ? assets.catCache : kind === 'dog' ? assets.dogCache : assets.imageCache;
    const key = src;
    if (cache.has(key)) return cache.get(key);
    const url = await loadAssetUrl(src, { label, kind });
    let finalUrl = url;
    if (kind === 'cat' || kind === 'dog') {
      if (!isFallbackData(url)) {
        finalUrl = await trimSprite(url, { label, kind });
      }
    }
    cache.set(key, finalUrl);
    return finalUrl;
  }

  async function resolveCatSprite(cat) {
    return resolveSprite(cat.image, 'cat', resolveText(cat.name));
  }

  async function resolveDogSprite(src) {
    return resolveSprite(src, 'dog', 'dog');
  }

  async function resolveBackgroundSprite(bg) {
    const key = bg.image;
    if (assets.bgCache.has(key)) return assets.bgCache.get(key);
    const url = await loadAssetUrl(bg.image, { label: resolveText(bg.name), kind: 'bg' });
    assets.bgCache.set(key, url);
    return url;
  }

  async function resolveWorldArt(world) {
    const key = world.art || world.backgroundId;
    if (assets.worldCache.has(key)) return assets.worldCache.get(key);
    const source = world.art || (getBackground(world.backgroundId)?.image || '');
    const url = await loadAssetUrl(source, { label: resolveText(world.name), kind: 'world' });
    assets.worldCache.set(key, url);
    return url;
  }

  function getSfxPath(name) {
    const candidates = SFX_PATHS[name] || [];
    return candidates.find(Boolean) || null;
  }

  function playSfx(name, volume = 1) {
    const src = getSfxPath(name);
    if (!src) return;
    try {
      let base = assets.sfxCache.get(src);
      if (!base) {
        base = new Audio(src);
        base.preload = 'auto';
        assets.sfxCache.set(src, base);
      }
      const node = base.cloneNode(true);
      node.volume = Math.max(0, Math.min(1, (state.settings.volume ?? 0.6) * volume));
      const p = node.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (err) {
      console.warn('[sfx]', name, err);
    }
  }

  async function updateGameVisuals(forcedWorld = null) {
    const cat = getCat();
    dom.catFallback.textContent = cat.fallback || '🐱';
    const catUrl = await resolveCatSprite(cat);
    dom.catImage.src = catUrl;
    dom.catImage.style.display = 'block';
    dom.catFallback.style.display = 'none';

    const world = forcedWorld || getCurrentWorld();
    if (world) {
      const worldUrl = await resolveWorldArt(world);
      dom.backgroundLayer.style.backgroundImage = `url("${worldUrl}")`;
      dom.hudBackgroundName.textContent = resolveText(world.name);
    }
  }

  function isFallbackData(url) {
    return typeof url === 'string' && url.startsWith('data:image/svg+xml');
  }

  function makeFallbackSvg(label, kind = 'asset') {
    const safe = String(label || kind || 'asset').replace(/[<>&"]/g, '').slice(0, 28);
    const key = `${kind}:${safe}`;
    if (assets.fallbackCache.has(key)) return assets.fallbackCache.get(key);
    const accent = kind === 'cat' ? '#8cc8ff' : kind === 'dog' ? '#d4dbe8' : kind === 'world' ? '#9fe3b5' : '#8da7d8';
    const bg = kind === 'bg' ? '#121721' : '#171b25';
    const svg = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${accent}" stop-opacity=".85"/>
            <stop offset="100%" stop-color="${bg}" stop-opacity="1"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#g)"/>
        <circle cx="250" cy="170" r="140" fill="rgba(255,255,255,.06)"/>
        <circle cx="930" cy="610" r="190" fill="rgba(255,255,255,.05)"/>
        <text x="50%" y="46%" text-anchor="middle" fill="#fff" font-size="64" font-weight="800" font-family="Inter, Arial">${safe}</text>
        <text x="50%" y="57%" text-anchor="middle" fill="rgba(255,255,255,.74)" font-size="28" font-family="Inter, Arial">fallback</text>
      </svg>`
    )}`;
    assets.fallbackCache.set(key, svg);
    return svg;
  }

  async function loadAssetUrl(src, meta = {}) {
    if (!src) return makeFallbackSvg(meta.label || 'missing', meta.kind || 'asset');
    const key = `${meta.kind || 'asset'}:${src}`;
    if (assets.imageCache.has(key)) return assets.imageCache.get(key);

    const candidatePaths = buildCandidatePaths(src);
    let loaded = null;
    for (const path of candidatePaths) {
      loaded = await loadImage(path);
      if (loaded) {
        assets.imageCache.set(key, path);
        return path;
      }
    }

    logMissing(src, meta.kind);
    const fallback = makeFallbackSvg(meta.label || pathToName(src), meta.kind || 'asset');
    assets.imageCache.set(key, fallback);
    return fallback;
  }

  function buildCandidatePaths(src) {
    const list = [src];
    const swapExt = (p) => p.replace(/\.(png|jpe?g)$/i, ext => /png$/i.test(ext) ? '.jpg' : '.png');
    const file = String(src || '').split('/').pop();
    const folders = ['assets/cats/', 'assets/worlds/', 'assets/cars/', 'assets/music/', 'assets/boosts/', 'assets/ui/', 'assets/animations/'];

    if (file) {
      for (const folder of folders) list.push(folder + file);
    }

    if (/fon(\d+)\.(png|jpg|jpeg)$/i.test(src)) {
      const m = src.match(/fon(\d+)\.(png|jpg|jpeg)$/i);
      if (m) {
        const num = m[1];
        list.push(src.replace(`fon${num}`, `fog${num}`));
        list.push(swapExt(src));
      }
    }
    if (/fog(\d+)\.(png|jpg|jpeg)$/i.test(src)) {
      const m = src.match(/fog(\d+)\.(png|jpg|jpeg)$/i);
      if (m) list.push(src.replace(`fog${m[1]}`, `fon${m[1]}`));
    }
    if (/world(\d+)\.(jpg|png|jpeg)$/i.test(src)) {
      const m = src.match(/world(\d+)\.(jpg|png|jpeg)$/i);
      if (m) {
        list.push(src.replace(m[0], `fon${m[1]}.jpg`));
        list.push(src.replace(m[0], `fon${m[1]}.png`));
      }
    }
    if (/kot(\d*)\.(jpg|png|jpeg)$/i.test(src)) {
      const m = src.match(/kot(\d*)\.(jpg|png|jpeg)$/i);
      if (m && m[1]) list.push(src.replace(m[0], `cat${m[1]}.png`));
    }
    return [...new Set(list)];
  }

  function pathToName(src) {
    return String(src || 'asset').split('/').pop().replace(/\.[^.]+$/, '');
  }

  function logMissing(src, kind) {
    const key = `${kind || 'asset'}:${src}`;
    if (assets.missingLogged.has(key)) return;
    assets.missingLogged.add(key);
    console.warn(`[asset missing] ${kind || 'asset'} -> ${src}`);
  }

  function loadImage(src) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function loadDrawableImage(src) {
    return new Promise(resolve => {
      if (!src) return resolve(null);
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function trimSprite(src, meta = {}) {
    if (!src) return makeFallbackSvg(meta.label || 'missing', meta.kind || 'asset');
    try {
      const img = await loadImage(src);
      if (!img) return makeFallbackSvg(meta.label || pathToName(src), meta.kind || 'asset');
      if (img.width < 4 || img.height < 4) return src;
      const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, w, h);
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      const bg = sampleEdgeColor(data, w, h);
      const threshold = 44;
      const visited = new Uint8Array(w * h);
      const queue = [];
      const push = (x, y) => {
        if (x < 0 || y < 0 || x >= w || y >= h) return;
        const idx = y * w + x;
        if (visited[idx]) return;
        const off = idx * 4;
        if (colorDistance(data[off], data[off + 1], data[off + 2], bg[0], bg[1], bg[2]) <= threshold) {
          visited[idx] = 1;
          queue.push(idx);
        }
      };
      for (let x = 0; x < w; x += 2) {
        push(x, 0); push(x, h - 1);
      }
      for (let y = 0; y < h; y += 2) {
        push(0, y); push(w - 1, y);
      }
      while (queue.length) {
        const idx = queue.pop();
        const x = idx % w;
        const y = Math.floor(idx / w);
        push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
      }
      for (let i = 0; i < w * h; i++) {
        const off = i * 4;
        if (visited[i]) data[off + 3] = 0;
        else {
          const d = colorDistance(data[off], data[off + 1], data[off + 2], bg[0], bg[1], bg[2]);
          if (d <= threshold + 10) data[off + 3] = Math.max(0, data[off + 3] - 120);
        }
      }
      ctx.putImageData(imageData, 0, 0);
      return canvas.toDataURL('image/png');
    } catch (err) {
      console.warn('[trim] failed', err);
      return src;
    }
  }

  function sampleEdgeColor(data, w, h) {
    const samples = [];
    const step = Math.max(2, Math.floor(Math.min(w, h) / 32));
    for (let x = 0; x < w; x += step) {
      samples.push(pixelAt(data, w, x, 0));
      samples.push(pixelAt(data, w, x, h - 1));
    }
    for (let y = 0; y < h; y += step) {
      samples.push(pixelAt(data, w, 0, y));
      samples.push(pixelAt(data, w, w - 1, y));
    }
    if (!samples.length) return [255, 255, 255];
    const avg = samples.reduce((acc, s) => {
      acc[0] += s[0]; acc[1] += s[1]; acc[2] += s[2];
      return acc;
    }, [0, 0, 0]);
    return avg.map(v => v / samples.length);
  }

  function pixelAt(data, w, x, y) {
    const idx = (y * w + x) * 4;
    return [data[idx], data[idx + 1], data[idx + 2]];
  }

  function colorDistance(r1, g1, b1, r2, g2, b2) {
    return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
  }

  function fmt(n) {
    return Number(n || 0).toLocaleString(state.settings.language === 'en' ? 'en-US' : 'ru-RU');
  }

  function getHint() {
    const hints = [
      'Кликайте по коту, чтобы заработать монеты.',
      'Миры меняются по очкам и по выбору.',
      'Полоса в хотбаре заполняется слева направо.',
      'Музыку можно загрузить в библиотеку и сохранить.',
      'Зажатый пробел больше не спамит клики.'
    ];
    return choice(hints);
  }

  function choice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function onCatClick() {
    if (runtime.scene !== 'game') return;
    const now = performance.now();
    if (now - runtime.lastClickAt < CLICK_COOLDOWN_MS) return;
    runtime.lastClickAt = now;
    unlockAudio();
    ensureMusic();
    playSfx('tap');

    if (now - (state.lastClickAt || 0) < 1200) runtime.clickStreak += 1;
    else runtime.clickStreak = 1;
    state.lastClickAt = now;

    if (runtime.clickStreak >= BOOST_THRESHOLD) {
      runtime.boostUntil = now + BOOST_MS;
      runtime.clickStreak = 0;
      toast('x2 активен');
    }

    const comboBoost = now < runtime.boostUntil ? 2 : 1;
    const shopBoost = now < (state.boosts?.doubleUntil || 0) ? 2 : 1;
    const coinBoost = now < (state.boosts?.coinUntil || 0) ? 1.5 : 1;
    const power = getCatPower();
    const gain = Math.max(1, Math.round(power * comboBoost * shopBoost * coinBoost));
    state.score += gain;
    state.totalScore += gain;
    state.coins += gain;
    refreshUnlockedWorlds();
    state.xp += gain;
    state.bestScore = Math.max(state.bestScore, state.score);
    maybeLevelUp();
    playClickSound(getCat());
    pulseCat(gain);
    spawnClickFx(gain);
    updateWorldState();
    renderHud();
    persistSoon();
  }

  function getCatPower() {
    return Number(getCat()?.power || 1);
  }

  function maybeLevelUp() {

    const need = state.level * 40;
    if (state.xp >= need) {
      state.level += 1;
      state.xp -= need;
      toast(`Уровень ${state.level}!`);
    }
  }

  function pulseCat(mult = 1) {
    dom.catStage.classList.remove('hit');
    void dom.catStage.offsetWidth;
    dom.catStage.classList.add('hit');
    if (Math.random() < 0.18) {
      speak(choice([
        'Мяу. Отличный удар.',
        'Мяу. Ещё один точный клик.',
        'Мяу. Лапа работает.',
        'Мяу. Монеты идут.'
      ]));
    }
  }

  function spawnClickFx(mult) {
    const el = document.createElement('div');
    el.className = 'float-label';
    el.textContent = mult > 1 ? `+${mult} ✦` : '+1';
    el.style.left = `${45 + Math.random() * 10}%`;
    el.style.top = `${48 + Math.random() * 10}%`;
    el.style.fontSize = mult > 1 ? '1.45rem' : '1.1rem';
    dom.fxLayer.appendChild(el);
    const dx = rand(-18, 18);
    const dy = rand(-80, -120);
    el.animate([
      { transform: 'translate(0,0)', opacity: 0 },
      { transform: 'translate(0,-4px)', opacity: 1, offset: 0.12 },
      { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 }
    ], { duration: 900, easing: 'cubic-bezier(.2,.8,.2,1)' });
    setTimeout(() => el.remove(), 930);
  }

  function updateWorldState() {
    const world = getCurrentWorld();
    refreshUnlockedWorlds();
    const finaleTarget = Number(world?.finalThreshold || world?.threshold || 0);
    if (world && world.finale && state.score >= finaleTarget && !runtime.finalShown) {
      runtime.finalShown = true;
      setTimeout(() => {
        showFinal();
      }, 650);
    }
  }

  function playClickSound(cat) {
    if (!runtime.audioCtx || !state.settings.volume) return;
    const cfg = cat.sound || { base: 220, wave: 'sine' };
    const freq = cfg.base + rand(-12, 12);
    tone(freq, 0.07, cfg.wave, 0.09);
    setTimeout(() => tone(freq * 1.42, 0.05, 'sine', 0.03), 22);
  }

  function ensureAudio() {
    if (runtime.audioCtx) return runtime.audioCtx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    runtime.audioCtx = new AC();
    runtime.masterGain = runtime.audioCtx.createGain();
    runtime.musicGain = runtime.audioCtx.createGain();
    runtime.musicGain.connect(runtime.masterGain);
    runtime.masterGain.connect(runtime.audioCtx.destination);
    runtime.masterGain.gain.value = state.settings.volume;
    runtime.musicGain.gain.value = state.settings.music * 0.28;
    return runtime.audioCtx;
  }

  function unlockAudio() {
    if (state.audioUnlocked) return;
    state.audioUnlocked = true;
    const ctx = ensureAudio();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  }

  function syncAudio() {
    ensureAudio();
    if (runtime.masterGain) runtime.masterGain.gain.value = state.settings.volume;
    if (runtime.musicGain) runtime.musicGain.gain.value = state.settings.music * 0.28;
    if (runtime.musicAudio) {
      runtime.musicAudio.volume = state.settings.music;
      runtime.musicAudio.playbackRate = state.settings.musicRate || 1;
    }
    if (!state.settings.music) stopMusic();
    else ensureMusic();
  }

  function tone(freq, dur = 0.08, type = 'sine', gainValue = 0.05) {
    const ctx = ensureAudio();
    if (!ctx || !state.settings.volume) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(runtime.masterGain);
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  async function ensureMusic() {
    if (!state.audioUnlocked || !state.settings.music) return;
    ensureAudio();
    if (!runtime.audioCtx) return;

    if (runtime.musicAudio) {
      runtime.musicAudio.volume = state.settings.music;
      runtime.musicAudio.loop = true;
      runtime.musicAudio.playbackRate = state.settings.musicRate || 1;
      runtime.musicOn = true;
      runtime.musicAudio.play().catch(() => {});
      return;
    }

    if (runtime.musicLoadPromise) return runtime.musicLoadPromise;

    runtime.musicLoadPromise = loadExternalMusicTrack().then(audio => {
      runtime.musicLoadPromise = null;
      if (audio) {
        runtime.musicAudio = audio;
        runtime.musicMode = 'file';
        runtime.musicOn = true;
        stopSynthMusic();
        audio.volume = state.settings.music;
        audio.loop = true;
        audio.playbackRate = state.settings.musicRate || 1;
        audio.play().catch(() => {});
        return true;
      }
      runtime.musicMode = 'synth';
      runtime.musicOn = true;
      startSynthMusic();
      return false;
    }).catch(() => {
      runtime.musicLoadPromise = null;
      runtime.musicMode = 'synth';
      runtime.musicOn = true;
      startSynthMusic();
      return false;
    });

    return runtime.musicLoadPromise;
  }

  function stopMusic() {
    runtime.musicOn = false;
    clearInterval(runtime.musicTimer);
    runtime.musicTimer = null;
    if (runtime.musicAudio) {
      runtime.musicAudio.pause();
      runtime.musicAudio.currentTime = 0;
    }
  }

  function startSynthMusic() {
    if (runtime.musicTimer) return;
    playMusicStep();
    const rate = Math.max(0.5, Math.min(1.5, state.settings.musicRate || 1));
    runtime.musicTimer = setInterval(() => {
      if (runtime.musicOn && state.settings.music && runtime.musicMode !== 'file') playMusicStep();
    }, Math.max(240, 760 / rate));
  }

  function stopSynthMusic() {
    clearInterval(runtime.musicTimer);
    runtime.musicTimer = null;
  }

  const MUSIC_DB_NAME = 'bongo-cat-deluxe-music';
  const MUSIC_STORE_NAME = 'tracks';

  function openMusicDb() {
    if (!('indexedDB' in window)) return Promise.resolve(null);
    return new Promise(resolve => {
      const request = indexedDB.open(MUSIC_DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(MUSIC_STORE_NAME)) {
          db.createObjectStore(MUSIC_STORE_NAME, { keyPath: 'id', autoIncrement: true });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => {
        console.warn('[music] db open failed', request.error);
        resolve(null);
      };
    });
  }

  async function withMusicDb(mode, fn) {
    const db = await openMusicDb();
    if (!db) return null;
    try {
      return await fn(db);
    } finally {
      db.close();
    }
  }

  async function loadMusicLibrary() {
    const tracks = await withMusicDb('readonly', db => new Promise(resolve => {
      const tx = db.transaction(MUSIC_STORE_NAME, 'readonly');
      const req = tx.objectStore(MUSIC_STORE_NAME).getAll();
      req.onsuccess = () => resolve((req.result || []).map(track => ({
        id: track.id,
        name: track.name,
        size: track.size,
        type: track.type,
        addedAt: track.addedAt,
        active: state.musicTrackId === track.id
      })));
      req.onerror = () => {
        console.warn('[music] library load failed', req.error);
        resolve([]);
      };
    }));
    state.musicLibrary = Array.isArray(tracks) ? tracks : [];
    if (state.musicTrackId && !state.musicLibrary.some(t => t.id === state.musicTrackId)) {
      state.musicTrackId = null;
      state.musicTrackName = '';
    }
    renderMusicPanel();
    return state.musicLibrary;
  }

  async function getMusicTrackRecord(id) {
    if (!id) return null;
    return withMusicDb('readonly', db => new Promise(resolve => {
      const tx = db.transaction(MUSIC_STORE_NAME, 'readonly');
      const req = tx.objectStore(MUSIC_STORE_NAME).get(Number(id));
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => {
        console.warn('[music] track read failed', req.error);
        resolve(null);
      };
    }));
  }

  async function saveMusicTrackToLibrary(file) {
    if (!file) return null;
    return withMusicDb('readwrite', db => new Promise(resolve => {
      const tx = db.transaction(MUSIC_STORE_NAME, 'readwrite');
      const req = tx.objectStore(MUSIC_STORE_NAME).add({
        name: file.name,
        size: file.size,
        type: file.type || 'audio/mpeg',
        addedAt: Date.now(),
        blob: file
      });
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => {
        console.warn('[music] save failed', req.error);
        resolve(null);
      };
    }));
  }

  async function removeMusicTrack(id) {
    return withMusicDb('readwrite', db => new Promise(resolve => {
      const tx = db.transaction(MUSIC_STORE_NAME, 'readwrite');
      const req = tx.objectStore(MUSIC_STORE_NAME).delete(Number(id));
      req.onsuccess = () => resolve(true);
      req.onerror = () => {
        console.warn('[music] delete failed', req.error);
        resolve(false);
      };
    }));
  }

  function audioFromSource(src) {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.loop = true;
    audio.volume = state.settings.music;
    audio.playbackRate = state.settings.musicRate || 1;
    audio.src = src;
    return audio;
  }

  function audioFromBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    if (runtime.customMusicUrl) URL.revokeObjectURL(runtime.customMusicUrl);
    runtime.customMusicUrl = url;
    const audio = audioFromSource(url);
    runtime.musicTrackLabel = name || 'Custom track';
    return audio;
  }

  async function loadExternalMusicTrack() {
    if (state.musicTrackId) {
      const rec = await getMusicTrackRecord(state.musicTrackId);
      if (rec?.blob) return audioFromBlob(rec.blob, rec.name);
    }

    for (const src of MUSIC_CANDIDATES) {
      const audio = audioFromSource(src);
      const ok = await new Promise(resolve => {
        let settled = false;
        const finish = value => { if (!settled) { settled = true; cleanup(); resolve(value); } };
        const cleanup = () => {
          audio.oncanplaythrough = null;
          audio.onerror = null;
          audio.onloadeddata = null;
        };
        audio.oncanplaythrough = () => finish(true);
        audio.onloadeddata = () => finish(true);
        audio.onerror = () => finish(false);
        audio.load();
        setTimeout(() => finish(audio.readyState >= 3), 1200);
      });
      if (ok) return audio;
    }
    return null;
  }

  let musicStep = 0;
  function playMusicStep() {
    const notes = [
      [261.63, 0.07, 'triangle', 0.028],
      [329.63, 0.07, 'triangle', 0.028],
      [392.00, 0.08, 'triangle', 0.03],
      [523.25, 0.07, 'triangle', 0.025],
      [392.00, 0.08, 'triangle', 0.03],
      [329.63, 0.07, 'triangle', 0.028]
    ];
    const note = notes[musicStep % notes.length];
    tone(...note);
    if (musicStep % 2 === 0) tone(note[0] / 2, 0.1, 'sine', 0.015);
    musicStep += 1;
  }

  function renderMusicPanel() {
    if (!dom.musicPanelVolume || !dom.musicPanelSpeed || !dom.musicStatus || !dom.musicToggleButton) return;
    dom.musicPanelVolume.value = String(state.settings.music ?? 0.6);
    dom.musicPanelSpeed.value = String(state.settings.musicRate ?? 1);
    const name = state.musicTrackName || (runtime.musicAudio ? 'Стандартный трек' : 'Нет трека');
    dom.musicStatus.textContent = name;
    dom.musicToggleButton.textContent = runtime.musicOn ? 'Pause' : 'Play';
    dom.musicVisualizer?.classList.toggle('is-playing', !!runtime.musicOn && !!state.settings.music);

    if (dom.musicLibraryList) {
      dom.musicLibraryList.innerHTML = '';
      if (!state.musicLibrary.length) {
        const empty = document.createElement('div');
        empty.className = 'music-track';
        empty.innerHTML = '<div class="music-track-meta">Библиотека пуста. Добавь mp3 через файл выше.</div>';
        dom.musicLibraryList.appendChild(empty);
      } else {
        for (const track of state.musicLibrary) {
          const card = document.createElement('article');
          card.className = 'music-track';
          if (track.id === state.musicTrackId) card.classList.add('is-active');
          card.innerHTML = `
            <div class="music-track-top">
              <div>
                <strong>${escapeHtml(track.name || 'track')}</strong>
                <div class="music-track-meta">${fmt(Math.round((track.size || 0) / 1024))} KB · ${new Date(track.addedAt || Date.now()).toLocaleDateString()}</div>
              </div>
              <span class="badge">${track.id === state.musicTrackId ? 'Active' : 'Saved'}</span>
            </div>
            <div class="music-track-actions">
              <button class="btn btn-primary" data-music-play="${track.id}">${track.id === state.musicTrackId ? 'Play' : 'Use'}</button>
              <button class="btn" data-music-delete="${track.id}">Delete</button>
            </div>
          `;
          dom.musicLibraryList.appendChild(card);
        }
      }
      dom.musicLibraryList.querySelectorAll('[data-music-play]').forEach(btn => {
        btn.addEventListener('click', () => playStoredMusicTrack(btn.dataset.musicPlay));
      });
      dom.musicLibraryList.querySelectorAll('[data-music-delete]').forEach(btn => {
        btn.addEventListener('click', () => deleteStoredMusicTrack(btn.dataset.musicDelete));
      });
    }
  }

  function toggleMusicPlayback() {
    if (runtime.musicOn) {
      stopMusic();
    } else {
      unlockAudio();
      ensureMusic();
    }
    renderMusicPanel();
    persistSoon();
  }

  function resetMusicSource() {
    if (runtime.customMusicUrl) {
      URL.revokeObjectURL(runtime.customMusicUrl);
      runtime.customMusicUrl = null;
    }
    state.musicTrackName = '';
    state.musicTrackId = null;
    if (runtime.musicAudio) {
      runtime.musicAudio.pause();
      runtime.musicAudio = null;
    }
    stopSynthMusic();
    runtime.musicMode = 'synth';
    runtime.musicOn = false;
    ensureMusic();
    renderMusicPanel();
    persistSoon();
    toast('Стандартная музыка');
  }

  async function playStoredMusicTrack(id) {
    const rec = await getMusicTrackRecord(id);
    if (!rec?.blob) return toast('Трек не найден');
    if (runtime.musicAudio) {
      runtime.musicAudio.pause();
      runtime.musicAudio = null;
    }
    stopSynthMusic();
    state.musicTrackId = rec.id;
    state.musicTrackName = rec.name;
    runtime.musicAudio = audioFromBlob(rec.blob, rec.name);
    runtime.musicMode = 'file';
    runtime.musicOn = true;
    unlockAudio();
    runtime.musicAudio.play().catch(() => {});
    renderMusicPanel();
    persistSoon();
    toast(`Загружено: ${rec.name}`);
  }

  async function deleteStoredMusicTrack(id) {
    const numId = Number(id);
    const ok = await removeMusicTrack(numId);
    if (!ok) return toast('Не удалось удалить');
    if (state.musicTrackId === numId) {
      state.musicTrackId = null;
      state.musicTrackName = '';
      resetMusicSource();
    }
    await loadMusicLibrary();
    persistSoon();
    toast('Трек удалён');
  }

  async function handleMusicFilePick() {
    const file = dom.musicFileInput?.files?.[0];
    if (!file) return;
    if (!/^audio\//i.test(file.type) && !/\.mp3$/i.test(file.name)) {
      toast('Нужен mp3 или аудио файл');
      return;
    }

    const savedId = await saveMusicTrackToLibrary(file);
    state.musicTrackName = file.name;
    state.musicTrackId = savedId || null;

    if (runtime.musicAudio) {
      runtime.musicAudio.pause();
      runtime.musicAudio = null;
    }
    stopSynthMusic();

    const audio = audioFromBlob(file, file.name);
    runtime.musicAudio = audio;
    runtime.musicMode = 'file';
    runtime.musicOn = true;
    unlockAudio();
    audio.play().catch(() => {});
    await loadMusicLibrary();
    renderMusicPanel();
    persistSoon();
    toast(`Загружено: ${file.name}`);
  }

  let spaceBurstTimer = null;
  function startSpaceBurst() {
    if (spaceBurstTimer || Date.now() > (state.boosts?.spaceUntil || 0)) return;
    spaceBurstTimer = setInterval(() => {
      if (runtime.scene !== 'game' || Date.now() > (state.boosts?.spaceUntil || 0) || !runtime.pressedKeys.has('Space')) {
        stopSpaceBurst();
        return;
      }
      const power = getCatPower();
      const gain = Math.max(1, Math.ceil(power * ((Date.now() < runtime.boostUntil ? 2 : 1) * (Date.now() < (state.boosts?.doubleUntil || 0) ? 2 : 1))));
      state.score += gain;
      state.coins += gain;
      state.xp += gain;
      refreshUnlockedWorlds();
      state.bestScore = Math.max(state.bestScore, state.score);
      maybeLevelUp();
      spawnClickFx(gain);
      renderHud();
      persistSoon();
    }, 120);
  }

  function stopSpaceBurst() {
    if (!spaceBurstTimer) return;
    clearInterval(spaceBurstTimer);
    spaceBurstTimer = null;
  }

  function openAuthorLink() {
    const url = 'https://chat.openai.com/';
    try {
      if (window.electron && typeof window.electron.openExternal === 'function') {
        window.electron.openExternal(url);
        return;
      }
    } catch {}
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function applySettingsToDom() {
    dom.settingVolume.value = state.settings.volume;
    dom.settingMusic.value = state.settings.music;
    dom.settingFullscreen.checked = !!state.settings.fullscreen;
    dom.settingFps.value = String(state.settings.fpsLimit || 60);
    dom.settingEffects.value = state.settings.effectsQuality || 'high';
    dom.settingLanguage.value = state.settings.language || 'ru';
    dom.settingMotion.checked = !!state.settings.reducedMotion;
    document.documentElement.style.setProperty('--motion', state.settings.reducedMotion ? '.4' : '1');
    if (dom.musicPanelVolume) dom.musicPanelVolume.value = String(state.settings.music ?? 0.6);
    if (dom.musicPanelSpeed) dom.musicPanelSpeed.value = String(state.settings.musicRate ?? 1);
    applyFullscreen();
    syncAudio();
  }

  function applyFullscreen() {
    if (state.settings.fullscreen && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    if (!state.settings.fullscreen && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function startBgCycle() {
    clearInterval(runtime.bgTimer);
    runtime.bgTimer = null;
  }

  function getCycleBackgroundForTime() {
    return getActiveBackground();
  }

  function openMiniShell(title, subtitle) {
    dom.miniHub.classList.add('hidden');
    dom.miniViewport.classList.remove('hidden');
    dom.miniViewport.innerHTML = '';
    const shell = document.createElement('div');
    shell.className = 'mini-shell';
    shell.innerHTML = `
      <div class="mini-top">
        <div>
          <strong>${escapeHtml(title)}</strong>
          <div class="item-meta">${escapeHtml(subtitle || '')}</div>
        </div>
        <div class="badge" id="miniStatus">0</div>
      </div>
      <div class="mini-body"></div>
      <div class="mini-footer">
        <button class="btn" data-mini-restart>↻</button>
        <button class="btn btn-primary" data-mini-exit>${t('close')}</button>
      </div>
    `;
    dom.miniViewport.appendChild(shell);
    shell.querySelector('[data-mini-exit]').addEventListener('click', () => {
      stopMiniGame();
      renderMiniHub();
    });
    shell.querySelector('[data-mini-restart]').addEventListener('click', () => restartMiniGame());
    const body = shell.querySelector('.mini-body');
    const canvas = document.createElement('canvas');
    canvas.className = 'mini-canvas';
    body.appendChild(canvas);
    const status = shell.querySelector('#miniStatus');
    runtime.mini = { shell, body, canvas, status, title, subtitle };
    resizeMiniCanvas();
    return runtime.mini;
  }

  function resizeMiniCanvas() {
    if (!runtime.mini) return;
    const { canvas, body } = runtime.mini;
    const rect = body.getBoundingClientRect();
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function stopMiniGame() {
    runtime.activeMini = null;
    runtime.mini = null;
    fishGame = null;
    dogGame = null;
    parkourGame = null;
    tttGame = null;
    dom.miniViewport.onpointerdown = null;
    dom.miniViewport.innerHTML = '';
    dom.miniViewport.classList.add('hidden');
  }

  function restartMiniGame() {
    if (!runtime.activeMini) return;
    startMiniGame(runtime.activeMini);
  }

  function startMiniGame(type) {
    runtime.activeMini = type;
    openModal('mini');
    if (type === 'fish') {
      openMiniShell('Поймай рыбу', 'Плавные траектории, пузырьки и вода');
      initFishGame();
    } else if (type === 'tictactoe') {
      openMiniShell('Крестики-нолики', 'Сыграй с ботом и забери награду');
      initTicTacToeGame();
    } else {
      runtime.activeMini = null;
      toast('Мини-игра недоступна');
    }
  }

  /* ---------------- FISH GAME ---------------- */
  let fishGame = null;

  function initFishGame() {
    const { canvas, status, body } = runtime.mini;
    const ctx = canvas.getContext('2d');
    const w = () => canvas.width / (window.devicePixelRatio || 1);
    const h = () => canvas.height / (window.devicePixelRatio || 1);
    fishGame = {
      started: performance.now(),
      duration: 30000,
      caught: 0,
      fish: [],
      bubbles: [],
      nextSpawn: 0,
      ended: false,
      catchSound: false
    };
    runtime.mini.status.textContent = '0';
    canvas.onpointerdown = e => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      catchFishAt(x, y, rect);
    };
    const tick = async (now) => {
      if (!fishGame || runtime.activeMini !== 'fish') return;
      const time = (now - fishGame.started) / 1000;
      const left = Math.max(0, 30 - time);
      status.textContent = `${Math.ceil(left)}s • ${fishGame.caught}`;
      if (now > fishGame.nextSpawn && fishGame.fish.length < 12) {
        fishGame.nextSpawn = now + rand(240, 560);
        spawnFishEntity();
        if (Math.random() > 0.35) setTimeout(spawnFishEntity, 180);
      }
      updateFishGame(now);
      drawFishGame(ctx, w(), h(), left);
      if (left <= 0 && !fishGame.ended) {
        fishGame.ended = true;
        const reward = fishGame.caught * 5 + 10;
        rewardCoins(reward, { sound: 'money' });
        status.textContent = `+${reward} монет`;
        toast(`+${reward} монет`);
      }
      fishGame.raf = requestAnimationFrame(tick);
    };
    runtime.mini.raf = requestAnimationFrame(tick);
    for (let i = 0; i < 8; i++) spawnFishEntity(true);
    toast('Лови рыбу!');
  }

  function spawnFishEntity(initial = false) {
    if (!fishGame) return;
    const lane = Math.floor(Math.random() * 4);
    const size = rand(16, 30);
    const dir = Math.random() > 0.5 ? 1 : -1;
    fishGame.fish.push({
      t: initial ? Math.random() : -0.12 - Math.random() * 0.28,
      speed: rand(0.00022, 0.00046),
      size,
      lane,
      dir,
      phase: rand(0, Math.PI * 2),
      color: `hsl(${rand(178, 225)}, 78%, ${rand(56, 70)}%)`,
      caught: false
    });
  }

  function miniFishBurst() {
    if (!fishGame) return;
    for (let i = 0; i < 4; i++) fishGame.bubbles.push({ x: rand(40, 760), y: rand(520, 680), r: rand(2, 6), vy: rand(0.4, 1.2) });
  }

  function catchFishAt(x, y, rect) {
    if (!fishGame) return;
    const W = rect.width;
    const H = rect.height;
    for (const fish of fishGame.fish) {
      if (fish.caught) continue;
      const p = fishPosition(fish, W, H);
      const dist = Math.hypot(x - p.x, y - p.y);
      if (dist <= fish.size * 1.2) {
        fish.caught = true;
        fishGame.caught += 1;
        fishGame.bubbles.push({ x: p.x, y: p.y, r: 4, vy: 1 });
        rewardCoins(5);
        return;
      }
    }
  }

  function updateFishGame(now) {
    if (!fishGame) return;
    const elapsed = (now - fishGame.started) / 1000;
    const W = runtime.mini.canvas.width / (window.devicePixelRatio || 1);
    const H = runtime.mini.canvas.height / (window.devicePixelRatio || 1);
    fishGame.fish = fishGame.fish.filter(f => !f.caught && f.t < 1.15);
    for (const fish of fishGame.fish) {
      fish.t += fish.speed * (16.67 / 16.67);
    }
    for (const bubble of fishGame.bubbles) {
      bubble.y -= bubble.vy;
      bubble.x += Math.sin((bubble.y + bubble.r) * 0.02) * 0.25;
    }
    fishGame.bubbles = fishGame.bubbles.filter(b => b.y > -40);
    if (elapsed < 30 && fishGame.fish.length < 10 && Math.random() > 0.82) spawnFishEntity();
  }

  function fishPosition(fish, W, H) {
    const x0 = -60;
    const x1 = W + 60;
    const x = lerp(x0, x1, fish.t);
    const baseY = H * (0.22 + fish.lane * 0.18);
    const wave = Math.sin((fish.t * Math.PI * 4) + fish.phase) * (18 + fish.lane * 5);
    const y = baseY + wave;
    return { x, y };
  }

  function drawFishGame(ctx, W, H, left) {
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#16304b');
    g.addColorStop(.52, '#10263c');
    g.addColorStop(1, '#07131d');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Water caustics
    ctx.globalAlpha = .20;
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? '#9bd7ff' : '#74baff';
      ctx.beginPath();
      ctx.ellipse(W * (0.15 + i * 0.18), H * (0.18 + Math.sin((performance.now() * 0.001 + i) * 1.4) * 0.02), 90, 24, Math.sin(i), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // bubbles
    for (const bubble of fishGame.bubbles) {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(216,238,255,.5)';
      ctx.lineWidth = 2;
      ctx.arc(bubble.x, bubble.y, bubble.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // fish
    for (const fish of fishGame.fish) {
      const p = fishPosition(fish, W, H);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(fish.dir, 1);
      ctx.fillStyle = fish.color;
      ctx.strokeStyle = 'rgba(255,255,255,.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, fish.size * 1.22, fish.size * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-fish.size * 1.18, 0);
      ctx.lineTo(-fish.size * 1.85, -fish.size * 0.55);
      ctx.lineTo(-fish.size * 1.85, fish.size * 0.55);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,.88)';
      ctx.beginPath();
      ctx.arc(fish.size * 0.42, -fish.size * 0.13, Math.max(2, fish.size * 0.11), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // UI hint
    ctx.fillStyle = 'rgba(255,255,255,.82)';
    ctx.font = '600 16px Inter, system-ui, sans-serif';
    ctx.fillText('Лови рыбку. Траектории дугой, а вода живая.', 18, H - 18);
    ctx.fillText(`Осталось: ${Math.ceil(left)}s`, W - 140, 28);
  }

  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ---------------- DOG GAME ---------------- */
  let dogGame = null;

  function initDogGame() {
    const { canvas, status } = runtime.mini;
    const ctx = canvas.getContext('2d');
    dogGame = {
      started: performance.now(),
      score: 0,
      lane: 1,
      jump: 0,
      yVel: 0,
      ground: 0,
      obstacles: [],
      spawnAt: 0,
      alive: true,
      distance: 100,
      speed: 1.9,
      catDist: 18,
      dogDist: 78,
      hitFlash: 0,
      passes: 0
    };
    canvas.onpointerdown = e => {
      const x = e.offsetX / (canvas.width / (window.devicePixelRatio || 1));
      if (x < canvas.clientWidth / 3) miniDogMove(-1);
      else if (x > canvas.clientWidth * 2 / 3) miniDogMove(1);
      else miniDogJump();
    };
    const tick = (now) => {
      if (!dogGame || runtime.activeMini !== 'dog') return;
      updateDogGame(now);
      drawDogGame(ctx, canvas.width / (window.devicePixelRatio || 1), canvas.height / (window.devicePixelRatio || 1));
      status.textContent = `${Math.floor(dogGame.distance)}м • ${dogGame.score}`;
      dogGame.raf = requestAnimationFrame(tick);
    };
    runtime.mini.raf = requestAnimationFrame(tick);
    prepareDogSprites();
    toast('Обходи машины!');
  }

  let dogSprites = [];
  async function prepareDogSprites() {
    const sources = ['assets/cars/car1.jpg', 'assets/cars/car2.jpg', 'assets/cars/car3.jpg'];
    const urls = await Promise.all(sources.map(src => resolveDogSprite(src)));
    dogSprites = await Promise.all(urls.map(url => loadDrawableImage(url)));
  }

  function miniDogMove(dir) {
    if (!dogGame || !dogGame.alive) return;
    dogGame.lane = clamp(dogGame.lane + dir, 0, 2);
  }

  function miniDogJump() {
    if (!dogGame || !dogGame.alive) return;
    if (dogGame.jump > 0) return;
    dogGame.jump = 1;
    dogGame.yVel = -9.4;
  }

  function updateDogGame(now) {
    const dt = Math.min(0.032, (now - (dogGame.lastNow || now)) / 1000);
    dogGame.lastNow = now;
    dogGame.distance += dt * (15 + dogGame.speed * 6);
    dogGame.speed += dt * 0.06;
    dogGame.dogDist = Math.max(0, dogGame.dogDist - dt * (4 + dogGame.speed * 1.2));

    if (dogGame.jump > 0 || dogGame.yVel !== 0) {
      dogGame.yVel += 26 * dt;
      dogGame.catY = (dogGame.catY || 0) + dogGame.yVel;
      if (dogGame.catY > 0) {
        dogGame.catY = 0;
        dogGame.yVel = 0;
        dogGame.jump = 0;
      }
    }

    if (now > dogGame.spawnAt) {
      dogGame.spawnAt = now + rand(650, 1050);
      spawnObstacle();
      if (Math.random() > 0.58) setTimeout(spawnObstacle, 280);
    }

    const laneX = [0.18, 0.5, 0.82];
    for (const ob of dogGame.obstacles) {
      ob.x -= dt * (240 + dogGame.speed * 55);
    }
    const catX = laneX[dogGame.lane];
    for (const ob of dogGame.obstacles) {
      if (ob.hit) continue;
      const sameLane = ob.lane === dogGame.lane;
      const hitZone = ob.x < 0.32 && ob.x > 0.14;
      const jumping = dogGame.catY < -15;
      if (sameLane && hitZone && !jumping) {
        ob.hit = true;
        dogGame.speed = Math.max(1.6, dogGame.speed - 0.2);
        dogGame.hitFlash = 1;
      } else if (ob.x < -0.18 && !ob.passed) {
        ob.passed = true;
        dogGame.score += 1;
        rewardCoins(2);
      }
    }
    dogGame.obstacles = dogGame.obstacles.filter(o => o.x > -0.35);
  }

  function spawnObstacle() {
    if (!dogGame) return;
    dogGame.obstacles.push({
      lane: Math.floor(Math.random() * 3),
      x: 1.15,
      kind: Math.random() > 0.55 ? 'car' : 'car',
      w: rand(0.1, 0.16),
      h: rand(0.11, 0.15),
      passed: false,
      hit: false
    });
  }

  function drawDogGame(ctx, W, H) {
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1d2430');
    g.addColorStop(.56, '#111820');
    g.addColorStop(1, '#090c12');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // road
    ctx.fillStyle = '#181d24';
    ctx.fillRect(0, H * 0.44, W, H * 0.40);
    ctx.strokeStyle = 'rgba(255,255,255,.08)';
    ctx.lineWidth = 2;
    const laneY = [0.53, 0.66, 0.79];
    for (const y of laneY) {
      ctx.beginPath();
      ctx.moveTo(0, H * y);
      ctx.lineTo(W, H * y);
      ctx.stroke();
    }
    ctx.setLineDash([24, 18]);
    ctx.strokeStyle = 'rgba(255,255,255,.18)';
    ctx.beginPath();
    ctx.moveTo(W * .02, H * .605);
    ctx.lineTo(W * .98, H * .605);
    ctx.stroke();
    ctx.setLineDash([]);

    // speed meter
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    ctx.fillRect(W * .02, H * .08, W * .22, 14);
    ctx.fillStyle = '#8ae0aa';
    ctx.fillRect(W * .02, H * .08, W * .22 * clamp(dogGame.distance / 180, 0, 1), 14);
    ctx.fillStyle = 'rgba(255,255,255,.82)';
    ctx.font = '600 14px Inter, system-ui, sans-serif';
    ctx.fillText('Машины', W * .02, H * .07);

    ctx.globalAlpha = 0.12;
    ctx.fillStyle = '#91c8ff';
    ctx.fillRect(W * .02, H * .77, W * .18, 18);
    ctx.globalAlpha = 1;

    // obstacles
    for (let i = 0; i < dogGame.obstacles.length; i++) {
      const ob = dogGame.obstacles[i];
      const x = lerp(-0.18 * W, 1.15 * W, ob.x);
      const y = H * [0.49, 0.62, 0.75][ob.lane];
      const sprite = dogSprites[i % dogSprites.length];
      if (sprite && sprite.naturalWidth) {
        ctx.save();
        ctx.globalAlpha = ob.hit ? 0.45 : 1;
        ctx.translate(x + 42, y - 2);
        ctx.rotate(-0.03 + (ob.lane - 1) * 0.02);
        drawImageContain(ctx, sprite, -42, -18, 84, 34);
        ctx.restore();
      } else {
        ctx.fillStyle = ob.hit ? 'rgba(255,255,255,.34)' : '#5d6775';
        roundRect(ctx, x, y - 18, 84, 34, 10);
        ctx.fill();
        ctx.fillStyle = '#2b313a';
        ctx.fillRect(x + 10, y - 6, 18, 12);
        ctx.fillRect(x + 56, y - 6, 18, 12);
      }
    }

    // cat
    const sprite = dogSprites[0] ? null : null;
    const catX = W * [0.18, 0.5, 0.82][dogGame.lane];
    const catY = H * 0.78 + (dogGame.catY || 0) * 10;
    ctx.save();
    ctx.translate(catX, catY);
    ctx.fillStyle = '#ffd9ae';
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-16, 10, 32, 10);
    ctx.restore();

    // lane markers
    ctx.strokeStyle = 'rgba(255,255,255,.06)';
    ctx.beginPath();
    ctx.moveTo(W * .18, H * .45);
    ctx.lineTo(W * .18, H * .86);
    ctx.moveTo(W * .50, H * .45);
    ctx.lineTo(W * .50, H * .86);
    ctx.moveTo(W * .82, H * .45);
    ctx.lineTo(W * .82, H * .86);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,.86)';
    ctx.font = '600 16px Inter, system-ui, sans-serif';
    ctx.fillText('A/D или ←/→ — смена полосы. Space/W/↑ — прыжок. Обходи машины и набирай очки.', 18, H - 18);

    if (!dogGame.alive) {
      overlayGameOver(ctx, W, H, 'Машина поймала тебя', 'Нажми ↻ чтобы попробовать ещё раз');
    }
  }

  function drawImageContain(ctx, imgSrc, x, y, w, h) {
    const img = imgSrc && imgSrc.complete ? imgSrc : null;
    if (!img || !img.naturalWidth) return;
    const ratio = Math.min(w / img.naturalWidth, h / img.naturalHeight);
    const nw = img.naturalWidth * ratio;
    const nh = img.naturalHeight * ratio;
    ctx.drawImage(img, x + (w - nw) / 2, y + (h - nh) / 2, nw, nh);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }


  /* ---------------- TIC TAC TOE GAME ---------------- */
  let tttGame = null;

  function initTicTacToeGame() {
    const { canvas, status, body } = runtime.mini;
    const ctx = canvas.getContext('2d');
    const human = Math.random() > 0.5 ? 'X' : 'O';
    const ai = human === 'X' ? 'O' : 'X';
    tttGame = {
      board: Array(9).fill(''),
      over: false,
      lastMove: 0,
      human,
      ai,
      turn: 'X'
    };
    const playAi = () => {
      if (!tttGame || tttGame.over || tttGame.turn !== tttGame.ai) return;
      const aiMove = chooseTttMove(tttGame.board);
      if (aiMove != null) makeTttMove(aiMove, tttGame.ai);
      if (!tttGame.over) tttGame.turn = tttGame.human;
    };
    canvas.onpointerdown = (e) => {
      if (!tttGame || tttGame.over || tttGame.turn !== tttGame.human) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const col = Math.floor(clamp(x, 0, 0.999) * 3);
      const row = Math.floor(clamp(y, 0, 0.999) * 3);
      const idx = row * 3 + col;
      if (tttGame.board[idx]) return;
      if (makeTttMove(idx, tttGame.human)) playSfx('shock');
      if (!tttGame.over) {
        tttGame.turn = tttGame.ai;
        setTimeout(playAi, 260);
      }
    };
    if (tttGame.turn === tttGame.ai) setTimeout(playAi, 320);

    const tick = () => {
      if (!tttGame || runtime.activeMini !== 'tictactoe') return;
      drawTttGame(ctx, canvas.width / (window.devicePixelRatio || 1), canvas.height / (window.devicePixelRatio || 1));
      status.textContent = tttGame.over ? 'Раунд завершён' : (tttGame.turn === tttGame.human ? `Твой ход (${tttGame.human})` : `Ход бота (${tttGame.ai})`);
      tttGame.raf = requestAnimationFrame(tick);
    };
    runtime.mini.raf = requestAnimationFrame(tick);
    toast('Крестики-нолики!');
  }

  function makeTttMove(idx, player) {
    if (!tttGame || tttGame.over || tttGame.board[idx]) return false;
    tttGame.board[idx] = player;
    const winner = getTttWinner(tttGame.board);
    if (winner) {
      tttGame.over = true;
      if (winner === tttGame.human) rewardCoins(150, { sound: 'money' });
      else if (winner === tttGame.ai) rewardCoins(20);
      else rewardCoins(60);
    }
    return true;
  }

  function chooseTttMove(board) {
    const aiMark = tttGame?.ai || 'O';
    const humanMark = tttGame?.human || 'X';
    const empties = board.map((v, i) => v ? null : i).filter(v => v != null);
    for (const i of empties) {
      const c = board.slice(); c[i] = aiMark;
      if (getTttWinner(c) === aiMark) return i;
    }
    for (const i of empties) {
      const c = board.slice(); c[i] = humanMark;
      if (getTttWinner(c) === humanMark) return i;
    }
    if (!board[4]) return 4;
    const corners = [0,2,6,8].filter(i => !board[i]);
    if (corners.length) return choice(corners);
    return choice(empties);
  }

  function getTttWinner(board) {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (const [a,b,c] of lines) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
    }
    if (board.every(Boolean)) return 'draw';
    return null;
  }

  function drawTttGame(ctx, W, H) {
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#202838');
    g.addColorStop(.58, '#121925');
    g.addColorStop(1, '#090d14');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,.08)';
    ctx.fillRect(W * .15, H * .18, W * .7, H * .6);

    const cellW = W * .7 / 3;
    const cellH = H * .6 / 3;
    ctx.strokeStyle = 'rgba(255,255,255,.16)';
    ctx.lineWidth = 2;
    for (let i = 1; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(W * .15 + cellW * i, H * .18);
      ctx.lineTo(W * .15 + cellW * i, H * .78);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(W * .15, H * .18 + cellH * i);
      ctx.lineTo(W * .85, H * .18 + cellH * i);
      ctx.stroke();
    }

    ctx.font = '800 42px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 9; i++) {
      const v = tttGame.board[i];
      if (!v) continue;
      const row = Math.floor(i / 3);
      const col = i % 3;
      const x = W * .15 + cellW * col + cellW / 2;
      const y = H * .18 + cellH * row + cellH / 2;
      ctx.fillStyle = v === 'X' ? '#ff7d8e' : '#82cfff';
      ctx.fillText(v, x, y + 2);
    }
    ctx.textAlign = 'start';
    ctx.textBaseline = 'alphabetic';

    const msg = tttGame.over ? 'Раунд завершён' : 'Нажимай на клетку';
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.font = '600 16px Inter, system-ui, sans-serif';
    ctx.fillText(msg, 18, H - 18);
  }

  /* ---------------- PARKOUR GAME ---------------- */
  let parkourGame = null;

  function initParkourGame() {
    const { canvas, status } = runtime.mini;
    const ctx = canvas.getContext('2d');
    parkourGame = {
      started: performance.now(),
      x: 0.5,
      y: 0.8,
      vx: 0,
      vy: 0,
      camY: 0,
      score: 0,
      highest: 0,
      alive: true,
      platforms: [],
      nextPlatformY: 0.75
    };
    createInitialPlatforms();
    const tick = () => {
      if (!parkourGame || runtime.activeMini !== 'parkour') return;
      updateParkourGame();
      drawParkourGame(ctx, canvas.width / (window.devicePixelRatio || 1), canvas.height / (window.devicePixelRatio || 1));
      status.textContent = `Высота ${Math.floor(parkourGame.highest)}м`;
      parkourGame.raf = requestAnimationFrame(tick);
    };
    runtime.mini.raf = requestAnimationFrame(tick);
    toast('Паркур вверх!');
  }

  function createInitialPlatforms() {
    parkourGame.platforms = [];
    for (let i = 0; i < 12; i++) {
      const y = 0.92 - i * 0.08;
      parkourGame.platforms.push({ x: rand(0.08, 0.86), y, w: rand(0.16, 0.28) });
    }
  }

  function miniParkourMove(dir) {
    if (!parkourGame || !parkourGame.alive) return;
    parkourGame.vx += dir * 0.05;
  }

  function miniParkourJump() {
    if (!parkourGame || !parkourGame.alive) return;
    if (parkourGame.onGround || parkourGame.touchingPlatform) {
      parkourGame.vy = -0.028;
      parkourGame.onGround = false;
      parkourGame.touchingPlatform = false;
    }
  }

  function updateParkourGame() {
    const dt = 1 / 60;
    if (!parkourGame.alive) return;
    parkourGame.vx *= 0.92;
    parkourGame.x += parkourGame.vx;
    parkourGame.vy += 0.0015;
    parkourGame.y += parkourGame.vy;
    parkourGame.x = clamp(parkourGame.x, 0.04, 0.96);
    parkourGame.highest = Math.max(parkourGame.highest, Math.max(0, Math.round((1 - parkourGame.y) * 100)));

    let onPlatform = false;
    for (const p of parkourGame.platforms) {
      const px = p.x, py = p.y;
      const withinX = parkourGame.x > px - p.w / 2 && parkourGame.x < px + p.w / 2;
      const nearTop = parkourGame.y > py - 0.02 && parkourGame.y < py + 0.025;
      if (withinX && nearTop && parkourGame.vy >= 0) {
        parkourGame.y = py - 0.02;
        parkourGame.vy = 0;
        onPlatform = true;
      }
    }
    parkourGame.onGround = onPlatform;

    if (parkourGame.y < 0.34) {
      const shift = 0.34 - parkourGame.y;
      parkourGame.y = 0.34;
      for (const p of parkourGame.platforms) p.y += shift;
      parkourGame.camY += shift;
      parkourGame.score = Math.max(parkourGame.score, Math.floor(parkourGame.camY * 1000));
      if (parkourGame.score % 120 === 0) rewardCoins(1);
    }

    parkourGame.platforms = parkourGame.platforms.filter(p => p.y < 1.2);
    while (parkourGame.platforms.length < 14) {
      const topY = Math.min(...parkourGame.platforms.map(p => p.y));
      parkourGame.platforms.push({ x: rand(0.08, 0.88), y: topY - rand(0.07, 0.12), w: rand(0.14, 0.28) });
    }

    if (parkourGame.y > 1.08) {
      parkourGame.alive = false;
      rewardCoins(Math.max(4, Math.floor(parkourGame.highest / 15)));
      toast('Падение');
    }
  }

  function drawParkourGame(ctx, W, H) {
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#2a3448');
    g.addColorStop(.56, '#182131');
    g.addColorStop(1, '#090d14');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // stars / clouds
    ctx.globalAlpha = 0.28;
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = i % 2 ? '#cfe7ff' : '#ffe5b8';
      ctx.beginPath();
      ctx.arc((i * 79 + 40) % W, (i * 41 + 26 + (parkourGame.camY * 120)) % H, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // platforms
    for (const p of parkourGame.platforms) {
      const x = p.x * W;
      const y = H - ((p.y - parkourGame.camY) * H * 1.12);
      ctx.fillStyle = 'rgba(255,255,255,.10)';
      roundRect(ctx, x - p.w * W * .5, y, p.w * W, 12, 8);
      ctx.fill();
    }

    // cat
    const cx = parkourGame.x * W;
    const cy = H - ((parkourGame.y - parkourGame.camY) * H * 1.12);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#ffd9ae';
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-12, 12, 24, 8);
    ctx.restore();

    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.font = '600 16px Inter, system-ui, sans-serif';
    ctx.fillText('Прыгай по платформам. Камера идёт вверх. Падение = проигрыш.', 18, H - 18);
    ctx.fillText(`Высота: ${Math.floor(parkourGame.highest)}`, W - 140, 28);

    if (!parkourGame.alive) {
      overlayGameOver(ctx, W, H, 'Падение', 'Нажми ↻ чтобы начать снова');
    }
  }

  function overlayGameOver(ctx, W, H, title, subtitle) {
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    ctx.font = '700 32px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, W / 2, H / 2 - 18);
    ctx.font = '500 16px Inter, system-ui, sans-serif';
    ctx.fillText(subtitle, W / 2, H / 2 + 18);
    ctx.textAlign = 'start';
  }

  function rewardCoins(amount, options = {}) {
    state.coins += amount;
    state.bestScore = Math.max(state.bestScore, state.score);
    if (options.sound) playSfx(options.sound);
    renderHud();
    persistSoon();
  }

  function speakRandom(arr) {
    speak(choice(arr));
  }

  function loop(now) {
    const fps = state.settings.fpsLimit || 60;
    const minFrame = 1000 / fps;
    if (now - runtime.lastFrame < minFrame - 2) {
      runtime.raf = requestAnimationFrame(loop);
      return;
    }
    runtime.lastFrame = now;
    renderHud();
    if (runtime.activeMini === 'fish' && fishGame?.raf) {
      // no-op: game owns its own loop
    }
    runtime.raf = requestAnimationFrame(loop);
  }

  function showFinal() {
    if (runtime.finalShown) return;
    runtime.finalShown = true;
    runtime.scene = 'final';
    runtime.finalMode = 'story';
    runtime.finalPage = 0;
    closeAllModals();
    openModal('final');
  }

  async function renderFinal() {
    const credits = [
      'Made by ChatGPT',
      'https://chat.openai.com/',
      'Главный разработчик идеи: Миковоров Роман',
      'Главный разработчик: ChatGPT',
      '',
      'Спасибо за прохождение демо-версии нашей игры.',
      'Coming Soon'
    ];

    const cat = getCurrentCat();
    const catSrc = await resolveCatSprite(cat);
    if (dom.finalCatImage) {
      dom.finalCatImage.src = catSrc;
      dom.finalCatImage.alt = resolveText(cat?.name || 'cat');
      dom.finalCatImage.classList.toggle('is-fading', runtime.finalMode === 'farewell');
    }
    if (dom.finalCatFallback) {
      dom.finalCatFallback.textContent = cat?.fallback || '🐱';
      dom.finalCatFallback.style.display = catSrc ? 'none' : 'block';
    }

    if (runtime.finalMode === 'credits') {
      dom.finalTitle.textContent = 'Титры';
      dom.finalText.innerHTML = `
        <div class="final-scroll black-scroll">
          <div class="credit-title">Титры</div>
          ${credits.map((line, index) => `<div class="${index === credits.length - 1 ? 'credit-strong' : 'credit-line'}">${escapeHtml(line)}</div>`).join('')}
        </div>
      `;
      dom.finalPrevButton?.classList.add('hidden');
      dom.finalNextButton?.classList.remove('hidden');
      dom.finalNextButton.textContent = 'Хорошо';
      dom.finalCloseButton?.classList.add('hidden');
      return;
    }

    if (runtime.finalMode === 'farewell') {
      dom.finalTitle.textContent = 'Прощальная сцена';
      dom.finalText.innerHTML = `
        <div class="farewell-stage">
          <div class="farewell-cat-wrap">
            <img class="farewell-cat-image is-fading" src="${catSrc}" alt="${escapeHtml(resolveText(cat?.name || 'cat'))}" />
          </div>
          <div class="farewell-bubble">
            <p>${escapeHtml('Спасибо за прохождение нашей игры. Ты был рядом со мной весь путь. Мяу. Я возвращаюсь домой и исчезаю, чтобы эта история осталась тёплым воспоминанием.')}</p>
            <p class="farewell-extra">${escapeHtml('После этого экран перейдёт в титры.')}</p>
          </div>
        </div>
      `;
      dom.finalPrevButton?.classList.add('hidden');
      dom.finalNextButton?.classList.remove('hidden');
      dom.finalNextButton.textContent = 'Начать сначала';
      dom.finalCloseButton?.classList.add('hidden');
      return;
    }

    const page = clamp(runtime.finalPage || 0, 0, FINAL_PAGES.length - 1);
    runtime.finalPage = page;
    const atLast = page >= FINAL_PAGES.length - 1;
    dom.finalTitle.textContent = atLast ? 'Последняя страница' : 'Книга Пушка';
    dom.finalText.innerHTML = `
      <div class="final-scroll story-scroll">
        <div class="credit-title">Котик говорит</div>
        <div class="credit-line">${escapeHtml(FINAL_PAGES[page])}</div>
      </div>
    `;
    dom.finalPrevButton?.classList.toggle('hidden', page <= 0);
    dom.finalNextButton?.classList.remove('hidden');
    dom.finalNextButton.textContent = atLast ? 'Закончить игру' : 'Следующее';
    dom.finalCloseButton?.classList.remove('hidden');
    dom.finalCloseButton.textContent = 'Вернуться в начало';
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, s => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[s]));
  }

  function wipeProgressAndReturn() {
    runtime.finalShown = false;
    runtime.scene = 'intro';
    runtime.finalMode = 'story';
    runtime.finalPage = 0;
    closeAllModals();
    const fresh = cloneDefaultState();
    Object.keys(state).forEach(k => delete state[k]);
    Object.assign(state, fresh);
    localStorage.removeItem(STORAGE_KEY);
    applySettingsToDom();
    applyScene('intro');
    renderAll();
    refreshActiveBackground(true);
    state.introPage = 0;
    renderIntro(true);
    toast('Coming Soon');
    persistSoon();
  }

})();
