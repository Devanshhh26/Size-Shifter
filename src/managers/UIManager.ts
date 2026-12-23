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
import { LEVELS } from '../data/levels';

export type ShopCategory = 'skins' | 'faces' | 'trails';
export type GuideCategory = 'basics' | 'obstacles' | 'chaos';

export interface UIActions {
  onPlaySurvival: () => void;
  onOpenLevels: () => void;
  onCloseLevels: () => void;
  onStartLevel: (levelId: number) => void;
  onNextLevel: () => void;
  onRetry: () => void;
  onRevive: () => void;
  onHome: () => void;
  onPauseToggle: () => void;
  onShrink: () => void;
  onGrow: () => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  onOpenShop: () => void;
  onCloseShop: () => void;
  onOpenGuide: () => void;
  onCloseGuide: () => void;
  onSelectSkin: (id: SkinId, cost: number) => void;
  onSelectFace: (id: FaceId, cost: number) => void;
  onSelectTrail: (id: TrailId, cost: number) => void;
}

export class UIManager {
  private readonly root: HTMLElement;
  private readonly actions: UIActions;
  private readonly menuScreen: HTMLElement;
  private readonly levelsOverlay: HTMLElement;
  private readonly levelsGridEl: HTMLElement;
  private readonly levelsStarsEl: HTMLElement;
  private readonly levelsRangeTabsEl: HTMLElement;
  private activeLevelPage = 0;
  private lastLevelSave: Readonly<SaveData> | null = null;
  private readonly levelCompleteOverlay: HTMLElement;
  private readonly shopOverlay: HTMLElement;
  private readonly guideOverlay: HTMLElement;
  private readonly guideContentEl: HTMLElement;
  private readonly guideTabBtns: HTMLButtonElement[] = [];
  private readonly hudScreen: HTMLElement;
  private readonly pauseOverlay: HTMLElement;
  private readonly gameoverOverlay: HTMLElement;
  private readonly flashOverlay: HTMLElement;

  // Dynamic elements
  private readonly menuCoinsEl: HTMLElement;
  private readonly menuBestEl: HTMLElement;
  private readonly menuLevelsSubEl: HTMLElement;
  private readonly shopCoinsEl: HTMLElement;
  private readonly shopGridEl: HTMLElement;
  private readonly hudDistanceEl: HTMLElement;
  private readonly hudScoreEl: HTMLElement;
  private readonly hudCoinsEl: HTMLElement;
  private readonly levelBadgeEl: HTMLElement;
  private readonly hudLevelProgEl: HTMLElement;
  private readonly hudLevelProgFillEl: HTMLElement;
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
  private readonly goReviveBtn: HTMLButtonElement;
  private readonly goReviveStatusEl: HTMLElement;
  private readonly lcTitleEl: HTMLElement;
  private readonly lcStarsEl: HTMLElement;
  private readonly lcCoinsEl: HTMLElement;
  private readonly lcBonusEl: HTMLElement;
  private readonly lcGoalEl: HTMLElement;
  private readonly lcNextBtn: HTMLButtonElement;

  private lastHudChaosKey = '';
  private activeShopTab: ShopCategory = 'skins';
  private activeGuideTab: GuideCategory = 'basics';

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
          <button class="icon-btn" data-action="open-guide" title="How to Play" aria-label="How to Play">❓</button>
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
        <div class="menu-modes-row">
          <button class="btn-mode survival" data-action="play-survival">
            <span class="mode-title">SURVIVAL</span>
            <span class="mode-sub">ENDLESS · 2.0×</span>
          </button>
          <button class="btn-mode levels" data-action="open-levels">
            <span class="mode-title">LEVELS</span>
            <span class="mode-sub" data-el="menu-levels-sub">0/36 ★</span>
          </button>
        </div>
        <button class="btn-shop-compact" data-action="open-shop" aria-label="Open Shop">
          <span>🛍️</span><span>SHOP</span>
        </button>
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

