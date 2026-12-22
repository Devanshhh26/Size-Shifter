import * as THREE from 'three';

interface Particle {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  life: number;
  maxLife: number;
  gravity: number;
  scale0: number;
  shrink: boolean;
  active: boolean;
}

export class ParticleManager {
  private readonly group = new THREE.Group();
  private readonly pool: Particle[] = [];
  private readonly boxGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
  private readonly sphereGeo = new THREE.SphereGeometry(0.18, 7, 7);
  private readonly matCache = new Map<number, THREE.MeshStandardMaterial>();
  private readonly maxParticles = 140;

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
    for (let i = 0; i < this.maxParticles; i++) {
      const mat = this.getMaterial(0xffffff);
      const mesh = new THREE.Mesh(this.boxGeo, mat);
      mesh.visible = false;
      this.group.add(mesh);
      this.pool.push({
        mesh,
        vx: 0,
        vy: 0,
        vz: 0,
        rotX: 0,
        rotY: 0,
        rotZ: 0,
        life: 0,
        maxLife: 1,
        gravity: 22,
        scale0: 1,
        shrink: true,
        active: false,
      });
    }
  }

  private getMaterial(color: number): THREE.MeshStandardMaterial {
    let mat = this.matCache.get(color);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.45,
        metalness: 0.05,
      });
      this.matCache.set(color, mat);
    }
    return mat;
  }

  private spawn(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    color: number,
    scale: number,
    life: number,
    gravity: number,
    useSphere = false,
    shrink = true
  ): void {
    const p = this.pool.find((item) => !item.active);
    if (!p) return;
    p.active = true;
    p.mesh.visible = true;
    p.mesh.geometry = useSphere ? this.sphereGeo : this.boxGeo;
    p.mesh.material = this.getMaterial(color);
    p.mesh.position.set(x, y, z);
    p.mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    p.mesh.scale.setScalar(scale);
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.rotX = (Math.random() - 0.5) * 14;
    p.rotY = (Math.random() - 0.5) * 14;
    p.rotZ = (Math.random() - 0.5) * 14;
    p.life = life;
    p.maxLife = life;
    p.gravity = gravity;
    p.scale0 = scale;
    p.shrink = shrink;
  }

  burstSmash(x: number, y: number, z: number, color = 0xff6b4a, mega = false): void {
    const palette = [color, 0xffd166, 0xffffff, 0xff8fab];
    const count = mega ? 34 : 24;
    for (let i = 0; i < count; i++) {
      const c = palette[i % palette.length];
      this.spawn(
        x + (Math.random() - 0.5) * (mega ? 5.2 : 3.8),
        y + Math.random() * (mega ? 3.2 : 2.4),
        z + (Math.random() - 0.5) * 0.9,
        (Math.random() - 0.5) * (mega ? 18 : 14),
        (mega ? 6 : 4) + Math.random() * (mega ? 14 : 11),
        -6 - Math.random() * (mega ? 18 : 14),
        c,
        (mega ? 1.15 : 0.75) + Math.random() * (mega ? 1.55 : 1.15),
        (mega ? 0.85 : 0.7) + Math.random() * 0.55,
        28,
        false,
        true
      );
    }
  }

  burstCoin(x: number, y: number, z: number): void {
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      this.spawn(
        x,
        y,
        z,
        Math.cos(angle) * (2.5 + Math.random() * 2.2),
        2.5 + Math.random() * 3.2,
        Math.sin(angle) * (2.5 + Math.random() * 2.2),
        i % 2 === 0 ? 0xffd43b : 0xffffff,
        0.48 + Math.random() * 0.35,
        0.35 + Math.random() * 0.18,
        12,
        true,
        true
      );
    }
  }

  burstSizeShift(x: number, y: number, z: number, growing: boolean): void {
    const color = growing ? 0xff922b : 0x22d3ee;
    const count = 12;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const spd = growing ? 5.2 : 3.2;
      this.spawn(
        x + Math.cos(a) * (growing ? 0.5 : 0.9),
        y + 0.5 + Math.random() * 0.8,
        z + Math.sin(a) * (growing ? 0.5 : 0.9),
        Math.cos(a) * spd,
        1.5 + Math.random() * 2.6,
        Math.sin(a) * spd,
        i % 3 === 0 ? 0xffffff : color,
        growing ? 0.72 : 0.44,
        0.32 + Math.random() * 0.18,
        5,
        true,
        true
      );
    }
  }

  burstLandDust(x: number, y: number, z: number, scale: number): void {
    const count = Math.min(12, Math.max(4, Math.floor(scale * 7)));
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      this.spawn(
        x + Math.cos(a) * 0.4 * scale,
        y + 0.12,
        z + Math.sin(a) * 0.4 * scale,
        Math.cos(a) * (2.2 + Math.random() * 2.6) * Math.max(0.7, scale * 0.8),
        0.8 + Math.random() * 2.1,
        Math.sin(a) * (1.8 + Math.random() * 2.0),
        0xfff7ed,
        0.5 + Math.random() * 0.45 * scale,
        0.28 + Math.random() * 0.16,
        4,
        true,
        true
      );
    }
  }

  burstBonk(x: number, y: number, z: number): void {
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      this.spawn(
        x,
        y + 0.7,
        z,
        Math.cos(a) * (4 + Math.random() * 5),
        3 + Math.random() * 6,
        Math.sin(a) * (3 + Math.random() * 5) + 3,
        i % 2 === 0 ? 0xff4d6d : 0xffe066,
        0.65 + Math.random() * 0.45,
        0.48 + Math.random() * 0.28,
        18,
        false,
        true
      );
    }
  }

  burstBridgeCrumb(x: number, y: number, z: number): void {
    for (let i = 0; i < 7; i++) {
      this.spawn(
        x + (Math.random() - 0.5) * 3.0,
        y,
        z + (Math.random() - 0.5) * 1.4,
        (Math.random() - 0.5) * 4,
        1.5 + Math.random() * 3.2,
        (Math.random() - 0.5) * 3,
        i % 2 === 0 ? 0xd9a05b : 0x9c6644,
        0.5 + Math.random() * 0.5,
        0.55 + Math.random() * 0.35,
        24,
        false,
        true
      );
    }
  }

  spawnTrailDot(x: number, y: number, z: number, color: number, scale: number, rise = 1.6): void {
    this.spawn(
      x + (Math.random() - 0.5) * 0.65 * Math.max(0.7, scale),
      y + 0.18 + Math.random() * 0.55 * scale,
      z + 0.35 + Math.random() * 0.3,
      (Math.random() - 0.5) * 1.4,
      rise + Math.random() * 1.6,
      1.2 + Math.random() * 1.2,
      color,
      0.34 + Math.random() * 0.25 * Math.min(1.4, scale),
      0.42 + Math.random() * 0.18,
      rise > 2 ? -2.0 : 3.0,
      true,
      true
    );
  }

  spawnLavaEmber(playerZ: number): void {
    const palette = [0xff4500, 0xff8c00, 0xffd43b, 0xff6b4a];
    const color = palette[Math.floor(Math.random() * palette.length)];
    const side = Math.random() > 0.5 ? 1 : -1;
    // Half from the outer surging lava wave wings (keeping center sightline clear), half along the sides!
    const fromWave = Math.random() < 0.45;
    const x = fromWave ? side * (2.2 + Math.random() * 4.5) : side * (3.6 + Math.random() * 6.5);
    const y = fromWave ? 0.4 + Math.random() * 1.4 : -1.2 + Math.random() * 1.4;
    const z = fromWave ? playerZ + 4.4 + Math.random() * 2.0 : playerZ - Math.random() * 34;

    this.spawn(
      x,
      y,
      z,
      (Math.random() - 0.5) * 2.4,
      3.5 + Math.random() * 4.2,
      fromWave ? -4.5 - Math.random() * 4.0 : (Math.random() - 0.5) * 1.8,
      color,
      0.32 + Math.random() * 0.36,
      0.7 + Math.random() * 0.55,
      -2.2, // floats upward like hot sparks!
      true,
      true
    );
  }

  spawnHeavyGravityStreak(playerZ: number): void {
    const p = this.pool.find((item) => !item.active);
    if (!p) return;
    const palette = [0xf97316, 0xfb923c, 0xfde047];
    const color = palette[Math.floor(Math.random() * palette.length)];
    const side = Math.random() > 0.5 ? 1 : -1;
    p.active = true;
    p.mesh.visible = true;
    p.mesh.geometry = this.boxGeo;
    p.mesh.material = this.getMaterial(color);
    p.mesh.position.set(
      side * (3.2 + Math.random() * 5.2),
      6.5 + Math.random() * 2.5,
      playerZ - Math.random() * 26
    );
    p.mesh.rotation.set(0, 0, 0);
    // Tall thin vertical falling bar so the air visibly feels heavy!
    p.mesh.scale.set(0.22, 2.8 + Math.random() * 2.2, 0.22);
    p.vx = 0;
    p.vy = -18 - Math.random() * 8;
    p.vz = 0;
    p.rotX = 0;
    p.rotY = 0;
    p.rotZ = 0;
    p.life = 0.48;
    p.maxLife = 0.48;
    p.gravity = 16;
    p.scale0 = 1;
    p.shrink = false;
  }

  update(dt: number): void {
    for (let i = 0; i < this.pool.length; i++) {
      const p = this.pool[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      p.vy -= p.gravity * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += p.rotX * dt;
      p.mesh.rotation.y += p.rotY * dt;
      p.mesh.rotation.z += p.rotZ * dt;
      if (p.shrink) {
        const t = Math.max(0.01, p.life / p.maxLife);
        p.mesh.scale.setScalar(p.scale0 * t);
      }
    }
  }

  clear(): void {
    for (const p of this.pool) {
      p.active = false;
      p.mesh.visible = false;
    }
  }
}
