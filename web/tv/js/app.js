/**
 * Partydea Smart TV Main Controller v1.1
 * Manages Intro, Main Menu, Game Modes, Unified Lobby, Active Games,
 * Content Editor, Step-by-Step Help Wizard, 3-Tab Settings (Audio, Generational Packs, GitHub Updater),
 * WebSocket Hub connection, and the Global 2-Second OK Hold QR & Slot Recovery Overlay.
 */
(function () {
  const AVATARS = Array.from({ length: 20 }, (_, i) => `char_${i}`);
  const COLORS = [
    "#ff3d71", "#06b6d4", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899", "#3b82f6", "#f97316",
    "#14b8a6", "#e11d48", "#84cc16", "#6366f1", "#eab308", "#a855f7", "#0ea5e9", "#fb7185",
  ];

  const MAIN_PREVIEWS = {
    play: {
      emoji: "🎉",
      pill: "✨ 11 MODOS · HASTA 24 JUGADORES",
      title: "Convierte tu TV en un concurso real de PS2",
      desc: "Buzz!, Preguntados con Duelos, Trivial Tablero con dado, Mente Vacuna, Código Secreto, Impostor, Pueblo Duerme y más.",
    },
    editor: {
      emoji: "✏️",
      pill: "📦 TU PROPIA FIESTA",
      title: "Personaliza preguntas, palabras y retos",
      desc: "Añade contenido propio desde la TV o el móvil y envía sugerencias directas a la lista oficial.",
    },
    help: {
      emoji: "📱",
      pill: "⚡ SIN INSTALAR NADA",
      title: "Enlaza los móviles en 5 segundos",
      desc: "Te explicamos paso a paso cómo conectar cada móvil al Wi-Fi y cómo recuperar jugadores desconectados.",
    },
    settings: {
      emoji: "⚙️",
      pill: "🎭 GENERACIONES Y ACTUALIZACIONES",
      title: "Ajusta audio, packs generacionales y GitHub",
      desc: "Activa/desactiva Boomer, Millennial, Gen Z o Alfa, ajusta la música estilo Kahoot y actualiza la APK.",
    },
  };

  const HELP_STEPS = [
    {
      visual: "📶",
      title: "Paso 1: Mismo Wi-Fi",
      body: "Asegúrate de que tu Smart TV y los móviles de los jugadores estén conectados a la misma red Wi-Fi.",
      tip: "💡 Al ir por red local, el tiempo de respuesta en Buzz! y Pinturillo es casi instantáneo.",
    },
    {
      visual: "📷",
      title: "Paso 2: Escanea el código QR",
      body: "Abre la cámara de cualquier móvil y apunta al QR de la TV. Se abrirá el mando en el navegador sin instalar nada.",
      tip: "💡 También puedes escribir la dirección IP que sale debajo del QR.",
    },
    {
      visual: "🦊",
      title: "Paso 3: Elige nombre y personaje",
      body: "En tu móvil escribe tu apodo y elige avatar. Al pulsar Entrar aparecerás automáticamente en la sala.",
      tip: "💡 Pueden jugar desde 1 persona hasta 24 amigos a la vez.",
    },
    {
      visual: "⏱️",
      title: "Paso 4: ¿Alguien se desconectó? Mantén OK 2 segundos",
      body: "En CUALQUIER pantalla o en mitad de una partida, mantén pulsado OK más de 2 segundos para ver el QR y los huecos.",
      tip: "🔥 Al volver a escanear el QR, toca tu personaje y recuperas puesto, rol y puntos al instante.",
    },
    {
      visual: "🎉",
      title: "Paso 5: ¡A jugar y activar tus generaciones!",
      body: "En Ajustes → Generaciones puedes activar o desactivar preguntas Boomer, Millennial, Gen Z o Alfa según quién juegue hoy.",
      tip: "🚀 ¡Pulsa Finalizar para volver al menú y empezar la fiesta!",
    },
  ];

  class PartyApp {
    constructor() {
      this.info = {
        appName: "Partydea",
        version: "2.8.0",
        versionCode: 25,
        githubRepo: "salbidea/Partydea",
        joinUrl: location.origin + "/play",
        platform: "desktop",
      };
      this.screen = "intro";
      this.prevScreenBeforeModal = null;
      this.modalOpen = false;
      this.players = [];
      this.adminId = null;
      this.nextSlot = 1;
      this._justJoinedIds = new Set();
      this.selectedGame = null;
      this.lobbyConfigIdx = 0;
      this.lobbyTimeIdxByGame = {};
      this.lobbyBuzzLenIdx = 0;
      this.lobbyDiffs = { 1: true, 2: true, 3: true, 4: true };
      this.lobbyPuebloRoles = { medico: true, vidente: true, cazador: false, cupido: false };
      this.lobbyDrinkAnonymous = false;
      this.lobbyBombaOrder = "order"; // 'order' | 'random'
      this.lobbyBombaShowNext = true;
      this.lobbyDuelosPickMode = "vote"; // 'vote' | 'random'
      this.lobbyQuinitoMode = "classic"; // 'classic' | 'sum'
      this.lobbyAdvOpen = false;
      this.lobbyAdvByGame = {};
      this.previaReflexEnabled = true;
      this.previaRuleEnabled = true;
      this.inPreviaContext = false;
      this.reflexScheduleTimer = null;
      this.reflexActive = false;
      this.reflexPending = false;
      this.reflexState = null;
      this.reflexCountdown = null;
      this.reflexBotTimers = [];
      this.ruleState = null;
      this.ruleCycleTimer = null;
      this.ruleTickInterval = null;
      this.rulePendingAccuse = null;
      this.ruleTrialActive = false;
      this.ruleTrial = null;
      this.ruleBotTimers = [];
      this.helpIdx = 0;
      this.latestRelease = null;
      this.ws = null;
      this.runner = new window.PartyGameRunner(this);
    }

    async init() {
      try {
        const res = await fetch("/api/info");
        if (res.ok) this.info = { ...this.info, ...(await res.json()) };
      } catch (_) {}

      await window.PartyContent.load(this.info);
      window.PartyContent.onChange = () => this.onStoreUpdated();

      this.applySettingsToRuntime();
      this.bindUI();
      this.renderModesGrid();
      this.renderPreviaGrid();
      this.renderEditorLists();
      this.renderHelpStep();
      this.connectWebSocket();

      document.getElementById("main-version").textContent = `Smart TV Party · v${this.info.version}`;
      document.getElementById("settings-ver-pill").textContent = `Partydea v${this.info.version} · Audio, generaciones y GitHub`;
      const updStInit = document.getElementById("update-status");
      if (updStInit) updStInit.innerHTML = `Versión instalada: <strong>v${this._esc(this.info.version)}</strong>`;

      window.PartyDPad.init({
        onBack: () => this.handleBack(),
        onLongPressOk: () => this.toggleSessionModal(true),
      });

      // Global ArrowUp hook for Cultura Chupística / La Bomba ("Volver al anterior")
      window.addEventListener("keydown", (e) => {
        if (
          e.key === "ArrowUp" &&
          this.screen === "game" &&
          !this.modalOpen &&
          !this.reflexActive &&
          !this.ruleTrialActive &&
          this.runner.active &&
          typeof this.runner.onArrowUp === "function"
        ) {
          if (this.runner.onArrowUp()) {
            e.preventDefault();
            e.stopPropagation();
          }
        }
      }, true);

      setTimeout(() => {
        if (window.PartyAudio) {
          window.PartyAudio.ensureContext();
          window.PartyAudio.playIntro();
          window.PartyAudio.setMusicMode("lobby");
        }
      }, 220);

      this._introTimer = setTimeout(() => {
        if (this.screen === "intro") this.goTo("main");
      }, 2400);

      const skipIntro = () => {
        if (this.screen === "intro") {
          clearTimeout(this._introTimer);
          this.goTo("main");
        }
      };
      window.addEventListener("keydown", skipIntro, { once: true });
      document.getElementById("screen-intro").addEventListener("click", skipIntro, { once: true });

      window.onPartydeaUpdateProgress = (pct, statusMsg) => {
        const bar = document.getElementById("update-progress");
        const fill = document.getElementById("update-progress-fill");
        const st = document.getElementById("update-status");
        const installBtn = document.getElementById("btn-install-update");
        if (bar) bar.classList.remove("hidden");
        if (fill) fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        if (st && statusMsg) st.textContent = statusMsg;
        if (pct <= 0 || pct >= 100) {
          this.isDownloadingUpdate = false;
          if (installBtn) {
            installBtn.disabled = false;
            if (this.latestRelease && pct <= 0) {
              installBtn.textContent = `⬇️ Descargar e instalar v${this.latestRelease.version}`;
            }
          }
        }
      };
    }

    // ==================== WEBSOCKET HUB ====================
    connectWebSocket() {
      const proto = location.protocol === "https:" ? "wss:" : "ws:";
      const wsUrl = `${proto}//${location.host}/ws`;
      try {
        this.ws = new WebSocket(wsUrl);
      } catch (_) {
        setTimeout(() => this.connectWebSocket(), 2000);
        return;
      }

      this.ws.onopen = () => this.wsSend({ type: "hello", role: "tv" });
      this.ws.onmessage = (ev) => {
        try {
          this.handleWSMessage(JSON.parse(ev.data));
        } catch (_) {}
      };
      this.ws.onclose = () => setTimeout(() => this.connectWebSocket(), 1800);
    }

    wsSend(obj) {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify(obj));
      }
    }

    sendToPlayer(player, msg) {
      if (!player || !player.clientId) return;
      this.wsSend({ ...msg, toClientId: player.clientId });
    }

    broadcastMobileState(stateObj) {
      this.wsSend({ type: "game_state", ...stateObj });
    }

    handleWSMessage(msg) {
      const t = msg.type;
      if (t === "mobile_connected") {
        const existing = msg.token ? this.players.find((p) => p.token === msg.token) : null;
        if (existing) {
          existing.clientId = msg.clientId;
          existing.connected = true;
          this._markJustJoined(existing.id);
          this.ensureAdmin();
          if (window.PartyAudio) window.PartyAudio.playJoin();
          this.sendJoinedPayload(existing, true);
          this.refreshPlayersUI();
          this.broadcastAdminStates();
          return;
        }
        this.wsSend({
          type: "room_info",
          toClientId: msg.clientId,
          appName: this.info.appName,
          githubRepo: window.PartyContent.settings.githubRepo,
          slots: this.getPublicSlots(),
        });
        return;
      }

      if (t === "request_slots") {
        this.wsSend({
          type: "room_info",
          toClientId: msg.clientId,
          appName: this.info.appName,
          githubRepo: window.PartyContent.settings.githubRepo,
          slots: this.getPublicSlots(),
        });
        return;
      }

      if (t === "mobile_disconnected") {
        // Match strictly by clientId (or fallback to playerId only if player has no active clientId)
        // so a stale closing tab NEVER kicks a newly reconnected tab offline!
        const p = this.players.find(
          (x) => x.clientId === msg.clientId || (!x.clientId && msg.playerId && x.id === msg.playerId)
        );
        if (p) {
          p.connected = false;
          p.clientId = null;
          this.ensureAdmin();
          if (window.PartyAudio) window.PartyAudio.playLeave();
          this.refreshPlayersUI();
          this.broadcastRoomSlots();
          this.broadcastAdminStates();
        }
        return;
      }

      if (t === "join_new") {
        const name = String(msg.name || "Jugador").trim().slice(0, 16) || `Jugador ${this.nextSlot}`;
        const normName = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        // If an OFFLINE human player with the exact same name exists, reclaim their slot instead of duplicating!
        const offlineSame = this.players.find(
          (p) => !p.connected && !p.bot && p.name.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === normName
        );
        if (offlineSame) {
          offlineSame.clientId = msg.clientId;
          offlineSame.connected = true;
          if (msg.token) offlineSame.token = msg.token;
          this._markJustJoined(offlineSame.id);
          this.ensureAdmin();
          if (window.PartyAudio) window.PartyAudio.playJoin();
          if (window.PartyFX && this.screen === "lobby") window.PartyFX.burst(22, 0.66, 0.44);
          this.sendJoinedPayload(offlineSame, true);
          this.refreshPlayersUI();
          this.broadcastRoomSlots();
          this.broadcastAdminStates();
          this.ensurePreviaPassivesStarted();
          return;
        }
        const rawChar = msg.charId || msg.avatar || AVATARS[(this.nextSlot - 1) % AVATARS.length];
        const resolved = window.PartyCharacters ? window.PartyCharacters.resolve(rawChar) : null;
        const charId = resolved ? resolved.id : AVATARS[(this.nextSlot - 1) % AVATARS.length];
        const avatar = resolved ? resolved.badge : "🎮";
        const color = COLORS[(this.nextSlot - 1) % COLORS.length];
        const token = msg.token || "tok_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
        const charConfig = msg.charConfig && typeof msg.charConfig === "object" ? msg.charConfig : null;
        const player = {
          id: "p" + this.nextSlot,
          slot: this.nextSlot++,
          name,
          charId,
          charConfig,
          avatar,
          color,
          token,
          score: 0,
          wins: 0,
          sips: 0,
          alive: true,
          bot: false,
          connected: true,
          clientId: msg.clientId,
        };
        this.players.push(player);
        this._markJustJoined(player.id);
        this.ensureAdmin();
        if (window.PartyAudio) window.PartyAudio.playJoin();
        if (window.PartyFX && this.screen === "lobby") window.PartyFX.burst(24, 0.66, 0.44);
        this.sendJoinedPayload(player, false);
        this.refreshPlayersUI();
        this.broadcastRoomSlots();
        this.broadcastAdminStates();
        this.ensurePreviaPassivesStarted();
        return;
      }

      if (t === "reclaim_slot") {
        const slotPlayer = this.players.find((p) => p.id === msg.playerId);
        if (slotPlayer && !slotPlayer.bot && !slotPlayer.connected) {
          slotPlayer.clientId = msg.clientId;
          slotPlayer.connected = true;
          slotPlayer.bot = false;
          if (msg.token) slotPlayer.token = msg.token;
          this._markJustJoined(slotPlayer.id);
          this.ensureAdmin();
          if (window.PartyAudio) window.PartyAudio.playJoin();
          if (window.PartyFX && this.screen === "lobby") window.PartyFX.burst(22, 0.66, 0.44);
          this.sendJoinedPayload(slotPlayer, true);
          this.refreshPlayersUI();
          this.broadcastRoomSlots();
          this.broadcastAdminStates();
          this.ensurePreviaPassivesStarted();
        } else {
          this.wsSend({
            type: "slots_update",
            toClientId: msg.clientId,
            slots: this.getPublicSlots(),
          });
        }
        return;
      }

      if (t === "admin_action") {
        const p = this.players.find((x) => x.clientId === msg.clientId || x.id === msg.playerId);
        if (p && p.id === this.adminId) {
          if (window.PartyCharacters) window.PartyCharacters.triggerState(p.id, "react", 800);
          this.handleAdminAction(msg.action, msg);
        }
        return;
      }

      if (t === "reflex_action") {
        const p = this.players.find((x) => x.clientId === msg.clientId || x.id === msg.playerId);
        if (p && this.reflexActive) this.handleReflexAction(p, msg);
        return;
      }

      if (t === "rule_action") {
        const p = this.players.find((x) => x.clientId === msg.clientId || x.id === msg.playerId);
        if (p) this.handleRuleAction(p, msg);
        return;
      }

      if (t === "player_action") {
        const p = this.players.find((x) => x.clientId === msg.clientId || x.id === msg.playerId);
        if (p) {
          if (window.PartyCharacters) window.PartyCharacters.triggerState(p.id, "react", 950);
          this.runner.handleAction(p, msg);
        }
        return;
      }

      if (t === "mobile_add_content") {
        const { game, item } = msg;
        if (game && item) {
          window.PartyContent.addCustomItem(game, item).then(() => {
            if (window.PartyAudio) window.PartyAudio.playCorrect();
            this.wsSend({ type: "content_ack", toClientId: msg.clientId, ok: true, message: "¡Añadido a la TV!" });
            this.broadcastCustomListToMobiles();
          });
        }
        return;
      }

      if (t === "mobile_get_custom") {
        this.sendCustomListToClient(msg.clientId);
        return;
      }

      if (t === "mobile_toggle_custom") {
        if (msg.game && msg.id) {
          window.PartyContent.toggleCustomItem(msg.game, msg.id).then(() => {
            if (window.PartyAudio) window.PartyAudio.playSelect();
            this.broadcastCustomListToMobiles();
          });
        }
        return;
      }

      if (t === "mobile_delete_custom") {
        if (msg.game && msg.id) {
          window.PartyContent.removeCustomItem(msg.game, msg.id).then(() => {
            if (window.PartyAudio) window.PartyAudio.playTab();
            this.broadcastCustomListToMobiles();
          });
        }
        return;
      }

      if (t === "mobile_reset_custom_today") {
        window.PartyContent.resetCustomPlayedToday().then(() => {
          if (window.PartyAudio) window.PartyAudio.playCorrect();
          this.broadcastCustomListToMobiles();
        });
        return;
      }

      if (t === "mobile_suggest") {
        window.PartyContent.addSuggestion({
          game: msg.game,
          author: msg.author,
          text: msg.text,
        }).then((res) => {
          this.wsSend({
            type: "suggest_ack",
            toClientId: msg.clientId,
            ok: res.ok,
            sentRemote: Boolean(res.entry && res.entry.sentRemote),
            discordInvite: window.PartyContent.discordInvite,
          });
        });
      }
    }

    sendJoinedPayload(player, reclaimed) {
      this.sendToPlayer(player, {
        type: "joined_ok",
        playerId: player.id,
        token: player.token,
        name: player.name,
        charId: player.charId || "char_0",
        charConfig: player.charConfig || null,
        avatar: player.avatar,
        color: player.color,
        score: player.score,
        sips: player.sips || 0,
        isPrevia: Boolean(this.inPreviaContext),
        wins: player.wins || 0,
        isAdmin: player.id === this.adminId,
        reclaimed,
        githubRepo: window.PartyContent.settings.githubRepo,
      });
      if (this.runner.active) {
        this.runner.syncPlayer(player);
      } else {
        this.sendToPlayer(player, {
          type: "game_state",
          view: "lobby",
          gameName: this.selectedGame ? this.selectedGame.name : "Partydea",
          score: player.score,
          sips: player.sips || 0,
          isPrevia: Boolean(this.inPreviaContext),
          wins: player.wins || 0,
          isAdmin: player.id === this.adminId,
          adminControls: this.getAdminControlsFor(player),
        });
      }
      if (this.reflexActive) this._broadcastReflexMobiles();
      if (this.inPreviaContext && this.previaRuleEnabled && this.ruleState) this._broadcastRuleState();
    }

    ensureAdmin() {
      const current = this.players.find((p) => p.id === this.adminId && p.connected && !p.bot);
      if (current) return current;
      const candidate = this.players.find((p) => p.connected && !p.bot);
      this.adminId = candidate ? candidate.id : null;
      return candidate || null;
    }

    setAdmin(playerId) {
      const target = this.players.find((p) => p.id === playerId && !p.bot);
      if (!target) return;
      this.adminId = target.id;
      if (window.PartyAudio) window.PartyAudio.playSelect();
      this.refreshPlayersUI();
      this.broadcastRoomSlots();
      this.broadcastAdminStates();
    }

    getAdminControlsFor(player) {
      if (!player || player.id !== this.adminId) return null;
      if (this.runner.active) {
        return this.runner.getAdminControls();
      }
      if (this.screen === "lobby" && this.selectedGame) {
        return {
          context: `Sala: ${this.selectedGame.name}`,
          actions: [
            { id: "start_game", label: "🚀 Empezar partida", primary: true },
            { id: "add_bot", label: "🤖 + Bot" },
            { id: "back_modes", label: "🎮 Cambiar juego" },
          ],
        };
      }
      return {
        context: "Menú de TV",
        actions: [{ id: "open_modes", label: "🎮 Ir a Juegos", primary: true }],
      };
    }

    broadcastAdminStates() {
      if (this.runner.active) {
        // Only sync admin's control bar instead of forcing every active phone to re-render!
        const admin = this.players.find((p) => p.id === this.adminId && p.connected && p.clientId);
        if (admin) this.runner.syncPlayer(admin);
        return;
      }
      for (const p of this.players) {
        if (p.connected && p.clientId) {
          this.sendToPlayer(p, {
            type: "game_state",
            view: "lobby",
            gameName: this.selectedGame ? this.selectedGame.name : "Partydea",
            score: p.score,
            sips: p.sips || 0,
            isPrevia: Boolean(this.inPreviaContext),
            wins: p.wins || 0,
            isAdmin: p.id === this.adminId,
            adminControls: this.getAdminControlsFor(p),
          });
        }
      }
    }

    handleAdminAction(action, msg = {}) {
      if (window.PartyAudio) window.PartyAudio.playSelect();
      if (this.runner.active) {
        if (action === "exit_to_modes") {
          this.exitGameToModes();
          return;
        }
        this.runner.handleAdminAction(action, msg);
        return;
      }
      if (action === "start_game" && this.screen === "lobby") {
        const btn = document.getElementById("btn-lobby-start");
        if (btn) btn.click();
      } else if (action === "add_bot" && this.screen === "lobby") {
        this.addDemoBot();
      } else if (action === "back_modes") {
        this.goTo(this.selectedGame && this.selectedGame.isPrevia ? "previa" : "modes");
      } else if (action === "open_modes") {
        this.goTo("modes");
      }
    }

    resetScores() {
      this.players.forEach((p) => {
        p.score = 0;
        p.sips = 0;
        p.alive = true;
        p.pinkCow = false;
      });
      this.refreshPlayersUI();
      this.broadcastRoomSlots();
    }

    awardWins(winnerIds = []) {
      const unique = new Set(winnerIds);
      this.players.forEach((p) => {
        if (unique.has(p.id)) {
          p.wins = (p.wins || 0) + 1;
        }
      });
      this.refreshPlayersUI();
      this.broadcastRoomSlots();
    }

    getPublicSlots() {
      return this.players.map((p) => ({
        id: p.id,
        slot: p.slot,
        name: p.name,
        charId: p.charId || "char_0",
        charConfig: p.charConfig || null,
        avatar: p.avatar,
        color: p.color,
        score: p.score,
        wins: p.wins || 0,
        isAdmin: p.id === this.adminId,
        connected: p.connected,
        bot: p.bot,
      }));
    }

    broadcastRoomSlots() {
      this.wsSend({ type: "slots_update", slots: this.getPublicSlots() });
    }

    getActivePlayers() {
      return this.players;
    }

    getPlayerById(id) {
      return this.players.find((p) => p.id === id);
    }

    addDemoBot() {
      const idx = this.nextSlot;
      const charId = AVATARS[(idx - 1) % AVATARS.length];
      const resolved = window.PartyCharacters ? window.PartyCharacters.resolve(charId) : null;
      const bot = {
        id: "p" + idx,
        slot: this.nextSlot++,
        name: "Bot " + idx,
        charId,
        avatar: resolved ? resolved.badge : "🤖",
        color: COLORS[(idx - 1) % COLORS.length],
        token: "bot_" + idx,
        score: 0,
        wins: 0,
        sips: 0,
        alive: true,
        bot: true,
        connected: true,
        clientId: null,
      };
      this.players.push(bot);
      this._markJustJoined(bot.id);
      if (window.PartyAudio) window.PartyAudio.playJoin();
      if (window.PartyFX && this.screen === "lobby") window.PartyFX.burst(20, 0.66, 0.44);
      this.refreshPlayersUI();
      this.ensurePreviaPassivesStarted();
    }

    _markJustJoined(playerId) {
      this._justJoinedIds.add(playerId);
      setTimeout(() => {
        this._justJoinedIds.delete(playerId);
        if (window.PartyCharacters) {
          document.querySelectorAll(`[data-char-pid="${playerId}"].state-enter`).forEach((el) => {
            el.classList.remove("state-enter");
            el.classList.add("state-idle");
          });
        }
      }, 950);
    }

    renderCharHtml(player, size = "md", state = "idle") {
      if (window.PartyCharacters) {
        return window.PartyCharacters.render(player.charId || player.avatar, {
          size,
          state,
          color: player.color,
          playerId: player.id,
          custom: player.charConfig || null,
        });
      }
      return `<span class="p-av">${player.avatar}</span>`;
    }

    removePlayerSlot(playerId) {
      const p = this.getPlayerById(playerId);
      if (p && p.clientId) this.sendToPlayer(p, { type: "kicked" });
      this.players = this.players.filter((x) => x.id !== playerId);
      this.ensureAdmin();
      this.refreshPlayersUI();
      this.broadcastRoomSlots();
      this.broadcastAdminStates();
    }

    // ==================== NAVIGATION ====================
    goTo(screenName) {
      document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
      const target = document.getElementById(`screen-${screenName}`);
      if (!target) return;
      target.classList.add("active");
      this.screen = screenName;

      const isPreviaCtx =
        screenName === "previa" ||
        ((screenName === "lobby" || screenName === "game") && Boolean(this.selectedGame && this.selectedGame.isPrevia));
      document.body.classList.toggle("beer-theme", isPreviaCtx);
      const prevPrevia = this.inPreviaContext;
      this.inPreviaContext = isPreviaCtx;
      if (prevPrevia !== isPreviaCtx && !this.runner.active) {
        this.broadcastAdminStates();
      }
      if (isPreviaCtx) {
        this.ensurePreviaPassivesStarted();
      } else {
        this.stopReflexSystem();
        this.stopSecretRuleSystem();
      }

      if (screenName !== "game" && window.PartyAudio) {
        window.PartyAudio.setBaseMusicMode(isPreviaCtx ? "previa" : "menu");
        window.PartyAudio.setMusicMode("lobby");
      }
      if (screenName !== "game" && window.PartyFX) {
        window.PartyFX.stopShower();
      }
      if (window.PartyFX) {
        window.PartyFX.setAmbient(!isPreviaCtx && (screenName === "main" || screenName === "modes" || screenName === "lobby"));
      }
      if (screenName === "lobby") {
        this.renderLobby();
        this.broadcastAdminStates();
      }
      else if (screenName === "modes") {
        const grid = document.getElementById("modes-grid");
        if (grid) grid.scrollTop = 0;
        this.broadcastAdminStates();
      }
      else if (screenName === "previa") {
        const grid = document.getElementById("previa-modes-grid");
        if (grid) grid.scrollTop = 0;
        this.broadcastAdminStates();
      }
      else if (screenName === "editor") {
        this.renderEditorFields();
        this.renderEditorLists();
        window.PartyQR.renderToCanvas(document.getElementById("sug-discord-qr"), window.PartyContent.discordInvite, { size: 120 });
      }
      else if (screenName === "settings") this.renderSettingsUI();
      else if (screenName === "help") this.renderHelpStep();

      if (!this.modalOpen) window.PartyDPad.setScope(`#screen-${screenName}`, true);
    }

    handleBack() {
      if (this.reflexActive) {
        if (this.reflexState && this.reflexState.stage === "ledger") this.closeReflexAlert(true);
        return;
      }
      if (this.modalOpen) { this.toggleSessionModal(false); return; }
      if (this.screen === "modes" || this.screen === "editor" || this.screen === "help" || this.screen === "settings") {
        this.goTo("main");
      } else if (this.screen === "previa") {
        this.goTo("modes");
      } else if (this.screen === "lobby") {
        this.goTo(this.selectedGame && this.selectedGame.isPrevia ? "previa" : "modes");
      } else if (this.screen === "game") {
        this.exitGameToModes();
      }
    }

    exitGameToModes() {
      const wasPrevia = Boolean(this.selectedGame && this.selectedGame.isPrevia);
      this.runner.stop(false);
      this.resetScores();
      this.goTo(wasPrevia ? "previa" : "modes");
      this.broadcastAdminStates();
    }

    // ==================== GLOBAL 2-SECOND OK HOLD MODAL ====================
    toggleSessionModal(forceOpen) {
      const next = typeof forceOpen === "boolean" ? forceOpen : !this.modalOpen;
      const modal = document.getElementById("modal-session");
      if (next) {
        this.modalOpen = true;
        this.prevScreenBeforeModal = `#screen-${this.screen}`;
        modal.classList.remove("hidden");
        this.renderSessionModal();
        window.PartyDPad.setScope("#modal-session", true);
      } else {
        this.modalOpen = false;
        modal.classList.add("hidden");
        window.PartyDPad.setScope(this.prevScreenBeforeModal || `#screen-${this.screen}`, true);
      }
    }

    renderSessionModal() {
      const url = this.info.joinUrl;
      document.getElementById("modal-join-url").textContent = url;
      window.PartyQR.renderToCanvas(document.getElementById("modal-qr-canvas"), url, { size: 220 });
      document.getElementById("modal-slot-count").textContent = String(this.players.length);

      const list = document.getElementById("modal-slots-list");
      if (this.players.length === 0) {
        list.innerHTML = `<div class="list-item"><div><strong>Aún no hay jugadores conectados</strong><small>Escanea el código QR de la izquierda con tu móvil.</small></div></div>`;
        return;
      }
      list.innerHTML = this.players
        .map(
          (p) => `
        <div class="slot-row ${p.connected ? "" : "disconnected"}" style="--pcol:${p.color}">
          <div class="slot-left">
            ${this.renderCharHtml(p, "sm", p.connected ? "idle" : "fail")}
            <div>
              <strong>#${p.slot} · ${p.id === this.adminId ? "👑 " : ""}${this._esc(p.name)}</strong>
              <div class="small-muted">${this.inPreviaContext ? `🍺 ${p.sips || 0} tragos acumulados` : `🏆 ${p.wins || 0} vic · ⭐ ${p.score} pts ${p.sips ? `· 🍺 ${p.sips}` : ""}`}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:0.4rem;">
            <span class="slot-status ${p.connected ? "online" : "offline"}">
              ${p.bot ? "🤖 Bot" : p.id === this.adminId ? "👑 Admin" : p.connected ? "🟢 Online" : "🟠 Hueco"}
            </span>
            ${!p.bot && p.id !== this.adminId ? `<button class="tv-btn secondary sm focusable" data-make-admin="${p.id}">👑</button>` : ""}
            <button class="tv-btn danger sm focusable" data-kick="${p.id}">Quitar</button>
          </div>
        </div>
      `
        )
        .join("");

      list.querySelectorAll("[data-make-admin]").forEach((btn) => {
        btn.onclick = () => this.setAdmin(btn.dataset.makeAdmin);
      });
      list.querySelectorAll("[data-kick]").forEach((btn) => {
        btn.onclick = () => this.removePlayerSlot(btn.dataset.kick);
      });
    }

    // ==================== RENDERERS ====================
    refreshPlayersUI() {
      const online = this.players.filter((p) => p.connected).length;
      const total = this.players.length;
      document.getElementById("hud-players-count").textContent = total === 0 ? "0 jugadores" : `${online}/${total} jugadores`;
      document.getElementById("modes-players-pill").textContent = `👥 ${online} conectados`;
      const prevPill = document.getElementById("previa-players-pill");
      if (prevPill) prevPill.textContent = `👥 ${online} conectados`;
      document.getElementById("hero-players-status").textContent =
        total === 0
          ? "0 jugadores conectados · Mantén OK 2s para ver QR"
          : `${online} de ${total} jugadores conectados · Mantén OK 2s para QR y huecos`;

      if (this.screen === "lobby") this.renderLobbyPlayers();
      if (this.modalOpen) this.renderSessionModal();
    }

    renderModesGrid() {
      const grid = document.getElementById("modes-grid");
      grid.innerHTML = window.PARTY_GAMES.map(
        (g, i) => `
        <button class="mode-card focusable ${g.extra ? "extra" : ""}" data-game="${g.id}" ${i === 0 ? 'data-autofocus="true"' : ""}>
          <div class="mode-card-top">
            <div class="mode-ico" style="--accent-bg:${g.accent}33">${g.icon}</div>
            <span class="mode-badge">${this._esc(g.tag)}</span>
          </div>
          <h3>${this._esc(g.name)}</h3>
          <p>${this._esc(g.desc)}</p>
          <div class="mode-meta">
            <span>👥 ${g.playersLabel}</span>
            <span>⏱ ${g.duration}</span>
          </div>
        </button>
      `
      ).join("");

      grid.querySelectorAll(".mode-card").forEach((btn) => {
        btn.onclick = () => {
          if (btn.dataset.game === "drink") {
            if (window.PartyAudio) window.PartyAudio.playDrink();
            this.goTo("previa");
            return;
          }
          this.selectedGame = window.PARTY_GAMES.find((g) => g.id === btn.dataset.game);
          this.lobbyConfigIdx = typeof this.selectedGame.defaultConfigIdx === "number" ? this.selectedGame.defaultConfigIdx : 0;
          this.goTo("lobby");
        };
      });
    }

    renderPreviaGrid() {
      const grid = document.getElementById("previa-modes-grid");
      const list = window.PARTY_PREVIA_GAMES || [];
      if (!grid) return;
      grid.innerHTML = list
        .map(
          (g, i) => `
        <button class="mode-card previa-card focusable" data-pgame="${g.id}" ${i === 0 ? 'data-autofocus="true"' : ""}>
          <div class="mode-card-top">
            <div class="mode-ico" style="--accent-bg:${g.accent}44">${g.icon}</div>
            <span class="mode-badge">${this._esc(g.tag)}</span>
          </div>
          <h3>${this._esc(g.name)}</h3>
          <p>${this._esc(g.desc)}</p>
          <div class="mode-meta">
            <span>👥 ${g.playersLabel}</span>
            <span>🍺 ${g.duration}</span>
          </div>
        </button>
      `
        )
        .join("");

      grid.querySelectorAll(".mode-card").forEach((btn) => {
        btn.onclick = () => {
          this.selectedGame = list.find((g) => g.id === btn.dataset.pgame);
          this.lobbyConfigIdx = typeof this.selectedGame.defaultConfigIdx === "number" ? this.selectedGame.defaultConfigIdx : 0;
          this.goTo("lobby");
        };
      });
    }

    renderLobby() {
      const g = this.selectedGame || window.PARTY_GAMES[0];
      document.getElementById("lobby-game-icon").textContent = g.icon;
      document.getElementById("lobby-game-icon").style.setProperty("--lobby-accent", g.accent);
      document.getElementById("lobby-game-name").textContent = g.name;
      document.getElementById("lobby-game-desc").textContent = g.desc;
      document.getElementById("lobby-game-tag").textContent = g.tag;
      document.getElementById("lobby-min-hint").textContent = g.playersLabel;
      document.getElementById("lobby-config-label").textContent = `${g.configLabel}:`;

      const opt = g.configOptions[this.lobbyConfigIdx] || g.configOptions[0];
      document.getElementById("btn-lobby-config").textContent = `◀ ${opt.label} ▶`;

      // Per-game selectable timer button
      const tOpts = g.timeOptions || [{ value: 20, label: "⏱ 20s" }];
      if (this.lobbyTimeIdxByGame[g.id] === undefined) {
        this.lobbyTimeIdxByGame[g.id] = typeof g.defaultTimeIdx === "number" ? g.defaultTimeIdx : 0;
      }
      const tOpt = tOpts[this.lobbyTimeIdxByGame[g.id] % tOpts.length] || tOpts[0];
      const tLbl = document.getElementById("lobby-time-label");
      if (tLbl) tLbl.textContent = g.id === "popurri" ? "🚀 Velocidad:" : "⏱️ Tiempo:";
      const tBtn = document.getElementById("btn-lobby-time");
      if (tBtn) tBtn.textContent = `◀ ${tOpt.label} ▶`;

      // Show combinable difficulty toggles for games that support difficulty
      const diffBar = document.getElementById("lobby-diff-bar");
      diffBar.classList.toggle("hidden", !g.supportsDifficulty);
      if (g.supportsDifficulty) this.renderLobbyDiffButtons();

      // Show Buzz! pace/length + mobile Q&A toggles for Buzz! and Popurrí
      const qaBar = document.getElementById("lobby-buzz-qa-bar");
      if (qaBar) {
        const showBuzzOpt = g.id === "buzz" || g.id === "popurri";
        qaBar.classList.toggle("hidden", !showBuzzOpt);
        const lenBtn = document.getElementById("btn-lobby-buzz-len");
        if (lenBtn) lenBtn.classList.toggle("hidden", g.id !== "buzz");
        if (showBuzzOpt) {
          this.renderLobbyMobileQAButton();
          this.renderLobbyBuzzLenButton();
        }
      }

      // Show Pueblo Duerme configurable roles + descriptions
      const pdBar = document.getElementById("lobby-pueblo-bar");
      pdBar.classList.toggle("hidden", !g.supportsPuebloConfig);
      if (g.supportsPuebloConfig) this.renderLobbyPuebloButtons();

      // Show Previa Anonymous vs Named Drink Distribution toggle
      const anonBar = document.getElementById("lobby-drink-anon-bar");
      if (anonBar) {
        anonBar.classList.toggle("hidden", !g.isPrevia);
        if (g.isPrevia) this.renderLobbyDrinkAnonButton();
      }
      // Show La Bomba options (Order + Show Next)
      const bombaBar = document.getElementById("lobby-bomba-bar");
      if (bombaBar) {
        bombaBar.classList.toggle("hidden", g.id !== "drink_bomba");
        if (g.id === "drink_bomba") this.renderLobbyBombaButtons();
      }
      // Show Duelos selection mode (Vote vs Random)
      const duelosBar = document.getElementById("lobby-duelos-bar");
      if (duelosBar) {
        duelosBar.classList.toggle("hidden", g.id !== "drink_duelos");
        if (g.id === "drink_duelos") this.renderLobbyDuelosButton();
      }
      // Show Quinito variant toggle (Classic vs Highest Number 2..12)
      const quinitoBar = document.getElementById("lobby-quinito-bar");
      if (quinitoBar) {
        quinitoBar.classList.toggle("hidden", g.id !== "drink_quinito");
        if (g.id === "drink_quinito") this.renderLobbyQuinitoButton();
      }

      // Reset & render Collapsible Per-Game Advanced Characteristics
      this.lobbyAdvOpen = false;
      this.renderLobbyAdvancedPanel(g);
      const lobbyBackBtn = document.getElementById("btn-lobby-back");
      if (lobbyBackBtn) lobbyBackBtn.textContent = g.isPrevia ? "← Zona Previa" : "← Juegos";

      const url = this.info.joinUrl;
      document.getElementById("lobby-join-url").textContent = url;
      window.PartyQR.renderToCanvas(document.getElementById("lobby-qr-canvas"), url, { size: 220 });
      this.renderLobbyPlayers();
    }

    renderLobbyDiffButtons() {
      const labels = { 1: "🟢 Fácil", 2: "🟡 Normal", 3: "🔴 Difícil", 4: "💀 Difícil+" };
      [1, 2, 3, 4].forEach((d) => {
        const btn = document.getElementById(`btn-diff-${d}`);
        if (!btn) return;
        const on = Boolean(this.lobbyDiffs[d]);
        btn.textContent = `${on ? "✅" : "⭕"} ${labels[d]}`;
        btn.classList.toggle("diff-on", on);
      });
    }

    renderLobbyMobileQAButton() {
      const btn = document.getElementById("btn-lobby-mobile-qa");
      if (!btn) return;
      const on = Boolean(window.PartyContent.settings.mobileShowQA);
      btn.textContent = on ? "✅ 📱 Texto en móvil" : "🎨 Solo colores PS2";
      btn.classList.toggle("diff-on", on);
    }

    renderLobbyBuzzLenButton() {
      const btn = document.getElementById("btn-lobby-buzz-len");
      if (!btn) return;
      const opts = [
        { val: "short", label: "⚡ Dinámica (9 preg · 2/modo)" },
        { val: "medium", label: "🎯 Estándar (15 preg · 3/modo)" },
        { val: "long", label: "🛋️ Larga pausada (25 preg · 5/modo)" },
        { val: "marathon", label: "🏆 Maratón PS2 (35 preg · 7/modo)" },
      ];
      const cur = opts[this.lobbyBuzzLenIdx] || opts[0];
      btn.textContent = `◀ ${cur.label} ▶`;
    }

    renderLobbyDrinkAnonButton() {
      const btn = document.getElementById("btn-lobby-drink-anon");
      if (!btn) return;
      const anon = Boolean(this.lobbyDrinkAnonymous);
      btn.textContent = anon ? "🕵️ Anónimo (frases secretas)" : "👤 Con nombres (se ve quién manda)";
      btn.classList.toggle("diff-on", anon);
    }

    renderLobbyBombaButtons() {
      const ob = document.getElementById("btn-lobby-bomba-order");
      if (ob) {
        ob.textContent = this.lobbyBombaOrder === "random" ? "🎲 Orden: Aleatorio" : "🔁 Orden: En orden";
        ob.classList.toggle("diff-on", true);
      }
      const nb = document.getElementById("btn-lobby-bomba-next");
      if (nb) {
        nb.textContent = this.lobbyBombaShowNext ? "👁️ Ver siguiente: ✅ ON" : "🙈 Ver siguiente: OFF";
        nb.classList.toggle("diff-on", this.lobbyBombaShowNext);
      }
    }

    renderLobbyDuelosButton() {
      const db = document.getElementById("btn-lobby-duelos-mode");
      if (!db) return;
      db.textContent = this.lobbyDuelosPickMode === "random" ? "🎲 Selección: Aleatorio" : "🗳️ Selección: Votación de la sala";
      db.classList.toggle("diff-on", true);
    }

    renderLobbyQuinitoButton() {
      const qb = document.getElementById("btn-lobby-quinito-mode");
      if (!qb) return;
      qb.textContent = this.lobbyQuinitoMode === "sum"
        ? "🔢 Por número más alto (2 → 12)"
        : "🎲 Clásico (31..65 < Parejas < 21)";
      qb.classList.toggle("diff-on", true);
    }

    getAdvancedDefsFor(gameId) {
      const DEFS = {
        drink: [
          { key: "baseSips", label: "🍺 Tragos base", opts: [{ v: 1, l: "1 🍺 (Suave)" }, { v: 2, l: "2 🍺 (Normal)" }, { v: 3, l: "3 🍺 (Fuerte)" }, { v: 4, l: "4 🍺 (Bestia)" }], def: 2 },
          { key: "towerFloors", label: "🔺 Pisos Torre", opts: [{ v: 3, l: "3 pisos" }, { v: 4, l: "4 pisos (Normal)" }, { v: 5, l: "5 pisos" }], def: 4 },
          { key: "towerHandCards", label: "🃏 Cartas Torre", opts: [{ v: 2, l: "2 cartas" }, { v: 3, l: "3 cartas (Normal)" }, { v: 4, l: "4 cartas" }], def: 3 },
          { key: "horseStages", label: "🐎 Etapas Caballos", opts: [{ v: 3, l: "3 etapas (Normal)" }, { v: 4, l: "4 etapas" }, { v: 5, l: "5 etapas" }], def: 3 },
          { key: "dueloMaxRounds", label: "⚔️ Rondas Duelo", opts: [{ v: 3, l: "3 rondas" }, { v: 5, l: "5 rondas (Normal)" }, { v: 7, l: "7 rondas" }], def: 5 },
          { key: "bombaRange", label: "💣 Tiempo Bomba", opts: [{ v: "20_40", l: "20–40s (Rápida)" }, { v: "30_60", l: "30–60s (Normal)" }, { v: "45_80", l: "45–80s (Tensa)" }], def: "30_60" },
          { key: "quinitoPopMode", label: "🎲 Modo Quinito", opts: [{ v: "mix", l: "Mixto (21 + 2→12)" }, { v: "classic", l: "Solo Clásico (21)" }, { v: "sum", l: "Solo Suma (2→12)" }], def: "mix" },
        ],
        drink_piramide: [
          { key: "pirHandCards", label: "🃏 Cartas/jugador", opts: [{ v: 2, l: "2 cartas (Normal)" }, { v: 3, l: "3 cartas" }, { v: 4, l: "4 cartas" }], def: 2 },
          { key: "pirSipMult", label: "🍺 Tragos/nivel", opts: [{ v: 1, l: "×1 (1..N 🍺)" }, { v: 2, l: "×2 (2..2N 🍺)" }], def: 1 },
          { key: "pirChallengeMult", label: "🚨 Reto multiplicador", opts: [{ v: 2, l: "×2 (Doble)" }, { v: 3, l: "×3 (Triple)" }], def: 2 },
        ],
        drink_bomba: [
          { key: "bombaRange", label: "⏱️ Tiempo oculto", opts: [{ v: "15_30", l: "15–30s (Rápida)" }, { v: "30_60", l: "30–60s (Normal)" }, { v: "45_90", l: "45–90s (Infarto)" }], def: "30_60" },
          { key: "bombaSips", label: "🍺 Tragos explosión", opts: [{ v: 2, l: "2 🍺" }, { v: 3, l: "3 🍺 (Normal)" }, { v: 4, l: "4 🍺" }, { v: 5, l: "5 🍺" }], def: 3 },
          { key: "bombaCatMode", label: "🔤 Categorías", opts: [{ v: "mix", l: "Mixto (Libres + Letras)" }, { v: "letter", l: "Solo por letras" }, { v: "free", l: "Solo libres" }], def: "mix" },
        ],
        drink_duelos: [
          { key: "dueloMaxRounds", label: "🔥 Rondas a aguantar", opts: [{ v: 3, l: "3 rondas" }, { v: 5, l: "5 rondas (Normal)" }, { v: 7, l: "7 rondas" }], def: 5 },
          { key: "dueloRoomSips", label: "🍺 Tragos sala", opts: [{ v: 1, l: "1 🍺 (Normal)" }, { v: 2, l: "2 🍺" }], def: 1 },
        ],
        drink_bicho: [
          { key: "bichoLoseSips", label: "💀 Tragos perdedor", opts: [{ v: 1, l: "1 🍺" }, { v: 2, l: "2 🍺 (Normal)" }, { v: 3, l: "3 🍺" }, { v: 4, l: "4 🍺" }], def: 2 },
          { key: "bichoWinSips", label: "👑 Tragos ganador", opts: [{ v: 1, l: "1 🍺" }, { v: 2, l: "2 🍺 (Normal)" }, { v: 3, l: "3 🍺" }, { v: 4, l: "4 🍺" }], def: 2 },
          { key: "bichoElevenRule", label: "🐎 Regla del 11", opts: [{ v: true, l: "✅ Activa (iguales→11)" }, { v: false, l: "⭕ Desactivada" }], def: true },
        ],
        drink_quinito: [
          { key: "quinitoStartPot", label: "🍺 Bote inicial", opts: [{ v: 1, l: "1 🍺 (Normal)" }, { v: 2, l: "2 🍺" }, { v: 3, l: "3 🍺" }], def: 1 },
          { key: "quinitoStepPot", label: "📈 Subida/pase", opts: [{ v: 1, l: "+1 🍺 (Normal)" }, { v: 2, l: "+2 🍺" }], def: 1 },
          { key: "quinitoBonusSips", label: "🔥 Bonus 21/12 real", opts: [{ v: 2, l: "2 🍺 (Normal)" }, { v: 3, l: "3 🍺" }, { v: 4, l: "4 🍺" }], def: 2 },
        ],
        drink_cow: [
          { key: "cowWinSips", label: "👑 Mayoría reparte", opts: [{ v: 2, l: "2 🍺" }, { v: 3, l: "3 🍺 (Normal)" }, { v: 4, l: "4 🍺" }, { v: 5, l: "5 🍺" }], def: 3 },
          { key: "cowPinkSips", label: "🩷 Vaca Rosa bebe", opts: [{ v: 2, l: "2 🍺" }, { v: 3, l: "3 🍺 (Normal)" }, { v: 4, l: "4 🍺" }, { v: 5, l: "5 🍺" }], def: 3 },
        ],
      };
      return DEFS[gameId] || [];
    }

    getAdvancedValuesFor(gameId) {
      const defs = this.getAdvancedDefsFor(gameId);
      const saved = this.lobbyAdvByGame[gameId] || {};
      const out = {};
      defs.forEach((d) => {
        out[d.key] = saved[d.key] !== undefined ? saved[d.key] : d.def;
      });
      return out;
    }

    renderLobbyAdvancedPanel(g) {
      const wrap = document.getElementById("lobby-adv-wrap");
      const toggleBtn = document.getElementById("btn-lobby-adv-toggle");
      const panel = document.getElementById("lobby-adv-panel");
      if (!wrap || !toggleBtn || !panel) return;
      const defs = this.getAdvancedDefsFor(g.id);
      wrap.classList.toggle("hidden", defs.length === 0);
      if (defs.length === 0) return;

      toggleBtn.textContent = this.lobbyAdvOpen
        ? `⚙️ Ocultar características avanzadas (${defs.length}) ▴`
        : `⚙️ Características avanzadas (${defs.length}) ▾`;
      panel.classList.toggle("hidden", !this.lobbyAdvOpen);
      if (!this.lobbyAdvOpen) {
        panel.innerHTML = "";
        return;
      }

      const vals = this.getAdvancedValuesFor(g.id);
      panel.innerHTML = `<div class="adv-edit-hint">💡 Pulsa <strong>OK</strong> sobre una opción para cambiarla con <strong>◀ ▶</strong> (y <strong>OK</strong> para fijar)</div>` + defs.map((d) => {
        const curOpt = d.opts.find((o) => o.v === vals[d.key]) || d.opts[0];
        return `
          <div class="adv-item">
            <span>${d.label}:</span>
            <button class="tv-btn secondary sm focusable" data-adv-key="${d.key}" data-steppable="true" data-click-edit="true">◀ ${curOpt.l} ▶</button>
          </div>
        `;
      }).join("");

      panel.querySelectorAll("[data-adv-key]").forEach((btn) => {
        const stepOpt = (delta) => {
          const key = btn.dataset.advKey;
          const def = defs.find((x) => x.key === key);
          if (!def) return;
          if (!this.lobbyAdvByGame[g.id]) this.lobbyAdvByGame[g.id] = {};
          const curVal = this.lobbyAdvByGame[g.id][key] !== undefined ? this.lobbyAdvByGame[g.id][key] : def.def;
          const curIdx = Math.max(0, def.opts.findIndex((o) => o.v === curVal));
          const nextOpt = def.opts[(curIdx + delta + def.opts.length) % def.opts.length];
          this.lobbyAdvByGame[g.id][key] = nextOpt.v;
          btn.textContent = `◀ ${nextOpt.l} ▶`;
        };
        btn.addEventListener("tvstep", (e) => stepOpt(e.detail.delta));
        // Mouse pointer clicks on PC still cycle cleanly when not triggered by D-Pad
        btn.addEventListener("click", (e) => {
          if (e.detail > 0) stepOpt(1);
        });
      });
    }

    renderLobbyPuebloButtons() {
      const roles = { medico: "🩺 Médico", vidente: "🔮 Vidente", cazador: "🏹 Cazador", cupido: "💘 Cupido" };
      Object.entries(roles).forEach(([k, lbl]) => {
        const btn = document.getElementById(`btn-role-${k}`);
        if (!btn) return;
        const on = Boolean(this.lobbyPuebloRoles[k]);
        btn.textContent = `${on ? "✅" : "⭕"} ${lbl}`;
        btn.classList.toggle("diff-on", on);
      });
    }

    renderLobbyPlayers() {
      const list = document.getElementById("lobby-players-list");
      document.getElementById("lobby-player-count").textContent = String(this.players.length);
      if (this.players.length === 0) {
        list.innerHTML = `
          <div class="contestant-empty">
            <div class="empty-spot-ring">📱</div>
            <div>
              <strong>¡Escenario listo! Esperando concursantes...</strong>
              <div class="p-sub">Escanea el QR de la izquierda con tu móvil o pulsa 🤖 + Bot para probar.</div>
            </div>
          </div>`;
        return;
      }
      const compact = this.players.length > 8;
      list.classList.toggle("many-players", compact);
      list.innerHTML = this.players
        .map((p) => {
          const isNew = this._justJoinedIds.has(p.id);
          const charState = !p.connected ? "fail" : isNew ? "enter" : "idle";
          const charMeta = window.PartyCharacters ? window.PartyCharacters.resolve(p.charId || p.avatar) : null;
          return `
        <div class="contestant-card focusable ${p.connected ? "" : "offline"} ${isNew ? "just-joined" : ""}" tabindex="0" style="--pcol:${p.color}">
          ${p.id === this.adminId ? '<span class="contestant-crown" title="Anfitrión">👑</span>' : ""}
          <div class="contestant-stage-wrap">
            <div class="contestant-spotlight"></div>
            ${this.renderCharHtml(p, compact ? "sm" : "md", charState)}
          </div>
          <div class="contestant-desk">
            <div class="contestant-name">${this._esc(p.name)}</div>
            <div class="contestant-meta">
              <span>${charMeta ? charMeta.name : "Jugador"}</span>
              <span class="contestant-wins">${this.selectedGame && this.selectedGame.isPrevia ? `🍺 ${p.sips || 0}` : `🏆 ${p.wins || 0}`}</span>
            </div>
          </div>
        </div>
      `;
        })
        .join("");
    }

    // ==================== CONTENT EDITOR ====================
    renderEditorFields() {
      const game = document.getElementById("ed-game-select").value;
      const extra = document.getElementById("ed-extra-fields");
      const label = document.getElementById("ed-main-label");

      if (game === "buzz" || game === "trivial") {
        label.textContent = game === "trivial" ? "Pregunta para Trivial" : "Pregunta para Buzz!";
        extra.innerHTML = `
          <div class="form-row"><label>Opción A (Correcta)</label><input type="text" id="ed-opt-0" class="tv-input focusable" placeholder="Respuesta correcta" /></div>
          <div class="form-row"><label>Opción B</label><input type="text" id="ed-opt-1" class="tv-input focusable" placeholder="Opción falsa 1" /></div>
          <div class="form-row"><label>Opción C</label><input type="text" id="ed-opt-2" class="tv-input focusable" placeholder="Opción falsa 2" /></div>
          <div class="form-row"><label>Opción D</label><input type="text" id="ed-opt-3" class="tv-input focusable" placeholder="Opción falsa 3" /></div>
        `;
      } else if (game === "impostor") {
        label.textContent = "Palabra secreta (El Impostor)";
        extra.innerHTML = `
          <div class="form-row"><label>Pista para el Impostor</label><input type="text" id="ed-hint" class="tv-input focusable" placeholder="Ej: Comida rápida" /></div>
        `;
      } else if (game === "most_likely") {
        label.textContent = "Frase (¿Quién es más probable que...?)";
        extra.innerHTML = "";
      } else if (game === "pinturillo") {
        label.textContent = "Palabra para dibujar (Pinturillo)";
        extra.innerHTML = "";
      } else if (game === "mente_vacuna") {
        label.textContent = "Pregunta para pensar igual que la mayoría (Mente Vacuna)";
        extra.innerHTML = "";
      } else if (game === "codigo_secreto") {
        label.textContent = "Palabra clave (1 palabra en mayúsculas para el tablero 5×5)";
        extra.innerHTML = "";
      } else if (game === "drink") {
        label.textContent = "Frase de Yo Nunca o Reto (Previa)";
        extra.innerHTML = `
          <div class="form-row">
            <label>Tipo de carta</label>
            <select id="ed-drink-kind" class="tv-input focusable">
              <option value="yo_nunca">🙋 Yo Nunca (2 columnas: Yo Sí / Yo No)</option>
              <option value="verdad_o_trago">🔥 Verdad o Trago</option>
              <option value="reto">🍻 Reto / Norma</option>
            </select>
          </div>
          <div class="form-row"><label>Tragos (1 a 5)</label><input type="number" id="ed-sips" min="1" max="5" value="2" class="tv-input focusable" /></div>
        `;
      } else if (game === "prefieres") {
        label.textContent = "Opción AZUL (¿Qué Prefieres?)";
        extra.innerHTML = `
          <div class="form-row"><label>Opción ROJA (¿Qué Prefieres?)</label><input type="text" id="ed-pref-b" class="tv-input focusable" placeholder="Ej: Comer toda tu vida comida fría" /></div>
        `;
      } else if (game === "duelos") {
        label.textContent = "Pregunta para Duelos (ej: ¿Quién de los dos...?)";
        extra.innerHTML = "";
      } else if (game === "five_sec") {
        label.textContent = "Reto para 5 Segundos (ej: Di 3 cosas que...)";
        extra.innerHTML = "";
      } else if (game === "bomba") {
        label.textContent = "Categoría para Cultura Chupística / La Bomba";
        extra.innerHTML = "";
      }
    }

    sendCustomListToClient(clientId) {
      if (!clientId) return;
      const items = window.PartyContent.getAllCustomFlat("all").map((it) => ({
        id: it.id,
        game: it.game,
        gameLabel: it.gameLabel,
        title: it.q || it.word || it.text || (it.a ? `🔵 ${it.a} vs 🔴 ${it.b}` : "Elemento"),
        kind: it.kind || null,
        sips: it.sips || null,
        hint: it.hint || null,
        enabled: it.enabled !== false,
        playedToday: Boolean(it.playedToday),
      }));
      this.wsSend({ type: "custom_list_update", toClientId: clientId, items });
    }

    broadcastCustomListToMobiles() {
      for (const p of this.players) {
        if (p.connected && p.clientId) this.sendCustomListToClient(p.clientId);
      }
    }

    renderEditorLists() {
      const filterEl = document.getElementById("ed-filter-game");
      const filterVal = filterEl ? filterEl.value : "all";
      const allCustom = window.PartyContent.getAllCustomFlat("all");
      const customItems = filterVal === "all" ? allCustom : allCustom.filter((x) => x.game === filterVal);
      document.getElementById("ed-custom-count").textContent = `${customItems.length}${filterVal !== "all" ? `/${allCustom.length}` : ""}`;
      const cList = document.getElementById("ed-custom-list");
      if (customItems.length === 0) {
        cList.innerHTML = `<div class="list-item"><div><strong>${allCustom.length ? "Sin preguntas propias en este filtro" : "Sin contenido propio todavía"}</strong><small>Añade bromas internas o preguntas desde aquí o desde el móvil (botón ✏️).</small></div></div>`;
      } else {
        cList.innerHTML = customItems
          .map((item) => {
            const title = item.q || item.word || item.text || (item.a ? `🔵 ${item.a} vs 🔴 ${item.b}` : "Elemento");
            const enabled = item.enabled !== false;
            const statusTag = !enabled
              ? `<span style="color:#94a3b8;">⭕ Deshabilitada</span>`
              : item.playedToday
                ? `<span style="color:#60a5fa;">✅ Ya salió hoy (no repite hasta mañana)</span>`
                : `<span style="color:#fde047;">🔥 Prioritaria hoy</span>`;
            const extraMeta = item.hint ? `Pista: ${this._esc(item.hint)}` : item.kind === "yo_nunca" ? `🙋 Yo Nunca · ${item.sips || 1} 🍺` : item.sips ? `🍺 ${item.sips} tragos` : "";
            return `
            <div class="list-item" style="${enabled ? "" : "opacity:0.55;"}">
              <div style="min-width:0;">
                <strong><span style="color:#fde047;">[${this._esc(item.gameLabel || item.game)}]</span> ${this._esc(title)}</strong>
                <small>${statusTag}${extraMeta ? ` · ${extraMeta}` : ""}</small>
              </div>
              <div style="display:flex;align-items:center;gap:0.35rem;flex-shrink:0;">
                <button class="tv-btn ${enabled ? "secondary diff-on" : "ghost"} sm focusable" data-tog-game="${item.game}" data-tog-id="${item.id}" title="${enabled ? "Deshabilitar" : "Habilitar"}">${enabled ? "✅ ON" : "⭕ OFF"}</button>
                <button class="tv-btn danger sm focusable" data-del-game="${item.game}" data-del-id="${item.id}" title="Borrar">🗑️</button>
              </div>
            </div>
          `;
          })
          .join("");
        cList.querySelectorAll("[data-tog-id]").forEach((btn) => {
          btn.onclick = () => window.PartyContent.toggleCustomItem(btn.dataset.togGame, btn.dataset.togId);
        });
        cList.querySelectorAll("[data-del-id]").forEach((btn) => {
          btn.onclick = () => window.PartyContent.removeCustomItem(btn.dataset.delGame, btn.dataset.delId);
        });
      }

      const sugs = window.PartyContent.suggestions;
      document.getElementById("sug-count").textContent = String(sugs.length);
      const sList = document.getElementById("sug-list");
      if (sugs.length === 0) {
        sList.innerHTML = `<div class="list-item"><div><strong>Bandeja vacía</strong><small>Las sugerencias aparecerán aquí.</small></div></div>`;
      } else {
        sList.innerHTML = sugs
          .map(
            (s) => `
          <div class="list-item">
            <div>
              <strong>[${this._esc(s.game)}] ${this._esc(s.text)}</strong>
              <small>Por ${this._esc(s.author)} · ${this._esc(s.createdAt)} ${s.sentRemote ? "· ✅ Online" : "· 💾 Local"}</small>
            </div>
          </div>
        `
          )
          .join("");
      }
    }

    // ==================== HELP WIZARD ====================
    renderHelpStep() {
      const step = HELP_STEPS[this.helpIdx];
      document.getElementById("help-step-pill").textContent = `Paso ${this.helpIdx + 1} de ${HELP_STEPS.length}`;
      document.getElementById("help-visual").textContent = step.visual;
      document.getElementById("help-title").textContent = step.title;
      document.getElementById("help-body").textContent = step.body;
      document.getElementById("help-tip").textContent = step.tip;

      const dots = document.getElementById("help-dots");
      dots.innerHTML = HELP_STEPS.map((_, i) => `<div class="help-dot ${i === this.helpIdx ? "active" : ""}"></div>`).join("");

      const prevBtn = document.getElementById("btn-help-prev");
      const nextBtn = document.getElementById("btn-help-next");
      prevBtn.style.visibility = this.helpIdx === 0 ? "hidden" : "visible";
      nextBtn.textContent = this.helpIdx === HELP_STEPS.length - 1 ? "✅ ¡Entendido! Ir al Menú" : "Siguiente →";
    }

    // ==================== SETTINGS & GITHUB UPDATER ====================
    applySettingsToRuntime() {
      const s = window.PartyContent.settings;
      document.body.dataset.theme = s.theme || "neon";
      if (window.PartyAudio) {
        window.PartyAudio.setVolumes({
          master: (s.masterVol ?? 80) / 100,
          sfx: (s.sfxVol ?? 85) / 100,
          music: (s.musicVol ?? 40) / 100,
          musicEnabled: s.musicEnabled !== false,
        });
      }
    }

    renderSettingsUI() {
      const s = window.PartyContent.settings;
      document.getElementById("bar-master").style.width = `${s.masterVol}%`;
      document.getElementById("val-master").textContent = `${s.masterVol}%`;
      document.getElementById("bar-sfx").style.width = `${s.sfxVol}%`;
      document.getElementById("val-sfx").textContent = `${s.sfxVol}%`;
      document.getElementById("bar-music").style.width = `${s.musicEnabled ? s.musicVol : 0}%`;
      document.getElementById("val-music").textContent = s.musicEnabled ? `${s.musicVol}%` : "OFF";

      const speedMap = { fast: "Rápido", normal: "Normal", relaxed: "Relajado" };
      const themeMap = { neon: "Plató Partydea", retro: "Noche Retro", sunset: "Atardecer Pop" };
      document.getElementById("val-speed").textContent = speedMap[s.roundSpeed] || "Normal";
      document.getElementById("val-theme").textContent = themeMap[s.theme] || "Plató Partydea";
      document.getElementById("val-spicy").textContent = s.spicyFilter ? "Activado" : "Desactivado";
      const qaEl = document.getElementById("val-mobile-qa");
      if (qaEl) {
        qaEl.textContent = s.mobileShowQA ? "✅ Con texto" : "🎨 Solo colores";
        qaEl.className = `pill-val ${s.mobileShowQA ? "on" : "off"}`;
      }

      const setPill = (id, on) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.textContent = on ? "✅ Activado" : "⭕ Desactivado";
        el.className = `pill-val ${on ? "on" : "off"}`;
      };
      setPill("val-gen-boomer", s.genBoomer !== false);
      setPill("val-gen-millennial", s.genMillennial !== false);
      setPill("val-gen-z", s.genZ !== false);
      setPill("val-gen-alfa", s.genAlfa === true);
    }

    switchSettingsTab(tab) {
      const panes = { audio: "spane-audio", gens: "spane-gens", updates: "spane-updates" };
      const tabs = { audio: "stab-audio", gens: "stab-gens", updates: "stab-updates" };
      Object.entries(panes).forEach(([k, id]) => {
        document.getElementById(id).classList.toggle("hidden", k !== tab);
        const btn = document.getElementById(tabs[k]);
        btn.classList.toggle("primary", k === tab);
        btn.classList.toggle("secondary", k !== tab);
      });
      if (tab === "updates" && !this.latestRelease && !this.isDownloadingUpdate) {
        const st = document.getElementById("update-status");
        if (st && this.info && this.info.version) {
          st.innerHTML = `Versión instalada: <strong>v${this._esc(this.info.version)}</strong>`;
        }
      }
    }

    onStoreUpdated() {
      this.applySettingsToRuntime();
      if (this.screen === "editor") this.renderEditorLists();
      if (this.screen === "settings") this.renderSettingsUI();
    }

    async checkGithubUpdates() {
      const repo = (window.PartyContent.githubRepo || "salbidea/Partydea").trim();
      const st = document.getElementById("update-status");
      const notes = document.getElementById("update-notes");
      const installBtn = document.getElementById("btn-install-update");
      installBtn.classList.add("hidden");

      st.textContent = "🔍 Comprobando si hay una nueva versión disponible...";
      notes.textContent = "";

      try {
        const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const rel = await res.json();
        const remoteVer = String(rel.tag_name || "").replace(/^v/i, "");
        const localVer = String(this.info.version || "1.0.0").replace(/^v/i, "");
        const apkAssets = (rel.assets || []).filter((a) => String(a.name).toLowerCase().endsWith(".apk"));
        const apkAsset =
          apkAssets.find((a) => String(a.name).toLowerCase().includes(remoteVer.toLowerCase())) ||
          apkAssets[0] ||
          null;

        this.latestRelease = {
          version: remoteVer || rel.tag_name,
          apkUrl: apkAsset ? apkAsset.browser_download_url : rel.html_url,
          apkName: apkAsset ? apkAsset.name : "Release",
          isApk: Boolean(apkAsset),
          htmlUrl: rel.html_url,
        };

        const isNewer = this.compareSemver(remoteVer, localVer) > 0;
        if (isNewer) {
          st.innerHTML = `✨ <strong>Nueva versión v${this._esc(remoteVer)} encontrada</strong>`;
          notes.textContent = `Versión instalada: v${localVer} · Pulsa el botón de abajo para descargar e instalar.`;
          installBtn.textContent = apkAsset ? `⬇️ Descargar e instalar v${remoteVer}` : "🌐 Abrir en GitHub";
          installBtn.disabled = false;
          installBtn.classList.remove("hidden");
          requestAnimationFrame(() => window.PartyDPad && window.PartyDPad.focus(installBtn, false));
        } else {
          st.innerHTML = `✅ Estás al día (<strong>v${this._esc(localVer)}</strong>)`;
          notes.textContent = `No hay versiones más recientes disponibles.`;
          if (apkAsset) {
            installBtn.textContent = `🔄 Reinstalar v${remoteVer}`;
            installBtn.disabled = false;
            installBtn.classList.remove("hidden");
          }
        }
      } catch (err) {
        st.innerHTML = `❌ No se pudo comprobar actualizaciones (${this._esc(err.message)}).`;
      }
    }

    installLatestUpdate() {
      if (!this.latestRelease || this.isDownloadingUpdate) return;
      const installBtn = document.getElementById("btn-install-update");
      if (window.AndroidBridge && typeof window.AndroidBridge.downloadAndInstallApk === "function" && this.latestRelease.isApk) {
        this.isDownloadingUpdate = true;
        if (installBtn) {
          installBtn.disabled = true;
          installBtn.textContent = `⏳ Descargando v${this.latestRelease.version}...`;
        }
        document.getElementById("update-status").textContent = `⬇️ Descargando nueva versión v${this.latestRelease.version}...`;
        const bar = document.getElementById("update-progress");
        const fill = document.getElementById("update-progress-fill");
        if (bar) bar.classList.remove("hidden");
        if (fill) fill.style.width = "3%";
        window.AndroidBridge.downloadAndInstallApk(this.latestRelease.apkUrl);
      } else {
        window.open(this.latestRelease.apkUrl || this.latestRelease.htmlUrl, "_blank");
      }
    }

    compareSemver(a, b) {
      const pa = String(a || "0").split(".").map((n) => parseInt(n, 10) || 0);
      const pb = String(b || "0").split(".").map((n) => parseInt(n, 10) || 0);
      for (let i = 0; i < 3; i++) {
        if ((pa[i] || 0) > (pb[i] || 0)) return 1;
        if ((pa[i] || 0) < (pb[i] || 0)) return -1;
      }
      return 0;
    }

    // ==================== EVENT BINDINGS ====================
    bindUI() {
      document.querySelectorAll(".menu-btn").forEach((btn) => {
        btn.addEventListener("tvfocus", () => {
          const p = MAIN_PREVIEWS[btn.dataset.preview];
          if (!p) return;
          document.getElementById("hero-svg-emoji").textContent = p.emoji;
          document.getElementById("hero-pill").textContent = p.pill;
          document.getElementById("hero-title").textContent = p.title;
          document.getElementById("hero-desc").textContent = p.desc;
        });
      });

      document.getElementById("nav-play").onclick = () => this.goTo("modes");
      document.getElementById("nav-editor").onclick = () => this.goTo("editor");
      document.getElementById("nav-help").onclick = () => { this.helpIdx = 0; this.goTo("help"); };
      document.getElementById("nav-settings").onclick = () => { this.switchSettingsTab("audio"); this.goTo("settings"); };

      document.getElementById("btn-modes-back").onclick = () => this.goTo("main");
      const prevBack = document.getElementById("btn-previa-back");
      if (prevBack) prevBack.onclick = () => this.goTo("modes");
      const reflexToggle = document.getElementById("btn-previa-reflex-toggle");
      if (reflexToggle) {
        const syncReflexBtn = () => {
          reflexToggle.textContent = this.previaReflexEnabled ? "⚡ Reflejos (3–10m): ✅ ON" : "⚡ Reflejos (3–10m): ⭕ OFF";
          reflexToggle.classList.toggle("diff-on", this.previaReflexEnabled);
        };
        syncReflexBtn();
        reflexToggle.onclick = () => {
          this.previaReflexEnabled = !this.previaReflexEnabled;
          syncReflexBtn();
          if (this.previaReflexEnabled && this.inPreviaContext) {
            this.scheduleNextReflex();
          } else {
            this.stopReflexSystem();
          }
        };
      }
      const ruleToggle = document.getElementById("btn-previa-rule-toggle");
      if (ruleToggle) {
        const syncRuleBtn = () => {
          ruleToggle.textContent = this.previaRuleEnabled ? "🕵️ Regla Secreta (5m): ✅ ON" : "🕵️ Regla Secreta (5m): ⭕ OFF";
          ruleToggle.classList.toggle("diff-on", this.previaRuleEnabled);
        };
        syncRuleBtn();
        ruleToggle.onclick = () => {
          this.previaRuleEnabled = !this.previaRuleEnabled;
          syncRuleBtn();
          if (this.previaRuleEnabled && this.inPreviaContext) {
            this.startSecretRuleSystem();
          } else {
            this.stopSecretRuleSystem();
          }
        };
      }
      document.getElementById("btn-lobby-back").onclick = () => this.goTo(this.selectedGame && this.selectedGame.isPrevia ? "previa" : "modes");
      document.getElementById("btn-editor-back").onclick = () => this.goTo("main");
      document.getElementById("btn-help-back").onclick = () => this.goTo("main");
      document.getElementById("btn-settings-back").onclick = () => this.goTo("main");
      document.getElementById("btn-game-exit").onclick = () => this.exitGameToModes();

      const cfgBtn = document.getElementById("btn-lobby-config");
      const cycleLobbyConfig = (delta) => {
        const g = this.selectedGame || window.PARTY_GAMES[0];
        this.lobbyConfigIdx = (this.lobbyConfigIdx + delta + g.configOptions.length) % g.configOptions.length;
        cfgBtn.textContent = `◀ ${g.configOptions[this.lobbyConfigIdx].label} ▶`;
      };
      cfgBtn.onclick = () => cycleLobbyConfig(1);
      cfgBtn.addEventListener("tvstep", (e) => cycleLobbyConfig(e.detail.delta));

      const timeBtn = document.getElementById("btn-lobby-time");
      if (timeBtn) {
        const cycleLobbyTime = (delta) => {
          const g = this.selectedGame || window.PARTY_GAMES[0];
          const tOpts = g.timeOptions || [{ value: 20, label: "⏱ 20s" }];
          const cur = this.lobbyTimeIdxByGame[g.id] ?? (typeof g.defaultTimeIdx === "number" ? g.defaultTimeIdx : 0);
          const next = (cur + delta + tOpts.length) % tOpts.length;
          this.lobbyTimeIdxByGame[g.id] = next;
          timeBtn.textContent = `◀ ${tOpts[next].label} ▶`;
        };
        timeBtn.onclick = () => cycleLobbyTime(1);
        timeBtn.addEventListener("tvstep", (e) => cycleLobbyTime(e.detail.delta));
      }

      // Combinable difficulty toggles (always keep at least 1 active!)
      [1, 2, 3, 4].forEach((d) => {
        const btn = document.getElementById(`btn-diff-${d}`);
        if (!btn) return;
        btn.onclick = () => {
          const activeCount = [1, 2, 3, 4].filter((x) => this.lobbyDiffs[x]).length;
          if (this.lobbyDiffs[d] && activeCount <= 1) return;
          this.lobbyDiffs[d] = !this.lobbyDiffs[d];
          this.renderLobbyDiffButtons();
        };
      });

      const btnMobQa = document.getElementById("btn-lobby-mobile-qa");
      if (btnMobQa) {
        btnMobQa.onclick = () => {
          window.PartyContent.settings.mobileShowQA = !window.PartyContent.settings.mobileShowQA;
          window.PartyContent.persist();
          this.renderLobbyMobileQAButton();
        };
      }

      const btnBuzzLen = document.getElementById("btn-lobby-buzz-len");
      if (btnBuzzLen) {
        const stepLen = (delta) => {
          this.lobbyBuzzLenIdx = (this.lobbyBuzzLenIdx + delta + 4) % 4;
          this.renderLobbyBuzzLenButton();
        };
        btnBuzzLen.onclick = () => stepLen(1);
        btnBuzzLen.addEventListener("tvstep", (e) => stepLen(e.detail.delta));
      }

      // Pueblo Duerme role toggles + live 1-line description on focus/click
      ["medico", "vidente", "cazador", "cupido"].forEach((rk) => {
        const btn = document.getElementById(`btn-role-${rk}`);
        if (!btn) return;
        const showDesc = () => {
          const line = document.getElementById("lobby-role-desc");
          if (line && btn.dataset.roledesc) line.textContent = btn.dataset.roledesc;
        };
        btn.addEventListener("tvfocus", showDesc);
        btn.onclick = () => {
          this.lobbyPuebloRoles[rk] = !this.lobbyPuebloRoles[rk];
          this.renderLobbyPuebloButtons();
          showDesc();
        };
      });

      const btnDrinkAnon = document.getElementById("btn-lobby-drink-anon");
      if (btnDrinkAnon) {
        btnDrinkAnon.onclick = () => {
          this.lobbyDrinkAnonymous = !this.lobbyDrinkAnonymous;
          this.renderLobbyDrinkAnonButton();
        };
      }
      const btnBombaOrder = document.getElementById("btn-lobby-bomba-order");
      if (btnBombaOrder) {
        btnBombaOrder.onclick = () => {
          this.lobbyBombaOrder = this.lobbyBombaOrder === "order" ? "random" : "order";
          this.renderLobbyBombaButtons();
        };
      }
      const btnBombaNext = document.getElementById("btn-lobby-bomba-next");
      if (btnBombaNext) {
        btnBombaNext.onclick = () => {
          this.lobbyBombaShowNext = !this.lobbyBombaShowNext;
          this.renderLobbyBombaButtons();
        };
      }
      const btnDuelosMode = document.getElementById("btn-lobby-duelos-mode");
      if (btnDuelosMode) {
        btnDuelosMode.onclick = () => {
          this.lobbyDuelosPickMode = this.lobbyDuelosPickMode === "vote" ? "random" : "vote";
          this.renderLobbyDuelosButton();
        };
      }
      const btnQuinitoMode = document.getElementById("btn-lobby-quinito-mode");
      if (btnQuinitoMode) {
        btnQuinitoMode.onclick = () => {
          this.lobbyQuinitoMode = this.lobbyQuinitoMode === "classic" ? "sum" : "classic";
          this.renderLobbyQuinitoButton();
        };
      }
      const btnAdvToggle = document.getElementById("btn-lobby-adv-toggle");
      if (btnAdvToggle) {
        btnAdvToggle.onclick = () => {
          this.lobbyAdvOpen = !this.lobbyAdvOpen;
          this.renderLobbyAdvancedPanel(this.selectedGame || window.PARTY_GAMES[0]);
        };
      }

      document.getElementById("btn-lobby-add-bot").onclick = () => this.addDemoBot();
      document.getElementById("btn-lobby-start").onclick = () => {
        const g = this.selectedGame || window.PARTY_GAMES[0];
        if (this.players.length === 0) this.addDemoBot();
        const opt = g.configOptions[this.lobbyConfigIdx] || g.configOptions[0];
        const activeDiffs = [1, 2, 3, 4].filter((d) => this.lobbyDiffs[d]);
        const buzzLens = ["short", "medium", "long", "marathon"];
        const tOpts = g.timeOptions || [{ value: 20, label: "⏱ 20s" }];
        const tIdx = this.lobbyTimeIdxByGame[g.id] ?? (typeof g.defaultTimeIdx === "number" ? g.defaultTimeIdx : 0);
        const chosenTime = (tOpts[tIdx % tOpts.length] || tOpts[0]).value;
        this.goTo("game");
        this.runner.start(g.id, opt.value, {
          difficulties: activeDiffs.length ? activeDiffs : [1, 2, 3, 4],
          puebloRoles: { ...this.lobbyPuebloRoles },
          buzzLength: buzzLens[this.lobbyBuzzLenIdx] || "short",
          timeSec: chosenTime,
          drinkAnonymous: Boolean(this.lobbyDrinkAnonymous),
          bombaOrder: this.lobbyBombaOrder,
          bombaShowNext: Boolean(this.lobbyBombaShowNext),
          duelosPickMode: this.lobbyDuelosPickMode,
          quinitoMode: this.lobbyQuinitoMode,
          adv: this.getAdvancedValuesFor(g.id),
        });
      };

      // Editor tabs (preserve .focused class!)
      const switchEditorTab = (which) => {
        const isAdd = which === "add";
        document.getElementById("editor-pane-add").classList.toggle("hidden", !isAdd);
        document.getElementById("editor-pane-suggest").classList.toggle("hidden", isAdd);
        document.getElementById("tab-editor-add").classList.toggle("primary", isAdd);
        document.getElementById("tab-editor-add").classList.toggle("secondary", !isAdd);
        document.getElementById("tab-editor-suggest").classList.toggle("primary", !isAdd);
        document.getElementById("tab-editor-suggest").classList.toggle("secondary", isAdd);
      };
      document.getElementById("tab-editor-add").onclick = () => switchEditorTab("add");
      document.getElementById("tab-editor-add").addEventListener("tvfocus", () => switchEditorTab("add"));
      document.getElementById("tab-editor-suggest").onclick = () => switchEditorTab("suggest");
      document.getElementById("tab-editor-suggest").addEventListener("tvfocus", () => switchEditorTab("suggest"));
      document.getElementById("ed-game-select").onchange = () => this.renderEditorFields();
      const edFilter = document.getElementById("ed-filter-game");
      if (edFilter) edFilter.onchange = () => this.renderEditorLists();
      const edResetToday = document.getElementById("btn-ed-reset-today");
      if (edResetToday) {
        edResetToday.onclick = async () => {
          await window.PartyContent.resetCustomPlayedToday();
          if (window.PartyAudio) window.PartyAudio.playCorrect();
          this.broadcastCustomListToMobiles();
        };
      }

      document.getElementById("btn-ed-save").onclick = async () => {
        const game = document.getElementById("ed-game-select").value;
        const mainText = document.getElementById("ed-main-text").value.trim();
        const st = document.getElementById("ed-save-status");
        if (!mainText) { st.textContent = "⚠️ Escribe algo primero"; return; }
        let item = null;
        if (game === "buzz" || game === "trivial") {
          const opts = [0, 1, 2, 3].map((i) => (document.getElementById(`ed-opt-${i}`)?.value || "").trim() || `Opción ${i + 1}`);
          item = { q: mainText, options: opts, answer: 0, cat: "Personalizada", trivCat: "cultura" };
        } else if (game === "impostor") {
          item = { word: mainText, hint: (document.getElementById("ed-hint")?.value || "").trim() || "Personalizada", cat: "Personalizada" };
        } else if (game === "most_likely") {
          item = { text: mainText, spicy: false };
        } else if (game === "pinturillo") {
          item = { word: mainText, diff: "Personalizada" };
        } else if (game === "mente_vacuna") {
          item = { q: mainText, cat: "🐄 Personalizada", samples: [] };
        } else if (game === "codigo_secreto") {
          item = { word: mainText.toUpperCase().split(/\s+/)[0] };
        } else if (game === "drink") {
          const dKind = document.getElementById("ed-drink-kind")?.value || "yo_nunca";
          item = { kind: dKind, text: mainText, sips: Number(document.getElementById("ed-sips")?.value) || 2, level: 1 };
        } else if (game === "prefieres") {
          const bTxt = (document.getElementById("ed-pref-b")?.value || "").trim() || "La otra opción";
          item = { a: mainText, b: bTxt };
        } else if (game === "duelos" || game === "five_sec" || game === "bomba") {
          item = { text: mainText };
        }
        await window.PartyContent.addCustomItem(game, item);
        document.getElementById("ed-main-text").value = "";
        this.broadcastCustomListToMobiles();
        st.textContent = "✅ ¡Guardado en esta TV!";
        setTimeout(() => (st.textContent = ""), 3000);
      };

      document.getElementById("btn-sug-send").onclick = async () => {
        const game = document.getElementById("sug-game").value;
        const author = document.getElementById("sug-author").value.trim() || "TV Host";
        const text = document.getElementById("sug-text").value.trim();
        const st = document.getElementById("sug-status");
        if (!text) { st.textContent = "⚠️ Escribe tu sugerencia"; return; }
        const res = await window.PartyContent.addSuggestion({ game, author, text });
        if (res.ok) {
          document.getElementById("sug-text").value = "";
          st.textContent = res.entry.sentRemote ? "✅ ¡Enviado a Discord (#sugerencias-contenido)!" : "✅ ¡Guardado en la Bandeja local!";
        }
      };

      // Help wizard
      document.getElementById("btn-help-prev").onclick = () => {
        if (this.helpIdx > 0) { this.helpIdx--; this.renderHelpStep(); }
      };
      document.getElementById("btn-help-next").onclick = () => {
        if (this.helpIdx < HELP_STEPS.length - 1) { this.helpIdx++; this.renderHelpStep(); }
        else this.goTo("main");
      };

      // Settings tabs: auto-switch on BOTH D-Pad focus AND click so you reach every tab effortlessly!
      const bindSettingsTab = (id, key) => {
        const el = document.getElementById(id);
        el.onclick = () => this.switchSettingsTab(key);
        el.addEventListener("tvfocus", () => this.switchSettingsTab(key));
      };
      bindSettingsTab("stab-audio", "audio");
      bindSettingsTab("stab-gens", "gens");
      bindSettingsTab("stab-updates", "updates");

      const stepVol = (key, delta) => {
        const s = window.PartyContent.settings;
        s[key] = Math.max(0, Math.min(100, (s[key] ?? 80) + delta * 10));
        if (key === "musicVol") s.musicEnabled = s.musicVol > 0;
        window.PartyContent.persist();
      };
      ["masterVol", "sfxVol", "musicVol"].forEach((key, idx) => {
        const id = ["set-master", "set-sfx", "set-music"][idx];
        const el = document.getElementById(id);
        el.addEventListener("tvstep", (e) => stepVol(key, e.detail.delta));
        el.onclick = () => {
          if (key === "musicVol") {
            window.PartyContent.settings.musicEnabled = !window.PartyContent.settings.musicEnabled;
            window.PartyContent.persist();
          } else {
            stepVol(key, window.PartyContent.settings[key] >= 100 ? -10 : 1);
          }
        };
      });

      const cycleSetting = (key, values, delta = 1) => {
        const s = window.PartyContent.settings;
        const cur = values.indexOf(s[key]);
        s[key] = values[(cur + delta + values.length) % values.length];
        window.PartyContent.persist();
      };
      document.getElementById("set-speed").onclick = () => cycleSetting("roundSpeed", ["fast", "normal", "relaxed"], 1);
      document.getElementById("set-speed").addEventListener("tvstep", (e) => cycleSetting("roundSpeed", ["fast", "normal", "relaxed"], e.detail.delta));
      document.getElementById("set-theme").onclick = () => cycleSetting("theme", ["neon", "retro", "sunset"], 1);
      document.getElementById("set-theme").addEventListener("tvstep", (e) => cycleSetting("theme", ["neon", "retro", "sunset"], e.detail.delta));

      const bindBool = (id, key, defaultVal = true) => {
        const toggle = () => {
          const cur = window.PartyContent.settings[key];
          window.PartyContent.settings[key] = cur === undefined ? !defaultVal : !cur;
          window.PartyContent.persist();
        };
        const el = document.getElementById(id);
        el.onclick = toggle;
        el.addEventListener("tvstep", toggle);
      };
      bindBool("set-spicy", "spicyFilter", false);
      bindBool("set-mobile-qa", "mobileShowQA", false);
      bindBool("set-gen-boomer", "genBoomer", true);
      bindBool("set-gen-millennial", "genMillennial", true);
      bindBool("set-gen-z", "genZ", true);
      bindBool("set-gen-alfa", "genAlfa", false);

      document.getElementById("btn-check-update").onclick = () => this.checkGithubUpdates();
      document.getElementById("btn-install-update").onclick = () => this.installLatestUpdate();
      document.getElementById("btn-toggle-discord-qr").onclick = () => {
        const panel = document.getElementById("discord-qr-panel");
        const btn = document.getElementById("btn-toggle-discord-qr");
        const opening = panel.classList.contains("hidden");
        panel.classList.toggle("hidden", !opening);
        btn.textContent = opening ? "🙈 Ocultar QR del Discord" : "💬 Mostrar QR del Discord oficial";
        if (opening) {
          window.PartyQR.renderToCanvas(document.getElementById("settings-discord-qr"), window.PartyContent.discordInvite, { size: 150 });
        }
      };

      document.getElementById("btn-modal-close").onclick = () => this.toggleSessionModal(false);
      document.getElementById("global-hud-pill").onclick = () => {
        if (window.PartyAudio) window.PartyAudio.playOverlayOpen();
        this.toggleSessionModal(true);
      };
    }

    // ==================== PREVIA SURPRISE REFLEX ALERT (3–10 MIN · PAUSE/RESUME + SAFE TYPING/DRAWING DEFER) ====================
    scheduleNextReflex(customMs = null) {
      if (this.reflexScheduleTimer) { clearTimeout(this.reflexScheduleTimer); this.reflexScheduleTimer = null; }
      if (!this.previaReflexEnabled || !this.inPreviaContext || this.reflexActive || this.players.length === 0) return;
      // Random interval between 3 and 10 minutes (180s to 600s)
      const delayMs = typeof customMs === "number" ? customMs : (180 + Math.floor(Math.random() * 421)) * 1000;
      this.reflexScheduleTimer = setTimeout(() => {
        this.reflexScheduleTimer = null;
        this.tryTriggerReflexAlert();
      }, delayMs);
    }

    stopReflexSystem() {
      if (this.reflexScheduleTimer) { clearTimeout(this.reflexScheduleTimer); this.reflexScheduleTimer = null; }
      this.reflexPending = false;
      if (this.reflexActive) this.closeReflexAlert(false);
    }

    _getReflexParticipants() {
      // Exclude offline/disconnected human players (e.g. went to the bathroom) from Reflex Alerts!
      return this.players.filter((p) => p.connected || p.bot);
    }

    tryTriggerReflexAlert() {
      if (!this.previaReflexEnabled || !this.inPreviaContext || this.reflexActive) return;
      if (this._getReflexParticipants().length < 2 || this.modalOpen) {
        this.scheduleNextReflex(30000);
        return;
      }
      // Only interrupt when no active game countdown timer is running (and not typing/drawing/allocating drinks);
      // otherwise arm it so it triggers right between rounds!
      if (this.runner.active && this.runner.isBusyForReflex()) {
        this.reflexPending = true;
        return;
      }
      this.startReflexAlert();
    }

    checkPendingReflex() {
      if (this.rulePendingAccuse && !this.ruleTrialActive && !this.reflexActive && this.inPreviaContext) {
        if (!(this.runner.active && this.runner.isBusyForReflex())) {
          this.tryLaunchRuleTrial();
          return;
        }
      }
      if (!this.reflexPending || this.reflexActive || this.ruleTrialActive || !this.previaReflexEnabled || !this.inPreviaContext) return;
      if (this.runner.active && this.runner.isBusyForReflex()) return;
      this.reflexPending = false;
      setTimeout(() => {
        if (!this.reflexActive && !this.ruleTrialActive && this.previaReflexEnabled && this.inPreviaContext && !(this.runner.active && this.runner.isBusyForReflex())) {
          this.startReflexAlert();
        }
      }, 350);
    }

    _clearReflexTimers() {
      if (this.reflexCountdown) { clearInterval(this.reflexCountdown); this.reflexCountdown = null; }
      (this.reflexBotTimers || []).forEach((id) => clearTimeout(id));
      this.reflexBotTimers = [];
    }

    startReflexAlert() {
      const participants = this._getReflexParticipants();
      if (this.reflexActive || participants.length < 2) return;
      this.reflexActive = true;
      this.reflexPending = false;
      this._clearReflexTimers();
      if (this.reflexScheduleTimer) { clearTimeout(this.reflexScheduleTimer); this.reflexScheduleTimer = null; }

      // Freeze active game cleanly behind the overlay (Option B!)
      if (this.runner.active) this.runner.pauseForReflex();

      this.reflexState = {
        stage: "press",
        openedAt: performance.now(),
        timeLeft: 8,
        participantIds: participants.map((p) => p.id),
        pressOrder: [],
        toAssign: {},
        selfDrinks: {},
        submissions: {},
        ledger: [],
      };

      if (window.PartyAudio) {
        window.PartyAudio.playBuzz();
        window.PartyAudio.setMusicMode("bomb");
      }
      // Pause canvas FX during Reflex Alert so Android TV stays 100% lag-free!
      if (window.PartyFX) window.PartyFX.setPaused(true);

      const modal = document.getElementById("modal-reflex");
      if (modal) modal.classList.remove("hidden");
      this._renderReflexModal();
      this._broadcastReflexMobiles();

      // Bots press with realistic reaction times
      participants.filter((p) => p.bot).forEach((bot) => {
        const id = setTimeout(() => {
          if (this.reflexActive && this.reflexState && this.reflexState.stage === "press") {
            this.handleReflexAction(bot, { action: "press", serverTs: Date.now() });
          }
        }, 700 + Math.random() * 3400);
        this.reflexBotTimers.push(id);
      });

      this.reflexCountdown = setInterval(() => {
        if (!this.reflexActive || !this.reflexState || this.reflexState.stage !== "press") {
          this._clearReflexTimers();
          return;
        }
        this.reflexState.timeLeft--;
        if (window.PartyAudio && this.reflexState.timeLeft > 0) window.PartyAudio.playTick(this.reflexState.timeLeft <= 3);
        const tEl = document.getElementById("reflex-sec");
        if (tEl) tEl.textContent = `${this.reflexState.timeLeft}s`;
        if (this.reflexState.timeLeft <= 0) {
          this.resolveReflexPresses();
        }
      }, 1000);
    }

    _getActiveReflexPlayers() {
      const ids = (this.reflexState && this.reflexState.participantIds) || [];
      return ids.map((id) => this.getPlayerById(id)).filter(Boolean);
    }

    _broadcastReflexMobiles() {
      const st = this.reflexState;
      const anon = Boolean(this.lobbyDrinkAnonymous);
      const participants = this._getActiveReflexPlayers();
      const activePlayers = participants.map((p) => ({ id: p.id, name: p.name, avatar: p.avatar, color: p.color }));
      const partIdSet = new Set(participants.map((p) => p.id));

      this.players.forEach((p) => {
        if (!p.connected || !p.clientId) return;
        const isAdmin = p.id === this.adminId;
        if (!this.reflexActive || !st || !partIdSet.has(p.id)) {
          this.sendToPlayer(p, { type: "reflex_state", mode: "off" });
          return;
        }
        if (st.stage === "press") {
          const idx = st.pressOrder.findIndex((x) => x.id === p.id);
          if (idx >= 0) {
            this.sendToPlayer(p, {
              type: "reflex_state",
              mode: "pressed",
              rank: idx + 1,
              ms: st.pressOrder[idx].ms,
              isAdmin,
            });
          } else {
            this.sendToPlayer(p, {
              type: "reflex_state",
              mode: "buzz",
              title: "⚡ ¡ALERTA DE REFLEJOS!",
              subtitle: "¡PULSA YA! (8s máx · si no llegas, bebes 2 tragos)",
              isAdmin,
            });
          }
        } else if (st.stage === "assign") {
          const quota = st.toAssign[p.id] || 0;
          const done = Boolean(st.submissions[p.id]);
          if (quota > 0 && !done) {
            const targets = activePlayers.filter((x) => x.id !== p.id);
            this.sendToPlayer(p, {
              type: "reflex_state",
              mode: "assign",
              title: `⚡ ¡Ganaste! Reparte ${quota} trago${quota > 1 ? "s" : ""}`,
              subtitle: anon ? "Modo ANÓNIMO 🕵️ — manda tus tragos en secreto" : "Reparto secreto — se revelará al acabar",
              quota,
              targets: targets.length ? targets : activePlayers,
              isAdmin,
            });
          } else {
            this.sendToPlayer(p, {
              type: "reflex_state",
              mode: "waiting",
              title: done ? "✅ ¡Reparto enviado!" : "🤫 Reparto secreto en curso...",
              subtitle: "Esperando a revelar los tragos de la Alerta de Reflejos",
              isAdmin,
            });
          }
        } else if (st.stage === "ledger") {
          const mine = (st.ledger || []).find((e) => e.player.id === p.id);
          this.sendToPlayer(p, {
            type: "reflex_state",
            mode: "receipt",
            totalRound: mine ? mine.totalRound : 0,
            totalCum: p.sips || 0,
            own: mine ? mine.own : 0,
            ownReason: mine ? mine.ownReason : "",
            gifts: mine ? mine.gifts : [],
            anonymous: anon,
            isAdmin,
          });
        }
      });
    }

    _renderReflexModal() {
      const box = document.getElementById("reflex-modal-body");
      const st = this.reflexState;
      if (!box || !st) return;
      const participants = this._getActiveReflexPlayers();
      const total = participants.length;
      const overSix = total > 6;

      if (st.stage === "press") {
        if (box.dataset.reflexStage !== "press") {
          box.dataset.reflexStage = "press";
          box.innerHTML = `
            <div class="pill-badge" style="background:#ef4444;color:#fff;">🚨 ALERTA SORPRESA DE PREVIA (JUEGO EN PAUSA)</div>
            <h2 class="reflex-siren-title">⚡ ¡REFLEJOS! ¡PULSA YA EN TU MÓVIL! ⚡</h2>
            <div class="reflex-timer-big" id="reflex-sec">${st.timeLeft}s</div>
            <p class="stage-sub" style="margin:0.1rem 0;">
              ${overSix ? "Más de 6 conectados: 🥇 1º manda 4 🍺 · 🥈 2º manda 2 🍺 · 💀 Último o sin pulsar bebe 2 🍺" : "🥇 1º manda 2 🍺 · 💀 Último o sin pulsar a tiempo bebe 2 🍺"}
            </p>
            <div class="reflex-order-list" id="reflex-press-list"></div>
            <div class="stage-actions">
              <button class="tv-btn secondary sm focusable" id="btn-reflex-force-resolve" data-autofocus="true">Cerrar ahora ▶</button>
            </div>
          `;
          document.getElementById("btn-reflex-force-resolve").onclick = () => this.resolveReflexPresses();
          window.PartyDPad.setScope("#modal-reflex", true);
        }
        const listEl = document.getElementById("reflex-press-list");
        if (listEl) {
          if (!st.pressOrder.length) {
            listEl.innerHTML = `<span class="small-muted">Esperando pulsaciones (0/${total} conectados)...</span>`;
          } else {
            const empty = listEl.querySelector(".small-muted");
            if (empty) empty.remove();
            st.pressOrder.forEach((e, i) => {
              if (!listEl.querySelector(`[data-rpid="${e.id}"]`)) {
                const div = document.createElement("div");
                div.className = `reflex-chip chip-pop-in ${i === 0 ? "first" : i === 1 && overSix ? "second" : ""}`;
                div.dataset.rpid = e.id;
                div.style.setProperty("--pcol", e.color);
                div.textContent = `#${i + 1} ${e.avatar} ${e.name} · ${(e.ms / 1000).toFixed(2)}s`;
                listEl.appendChild(div);
              }
            });
          }
        }
        return;
      }

      if (st.stage === "assign") {
        const assigners = participants.filter((p) => (st.toAssign[p.id] || 0) > 0);
        const done = Object.keys(st.submissions).length;
        if (box.dataset.reflexStage !== "assign") {
          box.dataset.reflexStage = "assign";
          box.innerHTML = `
            <div class="pill-badge">${this.lobbyDrinkAnonymous ? "🕵️ REPARTO SECRETO · ANÓNIMO" : "🍻 REPARTO SECRETO DE REFLEJOS"}</div>
            <h2 class="stage-title" style="margin:0.15rem 0;">¡Los más rápidos reparten sus tragos en secreto!</h2>
            <div class="reflex-order-list" id="reflex-assign-list"></div>
            <div class="vote-progress-pill" id="reflex-assign-prog">${done} / ${assigners.length} repartos enviados</div>
            <div class="stage-actions">
              <button class="tv-btn primary focusable" id="btn-reflex-reveal" data-autofocus="true">Revelar tragos ahora 🍻 ▶</button>
            </div>
          `;
          document.getElementById("btn-reflex-reveal").onclick = () => this.revealReflexLedger();
          window.PartyDPad.setScope("#modal-reflex", true);
        }
        const al = document.getElementById("reflex-assign-list");
        if (al) {
          al.innerHTML = assigners.map((p) => `
            <div class="reflex-chip first" style="--pcol:${p.color}">
              ${p.avatar} ${this._esc(p.name)}: reparte ${st.toAssign[p.id]} 🍺 ${st.submissions[p.id] ? "✅" : "⏳"}
            </div>
          `).join("");
        }
        const ap = document.getElementById("reflex-assign-prog");
        if (ap) ap.textContent = `${done} / ${assigners.length} repartos enviados`;
        return;
      }

      if (st.stage === "ledger") {
        box.dataset.reflexStage = "ledger";
        const anon = Boolean(this.lobbyDrinkAnonymous);
        box.innerHTML = `
          <div class="pill-badge">${anon ? "🕵️ ALERTA REFLEJOS · ANÓNIMO" : "🍻 ALERTA REFLEJOS · ¡A BEBER!"}</div>
          <h2 class="stage-title" style="margin:0.1rem 0 0.25rem;">¡Tragos de la Alerta de Reflejos!</h2>
          <div class="drink-ledger-grid">
            ${(st.ledger || []).map((e) => {
              const cls = e.totalRound >= 4 ? "heavy" : e.totalRound === 0 ? "safe" : "";
              const items = [];
              if (e.own > 0) items.push(`<div class="dl-gift-row own">📌 <strong>+${e.own} propio${e.own > 1 ? "s" : ""}</strong> (${this._esc(e.ownReason)})</div>`);
              e.gifts.forEach((g) => {
                items.push(anon
                  ? `<div class="dl-gift-row anon">🎭 <strong>+${g.amount} 🍺</strong> — "${this._esc(g.phrase)}"</div>`
                  : `<div class="dl-gift-row">🎯 <strong>+${g.amount} 🍺</strong> de ${g.fromAvatar} <strong>${this._esc(g.fromName)}</strong></div>`
                );
              });
              if (items.length === 0) items.push(`<div class="dl-gift-row">😌 ¡Salvado esta vez!</div>`);
              return `
                <div class="drink-ledger-card focusable ${cls}" tabindex="0">
                  <div class="dl-head">
                    <div class="dl-who">${this.renderCharHtml(e.player, "xs", e.totalRound > 0 ? "react" : "win")}<span>${this._esc(e.player.name)}</span></div>
                    <span class="dl-total">${e.totalRound > 0 ? `🍺 ${e.totalRound}` : "✨ 0"}</span>
                  </div>
                  <div class="dl-items">${items.join("")}</div>
                  <div class="dl-cum">Acumulado previa: <strong>${e.player.sips || 0} 🍺</strong></div>
                </div>
              `;
            }).join("")}
          </div>
          <div class="stage-actions" style="margin-top:0.4rem;">
            <button class="tv-btn primary focusable" id="btn-reflex-resume" data-autofocus="true">▶ Volver a la partida</button>
          </div>
        `;
        document.getElementById("btn-reflex-resume").onclick = () => this.closeReflexAlert(true);
        window.PartyDPad.setScope("#modal-reflex", true);
      }
    }

    handleReflexAction(player, msg) {
      const st = this.reflexState;
      if (!this.reflexActive || !st) return;

      if (msg.action === "admin_next" && player.id === this.adminId) {
        if (st.stage === "press") this.resolveReflexPresses();
        else if (st.stage === "assign") this.revealReflexLedger();
        else if (st.stage === "ledger") this.closeReflexAlert(true);
        return;
      }

      const participants = this._getActiveReflexPlayers();
      if (!participants.some((p) => p.id === player.id)) return;

      if (st.stage === "press" && msg.action === "press") {
        if (st.pressOrder.some((x) => x.id === player.id)) return;
        const ms = Math.max(15, Math.round(performance.now() - st.openedAt));
        st.pressOrder.push({
          id: player.id,
          name: player.name,
          avatar: player.avatar,
          color: player.color,
          ts: msg.serverTs || Date.now(),
          ms,
        });
        st.pressOrder.sort((a, b) => a.ts - b.ts);
        if (window.PartyAudio) window.PartyAudio.playVote();
        this._renderReflexModal();
        this._broadcastReflexMobiles();
        if (st.pressOrder.length >= participants.length) {
          setTimeout(() => {
            if (this.reflexActive && this.reflexState && this.reflexState.stage === "press") {
              this.resolveReflexPresses();
            }
          }, 350);
        }
        return;
      }

      if (st.stage === "assign" && msg.action === "assign") {
        const quota = st.toAssign[player.id] || 0;
        if (quota <= 0 || st.submissions[player.id]) return;
        const clean = {};
        let used = 0;
        const raw = msg.allocations && typeof msg.allocations === "object" ? msg.allocations : {};
        for (const [tid, cRaw] of Object.entries(raw)) {
          const c = Math.max(0, Math.floor(Number(cRaw) || 0));
          if (c <= 0 || !participants.some((p) => p.id === tid)) continue;
          const take = Math.min(c, quota - used);
          if (take > 0) { clean[tid] = (clean[tid] || 0) + take; used += take; }
          if (used >= quota) break;
        }
        st.submissions[player.id] = clean;
        if (window.PartyAudio) window.PartyAudio.playVote();
        this._renderReflexModal();
        this._broadcastReflexMobiles();
        const assigners = participants.filter((p) => (st.toAssign[p.id] || 0) > 0);
        if (Object.keys(st.submissions).length >= assigners.length) {
          setTimeout(() => {
            if (this.reflexActive && this.reflexState && this.reflexState.stage === "assign") {
              this.revealReflexLedger();
            }
          }, 380);
        }
      }
    }

    resolveReflexPresses() {
      const st = this.reflexState;
      if (!this.reflexActive || !st || st.stage !== "press") return;
      this._clearReflexTimers();

      const participants = this._getActiveReflexPlayers();
      const overSix = participants.length > 6;
      const pressedIds = new Set(st.pressOrder.map((x) => x.id));
      const missing = participants.filter((p) => !pressedIds.has(p.id));

      st.toAssign = {};
      st.selfDrinks = {};
      st.submissions = {};

      if (st.pressOrder.length > 0) {
        st.toAssign[st.pressOrder[0].id] = overSix ? 4 : 2;
        if (overSix && st.pressOrder.length > 1) {
          st.toAssign[st.pressOrder[1].id] = 2;
        }
      }
      if (missing.length > 0) {
        missing.forEach((p) => {
          st.selfDrinks[p.id] = { amount: 2, reason: "⚡ No pulsó a tiempo" };
        });
      } else if (st.pressOrder.length >= 2) {
        const last = st.pressOrder[st.pressOrder.length - 1];
        st.selfDrinks[last.id] = { amount: 2, reason: "⚡ Último en pulsar" };
      }

      const assigners = participants.filter((p) => (st.toAssign[p.id] || 0) > 0);
      if (assigners.length === 0) {
        this.revealReflexLedger();
        return;
      }

      st.stage = "assign";
      if (window.PartyAudio) window.PartyAudio.setMusicMode("tension");
      this._renderReflexModal();
      this._broadcastReflexMobiles();

      assigners.filter((p) => p.bot).forEach((bot) => {
        const id = setTimeout(() => {
          if (!this.reflexActive || !this.reflexState || this.reflexState.stage !== "assign") return;
          const quota = st.toAssign[bot.id] || 0;
          const others = participants.filter((x) => x.id !== bot.id);
          const pool = others.length ? others : participants;
          const alloc = {};
          for (let i = 0; i < quota; i++) {
            const v = pool[Math.floor(Math.random() * pool.length)];
            alloc[v.id] = (alloc[v.id] || 0) + 1;
          }
          this.handleReflexAction(bot, { action: "assign", allocations: alloc });
        }, 1200 + Math.random() * 1800);
        this.reflexBotTimers.push(id);
      });
    }

    revealReflexLedger() {
      const st = this.reflexState;
      if (!this.reflexActive || !st || st.stage === "ledger") return;
      this._clearReflexTimers();
      st.stage = "ledger";
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playDrink();
      }
      // Keep FX paused during Reflex modal to guarantee 0 lag on Android TV!

      const participants = this._getActiveReflexPlayers();
      const phrases = (window.PARTY_ANON_DRINK_PHRASES || ["💘 Tu admirador secreto te invita"]).slice();
      for (let i = phrases.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [phrases[i], phrases[j]] = [phrases[j], phrases[i]];
      }
      let pIdx = 0;

      const giftsByTarget = {};
      participants.forEach((p) => (giftsByTarget[p.id] = []));
      Object.entries(st.submissions || {}).forEach(([fromId, alloc]) => {
        const sender = this.getPlayerById(fromId);
        if (!sender) return;
        Object.entries(alloc || {}).forEach(([toId, amt]) => {
          if (amt > 0 && giftsByTarget[toId]) {
            giftsByTarget[toId].push({
              fromId,
              fromName: sender.name,
              fromAvatar: sender.avatar,
              amount: amt,
              phrase: phrases[(pIdx++) % phrases.length],
            });
          }
        });
      });

      st.ledger = participants
        .map((p) => {
          const ownObj = st.selfDrinks[p.id];
          const own = ownObj ? ownObj.amount : 0;
          const ownReason = ownObj ? ownObj.reason : "";
          const gifts = giftsByTarget[p.id] || [];
          const totalRound = own + gifts.reduce((s, g) => s + g.amount, 0);
          p.sips = (p.sips || 0) + totalRound;
          return { player: p, own, ownReason, gifts, totalRound };
        })
        .sort((a, b) => b.totalRound - a.totalRound || (b.player.sips || 0) - (a.player.sips || 0));

      this._renderReflexModal();
      this._broadcastReflexMobiles();
    }

    closeReflexAlert(reschedule = true) {
      this._clearReflexTimers();
      this.reflexActive = false;
      this.reflexState = null;
      const modal = document.getElementById("modal-reflex");
      if (modal) modal.classList.add("hidden");
      const rbox = document.getElementById("reflex-modal-body");
      if (rbox) rbox.dataset.reflexStage = "";
      if (window.PartyFX) window.PartyFX.setPaused(false);
      this._broadcastReflexMobiles();
      if (this.runner.active) this.runner.resumeFromReflex();
      if (!this.modalOpen) window.PartyDPad.setScope(`#screen-${this.screen}`, false);
      if (reschedule && this.previaReflexEnabled && this.inPreviaContext) {
        this.scheduleNextReflex();
      }
      if (this.rulePendingAccuse && !this.ruleTrialActive) {
        this.tryLaunchRuleTrial();
      }
    }

    ensurePreviaPassivesStarted() {
      if (!this.inPreviaContext || this.players.length === 0) return;
      if (this.previaReflexEnabled && !this.reflexActive && !this.reflexScheduleTimer) {
        this.scheduleNextReflex();
      }
      if (this.previaRuleEnabled && !this.ruleState) {
        this.startSecretRuleSystem();
      }
    }

    // ==================== PREVIA PASSIVE REGLA SECRETA (1 MIN INITIAL COOLDOWN + 5 MIN CYCLE · 20% PEACE / POLICÍA / UNIVERSAL) ====================
    startSecretRuleSystem() {
      if (!this.previaRuleEnabled || !this.inPreviaContext || this.players.length === 0) return;
      if (this.ruleCycleTimer) { clearTimeout(this.ruleCycleTimer); this.ruleCycleTimer = null; }
      const COOLDOWN_MS = 60 * 1000; // 1 minute grace period so everyone joins before assigning the first Police/Rule
      this.ruleState = {
        kind: "cooldown",
        rule: {
          id: "cooldown",
          title: "Esperando al grupo — Primera norma en 1 min",
          desc: "Tiempo de cortesía para que se conecten todos antes de sortear la primera norma.",
        },
        policeId: null,
        endsAt: Date.now() + COOLDOWN_MS,
      };
      this.ruleState.announceId = Date.now();
      this._updateRuleBanner();
      this._showBigRuleAnnounce(this.ruleState);
      this._broadcastRuleState();
      if (this.ruleTickInterval) clearInterval(this.ruleTickInterval);
      this.ruleTickInterval = setInterval(() => this._updateRuleBanner(), 1000);
      this.ruleCycleTimer = setTimeout(() => {
        this.ruleCycleTimer = null;
        if (this.inPreviaContext && this.previaRuleEnabled && this.players.length > 0) {
          this.rollNextSecretRule();
        }
      }, COOLDOWN_MS);
    }

    stopSecretRuleSystem() {
      if (this.ruleCycleTimer) { clearTimeout(this.ruleCycleTimer); this.ruleCycleTimer = null; }
      if (this.ruleTickInterval) { clearInterval(this.ruleTickInterval); this.ruleTickInterval = null; }
      this.ruleState = null;
      this.rulePendingAccuse = null;
      if (this.ruleTrialActive) this.closeRuleTrial(false);
      const banner = document.getElementById("previa-rule-banner");
      if (banner) banner.classList.add("hidden");
      const ann = document.getElementById("previa-rule-announce");
      if (ann) ann.classList.add("hidden");
      if (this.ruleAnnounceTimer) { clearTimeout(this.ruleAnnounceTimer); this.ruleAnnounceTimer = null; }
      this._broadcastRuleState();
    }

    _showBigRuleAnnounce(st) {
      const wrap = document.getElementById("previa-rule-announce");
      const card = document.getElementById("rule-announce-card");
      if (!wrap || !card || !st || !st.rule) return;
      if (this.ruleAnnounceTimer) { clearTimeout(this.ruleAnnounceTimer); this.ruleAnnounceTimer = null; }

      card.classList.remove("peace", "police", "universal");
      const kicker = document.getElementById("rule-announce-kicker");
      const icon = document.getElementById("rule-announce-icon");
      const title = document.getElementById("rule-announce-title");
      const desc = document.getElementById("rule-announce-desc");
      const foot = document.getElementById("rule-announce-foot");
      const fill = document.getElementById("rule-announce-bar-fill");

      if (st.kind === "peace") {
        card.classList.add("peace");
        if (kicker) kicker.textContent = "🕊️ ¡CAMBIO DE NORMA · DESCANSO!";
        if (icon) icon.textContent = "🕊️";
        if (title) title.textContent = st.rule.title;
        if (desc) desc.textContent = st.rule.desc || "Nadie vigila durante los próximos 5 minutos.";
        if (foot) foot.textContent = "⏱ 5 minutos de tregua total";
      } else if (st.kind === "police") {
        card.classList.add("police");
        if (kicker) kicker.textContent = "🚨 ¡NUEVA REGLA SECRETA CON POLICÍA!";
        if (icon) icon.textContent = "👮";
        if (title) title.textContent = st.rule.title;
        if (desc) desc.textContent = "Uno de vosotros acaba de recibir la placa secreta de Policía en su móvil y puede chivarse si alguien incumple la norma.";
        if (foot) foot.textContent = "⏱ Vigente durante 5 minutos · ¡Cuidado con lo que haces!";
      } else {
        card.classList.add("universal");
        if (kicker) kicker.textContent = "📜 ¡NUEVA NORMA GLOBAL EN LA SALA!";
        if (icon) icon.textContent = "📜";
        if (title) title.textContent = st.rule.title;
        if (desc) desc.textContent = st.rule.desc || "Si alguien la incumple, avisad en voz alta al Admin para abrir juicio.";
        if (foot) foot.textContent = "⏱ Vigente durante 5 minutos para TODOS";
      }

      wrap.classList.remove("hidden");
      if (fill) {
        fill.style.animation = "none";
        void fill.offsetWidth;
        fill.style.animation = "ruleBarShrink 5s linear forwards";
      }
      if (window.PartyAudio) window.PartyAudio.playModeTransition();
      if (window.PartyFX) window.PartyFX.burst(34, 0.5, 0.35);

      this.ruleAnnounceTimer = setTimeout(() => {
        wrap.classList.add("hidden");
        this.ruleAnnounceTimer = null;
      }, 5000);
    }

    rollNextSecretRule() {
      if (this.ruleCycleTimer) { clearTimeout(this.ruleCycleTimer); this.ruleCycleTimer = null; }
      if (!this.previaRuleEnabled || !this.inPreviaContext) return;

      const DURATION_MS = 5 * 60 * 1000; // 5 minutes
      const pack = (window.PARTY_PREVIA_PACK && window.PARTY_PREVIA_PACK.SECRET_RULES) || { police: [], universal: [] };
      const r = Math.random();
      const onlineHumans = this.players.filter((p) => p.connected && !p.bot);

      if (r < 0.20) {
        // 20% probability: 5 minutes of peace!
        this.ruleState = {
          kind: "peace",
          rule: { id: "peace", title: "RESPIREN TRANQUILOS — Sin norma durante 5 min", desc: "Descanso oficial: nadie vigila ni hay reglas extra." },
          policeId: null,
          endsAt: Date.now() + DURATION_MS,
        };
      } else if (r < 0.60 && onlineHumans.length > 0 && pack.police.length > 0) {
        // 40% probability: Secret Police Officer!
        const cop = onlineHumans[Math.floor(Math.random() * onlineHumans.length)];
        const rule = pack.police[Math.floor(Math.random() * pack.police.length)];
        this.ruleState = {
          kind: "police",
          rule,
          policeId: cop.id,
          endsAt: Date.now() + DURATION_MS,
        };
      } else {
        // Universal rule (no police — anyone tells Admin to trigger trial!)
        const list = pack.universal.length ? pack.universal : pack.police;
        const rule = list[Math.floor(Math.random() * list.length)] || { id: "u0", title: "Prohibido señalar con el dedo", desc: "Avisa al Admin si alguien señala." };
        this.ruleState = {
          kind: "universal",
          rule,
          policeId: null,
          endsAt: Date.now() + DURATION_MS,
        };
      }

      this.ruleState.announceId = Date.now();
      this._updateRuleBanner();
      this._showBigRuleAnnounce(this.ruleState);
      this._broadcastRuleState();

      this.ruleCycleTimer = setTimeout(() => {
        this.ruleCycleTimer = null;
        if (this.inPreviaContext && this.previaRuleEnabled) {
          this.rollNextSecretRule();
        }
      }, DURATION_MS);
    }

    _updateRuleBanner() {
      const banner = document.getElementById("previa-rule-banner");
      if (!banner) return;
      if (!this.inPreviaContext || !this.previaRuleEnabled || !this.ruleState) {
        banner.classList.add("hidden");
        return;
      }
      const st = this.ruleState;
      const remSec = Math.max(0, Math.ceil((st.endsAt - Date.now()) / 1000));
      const mm = String(Math.floor(remSec / 60)).padStart(2, "0");
      const ss = String(remSec % 60).padStart(2, "0");
      banner.classList.remove("hidden", "peace", "police");
      if (st.kind === "cooldown") {
        banner.classList.add("peace");
        document.getElementById("prb-badge").textContent = "⏳ CALENTANDO";
      } else if (st.kind === "peace") {
        banner.classList.add("peace");
        document.getElementById("prb-badge").textContent = "🕊️ DESCANSO";
      } else if (st.kind === "police") {
        banner.classList.add("police");
        document.getElementById("prb-badge").textContent = "👮 POLICÍA SECRETO";
      } else {
        document.getElementById("prb-badge").textContent = "📜 NORMA GLOBAL";
      }
      document.getElementById("prb-text").textContent = st.rule.title;
      document.getElementById("prb-timer").textContent = `${mm}:${ss}`;
    }

    _broadcastRuleState() {
      const targets = this.players.map((p) => ({
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        color: p.color,
        connected: Boolean(p.connected || p.bot),
      }));

      for (const p of this.players) {
        if (!p.connected || !p.clientId) continue;
        if (!this.inPreviaContext || !this.previaRuleEnabled || !this.ruleState) {
          this.sendToPlayer(p, { type: "rule_state", active: false });
          continue;
        }
        const st = this.ruleState;
        const isPolice = st.kind === "police" && st.policeId === p.id;
        const canSnitch = isPolice || (st.kind === "universal" && p.id === this.adminId);
        let trial = null;
        if (this.ruleTrialActive && this.ruleTrial) {
          const tr = this.ruleTrial;
          const accused = this.getPlayerById(tr.targetId);
          const accuser = this.getPlayerById(tr.accuserId);
          trial = {
            stage: tr.stage,
            ruleTitle: tr.ruleTitle,
            targetId: tr.targetId,
            targetName: accused ? accused.name : "Jugador",
            targetAvatar: accused ? accused.avatar : "👤",
            accuserLabel: tr.wasSecretPolice ? "🕵️ El Policía Secreto" : (accuser ? `👑 ${accuser.name}` : "La sala"),
            canVote: tr.stage === "vote" && p.id !== tr.targetId && !tr.votes[p.id],
            myVote: tr.votes[p.id] || null,
            verdict: tr.verdict,
            guiltyCount: Object.values(tr.votes).filter((v) => v === "guilty").length,
            innocentCount: Object.values(tr.votes).filter((v) => v === "innocent").length,
            isAdmin: p.id === this.adminId,
          };
        }
        this.sendToPlayer(p, {
          type: "rule_state",
          active: true,
          kind: st.kind,
          announceId: st.announceId || 0,
          title: st.rule.title,
          desc: st.rule.desc,
          isPolice,
          canSnitch,
          pendingQueued: Boolean(this.rulePendingAccuse),
          targets: targets.filter((t) => t.id !== p.id || st.kind === "universal"),
          trial,
        });
      }
    }

    handleRuleAction(player, msg) {
      if (!this.inPreviaContext || !this.previaRuleEnabled || !this.ruleState) return;
      if (msg.action === "accuse") {
        const st = this.ruleState;
        const allowed = (st.kind === "police" && st.policeId === player.id) || (st.kind === "universal" && player.id === this.adminId);
        if (!allowed || this.ruleTrialActive) return;
        const target = this.getPlayerById(msg.targetId);
        if (!target) return;
        this.rulePendingAccuse = {
          accuserId: player.id,
          targetId: target.id,
          ruleTitle: st.rule.title,
          wasSecretPolice: st.kind === "police",
        };
        this._broadcastRuleState();
        this.tryLaunchRuleTrial();
        return;
      }
      if (msg.action === "vote" && this.ruleTrialActive && this.ruleTrial && this.ruleTrial.stage === "vote") {
        const tr = this.ruleTrial;
        if (player.id === tr.targetId || tr.votes[player.id]) return;
        const v = msg.verdict === "guilty" ? "guilty" : "innocent";
        tr.votes[player.id] = v;
        if (window.PartyAudio) window.PartyAudio.playPop();
        const voters = this.players.filter((p) => (p.connected || p.bot) && p.id !== tr.targetId);
        this._renderRuleTrialModal();
        this._broadcastRuleState();
        if (voters.every((x) => tr.votes[x.id])) {
          this._resolveRuleTrial();
        }
        return;
      }
      if (msg.action === "admin_next" && player.id === this.adminId && this.ruleTrialActive && this.ruleTrial) {
        if (this.ruleTrial.stage === "vote") this._resolveRuleTrial();
        else this.closeRuleTrial(true);
      }
    }

    tryLaunchRuleTrial() {
      if (!this.rulePendingAccuse || this.ruleTrialActive || this.reflexActive || !this.inPreviaContext) return;
      if (this.runner.active && this.runner.isBusyForReflex()) return;
      const req = this.rulePendingAccuse;
      this.rulePendingAccuse = null;
      this.ruleTrialActive = true;
      this.ruleTrial = {
        ...req,
        stage: "vote",
        votes: {},
        verdict: null,
      };
      if (this.runner.active) this.runner.pauseForReflex();
      if (window.PartyAudio) window.PartyAudio.playBuzz();

      const modal = document.getElementById("modal-rule");
      if (modal) modal.classList.remove("hidden");
      this._renderRuleTrialModal();
      this._broadcastRuleState();

      // Bots auto-vote
      (this.ruleBotTimers || []).forEach((id) => clearTimeout(id));
      this.ruleBotTimers = [];
      this.players
        .filter((p) => p.bot && p.id !== req.targetId)
        .forEach((bot) => {
          const tid = setTimeout(() => {
            if (this.ruleTrialActive && this.ruleTrial && this.ruleTrial.stage === "vote" && !this.ruleTrial.votes[bot.id]) {
              this.handleRuleAction(bot, { action: "vote", verdict: Math.random() < 0.65 ? "guilty" : "innocent" });
            }
          }, 900 + Math.random() * 1500);
          this.ruleBotTimers.push(tid);
        });
    }

    _resolveRuleTrial() {
      const tr = this.ruleTrial;
      if (!tr || tr.stage !== "vote") return;
      (this.ruleBotTimers || []).forEach((id) => clearTimeout(id));
      this.ruleBotTimers = [];
      const g = Object.values(tr.votes).filter((v) => v === "guilty").length;
      const inn = Object.values(tr.votes).filter((v) => v === "innocent").length;
      tr.stage = "result";
      tr.verdict = g >= inn ? "guilty" : "innocent";

      const target = this.getPlayerById(tr.targetId);
      const accuser = this.getPlayerById(tr.accuserId);
      if (tr.verdict === "guilty" && target) {
        target.sips = (target.sips || 0) + 2;
        if (window.PartyAudio) window.PartyAudio.playDrink();
      } else if (tr.verdict === "innocent" && accuser) {
        accuser.sips = (accuser.sips || 0) + 2;
        if (window.PartyAudio) window.PartyAudio.playWrong();
      }
      this._renderRuleTrialModal();
      this._broadcastRuleState();
    }

    _renderRuleTrialModal() {
      const body = document.getElementById("rule-modal-body");
      const tr = this.ruleTrial;
      if (!body || !tr) return;
      const target = this.getPlayerById(tr.targetId);
      const accuser = this.getPlayerById(tr.accuserId);
      const g = Object.values(tr.votes).filter((v) => v === "guilty").length;
      const inn = Object.values(tr.votes).filter((v) => v === "innocent").length;

      if (tr.stage === "vote") {
        body.innerHTML = `
          <div class="pill-badge" style="background:#dc2626;color:#fff;">🚨 ¡CHIVATAZO! JUICIO RÁPIDO DE PREVIA</div>
          <h2 style="margin:0.5rem 0 0.25rem;color:#fef08a;">${this._esc(tr.wasSecretPolice ? "👮 El Policía Secreto" : `👑 ${accuser ? accuser.name : "La sala"}`)} acusa a ${this._esc(target ? target.name : "Jugador")}</h2>
          <p class="muted" style="font-size:1.15rem;color:#fff;margin-bottom:0.8rem;">Norma incumplida: <strong>«${this._esc(tr.ruleTitle)}»</strong></p>
          <div style="display:flex;justify-content:center;align-items:center;gap:1.5rem;margin:0.6rem 0;">
            ${target ? this.renderCharHtml(target, "lg", "fail") : ""}
            <div style="display:flex;gap:1rem;">
              <div class="hl-pot-box" style="border-color:#ef4444;min-width:10rem;">
                <div class="small-muted">⚖️ CULPABLE</div>
                <div class="hl-pot-num" style="color:#fca5a5;">${g}</div>
              </div>
              <div class="hl-pot-box" style="border-color:#10b981;min-width:10rem;">
                <div class="small-muted">😇 INOCENTE</div>
                <div class="hl-pot-num" style="color:#6ee7b7;">${inn}</div>
              </div>
            </div>
          </div>
          <p class="small-muted">Votad desde vuestros móviles · Culpable bebe 2 🍺 · Si es inocente, bebe 2 🍺 quien acusó.</p>
          <div class="stage-actions" style="margin-top:0.8rem;">
            <button class="tv-btn primary focusable" id="btn-rule-resolve" data-autofocus="true">⚖️ Dictar sentencia ya</button>
          </div>
        `;
        document.getElementById("btn-rule-resolve").onclick = () => this._resolveRuleTrial();
      } else {
        const guilty = tr.verdict === "guilty";
        const loser = guilty ? target : accuser;
        body.innerHTML = `
          <div class="pill-badge" style="background:${guilty ? "#dc2626" : "#10b981"};color:#fff;">
            ${guilty ? "⚖️ ¡VEREDICTO: CULPABLE!" : "😇 ¡VEREDICTO: INOCENTE!"}
          </div>
          <h2 style="margin:0.55rem 0 0.25rem;color:#fef08a;">
            ${guilty
              ? `🍺 ${this._esc(target ? target.name : "Acusado")} incumplió la norma y bebe 2 tragos`
              : `🔥 ¡Falsa acusación! ${this._esc(accuser ? accuser.name : "El acusador")} bebe 2 tragos`}
          </h2>
          <p class="small-muted">Votos: ⚖️ ${g} Culpable vs 😇 ${inn} Inocente ${loser ? `· Total acumulado de ${this._esc(loser.name)}: ${loser.sips || 0} 🍺` : ""}</p>
          <div style="margin:0.65rem 0;">${loser ? this.renderCharHtml(loser, "lg", "fail") : ""}</div>
          <div class="stage-actions" style="margin-top:0.75rem;">
            <button class="tv-btn primary lg focusable" id="btn-rule-close" data-autofocus="true">▶ Volver a la partida</button>
          </div>
        `;
        document.getElementById("btn-rule-close").onclick = () => this.closeRuleTrial(true);
      }
      window.PartyDPad.setScope("#modal-rule", true);
    }

    closeRuleTrial(resumeGame = true) {
      (this.ruleBotTimers || []).forEach((id) => clearTimeout(id));
      this.ruleBotTimers = [];
      this.ruleTrialActive = false;
      this.ruleTrial = null;
      const modal = document.getElementById("modal-rule");
      if (modal) modal.classList.add("hidden");
      this._broadcastRuleState();
      if (resumeGame && this.runner.active) this.runner.resumeFromReflex();
      if (!this.modalOpen && !this.reflexActive) window.PartyDPad.setScope(`#screen-${this.screen}`, false);
    }

    _esc(str) {
      return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
  }

  window.PartyApp = new PartyApp();
  window.addEventListener("DOMContentLoaded", () => window.PartyApp.init());
})();
