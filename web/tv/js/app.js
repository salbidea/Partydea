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
        version: "2.6.0",
        versionCode: 20,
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
      this.renderEditorLists();
      this.renderHelpStep();
      this.connectWebSocket();

      document.getElementById("main-version").textContent = `Smart TV Party · v${this.info.version}`;
      document.getElementById("settings-ver-pill").textContent = `Partydea v${this.info.version} · Audio, generaciones y GitHub`;

      window.PartyDPad.init({
        onBack: () => this.handleBack(),
        onLongPressOk: () => this.toggleSessionModal(true),
      });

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
        if (bar) bar.classList.remove("hidden");
        if (fill) fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        if (st && statusMsg) st.textContent = statusMsg;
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

      if (t === "mobile_disconnected") {
        const p = this.players.find((x) => x.clientId === msg.clientId || (msg.playerId && x.id === msg.playerId));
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
        return;
      }

      if (t === "reclaim_slot") {
        const slotPlayer = this.players.find((p) => p.id === msg.playerId);
        if (slotPlayer) {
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
          });
        }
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
          wins: player.wins || 0,
          isAdmin: player.id === this.adminId,
          adminControls: this.getAdminControlsFor(player),
        });
      }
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
      } else if (action === "back_modes" || action === "open_modes") {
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

      if (screenName !== "game" && window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
      }
      if (screenName !== "game" && window.PartyFX) {
        window.PartyFX.stopShower();
      }
      if (window.PartyFX) {
        window.PartyFX.setAmbient(screenName === "main" || screenName === "modes" || screenName === "lobby");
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
      if (this.modalOpen) { this.toggleSessionModal(false); return; }
      if (this.screen === "modes" || this.screen === "editor" || this.screen === "help" || this.screen === "settings") {
        this.goTo("main");
      } else if (this.screen === "lobby") {
        this.goTo("modes");
      } else if (this.screen === "game") {
        this.exitGameToModes();
      }
    }

    exitGameToModes() {
      this.runner.stop(false);
      this.resetScores();
      this.goTo("modes");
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
              <div class="small-muted">🏆 ${p.wins || 0} vic · ⭐ ${p.score} pts ${p.sips ? `· 🍺 ${p.sips}` : ""}</div>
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
          this.selectedGame = window.PARTY_GAMES.find((g) => g.id === btn.dataset.game);
          this.lobbyConfigIdx = 0;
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
              <span class="contestant-wins">🏆 ${p.wins || 0}</span>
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
        label.textContent = "Texto del reto / Yo nunca (Drink!)";
        extra.innerHTML = `
          <div class="form-row"><label>Tragos (1 a 5)</label><input type="number" id="ed-sips" min="1" max="5" value="2" class="tv-input focusable" /></div>
        `;
      }
    }

    renderEditorLists() {
      const customItems = window.PartyContent.getAllCustomFlat();
      document.getElementById("ed-custom-count").textContent = String(customItems.length);
      const cList = document.getElementById("ed-custom-list");
      if (customItems.length === 0) {
        cList.innerHTML = `<div class="list-item"><div><strong>Sin contenido propio todavía</strong><small>Añade tu primera pregunta desde aquí o desde el móvil.</small></div></div>`;
      } else {
        cList.innerHTML = customItems
          .map((item) => {
            const title = item.q || item.word || item.text || "Elemento";
            return `
            <div class="list-item">
              <div>
                <strong>[${item.game}] ${this._esc(title)}</strong>
                <small>${item.hint ? `Pista: ${this._esc(item.hint)}` : item.sips ? `🍺 ${item.sips} tragos` : "Personalizado"}</small>
              </div>
              <button class="tv-btn danger sm focusable" data-del-game="${item.game}" data-del-id="${item.id}">🗑️</button>
            </div>
          `;
          })
          .join("");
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
        const localVer = String(this.info.version || "2.3.0").replace(/^v/i, "");
        const apkAsset = (rel.assets || []).find((a) => String(a.name).toLowerCase().endsWith(".apk"));

        this.latestRelease = {
          version: remoteVer || rel.tag_name,
          apkUrl: apkAsset ? apkAsset.browser_download_url : rel.html_url,
          apkName: apkAsset ? apkAsset.name : "Release",
          isApk: Boolean(apkAsset),
          htmlUrl: rel.html_url,
        };

        const isNewer = this.compareSemver(remoteVer, localVer) > 0;
        if (isNewer) {
          st.innerHTML = `🎉 <strong>¡Nueva versión disponible: v${this._esc(remoteVer)}!</strong> (Instalada: v${this._esc(localVer)})`;
          notes.textContent = rel.body ? rel.body.slice(0, 220) : "Mejoras y nuevos modos.";
          installBtn.textContent = apkAsset ? `⬇️ Descargar e Instalar ${apkAsset.name}` : "🌐 Abrir en GitHub";
          installBtn.classList.remove("hidden");
        } else {
          st.innerHTML = `✅ Estás al día (<strong>v${this._esc(localVer)}</strong>).`;
          notes.textContent = `Última publicada en GitHub: ${rel.tag_name || localVer}`;
          if (apkAsset) {
            installBtn.textContent = `🔄 Reinstalar ${apkAsset.name}`;
            installBtn.classList.remove("hidden");
          }
        }
      } catch (err) {
        st.innerHTML = `❌ No se pudo consultar GitHub Releases (${this._esc(err.message)}).`;
      }
    }

    installLatestUpdate() {
      if (!this.latestRelease) return;
      if (window.AndroidBridge && typeof window.AndroidBridge.downloadAndInstallApk === "function" && this.latestRelease.isApk) {
        document.getElementById("update-status").textContent = "⬇️ Descargando actualización APK...";
        document.getElementById("update-progress").classList.remove("hidden");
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
      document.getElementById("btn-lobby-back").onclick = () => this.goTo("modes");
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
          item = { kind: "reto", text: mainText, sips: Number(document.getElementById("ed-sips")?.value) || 2, level: 1 };
        }
        await window.PartyContent.addCustomItem(game, item);
        document.getElementById("ed-main-text").value = "";
        st.textContent = "✅ ¡Guardado!";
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

    _esc(str) {
      return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
  }

  window.PartyApp = new PartyApp();
  window.addEventListener("DOMContentLoaded", () => window.PartyApp.init());
})();
