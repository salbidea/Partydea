/**
 * Partydea Game Engines v1.1 — All 7 Party Modes
 * 1. buzz          - Buzz! El Concurso (5 modos clásicos PS3: Dedo Más Veloz, Pulsador Clásico, Robapuntos, Pasa la Bomba, Apuesta Final)
 * 2. impostor      - El Impostor
 * 3. most_likely   - ¿Quién es más probable?
 * 4. pueblo_duerme - Pueblo Duerme (Mafia)
 * 5. pinturillo    - Pinturillo en vivo & Gartic Phone (Teléfono Roto) — fixed routing & solo/bot handling
 * 6. popurri       - Popurrí (Mezcla rápida de rondas)
 * 7. drink         - Drink! (Previas y tragos)
 */
(function () {
  const GAME_CATALOG = [
    {
      id: "buzz",
      name: "Buzz! Concurso",
      icon: "⚡",
      accent: "#ff3d71",
      tag: "5 Modos · TV Show",
      minPlayers: 1,
      playersLabel: "1–12 jugadores",
      duration: "6–12 min",
      desc: "El concurso clásico de TV: Dedo Más Veloz, Pulsador, Robapuntos, Pasa la Bomba y Apuesta Final.",
      configLabel: "Modo Buzz",
      configOptions: [
        { value: "mix", label: "🏆 Concurso Completo (5 rondas)" },
        { value: "fastest", label: "⚡ Dedo Más Veloz (Todos votan)" },
        { value: "classic", label: "🔴 Pulsador Clásico (Buzzer)" },
        { value: "steal", label: "🏴‍☠️ Robapuntos" },
        { value: "bomb", label: "💣 Pasa la Bomba" },
        { value: "bet", label: "🔥 Apuesta Final" },
      ],
    },
    {
      id: "impostor",
      name: "El Impostor",
      icon: "🕵️",
      accent: "#8b5cf6",
      tag: "Engaño · Deducción",
      minPlayers: 3,
      playersLabel: "3–12 jugadores",
      duration: "5–15 min",
      desc: "Todos reciben la misma palabra secreta... menos el Impostor. Dad pistas y votad quién miente.",
      configLabel: "Rondas",
      configOptions: [
        { value: 3, label: "3 rondas" },
        { value: 5, label: "5 rondas" },
        { value: 8, label: "8 rondas" },
      ],
    },
    {
      id: "most_likely",
      name: "¿Quién es más probable?",
      icon: "👉",
      accent: "#f59e0b",
      tag: "Risas · Votación",
      minPlayers: 2,
      playersLabel: "2–12 jugadores",
      duration: "5–10 min",
      desc: "Señala en secreto desde tu móvil a quien encaje mejor con la frase. ¡Gana quien acierte la mayoría!",
      configLabel: "Rondas",
      configOptions: [
        { value: 6, label: "6 rondas" },
        { value: 10, label: "10 rondas" },
        { value: 15, label: "15 rondas" },
      ],
    },
    {
      id: "pueblo_duerme",
      name: "Pueblo Duerme",
      icon: "🐺",
      accent: "#3b82f6",
      tag: "Roles · Noche y Día",
      minPlayers: 3,
      playersLabel: "3–12 jugadores",
      duration: "10–20 min",
      desc: "Lobos, Aldeanos, Médico y Vidente. La TV narra la noche mientras cada uno actúa en secreto en su móvil.",
      configLabel: "Debate",
      configOptions: [
        { value: 45, label: "45 seg" },
        { value: 75, label: "75 seg" },
        { value: 120, label: "120 seg" },
      ],
    },
    {
      id: "pinturillo",
      name: "Pinturillo / Gartic",
      icon: "🎨",
      accent: "#10b981",
      tag: "Dibujo en vivo",
      minPlayers: 1,
      playersLabel: "1–12 jugadores",
      duration: "8–15 min",
      desc: "Dibuja en tu móvil y tus trazos salen en vivo en la TV, o juega al Teléfono Roto estilo Gartic.",
      configLabel: "Variante",
      configOptions: [
        { value: "pinturillo", label: "🎨 Pinturillo en vivo" },
        { value: "gartic", label: "📞 Gartic (Teléfono Roto)" },
      ],
    },
    {
      id: "popurri",
      name: "Popurrí",
      icon: "🎰",
      accent: "#ec4899",
      tag: "EXTRA · Mix Rápido",
      extra: true,
      minPlayers: 1,
      playersLabel: "1–12 jugadores",
      duration: "8–15 min",
      desc: "Mezcla frenética de rondas cortas: Buzz, Más Probable, Mini-Pinturillo y Dedos de Rayo.",
      configLabel: "Rondas Mix",
      configOptions: [
        { value: 6, label: "6 rondas" },
        { value: 10, label: "10 rondas" },
        { value: 14, label: "14 rondas" },
      ],
    },
    {
      id: "drink",
      name: "Drink! Previas",
      icon: "🍻",
      accent: "#f97316",
      tag: "EXTRA · +18 Previas",
      extra: true,
      minPlayers: 2,
      playersLabel: "2–12 jugadores",
      duration: "Sin límite",
      desc: "Yo Nunca, Verdad o Trago, Más Probable y pulsadores de reflejos pensados para calentar la previa.",
      configLabel: "Intensidad",
      configOptions: [
        { value: 1, label: "🍺 Suave" },
        { value: 2, label: "🔥 Fiesta" },
        { value: 3, label: "💀 Caos" },
      ],
    },
  ];

  const BUZZ_ROUND_META = {
    fastest: { name: "⚡ Dedo Más Veloz", desc: "Todos respondéis a la vez — ¡cuanto más rápido aciertes, más puntos!" },
    classic: { name: "🔴 Pulsador Clásico", desc: "¡Pulsa el botón rojo antes que nadie! Si fallas, rebota al resto." },
    steal: { name: "🏴‍☠️ Robapuntos", desc: "El más rápido en acertar elige a un rival y le ROBA 200 puntos." },
    bomb: { name: "💣 Pasa la Bomba", desc: "Acierta para pasar la bomba al siguiente... ¡al que le explote pierde 200 pts!" },
    bet: { name: "🔥 Apuesta Final", desc: "Mira la categoría, apuesta puntos en tu móvil y juégatelo todo." },
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalizeText(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  class GameRunner {
    constructor(host) {
      this.host = host;
      this.active = false;
      this.gameId = null;
      this.configValue = null;
      this.round = 0;
      this.maxRounds = 6;
      this.phase = "IDLE";
      this.timer = null;
      this.timeLeft = 0;
      this.state = {};
      this.stageEl = null;
    }

    /** Single source of truth for effective sub-mode (fixes Pinturillo/Gartic bug!) */
    getEffectiveMode() {
      if (this.gameId === "popurri") return this.state.subMode;
      if (this.gameId === "pinturillo" && this.state.variant === "gartic") return "gartic";
      return this.gameId;
    }

    getHumanPlayers() {
      const humans = this.host.players.filter((p) => !p.bot);
      return humans.length > 0 ? humans : this.host.players;
    }

    speedFactor() {
      const s = window.PartyContent.settings.roundSpeed || "normal";
      if (s === "fast") return 0.75;
      if (s === "relaxed") return 1.35;
      return 1;
    }

    scaledSec(sec) {
      return Math.max(4, Math.round(sec * this.speedFactor()));
    }

    clearTimer() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    }

    startTimer(seconds, onTick, onDone, quizMusic = false) {
      this.clearTimer();
      this.timeLeft = seconds;
      if (quizMusic && window.PartyAudio) window.PartyAudio.setMusicMode("quiz");
      if (onTick) onTick(this.timeLeft);
      this.timer = setInterval(() => {
        this.timeLeft--;
        if (quizMusic && this.timeLeft === 5 && window.PartyAudio) {
          window.PartyAudio.setMusicMode("quiz_fast");
        }
        if (this.timeLeft <= 4 && this.timeLeft > 0 && window.PartyAudio) {
          window.PartyAudio.playTick(true);
        }
        if (onTick) onTick(this.timeLeft);
        if (this.timeLeft <= 0) {
          this.clearTimer();
          if (window.PartyAudio && quizMusic) window.PartyAudio.playTimeUp();
          if (onDone) onDone();
        }
      }, 1000);
    }

    start(gameId, configValue) {
      this.stop(false);
      this.active = true;
      this.gameId = gameId;
      this.configValue = configValue;
      this.round = 0;
      this.state = {};
      this.stageEl = document.getElementById("game-stage");

      this.host.players.forEach((p) => {
        p.sips = p.sips || 0;
        p.alive = true;
      });

      const meta = GAME_CATALOG.find((g) => g.id === gameId);
      document.getElementById("game-top-icon").textContent = meta.icon;
      document.getElementById("game-top-title").textContent = meta.name;

      if (gameId === "buzz") {
        this.state.buzzMode = configValue || "mix";
        this.state.deck = shuffle(window.PartyContent.getPool("buzz"));
        if (this.state.buzzMode === "mix") {
          // 10 rounds rotating all 5 iconic Buzz! modes (2 questions per mode or 1 bomb round)
          this.state.schedule = ["fastest", "fastest", "classic", "classic", "steal", "steal", "bomb", "bet", "bet"];
          this.maxRounds = this.state.schedule.length;
        } else if (this.state.buzzMode === "bomb") {
          this.state.schedule = ["bomb", "bomb", "bomb"];
          this.maxRounds = 3;
        } else {
          this.maxRounds = 8;
          this.state.schedule = Array(this.maxRounds).fill(this.state.buzzMode);
        }
        this.nextBuzzRound();
      } else if (gameId === "impostor") {
        this.maxRounds = Number(configValue) || 3;
        this.state.deck = shuffle(window.PartyContent.getPool("impostor"));
        this.nextImpostorRound();
      } else if (gameId === "most_likely") {
        this.maxRounds = Number(configValue) || 6;
        this.state.deck = shuffle(window.PartyContent.getPool("most_likely"));
        this.nextMostLikelyRound();
      } else if (gameId === "pueblo_duerme") {
        this.state.debateSec = Number(configValue) || 75;
        this.startPuebloDuerme();
      } else if (gameId === "pinturillo") {
        this.state.variant = configValue || "pinturillo";
        this.state.deck = shuffle(window.PartyContent.getPool("pinturillo"));
        if (this.state.variant === "gartic") {
          this.startGarticChain();
        } else {
          this.maxRounds = Math.max(3, this.getHumanPlayers().length * 2);
          this.nextPinturilloRound();
        }
      } else if (gameId === "popurri") {
        this.maxRounds = Number(configValue) || 6;
        this.state.buzzDeck = shuffle(window.PartyContent.getPool("buzz"));
        this.state.mlDeck = shuffle(window.PartyContent.getPool("most_likely"));
        this.state.drawDeck = shuffle(window.PartyContent.getPool("pinturillo"));
        this.state.impDeck = shuffle(window.PartyContent.getPool("impostor"));
        this.state.subMode = null;
        this.nextPopurriRound();
      } else if (gameId === "drink") {
        this.state.intensity = Number(configValue) || 2;
        const pool = window.PartyContent.getPool("drink").filter((c) => (c.level || 1) <= this.state.intensity);
        this.state.deck = shuffle(pool.length ? pool : window.PartyContent.getPool("drink"));
        this.maxRounds = Math.min(12, this.state.deck.length);
        this.nextDrinkRound();
      }
    }

    stop(notifyMobiles = true) {
      this.clearTimer();
      this.active = false;
      this.phase = "IDLE";
      this.state = {};
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      if (notifyMobiles) {
        this.host.broadcastMobileState({ view: "lobby" });
      }
    }

    setRoundBadge(text) {
      const el = document.getElementById("game-top-round");
      if (el) el.textContent = text;
    }

    setTimerBadge(sec) {
      const el = document.getElementById("game-top-timer");
      if (el) {
        el.textContent = sec !== null && sec !== undefined ? `⏱ ${sec}s` : "";
        el.classList.toggle("urgent", typeof sec === "number" && sec <= 5 && sec > 0);
      }
    }

    syncPlayer(player) {
      if (!this.active || !player || !player.clientId) return;
      const payload = this._buildMobilePayloadFor(player);
      if (payload) {
        this.host.sendToPlayer(player, { type: "game_state", score: player.score, ...payload });
      }
    }

    broadcastAllMobileStates() {
      for (const p of this.host.players) {
        if (p.connected && p.clientId) {
          this.syncPlayer(p);
        }
      }
    }

    handleAction(player, msg) {
      if (!this.active || !player) return;
      const effMode = this.getEffectiveMode();

      if (effMode === "buzz") this._onBuzzAction(player, msg);
      else if (effMode === "impostor") this._onImpostorAction(player, msg);
      else if (effMode === "most_likely") this._onMostLikelyAction(player, msg);
      else if (effMode === "pueblo_duerme") this._onPuebloAction(player, msg);
      else if (effMode === "pinturillo") this._onPinturilloAction(player, msg);
      else if (effMode === "gartic") this._onGarticAction(player, msg);
      else if (effMode === "tap_frenzy") this._onTapFrenzyAction(player, msg);
      else if (effMode === "drink") this._onDrinkAction(player, msg);
    }

    _buildMobilePayloadFor(player) {
      const effMode = this.getEffectiveMode();
      const activePlayers = this.host.getActivePlayers().map((p) => ({
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        color: p.color,
        score: p.score,
        alive: p.alive !== false,
      }));

      if (this.phase === "PODIUM") {
        return { view: "waiting", title: "¡Fin de la partida!", subtitle: "Mira la TV para ver el podio 🏆" };
      }

      if (effMode === "buzz") {
        // Dedo Más Veloz / Robapuntos / Apuesta Final -> PS2 4-color Buzz handset!
        if (this.phase === "BUZZ_ALL_VOTE") {
          const ans = this.state.answers && this.state.answers[player.id];
          if (ans !== undefined) {
            return { view: "waiting", title: "✅ Respuesta enviada", subtitle: "Esperando al resto de concursantes..." };
          }
          return {
            view: "buzz_handset",
            handsetMode: "colors",
            title: this.state.buzzRoundName || "⚡ Dedo Más Veloz",
            subtitle: this.state.currentQ.q,
            options: this.state.currentQ.options,
          };
        }
        // Apuesta Final: Bet selector
        if (this.phase === "BUZZ_BET") {
          const bet = this.state.bets && this.state.bets[player.id];
          if (bet !== undefined) {
            return { view: "waiting", title: `🔥 Apuesta fijada: ${bet} pts`, subtitle: "Prepárate para la pregunta..." };
          }
          return {
            view: "options",
            title: `🔥 Apuesta Final · ${this.state.currentQ.cat}`,
            subtitle: "¿Cuántos puntos te juegas en esta pregunta?",
            options: ["💰 Apostar 100 pts (Seguro)", "🔥 Apostar 250 pts (Valiente)", "💀 Apostar 500 pts (Todo o nada)"],
          };
        }
        // Robapuntos: Pick victim
        if (this.phase === "BUZZ_STEAL_PICK") {
          if (player.id === this.state.stealerId) {
            return {
              view: "vote_player",
              title: "🏴‍☠️ ¡ROBA 200 PUNTOS!",
              subtitle: "Elige a qué rival quieres quitarle 200 puntos",
              players: activePlayers.filter((p) => p.id !== player.id),
              votedId: null,
            };
          }
          const st = this.host.getPlayerById(this.state.stealerId);
          return {
            view: "waiting",
            title: `🏴‍☠️ ${st ? st.name : "Alguien"} va a robar puntos`,
            subtitle: "¡Reza para que no te elija a ti!",
          };
        }
        // Pasa la Bomba!
        if (this.phase === "BUZZ_BOMB") {
          if (player.id === this.state.bombHolderId) {
            return {
              view: "buzz_handset",
              handsetMode: "colors",
              title: "💣 ¡TIENES LA BOMBA! PULSA EL COLOR",
              subtitle: this.state.currentQ.q,
              options: this.state.currentQ.options,
              urgent: true,
            };
          }
          const holder = this.host.getPlayerById(this.state.bombHolderId);
          return {
            view: "waiting",
            title: `💣 La bomba la tiene ${holder ? holder.name : "..."}`,
            subtitle: "¡Prepárate por si te la pasa en cualquier segundo!",
          };
        }
        // Pulsador Clásico -> Authentic PS2 Buzz Handset (Red dome active -> then 4 colors active!)
        if (this.phase === "BUZZ_OPEN") {
          const locked = this.state.lockedOut && this.state.lockedOut.has(player.id);
          return {
            view: "buzz_handset",
            handsetMode: "buzz",
            title: this.state.currentQ.cat || "🔴 BUZZ!",
            subtitle: locked ? "Ya fallaste esta ronda — espera a la siguiente" : "¡PULSA EL BOTÓN ROJO ANTES QUE NADIE!",
            options: this.state.currentQ.options,
            disabled: locked,
          };
        }
        if (this.phase === "BUZZ_ANSWER") {
          if (this.state.buzzedPlayerId === player.id) {
            return {
              view: "buzz_handset",
              handsetMode: "colors",
              title: "🔴 ¡HAS PULSADO! ELIGE COLOR",
              subtitle: this.state.currentQ.q,
              options: this.state.currentQ.options,
            };
          }
          const winner = this.host.getPlayerById(this.state.buzzedPlayerId);
          return {
            view: "waiting",
            title: `⚡ ${winner ? winner.name : "Alguien"} pulsó primero`,
            subtitle: "Esperando su respuesta...",
          };
        }
        return { view: "waiting", title: "Buzz!", subtitle: "Mira la TV para el resultado" };
      }

      if (effMode === "impostor") {
        const isImp = this.state.impostorIds && this.state.impostorIds.includes(player.id);
        if (this.phase === "IMP_ROLES" || this.phase === "IMP_DISCUSS") {
          return {
            view: "secret_card",
            title: isImp ? "🕵️ ERES EL IMPOSTOR" : "🤫 PALABRA SECRETA",
            secret: isImp ? `Pista: ${this.state.card.hint}` : this.state.card.word,
            badge: isImp ? "Finge que conoces la palabra" : `Categoría: ${this.state.card.cat}`,
            danger: isImp,
          };
        }
        if (this.phase === "IMP_VOTE") {
          const voted = this.state.votes && this.state.votes[player.id];
          return {
            view: "vote_player",
            title: "¿Quién es el Impostor?",
            subtitle: voted ? "Voto enviado ✅ Esperando al resto..." : "Vota al jugador más sospechoso",
            players: activePlayers.filter((p) => p.id !== player.id),
            votedId: voted || null,
          };
        }
        return { view: "waiting", title: "El Impostor", subtitle: "Mira la TV para la revelación" };
      }

      if (effMode === "most_likely") {
        if (this.phase === "ML_VOTE") {
          const voted = this.state.votes && this.state.votes[player.id];
          return {
            view: "vote_player",
            title: "¿Quién es más probable?",
            subtitle: voted ? "Voto registrado ✅" : this.state.prompt.text,
            players: activePlayers,
            votedId: voted || null,
          };
        }
        return { view: "waiting", title: "Resultado en TV", subtitle: "¡Mira quién ha sido señalado!" };
      }

      if (effMode === "pueblo_duerme") {
        const role = this.state.roles && this.state.roles[player.id];
        const alive = player.alive !== false;
        if (!alive) {
          return { view: "waiting", title: "👻 Estás eliminado", subtitle: "Guarda silencio y mira cómo termina el pueblo" };
        }
        if (this.phase === "PD_ROLES") {
          return {
            view: "secret_card",
            title: `Tu rol: ${role.icon} ${role.name}`,
            secret: role.desc,
            badge: role.team === "lobos" ? "Equipo Lobos" : "Equipo Pueblo",
            danger: role.team === "lobos",
          };
        }
        if (this.phase === "PD_NIGHT") {
          if (role.id === "lobo") {
            const picked = this.state.nightKill[player.id];
            return {
              view: "vote_player",
              title: "🐺 Noche — Elige víctima",
              subtitle: picked ? "Víctima marcada ✅" : "¿A quién atacan los lobos esta noche?",
              players: activePlayers.filter((p) => p.alive && p.id !== player.id),
              votedId: picked || null,
            };
          }
          if (role.id === "medico") {
            return {
              view: "vote_player",
              title: "🩺 Noche — Protege a alguien",
              subtitle: this.state.nightSave ? "Protección lista ✅" : "Elige a quién salvar esta noche",
              players: activePlayers.filter((p) => p.alive),
              votedId: this.state.nightSave || null,
            };
          }
          if (role.id === "vidente") {
            if (this.state.seerResult) {
              return {
                view: "secret_card",
                title: "🔮 Visión nocturna",
                secret: this.state.seerResult,
                badge: "Solo tú puedes ver esto",
                danger: false,
              };
            }
            return {
              view: "vote_player",
              title: "🔮 Noche — Investiga a un jugador",
              subtitle: "Descubre si es Lobo o del Pueblo",
              players: activePlayers.filter((p) => p.alive && p.id !== player.id),
              votedId: null,
            };
          }
          return { view: "waiting", title: "🌙 El pueblo duerme...", subtitle: "Cierra los ojos o finge tocar la pantalla para despistar" };
        }
        if (this.phase === "PD_VOTE") {
          const voted = this.state.dayVotes && this.state.dayVotes[player.id];
          return {
            view: "vote_player",
            title: "☀️ Votación del Pueblo",
            subtitle: voted ? "Voto enviado ✅" : "¿A quién expulsáis hoy?",
            players: activePlayers.filter((p) => p.alive && p.id !== player.id),
            votedId: voted || null,
          };
        }
        return { view: "waiting", title: "Pueblo Duerme", subtitle: "Atentos a la TV..." };
      }

      if (effMode === "pinturillo") {
        if (this.phase === "DRAW_ACTIVE") {
          if (player.id === this.state.drawerId) {
            return {
              view: "draw",
              title: `🎨 Dibuja: ${this.state.word.word}`,
              subtitle: "Dibuja con el dedo — sale en vivo en la TV",
            };
          }
          const guessed = this.state.guessedIds && this.state.guessedIds.includes(player.id);
          return {
            view: "guess_input",
            title: guessed ? "✅ ¡ACERTASTE!" : "🎨 ¡Adivina el dibujo!",
            subtitle: guessed
              ? "Esperando al resto de jugadores..."
              : `Pista: ${this.state.word.word.replace(/[^\s]/g, "_ ")}`,
            disabled: guessed,
          };
        }
        return { view: "waiting", title: "Pinturillo", subtitle: "Mira la TV para el siguiente turno" };
      }

      if (effMode === "gartic") {
        if (this.phase === "GARTIC_PROMPT") {
          const done = Boolean(this.state.submissions && this.state.submissions[player.id]);
          return {
            view: "text_prompt",
            title: "📝 Escribe una frase loca",
            subtitle: done ? "¡Frase enviada! Esperando al resto..." : "Ej: 'Un gato cocinando paella en Marte'",
            disabled: done,
            placeholder: "Escribe tu frase...",
          };
        }
        if (this.phase === "GARTIC_DRAW") {
          const done = Boolean(this.state.submissions && this.state.submissions[player.id]);
          const assigned = (this.state.assignments && this.state.assignments[player.id]) || "Algo misterioso";
          return {
            view: "draw_submit",
            title: `🎨 Dibuja: "${assigned}"`,
            subtitle: done ? "Dibujo enviado ✅" : "Haz tu dibujo con el dedo y pulsa Enviar",
            disabled: done,
          };
        }
        if (this.phase === "GARTIC_GUESS") {
          const done = Boolean(this.state.submissions && this.state.submissions[player.id]);
          const img = (this.state.assignments && this.state.assignments[player.id]) || "";
          return {
            view: "guess_image",
            title: "🤔 ¿Qué es este dibujo?",
            subtitle: done ? "Respuesta enviada ✅" : "Describe lo que ves en la imagen",
            image: img,
            disabled: done,
          };
        }
        return { view: "waiting", title: "Gartic Phone", subtitle: "¡Mira el álbum en la TV!" };
      }

      if (effMode === "tap_frenzy") {
        if (this.phase === "TAP_ACTIVE") {
          return {
            view: "tap_frenzy",
            title: "👆 ¡DEDOS DE RAYO!",
            subtitle: "¡Toca el botón SIN PARAR durante 10 segundos!",
            count: (this.state.taps && this.state.taps[player.id]) || 0,
          };
        }
        return { view: "waiting", title: "Dedos de Rayo", subtitle: "Mira la TV para el ganador" };
      }

      if (effMode === "drink") {
        const card = this.state.card;
        if (!card) return { view: "waiting", title: "Drink!", subtitle: "Preparando ronda..." };
        if (this.phase === "DRINK_SPEED") {
          const pressed = this.state.pressOrder && this.state.pressOrder.some((x) => x.id === player.id);
          return {
            view: "buzzer",
            title: card.interactive === "speed_first" ? "⚡ ¡PULSA PRIMERO!" : "💣 ¡NO SEAS EL ÚLTIMO!",
            subtitle: pressed ? "¡Pulsado! Esperando al resto..." : "¡Toca ya el botón!",
            disabled: pressed,
            accent: "#f97316",
          };
        }
        if (this.phase === "DRINK_VOTE") {
          const voted = this.state.votes && this.state.votes[player.id];
          return {
            view: "vote_player",
            title: "🍻 ¿Quién bebe?",
            subtitle: voted ? "Voto enviado ✅" : card.text,
            players: activePlayers,
            votedId: voted || null,
          };
        }
        if (this.phase === "DRINK_CARD") {
          if (card.kind === "yo_nunca") {
            const drank = this.state.drankIds && this.state.drankIds.has(player.id);
            return {
              view: "drink_confirm",
              title: "🍻 Yo Nunca...",
              subtitle: card.text,
              buttonLabel: drank ? "¡Trago contado! 🍺" : `¡Yo sí! Bebo ${card.sips} trago(s)`,
              disabled: drank,
            };
          }
          if (card.kind === "verdad_o_trago" && this.state.targetId === player.id) {
            return {
              view: "options",
              title: "🔥 ¡Te toca, Verdad o Trago!",
              subtitle: card.text,
              options: ["✅ Confieso la verdad", `🍻 Prefiero beber ${card.sips} tragos`],
            };
          }
          return {
            view: "drink_confirm",
            title: "🍻 Drink! Previas",
            subtitle: card.text,
            buttonLabel: "🍺 Sumar 1 trago a mi contador",
            disabled: false,
          };
        }
      }

      return { view: "waiting", title: "Partydea", subtitle: "Mira la pantalla de la TV" };
    }

    // ==================== 1. BUZZ! EL CONCURSO (5 MODOS CLÁSICOS) ====================
    _pullBuzzQuestion() {
      if (!this.state.deck || this.state.deck.length === 0) {
        this.state.deck = shuffle(window.PartyContent.getPool("buzz"));
      }
      return this.state.deck.shift();
    }

    nextBuzzRound() {
      this.clearTimer();
      this.round++;
      if (this.round > this.maxRounds) return this.showPodium();

      const kind =
        this.gameId === "popurri"
          ? this.round % 2 === 0
            ? "fastest"
            : "classic"
          : (this.state.schedule && this.state.schedule[this.round - 1]) || "fastest";

      this.state.buzzKind = kind;
      this.state.buzzRoundName = BUZZ_ROUND_META[kind]?.name || "⚡ Buzz!";
      this.setRoundBadge(`${this.round}/${this.maxRounds} · ${this.state.buzzRoundName}`);
      if (window.PartyAudio) window.PartyAudio.playRoundIntro();

      if (kind === "bomb") {
        this.startBuzzBombRound();
      } else if (kind === "bet") {
        this.startBuzzBetRound();
      } else if (kind === "fastest" || kind === "steal") {
        this.startBuzzAllVoteRound(kind);
      } else {
        this.startBuzzClassicRound();
      }
    }

    // --- Buzz Mode A & C: Dedo Más Veloz + Robapuntos (Everyone votes on colored Buzz buttons!) ---
    startBuzzAllVoteRound(kind) {
      this.state.currentQ = this._pullBuzzQuestion();
      this.state.answers = {};
      this.state.openedAt = performance.now();
      this.phase = "BUZZ_ALL_VOTE";

      const q = this.state.currentQ;
      const humans = this.getHumanPlayers();
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="buzz-top-pills">
            <span class="pill-badge">${escapeHtml(this.state.buzzRoundName)}</span>
            <span class="pill-badge alt">${escapeHtml(q.cat || "Cultura General")}</span>
          </div>
          <h2 class="game-question">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options
              .map(
                (opt, idx) =>
                  `<div class="buzz-opt ${colors[idx]}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`
              )
              .join("")}
          </div>
          <div class="buzz-banner" id="buzz-vote-progress">
            ${kind === "steal" ? "🏴‍☠️ El más rápido en acertar ROBA 200 pts · " : "⚡ ¡Responde rápido en tu móvil! · "}0 / ${humans.length} respuestas
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(16),
        (t) => this.setTimerBadge(t),
        () => this.revealBuzzAllVote(),
        true
      );
    }

    // --- Buzz Mode E: Apuesta Final (Bet before seeing the question!) ---
    startBuzzBetRound() {
      this.state.currentQ = this._pullBuzzQuestion();
      this.state.bets = {};
      this.state.answers = {};
      this.phase = "BUZZ_BET";

      const humans = this.getHumanPlayers();
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="pill-badge">🔥 APUESTA FINAL (TODO O NADA)</div>
          <div class="big-emoji">💰</div>
          <h2 class="stage-title">Categoría: ${escapeHtml(this.state.currentQ.cat || "Cultura General")}</h2>
          <p class="stage-sub">Elige en tu móvil cuántos puntos apuestas ANTES de ver la pregunta.</p>
          <div class="vote-progress-pill" id="buzz-bet-progress">0 / ${humans.length} apuestas</div>
        </div>
      `;
      this.broadcastAllMobileStates();
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      this.startTimer(
        this.scaledSec(12),
        (t) => this.setTimerBadge(t),
        () => this._launchBuzzBetQuestion(),
        false
      );
    }

    _launchBuzzBetQuestion() {
      this.clearTimer();
      this.host.getActivePlayers().forEach((p) => {
        if (this.state.bets[p.id] === undefined) this.state.bets[p.id] = 100;
      });
      this.state.openedAt = performance.now();
      this.phase = "BUZZ_ALL_VOTE";
      const q = this.state.currentQ;
      const humans = this.getHumanPlayers();
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="buzz-top-pills">
            <span class="pill-badge">🔥 APUESTA FINAL</span>
            <span class="pill-badge alt">${escapeHtml(q.cat || "Cultura")}</span>
          </div>
          <h2 class="game-question">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options
              .map(
                (opt, idx) =>
                  `<div class="buzz-opt ${colors[idx]}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`
              )
              .join("")}
          </div>
          <div class="buzz-banner" id="buzz-vote-progress">🔥 Si aciertas ganas tu apuesta, si fallas la pierdes · 0 / ${humans.length}</div>
        </div>
      `;
      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(16),
        (t) => this.setTimerBadge(t),
        () => this.revealBuzzAllVote(),
        true
      );
    }

    revealBuzzAllVote() {
      this.clearTimer();
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");

      const q = this.state.currentQ;
      const kind = this.state.buzzKind;
      const entries = Object.entries(this.state.answers)
        .map(([pid, data]) => ({ player: this.host.getPlayerById(pid), ...data }))
        .filter((e) => e.player)
        .sort((a, b) => a.ms - b.ms);

      const correctEntries = entries.filter((e) => e.index === q.answer);
      const speedAwards = [300, 220, 160, 120];

      if (kind === "bet") {
        entries.forEach((e) => {
          const bet = this.state.bets[e.player.id] || 100;
          if (e.index === q.answer) e.player.score += bet;
          else e.player.score = Math.max(0, e.player.score - bet);
        });
      } else {
        correctEntries.forEach((e, rank) => {
          const pts = speedAwards[Math.min(rank, speedAwards.length - 1)];
          e.player.score += pts;
          e.awarded = pts;
        });
      }

      if (correctEntries.length > 0 && window.PartyAudio) window.PartyAudio.playCorrect();
      else if (window.PartyAudio) window.PartyAudio.playWrong();

      // If Robapuntos and there's a fastest correct winner + at least 1 other player -> pick victim!
      if (kind === "steal" && correctEntries.length > 0 && this.host.getActivePlayers().length >= 2) {
        const stealer = correctEntries[0].player;
        this.state.stealerId = stealer.id;
        this.phase = "BUZZ_STEAL_PICK";
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="result-headline ok">🏴‍☠️ ¡${escapeHtml(stealer.name)} acertó más rápido (${(correctEntries[0].ms / 1000).toFixed(2)}s)!</div>
            <h2 class="stage-title">${stealer.avatar} ${escapeHtml(stealer.name)} está eligiendo a quién ROBAR 200 pts...</h2>
            <p class="stage-sub">Respuesta correcta: <strong>${escapeHtml(q.options[q.answer])}</strong></p>
            <div class="stage-actions">
              <button class="tv-btn secondary focusable" id="btn-steal-skip" data-autofocus="true">Saltar robo ▶</button>
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        document.getElementById("btn-steal-skip").onclick = () => this._advanceAfterBuzz();
        window.PartyDPad.setScope("#screen-game", true);
        return;
      }

      this.phase = "BUZZ_REVEAL";
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const summary =
        correctEntries.length > 0
          ? correctEntries
              .slice(0, 4)
              .map(
                (e) =>
                  `<span class="turn-chip" style="--pcol:${e.player.color}">${e.player.avatar} ${escapeHtml(e.player.name)} · ${(e.ms / 1000).toFixed(2)}s ${
                    kind === "bet" ? `(+${this.state.bets[e.player.id] || 100})` : `(+${e.awarded})`
                  }</span>`
              )
              .join("")
          : `<span class="small-muted">Nadie acertó esta pregunta 😅</span>`;

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="result-headline ${correctEntries.length ? "ok" : "bad"}">
            ${correctEntries.length ? `🎉 ${correctEntries.length} acierto(s)!` : "❌ ¡Nadie acertó!"}
          </div>
          <div class="buzz-options-grid">
            ${q.options
              .map(
                (opt, idx) =>
                  `<div class="buzz-opt ${colors[idx]} ${idx === q.answer ? "correct" : "dim"}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`
              )
              .join("")}
          </div>
          <div class="turn-chips">${summary}</div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => this._advanceAfterBuzz();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // --- Buzz Mode B: Pulsador Clásico (Giant Buzzer + Steal Rebound) ---
    startBuzzClassicRound() {
      this.state.currentQ = this._pullBuzzQuestion();
      this.state.lockedOut = new Set();
      this.state.buzzedPlayerId = null;
      this.state.openedAt = performance.now();
      this.phase = "BUZZ_OPEN";
      this.renderBuzzClassicOpen();
      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(16),
        (t) => this.setTimerBadge(t),
        () => this.revealBuzzClassic(null, false),
        true
      );
    }

    renderBuzzClassicOpen() {
      const q = this.state.currentQ;
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="buzz-top-pills">
            <span class="pill-badge">🔴 PULSADOR CLÁSICO</span>
            <span class="pill-badge alt">${escapeHtml(q.cat || "Cultura General")}</span>
          </div>
          <h2 class="game-question">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt ${colors[idx]}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          <div class="buzz-banner pulse-glow">🔴 ¡PULSA EL BUZZER EN TU MÓVIL ANTES QUE NADIE!</div>
        </div>
      `;
    }

    // --- Buzz Mode D: Pasa la Bomba! (Hot-Potato Bomb) ---
    startBuzzBombRound() {
      const humans = this.getHumanPlayers();
      this.state.bombOrder = shuffle(humans);
      this.state.bombIdx = 0;
      this.state.bombHolderId = this.state.bombOrder[0].id;
      this.state.bombPasses = 0;
      this.state.currentQ = this._pullBuzzQuestion();
      this.phase = "BUZZ_BOMB";

      const fuseSec = this.scaledSec(20 + Math.floor(Math.random() * 11));
      if (window.PartyAudio) window.PartyAudio.setMusicMode("bomb");
      this._renderBuzzBomb();
      this.broadcastAllMobileStates();

      this.startTimer(
        fuseSec,
        (t) => {
          this.setTimerBadge(t);
          if (window.PartyAudio) window.PartyAudio.playTick(t <= 6);
        },
        () => this._explodeBuzzBomb(),
        false
      );
    }

    _renderBuzzBomb() {
      const holder = this.host.getPlayerById(this.state.bombHolderId);
      const q = this.state.currentQ;
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage bomb-card">
          <div class="buzz-winner-strip" style="--pcol:#ef4444">
            <span class="avatar-lg">💣</span>
            <div>
              <div class="buzz-who">¡LA BOMBA LA TIENE ${holder ? holder.avatar + " " + escapeHtml(holder.name) : "..."}!</div>
              <div class="buzz-ms">Pases seguidos: ${this.state.bombPasses} · Acierta para pasarla</div>
            </div>
          </div>
          <h2 class="game-question">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt ${colors[idx]}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
        </div>
      `;
    }

    _explodeBuzzBomb() {
      this.clearTimer();
      this.setTimerBadge(null);
      this.phase = "BUZZ_REVEAL";
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playBombExplode();
      }
      const loser = this.host.getPlayerById(this.state.bombHolderId);
      if (loser) loser.score = Math.max(0, loser.score - 200);
      this.host.getActivePlayers().forEach((p) => {
        if (!loser || p.id !== loser.id) p.score += 100;
      });

      this.stageEl.innerHTML = `
        <div class="game-card center-stage bomb-card">
          <div class="big-emoji">💥💣</div>
          <div class="result-headline bad">¡BOOOOM! Le explotó a ${loser ? loser.avatar + " " + escapeHtml(loser.name) : "..."} (-200 pts)</div>
          <p class="stage-sub">El resto de jugadores sobreviven y ganan +100 pts (tras ${this.state.bombPasses} pases).</p>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => this._advanceAfterBuzz();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _onBuzzAction(player, msg) {
      // Bet selection
      if (this.phase === "BUZZ_BET" && msg.action === "option") {
        const amounts = [100, 250, 500];
        this.state.bets[player.id] = amounts[Number(msg.index)] || 100;
        if (window.PartyAudio) window.PartyAudio.playVote();
        this.syncPlayer(player);
        const humans = this.getHumanPlayers();
        const done = Object.keys(this.state.bets).length;
        const el = document.getElementById("buzz-bet-progress");
        if (el) el.textContent = `${done} / ${humans.length} apuestas`;
        if (done >= humans.length) this._launchBuzzBetQuestion();
        return;
      }

      // Simultaneous 4-button answer (Dedo Más Veloz / Robapuntos / Apuesta)
      if (this.phase === "BUZZ_ALL_VOTE" && msg.action === "option") {
        if (this.state.answers[player.id] !== undefined) return;
        const ms = Math.max(15, Math.round(performance.now() - this.state.openedAt));
        this.state.answers[player.id] = { index: Number(msg.index), ms };
        if (window.PartyAudio) window.PartyAudio.playVote();
        this.syncPlayer(player);
        const humans = this.getHumanPlayers();
        const done = Object.keys(this.state.answers).length;
        const el = document.getElementById("buzz-vote-progress");
        if (el) el.textContent = `⚡ ${done} / ${humans.length} respuestas recibidas`;
        if (done >= humans.length) this.revealBuzzAllVote();
        return;
      }

      // Robapuntos victim pick
      if (this.phase === "BUZZ_STEAL_PICK" && msg.action === "vote" && player.id === this.state.stealerId) {
        const victim = this.host.getPlayerById(msg.targetId);
        if (!victim) return;
        const stolen = Math.min(200, victim.score);
        victim.score -= stolen;
        player.score += Math.max(100, stolen);
        if (window.PartyAudio) window.PartyAudio.playSteal();
        this.phase = "BUZZ_REVEAL";
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="big-emoji">🏴‍☠️💰</div>
            <h2 class="stage-title">¡${player.avatar} ${escapeHtml(player.name)} le robó ${Math.max(100, stolen)} pts a ${victim.avatar} ${escapeHtml(victim.name)}!</h2>
            <div class="stage-actions">
              <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        document.getElementById("btn-game-next").onclick = () => this._advanceAfterBuzz();
        window.PartyDPad.setScope("#screen-game", true);
        return;
      }

      // Pasa la Bomba answer
      if (this.phase === "BUZZ_BOMB" && msg.action === "option" && player.id === this.state.bombHolderId) {
        const chosen = Number(msg.index);
        if (chosen === this.state.currentQ.answer) {
          this.state.bombPasses++;
          this.state.bombIdx = (this.state.bombIdx + 1) % this.state.bombOrder.length;
          this.state.bombHolderId = this.state.bombOrder[this.state.bombIdx].id;
          this.state.currentQ = this._pullBuzzQuestion();
          if (window.PartyAudio) window.PartyAudio.playBombPass();
          this._renderBuzzBomb();
          this.broadcastAllMobileStates();
        } else {
          if (window.PartyAudio) window.PartyAudio.playWrong();
          this.state.currentQ = this._pullBuzzQuestion();
          this._renderBuzzBomb();
          this.broadcastAllMobileStates();
        }
        return;
      }

      // Pulsador Clásico
      if (this.phase === "BUZZ_OPEN" && msg.action === "buzz") {
        if (this.state.lockedOut.has(player.id)) return;
        this.state.buzzedPlayerId = player.id;
        this.state.buzzReactionMs = Math.max(12, Math.round(performance.now() - this.state.openedAt));
        this.phase = "BUZZ_ANSWER";
        if (window.PartyAudio) window.PartyAudio.playBuzz();

        const q = this.state.currentQ;
        const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
        this.stageEl.innerHTML = `
          <div class="game-card buzz-stage">
            <div class="buzz-winner-strip" style="--pcol:${player.color}">
              <span class="avatar-lg">${player.avatar}</span>
              <div>
                <div class="buzz-who">🔴 ¡${escapeHtml(player.name)} PULSÓ PRIMERO!</div>
                <div class="buzz-ms">Reacción: ${(this.state.buzzReactionMs / 1000).toFixed(2)}s</div>
              </div>
            </div>
            <h2 class="game-question">${escapeHtml(q.q)}</h2>
            <div class="buzz-options-grid">
              ${q.options.map((opt, idx) => `<div class="buzz-opt ${colors[idx]}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        this.startTimer(
          this.scaledSec(10),
          (t) => this.setTimerBadge(t),
          () => this._handleBuzzWrong(player),
          true
        );
      } else if (this.phase === "BUZZ_ANSWER" && msg.action === "option" && player.id === this.state.buzzedPlayerId) {
        const chosen = Number(msg.index);
        if (chosen === this.state.currentQ.answer) {
          this.clearTimer();
          player.score += 250;
          if (window.PartyAudio) window.PartyAudio.playCorrect();
          this.revealBuzzClassic(player, true);
        } else {
          this._handleBuzzWrong(player);
        }
      }
    }

    _handleBuzzWrong(player) {
      this.clearTimer();
      player.score = Math.max(0, player.score - 75);
      this.state.lockedOut.add(player.id);
      if (window.PartyAudio) window.PartyAudio.playWrong();

      const remaining = this.getHumanPlayers().filter((p) => !this.state.lockedOut.has(p.id));
      if (remaining.length > 0) {
        this.state.buzzedPlayerId = null;
        this.state.openedAt = performance.now();
        this.phase = "BUZZ_OPEN";
        this.renderBuzzClassicOpen();
        const banner = this.stageEl.querySelector(".buzz-banner");
        if (banner) banner.textContent = `❌ ${player.name} falló (-75 pts) — ¡REBOTA! Pulsa para robar`;
        this.broadcastAllMobileStates();
        this.startTimer(
          this.scaledSec(10),
          (t) => this.setTimerBadge(t),
          () => this.revealBuzzClassic(null, false),
          true
        );
      } else {
        this.revealBuzzClassic(player, false);
      }
    }

    revealBuzzClassic(player, correct) {
      this.clearTimer();
      this.phase = "BUZZ_REVEAL";
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      const q = this.state.currentQ;
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="result-headline ${correct ? "ok" : "bad"}">
            ${correct ? `🎉 ¡CORRECTO, ${escapeHtml(player.name)}! (+250 pts)` : "⏱ Nadie acertó esta ronda"}
          </div>
          <h2 class="game-question">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options
              .map(
                (opt, idx) =>
                  `<div class="buzz-opt ${colors[idx]} ${idx === q.answer ? "correct" : "dim"}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`
              )
              .join("")}
          </div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => this._advanceAfterBuzz();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _advanceAfterBuzz() {
      if (this.gameId === "popurri") this.nextPopurriRound();
      else this.nextBuzzRound();
    }

    // ==================== 2. EL IMPOSTOR ====================
    nextImpostorRound() {
      this.round++;
      if (this.round > this.maxRounds || this.state.deck.length === 0) return this.showPodium();
      const players = this.host.getActivePlayers();
      const shuffled = shuffle(players);
      const impCount = players.length >= 6 ? 2 : 1;
      this.state.impostorIds = shuffled.slice(0, impCount).map((p) => p.id);
      this.state.card = this.state.deck.shift();
      this.state.votes = {};
      this.state.turnOrder = shuffle(players);
      this.phase = "IMP_ROLES";
      this.setRoundBadge(`Ronda ${this.round} / ${this.maxRounds}`);

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">🕵️</div>
          <h2 class="stage-title">¡Mirad vuestros móviles en secreto!</h2>
          <p class="stage-sub">Categoría: <strong>${escapeHtml(this.state.card.cat)}</strong> · Hay ${impCount} Impostor${impCount > 1 ? "es" : ""}.</p>
          <div class="turn-chips">
            ${this.state.turnOrder.map((p, i) => `<div class="turn-chip" style="--pcol:${p.color}"><span>${i + 1}.</span> ${p.avatar} ${escapeHtml(p.name)}</div>`).join("")}
          </div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-imp-vote" data-autofocus="true">🗳️ Pasar a Votación</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-imp-vote").onclick = () => this.startImpostorVote();
      window.PartyDPad.setScope("#screen-game", true);
      this.startTimer(
        this.scaledSec(65),
        (t) => this.setTimerBadge(t),
        () => this.startImpostorVote()
      );
    }

    startImpostorVote() {
      this.clearTimer();
      this.phase = "IMP_VOTE";
      this.state.votes = {};
      const humans = this.getHumanPlayers();
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">🗳️</div>
          <h2 class="stage-title">¡HORA DE VOTAR AL IMPOSTOR!</h2>
          <p class="stage-sub">Elegid desde el móvil quién creéis que está mintiendo.</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${humans.length} votos</div>
          <div class="stage-actions">
            <button class="tv-btn secondary focusable" id="btn-imp-reveal" data-autofocus="true">Revelar ahora</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-imp-reveal").onclick = () => this.revealImpostor();
      window.PartyDPad.setScope("#screen-game", true);
      this.startTimer(
        this.scaledSec(30),
        (t) => this.setTimerBadge(t),
        () => this.revealImpostor(),
        true
      );
    }

    _onImpostorAction(player, msg) {
      if (this.phase === "IMP_VOTE" && msg.action === "vote") {
        this.state.votes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const total = Object.keys(this.state.votes).length;
        const needed = this.getHumanPlayers().length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${needed} votos`;
        if (window.PartyAudio) window.PartyAudio.playVote();
        if (total >= needed) this.revealImpostor();
      }
    }

    revealImpostor() {
      this.clearTimer();
      this.phase = "IMP_RESULT";
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");

      const counts = {};
      Object.values(this.state.votes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      let topId = null, topVotes = -1;
      for (const [tid, c] of Object.entries(counts)) {
        if (c > topVotes) { topVotes = c; topId = tid; }
      }

      const caught = topId && this.state.impostorIds.includes(topId);
      const impostors = this.state.impostorIds.map((id) => this.host.getPlayerById(id)).filter(Boolean);

      if (caught) {
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        this.host.getActivePlayers().forEach((p) => {
          if (!this.state.impostorIds.includes(p.id)) p.score += 150;
        });
      } else {
        if (window.PartyAudio) window.PartyAudio.playWrong();
        impostors.forEach((p) => (p.score += 250));
      }

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="result-headline ${caught ? "ok" : "bad"}">
            ${caught ? "🎉 ¡IMPOSTOR CAZADO! (+150 pts)" : "😈 ¡EL IMPOSTOR ESCAPÓ! (+250 pts)"}
          </div>
          <h2 class="stage-title">Era: ${impostors.map((p) => `${p.avatar} ${escapeHtml(p.name)}`).join(", ")}</h2>
          <div class="secret-reveal-box">Palabra secreta: <strong>${escapeHtml(this.state.card.word)}</strong></div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () =>
        this.gameId === "popurri" ? this.nextPopurriRound() : this.nextImpostorRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 3. ¿QUIÉN ES MÁS PROBABLE? ====================
    nextMostLikelyRound() {
      this.round++;
      if (this.round > this.maxRounds || this.state.deck.length === 0) return this.showPodium();
      this.state.prompt = this.state.deck.shift();
      this.state.votes = {};
      this.phase = "ML_VOTE";
      this.setRoundBadge(`Ronda ${this.round} / ${this.maxRounds}`);
      const humans = this.getHumanPlayers();

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="pill-badge">${this.state.prompt.spicy ? "🌶️ Picante" : window.PartyContent.getGenBadge(this.state.prompt.gen)}</div>
          <h2 class="game-question">${escapeHtml(this.state.prompt.text)}</h2>
          <div id="vote-progress" class="vote-progress-pill">0 / ${humans.length} votos</div>
          <div class="stage-actions">
            <button class="tv-btn secondary focusable" id="btn-ml-reveal" data-autofocus="true">Mostrar resultados</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-ml-reveal").onclick = () => this.revealMostLikely();
      window.PartyDPad.setScope("#screen-game", true);
      this.startTimer(
        this.scaledSec(22),
        (t) => this.setTimerBadge(t),
        () => this.revealMostLikely(),
        true
      );
    }

    _onMostLikelyAction(player, msg) {
      if (this.phase === "ML_VOTE" && msg.action === "vote") {
        this.state.votes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const total = Object.keys(this.state.votes).length;
        const needed = this.getHumanPlayers().length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${needed} votos`;
        if (window.PartyAudio) window.PartyAudio.playVote();
        if (total >= needed) this.revealMostLikely();
      }
    }

    revealMostLikely() {
      this.clearTimer();
      this.phase = "ML_REVEAL";
      this.setTimerBadge(null);
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playCorrect();
      }

      const counts = {};
      Object.values(this.state.votes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      const ranked = this.host
        .getActivePlayers()
        .map((p) => ({ player: p, votes: counts[p.id] || 0 }))
        .sort((a, b) => b.votes - a.votes);
      const maxV = ranked[0] ? ranked[0].votes : 0;
      const topIds = ranked.filter((r) => r.votes === maxV && maxV > 0).map((r) => r.player.id);

      for (const [voterId, targetId] of Object.entries(this.state.votes)) {
        if (topIds.includes(targetId)) {
          const vp = this.host.getPlayerById(voterId);
          if (vp) vp.score += 100;
        }
      }

      const winner = ranked[0] && ranked[0].votes > 0 ? ranked[0].player : null;
      const totalVotes = Math.max(1, Object.keys(this.state.votes).length);

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="stage-sub">${escapeHtml(this.state.prompt.text)}</div>
          <h2 class="stage-title">${winner ? `👑 ${winner.avatar} ${escapeHtml(winner.name)} se lleva la corona!` : "Sin votos esta ronda"}</h2>
          <div class="bars-list">
            ${ranked
              .slice(0, 5)
              .map(
                (r) => `
              <div class="bar-row">
                <div class="bar-name">${r.player.avatar} ${escapeHtml(r.player.name)}</div>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.round((r.votes / totalVotes) * 100)}%; background:${r.player.color}"></div></div>
                <div class="bar-val">${r.votes}</div>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () =>
        this.gameId === "popurri" ? this.nextPopurriRound() : this.nextMostLikelyRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 4. PUEBLO DUERME ====================
    startPuebloDuerme() {
      const players = shuffle(this.host.getActivePlayers());
      players.forEach((p) => (p.alive = true));
      const roles = {};
      const wolfCount = players.length >= 6 ? 2 : 1;

      players.forEach((p, idx) => {
        if (idx < wolfCount) {
          roles[p.id] = { id: "lobo", name: "Lobo", icon: "🐺", team: "lobos", desc: "Por la noche eliges a quién devorar. De día disimula." };
        } else if (idx === wolfCount && players.length >= 4) {
          roles[p.id] = { id: "medico", name: "Médico", icon: "🩺", team: "pueblo", desc: "Cada noche proteges a una persona del ataque de los lobos." };
        } else if (idx === wolfCount + 1 && players.length >= 4) {
          roles[p.id] = { id: "vidente", name: "Vidente", icon: "🔮", team: "pueblo", desc: "Cada noche investigas a un jugador para ver si es Lobo." };
        } else {
          roles[p.id] = { id: "aldeano", name: "Aldeano", icon: "🏡", team: "pueblo", desc: "Observa, debate y vota para expulsar a los lobos." };
        }
      });

      this.state.roles = roles;
      this.state.nightNum = 0;
      this.phase = "PD_ROLES";
      this.setRoundBadge("Reparto de Roles");
      this.setTimerBadge(null);

      this.stageEl.innerHTML = `
        <div class="game-card center-stage night-card">
          <div class="big-emoji">🌙</div>
          <h2 class="stage-title">Pueblo Duerme — Mirad vuestros roles</h2>
          <p class="stage-sub">Cada jugador tiene su identidad secreta en su móvil. ¡Que nadie mire tu pantalla!</p>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-pd-night" data-autofocus="true">🌙 Comenzar la Noche 1</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-night").onclick = () => this.startPuebloNight();
      window.PartyDPad.setScope("#screen-game", true);
    }

    startPuebloNight() {
      this.clearTimer();
      this.state.nightNum++;
      this.state.nightKill = {};
      this.state.nightSave = null;
      this.state.seerResult = null;
      this.phase = "PD_NIGHT";
      this.setRoundBadge(`Noche ${this.state.nightNum}`);
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("night");
        window.PartyAudio.playNight();
      }

      this.stageEl.innerHTML = `
        <div class="game-card center-stage night-card">
          <div class="big-emoji">🐺🌙</div>
          <h2 class="stage-title">El pueblo cierra los ojos...</h2>
          <p class="stage-sub">Lobos, Médico y Vidente: realizad vuestra acción en secreto desde el móvil.</p>
          <div id="pd-night-status" class="vote-progress-pill">Esperando acciones nocturnas...</div>
          <div class="stage-actions">
            <button class="tv-btn secondary focusable" id="btn-pd-dawn" data-autofocus="true">☀️ Amanecer ahora</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-dawn").onclick = () => this.resolvePuebloDawn();
      window.PartyDPad.setScope("#screen-game", true);
      this.startTimer(
        this.scaledSec(28),
        (t) => this.setTimerBadge(t),
        () => this.resolvePuebloDawn()
      );
    }

    _onPuebloAction(player, msg) {
      if (player.alive === false) return;
      const role = this.state.roles[player.id];
      if (this.phase === "PD_NIGHT" && msg.action === "vote") {
        if (role.id === "lobo") {
          this.state.nightKill[player.id] = msg.targetId;
          this.syncPlayer(player);
        } else if (role.id === "medico") {
          this.state.nightSave = msg.targetId;
          this.syncPlayer(player);
        } else if (role.id === "vidente" && !this.state.seerResult) {
          const t = this.host.getPlayerById(msg.targetId);
          const tr = this.state.roles[msg.targetId];
          this.state.seerResult = t && tr ? `${t.name} es ${tr.id === "lobo" ? "🐺 ¡LOBO!" : "🏡 del Pueblo"}` : "Sin visión";
          this.syncPlayer(player);
        }
        const alive = this.getHumanPlayers().filter((p) => p.alive !== false);
        const wolvesDone = alive.filter((p) => this.state.roles[p.id].id === "lobo").every((p) => this.state.nightKill[p.id]);
        const medAlive = alive.some((p) => this.state.roles[p.id].id === "medico");
        const seerAlive = alive.some((p) => this.state.roles[p.id].id === "vidente");
        if (wolvesDone && (!medAlive || this.state.nightSave) && (!seerAlive || this.state.seerResult)) {
          setTimeout(() => this.phase === "PD_NIGHT" && this.resolvePuebloDawn(), 1200);
        }
      } else if (this.phase === "PD_VOTE" && msg.action === "vote") {
        this.state.dayVotes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const aliveCount = this.getHumanPlayers().filter((p) => p.alive !== false).length;
        const done = Object.keys(this.state.dayVotes).length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${done} / ${aliveCount} votos`;
        if (window.PartyAudio) window.PartyAudio.playVote();
        if (done >= aliveCount) this.resolvePuebloDayVote();
      }
    }

    resolvePuebloDawn() {
      this.clearTimer();
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      const killTargets = Object.values(this.state.nightKill);
      const victimId = killTargets[0] || null;
      let headline = "☀️ ¡Amanece tranquilo! Nadie murió esta noche.";
      if (victimId && victimId === this.state.nightSave) {
        headline = "🩺 ¡El Médico salvó a la víctima justo a tiempo! Nadie murió.";
      } else if (victimId) {
        const vp = this.host.getPlayerById(victimId);
        if (vp) {
          vp.alive = false;
          headline = `💀 ¡Tragedia! ${vp.avatar} ${vp.name} ha sido devorado esta noche.`;
        }
      }

      if (this.checkPuebloWin(headline)) return;

      this.phase = "PD_VOTE";
      this.state.dayVotes = {};
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      const aliveHumans = this.getHumanPlayers().filter((p) => p.alive !== false);
      this.setRoundBadge(`Día ${this.state.nightNum} · Debate`);

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="result-headline">${escapeHtml(headline)}</div>
          <h2 class="stage-title">Debatid y votad desde el móvil</h2>
          <div class="turn-chips">
            ${alive.map((p) => `<div class="turn-chip" style="--pcol:${p.color}">${p.avatar} ${escapeHtml(p.name)}</div>`).join("")}
          </div>
          <div id="vote-progress" class="vote-progress-pill">0 / ${aliveHumans.length} votos</div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-pd-resolve" data-autofocus="true">Cerrar votación</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-resolve").onclick = () => this.resolvePuebloDayVote();
      window.PartyDPad.setScope("#screen-game", true);
      this.startTimer(
        this.state.debateSec || 75,
        (t) => this.setTimerBadge(t),
        () => this.resolvePuebloDayVote()
      );
    }

    resolvePuebloDayVote() {
      this.clearTimer();
      this.setTimerBadge(null);
      const counts = {};
      Object.values(this.state.dayVotes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      let topId = null, topV = 0;
      for (const [tid, c] of Object.entries(counts)) {
        if (c > topV) { topV = c; topId = tid; }
      }
      let msg = "No hubo mayoría. Nadie fue expulsado hoy.";
      if (topId) {
        const exp = this.host.getPlayerById(topId);
        const r = this.state.roles[topId];
        if (exp) {
          exp.alive = false;
          msg = `⚖️ El pueblo expulsó a ${exp.avatar} ${exp.name} — Era ${r.icon} ${r.name}!`;
        }
      }
      if (this.checkPuebloWin(msg)) return;

      this.phase = "PD_TRANSITION";
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <h2 class="stage-title">${escapeHtml(msg)}</h2>
          <p class="stage-sub">La partida continúa... llega la noche.</p>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-pd-next-night" data-autofocus="true">🌙 Siguiente Noche</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-next-night").onclick = () => this.startPuebloNight();
      window.PartyDPad.setScope("#screen-game", true);
    }

    checkPuebloWin(lastHeadline) {
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      const wolves = alive.filter((p) => this.state.roles[p.id].team === "lobos").length;
      const village = alive.length - wolves;

      if (wolves === 0 || wolves >= village) {
        const villageWon = wolves === 0;
        if (window.PartyAudio) window.PartyAudio.playWin();
        this.host.getActivePlayers().forEach((p) => {
          const team = this.state.roles[p.id].team;
          if ((villageWon && team === "pueblo") || (!villageWon && team === "lobos")) {
            p.score += 300;
          }
        });
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="stage-sub">${escapeHtml(lastHeadline)}</div>
            <div class="big-emoji">${villageWon ? "🏡🎉" : "🐺🔥"}</div>
            <h2 class="stage-title">${villageWon ? "¡VICTORIA DEL PUEBLO! (+300 pts)" : "¡VICTORIA DE LOS LOBOS! (+300 pts)"}</h2>
            <div class="turn-chips">
              ${this.host
                .getActivePlayers()
                .map((p) => {
                  const r = this.state.roles[p.id];
                  return `<div class="turn-chip" style="--pcol:${p.color}">${p.avatar} ${escapeHtml(p.name)}: ${r.icon} ${r.name}</div>`;
                })
                .join("")}
            </div>
            <div class="stage-actions">
              <button class="tv-btn primary focusable" id="btn-pd-podium" data-autofocus="true">Ver Podio 🏆</button>
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        document.getElementById("btn-pd-podium").onclick = () => this.showPodium();
        window.PartyDPad.setScope("#screen-game", true);
        return true;
      }
      return false;
    }

    // ==================== 5A. PINTURILLO EN VIVO (FIXED!) ====================
    nextPinturilloRound() {
      this.clearTimer();
      this.round++;
      const humans = this.getHumanPlayers();
      if (this.round > this.maxRounds || !this.state.deck || this.state.deck.length === 0) return this.showPodium();

      const drawer = humans[(this.round - 1) % humans.length];
      this.state.drawerId = drawer.id;
      this.state.word = this.state.deck.shift();
      this.state.guessedIds = [];
      this.phase = "DRAW_ACTIVE";
      this.setRoundBadge(`Turno ${this.round} / ${this.maxRounds}`);

      this.stageEl.innerHTML = `
        <div class="game-card draw-stage">
          <div class="draw-header">
            <div class="drawer-pill" style="--pcol:${drawer.color}">🎨 Dibuja: ${drawer.avatar} ${escapeHtml(drawer.name)}</div>
            <div class="word-mask" id="draw-mask">${this.state.word.word.replace(/[^\s]/g, "_ ")}</div>
            <button class="tv-btn secondary sm focusable" id="btn-draw-skip" data-autofocus="true">Revelar ▶</button>
          </div>
          <div class="tv-canvas-wrap">
            <canvas id="tv-draw-canvas" width="960" height="540"></canvas>
          </div>
          <div class="draw-count" id="draw-guess-log">¡Dibuja en tu móvil! Los demás adivinan escribiendo desde el suyo.</div>
        </div>
      `;
      const canvas = document.getElementById("tv-draw-canvas");
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      this.state.drawCtx = ctx;
      this.state.drawCanvas = canvas;

      document.getElementById("btn-draw-skip").onclick = () => this.endPinturilloRound();
      window.PartyDPad.setScope("#screen-game", true);

      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(this.gameId === "popurri" ? 40 : 65),
        (t) => this.setTimerBadge(t),
        () => this.endPinturilloRound(),
        true
      );
    }

    _onPinturilloAction(player, msg) {
      if (this.phase !== "DRAW_ACTIVE") return;
      if (player.id === this.state.drawerId && msg.action === "draw_stroke" && this.state.drawCtx) {
        const ctx = this.state.drawCtx;
        const w = this.state.drawCanvas.width;
        const h = this.state.drawCanvas.height;
        if (msg.clear) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          return;
        }
        ctx.strokeStyle = msg.color || "#111827";
        ctx.lineWidth = (msg.size || 6) * 1.4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(msg.x1 * w, msg.y1 * h);
        ctx.lineTo(msg.x2 * w, msg.y2 * h);
        ctx.stroke();
      } else if (player.id !== this.state.drawerId && msg.action === "guess") {
        if (this.state.guessedIds.includes(player.id)) return;
        const attempt = normalizeText(msg.text);
        const target = normalizeText(this.state.word.word);
        const logEl = document.getElementById("draw-guess-log");
        if (attempt && (attempt === target || (target.length > 4 && attempt.includes(target)))) {
          this.state.guessedIds.push(player.id);
          const bonus = Math.max(80, 220 - (this.state.guessedIds.length - 1) * 40);
          player.score += bonus;
          const drawer = this.host.getPlayerById(this.state.drawerId);
          if (drawer) drawer.score += 90;
          if (window.PartyAudio) window.PartyAudio.playCorrect();
          if (logEl) logEl.textContent = `✅ ¡${player.name} acertó! (+${bonus} pts)`;
          this.syncPlayer(player);

          const nonDrawers = this.getHumanPlayers().filter((p) => p.id !== this.state.drawerId);
          if (nonDrawers.length > 0 && this.state.guessedIds.length >= nonDrawers.length) {
            this.endPinturilloRound();
          }
        } else if (logEl) {
          logEl.textContent = `💬 ${player.name}: "${msg.text}"`;
        }
      }
    }

    endPinturilloRound() {
      this.clearTimer();
      this.phase = "DRAW_REVEAL";
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      const mask = document.getElementById("draw-mask");
      if (mask) mask.textContent = `Era: ${this.state.word.word}`;
      const skip = document.getElementById("btn-draw-skip");
      if (skip) {
        skip.textContent = "Siguiente ▶";
        skip.className = "tv-btn primary sm focusable";
        skip.onclick = () => (this.gameId === "popurri" ? this.nextPopurriRound() : this.nextPinturilloRound());
      }
      window.PartyDPad.setScope("#screen-game", true);
      this.broadcastAllMobileStates();
    }

    // ==================== 5B. GARTIC PHONE (TELÉFONO ROTO — FIXED!) ====================
    startGarticChain() {
      const players = this.getHumanPlayers();
      this.state.variant = "gartic";
      this.state.chains = players.map((p) => ({ ownerId: p.id, ownerName: p.name, steps: [] }));
      this.state.submissions = {};
      this.phase = "GARTIC_PROMPT";
      this.setRoundBadge("Gartic · Paso 1/3: Frase");

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">📝📞</div>
          <h2 class="stage-title">Teléfono Roto — Escribe una frase loca</h2>
          <p class="stage-sub">Escribe algo divertido en tu móvil para que otro jugador intente dibujarlo.</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${players.length} enviados</div>
          <div class="stage-actions">
            <button class="tv-btn secondary focusable" id="btn-gartic-skip" data-autofocus="true">Pasar al dibujo ▶</button>
          </div>
        </div>
      `;
      document.getElementById("btn-gartic-skip").onclick = () => this.advanceGarticToDraw();
      window.PartyDPad.setScope("#screen-game", true);
      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(35),
        (t) => this.setTimerBadge(t),
        () => this.advanceGarticToDraw(),
        true
      );
    }

    advanceGarticToDraw() {
      this.clearTimer();
      const players = this.getHumanPlayers();
      this.state.chains.forEach((ch) => {
        const text = this.state.submissions[ch.ownerId] || "Un perro haciendo paella";
        ch.steps.push({ type: "text", author: ch.ownerName, value: text });
      });
      this.state.submissions = {};
      this.state.assignments = {};
      players.forEach((p, idx) => {
        const fromChain = this.state.chains[(idx + 1) % players.length];
        this.state.assignments[p.id] = fromChain.steps[0].value;
      });
      this.phase = "GARTIC_DRAW";
      this.setRoundBadge("Gartic · Paso 2/3: Dibujo");

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">🎨</div>
          <h2 class="stage-title">¡A dibujar la frase que te ha tocado!</h2>
          <p class="stage-sub">Mira tu móvil, dibuja con el dedo y pulsa Enviar dibujo.</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${players.length} dibujos</div>
          <div class="stage-actions">
            <button class="tv-btn secondary focusable" id="btn-gartic-skip" data-autofocus="true">Pasar a adivinar ▶</button>
          </div>
        </div>
      `;
      document.getElementById("btn-gartic-skip").onclick = () => this.advanceGarticToGuess();
      window.PartyDPad.setScope("#screen-game", true);
      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(55),
        (t) => this.setTimerBadge(t),
        () => this.advanceGarticToGuess(),
        true
      );
    }

    advanceGarticToGuess() {
      this.clearTimer();
      const players = this.getHumanPlayers();
      players.forEach((p, idx) => {
        const chain = this.state.chains[(idx + 1) % players.length];
        chain.steps.push({ type: "image", author: p.name, value: this.state.submissions[p.id] || "" });
      });
      this.state.submissions = {};
      this.state.assignments = {};
      players.forEach((p, idx) => {
        const chain = this.state.chains[(idx + 2) % players.length];
        const lastImg = chain.steps[chain.steps.length - 1];
        this.state.assignments[p.id] = lastImg ? lastImg.value : "";
      });
      this.phase = "GARTIC_GUESS";
      this.setRoundBadge("Gartic · Paso 3/3: Adivina");

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">🤔</div>
          <h2 class="stage-title">¿Qué acaba de dibujar tu amigo?</h2>
          <p class="stage-sub">Mira el dibujo en tu móvil y escribe qué crees que es.</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${players.length} respuestas</div>
          <div class="stage-actions">
            <button class="tv-btn secondary focusable" id="btn-gartic-skip" data-autofocus="true">Ver álbum ▶</button>
          </div>
        </div>
      `;
      document.getElementById("btn-gartic-skip").onclick = () => this.showGarticGallery(0);
      window.PartyDPad.setScope("#screen-game", true);
      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(35),
        (t) => this.setTimerBadge(t),
        () => this.showGarticGallery(0),
        true
      );
    }

    _onGarticAction(player, msg) {
      if (msg.action === "gartic_submit") {
        this.state.submissions[player.id] = msg.value;
        this.syncPlayer(player);
        const total = Object.keys(this.state.submissions).length;
        const needed = this.getHumanPlayers().length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${needed} listos`;
        if (window.PartyAudio) window.PartyAudio.playVote();
        if (total >= needed) {
          if (this.phase === "GARTIC_PROMPT") this.advanceGarticToDraw();
          else if (this.phase === "GARTIC_DRAW") this.advanceGarticToGuess();
          else if (this.phase === "GARTIC_GUESS") this.showGarticGallery(0);
        }
      }
    }

    showGarticGallery(index) {
      this.clearTimer();
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      const players = this.getHumanPlayers();
      if (index === 0) {
        players.forEach((p, idx) => {
          const chain = this.state.chains[(idx + 2) % players.length];
          chain.steps.push({ type: "text", author: p.name, value: this.state.submissions[p.id] || "???" });
          p.score += 150;
        });
      }
      if (index >= this.state.chains.length) return this.showPodium();

      this.phase = "GARTIC_GALLERY";
      this.setRoundBadge(`Álbum ${index + 1} / ${this.state.chains.length}`);
      const chain = this.state.chains[index];
      if (window.PartyAudio) window.PartyAudio.playCorrect();

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <h2 class="stage-title">📖 Historia de ${escapeHtml(chain.ownerName)}</h2>
          <div class="gartic-strip">
            ${chain.steps
              .map((st) =>
                st.type === "image"
                  ? `<div class="gartic-step"><div class="g-author">🎨 ${escapeHtml(st.author)}</div>${st.value ? `<img src="${st.value}" class="gartic-img"/>` : `<div class="g-empty">Sin dibujo</div>`}</div>`
                  : `<div class="gartic-step"><div class="g-author">💬 ${escapeHtml(st.author)}</div><div class="g-text">"${escapeHtml(st.value)}"</div></div>`
              )
              .join("")}
          </div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-gartic-next" data-autofocus="true">${index + 1 < this.state.chains.length ? "Siguiente historia ▶" : "Ver Podio 🏆"}</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-gartic-next").onclick = () => this.showGarticGallery(index + 1);
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 6. POPURRÍ ====================
    nextPopurriRound() {
      this.clearTimer();
      if (this.round >= this.maxRounds) return this.showPodium();
      const modes = ["buzz", "most_likely", "tap_frenzy", "pinturillo"];
      if (this.host.getActivePlayers().length >= 3) modes.push("impostor");
      const pick = modes[this.round % modes.length];
      this.state.subMode = pick;

      if (pick === "buzz") {
        this.state.deck = this.state.buzzDeck;
        this.nextBuzzRound();
      } else if (pick === "most_likely") {
        this.state.deck = this.state.mlDeck;
        this.nextMostLikelyRound();
      } else if (pick === "pinturillo") {
        this.state.deck = this.state.drawDeck;
        this.nextPinturilloRound();
      } else if (pick === "impostor") {
        this.state.deck = this.state.impDeck;
        this.nextImpostorRound();
      } else if (pick === "tap_frenzy") {
        this.startTapFrenzyRound();
      }
    }

    startTapFrenzyRound() {
      this.round++;
      this.phase = "TAP_ACTIVE";
      this.state.taps = {};
      this.host.getActivePlayers().forEach((p) => (this.state.taps[p.id] = 0));
      this.setRoundBadge(`Popurrí ${this.round}/${this.maxRounds} · ⚡ Rayo`);

      const renderBars = () => {
        const list = this.host
          .getActivePlayers()
          .map((p) => ({ p, c: this.state.taps[p.id] || 0 }))
          .sort((a, b) => b.c - a.c);
        const maxC = Math.max(15, list[0] ? list[0].c : 15);
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="pill-badge">👆 MINIJUEGO DE VELOCIDAD</div>
            <h2 class="stage-title">¡DEDOS DE RAYO! Pulsa sin parar en tu móvil</h2>
            <div class="bars-list">
              ${list
                .slice(0, 5)
                .map(
                  (r) => `
                <div class="bar-row">
                  <div class="bar-name">${r.p.avatar} ${escapeHtml(r.p.name)}</div>
                  <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Math.round((r.c / maxC) * 100))}%; background:${r.p.color}"></div></div>
                  <div class="bar-val">${r.c}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      };

      this._renderTapBars = renderBars;
      renderBars();
      this.broadcastAllMobileStates();
      this.startTimer(
        10,
        (t) => this.setTimerBadge(t),
        () => {
          this.phase = "TAP_RESULT";
          this.setTimerBadge(null);
          if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
          const list = this.host
            .getActivePlayers()
            .map((p) => ({ p, c: this.state.taps[p.id] || 0 }))
            .sort((a, b) => b.c - a.c);
          if (list[0] && list[0].c > 0) {
            list[0].p.score += 200;
            if (window.PartyAudio) window.PartyAudio.playCorrect();
          }
          renderBars();
          const card = this.stageEl.querySelector(".game-card");
          if (card) {
            const act = document.createElement("div");
            act.className = "stage-actions";
            act.innerHTML = `<button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>`;
            card.appendChild(act);
            document.getElementById("btn-game-next").onclick = () => this.nextPopurriRound();
            window.PartyDPad.setScope("#screen-game", true);
          }
          this.broadcastAllMobileStates();
        },
        true
      );
    }

    _onTapFrenzyAction(player, msg) {
      if (this.phase === "TAP_ACTIVE" && msg.action === "tap") {
        this.state.taps[player.id] = (this.state.taps[player.id] || 0) + 1;
        if (this._renderTapBars) this._renderTapBars();
      }
    }

    // ==================== 7. DRINK! PREVIAS ====================
    nextDrinkRound() {
      this.clearTimer();
      this.round++;
      if (this.round > this.maxRounds || this.state.deck.length === 0) return this.showPodium(true);
      const card = this.state.deck.shift();
      this.state.card = card;
      this.state.drankIds = new Set();
      this.state.votes = {};
      this.state.pressOrder = [];
      const players = this.host.getActivePlayers();
      const humans = this.getHumanPlayers();
      const target = players[Math.floor(Math.random() * players.length)];
      this.state.targetId = target ? target.id : null;
      this.setRoundBadge(`Drink · Carta ${this.round} / ${this.maxRounds}`);
      if (window.PartyAudio) window.PartyAudio.playDrink();

      if (card.interactive === "speed_last" || card.interactive === "speed_first") {
        this.phase = "DRINK_SPEED";
        this.stageEl.innerHTML = `
          <div class="game-card center-stage drink-card">
            <div class="pill-badge">⚡ REFLEJOS DE PREVIA</div>
            <h2 class="game-question">${escapeHtml(card.text)}</h2>
            <div id="drink-speed-log" class="vote-progress-pill">0 / ${humans.length} han pulsado</div>
          </div>
        `;
        this.broadcastAllMobileStates();
        this.startTimer(
          12,
          (t) => this.setTimerBadge(t),
          () => this.resolveDrinkSpeed(),
          true
        );
        return;
      }

      if (card.kind === "mas_probable") {
        this.phase = "DRINK_VOTE";
        this.stageEl.innerHTML = `
          <div class="game-card center-stage drink-card">
            <div class="pill-badge">🍻 ¿QUIÉN BEBE?</div>
            <h2 class="game-question">${escapeHtml(card.text)}</h2>
            <div id="vote-progress" class="vote-progress-pill">0 / ${humans.length} votos</div>
            <div class="stage-actions">
              <button class="tv-btn secondary focusable" id="btn-drink-res" data-autofocus="true">Ver quién bebe</button>
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        document.getElementById("btn-drink-res").onclick = () => this.resolveDrinkVote();
        window.PartyDPad.setScope("#screen-game", true);
        this.startTimer(
          this.scaledSec(20),
          (t) => this.setTimerBadge(t),
          () => this.resolveDrinkVote(),
          true
        );
        return;
      }

      this.phase = "DRINK_CARD";
      this.setTimerBadge(null);
      const kindLabels = {
        yo_nunca: "🙋 YO NUNCA...",
        verdad_o_trago: `🔥 VERDAD O TRAGO · ${target ? target.avatar + " " + target.name : ""}`,
        reto: "👑 REGLA / RETO",
      };
      this.stageEl.innerHTML = `
        <div class="game-card center-stage drink-card">
          <div class="pill-badge">${escapeHtml(kindLabels[card.kind] || "🍻 PREVIA")}</div>
          <h2 class="game-question">${escapeHtml(card.text)}</h2>
          <div id="drink-log" class="vote-progress-pill">🍺 Tragos en esta carta: ${card.sips || 1}</div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente carta 🍻</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-drink-next").onclick = () => this.nextDrinkRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _onDrinkAction(player, msg) {
      const card = this.state.card;
      const humans = this.getHumanPlayers();
      if (this.phase === "DRINK_SPEED" && msg.action === "buzz") {
        if (this.state.pressOrder.some((x) => x.id === player.id)) return;
        this.state.pressOrder.push({ id: player.id, name: player.name, avatar: player.avatar, ts: msg.serverTs || Date.now() });
        this.syncPlayer(player);
        if (window.PartyAudio) window.PartyAudio.playBuzz();
        const el = document.getElementById("drink-speed-log");
        if (el) el.textContent = `${this.state.pressOrder.length} / ${humans.length} han pulsado`;
        if (this.state.pressOrder.length >= humans.length) this.resolveDrinkSpeed();
      } else if (this.phase === "DRINK_VOTE" && msg.action === "vote") {
        this.state.votes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const total = Object.keys(this.state.votes).length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${humans.length} votos`;
        if (window.PartyAudio) window.PartyAudio.playVote();
        if (total >= humans.length) this.resolveDrinkVote();
      } else if (this.phase === "DRINK_CARD" && msg.action === "drink_sip") {
        const sips = card.kind === "yo_nunca" ? card.sips || 1 : 1;
        this.state.drankIds.add(player.id);
        player.sips = (player.sips || 0) + sips;
        player.score += 50;
        if (window.PartyAudio) window.PartyAudio.playDrink();
        this.syncPlayer(player);
        const log = document.getElementById("drink-log");
        if (log) log.textContent = `🍺 ${player.avatar} ${player.name} suma ${sips} trago(s)! (Total: ${player.sips})`;
      } else if (this.phase === "DRINK_CARD" && msg.action === "option" && player.id === this.state.targetId) {
        const log = document.getElementById("drink-log");
        if (Number(msg.index) === 0) {
          player.score += 120;
          if (log) log.textContent = `✅ ¡${player.name} ha confesado! (+120 pts)`;
        } else {
          player.sips = (player.sips || 0) + (card.sips || 2);
          if (log) log.textContent = `🍻 ¡${player.name} elige beber ${card.sips || 2} tragos!`;
        }
        if (window.PartyAudio) window.PartyAudio.playDrink();
      }
    }

    resolveDrinkSpeed() {
      this.clearTimer();
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      this.phase = "DRINK_REVEAL";
      const card = this.state.card;
      const active = this.getHumanPlayers();
      const missing = active.filter((p) => !this.state.pressOrder.some((x) => x.id === p.id));
      let msg = "";
      if (card.interactive === "speed_first") {
        const first = this.state.pressOrder[0];
        if (first) {
          const fp = this.host.getPlayerById(first.id);
          if (fp) fp.score += 150;
          msg = `⚡ ¡${first.avatar} ${first.name} fue el más rápido y reparte ${card.sips} tragos!`;
        } else msg = "Nadie pulsó a tiempo — ¡todos beben 1 trago!";
      } else {
        const loser = missing[0] || this.state.pressOrder[this.state.pressOrder.length - 1];
        if (loser) {
          const lp = this.host.getPlayerById(loser.id);
          if (lp) lp.sips = (lp.sips || 0) + (card.sips || 2);
          msg = `💣 ¡${loser.avatar} ${loser.name} fue el más lento! Bebe ${card.sips || 2} tragos 🍻`;
        }
      }
      this.stageEl.innerHTML = `
        <div class="game-card center-stage drink-card">
          <div class="big-emoji">🍻</div>
          <h2 class="stage-title">${escapeHtml(msg)}</h2>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente carta ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-drink-next").onclick = () => this.nextDrinkRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    resolveDrinkVote() {
      this.clearTimer();
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      this.phase = "DRINK_REVEAL";
      const counts = {};
      Object.values(this.state.votes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      const ranked = this.host
        .getActivePlayers()
        .map((p) => ({ p, v: counts[p.id] || 0 }))
        .sort((a, b) => b.v - a.v);
      const top = ranked[0];
      if (top && top.v > 0) {
        top.p.sips = (top.p.sips || 0) + (this.state.card.sips || 2);
      }
      this.stageEl.innerHTML = `
        <div class="game-card center-stage drink-card">
          <div class="big-emoji">🍺</div>
          <h2 class="stage-title">${top && top.v > 0 ? `${top.p.avatar} ${escapeHtml(top.p.name)} gana la votación (${top.v} votos) — ¡A beber ${this.state.card.sips || 2} tragos!` : "Sin votos esta ronda"}</h2>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente carta ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-drink-next").onclick = () => this.nextDrinkRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== PODIUM ====================
    showPodium(isDrink = false) {
      this.clearTimer();
      this.phase = "PODIUM";
      this.setTimerBadge(null);
      this.setRoundBadge("Resultados Finales");
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playWin();
      }

      const sorted = this.host.players
        .slice()
        .sort((a, b) => (isDrink ? (b.sips || 0) - (a.sips || 0) : b.score - a.score));

      this.stageEl.innerHTML = `
        <div class="game-card center-stage podium-stage">
          <div class="big-emoji">🏆</div>
          <h2 class="stage-title">${isDrink ? "¡FIN DE LA PREVIA!" : "¡PODIO FINAL!"}</h2>
          <div class="podium-list">
            ${sorted
              .slice(0, 6)
              .map(
                (p, i) => `
              <div class="podium-row ${i === 0 ? "gold" : ""}">
                <div class="podium-rank">#${i + 1}</div>
                <div class="podium-avatar">${p.avatar}</div>
                <div class="podium-name">${escapeHtml(p.name)}</div>
                <div class="podium-score">${isDrink ? `🍺 ${p.sips || 0} tragos · ${p.score} pts` : `${p.score} pts`}</div>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-podium-again" data-autofocus="true">🔄 Jugar otra vez</button>
            <button class="tv-btn secondary focusable" id="btn-podium-games">🎮 Elegir otro juego</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-podium-again").onclick = () => this.start(this.gameId, this.configValue);
      document.getElementById("btn-podium-games").onclick = () => this.host.exitGameToModes();
      window.PartyDPad.setScope("#screen-game", true);
    }
  }

  window.PARTY_GAMES = GAME_CATALOG;
  window.PartyGameRunner = GameRunner;
})();
