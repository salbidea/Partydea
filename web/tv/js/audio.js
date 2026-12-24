/**
 * Partydea Pro Game-Show Web Audio Engine
 * - Dynamic Kahoot-style looping music tracks: 'lobby', 'quiz', 'quiz_fast', 'bomb', 'night'
 * - Authentic Buzz! buzzer horn, explosion, point steal, drumroll, countdown, UI clicks & fanfares
 * - 100% synthesized offline — zero MP3 latency or loading failures
 */
(function () {
  class PartyAudio {
    constructor() {
      this.ctx = null;
      this.masterVol = 0.8;
      this.sfxVol = 0.85;
      this.musicVol = 0.4;
      this.musicEnabled = true;
      this.musicMode = "lobby"; // 'off' | 'lobby' | 'quiz' | 'quiz_fast' | 'bomb' | 'night'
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
      if (!this.unlocked) {
        this.unlocked = true;
        if (this.musicEnabled && this.musicMode !== "off") {
          this._restartMusicLoop();
        }
      }
      return this.ctx;
    }

    setVolumes({ master, sfx, music, musicEnabled }) {
      if (typeof master === "number") this.masterVol = Math.max(0, Math.min(1, master));
      if (typeof sfx === "number") this.sfxVol = Math.max(0, Math.min(1, sfx));
      if (typeof music === "number") this.musicVol = Math.max(0, Math.min(1, music));
      if (typeof musicEnabled === "boolean") this.musicEnabled = musicEnabled;
      if (!this.musicEnabled || this.musicVol <= 0.01 || this.masterVol <= 0.01) {
        this.stopMusic();
      } else if (this.unlocked && !this.musicTimer && this.musicMode !== "off") {
        this._restartMusicLoop();
      }
    }

    setMusicMode(mode) {
      if (this.musicMode === mode && this.musicTimer) return;
      this.musicMode = mode || "lobby";
      this.musicStep = 0;
      if (this.musicMode === "off" || !this.musicEnabled) {
        this.stopMusic();
      } else if (this.unlocked) {
        this._restartMusicLoop();
      }
    }

    _sfxGain() {
      return this.masterVol * this.sfxVol;
    }

    _musicGain() {
      return this.masterVol * this.musicVol;
    }

    _tone(freq, dur, type = "sine", vol = 0.2, delay = 0, freqEnd = null, isMusic = false) {
      const ctx = this.ensureContext();
      const base = isMusic ? this._musicGain() : this._sfxGain();
      const g = base * vol;
      if (!ctx || g <= 0.0008) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), now);
      if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(g, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    _noise(dur, vol = 0.2, delay = 0, highpass = 1200, isMusic = false) {
      const ctx = this.ensureContext();
      const base = isMusic ? this._musicGain() : this._sfxGain();
      const g = base * vol;
      if (!ctx || g <= 0.0008) return;
      const now = ctx.currentTime + delay;
      const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = highpass > 0 ? "highpass" : "lowpass";
      filter.frequency.value = Math.abs(highpass) || 600;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(g, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    }

    // ==================== UI SOUNDS ====================
    playMove() {
      this._tone(620, 0.048, "triangle", 0.2, 0, 820);
    }

    playSelect() {
      this._tone(523.25, 0.13, "triangle", 0.28, 0, 659.25);
      this._tone(783.99, 0.2, "sine", 0.26, 0.045, 1046.5);
      this._tone(1046.5, 0.24, "triangle", 0.18, 0.09);
    }

    playBack() {
      this._tone(440, 0.09, "triangle", 0.22, 0, 260);
    }

    playIntro() {
      const notes = [392, 523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this._tone(n, 0.34, "triangle", 0.24, i * 0.085);
        this._tone(n * 0.5, 0.34, "sine", 0.14, i * 0.085);
      });
    }

    playOverlayOpen() {
      this._tone(330, 0.15, "sine", 0.26, 0, 660);
      this._tone(660, 0.26, "triangle", 0.26, 0.07, 990);
    }

    playJoin() {
      this._tone(587.33, 0.11, "sine", 0.24, 0);
      this._tone(880, 0.19, "triangle", 0.26, 0.065);
    }

    playLeave() {
      this._tone(440, 0.14, "sine", 0.18, 0, 290);
    }

    // ==================== GAME-SHOW SFX ====================
    /** Classic PS2/PS3 Buzz! loud electronic game-show horn */
    playBuzz() {
      this._tone(215, 0.34, "sawtooth", 0.3, 0, 205);
      this._tone(219, 0.34, "square", 0.22, 0, 212);
      this._tone(430, 0.26, "sawtooth", 0.18, 0, 415);
      this._tone(108, 0.36, "triangle", 0.28, 0, 95);
    }

    /** Crisp vote / lock-in sound (Kahoot answer click) */
    playVote() {
      this._tone(740, 0.07, "triangle", 0.2, 0, 980);
    }

    playCorrect() {
      this._tone(523.25, 0.11, "triangle", 0.28, 0);
      this._tone(659.25, 0.11, "triangle", 0.28, 0.075);
      this._tone(783.99, 0.13, "triangle", 0.28, 0.15);
      this._tone(1046.5, 0.3, "sine", 0.3, 0.22);
    }

    playWrong() {
      this._tone(220, 0.19, "sawtooth", 0.26, 0, 180);
      this._tone(164.8, 0.34, "sawtooth", 0.26, 0.16, 128);
    }

    playTimeUp() {
      this._tone(310, 0.22, "sawtooth", 0.26, 0, 295);
      this._tone(230, 0.4, "sawtooth", 0.26, 0.2, 190);
    }

    playTick(urgent = false) {
      if (urgent) {
        this._tone(1120, 0.06, "square", 0.16);
        this._tone(560, 0.05, "triangle", 0.14, 0.02);
      } else {
        this._tone(680, 0.045, "triangle", 0.12);
      }
    }

    /** Pasa la Bomba explosion! */
    playBombExplode() {
      this._noise(0.65, 0.55, 0, -520);
      this._tone(130, 0.55, "sawtooth", 0.42, 0, 28);
      this._tone(80, 0.65, "sine", 0.48, 0.02, 22);
    }

    /** Pasa la Bomba pass swoosh */
    playBombPass() {
      this._tone(360, 0.14, "triangle", 0.24, 0, 880);
      this._tone(880, 0.1, "sine", 0.2, 0.09, 1180);
    }

    /** Robapuntos mischievous steal sound */
    playSteal() {
      this._tone(880, 0.1, "sawtooth", 0.2, 0, 440);
      this._tone(440, 0.12, "triangle", 0.24, 0.09, 987.7);
      this._tone(1174.6, 0.22, "sine", 0.26, 0.18);
    }

    /** New Buzz round fanfare sting */
    playRoundIntro() {
      const notes = [392, 493.88, 587.33, 783.99];
      notes.forEach((f, i) => {
        this._tone(f, 0.18, "sawtooth", 0.14, i * 0.065);
        this._tone(f * 2, 0.22, "triangle", 0.16, i * 0.065);
      });
    }

    playWin() {
      const seq = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
      const times = [0, 0.09, 0.18, 0.29, 0.44, 0.54, 0.68];
      seq.forEach((f, i) => {
        this._tone(f, i === 6 ? 0.65 : 0.16, "triangle", 0.28, times[i]);
        this._tone(f * 0.5, i === 6 ? 0.65 : 0.14, "sine", 0.16, times[i]);
      });
    }

    playNight() {
      this._tone(220, 0.65, "sine", 0.24, 0, 196);
      this._tone(329.63, 0.6, "sine", 0.16, 0.2, 293.66);
    }

    playDrink() {
      this._tone(1520, 0.18, "sine", 0.24, 0, 1620);
      this._tone(2060, 0.22, "sine", 0.2, 0.04, 1940);
    }

    // ==================== KAHOOT-STYLE DYNAMIC MUSIC LOOPS ====================
    _restartMusicLoop() {
      this.stopMusic();
      if (!this.musicEnabled || this.musicMode === "off") return;

      const stepMs =
        this.musicMode === "quiz_fast"
          ? 175
          : this.musicMode === "quiz"
          ? 235
          : this.musicMode === "bomb"
          ? 190
          : this.musicMode === "night"
          ? 560
          : 320; // lobby

      this.musicTimer = setInterval(() => {
        if (!this.musicEnabled || !this.unlocked || !this.ctx || this.ctx.state !== "running") return;
        const s = this.musicStep++;

        if (this.musicMode === "quiz" || this.musicMode === "quiz_fast") {
          // Bouncy Kahoot-style marimba + groovy bass + kick/hat groove!
          const bassLine = [130.81, 0, 130.81, 164.81, 174.61, 0, 174.61, 196.0, 146.83, 0, 146.83, 174.61, 196.0, 0, 196.0, 246.94];
          const melody = [523.25, 659.25, 783.99, 659.25, 698.46, 880.0, 783.99, 659.25, 587.33, 739.99, 880.0, 739.99, 783.99, 987.77, 1046.5, 783.99];
          const b = bassLine[s % bassLine.length];
          const m = melody[s % melody.length];
          if (b > 0) this._tone(b, 0.16, "triangle", 0.28, 0, null, true);
          if (s % 2 === 0 || this.musicMode === "quiz_fast") {
            this._tone(m, 0.12, "sine", 0.16, 0, null, true);
          }
          // Kick on 0, 4, 8, 12
          if (s % 4 === 0) this._tone(115, 0.08, "sine", 0.34, 0, 38, true);
          // Snare/Hat on offbeats
          if (s % 4 === 2) this._noise(0.055, 0.14, 0, 2600, true);
          else if (s % 2 === 1) this._noise(0.025, 0.06, 0, 5000, true);
          return;
        }

        if (this.musicMode === "bomb") {
          // Tense accelerating ticking + heartbeat bass
          const pat = [110, 0, 110, 130.81, 110, 0, 146.83, 138.59];
          const f = pat[s % pat.length];
          if (f > 0) this._tone(f, 0.12, "sawtooth", 0.18, 0, f * 0.9, true);
          this._tone(s % 2 === 0 ? 920 : 720, 0.04, "square", 0.08, 0, null, true);
          return;
        }

        if (this.musicMode === "night") {
          const notes = [220, 261.63, 329.63, 246.94, 196, 246.94, 293.66, 220];
          this._tone(notes[s % notes.length], 0.48, "sine", 0.14, 0, null, true);
          return;
        }

        // Default 'lobby': cheerful upbeat party groove
        const chords = [
          [261.63, 329.63, 392.0, 523.25],
          [220.0, 261.63, 329.63, 440.0],
          [174.61, 220.0, 261.63, 349.23],
          [196.0, 246.94, 293.66, 392.0],
        ];
        const bar = Math.floor(s / 4) % chords.length;
        const note = chords[bar][s % 4];
        this._tone(note, 0.24, "triangle", 0.15, 0, null, true);
        if (s % 4 === 0) {
          this._tone(chords[bar][0] * 0.5, 0.28, "sine", 0.24, 0, null, true);
        }
        if (s % 2 === 1) {
          this._noise(0.025, 0.05, 0, 4800, true);
        }
      }, stepMs);
    }

    startMusic() {
      this._restartMusicLoop();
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
