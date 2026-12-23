import * as THREE from 'three';
import { REVERSE_CEILING_Y, TRACK_WIDTH, type DifficultyPhase, type ObstacleKind } from '../types/game';
import type { LevelDefinition } from '../data/levels';
import { ObstacleManager } from './ObstacleManager';
import { CoinManager } from './CoinManager';

interface TrackSegment {
  group: THREE.Group;
  zStart: number;
  zEnd: number;
  hasGround: boolean;
  isFragile?: boolean;
  isNarrow?: boolean;
  colorMat: THREE.MeshStandardMaterial;
}

interface CloudProp {
  group: THREE.Group;
  zOffset: number;
  xBase: number;
  yBase: number;
  drift: number;
  baseScale: number;
}

export interface CeilingObstacle {
  kind: 'ceil_wall' | 'ceil_gate' | 'ceil_glass';
  group: THREE.Group;
  zStart: number;
  zEnd: number;
  smashed: boolean;
  collapseTimer: number;
}

/**
 * Generates endless, fair, modular obstacle-course sections with all 10 obstacle types,
 * side bumper rails, decorative floating shapes/clouds, lava ocean & wave (Lava Rising),
 * overhead sky ceiling WITH real upside-down obstacles (Reverse Gravity), world roll
 * (Chaos Rotation), and Giant World scaling.
 */
export class WorldGenerator {
  readonly worldRoot = new THREE.Group();
  private readonly trackGroup = new THREE.Group();
  private readonly decorGroup = new THREE.Group();
  private readonly ceilingObstaclesGroup = new THREE.Group();
  private readonly ceilingObstacles: CeilingObstacle[] = [];
  private ceilingFrontierZ = 0;
  private lastCeilKind: CeilingObstacle['kind'] | null = null;
  private readonly ceilSignCache = new Map<string, THREE.CanvasTexture>();
  private readonly segments: TrackSegment[] = [];
  private readonly clouds: CloudProp[] = [];
  private readonly obstacles: ObstacleManager;
  private readonly coins: CoinManager;

