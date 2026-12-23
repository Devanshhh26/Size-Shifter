import * as THREE from 'three';
import {
  BASE_RUN_SPEED,
  CHAOS_EVENTS,
  MAX_RUN_SPEED,
  REVERSE_CEILING_Y,
  TRAILS,
  type ChaosEventSpec,
  type FaceId,
  type GameMode,
  type GameState,
  type SizeMode,
  type SkinId,
  type TrailId,
} from '../types/game';
import { LEVELS, type LevelDefinition } from '../data/levels';
import { SaveManager } from './SaveManager';
import { AudioManager } from './AudioManager';
import { PhysicsManager } from './PhysicsManager';
import { ScoreManager } from './ScoreManager';
import { ParticleManager } from './ParticleManager';
import { PlayerController } from './PlayerController';
import { CameraController } from './CameraController';
import { CoinManager } from './CoinManager';
import { ObstacleManager } from './ObstacleManager';
import { WorldGenerator } from './WorldGenerator';
import { ChaosEventManager } from './ChaosEventManager';
import { SpeedLinesManager } from './SpeedLinesManager';
import { UIManager } from './UIManager';
import { PlayablesBridge } from '../platform/PlayablesBridge';

const DEFAULT_SKY_COLOR = 0x56c8ff;
const DEFAULT_FOG_COLOR = 0x7fd8ff;

export class GameManager {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly sunLight: THREE.DirectionalLight;
  private readonly fog: THREE.Fog;
  private readonly skyColor = new THREE.Color(DEFAULT_SKY_COLOR);
  private readonly targetSkyColor = new THREE.Color(DEFAULT_SKY_COLOR);
  private readonly fogColor = new THREE.Color(DEFAULT_FOG_COLOR);
  private readonly targetFogColor = new THREE.Color(DEFAULT_FOG_COLOR);

  private readonly save = new SaveManager();
  private readonly audio: AudioManager;
  private readonly physics = new PhysicsManager();
  private readonly score: ScoreManager;
  private readonly particles: ParticleManager;
  private readonly player: PlayerController;
  private readonly cameraCtrl: CameraController;
  private readonly coins: CoinManager;
  private readonly obstacles: ObstacleManager;
  private readonly world: WorldGenerator;
  private readonly chaos = new ChaosEventManager();
  private readonly speedLines: SpeedLinesManager;
  private readonly ui: UIManager;
  private readonly playables = new PlayablesBridge();

  private state: GameState = 'MENU';
  private gameMode: GameMode = 'survival';
  private activeLevelDef: LevelDefinition | null = null;
  private runTime = 0;
  private currentLevel = 1;
  private currentSpeed = BASE_RUN_SPEED;
  private hitstopTimer = 0;
  private trailTimer = 0;
  private emberTimer = 0;
  private heavyStreakTimer = 0;
  private giantStompTimer = 0;
  private reverseSafeTimer = 0;
  private reverseEntryGrace = 0;
  private revivedThisRun = false;
  private reviveInProgress = false;
  private reviveShieldTimer = 0;
  private coinsSavedThisRun = 0;
  private godMode = false;
  private godCooldown = 0;
  private lastFrameMs = 0;
  private rafId = 0;
  private hudThrottle = 0;

  constructor(canvas: HTMLCanvasElement, uiRoot: HTMLElement) {
    const saved = this.save.getData();
    this.audio = new AudioManager(saved.sfxMuted, saved.musicMuted);
    this.score = new ScoreManager(saved.bestScore, saved.bestDistance);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.background = this.skyColor;
    this.fog = new THREE.Fog(DEFAULT_FOG_COLOR, 42, 118);
    this.scene.fog = this.fog;

    this.camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.2, 180);
    this.cameraCtrl = new CameraController(this.camera);

