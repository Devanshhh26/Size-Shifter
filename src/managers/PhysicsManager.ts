import { BASE_GRAVITY, type ChaosEventSpec } from '../types/game';

export interface ActivePhysicsModifiers {
  gravityMult: number;
  bounceMult: number;
  frictionMult: number;
  lavaActive: boolean;
  worldScale: number;
  reverseGravity: boolean;
  rotationAmplitude: number;
}

export class PhysicsManager {
  private modifiers: ActivePhysicsModifiers = {
    gravityMult: 1.0,
    bounceMult: 1.0,
    frictionMult: 1.0,
    lavaActive: false,
    worldScale: 1.0,
    reverseGravity: false,
    rotationAmplitude: 0,
  };

  reset(): void {
    this.modifiers.gravityMult = 1.0;
    this.modifiers.bounceMult = 1.0;
    this.modifiers.frictionMult = 1.0;
    this.modifiers.lavaActive = false;
    this.modifiers.worldScale = 1.0;
    this.modifiers.reverseGravity = false;
    this.modifiers.rotationAmplitude = 0;
  }

  /**
   * Combines 1 or more active Chaos Events cleanly so Double Chaos pairs
   * blend naturally without extreme unplayable spikes.
   */
  applyChaosEvents(events: readonly ChaosEventSpec[]): void {
    this.reset();
    if (events.length === 0) return;

    for (const ev of events) {
      this.modifiers.gravityMult *= ev.gravityMult;
      this.modifiers.bounceMult *= ev.bounceMult;
      this.modifiers.frictionMult *= ev.frictionMult;
      this.modifiers.lavaActive = this.modifiers.lavaActive || ev.lavaActive;
      this.modifiers.worldScale = Math.max(this.modifiers.worldScale, ev.worldScale);
      this.modifiers.reverseGravity = this.modifiers.reverseGravity || ev.reverseGravity;
      this.modifiers.rotationAmplitude = Math.max(this.modifiers.rotationAmplitude, ev.rotationAmplitude);
    }

    // Safety clamps for fair combined physics
    this.modifiers.gravityMult = Math.max(0.5, Math.min(1.65, this.modifiers.gravityMult));
    this.modifiers.bounceMult = Math.max(0.68, Math.min(2.15, this.modifiers.bounceMult));
    this.modifiers.frictionMult = Math.max(0.22, Math.min(1.25, this.modifiers.frictionMult));
  }

  getModifiers(): Readonly<ActivePhysicsModifiers> {
    return this.modifiers;
  }

  getEffectiveGravity(playerWeight: number): number {
    const weightFactor = 0.88 + Math.min(playerWeight, 2.6) * 0.085;
    return BASE_GRAVITY * this.modifiers.gravityMult * weightFactor;
  }

  getJumpVelocity(baseJumpVel: number, isLaunchPad = false): number {
    const g = this.modifiers.gravityMult;
    if (isLaunchPad) {
      const gravHelp = g > 1.2 ? 1.08 : g < 0.7 ? 0.9 : 1.0;
      return baseJumpVel * gravHelp * Math.min(1.35, 0.78 + this.modifiers.bounceMult * 0.22);
    }
    return baseJumpVel;
  }

  getLandingBounceVelocity(impactSpeed: number, sizeBounceMult: number): number {
    if (this.modifiers.bounceMult <= 1.08) return 0;
    const raw = Math.min(19.5, Math.max(7.2, Math.abs(impactSpeed) * 0.78));
    return raw * (this.modifiers.bounceMult * 0.56) * sizeBounceMult;
  }

  getSlipFactor(isGiant: boolean): number {
    if (this.modifiers.frictionMult >= 0.8) return 0;
    return (1 - this.modifiers.frictionMult) * (isGiant ? 1.45 : 0.72);
  }
}
