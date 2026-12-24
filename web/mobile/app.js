/**
 * Partydea Ultra-Low-Latency Mobile Controller
 * - Direct LAN WebSocket with instant pointerdown events (0ms click delay)
 * - Automatic token reconnect + Manual disconnected slot recovery UI
 * - Real-time stroke streaming canvas for Pinturillo & Gartic
 * - Mobile content creator & suggestions sender
 */
(function () {
  const AVATARS = ["🦊", "🐼", "🐸", "🦁", "🐙", "🦄", "🤖", "👽", "🐯", "🐧", "🐲", "🦖"];
  const DRAW_COLORS = ["#111827", "#ef4444", "#f97316", "#eab308", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#ffffff"];

  let ws = null;
  let joined = false;
  let player = null;
  let selectedAvatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
  let playerToken = localStorage.getItem("partydea_player_token") || "";
  let pingTimer = null;
  let currentDrawColor = "#111827";
  let currentBrushSize = 5;

  const $ = (id) => document.getElementById(id);

  function vibrate(ms = 35) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (_) {}
  }

  async function requestWakeLock() {
    try {
      if ("wakeLock" in navigator) {
        await navigator.wakeLock.request("screen");
      }
    } catch (_) {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAvatars() {
    const grid = $("avatar-picker");
    grid.innerHTML = AVATARS.map(
      (av) => `<button type="button" class="av-opt ${av === selectedAvatar ? "selected" : ""}" data-av="${av}">${av}</button>`
    ).join("");
    grid.querySelectorAll(".av-opt").forEach((btn) => {
      btn.onclick = () => {
        selectedAvatar = btn.dataset.av;
        renderAvatars();
      };
    });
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
        const msg = JSON.parse(ev.data);
        handleMessage(msg);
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
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(obj));
    }
  }

  function startPingLoop() {
    stopPingLoop();
    pingTimer = setInterval(() => {
      wsSend({ type: "ping", t: performance.now() });
    }, 3500);
  }

  function stopPingLoop() {
    if (pingTimer) {
      clearInterval(pingTimer);
      pingTimer = null;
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
        avatar: msg.avatar,
        color: msg.color,
        score: msg.score || 0,
      };
      if (msg.token) {
        playerToken = msg.token;
        localStorage.setItem("partydea_player_token", playerToken);
      }
      $("view-join").classList.add("hidden");
      $("view-controller").classList.remove("hidden");
      $("pb-avatar").textContent = player.avatar;
      $("pb-name").textContent = player.name;
      $("pb-status").textContent = msg.reclaimed ? "🔄 ¡Puesto recuperado!" : "Conectado a la TV";
      $("pb-score").textContent = `${player.score} pts`;
      vibrate(50);
      return;
    }

    if (msg.type === "kicked") {
      joined = false;
      player = null;
      playerToken = "";
      localStorage.removeItem("partydea_player_token");
      $("view-controller").classList.add("hidden");
      $("view-join").classList.remove("hidden");
      return;
    }

    if (msg.type === "game_state") {
      if (typeof msg.score === "number") {
        $("pb-score").textContent = `${msg.score} pts`;
      }
      if (joined) renderGameState(msg);
      return;
    }

    if (msg.type === "content_ack") {
      $("med-msg").textContent = msg.ok ? "✅ ¡Enviado a la TV!" : "❌ Error al enviar";
      $("med-main").value = "";
      setTimeout(() => ($("med-msg").textContent = ""), 3000);
      return;
    }

    if (msg.type === "suggest_ack") {
      $("msug-msg").textContent = msg.sentRemote
        ? "✅ ¡Sugerencia enviada y guardada!"
        : "✅ ¡Guardada en la TV! También puedes abrirla en GitHub:";
      $("msug-text").value = "";
      if (msg.githubIssueUrl) {
        const a = $("btn-msug-gh");
        a.href = msg.githubIssueUrl;
        a.classList.remove("hidden");
      }
    }
  }

  function renderReclaimSlots(slots) {
    if (joined) return;
    const reclaimable = slots.filter((s) => !s.connected && !s.bot);
    const box = $("reclaim-box");
    const list = $("reclaim-list");
    if (reclaimable.length === 0) {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden");
    list.innerHTML = reclaimable
      .map(
        (s) => `
      <button class="reclaim-btn" data-slot="${s.id}">
        <span>${s.avatar} Puesto #${s.slot} · ${esc(s.name)}</span>
        <span>🏆 ${s.score} pts → Volver</span>
      </button>
    `
      )
      .join("");
    list.querySelectorAll(".reclaim-btn").forEach((btn) => {
      btn.onclick = () => {
        vibrate(40);
        wsSend({
          type: "reclaim_slot",
          playerId: btn.dataset.slot,
          token: playerToken || "tok_" + Date.now(),
        });
      };
    });
  }

  function sendAction(action, extra = {}) {
    wsSend({
      type: "player_action",
      playerId: player ? player.id : null,
      action,
      ...extra,
    });
  }

  // ==================== GAME CONTROLLER VIEWS ====================
  function renderGameState(st) {
    const stage = $("controller-stage");
    const view = st.view || "lobby";

    if (view === "lobby") {
      stage.innerHTML = `
        <div class="card" style="text-align:center; padding: 30px 18px;">
          <div style="font-size:56px; margin-bottom:10px;">🎉</div>
          <h2>¡Estás dentro!</h2>
          <p class="small">Mira la Smart TV. Cuando el anfitrión elija juego y pulse Empezar, tu mando cambiará automáticamente.</p>
          <p class="small" style="color:#67e8f9;">💡 ¿Quieres añadir una broma o pregunta propia? Pulsa ✏️ arriba.</p>
        </div>
      `;
      return;
    }

    if (view === "waiting") {
      stage.innerHTML = `
        <div class="card" style="text-align:center; padding: 34px 18px;">
          <div style="font-size:48px; margin-bottom:10px;">📺</div>
          <h2>${esc(st.title || "Mira la TV")}</h2>
          <p class="small">${esc(st.subtitle || "")}</p>
        </div>
      `;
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
          vibrate(60);
          sendAction("buzz");
        };
        btn.addEventListener("pointerdown", trigger, { passive: false });
      }
      return;
    }

    if (view === "options") {
      const opts = st.options || [];
      stage.innerHTML = `
        <div class="card">
          <h3>${esc(st.title || "Elige una opción")}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <div class="opt-stack">
            ${opts
              .map(
                (o, i) => `
              <button class="opt-btn" data-idx="${i}">
                <span class="opt-tag">${"ABCD"[i] || i + 1}</span>
                <span>${esc(o)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      stage.querySelectorAll(".opt-btn").forEach((b) => {
        b.addEventListener("pointerdown", () => {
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
          vibrate(35);
          sendAction("vote", { targetId: b.dataset.pid });
        };
      });
      return;
    }

    if (view === "draw" || view === "draw_submit") {
      const isSubmit = view === "draw_submit";
      stage.innerHTML = `
        <div class="card">
          <h3>${esc(st.title)}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <div class="draw-tools">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${DRAW_COLORS.map((c) => `<button class="color-swatch ${c === currentDrawColor ? "active" : ""}" style="background:${c}" data-col="${c}"></button>`).join("")}
            </div>
            <button id="btn-draw-clear" class="icon-btn" title="Borrar">🗑️</button>
          </div>
          <canvas id="m-draw-canvas" width="640" height="360"></canvas>
          ${isSubmit ? `<button id="btn-gartic-draw-send" class="m-btn primary" ${st.disabled ? "disabled" : ""}>📤 Enviar dibujo</button>` : ""}
        </div>
      `;
      setupDrawCanvas(isSubmit, st.disabled);
      return;
    }

    if (view === "guess_input" || view === "text_prompt" || view === "guess_image") {
      stage.innerHTML = `
        <div class="card">
          <h3>${esc(st.title)}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          ${st.image ? `<img src="${st.image}" style="width:100%;border-radius:12px;background:#fff;margin-bottom:10px;" />` : ""}
          <form id="m-text-form">
            <input type="text" id="m-guess-input" class="m-input" placeholder="${esc(st.placeholder || "Escribe tu respuesta...")}" ${st.disabled ? "disabled" : ""} autocomplete="off" />
            <button type="submit" class="m-btn primary" ${st.disabled ? "disabled" : ""}>🚀 Enviar</button>
          </form>
        </div>
      `;
      const form = $("m-text-form");
      form.onsubmit = (e) => {
        e.preventDefault();
        const val = $("m-guess-input").value.trim();
        if (!val) return;
        vibrate(30);
        if (view === "guess_input") {
          sendAction("guess", { text: val });
          $("m-guess-input").value = "";
        } else {
          sendAction("gartic_submit", { value: val });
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

    if (view === "drink_confirm") {
      stage.innerHTML = `
        <div class="card" style="text-align:center; padding: 24px 16px;">
          <div style="font-size:52px;">🍻</div>
          <h3>${esc(st.title)}</h3>
          <p class="small">${esc(st.subtitle || "")}</p>
          <button id="btn-drink-go" class="m-btn primary lg" ${st.disabled ? "disabled" : ""}>${esc(st.buttonLabel || "🍺 Beber")}</button>
        </div>
      `;
      const b = $("btn-drink-go");
      if (b && !st.disabled) {
        b.onclick = () => {
          vibrate(45);
          sendAction("drink_sip");
        };
      }
    }
  }

  function setupDrawCanvas(isSubmitOnly, disabled) {
    const canvas = $("m-draw-canvas");
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    document.querySelectorAll(".color-swatch").forEach((sw) => {
      sw.onclick = () => {
        currentDrawColor = sw.dataset.col;
        document.querySelectorAll(".color-swatch").forEach((x) => x.classList.remove("active"));
        sw.classList.add("active");
      };
    });

    $("btn-draw-clear").onclick = () => {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (!isSubmitOnly) sendAction("draw_stroke", { clear: true });
    };

    let drawing = false;
    let last = null;

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };

    canvas.addEventListener("pointerdown", (e) => {
      if (disabled) return;
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      last = getPos(e);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drawing || !last || disabled) return;
      const cur = getPos(e);
      ctx.strokeStyle = currentDrawColor;
      ctx.lineWidth = currentBrushSize * 1.3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(last.x * canvas.width, last.y * canvas.height);
      ctx.lineTo(cur.x * canvas.width, cur.y * canvas.height);
      ctx.stroke();

      if (!isSubmitOnly) {
        sendAction("draw_stroke", {
          x1: Number(last.x.toFixed(4)),
          y1: Number(last.y.toFixed(4)),
          x2: Number(cur.x.toFixed(4)),
          y2: Number(cur.y.toFixed(4)),
          color: currentDrawColor,
          size: currentBrushSize,
        });
      }
      last = cur;
    });

    const stopDraw = () => { drawing = false; last = null; };
    canvas.addEventListener("pointerup", stopDraw);
    canvas.addEventListener("pointercancel", stopDraw);

    if (isSubmitOnly) {
      const sendBtn = $("btn-gartic-draw-send");
      if (sendBtn && !disabled) {
        sendBtn.onclick = () => {
          vibrate(40);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.65);
          sendAction("gartic_submit", { value: dataUrl });
          sendBtn.disabled = true;
        };
      }
    }
  }

  // ==================== MOBILE EDITOR & SUGGESTIONS ====================
  function renderMobileEditorExtra() {
    const g = $("med-game").value;
    const ex = $("med-extra");
    if (g === "buzz") {
      ex.innerHTML = `
        <input type="text" id="med-o0" class="m-input" style="margin-top:8px" placeholder="Opción A (Correcta)" />
        <input type="text" id="med-o1" class="m-input" style="margin-top:8px" placeholder="Opción B (Falsa)" />
        <input type="text" id="med-o2" class="m-input" style="margin-top:8px" placeholder="Opción C (Falsa)" />
        <input type="text" id="med-o3" class="m-input" style="margin-top:8px" placeholder="Opción D (Falsa)" />
      `;
    } else if (g === "impostor") {
      ex.innerHTML = `<input type="text" id="med-hint" class="m-input" style="margin-top:8px" placeholder="Pista para el impostor (ej: Comida)" />`;
    } else if (g === "drink") {
      ex.innerHTML = `<input type="number" id="med-sips" class="m-input" style="margin-top:8px" value="2" min="1" max="5" placeholder="Tragos" />`;
    } else {
      ex.innerHTML = "";
    }
  }

  function bindStaticEvents() {
    $("btn-join").onclick = () => {
      const name = $("input-name").value.trim() || "Jugador";
      localStorage.setItem("partydea_last_name", name);
      vibrate(35);
      wsSend({
        type: "join_new",
        name,
        avatar: selectedAvatar,
        token: playerToken || "tok_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      });
    };

    const savedName = localStorage.getItem("partydea_last_name");
    if (savedName) $("input-name").value = savedName;

    // Mobile editor modal
    $("btn-open-meditor").onclick = () => {
      $("m-editor-modal").classList.remove("hidden");
      renderMobileEditorExtra();
    };
    $("btn-close-meditor").onclick = () => $("m-editor-modal").classList.add("hidden");
    $("med-game").onchange = renderMobileEditorExtra;

    $("mtab-add").onclick = () => {
      $("mtab-add").classList.add("active");
      $("mtab-sug").classList.remove("active");
      $("mpane-add").classList.remove("hidden");
      $("mpane-sug").classList.add("hidden");
    };
    $("mtab-sug").onclick = () => {
      $("mtab-sug").classList.add("active");
      $("mtab-add").classList.remove("active");
      $("mpane-sug").classList.remove("hidden");
      $("mpane-add").classList.add("hidden");
    };

    $("btn-med-send").onclick = () => {
      const game = $("med-game").value;
      const main = $("med-main").value.trim();
      if (!main) return;
      let item = null;
      if (game === "buzz") {
        const opts = [0, 1, 2, 3].map((i) => ($("med-o" + i)?.value || "").trim() || `Opción ${i + 1}`);
        item = { q: main, options: opts, answer: 0, cat: "Desde Móvil" };
      } else if (game === "impostor") {
        item = { word: main, hint: ($("med-hint")?.value || "").trim() || "Personalizada", cat: "Desde Móvil" };
      } else if (game === "most_likely") {
        item = { text: main, spicy: false };
      } else if (game === "pinturillo") {
        item = { word: main, diff: "Personalizada" };
      } else if (game === "drink") {
        item = { kind: "reto", text: main, sips: Number($("med-sips")?.value) || 2, level: 1 };
      }
      wsSend({ type: "mobile_add_content", game, item });
      vibrate(30);
    };

    $("btn-msug-send").onclick = () => {
      const text = $("msug-text").value.trim();
      if (!text) return;
      wsSend({
        type: "mobile_suggest",
        game: $("msug-game").value,
        author: player ? player.name : $("input-name").value.trim() || "Móvil",
        text,
      });
      vibrate(30);
    };
  }

  window.addEventListener("DOMContentLoaded", () => {
    renderAvatars();
    bindStaticEvents();
    connectWS();
  });
})();
