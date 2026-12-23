export type GameState = 'MENU' | 'PLAYING' | 'PAUSED' | 'GAMEOVER' | 'LEVEL_COMPLETE';

export type GameMode = 'survival' | 'level';

export type SizeMode = 'SMALL' | 'NORMAL' | 'GIANT';

export interface SizeSpec {
  mode: SizeMode;
  scale: number;
  height: number;
  radius: number;
  weight: number;
  jumpVelocity: number;
  launchSpeedMult: number;
  bounceMult: number;
  label: string;
}

export const SIZE_SPECS: Record<SizeMode, SizeSpec> = {
  SMALL: {
    mode: 'SMALL',
    scale: 0.5,
    height: 0.9,
    radius: 0.28,
    weight: 0.42,
    jumpVelocity: 8.6,
    launchSpeedMult: 0.85,
    bounceMult: 0.82,
    label: 'TINY',
  },
  NORMAL: {
    mode: 'NORMAL',
    scale: 1.0,
    height: 1.8,
    radius: 0.54,
    weight: 1.0,
    jumpVelocity: 11.4,
    launchSpeedMult: 1.0,
    bounceMult: 1.0,
    label: 'NORMAL',
  },
  GIANT: {
    mode: 'GIANT',
    scale: 1.5,
    height: 2.7,
    radius: 0.82,
    weight: 2.45,
    jumpVelocity: 16.0,
    launchSpeedMult: 1.28,
    bounceMult: 1.32,
    label: 'GIANT',
  },
};

export const TRACK_WIDTH = 7.2;
export const BASE_RUN_SPEED = 11.6;
export const MAX_RUN_SPEED = 23.2; // exact 2.0x base speed
export const BASE_GRAVITY = 34.0;
export const REVERSE_CEILING_Y = 6.2;

export type ObstacleKind =
  | 'tiny_tunnel'
  | 'giant_wall'
  | 'fragile_bridge'
  | 'low_ceiling'
  | 'moving_crusher'
  | 'heavy_push_block'
  | 'bouncy_platform'
  | 'large_gap'
  | 'rotating_hammer'
  | 'narrow_platform';

export type ChaosEventId =
  | 'low_gravity'
  | 'high_gravity'
  | 'bounce_world'
  | 'slippery_world'
  | 'lava_rising'
  | 'giant_world'
  | 'reverse_gravity'
  | 'chaos_rotation';

export interface ChaosEventSpec {
  id: ChaosEventId;
  title: string;
  shortDesc: string;
  color: string;
  skyTop: number;
  skyBottom: number;
  fogColor: number;
  duration: number;
  gravityMult: number;
  bounceMult: number;
  frictionMult: number;
  lavaActive: boolean;
  worldScale: number;
  reverseGravity: boolean;
  rotationAmplitude: number;
}