    this.hemiLight = new THREE.HemisphereLight(0xe0f7ff, 0xffe8a3, 1.08);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfffaf0, 1.45);
    this.sunLight.position.set(16, 28, 14);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 90;
    this.sunLight.shadow.camera.left = -18;
    this.sunLight.shadow.camera.right = 18;
    this.sunLight.shadow.camera.top = 24;
    this.sunLight.shadow.camera.bottom = -28;
    this.sunLight.shadow.bias = -0.0012;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.particles = new ParticleManager(this.scene);
    this.speedLines = new SpeedLinesManager(this.scene);
    this.coins = new CoinManager(this.scene);
    // Attach obstacles to a group we reparent into world.worldRoot inside WorldGenerator!
    this.obstacles = new ObstacleManager(this.scene);
    this.world = new WorldGenerator(this.scene, this.obstacles, this.coins);
    this.player = new PlayerController(this.scene);
    this.applySavedCosmetics();

    this.ui = new UIManager(uiRoot, {
      onPlaySurvival: () => this.startSurvival(),
      onOpenLevels: () => this.openLevels(),
      onCloseLevels: () => this.goToMenu(),
      onStartLevel: (levelId) => this.startLevel(levelId),
      onNextLevel: () => this.startNextLevel(),
      onRetry: () => this.retryCurrent(),
      onRevive: () => {
        void this.handleRevive();
      },
      onHome: () => this.goToMenu(),
      onPauseToggle: () => this.togglePause(),
      onShrink: () => this.requestSize('SMALL'),
      onGrow: () => this.requestSize('GIANT'),
      onToggleSfx: () => this.toggleSfx(),
      onToggleMusic: () => this.toggleMusic(),
      onOpenShop: () => this.openShop(),
      onCloseShop: () => this.closeShop(),
      onOpenGuide: () => {
        this.audio.playClick();
        this.ui.showGuide();
      },
      onCloseGuide: () => {
        this.audio.playClick();
        this.ui.hideGuide();
      },
      onSelectSkin: (id, cost) => this.handleSkinSelect(id, cost),
      onSelectFace: (id, cost) => this.handleFaceSelect(id, cost),
      onSelectTrail: (id, cost) => this.handleTrailSelect(id, cost),
    });
    this.ui.setMuteUI(saved.sfxMuted, saved.musicMuted);

    this.world.reset(null);
    this.handleResize();
    this.ui.showMenu(saved.totalCoins, saved.bestScore, this.save.getTotalStars());

    this.bindEvents();

    this.playables.init({
      onPause: () => {
        if (this.state === 'PLAYING') this.togglePause();
      },
      onResume: () => {
        if (this.state === 'PAUSED') this.togglePause();
      },
      onAudioEnabledChange: (enabled) => {
        this.audio.setSfxMuted(!enabled);
        this.audio.setMusicMuted(!enabled);
        this.ui.setMuteUI(!enabled, !enabled);
      },
    });
    this.playables.firstFrameReady();
    this.playables.gameReady();

    this.lastFrameMs = performance.now();
    this.rafId = requestAnimationFrame((t) => this.loop(t));

    // Temporary dev-only testing panel (automatically excluded from `npm run build`!)
    if (import.meta.env.DEV) {
      void import('../dev/DevPanel').then(({ DevPanel }) => {
        new DevPanel({
          onToggleGodMode: (enabled) => {
            this.godMode = enabled;
            this.ui.spawnCallout(enabled ? '🛡 GOD MODE ON' : 'GOD MODE OFF', enabled ? '#4ade80' : '#fff');
          },
          onTriggerChaos: (id) => {
            if (this.state !== 'PLAYING') return;
            this.chaos.forceEvents([CHAOS_EVENTS[id]], this.getChaosCallbacks(), 12);
          },
          onTriggerDoubleChaos: () => {
            if (this.state !== 'PLAYING') return;
            this.chaos.forceEvents(this.chaos.pickRandomDoublePair(), this.getChaosCallbacks(), 12);
          },
          onClearChaos: () => {
            if (this.state !== 'PLAYING') return;
            this.chaos.forceClear(this.getChaosCallbacks());
          },
          onJumpTime: (seconds) => {
            this.runTime += seconds;
            this.ui.spawnCallout(`+${seconds}s (${Math.floor(this.runTime)}s)`, '#fbbf24');
          },
          onAddCoins: (amount) => {
            this.save.addCoins(amount);
            this.audio.playCoin(3);
            this.ui.spawnCallout(`+${amount} 🪙`, '#34d399');
            const s = this.save.getData();
            if (this.state === 'MENU') {
              this.ui.showMenu(s.totalCoins, s.bestScore, this.save.getTotalStars());
            }
          },
        });
      });
    }
  }

  private applySavedCosmetics(): void {
    const s = this.save.getData();
    this.player.applySkin(s.equippedSkin);
    this.player.applyFace(s.equippedFace);
  }

  private openShop(): void {
    this.audio.playClick();
    this.player.setShopPreview(true);
    this.ui.showShop(this.save.getData());
  }

  private closeShop(): void {
    this.audio.playClick();
    this.player.setShopPreview(false);
    const s = this.save.getData();
    this.ui.hideShop(s);
    this.ui.showMenu(s.totalCoins, s.bestScore, this.save.getTotalStars());
  }

  private openLevels(): void {
    this.audio.playClick();
    this.audio.stopMusic();
    this.state = 'MENU';
    this.resetWorldState(null);
    this.ui.showLevels(this.save.getData());
  }

  private handleSkinSelect(id: SkinId, cost: number): void {
    const result = this.save.buyOrEquipSkin(id, cost);
    if (result === 'bought') {
      this.audio.playPurchase();
      this.particles.burstCoin(0, 1.4, 0);
    } else if (result === 'equipped') {
      this.audio.playClick();
    } else {
      this.audio.playBump();
      return;
    }
    this.player.applySkin(id);
    this.player.size.addSquashImpulse(4.5);
    this.ui.renderShop(this.save.getData());
  }

  private handleFaceSelect(id: FaceId, cost: number): void {
    const result = this.save.buyOrEquipFace(id, cost);
    if (result === 'bought') {
      this.audio.playPurchase();
      this.particles.burstCoin(0, 1.7, 0);
    } else if (result === 'equipped') {
      this.audio.playClick();
    } else {
      this.audio.playBump();
      return;
    }
    this.player.applyFace(id);
    this.player.size.addSquashImpulse(-4.0);
    this.ui.renderShop(this.save.getData());
  }

  private handleTrailSelect(id: TrailId, cost: number): void {
    const result = this.save.buyOrEquipTrail(id, cost);
    if (result === 'bought') {
      this.audio.playPurchase();
    } else if (result === 'equipped') {
      this.audio.playClick();
    } else {
      this.audio.playBump();
      return;
    }
    // Emit quick preview burst so player sees the trail immediately!
    const t = TRAILS.find((item) => item.id === id);
    if (t && t.colors.length > 0) {
      for (let i = 0; i < 10; i++) {
        this.particles.spawnTrailDot(0, 1.0, 0.3, t.colors[i % t.colors.length], 1.1, id === 'fire' ? 2.6 : 1.5);
      }
    }
    this.ui.renderShop(this.save.getData());
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => this.handleResize());
    window.addEventListener('keydown', (e) => this.handleKeyDown(e));
    window.addEventListener('pointerdown', () => this.audio.unlock(), { once: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'PLAYING') {
        this.togglePause();
      }
    });
  }

  private handleResize(): void {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.repeat) return;
    const code = e.code;

    if (this.state === 'PLAYING') {
      if (code === 'ArrowLeft' || code === 'KeyA') {
        e.preventDefault();
        this.requestSize('SMALL');
      } else if (code === 'ArrowRight' || code === 'KeyD') {
        e.preventDefault();
        this.requestSize('GIANT');
      } else if (code === 'Escape' || code === 'KeyP') {
        this.togglePause();
      }
    } else if (this.state === 'GAMEOVER') {
      if (this.reviveInProgress) return;
      if (code === 'Space' || code === 'Enter') {
        e.preventDefault();
        this.retryCurrent();
      }
    } else if (this.state === 'LEVEL_COMPLETE') {
      if (code === 'Space' || code === 'Enter') {
        e.preventDefault();
        this.startNextLevel();
      }
    } else if (this.state === 'MENU') {
      if (code === 'Space' || code === 'Enter') {
        e.preventDefault();
        this.startSurvival();
      }
    } else if (this.state === 'PAUSED') {
      if (code === 'Escape' || code === 'KeyP' || code === 'Space') {
        e.preventDefault();
        this.togglePause();
      }
    }
  }

  private requestSize(mode: SizeMode): void {
    if (this.state !== 'PLAYING' || this.player.isInRagdoll()) return;
    const changed = this.player.size.setTargetSize(mode);
    if (!changed) return;

    if (mode === 'SMALL') {
      this.audio.playShrink();
      this.particles.burstSizeShift(this.player.position.x, this.player.position.y, this.player.position.z, false);
    } else {
      this.audio.playGrow();
      this.particles.burstSizeShift(this.player.position.x, this.player.position.y, this.player.position.z, true);
      this.cameraCtrl.addShake(0.14);
    }
  }

  private toggleSfx(): void {
    const next = !this.audio.isSfxMuted();
    this.audio.setSfxMuted(next);
    this.save.setSfxMuted(next);
    this.ui.setMuteUI(next, this.audio.isMusicMuted());
    if (!next) this.audio.playClick();
  }

  private toggleMusic(): void {
    const next = !this.audio.isMusicMuted();
    this.audio.setMusicMuted(next);
    this.save.setMusicMuted(next);
    this.ui.setMuteUI(this.audio.isSfxMuted(), next);
    this.audio.playClick();
  }

  private togglePause(): void {
    if (this.state === 'PLAYING') {
      this.state = 'PAUSED';
      this.ui.showPaused();
      this.audio.playClick();
    } else if (this.state === 'PAUSED') {
      this.state = 'PLAYING';
      this.lastFrameMs = performance.now();
      this.ui.hidePaused();
      this.audio.playClick();
    }
  }

  private goToMenu(): void {
    this.audio.playClick();
    this.audio.stopMusic();
    this.state = 'MENU';
    this.gameMode = 'survival';
    this.activeLevelDef = null;
    this.resetWorldState(null);
    this.applySavedCosmetics();
    const saved = this.save.getData();
    this.ui.showMenu(saved.totalCoins, saved.bestScore, this.save.getTotalStars());
  }

  private startSurvival(): void {
    this.gameMode = 'survival';
    this.activeLevelDef = null;
    this.startRun();
  }

  private startLevel(levelId: number): void {
    const def = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
    this.gameMode = 'level';
    this.activeLevelDef = def;
    this.startRun();
  }

  private startNextLevel(): void {
    if (!this.activeLevelDef) {
      this.startSurvival();
      return;
    }
    const nextId = this.activeLevelDef.id < LEVELS.length ? this.activeLevelDef.id + 1 : 1;
    this.startLevel(nextId);
  }

  private retryCurrent(): void {
    if (this.gameMode === 'level' && this.activeLevelDef) {
      this.startLevel(this.activeLevelDef.id);
    } else {
      this.startSurvival();
    }
  }

  private startRun(): void {
    this.audio.unlock();
    this.audio.playClick();
    this.resetWorldState(this.gameMode === 'level' ? this.activeLevelDef : null);
    this.applySavedCosmetics();
    this.state = 'PLAYING';
    this.ui.showPlaying();
    this.audio.startMusic();
    this.pushHudSnapshot();
  }

  private resetWorldState(levelDef: LevelDefinition | null): void {
    this.runTime = 0;
    this.currentLevel = 1;
    this.currentSpeed = levelDef ? BASE_RUN_SPEED * levelDef.speedMult : BASE_RUN_SPEED;
    this.hitstopTimer = 0;
    this.trailTimer = 0;
    this.emberTimer = 0;
    this.heavyStreakTimer = 0;
    this.giantStompTimer = 0;
    this.reverseSafeTimer = 0;
    this.reverseEntryGrace = 0;
    this.revivedThisRun = false;
    this.reviveInProgress = false;
    this.reviveShieldTimer = 0;
    this.coinsSavedThisRun = 0;
    this.player.setShieldBlink(false, 0);
    this.physics.reset();
    this.chaos.reset();
    if (levelDef) {
      this.chaos.configureForLevel(levelDef.chaosMode, levelDef.chaosEvent, levelDef.chaosInterval ?? 5);
    }
    this.speedLines.hideAll();
    this.particles.clear();
    this.player.reset();
    this.cameraCtrl.reset();
    this.world.reset(levelDef);
    const saved = this.save.getData();
    this.score.reset(saved.bestScore, saved.bestDistance);
    this.targetSkyColor.setHex(DEFAULT_SKY_COLOR);
    this.targetFogColor.setHex(DEFAULT_FOG_COLOR);
    this.skyColor.copy(this.targetSkyColor);
    this.fogColor.copy(this.targetFogColor);
    this.fog.color.copy(this.fogColor);
  }

  private triggerLevelComplete(): void {
    if (this.state !== 'PLAYING' || !this.activeLevelDef) return;
    this.state = 'LEVEL_COMPLETE';
    this.audio.stopMusic();
    this.audio.playPurchase();
    this.speedLines.hideAll();
    this.particles.burstSmash(0, 2.2, this.player.position.z - 1.5, 0x4ade80, true);
    this.particles.burstCoin(0, 2.0, this.player.position.z);
    this.ui.flashScreen('#4ade80', 0.28);

    const lv = this.activeLevelDef;
    const coinsRun = this.score.getCoinsRun();
    // 1★ clear, 2★ 50% coins (or no revive!), 3★ hit starCoinTarget!
    let stars = 1;
    if (coinsRun >= Math.ceil(lv.starCoinTarget * 0.5) || !this.revivedThisRun) stars = 2;
    if (coinsRun >= lv.starCoinTarget) stars = 3;

    const coinsDelta = Math.max(0, coinsRun - this.coinsSavedThisRun);
    this.save.addCoins(coinsDelta + lv.clearBonus);
    this.coinsSavedThisRun = coinsRun;
    this.save.recordLevelClear(lv.id, stars, LEVELS.length);
    this.pushHudSnapshot();

    window.setTimeout(() => {
      if (this.state !== 'LEVEL_COMPLETE') return;
      this.ui.showLevelComplete({
        levelId: lv.id,
        stars,
        coinsRun,
        clearBonus: lv.clearBonus,
        starCoinTarget: lv.starCoinTarget,
        hasNext: lv.id < LEVELS.length,
      });
    }, 450);
  }

  private triggerGameOver(reason: string, knockbackX = 0, knockbackY = 9, knockbackZ = 8): void {
    if (this.state !== 'PLAYING') return;

    // Temporary Dev God Mode: bounce safely instead of dying!
    if (this.godMode) {
      if (this.godCooldown <= 0) {
        this.godCooldown = 0.7;
        this.audio.playBump();
        this.player.triggerHurtShake();
        this.cameraCtrl.addShake(0.18);
        this.ui.spawnCallout(`🛡 ${reason}`, '#4ade80');
      }
      if (this.physics.getModifiers().reverseGravity) {
        this.player.position.y = REVERSE_CEILING_Y - this.player.size.getCollisionHeight();
        this.player.velocity.y = 0;
        this.player.grounded = true;
      } else if (this.player.position.y < -0.5) {
        this.player.position.y = 0.2;
        this.player.velocity.y = 10;
        this.player.grounded = false;
      }
      return;
    }

    this.state = 'GAMEOVER';
    this.audio.stopMusic();
    this.audio.playGameOver();
    this.cameraCtrl.addShake(0.65);
    this.ui.flashScreen('#ff3b5c', 0.34);

    this.particles.burstBonk(this.player.position.x, this.player.position.y, this.player.position.z);
    this.speedLines.hideAll();
    this.player.triggerRagdoll(knockbackX, knockbackY, knockbackZ);

    const coinsEarned = this.score.getCoinsRun();
    const finalScore = this.score.getScore();
    const finalDist = this.score.getDistance();

    // Only persist coins earned since the last Game Over (prevents double-counting after a revive!)
    const coinsDelta = Math.max(0, coinsEarned - this.coinsSavedThisRun);
    this.save.addCoins(coinsDelta);
    this.coinsSavedThisRun = coinsEarned;
    // Only persist best score during Survival Mode (Level Mode saves stars + bonuses)
    const isNewBest =
      this.gameMode === 'survival' ? this.save.updateBest(finalScore, finalDist) : false;
    this.playables.sendScore(finalScore);
    this.pushHudSnapshot();

    const canRevive = !this.revivedThisRun && (this.playables.hasRewardedAds() || import.meta.env.DEV);

    window.setTimeout(() => {
      if (this.state !== 'GAMEOVER') return;
      this.ui.showGameOver({
        reason,
        score: finalScore,
        distance: finalDist,
        coinsEarned,
        bestScore: this.save.getData().bestScore,
        isNewBest,
        canRevive,
      });
    }, 520);
  }

  private async handleRevive(): Promise<void> {
    if (this.state !== 'GAMEOVER' || this.revivedThisRun || this.reviveInProgress) return;
    this.reviveInProgress = true;
    this.audio.playClick();
    this.ui.setReviveLoading(true);

    // Pause game audio during the rewarded ad (YouTube Playables best practice)
    const prevSfxMuted = this.audio.isSfxMuted();
    const prevMusicMuted = this.audio.isMusicMuted();
    this.audio.setSfxMuted(true);
    this.audio.setMusicMuted(true);

    let result = await this.playables.requestRewardedAd('revive-run-1');

    // In local Vite dev only (when ytgame SDK isn't present), simulate a short ad break
    // so you can test the complete Revive flow end-to-end. Stripped from production builds!
    if (result === 'unavailable' && import.meta.env.DEV) {
      await new Promise<void>((resolve) => window.setTimeout(resolve, 1200));
      result = 'earned';
    }

    // Restore audio state
    this.audio.setSfxMuted(prevSfxMuted);
    this.audio.setMusicMuted(prevMusicMuted);
    this.reviveInProgress = false;

    if (this.state !== 'GAMEOVER') return;

    if (result === 'earned') {
      this.revivedThisRun = true;
      this.reviveShieldTimer = 2.4;
      const mods = this.physics.getModifiers();
      const respawnY = mods.reverseGravity
        ? REVERSE_CEILING_Y - this.player.size.getCollisionHeight()
        : 0;
      this.player.reviveAt(respawnY, mods.reverseGravity);
      this.ui.hideGameOver();
      this.state = 'PLAYING';
      this.lastFrameMs = performance.now();
      this.audio.startMusic();
      this.audio.playPurchase();
      this.ui.spawnCallout('REVIVED! 🛡 2.4s', '#c084fc');
      this.ui.flashScreen('#c084fc', 0.25);
      this.pushHudSnapshot();
    } else if (result === 'dismissed') {
      this.ui.setReviveLoading(false, 'Watch the full ad to revive.');
    } else {
      this.ui.setReviveLoading(false, 'Ad unavailable right now — try Retry!');
    }
  }

  private loop(nowMs: number): void {
    this.rafId = requestAnimationFrame((t) => this.loop(t));

    const rawDt = Math.min(0.05, Math.max(0.001, (nowMs - this.lastFrameMs) / 1000));
    this.lastFrameMs = nowMs;

    if (this.state === 'MENU') {
      this.updateMenu(rawDt);
    } else if (this.state === 'PLAYING') {
      if (this.hitstopTimer > 0) {
        this.hitstopTimer -= rawDt;
        this.particles.update(rawDt * 0.35);
      } else {
        this.updatePlaying(rawDt);
      }
    } else if (this.state === 'GAMEOVER') {
      this.updateGameOver(rawDt);
    } else if (this.state === 'LEVEL_COMPLETE') {
      this.particles.update(rawDt);
      this.player.updateVisuals(rawDt, 0, 0);
      this.cameraCtrl.updatePlaying(
        rawDt,
        this.player.position,
        this.player.size.getCurrentScale(),
        true,
        false,
        1.0
      );
    }

    this.skyColor.lerp(this.targetSkyColor, 1 - Math.exp(-3 * rawDt));
    this.fogColor.lerp(this.targetFogColor, 1 - Math.exp(-3 * rawDt));
    this.fog.color.copy(this.fogColor);

    this.sunLight.position.set(this.player.position.x + 16, 28, this.player.position.z + 14);
    this.sunLight.target.position.set(this.player.position.x, 0, this.player.position.z - 6);

    this.renderer.render(this.scene, this.camera);
  }

  private updateMenu(dt: number): void {
    this.player.updateMenuShowcase(dt);
    this.cameraCtrl.updateMenu(dt, this.player.size.getCurrentScale());
    this.coins.update(dt, this.player.position, 0, 0, () => {});
    this.emitCosmeticTrail(dt, 0.22);
    this.particles.update(dt);
  }

  private updateGameOver(dt: number): void {
    this.player.velocity.y -= 28 * dt;
    this.player.position.addScaledVector(this.player.velocity, dt);
    if (this.player.position.y < -12) {
      this.player.position.y = -12;
      this.player.velocity.set(0, 0, 0);
    }
    this.player.updateVisuals(dt, 0, 0);
    this.particles.update(dt);
    this.cameraCtrl.updatePlaying(dt, this.player.position, this.player.size.getCurrentScale(), true);
  }

  private emitCosmeticTrail(dt: number, interval: number): void {
    const trailId = this.save.getData().equippedTrail;
    if (trailId === 'none') return;
    const spec = TRAILS.find((t) => t.id === trailId);
    if (!spec || spec.colors.length === 0) return;

    this.trailTimer -= dt;
    if (this.trailTimer <= 0) {
      this.trailTimer = interval;
      const color = spec.colors[Math.floor(Math.random() * spec.colors.length)];
      this.particles.spawnTrailDot(
        this.player.position.x,
        this.player.position.y,
        this.player.position.z,
        color,
        this.player.size.getCurrentScale(),
        trailId === 'fire' ? 2.6 : 1.5
      );
    }
  }

  private getChaosCallbacks() {
    return {
      onWarning: (events: ChaosEventSpec[]) => {
        this.audio.playChaosWarning();
        const label =
          events.length > 1
            ? `⚠ DOUBLE: ${events.map((e) => e.title).join(' + ')}!`
            : `⚠ ${events[0].title}!`;
        this.ui.spawnCallout(label, events[0].color);
      },
      onStart: (events: ChaosEventSpec[]) => {
        this.physics.applyChaosEvents(events);
        const modsNow = this.physics.getModifiers();
        if (modsNow.reverseGravity) {
          this.audio.playFlip();
          this.player.setUpsideDown(true);
          this.player.grounded = false;
          this.player.velocity.y = 14;
          this.reverseEntryGrace = 0.6;
        } else {
          this.audio.playChaosStart();
        }
        this.targetSkyColor.setHex(events[0].skyTop);
        this.targetFogColor.setHex(events[0].fogColor);
        this.ui.flashScreen(events[0].color, 0.24);
        this.cameraCtrl.addShake(events.length > 1 ? 0.36 : 0.28);
        if (events.some((e) => e.id === 'slippery_world')) this.world.setFloorOverride('SLIPPERY');
        else if (events.some((e) => e.id === 'bounce_world')) this.world.setFloorOverride('BOUNCE');
        else this.world.setFloorOverride('NORMAL');
        this.world.setLavaActive(modsNow.lavaActive, this.player.position.z);
        this.world.setHighGravityActive(modsNow.gravityMult > 1.2);
        this.world.setGiantWorldScale(modsNow.worldScale);
        this.world.setReverseGravityActive(modsNow.reverseGravity, this.player.position.z);
        this.world.setRotationAmplitude(modsNow.rotationAmplitude);
      },
      onEnd: (ended: ChaosEventSpec[]) => {
        this.physics.reset();
        this.world.setFloorOverride('NORMAL');
        this.world.setLavaActive(false);
        this.world.setHighGravityActive(false);
        this.world.setGiantWorldScale(1.0);
        this.world.setReverseGravityActive(false);
        this.world.setRotationAmplitude(0);
        if (ended.some((e) => e.reverseGravity)) {
          this.player.setUpsideDown(false);
          this.player.grounded = false;
          this.player.velocity.y = -3.5;
          this.reverseSafeTimer = 1.85; // safe gentle flip-back landing cushion!
          this.audio.playFlip();
        }
        this.targetSkyColor.setHex(DEFAULT_SKY_COLOR);
        this.targetFogColor.setHex(DEFAULT_FOG_COLOR);
        const bonus = ended.length > 1 ? 200 : 100;
        this.score.addBonus(bonus);
        this.ui.spawnCallout(ended.length > 1 ? 'DOUBLE CHAOS! +200' : 'CHAOS SURVIVED! +100', '#4ade80');
      },
    };
  }

  private updatePlaying(dt: number): void {
    this.runTime += dt;
    if (this.godCooldown > 0) this.godCooldown = Math.max(0, this.godCooldown - dt);

    const targetSpeed =
      this.gameMode === 'level' && this.activeLevelDef
        ? BASE_RUN_SPEED * this.activeLevelDef.speedMult
        : Math.min(MAX_RUN_SPEED, BASE_RUN_SPEED + this.runTime * 0.048);
    this.currentSpeed += (targetSpeed - this.currentSpeed) * (1 - Math.exp(-2 * dt));

    // Level-up callouts apply in Survival Mode only
    if (this.gameMode === 'survival') {
      const nextLevel = this.runTime < 30 ? 1 : this.runTime < 60 ? 2 : this.runTime < 120 ? 3 : 4;
      if (nextLevel > this.currentLevel) {
        this.currentLevel = nextLevel;
        const msg =
          nextLevel === 2
            ? 'LEVEL 2! FASTER!'
            : nextLevel === 3
            ? 'LEVEL 3! COMBOS UP!'
            : '🔥 MAX CHAOS! DOUBLE EVENTS!';
        const col = nextLevel === 2 ? '#38bdf8' : nextLevel === 3 ? '#fb923c' : '#f43f5e';
        this.ui.spawnCallout(msg, col);
        this.audio.playChaosWarning();
      }
    }

    this.chaos.update(dt, this.runTime, this.getChaosCallbacks());

    const mods = this.physics.getModifiers();
    const ceilingY = mods.reverseGravity ? null : this.getCeilingClearanceAt(this.player.position.z);
    this.player.size.update(dt, ceilingY, () => {
      this.audio.playBump();
      this.cameraCtrl.addShake(0.1);
    });

    const isGiant = this.player.size.getEffectiveMode() === 'GIANT';
    const isHighGrav = mods.gravityMult > 1.2;
    const isGiantWorld = mods.worldScale > 1.08;

    // Funny heavy squash & slight -10% lumbering slowdown when GIANT on High Gravity ground!
    // (Kept to grounded only so airborne large-gap launches keep full safe distance.)
    this.player.size.setHeavySquash(isHighGrav && isGiant ? 0.16 : isHighGrav ? 0.05 : 0);
    const heavyGroundSlow = isHighGrav && isGiant && this.player.grounded ? 0.9 : 1.0;

    const slipFactor = this.physics.getSlipFactor(isGiant);
    const launchBoostZ = this.player.grounded ? 0 : this.player.velocity.z;
    const forwardStep = (this.currentSpeed * heavyGroundSlow + launchBoostZ) * dt;
    this.player.position.z -= forwardStep;

    // Gentle sway during Slippery World or Chaos Rotation
    const roll = this.world.getWorldRoll();
    if (slipFactor > 0.05 && this.player.grounded) {
      this.player.position.x = Math.sin(this.runTime * (isGiant ? 3.2 : 2.1)) * 0.42 * slipFactor;
    } else if (Math.abs(roll) > 0.02) {
      this.player.position.x = -Math.sin(roll) * (isGiant ? 2.1 : 1.1);
    } else {
      this.player.position.x *= Math.exp(-8 * dt);
    }

    this.obstacles.update(dt, this.player.position.z);
    this.world.update(dt, this.player.position.z, this.runTime);

    if (this.reverseSafeTimer > 0) this.reverseSafeTimer = Math.max(0, this.reverseSafeTimer - dt);
    if (this.reverseEntryGrace > 0) this.reverseEntryGrace = Math.max(0, this.reverseEntryGrace - dt);
    if (this.reviveShieldTimer > 0) {
      this.reviveShieldTimer = Math.max(0, this.reviveShieldTimer - dt);
      this.player.setShieldBlink(this.reviveShieldTimer > 0, this.runTime);
    }

    // Check ground obstacles normally, or ceiling obstacles when upside-down!
    if (this.reviveShieldTimer <= 0) {
      if (!mods.reverseGravity) {
        if (this.reverseSafeTimer <= 0.15) {
          const died = this.checkObstacleInteractions(dt);
          if (died) return;
        }
      } else if (this.reverseEntryGrace <= 0) {
        const died = this.checkCeilingObstacleInteractions(dt);
        if (died) return;
      }
    }

    // Vertical physics (normal OR Reverse Gravity upside-down running!)
    const playerWeight = this.player.size.getWeight();
    const gravity = this.physics.getEffectiveGravity(playerWeight);

    if (mods.reverseGravity) {
      const targetCeilingFeetY = REVERSE_CEILING_Y - this.player.size.getCollisionHeight();
      if (!this.player.grounded) {
        this.player.velocity.y += gravity * dt;
        this.player.position.y += this.player.velocity.y * dt;
        if (this.player.position.y >= targetCeilingFeetY) {
          this.player.position.y = targetCeilingFeetY;
          this.player.velocity.y = 0;
          this.player.velocity.z = 0;
          this.player.grounded = true;
          this.player.size.addSquashImpulse(4.5);
          this.audio.playLand(this.player.size.getCurrentScale());
        }
      } else {
        this.player.position.y = targetCeilingFeetY;
        this.audio.playFootstep(this.player.size.getCurrentScale(), isGiantWorld);
      }
      this.player.updateShadow(REVERSE_CEILING_Y - 0.04);
    } else {
      const surface = this.world.isOverGround(this.player.position.z);
      const narrowSafe = this.isNarrowBeamSupporting(this.player.position.z);
      const hasSolidFloor =
        surface.groundedSurface ||
        this.isFragileBridgeSupporting(this.player.position.z) ||
        narrowSafe ||
        this.reverseSafeTimer > 0 ||
        this.reviveShieldTimer > 0;

      if (!this.player.grounded) {
        const dropGrav = this.reverseSafeTimer > 0 ? gravity * 0.62 : gravity;
        this.player.velocity.y -= dropGrav * dt;
        this.player.position.y += this.player.velocity.y * dt;

        if (hasSolidFloor && this.player.position.y <= 0 && this.player.velocity.y <= 0) {
          const impact = this.player.velocity.y;
          this.player.position.y = 0;

          const bounceVel = this.physics.getLandingBounceVelocity(impact, this.player.size.getBounceMult());
          if (bounceVel > 1.0 && ceilingY === null) {
            this.player.velocity.y = bounceVel;
            this.player.velocity.z = 0.8;
            this.player.grounded = false;
            this.player.size.addSquashImpulse(5.5);
            this.audio.playBounce(this.player.size.getCurrentScale());
            this.particles.burstLandDust(this.player.position.x, 0, this.player.position.z, this.player.size.getCurrentScale());
          } else {
            this.player.velocity.y = 0;
            this.player.velocity.z = 0;
            this.player.grounded = true;
            const sc = this.player.size.getCurrentScale();
            this.player.size.addSquashImpulse(Math.min(7.5, Math.abs(impact) * 0.25 * Math.max(0.7, sc)));
            this.audio.playLand(sc);
            this.particles.burstLandDust(this.player.position.x, 0, this.player.position.z, sc);
            if (sc > 1.25 && Math.abs(impact) > 9) {
              this.cameraCtrl.addShake(0.22);
            }
          }
        }
      } else {
        if (!hasSolidFloor) {
          this.player.grounded = false;
        } else {
          this.audio.playFootstep(this.player.size.getCurrentScale(), isGiantWorld);
          // Earth-shaking footsteps when GIANT runs inside Giant World!
          if (isGiantWorld && isGiant) {
            this.giantStompTimer -= dt;
            if (this.giantStompTimer <= 0) {
              this.giantStompTimer = 0.28;
              this.cameraCtrl.addShake(0.14);
              this.particles.burstLandDust(this.player.position.x, 0, this.player.position.z, 1.35);
            }
          }
          if (mods.bounceMult > 1.5 && ceilingY === null && Math.sin(this.runTime * 7.5) > 0.92) {
            this.player.grounded = false;
            this.player.velocity.y = 8.4 * this.player.size.getBounceMult();
            this.player.size.addSquashImpulse(-3.6);
            this.audio.playBounce(0.75);
          }
        }
      }

      this.player.updateShadow(hasSolidFloor ? 0 : -12);
    }

    const lavaY = this.world.getLavaY();
    if (
      !mods.reverseGravity &&
      this.reverseSafeTimer <= 0 &&
      this.reviveShieldTimer <= 0 &&
      (this.player.position.y < -3.4 || (mods.lavaActive && this.player.position.y <= lavaY + 0.1))
    ) {
      const reason = mods.lavaActive ? 'LAVA SPLASH! 🔥' : 'FELL IN THE GAP!';
      this.triggerGameOver(reason, 0, 10, 2);
      return;
    }

    this.coins.update(
      dt,
      this.player.position,
      this.player.size.getCollisionHeight(),
      this.player.size.getCollisionRadius(),
      (cx, cy, cz) => {
        const combo = this.score.addCoin();
        this.audio.playCoin(combo);
        this.particles.burstCoin(cx, cy, cz);
      }
    );

    // Continuous rising heat embers during Lava Rising!
    if (mods.lavaActive) {
      this.emberTimer -= dt;
      if (this.emberTimer <= 0) {
        this.emberTimer = 0.065;
        this.particles.spawnLavaEmber(this.player.position.z);
      }
    }

    // Downward falling orange gravity streaks during High Gravity!
    if (isHighGrav) {
      this.heavyStreakTimer -= dt;
      if (this.heavyStreakTimer <= 0) {
        this.heavyStreakTimer = 0.075;
        this.particles.spawnHeavyGravityStreak(this.player.position.z);
      }
    }

    this.emitCosmeticTrail(dt, 0.055);
    this.speedLines.update(dt, this.player.position.z, this.currentSpeed, BASE_RUN_SPEED, MAX_RUN_SPEED);
    this.score.update(dt, Math.max(0, -this.player.position.z));

    // Check Finish Line crossing in Level Mode!
    if (
      this.gameMode === 'level' &&
      this.activeLevelDef &&
      -this.player.position.z >= this.activeLevelDef.targetDistance
    ) {
      this.triggerLevelComplete();
      return;
    }

    this.player.updateVisuals(dt, this.currentSpeed, slipFactor);
    this.particles.update(dt);
    this.cameraCtrl.updatePlaying(
      dt,
      this.player.position,
      this.player.size.getCurrentScale(),
      false,
      mods.reverseGravity,
      mods.worldScale
    );

    this.hudThrottle -= dt;
    if (this.hudThrottle <= 0) {
      this.hudThrottle = 0.05;
      this.pushHudSnapshot();
    }
  }

  private getCeilingClearanceAt(z: number): number | null {
    let lowest: number | null = null;
    for (const ob of this.obstacles.getItems()) {
      if (ob.kind === 'tiny_tunnel' || ob.kind === 'low_ceiling' || ob.kind === 'moving_crusher') {
        if (ob.clearanceY !== undefined && z <= ob.zStart + 0.35 && z >= ob.zEnd - 0.35) {
          lowest = lowest === null ? ob.clearanceY : Math.min(lowest, ob.clearanceY);
        }
      }
    }
    return lowest;
  }

  private isFragileBridgeSupporting(z: number): boolean {
    for (const ob of this.obstacles.getItems()) {
      if (ob.kind === 'fragile_bridge' && z <= ob.zStart + 0.3 && z >= ob.zEnd - 0.3) {
        return !ob.smashed;
      }
    }
    return false;
  }

  private isNarrowBeamSupporting(z: number): boolean {
    for (const ob of this.obstacles.getItems()) {
      if (ob.kind === 'narrow_platform' && z <= ob.zStart + 0.3 && z >= ob.zEnd - 0.3) {
        return !ob.smashed;
      }
    }
    return false;
  }

  private checkCeilingObstacleInteractions(dt: number): boolean {
    const pZ = this.player.position.z;
    const pRadius = this.player.size.getCollisionRadius();

    for (const ob of this.world.getCeilingObstacles()) {
      if (ob.smashed) continue;
      if (pZ > ob.zStart + pRadius * 0.5 || pZ < ob.zEnd - 0.25) continue;

      if (ob.kind === 'ceil_wall') {
        if (this.player.size.isGiantEnoughToSmash()) {
          ob.smashed = true;
          ob.group.visible = false;
          this.score.addBonus(50);
          this.audio.playSmash();
          this.particles.burstSmash(0, REVERSE_CEILING_Y - 1.5, (ob.zStart + ob.zEnd) * 0.5, 0xff595e);
          this.cameraCtrl.addShake(0.4);
          this.hitstopTimer = 0.04;
          this.player.size.addSquashImpulse(5.0);
          this.ui.flashScreen('#ffd43b', 0.16);
          this.ui.spawnCallout('SMASH! +50', '#ffd43b');
        } else {
          this.triggerGameOver('TOO SMALL! GROW!', (Math.random() - 0.5) * 6, -6, 9);
          return true;
        }
      } else if (ob.kind === 'ceil_gate') {
        if (!this.player.size.isSmallEnoughForTunnel()) {
          this.triggerGameOver('TOO BIG! SHRINK!', (Math.random() - 0.5) * 6, -6, 9);
          return true;
        }
      } else if (ob.kind === 'ceil_glass') {
        if (this.player.size.getWeight() > 1.35) {
          ob.collapseTimer += dt * 1.65;
          if (Math.random() < 0.35) {
            this.particles.burstSmash(0, REVERSE_CEILING_Y - 0.15, pZ, 0x67e8f9);
          }
          if (ob.collapseTimer > 0.24) {
            ob.smashed = true;
            ob.group.visible = false;
            this.audio.playCrack();
            this.particles.burstSmash(0, REVERSE_CEILING_Y - 0.2, pZ, 0x67e8f9);
            this.triggerGameOver('GLASS SHATTERED! SHRINK!', 0, 10, 6);
            return true;
          }
        }
      }
    }
    return false;
  }

  private checkObstacleInteractions(dt: number): boolean {
    const pZ = this.player.position.z;
    const pTop = this.player.position.y + this.player.size.getCollisionHeight();
    const pRadius = this.player.size.getCollisionRadius();

    for (const ob of this.obstacles.getItems()) {
      if (!ob.active) continue;

      switch (ob.kind) {
        case 'tiny_tunnel':
        case 'low_ceiling':
        case 'moving_crusher': {
          const zHitStart = ob.zStart + pRadius * 0.45;
          const zHitEnd = ob.zEnd;
          if (pZ <= zHitStart && pZ >= zHitEnd && ob.clearanceY !== undefined) {
            const safeForSmall = this.player.size.isSmallEnoughForTunnel();
            if (pTop > ob.clearanceY + 0.14 && !safeForSmall) {
              const reason =
                ob.kind === 'moving_crusher'
                  ? 'SQUISHED! SHRINK!'
                  : ob.kind === 'tiny_tunnel'
                  ? 'TOO BIG! SHRINK!'
                  : 'BONKED HEAD! SHRINK!';
              this.triggerGameOver(reason, (Math.random() - 0.5) * 6, 8, 9);
              return true;
            }
          }
          break;
        }

        case 'rotating_hammer': {
          const zHitStart = ob.zStart + pRadius * 0.35;
          const zHitEnd = ob.zEnd;
          if (pZ <= zHitStart && pZ >= zHitEnd) {
            // Only hits when hammer swings through the center lane (|angle| < 0.42 rad) AND player isn't SMALL!
            const angle = Math.abs(ob.hammerAngle ?? 1);
            if (angle < 0.44 && !this.player.size.isSmallEnoughForTunnel() && pTop > 1.28) {
              this.triggerGameOver('HAMMERED! SHRINK!', (ob.hammerAngle ?? 0) >= 0 ? -12 : 12, 10, 7);
              return true;
            }
          }
          break;
        }

        case 'narrow_platform': {
          if (pZ <= ob.zStart && pZ >= ob.zEnd && this.player.grounded && !ob.smashed) {
            const scale = this.player.size.getCurrentScale();
            if (scale > 1.05) {
              const isHighGrav = this.physics.getModifiers().gravityMult > 1.2;
              ob.wobbleTimer = (ob.wobbleTimer ?? 0) + dt * (isHighGrav ? 2.6 : 1.65);
              if (ob.wobbleTimer > 0.42) {
                ob.smashed = true;
                this.audio.playCrack();
                this.player.grounded = false;
                this.player.velocity.y = -1.5;
                this.ui.spawnCallout('TOO WIDE! SHRINK!', '#ff595e');
              }
            } else {
              ob.wobbleTimer = Math.max(0, (ob.wobbleTimer ?? 0) - dt * 2.5);
            }
          }
          break;
        }

        case 'giant_wall': {
          if (ob.smashed) break;
          const wallFront = ob.zStart + pRadius * 0.65;
          const wallBack = ob.zEnd - 0.3;
          if (pZ <= wallFront && pZ >= wallBack) {
            if (this.player.size.isGiantEnoughToSmash()) {
              const mega = this.physics.getModifiers().worldScale > 1.08;
              ob.smashed = true;
              ob.group.visible = false;
              this.score.addBonus(mega ? 100 : 50);
              this.audio.playSmash();
              this.particles.burstSmash(0, 1.2, (ob.zStart + ob.zEnd) * 0.5, 0xff6b4a, mega);
              this.cameraCtrl.addShake(mega ? 0.64 : 0.42);
              this.hitstopTimer = mega ? 0.062 : 0.045;
              this.player.size.addSquashImpulse(mega ? 7.0 : 5.5);
              this.ui.flashScreen('#ffd43b', mega ? 0.28 : 0.18);
              this.ui.spawnCallout(mega ? 'MEGA SMASH! +100' : 'SMASH! +50', '#ffd43b');
            } else {
              this.triggerGameOver('TOO SMALL! GROW!', (Math.random() - 0.5) * 5, 9, 11);
              return true;
            }
          }
          break;
        }

        case 'heavy_push_block': {
          if (ob.triggered) break;
          const front = ob.zStart + pRadius * 0.7;
          if (pZ <= front && pZ >= ob.zEnd) {
            if (this.player.size.isGiantEnoughToSmash()) {
              const mega = this.physics.getModifiers().worldScale > 1.08;
              ob.triggered = true;
              ob.pushVelocity = this.currentSpeed * (mega ? 1.72 : 1.48);
              this.score.addBonus(mega ? 80 : 40);
              this.audio.playPush();
              this.particles.burstLandDust(0, 0.3, ob.zStart, mega ? 2.5 : 1.8);
              this.cameraCtrl.addShake(mega ? 0.44 : 0.28);
              this.player.size.addSquashImpulse(mega ? 4.4 : 3.2);
              this.ui.spawnCallout(mega ? 'MEGA PUSH! +80' : 'POWER PUSH! +40', '#ff922b');
            } else {
              this.triggerGameOver('NEED GIANT TO PUSH!', (Math.random() - 0.5) * 6, 8, 10);
              return true;
            }
          }
          break;
        }

        case 'fragile_bridge': {
          if (pZ <= ob.zStart && pZ >= ob.zEnd && this.player.grounded) {
            const weight = this.player.size.getWeight();
            const isHighGrav = this.physics.getModifiers().gravityMult > 1.2;
            const isLava = this.physics.getModifiers().lavaActive;
            if (weight > 1.35 && !ob.smashed) {
              const rate = (isHighGrav ? 2.4 : 1.5) * (isLava ? 1.28 : 1.0);
              ob.collapseTimer = (ob.collapseTimer ?? 0) + dt * rate;
              if (Math.random() < 0.35) {
                this.particles.burstBridgeCrumb(0, 0, pZ - 0.5);
              }
              if (ob.collapseTimer > 0.22 && ob.planks) {
                ob.smashed = true;
                this.audio.playCrack();
                this.cameraCtrl.addShake(0.32);
                for (const p of ob.planks) {
                  p.cracked = true;
                }
                this.player.grounded = false;
                this.player.velocity.y = -2.2;
                this.ui.spawnCallout('TOO HEAVY!', '#ff595e');
              }
            } else if (weight > 0.72 && ob.planks && Math.random() < 0.08) {
              const idx = Math.floor(Math.random() * ob.planks.length);
              ob.planks[idx].mesh.position.x = (Math.random() - 0.5) * 0.1;
            }
          }
          break;
        }

        case 'bouncy_platform': {
          if (!ob.triggered && pZ <= ob.zStart + 0.2 && pZ >= ob.zEnd - 0.2 && this.player.position.y <= 0.6) {
            ob.triggered = true;
            ob.springBounce = 1.0;
            this.player.grounded = false;
            const baseJump = this.player.size.getJumpVelocity() * 1.18;
            this.player.velocity.y = this.physics.getJumpVelocity(baseJump, true);
            this.player.velocity.z = this.currentSpeed * (this.player.size.getLaunchSpeedMult() - 0.85) * 0.45;
            this.player.size.addSquashImpulse(-5.8);
            this.audio.playBounce(this.player.size.getCurrentScale());
            this.particles.burstLandDust(0, 0.4, pZ, this.player.size.getCurrentScale());
            this.score.addBonus(20);
          }
          break;
        }

        case 'large_gap': {
          if (!ob.triggered && pZ <= ob.zStart + 0.45 && pZ >= ob.zStart - 0.65 && this.player.grounded) {
            ob.triggered = true;
            this.player.grounded = false;
            const baseJump = this.player.size.getJumpVelocity() * 1.05;
            this.player.velocity.y = this.physics.getJumpVelocity(baseJump, true);
            const speedBoost = this.currentSpeed * (this.player.size.getLaunchSpeedMult() - 1.0);
            this.player.velocity.z = speedBoost;
            this.player.size.addSquashImpulse(-5.2);
            this.audio.playJump(this.player.size.getCurrentScale());
          }
          break;
        }
      }
    }

    return false;
  }

  private pushHudSnapshot(): void {
    let tutorialText = this.state === 'PLAYING' ? this.world.getActivePrompt(this.player.position.z) : null;
    if (tutorialText) {
      const target = this.player.size.getTargetMode();
      if (tutorialText.includes('SHRINK') && target === 'SMALL') tutorialText = null;
      else if (
        (tutorialText.includes('GROW') || tutorialText.includes('SMASH') || tutorialText.includes('PUSH')) &&
        target === 'GIANT'
      ) {
        tutorialText = null;
      }
    }

    this.ui.updateHUD({
      mode: this.gameMode,
      levelNumber: this.activeLevelDef?.id ?? this.currentLevel,
      levelName: this.activeLevelDef?.name ?? '',
      targetDistance: this.activeLevelDef?.targetDistance ?? 0,
      distance: this.score.getDistance(),
      score: this.score.getScore(),
      coinsRun: this.score.getCoinsRun(),
      totalCoins: this.save.getData().totalCoins,
      bestScore: this.score.getBestScore(),
      bestDistance: this.score.getBestDistance(),
      sizeMode: this.player.size.getEffectiveMode(),
      targetSize: this.player.size.getTargetMode(),
      speed: this.currentSpeed,
      speedMult: this.currentSpeed / BASE_RUN_SPEED,
      level: this.currentLevel,
      tutorialText,
      chaosState: this.chaos.getPhase(),
      chaosEvents: this.chaos.getActiveEvents(),
      chaosRemaining: this.chaos.getRemaining(),
      chaosProgress: this.chaos.getProgress(),
    });
  }

  dispose(): void {
    cancelAnimationFrame(this.rafId);
    this.audio.stopMusic();
    this.renderer.dispose();
  }
}
