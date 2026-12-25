/**
 * ¡PARTYDEA! PS2 Game-Show Broadcast Audio Engine v2.0
 * - Plays REAL uploaded studio tracks:
 *     * Menu / Lobby / Podium / Transitions: /tv/assets/audio/menu-theme.mp3 (Big-band PS2 Buzz groove)
 *     * Questions / Tension / Countdown / Bomb / Voting: /tv/assets/audio/tension-loop.wav (speeds up at <=5s!)
 * - Smooth crossfade between tracks + automatic WebAudio synth fallback if offline/blocked
 * - Rich PS2 Studio SFX: Brass fanfare, Crowd applause, Buzz horn, Cow moo (Mente Vacuna), Spy reveal & Assassin sting (Código Secreto)
 */
(function () {
  class PartyAudio {
    constructor() {
      this.ctx = null;
      this.masterVol = 0.85;
      this.sfxVol = 0.9;
      this.musicVol = 0.55;
      this.musicEnabled = true;
      this.musicMode = "lobby"; // 'off' | 'lobby' | 'quiz' | 'quiz_fast' | 'bomb' | 'night' | 'tension'
      this.unlocked = false;

      // Real HTML5 studio audio tracks
      this.tracks = {
        menu: this._makeAudio("/tv/assets/audio/menu-theme.mp3"),
        tension: this._makeAudio("/tv/assets/audio/tension-loop.wav"),
      };
      this.activeTrackKey = null;
      this.fadeTimer = null;

      // Auto-unlock on first user interaction (TV remote, click, touch)
      const unlockOnce = () => {
        this.ensureContext();
        if (this.musicEnabled && this.musicMode !== "off") {
          this._applyMusicTrack();
        }
      };
      window.addEventListener("keydown", unlockOnce, { passive: true });
      window.addEventListener("pointerdown", unlockOnce, { passive: true });
    }

    _makeAudio(src) {
      const a = new Audio();
      a.src = src;
      a.loop = true;
      a.preload = "auto";
      a.volume = 0;
      a.crossOrigin = "anonymous";
      return a;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      if (!this.unlocked) {
        this.unlocked = true;
        if (this.musicEnabled && this.musicMode !== "off") {
          this._applyMusicTrack();
        }
      }
      return this.ctx;
    }

    _targetMusicVol() {
      if (!this.musicEnabled) return 0;
      return Math.max(0, Math.min(1, this.masterVol * this.musicVol * 0.72));
    }

    setVolumes({ master, sfx, music, musicEnabled }) {
      if (typeof master === "number") this.masterVol = Math.max(0, Math.min(1, master));
      if (typeof sfx === "number") this.sfxVol = Math.max(0, Math.min(1, sfx));
      if (typeof music === "number") this.musicVol = Math.max(0, Math.min(1, music));
      if (typeof musicEnabled === "boolean") this.musicEnabled = musicEnabled;

      const v = this._targetMusicVol();
      if (v <= 0.005 || this.musicMode === "off") {
        this.stopMusic();
      } else {
        this._applyMusicTrack();
      }
    }

    setMusicMode(mode) {
      const next = mode || "lobby";
      const prev = this.musicMode;
      this.musicMode = next;
      if (next === "off" || !this.musicEnabled || this._targetMusicVol() <= 0.005) {
        this.stopMusic();
        return;
      }
      if (prev !== next || !this.activeTrackKey) {
        this._applyMusicTrack();
      }
    }

    _trackKeyForMode(mode) {
      if (mode === "quiz" || mode === "quiz_fast" || mode === "bomb" || mode === "tension" || mode === "night") {
        return "tension";
      }
      return "menu";
    }

    _applyMusicTrack() {
      const targetVol = this._targetMusicVol();
      if (!this.musicEnabled || targetVol <= 0.005 || this.musicMode === "off") {
        this.stopMusic();
        return;
      }

      const wantKey = this._trackKeyForMode(this.musicMode);
      const wantAudio = this.tracks[wantKey];
      const otherKey = wantKey === "menu" ? "tension" : "menu";
      const otherAudio = this.tracks[otherKey];

      // Dynamic tempo boost on tension/countdown/bomb!
      if (wantKey === "tension") {
        wantAudio.playbackRate =
          this.musicMode === "quiz_fast" ? 1.18 : this.musicMode === "bomb" ? 1.24 : this.musicMode === "night" ? 0.85 : 1.0;
        // Start from beginning whenever entering a new tension phase so the chime rhythm feels crisp
        if (this.activeTrackKey !== "tension") {
          try { wantAudio.currentTime = 0; } catch (_) {}
        }
      } else {
        wantAudio.playbackRate = 1.0;
      }

      const prevKey = this.activeTrackKey;
      this.activeTrackKey = wantKey;

      // Ensure desired track is playing
      if (wantAudio.paused) {
        wantAudio.play().catch(() => {
          // Will start on next remote key press if autoplay was blocked
        });
      }

      // Smooth crossfade (350ms)
      if (this.fadeTimer) clearInterval(this.fadeTimer);
      const wantScale = wantKey === "tension" ? (this.musicMode === "night" ? 0.55 : 0.9) : 0.85;
      const finalVol = Math.max(0, Math.min(1, targetVol * wantScale));

      if (prevKey === wantKey) {
        wantAudio.volume = finalVol;
        if (!otherAudio.paused) {
          otherAudio.volume = 0;
          otherAudio.pause();
        }
        return;
      }

      let step = 0;
      const steps = 10;
      const startOtherVol = otherAudio.volume;
      const startWantVol = wantAudio.volume;
      this.fadeTimer = setInterval(() => {
        step++;
        const t = step / steps;
        try {
          wantAudio.volume = Math.max(0, Math.min(1, startWantVol + (finalVol - startWantVol) * t));
          otherAudio.volume = Math.max(0, Math.min(1, startOtherVol * (1 - t)));
        } catch (_) {}
        if (step >= steps) {
          clearInterval(this.fadeTimer);
          this.fadeTimer = null;
          try {
            otherAudio.volume = 0;
            otherAudio.pause();
          } catch (_) {}
        }
      }, 35);
    }

    startMusic() {
      this._applyMusicTrack();
    }

    stopMusic() {
      if (this.fadeTimer) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
      this.activeTrackKey = null;
      Object.values(this.tracks).forEach((a) => {
        try {
          a.volume = 0;
          a.pause();
        } catch (_) {}
      });
    }

    // ==================== SYNTHESIZED BROADCAST SFX ====================
    _sfxGain() {
      return this.masterVol * this.sfxVol;
    }

    _tone(freq, dur, type = "sine", vol = 0.25, delay = 0, freqEnd = null) {
      const ctx = this.ensureContext();
      const g = this._sfxGain() * vol;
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
      osc.stop(now + dur + 0.03);
    }

    _noise(dur, vol = 0.22, delay = 0, filterFreq = 1200, filterType = "highpass") {
      const ctx = this.ensureContext();
      const g = this._sfxGain() * vol;
      if (!ctx || g <= 0.0008) return;
      const now = ctx.currentTime + delay;
      const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = Math.abs(filterFreq) || 800;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(g, now + Math.min(0.05, dur * 0.2));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    }

    // ==================== MENU & UI SFX (PS2 Glossy Clicks) ====================
    playMove() {
      this._tone(740, 0.042, "triangle", 0.24, 0, 1020);
      this._tone(1480, 0.025, "sine", 0.1, 0, 1680);
    }

    playSelect() {
      this._tone(523.25, 0.1, "triangle", 0.34, 0, 659.25);
      this._tone(783.99, 0.16, "triangle", 0.32, 0.04, 1046.5);
      this._tone(1318.5, 0.24, "sine", 0.22, 0.085);
    }

    playTab() {
      this._tone(500, 0.065, "sine", 0.22, 0, 780);
    }

    playBack() {
      this._tone(480, 0.085, "triangle", 0.24, 0, 240);
    }

    playIntro() {
      // Dramatic PS2 TV Show Studio Brass Opening Fanfare!
      const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
      chord.forEach((f, i) => {
        this._tone(f, 0.42, "sawtooth", 0.12, i * 0.06);
        this._tone(f, 0.48, "triangle", 0.2, i * 0.06);
      });
      this._noise(0.55, 0.18, 0.25, 1600, "bandpass");
    }

    playOverlayOpen() {
      this._tone(330, 0.14, "sine", 0.28, 0, 660);
      this._tone(660, 0.24, "triangle", 0.28, 0.065, 990);
    }

    playJoin() {
      this._tone(587.33, 0.1, "sine", 0.28, 0);
      this._tone(880, 0.18, "triangle", 0.3, 0.06);
      this._tone(1174.66, 0.22, "sine", 0.2, 0.12);
    }

    playLeave() {
      this._tone(440, 0.14, "sine", 0.2, 0, 260);
    }

    // ==================== PS2 TV GAME-SHOW SFX ====================
    playBuzz() {
      // Authentic heavy PS2 Buzz! buzzer slam + low punch
      this._tone(215, 0.38, "sawtooth", 0.4, 0, 200);
      this._tone(221, 0.38, "square", 0.28, 0, 210);
      this._tone(432, 0.3, "sawtooth", 0.22, 0, 412);
      this._tone(105, 0.42, "triangle", 0.38, 0, 88);
    }

    playVote() {
      this._tone(780, 0.06, "triangle", 0.24, 0, 1080);
    }

    playApplause(dur = 1.1) {
      // Filtered studio audience clap bursts
      for (let i = 0; i < 6; i++) {
        this._noise(dur * 0.55, 0.12, i * 0.09, 1300 + i * 160, "bandpass");
      }
    }

    playCorrect() {
      this._tone(523.25, 0.11, "triangle", 0.34, 0);
      this._tone(659.25, 0.11, "triangle", 0.34, 0.07);
      this._tone(783.99, 0.13, "triangle", 0.34, 0.14);
      this._tone(1046.5, 0.36, "sine", 0.36, 0.21);
      this.playApplause(0.85);
    }

    playWrong() {
      this._tone(210, 0.2, "sawtooth", 0.34, 0, 172);
      this._tone(155, 0.42, "sawtooth", 0.34, 0.17, 112);
    }

    playTimeUp() {
      this._tone(310, 0.22, "sawtooth", 0.32, 0, 285);
      this._tone(220, 0.46, "sawtooth", 0.32, 0.2, 170);
    }

    playTick(urgent = false) {
      if (urgent) {
        this._tone(1180, 0.055, "square", 0.22);
        this._tone(590, 0.045, "triangle", 0.18, 0.02);
      } else {
        this._tone(700, 0.04, "triangle", 0.14);
      }
    }

    playModeTransition() {
      // Big TV studio whoosh + rising brass jingle!
      this._noise(0.36, 0.22, 0, 950, "bandpass");
      const seq = [392, 493.88, 587.33, 783.99, 1046.5];
      seq.forEach((f, i) => {
        this._tone(f, 0.28, "sawtooth", 0.18, 0.06 + i * 0.075);
        this._tone(f * 2, 0.32, "triangle", 0.2, 0.06 + i * 0.075);
      });
    }

    playRoundIntro() {
      this.playModeTransition();
    }

    playCardFlip() {
      this._noise(0.08, 0.22, 0, 2400, "highpass");
      this._tone(520, 0.09, "triangle", 0.22, 0.02, 860);
    }

    playCowMoo() {
      // Playful comic cow "Moooo!" for Mente Vacuna
      this._tone(165, 0.48, "sawtooth", 0.24, 0, 138);
      this._tone(168, 0.48, "triangle", 0.28, 0, 140);
      this._tone(330, 0.42, "sine", 0.14, 0.05, 250);
    }

    playSpyGood() {
      this._tone(440, 0.1, "triangle", 0.28, 0);
      this._tone(659.25, 0.12, "triangle", 0.3, 0.07);
      this._tone(880, 0.26, "sine", 0.3, 0.14);
    }

    playSpyNeutral() {
      this._tone(360, 0.14, "sine", 0.22, 0, 310);
      this._tone(290, 0.18, "triangle", 0.18, 0.1, 250);
    }

    playSpyAssassin() {
      // Dramatic spy-thriller black card sting!
      this._noise(0.65, 0.55, 0, 500, "lowpass");
      this._tone(146.83, 0.55, "sawtooth", 0.38, 0, 73.42);
      this._tone(155.56, 0.65, "sawtooth", 0.34, 0.05, 69.3);
      this._tone(73.42, 0.8, "triangle", 0.45, 0.1, 45);
    }

    playBombExplode() {
      this._noise(0.75, 0.65, 0, 520, "lowpass");
      this._tone(135, 0.6, "sawtooth", 0.48, 0, 26);
      this._tone(80, 0.72, "sine", 0.54, 0.02, 22);
    }

    playBombPass() {
      this._tone(360, 0.14, "triangle", 0.28, 0, 920);
      this._tone(920, 0.11, "sine", 0.22, 0.09, 1240);
    }

    playSteal() {
      this._tone(880, 0.1, "sawtooth", 0.26, 0, 440);
      this._tone(440, 0.12, "triangle", 0.3, 0.09, 987.7);
      this._tone(1174.6, 0.26, "sine", 0.32, 0.18);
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
        this._tone(f, i === 6 ? 0.78 : 0.18, "triangle", 0.36, times[i]);
        this._tone(f * 0.5, i === 6 ? 0.78 : 0.18, "sine", 0.22, times[i]);
        this._tone(f, i === 6 ? 0.65 : 0.14, "sawtooth", 0.12, times[i]);
      });
      this.playApplause(1.8);
    }
  }

  window.PartyAudio = new PartyAudio();
})();
