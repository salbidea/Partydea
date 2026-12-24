/**
 * Partydea Web Audio Synthesizer
 * Zero external audio files needed — crisp UI focus ticks, rich confirm chimes,
 * game SFX, and subtle toggleable ambient lobby music.
 */
(function () {
  class PartyAudio {
    constructor() {
      this.ctx = null;
      this.masterVol = 0.8;
      this.sfxVol = 0.85;
      this.musicVol = 0.35;
      this.musicEnabled = true;
      this.musicTimer = null;
      this.musicStep = 0;
      this.unlocked = false;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      this.unlocked = true;
      return this.ctx;
    }

    setVolumes({ master, sfx, music, musicEnabled }) {
      if (typeof master === "number") this.masterVol = Math.max(0, Math.min(1, master));
      if (typeof sfx === "number") this.sfxVol = Math.max(0, Math.min(1, sfx));
      if (typeof music === "number") this.musicVol = Math.max(0, Math.min(1, music));
      if (typeof musicEnabled === "boolean") this.musicEnabled = musicEnabled;
      if (!this.musicEnabled || this.musicVol <= 0.01 || this.masterVol <= 0.01) {
        this.stopMusic();
      } else if (this.unlocked && !this.musicTimer) {
        this.startMusic();
      }
    }

    _sfxGain() {
      return this.masterVol * this.sfxVol;
    }

    _tone(freq, dur, type = "sine", vol = 0.2, delay = 0, freqEnd = null) {
      const ctx = this.ensureContext();
      const g = this._sfxGain() * vol;
      if (!ctx || g <= 0.001) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(g, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    /** Small pleasant tick when moving the focus cursor */
    playMove() {
      this._tone(580, 0.055, "triangle", 0.18, 0, 740);
    }

    /** Larger, richer chime when confirming/selecting a button */
    playSelect() {
      this._tone(523.25, 0.14, "triangle", 0.28, 0, 659.25);
      this._tone(783.99, 0.22, "sine", 0.26, 0.05, 1046.5);
      this._tone(1046.5, 0.24, "sine", 0.16, 0.1);
    }

    /** Back / Cancel sound */
    playBack() {
      this._tone(420, 0.1, "triangle", 0.2, 0, 270);
    }

    /** Intro fanfare */
    playIntro() {
      const notes = [392, 523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this._tone(n, 0.32, "triangle", 0.22, i * 0.09);
      });
    }

    /** Opening the 2-second OK Hold QR/Players overlay */
    playOverlayOpen() {
      this._tone(330, 0.16, "sine", 0.25, 0, 660);
      this._tone(660, 0.28, "triangle", 0.25, 0.08, 990);
    }

    /** Player joined / reconnected */
    playJoin() {
      this._tone(587.33, 0.12, "sine", 0.22, 0);
      this._tone(880, 0.18, "triangle", 0.24, 0.07);
    }

    /** Player disconnected */
    playLeave() {
      this._tone(440, 0.14, "sine", 0.18, 0, 310);
    }

    /** Buzz! rapid buzzer horn */
    playBuzz() {
      this._tone(240, 0.28, "sawtooth", 0.22, 0, 310);
      this._tone(480, 0.28, "square", 0.14, 0, 620);
    }

    /** Correct answer / point scored */
    playCorrect() {
      this._tone(523.25, 0.12, "triangle", 0.26, 0);
      this._tone(659.25, 0.12, "triangle", 0.26, 0.08);
      this._tone(783.99, 0.24, "sine", 0.28, 0.16);
    }

    /** Wrong answer */
    playWrong() {
      this._tone(210, 0.18, "sawtooth", 0.22, 0, 155);
      this._tone(165, 0.26, "sawtooth", 0.2, 0.14, 120);
    }

    /** Countdown tick */
    playTick(urgent = false) {
      this._tone(urgent ? 960 : 640, 0.05, "sine", urgent ? 0.22 : 0.12);
    }

    /** Victory fanfare */
    playWin() {
      const seq = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0, 0.1, 0.2, 0.32, 0.48, 0.6];
      seq.forEach((f, i) => this._tone(f, i === 5 ? 0.55 : 0.16, "triangle", 0.26, times[i]));
    }

    /** Night phase mysterious chime (Pueblo Duerme) */
    playNight() {
      this._tone(220, 0.6, "sine", 0.22, 0, 196);
      this._tone(329.63, 0.55, "sine", 0.14, 0.18, 293.66);
    }

    /** Drink clink */
    playDrink() {
      this._tone(1480, 0.18, "sine", 0.22, 0, 1560);
      this._tone(1980, 0.22, "sine", 0.18, 0.04, 1890);
    }

    /** Subtle upbeat lo-fi party chord progression */
    startMusic() {
      if (this.musicTimer || !this.musicEnabled) return;
      const chords = [
        [261.63, 329.63, 392.0], // C
        [220.0, 261.63, 329.63], // Am
        [174.61, 220.0, 261.63], // F
        [196.0, 246.94, 293.66], // G
      ];
      this.musicTimer = setInterval(() => {
        if (!this.musicEnabled || !this.unlocked) return;
        const ctx = this.ctx;
        if (!ctx || ctx.state !== "running") return;
        const g = this.masterVol * this.musicVol * 0.065;
        if (g <= 0.001) return;
        const chord = chords[Math.floor(this.musicStep / 4) % chords.length];
        const note = chord[this.musicStep % chord.length];
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(note, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(g, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
        this.musicStep++;
      }, 480);
    }

    stopMusic() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }
  }

  window.PartyAudio = new PartyAudio();
})();
