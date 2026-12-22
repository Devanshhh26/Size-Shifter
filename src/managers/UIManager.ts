import {
  FACES,
  SKINS,
  TRAILS,
  type FaceId,
  type HudSnapshot,
  type SaveData,
  type SkinId,
  type TrailId,
} from '../types/game';

export type ShopCategory = 'skins' | 'faces' | 'trails';

export interface UIActions {
  onPlay: () => void;
  onRetry: () => void;
  onHome: () => void;
  onPauseToggle: () => void;
  onShrink: () => void;
  onGrow: () => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  onOpenShop: () => void;
  onCloseShop: () => void;
  onSelectSkin: (id: SkinId, cost: number) => void;
  onSelectFace: (id: FaceId, cost: number) => void;
  onSelectTrail: (id: TrailId, cost: number) => void;
}

export class UIManager {
  private readonly root: HTMLElement;
  private readonly actions: UIActions;
  private readonly menuScreen: HTMLElement;
  private readonly shopOverlay: HTMLElement;
  private readonly hudScreen: HTMLElement;
  private readonly pauseOverlay: HTMLElement;
  private readonly gameoverOverlay: HTMLElement;
  private readonly flashOverlay: HTMLElement;

  // Dynamic elements
  private readonly menuCoinsEl: HTMLElement;
  private readonly menuBestEl: HTMLElement;
  private readonly shopCoinsEl: HTMLElement;
  private readonly shopGridEl: HTMLElement;
  private readonly hudDistanceEl: HTMLElement;
  private readonly hudScoreEl: HTMLElement;
  private readonly hudCoinsEl: HTMLElement;
  private readonly levelBadgeEl: HTMLElement;
  private readonly sizeBadgeEl: HTMLElement;
  private readonly sizeBadgeIconEl: HTMLElement;
  private readonly sizeBadgeTextEl: HTMLElement;
  private readonly chaosBannerEl: HTMLElement;
  private readonly chaosLabelEl: HTMLElement;
  private readonly chaosTitleEl: HTMLElement;
  private readonly chaosFillEl: HTMLElement;
  private readonly tutorialPillEl: HTMLElement;
  private readonly shrinkBtnEl: HTMLButtonElement;
  private readonly growBtnEl: HTMLButtonElement;
  private readonly sfxBtns: HTMLButtonElement[] = [];
  private readonly musicBtns: HTMLButtonElement[] = [];
  private readonly shopTabBtns: HTMLButtonElement[] = [];

  // Game-over elements
  private readonly goReasonEl: HTMLElement;
  private readonly goNewBestEl: HTMLElement;
  private readonly goDistEl: HTMLElement;
  private readonly goScoreEl: HTMLElement;
  private readonly goCoinsEl: HTMLElement;
  private readonly goBestEl: HTMLElement;

  private lastHudChaosKey = '';
  private activeShopTab: ShopCategory = 'skins';

