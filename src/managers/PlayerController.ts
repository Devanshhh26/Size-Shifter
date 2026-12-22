import * as THREE from 'three';
import { SKINS, type FaceId, type SkinId } from '../types/game';
import { SizeController } from './SizeController';

/**
 * Squishy, rubbery, expressive 3D character with unlockable color skins,
 * fun facial accessories (shades, derpy tongue, ninja headband),
 * upside-down reverse-gravity support, and ragdoll defeat tumble.
 */
export class PlayerController {
  readonly group = new THREE.Group();
  readonly bodyRoot = new THREE.Group();
  readonly torso = new THREE.Group();
  readonly head = new THREE.Group();
  readonly leftArm = new THREE.Group();
  readonly rightArm = new THREE.Group();
  readonly leftLeg = new THREE.Group();
  readonly rightLeg = new THREE.Group();
  readonly leftEye: THREE.Mesh;
  readonly rightEye: THREE.Mesh;
  readonly leftPupil: THREE.Mesh;
  readonly rightPupil: THREE.Mesh;
  readonly leftBrow: THREE.Mesh;
  readonly rightBrow: THREE.Mesh;
  readonly mouth: THREE.Mesh;
  readonly shadowBlob: THREE.Mesh;

  // Cosmetic accessories
  readonly shadesGroup = new THREE.Group();
  readonly headbandGroup = new THREE.Group();
  readonly tongueMesh: THREE.Mesh;

  readonly size = new SizeController();

  // Physics state
  position = new THREE.Vector3(0, 0, 0);
  velocity = new THREE.Vector3(0, 0, 0);
  grounded = true;
  private upsideDown = false;
  private flipVisual = 0; // 0 = upright, 1 = upside down
  private runPhase = 0;
  private idlePhase = 0;
  private blinkTimer = 2.4;
  private blinkAmount = 0;
  private hurtShakeTimer = 0;
  private isRagdoll = false;
  private ragdollSpin = new THREE.Vector3();
  private bodyMat: THREE.MeshStandardMaterial;
  private limbMat: THREE.MeshStandardMaterial;
  private accentMat: THREE.MeshStandardMaterial;
  private bellyMat: THREE.MeshStandardMaterial;
  private sproutMat: THREE.MeshStandardMaterial;
  private cheekMat: THREE.MeshStandardMaterial;
  private faceId: FaceId = 'classic';
  private menuDemoTimer = 0;
  private menuDemoState: 'SMALL' | 'GIANT' | 'NORMAL' = 'NORMAL';
  private shopPreviewActive = false;