export const CHAOS_EVENTS: Record<ChaosEventId, ChaosEventSpec> = {
  low_gravity: {
    id: 'low_gravity',
    title: 'LOW GRAVITY',
    shortDesc: 'FLOATY JUMPS!',
    color: '#38bdf8',
    skyTop: 0x3b1d8f,
    skyBottom: 0x7dd3fc,
    fogColor: 0x67b8f7,
    duration: 8.5,
    gravityMult: 0.56,
    bounceMult: 1.15,
    frictionMult: 1.0,
    lavaActive: false,
    worldScale: 1.0,
    reverseGravity: false,
    rotationAmplitude: 0,
  },
  high_gravity: {
    id: 'high_gravity',
    title: 'HIGH GRAVITY',
    shortDesc: 'HEAVY! WATCH BRIDGES!',
    color: '#f97316',
    skyTop: 0x9a3412,
    skyBottom: 0xfdba74,
    fogColor: 0xf59e56,
    duration: 7.5,
    gravityMult: 1.48,
    bounceMult: 0.72,
    frictionMult: 1.18,
    lavaActive: false,
    worldScale: 1.0,
    reverseGravity: false,
    rotationAmplitude: 0,
  },
  bounce_world: {
    id: 'bounce_world',
    title: 'BOUNCE WORLD',
    shortDesc: 'SUPER BOUNCY FLOORS!',
    color: '#ec4899',
    skyTop: 0x86198f,
    skyBottom: 0xf9a8d4,
    fogColor: 0xf08cc0,
    duration: 8.0,
    gravityMult: 0.94,
    bounceMult: 1.95,
    frictionMult: 0.9,
    lavaActive: false,
    worldScale: 1.0,
    reverseGravity: false,
    rotationAmplitude: 0,
  },
  slippery_world: {
    id: 'slippery_world',
    title: 'SLIPPERY WORLD',
    shortDesc: 'ICY! GIANT SLIDES!',
    color: '#22d3ee',
    skyTop: 0x0e7490,
    skyBottom: 0xcffafe,
    fogColor: 0xa5f3fc,
    duration: 8.0,
    gravityMult: 1.0,
    bounceMult: 1.0,
    frictionMult: 0.24,
    lavaActive: false,
    worldScale: 1.0,
    reverseGravity: false,
    rotationAmplitude: 0,
  },
  lava_rising: {
    id: 'lava_rising',
    title: 'LAVA RISING!',
    shortDesc: 'FLOOR IS LAVA!',
    color: '#ef4444',
    skyTop: 0x7f1d1d,
    skyBottom: 0xfb923c,
    fogColor: 0xd95338,
    duration: 8.5,
    gravityMult: 1.0,
    bounceMult: 1.0,
    frictionMult: 1.0,
    lavaActive: true,
    worldScale: 1.0,
    reverseGravity: false,
    rotationAmplitude: 0,
  },
  giant_world: {
    id: 'giant_world',
    title: 'GIANT WORLD',
    shortDesc: 'MEGA OBSTACLES!',
    color: '#a855f7',
    skyTop: 0x581c87,
    skyBottom: 0xd8b4fe,
    fogColor: 0xc084fc,
    duration: 8.0,
    gravityMult: 1.0,
    bounceMult: 1.0,
    frictionMult: 1.0,
    lavaActive: false,
    worldScale: 1.24,
    reverseGravity: false,
    rotationAmplitude: 0,
  },
  reverse_gravity: {
    id: 'reverse_gravity',
    title: 'REVERSE GRAVITY',
    shortDesc: 'UPSIDE-DOWN RUN!',
    color: '#10b981',
    skyTop: 0x064e3b,
    skyBottom: 0x6ee7b7,
    fogColor: 0x34d399,
    duration: 7.5,
    gravityMult: 0.92,
    bounceMult: 1.0,
    frictionMult: 1.0,
    lavaActive: false,
    worldScale: 1.0,
    reverseGravity: true,
    rotationAmplitude: 0,
  },
  chaos_rotation: {
    id: 'chaos_rotation',
    title: 'CHAOS ROTATION',
    shortDesc: 'WHOA! SPINNING WORLD!',
    color: '#eab308',
    skyTop: 0x1e3a8a,
    skyBottom: 0xfef08a,
    fogColor: 0x60a5fa,
    duration: 8.0,
    gravityMult: 1.0,
    bounceMult: 1.0,
    frictionMult: 0.72,
    lavaActive: false,
    worldScale: 1.0,
    reverseGravity: false,
    rotationAmplitude: 0.2,
  },
};

// ---------------- Cosmetic Shop Catalog ----------------
export type SkinId = 'coral' | 'mint' | 'berry' | 'grape' | 'gold';
export type FaceId = 'classic' | 'cool' | 'derpy' | 'ninja';
export type TrailId = 'none' | 'confetti' | 'bubble' | 'fire';

export interface SkinItem {
  id: SkinId;
  name: string;
  cost: number;
  body: number;
  limb: number;
  accent: number;
  belly: number;
  sprout: number;
  swatch: string;
}

export interface FaceItem {
  id: FaceId;
  name: string;
  cost: number;
  icon: string;
}

export interface TrailItem {
  id: TrailId;
  name: string;
  cost: number;
  icon: string;
  colors: number[];
}