  constructor(root: HTMLElement, actions: UIActions) {
    this.root = root;
    this.actions = actions;
    this.root.innerHTML = '';

    this.flashOverlay = document.createElement('div');
    this.flashOverlay.className = 'screen-flash';
    this.root.appendChild(this.flashOverlay);

    // ---------------- Main Menu ----------------
    this.menuScreen = document.createElement('div');
    this.menuScreen.className = 'menu-screen';
    this.menuScreen.innerHTML = `
      <div class="menu-top-bar">
        <div class="pill-stat"><span class="icon">🪙</span><span data-el="menu-coins">0</span></div>
        <div style="display:flex;gap:8px;">
          <button class="icon-btn" data-action="sfx" title="Toggle SFX" aria-label="Toggle Sound Effects">🔊</button>
          <button class="icon-btn" data-action="music" title="Toggle Music" aria-label="Toggle Music">🎵</button>
        </div>
      </div>

      <div class="menu-header">
        <h1 class="title-main">SIZE<br/>MATTERS</h1>
        <div class="title-sub">CHAOS RUN</div>
      </div>

      <div class="menu-footer">
        <div class="best-strip">🏆 BEST: <span data-el="menu-best">0</span> pts</div>
        <div class="menu-btn-row">
          <button class="btn-play" data-action="play">PLAY!</button>
          <button class="btn-shop" data-action="open-shop" aria-label="Open Shop">
            <span class="shop-ico">🛍️</span>
            <span>SHOP</span>
          </button>
        </div>
        <div class="menu-hint">
          <span><span class="keycap">A</span> / <span class="keycap">←</span> SHRINK</span>
          <span style="opacity:.4">|</span>
          <span><span class="keycap">D</span> / <span class="keycap">→</span> GROW</span>
        </div>
      </div>
    `;
    this.root.appendChild(this.menuScreen);

    // ---------------- Live-Preview Shop Drawer ----------------
    this.shopOverlay = document.createElement('div');
    this.shopOverlay.className = 'shop-overlay hidden';
    this.shopOverlay.innerHTML = `
      <div class="shop-top-bar">
        <div class="pill-stat"><span class="icon">🪙</span><span data-el="shop-coins">0</span></div>
        <button class="icon-btn" data-action="close-shop" aria-label="Close Shop">✕</button>
      </div>
      <div class="shop-sheet">
        <div class="shop-tabs">
          <button class="shop-tab active" data-tab="skins">SKINS</button>
          <button class="shop-tab" data-tab="faces">FACES</button>
          <button class="shop-tab" data-tab="trails">TRAILS</button>
        </div>
        <div class="shop-grid" data-el="shop-grid"></div>
      </div>
    `;
    this.root.appendChild(this.shopOverlay);

    // ---------------- Gameplay HUD ----------------
    this.hudScreen = document.createElement('div');
    this.hudScreen.className = 'hud-screen hidden';
    this.hudScreen.innerHTML = `
      <div>
        <div class="hud-top">
          <div class="hud-left">
            <div style="display:flex;flex-direction:column;align-items:flex-start;">
              <div class="score-card">
                <div class="score-distance" data-el="hud-dist">0m</div>
                <div class="score-meta">SCORE <span data-el="hud-score">0</span></div>
              </div>
              <div class="level-badge lvl-1" data-el="level-badge">LVL 1 · 1.0×</div>
            </div>
            <div class="pill-stat" style="align-self:flex-start;"><span class="icon">🪙</span><span data-el="hud-coins">0</span></div>
          </div>

          <div class="hud-right">
            <div class="size-badge normal" data-el="size-badge">
              <span data-el="size-icon">●</span>
              <span data-el="size-text">NORMAL</span>
            </div>
            <button class="icon-btn ui-interactive" data-action="pause" title="Pause" aria-label="Pause Game">⏸</button>
          </div>
        </div>

        <div class="hud-center">
          <div class="chaos-banner hidden" data-el="chaos-banner">
            <div class="chaos-label" data-el="chaos-label">CHAOS INCOMING!</div>
            <div class="chaos-title" data-el="chaos-title">LOW GRAVITY</div>
            <div class="chaos-bar-track"><div class="chaos-bar-fill" data-el="chaos-fill"></div></div>
          </div>
          <div class="tutorial-pill hidden" data-el="tutorial-pill"></div>
        </div>
      </div>

      <div class="hud-controls">
        <button class="ctrl-btn ctrl-shrink" data-action="shrink" aria-label="Shrink">
          <span class="ctrl-icon">↘↙</span>
          <span class="ctrl-label">SHRINK</span>
          <span class="ctrl-sub">TINY &amp; LIGHT</span>
        </button>
        <button class="ctrl-btn ctrl-grow" data-action="grow" aria-label="Grow">
          <span class="ctrl-icon">↖↗</span>
          <span class="ctrl-label">GROW</span>
          <span class="ctrl-sub">SMASH &amp; JUMP</span>
        </button>
      </div>
    `;
    this.root.appendChild(this.hudScreen);

    // ---------------- Pause Overlay ----------------
    this.pauseOverlay = document.createElement('div');
    this.pauseOverlay.className = 'modal-overlay hidden';
    this.pauseOverlay.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title paused-title">PAUSED</h2>
        <div class="btn-row" style="justify-content:center;margin:14px 0 18px;">
          <button class="icon-btn" data-action="sfx" title="Toggle SFX">🔊</button>
          <button class="icon-btn" data-action="music" title="Toggle Music">🎵</button>
        </div>
        <div class="modal-actions">
          <button class="btn-play" style="max-width:none;height:58px;font-size:1.5rem;animation:none;" data-action="resume">RESUME</button>
          <div class="btn-row">
            <button class="btn-secondary" data-action="retry">RETRY</button>
            <button class="btn-secondary" data-action="home">HOME</button>
          </div>
        </div>
      </div>
    `;
    this.root.appendChild(this.pauseOverlay);

    // ---------------- Game Over Overlay ----------------
    this.gameoverOverlay = document.createElement('div');
    this.gameoverOverlay.className = 'modal-overlay hidden';
    this.gameoverOverlay.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title">WIPEOUT!</h2>
        <div class="death-reason" data-el="go-reason">BONK!</div>
        <div class="new-best-badge hidden" data-el="go-new-best">★ NEW BEST! ★</div>
        <div class="stats-grid">
          <div class="stat-box wide">
            <div class="stat-value" data-el="go-score">0</div>
            <div class="stat-label">TOTAL SCORE</div>
          </div>
          <div class="stat-box">
            <div class="stat-value" data-el="go-dist">0m</div>
            <div class="stat-label">DISTANCE</div>
          </div>
          <div class="stat-box">
            <div class="stat-value" data-el="go-coins">+0</div>
            <div class="stat-label">COINS</div>
          </div>
          <div class="stat-box wide" style="background:#f8fafc;">
            <div class="stat-value" style="font-size:1.25rem;" data-el="go-best">0</div>
            <div class="stat-label">BEST SCORE</div>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-play" style="max-width:none;height:62px;font-size:1.65rem;" data-action="retry">RETRY</button>
          <button class="btn-secondary" data-action="home">HOME</button>
        </div>
      </div>
    `;
    this.root.appendChild(this.gameoverOverlay);

    // Cache element references
    this.menuCoinsEl = this.root.querySelector('[data-el="menu-coins"]')!;
    this.menuBestEl = this.root.querySelector('[data-el="menu-best"]')!;
    this.shopCoinsEl = this.root.querySelector('[data-el="shop-coins"]')!;
    this.shopGridEl = this.root.querySelector('[data-el="shop-grid"]')!;
    this.hudDistanceEl = this.root.querySelector('[data-el="hud-dist"]')!;
    this.hudScoreEl = this.root.querySelector('[data-el="hud-score"]')!;
    this.hudCoinsEl = this.root.querySelector('[data-el="hud-coins"]')!;
    this.levelBadgeEl = this.root.querySelector('[data-el="level-badge"]')!;
    this.sizeBadgeEl = this.root.querySelector('[data-el="size-badge"]')!;
    this.sizeBadgeIconEl = this.root.querySelector('[data-el="size-icon"]')!;
    this.sizeBadgeTextEl = this.root.querySelector('[data-el="size-text"]')!;
    this.chaosBannerEl = this.root.querySelector('[data-el="chaos-banner"]')!;
    this.chaosLabelEl = this.root.querySelector('[data-el="chaos-label"]')!;
    this.chaosTitleEl = this.root.querySelector('[data-el="chaos-title"]')!;
    this.chaosFillEl = this.root.querySelector('[data-el="chaos-fill"]')!;
    this.tutorialPillEl = this.root.querySelector('[data-el="tutorial-pill"]')!;
    this.shrinkBtnEl = this.root.querySelector('[data-action="shrink"]') as HTMLButtonElement;
    this.growBtnEl = this.root.querySelector('[data-action="grow"]') as HTMLButtonElement;

    this.goReasonEl = this.root.querySelector('[data-el="go-reason"]')!;
    this.goNewBestEl = this.root.querySelector('[data-el="go-new-best"]')!;
    this.goDistEl = this.root.querySelector('[data-el="go-dist"]')!;
    this.goScoreEl = this.root.querySelector('[data-el="go-score"]')!;
    this.goCoinsEl = this.root.querySelector('[data-el="go-coins"]')!;
    this.goBestEl = this.root.querySelector('[data-el="go-best"]')!;

    this.root.querySelectorAll('[data-action="sfx"]').forEach((b) => {
      const btn = b as HTMLButtonElement;
      this.sfxBtns.push(btn);
      btn.addEventListener('click', () => actions.onToggleSfx());
    });
    this.root.querySelectorAll('[data-action="music"]').forEach((b) => {
      const btn = b as HTMLButtonElement;
      this.musicBtns.push(btn);
      btn.addEventListener('click', () => actions.onToggleMusic());
    });

    this.root.querySelector('[data-action="play"]')?.addEventListener('click', () => actions.onPlay());
    this.root.querySelector('[data-action="open-shop"]')?.addEventListener('click', () => actions.onOpenShop());
    this.root.querySelector('[data-action="close-shop"]')?.addEventListener('click', () => actions.onCloseShop());
    this.root.querySelector('[data-action="pause"]')?.addEventListener('click', () => actions.onPauseToggle());
    this.root.querySelector('[data-action="resume"]')?.addEventListener('click', () => actions.onPauseToggle());
    this.root.querySelectorAll('[data-action="retry"]').forEach((b) =>
      b.addEventListener('click', () => actions.onRetry())
    );
    this.root.querySelectorAll('[data-action="home"]').forEach((b) =>
      b.addEventListener('click', () => actions.onHome())
    );

    this.shopOverlay.querySelectorAll('[data-tab]').forEach((b) => {
      const btn = b as HTMLButtonElement;
      this.shopTabBtns.push(btn);
      btn.addEventListener('click', () => {
        this.activeShopTab = btn.dataset.tab as ShopCategory;
        this.shopTabBtns.forEach((t) => t.classList.toggle('active', t === btn));
        if (this.lastSaveSnapshot) this.renderShop(this.lastSaveSnapshot);
      });
    });

    const bindInstant = (el: HTMLElement, fn: () => void) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        fn();
      });
    };
    bindInstant(this.shrinkBtnEl, actions.onShrink);
    bindInstant(this.growBtnEl, actions.onGrow);
  }

  private lastSaveSnapshot: Readonly<SaveData> | null = null;

  setMuteUI(sfxMuted: boolean, musicMuted: boolean): void {
    for (const btn of this.sfxBtns) {
      btn.textContent = sfxMuted ? '🔇' : '🔊';
      btn.classList.toggle('muted', sfxMuted);
    }
    for (const btn of this.musicBtns) {
      btn.textContent = musicMuted ? '🚫' : '🎵';
      btn.classList.toggle('muted', musicMuted);
    }
  }

  showMenu(totalCoins: number, bestScore: number): void {
    this.menuCoinsEl.textContent = String(totalCoins);
    this.menuBestEl.textContent = String(bestScore);
    this.menuScreen.classList.remove('hidden');
    this.shopOverlay.classList.add('hidden');
    this.hudScreen.classList.add('hidden');
    this.pauseOverlay.classList.add('hidden');
    this.gameoverOverlay.classList.add('hidden');
  }

  showShop(saveData: Readonly<SaveData>): void {
    this.lastSaveSnapshot = saveData;
    this.menuScreen.classList.add('hidden');
    this.shopOverlay.classList.remove('hidden');
    this.renderShop(saveData);
  }

  hideShop(saveData: Readonly<SaveData>): void {
    this.shopOverlay.classList.add('hidden');
    this.showMenu(saveData.totalCoins, saveData.bestScore);
  }

  renderShop(saveData: Readonly<SaveData>): void {
    this.lastSaveSnapshot = saveData;
    this.shopCoinsEl.textContent = String(saveData.totalCoins);
    this.shopGridEl.innerHTML = '';

    if (this.activeShopTab === 'skins') {
      for (const item of SKINS) {
        const owned = saveData.unlockedSkins.includes(item.id);
        const equipped = saveData.equippedSkin === item.id;
        const canAfford = saveData.totalCoins >= item.cost;
        const btn = document.createElement('button');
        btn.className = `shop-item ${equipped ? 'equipped' : owned ? 'owned' : canAfford ? 'locked' : 'cant-afford'}`;
        btn.innerHTML = `
          <div class="shop-swatch" style="background:${item.swatch}"></div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-status">${equipped ? 'ON' : owned ? 'USE' : `🪙 ${item.cost}`}</div>
        `;
        btn.addEventListener('click', () => this.actions.onSelectSkin(item.id, item.cost));
        this.shopGridEl.appendChild(btn);
      }
    } else if (this.activeShopTab === 'faces') {
      for (const item of FACES) {
        const owned = saveData.unlockedFaces.includes(item.id);
        const equipped = saveData.equippedFace === item.id;
        const canAfford = saveData.totalCoins >= item.cost;
        const btn = document.createElement('button');
        btn.className = `shop-item ${equipped ? 'equipped' : owned ? 'owned' : canAfford ? 'locked' : 'cant-afford'}`;
        btn.innerHTML = `
          <div class="shop-swatch" style="background:#fff7ed">${item.icon}</div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-status">${equipped ? 'ON' : owned ? 'USE' : `🪙 ${item.cost}`}</div>
        `;
        btn.addEventListener('click', () => this.actions.onSelectFace(item.id, item.cost));
        this.shopGridEl.appendChild(btn);
      }
    } else {
      for (const item of TRAILS) {
        const owned = saveData.unlockedTrails.includes(item.id);
        const equipped = saveData.equippedTrail === item.id;
        const canAfford = saveData.totalCoins >= item.cost;
        const btn = document.createElement('button');
        btn.className = `shop-item ${equipped ? 'equipped' : owned ? 'owned' : canAfford ? 'locked' : 'cant-afford'}`;
        btn.innerHTML = `
          <div class="shop-swatch" style="background:#eff6ff">${item.icon}</div>
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-status">${equipped ? 'ON' : owned ? 'USE' : `🪙 ${item.cost}`}</div>
        `;
        btn.addEventListener('click', () => this.actions.onSelectTrail(item.id, item.cost));
        this.shopGridEl.appendChild(btn);
      }
    }
  }

  showPlaying(): void {
    this.menuScreen.classList.add('hidden');
    this.shopOverlay.classList.add('hidden');
    this.hudScreen.classList.remove('hidden');
    this.pauseOverlay.classList.add('hidden');
    this.gameoverOverlay.classList.add('hidden');
    this.lastHudChaosKey = '';
  }

  showPaused(): void {
    this.pauseOverlay.classList.remove('hidden');
  }

  hidePaused(): void {
    this.pauseOverlay.classList.add('hidden');
  }

  showGameOver(params: {
    reason: string;
    score: number;
    distance: number;
    coinsEarned: number;
    bestScore: number;
    isNewBest: boolean;
  }): void {
    this.goReasonEl.textContent = params.reason;
    this.goScoreEl.textContent = String(params.score);
    this.goDistEl.textContent = `${params.distance}m`;
    this.goCoinsEl.textContent = `+${params.coinsEarned}`;
    this.goBestEl.textContent = String(params.bestScore);
    this.goNewBestEl.classList.toggle('hidden', !params.isNewBest);
    this.gameoverOverlay.classList.remove('hidden');
  }

  updateHUD(snap: HudSnapshot): void {
    this.hudDistanceEl.textContent = `${snap.distance}m`;
    this.hudScoreEl.textContent = String(snap.score);
    this.hudCoinsEl.textContent = String(snap.coinsRun);

    const lvlLabel = snap.level >= 4 ? '🔥 MAX' : `LVL ${snap.level}`;
    this.levelBadgeEl.className = `level-badge lvl-${Math.min(4, Math.max(1, snap.level))}`;
    this.levelBadgeEl.textContent = `${lvlLabel} · ${snap.speedMult.toFixed(1)}×`;

    const t = snap.targetSize;
    this.shrinkBtnEl.classList.toggle('active', t === 'SMALL');
    this.growBtnEl.classList.toggle('active', t === 'GIANT');

    this.sizeBadgeEl.className = `size-badge ${snap.sizeMode.toLowerCase()}`;
    if (snap.sizeMode === 'SMALL') {
      this.sizeBadgeIconEl.textContent = '↘↙';
      this.sizeBadgeTextEl.textContent = 'TINY';
    } else if (snap.sizeMode === 'GIANT') {
      this.sizeBadgeIconEl.textContent = '↖↗';
      this.sizeBadgeTextEl.textContent = 'GIANT';
    } else {
      this.sizeBadgeIconEl.textContent = '●';
      this.sizeBadgeTextEl.textContent = 'NORMAL';
    }

    const isReverseActive =
      snap.chaosState === 'ACTIVE' && snap.chaosEvents.some((e) => e.reverseGravity);

    // Hide secondary ground prompts during Reverse Gravity so nothing overlaps the upside-down runner!
    if (snap.tutorialText && !isReverseActive) {
      this.tutorialPillEl.textContent = snap.tutorialText;
      this.tutorialPillEl.classList.remove('hidden');
    } else {
      this.tutorialPillEl.classList.add('hidden');
    }

    // Keep the top-center lane clear during Reverse Gravity (banner lifts higher only on wide viewports)
    this.chaosBannerEl.classList.toggle('reverse-top', isReverseActive);

    if (snap.chaosState === 'IDLE' || snap.chaosEvents.length === 0) {
      this.chaosBannerEl.classList.add('hidden');
      this.lastHudChaosKey = 'IDLE';
    } else {
      const isDouble = snap.chaosEvents.length > 1;
      const key = `${snap.chaosState}_${snap.chaosEvents.map((e) => e.id).join('+')}`;
      this.chaosBannerEl.classList.remove('hidden');
      this.chaosBannerEl.classList.toggle('warning', snap.chaosState === 'WARNING');
      if (key !== this.lastHudChaosKey) {
        this.lastHudChaosKey = key;
        this.chaosTitleEl.textContent = snap.chaosEvents.map((e) => e.title).join(' + ');
        this.chaosBannerEl.style.borderColor = '#1a2238';
        this.chaosBannerEl.style.background =
          snap.chaosState === 'WARNING'
            ? isDouble
              ? 'linear-gradient(135deg, #f43f5e 0%, #fbbf24 100%)'
              : 'linear-gradient(135deg, #ffbe0b 0%, #ff6b00 100%)'
            : isDouble
            ? `linear-gradient(135deg, ${snap.chaosEvents[0].color} 0%, ${snap.chaosEvents[1].color} 100%)`
            : `linear-gradient(135deg, ${snap.chaosEvents[0].color} 0%, #1a2238 140%)`;
      }
      this.chaosLabelEl.textContent =
        snap.chaosState === 'WARNING'
          ? `⚠ ${isDouble ? 'DOUBLE CHAOS' : 'CHAOS'} IN ${Math.ceil(snap.chaosRemaining)}...`
          : `${isDouble ? 'DOUBLE CHAOS!' : snap.chaosEvents[0].shortDesc} · ${snap.chaosRemaining.toFixed(1)}s`;
      this.chaosFillEl.style.transform = `scaleX(${snap.chaosProgress.toFixed(3)})`;
    }
  }

  spawnCallout(text: string, color = '#fff'): void {
    const el = document.createElement('div');
    el.className = 'popup-callout';
    el.textContent = text;
    el.style.color = color;
    this.hudScreen.appendChild(el);
    window.setTimeout(() => el.remove(), 860);
  }

  flashScreen(color: string, opacity = 0.28): void {
    this.flashOverlay.style.background = color;
    this.flashOverlay.style.transition = 'none';
    this.flashOverlay.style.opacity = String(opacity);
    requestAnimationFrame(() => {
      this.flashOverlay.style.transition = 'opacity 0.28s ease-out';
      this.flashOverlay.style.opacity = '0';
    });
  }
}
