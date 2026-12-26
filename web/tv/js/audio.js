/**
 * ¡PARTYDEA! PS2 Game-Show Broadcast Audio Engine v2.2
 * - Multi-category alternating playlists (shuffle-bag without consecutive repeats):
 *     * "menu"         : Menú principal, lobbies normales y juegos normales (alterna 3 temas)
 *     * "previa"       : Zona Previa (menú cerveza, lobbies previa y juegos de previa no-cartas)
 *     * "previa_cards" : Juegos de cartas de Previa seleccionados normal (La Pirámide, El Bicho) -> Jazz
 *     * "popurri"      : Popurrí normal y Popurrí Borracho -> Pista frenética de 1 min
 *     * "tension"      : Preguntas, cuenta atrás, bomba, juicios y noche (acelera en <=5s)
 * - Lightweight 2-deck crossfade (loads only active track to keep Android TV RAM low)
 * - Rich PS2 Studio SFX: Brass fanfare, Crowd applause, Buzz horn, Cow moo, Spy stings, etc.
 */
(function () {
  class PartyAudio {
    constructor() {
      this.ctx = null;
      this.masterVol = 0.85;
      this.sfxVol = 0.9;
      this.musicVol = 0.55;
      this.musicEnabled = true;
      this.baseMusicMode = "menu"; // 'menu' | 'previa' | 'previa_cards' | 'popurri'
      this.musicMode = "lobby"; // 'off' | 'lobby' | 'quiz' | 'quiz_fast' | 'bomb' | 'night' | 'tension'
      this.unlocked = false;

      // Multi-track playlists per category (add more files here to alternate automatically)
      this.playlists = {
        menu: [
          "/tv/assets/audio/menu-theme.mp3",
          "/tv/assets/audio/menu-retro-vibes.mp3",
          "/tv/assets/audio/menu-playful-flute.mp3",
        ],
        previa: [
          "/tv/assets/audio/previa-house-sax.mp3",
        ],
        previa_cards: [
          "/tv/assets/audio/previa-cards-jazz.mp3",
        ],
        popurri: [
          "/tv/assets/audio/popurri-frenetica.mp3",
        ],
        tension: [
          "/tv/assets/audio/tension-loop.mp3",
        ],
      };

      this._queues = {};
      this._lastPlayed = {};
      this._catState = {};
      Object.keys(this.playlists).forEach((k) => {
        this._catState[k] = { src: "", time: 0, playStartedAt: 0, accumulatedMs: 0, errCount: 0 };
      });

      // Only 2 reusable HTML5 audio decks (keeps Android TV RAM low regardless of playlist count)
      this.decks = [this._makeDeck(0), this._makeDeck(1)];
      this.activeDeckIdx = 0;
      this.activeTrackKey = null;
      this.fadeTimer = null;

      // Real preloaded explosion BOOM SFX (~44 KB)
      this.sfxBoom = new Audio("/tv/assets/audio/bomb-boom.mp3");
      this.sfxBoom.preload = "auto";
      this.sfxBoom.crossOrigin = "anonymous";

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

    _makeDeck(slotIdx) {
      const a = new Audio();
      a.preload = "none";
      a.volume = 0;
      a.crossOrigin = "anonymous";
      a.addEventListener("ended", () => {
        if (this.activeDeckIdx !== slotIdx || !this.activeTrackKey || !this.musicEnabled || this.musicMode === "off") return;
        const cat = this.activeTrackKey;
        const list = this.playlists[cat] || [];
        if (list.length > 1) {
          this._loadTrackOnDeck(a, cat, true, true);
        }
      });
      a.addEventListener("error", () => {
        if (this.activeDeckIdx !== slotIdx || !this.activeTrackKey || !this.musicEnabled) return;
        const cat = this.activeTrackKey;
        const st = this._catState[cat];
        const list = this.playlists[cat] || [];
        if (!st || list.length <= 1) return;
        st.errCount = (st.errCount || 0) + 1;
        if (st.errCount <= list.length) {
          this._loadTrackOnDeck(a, cat, true, true);
        }
      });
      return a;
    }

    _nextTrackUrl(cat) {
      const list = this.playlists[cat] || [];
      if (!list.length) return "";
      if (list.length === 1) return list[0];

      if (!this._queues[cat] || !this._queues[cat].length) {
        const bag = list.slice();
        for (let i = bag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = bag[i];
          bag[i] = bag[j];
          bag[j] = tmp;
        }
        if (bag.length > 1 && bag[0] === this._lastPlayed[cat]) {
          bag.push(bag.shift());
        }
        this._queues[cat] = bag;
      }
      const next = this._queues[cat].shift();
      this._lastPlayed[cat] = next;
      return next;
    }

    _volumeScaleFor(cat, mode) {
      if (cat === "tension") return mode === "night" ? 0.55 : 0.9;
      if (cat === "popurri") return 0.88;
      if (cat === "previa_cards") return 0.78;
      if (cat === "previa") return 0.82;
      return 0.85;
    }

    _playbackRateFor(cat, mode) {
      // Bomb mode stays strictly 1.0x so music NEVER hints when it will explode!
      if (cat === "tension") {
        return mode === "quiz_fast" ? 1.18 : mode === "night" ? 0.85 : 1.0;
      }
      if (cat === "popurri") {
        return mode === "quiz_fast" ? 1.1 : 1.0;
      }
      return 1.0;
    }

    _saveCatProgress(cat, deck) {
      const st = this._catState[cat];
      if (!st) return;
      if (st.playStartedAt) {
        st.accumulatedMs += Math.max(0, Date.now() - st.playStartedAt);
        st.playStartedAt = 0;
      }
      if (deck && !deck.ended && Number.isFinite(deck.currentTime)) {
        st.time = deck.currentTime;
      } else if (deck && deck.ended) {
        st.time = 0;
      }
    }

    _loadTrackOnDeck(deck, cat, forceNext, autoPlay) {
      const st = this._catState[cat] || (this._catState[cat] = { src: "", time: 0, playStartedAt: 0, accumulatedMs: 0, errCount: 0 });
      const list = this.playlists[cat] || [];
      if (!list.length || !deck) return;

      let url = st.src;
      let startAt = st.time || 0;
      if (forceNext || !url || !list.includes(url)) {
        url = this._nextTrackUrl(cat);
        startAt = 0;
        st.accumulatedMs = 0;
        st.time = 0;
        st.errCount = 0;
      }

      deck.loop = list.length <= 1;
      const currentAttr = deck.getAttribute("data-track-src") || "";
      if (currentAttr !== url) {
        st.src = url;
        deck.setAttribute("data-track-src", url);
        deck.src = url;
        deck.load();
        if (startAt > 0.5) {
          const seekOnce = () => {
            try {
              if (deck.getAttribute("data-track-src") === url && startAt < (deck.duration || Infinity) - 1) {
                deck.currentTime = startAt;
              }
            } catch (_) {}
          };
          deck.addEventListener("loadedmetadata", seekOnce, { once: true });
        }
      } else {
        st.src = url;
        if (forceNext || startAt === 0) {
          try { deck.currentTime = 0; } catch (_) {}
        }
      }

      st.playStartedAt = Date.now();
      deck.playbackRate = this._playbackRateFor(cat, this.musicMode);

      if (autoPlay) {
        const targetVol = this._targetMusicVol();
        const scale = this._volumeScaleFor(cat, this.musicMode);
        deck.volume = Math.max(0, Math.min(1, targetVol * scale));
        deck.play().catch(() => {});
      }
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

    setBaseMusicMode(base) {
      const valid = this.playlists[base] ? base : "menu";
      if (this.baseMusicMode === valid) return;
      this.baseMusicMode = valid;
      if (this.musicEnabled && this.musicMode !== "off" && this._targetMusicVol() > 0.005) {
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
      // Popurrí (normal & borracho) uses the frantic 1-min track throughout
      if (this.baseMusicMode === "popurri") {
        return "popurri";
      }
      if (mode === "quiz" || mode === "quiz_fast" || mode === "bomb" || mode === "tension" || mode === "night") {
        return "tension";
      }
      return this.playlists[this.baseMusicMode] ? this.baseMusicMode : "menu";
    }

    _applyMusicTrack() {
      const targetVol = this._targetMusicVol();
      if (!this.musicEnabled || targetVol <= 0.005 || this.musicMode === "off") {
        this.stopMusic();
        return;
      }

      const wantKey = this._trackKeyForMode(this.musicMode);
      const prevKey = this.activeTrackKey;
      const curDeck = this.decks[this.activeDeckIdx];
      const otherDeckIdx = 1 - this.activeDeckIdx;
      const otherDeck = this.decks[otherDeckIdx];
      const finalVol = Math.max(0, Math.min(1, targetVol * this._volumeScaleFor(wantKey, this.musicMode)));

      // Already on the exact same category: keep playing smoothly and just update volume/speed
      if (prevKey === wantKey && curDeck) {
        const st = this._catState[wantKey];
        if (!st || !st.src || curDeck.ended) {
          this._loadTrackOnDeck(curDeck, wantKey, true, false);
        }
        curDeck.playbackRate = this._playbackRateFor(wantKey, this.musicMode);
        if (curDeck.paused) {
          curDeck.play().catch(() => {});
        }
        curDeck.volume = finalVol;
        if (!otherDeck.paused) {
          otherDeck.volume = 0;
          otherDeck.pause();
        }
        return;
      }

      // Switching to a different category -> crossfade onto the other deck
      if (prevKey && curDeck) {
        this._saveCatProgress(prevKey, curDeck);
      }

      const wantList = this.playlists[wantKey] || [];
      const st = this._catState[wantKey] || { src: "", time: 0, accumulatedMs: 0 };
      let forceNext = false;
      if (wantKey === "tension") {
        forceNext = true; // Fresh start / next tension track each round
      } else if (!st.src) {
        forceNext = true;
      } else if (wantList.length > 1 && st.accumulatedMs >= 45000) {
        forceNext = true; // Alternate after >=45s of accumulated play
      }

      this.activeDeckIdx = otherDeckIdx;
      this.activeTrackKey = wantKey;

      const wantDeck = this.decks[this.activeDeckIdx];
      const fadeOutDeck = curDeck;

      this._loadTrackOnDeck(wantDeck, wantKey, forceNext, false);
      wantDeck.volume = 0;
      wantDeck.play().catch(() => {
        // Will start on next remote key press if autoplay was blocked
      });

      // Smooth crossfade (350ms)
      if (this.fadeTimer) clearInterval(this.fadeTimer);
      let step = 0;
      const steps = 10;
      const startOtherVol = fadeOutDeck ? fadeOutDeck.volume : 0;
      this.fadeTimer = setInterval(() => {
        step++;
        const t = step / steps;
        try {
          wantDeck.volume = Math.max(0, Math.min(1, finalVol * t));
          if (fadeOutDeck) fadeOutDeck.volume = Math.max(0, Math.min(1, startOtherVol * (1 - t)));
        } catch (_) {}
        if (step >= steps) {
          clearInterval(this.fadeTimer);
          this.fadeTimer = null;
          try {
            if (fadeOutDeck) {
              fadeOutDeck.volume = 0;
              fadeOutDeck.pause();
            }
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
      if (this.activeTrackKey) {
        this._saveCatProgress(this.activeTrackKey, this.decks[this.activeDeckIdx]);
      }
      this.activeTrackKey = null;
      this.decks.forEach((a) => {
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

    playModeIntro() {
      this.playModeTransition();
    }

    playPop() {
      this._tone(420, 0.06, "sine", 0.24, 0, 880);
      this._tone(880, 0.04, "triangle", 0.14, 0.03, 1220);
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
      const vol = Math.max(0, Math.min(1, this.masterVol * this.sfxVol));
      if (this.sfxBoom && vol > 0.01) {
        try {
          this.sfxBoom.pause();
          this.sfxBoom.currentTime = 0;
          this.sfxBoom.volume = vol;
          const pr = this.sfxBoom.play();
          if (pr && typeof pr.catch === "function") {
            pr.catch(() => {
              this._noise(0.75, 0.65, 0, 520, "lowpass");
              this._tone(135, 0.6, "sawtooth", 0.48, 0, 26);
              this._tone(80, 0.72, "sine", 0.54, 0.02, 22);
            });
          }
          // Subtle sub-bass thump to reinforce the real explosion on TV speakers
          this._tone(78, 0.45, "sine", 0.32, 0, 24);
          return;
        } catch (_) {}
      }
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
