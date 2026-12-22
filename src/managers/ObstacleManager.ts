import * as THREE from 'three';
import { TRACK_WIDTH, type ObstacleKind } from '../types/game';

export interface ObstacleEntity {
  id: number;
  kind: ObstacleKind;
  group: THREE.Group;
  zStart: number;
  zEnd: number;
  clearanceY?: number;
  active: boolean;
  triggered: boolean;
  smashed: boolean;
  pushOffsetZ: number;
  pushVelocity: number;
  planks?: Array<{ mesh: THREE.Mesh; yVel: number; cracked: boolean; delay: number }>;
  collapseTimer?: number;
  crusherHead?: THREE.Object3D;
  crusherPhase?: number;
  crusherSpeed?: number;
  springTop?: THREE.Object3D;
  springBounce?: number;
  // Rotating hammer
  hammerPivot?: THREE.Object3D;
  hammerPhase?: number;
  hammerSpeed?: number;
  hammerAngle?: number;
  // Narrow platform
  beamMesh?: THREE.Object3D;
  wobbleTimer?: number;
  // Fadeable roof meshes so tunnels never occlude the chase camera
  roofMat?: THREE.MeshStandardMaterial;
  signMesh?: THREE.Mesh;
  lipMesh?: THREE.Mesh;
}

export class ObstacleManager {
  readonly group = new THREE.Group();
  private readonly items: ObstacleEntity[] = [];
  private nextId = 1;
  private elapsed = 0;
  private worldScaleCurrent = 1.0;
  private worldScaleTarget = 1.0;