  private frontierZ = 18;
  private sectionCount = 0;
  private lastKind: ObstacleKind | null = null;
  private tutorialIndex = 0;
  private readonly matPalette: THREE.MeshStandardMaterial[];
  private readonly matRailA = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });
  private readonly matRailB = new THREE.MeshStandardMaterial({ color: 0xff595e, roughness: 0.38 });
  private readonly matUnderside = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.65 });
  private readonly matSlipperyIce = new THREE.MeshStandardMaterial({
    color: 0xa5f3fc,
    roughness: 0.12,
    metalness: 0.18,
  });
  private readonly matBounceFloor = new THREE.MeshStandardMaterial({
    color: 0xf9a8d4,
    roughness: 0.25,
    metalness: 0.08,
  });

  // Lava plane & curling chasing lava wave for Lava Rising chaos event
  readonly lavaMesh: THREE.Mesh;
  readonly lavaWaveGroup = new THREE.Group();
  private lavaWaveBlobs: Array<{ mesh: THREE.Mesh; phase: number; baseY: number }> = [];
  private lavaWaveTargetY = -7.5;
  private lavaWaveCurrentY = -7.5;
  private lavaActiveFlag = false;
  private highGravActiveFlag = false;
  private giantWorldActiveFlag = false;
  private lavaEscapeQueue: ObstacleKind[] = [];
  private lavaTargetY = -11;
  private lavaCurrentY = -11;
  private lavaTime = 0;

  // Overhead sky ceiling for Reverse Gravity chaos event!
  readonly ceilingGroup = new THREE.Group();
  private ceilingTargetY = 18;
  private ceilingCurrentY = 18;

  // Visual modifiers for Giant World & Chaos Rotation
  private decorScaleTarget = 1.0;
  private decorScaleCurrent = 1.0;
  private rotationAmpTarget = 0;
  private rotationAmpCurrent = 0;

  private readonly tutorialSequence: Array<{ kind: ObstacleKind; prompt: string }> = [
    { kind: 'tiny_tunnel', prompt: 'TAP LEFT TO SHRINK ↓' },
    { kind: 'giant_wall', prompt: 'TAP RIGHT TO SMASH ↑' },
    { kind: 'low_ceiling', prompt: 'SHRINK UNDER THE BAR!' },
    { kind: 'large_gap', prompt: 'GROW TO JUMP FAR!' },
    { kind: 'rotating_hammer', prompt: 'SHRINK UNDER THE HAMMER!' },
    { kind: 'narrow_platform', prompt: 'SHRINK! NARROW BEAM!' },
    { kind: 'fragile_bridge', prompt: 'SHRINK! WEAK BRIDGE!' },
    { kind: 'heavy_push_block', prompt: 'GROW TO PUSH!' },
  ];

  // Curated fair tight obstacle combo pairs (sub-gap is tight yet always clearable!)
  private readonly comboPairs: Array<[ObstacleKind, ObstacleKind]> = [
    ['tiny_tunnel', 'giant_wall'],
    ['giant_wall', 'tiny_tunnel'],
    ['low_ceiling', 'giant_wall'],
    ['giant_wall', 'low_ceiling'],
    ['tiny_tunnel', 'heavy_push_block'],
    ['heavy_push_block', 'low_ceiling'],
    ['narrow_platform', 'giant_wall'],
    ['fragile_bridge', 'large_gap'],
  ];

  private promptZones: Array<{ zStart: number; zEnd: number; text: string }> = [];
  private activeFloorOverride: 'NORMAL' | 'SLIPPERY' | 'BOUNCE' = 'NORMAL';
  private activeLevel: LevelDefinition | null = null;
  private finishSpawned = false;
  private readonly finishGroup = new THREE.Group();

  constructor(scene: THREE.Scene, obstacles: ObstacleManager, coins: CoinManager) {
    this.obstacles = obstacles;
    this.coins = coins;
    scene.add(this.worldRoot);
    this.worldRoot.add(this.trackGroup);
    this.worldRoot.add(obstacles.group);
    scene.add(this.decorGroup);

    this.matPalette = [
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.52 }),
      new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.52 }),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.52 }),
      new THREE.MeshStandardMaterial({ color: 0xdcfce7, roughness: 0.52 }),
    ];

    // Stylized lava plane (hidden unless LAVA RISING event activates)
    const lavaGeo = new THREE.PlaneGeometry(140, 260, 14, 18);
    lavaGeo.rotateX(-Math.PI / 2);
    const lavaMat = new THREE.MeshStandardMaterial({
      color: 0xff4500,
      emissive: 0xff5a1f,
      emissiveIntensity: 0.72,
      roughness: 0.35,
    });
    this.lavaMesh = new THREE.Mesh(lavaGeo, lavaMat);
    this.lavaMesh.position.set(0, -11, -70);
    this.lavaMesh.visible = false;
    scene.add(this.lavaMesh);

    // Chasing curled Lava Wave surging behind the player's heels:
    // Low bubbling magma in the center lane so TINY mode stays 100% visible,
    // with taller glowing magma curls framing the left and right edges!
    const waveBodyMat = new THREE.MeshStandardMaterial({
      color: 0xff3b00,
      emissive: 0xff4500,
      emissiveIntensity: 0.85,
      roughness: 0.3,
    });
    const waveCrestMat = new THREE.MeshStandardMaterial({
      color: 0xffbe0b,
      emissive: 0xff8c00,
      emissiveIntensity: 0.95,
      roughness: 0.25,
    });
    const waveGeo = new THREE.CylinderGeometry(0.92, 1.12, TRACK_WIDTH + 9.5, 14, 1, false, 0, Math.PI * 1.15);
    waveGeo.rotateZ(Math.PI / 2);
    const waveWall = new THREE.Mesh(waveGeo, waveBodyMat);
    waveWall.position.set(0, -0.15, 0);
    this.lavaWaveGroup.add(waveWall);

    const blobGeo = new THREE.SphereGeometry(0.68, 10, 8);
    for (let i = 0; i < 9; i++) {
      const bx = -TRACK_WIDTH * 0.5 - 2.4 + i * ((TRACK_WIDTH + 4.8) / 8);
      const edgeFactor = Math.min(1, Math.abs(bx) / 4.2); // 0 in center, 1 on outer wings
      const blob = new THREE.Mesh(blobGeo, i % 2 === 0 ? waveCrestMat : waveBodyMat);
      const baseY = 0.22 + edgeFactor * 1.35 + (i % 3 === 1 ? 0.14 : 0);
      const s = 0.72 + edgeFactor * 0.55;
      blob.scale.set(1.2 * s, 0.82 * s, 0.95 * s);
      blob.position.set(bx, baseY, -0.35);
      this.lavaWaveGroup.add(blob);
      this.lavaWaveBlobs.push({ mesh: blob, phase: i * 0.85, baseY });
    }
    this.lavaWaveGroup.position.set(0, -7.5, 6);
    this.lavaWaveGroup.visible = false;
    scene.add(this.lavaWaveGroup);

    // Sleek overhead rail ceiling for Reverse Gravity upside-down running!
    // Thin, bright edge rails so the low camera underneath sees the entire upside-down player clearly.
    const ceilSlab = new THREE.Mesh(
      new THREE.BoxGeometry(TRACK_WIDTH + 0.4, 0.55, 170),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        roughness: 0.35,
        emissive: 0x059669,
        emissiveIntensity: 0.18,
      })
    );
    ceilSlab.position.set(0, 0.275, -60);
    const ceilRailMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    const lCeilRail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 170), ceilRailMat);
    lCeilRail.position.set(-TRACK_WIDTH * 0.5, 0.1, -60);
    const rCeilRail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 170), ceilRailMat);
    rCeilRail.position.set(TRACK_WIDTH * 0.5, 0.1, -60);
    this.ceilingGroup.add(ceilSlab, lCeilRail, rCeilRail);
    this.ceilingGroup.position.y = 18;
    this.ceilingGroup.visible = false;
    this.worldRoot.add(this.ceilingGroup);
    this.worldRoot.add(this.ceilingObstaclesGroup);
    this.finishGroup.visible = false;
    this.worldRoot.add(this.finishGroup);
    this.buildFinishArch();

    this.initClouds();
  }

  private buildFinishArch(): void {
    const checkerCanvas = document.createElement('canvas');
    checkerCanvas.width = 256;
    checkerCanvas.height = 64;
    const ctx = checkerCanvas.getContext('2d')!;
    const sq = 32;
    for (let y = 0; y < 64; y += sq) {
      for (let x = 0; x < 256; x += sq) {
        ctx.fillStyle = ((x / sq + y / sq) % 2 === 0) ? '#ffffff' : '#1a2238';
        ctx.fillRect(x, y, sq, sq);
      }
    }
    const checkerTex = new THREE.CanvasTexture(checkerCanvas);
    checkerTex.wrapS = THREE.RepeatWrapping;
    checkerTex.wrapT = THREE.RepeatWrapping;

    const signCanvas = document.createElement('canvas');
    signCanvas.width = 512;
    signCanvas.height = 140;
    const sctx = signCanvas.getContext('2d')!;
    sctx.fillStyle = '#ffd43b';
    sctx.strokeStyle = '#1a2238';
    sctx.lineWidth = 14;
    sctx.beginPath();
    sctx.roundRect(10, 10, 492, 120, 28);
    sctx.fill();
    sctx.stroke();
    sctx.font = '900 76px "Trebuchet MS", "Arial Rounded MT Bold", sans-serif';
    sctx.textAlign = 'center';
    sctx.textBaseline = 'middle';
    sctx.lineWidth = 10;
    sctx.strokeStyle = '#1a2238';
    sctx.strokeText('FINISH!', 256, 72);
    sctx.fillStyle = '#16a34a';
    sctx.fillText('FINISH!', 256, 72);
    const signTex = new THREE.CanvasTexture(signCanvas);

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xffd43b, roughness: 0.28, metalness: 0.35 });
    const lPillar = new THREE.Mesh(new THREE.BoxGeometry(0.85, 5.4, 0.85), pillarMat);
    lPillar.position.set(-TRACK_WIDTH * 0.5 + 0.2, 2.7, 0);
    lPillar.castShadow = true;
    const rPillar = new THREE.Mesh(new THREE.BoxGeometry(0.85, 5.4, 0.85), pillarMat);
    rPillar.position.set(TRACK_WIDTH * 0.5 - 0.2, 2.7, 0);
    rPillar.castShadow = true;

    const banner = new THREE.Mesh(
      new THREE.BoxGeometry(TRACK_WIDTH + 0.6, 1.15, 0.65),
      new THREE.MeshBasicMaterial({ map: checkerTex, fog: false })
    );
    banner.position.set(0, 4.9, 0);

    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 1.15),
      new THREE.MeshBasicMaterial({ map: signTex, transparent: true, fog: false })
    );
    sign.position.set(0, 6.05, 0.4);

    // Checkered finish floor strip
    const floorStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(TRACK_WIDTH, 1.8),
      new THREE.MeshBasicMaterial({ map: checkerTex })
    );
    floorStrip.rotation.x = -Math.PI / 2;
    floorStrip.position.set(0, 0.04, 0);

    // Glowing orb toppers
    const orbGeo = new THREE.SphereGeometry(0.58, 12, 10);
    const orbMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x22c55e, emissiveIntensity: 0.45 });
    const orbL = new THREE.Mesh(orbGeo, orbMat);
    orbL.position.set(-TRACK_WIDTH * 0.5 + 0.2, 5.75, 0);
    const orbR = new THREE.Mesh(orbGeo, orbMat);
    orbR.position.set(TRACK_WIDTH * 0.5 - 0.2, 5.75, 0);

    this.finishGroup.add(lPillar, rPillar, banner, sign, floorStrip, orbL, orbR);
  }

  private initClouds(): void {
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
    const shapeGeo = new THREE.SphereGeometry(1, 10, 8);
    for (let i = 0; i < 18; i++) {
      const g = new THREE.Group();
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (11 + Math.random() * 20);
      const y = -2 + Math.random() * 14;
      const z = -i * 11;

      const p1 = new THREE.Mesh(shapeGeo, cloudMat);
      p1.scale.set(2.2, 1.1, 1.5);
      const p2 = new THREE.Mesh(shapeGeo, cloudMat);
      p2.scale.set(1.5, 0.9, 1.2);
      p2.position.set(1.5, -0.2, 0.2);
      const p3 = new THREE.Mesh(shapeGeo, cloudMat);
      p3.scale.set(1.4, 0.8, 1.1);
      p3.position.set(-1.5, -0.25, -0.1);
      g.add(p1, p2, p3);

      if (i % 3 === 0) {
        const colors = [0xff758f, 0xffd166, 0x72efdd, 0x9b5de5];
        const toyMat = new THREE.MeshStandardMaterial({
          color: colors[i % colors.length],
          roughness: 0.4,
        });
        const pill = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8 + Math.random() * 8, 2.6), toyMat);
        pill.position.set(side * (6 + Math.random() * 8), -12, 0);
        pill.rotation.y = Math.random();
        g.add(pill);
      }

      g.position.set(x, y, z);
      this.decorGroup.add(g);
      this.clouds.push({
        group: g,
        zOffset: z,
        xBase: x,
        yBase: y,
        drift: 0.4 + Math.random() * 0.6,
        baseScale: 0.85 + Math.random() * 0.35,
      });
    }
  }

  reset(levelDef: LevelDefinition | null = null): void {
    this.activeLevel = levelDef;
    this.finishSpawned = false;
    this.finishGroup.visible = false;
    for (const seg of this.segments) {
      this.trackGroup.remove(seg.group);
    }
    this.segments.length = 0;
    this.promptZones.length = 0;
    this.obstacles.clear();
    this.coins.clear();
    this.frontierZ = 18;
    this.sectionCount = 0;
    this.tutorialIndex = 0;
    this.lastKind = null;
    this.activeFloorOverride = 'NORMAL';
    this.lavaTargetY = -11;
    this.lavaCurrentY = -11;
    this.lavaMesh.position.y = -11;
    this.lavaMesh.visible = false;
    this.lavaWaveTargetY = -7.5;
    this.lavaWaveCurrentY = -7.5;
    this.lavaWaveGroup.position.y = -7.5;
    this.lavaWaveGroup.visible = false;
    this.lavaActiveFlag = false;
    this.highGravActiveFlag = false;
    this.giantWorldActiveFlag = false;
    this.trackGroup.scale.x = 1;
    this.lavaEscapeQueue = [];
    this.ceilingTargetY = 18;
    this.ceilingCurrentY = 18;
    this.ceilingGroup.position.y = 18;
    this.ceilingGroup.visible = false;
    this.obstacles.group.visible = true;
    this.clearCeilingObstacles();
    this.decorScaleTarget = 1.0;
    this.decorScaleCurrent = 1.0;
    this.rotationAmpTarget = 0;
    this.rotationAmpCurrent = 0;
    this.worldRoot.rotation.z = 0;

    if (levelDef) {
      this.addTrackPlatform(this.frontierZ, 36);
      this.coins.spawnLine(0, 1.0, -3, 4, 2.2);
      this.promptZones.push({
        zStart: 4,
        zEnd: -16,
        text: `LVL ${levelDef.id}: ${levelDef.name} (${levelDef.targetDistance}m)`,
      });
    } else {
      this.addTrackPlatform(this.frontierZ, 44);
      this.coins.spawnLine(0, 1.0, -4, 4, 2.2);
    }
    this.fillAhead(0, 0);
  }

  setFloorOverride(mode: 'NORMAL' | 'SLIPPERY' | 'BOUNCE'): void {
    if (this.activeFloorOverride === mode) return;
    this.activeFloorOverride = mode;
    for (const seg of this.segments) {
      if (!seg.hasGround) continue;
      const topMesh = seg.group.children[0] as THREE.Mesh | undefined;
      if (!topMesh) continue;
      topMesh.material =
        mode === 'SLIPPERY'
          ? this.matSlipperyIce
          : mode === 'BOUNCE'
          ? this.matBounceFloor
          : seg.colorMat;
    }
  }

  setHighGravityActive(active: boolean): void {
    this.highGravActiveFlag = active;
  }

  setLavaActive(active: boolean, playerZ?: number): void {
    this.lavaActiveFlag = active;
    this.lavaTargetY = active ? -1.42 : -11.0;
    this.lavaWaveTargetY = active ? -0.62 : -7.5;
    if (active) {
      this.lavaMesh.visible = true;
      this.lavaWaveGroup.visible = true;
      if (playerZ !== undefined) {
        this.triggerLavaEscapeSequence(playerZ);
      }
    } else {
      this.lavaEscapeQueue = [];
    }
  }

  /**
   * Immediately splices a curated Lava Escape Sequence right ahead of the player
   * (fragile bridge -> large gap -> tiny escape tunnel -> bouncy pad -> bridge -> gap)
   * without touching the track underneath the player!
   */
  triggerLavaEscapeSequence(playerZ: number): void {
    const safeCutoffZ = playerZ - 14;
    // Loop FORWARD (segments are ordered nearest -> farthest along -Z) so the escape
    // sequence splices right in front of the player, arriving within ~1.5 seconds!
    let spliceZ: number | null = null;
    for (let i = 0; i < this.segments.length; i++) {
      const seg = this.segments[i];
      if (seg.zStart < safeCutoffZ && seg.hasGround) {
        spliceZ = seg.zStart;
        break;
      }
    }
    if (spliceZ === null) {
      // Fallback: queue escape pieces at current frontier
      this.lavaEscapeQueue = ['fragile_bridge', 'large_gap', 'tiny_tunnel', 'bouncy_platform', 'fragile_bridge', 'large_gap'];
      return;
    }

    // Also trim any gap segments strictly past spliceZ (keeping segment underneath player intact!)
    for (let i = this.segments.length - 1; i >= 0; i--) {
      const seg = this.segments[i];
      if (seg.zStart <= spliceZ + 0.01) {
        this.trackGroup.remove(seg.group);
        this.segments.splice(i, 1);
      }
    }
    this.obstacles.clearAheadOf(spliceZ + 0.05);
    this.coins.clearAheadOf(spliceZ + 0.05);
    this.frontierZ = spliceZ;

    // Fresh safe cue pad before escape sequence hits!
    this.promptZones.push({
      zStart: spliceZ + 1.5,
      zEnd: spliceZ - 12,
      text: '🔥 ESCAPE THE LAVA! 🔥',
    });

    this.lavaEscapeQueue = [
      'fragile_bridge',
      'large_gap',
      'tiny_tunnel',
      'bouncy_platform',
      'fragile_bridge',
      'large_gap',
    ];
    this.fillAhead(playerZ, 60);
  }

  setReverseGravityActive(active: boolean, playerZ?: number): void {
    this.ceilingTargetY = active ? REVERSE_CEILING_Y : 18;
    // Hide ground obstacles AND ground coins while running upside-down on the ceiling!
    this.obstacles.group.visible = !active;
    this.coins.setHideLowerCoins(active);
    if (active) {
      this.ceilingGroup.visible = true;
      this.clearCeilingObstacles();
      this.ceilingFrontierZ = (playerZ ?? 0) - 20;
      this.fillCeilingAhead(playerZ ?? 0);
    } else {
      this.clearCeilingObstacles();
    }
  }

  private getCeilSign(label: string, bg: string): THREE.MeshBasicMaterial {
    let tex = this.ceilSignCache.get(label);
    if (!tex) {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 140;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = bg;
      ctx.strokeStyle = '#1a2238';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.roundRect(10, 10, 492, 120, 28);
      ctx.fill();
      ctx.stroke();
      ctx.font = '900 66px "Trebuchet MS", "Arial Rounded MT Bold", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#1a2238';
      ctx.strokeText(label, 256, 72);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, 256, 72);
      tex = new THREE.CanvasTexture(canvas);
      this.ceilSignCache.set(label, tex);
    }
    return new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false });
  }

  private clearCeilingObstacles(): void {
    for (const c of this.ceilingObstacles) {
      this.ceilingObstaclesGroup.remove(c.group);
    }
    this.ceilingObstacles.length = 0;
    this.lastCeilKind = null;
  }

  private fillCeilingAhead(playerZ: number): void {
    const kinds: CeilingObstacle['kind'][] = ['ceil_wall', 'ceil_gate', 'ceil_glass'];
    while (this.ceilingFrontierZ > playerZ - 110) {
      const pool = kinds.filter((k) => k !== this.lastCeilKind);
      const kind = pool[Math.floor(Math.random() * pool.length)];
      this.lastCeilKind = kind;
      const zStart = this.ceilingFrontierZ;
      const g = new THREE.Group();

      if (kind === 'ceil_wall') {
        const len = 1.4;
        const zEnd = zStart - len;
        const midZ = (zStart + zEnd) * 0.5;
        const wallH = 3.2;
        const wall = new THREE.Mesh(
          new THREE.BoxGeometry(TRACK_WIDTH - 0.8, wallH, len),
          new THREE.MeshStandardMaterial({ color: 0xff595e, roughness: 0.42 })
        );
        wall.position.set(0, REVERSE_CEILING_Y - wallH * 0.5, midZ);
        const trim = new THREE.Mesh(
          new THREE.BoxGeometry(TRACK_WIDTH - 0.6, 0.34, len + 0.16),
          new THREE.MeshStandardMaterial({ color: 0xffd43b, roughness: 0.32 })
        );
        trim.position.set(0, REVERSE_CEILING_Y - wallH + 0.1, midZ);
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.9), this.getCeilSign('SMASH!', '#ff595e'));
        sign.position.set(0, REVERSE_CEILING_Y - 1.9, midZ + 0.78);
        g.add(wall, trim, sign);
        this.ceilingObstacles.push({ kind, group: g, zStart, zEnd, smashed: false, collapseTimer: 0 });
        this.coins.spawnLine(0, REVERSE_CEILING_Y - 1.15, zStart + 4.0, 3, 2.0);
        this.ceilingFrontierZ = zEnd - 15.5;
      } else if (kind === 'ceil_gate') {
        // Low hanging gate leaving a 1.28m gap RIGHT against the ceiling -> SHRINK to squeeze past!
        const len = 3.2;
        const zEnd = zStart - len;
        const midZ = (zStart + zEnd) * 0.5;
        const gap = 1.28;
        const barH = 1.65;
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(TRACK_WIDTH - 0.6, barH, len),
          new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.34 })
        );
        bar.position.set(0, REVERSE_CEILING_Y - gap - barH * 0.5, midZ);
        const lip = new THREE.Mesh(
          new THREE.BoxGeometry(TRACK_WIDTH - 0.4, 0.32, len + 0.14),
          new THREE.MeshStandardMaterial({ color: 0xffd43b, roughness: 0.32 })
        );
        lip.position.set(0, REVERSE_CEILING_Y - gap - 0.16, midZ);
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.88), this.getCeilSign('SHRINK ↑', '#06b6d4'));
        sign.position.set(0, REVERSE_CEILING_Y - gap - 0.95, zStart + 0.15);
        g.add(bar, lip, sign);
        this.ceilingObstacles.push({ kind, group: g, zStart, zEnd, smashed: false, collapseTimer: 0 });
        this.coins.spawnLine(0, REVERSE_CEILING_Y - 0.62, zStart - 0.6, 3, 1.8);
        this.ceilingFrontierZ = zEnd - 15.0;
      } else {
        // Fragile glowing aqua sky-glass panel flush on the ceiling -> SMALL safe, GIANT shatters!
        const len = 7.5;
        const zEnd = zStart - len;
        const midZ = (zStart + zEnd) * 0.5;
        const glass = new THREE.Mesh(
          new THREE.BoxGeometry(TRACK_WIDTH - 0.5, 0.3, len),
          new THREE.MeshStandardMaterial({
            color: 0x67e8f9,
            emissive: 0x0ea5e9,
            emissiveIntensity: 0.38,
            transparent: true,
            opacity: 0.82,
            roughness: 0.14,
          })
        );
        glass.position.set(0, REVERSE_CEILING_Y - 0.08, midZ);
        const frameMat = new THREE.MeshStandardMaterial({ color: 0xffd43b, roughness: 0.32 });
        const frameA = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 0.3, 0.36, 0.38), frameMat);
        frameA.position.set(0, REVERSE_CEILING_Y - 0.12, zStart);
        const frameB = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 0.3, 0.36, 0.38), frameMat);
        frameB.position.set(0, REVERSE_CEILING_Y - 0.12, zEnd);
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.86), this.getCeilSign('GLASS! TINY', '#0ea5e9'));
        sign.position.set(0, REVERSE_CEILING_Y - 1.35, zStart + 0.1);
        g.add(glass, frameA, frameB, sign);
        this.ceilingObstacles.push({ kind, group: g, zStart, zEnd, smashed: false, collapseTimer: 0 });
        this.coins.spawnLine(0, REVERSE_CEILING_Y - 0.65, zStart - 1.4, 4, 1.8);
        this.ceilingFrontierZ = zEnd - 15.0;
      }

      this.ceilingObstaclesGroup.add(g);
    }
  }

  getCeilingObstacles(): readonly CeilingObstacle[] {
    return this.ceilingObstacles;
  }

  setGiantWorldScale(scale: number): void {
    this.giantWorldActiveFlag = scale > 1.08;
    this.decorScaleTarget = scale;
    this.obstacles.setWorldScaleTarget(scale);
  }

  setRotationAmplitude(amp: number): void {
    this.rotationAmpTarget = amp;
  }

  getWorldRoll(): number {
    return this.worldRoot.rotation.z;
  }

  private addTrackPlatform(zStart: number, length: number): void {
    const zEnd = zStart - length;
    const midZ = (zStart + zEnd) * 0.5;
    const g = new THREE.Group();
    const colorMat = this.matPalette[this.sectionCount % this.matPalette.length];

    const deckMat =
      this.activeFloorOverride === 'SLIPPERY'
        ? this.matSlipperyIce
        : this.activeFloorOverride === 'BOUNCE'
        ? this.matBounceFloor
        : colorMat;

    const top = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH, 0.9, length), deckMat);
    top.position.set(0, -0.45, midZ);
    top.receiveShadow = true;
    g.add(top);

    const under = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 0.55, 1.8, length - 0.1), this.matUnderside);
    under.position.set(0, -1.78, midZ);
    g.add(under);

    const curbCount = Math.max(1, Math.floor(length / 4.2));
    const curbLen = length / curbCount;
    for (let i = 0; i < curbCount; i++) {
      const cz = zStart - (i + 0.5) * curbLen;
      const m = (i + this.sectionCount) % 2 === 0 ? this.matRailA : this.matRailB;
      const railGeo = new THREE.BoxGeometry(0.45, 0.52, curbLen - 0.08);
      const lr = new THREE.Mesh(railGeo, m);
      lr.position.set(-TRACK_WIDTH * 0.5 + 0.22, 0.22, cz);
      const rr = new THREE.Mesh(railGeo, m);
      rr.position.set(TRACK_WIDTH * 0.5 - 0.22, 0.22, cz);
      g.add(lr, rr);
    }

    const dashCount = Math.max(1, Math.floor(length / 5));
    const dashMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8 });
    for (let i = 0; i < dashCount; i++) {
      const dz = zStart - (i + 0.5) * (length / dashCount);
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 2.0), dashMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.02, dz);
      g.add(dash);
    }

    this.trackGroup.add(g);
    this.segments.push({ group: g, zStart, zEnd, hasGround: true, colorMat });
    this.frontierZ = zEnd;
    this.sectionCount++;
  }

  private addGapSegment(length: number, isFragile = false, isNarrow = false): void {
    const zStart = this.frontierZ;
    const zEnd = zStart - length;
    const g = new THREE.Group();
    this.segments.push({
      group: g,
      zStart,
      zEnd,
      hasGround: false,
      isFragile,
      isNarrow,
      colorMat: this.matPalette[0],
    });
    this.frontierZ = zEnd;
  }

  private getDifficultyPhase(runTime: number): DifficultyPhase {
    if (runTime < 30) return 'TUTORIAL';
    if (runTime < 60) return 'EASY';
    if (runTime < 120) return 'MEDIUM';
    return 'ADVANCED';
  }

  private pickNextKind(phase: DifficultyPhase): ObstacleKind {
    if (this.lavaActiveFlag) {
      const lavaPool: ObstacleKind[] = [
        'fragile_bridge',
        'large_gap',
        'tiny_tunnel',
        'bouncy_platform',
        'narrow_platform',
      ];
      const opts = lavaPool.filter((k) => k !== this.lastKind);
      return opts[Math.floor(Math.random() * opts.length)];
    }

    if (this.highGravActiveFlag) {
      const hgPool: ObstacleKind[] = [
        'fragile_bridge',
        'narrow_platform',
        'bouncy_platform',
        'large_gap',
        'tiny_tunnel',
        'giant_wall',
      ];
      const opts = hgPool.filter((k) => k !== this.lastKind);
      return opts[Math.floor(Math.random() * opts.length)];
    }

    if (this.giantWorldActiveFlag) {
      const gwPool: ObstacleKind[] = [
        'giant_wall',
        'heavy_push_block',
        'rotating_hammer',
        'moving_crusher',
        'tiny_tunnel',
      ];
      const opts = gwPool.filter((k) => k !== this.lastKind);
      return opts[Math.floor(Math.random() * opts.length)];
    }

    const pools: Record<DifficultyPhase, ObstacleKind[]> = {
      TUTORIAL: ['tiny_tunnel', 'giant_wall', 'low_ceiling', 'large_gap'],
      EASY: [
        'tiny_tunnel',
        'giant_wall',
        'low_ceiling',
        'fragile_bridge',
        'bouncy_platform',
        'heavy_push_block',
        'narrow_platform',
      ],
      MEDIUM: [
        'tiny_tunnel',
        'giant_wall',
        'low_ceiling',
        'fragile_bridge',
        'moving_crusher',
        'heavy_push_block',
        'bouncy_platform',
        'large_gap',
        'rotating_hammer',
        'narrow_platform',
      ],
      ADVANCED: [
        'tiny_tunnel',
        'giant_wall',
        'low_ceiling',
        'fragile_bridge',
        'moving_crusher',
        'heavy_push_block',
        'bouncy_platform',
        'large_gap',
        'rotating_hammer',
        'narrow_platform',
      ],
    };

    const options = pools[phase].filter((k) => k !== this.lastKind);
    return options[Math.floor(Math.random() * options.length)];
  }

  private spawnObstacleUnit(
    kind: ObstacleKind,
    bufferLen: number,
    phase: DifficultyPhase,
    extraSpeed: number,
    coinYOffset = 0
  ): void {
    const startZ = this.frontierZ;
    switch (kind) {
      case 'tiny_tunnel': {
        const len = phase === 'TUTORIAL' ? 8.5 : 10.0;
        this.addTrackPlatform(this.frontierZ, bufferLen + len + 2.5);
        const obZ = startZ - bufferLen;
        this.obstacles.spawn('tiny_tunnel', obZ, len);
        this.coins.spawnLine(0, 0.55 + coinYOffset, obZ - 1.4, 4, 2.0);
        break;
      }

      case 'low_ceiling': {
        const len = 3.2;
        this.addTrackPlatform(this.frontierZ, bufferLen + len + 3.0);
        const obZ = startZ - bufferLen;
        this.obstacles.spawn('low_ceiling', obZ, len);
        this.coins.spawnLine(0, 0.58 + coinYOffset, obZ + 1.8, 3, 2.0);
        break;
      }

      case 'giant_wall': {
        this.addTrackPlatform(this.frontierZ, bufferLen + 5.2);
        const obZ = startZ - bufferLen;
        this.obstacles.spawn('giant_wall', obZ, 1.4);
        this.coins.spawnLine(0, 1.4 + coinYOffset, obZ - 2.2, 2, 1.9);
        break;
      }

      case 'heavy_push_block': {
        this.addTrackPlatform(this.frontierZ, bufferLen + 11.5);
        const obZ = startZ - bufferLen;
        this.obstacles.spawn('heavy_push_block', obZ, 2.3);
        this.coins.spawnLine(0, 1.35 + coinYOffset, obZ + 2.2, 2, 2.0);
        break;
      }

      case 'moving_crusher': {
        this.addTrackPlatform(this.frontierZ, bufferLen + 8.5);
        const obZ = startZ - bufferLen;
        this.obstacles.spawn('moving_crusher', obZ, 2.6, extraSpeed);
        this.coins.spawnLine(0, 0.62 + coinYOffset, obZ + 1.8, 3, 2.0);
        break;
      }

      case 'rotating_hammer': {
        this.addTrackPlatform(this.frontierZ, bufferLen + 8.5);
        const obZ = startZ - bufferLen;
        this.obstacles.spawn('rotating_hammer', obZ, 2.8, extraSpeed);
        this.coins.spawnLine(0, 0.62 + coinYOffset, obZ + 1.8, 3, 2.1);
        break;
      }

      case 'narrow_platform': {
        const beamLen = 11.0;
        this.addTrackPlatform(this.frontierZ, bufferLen);
        const obZ = this.frontierZ;
        this.addGapSegment(beamLen, false, true);
        this.obstacles.spawn('narrow_platform', obZ, beamLen);
        this.coins.spawnLine(0, 0.62 + coinYOffset, obZ - 1.6, 4, 2.3);
        this.addTrackPlatform(this.frontierZ, 4.5);
        break;
      }

      case 'fragile_bridge': {
        const bridgeLen = 10.0;
        this.addTrackPlatform(this.frontierZ, bufferLen);
        const obZ = this.frontierZ;
        this.addGapSegment(bridgeLen, true);
        this.obstacles.spawn('fragile_bridge', obZ, bridgeLen);
        this.coins.spawnLine(0, 0.62 + coinYOffset, obZ - 1.6, 4, 2.1);
        this.addTrackPlatform(this.frontierZ, 4.5);
        break;
      }

      case 'bouncy_platform': {
        this.addTrackPlatform(this.frontierZ, bufferLen + 15.5);
        const obZ = startZ - bufferLen;
        this.obstacles.spawn('bouncy_platform', obZ, 4.4);
        this.coins.spawnArc(0, obZ - 2.5, 11.5, 4.2, 5);
        break;
      }

      case 'large_gap': {
        const gapLen = 8.8;
        this.addTrackPlatform(this.frontierZ, bufferLen);
        const obZ = this.frontierZ;
        this.addGapSegment(gapLen, false);
        this.obstacles.spawn('large_gap', obZ, gapLen);
        this.coins.spawnArc(0, obZ - 0.8, gapLen - 1.2, 3.3, 5);
        this.addTrackPlatform(this.frontierZ, 7.5);
        break;
      }
    }
  }

  private spawnNextSection(runTime: number): void {
    // LEVEL MODE: spawn curated escalating obstacles up to the checkered Finish Line!
    if (this.activeLevel) {
      const targetZ = -this.activeLevel.targetDistance;
      if (this.finishSpawned) {
        this.addTrackPlatform(this.frontierZ, 30);
        return;
      }
      // Leave a clean victory stretch leading right into the checkered FINISH archway!
      if (this.frontierZ <= targetZ + 22) {
        const stretchLen = Math.max(12, this.frontierZ - targetZ) + 42;
        this.addTrackPlatform(this.frontierZ, stretchLen);
        this.coins.spawnLine(0, 1.0, targetZ + 12, 4, 2.4);
        this.finishGroup.position.set(0, 0, targetZ);
        this.finishGroup.visible = true;
        this.finishSpawned = true;
        return;
      }

      const lv = this.activeLevel;
      const lvPhase: DifficultyPhase =
        lv.id <= 3 ? 'EASY' : lv.id <= 8 ? 'MEDIUM' : 'ADVANCED';

      if (this.lavaEscapeQueue.length > 0) {
        const nextKind = this.lavaEscapeQueue.shift()!;
        this.lastKind = nextKind;
        const lavaBuffer = nextKind === 'fragile_bridge' ? 7.8 : 8.6;
        this.spawnObstacleUnit(nextKind, lavaBuffer, lvPhase, lv.extraSpeed + 0.4);
        return;
      }

      const pickFromLevel = (exclude?: ObstacleKind | null): ObstacleKind => {
        const pool = lv.obstacles.filter((k) => k !== exclude);
        const list = pool.length > 0 ? pool : lv.obstacles;
        return list[Math.floor(Math.random() * list.length)];
      };

      // Filter combo pairs so Level Mode only combos obstacles unlocked for this level!
      const validCombos = this.comboPairs.filter(
        ([a, b]) => lv.obstacles.includes(a) && lv.obstacles.includes(b)
      );
      if (
        validCombos.length > 0 &&
        Math.random() < lv.comboChance &&
        this.frontierZ > targetZ + 48
      ) {
        const [first, second] = validCombos[Math.floor(Math.random() * validCombos.length)];
        this.lastKind = second;
        const subGap = Math.max(6.2, lv.bufferLen * 0.56);
        this.spawnObstacleUnit(first, lv.bufferLen, lvPhase, lv.extraSpeed);
        this.spawnObstacleUnit(second, subGap, lvPhase, lv.extraSpeed, 0.1);
        return;
      }

      const kind = pickFromLevel(this.lastKind);
      this.lastKind = kind;
      this.spawnObstacleUnit(kind, lv.bufferLen, lvPhase, lv.extraSpeed);
      return;
    }

    const phase = this.getDifficultyPhase(runTime);
    // Give slightly more runway at ultra-high speed (1.6x–2.0x) so 2.0x stays exhilarating yet fair!
    const highSpeedExtra = runTime > 120 ? Math.min(3.2, (runTime - 120) * 0.028) : 0;
    const bufferLen =
      (phase === 'TUTORIAL' ? 14 : phase === 'EASY' ? 12.5 : phase === 'MEDIUM' ? 11.4 : 10.6) + highSpeedExtra;
    const extraSpeed = phase === 'ADVANCED' ? 1.5 : phase === 'MEDIUM' ? 0.7 : 0;

    if (this.tutorialIndex < this.tutorialSequence.length) {
      const next = this.tutorialSequence[this.tutorialIndex++];
      this.lastKind = next.kind;
      const startZ = this.frontierZ;
      this.promptZones.push({
        zStart: startZ + 1.5,
        zEnd: startZ - bufferLen - 2,
        text: next.prompt,
      });
      this.spawnObstacleUnit(next.kind, bufferLen, phase, extraSpeed);
      return;
    }

    // Active Lava Escape Sequence takes top priority so player actually escapes over magma!
    if (this.lavaEscapeQueue.length > 0) {
      const nextKind = this.lavaEscapeQueue.shift()!;
      this.lastKind = nextKind;
      const lavaBuffer = nextKind === 'fragile_bridge' ? 7.5 : nextKind === 'large_gap' ? 8.2 : 8.8;
      this.spawnObstacleUnit(nextKind, lavaBuffer, phase, extraSpeed + 0.6);
      return;
    }

    // Tight Obstacle Combos ramp up with difficulty!
    const comboChance = phase === 'ADVANCED' ? 0.55 : phase === 'MEDIUM' ? 0.38 : 0.22;
    if (Math.random() < comboChance) {
      const [first, second] = this.comboPairs[Math.floor(Math.random() * this.comboPairs.length)];
      this.lastKind = second;

      // Tight but fair sub-gap so players feel the SHRINK -> GROW rhythm rush!
      const subGap = (phase === 'ADVANCED' ? 6.0 : phase === 'MEDIUM' ? 6.6 : 7.2) + highSpeedExtra * 0.6;
      const startZ = this.frontierZ;
      this.promptZones.push({
        zStart: startZ + 1.0,
        zEnd: startZ - bufferLen + 1.5,
        text: 'COMBO INCOMING! ⚡',
      });
      this.spawnObstacleUnit(first, bufferLen, phase, extraSpeed);
      this.spawnObstacleUnit(second, subGap, phase, extraSpeed, 0.12);
      return;
    }

    const kind = this.pickNextKind(phase);
    this.lastKind = kind;
    this.spawnObstacleUnit(kind, bufferLen, phase, extraSpeed);
  }

  fillAhead(playerZ: number, runTime: number): void {
    while (this.frontierZ > playerZ - 115) {
      this.spawnNextSection(runTime);
    }
  }

  update(dt: number, playerZ: number, runTime: number): void {
    this.fillAhead(playerZ, runTime);

    for (let i = this.segments.length - 1; i >= 0; i--) {
      const seg = this.segments[i];
      if (seg.zEnd > playerZ + 22) {
        this.trackGroup.remove(seg.group);
        this.segments.splice(i, 1);
      }
    }

    for (let i = this.promptZones.length - 1; i >= 0; i--) {
      if (this.promptZones[i].zEnd > playerZ + 2) {
        this.promptZones.splice(i, 1);
      }
    }

    // Giant World decor & track-width scaling
    this.decorScaleCurrent += (this.decorScaleTarget - this.decorScaleCurrent) * (1 - Math.exp(-3.2 * dt));
    this.trackGroup.scale.x = 1 + (this.decorScaleCurrent - 1) * 0.62;
    for (const c of this.clouds) {
      c.group.position.x = c.xBase + Math.sin(runTime * c.drift * 0.4 + c.zOffset) * 1.1;
      c.group.scale.setScalar(c.baseScale * this.decorScaleCurrent);
      if (c.group.position.z > playerZ + 24) {
        c.group.position.z -= 195;
      }
    }

    // Chaos Rotation world tilt (smooth, readable carnival roll!)
    this.rotationAmpCurrent += (this.rotationAmpTarget - this.rotationAmpCurrent) * (1 - Math.exp(-2.8 * dt));
    this.worldRoot.rotation.z =
      this.rotationAmpCurrent > 0.004 ? Math.sin(runTime * 1.65) * this.rotationAmpCurrent : 0;

    // Reverse Gravity ceiling track & upside-down obstacles recycling
    this.ceilingCurrentY += (this.ceilingTargetY - this.ceilingCurrentY) * (1 - Math.exp(-4.8 * dt));
    this.ceilingGroup.position.y = this.ceilingCurrentY;
    this.ceilingGroup.position.z = playerZ - 20;
    this.ceilingGroup.visible = this.ceilingCurrentY < 16.5 || this.ceilingTargetY < 16.5;
    if (this.ceilingTargetY < 16.5) {
      this.fillCeilingAhead(playerZ);
      for (let i = this.ceilingObstacles.length - 1; i >= 0; i--) {
        const c = this.ceilingObstacles[i];
        if (c.zEnd > playerZ + 20) {
          this.ceilingObstaclesGroup.remove(c.group);
          this.ceilingObstacles.splice(i, 1);
        }
      }
    }

    // Lava ocean + surging curling wave behind player's heels!
    this.lavaTime += dt;
    this.lavaCurrentY += (this.lavaTargetY - this.lavaCurrentY) * (1 - Math.exp(-3.6 * dt));
    this.lavaMesh.visible = this.lavaCurrentY > -9.2 || this.lavaTargetY > -9.2;
    this.lavaMesh.position.z = playerZ - 65;
    this.lavaMesh.position.y = this.lavaCurrentY + Math.sin(this.lavaTime * 2.8) * 0.16;
    const lavaMat = this.lavaMesh.material as THREE.MeshStandardMaterial;
    lavaMat.emissiveIntensity = 0.72 + Math.sin(this.lavaTime * 5.2) * 0.2;

    this.lavaWaveCurrentY += (this.lavaWaveTargetY - this.lavaWaveCurrentY) * (1 - Math.exp(-4.0 * dt));
    this.lavaWaveGroup.visible = this.lavaWaveCurrentY > -6.0 || this.lavaWaveTargetY > -6.0;
    const waveSurgeZ = playerZ + 5.85 + Math.sin(this.lavaTime * 2.6) * 0.45;
    this.lavaWaveGroup.position.set(0, this.lavaWaveCurrentY, waveSurgeZ);
    for (const b of this.lavaWaveBlobs) {
      b.mesh.position.y = b.baseY + Math.sin(this.lavaTime * 5.6 + b.phase) * 0.18;
    }
  }

  isOverGround(z: number): { groundedSurface: boolean; isFragile: boolean; isNarrow: boolean } {
    for (const seg of this.segments) {
      if (z <= seg.zStart + 0.35 && z >= seg.zEnd - 0.35) {
        return {
          groundedSurface: seg.hasGround,
          isFragile: Boolean(seg.isFragile),
          isNarrow: Boolean(seg.isNarrow),
        };
      }
    }
    return { groundedSurface: false, isFragile: false, isNarrow: false };
  }

  getActivePrompt(playerZ: number): string | null {
    for (const p of this.promptZones) {
      if (playerZ <= p.zStart && playerZ >= p.zEnd) {
        return p.text;
      }
    }
    return null;
  }

  getLavaY(): number {
    return this.lavaCurrentY;
  }
}
