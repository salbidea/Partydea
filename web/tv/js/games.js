/**
 * Partydea Game Engines — All 7 Party Modes
 * 1. buzz          - Buzz! Pulsador Rápido
 * 2. impostor      - El Impostor
 * 3. most_likely   - ¿Quién es más probable?
 * 4. pueblo_duerme - Pueblo Duerme (Mafia)
 * 5. pinturillo    - Pinturillo & Gartic (Teléfono Roto)
 * 6. popurri       - Popurrí (Mezcla rápida de rondas)
 * 7. drink         - Drink! (Previas y tragos)
 */
(function () {
  const GAME_CATALOG = [
    {
      id: "buzz",
      name: "Buzz! Pulsador",
      icon: "⚡",
      accent: "#ff3d71",
      tag: "Reflejos · Trivia",
      minPlayers: 1,
      playersLabel: "1–12 jugadores",
      duration: "5–10 min",
      desc: "¡Pulsa antes que nadie desde tu móvil! Respuesta instantánea en milisegundos y robo de puntos.",
      configLabel: "Rondas",
      configOptions: [
        { value: 5, label: "5 rondas" },
        { value: 8, label: "8 rondas" },
        { value: 12, label: "12 rondas" },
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
      minPlayers: 2,
      playersLabel: "2–12 jugadores",
      duration: "8–15 min",
      desc: "Dibuja en tu móvil y tus trazos salen en vivo en la TV, o juega al Teléfono Roto estilo Gartic.",
      configLabel: "Variante",
      configOptions: [
        { value: "pinturillo", label: "Pinturillo en vivo" },
        { value: "gartic", label: "Gartic (Teléfono Roto)" },
      ],
    },
    {
      id: "popurri",
      name: "Popurrí",
      icon: "🎰",
      accent: "#ec4899",
      tag: "EXTRA · Mix Rápido",
      extra: true,
      minPlayers: 2,
      playersLabel: "2–12 jugadores",
      duration: "8–15 min",
      desc: "Mezcla frenética de rondas cortas: Buzz, Más Probable, Mini-Pinturillo y Dedos de Rayo con marcador único.",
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
      this.host = host; // reference to PartyApp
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
      this.headerEl = null;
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

    startTimer(seconds, onTick, onDone) {
      this.clearTimer();
      this.timeLeft = seconds;
      if (onTick) onTick(this.timeLeft);
      this.timer = setInterval(() => {
        this.timeLeft--;
        if (this.timeLeft <= 3 && this.timeLeft > 0 && window.PartyAudio) {
          window.PartyAudio.playTick(true);
        }
        if (onTick) onTick(this.timeLeft);
        if (this.timeLeft <= 0) {
          this.clearTimer();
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
      this.headerEl = document.getElementById("game-topbar");

      // Reset sips tracker for drink mode while preserving session points
      this.host.players.forEach((p) => {
        p.sips = p.sips || 0;
        p.alive = true;
      });

      const meta = GAME_CATALOG.find((g) => g.id === gameId);
      document.getElementById("game-top-icon").textContent = meta.icon;
      document.getElementById("game-top-title").textContent = meta.name;

      if (gameId === "buzz") {
        this.maxRounds = Number(configValue) || 8;
        this.state.deck = shuffle(window.PartyContent.getPool("buzz"));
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
          this.maxRounds = Math.max(2, this.host.getActivePlayers().length);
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

    /** Re-sync a specific player (critical for instant reconnect without losing progress!) */
    syncPlayer(player) {
      if (!this.active || !player || !player.clientId) return;
      const payload = this._buildMobilePayloadFor(player);
      if (payload) {
        this.host.sendToPlayer(player, { type: "game_state", ...payload });
      }
    }

    broadcastAllMobileStates() {
      for (const p of this.host.players) {
        if (p.connected && p.clientId) {
          this.syncPlayer(p);
        }
      }
    }

    /** Handle incoming action from a mobile player */
    handleAction(player, msg) {
      if (!this.active || !player) return;
      const effMode = this.gameId === "popurri" ? this.state.subMode : this.gameId;

      if (effMode === "buzz") this._onBuzzAction(player, msg);
      else if (effMode === "impostor") this._onImpostorAction(player, msg);
      else if (effMode === "most_likely") this._onMostLikelyAction(player, msg);
      else if (effMode === "pueblo_duerme") this._onPuebloAction(player, msg);
      else if (effMode === "pinturillo") this._onPinturilloAction(player, msg);
      else if (effMode === "gartic") this._onGarticAction(player, msg);
      else if (effMode === "tap_frenzy") this._onTapFrenzyAction(player, msg);
      else if (effMode === "drink") this._onDrinkAction(player, msg);
    }

    /** Build exact mobile screen payload for a player in the current phase */
    _buildMobilePayloadFor(player) {
      const effMode = this.gameId === "popurri" ? this.state.subMode : this.gameId;
      const activePlayers = this.host.getActivePlayers().map((p) => ({
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        color: p.color,
        alive: p.alive !== false,
      }));

      if (this.phase === "PODIUM") {
        return { view: "waiting", title: "¡Fin de la partida!", subtitle: "Mira la TV para ver el podio 🏆" };
      }

      if (effMode === "buzz") {
        if (this.phase === "BUZZ_OPEN") {
          const locked = this.state.lockedOut && this.state.lockedOut.has(player.id);
          return {
            view: "buzzer",
            title: this.state.currentQ.cat || "BUZZ!",
            subtitle: locked ? "Ya fallaste esta ronda — espera a la siguiente" : "¡PULSA LO MÁS RÁPIDO QUE PUEDAS!",
            disabled: locked,
            accent: "#ff3d71",
          };
        }
        if (this.phase === "BUZZ_ANSWER") {
          if (this.state.buzzedPlayerId === player.id) {
            return {
              view: "options",
              title: "¡HAS PULSADO PRIMERO!",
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
              subtitle: "Tus trazos aparecen en vivo en la TV",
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
          const done = Boolean(this.state.submissions[player.id]);
          return {
            view: "text_prompt",
            title: "📝 Escribe una frase loca",
            subtitle: done ? "¡Frase enviada! Esperando al resto..." : "Ej: 'Un gato cocinando paella en Marte'",
            disabled: done,
            placeholder: "Escribe tu frase...",
          };
        }
        if (this.phase === "GARTIC_DRAW") {
          const done = Boolean(this.state.submissions[player.id]);
          const assigned = this.state.assignments[player.id] || "Algo misterioso";
          return {
            view: "draw_submit",
            title: `🎨 Dibuja: "${assigned}"`,
            subtitle: done ? "Dibujo enviado ✅" : "Haz tu mejor dibujo y pulsa Enviar",
            disabled: done,
          };
        }
        if (this.phase === "GARTIC_GUESS") {
          const done = Boolean(this.state.submissions[player.id]);
          const img = this.state.assignments[player.id] || "";
          return {
            view: "guess_image",
            title: "🤔 ¿Qué demonios es este dibujo?",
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

    // ==================== 1. BUZZ! ====================
    nextBuzzRound() {
      this.round++;
      if (this.round > this.maxRounds || this.state.deck.length === 0) {
        return this.showPodium();
      }
      this.state.currentQ = this.state.deck.shift();
      this.state.lockedOut = new Set();
      this.state.buzzedPlayerId = null;
      this.state.openedAt = performance.now();
      this.phase = "BUZZ_OPEN";
      this.setRoundBadge(`Ronda ${this.round} / ${this.maxRounds}`);
      this.renderBuzzOpen();
      this.broadcastAllMobileStates();

      this.startTimer(
        this.scaledSec(16),
        (t) => this.setTimerBadge(t),
        () => this.revealBuzzAnswer(null, false)
      );
    }

    renderBuzzOpen() {
      const q = this.state.currentQ;
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="pill-badge">${escapeHtml(q.cat || "Cultura General")}</div>
          <h2 class="game-question">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          <div class="buzz-banner pulse-glow">⚡ ¡PULSA EL BOTÓN EN TU MÓVIL PARA RESPONDER!</div>
        </div>
      `;
    }

    _onBuzzAction(player, msg) {
      if (this.phase === "BUZZ_OPEN" && msg.action === "buzz") {
        if (this.state.lockedOut.has(player.id)) return;
        this.state.buzzedPlayerId = player.id;
        this.state.buzzReactionMs = Math.max(12, Math.round(performance.now() - this.state.openedAt));
        this.phase = "BUZZ_ANSWER";
        if (window.PartyAudio) window.PartyAudio.playBuzz();

        const q = this.state.currentQ;
        this.stageEl.innerHTML = `
          <div class="game-card buzz-stage">
            <div class="buzz-winner-strip" style="--pcol:${player.color}">
              <span class="avatar-lg">${player.avatar}</span>
              <div>
                <div class="buzz-who">⚡ ¡${escapeHtml(player.name)} PULSÓ PRIMERO!</div>
                <div class="buzz-ms">Tiempo de reacción: ${(this.state.buzzReactionMs / 1000).toFixed(2)}s</div>
              </div>
            </div>
            <h2 class="game-question">${escapeHtml(q.q)}</h2>
            <div class="buzz-options-grid">
              ${q.options.map((opt, idx) => `<div class="buzz-opt"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        this.startTimer(
          this.scaledSec(10),
          (t) => this.setTimerBadge(t),
          () => this._handleBuzzWrong(player, -1)
        );
      } else if (this.phase === "BUZZ_ANSWER" && msg.action === "option" && player.id === this.state.buzzedPlayerId) {
        const chosen = Number(msg.index);
        if (chosen === this.state.currentQ.answer) {
          this.clearTimer();
          player.score += 200;
          if (window.PartyAudio) window.PartyAudio.playCorrect();
          this.revealBuzzAnswer(player, true, chosen);
        } else {
          this._handleBuzzWrong(player, chosen);
        }
      }
    }

    _handleBuzzWrong(player, chosenIdx) {
      this.clearTimer();
      player.score = Math.max(0, player.score - 50);
      this.state.lockedOut.add(player.id);
      if (window.PartyAudio) window.PartyAudio.playWrong();

      const remaining = this.host.getActivePlayers().filter((p) => !this.state.lockedOut.has(p.id));
      if (remaining.length > 0) {
        this.state.buzzedPlayerId = null;
        this.state.openedAt = performance.now();
        this.phase = "BUZZ_OPEN";
        this.renderBuzzOpen();
        const banner = this.stageEl.querySelector(".buzz-banner");
        if (banner) banner.textContent = `❌ ${player.name} falló (-50 pts) — ¡REBOTA! Pulsa para robar puntos`;
        this.broadcastAllMobileStates();
        this.startTimer(
          this.scaledSec(10),
          (t) => this.setTimerBadge(t),
          () => this.revealBuzzAnswer(null, false)
        );
      } else {
        this.revealBuzzAnswer(player, false, chosenIdx);
      }
    }

    revealBuzzAnswer(player, correct) {
      this.clearTimer();
      this.phase = "BUZZ_REVEAL";
      this.setTimerBadge(null);
      const q = this.state.currentQ;
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="result-headline ${correct ? "ok" : "bad"}">
            ${correct ? `🎉 ¡CORRECTO, ${escapeHtml(player.name)}! (+200 pts)` : "⏱ Nadie acertó esta ronda"}
          </div>
          <h2 class="game-question">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options
              .map(
                (opt, idx) =>
                  `<div class="buzz-opt ${idx === q.answer ? "correct" : "dim"}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`
              )
              .join("")}
          </div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      const nextFn = () => (this.gameId === "popurri" ? this.nextPopurriRound() : this.nextBuzzRound());
      document.getElementById("btn-game-next").onclick = nextFn;
      window.PartyDPad.setScope("#screen-game", true);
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
          <p class="stage-sub">Categoría: <strong>${escapeHtml(this.state.card.cat)}</strong> · Hay ${impCount} Impostor${impCount > 1 ? "es" : ""} entre vosotros.</p>
          <div class="turn-chips">
            ${this.state.turnOrder.map((p, i) => `<div class="turn-chip" style="--pcol:${p.color}"><span>${i + 1}.</span> ${p.avatar} ${escapeHtml(p.name)}</div>`).join("")}
          </div>
          <p class="stage-hint">Dad una pista de 1 palabra en el orden de arriba sin desvelar demasiado.</p>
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
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">🗳️</div>
          <h2 class="stage-title">¡HORA DE VOTAR AL IMPOSTOR!</h2>
          <p class="stage-sub">Elegid desde el móvil quién creéis que está mintiendo.</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${this.host.getActivePlayers().length} votos</div>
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
        () => this.revealImpostor()
      );
    }

    _onImpostorAction(player, msg) {
      if (this.phase === "IMP_VOTE" && msg.action === "vote") {
        this.state.votes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const total = Object.keys(this.state.votes).length;
        const needed = this.host.getActivePlayers().length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${needed} votos`;
        if (window.PartyAudio) window.PartyAudio.playMove();
        if (total >= needed) this.revealImpostor();
      }
    }

    revealImpostor() {
      this.clearTimer();
      this.phase = "IMP_RESULT";
      this.setTimerBadge(null);

      const counts = {};
      Object.values(this.state.votes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      let topId = null;
      let topVotes = -1;
      for (const [tid, c] of Object.entries(counts)) {
        if (c > topVotes) {
          topVotes = c;
          topId = tid;
        }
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
            ${caught ? "🎉 ¡IMPOSTOR CAZADO! (+150 pts al grupo)" : "😈 ¡EL IMPOSTOR ESCAPÓ! (+250 pts)"}
          </div>
          <h2 class="stage-title">El impostor era: ${impostors.map((p) => `${p.avatar} ${escapeHtml(p.name)}`).join(", ")}</h2>
          <div class="secret-reveal-box">Palabra secreta: <strong>${escapeHtml(this.state.card.word)}</strong></div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      const nextFn = () => (this.gameId === "popurri" ? this.nextPopurriRound() : this.nextImpostorRound());
      document.getElementById("btn-game-next").onclick = nextFn;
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

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="pill-badge">${this.state.prompt.spicy ? "🌶️ Picante" : "👉 Votación secreta"}</div>
          <h2 class="game-question">${escapeHtml(this.state.prompt.text)}</h2>
          <div id="vote-progress" class="vote-progress-pill">0 / ${this.host.getActivePlayers().length} votos</div>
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
        () => this.revealMostLikely()
      );
    }

    _onMostLikelyAction(player, msg) {
      if (this.phase === "ML_VOTE" && msg.action === "vote") {
        this.state.votes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const total = Object.keys(this.state.votes).length;
        const needed = this.host.getActivePlayers().length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${needed} votos`;
        if (window.PartyAudio) window.PartyAudio.playMove();
        if (total >= needed) this.revealMostLikely();
      }
    }

    revealMostLikely() {
      this.clearTimer();
      this.phase = "ML_REVEAL";
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.playCorrect();

      const counts = {};
      Object.values(this.state.votes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      const ranked = this.host
        .getActivePlayers()
        .map((p) => ({ player: p, votes: counts[p.id] || 0 }))
        .sort((a, b) => b.votes - a.votes);
      const maxV = ranked[0] ? ranked[0].votes : 0;
      const topIds = ranked.filter((r) => r.votes === maxV && maxV > 0).map((r) => r.player.id);

      // Award +100 pts to everyone who predicted the majority choice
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
              .slice(0, 6)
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
      const nextFn = () => (this.gameId === "popurri" ? this.nextPopurriRound() : this.nextMostLikelyRound());
      document.getElementById("btn-game-next").onclick = nextFn;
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
      if (window.PartyAudio) window.PartyAudio.playNight();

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
        // Check if all active night roles have acted
        const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
        const wolvesDone = alive.filter((p) => this.state.roles[p.id].id === "lobo").every((p) => this.state.nightKill[p.id]);
        const medAlive = alive.some((p) => this.state.roles[p.id].id === "medico");
        const seerAlive = alive.some((p) => this.state.roles[p.id].id === "vidente");
        if (wolvesDone && (!medAlive || this.state.nightSave) && (!seerAlive || this.state.seerResult)) {
          setTimeout(() => this.phase === "PD_NIGHT" && this.resolvePuebloDawn(), 1200);
        }
      } else if (this.phase === "PD_VOTE" && msg.action === "vote") {
        this.state.dayVotes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const aliveCount = this.host.getActivePlayers().filter((p) => p.alive !== false).length;
        const done = Object.keys(this.state.dayVotes).length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${done} / ${aliveCount} votos`;
        if (done >= aliveCount) this.resolvePuebloDayVote();
      }
    }

    resolvePuebloDawn() {
      this.clearTimer();
      this.setTimerBadge(null);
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
      this.setRoundBadge(`Día ${this.state.nightNum} · Debate`);

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="result-headline">${escapeHtml(headline)}</div>
          <h2 class="stage-title">Debatid y votad desde el móvil</h2>
          <div class="turn-chips">
            ${alive.map((p) => `<div class="turn-chip" style="--pcol:${p.color}">${p.avatar} ${escapeHtml(p.name)}</div>`).join("")}
          </div>
          <div id="vote-progress" class="vote-progress-pill">0 / ${alive.length} votos</div>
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

    // ==================== 5A. PINTURILLO EN VIVO ====================
    nextPinturilloRound() {
      this.round++;
      const players = this.host.getActivePlayers();
      if (this.round > this.maxRounds || this.state.deck.length === 0) return this.showPodium();
      const drawer = players[(this.round - 1) % players.length];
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
            <div class="draw-count" id="draw-guess-log">¡Adivina desde tu móvil!</div>
          </div>
          <div class="tv-canvas-wrap">
            <canvas id="tv-draw-canvas" width="960" height="540"></canvas>
          </div>
        </div>
      `;
      const canvas = document.getElementById("tv-draw-canvas");
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      this.state.drawCtx = ctx;
      this.state.drawCanvas = canvas;

      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(this.gameId === "popurri" ? 38 : 65),
        (t) => this.setTimerBadge(t),
        () => this.endPinturilloRound()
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

          const nonDrawers = this.host.getActivePlayers().filter((p) => p.id !== this.state.drawerId);
          if (this.state.guessedIds.length >= nonDrawers.length) {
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
      const mask = document.getElementById("draw-mask");
      if (mask) mask.textContent = `Palabra: ${this.state.word.word}`;
      const wrap = this.stageEl.querySelector(".draw-stage");
      if (wrap) {
        const bar = document.createElement("div");
        bar.className = "stage-actions";
        bar.innerHTML = `<button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>`;
        wrap.appendChild(bar);
        const nextFn = () => (this.gameId === "popurri" ? this.nextPopurriRound() : this.nextPinturilloRound());
        document.getElementById("btn-game-next").onclick = nextFn;
        window.PartyDPad.setScope("#screen-game", true);
      }
      this.broadcastAllMobileStates();
    }

    // ==================== 5B. GARTIC (TELÉFONO ROTO) ====================
    startGarticChain() {
      const players = this.host.getActivePlayers();
      this.state.subMode = "gartic";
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
        </div>
      `;
      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(35),
        (t) => this.setTimerBadge(t),
        () => this.advanceGarticToDraw()
      );
    }

    advanceGarticToDraw() {
      this.clearTimer();
      const players = this.host.getActivePlayers();
      this.state.chains.forEach((ch, idx) => {
        const text = this.state.submissions[ch.ownerId] || "Un perro volador";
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
          <p class="stage-sub">Mira tu móvil y plasma la frase como puedas.</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${players.length} dibujos</div>
        </div>
      `;
      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(55),
        (t) => this.setTimerBadge(t),
        () => this.advanceGarticToGuess()
      );
    }

    advanceGarticToGuess() {
      this.clearTimer();
      const players = this.host.getActivePlayers();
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
        </div>
      `;
      this.broadcastAllMobileStates();
      this.startTimer(
        this.scaledSec(35),
        (t) => this.setTimerBadge(t),
        () => this.showGarticGallery(0)
      );
    }

    _onGarticAction(player, msg) {
      if (msg.action === "gartic_submit") {
        this.state.submissions[player.id] = msg.value;
        this.syncPlayer(player);
        const total = Object.keys(this.state.submissions).length;
        const needed = this.host.getActivePlayers().length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${needed} listos`;
        if (window.PartyAudio) window.PartyAudio.playMove();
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
      const players = this.host.getActivePlayers();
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

    // ==================== 6. POPURRÍ (EXTRA 1) ====================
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
      this.setRoundBadge(`Popurrí ${this.round} / ${this.maxRounds} · ⚡ Rayo`);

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
        }
      );
    }

    _onTapFrenzyAction(player, msg) {
      if (this.phase === "TAP_ACTIVE" && msg.action === "tap") {
        this.state.taps[player.id] = (this.state.taps[player.id] || 0) + 1;
        if (this._renderTapBars) this._renderTapBars();
      }
    }

    // ==================== 7. DRINK! PREVIAS (EXTRA 2) ====================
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
            <div id="drink-speed-log" class="vote-progress-pill">0 / ${players.length} han pulsado</div>
          </div>
        `;
        this.broadcastAllMobileStates();
        this.startTimer(
          12,
          (t) => this.setTimerBadge(t),
          () => this.resolveDrinkSpeed()
        );
        return;
      }

      if (card.kind === "mas_probable") {
        this.phase = "DRINK_VOTE";
        this.stageEl.innerHTML = `
          <div class="game-card center-stage drink-card">
            <div class="pill-badge">🍻 ¿QUIÉN BEBE?</div>
            <h2 class="game-question">${escapeHtml(card.text)}</h2>
            <div id="vote-progress" class="vote-progress-pill">0 / ${players.length} votos</div>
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
          () => this.resolveDrinkVote()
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
      if (this.phase === "DRINK_SPEED" && msg.action === "buzz") {
        if (this.state.pressOrder.some((x) => x.id === player.id)) return;
        this.state.pressOrder.push({ id: player.id, name: player.name, avatar: player.avatar, ts: msg.serverTs || Date.now() });
        this.syncPlayer(player);
        if (window.PartyAudio) window.PartyAudio.playBuzz();
        const el = document.getElementById("drink-speed-log");
        const total = this.host.getActivePlayers().length;
        if (el) el.textContent = `${this.state.pressOrder.length} / ${total} han pulsado`;
        if (this.state.pressOrder.length >= total) this.resolveDrinkSpeed();
      } else if (this.phase === "DRINK_VOTE" && msg.action === "vote") {
        this.state.votes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const total = Object.keys(this.state.votes).length;
        const needed = this.host.getActivePlayers().length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${needed} votos`;
        if (total >= needed) this.resolveDrinkVote();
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
      this.phase = "DRINK_REVEAL";
      const card = this.state.card;
      const active = this.host.getActivePlayers();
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
      if (window.PartyAudio) window.PartyAudio.playWin();

      const sorted = this.host.players
        .slice()
        .sort((a, b) => (isDrink ? (b.sips || 0) - (a.sips || 0) : b.score - a.score));

      this.stageEl.innerHTML = `
        <div class="game-card center-stage podium-stage">
          <div class="big-emoji">🏆</div>
          <h2 class="stage-title">${isDrink ? "¡FIN DE LA PREVIA!" : "¡PODIO FINAL!"}</h2>
          <div class="podium-list">
            ${sorted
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