  private readonly signTextures = new Map<string, THREE.CanvasTexture>();
  private readonly matCyan = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.38, metalness: 0.06 });
  private readonly matCyanDark = new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: 0.42 });
  private readonly matOrange = new THREE.MeshStandardMaterial({ color: 0xff8c2f, roughness: 0.35, metalness: 0.05 });
  private readonly matYellow = new THREE.MeshStandardMaterial({ color: 0xffd43b, roughness: 0.34, metalness: 0.08 });
  private readonly matPurple = new THREE.MeshStandardMaterial({ color: 0x7c3aed, roughness: 0.34, metalness: 0.1 });
  private readonly matLime = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.38, metalness: 0.04 });
  private readonly matWood = new THREE.MeshStandardMaterial({ color: 0xd99b52, roughness: 0.68 });
  private readonly matWoodDark = new THREE.MeshStandardMaterial({ color: 0x9c6644, roughness: 0.75 });
  private readonly matSlate = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.18 });
  private readonly matSteel = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.35, metalness: 0.35 });
  private readonly matMagenta = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.28, metalness: 0.06 });
  private readonly matDark = new THREE.MeshStandardMaterial({ color: 0x1a2238, roughness: 0.4 });
  private readonly matStripe: THREE.MeshStandardMaterial;
  private readonly matCrackedWall: THREE.MeshStandardMaterial;

  constructor(parent: THREE.Object3D) {
    parent.add(this.group);
    this.matStripe = new THREE.MeshStandardMaterial({
      map: this.createStripeTexture('#ffd43b', '#1a2238'),
      roughness: 0.42,
    });
    this.matCrackedWall = new THREE.MeshStandardMaterial({
      map: this.createCrackedWallTexture(),
      roughness: 0.48,
    });
  }

  private createStripeTexture(c1: string, c2: string): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = c2;
    for (let i = -64; i < 320; i += 48) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 24, 0);
      ctx.lineTo(i - 8, 64);
      ctx.lineTo(i - 32, 64);
      ctx.closePath();
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 1);
    return tex;
  }

  private createCrackedWallTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#ff6b4a';
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = '#c2410c';
    ctx.lineWidth = 6;
    for (let y = 0; y < 256; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
      const offset = (y / 64) % 2 === 0 ? 0 : 42;
      for (let x = offset; x < 256; x += 84) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 64);
        ctx.stroke();
      }
    }

    ctx.strokeStyle = '#fff3b0';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(94, 72);
    ctx.lineTo(120, 22);
    ctx.moveTo(128, 128);
    ctx.lineTo(176, 86);
    ctx.lineTo(222, 64);
    ctx.moveTo(128, 128);
    ctx.lineTo(78, 174);
    ctx.lineTo(44, 232);
    ctx.moveTo(128, 128);
    ctx.lineTo(166, 180);
    ctx.lineTo(192, 234);
    ctx.stroke();

    ctx.strokeStyle = '#1a2238';
    ctx.lineWidth = 4;
    ctx.stroke();
    return new THREE.CanvasTexture(canvas);
  }

  private getSignTexture(label: string, bg: string, fg: string): THREE.CanvasTexture {
    const key = `${label}_${bg}_${fg}`;
    let tex = this.signTextures.get(key);
    if (tex) return tex;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 160;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = bg;
    ctx.strokeStyle = '#1a2238';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.roundRect(10, 10, 492, 140, 32);
    ctx.fill();
    ctx.stroke();

    ctx.font = '900 72px "Trebuchet MS", "Arial Rounded MT Bold", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#1a2238';
    ctx.strokeText(label, 256, 84);
    ctx.fillStyle = fg;
    ctx.fillText(label, 256, 84);

    tex = new THREE.CanvasTexture(canvas);
    this.signTextures.set(key, tex);
    return tex;
  }

  private makeSignMesh(label: string, bg: string, fg: string, width = 3.2, height = 1.0): THREE.Mesh {
    const mat = new THREE.MeshBasicMaterial({
      map: this.getSignTexture(label, bg, fg),
      transparent: true,
      fog: false,
    });
    return new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  }

  setWorldScaleTarget(scale: number): void {
    this.worldScaleTarget = scale;
  }

  spawn(kind: ObstacleKind, zStart: number, length: number, extraSpeed = 0): ObstacleEntity {
    const zEnd = zStart - length;
    const midZ = (zStart + zEnd) * 0.5;
    const g = new THREE.Group();
    const entity: ObstacleEntity = {
      id: this.nextId++,
      kind,
      group: g,
      zStart,
      zEnd,
      active: true,
      triggered: false,
      smashed: false,
      pushOffsetZ: 0,
      pushVelocity: 0,
    };

    switch (kind) {
      case 'tiny_tunnel': {
        const clearance = 1.28;
        entity.clearanceY = clearance;
        const sideW = 1.55;
        const tunnelH = 2.15;

        const roofMat = this.matCyan.clone();
        roofMat.transparent = true;
        roofMat.opacity = 1;
        entity.roofMat = roofMat;

        const leftWall = new THREE.Mesh(new THREE.BoxGeometry(sideW, tunnelH, length), this.matCyanDark);
        leftWall.position.set(-TRACK_WIDTH * 0.5 + sideW * 0.5, tunnelH * 0.5, midZ);
        leftWall.castShadow = true;
        leftWall.receiveShadow = true;

        const rightWall = new THREE.Mesh(new THREE.BoxGeometry(sideW, tunnelH, length), this.matCyanDark);
        rightWall.position.set(TRACK_WIDTH * 0.5 - sideW * 0.5, tunnelH * 0.5, midZ);
        rightWall.castShadow = true;
        rightWall.receiveShadow = true;

        const roofH = 1.02;
        const roof = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH, roofH, length), roofMat);
        roof.position.set(0, clearance + roofH * 0.5, midZ);
        roof.castShadow = true;
        roof.receiveShadow = true;

        const lip = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH + 0.16, 0.34, 0.42), this.matStripe);
        lip.position.set(0, clearance + 0.17, zStart + 0.08);
        entity.lipMesh = lip;

        const carpet = new THREE.Mesh(
          new THREE.BoxGeometry(TRACK_WIDTH - sideW * 2 - 0.1, 0.06, length + 2.4),
          this.matYellow
        );
        carpet.position.set(0, 0.03, midZ + 0.8);

        const sign = this.makeSignMesh('TINY ↓', '#06b6d4', '#ffffff', 3.1, 0.96);
        sign.position.set(0, clearance + 0.62, zStart + 0.14);
        entity.signMesh = sign;

        g.add(leftWall, rightWall, roof, lip, carpet, sign);
        break;
      }

      case 'low_ceiling': {
        const clearance = 1.28;
        entity.clearanceY = clearance;
        const pillarGeo = new THREE.BoxGeometry(0.75, 4.4, 0.8);
        const lPillar = new THREE.Mesh(pillarGeo, this.matSlate);
        lPillar.position.set(-TRACK_WIDTH * 0.5 + 0.38, 2.2, midZ);
        lPillar.castShadow = true;
        const rPillar = new THREE.Mesh(pillarGeo, this.matSlate);
        rPillar.position.set(TRACK_WIDTH * 0.5 - 0.38, 2.2, midZ);
        rPillar.castShadow = true;

        const beamH = 1.55;
        const beam = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 0.6, beamH, Math.max(1.2, length)), this.matYellow);
        beam.position.set(0, clearance + beamH * 0.5, midZ);
        beam.castShadow = true;
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 0.5, 0.38, Math.max(1.3, length + 0.1)), this.matStripe);
        stripe.position.set(0, clearance + 0.19, midZ);

        const sign = this.makeSignMesh('SHRINK ↓', '#0ea5e9', '#fff', 3.0, 0.92);
        sign.position.set(0, clearance + 0.95, zStart + 0.12);

        g.add(lPillar, rPillar, beam, stripe, sign);
        break;
      }

      case 'giant_wall': {
        const wallH = 3.9;
        const wall = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 0.5, wallH, 1.15), this.matCrackedWall);
        wall.position.set(0, wallH * 0.5, midZ);
        wall.castShadow = true;
        wall.receiveShadow = true;

        const topTrim = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 0.3, 0.35, 1.3), this.matOrange);
        topTrim.position.set(0, wallH + 0.1, midZ);

        const sign = this.makeSignMesh('SMASH! ↑', '#ff595e', '#fff', 3.25, 1.0);
        sign.position.set(0, 2.8, midZ + 0.65);

        g.add(wall, topTrim, sign);
        break;
      }

      case 'fragile_bridge': {
        const plankCount = Math.max(4, Math.floor(length / 1.35));
        const plankLen = length / plankCount - 0.12;
        const planks: NonNullable<ObstacleEntity['planks']> = [];

        const railGeo = new THREE.BoxGeometry(0.28, 0.55, length);
        const lRail = new THREE.Mesh(railGeo, this.matWoodDark);
        lRail.position.set(-2.55, 0.25, midZ);
        const rRail = new THREE.Mesh(railGeo, this.matWoodDark);
        rRail.position.set(2.55, 0.25, midZ);
        g.add(lRail, rRail);

        for (let i = 0; i < plankCount; i++) {
          const pz = zStart - (i + 0.5) * (length / plankCount);
          const plank = new THREE.Mesh(
            new THREE.BoxGeometry(4.8, 0.34, plankLen),
            i % 2 === 0 ? this.matWood : this.matWoodDark
          );
          plank.position.set(0, -0.17, pz);
          plank.receiveShadow = true;
          plank.castShadow = true;
          g.add(plank);
          planks.push({ mesh: plank, yVel: 0, cracked: false, delay: i * 0.04 });
        }

        const signPost = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.9, 0.22), this.matWoodDark);
        signPost.position.set(-2.75, 0.95, zStart + 0.3);
        const sign = this.makeSignMesh('FRAGILE!', '#f59e0b', '#fff', 2.45, 0.78);
        sign.position.set(-2.0, 2.0, zStart + 0.45);
        g.add(signPost, sign);

        entity.planks = planks;
        entity.collapseTimer = 0;
        break;
      }

      case 'moving_crusher': {
        entity.clearanceY = 1.24;
        entity.crusherPhase = Math.random() * Math.PI * 2;
        entity.crusherSpeed = 2.6 + extraSpeed * 0.25;

        const frameTop = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH, 0.65, 2.1), this.matSlate);
        frameTop.position.set(0, 5.4, midZ);
        const lPillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.4, 1.1), this.matSlate);
        lPillar.position.set(-TRACK_WIDTH * 0.5 + 0.32, 2.7, midZ);
        const rPillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.4, 1.1), this.matSlate);
        rPillar.position.set(TRACK_WIDTH * 0.5 - 0.32, 2.7, midZ);

        const head = new THREE.Group();
        const block = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 1.5, 2.2, 2.2), this.matPurple);
        block.position.y = 1.1;
        block.castShadow = true;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 1.4, 0.36, 2.3), this.matStripe);
        cap.position.y = 0.18;
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.8, 10), this.matSteel);
        rod.position.y = 3.8;
        const sign = this.makeSignMesh('CRUSHER!', '#7c3aed', '#fff', 2.8, 0.88);
        sign.position.set(0, 1.2, 1.16);
        head.add(block, cap, rod, sign);
        head.position.set(0, 2.2, midZ);

        entity.crusherHead = head;
        g.add(frameTop, lPillar, rPillar, head);
        break;
      }

      case 'heavy_push_block': {
        const blockH = 2.65;
        const crate = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 1.7, blockH, 2.1), this.matSteel);
        crate.position.set(0, blockH * 0.5 + 0.25, midZ);
        crate.castShadow = true;
        crate.receiveShadow = true;

        const trim = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 1.55, 0.38, 2.25), this.matOrange);
        trim.position.set(0, blockH + 0.2, midZ);

        const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.55, 12);
        wheelGeo.rotateZ(Math.PI / 2);
        for (const wx of [-2.1, 2.1]) {
          const w = new THREE.Mesh(wheelGeo, this.matDark);
          w.position.set(wx, 0.34, midZ);
          g.add(w);
        }

        const sign = this.makeSignMesh('PUSH! ↑', '#f97316', '#fff', 3.1, 0.96);
        sign.position.set(0, 1.65, midZ + 1.1);

        g.add(crate, trim, sign);
        break;
      }

      case 'bouncy_platform': {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.55, 0.36, 18), this.matDark);
        base.position.set(0, 0.12, midZ);

        const top = new THREE.Group();
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 0.38, 18), this.matMagenta);
        pad.position.set(0, 0.44, 0);
        pad.receiveShadow = true;
        const bullseye = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.42, 16), this.matYellow);
        bullseye.position.set(0, 0.45, 0);
        top.add(pad, bullseye);
        top.position.set(0, 0, midZ);

        entity.springTop = top;
        entity.springBounce = 0;
        g.add(base, top);
        break;
      }

      case 'large_gap': {
        const ramp = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 0.6, 0.34, 2.2), this.matOrange);
        ramp.position.set(0, 0.17, zStart + 0.9);
        ramp.rotation.x = 0.16;
        ramp.receiveShadow = true;

        const stripe = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH - 0.5, 0.16, 0.6), this.matStripe);
        stripe.position.set(0, 0.36, zStart + 0.05);

        const sign = this.makeSignMesh('GROW! JUMP!', '#ea580c', '#fff', 3.4, 0.98);
        sign.position.set(0, 2.2, zStart + 0.25);

        g.add(ramp, stripe, sign);
        break;
      }

      case 'rotating_hammer': {
        // Chunky swinging toy hammer hanging from a bright archway!
        // At bottom of swing, clearance = 1.24m so SMALL always ducks cleanly underneath!
        entity.clearanceY = 1.24;
        entity.hammerPhase = Math.random() * Math.PI * 2;
        entity.hammerSpeed = 2.4 + extraSpeed * 0.28;
        entity.hammerAngle = 0;

        const frameTop = new THREE.Mesh(new THREE.BoxGeometry(TRACK_WIDTH, 0.6, 1.2), this.matSlate);
        frameTop.position.set(0, 5.1, midZ);
        const lPillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.1, 0.9), this.matSlate);
        lPillar.position.set(-TRACK_WIDTH * 0.5 + 0.32, 2.55, midZ);
        const rPillar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.1, 0.9), this.matSlate);
        rPillar.position.set(TRACK_WIDTH * 0.5 - 0.32, 2.55, midZ);

        const pivot = new THREE.Group();
        pivot.position.set(0, 4.95, midZ);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.0, 12), this.matYellow);
        hub.rotation.x = Math.PI / 2;
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 3.05, 10), this.matSteel);
        shaft.position.set(0, -1.52, 0);
        const mallet = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 2.35, 14), this.matMagenta);
        mallet.rotation.z = Math.PI / 2;
        mallet.position.set(0, -3.02, 0);
        mallet.castShadow = true;
        const capL = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.28, 14), this.matYellow);
        capL.rotation.z = Math.PI / 2;
        capL.position.set(-1.12, -3.02, 0);
        const capR = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.28, 14), this.matYellow);
        capR.rotation.z = Math.PI / 2;
        capR.position.set(1.12, -3.02, 0);
        pivot.add(hub, shaft, mallet, capL, capR);

        const sign = this.makeSignMesh('HAMMER ↓', '#ec4899', '#fff', 3.0, 0.9);
        sign.position.set(0, 5.75, zStart + 0.15);

        entity.hammerPivot = pivot;
        g.add(frameTop, lPillar, rPillar, pivot, sign);
        break;
      }

      case 'narrow_platform': {
        // Slim bright lime balance beam over an open drop — safe for SMALL, risky wobble for GIANT!
        const beamGroup = new THREE.Group();
        const beam = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.56, length), this.matLime);
        beam.position.set(0, -0.28, midZ);
        beam.receiveShadow = true;
        beam.castShadow = true;

        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, length - 0.4), this.matYellow);
        stripe.position.set(0, 0.02, midZ);

        const under = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.65, length - 0.2), this.matCyanDark);
        under.position.set(0, -0.82, midZ);

        beamGroup.add(beam, stripe, under);
        entity.beamMesh = beamGroup;
        entity.wobbleTimer = 0;

        const signPost = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.9, 0.2), this.matSlate);
        signPost.position.set(2.2, 0.95, zStart + 0.35);
        const sign = this.makeSignMesh('TINY BEAM!', '#22c55e', '#fff', 2.9, 0.85);
        sign.position.set(1.9, 2.0, zStart + 0.5);

        g.add(beamGroup, signPost, sign);
        break;
      }
    }

    this.group.add(g);
    this.items.push(entity);
    return entity;
  }

  update(dt: number, playerZ: number): void {
    this.elapsed += dt;
    this.worldScaleCurrent += (this.worldScaleTarget - this.worldScaleCurrent) * (1 - Math.exp(-3.4 * dt));

    for (let i = this.items.length - 1; i >= 0; i--) {
      const ob = this.items[i];

      if (ob.zEnd > playerZ + 22) {
        ob.roofMat?.dispose();
        this.group.remove(ob.group);
        this.items.splice(i, 1);
        continue;
      }

      // Giant World chaos event swells walls/crushers/hammers in BOTH width & height!
      if (ob.kind === 'giant_wall' || ob.kind === 'heavy_push_block' || ob.kind === 'moving_crusher' || ob.kind === 'rotating_hammer') {
        const scX = 1 + (this.worldScaleCurrent - 1) * 0.68;
        const scY = 1 + (this.worldScaleCurrent - 1) * 0.95;
        ob.group.scale.set(scX, scY, 1);
      }

      // Transparent tunnel roof pass-through so camera never hides the character
      if (ob.roofMat) {
        const blockingCamera = playerZ < ob.zStart - 0.6 && playerZ > ob.zEnd - 12.5;
        const targetOpacity = blockingCamera ? 0.16 : 1.0;
        ob.roofMat.opacity += (targetOpacity - ob.roofMat.opacity) * (1 - Math.exp(-12 * dt));
        if (ob.signMesh) ob.signMesh.visible = !blockingCamera;
        if (ob.lipMesh) ob.lipMesh.visible = !blockingCamera;
      }

      if (ob.kind === 'moving_crusher' && ob.crusherHead && ob.crusherSpeed) {
        const s = Math.sin(this.elapsed * ob.crusherSpeed + (ob.crusherPhase ?? 0));
        const bottomY = 1.24 + (s * 0.5 + 0.5) * 2.25;
        ob.crusherHead.position.y = bottomY;
        ob.clearanceY = bottomY;
      }

      if (ob.kind === 'rotating_hammer' && ob.hammerPivot && ob.hammerSpeed) {
        const angle = Math.sin(this.elapsed * ob.hammerSpeed + (ob.hammerPhase ?? 0)) * 0.98;
        ob.hammerPivot.rotation.z = angle;
        ob.hammerAngle = angle;
      }

      if (ob.kind === 'bouncy_platform' && ob.springTop) {
        if (ob.springBounce && ob.springBounce > 0) {
          ob.springBounce = Math.max(0, ob.springBounce - dt * 5.2);
          ob.springTop.position.y = Math.sin(ob.springBounce * Math.PI * 2) * 0.42 * ob.springBounce;
          const sc = 1 + ob.springBounce * 0.16;
          ob.springTop.scale.set(sc, 1 / sc, sc);
        } else {
          ob.springTop.position.y = 0;
          ob.springTop.scale.set(1, 1, 1);
        }
      }

      if (ob.kind === 'heavy_push_block' && ob.pushVelocity > 0.05) {
        ob.pushOffsetZ -= ob.pushVelocity * dt;
        ob.group.position.z = ob.pushOffsetZ;
        ob.pushVelocity *= Math.exp(-3.2 * dt);
      }

      if (ob.kind === 'narrow_platform' && ob.beamMesh && ob.wobbleTimer && ob.wobbleTimer > 0) {
        ob.beamMesh.rotation.z = Math.sin(this.elapsed * 22) * Math.min(0.45, ob.wobbleTimer * 0.65);
      }

      if (ob.kind === 'fragile_bridge' && ob.planks) {
        for (const p of ob.planks) {
          if (p.cracked) {
            if (p.delay > 0) {
              p.delay -= dt;
              p.mesh.position.x = (Math.random() - 0.5) * 0.22;
            } else {
              p.yVel -= 30 * dt;
              p.mesh.position.y += p.yVel * dt;
              p.mesh.rotation.x += dt * 1.9;
              p.mesh.rotation.z += dt * 0.7;
            }
          }
        }
      }
    }
  }

  getItems(): readonly ObstacleEntity[] {
    return this.items;
  }

  /**
   * Removes obstacles completely ahead of `cutoffZ` (smaller Z values) so a fresh
   * event escape sequence (like Lava Rising) can splice seamlessly in front of the player.
   */
  clearAheadOf(cutoffZ: number): void {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const ob = this.items[i];
      if (ob.zStart < cutoffZ) {
        ob.roofMat?.dispose();
        this.group.remove(ob.group);
        this.items.splice(i, 1);
      }
    }
  }

  clear(): void {
    for (const ob of this.items) {
      ob.roofMat?.dispose();
      this.group.remove(ob.group);
    }
    this.items.length = 0;
    this.nextId = 1;
    this.worldScaleCurrent = 1.0;
    this.worldScaleTarget = 1.0;
  }
}