export const SKINS: SkinItem[] = [
  {
    id: 'coral',
    name: 'BLOOP',
    cost: 0,
    body: 0xff5a5f,
    limb: 0xff4048,
    accent: 0xffd166,
    belly: 0xffe8d6,
    sprout: 0x4ade80,
    swatch: 'linear-gradient(135deg,#ff5a5f 60%,#ffd166 100%)',
  },
  {
    id: 'mint',
    name: 'MOCHI',
    cost: 50,
    body: 0x2dd4bf,
    limb: 0x0d9488,
    accent: 0xfef08a,
    belly: 0xf0fdfa,
    sprout: 0xfb7185,
    swatch: 'linear-gradient(135deg,#2dd4bf 60%,#f0fdfa 100%)',
  },
  {
    id: 'berry',
    name: 'BUBBLES',
    cost: 100,
    body: 0xff4d8d,
    limb: 0xe11d74,
    accent: 0x38e8ff,
    belly: 0xfff0f6,
    sprout: 0xfde047,
    swatch: 'linear-gradient(135deg,#ff4d8d 60%,#38e8ff 100%)',
  },
  {
    id: 'grape',
    name: 'JELLY',
    cost: 160,
    body: 0x8b5cf6,
    limb: 0x6d28d9,
    accent: 0xa3e635,
    belly: 0xede9fe,
    sprout: 0x38bdf8,
    swatch: 'linear-gradient(135deg,#8b5cf6 60%,#a3e635 100%)',
  },
  {
    id: 'gold',
    name: 'TROPHY',
    cost: 250,
    body: 0xfbbf24,
    limb: 0xd97706,
    accent: 0xff5a5f,
    belly: 0xfef9c3,
    sprout: 0x4ade80,
    swatch: 'linear-gradient(135deg,#fbbf24 50%,#fff7ae 100%)',
  },
];

export const FACES: FaceItem[] = [
  { id: 'classic', name: 'CLASSIC', cost: 0, icon: '😄' },
  { id: 'cool', name: 'SHADES', cost: 80, icon: '😎' },
  { id: 'derpy', name: 'DERPY', cost: 120, icon: '🤪' },
  { id: 'ninja', name: 'FIERCE', cost: 180, icon: '😤' },
];

export const TRAILS: TrailItem[] = [
  { id: 'none', name: 'CLEAN', cost: 0, icon: '💨', colors: [] },
  { id: 'confetti', name: 'SPARKLE', cost: 60, icon: '✨', colors: [0xffd43b, 0xff4d8d, 0x38bdf8, 0x4ade80] },
  { id: 'bubble', name: 'BUBBLES', cost: 110, icon: '🫧', colors: [0x67e8f9, 0xe0f2fe, 0xffffff] },
  { id: 'fire', name: 'TURBO', cost: 190, icon: '🔥', colors: [0xff5a1f, 0xffb703, 0xfff3b0] },
];

export type DifficultyPhase = 'TUTORIAL' | 'EASY' | 'MEDIUM' | 'ADVANCED';

export interface SaveData {
  bestScore: number;
  bestDistance: number;
  totalCoins: number;
  sfxMuted: boolean;
  musicMuted: boolean;
  unlockedSkins: SkinId[];
  unlockedFaces: FaceId[];
  unlockedTrails: TrailId[];
  equippedSkin: SkinId;
  equippedFace: FaceId;
  equippedTrail: TrailId;
  highestUnlockedLevel: number;
  levelStars: Record<number, number>;
}

export interface HudSnapshot {
  mode: GameMode;
  levelNumber: number;
  levelName: string;
  targetDistance: number;
  distance: number;
  score: number;
  coinsRun: number;
  totalCoins: number;
  bestScore: number;
  bestDistance: number;
  sizeMode: SizeMode;
  targetSize: SizeMode;
  speed: number;
  speedMult: number;
  level: number;
  tutorialText: string | null;
  chaosState: 'IDLE' | 'WARNING' | 'ACTIVE';
  chaosEvents: ChaosEventSpec[];
  chaosRemaining: number;
  chaosProgress: number;
}
