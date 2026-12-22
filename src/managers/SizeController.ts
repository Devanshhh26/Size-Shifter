import { SIZE_SPECS, type SizeMode, type SizeSpec } from '../types/game';

/**
 * Handles smooth spring-damped resizing, squash-and-stretch impulses,
 * actual collision dimensions, and anti-stuck ceiling clearance clamping.
 */
export class SizeController {
  private targetMode: SizeMode = 'NORMAL';
  private currentScale = 1.0;
  private scaleVelocity = 0;
  private squash = 0; // positive = squash wide/short, negative = stretch tall/thin
  private squashVelocity = 0;
  private heavySquash = 0; // sustained cute plump squash during High Gravity when Giant
  private heavySquashTarget = 0;
  private ceilingBlockedFeedbackCooldown = 0;

  reset(): void {
    this.targetMode = 'NORMAL';
    this.currentScale = 1.0;
    this.scaleVelocity = 0;
    this.squash = 0;
    this.squashVelocity = 0;
    this.heavySquash = 0;
    this.heavySquashTarget = 0;
    this.ceilingBlockedFeedbackCooldown = 0;
  }

  setHeavySquash(amount: number): void {
    this.heavySquashTarget = amount;
  }

  setTargetSize(mode: SizeMode): boolean {
    if (this.targetMode === mode) return false;
    const prevScale = this.currentScale;
    this.targetMode = mode;
    const nextScale = SIZE_SPECS[mode].scale;
    // Playful exaggerated rubber impulse on size shift
    if (nextScale > prevScale) {
      this.squashVelocity += 6.2; // briefly plump wide before springing tall
    } else {
      this.squashVelocity -= 7.0; // zippy vertical stretch as it pops tiny
    }
    return true;
  }

  addSquashImpulse(amount: number): void {
    this.squashVelocity += amount;
  }

  /**
   * Updates scale smoothly. If a ceiling restricts upward expansion,
   * the player stays fairly compressed beneath it until clearing the overhang,
   * preventing getting stuck inside geometry.
   */
  update(dt: number, maxAllowedHeight: number | null, onCeilingBump?: () => void): void {
    if (this.ceilingBlockedFeedbackCooldown > 0) {
      this.ceilingBlockedFeedbackCooldown -= dt;
    }

    const baseHeight = SIZE_SPECS.NORMAL.height;
    let desiredScale = SIZE_SPECS[this.targetMode].scale;

    if (maxAllowedHeight !== null) {
      const maxScale = Math.max(0.42, (maxAllowedHeight - 0.08) / baseHeight);
      if (desiredScale > maxScale) {
        desiredScale = maxScale;
        if (this.ceilingBlockedFeedbackCooldown <= 0 && this.targetMode !== 'SMALL') {
          this.squash = 0.28;
          this.ceilingBlockedFeedbackCooldown = 0.38;
          onCeilingBump?.();
        }
      }
    }

    // Critically underdamped bouncy spring toward desired scale
    const stiffness = 175;
    const damping = 16.5;
    const force = (desiredScale - this.currentScale) * stiffness;
    this.scaleVelocity += force * dt;
    this.scaleVelocity *= Math.exp(-damping * dt);
    this.currentScale = Math.max(0.4, Math.min(1.68, this.currentScale + this.scaleVelocity * dt));

    // Squash & stretch secondary spring + sustained heavy-gravity squash
    const sqForce = -this.squash * 145;
    this.squashVelocity += sqForce * dt;
    this.squashVelocity *= Math.exp(-12.5 * dt);
    this.squash = Math.max(-0.34, Math.min(0.42, this.squash + this.squashVelocity * dt));
    this.heavySquash += (this.heavySquashTarget - this.heavySquash) * (1 - Math.exp(-7.5 * dt));
  }

  getTargetMode(): SizeMode {
    return this.targetMode;
  }

  getCurrentScale(): number {
    return this.currentScale;
  }

  /**
   * Actual gameplay size state inferred from physical scale.
   * Ensures smash/tunnel/weight rules follow real current size cleanly!
   */
  getEffectiveMode(): SizeMode {
    if (this.currentScale <= 0.72) return 'SMALL';
    if (this.currentScale >= 1.22) return 'GIANT';
    return 'NORMAL';
  }

  /** Smooth interpolated physics spec matching actual visual/collision size. */
  getCollisionHeight(): number {
    const squashFactor = 1 - this.squash * 0.45;
    return Math.max(0.75, SIZE_SPECS.NORMAL.height * this.currentScale * Math.min(1.15, Math.max(0.78, squashFactor)));
  }

  getCollisionRadius(): number {
    return SIZE_SPECS.NORMAL.radius * this.currentScale;
  }

  getWeight(): number {
    // Non-linear weight: small is super light, giant is heavy & impactful
    return Math.pow(this.currentScale, 2.2);
  }

  getJumpVelocity(): number {
    const s = this.currentScale;
    if (s <= 1.0) {
      const t = (s - 0.5) / 0.5;
      return SIZE_SPECS.SMALL.jumpVelocity + (SIZE_SPECS.NORMAL.jumpVelocity - SIZE_SPECS.SMALL.jumpVelocity) * Math.max(0, t);
    }
    const t = (s - 1.0) / 0.5;
    return SIZE_SPECS.NORMAL.jumpVelocity + (SIZE_SPECS.GIANT.jumpVelocity - SIZE_SPECS.NORMAL.jumpVelocity) * Math.min(1.15, t);
  }

  getLaunchSpeedMult(): number {
    const s = this.currentScale;
    if (s <= 1.0) {
      const t = (s - 0.5) / 0.5;
      return SIZE_SPECS.SMALL.launchSpeedMult + (SIZE_SPECS.NORMAL.launchSpeedMult - SIZE_SPECS.SMALL.launchSpeedMult) * Math.max(0, t);
    }
    const t = (s - 1.0) / 0.5;
    return SIZE_SPECS.NORMAL.launchSpeedMult + (SIZE_SPECS.GIANT.launchSpeedMult - SIZE_SPECS.NORMAL.launchSpeedMult) * Math.min(1.15, t);
  }

  getBounceMult(): number {
    const s = this.currentScale;
    return 0.72 + s * 0.4;
  }

  getTargetSpec(): SizeSpec {
    return SIZE_SPECS[this.targetMode];
  }

  /**
   * Returns visual XYZ scale vector preserving soft clay volume during squash & stretch.
   */
  getVisualScale(): { x: number; y: number; z: number } {
    const base = this.currentScale;
    const sy = Math.max(0.56, 1 - (this.squash + this.heavySquash));
    const sxz = 1 / Math.sqrt(sy);
    return {
      x: base * sxz,
      y: base * sy,
      z: base * sxz,
    };
  }

  isSmallEnoughForTunnel(): boolean {
    // Fair forgiveness if player just hit SHRINK moments before tunnel entrance
    return this.currentScale <= 0.74 || (this.targetMode === 'SMALL' && this.currentScale <= 0.92);
  }

  isGiantEnoughToSmash(): boolean {
    // Fair forgiveness if player just hit GROW moments before giant wall
    return this.currentScale >= 1.24 || (this.targetMode === 'GIANT' && this.currentScale >= 1.08);
  }
}
