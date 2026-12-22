import * as THREE from 'three';

interface CoinInstance {
  mesh: THREE.Mesh;
  active: boolean;
  baseY: number;
  phase: number;
}

export class CoinManager {
  private readonly group = new THREE.Group();
  private readonly pool: CoinInstance[] = [];
  private readonly maxCoins = 110;
  private elapsed = 0;
  private hideLowerCoins = false;

  constructor(scene: THREE.Scene) {
    scene.add(this.group);

    // Thick shiny toy coin disc with raised rim feel
    const geo = new THREE.CylinderGeometry(0.46, 0.46, 0.14, 16);
    geo.rotateZ(Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffd43b,
      emissive: 0xd97706,
      emissiveIntensity: 0.24,
      metalness: 0.55,
      roughness: 0.22,
    });

    for (let i = 0; i < this.maxCoins; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      mesh.castShadow = false;
      this.group.add(mesh);
      this.pool.push({
        mesh,
        active: false,
        baseY: 1,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  setHideLowerCoins(hidden: boolean): void {
    this.hideLowerCoins = hidden;
    for (const c of this.pool) {
      if (!c.active) continue;
      c.mesh.visible = !(hidden && c.baseY < 3.5);
    }
  }

  spawnCoin(x: number, y: number, z: number): void {
    const coin = this.pool.find((c) => !c.active);
    if (!coin) return;
    coin.active = true;
    coin.baseY = y;
    coin.phase = z * 0.4;
    coin.mesh.visible = !(this.hideLowerCoins && y < 3.5);
    coin.mesh.position.set(x, y, z);
    coin.mesh.rotation.set(0, coin.phase, 0);
  }

  spawnLine(x: number, y: number, startZ: number, count: number, spacing = 2.0): void {
    for (let i = 0; i < count; i++) {
      this.spawnCoin(x, y, startZ - i * spacing);
    }
  }

  spawnArc(x: number, startZ: number, length: number, peakY: number, count = 5): void {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const y = 1.0 + Math.sin(t * Math.PI) * peakY;
      this.spawnCoin(x, y, startZ - t * length);
    }
  }

  update(
    dt: number,
    playerPos: THREE.Vector3,
    playerHeight: number,
    playerRadius: number,
    onCollect: (x: number, y: number, z: number) => void
  ): void {
    this.elapsed += dt;
    const pCenterY = playerPos.y + playerHeight * 0.5;
    const collectRadius = Math.max(0.95, playerRadius + 0.85);

    for (let i = 0; i < this.pool.length; i++) {
      const c = this.pool[i];
      if (!c.active) continue;

      // Recycle coins behind camera
      if (c.mesh.position.z > playerPos.z + 18) {
        c.active = false;
        c.mesh.visible = false;
        continue;
      }

      c.mesh.rotation.y += dt * 3.8;
      c.mesh.position.y = c.baseY + Math.sin(this.elapsed * 3.8 + c.phase) * 0.16;

      // Distance check (capsule-ish forgiving magnet feel)
      const dx = c.mesh.position.x - playerPos.x;
      const dz = c.mesh.position.z - playerPos.z;
      const dy = Math.abs(c.mesh.position.y - pCenterY);
      const maxDy = Math.max(1.2, playerHeight * 0.65 + 0.55);

      if (dy <= maxDy && dx * dx + dz * dz <= collectRadius * collectRadius) {
        const cx = c.mesh.position.x;
        const cy = c.mesh.position.y;
        const cz = c.mesh.position.z;
        c.active = false;
        c.mesh.visible = false;
        onCollect(cx, cy, cz);
      }
    }
  }

  clearAheadOf(cutoffZ: number): void {
    for (const c of this.pool) {
      if (c.active && c.mesh.position.z < cutoffZ) {
        c.active = false;
        c.mesh.visible = false;
      }
    }
  }

  clear(): void {
    this.hideLowerCoins = false;
    for (const c of this.pool) {
      c.active = false;
      c.mesh.visible = false;
    }
  }
}
