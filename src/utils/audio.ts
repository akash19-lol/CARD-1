import { weddingConfig } from "../data/weddingConfig";

// Plays `weddingConfig.musicFile` (e.g. "/song.mp3" in public/) if set,
// otherwise plays a soulful Sufi / Maqam Hijaz Oud & Nay ambient Muslim wedding melody.
class MuslimWeddingAudioPlayer {
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private droneOscs: OscillatorNode[] = [];
  private isPlaying = false;
  private step = 0;

  // Maqam Hijaz on D4 (D4, Eb4, F#4, G4, A4, Bb4, C5, D5) — classic Arabic/Sufi wedding scale
  private melody = [
    293.66, 311.13, 369.99, 392.0, 440.0, 392.0, 369.99, 311.13,
    293.66, 369.99, 440.0, 466.16, 440.0, 392.0, 369.99, 293.66,
  ];

  private fadeInElement(el: HTMLAudioElement) {
    const start = performance.now();
    el.volume = 0;
    const stepFade = (now: number) => {
      if (el.paused) return;
      const t = Math.min(1, Math.max(0, (now - start) / 2000));
      el.volume = 0.65 * t;
      if (t < 1) requestAnimationFrame(stepFade);
    };
    requestAnimationFrame(stepFade);
  }

  async play(): Promise<boolean> {
    if (this.isPlaying) return true;

    const file = weddingConfig.musicFile.trim();
    if (file) {
      try {
        if (!this.audioEl || this.audioEl.getAttribute("data-src") !== file) {
          this.audioEl = new Audio(file);
          this.audioEl.setAttribute("data-src", file);
          this.audioEl.loop = true;
          this.audioEl.preload = "auto";
        }
        await this.audioEl.play();
        this.fadeInElement(this.audioEl);
        this.isPlaying = true;
        return true;
      } catch {
        // Fallback to built-in Maqam Hijaz instrumental if custom file fails or is missing
      }
    }

    return this.playSufiHijazSynth();
  }

  private async playSufiHijazSynth(): Promise<boolean> {
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }

      const ctx = this.ctx;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.24, ctx.currentTime + 2.0);
      master.connect(ctx.destination);
      this.masterGain = master;

      // Warm Sufi drone (D3 = 146.83 Hz, A3 = 220.00 Hz)
      const droneFreqs = [146.83, 220.0];
      this.droneOscs = droneFreqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.value = freq;
        filter.type = "lowpass";
        filter.frequency.value = 420;
        gain.gain.value = idx === 0 ? 0.14 : 0.08;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        osc.start();
        return osc;
      });

      this.isPlaying = true;
      this.triggerOudNote();
      this.intervalId = window.setInterval(() => {
        if (this.isPlaying) this.triggerOudNote();
      }, 1150);

      return true;
    } catch {
      return false;
    }
  }

  private triggerOudNote() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const freq = this.melody[this.step % this.melody.length];
    const isPhraseEnd = this.step % 4 === 3;
    this.step++;

    // Plucked Oud-like warm body + soft octave shimmer
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    sub.type = "sine";
    sub.frequency.setValueAtTime(freq * 0.5, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(480, now + 1.8);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.35, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.22, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0006, now + (isPhraseEnd ? 2.6 : 1.7));

    osc.connect(filter);
    sub.connect(subGain);
    subGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    sub.start(now);
    osc.stop(now + 2.7);
    sub.stop(now + 2.7);

    // Subtle soft Duff frame-drum pulse on beat 1 & 3
    if (this.step % 2 === 1) {
      const drumOsc = ctx.createOscillator();
      const drumEnv = ctx.createGain();
      drumOsc.type = "sine";
      drumOsc.frequency.setValueAtTime(98, now);
      drumOsc.frequency.exponentialRampToValueAtTime(52, now + 0.18);
      drumEnv.gain.setValueAtTime(0.001, now);
      drumEnv.gain.linearRampToValueAtTime(0.11, now + 0.015);
      drumEnv.gain.exponentialRampToValueAtTime(0.0005, now + 0.25);
      drumOsc.connect(drumEnv);
      drumEnv.connect(this.masterGain);
      drumOsc.start(now);
      drumOsc.stop(now + 0.26);
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.audioEl && !this.audioEl.paused) {
      this.audioEl.pause();
    }
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }
    const oscs = this.droneOscs;
    this.droneOscs = [];
    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // ignore
        }
      });
    }, 450);
  }
}

export const weddingAudio = new MuslimWeddingAudioPlayer();
