/**
 * Isolated integration boundary for YouTube Playables SDK (`ytgame`).
 *
 * Right now this runs safely as a no-op in standard browsers and local Vite builds.
 * When packaging for YouTube Playables later, load the official Playables SDK script
 * in index.html and wire the callbacks below to `window.ytgame`.
 */
export interface PlayablesCallbacks {
  onPause?: () => void;
  onResume?: () => void;
  onAudioEnabledChange?: (enabled: boolean) => void;
}

export class PlayablesBridge {
  private initialized = false;

  init(callbacks: PlayablesCallbacks = {}): void {
    if (this.initialized) return;
    this.initialized = true;

    // Documented hook point for YouTube Playables lifecycle listeners:
    // if (typeof window !== 'undefined' && (window as any).ytgame?.system) { ... }
    void callbacks;
  }

  firstFrameReady(): void {
    // ytgame.game.firstFrameReady()
  }

  gameReady(): void {
    // ytgame.game.gameReady()
  }

  sendScore(score: number): void {
    // ytgame.engagement.sendScore({ value: Math.floor(score) })
    void score;
  }
}
