import type { FaceId, SaveData, SkinId, TrailId } from '../types/game';

const STORAGE_KEY = 'size_matters_chaos_run_v2';

const DEFAULT_SAVE: SaveData = {
  bestScore: 0,
  bestDistance: 0,
  totalCoins: 0,
  sfxMuted: false,
  musicMuted: false,
  unlockedSkins: ['coral'],
  unlockedFaces: ['classic'],
  unlockedTrails: ['none'],
  equippedSkin: 'coral',
  equippedFace: 'classic',
  equippedTrail: 'none',
  highestUnlockedLevel: 1,
  levelStars: {},
};

export class SaveManager {
  private data: SaveData;

  constructor() {
    this.data = this.load();
  }

  private load(): SaveData {
    try {
      const raw =
        window.localStorage.getItem(STORAGE_KEY) ||
        window.localStorage.getItem('size_matters_chaos_run_v1');
      if (!raw) return this.cloneDefault();
      const parsed = JSON.parse(raw) as Partial<SaveData>;

      const unlockedSkins = Array.isArray(parsed.unlockedSkins)
        ? Array.from(new Set<SkinId>(['coral', ...parsed.unlockedSkins]))
        : ['coral' as SkinId];
      const unlockedFaces = Array.isArray(parsed.unlockedFaces)
        ? Array.from(new Set<FaceId>(['classic', ...parsed.unlockedFaces]))
        : ['classic' as FaceId];
      const unlockedTrails = Array.isArray(parsed.unlockedTrails)
        ? Array.from(new Set<TrailId>(['none', ...parsed.unlockedTrails]))
        : ['none' as TrailId];

      const equippedSkin: SkinId =
        parsed.equippedSkin && unlockedSkins.includes(parsed.equippedSkin)
          ? parsed.equippedSkin
          : 'coral';
      const equippedFace: FaceId =
        parsed.equippedFace && unlockedFaces.includes(parsed.equippedFace)
          ? parsed.equippedFace
          : 'classic';
      const equippedTrail: TrailId =
        parsed.equippedTrail && unlockedTrails.includes(parsed.equippedTrail)
          ? parsed.equippedTrail
          : 'none';

      const highestUnlockedLevel =
        Number.isFinite(parsed.highestUnlockedLevel) && parsed.highestUnlockedLevel! >= 1
          ? Math.floor(parsed.highestUnlockedLevel!)
          : 1;
      const levelStars: Record<number, number> = {};
      if (parsed.levelStars && typeof parsed.levelStars === 'object') {
        for (const [k, v] of Object.entries(parsed.levelStars)) {
          const id = Number(k);
          const stars = Number(v);
          if (Number.isInteger(id) && id >= 1 && Number.isFinite(stars) && stars >= 1) {
            levelStars[id] = Math.min(3, Math.floor(stars));
          }
        }
      }

      return {
        bestScore: Number.isFinite(parsed.bestScore) ? Math.max(0, Math.floor(parsed.bestScore!)) : 0,
        bestDistance: Number.isFinite(parsed.bestDistance) ? Math.max(0, Math.floor(parsed.bestDistance!)) : 0,
        totalCoins: Number.isFinite(parsed.totalCoins) ? Math.max(0, Math.floor(parsed.totalCoins!)) : 0,
        sfxMuted: Boolean(parsed.sfxMuted),
        musicMuted: Boolean(parsed.musicMuted),
        unlockedSkins,
        unlockedFaces,
        unlockedTrails,
        equippedSkin,
        equippedFace,
        equippedTrail,
        highestUnlockedLevel,
        levelStars,
      };
    } catch {
      return this.cloneDefault();
    }
  }

  private cloneDefault(): SaveData {
    return {
      ...DEFAULT_SAVE,
      unlockedSkins: [...DEFAULT_SAVE.unlockedSkins],
      unlockedFaces: [...DEFAULT_SAVE.unlockedFaces],
      unlockedTrails: [...DEFAULT_SAVE.unlockedTrails],
      levelStars: {},
    };
  }

  private persist(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore storage quota or sandboxed iframe errors
    }
  }

  getData(): Readonly<SaveData> {
    return this.data;
  }

  addCoins(amount: number): number {
    if (amount <= 0) return this.data.totalCoins;
    this.data.totalCoins += Math.floor(amount);
    this.persist();
    return this.data.totalCoins;
  }

  updateBest(score: number, distance: number): boolean {
    let isNewBest = false;
    const s = Math.floor(score);
    const d = Math.floor(distance);
    if (s > this.data.bestScore) {
      this.data.bestScore = s;
      isNewBest = true;
    }
    if (d > this.data.bestDistance) {
      this.data.bestDistance = d;
    }
    this.persist();
    return isNewBest;
  }

  setSfxMuted(muted: boolean): void {
    this.data.sfxMuted = muted;
    this.persist();
  }

  setMusicMuted(muted: boolean): void {
    this.data.musicMuted = muted;
    this.persist();
  }

  buyOrEquipSkin(id: SkinId, cost: number): 'bought' | 'equipped' | 'insufficient' {
    if (this.data.unlockedSkins.includes(id)) {
      this.data.equippedSkin = id;
      this.persist();
      return 'equipped';
    }
    if (this.data.totalCoins < cost) return 'insufficient';
    this.data.totalCoins -= cost;
    this.data.unlockedSkins.push(id);
    this.data.equippedSkin = id;
    this.persist();
    return 'bought';
  }

  buyOrEquipFace(id: FaceId, cost: number): 'bought' | 'equipped' | 'insufficient' {
    if (this.data.unlockedFaces.includes(id)) {
      this.data.equippedFace = id;
      this.persist();
      return 'equipped';
    }
    if (this.data.totalCoins < cost) return 'insufficient';
    this.data.totalCoins -= cost;
    this.data.unlockedFaces.push(id);
    this.data.equippedFace = id;
    this.persist();
    return 'bought';
  }

  buyOrEquipTrail(id: TrailId, cost: number): 'bought' | 'equipped' | 'insufficient' {
    if (this.data.unlockedTrails.includes(id)) {
      this.data.equippedTrail = id;
      this.persist();
      return 'equipped';
    }
    if (this.data.totalCoins < cost) return 'insufficient';
    this.data.totalCoins -= cost;
    this.data.unlockedTrails.push(id);
    this.data.equippedTrail = id;
    this.persist();
    return 'bought';
  }

  recordLevelClear(levelId: number, stars: number, maxLevelCount: number): boolean {
    const prev = this.data.levelStars[levelId] ?? 0;
    let newRecord = false;
    if (stars > prev) {
      this.data.levelStars[levelId] = Math.min(3, Math.max(1, Math.floor(stars)));
      newRecord = true;
    }
    if (levelId >= this.data.highestUnlockedLevel && levelId < maxLevelCount) {
      this.data.highestUnlockedLevel = levelId + 1;
    }
    this.persist();
    return newRecord;
  }

  getTotalStars(): number {
    return Object.values(this.data.levelStars).reduce((acc, s) => acc + s, 0);
  }
}
