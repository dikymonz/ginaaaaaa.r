// Pemutar lagu utama (MP3 Bruno Major) dengan pembacaan durasi & sisa waktu lagu
// serta fallback melodi piano/synth lembut jika file MP3 belum tersedia

class RomanticAudioController {
  constructor() {
    this.audio = null;
    this.audioCtx = null;
    this.isPlayingSynth = false;
    this.synthTimer = null;
    this.synthStartTime = null;
    this.fallbackDuration = 235;
    this.mode = 'idle'; // 'mp3' | 'synth' | 'idle'
  }

  async playSong(src, fallbackDurationSeconds = 235, onFallbackUsed) {
    this.fallbackDuration = fallbackDurationSeconds;

    try {
      if (!this.audio) {
        this.audio = new Audio(src);
        this.audio.loop = false;
        this.audio.volume = 0.3; // Volume 30%
      }

      await this.audio.play();
      this.mode = 'mp3';
      return { mode: 'mp3' };
    } catch (err) {
      this.mode = 'synth';
      if (onFallbackUsed) onFallbackUsed();
      this.playRomanticSynth();
      return { mode: 'synth' };
    }
  }

  // Mengembalikan { currentTime, duration, remaining, ready }
  getProgress() {
    if (this.mode === 'mp3' && this.audio) {
      const duration = this.audio.duration;
      const currentTime = this.audio.currentTime;
      if (Number.isFinite(duration) && duration > 0) {
        return {
          ready: true,
          currentTime,
          duration,
          remaining: Math.max(0, duration - currentTime),
        };
      }
      return { ready: false, currentTime, duration: 0, remaining: Infinity };
    }

    if (this.mode === 'synth' && this.synthStartTime) {
      const elapsed = (Date.now() - this.synthStartTime) / 1000;
      const duration = this.fallbackDuration;
      return {
        ready: true,
        currentTime: Math.min(elapsed, duration),
        duration,
        remaining: Math.max(0, duration - elapsed),
      };
    }

    return { ready: false, currentTime: 0, duration: 0, remaining: Infinity };
  }

  playRomanticSynth() {
    if (this.isPlayingSynth) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    this.audioCtx = new AudioContext();
    this.isPlayingSynth = true;
    this.synthStartTime = Date.now();

    const chords = [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [164.81, 196.00, 246.94, 293.66], // Em7
      [146.83, 174.61, 220.00, 261.63], // Dm7
      [130.81, 164.81, 196.00, 246.94], // Cmaj7
    ];

    let step = 0;

    const triggerChord = () => {
      if (!this.isPlayingSynth || !this.audioCtx) return;
      const now = this.audioCtx.currentTime;
      const freqs = chords[step % chords.length];

      freqs.forEach((freq, idx) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.16);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.015, now + idx * 0.16 + 0.4); // 30% dari 0.05
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(now + idx * 0.16);
        osc.stop(now + 3.2);
      });

      step += 1;
    };

    triggerChord();
    this.synthTimer = setInterval(triggerChord, 2900);
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    this.isPlayingSynth = false;
    this.mode = 'idle';
    if (this.synthTimer) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
  }
}

export const romanticPlayer = new RomanticAudioController();