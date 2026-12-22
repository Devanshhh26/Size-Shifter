export class AudioManager {
  private ctx: AudioContext | null = null;
  private sfxMuted: boolean;
  private musicMuted: boolean;
  private musicTimer: number | null = null;
  private musicStep = 0;
  private musicPlaying = false;
  private lastFootstepTime = 0;

  // Playful major pentatonic bass & lead loop (C major / playful party feel)
  private readonly melody = [
    523.25, 0, 659.25, 783.99, 659.25, 0, 587.33, 523.25,
    440.0, 0, 523.25, 659.25, 587.33, 0, 783.99, 0,
    523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 0,
    523.25, 0, 392.0, 440.0, 523.25, 0, 0, 0,
  ];
  private readonly bass = [
    130.81, 0, 196.0, 0, 146.83, 0, 196.0, 0,
    110.0, 0, 164.81, 0, 146.83, 0, 196.0, 0,
    130.81, 0, 196.0, 0, 174.61, 0, 196.0, 0,
    130.81, 0, 196.0, 0, 130.81, 0, 196.0, 0,
  ];

  constructor(sfxMuted = false, musicMuted = false) {
    this.sfxMuted = sfxMuted;
    this.musicMuted = musicMuted;
  }

  unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
  }

  setSfxMuted(muted: boolean): void {
    this.sfxMuted = muted;
  }

  setMusicMuted(muted: boolean): void {
    this.musicMuted = muted;
    if (muted) {
      this.stopMusicLoop();
    } else if (this.musicPlaying) {
      this.startMusicLoop();
    }
  }

  isSfxMuted(): boolean {
    return this.sfxMuted;
  }

  isMusicMuted(): boolean {
    return this.musicMuted;
  }

  startMusic(): void {
    this.musicPlaying = true;
    if (!this.musicMuted) {
      this.startMusicLoop();
    }
  }

  stopMusic(): void {
    this.musicPlaying = false;
    this.stopMusicLoop();
  }

  private startMusicLoop(): void {
    if (this.musicTimer !== null) return;
    this.musicTimer = window.setInterval(() => {
      if (this.musicMuted || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const idx = this.musicStep % this.melody.length;
      const m = this.melody[idx];
      const b = this.bass[idx];

      if (m > 0) {
        this.playTone(m, 'triangle', 0.11, 0.045, now, m * 1.01);
      }
      if (b > 0) {
        this.playTone(b, 'sine', 0.16, 0.06, now, b * 0.99);
      }
      if (idx % 4 === 2) {
        this.playNoise(0.03, 0.014, 3800);
      }
      this.musicStep++;
    }, 155);
  }

  private stopMusicLoop(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    duration: number,
    volume: number,
    startTime?: number,
    endFreq?: number
  ): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = startTime ?? this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playNoise(duration: number, volume: number, filterFreq = 1200): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    filter.Q.value = 1.2;

    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    source.start(now);
  }

  playClick(): void {
    if (this.sfxMuted) return;
    this.unlock();
    this.playTone(540, 'triangle', 0.08, 0.14, undefined, 760);
  }

  playShrink(): void {
    if (this.sfxMuted) return;
    this.unlock();
    this.playTone(680, 'sine', 0.16, 0.16, undefined, 250);
    this.playTone(1020, 'triangle', 0.09, 0.07, undefined, 420);
  }

  playGrow(): void {
    if (this.sfxMuted) return;
    this.unlock();
    this.playTone(190, 'sawtooth', 0.2, 0.09, undefined, 540);
    this.playTone(260, 'sine', 0.22, 0.15, undefined, 620);
  }

  playCoin(combo = 1): void {
    if (this.sfxMuted) return;
    this.unlock();
    const boost = Math.min(1.5, 1 + (combo - 1) * 0.05);
    const now = this.ctx?.currentTime ?? 0;
    this.playTone(880 * boost, 'sine', 0.09, 0.13, now, 1180 * boost);
    this.playTone(1320 * boost, 'triangle', 0.14, 0.11, now + 0.05, 1560 * boost);
  }

  playFootstep(scale: number, isGiantWorld = false): void {
    if (this.sfxMuted || !this.ctx || this.ctx.state !== 'running') return;
    const nowMs = performance.now();
    const minInterval = scale < 0.7 ? (isGiantWorld ? 115 : 130) : scale > 1.2 ? 250 : 185;
    if (nowMs - this.lastFootstepTime < minInterval) return;
    this.lastFootstepTime = nowMs;
    const baseFreq =
      scale < 0.7
        ? isGiantWorld
          ? 390
          : 290
        : scale > 1.2
        ? isGiantWorld
          ? 68
          : 95
        : 165;
    const vol = scale > 1.2 ? (isGiantWorld ? 0.17 : 0.11) : 0.05;
    this.playTone(baseFreq, 'sine', scale > 1.2 && isGiantWorld ? 0.11 : 0.06, vol, undefined, baseFreq * 0.5);
  }

  playJump(scale: number): void {
    if (this.sfxMuted) return;
    this.unlock();
    const base = scale < 0.7 ? 360 : scale > 1.2 ? 170 : 250;
    this.playTone(base, 'sine', 0.2, 0.14, undefined, base * 2.2);
  }

  playBounce(intensity = 1): void {
    if (this.sfxMuted) return;
    this.unlock();
    const top = 560 + intensity * 160;
    this.playTone(190, 'sine', 0.26, 0.18, undefined, top);
    this.playTone(280, 'triangle', 0.18, 0.09, undefined, top * 1.15);
  }

  playLand(scale: number): void {
    if (this.sfxMuted) return;
    const freq = scale < 0.7 ? 210 : scale > 1.2 ? 78 : 125;
    this.playTone(freq, 'triangle', 0.1, scale > 1.2 ? 0.16 : 0.08, undefined, 48);
    if (scale > 1.2) {
      this.playNoise(0.11, 0.08, 420);
    }
  }

  playSmash(): void {
    if (this.sfxMuted) return;
    this.unlock();
    this.playNoise(0.28, 0.24, 650);
    this.playTone(140, 'sawtooth', 0.22, 0.18, undefined, 48);
    this.playTone(320, 'square', 0.1, 0.08, undefined, 90);
  }

  playPush(): void {
    if (this.sfxMuted) return;
    this.unlock();
    this.playNoise(0.22, 0.13, 360);
    this.playTone(120, 'triangle', 0.18, 0.14, undefined, 82);
  }

  playBump(): void {
    if (this.sfxMuted) return;
    this.unlock();
    this.playTone(180, 'square', 0.09, 0.08, undefined, 110);
  }

  playCrack(): void {
    if (this.sfxMuted) return;
    this.playNoise(0.1, 0.09, 1800);
    this.playTone(210, 'triangle', 0.08, 0.08, undefined, 100);
  }

  playChaosWarning(): void {
    if (this.sfxMuted) return;
    this.unlock();
    const now = this.ctx?.currentTime ?? 0;
    this.playTone(520, 'square', 0.1, 0.07, now, 620);
    this.playTone(520, 'square', 0.1, 0.07, now + 0.18, 660);
  }

  playChaosStart(): void {
    if (this.sfxMuted) return;
    this.unlock();
    const now = this.ctx?.currentTime ?? 0;
    this.playTone(320, 'sawtooth', 0.22, 0.09, now, 780);
    this.playTone(480, 'triangle', 0.28, 0.11, now + 0.08, 980);
  }

  playPurchase(): void {
    if (this.sfxMuted) return;
    this.unlock();
    const now = this.ctx?.currentTime ?? 0;
    this.playTone(523.25, 'triangle', 0.09, 0.14, now, 659.25);
    this.playTone(659.25, 'triangle', 0.1, 0.14, now + 0.08, 783.99);
    this.playTone(1046.5, 'sine', 0.2, 0.16, now + 0.16, 1174.6);
  }

  playFlip(): void {
    if (this.sfxMuted) return;
    this.unlock();
    const now = this.ctx?.currentTime ?? 0;
    this.playTone(260, 'sine', 0.28, 0.14, now, 780);
    this.playTone(620, 'triangle', 0.24, 0.09, now + 0.06, 220);
  }

  playGameOver(): void {
    if (this.sfxMuted) return;
    this.unlock();
    const now = this.ctx?.currentTime ?? 0;
    this.playTone(440, 'triangle', 0.18, 0.16, now, 320);
    this.playTone(320, 'triangle', 0.2, 0.15, now + 0.14, 210);
    this.playTone(200, 'sawtooth', 0.38, 0.12, now + 0.28, 95);
    this.playNoise(0.2, 0.12, 500);
  }
}
