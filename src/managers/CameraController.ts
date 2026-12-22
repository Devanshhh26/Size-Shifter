import * as THREE from 'three';

export class CameraController {
  private readonly camera: THREE.PerspectiveCamera;
  private readonly currentPos = new THREE.Vector3(0, 6.2, 10.5);
  private readonly currentLook = new THREE.Vector3(0, 1.4, -4);
  private shakeIntensity = 0;
  private menuAngle = 0;

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
  }

  reset(): void {
    this.currentPos.set(0, 6.0, 9.8);
    this.currentLook.set(0, 1.5, -5.0);
    this.shakeIntensity = 0;
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  addShake(amount: number): void {
    this.shakeIntensity = Math.min(1.1, Math.max(this.shakeIntensity, amount));
  }

  updateMenu(dt: number, playerScale: number): void {
    this.menuAngle += dt * 0.42;
    const isPortrait = this.camera.aspect < 0.85;
    const dist = (isPortrait ? 8.8 : 7.0) + (playerScale - 1) * 1.45;
    const targetPos = new THREE.Vector3(
      Math.sin(this.menuAngle) * 2.2,
      2.2 + playerScale * 0.55,
      dist
    );
    const targetLook = new THREE.Vector3(0, 1.15 * Math.max(0.82, playerScale * 0.88) + 0.35, 0);

    const k = 1 - Math.exp(-5 * dt);
    this.currentPos.lerp(targetPos, k);
    this.currentLook.lerp(targetLook, k);
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  updatePlaying(
    dt: number,
    playerPos: THREE.Vector3,
    playerScale: number,
    isGameOver: boolean,
    isReverseGravity = false,
    worldScale = 1.0
  ): void {
    const isPortrait = this.camera.aspect < 0.85;
    const baseDist = isPortrait ? 12.2 : 9.8;
    const scaleOffset = (playerScale - 1.0) * 2.2;
    const isGiantWorld = worldScale > 1.08;
    const giantWorldDist = (worldScale - 1.0) * 7.5;
    // Tiny feels extra miniature inside Giant World!
    const tinyScaleOffset = isGiantWorld && playerScale < 0.78 ? -0.55 : 0;

    let desiredPos: THREE.Vector3;
    let desiredLook: THREE.Vector3;

    if (isReverseGravity && !isGameOver) {
      desiredPos = new THREE.Vector3(
        playerPos.x * 0.55 + (isPortrait ? 0 : 0.6),
        isPortrait ? 2.4 : 2.75,
        playerPos.z + baseDist + scaleOffset * 0.9
      );
      desiredLook = new THREE.Vector3(
        playerPos.x * 0.35,
        4.65 - scaleOffset * 0.18,
        playerPos.z + (isPortrait ? -11.5 : -12.8)
      );
    } else {
      const baseHeight = isPortrait ? 6.6 : 5.3;
      desiredPos = new THREE.Vector3(
        playerPos.x * 0.55 + (isPortrait ? 0 : 0.6),
        Math.max(2.6, playerPos.y * 0.48 + baseHeight + scaleOffset * 0.62 + tinyScaleOffset),
        playerPos.z + baseDist + scaleOffset * 1.05 + giantWorldDist
      );
      const lookAheadZ = isPortrait ? -11.0 : -12.5;
      desiredLook = new THREE.Vector3(
        playerPos.x * 0.35,
        Math.max(0.6, playerPos.y * 0.35 + 1.2 + scaleOffset * 0.28 + (worldScale - 1.0) * 1.5),
        playerPos.z + lookAheadZ
      );
    }

    const followRate = isGameOver ? 3.2 : 8.5;
    const k = 1 - Math.exp(-followRate * dt);
    this.currentPos.lerp(desiredPos, k);
    this.currentLook.lerp(desiredLook, k);

    let sx = 0;
    let sy = 0;
    if (this.shakeIntensity > 0.005) {
      sx = (Math.random() - 0.5) * this.shakeIntensity * 1.15;
      sy = (Math.random() - 0.5) * this.shakeIntensity * 0.95;
      this.shakeIntensity *= Math.exp(-10 * dt);
    } else {
      this.shakeIntensity = 0;
    }

    this.camera.position.set(this.currentPos.x + sx, this.currentPos.y + sy, this.currentPos.z);
    this.camera.lookAt(this.currentLook);

    const targetFov = isPortrait ? 62 : 56;
    // Widen FOV slightly in Giant World for epic mega-scale perspective!
    const fov = targetFov + (playerScale - 1.0) * 3.5 + (worldScale - 1.0) * 24;
    if (Math.abs(this.camera.fov - fov) > 0.05) {
      this.camera.fov += (fov - this.camera.fov) * (1 - Math.exp(-6 * dt));
      this.camera.updateProjectionMatrix();
    }
  }
}
