import * as THREE from 'three';

interface WindStreak {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  x: number;
  y: number;
  zOffset: number;
  speedMult: number;
  baseLen: number;
}

/**
 * Lightweight pooled 3D wind speed lines framing the edges of the track.
 * Fade in and rush faster as the player's running speed ramps up,
 * giving visceral speed sensation without cluttering center visibility.
 */
export class SpeedLinesManager {
  private readonly group = new THREE.Group();
  private readonly streaks: WindStreak[] = [];
  private readonly count = 26;

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
    const geo = new THREE.BoxGeometry(0.055, 0.055, 1.0);

    for (let i = 0; i < this.count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        fog: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (3.9 + Math.random() * 4.8);
      const y = 0.6 + Math.random() * 6.8;
      const zOffset = -Math.random() * 42;
      const baseLen = 2.6 + Math.random() * 3.8;
      mesh.scale.set(1, 1, baseLen);
      mesh.position.set(x, y, zOffset);
      mesh.visible = false;
      this.group.add(mesh);

      this.streaks.push({
        mesh,
        mat,
        x,
        y,
        zOffset,
        speedMult: 1.45 + Math.random() * 0.9,
        baseLen,
      });
    }
  }

  update(dt: number, playerZ: number, speed: number, baseSpeed: number, maxSpeed: number): void {
    // Begin showing wind softly once player speeds past ~10% of ramp, bold at MAX speed!
    const norm = Math.max(0, Math.min(1, (speed - baseSpeed) / Math.max(0.1, maxSpeed - baseSpeed)));
    const targetOpacity = norm <= 0.08 ? 0 : Math.min(0.62, (norm - 0.08) * 0.72);
    const visible = targetOpacity > 0.02;

    for (const s of this.streaks) {
      s.mesh.visible = visible;
      if (!visible) continue;

      s.zOffset += speed * s.speedMult * dt;
      if (s.zOffset > 11) {
        s.zOffset -= 48 + Math.random() * 14;
        const side = Math.random() > 0.5 ? 1 : -1;
        s.x = side * (3.8 + Math.random() * 5.0);
        s.y = 0.6 + Math.random() * 6.8;
      }

      s.mesh.position.set(s.x, s.y, playerZ + s.zOffset);
      s.mesh.scale.set(1, 1, s.baseLen * (0.7 + norm * 0.95));
      s.mat.opacity = targetOpacity * (0.55 + Math.sin(s.zOffset * 0.14) * 0.35);
    }
  }

  hideAll(): void {
    for (const s of this.streaks) {
      s.mesh.visible = false;
      s.mat.opacity = 0;
    }
  }
}