    // ---------------- How to Play Modal ----------------
    this.guideOverlay = document.createElement('div');
    this.guideOverlay.className = 'modal-overlay hidden';
    this.guideOverlay.innerHTML = `
      <div class="guide-card">
        <div class="guide-header">
          <h2 class="guide-title">HOW TO PLAY</h2>
          <button class="icon-btn" data-action="close-guide" aria-label="Close How to Play">✕</button>
        </div>
        <div class="shop-tabs" style="margin-bottom:0;">
          <button class="shop-tab active" data-guide-tab="basics">BASICS</button>
          <button class="shop-tab" data-guide-tab="obstacles">OBSTACLES</button>
          <button class="shop-tab" data-guide-tab="chaos">CHAOS</button>
        </div>
        <div class="guide-content" data-el="guide-content"></div>
        <button class="btn-play" style="max-width:none;height:52px;font-size:1.3rem;animation:none;" data-action="close-guide">GOT IT!</button>
      </div>
    `;
    this.root.appendChild(this.guideOverlay);

    // ---------------- Level Select Modal ----------------
    this.levelsOverlay = document.createElement('div');
    this.levelsOverlay.className = 'modal-overlay hidden';
    this.levelsOverlay.innerHTML = `
      <div class="guide-card">
        <div class="guide-header">
          <h2 class="guide-title">LEVELS</h2>
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="pill-stat" style="font-size:0.85rem;padding:4px 10px;">⭐ <span data-el="levels-stars">0</span>/${LEVELS.length * 3}</div>
            <button class="icon-btn" data-action="close-levels" aria-label="Close Levels">✕</button>
          </div>
        </div>
        <div class="level-range-tabs" data-el="levels-range-tabs"></div>
        <div class="level-grid" data-el="levels-grid"></div>
      </div>
    `;
    this.root.appendChild(this.levelsOverlay);

