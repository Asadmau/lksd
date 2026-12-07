/**
 * Efek Suara Sintetis menggunakan Web Audio API (tanpa file audio eksternal).
 * Aman digunakan di browser modern dan mendukung mode Bisu (Mute).
 */

class SoundManager {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.14,
    startTimeOffset: number = 0,
    endFreq?: number
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startTimeOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Suara dadu dikocok (ketukan kayu cepat) */
  public playDiceRoll(): void {
    const freqs = [280, 360, 310, 420, 340, 460];
    freqs.forEach((f, idx) => {
      this.playTone(f, 0.055, 'triangle', 0.12, idx * 0.075);
    });
  }

  /** Suara langkah pion satu kotak demi satu kotak */
  public playStep(stepIndex: number = 0): void {
    const baseFreq = 420 + (stepIndex % 6) * 35;
    this.playTone(baseFreq, 0.09, 'sine', 0.15, 0, baseFreq * 1.25);
  }

  /** Suara jawaban kuis benar / tantangan berhasil */
  public playCorrect(): void {
    this.playTone(523.25, 0.12, 'triangle', 0.16, 0);      // C5
    this.playTone(659.25, 0.12, 'triangle', 0.16, 0.09);   // E5
    this.playTone(783.99, 0.14, 'triangle', 0.18, 0.18);   // G5
    this.playTone(1046.5, 0.28, 'sine', 0.2, 0.28);        // C6
  }

  /** Suara jawaban salah (lembut, tidak menyentak) */
  public playWrong(): void {
    this.playTone(320, 0.16, 'triangle', 0.14, 0, 260);
    this.playTone(250, 0.25, 'triangle', 0.14, 0.15, 190);
  }

  /** Suara naik tangga / bonus */
  public playBonus(): void {
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.12, 'sine', 0.15, idx * 0.07);
    });
  }

  /** Suara turun ular / zona hati-hati */
  public playTrap(): void {
    this.playTone(580, 0.22, 'sawtooth', 0.07, 0, 290);
    this.playTone(340, 0.28, 'triangle', 0.12, 0.18, 170);
  }

  /** Detik timer tantangan 15 detik */
  public playTick(urgent: boolean = false): void {
    this.playTone(urgent ? 880 : 620, 0.05, 'sine', urgent ? 0.11 : 0.06, 0);
  }

  /** Fanfare kemenangan saat mencapai FINISH */
  public playWin(): void {
    const melody = [
      { f: 523.25, d: 0.12, t: 0 },
      { f: 659.25, d: 0.12, t: 0.11 },
      { f: 783.99, d: 0.12, t: 0.22 },
      { f: 1046.5, d: 0.22, t: 0.34 },
      { f: 783.99, d: 0.12, t: 0.56 },
      { f: 1046.5, d: 0.45, t: 0.68 },
    ];
    melody.forEach((m) => {
      this.playTone(m.f, m.d, 'triangle', 0.18, m.t);
    });
  }
}

export const soundManager = new SoundManager();
