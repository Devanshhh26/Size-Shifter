import { CHAOS_EVENTS, type ChaosEventId, type ChaosEventSpec } from '../types/game';

export type ChaosPhase = 'IDLE' | 'WARNING' | 'ACTIVE';

export interface ChaosCallbacks {
  onWarning: (events: ChaosEventSpec[]) => void;
  onStart: (events: ChaosEventSpec[]) => void;
  onEnd: (events: ChaosEventSpec[]) => void;
}

/**
 * Triggers unpredictable world-physics chaos events every 12–18 seconds.
 * At 120s+ (Level 4 / Advanced), unlocks curated fair DOUBLE CHAOS pairs!
 */
export class ChaosEventManager {
  private readonly eventPool: ChaosEventId[] = [
    'low_gravity',
    'high_gravity',
    'bounce_world',
    'slippery_world',
    'lava_rising',
    'giant_world',
    'reverse_gravity',
    'chaos_rotation',
  ];

  // Directly conflicting pairs that shouldn't combine (e.g., opposite gravities
  // or events that cancel each other out). Every other pair out of the 8 events
  // (24 compatible combos total!) can trigger together!
  private readonly incompatiblePairs: Array<[ChaosEventId, ChaosEventId]> = [
    ['low_gravity', 'high_gravity'],
    ['bounce_world', 'reverse_gravity'],
    ['lava_rising', 'reverse_gravity'],
    ['giant_world', 'reverse_gravity'],
  ];

  private readonly doublePairs: Array<[ChaosEventId, ChaosEventId]>;

  private phase: ChaosPhase = 'IDLE';
  private timer = 16;
  private totalDuration = 16;
  private activeEvents: ChaosEventSpec[] = [];
  private recentHistory: ChaosEventId[] = [];
  private eventsSurvived = 0;
  // Level Mode overrides
  private levelMode: 'none' | 'single' | 'double' | null = null;
  private levelFixedEvent: ChaosEventId | null = null;
  private levelInterval = 5;

  constructor() {
    this.doublePairs = [];
    for (let i = 0; i < this.eventPool.length; i++) {
      for (let j = i + 1; j < this.eventPool.length; j++) {
        const a = this.eventPool[i];
        const b = this.eventPool[j];
        if (this.areCompatible(a, b)) {
          this.doublePairs.push([a, b]);
        }
      }
    }
  }

  private areCompatible(a: ChaosEventId, b: ChaosEventId): boolean {
    if (a === b) return false;
    return !this.incompatiblePairs.some(
      ([x, y]) => (x === a && y === b) || (x === b && y === a)
    );
  }

  /**
   * Returns a random compatible pair of Chaos Events (used both during 120s+ runs
   * and by the temporary DevPanel's DOUBLE button).
   */
  pickRandomDoublePair(): [ChaosEventSpec, ChaosEventSpec] {
    const freshPairs = this.doublePairs.filter(
      ([a, b]) => !this.recentHistory.includes(a) && !this.recentHistory.includes(b)
    );
    const pairPool = freshPairs.length > 0 ? freshPairs : this.doublePairs;
    const [idA, idB] = pairPool[Math.floor(Math.random() * pairPool.length)];
    this.recentHistory.push(idA, idB);
    while (this.recentHistory.length > 3) this.recentHistory.shift();
    return [CHAOS_EVENTS[idA], CHAOS_EVENTS[idB]];
  }

  reset(): void {
    this.phase = 'IDLE';
    this.timer = 16;
    this.totalDuration = 16;
    this.activeEvents = [];
    this.recentHistory = [];
    this.eventsSurvived = 0;
    this.levelMode = null;
    this.levelFixedEvent = null;
    this.levelInterval = 5;
  }

  configureForLevel(
    mode: 'none' | 'single' | 'double',
    fixedEvent?: ChaosEventId,
    interval = 5
  ): void {
    this.levelMode = mode;
    this.levelFixedEvent = fixedEvent ?? null;
    this.levelInterval = interval;
    this.phase = 'IDLE';
    this.activeEvents = [];
    this.timer = Math.max(2.5, interval * 0.65);
    this.totalDuration = this.timer;
  }