    // ---------------- Level Complete Modal ----------------
    this.levelCompleteOverlay = document.createElement('div');
    this.levelCompleteOverlay.className = 'modal-overlay hidden';
    this.levelCompleteOverlay.innerHTML = `
      <div class="modal-card">
        <h2 class="modal-title clear-title" data-el="lc-title">LEVEL 1 CLEAR!</h2>
        <div class="clear-stars" data-el="lc-stars">★★★</div>
        <div style="font-size:0.78rem;font-weight:900;color:#475569;margin-bottom:8px;" data-el="lc-goal">3★ GOAL: 12 COINS</div>
        <div class="stats-grid" style="margin-top:8px;">
          <div class="stat-box">
            <div class="stat-value" data-el="lc-coins">+0</div>
            <div class="stat-label">RUN COINS</div>
          </div>
          <div class="stat-box" style="background:#fef3c7;">
            <div class="stat-value" data-el="lc-bonus">+30</div>
            <div class="stat-label">CLEAR BONUS</div>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn-play" style="max-width:none;height:58px;font-size:1.45rem;" data-action="next-level">NEXT LEVEL ➔</button>
          <div class="btn-row">
            <button class="btn-secondary" data-action="retry">REPLAY</button>
            <button class="btn-secondary" data-action="open-levels-from-lc">LEVELS</button>
          </div>
        </div>
      </div>
    `;
    this.root.appendChild(this.levelCompleteOverlay);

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
              <div class="hud-level-prog hidden" data-el="hud-level-prog">
                <div class="hud-level-prog-track"><div class="hud-level-prog-fill" data-el="hud-level-prog-fill"></div></div>
              </div>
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
          <button class="icon-btn" data-action="open-guide" title="How to Play" aria-label="How to Play">❓</button>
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
          <button class="btn-revive hidden" data-action="revive">🎬 REVIVE (WATCH AD)</button>
          <div class="revive-status hidden" data-el="go-revive-status"></div>
          <button class="btn-play" style="max-width:none;height:62px;font-size:1.65rem;" data-action="retry">RETRY</button>
          <button class="btn-secondary" data-action="home">HOME</button>
        </div>
      </div>
    `;
    this.root.appendChild(this.gameoverOverlay);

    // Cache element references
    this.menuCoinsEl = this.root.querySelector('[data-el="menu-coins"]')!;
    this.menuBestEl = this.root.querySelector('[data-el="menu-best"]')!;
    this.menuLevelsSubEl = this.root.querySelector('[data-el="menu-levels-sub"]')!;
    this.levelsGridEl = this.root.querySelector('[data-el="levels-grid"]')!;
    this.levelsStarsEl = this.root.querySelector('[data-el="levels-stars"]')!;
    this.levelsRangeTabsEl = this.root.querySelector('[data-el="levels-range-tabs"]')!;
    this.shopCoinsEl = this.root.querySelector('[data-el="shop-coins"]')!;
    this.shopGridEl = this.root.querySelector('[data-el="shop-grid"]')!;
    this.guideContentEl = this.root.querySelector('[data-el="guide-content"]')!;
    this.hudDistanceEl = this.root.querySelector('[data-el="hud-dist"]')!;
    this.hudScoreEl = this.root.querySelector('[data-el="hud-score"]')!;
    this.hudCoinsEl = this.root.querySelector('[data-el="hud-coins"]')!;
    this.levelBadgeEl = this.root.querySelector('[data-el="level-badge"]')!;
    this.hudLevelProgEl = this.root.querySelector('[data-el="hud-level-prog"]')!;
    this.hudLevelProgFillEl = this.root.querySelector('[data-el="hud-level-prog-fill"]')!;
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
    this.goReviveBtn = this.root.querySelector('[data-action="revive"]') as HTMLButtonElement;
    this.goReviveStatusEl = this.root.querySelector('[data-el="go-revive-status"]')!;
    this.lcTitleEl = this.root.querySelector('[data-el="lc-title"]')!;
    this.lcStarsEl = this.root.querySelector('[data-el="lc-stars"]')!;
    this.lcCoinsEl = this.root.querySelector('[data-el="lc-coins"]')!;
    this.lcBonusEl = this.root.querySelector('[data-el="lc-bonus"]')!;
    this.lcGoalEl = this.root.querySelector('[data-el="lc-goal"]')!;
    this.lcNextBtn = this.root.querySelector('[data-action="next-level"]') as HTMLButtonElement;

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

    this.root.querySelector('[data-action="play-survival"]')?.addEventListener('click', () => actions.onPlaySurvival());
    this.root.querySelector('[data-action="open-levels"]')?.addEventListener('click', () => actions.onOpenLevels());
    this.root.querySelector('[data-action="open-levels-from-lc"]')?.addEventListener('click', () => actions.onOpenLevels());
    this.root.querySelector('[data-action="close-levels"]')?.addEventListener('click', () => actions.onCloseLevels());
    this.levelsOverlay.addEventListener('click', (e) => {
      if (e.target === this.levelsOverlay) actions.onCloseLevels();
    });
    this.lcNextBtn.addEventListener('click', () => actions.onNextLevel());
    this.goReviveBtn.addEventListener('click', () => actions.onRevive());
    this.root.querySelector('[data-action="open-shop"]')?.addEventListener('click', () => actions.onOpenShop());
    this.root.querySelector('[data-action="close-shop"]')?.addEventListener('click', () => actions.onCloseShop());
    this.root.querySelectorAll('[data-action="open-guide"]').forEach((b) =>
      b.addEventListener('click', () => actions.onOpenGuide())
    );
    this.root.querySelectorAll('[data-action="close-guide"]').forEach((b) =>
      b.addEventListener('click', () => actions.onCloseGuide())
    );
    this.guideOverlay.addEventListener('click', (e) => {
      if (e.target === this.guideOverlay) actions.onCloseGuide();
    });
    this.guideOverlay.querySelectorAll('[data-guide-tab]').forEach((b) => {
      const btn = b as HTMLButtonElement;
      this.guideTabBtns.push(btn);
      btn.addEventListener('click', () => {
        this.activeGuideTab = btn.dataset.guideTab as GuideCategory;
        this.guideTabBtns.forEach((t) => t.classList.toggle('active', t === btn));
        this.renderGuide();
      });
    });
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

  showMenu(totalCoins: number, bestScore: number, totalStars = 0): void {
    this.menuCoinsEl.textContent = String(totalCoins);
    this.menuBestEl.textContent = String(bestScore);
    this.menuLevelsSubEl.textContent = `${totalStars}/${LEVELS.length * 3} ★`;
    this.menuScreen.classList.remove('hidden');
    this.levelsOverlay.classList.add('hidden');
    this.levelCompleteOverlay.classList.add('hidden');
    this.shopOverlay.classList.add('hidden');
    this.guideOverlay.classList.add('hidden');
    this.hudScreen.classList.add('hidden');
    this.pauseOverlay.classList.add('hidden');
    this.gameoverOverlay.classList.add('hidden');
  }

  showLevels(saveData: Readonly<SaveData>): void {
    this.lastLevelSave = saveData;
    this.menuScreen.classList.add('hidden');
    this.levelCompleteOverlay.classList.add('hidden');
    this.gameoverOverlay.classList.add('hidden');
    this.hudScreen.classList.add('hidden');
    this.pauseOverlay.classList.add('hidden');
    this.levelsStarsEl.textContent = String(
      Object.values(saveData.levelStars).reduce((a, b) => a + b, 0)
    );

    // Jump straight to the 20-level page containing the player's latest unlocked level!
    const pageSize = 20;
    this.activeLevelPage = Math.min(
      Math.ceil(LEVELS.length / pageSize) - 1,
      Math.floor((Math.max(1, saveData.highestUnlockedLevel) - 1) / pageSize)
    );
    this.renderLevelRangeTabs(pageSize);
    this.renderLevelPage(pageSize);
    this.levelsOverlay.classList.remove('hidden');
  }

  private renderLevelRangeTabs(pageSize: number): void {
    this.levelsRangeTabsEl.innerHTML = '';
    const pageCount = Math.ceil(LEVELS.length / pageSize);
    for (let p = 0; p < pageCount; p++) {
      const start = p * pageSize + 1;
      const end = Math.min(LEVELS.length, (p + 1) * pageSize);
      const btn = document.createElement('button');
      btn.className = `range-tab ${p === this.activeLevelPage ? 'active' : ''}`;
      btn.textContent = `${start}–${end}`;
      btn.addEventListener('click', () => {
        this.activeLevelPage = p;
        this.renderLevelRangeTabs(pageSize);
        this.renderLevelPage(pageSize);
      });
      this.levelsRangeTabsEl.appendChild(btn);
    }
  }

  private renderLevelPage(pageSize: number): void {
    const saveData = this.lastLevelSave;
    if (!saveData) return;
    this.levelsGridEl.innerHTML = '';
    const startIdx = this.activeLevelPage * pageSize;
    const slice = LEVELS.slice(startIdx, startIdx + pageSize);

    for (const lv of slice) {
      const unlocked = lv.id <= saveData.highestUnlockedLevel;
      const stars = saveData.levelStars[lv.id] ?? 0;
      const card = document.createElement('button');
      card.className = `level-card ${!unlocked ? 'locked' : stars > 0 ? 'cleared' : ''}`;
      card.disabled = !unlocked;
      const starText = unlocked
        ? '★'.repeat(stars) + '☆'.repeat(3 - stars)
        : '🔒';
      card.innerHTML = `
        <div class="level-num">${lv.id}</div>
        <div class="level-tag" style="background:${lv.accent}">${lv.badge}</div>
        <div class="level-dist">${lv.targetDistance}m</div>
        <div class="level-stars" style="color:${unlocked ? '#f59e0b' : '#64748b'}">${starText}</div>
      `;
      if (unlocked) {
        card.addEventListener('click', () => this.actions.onStartLevel(lv.id));
      }
      this.levelsGridEl.appendChild(card);
    }
  }

  hideLevels(): void {
    this.levelsOverlay.classList.add('hidden');
  }

  showLevelComplete(params: {
    levelId: number;
    stars: number;
    coinsRun: number;
    clearBonus: number;
    starCoinTarget: number;
    hasNext: boolean;
  }): void {
    this.lcTitleEl.textContent = `LEVEL ${params.levelId} CLEAR!`;
    this.lcStarsEl.textContent = '★'.repeat(params.stars) + '☆'.repeat(3 - params.stars);
    this.lcStarsEl.style.color = '#f59e0b';
    this.lcCoinsEl.textContent = `+${params.coinsRun}`;
    this.lcBonusEl.textContent = `+${params.clearBonus}`;
    this.lcGoalEl.textContent =
      params.stars >= 3
        ? 'PERFECT 3★ CLEAR!'
        : `3★ GOAL: ${params.starCoinTarget} COINS`;
    this.lcNextBtn.textContent = params.hasNext ? 'NEXT LEVEL ➔' : 'PLAY AGAIN';
    this.levelCompleteOverlay.classList.remove('hidden');
  }

  showGuide(): void {
    this.activeGuideTab = 'basics';
    this.guideTabBtns.forEach((t) => t.classList.toggle('active', t.dataset.guideTab === 'basics'));
    this.renderGuide();
    this.guideOverlay.classList.remove('hidden');
  }

  hideGuide(): void {
    this.guideOverlay.classList.add('hidden');
  }

  private renderGuide(): void {
    if (this.activeGuideTab === 'basics') {
      this.guideContentEl.innerHTML = `
        <div class="guide-row shrink">
          <div class="guide-badge tiny">SHRINK</div>
          <div class="guide-row-body"><strong>Tiny &amp; Light (0.5×)</strong><br/>Tap left button, <b>A</b>, or <b>←</b>. Fit through tunnels, dodge under low bars/hammers, and cross fragile bridges &amp; narrow beams safely.</div>
        </div>
        <div class="guide-row grow">
          <div class="guide-badge giant">GROW</div>
          <div class="guide-row-body"><strong>Giant &amp; Strong (1.5×)</strong><br/>Tap right button, <b>D</b>, or <b>→</b>. Smash brick walls (+50), push heavy crates (+40), and leap farther across wide gaps.</div>
        </div>
        <div class="guide-row">
          <div class="guide-badge any">KEYS</div>
          <div class="guide-row-body"><strong>Shortcuts</strong><br/><b>P</b> / <b>Esc</b> to pause · <b>Space</b> / <b>Enter</b> to start or instantly retry after a wipeout.</div>
        </div>
        <div class="guide-note">🪙 Collect coins for skins, faces &amp; trails in the SHOP! Speed ramps up to 2.0× as you survive!</div>
      `;
    } else if (this.activeGuideTab === 'obstacles') {
      this.guideContentEl.innerHTML = `
        <div class="guide-row shrink"><div class="guide-badge tiny">SHRINK</div><div class="guide-row-body"><strong>Tiny Tunnel &amp; Low Ceiling</strong> — Only Tiny fits under the striped bar.</div></div>
        <div class="guide-row shrink"><div class="guide-badge tiny">SHRINK</div><div class="guide-row-body"><strong>Fragile Bridge &amp; Narrow Beam</strong> — Tiny crosses safely; Giant cracks/tips them!</div></div>
        <div class="guide-row shrink"><div class="guide-badge tiny">SHRINK</div><div class="guide-row-body"><strong>Crusher &amp; Rotating Hammer</strong> — Time the swing or duck under while Tiny.</div></div>
        <div class="guide-row grow"><div class="guide-badge giant">GROW</div><div class="guide-row-body"><strong>Giant Wall</strong> — Only Giant smashes through (+50 pts, +100 in Giant World!).</div></div>
        <div class="guide-row grow"><div class="guide-badge giant">GROW</div><div class="guide-row-body"><strong>Heavy Push Block</strong> — Only Giant shoves it out of the way (+40 pts, +80 in Giant World!).</div></div>
        <div class="guide-row grow"><div class="guide-badge giant">GROW</div><div class="guide-row-body"><strong>Large Gap</strong> — Launch pads propel Giant cleanly across the chasm.</div></div>
        <div class="guide-row"><div class="guide-badge any">PAD</div><div class="guide-row-body"><strong>Bouncy Platform</strong> — Launches you high for coin arcs (extra high when Giant!).</div></div>
      `;
    } else {
      this.guideContentEl.innerHTML = `
        <div class="guide-row"><div class="guide-badge any">LOW G</div><div class="guide-row-body"><strong>Low Gravity</strong> — Floaty jumps and long air time.</div></div>
        <div class="guide-row"><div class="guide-badge giant">HIGH G</div><div class="guide-row-body"><strong>High Gravity</strong> — Heavy falling streaks! Giant slows slightly &amp; breaks bridges/beams faster.</div></div>
        <div class="guide-row"><div class="guide-badge any">BOUNCE</div><div class="guide-row-body"><strong>Bounce World</strong> — Super bouncy pink floors; Giant bounces even higher.</div></div>
        <div class="guide-row"><div class="guide-badge tiny">SLIP</div><div class="guide-row-body"><strong>Slippery World</strong> — Icy track! Giant slides &amp; wobbles more.</div></div>
        <div class="guide-row"><div class="guide-badge any">LAVA</div><div class="guide-row-body"><strong>Lava Rising</strong> — Chasing magma wave + escape sequence of bridges, gaps &amp; tunnels!</div></div>
        <div class="guide-row"><div class="guide-badge giant">MEGA</div><div class="guide-row-body"><strong>Giant World</strong> — Mega track &amp; walls with <b>2× smash/push bonuses</b>!</div></div>
        <div class="guide-row"><div class="guide-badge any">FLIP</div><div class="guide-row-body"><strong>Reverse Gravity</strong> — Run upside-down on the emerald ceiling with sky gates, walls &amp; glass!</div></div>
        <div class="guide-row"><div class="guide-badge any">SPIN</div><div class="guide-row-body"><strong>Chaos Rotation</strong> — The track tilts left &amp; right while you run.</div></div>
        <div class="guide-note">🔥 At <b>120s+ (MAX)</b>, any 2 compatible events can trigger together as <b>DOUBLE CHAOS (+200 pts)</b>!</div>
      `;
    }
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
    this.levelsOverlay.classList.add('hidden');
    this.levelCompleteOverlay.classList.add('hidden');
    this.shopOverlay.classList.add('hidden');
    this.guideOverlay.classList.add('hidden');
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
    canRevive: boolean;
  }): void {
    this.goReasonEl.textContent = params.reason;
    this.goScoreEl.textContent = String(params.score);
    this.goDistEl.textContent = `${params.distance}m`;
    this.goCoinsEl.textContent = `+${params.coinsEarned}`;
    this.goBestEl.textContent = String(params.bestScore);
    this.goNewBestEl.classList.toggle('hidden', !params.isNewBest);
    this.goReviveBtn.classList.toggle('hidden', !params.canRevive);
    this.goReviveBtn.disabled = false;
    this.goReviveBtn.textContent = '🎬 REVIVE (WATCH AD)';
    this.goReviveStatusEl.classList.add('hidden');
    this.goReviveStatusEl.textContent = '';
    this.gameoverOverlay.classList.remove('hidden');
  }

  setReviveLoading(loading: boolean, statusText = ''): void {
    this.goReviveBtn.disabled = loading;
    this.goReviveBtn.textContent = loading ? '⏳ LOADING AD...' : '🎬 REVIVE (WATCH AD)';
    if (statusText) {
      this.goReviveStatusEl.textContent = statusText;
      this.goReviveStatusEl.classList.remove('hidden');
    } else {
      this.goReviveStatusEl.classList.add('hidden');
    }
  }

  hideGameOver(): void {
    this.gameoverOverlay.classList.add('hidden');
  }

  updateHUD(snap: HudSnapshot): void {
    this.hudDistanceEl.textContent =
      snap.mode === 'level' ? `${Math.min(snap.targetDistance, snap.distance)}/${snap.targetDistance}m` : `${snap.distance}m`;
    this.hudScoreEl.textContent = String(snap.score);
    this.hudCoinsEl.textContent = String(snap.coinsRun);

    if (snap.mode === 'level') {
      this.levelBadgeEl.className = 'level-badge lvl-2';
      this.levelBadgeEl.textContent = `LVL ${snap.levelNumber} · ${snap.speedMult.toFixed(1)}×`;
      this.hudLevelProgEl.classList.remove('hidden');
      const pct = Math.max(0, Math.min(100, (snap.distance / Math.max(1, snap.targetDistance)) * 100));
      this.hudLevelProgFillEl.style.width = `${pct.toFixed(1)}%`;
    } else {
      const lvlLabel = snap.level >= 4 ? '🔥 MAX' : `LVL ${snap.level}`;
      this.levelBadgeEl.className = `level-badge lvl-${Math.min(4, Math.max(1, snap.level))}`;
      this.levelBadgeEl.textContent = `${lvlLabel} · ${snap.speedMult.toFixed(1)}×`;
      this.hudLevelProgEl.classList.add('hidden');
    }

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
