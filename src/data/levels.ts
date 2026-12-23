import type { ChaosEventId, ObstacleKind } from '../types/game';

export interface LevelDefinition {
  id: number;
  name: string;
  targetDistance: number; // meters to reach finish arch
  speedMult: number;      // multiplier on BASE_RUN_SPEED
  bufferLen: number;      // base runway spacing between obstacles
  comboChance: number;    // 0..1 chance of tight combo pairs
  extraSpeed: number;     // extra speed for crusher/hammer
  obstacles: ObstacleKind[];
  chaosMode: 'none' | 'single' | 'double';
  chaosEvent?: ChaosEventId;
  chaosInterval?: number; // seconds between chaos activations
  clearBonus: number;
  starCoinTarget: number; // coins target for 3 stars
  badge: string;
  accent: string;
}

const ALL_OBSTACLES: ObstacleKind[] = [
  'tiny_tunnel',
  'giant_wall',
  'fragile_bridge',
  'low_ceiling',
  'moving_crusher',
  'heavy_push_block',
  'bouncy_platform',
  'large_gap',
  'rotating_hammer',
  'narrow_platform',
];

const INTRO_LEVELS: LevelDefinition[] = [
  {
    id: 1,
    name: 'SHRINK & SMASH',
    targetDistance: 110,
    speedMult: 1.0,
    bufferLen: 13.5,
    comboChance: 0,
    extraSpeed: 0,
    obstacles: ['tiny_tunnel', 'giant_wall', 'low_ceiling'],
    chaosMode: 'none',
    clearBonus: 30,
    starCoinTarget: 12,
    badge: 'WARMUP',
    accent: '#22c55e',
  },
  {
    id: 2,
    name: 'MIND THE GAP',
    targetDistance: 125,
    speedMult: 1.05,
    bufferLen: 13.0,
    comboChance: 0,
    extraSpeed: 0,
    obstacles: ['tiny_tunnel', 'giant_wall', 'large_gap', 'bouncy_platform'],
    chaosMode: 'none',
    clearBonus: 35,
    starCoinTarget: 14,
    badge: 'JUMPS',
    accent: '#38bdf8',
  },
  {
    id: 3,
    name: 'TIPPY CROSSING',
    targetDistance: 140,
    speedMult: 1.1,
    bufferLen: 12.6,
    comboChance: 0.15,
    extraSpeed: 0,
    obstacles: ['fragile_bridge', 'narrow_platform', 'tiny_tunnel', 'giant_wall'],
    chaosMode: 'none',
    clearBonus: 40,
    starCoinTarget: 16,
    badge: 'BALANCE',
    accent: '#84cc16',
  },
  {
    id: 4,
    name: 'MOON RUN',
    targetDistance: 155,
    speedMult: 1.15,
    bufferLen: 12.4,
    comboChance: 0.2,
    extraSpeed: 0.2,
    obstacles: ['heavy_push_block', 'moving_crusher', 'large_gap', 'bouncy_platform', 'tiny_tunnel'],
    chaosMode: 'single',
    chaosEvent: 'low_gravity',
    chaosInterval: 5,
    clearBonus: 45,
    starCoinTarget: 18,
    badge: 'LOW G',
    accent: '#6366f1',
  },
  {
    id: 5,
    name: 'HAMMER TIME',
    targetDistance: 170,
    speedMult: 1.2,
    bufferLen: 12.0,
    comboChance: 0.28,
    extraSpeed: 0.5,
    obstacles: ['rotating_hammer', 'fragile_bridge', 'narrow_platform', 'giant_wall', 'low_ceiling'],
    chaosMode: 'single',
    chaosEvent: 'high_gravity',
    chaosInterval: 5,
    clearBonus: 55,
    starCoinTarget: 20,
    badge: 'HIGH G',
    accent: '#f97316',
  },
  {
    id: 6,
    name: 'BOUNCE PARTY',
    targetDistance: 185,
    speedMult: 1.25,
    bufferLen: 11.8,
    comboChance: 0.32,
    extraSpeed: 0.6,
    obstacles: ['bouncy_platform', 'large_gap', 'giant_wall', 'tiny_tunnel', 'moving_crusher', 'rotating_hammer'],
    chaosMode: 'single',
    chaosEvent: 'bounce_world',
    chaosInterval: 4.5,
    clearBonus: 65,
    starCoinTarget: 22,
    badge: 'BOUNCE',
    accent: '#ec4899',
  },
  {
    id: 7,
    name: 'ICE DASH',
    targetDistance: 200,
    speedMult: 1.3,
    bufferLen: 11.6,
    comboChance: 0.36,
    extraSpeed: 0.7,
    obstacles: ['tiny_tunnel', 'giant_wall', 'heavy_push_block', 'narrow_platform', 'fragile_bridge', 'rotating_hammer'],
    chaosMode: 'single',
    chaosEvent: 'slippery_world',
    chaosInterval: 4.5,
    clearBonus: 75,
    starCoinTarget: 24,
    badge: 'ICY',
    accent: '#06b6d4',
  },
  {
    id: 8,
    name: 'FLOOR IS LAVA',
    targetDistance: 215,
    speedMult: 1.35,
    bufferLen: 11.4,
    comboChance: 0.4,
    extraSpeed: 0.8,
    obstacles: ['fragile_bridge', 'large_gap', 'tiny_tunnel', 'bouncy_platform', 'narrow_platform'],
    chaosMode: 'single',
    chaosEvent: 'lava_rising',
    chaosInterval: 4.0,
    clearBonus: 85,
    starCoinTarget: 25,
    badge: 'LAVA',
    accent: '#ef4444',
  },
  {
    id: 9,
    name: 'MEGA KINGDOM',
    targetDistance: 230,
    speedMult: 1.42,
    bufferLen: 11.4,
    comboChance: 0.44,
    extraSpeed: 1.0,
    obstacles: ['giant_wall', 'heavy_push_block', 'rotating_hammer', 'moving_crusher', 'tiny_tunnel'],
    chaosMode: 'single',
    chaosEvent: 'giant_world',
    chaosInterval: 4.0,
    clearBonus: 95,
    starCoinTarget: 26,
    badge: 'MEGA',
    accent: '#a855f7',
  },
  {
    id: 10,
    name: 'UPSIDE DOWN',
    targetDistance: 245,
    speedMult: 1.48,
    bufferLen: 11.4,
    comboChance: 0.45,
    extraSpeed: 1.1,
    obstacles: ['tiny_tunnel', 'giant_wall', 'low_ceiling', 'moving_crusher', 'large_gap', 'heavy_push_block'],
    chaosMode: 'single',
    chaosEvent: 'reverse_gravity',
    chaosInterval: 4.0,
    clearBonus: 110,
    starCoinTarget: 28,
    badge: 'FLIP',
    accent: '#10b981',
  },
  {
    id: 11,
    name: 'SPIN CYCLE',
    targetDistance: 265,
    speedMult: 1.56,
    bufferLen: 11.6,
    comboChance: 0.52,
    extraSpeed: 1.3,
    obstacles: ALL_OBSTACLES,
    chaosMode: 'double',
    chaosEvent: 'chaos_rotation',
    chaosInterval: 5.0,
    clearBonus: 125,
    starCoinTarget: 30,
    badge: 'DOUBLE',
    accent: '#eab308',
  },
  {
    id: 12,
    name: 'CHAOS FINALE',
    targetDistance: 300,
    speedMult: 1.68,
    bufferLen: 11.8,
    comboChance: 0.62,
    extraSpeed: 1.5,
    obstacles: ALL_OBSTACLES,
    chaosMode: 'double',
    chaosInterval: 4.2,
    clearBonus: 150,
    starCoinTarget: 34,
    badge: 'BOSS 12',
    accent: '#f43f5e',
  },
];

