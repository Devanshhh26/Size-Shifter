/**
 * Isolated integration boundary for YouTube Playables SDK (`ytgame`).
 *
 * Works safely as a no-op / clean fallback in standard browsers and local Vite builds.
 * When packaging for YouTube Playables, load the official Playables SDK script
 * in index.html so `window.ytgame` is available at runtime.
 */
export interface PlayablesCallbacks {
  onPause?: () => void;
  onResume?: () => void;
  onAudioEnabledChange?: (enabled: boolean) => void;
}

export type RewardedAdResult = 'earned' | 'dismissed' | 'unavailable';

interface YTGameWindow {
  ytgame?: {
    ads?: {
      requestRewardedAd?: (rewardId: string) => Promise<boolean>;
    };
    game?: {
      firstFrameReady?: () => void;
      gameReady?: () => void;
    };
    engagement?: {
      sendScore?: (args: { value: number }) => void;
    };
    system?: {
      onPause?: (cb: () => void) => void;
      onResume?: (cb: () => void) => void;
      onAudioEnabledChange?: (cb: (enabled: boolean) => void) => void;
    };
  };
}

export class PlayablesBridge {
  private initialized = false;

  private getYTGame(): YTGameWindow['ytgame'] {
    if (typeof window === 'undefined') return undefined;
    return (window as unknown as YTGameWindow).ytgame;
  }

  init(callbacks: PlayablesCallbacks = {}): void {
    if (this.initialized) return;
    this.initialized = true;

    const yt = this.getYTGame();
    if (yt?.system) {
      if (callbacks.onPause) yt.system.onPause?.(callbacks.onPause);
      if (callbacks.onResume) yt.system.onResume?.(callbacks.onResume);
      if (callbacks.onAudioEnabledChange) {
        yt.system.onAudioEnabledChange?.(callbacks.onAudioEnabledChange);
      }
    }
  }

  firstFrameReady(): void {
    this.getYTGame()?.game?.firstFrameReady?.();
  }

  gameReady(): void {
    this.getYTGame()?.game?.gameReady?.();
  }

  sendScore(score: number): void {
    this.getYTGame()?.engagement?.sendScore?.({ value: Math.floor(score) });
  }

  hasRewardedAds(): boolean {
    return typeof this.getYTGame()?.ads?.requestRewardedAd === 'function';
  }

  /**
   * Requests a YouTube Playables rewarded ad for an opt-in reward (e.g., revive).
   * Always returns cleanly without throwing so the game never locks up.
   */
  async requestRewardedAd(rewardId: string): Promise<RewardedAdResult> {
    const request = this.getYTGame()?.ads?.requestRewardedAd;
    if (typeof request !== 'function') {
      return 'unavailable';
    }
    try {
      const earned = await request(rewardId);
      return earned ? 'earned' : 'dismissed';
    } catch {
      return 'unavailable';
    }
  }
}