  constructor(scene: THREE.Scene) {
    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0xff5a5f,
      roughness: 0.32,
      metalness: 0.04,
    });
    this.limbMat = new THREE.MeshStandardMaterial({
      color: 0xff4048,
      roughness: 0.34,
      metalness: 0.04,
    });
    this.accentMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      roughness: 0.36,
      metalness: 0.08,
    });
    this.bellyMat = new THREE.MeshStandardMaterial({
      color: 0xffe8d6,
      roughness: 0.45,
      metalness: 0.02,
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.18,
      metalness: 0.02,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x1a2238,
      roughness: 0.2,
      metalness: 0.1,
    });
    this.sproutMat = new THREE.MeshStandardMaterial({
      color: 0x4ade80,
      roughness: 0.38,
      metalness: 0.02,
    });
    this.cheekMat = new THREE.MeshStandardMaterial({
      color: 0xff8fab,
      roughness: 0.5,
      transparent: true,
      opacity: 0.78,
    });

    this.group.add(this.bodyRoot);

    // Legs (pivoted at hip y = 0.56)
    const legGeo = new THREE.CapsuleGeometry(0.145, 0.22, 6, 10);
    const footGeo = new THREE.SphereGeometry(0.19, 10, 8);

    this.leftLeg.position.set(-0.22, 0.56, 0);
    const lLegMesh = new THREE.Mesh(legGeo, this.limbMat);
    lLegMesh.position.set(0, -0.18, 0);
    lLegMesh.castShadow = true;
    const lFoot = new THREE.Mesh(footGeo, this.accentMat);
    lFoot.scale.set(1.05, 0.72, 1.38);
    lFoot.position.set(0, -0.44, -0.07);
    lFoot.castShadow = true;
    this.leftLeg.add(lLegMesh, lFoot);

    this.rightLeg.position.set(0.22, 0.56, 0);
    const rLegMesh = new THREE.Mesh(legGeo, this.limbMat);
    rLegMesh.position.set(0, -0.18, 0);
    rLegMesh.castShadow = true;
    const rFoot = new THREE.Mesh(footGeo, this.accentMat);
    rFoot.scale.set(1.05, 0.72, 1.38);
    rFoot.position.set(0, -0.44, -0.07);
    rFoot.castShadow = true;
    this.rightLeg.add(rLegMesh, rFoot);
    this.bodyRoot.add(this.leftLeg, this.rightLeg);

    // Rounded squishy bean torso
    this.torso.position.set(0, 0.92, 0);
    const torsoMesh = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 14), this.bodyMat);
    torsoMesh.scale.set(1.04, 1.06, 0.94);
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), this.bellyMat);
    belly.scale.set(0.95, 1.0, 0.52);
    belly.position.set(0, -0.04, -0.31);
    this.torso.add(torsoMesh, belly);

    // Arms with oversized chunky hands
    const armGeo = new THREE.CapsuleGeometry(0.115, 0.28, 6, 8);
    const handGeo = new THREE.SphereGeometry(0.165, 10, 8);

    this.leftArm.position.set(-0.48, 0.16, 0);
    const lArmMesh = new THREE.Mesh(armGeo, this.limbMat);
    lArmMesh.position.set(-0.1, -0.18, 0);
    lArmMesh.rotation.z = -0.32;
    lArmMesh.castShadow = true;
    const lHand = new THREE.Mesh(handGeo, this.accentMat);
    lHand.position.set(-0.17, -0.42, -0.03);
    lHand.castShadow = true;
    this.leftArm.add(lArmMesh, lHand);

    this.rightArm.position.set(0.48, 0.16, 0);
    const rArmMesh = new THREE.Mesh(armGeo, this.limbMat);
    rArmMesh.position.set(0.1, -0.18, 0);
    rArmMesh.rotation.z = 0.32;
    rArmMesh.castShadow = true;
    const rHand = new THREE.Mesh(handGeo, this.accentMat);
    rHand.position.set(0.17, -0.42, -0.03);
    rHand.castShadow = true;
    this.rightArm.add(rArmMesh, rHand);
    this.torso.add(this.leftArm, this.rightArm);

    // Slightly oversized adorable head
    this.head.position.set(0, 0.62, -0.02);
    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 14), this.bodyMat);
    headMesh.scale.set(1.12, 0.96, 1.0);
    headMesh.castShadow = true;
    this.head.add(headMesh);

    // Cute hair sprout
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.24, 6), this.sproutMat);
    stem.position.set(0, 0.45, 0);
    stem.rotation.z = 0.18;
    const leafL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), this.sproutMat);
    leafL.scale.set(1.3, 0.38, 0.65);
    leafL.position.set(-0.11, 0.56, 0);
    leafL.rotation.z = 0.52;
    const leafR = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 6), this.sproutMat);
    leafR.scale.set(1.2, 0.36, 0.65);
    leafR.position.set(0.11, 0.54, 0);
    leafR.rotation.z = -0.46;
    this.head.add(stem, leafL, leafR);

    // Expressive eyes
    const eyeGeo = new THREE.SphereGeometry(0.115, 10, 10);
    const pupilGeo = new THREE.SphereGeometry(0.058, 8, 8);
    const browGeo = new THREE.BoxGeometry(0.17, 0.048, 0.045);

    this.leftEye = new THREE.Mesh(eyeGeo, whiteMat);
    this.leftEye.scale.set(1.0, 1.12, 0.55);
    this.leftEye.position.set(-0.165, 0.06, -0.37);
    this.leftPupil = new THREE.Mesh(pupilGeo, darkMat);
    this.leftPupil.position.set(-0.16, 0.055, -0.425);

    this.rightEye = new THREE.Mesh(eyeGeo, whiteMat);
    this.rightEye.scale.set(1.0, 1.12, 0.55);
    this.rightEye.position.set(0.165, 0.06, -0.37);
    this.rightPupil = new THREE.Mesh(pupilGeo, darkMat);
    this.rightPupil.position.set(0.16, 0.055, -0.425);

    this.leftBrow = new THREE.Mesh(browGeo, darkMat);
    this.leftBrow.position.set(-0.17, 0.21, -0.38);
    this.rightBrow = new THREE.Mesh(browGeo, darkMat);
    this.rightBrow.position.set(0.17, 0.21, -0.38);

    const cheekGeo = new THREE.SphereGeometry(0.078, 8, 6);
    const lCheek = new THREE.Mesh(cheekGeo, this.cheekMat);
    lCheek.scale.set(1.2, 0.72, 0.38);
    lCheek.position.set(-0.27, -0.05, -0.34);
    const rCheek = new THREE.Mesh(cheekGeo, this.cheekMat);
    rCheek.scale.set(1.2, 0.72, 0.38);
    rCheek.position.set(0.27, -0.05, -0.34);

    this.mouth = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), darkMat);
    this.mouth.scale.set(1.15, 0.55, 0.45);
    this.mouth.position.set(0, -0.13, -0.385);

    // Cosmetic: Derpy tongue
    this.tongueMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xff5c8a, roughness: 0.4 })
    );
    this.tongueMesh.scale.set(0.95, 0.55, 0.6);
    this.tongueMesh.position.set(0.03, -0.18, -0.43);
    this.tongueMesh.visible = false;

    // Cosmetic: Cool chunky sunglasses!
    const lensMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.12, metalness: 0.55 });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.2 });
    const lensL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.06), lensMat);
    lensL.position.set(-0.17, 0.07, -0.43);
    const lensR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.06), lensMat);
    lensR.position.set(0.17, 0.07, -0.43);
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.05), frameMat);
    bridge.position.set(0, 0.11, -0.435);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.36), frameMat);
    armL.position.set(-0.3, 0.11, -0.26);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.36), frameMat);
    armR.position.set(0.3, 0.11, -0.26);
    this.shadesGroup.add(lensL, lensR, bridge, armL, armR);
    this.shadesGroup.visible = false;

    // Cosmetic: Fierce ninja headband!
    const bandMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.425, 0.055, 8, 20), bandMat);
    band.rotation.x = Math.PI / 2;
    band.scale.set(1.12, 1.0, 1.0);
    band.position.set(0, 0.2, 0);
    const knotTailA = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.04), bandMat);
    knotTailA.position.set(-0.08, 0.06, 0.44);
    knotTailA.rotation.set(0.5, 0, 0.42);
    const knotTailB = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.04), bandMat);
    knotTailB.position.set(0.08, 0.08, 0.44);
    knotTailB.rotation.set(0.5, 0, -0.36);
    this.headbandGroup.add(band, knotTailA, knotTailB);
    this.headbandGroup.visible = false;

    // Backpack detail on back (+Z)
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.22), this.accentMat);
    pack.position.set(0, 0.06, 0.38);
    pack.castShadow = true;
    const packStrap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 8), whiteMat);
    packStrap.rotation.z = Math.PI / 2;
    packStrap.position.set(0, 0.09, 0.48);
    this.torso.add(pack, packStrap);

    this.head.add(
      this.leftEye,
      this.rightEye,
      this.leftPupil,
      this.rightPupil,
      this.leftBrow,
      this.rightBrow,
      lCheek,
      rCheek,
      this.mouth,
      this.tongueMesh,
      this.shadesGroup,
      this.headbandGroup
    );
    this.torso.add(this.head);
    this.bodyRoot.add(this.torso);

    const shadowGeo = new THREE.CircleGeometry(0.75, 20);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    this.shadowBlob = new THREE.Mesh(shadowGeo, shadowMat);
    this.shadowBlob.rotation.x = -Math.PI / 2;
    this.shadowBlob.position.y = 0.04;
    scene.add(this.shadowBlob);

    scene.add(this.group);
  }

  applySkin(skinId: SkinId): void {
    const skin = SKINS.find((s) => s.id === skinId) ?? SKINS[0];
    this.bodyMat.color.setHex(skin.body);
    this.limbMat.color.setHex(skin.limb);
    this.accentMat.color.setHex(skin.accent);
    this.bellyMat.color.setHex(skin.belly);
    this.sproutMat.color.setHex(skin.sprout);
    this.bodyMat.metalness = skinId === 'gold' ? 0.55 : 0.04;
    this.bodyMat.roughness = skinId === 'gold' ? 0.22 : 0.32;
  }

  applyFace(faceId: FaceId): void {
    this.faceId = faceId;
    this.shadesGroup.visible = faceId === 'cool';
    this.headbandGroup.visible = faceId === 'ninja';
    this.tongueMesh.visible = faceId === 'derpy';
    if (faceId === 'derpy') {
      this.leftEye.scale.set(1.22, 1.32, 0.55);
      this.rightEye.scale.set(0.86, 0.92, 0.55);
      this.leftPupil.position.set(-0.14, 0.09, -0.43);
      this.rightPupil.position.set(0.19, 0.02, -0.425);
    } else {
      this.leftEye.scale.set(1.0, 1.12, 0.55);
      this.rightEye.scale.set(1.0, 1.12, 0.55);
      this.leftPupil.position.set(-0.16, 0.055, -0.425);
      this.rightPupil.position.set(0.16, 0.055, -0.425);
    }
  }

  setShopPreview(active: boolean): void {
    this.shopPreviewActive = active;
    if (active) {
      this.size.setTargetSize('NORMAL');
    }
  }

  setUpsideDown(upsideDown: boolean): void {
    this.upsideDown = upsideDown;
  }

  reset(): void {
    this.size.reset();
    this.position.set(0, 0, 0);
    this.velocity.set(0, 0, 0);
    this.grounded = true;
    this.upsideDown = false;
    this.flipVisual = 0;
    this.runPhase = 0;
    this.idlePhase = 0;
    this.hurtShakeTimer = 0;
    this.isRagdoll = false;
    this.shopPreviewActive = false;
    this.group.position.set(0, 0, 0);
    this.group.rotation.set(0, 0, 0);
    this.bodyRoot.rotation.set(0, 0, 0);
    this.bodyRoot.position.set(0, 0, 0);
    this.bodyRoot.scale.set(1, 1, 1);
    this.bodyMat.emissive.setHex(0x000000);
    this.shadowBlob.visible = true;
  }

  triggerHurtShake(): void {
    this.hurtShakeTimer = 0.28;
    this.bodyMat.emissive.setHex(0xffb703);
  }

  triggerRagdoll(impactVx: number, impactVy: number, impactVz: number): void {
    this.isRagdoll = true;
    this.grounded = false;
    this.velocity.set(impactVx, impactVy, impactVz);
    this.ragdollSpin.set(
      (Math.random() > 0.5 ? 1 : -1) * (8 + Math.random() * 6),
      (Math.random() - 0.5) * 10,
      (Math.random() > 0.5 ? 1 : -1) * (6 + Math.random() * 6)
    );
    this.size.addSquashImpulse(5.5);
  }

  reviveAt(y: number, upsideDown: boolean): void {
    this.isRagdoll = false;
    this.upsideDown = upsideDown;
    this.flipVisual = upsideDown ? 1 : 0;
    this.position.set(0, y, this.position.z);
    this.velocity.set(0, 0, 0);
    this.grounded = true;
    this.hurtShakeTimer = 0;
    this.bodyRoot.rotation.set(0, 0, 0);
    this.bodyRoot.position.set(0, 0, 0);
    this.group.rotation.set(0, 0, this.flipVisual * Math.PI);
    this.bodyMat.emissive.setHex(0x000000);
    this.shadowBlob.visible = true;
    this.size.addSquashImpulse(-4.5);
  }

  setShieldBlink(active: boolean, elapsedSec: number): void {
    if (!active) {
      this.group.visible = true;
      return;
    }
    this.group.visible = Math.floor(elapsedSec * 14) % 2 === 0;
  }

  updateMenuShowcase(dt: number): void {
    this.idlePhase += dt * 3.4;
    if (!this.shopPreviewActive) {
      this.menuDemoTimer += dt;
      if (this.menuDemoTimer > 2.3) {
        this.menuDemoTimer = 0;
        if (this.menuDemoState === 'NORMAL') this.menuDemoState = 'GIANT';
        else if (this.menuDemoState === 'GIANT') this.menuDemoState = 'SMALL';
        else this.menuDemoState = 'NORMAL';
        this.size.setTargetSize(this.menuDemoState);
      }
    }

    this.size.update(dt, null);
    const vs = this.size.getVisualScale();
    this.bodyRoot.scale.set(vs.x, vs.y, vs.z);

    this.group.position.set(0, this.shopPreviewActive ? 0.45 : 0, 0);
    this.group.rotation.y = Math.PI + Math.sin(this.idlePhase * (this.shopPreviewActive ? 0.65 : 0.45)) * (this.shopPreviewActive ? 0.55 : 0.35);
    this.bodyRoot.rotation.set(0, 0, Math.sin(this.idlePhase * 0.8) * 0.05);
    this.torso.position.y = 0.92 + Math.abs(Math.sin(this.idlePhase)) * 0.07;
    this.torso.rotation.x = Math.sin(this.idlePhase * 0.7) * 0.06;
    this.head.rotation.z = Math.sin(this.idlePhase * 0.9) * 0.09;
    this.leftArm.rotation.x = -0.35 + Math.sin(this.idlePhase) * 0.3;
    this.rightArm.rotation.x = -0.35 - Math.sin(this.idlePhase) * 0.3;
    this.leftLeg.rotation.x = Math.sin(this.idlePhase) * 0.14;
    this.rightLeg.rotation.x = -Math.sin(this.idlePhase) * 0.14;

    this.updateFace(dt);
    this.updateShadow(0);
  }

  updateVisuals(dt: number, runSpeed: number, slipFactor: number): void {
    this.group.position.copy(this.position);

    const vs = this.size.getVisualScale();
    this.bodyRoot.scale.set(vs.x, vs.y, vs.z);

    if (this.isRagdoll) {
      this.bodyRoot.rotation.x += this.ragdollSpin.x * dt;
      this.bodyRoot.rotation.y += this.ragdollSpin.y * dt;
      this.bodyRoot.rotation.z += this.ragdollSpin.z * dt;
      this.leftArm.rotation.x = Math.sin(this.runPhase * 3.5) * 2.1;
      this.rightArm.rotation.x = -Math.sin(this.runPhase * 3.5) * 2.1;
      this.leftLeg.rotation.x = Math.cos(this.runPhase * 3.5) * 1.6;
      this.rightLeg.rotation.x = -Math.cos(this.runPhase * 3.5) * 1.6;
      this.runPhase += dt * 7;
      this.shadowBlob.visible = false;
      return;
    }

    // Smooth flip rotation for Reverse Gravity upside-down running!
    const flipTarget = this.upsideDown ? 1 : 0;
    this.flipVisual += (flipTarget - this.flipVisual) * (1 - Math.exp(-10 * dt));
    this.group.rotation.y = 0;
    this.group.rotation.z = this.flipVisual * Math.PI;
    // Offset vertically when inverted so feet touch the overhead ceiling track!
    const hOffset = this.size.getCollisionHeight() * this.flipVisual;
    this.bodyRoot.position.y = -this.flipVisual * 0.02;
    this.group.position.y = this.position.y + hOffset;

    if (this.hurtShakeTimer > 0) {
      this.hurtShakeTimer -= dt;
      const amt = (this.hurtShakeTimer / 0.28) * 0.18;
      this.bodyRoot.position.x = (Math.random() - 0.5) * amt;
      if (this.hurtShakeTimer <= 0) {
        this.bodyMat.emissive.setHex(0x000000);
        this.bodyRoot.position.x = 0;
      }
    }

    const sizeCadence = 1.25 / Math.pow(this.size.getCurrentScale(), 0.42);
    this.runPhase += dt * runSpeed * 0.92 * sizeCadence;

    if (this.grounded) {
      const s = Math.sin(this.runPhase);
      const c = Math.cos(this.runPhase);
      const wobble = 0.08 + slipFactor * 0.14;
      this.torso.position.y = 0.92 + Math.abs(c) * 0.11;
      this.torso.rotation.x = 0.2 + (this.size.getEffectiveMode() === 'GIANT' ? 0.06 : 0);
      this.torso.rotation.z = s * wobble;
      this.head.rotation.z = -s * 0.1;
      this.head.rotation.x = -0.14 + Math.sin(this.runPhase * 2) * 0.05;

      const stride = 0.95;
      this.leftLeg.rotation.x = s * stride;
      this.rightLeg.rotation.x = -s * stride;
      this.leftArm.rotation.x = -s * 1.05;
      this.rightArm.rotation.x = s * 1.05;
      this.leftArm.rotation.z = -0.12 - Math.abs(s) * 0.1;
      this.rightArm.rotation.z = 0.12 + Math.abs(s) * 0.1;

      if (slipFactor > 0.05) {
        this.bodyRoot.rotation.z = Math.sin(this.runPhase * 0.55) * 0.18 * slipFactor;
      } else {
        this.bodyRoot.rotation.z *= Math.exp(-12 * dt);
      }
    } else {
      const airT = this.runPhase * 0.7;
      this.torso.position.y = 0.94;
      this.torso.rotation.x = THREE.MathUtils.clamp(-this.velocity.y * 0.028, -0.35, 0.35);
      this.torso.rotation.z = Math.sin(airT) * 0.08;
      this.leftArm.rotation.x = -1.75 + Math.sin(airT * 2.2) * 0.38;
      this.rightArm.rotation.x = -1.75 - Math.sin(airT * 2.2) * 0.38;
      this.leftLeg.rotation.x = 0.45 + Math.sin(airT * 2.5) * 0.32;
      this.rightLeg.rotation.x = -0.45 - Math.sin(airT * 2.5) * 0.32;
      this.head.rotation.x = -0.18;
    }

    this.updateFace(dt);
    this.updateShadow(this.upsideDown ? 6.18 : 0);
  }

  private updateFace(dt: number): void {
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      this.blinkAmount = 1;
      this.blinkTimer = 2.0 + Math.random() * 2.8;
    }
    this.blinkAmount = Math.max(0, this.blinkAmount - dt * 9);
    const mode = this.size.getEffectiveMode();

    if (this.faceId === 'ninja') {
      this.leftBrow.rotation.z = -0.34;
      this.rightBrow.rotation.z = 0.34;
      this.leftBrow.position.y = 0.19;
      this.rightBrow.position.y = 0.19;
      this.mouth.scale.set(1.2, 0.48, 0.45);
    } else if (mode === 'GIANT') {
      this.leftBrow.rotation.z = -0.28;
      this.rightBrow.rotation.z = 0.28;
      this.leftBrow.position.y = 0.19;
      this.rightBrow.position.y = 0.19;
      this.mouth.scale.set(1.35, 0.85, 0.45);
    } else if (mode === 'SMALL') {
      this.leftBrow.rotation.z = 0.22;
      this.rightBrow.rotation.z = -0.22;
      this.leftBrow.position.y = 0.23;
      this.rightBrow.position.y = 0.23;
      this.mouth.scale.set(0.82, 0.95, 0.45);
    } else {
      this.leftBrow.rotation.z = 0.05;
      this.rightBrow.rotation.z = -0.05;
      this.leftBrow.position.y = 0.21;
      this.rightBrow.position.y = 0.21;
      this.mouth.scale.set(1.12, 0.56, 0.45);
    }

    const pupilScaleY = Math.max(0.12, 1 - this.blinkAmount * 0.9);
    this.leftPupil.scale.set(1, pupilScaleY, 1);
    this.rightPupil.scale.set(1, pupilScaleY, 1);
  }

  updateShadow(groundY: number): void {
    const heightAbove = Math.abs(this.position.y - groundY);
    const sc = this.size.getCurrentScale();
    const fade = Math.max(0.22, 1 - heightAbove * 0.11);
    this.shadowBlob.position.set(this.position.x, groundY + (this.upsideDown ? -0.04 : 0.04), this.position.z);
    this.shadowBlob.rotation.x = this.upsideDown ? Math.PI / 2 : -Math.PI / 2;
    this.shadowBlob.scale.setScalar(sc * (0.85 + heightAbove * 0.04) * fade);
    (this.shadowBlob.material as THREE.MeshBasicMaterial).opacity = 0.3 * fade;
  }

  getRunPhase(): number {
    return this.runPhase;
  }

  isInRagdoll(): boolean {
    return this.isRagdoll;
  }
}
