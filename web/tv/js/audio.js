/**
 * ¡PARTYDEA! Pro TV Game-Show Audio Engine v1.3
 * - Immediately audible upbeat lobby groove & Kahoot-style quiz soundtrack (speeds up at <=5s!)
 * - Rich game-show SFX: Buzz horn, mode transition fanfare, wolf howl, sunrise chime, ejection drama, bomb explosion, steal swoosh
 */
(function () {
  class PartyAudio {
    constructor() {
      this.ctx = null;
      this.masterVol = 0.85;
      this.sfxVol = 0.9;
      this.musicVol = 0.55;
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
      } else {
        this.ensureContext();
        this._restartMusicLoop();
      }
    }

    _sfxGain() { return this.masterVol * this.sfxVol; }
    _musicGain() { return this.masterVol * this.musicVol * 0.55; }

    _tone(freq, dur, type = "sine", vol = 0.25, delay = 0, freqEnd = null, isMusic = false) {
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
      osc.stop(now + dur + 0.025);
    }

    _noise(dur, vol = 0.22, delay = 0, highpass = 1200, isMusic = false) {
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

    // ==================== MENU & UI SFX ====================
    playMove() {
      this._tone(640, 0.048, "triangle", 0.24, 0, 860);
    }

    playSelect() {
      this._tone(523.25, 0.12, "triangle", 0.32, 0, 659.25);
      this._tone(783.99, 0.2, "sine", 0.3, 0.045, 1046.5);
      this._tone(1046.5, 0.25, "triangle", 0.2, 0.09);
    }

    playTab() {
      this._tone(480, 0.07, "sine", 0.2, 0, 720);
    }

    playBack() {
      this._tone(460, 0.09, "triangle", 0.24, 0, 260);
    }

    playIntro() {
      const notes = [392, 523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this._tone(n, 0.38, "triangle", 0.28, i * 0.085);
        this._tone(n * 0.5, 0.38, "sine", 0.18, i * 0.085);
      });
    }

    playOverlayOpen() {
      this._tone(330, 0.15, "sine", 0.28, 0, 660);
      this._tone(660, 0.26, "triangle", 0.28, 0.07, 990);
    }

    playJoin() {
      this._tone(587.33, 0.11, "sine", 0.26, 0);
      this._tone(880, 0.2, "triangle", 0.28, 0.065);
    }

    playLeave() {
      this._tone(440, 0.14, "sine", 0.2, 0, 280);
    }

    // ==================== GAME-SHOW SFX ====================
    playBuzz() {
      this._tone(215, 0.36, "sawtooth", 0.36, 0, 205);
      this._tone(219, 0.36, "square", 0.26, 0, 212);
      this._tone(430, 0.28, "sawtooth", 0.2, 0, 415);
      this._tone(108, 0.38, "triangle", 0.32, 0, 95);
    }

    playVote() {
      this._tone(760, 0.065, "triangle", 0.24, 0, 1020);
    }

    playCorrect() {
      this._tone(523.25, 0.11, "triangle", 0.32, 0);
      this._tone(659.25, 0.11, "triangle", 0.32, 0.075);
      this._tone(783.99, 0.13, "triangle", 0.32, 0.15);
      this._tone(1046.5, 0.32, "sine", 0.34, 0.22);
    }

    playWrong() {
      this._tone(220, 0.19, "sawtooth", 0.3, 0, 180);
      this._tone(164.8, 0.36, "sawtooth", 0.3, 0.16, 125);
    }

    playTimeUp() {
      this._tone(310, 0.22, "sawtooth", 0.3, 0, 290);
      this._tone(225, 0.42, "sawtooth", 0.3, 0.2, 180);
    }

    playTick(urgent = false) {
      if (urgent) {
        this._tone(1140, 0.06, "square", 0.2);
        this._tone(570, 0.05, "triangle", 0.16, 0.02);
      } else {
        this._tone(680, 0.045, "triangle", 0.14);
      }
    }

    playModeTransition() {
      this._noise(0.28, 0.16, 0, 900);
      const seq = [392, 523.25, 659.25, 783.99, 1046.5];
      seq.forEach((f, i) => {
        this._tone(f, 0.24, "sawtooth", 0.16, 0.06 + i * 0.065);
        this._tone(f * 2, 0.28, "triangle", 0.18, 0.06 + i * 0.065);
      });
    }

    playRoundIntro() {
      this.playModeTransition();
    }

    playBombExplode() {
      this._noise(0.7, 0.62, 0, -520);
      this._tone(135, 0.58, "sawtooth", 0.46, 0, 26);
      this._tone(80, 0.68, "sine", 0.52, 0.02, 22);
    }

    playBombPass() {
      this._tone(360, 0.14, "triangle", 0.28, 0, 920);
      this._tone(920, 0.11, "sine", 0.22, 0.09, 1240);
    }

    playSteal() {
      this._tone(880, 0.1, "sawtooth", 0.24, 0, 440);
      this._tone(440, 0.12, "triangle", 0.28, 0.09, 987.7);
      this._tone(1174.6, 0.24, "sine", 0.3, 0.18);
    }

    playEject() {
      this._tone(311, 0.22, "sawtooth", 0.24, 0, 277);
      this._tone(277, 0.24, "sawtooth", 0.24, 0.2, 220);
      this._tone(185, 0.45, "triangle", 0.3, 0.42, 110);
    }

    playNight() {
      this._tone(260, 0.75, "sine", 0.26, 0, 175);
      this._tone(390, 0.65, "triangle", 0.16, 0.22, 290);
    }

    playDawn() {
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((f, i) => this._tone(f, 0.36, "triangle", 0.26, i * 0.1));
    }

    playDrink() {
      this._tone(1520, 0.18, "sine", 0.28, 0, 1620);
      this._tone(2060, 0.22, "sine", 0.24, 0.04, 1940);
    }

    playWin() {
      const seq = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
      const times = [0, 0.09, 0.18, 0.29, 0.44, 0.54, 0.68];
      seq.forEach((f, i) => {
        this._tone(f, i === 6 ? 0.68 : 0.17, "triangle", 0.32, times[i]);
        this._tone(f * 0.5, i === 6 ? 0.68 : 0.16, "sine", 0.2, times[i]);
      });
    }

    // ==================== AUDIBLE KAHOOT-STYLE DYNAMIC MUSIC LOOPS ====================
    _restartMusicLoop() {
      this.stopMusic();
      if (!this.musicEnabled || this.musicMode === "off") return;

      const stepMs =
        this.musicMode === "quiz_fast"
          ? 170
          : this.musicMode === "quiz"
          ? 230
          : this.musicMode === "bomb"
          ? 185
          : this.musicMode === "night"
          ? 520
          : 280; // cheerful upbeat lobby groove!

      this.musicTimer = setInterval(() => {
        if (!this.musicEnabled || !this.unlocked || !this.ctx || this.ctx.state !== "running") return;
        const s = this.musicStep++;

        if (this.musicMode === "quiz" || this.musicMode === "quiz_fast") {
          // Catchy Kahoot-inspired bouncy marimba + groovy bass + punchy kick/hat!
          const bass = [130.81, 0, 130.81, 164.81, 174.61, 0, 174.61, 196.0, 146.83, 0, 146.83, 174.61, 196.0, 0, 196.0, 246.94];
          const lead = [523.25, 659.25, 783.99, 659.25, 698.46, 880.0, 783.99, 659.25, 587.33, 739.99, 880.0, 739.99, 783.99, 987.77, 1046.5, 880.0];
          const b = bass[s % bass.length];
          const m = lead[s % lead.length];
          if (b > 0) this._tone(b, 0.18, "triangle", 0.42, 0, null, true);
          if (s % 2 === 0 || this.musicMode === "quiz_fast") {
            this._tone(m, 0.14, "triangle", 0.24, 0, null, true);
          }
          if (s % 4 === 0) this._tone(120, 0.09, "sine", 0.48, 0, 38, true);
          if (s % 4 === 2) this._noise(0.06, 0.2, 0, 2400, true);
          else if (s % 2 === 1) this._noise(0.025, 0.09, 0, 4800, true);
          return;
        }

        if (this.musicMode === "bomb") {
          const pat = [110, 0, 110, 130.81, 110, 0, 146.83, 138.59];
          const f = pat[s % pat.length];
          if (f > 0) this._tone(f, 0.14, "sawtooth", 0.26, 0, f * 0.9, true);
          this._tone(s % 2 === 0 ? 960 : 760, 0.045, "square", 0.12, 0, null, true);
          return;
        }

        if (this.musicMode === "night") {
          const notes = [220, 261.63, 329.63, 246.94, 196, 246.94, 293.66, 220];
          this._tone(notes[s % notes.length], 0.5, "sine", 0.22, 0, null, true);
          return;
        }

        // Cheerful TV Game-Show / Party Lobby groove (C - Am - F - G with bass & light percussion)
        const chords = [
          [261.63, 329.63, 392.0, 523.25],
          [220.0, 261.63, 329.63, 440.0],
          [174.61, 220.0, 261.63, 349.23],
          [196.0, 246.94, 293.66, 392.0],
        ];
        const bar = Math.floor(s / 4) % chords.length;
        const note = chords[bar][s % 4];
        this._tone(note, 0.22, "triangle", 0.24, 0, null, true);
        if (s % 4 === 0) {
          this._tone(chords[bar][0] * 0.5, 0.3, "sine", 0.36, 0, null, true);
          this._tone(105, 0.08, "sine", 0.32, 0, 42, true);
        }
        if (s % 4 === 2) this._noise(0.04, 0.12, 0, 3200, true);
      }, stepMs);
    }

    startMusic() { this._restartMusicLoop(); }

    stopMusic() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }
  }

  window.PartyAudio = new PartyAudio();
})();
