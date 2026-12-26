/**
 * Partydea Ultra-Low-Latency Mobile Controller v1.1
 * - Direct LAN WebSocket with instant pointerdown events + local mobile buzzer SFX
 * - Classic 4-color Buzz! buttons (Blue, Orange, Green, Yellow) + Pasa la Bomba urgent pulse
 * - iOS Safari & Android Chrome smooth drawing canvas (touch + pointer with scroll lock)
 * - Clean visual game-chip selector for Adding Content & Suggestions
 */
(function () {
  const CHAR_IDS = Array.from({ length: 20 }, (_, i) => `char_${i}`);
  const DRAW_COLORS = ["#111827", "#ef4444", "#f97316", "#eab308", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#ffffff"];

  const ADD_GAMES = [
    { id: "buzz", label: "⚡ Buzz!", prompt: "Pregunta para Buzz!", placeholder: "Ej: ¿Cuál es la capital de Aragón?" },
    { id: "trivial", label: "🎡 Preguntados / Trivial", prompt: "Pregunta para Preguntados / Trivial", placeholder: "Ej: ¿En qué año empezó la Segunda Guerra Mundial?" },
    { id: "impostor", label: "🕵️ Impostor", prompt: "Palabra secreta (El Impostor)", placeholder: "Ej: Croqueta" },
    { id: "most_likely", label: "👉 Más Probable", prompt: "Frase (¿Quién es más probable...?)", placeholder: "Ej: ¿Quién es más probable que...?" },
    { id: "pinturillo", label: "🎨 Pinturillo", prompt: "Palabra a dibujar (1 sola palabra)", placeholder: "Ej: Volcán (sin espacios)" },
    { id: "mente_vacuna", label: "🐄 Mente Vacuna", prompt: "Pregunta para Mente Vacuna", placeholder: "Ej: Una tapa imprescindible en España" },
    { id: "codigo_secreto", label: "🕵️‍♂️ Código Secreto", prompt: "Palabra clave (1 palabra)", placeholder: "Ej: FARO" },
    { id: "drink", label: "🍻 Yo Nunca / Previa", prompt: "Frase de Yo Nunca o Reto", placeholder: "Ej: Yo nunca he..." },
    { id: "prefieres", label: "🔵🔴 ¿Qué Prefieres?", prompt: "Opción AZUL (¿Qué Prefieres?)", placeholder: "Ej: Hablar siempre gritando" },
    { id: "duelos", label: "⚔️ Duelos", prompt: "Pregunta para Duelos (cara a cara)", placeholder: "Ej: ¿Quién de los dos liga más?" },
    { id: "five_sec", label: "⏱️ 5 Segundos", prompt: "Reto rápido de 5 Segundos", placeholder: "Ej: Di 3 excusas para llegar tarde" },
    { id: "bomba", label: "💣 La Bomba", prompt: "Categoría para Cultura Chupística / La Bomba", placeholder: "Ej: Cosas de un piso de estudiantes" },
  ];

  const SUG_GAMES = [
    "✨ Idea general",
    "⚡ Buzz!",
    "🎡 Preguntados",
    "🎲 Trivial Tablero",
    "🕵️ El Impostor",
    "👉 Más Probable",
    "🐺 Pueblo Duerme",
    "🎨 Pinturillo / Gartic",
    "🐄 Mente Vacuna",
    "🕵️‍♂️ Código Secreto",
    "🍻 Zona Previa",
  ];

  let ws = null;
  let joined = false;
  let player = null;
  let selectedCharId = localStorage.getItem("partydea_last_char") || CHAR_IDS[Math.floor(Math.random() * CHAR_IDS.length)];
  let selectedCharConfig = (() => {
    try { return JSON.parse(localStorage.getItem("partydea_last_char_cfg") || "null") || { skin: "default", shirt: "default", bg: "default", acc: "default" }; }
    catch (_) { return { skin: "default", shirt: "default", bg: "default", acc: "default" }; }
  })();
  let playerToken = localStorage.getItem("partydea_player_token") || "";
  let pingTimer = null;
  let currentDrawColor = "#111827";
  let currentBrushSize = 5;
  let selectedAddGame = "buzz";
  let selectedSugGame = "✨ Idea general";
  let audioCtx = null;
  let activeGarticAutoSubmit = null;
  let activeDrawMouseUpHandler = null;
  let lastRenderSig = "";
  let currentGamePhase = "";

  const $ = (id) => document.getElementById(id);

  function playMobileSound(kind = "tap") {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      if (kind === "buzz") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(195, now + 0.25);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.28);
      } else {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.07);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.09);
      }
    } catch (_) {}
  }

  function vibrate(ms = 35) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (_) {}
  }

  async function requestWakeLock() {
    try {
      if ("wakeLock" in navigator) await navigator.wakeLock.request("screen");
    } catch (_) {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderCharPreview() {
    const hero = $("char-preview-hero");
    const nameEl = $("char-preview-name");
    if (!hero || !window.PartyCharacters) return;
    const base = window.PartyCharacters.resolve(selectedCharId);
    hero.innerHTML = window.PartyCharacters.render(selectedCharId, { size: "md", state: "react", custom: selectedCharConfig });
    if (nameEl) nameEl.textContent = `${base.badge} ${base.name}`;
  }

  function renderCustomizerControls() {
    if (!window.PartyCharacters || !window.PartyCharacters.CUSTOM_OPTS) return;
    const opts = window.PartyCharacters.CUSTOM_OPTS;
    const renderSwatches = (elId, list, key) => {
      const box = $(elId);
      if (!box) return;
      box.innerHTML = list.map((o) => `
        <button type="button" class="cust-dot ${selectedCharConfig[key] === o.id ? "selected" : ""}" data-ckey="${key}" data-cid="${o.id}" title="${esc(o.label)}" style="${o.hex ? `background:${o.hex};` : "background:conic-gradient(#f43f5e,#f59e0b,#10b981,#3b82f6,#f43f5e);"}">
          ${o.id === "default" ? "★" : ""}
        </button>
      `).join("");
      box.querySelectorAll(".cust-dot").forEach((b) => {
        b.onclick = () => {
          selectedCharConfig[b.dataset.ckey] = b.dataset.cid;
          localStorage.setItem("partydea_last_char_cfg", JSON.stringify(selectedCharConfig));
          playMobileSound("tap");
          vibrate(20);
          renderCustomizerControls();
          renderCharPreview();
        };
      });
    };
    renderSwatches("cust-skins", opts.skins, "skin");
    renderSwatches("cust-shirts", opts.shirts, "shirt");
    renderSwatches("cust-bgs", opts.bgs, "bg");

    const accBox = $("cust-accs");
    if (accBox) {
      accBox.innerHTML = opts.accessories.map((o) => `
        <button type="button" class="chip-btn ${selectedCharConfig.acc === o.id ? "active" : ""}" data-acc="${o.id}">${esc(o.label)}</button>
      `).join("");
      accBox.querySelectorAll("[data-acc]").forEach((b) => {
        b.onclick = () => {
          selectedCharConfig.acc = b.dataset.acc;
          localStorage.setItem("partydea_last_char_cfg", JSON.stringify(selectedCharConfig));
          playMobileSound("tap");
          vibrate(20);
          renderCustomizerControls();
          renderCharPreview();
        };
      });
    }
  }

  function renderAvatars() {
    const grid = $("avatar-picker");
    const roster = window.PartyCharacters ? window.PartyCharacters.ROSTER : [];
    grid.innerHTML = roster
      .map((ch) => {
        const sel = ch.id === selectedCharId;
        const svgHtml = window.PartyCharacters.render(ch.id, { size: "sm", state: sel ? "react" : "idle", custom: sel ? selectedCharConfig : null });
        return `<button type="button" class="av-opt ${sel ? "selected" : ""}" data-av="${ch.id}">
          ${svgHtml}
          <span class="av-name">${esc(ch.name)}</span>
        </button>`;
      })
      .join("");
    grid.querySelectorAll(".av-opt").forEach((btn) => {
      btn.onclick = () => {
        selectedCharId = btn.dataset.av;
        localStorage.setItem("partydea_last_char", selectedCharId);
        playMobileSound("tap");
        vibrate(25);
        renderAvatars();
        renderCharPreview();
      };
    });
    renderCharPreview();
    renderCustomizerControls();
  }

  function connectWS() {
    const proto = location.protocol === "https:" ? "wss:" : "ws:";
    const url = `${proto}//${location.host}/ws`;
    const pingEl = $("m-ping");
    pingEl.textContent = "Conectando...";
    pingEl.classList.add("offline");

    try {
      ws = new WebSocket(url);
    } catch (_) {
      setTimeout(connectWS, 1500);
      return;
    }

    ws.onopen = () => {
      pingEl.classList.remove("offline");
      pingEl.textContent = "🟢 LAN";
      wsSend({ type: "hello", role: "mobile", token: playerToken || null });
      startPingLoop();
      requestWakeLock();
    };

    ws.onmessage = (ev) => {
      try {
        handleMessage(JSON.parse(ev.data));
      } catch (_) {}
    };

    ws.onclose = () => {
      stopPingLoop();
      pingEl.textContent = "Reconectando...";
      pingEl.classList.add("offline");
      setTimeout(connectWS, 1200);
    };
  }

  function wsSend(obj) {
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(obj));
  }

  function startPingLoop() {
    stopPingLoop();
    pingTimer = setInterval(() => wsSend({ type: "ping", t: performance.now() }), 3500);
  }

  function stopPingLoop() {
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
  }

  function updatePlayerScoreBadge() {
    if (!player) return;
    const el = $("pb-score");
    if (!el) return;
    if (player.isPrevia) {
      el.textContent = `🍺 ${player.sips || 0} tragos`;
    } else {
      el.textContent = `🏆 ${player.wins || 0} · ${player.score || 0} pts`;
    }
  }

  function handleMessage(msg) {
    if (msg.type === "pong") {
      const rtt = Math.max(1, Math.round(performance.now() - Number(msg.t || 0)));
      $("m-ping").textContent = `🟢 ${rtt}ms`;
      return;
    }
    if (msg.type === "tv_ready") {
      wsSend({ type: "hello", role: "mobile", token: playerToken || null });
      return;
    }
    if (msg.type === "room_info" || msg.type === "slots_update") {
      renderReclaimSlots(msg.slots || []);
      return;
    }
    if (msg.type === "joined_ok") {
      joined = true;
      player = {
        id: msg.playerId,
        name: msg.name,
        charId: msg.charId || "char_0",
        charConfig: msg.charConfig || null,
        avatar: msg.avatar,
        color: msg.color,
        score: msg.score || 0,
        sips: msg.sips || 0,
        isPrevia: Boolean(msg.isPrevia),
        wins: msg.wins || 0,
        isAdmin: Boolean(msg.isAdmin),
      };
      if (msg.token) {
        playerToken = msg.token;
        localStorage.setItem("partydea_player_token", playerToken);
      }
      $("view-join").classList.add("hidden");
      $("view-controller").classList.remove("hidden");
      $("pb-avatar").innerHTML = window.PartyCharacters
        ? window.PartyCharacters.render(player.charId, { size: "sm", state: "enter", color: player.color, playerId: player.id, custom: player.charConfig })
        : esc(player.avatar);
      setTimeout(() => {
        if (window.PartyCharacters && player) window.PartyCharacters.triggerState(player.id, "idle", 0);
      }, 900);
      $("pb-name").textContent = (player.isAdmin ? "👑 " : "") + player.name;
      $("pb-status").textContent = msg.reclaimed ? "🔄 ¡Puesto recuperado!" : player.isAdmin ? "👑 Anfitrión de la sala" : "Conectado a la TV";
      updatePlayerScoreBadge();
      vibrate(50);
      return;
    }
    if (msg.type === "kicked") {
      joined = false;
      player = null;
      playerToken = "";
      localStorage.removeItem("partydea_player_token");
      document.body.classList.remove("is-drawing-view", "draw-wide-mode");
      $("view-controller").classList.add("hidden");
      $("view-join").classList.remove("hidden");
      wsSend({ type: "request_slots" });
      return;
    }
    if (msg.type === "score_update") {
      if (player) {
        if (typeof msg.score === "number") player.score = msg.score;
        if (typeof msg.sips === "number") player.sips = msg.sips;
        if (typeof msg.isPrevia === "boolean") player.isPrevia = msg.isPrevia;
        if (typeof msg.wins === "number") player.wins = msg.wins;
        updatePlayerScoreBadge();
      }
      return;
    }
    if (msg.type === "reflex_state") {
      renderReflexOverlay(msg);
      return;
    }
    if (msg.type === "rule_state") {
      renderRuleState(msg);
      return;
    }
    if (msg.type === "game_state") {
      if (msg.forceSubmit) {
        if (typeof activeGarticAutoSubmit === "function" && (!msg.forPhase || msg.forPhase === currentGamePhase)) {
          activeGarticAutoSubmit();
        }
        return;
      }
      if (player) {
        if (typeof msg.score === "number") player.score = msg.score;
        if (typeof msg.sips === "number") player.sips = msg.sips;
        if (typeof msg.isPrevia === "boolean") player.isPrevia = msg.isPrevia;
        if (typeof msg.wins === "number") player.wins = msg.wins;
        if (typeof msg.isAdmin === "boolean") {
          player.isAdmin = msg.isAdmin;
          $("pb-name").textContent = (player.isAdmin ? "👑 " : "") + player.name;
          $("pb-status").textContent = player.isAdmin ? "👑 Anfitrión (Control TV)" : "Conectado a la TV";
        }
        updatePlayerScoreBadge();
      }
      renderAdminBar(msg.isAdmin ? msg.adminControls : null);
      if (joined) renderGameState(msg);
      return;
    }
    if (msg.type === "content_ack") {
      $("med-msg").textContent = msg.ok ? "✅ ¡Guardado en la TV (prioritaria hoy)!" : "❌ Error al enviar";
      $("med-main").value = "";
      setTimeout(() => ($("med-msg").textContent = ""), 3000);
      return;
    }
    if (msg.type === "custom_list_update") {
      renderMobileCustomList(msg.items || []);
      return;
    }
    if (msg.type === "suggest_ack") {
      $("msug-msg").textContent = msg.sentRemote
        ? "✅ ¡Enviado al Discord de ¡PARTYDEA!!"
        : "✅ ¡Sugerencia guardada en la TV!";
      $("msug-text").value = "";
      if (msg.discordInvite) {
        $("btn-msug-gh").href = msg.discordInvite;
      }
    }
  }

  function renderReclaimSlots(slots) {
    if (joined) return;
    const reclaimable = slots.filter((s) => !s.connected && !s.bot);
    const box = $("reclaim-box");
    const list = $("reclaim-list");
    if (reclaimable.length === 0) { box.classList.add("hidden"); return; }
    box.classList.remove("hidden");
    list.innerHTML = reclaimable
      .map(
        (s) => `
      <button type="button" class="reclaim-btn" data-slot="${s.id}">
        <span style="display:flex;align-items:center;gap:9px;min-width:0;">
          ${window.PartyCharacters ? window.PartyCharacters.render(s.charId || s.avatar, { size: "xs", state: "idle", color: s.color, custom: s.charConfig || null }) : s.avatar}
          <span style="text-align:left;min-width:0;">
            <strong style="display:block;font-size:15px;color:#fff;">${esc(s.name)}</strong>
            <small style="display:block;font-size:11.5px;color:#fde68a;">#${s.slot} · ${s.score || 0} pts · 🏆 ${s.wins || 0}</small>
          </span>
        </span>
        <span class="reclaim-pill">🔴 Offline · Entrar</span>
      </button>
    `
      )
      .join("");
    list.querySelectorAll(".reclaim-btn").forEach((btn) => {
      btn.onclick = () => {
        vibrate(40);
        playMobileSound("tap");
        wsSend({
          type: "reclaim_slot",
          playerId: btn.dataset.slot,
          token: playerToken || "tok_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        });
      };
    });
  }

  let lastRuleState = null;

  function openRuleAccusePicker() {
    if (!lastRuleState || !lastRuleState.canSnitch) return;
    const ov = $("m-rule-overlay");
    const card = $("m-rule-card");
    if (!ov || !card) return;
    const targets = lastRuleState.targets || [];
    ov.classList.remove("hidden");
    card.innerHTML = `
      <h3 style="margin:0 0 4px;color:#fde047;">🚨 ¿Quién incumplió la norma?</h3>
      <p class="small">«${esc(lastRuleState.title || "")}» — El juicio saltará en cuanto el juego pueda pausarse.</p>
      <div class="vote-grid" style="margin-top:10px;">
        ${targets.map((t) => `
          <button type="button" class="vote-btn" data-accuse-id="${esc(t.id)}" style="--pcol:${esc(t.color || "#fbbf24")}">
            <span class="v-av">${t.avatar}</span>
            <span>${esc(t.name)}${t.connected ? "" : " (🔴)"}</span>
          </button>
        `).join("")}
      </div>
      <button type="button" id="btn-rule-cancel-pick" class="m-btn secondary" style="margin-top:12px;">Cancelar</button>
    `;
    card.querySelectorAll("[data-accuse-id]").forEach((b) => {
      b.onclick = () => {
        playMobileSound("buzz");
        vibrate(60);
        wsSend({ type: "rule_action", playerId: player ? player.id : null, action: "accuse", targetId: b.dataset.accuseId });
        ov.classList.add("hidden");
      };
    });
    $("btn-rule-cancel-pick").onclick = () => ov.classList.add("hidden");
  }

  let lastRuleAnnounceId = 0;
  function renderRuleState(st) {
    lastRuleState = st;
    const bar = $("m-rule-bar");
    const badge = $("m-rule-badge");
    const text = $("m-rule-text");
    const snitchBtn = $("btn-m-rule-snitch");
    const ov = $("m-rule-overlay");
    const card = $("m-rule-card");
    if (!bar) return;

    if (!st || !st.active) {
      bar.classList.add("hidden");
      if (ov) ov.classList.add("hidden");
      return;
    }

    if (st.announceId && st.announceId !== lastRuleAnnounceId && st.kind !== "cooldown") {
      lastRuleAnnounceId = st.announceId;
      vibrate([80, 50, 120]);
      playMobileSound("tap");
      bar.classList.remove("rule-flash-pop");
      void bar.offsetWidth;
      bar.classList.add("rule-flash-pop");
    }

    bar.classList.remove("hidden", "police", "peace");
    if (st.kind === "cooldown") {
      bar.classList.add("peace");
      badge.textContent = "⏳ REGLA SECRETA (1 min)";
      text.textContent = "Esperando a que entre el grupo antes de la primera norma";
    } else if (st.kind === "peace") {
      bar.classList.add("peace");
      badge.textContent = "🕊️ RESPIREN TRANQUILOS";
      text.textContent = "Sin norma extra durante estos 5 minutos";
    } else if (st.kind === "police") {
      bar.classList.add("police");
      badge.textContent = st.isPolice ? "👮 ¡ERES EL POLICÍA SECRETO!" : "👮 POLICÍA SECRETO VIGILANDO";
      text.textContent = st.title || "";
    } else {
      badge.textContent = "📜 NORMA GLOBAL (5 min)";
      text.textContent = st.title || "";
    }

    if (snitchBtn) {
      snitchBtn.classList.toggle("hidden", !st.canSnitch || Boolean(st.trial));
      snitchBtn.textContent = st.pendingQueued ? "⏳ Juicio en cola..." : (st.isPolice ? "🚨 ¡Chivarse!" : "🚨 Acusar");
      snitchBtn.disabled = Boolean(st.pendingQueued);
      snitchBtn.onclick = () => openRuleAccusePicker();
    }

    if (st.trial && ov && card) {
      const tr = st.trial;
      ov.classList.remove("hidden");
      if (tr.stage === "vote") {
        card.innerHTML = `
          <div style="text-align:center;">
            <h3 style="margin:0 0 4px;color:#fde047;">🚨 ¡JUICIO DE PREVIA!</h3>
            <p class="small">${esc(tr.accuserLabel)} acusa a <strong>${tr.targetAvatar} ${esc(tr.targetName)}</strong></p>
            <div class="da-rem-pill" style="margin:8px 0;">«${esc(tr.ruleTitle)}»</div>
            ${tr.canVote ? `
              <div class="yn-m-row">
                <button type="button" id="btn-tr-guilty" class="yn-m-btn yes">⚖️ CULPABLE (2 🍺)</button>
                <button type="button" id="btn-tr-innocent" class="yn-m-btn no">😇 INOCENTE</button>
              </div>
            ` : `<p class="small" style="color:#6ee7b7;">${tr.myVote ? `✅ Voto enviado (${tr.myVote === "guilty" ? "Culpable" : "Inocente"})` : "Eres el acusado — esperando sentencia del salón..."}</p>`}
            ${tr.isAdmin ? `<button type="button" id="btn-tr-admin" class="m-btn secondary" style="margin-top:10px;">👑 Dictar sentencia ya</button>` : ""}
          </div>
        `;
        if (tr.canVote) {
          $("btn-tr-guilty").onclick = () => { playMobileSound("tap"); vibrate(40); wsSend({ type: "rule_action", playerId: player ? player.id : null, action: "vote", verdict: "guilty" }); };
          $("btn-tr-innocent").onclick = () => { playMobileSound("tap"); vibrate(30); wsSend({ type: "rule_action", playerId: player ? player.id : null, action: "vote", verdict: "innocent" }); };
        }
        const ab = $("btn-tr-admin");
        if (ab) ab.onclick = () => wsSend({ type: "rule_action", playerId: player ? player.id : null, action: "admin_next" });
      } else {
        const guilty = tr.verdict === "guilty";
        card.innerHTML = `
          <div style="text-align:center;padding:8px 0;">
            <div class="dr-big-num ${guilty ? "" : "safe"}">${guilty ? "⚖️ ¡CULPABLE! (Bebe 2 🍺)" : "😇 ¡INOCENTE! (Acusador bebe 2 🍺)"}</div>
            <p class="small">Votos: ${tr.guiltyCount} Culpable vs ${tr.innocentCount} Inocente</p>
            ${tr.isAdmin ? `<button type="button" id="btn-tr-close" class="m-btn primary" style="margin-top:10px;">👑 ▶ Volver a la partida</button>` : `<p class="small">Volviendo a la partida...</p>`}
          </div>
        `;
        const cb = $("btn-tr-close");
        if (cb) cb.onclick = () => wsSend({ type: "rule_action", playerId: player ? player.id : null, action: "admin_next" });
      }
    } else if (ov && (!card.innerHTML || card.innerHTML.indexOf("btn-rule-cancel-pick") === -1)) {
      ov.classList.add("hidden");
    }
  }

  function renderReflexOverlay(st) {
    const ov = $("m-reflex-overlay");
    const card = $("m-reflex-card");
    if (!ov || !card) return;
    if (!st || st.mode === "off") {
      ov.classList.add("hidden");
      card.innerHTML = "";
      return;
    }
    ov.classList.remove("hidden");

    const adminNextBtn = st.isAdmin
      ? `<button type="button" id="btn-m-reflex-admin" class="m-btn secondary" style="margin-top:10px;">👑 ${st.mode === "receipt" ? "▶ Volver a la partida" : "⏭️ Continuar / Revelar"}</button>`
      : "";

    if (st.mode === "buzz") {
      vibrate([90, 50, 90]);
      playMobileSound("buzz");
      card.innerHTML = `
        <div class="buzzer-wrap" style="padding:8px 4px;">
          <h2 style="margin:0 0 6px;color:#fef08a;">${esc(st.title || "⚡ ¡ALERTA DE REFLEJOS!")}</h2>
          <p class="small" style="color:#fecaca;">${esc(st.subtitle || "¡Pulsa ya!")}</p>
          <button type="button" id="btn-m-reflex-hit" class="giant-buzzer reflex-hit-btn">⚡<br/>¡YA!</button>
        </div>
      `;
      const hitBtn = $("btn-m-reflex-hit");
      let fired = false;
      hitBtn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (fired) return;
        fired = true;
        hitBtn.disabled = true;
        playMobileSound("buzz");
        vibrate(70);
        wsSend({ type: "reflex_action", playerId: player ? player.id : null, action: "press" });
      }, { passive: false });
      return;
    }

    if (st.mode === "pressed") {
      card.innerHTML = `
        <div style="text-align:center;padding:12px 4px;">
          <div style="font-size:46px;">⚡</div>
          <h2 style="color:#6ee7b7;margin:4px 0;">¡Pulsado! Puesto #${st.rank || 1}</h2>
          <p class="small">Tiempo: <strong>${((st.ms || 0) / 1000).toFixed(2)}s</strong> · Esperando al resto...</p>
          ${adminNextBtn}
        </div>
      `;
      const ab = $("btn-m-reflex-admin");
      if (ab) ab.onclick = () => wsSend({ type: "reflex_action", playerId: player ? player.id : null, action: "admin_next" });
      return;
    }

    if (st.mode === "assign") {
      const quota = Math.max(1, Number(st.quota) || 1);
      const targets = st.targets || [];
      const alloc = {};
      targets.forEach((t) => (alloc[t.id] = 0));

      const drawAssign = () => {
        const used = Object.values(alloc).reduce((a, b) => a + b, 0);
        const rem = Math.max(0, quota - used);
        card.innerHTML = `
          <h3 style="margin:0 0 4px;color:#fde047;">${esc(st.title)}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <div class="da-rem-pill ${rem === 0 ? "ready" : ""}">
            ${rem === 0 ? "✅ ¡Listo para enviar!" : `🍺 Te quedan <strong>${rem}</strong> de ${quota} tragos`}
          </div>
          <div class="da-list">
            ${targets.map((t) => `
              <div class="da-row" style="border-left:4px solid ${esc(t.color || "#fbbf24")};">
                <div class="da-who"><span class="da-av">${t.avatar}</span><strong>${esc(t.name)}</strong></div>
                <div class="da-stepper">
                  <button type="button" class="da-step-btn" data-rda-m="${esc(t.id)}" ${alloc[t.id] <= 0 ? "disabled" : ""}>−</button>
                  <span class="da-val">${alloc[t.id]}</span>
                  <button type="button" class="da-step-btn plus" data-rda-p="${esc(t.id)}" ${rem <= 0 ? "disabled" : ""}>+</button>
                </div>
              </div>
            `).join("")}
          </div>
          <button type="button" id="btn-rda-send" class="m-btn primary lg" style="margin-top:10px;" ${rem > 0 ? "disabled" : ""}>
            🚀 Enviar reparto secreto (${used}/${quota})
          </button>
        `;
        card.querySelectorAll("[data-rda-m]").forEach((b) => {
          b.onclick = () => { if (alloc[b.dataset.rdaM] > 0) { alloc[b.dataset.rdaM]--; playMobileSound("tap"); vibrate(18); drawAssign(); } };
        });
        card.querySelectorAll("[data-rda-p]").forEach((b) => {
          b.onclick = () => {
            const cur = Object.values(alloc).reduce((a, x) => a + x, 0);
            if (cur < quota) { alloc[b.dataset.rdaP]++; playMobileSound("tap"); vibrate(22); drawAssign(); }
          };
        });
        const sb = $("btn-rda-send");
        if (sb && rem === 0) {
          sb.onclick = () => {
            playMobileSound("tap");
            vibrate(50);
            sb.disabled = true;
            wsSend({ type: "reflex_action", playerId: player ? player.id : null, action: "assign", allocations: alloc });
          };
        }
      };
      drawAssign();
      return;
    }

    if (st.mode === "waiting") {
      card.innerHTML = `
        <div style="text-align:center;padding:12px 4px;">
          <div style="font-size:44px;">🤫</div>
          <h3 style="color:#fde047;">${esc(st.title || "Reparto secreto...")}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          ${adminNextBtn}
        </div>
      `;
      const ab = $("btn-m-reflex-admin");
      if (ab) ab.onclick = () => wsSend({ type: "reflex_action", playerId: player ? player.id : null, action: "admin_next" });
      return;
    }

    if (st.mode === "receipt") {
      const total = Number(st.totalRound) || 0;
      const own = Number(st.own) || 0;
      const gifts = st.gifts || [];
      const anon = Boolean(st.anonymous);
      card.innerHTML = `
        <div style="text-align:center;">
          <div class="dr-big-num ${total === 0 ? "safe" : ""}">
            ${total > 0 ? `🍺 BEBES ${total} TRAGO${total > 1 ? "S" : ""}` : "😌 ¡0 TRAGOS! Te libraste"}
          </div>
          <div class="dr-items-list">
            ${own > 0 ? `<div class="dr-gift-item own">📌 <strong>+${own} propio${own > 1 ? "s" : ""}</strong>${st.ownReason ? ` (${esc(st.ownReason)})` : ""}</div>` : ""}
            ${gifts.map((g) => anon
              ? `<div class="dr-gift-item anon">🎭 <strong>+${g.amount} 🍺</strong> — "${esc(g.phrase)}"</div>`
              : `<div class="dr-gift-item">🎯 <strong>+${g.amount} 🍺</strong> de ${g.fromAvatar} <strong>${esc(g.fromName)}</strong></div>`
            ).join("")}
            ${total === 0 ? `<div class="dr-gift-item">✨ Nadie te mandó tragos esta vez.</div>` : ""}
          </div>
          <p class="small" style="margin:8px 0 0;color:#fde68a;">Acumulado previa: <strong>${st.totalCum || 0} 🍺</strong></p>
          ${adminNextBtn}
        </div>
      `;
      const ab = $("btn-m-reflex-admin");
      if (ab) ab.onclick = () => wsSend({ type: "reflex_action", playerId: player ? player.id : null, action: "admin_next" });
    }
  }

  function sendAction(action, extra = {}) {
    if (window.PartyCharacters && player) {
      window.PartyCharacters.triggerState(player.id, "react", 650);
    }
    wsSend({ type: "player_action", playerId: player ? player.id : null, action, ...extra });
  }

  function renderAdminBar(ctrl) {
    const bar = $("admin-remote-bar");
    if (!bar) return;
    if (!ctrl || !Array.isArray(ctrl.actions) || ctrl.actions.length === 0) {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    $("admin-bar-ctx").textContent = ctrl.context || "Control TV";
    const wrap = $("admin-bar-actions");
    wrap.innerHTML = ctrl.actions
      .map(
        (a) => `<button type="button" class="admin-btn ${a.primary ? "primary" : ""}" data-admin-act="${esc(a.id)}">${esc(a.label)}</button>`
      )
      .join("");
    wrap.querySelectorAll("[data-admin-act]").forEach((btn) => {
      btn.onclick = () => {
        playMobileSound("tap");
        vibrate(35);
        wsSend({ type: "admin_action", playerId: player ? player.id : null, action: btn.dataset.adminAct });
      };
    });
  }

  function renderTPStandingsWidget(st) {
    if (!Array.isArray(st.tpStandings) || st.tpStandings.length === 0) return "";
    const catIcons = [
      { id: "deportes", ico: "⚽" },
      { id: "entretenimiento", ico: "🎬" },
      { id: "historia_arte", ico: "🏛️" },
      { id: "ciencia", ico: "🔬" },
      { id: "geografia", ico: "🌍" },
      { id: "cultura", ico: "🧠" },
    ];
    const target = st.tpTargetWedges || 6;
    return `
      <div class="tp-m-rank-wrap">
        <button type="button" class="m-btn secondary tp-m-rank-btn" id="btn-m-tp-rank">📊 Ver Ranking y Quesitos (${st.tpStandings.length})</button>
        <div class="tp-m-rank-list hidden" id="m-tp-rank-list">
          ${st.tpStandings.map((p, idx) => `
            <div class="tp-m-rrow ${p.isTurn ? "active" : ""}" style="border-left:4px solid ${esc(p.color || "#fbbf24")};">
              <div class="tp-m-rtop">
                <strong>#${idx + 1} ${p.isTurn ? "▶ " : ""}${esc(p.name)}</strong>
                <span>🧀 ${(p.wedges || []).length}/${target} · ${p.score} pts</span>
              </div>
              <div class="tp-m-rwedges">
                ${catIcons.map((c) => `<span class="tp-m-rw ${(p.wedges || []).includes(c.id) ? "on" : ""}">${c.ico}</span>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function bindTPStandingsToggle() {
    const b = $("btn-m-tp-rank");
    const l = $("m-tp-rank-list");
    if (!b || !l) return;
    b.onclick = () => {
      const hidden = l.classList.toggle("hidden");
      b.textContent = hidden ? b.dataset.openLbl || "📊 Ver Ranking y Quesitos" : "✖ Ocultar Ranking";
    };
    b.dataset.openLbl = b.textContent;
  }

  // ==================== GAME CONTROLLER VIEWS ====================
  function renderGameState(st) {
    const stage = $("controller-stage");
    const view = st.view || "lobby";
    const preserveViews = ["draw", "draw_submit", "text_prompt", "guess_input", "guess_image", "cow_input", "horse_bet", "drink_assign"];
    const sig = [
      st.stateKey || "",
      view,
      st.title || "",
      Boolean(st.disabled),
      st.submitted || "",
      st.prompt || "",
    ].join("||");

    // NEVER wipe an active drawing canvas or text input if the same round/phase re-syncs!
    if (preserveViews.includes(view) && !st.disabled && !st.submitted && sig === lastRenderSig) {
      return;
    }
    lastRenderSig = sig;
    currentGamePhase = st.phase || "";
    const isDrawingNow = (view === "draw" || view === "draw_submit") && !st.disabled;
    document.body.classList.toggle("is-drawing-view", isDrawingNow);
    if (!isDrawingNow) document.body.classList.remove("draw-wide-mode");

    if (view !== "draw_submit" || st.disabled) {
      activeGarticAutoSubmit = null;
    }

    if (view === "lobby") {
      const charHero = window.PartyCharacters && player
        ? window.PartyCharacters.render(player.charId, { size: "lg", state: "idle", color: player.color, custom: player.charConfig || null })
        : `<div style="font-size:52px;">🎉</div>`;
      stage.innerHTML = `
        <div class="card" style="text-align:center; padding: 22px 16px;">
          <div style="margin-bottom:8px;">${charHero}</div>
          <h2>¡Estás en el plató!</h2>
          <p class="small">Mira la Smart TV. Cuando empiece la partida, tu mando cambiará automáticamente.</p>
          <p class="small" style="color:#67e8f9;">💡 Pulsa ✏️ arriba para añadir preguntas o sugerir ideas.</p>
        </div>
      `;
      return;
    }

    if (view === "waiting") {
      stage.innerHTML = `
        <div class="card" style="text-align:center; padding: 26px 16px;">
          <div style="font-size:48px; margin-bottom:8px;">📺</div>
          <h2>${esc(st.title || "Mira la TV")}</h2>
          <p class="small">${esc(st.subtitle || "")}</p>
          ${renderTPStandingsWidget(st)}
        </div>
      `;
      bindTPStandingsToggle();
      return;
    }

    if (view === "buzz_handset") {
      const mode = st.handsetMode || "colors"; // 'buzz' or 'colors'
      const colorNames = ["🔵 AZUL", "🟠 NARANJA", "🟢 VERDE", "🟡 AMARILLO"];
      const showQA = Boolean(st.showQA && Array.isArray(st.options) && st.options.length === 4);
      const redEnabled = mode === "buzz" && !st.disabled;
      const colorsEnabled = mode === "colors" && !st.disabled;

      stage.innerHTML = `
        <div class="ps2-buzz-shell mode-${mode} ${st.urgent ? "urgent-bomb" : ""}">
          <div class="ps2-buzz-head">
            <h3>${esc(st.title || "BUZZ!")}</h3>
            ${showQA && st.question
              ? `<div class="ps2-mobile-q">${esc(st.question)}</div>`
              : `<p>${mode === "buzz" ? (st.disabled ? "Espera a la siguiente ronda" : "¡Mira la TV y pulsa BUZZ!") : "¡Pulsa el color correcto!"}</p>`}
          </div>
          <button id="btn-ps2-red" class="ps2-red-dome ${redEnabled ? "pulse-ready" : ""} ${mode === "colors" ? "compact-dome" : ""}" ${redEnabled ? "" : "disabled"}>
            BUZZ!
          </button>
          <div class="ps2-color-stack">
            ${colorNames
              .map(
                (label, i) => `
              <button class="ps2-color-btn ps2-c${i} ${showQA ? "with-text" : "pure-color"}" data-idx="${i}" ${colorsEnabled ? "" : "disabled"}>
                ${showQA
                  ? `<span class="ps2-c-badge">${label.split(" ")[0]}</span><span class="ps2-c-txt">${esc(st.options[i])}</span>`
                  : `<span>${label}</span>`}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;

      if (redEnabled) {
        const redBtn = $("btn-ps2-red");
        let fired = false;
        redBtn.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          if (fired) return;
          fired = true;
          redBtn.disabled = true;
          playMobileSound("buzz");
          vibrate(65);
          sendAction("buzz");
        }, { passive: false });
      }

      if (colorsEnabled) {
        let locked = false;
        stage.querySelectorAll(".ps2-color-btn").forEach((b) => {
          b.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            if (locked) return;
            locked = true;
            playMobileSound("tap");
            vibrate(45);
            sendAction("option", { index: Number(b.dataset.idx) });
            stage.querySelectorAll(".ps2-color-btn").forEach((x) => (x.disabled = true));
          }, { passive: false });
        });
      }
      return;
    }

    if (view === "trivial_spin") {
      const catIcons = [
        { id: "deportes", ico: "⚽" },
        { id: "entretenimiento", ico: "🎬" },
        { id: "historia_arte", ico: "🏛️" },
        { id: "ciencia", ico: "🔬" },
        { id: "geografia", ico: "🌍" },
        { id: "cultura", ico: "🧠" },
      ];
      const owned = st.crowns || [];
      stage.innerHTML = `
        <div class="card buzzer-wrap">
          <h3>${esc(st.title || "🎡 ¡Gira la Ruleta!")}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <div class="triv-m-crowns">
            ${catIcons.map((c) => `<span class="triv-m-c ${owned.includes(c.id) ? "owned" : ""}">${c.ico}</span>`).join("")}
          </div>
          <button id="btn-triv-spin-m" class="giant-buzzer triv-spin-btn">🎡<br/>¡GIRAR!</button>
        </div>
      `;
      const b = $("btn-triv-spin-m");
      let spun = false;
      b.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (spun) return;
        spun = true;
        b.disabled = true;
        playMobileSound("tap");
        vibrate(55);
        sendAction("triv_spin");
      }, { passive: false });
      return;
    }

    if (view === "preg_team_setup") {
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>🎡 Preguntados · Elige Equipo</h3>
          <p class="small">Toca el equipo con el que quieres jugar:</p>
          <div class="cn-pick-row">
            <button type="button" class="m-btn cn-red-btn ${st.myTeam === "red" ? "active" : ""}" id="btn-preg-red">🔴 Equipo Rojo</button>
            <button type="button" class="m-btn cn-blue-btn ${st.myTeam === "blue" ? "active" : ""}" id="btn-preg-blue">🔵 Equipo Azul</button>
          </div>
          <p class="small" style="margin-top:12px;">Cuando estéis listos, el anfitrión inicia la partida desde la TV o su mando.</p>
        </div>
      `;
      $("btn-preg-red").onclick = () => { playMobileSound("tap"); vibrate(35); sendAction("preg_team", { team: "red" }); };
      $("btn-preg-blue").onclick = () => { playMobileSound("tap"); vibrate(35); sendAction("preg_team", { team: "blue" }); };
      return;
    }

    if (view === "preg_crown_choice") {
      const missing = st.missing || [];
      const steals = st.steals || [];
      stage.innerHTML = `
        <div class="card preg-choice-card">
          <h3>👑 ¡ELIGE TU JUGADA DE CORONA!</h3>
          <p class="small">Gana una Corona respondiendo 1 pregunta o <strong>reta a un rival en un duelo de 3 preguntas</strong> para robarle una.</p>
          <div class="preg-sec-lbl">👑 Ir a por Corona (1 pregunta)</div>
          <div class="preg-m-grid">
            ${missing.map((c) => `
              <button class="preg-m-btn" data-pick-cat="${esc(c.id)}" style="background:linear-gradient(135deg,${esc(c.color)},#0f2156);border-color:${esc(c.color)};">
                <span class="preg-m-ico">${c.icon}</span>
                <span>${esc(c.name)}</span>
              </button>
            `).join("")}
          </div>
          ${steals.length ? `
            <div class="preg-sec-lbl" style="margin-top:12px;color:#fca5a5;">⚔️ Retar a Duelo (Robar Corona)</div>
            <div class="preg-steal-stack">
              ${steals.map((s) => `
                <button class="preg-steal-btn" data-target-id="${esc(s.targetId)}" data-cat-id="${esc(s.catId)}">
                  <span>⚔️ Retar a <strong>${esc(s.targetName)}</strong></span>
                  <span class="preg-steal-tag" style="background:${esc(s.catColor)};">${s.catIcon} ${esc(s.catName)}</span>
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>
      `;
      let sent = false;
      stage.querySelectorAll("[data-pick-cat]").forEach((b) => {
        b.onclick = () => {
          if (sent) return;
          sent = true;
          playMobileSound("tap");
          vibrate(45);
          sendAction("preg_pick_crown", { catId: b.dataset.pickCat });
        };
      });
      stage.querySelectorAll("[data-target-id]").forEach((b) => {
        b.onclick = () => {
          if (sent) return;
          sent = true;
          playMobileSound("buzz");
          vibrate(65);
          sendAction("preg_challenge", { targetId: b.dataset.targetId, catId: b.dataset.catId });
        };
      });
      return;
    }

    if (view === "tp_roll") {
      const catIcons = [
        { id: "deportes", ico: "⚽" },
        { id: "entretenimiento", ico: "🎬" },
        { id: "historia_arte", ico: "🏛️" },
        { id: "ciencia", ico: "🔬" },
        { id: "geografia", ico: "🌍" },
        { id: "cultura", ico: "🧠" },
      ];
      const owned = st.wedges || [];
      stage.innerHTML = `
        <div class="card buzzer-wrap">
          <h3>${esc(st.title || "🎲 ¡Tu turno en el Trivial!")}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <div class="triv-m-crowns">
            ${catIcons.map((c) => `<span class="triv-m-c ${owned.includes(c.id) ? "owned" : ""}">${c.ico}</span>`).join("")}
          </div>
          <button id="btn-tp-roll-m" class="giant-buzzer tp-dice-btn">🎲<br/>¡TIRAR!</button>
          ${renderTPStandingsWidget(st)}
        </div>
      `;
      bindTPStandingsToggle();
      const b = $("btn-tp-roll-m");
      let rolled = false;
      b.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (rolled) return;
        rolled = true;
        b.disabled = true;
        playMobileSound("tap");
        vibrate(55);
        sendAction("tp_roll");
      }, { passive: false });
      return;
    }

    if (view === "tp_move") {
      const moves = st.moves || [];
      stage.innerHTML = `
        <div class="card">
          <h3>🎲 ¡Sacaste un ${esc(st.dice)}!</h3>
          <p class="small">Mira las letras amarillas en el tablero de la TV y elige tu casilla:</p>
          <div class="tp-m-moves">
            ${moves.map((m) => `
              <button class="tp-m-move-btn" data-nid="${m.nodeId}" style="border-color:${esc(m.color || "#fbbf24")};">
                <span class="tp-m-let">${esc(m.letter)}</span>
                <span class="tp-m-lbl">${esc(m.label)}</span>
              </button>
            `).join("")}
          </div>
          ${renderTPStandingsWidget(st)}
        </div>
      `;
      bindTPStandingsToggle();
      let moved = false;
      stage.querySelectorAll(".tp-m-move-btn").forEach((b) => {
        b.onclick = () => {
          if (moved) return;
          moved = true;
          playMobileSound("tap");
          vibrate(45);
          sendAction("tp_move", { nodeId: Number(b.dataset.nid) });
        };
      });
      return;
    }

    if (view === "trivial_options") {
      const opts = st.options || [];
      const letters = ["A", "B", "C", "D"];
      stage.innerHTML = `
        <div class="card" style="border-color:${esc(st.catColor || "#fbbf24")};">
          <div class="triv-m-cat-pill" style="background:${esc(st.catColor || "#3b82f6")};">${st.catIcon || "🎡"} ${esc(st.catName || "Trivial")}</div>
          <div class="ps2-mobile-q" style="margin-bottom:10px;">${esc(st.question || "")}</div>
          <div class="ps2-color-stack">
            ${opts
              .map(
                (o, i) => `
              <button class="ps2-color-btn ps2-c${i % 4} with-text" data-idx="${i}">
                <span class="ps2-c-badge">${letters[i]}</span>
                <span class="ps2-c-txt">${esc(o)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      let locked = false;
      stage.querySelectorAll(".ps2-color-btn").forEach((b) => {
        b.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          if (locked) return;
          locked = true;
          playMobileSound("tap");
          vibrate(40);
          sendAction("option", { index: Number(b.dataset.idx) });
          stage.querySelectorAll(".ps2-color-btn").forEach((x) => (x.disabled = true));
        }, { passive: false });
      });
      return;
    }

    if (view === "buzzer") {
      stage.innerHTML = `
        <div class="card buzzer-wrap">
          <h3>${esc(st.title || "BUZZ!")}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <button id="btn-giant-buzz" class="giant-buzzer" ${st.disabled ? "disabled" : ""}>⚡<br/>BUZZ!</button>
        </div>
      `;
      const btn = $("btn-giant-buzz");
      if (btn && !st.disabled) {
        let fired = false;
        const trigger = (e) => {
          e.preventDefault();
          if (fired) return;
          fired = true;
          btn.disabled = true;
          playMobileSound("buzz");
          vibrate(65);
          sendAction("buzz");
        };
        btn.addEventListener("pointerdown", trigger, { passive: false });
      }
      return;
    }

    if (view === "options" || view === "buzz_options") {
      const opts = st.options || [];
      const isBuzz = view === "buzz_options";
      stage.innerHTML = `
        <div class="card ${st.urgent ? "urgent-bomb" : ""}">
          <h3>${esc(st.title || "Elige una opción")}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <div class="opt-stack">
            ${opts
              .map(
                (o, i) => `
              <button class="opt-btn ${isBuzz ? `buzz-c${i % 4}` : ""}" data-idx="${i}">
                <span class="opt-tag">${"ABCD"[i] || i + 1}</span>
                <span>${esc(o)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      let locked = false;
      stage.querySelectorAll(".opt-btn").forEach((b) => {
        b.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          if (locked) return;
          locked = true;
          playMobileSound("tap");
          vibrate(40);
          sendAction("option", { index: Number(b.dataset.idx) });
          stage.querySelectorAll(".opt-btn").forEach((x) => (x.disabled = true));
        });
      });
      return;
    }

    if (view === "secret_card") {
      stage.innerHTML = `
        <div class="secret-card ${st.danger ? "danger" : ""}">
          <h3>${esc(st.title)}</h3>
          <p class="small">${esc(st.badge || "")}</p>
          <div id="secret-text" class="secret-reveal">${esc(st.secret)}</div>
          <button id="btn-peek" class="m-btn primary">👁️ Mantén pulsado para ver</button>
        </div>
      `;
      const peek = $("btn-peek");
      const box = $("secret-text");
      const show = (e) => { e.preventDefault(); box.classList.add("unblurred"); vibrate(20); };
      const hide = () => box.classList.remove("unblurred");
      peek.addEventListener("pointerdown", show);
      peek.addEventListener("pointerup", hide);
      peek.addEventListener("pointerleave", hide);
      peek.addEventListener("pointercancel", hide);
      return;
    }

    if (view === "gartic_vote") {
      const opts = st.options || [];
      stage.innerHTML = `
        <div class="card">
          <h3>${esc(st.title || "🗳️ Puntúa esta historia")}</h3>
          <p class="small">${esc(st.subtitle || "¿Qué tal se transmitió el mensaje?")}</p>
          ${(st.origText || st.guessText) ? `
            <div class="gv-summary">
              ${st.origText ? `<div>📝 <strong>Original:</strong> "${esc(st.origText)}"</div>` : ""}
              ${st.guessText ? `<div>🤔 <strong>Final:</strong> "${esc(st.guessText)}"</div>` : ""}
            </div>
          ` : ""}
          <div class="gv-stack">
            ${opts.map((o) => `
              <button type="button" class="gv-btn ${st.votedId === o.id ? "chosen" : ""}" data-gvid="${esc(o.id)}" style="--gvcol:${esc(o.color || "#fbbf24")}">
                <span>${esc(o.icon)} ${esc(o.label)}</span>
                <span class="gv-pts">+${o.pts} pts</span>
              </button>
            `).join("")}
          </div>
          ${st.canAdminValidate ? `
            <div style="margin-top:12px;padding-top:10px;border-top:1px dashed rgba(251,191,36,0.35);">
              <p class="small" style="margin-bottom:6px;color:#fde68a;">👑 Validación rápida de Admin (cierra y puntúa ya):</p>
              <div class="chip-grid" style="margin-bottom:0;">
                ${opts.map((o) => `<button type="button" class="chip-btn" data-gadmin="${esc(o.id)}">${esc(o.icon)} ${esc(o.pts)} pts</button>`).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      `;
      stage.querySelectorAll("[data-gvid]").forEach((b) => {
        b.onclick = () => {
          playMobileSound("tap");
          vibrate(35);
          sendAction("gartic_vote", { category: b.dataset.gvid });
        };
      });
      stage.querySelectorAll("[data-gadmin]").forEach((b) => {
        b.onclick = () => {
          playMobileSound("tap");
          vibrate(45);
          wsSend({ type: "admin_action", playerId: player ? player.id : null, action: "gartic_admin_rate", category: b.dataset.gadmin });
        };
      });
      return;
    }

    if (view === "vote_player") {
      const list = st.players || [];
      stage.innerHTML = `
        <div class="card">
          <h3>${esc(st.title)}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <div class="vote-grid">
            ${list
              .map(
                (p) => `
              <button class="vote-btn ${st.votedId === p.id ? "chosen" : ""}" data-pid="${p.id}" style="--pcol:${p.color}">
                <span class="v-av">${p.avatar}</span>
                <span>${esc(p.name)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      stage.querySelectorAll(".vote-btn").forEach((b) => {
        b.onclick = () => {
          playMobileSound("tap");
          vibrate(35);
          sendAction("vote", { targetId: b.dataset.pid });
        };
      });
      return;
    }

    if (view === "draw" || view === "draw_submit") {
      const isSubmit = view === "draw_submit";
      stage.innerHTML = `
        <div class="card draw-card">
          <div class="draw-canvas-col">
            <div class="draw-header-bar">
              <div class="draw-title-wrap">
                <h3>${esc(st.title)}</h3>
                <p class="small draw-sub">${esc(st.subtitle || "Puedes girar el móvil en horizontal para dibujar más cómodo")}</p>
              </div>
              <button type="button" id="btn-draw-fs" class="icon-btn draw-fs-btn" title="Modo horizontal / pantalla completa">↔️</button>
            </div>
            <div class="draw-canvas-wrap">
              <canvas id="m-draw-canvas" width="640" height="360"></canvas>
            </div>
          </div>
          <div class="draw-sidebar">
            <div class="draw-colors-grid">
              ${DRAW_COLORS.map((c) => `<button type="button" class="color-swatch ${c === currentDrawColor ? "active" : ""}" style="background:${c}" data-col="${c}"></button>`).join("")}
            </div>
            <div class="draw-actions-row">
              <button type="button" id="btn-draw-undo" class="icon-btn" title="Deshacer paso" disabled>↩️</button>
              <button type="button" id="btn-draw-size" class="icon-btn" title="Grosor">●</button>
              <button type="button" id="btn-draw-clear" class="icon-btn" title="Borrar todo">🗑️</button>
            </div>
            ${isSubmit ? `<button type="button" id="btn-gartic-draw-send" class="m-btn primary draw-send-btn" ${st.disabled ? "disabled" : ""}>📤 Enviar dibujo</button>` : ""}
          </div>
        </div>
      `;
      setupDrawCanvas(isSubmit, st.disabled, st.phase || "GARTIC_DRAW");
      return;
    }

    if (view === "guess_input" || view === "text_prompt" || view === "guess_image") {
      stage.innerHTML = `
        <div class="card">
          <h3>${esc(st.title)}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          ${st.image ? `<img src="${st.image}" style="width:100%;border-radius:12px;background:#fff;margin-bottom:10px;" />` : ""}
          <form id="m-text-form">
            <input type="text" id="m-guess-input" class="m-input" placeholder="${esc(st.placeholder || "Escribe aquí tu respuesta...")}" ${st.disabled ? "disabled" : ""} autocomplete="off" />
            <button type="submit" class="m-btn primary" ${st.disabled ? "disabled" : ""}>🚀 Enviar</button>
          </form>
        </div>
      `;
      const form = $("m-text-form");
      form.onsubmit = (e) => {
        e.preventDefault();
        const val = $("m-guess-input").value.trim();
        if (!val) return;
        playMobileSound("tap");
        vibrate(30);
        if (view === "guess_input") {
          sendAction("guess", { text: val });
          $("m-guess-input").value = "";
        } else {
          sendAction("gartic_submit", { value: val, forPhase: st.phase || currentGamePhase });
        }
      };
      return;
    }

    if (view === "tap_frenzy") {
      let localCount = st.count || 0;
      stage.innerHTML = `
        <div class="card buzzer-wrap">
          <h3>${esc(st.title)}</h3>
          <p class="small">${esc(st.subtitle)}</p>
          <button id="btn-tap-frenzy" class="giant-buzzer">👆<br/><span id="tap-num">${localCount}</span></button>
        </div>
      `;
      const btn = $("btn-tap-frenzy");
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        localCount++;
        $("tap-num").textContent = String(localCount);
        vibrate(15);
        sendAction("tap");
      });
      return;
    }

    if (view === "cow_input") {
      stage.innerHTML = `
        <div class="card cow-card">
          <h3>🐄 Mente Vacuna${st.isDrinkCow ? " · Previa" : ""}</h3>
          ${st.hasPinkCow ? `<div class="pink-cow-banner">${st.isDrinkCow ? "🩷 ¡Te tocó la Vaca Rosa (bebes 3 tragos)! ¡Intenta coincidir con la mayoría!" : "🩷 ¡Vaca Rosa en la ronda anterior (-1 pt)! ¡Intenta coincidir con la mayoría!"}</div>` : ""}
          <p style="font-size:16px;font-weight:800;color:#fff;margin:8px 0 12px;">${esc(st.prompt || "")}</p>
          ${st.submitted
            ? `<div class="cow-sent">✅ Respuesta enviada: <strong>"${esc(st.submitted)}"</strong><br/><span class="small">Esperando al resto del rebaño...</span></div>`
            : `<form id="m-cow-form">
                <input type="text" id="m-cow-input" class="m-input" maxlength="42" placeholder="Escribe lo que dirá la mayoría..." autocomplete="off" />
                <button type="submit" class="m-btn primary lg">🐮 Enviar al rebaño</button>
              </form>`}
        </div>
      `;
      const f = $("m-cow-form");
      if (f) {
        f.onsubmit = (e) => {
          e.preventDefault();
          const val = $("m-cow-input").value.trim();
          if (!val) return;
          playMobileSound("tap");
          vibrate(40);
          sendAction("cow_answer", { text: val });
        };
      }
      return;
    }

    if (view === "cow_admin_reveal") {
      const list = st.entries || [];
      const step = st.adjStep || 1;
      const isDrinkCow = Boolean(st.isDrinkCow);
      stage.innerHTML = `
        <div class="card cow-admin-card">
          <h3>⚖️ Árbitro Admin · Mente Vacuna</h3>
          <p class="small">${isDrinkCow ? "Si alguien puso un sinónimo que el juego no detectó, añádelo a la mayoría (+3 🍺 a repartir) o quítalo:" : `Si alguien puso un sinónimo que el juego no detectó (ej: fútbol / soccer), dale <strong>+${step}</strong> (o quita <strong>-${step}</strong>):`}</p>
          <div class="cow-adj-list">
            ${list
              .map(
                (e) => `
              <div class="cow-adj-row">
                <div class="cow-adj-info">
                  <strong>${e.avatar} ${esc(e.name)}</strong>
                  <small>"${esc(e.raw)}" · ${isDrinkCow ? (e.inMajority ? "🍺 Mayoría (reparte 3)" : "Sin reparto") : (st.isPopurri ? `${e.score} pts` : `${e.score}/${st.targetPts} pts`)} ${!isDrinkCow && e.adminAdj ? `(⚖️ ${e.adminAdj > 0 ? "+" + e.adminAdj : e.adminAdj})` : ""}</small>
                </div>
                <div class="cow-adj-btns">
                  <button type="button" class="cow-adj-btn minus" data-adj-pid="${e.id}" data-adj-d="${-step}">${isDrinkCow ? "−" : `-${step}`}</button>
                  <button type="button" class="cow-adj-btn plus" data-adj-pid="${e.id}" data-adj-d="${step}">${isDrinkCow ? "+🍺" : `+${step}`}</button>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      stage.querySelectorAll("[data-adj-pid]").forEach((btn) => {
        btn.onclick = () => {
          playMobileSound("tap");
          vibrate(30);
          wsSend({
            type: "admin_action",
            playerId: player ? player.id : null,
            action: "cow_adj",
            targetId: btn.dataset.adjPid,
            delta: Number(btn.dataset.adjD),
          });
        };
      });
      return;
    }

    if (view === "codenames_setup") {
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>🕵️‍♂️ Código Secreto · Equipos</h3>
          <p class="small">Elige tu equipo y decide si quieres ser Jefe de Espías (quien ve los colores).</p>
          <div class="cn-pick-row">
            <button type="button" class="m-btn cn-red-btn ${st.myTeam === "red" ? "active" : ""}" id="btn-cn-red">🔴 Equipo Rojo</button>
            <button type="button" class="m-btn cn-blue-btn ${st.myTeam === "blue" ? "active" : ""}" id="btn-cn-blue">🔵 Equipo Azul</button>
          </div>
          <button type="button" class="m-btn ${st.isSpy ? "primary" : "secondary"}" id="btn-cn-spy" style="margin-top:12px;">
            ${st.isSpy ? "✅ Eres JEFE DE ESPÍAS 🕵️" : "🕵️ Quiero ser Jefe de Espías"}
          </button>
          <p class="small" style="margin-top:10px;">Jefes actuales: 🔴 ${esc(st.redSpyName)} · 🔵 ${esc(st.blueSpyName)}</p>
        </div>
      `;
      $("btn-cn-red").onclick = () => { playMobileSound("tap"); sendAction("cn_team", { team: "red" }); };
      $("btn-cn-blue").onclick = () => { playMobileSound("tap"); sendAction("cn_team", { team: "blue" }); };
      $("btn-cn-spy").onclick = () => { playMobileSound("tap"); vibrate(40); sendAction("cn_spy"); };
      return;
    }

    if (view === "codenames_spymaster") {
      const isSim = Boolean(st.secretSimultaneous);
      const teamName = st.team === "red" ? "🔴 JEFE EQUIPO ROJO" : "🔵 JEFE EQUIPO AZUL";
      const scoreBadge = isSim ? `🎯 4 tuyas · 💀 1 negra` : `🔴 ${st.remRed} · 🔵 ${st.remBlue}`;
      const numOpts = isSim ? [1, 2, 3, 4] : [1, 2, 3, 4, 5, 6, 7, 8, 9, "∞"];
      const statusTxt = isSim
        ? (st.teamStage === "done"
            ? "✅ ¡Tu equipo terminó en secreto! Esperando al rival..."
            : `🎯 Pista secreta: <strong>${esc(st.clue?.word || "")} · ${st.clue?.num || ""}</strong> (${st.picksCount || 0} elegidas)`)
        : (st.clue
            ? `🎯 Pista activa: <strong>${esc(st.clue.word)} · ${st.clue.num}</strong>`
            : `Turno de ${st.turn === "red" ? "🔴 Rojo" : "🔵 Azul"}...`);
      stage.innerHTML = `
        <div class="card cn-mobile-card team-${st.team}">
          <div class="cn-m-head">
            <strong>🕵️ ${teamName}</strong>
            <span>${scoreBadge}</span>
          </div>
          ${st.canGiveClue
            ? `<form id="m-cn-clue-form" class="cn-clue-form">
                <input type="text" id="cn-clue-word" class="m-input" placeholder="1 palabra pista..." autocomplete="off" />
                <select id="cn-clue-num" class="m-input" style="width:86px;">
                  ${numOpts.map((n) => `<option value="${n}">${n}</option>`).join("")}
                </select>
                <button type="submit" class="m-btn primary" style="margin:0;width:auto;padding:12px 14px;">Enviar</button>
              </form>`
            : `<p class="small" style="margin:6px 0;">${statusTxt}</p>`}
          <div class="cn-m-grid ${st.cols === 4 ? "cols-4" : ""}">
            ${(st.board || [])
              .map(
                (c) => `
              <div class="cn-m-cell c-${c.color} ${c.revealed ? "rev" : ""} ${c.picked ? "picked" : ""}">
                <span>${esc(c.word)}</span>
                ${c.color === "black" ? "💀" : ""}${c.picked ? " 🔒" : ""}
              </div>
            `
              )
              .join("")}
          </div>
          <p class="small" style="text-align:center;margin:8px 0 0;">${isSim ? "🔒 ¡En secreto! Ambos equipos juegan a la vez — nada se revela hasta que acabéis los dos." : "🔒 ¡No enseñes tu pantalla! Rojo · Azul · Beige neutral · ⬛ Negra = derrota."}</p>
        </div>
      `;
      const f = $("m-cn-clue-form");
      if (f) {
        f.onsubmit = (e) => {
          e.preventDefault();
          const w = $("cn-clue-word").value.trim();
          const n = $("cn-clue-num").value;
          if (!w) return;
          playMobileSound("tap");
          vibrate(45);
          sendAction("cn_clue", { word: w, num: n });
        };
      }
      return;
    }

    if (view === "codenames_operative") {
      const isSim = Boolean(st.secretSimultaneous);
      const teamName = st.team === "red" ? "🔴 AGENTE ROJO" : "🔵 AGENTE AZUL";
      const scoreBadge = isSim ? `🎯 4 tuyas · 💀 1 negra` : `🔴 ${st.remRed} · 🔵 ${st.remBlue}`;
      stage.innerHTML = `
        <div class="card cn-mobile-card team-${st.team}">
          <div class="cn-m-head">
            <strong>${teamName}</strong>
            <span>${scoreBadge}</span>
          </div>
          ${isSim && st.teamStage === "done"
            ? `<div class="cn-m-clue">✅ ¡Selección enviada en secreto! (${st.picksCount || 0} palabras) — Esperando al equipo rival...</div>`
            : st.clue
              ? `<div class="cn-m-clue">🎯 PISTA SECRETA: <strong>${esc(st.clue.word)} · ${st.clue.num}</strong> ${st.canGuess ? `(${st.guessesLeft > 20 ? "∞" : st.guessesLeft} intentos)` : ""}</div>`
              : `<p class="small">${isSim ? "Esperando la pista secreta de tu Jefe..." : `Esperando pista del Jefe de ${st.turn === "red" ? "🔴 Rojo" : "🔵 Azul"}...`}</p>`}
          <div class="cn-m-grid ${st.cols === 4 ? "cols-4" : ""}">
            ${(st.board || [])
              .map(
                (c) => `
              <button type="button" class="cn-m-cell c-${c.color} ${c.revealed ? "rev" : "pickable"} ${c.picked ? "picked" : ""}" data-cn-pick="${c.idx}" ${st.canGuess && !c.revealed && !c.picked ? "" : "disabled"}>
                <span>${esc(c.word)}</span>
                ${c.revealed && c.color === "black" ? "💀" : ""}${c.picked ? " 🔒" : ""}
              </button>
            `
              )
              .join("")}
          </div>
          ${st.canGuess ? `<button type="button" id="btn-cn-pass-m" class="m-btn secondary">${isSim ? "✅ Confirmar selección y terminar" : "✋ Terminar turno"}</button>` : ""}
        </div>
      `;
      if (st.canGuess) {
        stage.querySelectorAll("[data-cn-pick]").forEach((btn) => {
          btn.onclick = () => {
            playMobileSound("tap");
            vibrate(40);
            sendAction("cn_pick", { index: Number(btn.dataset.cnPick) });
          };
        });
        const passBtn = $("btn-cn-pass-m");
        if (passBtn) passBtn.onclick = () => { playMobileSound("tap"); sendAction("cn_pass"); };
      }
      return;
    }

    if (view === "horse_bet") {
      const horses = st.horses || [];
      let chosenSuit = horses[0] ? horses[0].id : "oros";
      let chosenAmt = 2;

      const renderHorseForm = () => {
        const curH = horses.find((h) => h.id === chosenSuit) || horses[0];
        stage.innerHTML = `
          <div class="card">
            <h3>${esc(st.title || "🐎 Carrera de Caballos (3 Etapas)")}</h3>
            <p class="small">${esc(st.subtitle || "Elige tu caballo de la baraja española y apuesta 1–5 tragos")}</p>
            <div class="horse-m-grid">
              ${horses.map((h) => `
                <button type="button" class="horse-m-btn ${chosenSuit === h.id ? "active" : ""}" data-hsuit="${esc(h.id)}" style="--hcol:${esc(h.color)}">
                  ${window.SpanishDeck ? window.SpanishDeck.renderCard({ suit: h.id, value: 11 }, { size: "xs" }) : ""}
                  <strong>Caballo de ${esc(h.name)}</strong>
                </button>
              `).join("")}
            </div>
            <label class="m-label" style="margin-top:12px;">🍺 ¿Cuántos tragos apuestas? (1º reparte ×2 · 4º bebe)</label>
            <div class="bet-num-row">
              ${[1, 2, 3, 4, 5].map((n) => `
                <button type="button" class="bet-num-btn ${chosenAmt === n ? "active" : ""}" data-hamt="${n}">${n} 🍺</button>
              `).join("")}
            </div>
            <button type="button" id="btn-horse-confirm" class="m-btn primary lg" style="margin-top:14px;">
              🏁 Apostar ${chosenAmt} 🍺 al Caballo de ${curH ? esc(curH.name) : ""}
            </button>
          </div>
        `;
        stage.querySelectorAll("[data-hsuit]").forEach((b) => {
          b.onclick = () => { playMobileSound("tap"); vibrate(25); chosenSuit = b.dataset.hsuit; renderHorseForm(); };
        });
        stage.querySelectorAll("[data-hamt]").forEach((b) => {
          b.onclick = () => { playMobileSound("tap"); vibrate(25); chosenAmt = Number(b.dataset.hamt); renderHorseForm(); };
        });
        const confirmBtn = $("btn-horse-confirm");
        if (confirmBtn) {
          confirmBtn.onclick = () => {
            playMobileSound("tap");
            vibrate(45);
            confirmBtn.disabled = true;
            sendAction("horse_bet", { suit: chosenSuit, amount: chosenAmt });
          };
        }
      };
      renderHorseForm();
      return;
    }

    if (view === "yo_nunca_vote") {
      const ch = st.choice || null;
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>${esc(st.title || "🙋 Yo Nunca...")}</h3>
          <p style="font-size:17px;font-weight:800;color:#fff;margin:8px 0 6px;line-height:1.3;">${esc(st.subtitle || "")}</p>
          <p class="small" style="color:#fde68a;">🍺 Si lo hiciste: ${st.sips || 1} trago${(st.sips || 1) > 1 ? "s" : ""}</p>
          <div class="yn-m-row">
            <button type="button" id="btn-yn-yes" class="yn-m-btn yes" ${ch === "yes" ? 'style="box-shadow:0 0 18px rgba(251,191,36,0.8);transform:scale(1.03);"' : ""}>
              🍻 YO SÍ${ch === "yes" ? " ✓" : ""}
            </button>
            <button type="button" id="btn-yn-no" class="yn-m-btn no" ${ch === "no" ? 'style="box-shadow:0 0 18px rgba(52,211,153,0.8);transform:scale(1.03);"' : ""}>
              😇 YO NO${ch === "no" ? " ✓" : ""}
            </button>
          </div>
          ${ch ? `<p class="small" style="margin-top:10px;color:#6ee7b7;">✅ Voto registrado (${ch === "yes" ? "YO SÍ · bebes" : "YO NO · te libras"}). Puedes cambiarlo si te equivocaste.</p>` : ""}
        </div>
      `;
      $("btn-yn-yes").onclick = () => { playMobileSound("tap"); vibrate(40); sendAction("yo_nunca", { choice: "yes" }); };
      $("btn-yn-no").onclick = () => { playMobileSound("tap"); vibrate(25); sendAction("yo_nunca", { choice: "no" }); };
      return;
    }

    if (view === "high_low") {
      const cardHtml = window.SpanishDeck && st.card ? window.SpanishDeck.renderCard(st.card, { size: "md" }) : "";
      const cardName = window.SpanishDeck && st.card ? window.SpanishDeck.cardLabel(st.card) : "";
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>🃏 Mayor o Menor</h3>
          <p class="small">La siguiente carta de la baraja española será...</p>
          <div style="margin:10px auto;">${cardHtml}</div>
          <div style="font-weight:900;font-size:15px;color:#fef3c7;margin-bottom:6px;">${esc(cardName)}</div>
          <div class="da-rem-pill" style="margin-bottom:6px;">🔥 Si fallas bebes <strong>${st.penalty || 2} 🍺</strong>${st.streak > 0 ? ` · Racha: ${st.streak}` : ""}</div>
          <div class="hl-m-row">
            <button type="button" id="btn-hl-low" class="hl-m-btn low">⬇️ MENOR</button>
            <button type="button" id="btn-hl-high" class="hl-m-btn high">⬆️ MAYOR</button>
          </div>
        </div>
      `;
      let locked = false;
      const pick = (guess) => {
        if (locked) return;
        locked = true;
        $("btn-hl-low").disabled = true;
        $("btn-hl-high").disabled = true;
        playMobileSound("tap");
        vibrate(45);
        sendAction("hl_guess", { guess });
      };
      $("btn-hl-low").onclick = () => pick("low");
      $("btn-hl-high").onclick = () => pick("high");
      return;
    }

    if (view === "quinito_roll") {
      const canSingle = Boolean(st.canPickSingle && Array.isArray(st.currentDice) && st.currentDice.length === 2);
      const [dL, dR] = canSingle ? st.currentDice : [null, null];
      stage.innerHTML = `
        <div class="card buzzer-wrap">
          <h3>🎲 Quinito · ¡Tu turno!</h3>
          <p class="small">${st.prevLabel ? `Tienes que superar: <strong style="color:#fde047;">${esc(st.prevLabel)}</strong> · ` : ""}Bote actual: <strong style="color:#fde047;">${st.pot || 1} 🍺</strong></p>
          ${canSingle ? `
            <div class="da-rem-pill ready" style="margin:6px 0 10px;">
              🔓 Cubilete levantado a la vista: <strong>Izq: 🎲 ${dL}</strong> · <strong>Drch: 🎲 ${dR}</strong>
            </div>
            <p class="small" style="margin-bottom:8px;">Si tiras 1 dado, el otro queda <strong>a la vista en la TV</strong> y el que tiras va secreto al cubilete:</p>
            <div class="yn-m-row" style="width:100%;margin-top:0;">
              <button type="button" class="yn-m-btn no" data-qroll="left">⬅️ Meter Izq<br/><small>(dejar ${dR} visible)</small></button>
              <button type="button" class="yn-m-btn no" data-qroll="right">➡️ Meter Drch<br/><small>(dejar ${dL} visible)</small></button>
            </div>
            <button type="button" class="m-btn primary lg" data-qroll="both" style="margin-top:10px;">🎲🎲 Meter AMBOS al cubilete</button>
          ` : `
            <button type="button" data-qroll="both" class="giant-buzzer">🎲🎲<br/>TIRAR</button>
            <p class="small" style="margin-top:8px;">Solo tú verás el resultado bajo el cubilete.</p>
          `}
        </div>
      `;
      let fired = false;
      stage.querySelectorAll("[data-qroll]").forEach((btn) => {
        btn.onclick = () => {
          if (fired) return;
          fired = true;
          stage.querySelectorAll("[data-qroll]").forEach((x) => (x.disabled = true));
          playMobileSound("buzz");
          vibrate([40, 40, 60]);
          sendAction("quinito_roll", { mode: btn.dataset.qroll });
        };
      });
      return;
    }

    if (view === "quinito_declare") {
      const dice = st.dice || [1, 1];
      const real = st.realHand || { label: "" };
      const hands = st.hands || [];
      const isSum = st.mode === "sum";
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>🤫 Bajo el cubilete (Solo tú)</h3>
          <div class="da-rem-pill ready" style="margin:6px 0 8px;">
            🎲 Has sacado <strong>${dice[0]} y ${dice[1]}</strong> → <strong>${esc(real.label)}</strong>
          </div>
          <p class="small">${st.prevLabel ? `Debes anunciar algo mayor que <strong>${esc(st.prevLabel)}</strong>. ` : ""}Elige qué jugada anunciar (en verde tu tirada real; el resto es farol):</p>
          <div class="quinito-hand-grid">
            ${hands.map((h) => `
              <button type="button" class="qh-btn ${h.isReal ? "real" : ""} ${h.quinito ? "quinito" : ""}" data-qhid="${esc(h.id)}" ${h.allowed ? "" : "disabled"}>
                ${h.quinito ? (isSum ? "🔥 12" : "🔥 21") : esc(h.id)}
              </button>
            `).join("")}
          </div>
          <p class="small" style="margin-top:8px;color:#fde68a;">${isSum ? "Modo Número más alto: 2 → 12 (🔥 12 Doble Seis)" : "Orden clásico: 31..65 &lt; Parejas (11..66) &lt; 🔥 21 QUINITO"} · Bote: ${st.pot || 1} 🍺</p>
        </div>
      `;
      let locked = false;
      stage.querySelectorAll("[data-qhid]").forEach((b) => {
        b.onclick = () => {
          if (locked || b.disabled) return;
          locked = true;
          playMobileSound("tap");
          vibrate(45);
          stage.querySelectorAll("[data-qhid]").forEach((x) => (x.disabled = true));
          sendAction("quinito_declare", { handId: b.dataset.qhid });
        };
      });
      return;
    }

    if (view === "quinito_decide") {
      const dec = st.declared || { label: "?" };
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>🤔 ¿Verdad o farol?</h3>
          <p class="small"><strong>${esc(st.fromName || "Rival")}</strong> te pasa el cubilete anunciando:</p>
          <div class="dr-big-num" style="margin:8px 0;">🎲 ${esc(dec.label)}</div>
          <p class="small" style="color:#fde68a;margin-bottom:12px;">Bote en juego: <strong>${st.pot || 1} 🍺</strong> (si levantas y era verdad, bebes tú; si mentía, bebe ${esc(st.fromName || "el rival")}).</p>
          <button type="button" id="btn-q-lift" class="m-btn primary lg" style="background:linear-gradient(135deg,#dc2626,#991b1b);border-color:#fca5a5;">
            🚨 ¡MENTIRA! Levantar cubilete
          </button>
          ${st.canBeat ? `
            <button type="button" id="btn-q-believe" class="m-btn secondary lg" style="margin-top:10px;border-color:#6ee7b7;color:#a7f3d0;">
              ✅ Me lo creo (tirar para superar)
            </button>
          ` : `<p class="small" style="margin-top:10px;color:#fca5a5;">🔥 ¡Anunció ${st.mode === "sum" ? "12 (DOBLE SEIS)" : "21 QUINITO"}! No se puede superar: debes levantar.</p>`}
        </div>
      `;
      let locked = false;
      const sendDec = (decision) => {
        if (locked) return;
        locked = true;
        if ($("btn-q-lift")) $("btn-q-lift").disabled = true;
        if ($("btn-q-believe")) $("btn-q-believe").disabled = true;
        playMobileSound("tap");
        vibrate(50);
        sendAction("quinito_decide", { decision });
      };
      $("btn-q-lift").onclick = () => sendDec("lift");
      if ($("btn-q-believe")) $("btn-q-believe").onclick = () => sendDec("believe");
      return;
    }

    if (view === "bicho_hand") {
      const hasDeck = Boolean(window.SpanishDeck && st.card);
      const faceHtml = hasDeck ? window.SpanishDeck.renderCard(st.card, { size: "md" }) : "";
      const backHtml = window.SpanishDeck ? window.SpanishDeck.renderBack({ size: "md" }) : "";
      const cardName = hasDeck ? window.SpanishDeck.cardLabel(st.card) : "";
      let revealed = false;

      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>🪲 El Bicho · Tu carta secreta</h3>
          <p class="small">${st.isMyTurn ? "⚡ ¡Es TU turno! La carta más baja bebe 2 y la más alta manda 2." : `Turno de <strong>${esc(st.turnName || "...")}</strong>`}</p>
          <div id="bicho-card-slot" style="margin:10px auto;cursor:pointer;">${backHtml}</div>
          <div id="bicho-card-lbl" style="font-weight:900;font-size:15px;color:#fde68a;min-height:22px;">🔒 Toca la carta para mirarla</div>
          ${st.lastMsg ? `<p class="small" style="margin:6px 0;color:#93c5fd;">${esc(st.lastMsg)}</p>` : ""}
          ${st.isMyTurn ? `
            <div class="yn-m-row" style="margin-top:12px;">
              <button type="button" id="btn-bicho-keep" class="yn-m-btn no">✋ Me planto</button>
              <button type="button" id="btn-bicho-swap" class="yn-m-btn yes">${st.isLast ? "🃏 Cambiar con mazo" : `🔄 Cambiar con ${esc(st.nextName || "siguiente")}`}</button>
            </div>
          ` : `<p class="small" style="margin-top:10px;">Espera tu turno · El As solo vence al Rey (12) · si hay números iguales pierde el 11 · el Rey bloquea.</p>`}
        </div>
      `;

      const slot = $("bicho-card-slot");
      const lbl = $("bicho-card-lbl");
      if (slot) {
        slot.onclick = () => {
          revealed = !revealed;
          playMobileSound("tap");
          vibrate(20);
          slot.innerHTML = revealed ? faceHtml : backHtml;
          lbl.textContent = revealed ? `🃏 ${cardName} (toca para ocultar)` : "🔒 Toca la carta para mirarla";
        };
      }
      if (st.isMyTurn) {
        let locked = false;
        const doMove = (move) => {
          if (locked) return;
          locked = true;
          $("btn-bicho-keep").disabled = true;
          $("btn-bicho-swap").disabled = true;
          playMobileSound("tap");
          vibrate(45);
          sendAction("bicho_move", { move });
        };
        $("btn-bicho-keep").onclick = () => doMove("keep");
        $("btn-bicho-swap").onclick = () => doMove("swap");
      }
      return;
    }

    if (view === "prefieres_vote") {
      const ch = st.choice || null;
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>🔵🔴 ¿Qué Prefieres?</h3>
          <p class="small">La opción con <strong>menos votos</strong> bebe 2 tragos 🍺</p>
          <div class="pref-m-stack">
            <button type="button" id="btn-pref-a" class="pref-m-btn blue ${ch === "a" ? "chosen" : ""}">
              🔵 ${esc(st.a || "")}${ch === "a" ? " ✓" : ""}
            </button>
            <button type="button" id="btn-pref-b" class="pref-m-btn red ${ch === "b" ? "chosen" : ""}">
              🔴 ${esc(st.b || "")}${ch === "b" ? " ✓" : ""}
            </button>
          </div>
          ${ch ? `<p class="small" style="margin-top:10px;color:#6ee7b7;">✅ Voto registrado. Esperando al resto...</p>` : ""}
        </div>
      `;
      $("btn-pref-a").onclick = () => { playMobileSound("tap"); vibrate(35); sendAction("pref_vote", { choice: "a" }); };
      $("btn-pref-b").onclick = () => { playMobileSound("tap"); vibrate(35); sendAction("pref_vote", { choice: "b" }); };
      return;
    }

    if (view === "duelo_pick_rival") {
      const list = st.players || [];
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>⚔️ ¡Has salido al Duelo!</h3>
          <p class="small">Elige contra quién te enfrentas (o déjalo al azar):</p>
          <div class="vote-grid" style="margin-top:8px;">
            ${list.map((p) => `
              <button type="button" class="vote-btn" data-rival-id="${esc(p.id)}" style="--pcol:${esc(p.color || "#fbbf24")}">
                <span class="v-av">${p.avatar}</span>
                <span>${esc(p.name)}</span>
              </button>
            `).join("")}
          </div>
          <button type="button" id="btn-duelo-rand-m" class="m-btn primary lg" style="margin-top:12px;">🎲 Elegir rival al azar</button>
        </div>
      `;
      stage.querySelectorAll("[data-rival-id]").forEach((b) => {
        b.onclick = () => { playMobileSound("tap"); vibrate(45); sendAction("duelo_pick_rival", { targetId: b.dataset.rivalId }); };
      });
      $("btn-duelo-rand-m").onclick = () => { playMobileSound("tap"); vibrate(45); sendAction("duelo_pick_rival", { random: true }); };
      return;
    }

    if (view === "duelo_vote") {
      const a = st.optA;
      const b = st.optB;
      const picked = st.myPick;
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>⚔️ Duelo · Pregunta ${st.roundNum || 1}/5</h3>
          <div class="da-rem-pill" style="margin:6px 0;">Si coincidís todos beben 1 🍺 · Si falláis bebéis <strong>${st.failSips || 5} 🍺</strong></div>
          <p style="font-size:17px;font-weight:900;color:#fff;margin:8px 0 12px;line-height:1.3;">${esc(st.question || "")}</p>
          <div class="pref-m-stack">
            <button type="button" id="btn-duelo-a" class="pref-m-btn blue ${picked === a.id ? "chosen" : ""}" style="text-align:center;">
              ${a.avatar} ${esc(a.name)} ${a.isMe ? "(TÚ MISMO)" : "(EL OTRO)"}
            </button>
            <button type="button" id="btn-duelo-b" class="pref-m-btn red ${picked === b.id ? "chosen" : ""}" style="text-align:center;">
              ${b.avatar} ${esc(b.name)} ${b.isMe ? "(TÚ MISMO)" : "(EL OTRO)"}
            </button>
          </div>
          ${picked ? `<p class="small" style="margin-top:10px;color:#6ee7b7;">✅ Elección enviada. Esperando a tu rival...</p>` : ""}
        </div>
      `;
      $("btn-duelo-a").onclick = () => { playMobileSound("tap"); vibrate(40); sendAction("duelo_pick", { targetId: a.id }); };
      $("btn-duelo-b").onclick = () => { playMobileSound("tap"); vibrate(40); sendAction("duelo_pick", { targetId: b.id }); };
      return;
    }

    if (view === "five_sec_ready") {
      const isRun = st.mode === "run";
      stage.innerHTML = `
        <div class="card buzzer-wrap">
          <h3>${isRun ? "🔥 ¡HABLA YA! (5,5 SEGUNDOS)" : "⏱️ ¡Te toca el reto de 5 Segundos!"}</h3>
          <p style="font-size:17px;font-weight:900;color:#fef08a;margin:8px 0 12px;">
            ${isRun ? `«${esc(st.prompt || "")}»` : "🔒 La pregunta saldrá al pulsar ¡EMPEZAR! (tendrás 5,5s)"}
          </p>
          <button type="button" id="btn-m-5s" class="giant-buzzer">${isRun ? "✅<br/>¡LO DIJE!" : "🔥<br/>¡EMPEZAR!"}</button>
        </div>
      `;
      const btn = $("btn-m-5s");
      let clicked = false;
      btn.onclick = () => {
        if (clicked) return;
        clicked = true;
        btn.disabled = true;
        playMobileSound("buzz");
        vibrate(60);
        sendAction(isRun ? "fivesec_done" : "fivesec_start");
      };
      return;
    }

    if (view === "five_sec_vote") {
      const mv = st.myVote;
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>⚖️ ¿Cuela lo de ${esc(st.targetName || "...")}?</h3>
          <p style="font-size:15px;font-weight:800;color:#fef3c7;margin:6px 0;">«${esc(st.prompt || "")}»</p>
          <p class="small">${st.timedOut ? "⏰ Se le acabó el tiempo (si no cuela bebe 3 🍺)" : "Si no cuela bebe 2 🍺"}</p>
          <div class="yn-m-row">
            <button type="button" id="btn-5s-pass" class="yn-m-btn no" ${mv === "pass" ? 'style="box-shadow:0 0 18px #34d399;"' : ""}>✅ ¡CUELA!${mv === "pass" ? " ✓" : ""}</button>
            <button type="button" id="btn-5s-fail" class="yn-m-btn yes" ${mv === "fail" ? 'style="box-shadow:0 0 18px #fde047;"' : ""}>❌ NO CUELA${mv === "fail" ? " ✓" : ""}</button>
          </div>
        </div>
      `;
      $("btn-5s-pass").onclick = () => { playMobileSound("tap"); vibrate(30); sendAction("fivesec_vote", { vote: "pass" }); };
      $("btn-5s-fail").onclick = () => { playMobileSound("tap"); vibrate(40); sendAction("fivesec_vote", { vote: "fail" }); };
      return;
    }

    if (view === "bomba_holder") {
      vibrate([80, 40, 80]);
      stage.innerHTML = `
        <div class="card buzzer-wrap">
          <h3 style="color:#fde047;">💣 ¡TIENES LA BOMBA!</h3>
          <p style="font-size:16px;font-weight:900;color:#fff;margin:4px 0 8px;">${esc(st.prompt || "")}</p>
          <p class="small">Di una respuesta en voz alta y pulsa para pasarla:</p>
          <button type="button" id="btn-m-bomba-pass" class="giant-buzzer bomba-pass-btn">💣<br/>¡PASAR!</button>
        </div>
      `;
      const btn = $("btn-m-bomba-pass");
      let fired = false;
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (fired) return;
        fired = true;
        btn.disabled = true;
        playMobileSound("tap");
        vibrate(55);
        sendAction("bomba_pass");
      }, { passive: false });
      return;
    }

    if (view === "bomba_wait") {
      stage.innerHTML = `
        <div class="card" style="text-align:center;padding:22px 14px;">
          <div style="font-size:48px;margin-bottom:6px;">💣</div>
          <h3>${esc(st.prompt || "La Bomba")}</h3>
          <p style="font-size:16px;font-weight:800;color:#fde047;margin:8px 0;">La tiene: <strong>${esc(st.holderName || "...")}</strong></p>
          ${st.isNext
            ? `<div class="da-rem-pill" style="background:rgba(220,38,38,0.35);border-color:#f87171;">⚠️ ¡PREPÁRATE! Eres el SIGUIENTE en recibir la bomba</div>`
            : (st.nextName ? `<p class="small">Siguiente: ${esc(st.nextName)}</p>` : `<p class="small">¡Atento, podría caer en tus manos!</p>`)}
        </div>
      `;
      return;
    }

    if (view === "piramide_claim") {
      const hand = st.hand || [];
      const deckApi = window.SpanishDeck;
      const lvl = st.level || 1;
      const targets = st.targets || [];
      let cardsVisible = true;

      const renderPirHand = () => {
        const box = $("pir-m-hand");
        if (!box || !deckApi) return;
        box.innerHTML = hand.map((c) => {
          const isHit = st.activeCard && Number(c.value) === Number(st.activeCard.value);
          return `<div style="display:inline-block;padding:2px;border-radius:10px;${cardsVisible && isHit ? "box-shadow:0 0 14px #34d399;border:2px solid #34d399;" : ""}">${cardsVisible ? deckApi.renderCard(c, { size: "sm" }) : deckApi.renderBack({ size: "sm" })}</div>`;
        }).join("");
      };

      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>🔺 ${st.isTower ? "Torre Pirámide" : "La Pirámide"} · Nivel ${lvl} (${lvl} 🍺)</h3>
          <p class="small">Carta en mesa: <strong style="color:#fde047;">${esc(deckApi && st.activeCard ? deckApi.cardLabel(st.activeCard) : "")}</strong></p>
          <div id="pir-m-hand" style="display:flex;justify-content:center;gap:8px;margin:8px 0;flex-wrap:wrap;"></div>
          <button type="button" id="btn-pir-peek" class="chip-btn" style="margin-bottom:8px;">🙈 Ocultar mis cartas</button>
          ${st.acted ? `
            <div class="da-rem-pill ready">✅ Decisión enviada · Esperando al resto...</div>
          ` : `
            <div class="da-rem-pill ${st.hasMatch ? "ready" : ""}" style="margin-bottom:8px;">
              ${st.hasMatch ? `✅ ¡TIENES UN ${st.activeCard ? st.activeCard.value : ""}! Puedes mandar ${lvl} 🍺` : `🎭 No tienes un ${st.activeCard ? st.activeCard.value : ""}, ¡pero puedes tirarte un farol!`}
            </div>
            <p class="small" style="margin-bottom:6px;">Elige a quién mandar <strong>${lvl} trago${lvl > 1 ? "s" : ""} 🍺</strong> (si te reta va a <strong>${lvl * 2} 🍺</strong>):</p>
            <div class="vote-grid">
              ${targets.map((t) => `
                <button type="button" class="vote-btn" data-pir-to="${esc(t.id)}" style="--pcol:${esc(t.color || "#fbbf24")}">
                  <span class="v-av">${t.avatar}</span>
                  <span>${esc(t.name)}</span>
                </button>
              `).join("")}
            </div>
            <button type="button" id="btn-pir-pass" class="m-btn secondary" style="margin-top:10px;">✋ Pasar (no mando nada)</button>
          `}
        </div>
      `;
      renderPirHand();
      const peekBtn = $("btn-pir-peek");
      if (peekBtn) {
        peekBtn.onclick = () => {
          cardsVisible = !cardsVisible;
          peekBtn.textContent = cardsVisible ? "🙈 Ocultar mis cartas" : "👁️ Ver mis cartas";
          renderPirHand();
        };
      }
      if (!st.acted) {
        let locked = false;
        stage.querySelectorAll("[data-pir-to]").forEach((b) => {
          b.onclick = () => {
            if (locked) return;
            locked = true;
            playMobileSound("tap");
            vibrate(45);
            sendAction("pir_send", { targetId: b.dataset.pirTo });
          };
        });
        const passBtn = $("btn-pir-pass");
        if (passBtn) {
          passBtn.onclick = () => {
            if (locked) return;
            locked = true;
            playMobileSound("tap");
            vibrate(25);
            sendAction("pir_pass");
          };
        }
      }
      return;
    }

    if (view === "piramide_challenge") {
      const deckApi = window.SpanishDeck;
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>🔺 ¡Te mandan tragos en La Pirámide!</h3>
          <p class="small"><strong>${st.fromAvatar} ${esc(st.fromName || "Rival")}</strong> dice tener un <strong style="color:#fde047;">${st.card ? st.card.value : "?"}</strong> (${esc(deckApi && st.card ? deckApi.cardLabel(st.card) : "")})</p>
          <div class="dr-big-num" style="margin:8px 0;">🍺 ${st.sips || 1} TRAGO${(st.sips || 1) > 1 ? "S" : ""}</div>
          <p class="small" style="color:#fde68a;margin-bottom:12px;">Si le retas y <strong>mentía</strong>, bebe él <strong>${st.doubleSips || 2} 🍺</strong>. Si <strong>decía la verdad</strong>, bebes tú <strong>${st.doubleSips || 2} 🍺</strong>.</p>
          <button type="button" id="btn-pir-chal" class="m-btn primary lg" style="background:linear-gradient(135deg,#dc2626,#991b1b);border-color:#fca5a5;">
            🚨 ¡MENTIRA! Retar por el DOBLE (${st.doubleSips || 2} 🍺)
          </button>
          <button type="button" id="btn-pir-bel" class="m-btn secondary lg" style="margin-top:10px;">
            🍺 Me lo creo (bebo ${st.sips || 1} 🍺)
          </button>
        </div>
      `;
      let locked = false;
      const sendDec = (decision) => {
        if (locked) return;
        locked = true;
        $("btn-pir-chal").disabled = true;
        $("btn-pir-bel").disabled = true;
        playMobileSound("buzz");
        vibrate(55);
        sendAction("pir_decide", { decision });
      };
      $("btn-pir-chal").onclick = () => sendDec("challenge");
      $("btn-pir-bel").onclick = () => sendDec("believe");
      return;
    }

    if (view === "piramide_truth_choice") {
      const deckApi = window.SpanishDeck;
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>✅ ¡Decías la verdad!</h3>
          <p class="small">Tu rival bebe el DOBLE. Como has enseñado esta carta, elige qué hacer:</p>
          <div style="margin:10px auto;">${deckApi && st.card ? deckApi.renderCard(st.card, { size: "md" }) : ""}</div>
          <div class="yn-m-row">
            <button type="button" id="btn-pir-draw-m" class="yn-m-btn yes" ${st.canDraw ? "" : "disabled"}>🃏 Robar otra nueva</button>
            <button type="button" id="btn-pir-keep-m" class="yn-m-btn no">✋ Quedarme esta</button>
          </div>
        </div>
      `;
      let locked = false;
      const sendTc = (choice) => {
        if (locked) return;
        locked = true;
        $("btn-pir-draw-m").disabled = true;
        $("btn-pir-keep-m").disabled = true;
        playMobileSound("tap");
        vibrate(40);
        sendAction("pir_truth_choice", { choice });
      };
      $("btn-pir-draw-m").onclick = () => sendTc("draw");
      $("btn-pir-keep-m").onclick = () => sendTc("keep");
      return;
    }

    if (view === "drink_assign") {
      const quota = Math.max(1, Number(st.quota) || 1);
      const targets = st.targets || [];
      const alloc = {};
      targets.forEach((t) => (alloc[t.id] = 0));

      const renderAssigner = () => {
        const used = Object.values(alloc).reduce((a, b) => a + b, 0);
        const rem = Math.max(0, quota - used);
        stage.innerHTML = `
          <div class="card">
            <h3>${esc(st.title || `🍺 Reparte ${quota} tragos`)}</h3>
            <p class="small">${esc(st.subtitle || "")}</p>
            <div class="da-rem-pill ${rem === 0 ? "ready" : ""}">
              ${rem === 0 ? "✅ ¡Listo para enviar en secreto!" : `🍺 Te quedan <strong>${rem}</strong> de ${quota} tragos por asignar`}
            </div>
            <div class="da-list">
              ${targets.map((t) => `
                <div class="da-row" style="border-left:4px solid ${esc(t.color || "#fbbf24")};">
                  <div class="da-who">
                    <span class="da-av">${t.avatar}</span>
                    <strong>${esc(t.name)}</strong>
                  </div>
                  <div class="da-stepper">
                    <button type="button" class="da-step-btn" data-da-m="${esc(t.id)}" ${alloc[t.id] <= 0 ? "disabled" : ""}>−</button>
                    <span class="da-val">${alloc[t.id]}</span>
                    <button type="button" class="da-step-btn plus" data-da-p="${esc(t.id)}" ${rem <= 0 ? "disabled" : ""}>+</button>
                  </div>
                </div>
              `).join("")}
            </div>
            <button type="button" id="btn-da-send" class="m-btn primary lg" style="margin-top:12px;" ${rem > 0 ? "disabled" : ""}>
              🚀 Enviar reparto secreto (${used}/${quota})
            </button>
          </div>
        `;
        stage.querySelectorAll("[data-da-m]").forEach((b) => {
          b.onclick = () => {
            const id = b.dataset.daM;
            if (alloc[id] > 0) { alloc[id]--; playMobileSound("tap"); vibrate(18); renderAssigner(); }
          };
        });
        stage.querySelectorAll("[data-da-p]").forEach((b) => {
          b.onclick = () => {
            const id = b.dataset.daP;
            const curUsed = Object.values(alloc).reduce((a, x) => a + x, 0);
            if (curUsed < quota) { alloc[id]++; playMobileSound("tap"); vibrate(22); renderAssigner(); }
          };
        });
        const sendBtn = $("btn-da-send");
        if (sendBtn && rem === 0) {
          sendBtn.onclick = () => {
            playMobileSound("tap");
            vibrate(50);
            sendBtn.disabled = true;
            sendAction("drink_assign_submit", { allocations: alloc });
          };
        }
      };
      renderAssigner();
      return;
    }

    if (view === "drink_receipt") {
      const total = Number(st.totalRound) || 0;
      const own = Number(st.own) || 0;
      const gifts = st.gifts || [];
      const anon = Boolean(st.anonymous);
      stage.innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="dr-big-num ${total === 0 ? "safe" : ""}">
            ${total > 0 ? `🍺 BEBES ${total} TRAGO${total > 1 ? "S" : ""}` : "😌 ¡0 TRAGOS! Te libraste"}
          </div>
          <div class="dr-items-list">
            ${own > 0 ? `<div class="dr-gift-item own">📌 <strong>+${own} propio${own > 1 ? "s" : ""}</strong>${st.ownReason ? ` (${esc(st.ownReason)})` : ""}</div>` : ""}
            ${gifts.map((g) => anon
              ? `<div class="dr-gift-item anon">🎭 <strong>+${g.amount} 🍺</strong> — "${esc(g.phrase)}"</div>`
              : `<div class="dr-gift-item">🎯 <strong>+${g.amount} 🍺</strong> de ${g.fromAvatar} <strong>${esc(g.fromName)}</strong></div>`
            ).join("")}
            ${total === 0 ? `<div class="dr-gift-item">✨ Nadie te mandó tragos esta ronda.</div>` : ""}
          </div>
          <p class="small" style="margin:10px 0 0;color:#fde68a;">Total acumulado en la previa: <strong>${st.totalCum || 0} 🍺</strong></p>
        </div>
      `;
      return;
    }

    if (view === "drink_confirm") {
      stage.innerHTML = `
        <div class="card" style="text-align:center; padding: 24px 16px;">
          <div style="font-size:50px;">🍻</div>
          <h3>${esc(st.title)}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <p class="small" style="opacity:0.75;margin-top:8px;">👑 El Admin pasará a la siguiente cuando toque.</p>
        </div>
      `;
    }
  }

  /** iOS Safari + Android Chrome bulletproof touch/pointer drawing canvas */
  function setupDrawCanvas(isSubmitOnly, disabled, forPhase = "GARTIC_DRAW") {
    const canvas = $("m-draw-canvas");
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Clean up any previous window mouseup handler so listeners never pile up
    if (activeDrawMouseUpHandler) {
      window.removeEventListener("mouseup", activeDrawMouseUpHandler);
      activeDrawMouseUpHandler = null;
    }

    document.querySelectorAll(".color-swatch").forEach((sw) => {
      sw.onclick = () => {
        currentDrawColor = sw.dataset.col;
        document.querySelectorAll(".color-swatch").forEach((x) => x.classList.remove("active"));
        sw.classList.add("active");
      };
    });

    const sizes = [4, 8, 14];
    let sizeIdx = 0;
    $("btn-draw-size").onclick = () => {
      sizeIdx = (sizeIdx + 1) % sizes.length;
      currentBrushSize = sizes[sizeIdx];
      $("btn-draw-size").textContent = ["•", "●", "⬤"][sizeIdx];
    };

    let drawing = false;
    let last = null;
    let lastDraftAt = 0;
    let sentFinal = false;
    const undoStack = [];
    const MAX_UNDO = 25;
    const undoBtn = $("btn-draw-undo");

    const updateUndoBtn = () => {
      if (undoBtn) undoBtn.disabled = disabled || undoStack.length === 0;
    };

    const saveUndoPoint = () => {
      try {
        undoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
        if (undoStack.length > MAX_UNDO) undoStack.shift();
        updateUndoBtn();
      } catch (_) {}
    };

    const pushDraftIfNeeded = (force = false) => {
      if (!isSubmitOnly || disabled || sentFinal) return;
      const now = Date.now();
      if (!force && now - lastDraftAt < 3000) return;
      lastDraftAt = now;
      try {
        sendAction("gartic_draft", { value: canvas.toDataURL("image/jpeg", 0.55), forPhase });
      } catch (_) {}
    };

    const submitGarticFinal = (withFeedback = true) => {
      if (!isSubmitOnly || disabled || sentFinal) return;
      sentFinal = true;
      activeGarticAutoSubmit = null;
      if (withFeedback) {
        playMobileSound("tap");
        vibrate(40);
      }
      const sendBtn = $("btn-gartic-draw-send");
      if (sendBtn) sendBtn.disabled = true;
      try {
        const dataUrl = canvas.toDataURL("image/jpeg", 0.65);
        sendAction("gartic_submit", { value: dataUrl, forPhase });
      } catch (_) {}
    };

    if (isSubmitOnly && !disabled) {
      activeGarticAutoSubmit = () => submitGarticFinal(false);
    }

    if (undoBtn) {
      undoBtn.onclick = () => {
        if (disabled || undoStack.length === 0) return;
        const prev = undoStack.pop();
        ctx.putImageData(prev, 0, 0);
        updateUndoBtn();
        playMobileSound("tap");
        vibrate(25);
        if (!isSubmitOnly) {
          try {
            sendAction("draw_stroke", { snapshot: canvas.toDataURL("image/png") });
          } catch (_) {}
        } else {
          pushDraftIfNeeded(true);
        }
      };
    }

    $("btn-draw-clear").onclick = () => {
      if (disabled) return;
      saveUndoPoint();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (!isSubmitOnly) sendAction("draw_stroke", { clear: true });
      else pushDraftIfNeeded(true);
    };

    const getPos = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)),
      };
    };

    const drawSegment = (from, to) => {
      ctx.strokeStyle = currentDrawColor;
      ctx.lineWidth = currentBrushSize * 1.3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(from.x * canvas.width, from.y * canvas.height);
      ctx.lineTo(to.x * canvas.width, to.y * canvas.height);
      ctx.stroke();

      if (!isSubmitOnly) {
        sendAction("draw_stroke", {
          x1: Number(from.x.toFixed(4)),
          y1: Number(from.y.toFixed(4)),
          x2: Number(to.x.toFixed(4)),
          y2: Number(to.y.toFixed(4)),
          color: currentDrawColor,
          size: currentBrushSize,
        });
      }
    };

    const fsBtn = $("btn-draw-fs");
    if (fsBtn) {
      fsBtn.onclick = async () => {
        playMobileSound("tap");
        const wide = document.body.classList.toggle("draw-wide-mode");
        try {
          if (wide) {
            if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
              await document.documentElement.requestFullscreen();
            }
            if (screen.orientation && screen.orientation.lock) {
              await screen.orientation.lock("landscape");
            }
          } else {
            if (screen.orientation && screen.orientation.unlock) {
              screen.orientation.unlock();
            }
            if (document.fullscreenElement && document.exitFullscreen) {
              await document.exitFullscreen();
            }
          }
        } catch (_) {}
      };
    }

    // Touch events (critical for smooth iOS Safari drawing without page scroll!)
    canvas.addEventListener("touchstart", (e) => {
      if (disabled) return;
      e.preventDefault();
      saveUndoPoint();
      const t = e.touches[0];
      drawing = true;
      last = getPos(t.clientX, t.clientY);
      drawSegment(last, { x: Math.min(1, last.x + 0.001), y: Math.min(1, last.y + 0.001) });
    }, { passive: false });

    canvas.addEventListener("touchmove", (e) => {
      if (!drawing || !last || disabled) return;
      e.preventDefault();
      const t = e.touches[0];
      const cur = getPos(t.clientX, t.clientY);
      drawSegment(last, cur);
      last = cur;
    }, { passive: false });

    canvas.addEventListener("touchend", () => { if (drawing) pushDraftIfNeeded(); drawing = false; last = null; });
    canvas.addEventListener("touchcancel", () => { if (drawing) pushDraftIfNeeded(); drawing = false; last = null; });

    // Mouse fallback for desktop testing
    canvas.addEventListener("mousedown", (e) => {
      if (disabled) return;
      saveUndoPoint();
      drawing = true;
      last = getPos(e.clientX, e.clientY);
      drawSegment(last, { x: Math.min(1, last.x + 0.001), y: Math.min(1, last.y + 0.001) });
    });
    canvas.addEventListener("mousemove", (e) => {
      if (!drawing || !last || disabled) return;
      const cur = getPos(e.clientX, e.clientY);
      drawSegment(last, cur);
      last = cur;
    });
    activeDrawMouseUpHandler = () => { if (drawing) pushDraftIfNeeded(); drawing = false; last = null; };
    window.addEventListener("mouseup", activeDrawMouseUpHandler);

    if (isSubmitOnly) {
      const sendBtn = $("btn-gartic-draw-send");
      if (sendBtn && !disabled) {
        sendBtn.onclick = () => submitGarticFinal(true);
      }
    }
  }

  // ==================== CLEAN VISUAL MOBILE EDITOR & SUGGESTIONS ====================
  function renderMobileEditorUI() {
    // Add-content game chips
    const addWrap = $("med-game-chips");
    addWrap.innerHTML = ADD_GAMES.map(
      (g) => `<button type="button" class="chip-btn ${g.id === selectedAddGame ? "active" : ""}" data-ag="${g.id}">${g.label}</button>`
    ).join("");
    addWrap.querySelectorAll(".chip-btn").forEach((b) => {
      b.onclick = () => {
        selectedAddGame = b.dataset.ag;
        renderMobileEditorUI();
      };
    });

    const meta = ADD_GAMES.find((g) => g.id === selectedAddGame) || ADD_GAMES[0];
    $("med-main-lbl").textContent = meta.prompt;
    $("med-main").placeholder = meta.placeholder;

    const ex = $("med-extra");
    if (selectedAddGame === "buzz" || selectedAddGame === "trivial") {
      ex.innerHTML = `
        <input type="text" id="med-o0" class="m-input" style="margin-top:8px" placeholder="Opción A (Correcta)" />
        <input type="text" id="med-o1" class="m-input" style="margin-top:8px" placeholder="Opción B (Falsa)" />
        <input type="text" id="med-o2" class="m-input" style="margin-top:8px" placeholder="Opción C (Falsa)" />
        <input type="text" id="med-o3" class="m-input" style="margin-top:8px" placeholder="Opción D (Falsa)" />
      `;
    } else if (selectedAddGame === "impostor") {
      ex.innerHTML = `<input type="text" id="med-hint" class="m-input" style="margin-top:8px" placeholder="Pista para el impostor (ej: Comida)" />`;
    } else if (selectedAddGame === "drink") {
      ex.innerHTML = `
        <select id="med-drink-kind" class="m-input" style="margin-top:8px">
          <option value="yo_nunca">🙋 Yo Nunca (2 columnas: Yo Sí / Yo No)</option>
          <option value="verdad_o_trago">🔥 Verdad o Trago</option>
          <option value="reto">🍻 Reto / Norma</option>
        </select>
        <input type="number" id="med-sips" class="m-input" style="margin-top:8px" value="2" min="1" max="5" placeholder="Tragos" />
      `;
    } else if (selectedAddGame === "prefieres") {
      ex.innerHTML = `<input type="text" id="med-pref-b" class="m-input" style="margin-top:8px" placeholder="Opción ROJA (¿Qué Prefieres?)" />`;
    } else {
      ex.innerHTML = "";
    }

    // Suggest game chips
    const sugWrap = $("msug-game-chips");
    sugWrap.innerHTML = SUG_GAMES.map(
      (g) => `<button type="button" class="chip-btn ${g === selectedSugGame ? "active" : ""}" data-sg="${esc(g)}">${esc(g)}</button>`
    ).join("");
    sugWrap.querySelectorAll(".chip-btn").forEach((b) => {
      b.onclick = () => {
        selectedSugGame = b.dataset.sg;
        renderMobileEditorUI();
      };
    });
  }

  function renderMobileCustomList(items) {
    const box = $("mlist-items");
    if (!box) return;
    if (!items || items.length === 0) {
      box.innerHTML = `<div class="dr-gift-item">Aún no hay preguntas personalizadas guardadas en esta TV.</div>`;
      return;
    }
    box.innerHTML = items.map((it) => {
      const st = !it.enabled ? "⭕ Desactivada" : it.playedToday ? "✅ Ya salió hoy" : "🔥 Prioritaria hoy";
      return `
        <div class="da-row" style="align-items:flex-start;flex-direction:column;gap:6px;${it.enabled ? "" : "opacity:0.55;"}">
          <div style="width:100%;">
            <div style="font-size:11.5px;font-weight:900;color:#fde047;">${esc(it.gameLabel || it.game)} · ${st}</div>
            <div style="font-size:13.5px;font-weight:800;color:#fff;margin-top:2px;">${esc(it.title)}</div>
          </div>
          <div style="display:flex;gap:6px;width:100%;">
            <button type="button" class="chip-btn ${it.enabled ? "active" : ""}" data-ml-tog-g="${esc(it.game)}" data-ml-tog-id="${esc(it.id)}" style="flex:1;">${it.enabled ? "✅ Activa" : "⭕ Deshabilitada"}</button>
            <button type="button" class="chip-btn" data-ml-del-g="${esc(it.game)}" data-ml-del-id="${esc(it.id)}" style="border-color:#f87171;color:#fca5a5;">🗑️</button>
          </div>
        </div>
      `;
    }).join("");
    box.querySelectorAll("[data-ml-tog-id]").forEach((b) => {
      b.onclick = () => {
        playMobileSound("tap");
        wsSend({ type: "mobile_toggle_custom", game: b.dataset.mlTogG, id: b.dataset.mlTogId });
      };
    });
    box.querySelectorAll("[data-ml-del-id]").forEach((b) => {
      b.onclick = () => {
        playMobileSound("tap");
        wsSend({ type: "mobile_delete_custom", game: b.dataset.mlDelG, id: b.dataset.mlDelId });
      };
    });
  }

  function bindStaticEvents() {
    const btnToggleCust = $("btn-char-custom-toggle");
    if (btnToggleCust) {
      btnToggleCust.onclick = () => {
        const panel = $("char-customizer-panel");
        const hidden = panel.classList.toggle("hidden");
        btnToggleCust.classList.toggle("active", !hidden);
        playMobileSound("tap");
      };
    }
    const btnRand = $("btn-char-random");
    if (btnRand && window.PartyCharacters) {
      btnRand.onclick = () => {
        const opts = window.PartyCharacters.CUSTOM_OPTS;
        selectedCharId = CHAR_IDS[Math.floor(Math.random() * CHAR_IDS.length)];
        selectedCharConfig = {
          skin: opts.skins[Math.floor(Math.random() * opts.skins.length)].id,
          shirt: opts.shirts[Math.floor(Math.random() * opts.shirts.length)].id,
          bg: opts.bgs[Math.floor(Math.random() * opts.bgs.length)].id,
          acc: opts.accessories[Math.floor(Math.random() * opts.accessories.length)].id,
        };
        localStorage.setItem("partydea_last_char", selectedCharId);
        localStorage.setItem("partydea_last_char_cfg", JSON.stringify(selectedCharConfig));
        playMobileSound("tap");
        vibrate(35);
        renderAvatars();
      };
    }

    $("btn-join").onclick = () => {
      const name = $("input-name").value.trim() || "Jugador";
      localStorage.setItem("partydea_last_name", name);
      localStorage.setItem("partydea_last_char", selectedCharId);
      localStorage.setItem("partydea_last_char_cfg", JSON.stringify(selectedCharConfig));
      playMobileSound("tap");
      vibrate(35);
      wsSend({
        type: "join_new",
        name,
        charId: selectedCharId,
        charConfig: selectedCharConfig,
        avatar: selectedCharId,
        token: playerToken || "tok_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      });
    };

    const savedName = localStorage.getItem("partydea_last_name");
    if (savedName) $("input-name").value = savedName;

    $("btn-open-meditor").onclick = () => {
      $("m-editor-modal").classList.remove("hidden");
      renderMobileEditorUI();
      wsSend({ type: "mobile_get_custom" });
    };
    $("btn-close-meditor").onclick = () => $("m-editor-modal").classList.add("hidden");

    const switchMTab = (which) => {
      ["add", "list", "sug"].forEach((k) => {
        const tb = $(`mtab-${k}`);
        const pn = $(`mpane-${k}`);
        if (tb) tb.classList.toggle("active", k === which);
        if (pn) pn.classList.toggle("hidden", k !== which);
      });
      if (which === "list") wsSend({ type: "mobile_get_custom" });
    };
    $("mtab-add").onclick = () => switchMTab("add");
    if ($("mtab-list")) $("mtab-list").onclick = () => switchMTab("list");
    $("mtab-sug").onclick = () => switchMTab("sug");
    if ($("btn-mlist-reset-today")) {
      $("btn-mlist-reset-today").onclick = () => {
        playMobileSound("tap");
        wsSend({ type: "mobile_reset_custom_today" });
      };
    }

    $("btn-med-send").onclick = () => {
      const game = selectedAddGame;
      const main = $("med-main").value.trim();
      if (!main) return;
      let item = null;
      if (game === "buzz" || game === "trivial") {
        const opts = [0, 1, 2, 3].map((i) => ($("med-o" + i)?.value || "").trim() || `Opción ${i + 1}`);
        item = { q: main, options: opts, answer: 0, cat: "Desde Móvil", trivCat: "cultura" };
      } else if (game === "impostor") {
        item = { word: main, hint: ($("med-hint")?.value || "").trim() || "Personalizada", cat: "Desde Móvil" };
      } else if (game === "most_likely") {
        item = { text: main, spicy: false };
      } else if (game === "pinturillo") {
        item = { word: main, diff: "Personalizada" };
      } else if (game === "mente_vacuna") {
        item = { q: main, cat: "🐄 Desde Móvil", samples: [] };
      } else if (game === "codigo_secreto") {
        item = { word: main.toUpperCase().split(/\s+/)[0] };
      } else if (game === "drink") {
        const dKind = $("med-drink-kind")?.value || "yo_nunca";
        item = { kind: dKind, text: main, sips: Number($("med-sips")?.value) || 2, level: 1 };
      } else if (game === "prefieres") {
        item = { a: main, b: ($("med-pref-b")?.value || "").trim() || "La otra opción" };
      } else if (game === "duelos" || game === "five_sec" || game === "bomba") {
        item = { text: main };
      }
      wsSend({ type: "mobile_add_content", game, item });
      playMobileSound("tap");
      vibrate(30);
    };

    $("btn-msug-send").onclick = () => {
      const text = $("msug-text").value.trim();
      if (!text) return;
      wsSend({
        type: "mobile_suggest",
        game: selectedSugGame,
        author: player ? player.name : $("input-name").value.trim() || "Móvil",
        text,
      });
      playMobileSound("tap");
      vibrate(30);
    };
  }

  window.addEventListener("DOMContentLoaded", () => {
    renderAvatars();
    bindStaticEvents();
    connectWS();
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !joined && ws && ws.readyState === WebSocket.OPEN) {
      wsSend({ type: "request_slots" });
    }
  });

  window.addEventListener("pagehide", () => {
    try {
      if (ws && ws.readyState === WebSocket.OPEN) ws.close(1000, "pagehide");
    } catch (_) {}
  });
})();