interface ThemeTemplate {
  badge: string;
  accent: string;
  event?: ChaosEventId;
  names: string[];
  obstacles: ObstacleKind[];
}

const THEMES: ThemeTemplate[] = [
  {
    badge: 'SPEED',
    accent: '#38bdf8',
    names: ['SKY SPRINT', 'TURBO LANE', 'WIND TUNNEL', 'JET STREAM', 'CLOUD RUSH'],
    obstacles: ['tiny_tunnel', 'giant_wall', 'low_ceiling', 'large_gap', 'bouncy_platform'],
  },
  {
    badge: 'LOW G',
    accent: '#6366f1',
    event: 'low_gravity',
    names: ['MOON WALK', 'FLOAT PARTY', 'ORBIT HOP', 'ZERO WEIGHT', 'STAR LEAP'],
    obstacles: ['large_gap', 'bouncy_platform', 'tiny_tunnel', 'giant_wall', 'moving_crusher'],
  },
  {
    badge: 'HIGH G',
    accent: '#f97316',
    event: 'high_gravity',
    names: ['HEAVY DROP', 'IRON TRACK', 'CRUSH ZONE', 'LEAD BOOTS', 'GRAVITY SLAM'],
    obstacles: ['fragile_bridge', 'narrow_platform', 'rotating_hammer', 'giant_wall', 'low_ceiling'],
  },
  {
    badge: 'BOUNCE',
    accent: '#ec4899',
    event: 'bounce_world',
    names: ['BOING PARK', 'SPRING FEST', 'JELLY JUMP', 'RUBBER RUN', 'HYPER BOUNCE'],
    obstacles: ['bouncy_platform', 'large_gap', 'giant_wall', 'tiny_tunnel', 'rotating_hammer'],
  },
  {
    badge: 'ICY',
    accent: '#06b6d4',
    event: 'slippery_world',
    names: ['FROST RUSH', 'SLIP SLIDE', 'GLACIER RUN', 'ICE SKATE', 'CHILL DASH'],
    obstacles: ['narrow_platform', 'fragile_bridge', 'heavy_push_block', 'tiny_tunnel', 'giant_wall'],
  },
  {
    badge: 'LAVA',
    accent: '#ef4444',
    event: 'lava_rising',
    names: ['MAGMA CHASE', 'EMBER RUN', 'VOLCANO ESCAPE', 'INFERNO DASH', 'FIRE WAVE'],
    obstacles: ['fragile_bridge', 'large_gap', 'tiny_tunnel', 'bouncy_platform', 'narrow_platform'],
  },
  {
    badge: 'MEGA',
    accent: '#a855f7',
    event: 'giant_world',
    names: ['TITAN WALLS', 'MEGA SMASH', 'COLOSSUS RUN', 'GIANT TOYS', 'SUPER CRATE'],
    obstacles: ['giant_wall', 'heavy_push_block', 'rotating_hammer', 'moving_crusher', 'tiny_tunnel'],
  },
  {
    badge: 'FLIP',
    accent: '#10b981',
    event: 'reverse_gravity',
    names: ['SKY CEILING', 'FLIP WORLD', 'INVERT RUN', 'ROOF DASH', 'GRAV FLIP'],
    obstacles: ALL_OBSTACLES,
  },
  {
    badge: 'SPIN',
    accent: '#eab308',
    event: 'chaos_rotation',
    names: ['TILT TOWER', 'TWIST RUN', 'DIZZY TRACK', 'CARNIVAL SPIN', 'ROLL COASTER'],
    obstacles: ALL_OBSTACLES,
  },
];

