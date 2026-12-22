const AUDIO_SRC = '/media/audio/romantic-piano.mp3';
const TARGET_VOLUME = 0.52;

class AmbientSoundscape {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private playing = false;

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = new Audio(AUDIO_SRC);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      this.audio = el;
    }
    return this.audio;
  }

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  start(): boolean {
    if (this.playing) return true;
    try {
      const el = this.ensureAudio();
      this.clearFade();
      el.volume = 0.08;
      void el.play().catch(() => {
        this.playing = false;
      });
      this.playing = true;

      // Gentle fade-in from first note (no leading silence)
      const stepMs = 40;
      const steps = 18;
      let count = 0;
      this.fadeTimer = window.setInterval(() => {
        count += 1;
        const t = Math.min(count / steps, 1);
        el.volume = 0.08 + (TARGET_VOLUME - 0.08) * t;
        if (t >= 1) {
          this.clearFade();
        }
      }, stepMs);

      return true;
    } catch {
      return false;
    }
  }

  stop(): void {
    this.playing = false;
    const el = this.audio;
    if (!el) return;
    this.clearFade();

    const startVol = el.volume;
    const stepMs = 30;
    const steps = 10;
    let count = 0;
    this.fadeTimer = window.setInterval(() => {
      count += 1;
      const t = Math.min(count / steps, 1);
      el.volume = startVol * (1 - t);
      if (t >= 1) {
        this.clearFade();
        el.pause();
      }
    }, stepMs);
  }

  dispose(): void {
    this.clearFade();
    this.playing = false;
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
  }
}

export const ambientAudio = new AmbientSoundscape();