  private pickNextEvents(runTime: number): ChaosEventSpec[] {
    if (this.levelMode === 'single' && this.levelFixedEvent) {
      return [CHAOS_EVENTS[this.levelFixedEvent]];
    }
    if (this.levelMode === 'double') {
      if (this.levelFixedEvent) {
        const partners = this.eventPool.filter((id) =>
          this.areCompatible(this.levelFixedEvent!, id)
        );
        const partner = partners[Math.floor(Math.random() * partners.length)];
        return [CHAOS_EVENTS[this.levelFixedEvent], CHAOS_EVENTS[partner]];
      }
      return this.pickRandomDoublePair();
    }

    // At 120s+, 55% chance to trigger any compatible Double Chaos pair!
    if (runTime >= 120 && Math.random() < 0.55) {
      return this.pickRandomDoublePair();
    }

    const allowed: ChaosEventId[] =
      runTime < 38
        ? ['low_gravity', 'high_gravity', 'bounce_world', 'slippery_world', 'giant_world']
        : this.eventPool;

    const candidates = allowed.filter((id) => !this.recentHistory.includes(id));
    const pool = candidates.length > 0 ? candidates : allowed;
    const pickedId = pool[Math.floor(Math.random() * pool.length)];

    this.recentHistory.push(pickedId);
    while (this.recentHistory.length > 2) this.recentHistory.shift();
    return [CHAOS_EVENTS[pickedId]];
  }

  update(dt: number, runTime: number, callbacks: ChaosCallbacks): void {
    if (this.levelMode === 'none') return;
    if (!this.levelMode && runTime < 6) return;

    this.timer -= dt;
    if (this.timer > 0) return;

    if (this.phase === 'IDLE') {
      const next = this.pickNextEvents(runTime);
      this.activeEvents = next;
      this.phase = 'WARNING';
      this.totalDuration = next.length > 1 ? 2.6 : 2.2;
      this.timer = this.totalDuration;
      callbacks.onWarning(next);
    } else if (this.phase === 'WARNING' && this.activeEvents.length > 0) {
      this.phase = 'ACTIVE';
      const dur = Math.min(...this.activeEvents.map((e) => e.duration));
      this.totalDuration = dur;
      this.timer = dur;
      callbacks.onStart(this.activeEvents);
    } else if (this.phase === 'ACTIVE' && this.activeEvents.length > 0) {
      const ended = [...this.activeEvents];
      this.eventsSurvived++;
      this.activeEvents = [];
      this.phase = 'IDLE';
      if (this.levelMode) {
        this.totalDuration = this.levelInterval;
        this.timer = this.levelInterval;
      } else {
        const minGap = runTime > 90 ? 11.5 : 12.5;
        const maxGap = runTime > 90 ? 15.5 : 17.5;
        this.totalDuration = minGap + Math.random() * (maxGap - minGap);
        this.timer = this.totalDuration;
      }
      callbacks.onEnd(ended);
    }
  }

  getPhase(): ChaosPhase {
    return this.phase;
  }

  getActiveEvents(): ChaosEventSpec[] {
    return this.activeEvents;
  }

  getRemaining(): number {
    return Math.max(0, this.timer);
  }

  getProgress(): number {
    if (this.totalDuration <= 0) return 0;
    return Math.max(0, Math.min(1, this.timer / this.totalDuration));
  }

  getEventsSurvived(): number {
    return this.eventsSurvived;
  }

  /**
   * Forces a specific event or double-chaos pair immediately (used by temporary DevPanel).
   */
  forceEvents(events: ChaosEventSpec[], callbacks: ChaosCallbacks, duration = 12): void {
    if (this.phase === 'ACTIVE' && this.activeEvents.length > 0) {
      callbacks.onEnd([...this.activeEvents]);
    }
    this.activeEvents = events;
    this.phase = 'ACTIVE';
    this.totalDuration = duration;
    this.timer = duration;
    callbacks.onStart(events);
  }

  forceClear(callbacks: ChaosCallbacks): void {
    if (this.phase === 'ACTIVE' && this.activeEvents.length > 0) {
      callbacks.onEnd([...this.activeEvents]);
    }
    this.activeEvents = [];
    this.phase = 'IDLE';
    this.totalDuration = 15;
    this.timer = 15;
  }
}
