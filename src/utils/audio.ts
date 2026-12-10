import { weddingConfig } from "../data/weddingConfig";

// Plays `weddingConfig.musicFile` (e.g. "/song.mp3" in public/) if set,
// otherwise plays a gentle synthesized Indian classical wedding chime (Raag Bhupali).
class WeddingAudioPlayer {
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private droneOscs: OscillatorNode[] = [];
  private isPlaying = false;
  private step = 0;

  // Raag Bhupali pentatonic frequencies (C4 major pentatonic)
  private melody = [
    261.63, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63,
    293.66, 392.0, 440.0, 523.25, 587.33, 523.25, 440.0, 392.0,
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
        // Fallback to built-in instrumental if custom file fails or is missing
      }
    }

    return this.playSynth();
  }

  private async playSynth(): Promise<boolean> {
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
      master.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 2.0);
      master.connect(ctx.destination);
      this.masterGain = master;

      const droneFreqs = [130.81, 196.0, 261.63];
      this.droneOscs = droneFreqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.value = freq;
        filter.type = "lowpass";
        filter.frequency.value = 500;
        gain.gain.value = idx === 0 ? 0.14 : 0.08;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        osc.start();
        return osc;
      });

      this.isPlaying = true;
      this.triggerNote();
      this.intervalId = window.setInterval(() => {
        if (this.isPlaying) this.triggerNote();
      }, 1350);

      return true;
    } catch {
      return false;
    }
  }

  private triggerNote() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const freq = this.melody[this.step % this.melody.length];
    this.step++;

    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harm.type = "triangle";
    harm.frequency.setValueAtTime(freq * 2, now);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.08, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.18, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0005, now + 2.4);

    osc.connect(env);
    harm.connect(harmGain);
    harmGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    harm.start(now);
    osc.stop(now + 2.5);
    harm.stop(now + 2.5);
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

export const weddingAudio = new WeddingAudioPlayer();