const MILESTONE_NAMES: Record<number, string> = {
  20: 'SKY GATE',
  30: 'GRAVITY CORE',
  40: 'FROST TITAN',
  50: 'HALFWAY BOSS',
  60: 'MAGMA LORD',
  70: 'MEGA CHAOS',
  80: 'DOUBLE STORM',
  90: 'MASTER GAUNTLET',
  100: 'GRAND FINALE',
};

function generateCampaignLevels(): LevelDefinition[] {
  const list: LevelDefinition[] = [...INTRO_LEVELS];

  for (let id = 13; id <= 100; id++) {
    const t = (id - 13) / (100 - 13); // 0..1 across Levels 13..100
    const isMilestone = id % 10 === 0;
    const isFinal = id === 100;

    // Pick rotating theme (more wild/full obstacle themes later on!)
    const themeIdx = (id * 3 + Math.floor(id / 7)) % THEMES.length;
    const theme = THEMES[themeIdx];
    const name = MILESTONE_NAMES[id] ?? `${theme.names[(id * 5) % theme.names.length]}`;

    // Smooth escalating speed curve from ~1.34x up to exact 2.00x at Level 100
    // Slight breathing room after every milestone boss level!
    const breather = id % 10 === 1 ? -0.05 : 0;
    const wave = Math.sin(id * 0.9) * 0.03;
    const rawSpeed = 1.34 + t * 0.66 + breather + wave + (isMilestone ? 0.04 : 0);
    const speedMult = isFinal ? 2.0 : Number(Math.max(1.28, Math.min(1.98, rawSpeed)).toFixed(2));

    // Distance grows steadily (with milestones running longer & more rewarding)
    const rawDist = 195 + t * 225 + (isMilestone ? 35 : 0) + ((id % 3) * 10);
    const targetDistance = isFinal ? 480 : Math.round(rawDist / 5) * 5;

    // Keep high speeds fair: base runway widens slightly above 1.35x so reactions remain ~0.58s+!
    const bufferLen = Number(
      Math.max(10.8, 11.4 + Math.max(0, speedMult - 1.38) * 3.8 - (isMilestone ? 0.35 : 0)).toFixed(2)
    );

    const comboChance = isFinal
      ? 0.78
      : Number(Math.min(0.74, 0.28 + t * 0.44 + (isMilestone ? 0.06 : 0)).toFixed(2));

    const extraSpeed = Number((0.6 + t * 1.4).toFixed(2));

    // Chaos escalation:
    //  13..50 -> mostly Single Chaos (milestones 30/40/50 unlock Double Chaos!)
    //  51..70 -> 50% Double Chaos
    //  71..100 -> Double Chaos!
    let chaosMode: 'none' | 'single' | 'double' = 'single';
    let chaosEvent: ChaosEventId | undefined = theme.event;
    if (isFinal || id >= 71 || (id >= 51 && id % 2 === 0) || isMilestone) {
      chaosMode = 'double';
      // Milestones & late levels mix any compatible pair!
      if (isFinal || id >= 85 || id % 4 === 0) chaosEvent = undefined;
    } else if (!chaosEvent) {
      chaosEvent = 'chaos_rotation';
    }

    const chaosInterval = Number(Math.max(3.2, 5.2 - t * 1.8).toFixed(1));
    const clearBonus = isFinal
      ? 500
      : Math.round((75 + t * 225 + (isMilestone ? 70 : 0)) / 5) * 5;
    const starCoinTarget = isFinal
      ? 48
      : Math.min(44, Math.round(20 + t * 22 + (isMilestone ? 3 : 0)));

    list.push({
      id,
      name,
      targetDistance,
      speedMult,
      bufferLen,
      comboChance,
      extraSpeed,
      obstacles: id >= 40 || isMilestone ? ALL_OBSTACLES : theme.obstacles,
      chaosMode,
      chaosEvent,
      chaosInterval,
      clearBonus,
      starCoinTarget,
      badge: isFinal ? '👑 100' : isMilestone ? `BOSS ${id}` : chaosMode === 'double' ? '2× CHAOS' : theme.badge,
      accent: isFinal ? '#f59e0b' : isMilestone ? '#f43f5e' : theme.accent,
    });
  }

  return list;
}

export const LEVELS: LevelDefinition[] = generateCampaignLevels();
