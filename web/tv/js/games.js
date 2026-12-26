/**
 * ¡PARTYDEA! Game Engines v1.3 — All 7 Party Modes
 * 1. buzz          - Buzz! Concurso PS2 (5 modos, transición animada entre modos, puntuación por ms, mando móvil solo colores, bots simulados)
 * 2. impostor      - El Impostor (supervivencia multi-ronda: impostores ganan si impostores vivos >= inocentes vivos, nº impostores configurable)
 * 3. most_likely   - ¿Quién es más probable?
 * 4. pueblo_duerme - Pueblo Duerme (roles y lobos configurables con descripción + fases nocturnas SECUENCIALES en pantalla)
 * 5. pinturillo    - Pinturillo en vivo & Gartic Phone
 * 6. popurri       - Popurrí (Mix rápido)
 * 7. drink         - Drink! Previas
 */
(function () {
  const GAME_CATALOG = [
    {
      id: "buzz",
      name: "Buzz! Concurso",
      icon: "⚡",
      accent: "#e6213a",
      tag: "5 Modos · TV Show",
      supportsDifficulty: true,
      minPlayers: 1,
      playersLabel: "1–24 jugadores",
      duration: "6–20 min",
      desc: "Concurso clásico estilo PS2: Dedo Más Veloz, Pulsador, Robapuntos, Pasa la Bomba y Apuesta Final.",
      configLabel: "Modo Buzz",
      configOptions: [
        { value: "mix", label: "🏆 Concurso Completo (5 rondas)" },
        { value: "fastest", label: "⚡ Dedo Más Veloz (Todos votan)" },
        { value: "classic", label: "🔴 Pulsador Clásico (Buzzer)" },
        { value: "steal", label: "🏴‍☠️ Robapuntos" },
        { value: "bomb", label: "💣 Pasa la Bomba" },
        { value: "bet", label: "🔥 Apuesta Final" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 10, label: "⚡ 10s" },
        { value: 16, label: "⏱ 16s (Normal)" },
        { value: 25, label: "🛋️ 25s" },
        { value: 40, label: "🗣️ 40s" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
    {
      id: "trivial",
      name: "Preguntados",
      icon: "🎡",
      accent: "#ec4899",
      tag: "Ruleta · Coronas · Duelos",
      supportsDifficulty: true,
      minPlayers: 1,
      playersLabel: "1–24 jugadores",
      duration: "8–20 min",
      desc: "Ruleta justa de 7 casillas, barra de 3 aciertos para Corona y Duelos de 3 preguntas para robar coronas a rivales.",
      configLabel: "Modo",
      configOptions: [
        { value: "crowns6", label: "👑 Preguntados Clásico (6 Coronas)" },
        { value: "crowns4", label: "👑 Preguntados Exprés (4 Coronas)" },
        { value: "teams6", label: "⚔️ Equipos Rojo vs Azul (6 Coronas)" },
        { value: "teams4", label: "⚔️ Equipos Exprés (4 Coronas)" },
        { value: "party12", label: "⚡ Fiesta Todos (12 rondas)" },
        { value: "party24", label: "🏆 Fiesta Largo (24 rondas)" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 12, label: "⚡ 12s" },
        { value: 20, label: "⏱ 20s (Normal)" },
        { value: 30, label: "🛋️ 30s" },
        { value: 45, label: "🗣️ 45s" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
    {
      id: "trivial_tablero",
      name: "Trivial Tablero",
      icon: "🎲",
      accent: "#3b82f6",
      tag: "Tablero Real · Quesitos",
      supportsDifficulty: true,
      minPlayers: 1,
      playersLabel: "1–24 jugadores",
      duration: "15–35 min",
      desc: "El Trivial Pursuit real con tablero circular, dado 1–6, 6 radios, casillas de volver a tirar, 6 quesitos y final en el centro.",
      configLabel: "Partida",
      configOptions: [
        { value: "classic6", label: "🧀 Clásico (6 Quesitos + Centro)" },
        { value: "express4", label: "⚡ Rápido (4 Quesitos + Centro)" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 15, label: "⚡ 15s" },
        { value: 22, label: "⏱ 22s (Normal)" },
        { value: 35, label: "🛋️ 35s" },
        { value: 60, label: "🗣️ 60s" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
    {
      id: "impostor",
      name: "El Impostor",
      icon: "🕵️",
      accent: "#8b5cf6",
      tag: "Supervivencia · Engaño",
      supportsDifficulty: true,
      supportsImpostorConfig: true,
      minPlayers: 3,
      playersLabel: "3–24 jugadores",
      duration: "5–15 min",
      desc: "Varias rondas de pistas y expulsiones. Los Impostores ganan si igualan a los supervivientes.",
      configLabel: "Impostores",
      configOptions: [
        { value: "auto", label: "🤖 Automático según jugadores" },
        { value: 1, label: "🕵️ 1 Impostor" },
        { value: 2, label: "🕵️🕵️ 2 Impostores" },
        { value: 3, label: "🕵️🕵️🕵️ 3 Impostores" },
      ],
      defaultTimeIdx: 0,
      timeOptions: [
        { value: 0, label: "∞ Sin tiempo" },
        { value: 60, label: "⏱ 60s debate" },
        { value: 90, label: "⏱ 1:30 debate" },
        { value: 120, label: "⏱ 2:00 debate" },
        { value: 180, label: "🗣️ 3:00 debate" },
      ],
    },
    {
      id: "most_likely",
      name: "¿Quién es más probable?",
      icon: "👉",
      accent: "#f59e0b",
      tag: "Risas · Votación",
      supportsDifficulty: false,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "5–10 min",
      desc: "Señala en secreto desde tu móvil a quien encaje mejor con la frase. ¡Gana quien acierte la mayoría!",
      configLabel: "Rondas",
      configOptions: [
        { value: 6, label: "6 rondas" },
        { value: 10, label: "10 rondas" },
        { value: 15, label: "15 rondas" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 15, label: "⚡ 15s" },
        { value: 22, label: "⏱ 22s (Normal)" },
        { value: 35, label: "🛋️ 35s" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
    {
      id: "pueblo_duerme",
      name: "Pueblo Duerme",
      icon: "🐺",
      accent: "#3b82f6",
      tag: "Roles · Fases Nocturnas",
      supportsDifficulty: false,
      supportsPuebloConfig: true,
      minPlayers: 3,
      playersLabel: "3–24 jugadores",
      duration: "10–20 min",
      desc: "Noche por fases en vivo: primero Lobos, luego Vidente y Médico. Roles y nº de lobos configurables.",
      configLabel: "Lobos",
      configOptions: [
        { value: 1, label: "🐺 1 Lobo" },
        { value: 2, label: "🐺🐺 2 Lobos" },
        { value: 3, label: "🐺🐺🐺 3 Lobos" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 45, label: "⚡ 45s día" },
        { value: 75, label: "⏱ 75s día (Normal)" },
        { value: 120, label: "🛋️ 2:00 día" },
        { value: 180, label: "🗣️ 3:00 día" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
    {
      id: "pinturillo",
      name: "Pinturillo / Gartic",
      icon: "🎨",
      accent: "#10b981",
      tag: "Dibujo en vivo",
      supportsDifficulty: true,
      minPlayers: 1,
      playersLabel: "1–24 jugadores",
      duration: "8–15 min",
      desc: "Dibuja en tu móvil y tus trazos salen en vivo en la TV, o juega al Teléfono Roto estilo Gartic.",
      configLabel: "Variante",
      configOptions: [
        { value: "pinturillo", label: "🎨 Pinturillo en vivo" },
        { value: "gartic", label: "📞 Gartic (Teléfono Roto)" },
      ],
      defaultTimeIdx: 2,
      timeOptions: [
        { value: 45, label: "⚡ 45s dibujo" },
        { value: 65, label: "⏱ 65s dibujo" },
        { value: 90, label: "🎨 1:30 dibujo" },
        { value: 120, label: "🛋️ 2:00 dibujo" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
    {
      id: "mente_vacuna",
      name: "Mente Vacuna",
      icon: "🐄",
      accent: "#ec4899",
      tag: "Mayoría · Vaca Rosa",
      supportsDifficulty: false,
      minPlayers: 3,
      playersLabel: "3–24 jugadores",
      duration: "6–12 min",
      desc: "¡Piensa como el rebaño! Responde lo mismo que la mayoría para puntuar y evita quedarte solo con la Vaca Rosa.",
      configLabel: "Objetivo",
      configOptions: [
        { value: 5, label: "🐄 A 5 puntos (Rápida)" },
        { value: 8, label: "🐄 A 8 puntos (Clásica)" },
        { value: 10, label: "🐄 A 10 puntos (Larga)" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 15, label: "⚡ 15s" },
        { value: 28, label: "⏱ 28s (Normal)" },
        { value: 45, label: "🛋️ 45s" },
        { value: 60, label: "🗣️ 60s" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
    {
      id: "codigo_secreto",
      name: "Código Secreto",
      icon: "🕵️‍♂️",
      accent: "#06b6d4",
      tag: "Equipos · Tablero 5×5",
      supportsDifficulty: false,
      minPlayers: 4,
      playersLabel: "4–24 jugadores",
      duration: "10–20 min",
      desc: "Tablero de 25 palabras (9 vs 8 + 1 negra 💀). Cada Jefe de Espías ve los colores en su móvil y da pistas.",
      configLabel: "Equipos",
      configOptions: [
        { value: "setup", label: "👥 Elegir equipos y jefes en móvil" },
        { value: "auto", label: "🎲 Reparto aleatorio automático" },
      ],
      defaultTimeIdx: 0,
      timeOptions: [
        { value: 0, label: "∞ Sin tiempo" },
        { value: 45, label: "⚡ 45s/turno" },
        { value: 60, label: "⏱ 60s/turno" },
        { value: 90, label: "⏱ 1:30/turno" },
        { value: 120, label: "🛋️ 2:00/turno" },
      ],
    },
    {
      id: "popurri",
      name: "Popurrí",
      icon: "🎰",
      accent: "#ec4899",
      tag: "EXTRA · Mix Total",
      supportsDifficulty: true,
      extra: true,
      minPlayers: 1,
      playersLabel: "1–24 jugadores",
      duration: "8–20 min",
      desc: "¡Fiesta total por rondas! Mezcla nivelada de los juegos (Buzz, Preguntados, Impostor, Más Probable, Pinturillo, Gartic, Mente Vacuna, Código Secreto 3×4 y Rayo).",
      configLabel: "Rondas Mix",
      defaultConfigIdx: 2,
      configOptions: [
        { value: 6, label: "6 rondas (Rápido)" },
        { value: 10, label: "10 rondas (Clásico)" },
        { value: 12, label: "12 rondas (Fiesta)" },
        { value: 16, label: "16 rondas (Maratón)" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 0.65, label: "🔥 Frenético (Muy rápido)" },
        { value: 1, label: "⚡ Normal" },
        { value: 1.45, label: "🛋️ Relajado" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
    {
      id: "drink",
      name: "Drink! Previas",
      icon: "🍻",
      accent: "#f59e0b",
      tag: "🍺 ZONA PREVIA · +18",
      supportsDifficulty: false,
      extra: true,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "Menú Previa",
      desc: "¡Entra al bar cervecero! Carrera de Caballos, Mente Vacuna (tragos) y Cartas de Previa con reparto secreto o anónimo.",
      configLabel: "Intensidad",
      configOptions: [
        { value: 1, label: "🍺 Suave" },
        { value: 2, label: "🔥 Fiesta" },
        { value: 3, label: "💀 Caos" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 12, label: "⚡ 12s" },
        { value: 20, label: "⏱ 20s (Normal)" },
        { value: 35, label: "🛋️ 35s" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
  ];

  const PREVIA_CATALOG = [
    {
      id: "drink_horses",
      name: "Carrera de Caballos",
      icon: "🐎",
      accent: "#f59e0b",
      tag: "🍺 Apuestas · 7 Etapas",
      isPrevia: true,
      supportsDifficulty: false,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "5–15 min",
      desc: "Elige caballo y apuesta 1–5 tragos. 7 etapas con 6 retrocesos sorpresa: 1º reparte ×2, 2º mitad (bebe 1 si impar), 3º nada, 4º bebe.",
      configLabel: "Carreras",
      defaultConfigIdx: 1,
      configOptions: [
        { value: 1, label: "🐎 1 carrera rápida" },
        { value: 3, label: "🏆 3 carreras" },
        { value: 5, label: "🔥 5 carreras" },
        { value: 99, label: "∞ Sin límite" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 650, label: "⚡ Rápida" },
        { value: 1050, label: "⏱ Normal" },
        { value: 1500, label: "🥁 Con suspense" },
      ],
    },
    {
      id: "drink_cow",
      name: "Mente Vacuna (Previa)",
      icon: "🐄",
      accent: "#ec4899",
      tag: "🍺 Mayoría · 3 Tragos",
      isPrevia: true,
      supportsDifficulty: false,
      minPlayers: 3,
      playersLabel: "3–24 jugadores",
      duration: "6–15 min",
      desc: "Piensa como el rebaño: acertar la mayoría reparte 3 tragos en secreto, quedar en medio 0, y la Vaca Rosa solitaria bebe 3.",
      configLabel: "Rondas",
      defaultConfigIdx: 1,
      configOptions: [
        { value: 5, label: "🐄 5 rondas" },
        { value: 8, label: "🐄 8 rondas" },
        { value: 12, label: "🐄 12 rondas" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 15, label: "⚡ 15s" },
        { value: 28, label: "⏱ 28s (Normal)" },
        { value: 45, label: "🛋️ 45s" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
    {
      id: "drink",
      name: "Cartas de Previa",
      icon: "🍻",
      accent: "#f97316",
      tag: "🍺 Clásico · +18",
      isPrevia: true,
      supportsDifficulty: false,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "Sin límite",
      desc: "Yo Nunca, Verdad o Trago, Más Probable y pulsadores de reflejos pensados para calentar la previa.",
      configLabel: "Intensidad",
      defaultConfigIdx: 1,
      configOptions: [
        { value: 1, label: "🍺 Suave" },
        { value: 2, label: "🔥 Fiesta" },
        { value: 3, label: "💀 Caos" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 12, label: "⚡ 12s" },
        { value: 20, label: "⏱ 20s (Normal)" },
        { value: 35, label: "🛋️ 35s" },
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
  ];

  const HORSE_SUITS = [
    { id: "oros",    name: "Oros",    icon: "🪙", horse: "🐎", color: "#f59e0b" },
    { id: "copas",   name: "Copas",   icon: "🍷", horse: "🐎", color: "#ef4444" },
    { id: "espadas", name: "Espadas", icon: "⚔️", horse: "🐎", color: "#3b82f6" },
    { id: "bastos",  name: "Bastos",  icon: "🪵", horse: "🐎", color: "#10b981" },
  ];

  const ANON_DRINK_PHRASES = [
    "💘 Tu admirador secreto quiere que disfrutes",
    "🥂 Alguien que quiere verte feliz te deja esto",
    "🕵️ Un amigo misterioso dice que tienes sed",
    "😈 Desde las sombras te mandan saludos líquidos",
    "🎁 Regalo anónimo con mucho cariño (y maldad)",
    "🌹 Alguien de esta sala te aprecia demasiado",
    "👀 No mires a tu izquierda... o quizá sí",
    "🤝 La traición sabe mejor bien fresquita",
    "✨ El destino (y alguien con móvil) te ha elegido",
    "🎭 Sin rencores, solo hidratación nocturna",
    "🔥 Alguien quiere verte cantar antes de medianoche",
    "🦊 Un zorro silencioso te invita a esta ronda",
    "🎯 Blanco fijado desde algún sofá cercano",
    "🍾 Patrocinado por tu fan número 1 en secreto",
    "🧙‍♂️ Un hechizo anónimo te obliga a empinar el codo",
    "💌 Posdata: no intentes adivinar quién fui",
    "🐍 Una cobra discreta deslizó esto en tu vaso",
    "🌟 Alguien piensa que vas demasiado sobrio",
    "🎪 Cortesía de tu club de fans oculto",
    "⚡ Un rayo anónimo impactó directo en tu copa",
    "🧊 Para que no se te caliente el vaso, firma: nadie",
    "👑 Tu benefactor misterioso ordena beber",
    "🎈 Sorpresa sin remitente: ¡salud!",
    "🫣 Quien te mandó esto ahora mismo está disimulando",
  ];

  const TRIVIAL_CATS = [
    { id: "deportes",        name: "Deportes",                     short: "Deportes",   icon: "⚽", color: "#f97316" },
    { id: "entretenimiento", name: "Actualidad y Entretenimiento", short: "Entret.",    icon: "🎬", color: "#ec4899" },
    { id: "historia_arte",   name: "Historia y Arte",              short: "Hist./Arte", icon: "🏛️", color: "#eab308" },
    { id: "ciencia",         name: "Ciencia",                      short: "Ciencia",    icon: "🔬", color: "#10b981" },
    { id: "geografia",       name: "Geografía",                    short: "Geografía",  icon: "🌍", color: "#3b82f6" },
    { id: "cultura",         name: "Cultura General",              short: "Cultura",    icon: "🧠", color: "#8b5cf6" },
  ];
  const PREG_WHEEL_SLOTS = [
    ...TRIVIAL_CATS,
    { id: "crown_special", name: "¡CORONA ESPECIAL!", short: "Corona", icon: "👑", color: "#fbbf24" },
  ];

  const BUZZ_ROUND_META = {
    fastest: {
      icon: "⚡",
      name: "Dedo Más Veloz",
      desc: "Todos respondéis a la vez pulsando el color en vuestro móvil. ¡Cuanto más rápido aciertes, más puntos ganas!",
    },
    classic: {
      icon: "🔴",
      name: "Pulsador Clásico",
      desc: "¡Pulsa el botón ROJO antes que nadie! Al pulsar solo tendrás 2 SEGUNDOS para responder: si fallas o tardas pierdes 150 puntos y rebota.",
    },
    steal: {
      icon: "🏴‍☠️",
      name: "Robapuntos",
      desc: "Todos votan el color correcto — el jugador más rápido en acertar elige a un rival y le ROBA 200 puntos.",
    },
    bomb: {
      icon: "💣",
      name: "Pasa la Bomba",
      desc: "¡Patata caliente! Quien tiene la bomba debe acertar el color para pasarla al siguiente antes de que explote.",
    },
    bet: {
      icon: "🔥",
      name: "Apuesta Final",
      desc: "Primero verás la categoría y apostarás tus puntos (100, 250 o 500). ¡Si aciertas los ganas, si fallas los pierdes!",
    },
  };

  const GARTIC_VOTE_OPTS = [
    { id: "none",    icon: "❌", label: "No conseguido",           pts: 0,   popPts: 0,   color: "#ef4444" },
    { id: "partial", icon: "🤏", label: "Parcialmente conseguido", pts: 100, popPts: 80,  color: "#f59e0b" },
    { id: "trans",   icon: "🎯", label: "Transmitido",             pts: 200, popPts: 160, color: "#3b82f6" },
    { id: "exact",   icon: "🏆", label: "Palabra a palabra",       pts: 300, popPts: 220, color: "#10b981" },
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
    return String(s || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  class GameRunner {
    constructor(host) {
      this.host = host;
      this.active = false;
      this.gameId = null;
      this.configValue = null;
      this.lobbyOpts = {};
      this.round = 0;
      this.maxRounds = 6;
      this.phase = "IDLE";
      this.timer = null;
      this.botTimers = [];
      this.transitionTimer = null;
      this.timeLeft = 0;
      this.state = {};
      this.stageEl = null;
    }

    getEffectiveMode() {
      if (this.gameId === "popurri") return this.state.subMode;
      if (this.gameId === "pinturillo" && this.state.variant === "gartic") return "gartic";
      if (this.gameId === "drink_cow") return "mente_vacuna";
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

    /** Resolves user-selected per-game time from Lobby (0 = ∞ Sin tiempo!) */
    resolveTime(fallbackSec, ratio = 1, minTimed = 6) {
      const ct = this.state && this.state.customTime;
      if (ct === 0) return 0;
      if (typeof ct === "number" && ct > 0) {
        if (this.gameId === "popurri") {
          return Math.max(minTimed, Math.round(fallbackSec * ct));
        }
        return Math.max(minTimed, Math.round(ct * ratio));
      }
      return this.scaledSec(fallbackSec);
    }

    clearTimers() {
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
      if (this.transitionTimer) { clearTimeout(this.transitionTimer); this.transitionTimer = null; }
      this.botTimers.forEach((id) => clearTimeout(id));
      this.botTimers = [];
      this._timerArgs = null;
    }

    isBusyForReflex() {
      // Never interrupt while a game countdown timer is actively running, or while typing/drawing/allocating drinks (even in ∞ Sin tiempo)
      if (this.timer) return true;
      return ["COW_INPUT", "DRAW_ACTIVE", "GARTIC_PROMPT", "GARTIC_DRAW", "GARTIC_GUESS", "DRINK_ASSIGN", "DRINK_LEDGER"].includes(this.phase);
    }

    pauseForReflex() {
      if (!this.active || this._pausedForReflex) return;
      this._pausedForReflex = true;
      this._pausedHorseRace = this.phase === "HORSE_RACE";
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      if (this.transitionTimer) {
        clearTimeout(this.transitionTimer);
        this.transitionTimer = null;
      }
    }

    resumeFromReflex() {
      if (!this._pausedForReflex) return;
      this._pausedForReflex = false;
      if (!this.active) return;
      if (this._pausedHorseRace && this.phase === "HORSE_RACE") {
        this._pausedHorseRace = false;
        if (window.PartyAudio) window.PartyAudio.setMusicMode("quiz_fast");
        this._scheduleNextHorseStep(700);
        return;
      }
      this._pausedHorseRace = false;
      if (this._timerArgs && this.timeLeft > 0) {
        const { onTick, onDone, quizMusic } = this._timerArgs;
        this.startTimer(this.timeLeft, onTick, onDone, quizMusic);
      }
    }

    scheduleBot(ms, fn) {
      const id = setTimeout(() => {
        if (this.active && !this._pausedForReflex) fn();
      }, ms);
      this.botTimers.push(id);
    }

    startTimer(seconds, onTick, onDone, quizMusic = false) {
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
      // Unlimited time mode (0 = ∞ Sin tiempo): never expires automatically!
      if (seconds <= 0) {
        this.timeLeft = 0;
        this._timerArgs = null;
        this.state.roundDurationSec = 60;
        if (quizMusic && window.PartyAudio) window.PartyAudio.setMusicMode("quiz");
        this.setTimerBadge("∞");
        return;
      }
      this.timeLeft = seconds;
      this._timerArgs = { onTick, onDone, quizMusic };
      this.state.roundDurationSec = seconds;
      if (quizMusic && window.PartyAudio) window.PartyAudio.setMusicMode("quiz");
      if (onTick) onTick(this.timeLeft);
      this.timer = setInterval(() => {
        this.timeLeft--;
        if (quizMusic && this.timeLeft === 5 && window.PartyAudio) window.PartyAudio.setMusicMode("quiz_fast");
        if (this.timeLeft <= 4 && this.timeLeft > 0 && window.PartyAudio) window.PartyAudio.playTick(true);
        if (onTick) onTick(this.timeLeft);
        if (this.timeLeft <= 0) {
          clearInterval(this.timer);
          this.timer = null;
          this._timerArgs = null;
          if (window.PartyAudio && quizMusic) window.PartyAudio.playTimeUp();
          if (onDone) onDone();
        }
      }, 1000);
    }

    start(gameId, configValue, lobbyOpts = {}) {
      this.stop(false);
      this.host.resetScores();
      this.active = true;
      this.gameId = gameId;
      this.configValue = configValue;
      this.lobbyOpts = lobbyOpts || {};
      const diffs = lobbyOpts.difficulties || [1, 2, 3, 4];
      this.round = 0;
      this.state = {
        diffs,
        winsAwarded: false,
        customTime: typeof lobbyOpts.timeSec === "number" ? lobbyOpts.timeSec : null,
        drinkAnonymous: Boolean(lobbyOpts.drinkAnonymous),
      };
      this.stageEl = document.getElementById("game-stage");
      if (window.PartyFX) window.PartyFX.stopShower();

      this.host.players.forEach((p) => {
        p.score = 0;
        p.sips = 0;
        p.alive = true;
        p.pinkCow = false;
      });

      const meta = [...GAME_CATALOG, ...PREVIA_CATALOG].find((g) => g.id === gameId) || GAME_CATALOG[0];
      document.getElementById("game-top-icon").textContent = meta.icon;
      document.getElementById("game-top-title").textContent = meta.name;

      if (gameId === "buzz") {
        this.state.buzzMode = configValue || "mix";
        this.state.buzzLength = lobbyOpts.buzzLength || "short";
        this.state.deck = window.PartyContent.getPool("buzz", diffs);
        this.state.lastBuzzKind = null;

        const pacePresets = {
          short:    { perMode: 2, bombMix: 1, singleRounds: 8,  bombOnly: 3, timeSec: 16 },
          medium:   { perMode: 3, bombMix: 3, singleRounds: 15, bombOnly: 5, timeSec: 20 },
          long:     { perMode: 5, bombMix: 4, singleRounds: 22, bombOnly: 6, timeSec: 24 },
          marathon: { perMode: 7, bombMix: 5, singleRounds: 30, bombOnly: 8, timeSec: 26 },
        };
        const preset = pacePresets[this.state.buzzLength] || pacePresets.short;
        this.state.buzzTimeSec = preset.timeSec;

        if (this.state.buzzMode === "mix") {
          this.state.schedule = [
            ...Array(preset.perMode).fill("fastest"),
            ...Array(preset.perMode).fill("classic"),
            ...Array(preset.perMode).fill("steal"),
            ...Array(preset.bombMix).fill("bomb"),
            ...Array(preset.perMode).fill("bet"),
          ];
          this.maxRounds = this.state.schedule.length;
        } else if (this.state.buzzMode === "bomb") {
          this.state.schedule = Array(preset.bombOnly).fill("bomb");
          this.maxRounds = preset.bombOnly;
        } else {
          this.maxRounds = preset.singleRounds;
          this.state.schedule = Array(this.maxRounds).fill(this.state.buzzMode);
        }
        this.nextBuzzRound();
      } else if (gameId === "trivial") {
        this.startTrivial(configValue || "crowns6", diffs);
      } else if (gameId === "trivial_tablero") {
        this.startTrivialBoard(configValue || "classic6", diffs);
      } else if (gameId === "impostor") {
        this.state.deck = window.PartyContent.getPool("impostor", diffs);
        this.startImpostorMatch(configValue);
      } else if (gameId === "most_likely") {
        this.maxRounds = Number(configValue) || 6;
        this.state.deck = window.PartyContent.getPool("most_likely", diffs);
        this.nextMostLikelyRound();
      } else if (gameId === "pueblo_duerme") {
        this.startPuebloDuerme(Number(configValue) || 1, lobbyOpts.puebloRoles || { medico: true, vidente: true, cazador: false, cupido: false });
      } else if (gameId === "pinturillo") {
        this.state.variant = configValue || "pinturillo";
        this.state.deck = window.PartyContent.getPool("pinturillo", diffs).filter((w) => w && w.word && !/[\s-]/.test(String(w.word).trim()));
        if (this.state.variant === "gartic") {
          this.startGarticChain();
        } else {
          this.maxRounds = Math.max(3, this.getHumanPlayers().length * 2);
          this.nextPinturilloRound();
        }
      } else if (gameId === "mente_vacuna") {
        this.startMenteVacuna(Number(configValue) || 8);
      } else if (gameId === "codigo_secreto") {
        this.startCodigoSecreto(configValue || "setup");
      } else if (gameId === "popurri") {
        this.maxRounds = Number(configValue) || 12;
        this.state.buzzDeck = window.PartyContent.getPool("buzz", diffs);
        this.state.mlDeck = window.PartyContent.getPool("most_likely", diffs);
        this.state.drawDeck = window.PartyContent.getPool("pinturillo", diffs).filter((w) => w && w.word && !/[\s-]/.test(String(w.word).trim()));
        this.state.impDeck = window.PartyContent.getPool("impostor", diffs);
        this.state.cowDeck = window.PartyContent.getPool("mente_vacuna", [1, 2, 3]);
        this.state.cnDeck = window.PartyContent.getPool("codigo_secreto", [1, 2, 3]);
        this.state.trivDecks = this._buildTrivialDecks(diffs);
        this.state.popQueue = [];
        this.state.popLastMode = null;
        this.state.popDrawIdx = 0;
        this.state.popGarticIdx = 0;
        this.state.popSpyIdx = 0;
        this.state.popTrivIdx = 0;
        this.state.popBuzzIdx = 0;
        this.state.subMode = null;
        this.nextPopurriRound();
      } else if (gameId === "drink") {
        this.state.intensity = Number(configValue) || 2;
        const pool = window.PartyContent.getPool("drink", [1, 2, 3]).filter((c) => (c.level || 1) <= this.state.intensity);
        this.state.deck = shuffle(pool.length ? pool : window.PartyContent.getPool("drink", [1, 2, 3]));
        this.maxRounds = Math.min(12, this.state.deck.length);
        this.nextDrinkRound();
      } else if (gameId === "drink_horses") {
        this.startHorseRaceGame(Number(configValue) || 3);
      } else if (gameId === "drink_cow") {
        this.startMenteVacuna(Number(configValue) || 8, true);
      }
    }

    stop(notifyMobiles = true) {
      this.clearTimers();
      this.active = false;
      this.phase = "IDLE";
      this.state = {};
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      if (notifyMobiles) this.host.broadcastMobileState({ view: "lobby" });
    }

    setRoundBadge(text) {
      const el = document.getElementById("game-top-round");
      if (el) el.textContent = text;
    }

    setTimerBadge(sec) {
      const el = document.getElementById("game-top-timer");
      const stage = this.stageEl || document.getElementById("game-stage");
      const isUrgent = typeof sec === "number" && sec <= 5 && sec > 0;
      if (el) {
        el.textContent = sec !== null && sec !== undefined ? (typeof sec === "string" ? sec : `⏱ ${sec}s`) : "";
        el.classList.toggle("urgent", isUrgent || sec === "💣 ???");
        el.classList.remove("tick-pop");
        if (isUrgent) {
          void el.offsetWidth;
          el.classList.add("tick-pop");
        }
      }
      if (stage) {
        stage.classList.toggle("stage-urgent-5s", isUrgent);
      }
    }

    // ==================== PART 2 STAGE ANIMATION HELPERS ====================
    _snapshotScores() {
      const map = {};
      this.host.getActivePlayers().forEach((p) => {
        map[p.id] = p.score || 0;
      });
      this.state.prevScores = map;
      return map;
    }

    _renderLiveDeskDock(statusMap = {}) {
      const players = this.host.getActivePlayers();
      if (!players.length) return "";
      return `
        <div class="stage-desk-dock" id="stage-desk-dock">
          ${players
            .map((p) => {
              const st = statusMap[p.id] || {};
              const cls = st.cls || "";
              const badge = st.badge || "⏳";
              const charState = st.charState || "idle";
              return `
                <div class="mini-desk ${cls}" data-desk-pid="${p.id}" style="--pcol:${p.color}">
                  <div class="mini-desk-av">${this.host.renderCharHtml ? this.host.renderCharHtml(p, "xs", charState) : p.avatar}</div>
                  <div class="mini-desk-info">
                    <div class="mini-desk-name">${escapeHtml(p.name)}</div>
                    <div class="mini-desk-pts">${p.score} pts</div>
                  </div>
                  <span class="mini-desk-badge" data-desk-badge="${p.id}">${badge}</span>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }

    _markDeskReact(playerId, badgeText = "⚡", cls = "desk-answered") {
      if (window.PartyCharacters) {
        window.PartyCharacters.triggerState(playerId, "react", 1000);
      }
      const desk = document.querySelector(`[data-desk-pid="${playerId}"]`);
      if (desk) {
        desk.classList.remove("desk-pop");
        void desk.offsetWidth;
        desk.classList.add(cls, "desk-pop");
      }
      const b = document.querySelector(`[data-desk-badge="${playerId}"]`);
      if (b) b.textContent = badgeText;
    }

    _renderRevealRankingHtml(prevScores = {}, deltas = {}, charStates = {}) {
      const players = this.host.getActivePlayers();
      // Start in PREVIOUS score order so FLIP visibly glides climbers upward!
      const initialOrder = players
        .slice()
        .sort((a, b) => (prevScores[b.id] ?? b.score) - (prevScores[a.id] ?? a.score));

      const manyCls = players.length > 8 ? "many" : "";
      return `
        <div class="flip-rank-board ${manyCls}" id="flip-rank-board">
          ${initialOrder
            .map((p, idx) => {
              const prev = prevScores[p.id] ?? p.score;
              const delta = deltas[p.id] || 0;
              const cState = charStates[p.id] || (delta > 0 ? "win" : delta < 0 ? "fail" : "idle");
              const rowCls = delta > 0 ? "rank-win" : delta < 0 ? "rank-fail" : "";
              const badgeHtml =
                delta > 0
                  ? `<span class="float-delta-badge pos">+${delta}</span>`
                  : delta < 0
                  ? `<span class="float-delta-badge neg">${delta}</span>`
                  : "";
              return `
                <div class="flip-rank-item focusable ${rowCls}" tabindex="0" data-rank-pid="${p.id}" style="--pcol:${p.color}">
                  ${badgeHtml}
                  <span class="flip-rank-pos" data-rank-pos="${p.id}">#${idx + 1}</span>
                  <div class="flip-rank-av">${this.host.renderCharHtml ? this.host.renderCharHtml(p, "xs", cState) : p.avatar}</div>
                  <div class="flip-rank-name">${escapeHtml(p.name)}</div>
                  <div class="flip-rank-score" data-score-pid="${p.id}" data-from="${prev}" data-to="${p.score}">${prev} pts</div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }

    _runRevealAnimations() {
      const board = document.getElementById("flip-rank-board");
      if (!board) return;

      // 1. Animate score numbers smoothly counting up / down!
      const scoreEls = Array.from(board.querySelectorAll("[data-score-pid]"));
      const duration = 820;
      const startTime = performance.now();
      const stepCounters = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        scoreEls.forEach((el) => {
          const from = Number(el.dataset.from || 0);
          const to = Number(el.dataset.to || 0);
          const cur = Math.round(from + (to - from) * eased);
          el.textContent = `${cur} pts`;
          if (from !== to && t < 1) el.classList.add("score-ticking");
          else el.classList.remove("score-ticking");
        });
        if (t < 1) requestAnimationFrame(stepCounters);
      };
      requestAnimationFrame(stepCounters);

      // 2. FLIP smooth sliding reorder after scores start rolling (420ms)!
      setTimeout(() => {
        const currentBoard = document.getElementById("flip-rank-board");
        if (!currentBoard) return;
        const items = Array.from(currentBoard.querySelectorAll(".flip-rank-item"));
        if (items.length < 2) return;

        const firstRects = new Map();
        items.forEach((el) => firstRects.set(el.dataset.rankPid, el.getBoundingClientRect()));

        const sorted = items.slice().sort((a, b) => {
          const pa = this.host.getPlayerById(a.dataset.rankPid);
          const pb = this.host.getPlayerById(b.dataset.rankPid);
          return (pb ? pb.score : 0) - (pa ? pa.score : 0);
        });

        sorted.forEach((el, idx) => {
          currentBoard.appendChild(el);
          const posEl = el.querySelector("[data-rank-pos]");
          if (posEl) posEl.textContent = `#${idx + 1}`;
          el.classList.toggle("rank-leader", idx === 0);
        });

        sorted.forEach((el) => {
          const oldRect = firstRects.get(el.dataset.rankPid);
          const newRect = el.getBoundingClientRect();
          if (!oldRect) return;
          const dx = oldRect.left - newRect.left;
          const dy = oldRect.top - newRect.top;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
            el.style.transition = "none";
            el.style.transform = `translate(${dx}px, ${dy}px)`;
            void el.offsetWidth;
            el.style.transition = "transform 0.62s cubic-bezier(0.22, 1, 0.36, 1)";
            el.style.transform = "translate(0, 0)";
          }
        });
      }, 420);
    }

    syncPlayer(player) {
      if (!this.active || !player || !player.clientId) return;
      const payload = this._buildMobilePayloadFor(player);
      if (payload) {
        this.host.sendToPlayer(player, {
          type: "game_state",
          stateKey: `${this.gameId || ""}|${this.state.subMode || ""}|${this.phase || ""}|${this.round || 0}|${this.state.garticVoteIdx ?? ""}`,
          phase: this.phase || "",
          score: player.score,
          wins: player.wins || 0,
          isAdmin: player.id === this.host.adminId,
          adminControls: player.id === this.host.adminId ? this.getAdminControls() : null,
          ...payload,
        });
      }
    }

    getAdminControls() {
      const actions = [];
      const stage = this.stageEl || document.getElementById("game-stage");
      const primaryBtn = stage ? stage.querySelector("button[data-autofocus='true'], .stage-actions .tv-btn.primary, .stage-actions .tv-btn.secondary") : null;

      if (this.phase === "PODIUM") {
        actions.push({ id: "play_again", label: "🔄 Jugar otra vez", primary: true });
        actions.push({ id: "exit_to_modes", label: "🎮 Elegir otro juego" });
        return { context: "Podio final", actions };
      }

      if (primaryBtn && !primaryBtn.disabled) {
        actions.push({ id: "next", label: primaryBtn.textContent.trim().slice(0, 28) || "▶ Continuar", primary: true });
      } else if (this.timer) {
        actions.push({ id: "skip", label: "⏭️ Terminar tiempo / Revelar", primary: true });
      }

      actions.push({ id: "exit_to_modes", label: "🚪 Salir" });
      return { context: document.getElementById("game-top-title")?.textContent || "Partida", actions };
    }

    handleAdminAction(action, msg = {}) {
      if (!this.active) return;
      if (action === "gartic_admin_rate" && this.phase === "GARTIC_VOTE") {
        if (msg.category) this.resolveGarticChainVote(this.state.garticVoteIdx || 0, msg.category);
        return;
      }
      if (action === "cow_adj" && this.phase === "COW_REVEAL") {
        const target = this.host.getPlayerById(msg.targetId);
        const delta = Number(msg.delta) || 0;
        if (target && delta !== 0) {
          if (this.state.drinkCowMode) {
            // In Previa Mente Vacuna, +1 promotes player to Majority (+3 tragos a repartir), -1 removes them
            if (!this.state.cowDrinkMajorityIds) this.state.cowDrinkMajorityIds = new Set();
            if (delta > 0) this.state.cowDrinkMajorityIds.add(target.id);
            else this.state.cowDrinkMajorityIds.delete(target.id);
            if (!this.state.cowAdminAdj) this.state.cowAdminAdj = {};
            this.state.cowAdminAdj[target.id] = delta > 0 ? 1 : -1;
          } else {
            target.score = Math.max(0, target.score + delta);
            if (!this.state.cowAdminAdj) this.state.cowAdminAdj = {};
            this.state.cowAdminAdj[target.id] = (this.state.cowAdminAdj[target.id] || 0) + delta;
          }
          if (window.PartyAudio) {
            if (delta > 0) window.PartyAudio.playCorrect();
            else window.PartyAudio.playTab();
          }
          if (delta > 0 && window.PartyFX) window.PartyFX.burst(20, 0.5, 0.45);
          this._renderCowReveal();
        }
        return;
      }
      if (action === "play_again") {
        this.start(this.gameId, this.configValue, this.lobbyOpts);
        return;
      }
      if (action === "next") {
        const stage = this.stageEl || document.getElementById("game-stage");
        const primaryBtn = stage ? stage.querySelector("button[data-autofocus='true'], .stage-actions .tv-btn.primary, .stage-actions .tv-btn.secondary") : null;
        if (primaryBtn && !primaryBtn.disabled) {
          primaryBtn.click();
          return;
        }
      }
      if (action === "skip") {
        // Force active timed phase to resolve cleanly
        if (this.phase === "BUZZ_ALL_VOTE") this.revealBuzzAllVote();
        else if (this.phase === "BUZZ_BET") this._launchBuzzBetQuestion();
        else if (this.phase === "BUZZ_OPEN") this.revealBuzzClassic(null, false);
        else if (this.phase === "BUZZ_BOMB") this._explodeBuzzBomb();
        else if (this.phase === "ML_VOTE") this.resolveMostLikely();
        else if (this.phase === "COW_INPUT") this.revealCowRound();
        else if (this.phase === "DRAW_ACTIVE") this.endPinturilloRound();
        else if (this.phase === "GARTIC_PROMPT") this.advanceGarticToDraw();
        else if (this.phase === "GARTIC_DRAW") this.finishGarticDrawAndAdvance();
        else if (this.phase === "GARTIC_GUESS") this.showGarticGallery(0);
        else if (this.phase === "GARTIC_VOTE") this.resolveGarticChainVote(this.state.garticVoteIdx || 0);
        else if (this.phase === "POP_TRIV_Q") this.revealPopTrivQuestion();
        else if (this.phase === "POP_CN_PLAY") this.finishPopCodenames("⏱ Tiempo agotado");
        else if (this.phase === "DRINK_ASSIGN") this.revealDrinkLedger();
        else if (this.phase === "HORSE_BET") this.launchHorseTrack();
        else if (this.phase === "DRINK_SPEED") this.resolveDrinkSpeed();
        else if (this.phase === "DRINK_VOTE") this.resolveDrinkVote();
        else if (this.phase === "CN_GUESS") this._passCodenamesTurn();
        else if (this.phase === "TRIV_QUESTION") this.revealTrivialQuestion();
        else if (this.phase === "TRIV_WHEEL") this.spinTrivialWheel();
        else if (this.phase === "TRIV_DUEL_Q") this._resolveDuelQuestion();
        else if (this.phase === "TP_ROLL") this.rollTrivialDice();
        else if (this.phase === "TP_QUESTION") this.revealTPQuestion();
      }
    }

    broadcastAllMobileStates() {
      for (const p of this.host.players) {
        if (p.connected && p.clientId) this.syncPlayer(p);
      }
      if (this.host && typeof this.host.checkPendingReflex === "function") {
        this.host.checkPendingReflex();
      }
    }

    handleAction(player, msg) {
      if (!this.active || !player) return;
      if (this.phase === "DRINK_ASSIGN") {
        this._onDrinkAssignAction(player, msg);
        return;
      }
      const effMode = this.getEffectiveMode();
      if (effMode === "buzz") this._onBuzzAction(player, msg);
      else if (effMode === "trivial") this._onTrivialAction(player, msg);
      else if (effMode === "trivial_tablero") this._onTPAction(player, msg);
      else if (effMode === "pop_triv") this._onPopTrivAction(player, msg);
      else if (effMode === "pop_cn") this._onPopCodenamesAction(player, msg);
      else if (effMode === "impostor") this._onImpostorAction(player, msg);
      else if (effMode === "most_likely") this._onMostLikelyAction(player, msg);
      else if (effMode === "pueblo_duerme") this._onPuebloAction(player, msg);
      else if (effMode === "pinturillo") this._onPinturilloAction(player, msg);
      else if (effMode === "gartic") this._onGarticAction(player, msg);
      else if (effMode === "tap_frenzy") this._onTapFrenzyAction(player, msg);
      else if (effMode === "mente_vacuna") this._onCowAction(player, msg);
      else if (effMode === "codigo_secreto") this._onCodenamesAction(player, msg);
      else if (effMode === "drink") this._onDrinkAction(player, msg);
      else if (effMode === "drink_horses") this._onHorseAction(player, msg);
    }

    _buildMobilePayloadFor(player) {
      const effMode = this.getEffectiveMode();
      const activePlayers = this.host.getActivePlayers().map((p) => ({
        id: p.id, name: p.name, avatar: p.avatar, color: p.color, score: p.score, alive: p.alive !== false,
      }));

      if (this.phase === "PODIUM") {
        return { view: "waiting", title: "¡Fin de la partida!", subtitle: "Mira la TV para ver el podio 🏆" };
      }

      // Universal Secret Drink Assignment & Reveal Views (shared by ALL Previa games!)
      if (this.phase === "DRINK_ASSIGN") {
        const ctx = this.state.drinkAssignCtx || {};
        const quota = (ctx.toAssign && ctx.toAssign[player.id]) || 0;
        const alreadySent = Boolean(ctx.submissions && ctx.submissions[player.id]);
        const ownObj = ctx.selfDrinks && ctx.selfDrinks[player.id];
        const ownCount = ownObj ? ownObj.amount || 0 : 0;
        if (quota > 0 && !alreadySent) {
          const targets = activePlayers.filter((p) => p.id !== player.id);
          return {
            view: "drink_assign",
            title: `🍺 ¡Reparte ${quota} trago${quota > 1 ? "s" : ""} en secreto!`,
            subtitle: this.state.drinkAnonymous
              ? "Modo ANÓNIMO activo 🕵️ — ¡puedes traicionar sin que sepan quién fuiste!"
              : "Reparto secreto — se revelará quién mandó cada trago cuando todos acaben.",
            quota,
            ownCount,
            targets: targets.length ? targets : activePlayers,
          };
        }
        return {
          view: "waiting",
          title: alreadySent ? "✅ ¡Reparto secreto enviado!" : "🤫 Reparto de tragos en curso...",
          subtitle: ownCount > 0
            ? `Llevas ${ownCount} trago(s) propio(s). ¡Cruza los dedos para que no te caigan más!`
            : "Esperando a que los ganadores repartan sus tragos en secreto...",
        };
      }

      if (this.phase === "DRINK_LEDGER") {
        const ledger = this.state.drinkLedger || [];
        const mine = ledger.find((e) => e.player.id === player.id);
        if (mine) {
          return {
            view: "drink_receipt",
            totalRound: mine.totalRound,
            totalCum: mine.player.sips || 0,
            own: mine.own,
            ownReason: mine.ownReason || "",
            gifts: mine.gifts,
            anonymous: Boolean(this.state.drinkAnonymous),
          };
        }
        return { view: "waiting", title: "🍻 ¡Hora de beber!", subtitle: "Mira la pantalla de la TV" };
      }

      if (effMode === "drink_horses") {
        if (this.phase === "HORSE_BET") {
          const myBet = this.state.horseBets && this.state.horseBets[player.id];
          if (myBet) {
            const h = HORSE_SUITS.find((x) => x.id === myBet.suit) || HORSE_SUITS[0];
            return {
              view: "waiting",
              title: `✅ Apuesta: ${h.icon} ${h.name} · ${myBet.amount} 🍺`,
              subtitle: "Esperando al resto de jugadores para dar la salida...",
            };
          }
          return {
            view: "horse_bet",
            title: "🐎 Carrera de Caballos",
            subtitle: "Elige tu caballo y cuántos tragos apuestas (1 a 5)",
            horses: HORSE_SUITS,
          };
        }
        return { view: "waiting", title: "🐎 ¡CARRERA EN DIRECTO!", subtitle: "¡Anima a tu caballo mirando la TV!" };
      }

      if (effMode === "buzz") {
        const showQA = Boolean(window.PartyContent.settings.mobileShowQA);
        const qObj = this.state.currentQ;
        const qaExtra = showQA && qObj ? { showQA: true, question: qObj.q, options: qObj.options } : { showQA: false };

        if (this.phase === "BUZZ_INTRO") {
          const m = BUZZ_ROUND_META[this.state.buzzKind] || BUZZ_ROUND_META.fastest;
          return { view: "waiting", title: `${m.icon} ${m.name}`, subtitle: m.desc };
        }
        if (this.phase === "BUZZ_ALL_VOTE") {
          if (this.state.answers && this.state.answers[player.id] !== undefined) {
            return { view: "waiting", title: "✅ Respuesta enviada", subtitle: "Esperando al resto de jugadores..." };
          }
          return { view: "buzz_handset", handsetMode: "colors", title: this.state.buzzRoundName || "⚡ Dedo Más Veloz", ...qaExtra };
        }
        if (this.phase === "BUZZ_BET") {
          const bet = this.state.bets && this.state.bets[player.id];
          if (bet !== undefined) return { view: "waiting", title: `🔥 Apuesta fijada: ${bet} pts`, subtitle: "Prepárate para la pregunta..." };
          return {
            view: "options",
            title: `🔥 Apuesta Final · ${this.state.currentQ.cat}`,
            subtitle: "¿Cuántos puntos te juegas?",
            options: ["💰 100 pts (Seguro)", "🔥 250 pts (Valiente)", "💀 500 pts (Todo o nada)"],
          };
        }
        if (this.phase === "BUZZ_STEAL_PICK") {
          if (player.id === this.state.stealerId) {
            return {
              view: "vote_player",
              title: "🏴‍☠️ ¡ROBA 200 PUNTOS!",
              subtitle: "Elige a qué rival quitarle puntos",
              players: activePlayers.filter((p) => p.id !== player.id),
              votedId: null,
            };
          }
          const st = this.host.getPlayerById(this.state.stealerId);
          return { view: "waiting", title: `🏴‍☠️ ${st ? st.name : "Alguien"} está robando puntos`, subtitle: "¡Cruza los dedos!" };
        }
        if (this.phase === "BUZZ_BOMB") {
          if (player.id === this.state.bombHolderId) {
            return { view: "buzz_handset", handsetMode: "colors", title: "💣 ¡TIENES LA BOMBA!", urgent: true, ...qaExtra };
          }
          const holder = this.host.getPlayerById(this.state.bombHolderId);
          return { view: "waiting", title: `💣 La bomba la tiene ${holder ? holder.name : "..."}`, subtitle: "¡Prepárate por si te la pasa!" };
        }
        if (this.phase === "BUZZ_OPEN") {
          const locked = this.state.lockedOut && this.state.lockedOut.has(player.id);
          return { view: "buzz_handset", handsetMode: "buzz", title: "🔴 PULSADOR CLÁSICO", disabled: locked, ...qaExtra };
        }
        if (this.phase === "BUZZ_ANSWER") {
          if (this.state.buzzedPlayerId === player.id) {
            return { view: "buzz_handset", handsetMode: "colors", title: "🔴 ¡HAS PULSADO! ELIGE COLOR", ...qaExtra };
          }
          const winner = this.host.getPlayerById(this.state.buzzedPlayerId);
          return { view: "waiting", title: `⚡ ${winner ? winner.name : "Alguien"} pulsó primero`, subtitle: "Esperando su respuesta..." };
        }
        return { view: "waiting", title: "Buzz! Concurso", subtitle: "Mira la TV para el resultado" };
      }

      if (effMode === "trivial") {
        if (this.phase === "TRIV_TEAM_SETUP") {
          const myTeam = (this.state.pregTeams && this.state.pregTeams[player.id]) || "red";
          return { view: "preg_team_setup", myTeam };
        }

        const isTeams = Boolean(this.state.trivTeams);
        const myTeam = isTeams ? ((this.state.pregTeams && this.state.pregTeams[player.id]) || "red") : null;
        const ownerKey = isTeams ? myTeam : player.id;
        const myCrowns = (this.state.crowns && this.state.crowns[ownerKey]) || [];
        const myMeter = (this.state.crownMeter && this.state.crownMeter[ownerKey]) || 0;
        const isParty = this.state.trivParty;
        const activeTeam = this.state.activeTeam || "red";
        const activeP = this.host.getActivePlayers()[(this.state.turnIdx || 0) % Math.max(1, this.host.getActivePlayers().length)];
        const activeLabel = isTeams ? (activeTeam === "red" ? "🔴 Equipo Rojo" : "🔵 Equipo Azul") : (activeP ? activeP.name : "...");
        const isMyTurn = isParty || (isTeams ? myTeam === activeTeam : (activeP && activeP.id === player.id));

        if (this.phase === "TRIV_WHEEL") {
          if (isMyTurn && !this.state.spinning) {
            return {
              view: "trivial_spin",
              title: isTeams ? `🎡 ¡Turno de ${activeLabel}!` : "🎡 ¡Tu turno en Preguntados!",
              subtitle: isParty
                ? "Pulsa para girar la ruleta del grupo"
                : `Coronas: ${myCrowns.length}/${this.state.targetCrowns} · Barra Corona: ${myMeter}/3 ⭐`,
              crowns: myCrowns,
              targetCrowns: this.state.targetCrowns || 6,
            };
          }
          return {
            view: "waiting",
            title: this.state.spinning ? "🎡 Girando la ruleta..." : `🎡 Turno de ${activeLabel}`,
            subtitle: "Mira la TV para ver qué categoría sale",
          };
        }

        if (this.phase === "TRIV_CROWN_CHOICE") {
          if (!isMyTurn) {
            return {
              view: "waiting",
              title: `👑 ¡${activeLabel} va a por CORONA!`,
              subtitle: "Puede elegir Corona o RETAR en un duelo...",
            };
          }
          const missing = TRIVIAL_CATS.filter((c) => !myCrowns.includes(c.id));
          const stealOptions = [];
          if (isTeams) {
            const oppTeam = activeTeam === "red" ? "blue" : "red";
            const oppName = oppTeam === "red" ? "🔴 Equipo Rojo" : "🔵 Equipo Azul";
            const oppCrowns = (this.state.crowns && this.state.crowns[oppTeam]) || [];
            oppCrowns.forEach((cid) => {
              if (!myCrowns.includes(cid)) {
                const cat = TRIVIAL_CATS.find((c) => c.id === cid);
                if (cat) stealOptions.push({ targetId: oppTeam, targetName: oppName, targetAvatar: oppTeam === "red" ? "🔴" : "🔵", catId: cid, catName: cat.short, catIcon: cat.icon, catColor: cat.color });
              }
            });
          } else {
            this.host.getActivePlayers().forEach((opp) => {
              if (opp.id === player.id) return;
              const oppCrowns = (this.state.crowns && this.state.crowns[opp.id]) || [];
              oppCrowns.forEach((cid) => {
                if (!myCrowns.includes(cid)) {
                  const cat = TRIVIAL_CATS.find((c) => c.id === cid);
                  if (cat) stealOptions.push({ targetId: opp.id, targetName: opp.name, targetAvatar: opp.avatar, catId: cid, catName: cat.short, catIcon: cat.icon, catColor: cat.color });
                }
              });
            });
          }
          return {
            view: "preg_crown_choice",
            missing: missing.map((c) => ({ id: c.id, name: c.name, icon: c.icon, color: c.color })),
            steals: stealOptions,
          };
        }

        if (this.phase === "TRIV_DUEL_Q") {
          const d = this.state.duel;
          const fighterKey = isTeams ? myTeam : player.id;
          const isFighter = d && (fighterKey === d.challengerId || fighterKey === d.defenderId);
          if (!isFighter) {
            return { view: "waiting", title: "⚔️ ¡DUELO POR CORONA EN CURSO!", subtitle: "Mira la batalla en la TV" };
          }
          if (d.answers && d.answers[fighterKey] !== undefined) {
            return { view: "waiting", title: "✅ Respuesta enviada", subtitle: "Esperando al rival del duelo..." };
          }
          const cat = this.state.currentCat || TRIVIAL_CATS[0];
          return {
            view: "trivial_options",
            catName: `⚔️ DUELO (${d.qIdx}/3) · ${cat.short}`,
            catIcon: cat.icon,
            catColor: "#ef4444",
            question: this.state.currentQ ? this.state.currentQ.q : "",
            options: this.state.currentQ ? this.state.currentQ.options : [],
            crowns: myCrowns,
          };
        }

        if (this.phase === "TRIV_QUESTION") {
          const cat = this.state.currentCat || TRIVIAL_CATS[0];
          const q = this.state.currentQ;
          if (!isMyTurn) {
            return {
              view: "waiting",
              title: `${cat.icon} Responde ${activeLabel}`,
              subtitle: `${this.state.isCrownMatch ? "👑 ¡JUGANDO POR CORONA! · " : ""}${cat.name}`,
            };
          }
          const ansKey = isTeams ? activeTeam : player.id;
          if (this.state.trivAnswers && this.state.trivAnswers[ansKey] !== undefined) {
            return { view: "waiting", title: "✅ Respuesta enviada", subtitle: "Esperando resultado en TV..." };
          }
          return {
            view: "trivial_options",
            catName: (this.state.isCrownMatch ? "👑 POR CORONA · " : "") + (isTeams ? `${activeLabel} · ` : "") + cat.name,
            catIcon: cat.icon,
            catColor: cat.color,
            question: q ? q.q : "",
            options: q ? q.options : [],
            crowns: myCrowns,
          };
        }
        return { view: "waiting", title: "🎡 Preguntados", subtitle: "Mira la pantalla de la TV" };
      }

      if (effMode === "trivial_tablero") {
        const allP = this.host.getActivePlayers();
        const myWedges = (this.state.tpWedges && this.state.tpWedges[player.id]) || [];
        const activeP = allP[(this.state.tpTurnIdx || 0) % Math.max(1, allP.length)];
        const isMyTurn = activeP && activeP.id === player.id;
        const tpStandings = allP
          .map((p) => ({
            id: p.id,
            name: p.name,
            color: p.color,
            score: p.score || 0,
            wedges: (this.state.tpWedges && this.state.tpWedges[p.id]) || [],
            isTurn: Boolean(activeP && activeP.id === p.id),
          }))
          .sort((a, b) => b.wedges.length - a.wedges.length || b.score - a.score);
        const tpMeta = { tpStandings, tpTargetWedges: this.state.tpTargetWedges || 6 };

        if (this.phase === "TP_ROLL") {
          if (isMyTurn && !this.state.tpRolling) {
            return {
              view: "tp_roll",
              title: "🎲 ¡Tu turno en el Trivial!",
              subtitle: myWedges.length >= this.state.tpTargetWedges
                ? "¡Tienes todos los quesitos! Llega al ⭐ CENTRO para ganar"
                : `Tienes ${myWedges.length} / ${this.state.tpTargetWedges} quesitos`,
              wedges: myWedges,
              ...tpMeta,
            };
          }
          return {
            view: "waiting",
            title: this.state.tpRolling ? "🎲 Tirando el dado..." : `🎲 Turno de ${activeP ? activeP.name : "..."}`,
            subtitle: "Mira el tablero en la TV",
            ...tpMeta,
          };
        }

        if (this.phase === "TP_MOVE") {
          if (!isMyTurn) {
            return { view: "waiting", title: `🎲 ${activeP ? activeP.name : "..."} sacó un ${this.state.tpDice}`, subtitle: "Eligiendo casilla en el tablero...", ...tpMeta };
          }
          return {
            view: "tp_move",
            dice: this.state.tpDice,
            moves: this.state.tpValidMoves || [],
            ...tpMeta,
          };
        }

        if (this.phase === "TP_QUESTION") {
          const cat = this.state.currentCat || TRIVIAL_CATS[0];
          const q = this.state.currentQ;
          if (!isMyTurn) {
            return {
              view: "waiting",
              title: `${cat.icon} Responde ${activeP ? activeP.name : "..."}`,
              subtitle: this.state.tpIsFinal ? "⭐ ¡PREGUNTA FINAL DEL TRIVIAL!" : this.state.tpIsHQ ? `🧀 ¡JUGANDO POR QUESITO DE ${cat.short.toUpperCase()}!` : cat.name,
              ...tpMeta,
            };
          }
          return {
            view: "trivial_options",
            catName: (this.state.tpIsFinal ? "⭐ FINAL · " : this.state.tpIsHQ ? "🧀 QUESITO · " : "") + cat.name,
            catIcon: cat.icon,
            catColor: cat.color,
            question: q ? q.q : "",
            options: q ? q.options : [],
            crowns: myWedges,
          };
        }

        return { view: "waiting", title: "🎲 Trivial Tablero", subtitle: "Mira el tablero en la TV", ...tpMeta };
      }

      if (effMode === "impostor") {
        if (player.alive === false) {
          return { view: "waiting", title: "👻 Has sido expulsado", subtitle: "Guarda silencio hasta el final de la partida" };
        }
        const isImp = this.state.impostorIds && this.state.impostorIds.includes(player.id);
        if (this.phase === "IMP_ROLES") {
          return {
            view: "secret_card",
            title: "🤫 TARJETA SECRETA",
            secret: isImp ? `IMPOSTOR · Pista: ${this.state.card.hint}` : this.state.card.word,
            badge: "Mantén pulsado sin que nadie mire tu pantalla",
            danger: false,
          };
        }
        if (this.phase === "IMP_VOTE") {
          const voted = this.state.votes && this.state.votes[player.id];
          return {
            view: "vote_player",
            title: "🗳️ ¿A quién expulsáis?",
            subtitle: voted ? "Voto enviado ✅ Esperando..." : "Vota al jugador más sospechoso",
            players: activePlayers.filter((p) => p.alive && p.id !== player.id),
            votedId: voted || null,
          };
        }
        return { view: "waiting", title: "El Impostor", subtitle: "Mira la TV para ver el resultado" };
      }

      if (effMode === "most_likely") {
        if (this.phase === "ML_VOTE") {
          const voted = this.state.votes && this.state.votes[player.id];
          return { view: "vote_player", title: "¿Quién es más probable?", subtitle: voted ? "Voto enviado ✅" : this.state.prompt.text, players: activePlayers, votedId: voted || null };
        }
        return { view: "waiting", title: "Resultado en TV", subtitle: "¡Mira quién ha sido señalado!" };
      }

      if (effMode === "pueblo_duerme") {
        const role = this.state.roles && this.state.roles[player.id];
        const alive = player.alive !== false;

        // Cazador dying revenge shot!
        if (this.phase === "PD_HUNTER_SHOT") {
          if (player.id === this.state.hunterShooterId) {
            return {
              view: "vote_player",
              title: "🏹 ¡DISPARO FINAL DEL CAZADOR!",
              subtitle: "Has caído, pero puedes llevarte a un jugador contigo",
              players: activePlayers.filter((p) => p.alive && p.id !== player.id),
              votedId: null,
            };
          }
          return { view: "waiting", title: "🏹 El Cazador apunta...", subtitle: "¡Atentos a la TV!" };
        }

        if (!alive) {
          return { view: "waiting", title: "👻 Estás eliminado", subtitle: "Guarda silencio y observa al pueblo" };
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
        if (this.phase === "PD_NIGHT_CUPIDO") {
          if (role.id === "cupido") {
            const picked = this.state.lovers || [];
            return {
              view: "vote_player",
              title: `💘 Cupido — Elige enamorado ${picked.length + 1}/2`,
              subtitle: "Si uno muere, el otro también caerá de pena",
              players: activePlayers.filter((p) => p.alive && !picked.includes(p.id)),
              votedId: null,
            };
          }
          return { view: "waiting", title: "🌙 Noche · Fase Cupido", subtitle: "Cierra los ojos mientras Cupido actúa..." };
        }
        if (this.phase === "PD_NIGHT_WOLVES") {
          if (role.id === "lobo") {
            const picked = this.state.nightKill[player.id];
            return {
              view: "vote_player",
              title: "🐺 Fase Lobos — Elige víctima",
              subtitle: picked ? "Víctima marcada ✅" : "¿A quién atacáis esta noche?",
              players: activePlayers.filter((p) => p.alive && this.state.roles[p.id].id !== "lobo"),
              votedId: picked || null,
            };
          }
          return { view: "waiting", title: "🌙 Noche · Fase de los Lobos", subtitle: "Cierra los ojos... los Lobos están eligiendo víctima" };
        }
        if (this.phase === "PD_NIGHT_SEER") {
          if (role.id === "vidente") {
            if (this.state.seerResult) {
              return { view: "secret_card", title: "🔮 Visión nocturna", secret: this.state.seerResult, badge: "Recuérdalo para el debate", danger: false };
            }
            return {
              view: "vote_player",
              title: "🔮 Fase Vidente — Investiga",
              subtitle: "Descubre si un jugador es Lobo o del Pueblo",
              players: activePlayers.filter((p) => p.alive && p.id !== player.id),
              votedId: null,
            };
          }
          return { view: "waiting", title: "🌙 Noche · Fase de la Vidente", subtitle: "Cierra los ojos... la Vidente está investigando" };
        }
        if (this.phase === "PD_NIGHT_DOCTOR") {
          if (role.id === "medico") {
            return {
              view: "vote_player",
              title: "🩺 Fase Médico — Protege",
              subtitle: this.state.nightSave ? "Protección lista ✅" : "¿A quién salvas esta noche?",
              players: activePlayers.filter((p) => p.alive),
              votedId: this.state.nightSave || null,
            };
          }
          return { view: "waiting", title: "🌙 Noche · Fase del Médico", subtitle: "Cierra los ojos... el Médico está protegiendo" };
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
            return { view: "draw", title: `🎨 Dibuja: ${this.state.word.word}`, subtitle: "Dibuja con el dedo — sale en vivo en la TV" };
          }
          const guessed = this.state.guessedIds && this.state.guessedIds.includes(player.id);
          return { view: "guess_input", title: guessed ? "✅ ¡ACERTASTE!" : "🎨 ¡Adivina el dibujo!", subtitle: guessed ? "Esperando..." : `Pista: ${this.state.word.word.replace(/[^\s]/g, "_ ")}`, disabled: guessed };
        }
        return { view: "waiting", title: "Pinturillo", subtitle: "Mira la TV para el siguiente turno" };
      }

      if (effMode === "gartic") {
        if (this.phase === "GARTIC_PROMPT") {
          const done = Boolean(this.state.submissions && this.state.submissions[player.id]);
          return { view: "text_prompt", title: "📝 Escribe una frase loca", subtitle: done ? "¡Frase enviada!" : "Ej: 'Un gato cocinando paella'", disabled: done, placeholder: "Escribe tu frase..." };
        }
        if (this.phase === "GARTIC_DRAW") {
          const done = Boolean(this.state.submissions && this.state.submissions[player.id]);
          return { view: "draw_submit", title: `🎨 Dibuja: "${(this.state.assignments && this.state.assignments[player.id]) || "..."}"`, subtitle: done ? "Dibujo enviado ✅" : "Gira en horizontal si quieres dibujar más cómodo", disabled: done };
        }
        if (this.phase === "GARTIC_GUESS") {
          const done = Boolean(this.state.submissions && this.state.submissions[player.id]);
          return { view: "guess_image", title: "🤔 ¿Qué es este dibujo?", subtitle: done ? "Respuesta enviada ✅" : "Describe lo que ves", image: (this.state.assignments && this.state.assignments[player.id]) || "", disabled: done };
        }
        if (this.phase === "GARTIC_VOTE") {
          const isPop = this.gameId === "popurri";
          const eligible = this.state.garticEligibleIds || [];
          const ch = (this.state.chains || [])[this.state.garticVoteIdx || 0];
          const origText = ch && ch.steps[0] ? ch.steps[0].value : "";
          const guessText = ch && ch.steps[2] ? ch.steps[2].value : "";
          const opts = GARTIC_VOTE_OPTS.map((o) => ({
            id: o.id, icon: o.icon, label: o.label, color: o.color, pts: isPop ? o.popPts : o.pts,
          }));
          if (!eligible.includes(player.id)) {
            return { view: "waiting", title: "🎬 ¡Es tu historia!", subtitle: "Participaste en esta historia — el resto del grupo la está votando" };
          }
          const votedId = (this.state.garticVotes && this.state.garticVotes[player.id]) || null;
          return {
            view: "gartic_vote",
            title: "🗳️ Puntúa esta historia",
            subtitle: votedId ? "Voto enviado ✅ Puedes cambiarlo hasta que cierre" : "¿Cómo de bien se transmitió la frase?",
            origText,
            guessText,
            options: opts,
            votedId,
            canAdminValidate: player.id === this.host.adminId,
          };
        }
        return { view: "waiting", title: "Gartic Phone", subtitle: "¡Mira el álbum en la TV!" };
      }

      if (effMode === "pop_triv") {
        if (this.phase === "POP_TRIV_Q") {
          if (this.state.answers && this.state.answers[player.id] !== undefined) {
            return { view: "waiting", title: "✅ Respuesta enviada", subtitle: "Esperando al resto de jugadores..." };
          }
          const cat = this.state.currentCat || TRIVIAL_CATS[0];
          const q = this.state.currentQ;
          return {
            view: "trivial_options",
            catName: `🎡 Preguntados · ${cat.name}`,
            catIcon: cat.icon,
            catColor: cat.color,
            question: q ? q.q : "",
            options: q ? q.options : [],
            crowns: [],
          };
        }
        return { view: "waiting", title: "🎡 Preguntados Popurrí", subtitle: "Mira el resultado en la TV" };
      }

      if (effMode === "pop_cn") {
        if (this.phase === "POP_CN_END") {
          return { view: "waiting", title: "🕵️‍♂️ Código Secreto 3×4", subtitle: "¡Mira la revelación en la TV!" };
        }
        const team = (this.state.teams && this.state.teams[player.id]) || "red";
        const isSpy = this.state.spymasters && this.state.spymasters[team] === player.id;
        const ts = (this.state.popCnTeams && this.state.popCnTeams[team]) || { stage: "clue", clue: null, guessesLeft: 0, picks: [] };
        const picks = ts.picks || [];
        const board = (this.state.board || []).map((c, idx) => ({
          idx,
          word: c.word,
          revealed: false,
          picked: picks.includes(idx),
          color: isSpy ? c.color : "hidden",
        }));
        if (isSpy) {
          return {
            view: "codenames_spymaster",
            secretSimultaneous: true,
            cols: 4,
            team,
            teamStage: ts.stage,
            canGiveClue: this.phase === "POP_CN_PLAY" && ts.stage === "clue",
            clue: ts.clue,
            picksCount: picks.length,
            remRed: 4,
            remBlue: 4,
            board,
          };
        }
        return {
          view: "codenames_operative",
          secretSimultaneous: true,
          cols: 4,
          team,
          teamStage: ts.stage,
          canGuess: this.phase === "POP_CN_PLAY" && ts.stage === "guess",
          clue: ts.clue,
          guessesLeft: ts.guessesLeft || 0,
          picksCount: picks.length,
          remRed: 4,
          remBlue: 4,
          board,
        };
      }

      if (effMode === "tap_frenzy") {
        if (this.phase === "TAP_ACTIVE") {
          return { view: "tap_frenzy", title: "👆 ¡DEDOS DE RAYO!", subtitle: "¡Toca el botón SIN PARAR!", count: (this.state.taps && this.state.taps[player.id]) || 0 };
        }
        return { view: "waiting", title: "Dedos de Rayo", subtitle: "Mira la TV para el ganador" };
      }

      if (effMode === "mente_vacuna") {
        if (this.phase === "COW_INPUT") {
          const submitted = this.state.cowAnswers && this.state.cowAnswers[player.id];
          return {
            view: "cow_input",
            title: "🐄 Mente Vacuna",
            prompt: this.state.currentCow ? this.state.currentCow.q : "",
            hasPinkCow: this.state.pinkCowHolderId === player.id,
            submitted: submitted || null,
            targetPts: this.state.targetPts || 8,
          };
        }
        if (this.phase === "COW_REVEAL" && player.id === this.host.adminId) {
          return {
            view: "cow_admin_reveal",
            isPopurri: this.gameId === "popurri",
            adjStep: this.gameId === "popurri" ? 90 : 1,
            prompt: this.state.currentCow ? this.state.currentCow.q : "",
            targetPts: this.state.targetPts || 8,
            entries: (this.state.cowRevealCards || []).map((c) => ({
              id: c.player.id,
              name: c.player.name,
              avatar: c.player.avatar,
              raw: c.raw,
              score: c.player.score,
              delta: c.delta,
              adminAdj: (this.state.cowAdminAdj && this.state.cowAdminAdj[c.player.id]) || 0,
            })),
          };
        }
        return { view: "waiting", title: "🐄 Mente Vacuna", subtitle: "¡Mira la TV para ver qué ha votado el rebaño!" };
      }

      if (effMode === "codigo_secreto") {
        const team = this.state.teams ? this.state.teams[player.id] : null;
        const isSpy = this.state.spymasters && (this.state.spymasters.red === player.id || this.state.spymasters.blue === player.id);

        if (this.phase === "CN_SETUP") {
          return {
            view: "codenames_setup",
            myTeam: team || "red",
            isSpy: Boolean(isSpy),
            redSpyName: this.host.getPlayerById(this.state.spymasters?.red)?.name || "Auto",
            blueSpyName: this.host.getPlayerById(this.state.spymasters?.blue)?.name || "Auto",
          };
        }

        const board = (this.state.board || []).map((c, idx) => ({
          idx,
          word: c.word,
          revealed: c.revealed,
          color: isSpy || c.revealed ? c.color : "hidden",
        }));

        if (isSpy) {
          const myTurnToClue = this.phase === "CN_CLUE" && this.state.turn === team;
          return {
            view: "codenames_spymaster",
            team,
            turn: this.state.turn,
            phase: this.phase,
            canGiveClue: myTurnToClue,
            clue: this.state.clue,
            remRed: this.state.remRed,
            remBlue: this.state.remBlue,
            board,
          };
        }

        const myTurnToGuess = this.phase === "CN_GUESS" && this.state.turn === team;
        return {
          view: "codenames_operative",
          team,
          turn: this.state.turn,
          phase: this.phase,
          canGuess: myTurnToGuess,
          clue: this.state.clue,
          guessesLeft: this.state.guessesLeft,
          remRed: this.state.remRed,
          remBlue: this.state.remBlue,
          board,
        };
      }

      if (effMode === "drink") {
        const card = this.state.card;
        if (!card) return { view: "waiting", title: "Drink!", subtitle: "Preparando..." };
        if (this.phase === "DRINK_SPEED") {
          const pressed = this.state.pressOrder && this.state.pressOrder.some((x) => x.id === player.id);
          return { view: "buzzer", title: card.interactive === "speed_first" ? "⚡ ¡PULSA PRIMERO!" : "💣 ¡NO SEAS EL ÚLTIMO!", subtitle: pressed ? "¡Pulsado!" : "¡Toca ya!", disabled: pressed };
        }
        if (this.phase === "DRINK_VOTE") {
          const voted = this.state.votes && this.state.votes[player.id];
          return { view: "vote_player", title: "🍻 ¿Quién bebe?", subtitle: voted ? "Voto enviado ✅" : card.text, players: activePlayers, votedId: voted || null };
        }
        if (this.phase === "DRINK_CARD") {
          if (card.kind === "yo_nunca") {
            const drank = this.state.drankIds && this.state.drankIds.has(player.id);
            return { view: "drink_confirm", title: "🍻 Yo Nunca...", subtitle: card.text, buttonLabel: drank ? "¡Trago contado! 🍺" : `¡Yo sí! Bebo ${card.sips} trago(s)`, disabled: drank };
          }
          if (card.kind === "verdad_o_trago" && this.state.targetId === player.id) {
            return { view: "options", title: "🔥 ¡Verdad o Trago!", subtitle: card.text, options: ["✅ Confieso la verdad", `🍻 Bebo ${card.sips} tragos`] };
          }
          return { view: "drink_confirm", title: "🍻 Drink! Previas", subtitle: card.text, buttonLabel: "🍺 Sumar 1 trago", disabled: false };
        }
      }

      return { view: "waiting", title: "¡PARTYDEA!", subtitle: "Mira la pantalla de la TV" };
    }

    // ==================== 1. BUZZ! CONCURSO PS2 (TRANSICIONES + SPEED SCORING + BOTS) ====================
    _pullBuzzQuestion() {
      if (!this.state.deck || this.state.deck.length === 0) {
        this.state.deck = window.PartyContent.getPool("buzz", this.state.diffs);
      }
      const raw = this.state.deck.shift();
      window.PartyContent.markSeen("buzz", raw);

      // Randomly shuffle the 4 colored options every single time (exact 25% each for Blue/Orange/Green/Yellow!)
      const indexed = (raw.options || []).map((text, idx) => ({ text, isCorrect: idx === raw.answer }));
      let mixed = shuffle(indexed);
      let newAns = mixed.findIndex((x) => x.isCorrect);
      // Avoid 3 identical winning colors in a row
      if (this.state.prevColors && this.state.prevColors.length >= 2 &&
          this.state.prevColors[0] === newAns && this.state.prevColors[1] === newAns) {
        mixed = shuffle(indexed);
        newAns = mixed.findIndex((x) => x.isCorrect);
      }
      this.state.prevColors = [newAns, ...(this.state.prevColors || [])].slice(0, 2);

      return {
        ...raw,
        options: mixed.map((x) => x.text),
        answer: newAns >= 0 ? newAns : 0,
      };
    }

    nextBuzzRound() {
      this.clearTimers();
      const isPop = this.gameId === "popurri";
      if (!isPop) {
        this.round++;
        if (this.round > this.maxRounds) return this.showPodium();
      }

      const popBuzzKinds = this.host.getActivePlayers().length >= 2 ? ["fastest", "classic", "steal"] : ["fastest", "classic"];
      const kind = isPop
        ? popBuzzKinds[(this.state.popBuzzIdx++ || 0) % popBuzzKinds.length]
        : (this.state.schedule && this.state.schedule[this.round - 1]) || "fastest";

      const isModeChange = !isPop && kind !== this.state.lastBuzzKind;
      this.state.buzzKind = kind;
      this.state.lastBuzzKind = kind;
      const meta = BUZZ_ROUND_META[kind] || BUZZ_ROUND_META.fastest;
      this.state.buzzRoundName = `${meta.icon} ${meta.name}`;
      this.setRoundBadge(isPop ? `Popurrí ${this.round}/${this.maxRounds} · ${this.state.buzzRoundName}` : `${this.round}/${this.maxRounds} · ${this.state.buzzRoundName}`);

      const launchNow = () => {
        this.clearTimers();
        if (kind === "bomb") this.startBuzzBombRound();
        else if (kind === "bet") this.startBuzzBetRound();
        else if (kind === "fastest" || kind === "steal") this.startBuzzAllVoteRound(kind);
        else this.startBuzzClassicRound();
      };

      // Animated PS2 TV-Show Splash Transition whenever Buzz! enters a new mode!
      if (isModeChange) {
        this.phase = "BUZZ_INTRO";
        this.setTimerBadge(null);
        if (window.PartyAudio) {
          window.PartyAudio.setMusicMode("lobby");
          window.PartyAudio.playModeTransition();
        }
        if (window.PartyFX) window.PartyFX.burst(36, 0.5, 0.45);
        this.stageEl.innerHTML = `
          <div class="game-card center-stage mode-transition-card ps2-marquee-card">
            <div class="pill-badge">🎬 SIGUIENTE MODO · BUZZ! PS2</div>
            <div class="transition-emoji">${meta.icon}</div>
            <h2 class="transition-title">${escapeHtml(meta.name)}</h2>
            <div class="mode-rule-box">
              <div class="mode-rule-label">📋 ¿CÓMO SE JUEGA ESTE MODO?</div>
              <p class="mode-rule-text">${escapeHtml(meta.desc)}</p>
            </div>
            <div class="transition-bar"><div class="transition-bar-fill" style="animation-duration:5.8s;"></div></div>
            <div class="stage-actions">
              <button class="tv-btn primary sm focusable" id="btn-trans-go" data-autofocus="true">¡Entendido, empezar! ▶</button>
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        document.getElementById("btn-trans-go").onclick = launchNow;
        window.PartyDPad.setScope("#screen-game", true);
        this.transitionTimer = setTimeout(launchNow, 5800);
      } else {
        launchNow();
      }
    }

    startBuzzAllVoteRound(kind) {
      this._snapshotScores();
      this.state.currentQ = this._pullBuzzQuestion();
      this.state.answers = {};
      this.state.openedAt = performance.now();
      this.phase = "BUZZ_ALL_VOTE";

      const q = this.state.currentQ;
      const allPlayers = this.host.getActivePlayers();
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const cNames = ["AZUL", "NARANJA", "VERDE", "AMARILLO"];

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="buzz-top-pills">
            <span class="pill-badge">${escapeHtml(this.state.buzzRoundName)}</span>
            <span class="pill-badge alt">${escapeHtml(q.cat || "Cultura General")}</span>
            <span class="pill-badge alt">${window.PartyContent.getDiffLabel(q.diff || 1)}</span>
          </div>
          <h2 class="game-question q-bounce">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options
              .map((opt, idx) => `<div class="buzz-opt opt-stagger ${colors[idx]}" style="--stagger-i:${idx}"><span class="opt-letter">${cNames[idx][0]}</span>${escapeHtml(opt)}</div>`)
              .join("")}
          </div>
          <div class="buzz-banner" id="buzz-vote-progress">
            ${kind === "steal" ? "🏴‍☠️ El más rápido en acertar ROBA 200 pts · " : "⚡ ¡Todos responden a la vez! Más rápido = más puntos · "}0 / ${allPlayers.length} respuestas
          </div>
          ${this._renderLiveDeskDock()}
        </div>
      `;
      this.broadcastAllMobileStates();

      // Simulate Demo Bot answers with staggered delays so solo testing feels like a real multi-player race!
      allPlayers.filter((p) => p.bot).forEach((bot) => {
        const delay = 2200 + Math.floor(Math.random() * 5200);
        this.scheduleBot(delay, () => {
          if (this.phase === "BUZZ_ALL_VOTE") {
            const pick = Math.random() < 0.65 ? q.answer : Math.floor(Math.random() * 4);
            this._onBuzzAction(bot, { action: "option", index: pick });
          }
        });
      });

      this.startTimer(
        this.resolveTime(this.state.buzzTimeSec || 16),
        (t) => this.setTimerBadge(t),
        () => this.revealBuzzAllVote(),
        true
      );
    }

    startBuzzBetRound() {
      this.state.currentQ = this._pullBuzzQuestion();
      this.state.bets = {};
      this.state.answers = {};
      this.phase = "BUZZ_BET";

      const allPlayers = this.host.getActivePlayers();
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="pill-badge">🔥 APUESTA FINAL (TODO O NADA)</div>
          <div class="big-emoji">💰</div>
          <h2 class="stage-title">Categoría: ${escapeHtml(this.state.currentQ.cat || "Cultura General")} (${window.PartyContent.getDiffLabel(this.state.currentQ.diff || 2)})</h2>
          <p class="stage-sub">Elige en tu móvil cuántos puntos apuestas ANTES de ver la pregunta.</p>
          <div class="vote-progress-pill" id="buzz-bet-progress">0 / ${allPlayers.length} apuestas</div>
        </div>
      `;
      this.broadcastAllMobileStates();
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");

      allPlayers.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(1500 + Math.random() * 2500, () => {
          if (this.phase === "BUZZ_BET") this._onBuzzAction(bot, { action: "option", index: Math.floor(Math.random() * 3) });
        });
      });

      this.startTimer(
        this.resolveTime(12, 0.75, 8),
        (t) => this.setTimerBadge(t),
        () => this._launchBuzzBetQuestion(),
        false
      );
    }

    _launchBuzzBetQuestion() {
      this.clearTimers();
      this._snapshotScores();
      this.host.getActivePlayers().forEach((p) => {
        if (this.state.bets[p.id] === undefined) this.state.bets[p.id] = 100;
      });
      this.state.openedAt = performance.now();
      this.phase = "BUZZ_ALL_VOTE";
      const q = this.state.currentQ;
      const allPlayers = this.host.getActivePlayers();
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const cNames = ["AZUL", "NARANJA", "VERDE", "AMARILLO"];

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="buzz-top-pills">
            <span class="pill-badge">🔥 APUESTA FINAL</span>
            <span class="pill-badge alt">${escapeHtml(q.cat || "Cultura")}</span>
          </div>
          <h2 class="game-question q-bounce">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt opt-stagger ${colors[idx]}" style="--stagger-i:${idx}"><span class="opt-letter">${cNames[idx][0]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          <div class="buzz-banner" id="buzz-vote-progress">🔥 Acierta = ganas tu apuesta · Falla = la pierdes · 0 / ${allPlayers.length}</div>
          ${this._renderLiveDeskDock()}
        </div>
      `;
      this.broadcastAllMobileStates();

      allPlayers.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(2200 + Math.random() * 5000, () => {
          if (this.phase === "BUZZ_ALL_VOTE") {
            const pick = Math.random() < 0.6 ? q.answer : Math.floor(Math.random() * 4);
            this._onBuzzAction(bot, { action: "option", index: pick });
          }
        });
      });

      this.startTimer(
        this.resolveTime(this.state.buzzTimeSec || 16),
        (t) => this.setTimerBadge(t),
        () => this.revealBuzzAllVote(),
        true
      );
    }

    revealBuzzAllVote() {
      this.clearTimers();
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");

      const q = this.state.currentQ;
      const kind = this.state.buzzKind;
      const maxMs = (this.state.roundDurationSec || 16) * 1000;
      const entries = Object.entries(this.state.answers)
        .map(([pid, data]) => ({ player: this.host.getPlayerById(pid), ...data }))
        .filter((e) => e.player)
        .sort((a, b) => a.ms - b.ms);

      const correctEntries = entries.filter((e) => e.index === q.answer);

      const prevScores = this.state.prevScores || {};
      const deltas = {};
      const charStates = {};

      if (kind === "bet") {
        entries.forEach((e) => {
          const bet = this.state.bets[e.player.id] || 100;
          if (e.index === q.answer) {
            e.player.score += bet;
            e.awarded = bet;
            deltas[e.player.id] = bet;
            charStates[e.player.id] = "win";
          } else {
            const actualLoss = Math.min(e.player.score, bet);
            e.player.score = Math.max(0, e.player.score - bet);
            e.awarded = -actualLoss;
            deltas[e.player.id] = -bet;
            charStates[e.player.id] = "fail";
          }
        });
      } else {
        const isPop = this.gameId === "popurri";
        correctEntries.forEach((e, rank) => {
          const speedRatio = Math.max(0, Math.min(1, 1 - e.ms / maxMs));
          const pts = isPop
            ? Math.round(100 + speedRatio * 80 + (rank === 0 ? 20 : rank === 1 ? 10 : 0))
            : Math.round(120 + speedRatio * 190 + (rank === 0 ? 40 : rank === 1 ? 15 : 0));
          e.player.score += pts;
          e.awarded = pts;
          deltas[e.player.id] = pts;
          charStates[e.player.id] = "win";
        });
        entries.filter((e) => e.index !== q.answer).forEach((e) => {
          charStates[e.player.id] = "fail";
        });
      }

      if (correctEntries.length > 0) {
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(54, 0.5, 0.38);
      } else {
        if (window.PartyAudio) window.PartyAudio.playWrong();
        if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.36)");
      }

      if (kind === "steal" && correctEntries.length > 0 && this.host.getActivePlayers().length >= 2) {
        this._snapshotScores();
        const stealer = correctEntries[0].player;
        const stealAmt = this.gameId === "popurri" ? 100 : 200;
        this.state.stealerId = stealer.id;
        this.phase = "BUZZ_STEAL_PICK";
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="result-headline ok">🏴‍☠️ ¡${escapeHtml(stealer.name)} fue el más rápido (${(correctEntries[0].ms / 1000).toFixed(2)}s)!</div>
            <div style="margin:0.4rem auto;">${this.host.renderCharHtml ? this.host.renderCharHtml(stealer, "lg", "win") : stealer.avatar}</div>
            <h2 class="stage-title">${escapeHtml(stealer.name)} elige a quién ROBAR ${stealAmt} pts...</h2>
            <p class="stage-sub">Correcta: <strong>${escapeHtml(q.options[q.answer])}</strong></p>
            <div class="stage-actions">
              <button class="tv-btn secondary focusable" id="btn-steal-skip" data-autofocus="true">Saltar robo ▶</button>
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        if (stealer.bot) {
          const victims = this.host.getActivePlayers().filter((p) => p.id !== stealer.id).sort((a, b) => b.score - a.score);
          if (victims[0]) this.scheduleBot(2200, () => this._onBuzzAction(stealer, { action: "vote", targetId: victims[0].id }));
        }
        document.getElementById("btn-steal-skip").onclick = () => this._advanceAfterBuzz();
        window.PartyDPad.setScope("#screen-game", true);
        return;
      }

      this.phase = "BUZZ_REVEAL";
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const cNames = ["AZUL", "NARANJA", "VERDE", "AMARILLO"];

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage ${correctEntries.length === 0 ? "stage-fail-shake" : ""}">
          <div class="result-headline ${correctEntries.length ? "ok" : "bad"}">
            ${correctEntries.length ? `🎉 ${correctEntries.length} acierto(s) — ¡Más rápido = más puntos!` : "❌ ¡Nadie acertó esta pregunta!"}
          </div>
          <div class="buzz-options-grid">
            ${q.options
              .map((opt, idx) => `<div class="buzz-opt ${colors[idx]} ${idx === q.answer ? "correct" : "dim"}"><span class="opt-letter">${cNames[idx][0]}</span>${escapeHtml(opt)}</div>`)
              .join("")}
          </div>
          ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this._runRevealAnimations();
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => this._advanceAfterBuzz();
      window.PartyDPad.setScope("#screen-game", true);
    }

    startBuzzClassicRound() {
      this._snapshotScores();
      this.state.currentQ = this._pullBuzzQuestion();
      this.state.lockedOut = new Set();
      this.state.buzzedPlayerId = null;
      this.state.openedAt = performance.now();
      this.phase = "BUZZ_OPEN";
      this.renderBuzzClassicOpen();
      this.broadcastAllMobileStates();

      this.host.getActivePlayers().filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(3500 + Math.random() * 5000, () => {
          if (this.phase === "BUZZ_OPEN" && !this.state.lockedOut.has(bot.id)) {
            this._onBuzzAction(bot, { action: "buzz" });
          }
        });
      });

      this.startTimer(
        this.resolveTime(this.state.buzzTimeSec || 16),
        (t) => this.setTimerBadge(t),
        () => this.revealBuzzClassic(null, false),
        true
      );
    }

    renderBuzzClassicOpen(isRebound = false) {
      const q = this.state.currentQ;
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const cNames = ["AZUL", "NARANJA", "VERDE", "AMARILLO"];
      const statusMap = {};
      this.host.getActivePlayers().forEach((p) => {
        if (this.state.lockedOut && this.state.lockedOut.has(p.id)) {
          statusMap[p.id] = { cls: "desk-locked", badge: "❌", charState: "fail" };
        }
      });
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage ${isRebound ? "stage-fail-shake" : ""}">
          <div class="buzz-top-pills">
            <span class="pill-badge">🔴 PULSADOR CLÁSICO</span>
            <span class="pill-badge alt">${escapeHtml(q.cat || "Cultura General")}</span>
            <span class="pill-badge alt">${window.PartyContent.getDiffLabel(q.diff || 1)}</span>
          </div>
          <h2 class="game-question ${isRebound ? "" : "q-bounce"}">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt ${isRebound ? "" : "opt-stagger"} ${colors[idx]}" style="--stagger-i:${idx}"><span class="opt-letter">${cNames[idx][0]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          <div class="buzz-banner pulse-glow">🔴 ¡PULSA EL BOTÓN ROJO EN TU MÓVIL ANTES QUE NADIE!</div>
          ${this._renderLiveDeskDock(statusMap)}
        </div>
      `;
    }

    startBuzzBombRound() {
      this._snapshotScores();
      const players = this.host.getActivePlayers();
      this.state.bombOrder = shuffle(players);
      this.state.bombIdx = 0;
      this.state.bombHolderId = this.state.bombOrder[0].id;
      this.state.bombPasses = 0;
      this.state.currentQ = this._pullBuzzQuestion();
      this.phase = "BUZZ_BOMB";

      const fuseSec = this.scaledSec(16 + Math.floor(Math.random() * 14));
      if (window.PartyAudio) window.PartyAudio.setMusicMode("bomb");
      this._renderBuzzBomb();
      this.setTimerBadge("💣 ???");
      this.broadcastAllMobileStates();
      this._maybeBotBombAnswer();

      // Hidden fuse timer: NEVER reveals remaining seconds to players!
      this.startTimer(
        fuseSec,
        () => {
          this.setTimerBadge("💣 ???");
          if (window.PartyAudio) window.PartyAudio.playTick(false);
        },
        () => this._explodeBuzzBomb(),
        false
      );
    }

    _maybeBotBombAnswer() {
      const holder = this.host.getPlayerById(this.state.bombHolderId);
      if (holder && holder.bot && this.phase === "BUZZ_BOMB") {
        this.scheduleBot(2400 + Math.random() * 2000, () => {
          if (this.phase === "BUZZ_BOMB" && this.state.bombHolderId === holder.id) {
            const pick = Math.random() < 0.72 ? this.state.currentQ.answer : Math.floor(Math.random() * 4);
            this._onBuzzAction(holder, { action: "option", index: pick });
          }
        });
      }
    }

    _renderBuzzBomb(wrongShake = false) {
      const holder = this.host.getPlayerById(this.state.bombHolderId);
      const q = this.state.currentQ;
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const cNames = ["AZUL", "NARANJA", "VERDE", "AMARILLO"];
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage bomb-card ${wrongShake ? "stage-fail-shake" : ""}">
          <div class="buzz-winner-strip" style="--pcol:#ef4444">
            <div style="display:flex;align-items:center;gap:0.4rem;">
              <span class="avatar-lg">💣</span>
              ${holder && this.host.renderCharHtml ? this.host.renderCharHtml(holder, "sm", wrongShake ? "fail" : "react") : ""}
            </div>
            <div>
              <div class="buzz-who">¡LA BOMBA LA TIENE ${holder ? escapeHtml(holder.name) : "..."}!</div>
              <div class="buzz-ms">Pases seguidos: ${this.state.bombPasses} · Pulsa el color correcto para pasarla</div>
            </div>
          </div>
          <h2 class="game-question q-bounce">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt opt-stagger ${colors[idx]}" style="--stagger-i:${idx}"><span class="opt-letter">${cNames[idx][0]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
        </div>
      `;
    }

    _explodeBuzzBomb() {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "BUZZ_REVEAL";
      if (window.PartyAudio) { window.PartyAudio.setMusicMode("lobby"); window.PartyAudio.playBombExplode(); }
      if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.5)");
      const prevScores = this.state.prevScores || {};
      const deltas = {};
      const charStates = {};
      const loser = this.host.getPlayerById(this.state.bombHolderId);
      if (loser) {
        loser.score = Math.max(0, loser.score - 200);
        deltas[loser.id] = -200;
        charStates[loser.id] = "fail";
      }
      this.host.getActivePlayers().forEach((p) => {
        if (!loser || p.id !== loser.id) {
          p.score += 100;
          deltas[p.id] = 100;
          charStates[p.id] = "win";
        }
      });

      this.stageEl.innerHTML = `
        <div class="game-card center-stage bomb-card stage-fail-shake">
          <div class="result-headline bad">💥 ¡BOOOOM! Le explotó a ${loser ? escapeHtml(loser.name) : "..."} (-200 pts)</div>
          <p class="stage-sub">El resto sobreviven y ganan +100 pts (tras ${this.state.bombPasses} pases).</p>
          ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this._runRevealAnimations();
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => this._advanceAfterBuzz();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _onBuzzAction(player, msg) {
      if (this.phase === "BUZZ_BET" && msg.action === "option") {
        const amounts = [100, 250, 500];
        this.state.bets[player.id] = amounts[Number(msg.index)] || 100;
        if (window.PartyAudio) window.PartyAudio.playVote();
        this.syncPlayer(player);
        const total = this.host.getActivePlayers().length;
        const done = Object.keys(this.state.bets).length;
        const el = document.getElementById("buzz-bet-progress");
        if (el) el.textContent = `${done} / ${total} apuestas`;
        if (done >= total) this._launchBuzzBetQuestion();
        return;
      }

      if (this.phase === "BUZZ_ALL_VOTE" && msg.action === "option") {
        if (this.state.answers[player.id] !== undefined) return;
        const ms = Math.max(15, Math.round(performance.now() - this.state.openedAt));
        this.state.answers[player.id] = { index: Number(msg.index), ms };
        if (window.PartyAudio) window.PartyAudio.playVote();
        this._markDeskReact(player.id, "✅", "desk-answered");
        this.syncPlayer(player);
        const total = this.host.getActivePlayers().length;
        const done = Object.keys(this.state.answers).length;
        const el = document.getElementById("buzz-vote-progress");
        if (el) el.textContent = `⚡ ${done} / ${total} respuestas recibidas`;
        if (done >= total) {
          setTimeout(() => { if (this.phase === "BUZZ_ALL_VOTE") this.revealBuzzAllVote(); }, 320);
        }
        return;
      }

      if (this.phase === "BUZZ_STEAL_PICK" && msg.action === "vote" && player.id === this.state.stealerId) {
        const victim = this.host.getPlayerById(msg.targetId);
        if (!victim) return;
        const prevScores = this.state.prevScores || {};
        const maxSteal = this.gameId === "popurri" ? 100 : 200;
        const stolen = Math.min(maxSteal, victim.score);
        const gain = Math.max(this.gameId === "popurri" ? 70 : 100, stolen);
        victim.score -= stolen;
        player.score += gain;
        if (window.PartyAudio) window.PartyAudio.playSteal();
        if (window.PartyFX) window.PartyFX.burst(42, 0.5, 0.4);
        this.phase = "BUZZ_REVEAL";
        const deltas = { [player.id]: gain, [victim.id]: -stolen };
        const charStates = { [player.id]: "win", [victim.id]: "fail" };
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="result-headline ok">🏴‍☠️ ¡${escapeHtml(player.name)} le robó ${gain} pts a ${escapeHtml(victim.name)}!</div>
            ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
            <div class="stage-actions">
              <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
            </div>
          </div>
        `;
        this._runRevealAnimations();
        this.broadcastAllMobileStates();
        document.getElementById("btn-game-next").onclick = () => this._advanceAfterBuzz();
        window.PartyDPad.setScope("#screen-game", true);
        return;
      }

      if (this.phase === "BUZZ_BOMB" && msg.action === "option" && player.id === this.state.bombHolderId) {
        const chosen = Number(msg.index);
        if (chosen === this.state.currentQ.answer) {
          this.state.bombPasses++;
          this.state.bombIdx = (this.state.bombIdx + 1) % this.state.bombOrder.length;
          this.state.bombHolderId = this.state.bombOrder[this.state.bombIdx].id;
          this.state.currentQ = this._pullBuzzQuestion();
          if (window.PartyAudio) window.PartyAudio.playBombPass();
          if (window.PartyFX) window.PartyFX.burst(20, 0.5, 0.35);
          this._renderBuzzBomb(false);
          this.broadcastAllMobileStates();
          this._maybeBotBombAnswer();
        } else {
          if (window.PartyAudio) window.PartyAudio.playWrong();
          if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.35)");
          this.state.currentQ = this._pullBuzzQuestion();
          this._renderBuzzBomb(true);
          this.broadcastAllMobileStates();
          this._maybeBotBombAnswer();
        }
        return;
      }

      if (this.phase === "BUZZ_OPEN" && msg.action === "buzz") {
        if (this.state.lockedOut.has(player.id)) return;
        this.state.buzzedPlayerId = player.id;
        this.state.buzzReactionMs = Math.max(12, Math.round(performance.now() - this.state.openedAt));
        this.phase = "BUZZ_ANSWER";
        if (window.PartyAudio) window.PartyAudio.playBuzz();
        if (window.PartyFX) window.PartyFX.flashScreen("rgba(255, 210, 63, 0.25)");

        const q = this.state.currentQ;
        const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
        const cNames = ["AZUL", "NARANJA", "VERDE", "AMARILLO"];
        this.stageEl.innerHTML = `
          <div class="game-card buzz-stage">
            <div class="buzz-winner-strip" style="--pcol:${player.color}">
              ${this.host.renderCharHtml ? this.host.renderCharHtml(player, "sm", "react") : `<span class="avatar-lg">${player.avatar}</span>`}
              <div>
                <div class="buzz-who">🔴 ¡${escapeHtml(player.name)} PULSÓ PRIMERO!</div>
                <div class="buzz-ms">Reacción: ${(this.state.buzzReactionMs / 1000).toFixed(2)}s · ⚡ ¡SOLO 2s PARA RESPONDER (-150 pts si fallas)!</div>
              </div>
            </div>
            <h2 class="game-question">${escapeHtml(q.q)}</h2>
            <div class="buzz-options-grid">
              ${q.options.map((opt, idx) => `<div class="buzz-opt ${colors[idx]}"><span class="opt-letter">${cNames[idx][0]}</span>${escapeHtml(opt)}</div>`).join("")}
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        if (player.bot) {
          this.scheduleBot(950, () => {
            if (this.phase === "BUZZ_ANSWER" && this.state.buzzedPlayerId === player.id) {
              const pick = Math.random() < 0.65 ? q.answer : Math.floor(Math.random() * 4);
              this._onBuzzAction(player, { action: "option", index: pick });
            }
          });
        }
        // Strict 2-second answer window after buzzing!
        this.startTimer(2, (t) => this.setTimerBadge(t), () => this._handleBuzzWrong(player), true);
      } else if (this.phase === "BUZZ_ANSWER" && msg.action === "option" && player.id === this.state.buzzedPlayerId) {
        if (Number(msg.index) === this.state.currentQ.answer) {
          this.clearTimers();
          const buzzReward = this.gameId === "popurri" ? 200 : 250;
          player.score += buzzReward;
          if (window.PartyAudio) window.PartyAudio.playCorrect();
          if (window.PartyFX) window.PartyFX.burst(54, 0.5, 0.38);
          this.revealBuzzClassic(player, true);
        } else {
          this._handleBuzzWrong(player);
        }
      }
    }

    _handleBuzzWrong(player) {
      this.clearTimers();
      const buzzPenalty = this.gameId === "popurri" ? 100 : 150;
      player.score = Math.max(0, player.score - buzzPenalty);
      this.state.lockedOut.add(player.id);
      if (window.PartyAudio) window.PartyAudio.playWrong();
      if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.38)");

      const remaining = this.host.getActivePlayers().filter((p) => !this.state.lockedOut.has(p.id));
      if (remaining.length > 0) {
        this.state.buzzedPlayerId = null;
        this.state.openedAt = performance.now();
        this.phase = "BUZZ_OPEN";
        this.renderBuzzClassicOpen(true);
        const banner = this.stageEl.querySelector(".buzz-banner");
        if (banner) banner.textContent = `❌ ${player.name} falló o tardó >2s (-${buzzPenalty} pts) — ¡REBOTA! Pulsa el botón rojo`;
        this.broadcastAllMobileStates();
        remaining.filter((p) => p.bot).forEach((bot) => {
          this.scheduleBot(2800 + Math.random() * 3500, () => {
            if (this.phase === "BUZZ_OPEN" && !this.state.lockedOut.has(bot.id)) this._onBuzzAction(bot, { action: "buzz" });
          });
        });
        this.startTimer(this.resolveTime(10, 0.65, 8), (t) => this.setTimerBadge(t), () => this.revealBuzzClassic(null, false), true);
      } else {
        this.revealBuzzClassic(player, false);
      }
    }

    revealBuzzClassic(player, correct) {
      this.clearTimers();
      this.phase = "BUZZ_REVEAL";
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      const q = this.state.currentQ;
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const cNames = ["AZUL", "NARANJA", "VERDE", "AMARILLO"];
      const prevScores = this.state.prevScores || {};
      const deltas = {};
      const charStates = {};
      this.host.getActivePlayers().forEach((p) => {
        const diff = p.score - (prevScores[p.id] ?? p.score);
        if (diff !== 0) deltas[p.id] = diff;
        if (correct && player && p.id === player.id) charStates[p.id] = "win";
        else if (this.state.lockedOut && this.state.lockedOut.has(p.id)) charStates[p.id] = "fail";
      });
      if (!correct && window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.34)");

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage ${!correct ? "stage-fail-shake" : ""}">
          <div class="result-headline ${correct ? "ok" : "bad"}">
            ${correct ? `🎉 ¡CORRECTO, ${escapeHtml(player.name)}! (+${this.gameId === "popurri" ? 200 : 250} pts)` : "❌ Nadie acertó esta ronda"}
          </div>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt ${colors[idx]} ${idx === q.answer ? "correct" : "dim"}"><span class="opt-letter">${cNames[idx][0]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this._runRevealAnimations();
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => this._advanceAfterBuzz();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _advanceAfterBuzz() {
      if (this.gameId === "popurri") this.nextPopurriRound();
      else this.nextBuzzRound();
    }

    // ==================== 1B. PREGUNTADOS (RULETA JUSTA 7 CASILLAS + BARRA 3 CORONA + DUELOS) ====================
    _classifyBuzzToTrivialCat(item) {
      if (item.trivCat) return item.trivCat;
      const c = normalizeText(item.cat || "");
      const q = normalizeText(item.q || "");
      if (c.includes("deport") || c.includes("futbol") || c.includes("motor") || c.includes("olimp")) return "deportes";
      if (c.includes("cine") || c.includes("music") || c.includes("serie") || c.includes("tv") || c.includes("tele") ||
          c.includes("juego") || c.includes("anime") || c.includes("pop") || c.includes("entreten") ||
          item.gen === "genz" || item.gen === "alfa" || item.gen === "millennial" || item.gen === "boomer") return "entretenimiento";
      if (c.includes("histor") || c.includes("arte") || c.includes("literat") || c.includes("mitolog") || c.includes("pintur")) return "historia_arte";
      if (c.includes("cienc") || c.includes("espac") || c.includes("natur") || c.includes("animal") || c.includes("tech") || c.includes("biolog") || c.includes("quim")) return "ciencia";
      if (c.includes("geograf") || c.includes("mundo") || c.includes("viaj") || c.includes("capital") || q.includes("capital de")) return "geografia";
      return "cultura";
    }

    _buildTrivialDecks(diffs) {
      const decks = {};
      TRIVIAL_CATS.forEach((c) => (decks[c.id] = []));

      const seenNorm = new Set();
      const addItem = (item, catId) => {
        if (!item || !item.q || !Array.isArray(item.options) || item.options.length < 4) return;
        const k = normalizeText(item.q);
        if (seenNorm.has(k)) return;
        seenNorm.add(k);
        if (decks[catId]) decks[catId].push({ ...item, trivCat: catId });
      };

      const dedicated = window.PartyContent.getPool("trivial", diffs);
      dedicated.forEach((item) => addItem(item, item.trivCat || "cultura"));

      const buzzPool = window.PartyContent.getPool("buzz", diffs);
      buzzPool.forEach((item) => addItem(item, this._classifyBuzzToTrivialCat(item)));

      TRIVIAL_CATS.forEach((c) => {
        decks[c.id] = shuffle(decks[c.id]);
      });
      return decks;
    }

    _pullTrivialQuestion(catId) {
      if (!this.state.trivDecks || !this.state.trivDecks[catId] || this.state.trivDecks[catId].length === 0) {
        this.state.trivDecks = this._buildTrivialDecks(this.state.diffs);
      }
      const list = this.state.trivDecks[catId];
      const raw = list.shift() || this.state.trivDecks.cultura.shift();
      window.PartyContent.markSeen("trivial", raw);

      const indexed = (raw.options || []).map((text, idx) => ({ text, isCorrect: idx === raw.answer }));
      const mixed = shuffle(indexed);
      return {
        ...raw,
        options: mixed.map((x) => x.text),
        answer: Math.max(0, mixed.findIndex((x) => x.isCorrect)),
      };
    }

    startTrivial(mode = "crowns6", diffs = [1, 2, 3, 4]) {
      this.state.trivMode = mode;
      this.state.trivParty = mode === "party12" || mode === "party24";
      this.state.trivTeams = mode === "teams6" || mode === "teams4";
      this.state.targetCrowns = (mode === "crowns4" || mode === "teams4") ? 4 : 6;
      this.maxRounds = mode === "party24" ? 24 : mode === "party12" ? 12 : 99;
      this.state.trivDecks = this._buildTrivialDecks(diffs);
      this.state.turnIdx = 0;
      this.state.activeTeam = "red";
      this.state.streak = 0;
      this.state.wheelAngle = 0;
      this.state.spinning = false;
      this.state.isCrownMatch = false;
      this.state.crowns = {};
      this.state.crownMeter = {};

      if (this.state.trivTeams) {
        // Ensure at least 2 players for Team Mode (auto-add a Demo Bot if solo!)
        if (this.host.getActivePlayers().length < 2) this.host.addDemoBot();
        this.state.pregTeams = {};
        const shuffled = shuffle(this.host.getActivePlayers());
        shuffled.forEach((p, idx) => {
          this.state.pregTeams[p.id] = idx % 2 === 0 ? "red" : "blue";
        });
        this.state.crowns = { red: [], blue: [] };
        this.state.crownMeter = { red: 0, blue: 0 };
        this.state.teamScores = { red: 0, blue: 0 };
        this.showPregTeamSetup();
        return;
      }

      this.host.getActivePlayers().forEach((p) => {
        this.state.crowns[p.id] = [];
        this.state.crownMeter[p.id] = 0;
      });
      this.showTrivialWheel();
    }

    _getPregTeamMembers(teamId) {
      return this.host.getActivePlayers().filter((p) => (this.state.pregTeams && this.state.pregTeams[p.id]) === teamId);
    }

    _getPregActiveMeta() {
      const players = this.host.getActivePlayers();
      if (this.state.trivTeams) {
        const t = this.state.activeTeam || "red";
        const isRed = t === "red";
        const members = this._getPregTeamMembers(t);
        const allBots = members.length > 0 && members.every((m) => m.bot);
        return {
          isTeams: true,
          key: t,
          name: isRed ? "Equipo Rojo" : "Equipo Azul",
          avatar: isRed ? "🔴" : "🔵",
          color: isRed ? "#ef4444" : "#3b82f6",
          members,
          isBotTurn: allBots,
          player: members[0] || players[0],
        };
      }
      const activeP = players[this.state.turnIdx % Math.max(1, players.length)] || players[0];
      return {
        isTeams: false,
        key: activeP.id,
        name: activeP.name,
        avatar: activeP.avatar,
        color: activeP.color,
        members: [activeP],
        isBotTurn: Boolean(activeP.bot),
        player: activeP,
      };
    }

    showPregTeamSetup() {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "TRIV_TEAM_SETUP";
      this.setRoundBadge("⚔️ Preguntados · Equipos");
      const redP = this._getPregTeamMembers("red");
      const blueP = this._getPregTeamMembers("blue");

      this.stageEl.innerHTML = `
        <div class="game-card cn-setup-card">
          <div class="pill-badge" style="align-self:center;">🎡 PREGUNTADOS POR EQUIPOS · META: ${this.state.targetCrowns} 👑</div>
          <p class="stage-sub" style="text-align:center;margin:0;">Cada jugador puede cambiarse de equipo desde su móvil antes de empezar.</p>
          <div class="cn-teams-grid">
            <div class="cn-team-box red">
              <h3>🔴 EQUIPO ROJO (${redP.length})</h3>
              <div class="cn-team-list">
                ${redP.map((p) => `<div class="cn-member"><span>${p.avatar} ${escapeHtml(p.name)}</span></div>`).join("") || `<div class="small-muted">Sin jugadores aún</div>`}
              </div>
            </div>
            <div class="cn-team-box blue">
              <h3>🔵 EQUIPO AZUL (${blueP.length})</h3>
              <div class="cn-team-list">
                ${blueP.map((p) => `<div class="cn-member"><span>${p.avatar} ${escapeHtml(p.name)}</span></div>`).join("") || `<div class="small-muted">Sin jugadores aún</div>`}
              </div>
            </div>
          </div>
          <div class="stage-actions">
            <button class="tv-btn secondary focusable" id="btn-preg-shuffle">🔀 Mezclar Equipos</button>
            <button class="tv-btn primary lg focusable" id="btn-preg-start-teams" data-autofocus="true">🚀 ¡Empezar Preguntados!</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-preg-shuffle").onclick = () => {
        const sh = shuffle(this.host.getActivePlayers());
        sh.forEach((p, idx) => (this.state.pregTeams[p.id] = idx % 2 === 0 ? "red" : "blue"));
        this.showPregTeamSetup();
      };
      document.getElementById("btn-preg-start-teams").onclick = () => {
        if (this._getPregTeamMembers("red").length === 0 || this._getPregTeamMembers("blue").length === 0) {
          const sh = shuffle(this.host.getActivePlayers());
          sh.forEach((p, idx) => (this.state.pregTeams[p.id] = idx % 2 === 0 ? "red" : "blue"));
        }
        this.state.activeTeam = "red";
        this.showTrivialWheel();
      };
      window.PartyDPad.setScope("#screen-game", true);
    }

    _renderWheelSvg() {
      const slots = this.state.trivParty ? TRIVIAL_CATS : PREG_WHEEL_SLOTS;
      const n = slots.length;
      const stepDeg = 360 / n;
      const slices = slots.map((slot, i) => {
        const a0 = ((i * stepDeg - 90) * Math.PI) / 180;
        const a1 = (((i + 1) * stepDeg - 90) * Math.PI) / 180;
        const x0 = (100 + 92 * Math.cos(a0)).toFixed(2);
        const y0 = (100 + 92 * Math.sin(a0)).toFixed(2);
        const x1 = (100 + 92 * Math.cos(a1)).toFixed(2);
        const y1 = (100 + 92 * Math.sin(a1)).toFixed(2);
        const mid = ((i * stepDeg + stepDeg / 2 - 90) * Math.PI) / 180;
        const ix = (100 + 60 * Math.cos(mid)).toFixed(2);
        const iy = (100 + 60 * Math.sin(mid) + 7).toFixed(2);
        return `
          <path d="M100,100 L${x0},${y0} A92,92 0 0,1 ${x1},${y1} Z" fill="${slot.color}" stroke="#071130" stroke-width="2.4"/>
          <text x="${ix}" y="${iy}" text-anchor="middle" font-size="${n === 7 ? 20 : 22}">${slot.icon}</text>
        `;
      }).join("");
      return `
        <div class="triv-wheel-wrap">
          <div class="triv-pointer">▼</div>
          <svg id="triv-wheel-svg" class="triv-wheel-svg" viewBox="0 0 200 200" style="transform:rotate(${this.state.wheelAngle || 0}deg)">
            ${slices}
            <circle cx="100" cy="100" r="24" fill="#071130" stroke="#fbbf24" stroke-width="4"/>
            <text x="100" y="105" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="900">GIRAR</text>
          </svg>
        </div>
      `;
    }

    _renderCrownsStrip() {
      if (this.state.trivTeams) {
        const teams = [
          { id: "red", name: "🔴 Equipo Rojo", color: "#ef4444" },
          { id: "blue", name: "🔵 Equipo Azul", color: "#3b82f6" },
        ];
        return `
          <div class="triv-players-col">
            ${teams.map((t) => {
              const owned = (this.state.crowns && this.state.crowns[t.id]) || [];
              const meter = (this.state.crownMeter && this.state.crownMeter[t.id]) || 0;
              const isTurn = this.state.activeTeam === t.id;
              const members = this._getPregTeamMembers(t.id).map((m) => m.name).join(", ");
              const tScore = (this.state.teamScores && this.state.teamScores[t.id]) || 0;
              return `
                <div class="triv-p-row ${isTurn ? "active-turn" : ""}" style="--pcol:${t.color};border-color:${isTurn ? "#ffd23f" : t.color};">
                  <div class="triv-p-info">
                    <div class="triv-p-name">
                      <span>${isTurn ? "▶ " : ""}${t.name}</span>
                      <span class="triv-p-pts">⭐ ${meter}/3 · ${tScore} pts</span>
                    </div>
                    <div style="font-size:0.68rem;color:#cbd5e1;margin-bottom:0.22rem;">${escapeHtml(members)}</div>
                    <div class="triv-crown-dots">
                      ${TRIVIAL_CATS.map((c) => {
                        const has = owned.includes(c.id);
                        return `<span class="triv-c-dot ${has ? "owned" : ""}" style="--ccol:${c.color}" title="${c.name}">${c.icon}</span>`;
                      }).join("")}
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `;
      }

      const players = this.host.getActivePlayers();
      const activeP = players[(this.state.turnIdx || 0) % players.length];
      return `
        <div class="triv-players-col">
          ${players
            .map((p) => {
              const owned = (this.state.crowns && this.state.crowns[p.id]) || [];
              const meter = (this.state.crownMeter && this.state.crownMeter[p.id]) || 0;
              const isTurn = !this.state.trivParty && activeP && activeP.id === p.id;
              return `
                <div class="triv-p-row focusable ${isTurn ? "active-turn" : ""}" tabindex="0" style="--pcol:${p.color}">
                  ${this.host.renderCharHtml ? this.host.renderCharHtml(p, "xs", isTurn ? "react" : "idle") : p.avatar}
                  <div class="triv-p-info">
                    <div class="triv-p-name">
                      <span>${isTurn ? "▶ " : ""}${escapeHtml(p.name)}</span>
                      <span class="triv-p-pts">${!this.state.trivParty ? `⭐ ${meter}/3 · ` : ""}${p.score} pts</span>
                    </div>
                    <div class="triv-crown-dots">
                      ${TRIVIAL_CATS.map((c) => {
                        const has = owned.includes(c.id);
                        return `<span class="triv-c-dot ${has ? "owned" : ""}" style="--ccol:${c.color}" title="${c.name}">${c.icon}</span>`;
                      }).join("")}
                    </div>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }

    showTrivialWheel() {
      this.clearTimers();
      this.setTimerBadge(null);
      if (this.state.trivParty && this.round >= this.maxRounds) {
        return this.showPodium();
      }
      this.phase = "TRIV_WHEEL";
      this.state.spinning = false;
      this.state.isCrownMatch = false;
      const act = this._getPregActiveMeta();
      const meter = (this.state.crownMeter && this.state.crownMeter[act.key]) || 0;

      this.setRoundBadge(
        this.state.trivParty
          ? `Ronda ${this.round + 1} / ${this.maxRounds} · Todos responden`
          : `Turno: ${act.avatar} ${act.name} · Barra Corona: ${meter}/3 ⭐ · Meta: ${this.state.targetCrowns} 👑`
      );
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");

      this.stageEl.innerHTML = `
        <div class="game-card triv-wheel-stage">
          <div class="triv-wheel-left">
            <div class="pill-badge" style="${act.isTeams ? `background:${act.color};` : ""}">${this.state.trivParty ? "🎡 RULETA PARA TODOS" : `🎡 TURNO DE ${act.avatar} ${escapeHtml(act.name).toUpperCase()}`}</div>
            ${!this.state.trivParty ? `
              <div class="triv-meter-bar">
                <span class="triv-meter-lbl">Barra Corona:</span>
                ${[1, 2, 3].map((i) => `<span class="triv-meter-pip ${meter >= i ? "filled" : ""}">${meter >= i ? "⭐" : "☆"}</span>`).join("")}
                <span class="triv-meter-crown">👑</span>
              </div>
            ` : ""}
            ${this._renderWheelSvg()}
            <div class="triv-wheel-status" id="triv-wheel-status">
              ${this.state.trivParty
                ? "Pulsa GIRAR para elegir la categoría de esta ronda"
                : `${act.avatar} ${escapeHtml(act.name)}: gira la ruleta (100% aleatoria · 3 aciertos o 👑 = Corona/Duelo)`}
            </div>
            <div class="stage-actions" style="margin-top:0.15rem;">
              <button class="tv-btn primary focusable" id="btn-triv-spin" data-autofocus="true">🎡 ¡Girar Ruleta!</button>
            </div>
          </div>
          <div class="triv-wheel-right">
            <div class="triv-legend">
              ${TRIVIAL_CATS.map((c) => `<span class="triv-leg-chip" style="--ccol:${c.color}">${c.icon} ${c.short}</span>`).join("")}
              ${!this.state.trivParty ? `<span class="triv-leg-chip" style="--ccol:#f59e0b">👑 Corona</span>` : ""}
            </div>
            ${this._renderCrownsStrip()}
          </div>
        </div>
      `;

      this.broadcastAllMobileStates();
      document.getElementById("btn-triv-spin").onclick = () => this.spinTrivialWheel();
      window.PartyDPad.setScope("#screen-game", true);

      if (this.state.trivParty || act.isBotTurn) {
        this.scheduleBot(1500, () => {
          if (this.phase === "TRIV_WHEEL" && !this.state.spinning) this.spinTrivialWheel();
        });
      }
    }

    spinTrivialWheel() {
      if (this.phase !== "TRIV_WHEEL" || this.state.spinning) return;
      this.clearTimers();
      this.state.spinning = true;
      const btn = document.getElementById("btn-triv-spin");
      if (btn) btn.disabled = true;

      // 100% FAIR UNIFORM RANDOM SPIN — ZERO BIAS!
      const slots = this.state.trivParty ? TRIVIAL_CATS : PREG_WHEEL_SLOTS;
      const n = slots.length;
      const stepDeg = 360 / n;
      const slotIdx = Math.floor(Math.random() * n);
      const chosenSlot = slots[slotIdx];

      const targetMod = (360 - (slotIdx * stepDeg + stepDeg / 2) + 360) % 360;
      const curMod = ((this.state.wheelAngle || 0) % 360 + 360) % 360;
      const deltaMod = (targetMod - curMod + 360) % 360;
      const jitter = Math.floor(Math.random() * 18) - 9;
      this.state.wheelAngle = (this.state.wheelAngle || 0) + 360 * 4 + deltaMod + jitter;

      const svg = document.getElementById("triv-wheel-svg");
      if (svg) {
        svg.style.transition = "transform 2.35s cubic-bezier(0.12, 0.85, 0.16, 1)";
        svg.style.transform = `rotate(${this.state.wheelAngle}deg)`;
      }
      const st = document.getElementById("triv-wheel-status");
      if (st) st.textContent = "🎡 ¡Girando...!";

      [0, 120, 250, 400, 580, 790, 1040, 1340, 1680, 2050].forEach((ms) => {
        this.scheduleBot(ms, () => { if (window.PartyAudio) window.PartyAudio.playTick(false); });
      });

      this.broadcastAllMobileStates();
      this.transitionTimer = setTimeout(() => {
        if (!this.active) return;
        if (window.PartyAudio) window.PartyAudio.playSelect();
        if (window.PartyFX) window.PartyFX.burst(chosenSlot.id === "crown_special" ? 55 : 28, 0.34, 0.48, [chosenSlot.color, "#ffd23f", "#ffffff"]);
        const st2 = document.getElementById("triv-wheel-status");
        if (st2) st2.innerHTML = `<strong style="color:${chosenSlot.color};font-size:1.15rem;">${chosenSlot.icon} ¡${escapeHtml(chosenSlot.name.toUpperCase())}!</strong>`;
        this.transitionTimer = setTimeout(() => {
          if (!this.active) return;
          if (chosenSlot.id === "crown_special") {
            this.showPregCrownChoice("¡CAYÓ EN LA CASILLA 👑 CORONA!");
          } else {
            this.startTrivialQuestion(chosenSlot, false);
          }
        }, 1050);
      }, 2400);
    }

    showPregCrownChoice(reason = "¡3 ACIERTOS SEGUIDOS! BARRA DE CORONA LLENA") {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "TRIV_CROWN_CHOICE";
      const act = this._getPregActiveMeta();
      const myCrowns = (this.state.crowns && this.state.crowns[act.key]) || [];
      const missing = TRIVIAL_CATS.filter((c) => !myCrowns.includes(c.id));

      const steals = [];
      if (this.state.trivTeams) {
        const oppKey = act.key === "red" ? "blue" : "red";
        const oppName = oppKey === "red" ? "🔴 Equipo Rojo" : "🔵 Equipo Azul";
        const oppCrowns = (this.state.crowns && this.state.crowns[oppKey]) || [];
        oppCrowns.forEach((cid) => {
          if (!myCrowns.includes(cid)) {
            const cat = TRIVIAL_CATS.find((c) => c.id === cid);
            if (cat) steals.push({ targetId: oppKey, targetName: oppName, cat });
          }
        });
      } else {
        this.host.getActivePlayers().forEach((opp) => {
          if (opp.id === act.key) return;
          const oppCrowns = (this.state.crowns && this.state.crowns[opp.id]) || [];
          oppCrowns.forEach((cid) => {
            if (!myCrowns.includes(cid)) {
              const cat = TRIVIAL_CATS.find((c) => c.id === cid);
              if (cat) steals.push({ targetId: opp.id, targetName: opp.name, cat });
            }
          });
        });
      }

      this.setRoundBadge(`👑 Decisión de Corona · ${act.avatar} ${act.name}`);
      if (window.PartyAudio) window.PartyAudio.playSelect();

      this.stageEl.innerHTML = `
        <div class="game-card center-stage ps2-marquee-card">
          <div class="pill-badge">👑 ${escapeHtml(reason)}</div>
          <h2 class="stage-title">${act.avatar} ${escapeHtml(act.name)}: ¡ELIGE TU JUGADA!</h2>
          <p class="stage-sub">Responde 1 pregunta para ganar una Corona nueva, o <strong>RETA al rival a un DUELO de 3 preguntas</strong> para robarle una Corona.</p>

          <div class="preg-choice-cols">
            <div class="preg-choice-box">
              <h3>👑 Ir a por Corona (1 pregunta)</h3>
              <div class="preg-cat-grid">
                ${missing.map((c, idx) => `
                  <button class="tv-btn focusable preg-pick-btn" data-pick-cat="${c.id}" ${idx === 0 ? 'data-autofocus="true"' : ""} style="border-color:${c.color};background:linear-gradient(135deg,${c.color}cc,#0f2156);">
                    ${c.icon} ${escapeHtml(c.short)}
                  </button>
                `).join("")}
              </div>
            </div>

            ${steals.length > 0 ? `
              <div class="preg-choice-box duel-box">
                <h3>⚔️ Retar a Duelo (Robar Corona)</h3>
                <div class="preg-steal-list">
                  ${steals.slice(0, 6).map((s) => `
                    <button class="tv-btn danger focusable preg-duel-btn" data-target-id="${s.targetId}" data-cat-id="${s.cat.id}">
                      ⚔️ ${escapeHtml(s.targetName)} (${s.cat.icon} ${escapeHtml(s.cat.short)})
                    </button>
                  `).join("")}
                </div>
              </div>
            ` : `
              <div class="preg-choice-box duel-box muted-box">
                <h3>⚔️ Duelo de Robo</h3>
                <p class="small-muted">Aún ningún rival tiene coronas que te falten para retarles.</p>
              </div>
            `}
          </div>
        </div>
      `;

      this.broadcastAllMobileStates();
      this.stageEl.querySelectorAll("[data-pick-cat]").forEach((b) => {
        b.onclick = () => {
          const cat = TRIVIAL_CATS.find((c) => c.id === b.dataset.pickCat);
          if (cat) this.startTrivialQuestion(cat, true);
        };
      });
      this.stageEl.querySelectorAll("[data-target-id]").forEach((b) => {
        b.onclick = () => this.startPregDuel(act.key, b.dataset.targetId, b.dataset.catId);
      });
      window.PartyDPad.setScope("#screen-game", true);

      if (act.isBotTurn) {
        this.scheduleBot(2200, () => {
          if (this.phase !== "TRIV_CROWN_CHOICE") return;
          if (steals.length > 0 && Math.random() < 0.45) {
            const pick = steals[Math.floor(Math.random() * steals.length)];
            this.startPregDuel(act.key, pick.targetId, pick.cat.id);
          } else if (missing[0]) {
            const cat = missing[Math.floor(Math.random() * missing.length)];
            this.startTrivialQuestion(cat, true);
          }
        });
      }
    }

    _getDuelSideMeta(key) {
      if (this.state.trivTeams) {
        const isRed = key === "red";
        const members = this._getPregTeamMembers(key);
        return {
          id: key,
          name: isRed ? "🔴 Equipo Rojo" : "🔵 Equipo Azul",
          avatar: isRed ? "🔴" : "🔵",
          isBot: members.length > 0 && members.every((m) => m.bot),
          player: null,
        };
      }
      const p = this.host.getPlayerById(key);
      return p ? { id: p.id, name: p.name, avatar: p.avatar, isBot: Boolean(p.bot), player: p } : null;
    }

    startPregDuel(challengerId, defenderId, catId) {
      this.clearTimers();
      const ch = this._getDuelSideMeta(challengerId);
      const df = this._getDuelSideMeta(defenderId);
      const cat = TRIVIAL_CATS.find((c) => c.id === catId) || TRIVIAL_CATS[0];
      if (!ch || !df) return this.showTrivialWheel();

      this.state.duel = {
        challengerId,
        defenderId,
        cat,
        qIdx: 0,
        scores: { [challengerId]: 0, [defenderId]: 0 },
        totalMs: { [challengerId]: 0, [defenderId]: 0 },
        answers: {},
      };
      if (window.PartyAudio) window.PartyAudio.playBuzz();
      if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.3)");
      this._launchDuelQuestion();
    }

    _launchDuelQuestion() {
      this.clearTimers();
      const d = this.state.duel;
      d.qIdx++;
      d.answers = {};
      const qCat = d.qIdx === 3 ? d.cat : TRIVIAL_CATS[Math.floor(Math.random() * TRIVIAL_CATS.length)];
      this.state.currentCat = qCat;
      this.state.currentQ = this._pullTrivialQuestion(qCat.id);
      this.state.openedAt = performance.now();
      this.phase = "TRIV_DUEL_Q";

      const ch = this._getDuelSideMeta(d.challengerId);
      const df = this._getDuelSideMeta(d.defenderId);
      const q = this.state.currentQ;
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const letters = ["A", "B", "C", "D"];

      this.setRoundBadge(`⚔️ DUELO ${d.qIdx}/3 · Por ${d.cat.icon} ${d.cat.short}`);
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage bomb-card">
          <div class="triv-duel-bar">
            <div class="duel-fighter">
              ${ch.player && this.host.renderCharHtml ? this.host.renderCharHtml(ch.player, "xs", "react") : ch.avatar}
              <strong>${escapeHtml(ch.name)}</strong>
              <span class="duel-score">${d.scores[ch.id]}</span>
            </div>
            <div class="duel-vs">⚔️ DUELO ${d.qIdx}/3<br/><small>Por ${d.cat.icon} ${escapeHtml(d.cat.short)}</small></div>
            <div class="duel-fighter">
              <span class="duel-score">${d.scores[df.id]}</span>
              <strong>${escapeHtml(df.name)}</strong>
              ${df.player && this.host.renderCharHtml ? this.host.renderCharHtml(df.player, "xs", "react") : df.avatar}
            </div>
          </div>
          <div class="buzz-top-pills">
            <span class="pill-badge" style="background:${qCat.color};color:#fff;">${qCat.icon} ${escapeHtml(qCat.name)}</span>
            <span class="pill-badge alt">${window.PartyContent.getDiffLabel(q.diff || 1)}</span>
          </div>
          <h2 class="game-question q-bounce">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt opt-stagger ${colors[idx]}" style="--stagger-i:${idx}"><span class="opt-letter">${letters[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          <div class="buzz-banner" id="duel-progress">⚔️ Responden ${escapeHtml(ch.name)} y ${escapeHtml(df.name)} (0/2)</div>
        </div>
      `;

      this.broadcastAllMobileStates();
      [ch, df].filter((s) => s && s.isBot).forEach((side) => {
        this.scheduleBot(1900 + Math.random() * 2500, () => {
          if (this.phase === "TRIV_DUEL_Q" && d.answers[side.id] === undefined) {
            const pick = Math.random() < 0.62 ? q.answer : Math.floor(Math.random() * 4);
            d.answers[side.id] = { index: pick, ms: 2400 };
            const done = Object.keys(d.answers).length;
            const prog = document.getElementById("duel-progress");
            if (prog) prog.textContent = `⚔️ Respuestas del duelo: ${done} / 2`;
            if (done >= 2) setTimeout(() => { if (this.phase === "TRIV_DUEL_Q") this._resolveDuelQuestion(); }, 300);
          }
        });
      });

      this.startTimer(this.resolveTime(15, 0.75, 10), (t) => this.setTimerBadge(t), () => this._resolveDuelQuestion(), true);
    }

    _resolveDuelQuestion() {
      this.clearTimers();
      this.setTimerBadge(null);
      const d = this.state.duel;
      const q = this.state.currentQ;
      const ch = this._getDuelSideMeta(d.challengerId);
      const df = this._getDuelSideMeta(d.defenderId);

      [ch, df].forEach((s) => {
        const a = d.answers[s.id];
        if (a && a.index === q.answer) {
          d.scores[s.id]++;
          d.totalMs[s.id] += a.ms;
        } else {
          d.totalMs[s.id] += 15000;
        }
      });

      if (d.qIdx < 3) {
        if (window.PartyAudio) window.PartyAudio.playSelect();
        const prog = document.getElementById("duel-progress");
        if (prog) prog.textContent = `✅ Correcta: ${q.options[q.answer]} · Marcador: ${ch.name} ${d.scores[ch.id]} - ${d.scores[df.id]} ${df.name}`;
        this.transitionTimer = setTimeout(() => {
          if (this.active) this._launchDuelQuestion();
        }, 1900);
        return;
      }

      // Finish 3-question Duel!
      this.phase = "TRIV_REVEAL";
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      const players = this.host.getActivePlayers();
      const chWon = d.scores[ch.id] > d.scores[df.id] || (d.scores[ch.id] === d.scores[df.id] && d.totalMs[ch.id] < d.totalMs[df.id]);
      let headline = "";
      let winnerIds = null;

      if (chWon) {
        this.state.crowns[df.id] = (this.state.crowns[df.id] || []).filter((id) => id !== d.cat.id);
        const chCrowns = this.state.crowns[ch.id] || [];
        if (!chCrowns.includes(d.cat.id)) chCrowns.push(d.cat.id);
        this.state.crowns[ch.id] = chCrowns;
        if (this.state.trivTeams) {
          this.state.teamScores[ch.id] = (this.state.teamScores[ch.id] || 0) + 200;
          this._getPregTeamMembers(ch.id).forEach((m) => (m.score += 200));
        } else if (ch.player) {
          ch.player.score += 200;
        }
        if (window.PartyAudio) window.PartyAudio.playSteal();
        if (window.PartyFX) window.PartyFX.burst(70, 0.5, 0.38, [d.cat.color, "#ffd23f", "#10b981"]);
        if (chCrowns.length >= this.state.targetCrowns) {
          winnerIds = this.state.trivTeams ? this._getPregTeamMembers(ch.id).map((m) => m.id) : [ch.id];
          headline = `👑 ¡${escapeHtml(ch.name)} ROBÓ ${d.cat.icon} ${d.cat.short} A ${escapeHtml(df.name)} Y GANA PREGUNTADOS!`;
        } else {
          headline = `⚔️ ¡${escapeHtml(ch.name)} GANÓ EL DUELO (${d.scores[ch.id]}-${d.scores[df.id]}) Y ROBÓ ${d.cat.icon} ${d.cat.short} A ${escapeHtml(df.name)}!`;
        }
      } else {
        if (this.state.trivTeams) {
          this.state.teamScores[df.id] = (this.state.teamScores[df.id] || 0) + 150;
          this._getPregTeamMembers(df.id).forEach((m) => (m.score += 150));
          this.state.activeTeam = this.state.activeTeam === "red" ? "blue" : "red";
          headline = `🛡️ ¡${escapeHtml(df.name)} DEFENDIÓ SU CORONA (${d.scores[df.id]}-${d.scores[ch.id]})! Turno para ${this.state.activeTeam === "red" ? "🔴 Equipo Rojo" : "🔵 Equipo Azul"}`;
        } else {
          if (df.player) df.player.score += 150;
          this.state.turnIdx = (this.state.turnIdx + 1) % players.length;
          headline = `🛡️ ¡${escapeHtml(df.name)} DEFENDIÓ SU CORONA (${d.scores[df.id]}-${d.scores[ch.id]})! Turno para ${escapeHtml(players[this.state.turnIdx].name)}`;
        }
        if (window.PartyAudio) window.PartyAudio.playWrong();
      }

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="result-headline ${chWon ? "ok" : "bad"}">${headline}</div>
          <p class="stage-sub">Última respuesta correcta: <strong>${escapeHtml(q.options[q.answer])}</strong></p>
          ${this._renderCrownsStrip()}
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">
              ${winnerIds ? "🏆 ¡Ver Podio del Campeón!" : "🎡 Continuar ▶"}
            </button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => {
        if (winnerIds) this.showPodium(false, winnerIds);
        else this.showTrivialWheel();
      };
      window.PartyDPad.setScope("#screen-game", true);
    }

    startTrivialQuestion(cat, isCrownMatch = false) {
      this.clearTimers();
      this._snapshotScores();
      this.round++;
      this.state.currentCat = cat;
      this.state.isCrownMatch = Boolean(isCrownMatch);
      this.state.currentQ = this._pullTrivialQuestion(cat.id);
      this.state.trivAnswers = {};
      this.state.openedAt = performance.now();
      this.phase = "TRIV_QUESTION";

      const q = this.state.currentQ;
      const players = this.host.getActivePlayers();
      const act = this._getPregActiveMeta();
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const letters = ["A", "B", "C", "D"];

      this.setRoundBadge(`${isCrownMatch ? "👑 POR CORONA · " : ""}${cat.icon} ${cat.name}`);
      const dockMap = {};
      if (!this.state.trivParty) {
        act.members.forEach((m) => {
          dockMap[m.id] = { cls: "desk-answered", badge: isCrownMatch ? "👑" : "🎯", charState: "react" };
        });
      }

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage ${isCrownMatch ? "ps2-marquee-card" : ""}" style="border-color:${cat.color};">
          <div class="buzz-top-pills">
            ${isCrownMatch ? `<span class="pill-badge">👑 PREGUNTA DE CORONA</span>` : ""}
            <span class="pill-badge" style="background:${cat.color};color:#fff;">${cat.icon} ${escapeHtml(cat.name)}</span>
            <span class="pill-badge alt">${window.PartyContent.getDiffLabel(q.diff || 1)}</span>
            ${!this.state.trivParty ? `<span class="pill-badge alt" style="${act.isTeams ? `background:${act.color};` : ""}">Turno: ${act.avatar} ${escapeHtml(act.name)}</span>` : ""}
          </div>
          <h2 class="game-question q-bounce">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options
              .map((opt, idx) => `<div class="buzz-opt opt-stagger ${colors[idx]}" style="--stagger-i:${idx}"><span class="opt-letter">${letters[idx]}</span>${escapeHtml(opt)}</div>`)
              .join("")}
          </div>
          <div class="buzz-banner" id="triv-progress">
            ${this.state.trivParty
              ? `⚡ ¡Todos responden! 0 / ${players.length}`
              : isCrownMatch
                ? `👑 ¡Si ${escapeHtml(act.name)} acierta GANA LA CORONA de ${cat.short}!`
                : `🎯 Responde ${act.avatar} ${escapeHtml(act.name)} · Acierto = +1 ⭐ en Barra Corona`}
          </div>
          ${this.state.trivParty ? this._renderLiveDeskDock() : this._renderLiveDeskDock(dockMap)}
        </div>
      `;

      this.broadcastAllMobileStates();

      if (this.state.trivParty) {
        players.filter((p) => p.bot).forEach((bot) => {
          this.scheduleBot(2200 + Math.random() * 4800, () => {
            if (this.phase === "TRIV_QUESTION") {
              const pick = Math.random() < 0.62 ? q.answer : Math.floor(Math.random() * 4);
              this._onTrivialAction(bot, { action: "option", index: pick });
            }
          });
        });
      } else if (act.isBotTurn && act.player) {
        this.scheduleBot(2400 + Math.random() * 1800, () => {
          if (this.phase === "TRIV_QUESTION") {
            const pick = Math.random() < 0.66 ? q.answer : Math.floor(Math.random() * 4);
            this._onTrivialAction(act.player, { action: "option", index: pick });
          }
        });
      }

      this.startTimer(
        this.resolveTime(20),
        (t) => this.setTimerBadge(t),
        () => this.revealTrivialQuestion(),
        true
      );
    }

    _onTrivialAction(player, msg) {
      if (this.phase === "TRIV_TEAM_SETUP" && msg.action === "preg_team") {
        this.state.pregTeams[player.id] = msg.team === "blue" ? "blue" : "red";
        this.showPregTeamSetup();
        return;
      }

      const players = this.host.getActivePlayers();
      const act = this._getPregActiveMeta();
      const playerTeam = this.state.trivTeams ? ((this.state.pregTeams && this.state.pregTeams[player.id]) || "red") : null;
      const isTurnPlayer = this.state.trivParty || (this.state.trivTeams ? playerTeam === act.key : act.key === player.id);

      if (this.phase === "TRIV_WHEEL" && msg.action === "triv_spin") {
        if (isTurnPlayer) this.spinTrivialWheel();
        return;
      }

      if (this.phase === "TRIV_CROWN_CHOICE" && isTurnPlayer) {
        if (msg.action === "preg_pick_crown") {
          const cat = TRIVIAL_CATS.find((c) => c.id === msg.catId);
          if (cat) this.startTrivialQuestion(cat, true);
        } else if (msg.action === "preg_challenge") {
          this.startPregDuel(act.key, msg.targetId, msg.catId);
        }
        return;
      }

      if (this.phase === "TRIV_DUEL_Q" && msg.action === "option") {
        const d = this.state.duel;
        const fighterKey = this.state.trivTeams ? playerTeam : player.id;
        if (!d || (fighterKey !== d.challengerId && fighterKey !== d.defenderId)) return;
        if (d.answers[fighterKey] !== undefined) return;
        const ms = Math.max(15, Math.round(performance.now() - this.state.openedAt));
        d.answers[fighterKey] = { index: Number(msg.index), ms };
        if (window.PartyAudio) window.PartyAudio.playVote();
        this.broadcastAllMobileStates();
        const done = Object.keys(d.answers).length;
        const prog = document.getElementById("duel-progress");
        if (prog) prog.textContent = `⚔️ Respuestas del duelo: ${done} / 2`;
        if (done >= 2) {
          setTimeout(() => { if (this.phase === "TRIV_DUEL_Q") this._resolveDuelQuestion(); }, 300);
        }
        return;
      }

      if (this.phase === "TRIV_QUESTION" && msg.action === "option") {
        if (!isTurnPlayer) return;
        const ansKey = this.state.trivTeams ? act.key : player.id;
        if (this.state.trivAnswers[ansKey] !== undefined) return;
        const ms = Math.max(15, Math.round(performance.now() - this.state.openedAt));
        this.state.trivAnswers[ansKey] = { index: Number(msg.index), ms, responderName: player.name };
        if (window.PartyAudio) window.PartyAudio.playVote();
        this._markDeskReact(player.id, "✅", "desk-answered");
        this.syncPlayer(player);

        const needed = this.state.trivParty ? players.length : 1;
        const done = Object.keys(this.state.trivAnswers).length;
        const el = document.getElementById("triv-progress");
        if (el && this.state.trivParty) el.textContent = `⚡ ${done} / ${needed} respuestas recibidas`;
        if (done >= needed) {
          setTimeout(() => { if (this.phase === "TRIV_QUESTION") this.revealTrivialQuestion(); }, 320);
        }
      }
    }

    revealTrivialQuestion() {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "TRIV_REVEAL";
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");

      const q = this.state.currentQ;
      const cat = this.state.currentCat || TRIVIAL_CATS[0];
      const players = this.host.getActivePlayers();
      const act = this._getPregActiveMeta();
      const prevScores = this.state.prevScores || {};
      const deltas = {};
      const charStates = {};
      let headline = "";
      let isOk = false;
      let winnerIds = null;
      let triggerCrownChoice = false;

      if (this.state.trivParty) {
        const maxMs = (this.state.roundDurationSec || 20) * 1000;
        const entries = Object.entries(this.state.trivAnswers)
          .map(([pid, d]) => ({ player: this.host.getPlayerById(pid), ...d }))
          .filter((e) => e.player)
          .sort((a, b) => a.ms - b.ms);
        const correct = entries.filter((e) => e.index === q.answer);
        correct.forEach((e, rank) => {
          const speedRatio = Math.max(0, Math.min(1, 1 - e.ms / maxMs));
          const pts = Math.round(120 + speedRatio * 180 + (rank === 0 ? 40 : 0));
          e.player.score += pts;
          deltas[e.player.id] = pts;
          charStates[e.player.id] = "win";
        });
        entries.filter((e) => e.index !== q.answer).forEach((e) => (charStates[e.player.id] = "fail"));
        isOk = correct.length > 0;
        headline = isOk ? `🎉 ¡${correct.length} acierto(s) en ${cat.icon} ${cat.name}!` : `❌ ¡Nadie acertó esta pregunta de ${cat.name}!`;
      } else {
        const ans = this.state.trivAnswers[act.key];
        if (ans && ans.index === q.answer) {
          isOk = true;
          act.members.forEach((m) => (charStates[m.id] = "win"));
          const pts = this.state.isCrownMatch ? 200 : 100;
          if (this.state.trivTeams) {
            this.state.teamScores[act.key] = (this.state.teamScores[act.key] || 0) + pts;
            act.members.forEach((m) => { m.score += pts; deltas[m.id] = pts; });
          } else {
            act.player.score += pts;
            deltas[act.player.id] = pts;
          }

          if (this.state.isCrownMatch) {
            const owned = this.state.crowns[act.key] || [];
            if (!owned.includes(cat.id)) owned.push(cat.id);
            this.state.crowns[act.key] = owned;
            if (owned.length >= this.state.targetCrowns) {
              winnerIds = act.members.map((m) => m.id);
              headline = `👑 ¡${act.avatar} ${escapeHtml(act.name).toUpperCase()} COMPLETÓ LAS ${this.state.targetCrowns} CORONAS Y GANA PREGUNTADOS!`;
            } else {
              headline = `👑 ¡CORONA DE ${cat.short.toUpperCase()} PARA ${act.avatar} ${escapeHtml(act.name)}! (${owned.length}/${this.state.targetCrowns}) · ¡Repite turno!`;
            }
          } else {
            const nextMeter = ((this.state.crownMeter && this.state.crownMeter[act.key]) || 0) + 1;
            if (nextMeter >= 3) {
              this.state.crownMeter[act.key] = 0;
              triggerCrownChoice = true;
              headline = `🔥 ¡3 ACIERTOS SEGUIDOS DE ${act.avatar} ${escapeHtml(act.name)}! ¡ELIGE CORONA O RETA A DUELO!`;
            } else {
              this.state.crownMeter[act.key] = nextMeter;
              headline = `✅ ¡CORRECTO, ${act.avatar} ${escapeHtml(act.name)}! Barra Corona: ${nextMeter}/3 ⭐ · ¡Repite turno!`;
            }
          }
        } else {
          isOk = false;
          act.members.forEach((m) => (charStates[m.id] = "fail"));
          this.state.crownMeter[act.key] = 0;
          if (this.state.trivTeams) {
            this.state.activeTeam = this.state.activeTeam === "red" ? "blue" : "red";
            const nxtLbl = this.state.activeTeam === "red" ? "🔴 Equipo Rojo" : "🔵 Equipo Azul";
            headline = `❌ ¡Falló ${act.avatar} ${escapeHtml(act.name)}! Barra reiniciada · Turno para ${nxtLbl}`;
          } else {
            this.state.turnIdx = (this.state.turnIdx + 1) % players.length;
            const nextP = players[this.state.turnIdx];
            headline = `❌ ¡Falló ${escapeHtml(act.name)}! Barra reiniciada · Pasa turno a ${escapeHtml(nextP.name)}`;
          }
        }
      }

      if (isOk) {
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(winnerIds || triggerCrownChoice ? 76 : 45, 0.5, 0.38, [cat.color, "#ffd23f", "#10b981", "#fff"]);
      } else {
        if (window.PartyAudio) window.PartyAudio.playWrong();
        if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.36)");
      }

      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const letters = ["A", "B", "C", "D"];
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage ${!isOk ? "stage-fail-shake" : ""}" style="border-color:${cat.color};">
          <div class="result-headline ${isOk ? "ok" : "bad"}">${headline}</div>
          <div class="buzz-options-grid">
            ${q.options
              .map((opt, idx) => `<div class="buzz-opt ${colors[idx]} ${idx === q.answer ? "correct" : "dim"}"><span class="opt-letter">${letters[idx]}</span>${escapeHtml(opt)}</div>`)
              .join("")}
          </div>
          ${this.state.trivTeams ? this._renderCrownsStrip() : this._renderRevealRankingHtml(prevScores, deltas, charStates)}
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">
              ${winnerIds ? "🏆 ¡Ver Podio del Campeón!" : triggerCrownChoice ? "👑 ¡Elegir Corona o Duelo!" : this.state.trivParty && this.round >= this.maxRounds ? "🏆 ¡Ver Podio Final!" : "🎡 Siguiente giro ▶"}
            </button>
          </div>
        </div>
      `;
      if (!this.state.trivTeams) this._runRevealAnimations();
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => {
        if (winnerIds) this.showPodium(false, winnerIds);
        else if (triggerCrownChoice) this.showPregCrownChoice("¡3 ACIERTOS SEGUIDOS! BARRA DE CORONA LLENA");
        else this.showTrivialWheel();
      };
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 1C. TRIVIAL TABLERO (GRAN TABLERO CIRCULAR CON ICONOS + DADO + QUESITOS) ====================
    _buildTPBoardGraph() {
      // Classic Trivial Pursuit topology on a spacious 560x560 canvas (center 280,280):
      // Node 0: Center Hub (280, 280)
      // Nodes 1..30: 6 spokes x 5 spaces (s=0..5, k=0..4 -> id = 1 + s*5 + k)
      // Nodes 31..72: 42 outer ring spaces (i=0..41 -> id = 31 + i), HQ at i%7===0, RollAgain at i%7===2 or 5
      const CX = 280;
      const CY = 280;
      const nodes = {};
      const addNode = (id, x, y, type, catId = null, label = "", ang = 0) => {
        nodes[id] = { id, x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), type, catId, label, ang, neighbors: [] };
      };
      const connect = (a, b) => {
        if (!nodes[a].neighbors.includes(b)) nodes[a].neighbors.push(b);
        if (!nodes[b].neighbors.includes(a)) nodes[b].neighbors.push(a);
      };

      addNode(0, CX, CY, "center", null, "⭐ CENTRO", 0);

      const spokeRadii = [72, 108, 144, 180, 212];
      for (let s = 0; s < 6; s++) {
        const ang = ((s * 60 - 90) * Math.PI) / 180;
        for (let k = 0; k < 5; k++) {
          const id = 1 + s * 5 + k;
          const r = spokeRadii[k];
          const cat = TRIVIAL_CATS[(s + k + 1) % 6];
          addNode(id, CX + r * Math.cos(ang), CY + r * Math.sin(ang), "cat", cat.id, `${cat.icon} ${cat.short}`, ang);
          if (k === 0) connect(0, id);
          else connect(id - 1, id);
        }
      }

      const ringR = 244;
      for (let i = 0; i < 42; i++) {
        const id = 31 + i;
        const ang = ((i * (360 / 42) - 90) * Math.PI) / 180;
        const x = CX + ringR * Math.cos(ang);
        const y = CY + ringR * Math.sin(ang);
        const rem = i % 7;
        if (rem === 0) {
          const s = i / 7;
          const cat = TRIVIAL_CATS[s];
          addNode(id, x, y, "hq", cat.id, `🧀 QUESITO ${cat.short}`, ang);
        } else if (rem === 2 || rem === 5) {
          addNode(id, x, y, "roll", null, "🎲 Volver a tirar", ang);
        } else {
          const cat = TRIVIAL_CATS[(i + Math.floor(i / 7)) % 6];
          addNode(id, x, y, "cat", cat.id, `${cat.icon} ${cat.short}`, ang);
        }
      }

      for (let i = 0; i < 42; i++) {
        connect(31 + i, 31 + ((i + 1) % 42));
        if (i % 7 === 0) {
          const s = i / 7;
          connect(31 + i, 5 + s * 5); // Outer spoke joins HQ
        }
      }
      return nodes;
    }

    _getTPReachable(startId, steps) {
      const g = this.state.tpBoard;
      const results = new Set();
      const dfs = (curr, prev, left) => {
        if (left === 0) {
          results.add(curr);
          return;
        }
        const nbs = g[curr].neighbors;
        for (const nxt of nbs) {
          if (nxt === prev) continue; // Official rule: no backtracking in same move
          dfs(nxt, curr, left - 1);
        }
      };
      dfs(startId, -1, steps);
      return Array.from(results);
    }

    startTrivialBoard(mode = "classic6", diffs = [1, 2, 3, 4]) {
      this.state.tpBoard = this._buildTPBoardGraph();
      this.state.trivDecks = this._buildTrivialDecks(diffs);
      this.state.tpTargetWedges = mode === "express4" ? 4 : 6;
      this.state.tpTurnIdx = 0;
      this.state.tpPos = {};
      this.state.tpWedges = {};
      this.state.tpRolling = false;
      this.state.tpDice = null;
      this.state.tpValidMoves = [];
      this.state.tpShowRankOverlay = false;
      this.host.getActivePlayers().forEach((p) => {
        this.state.tpPos[p.id] = 0; // Everyone starts in the Center Hub!
        this.state.tpWedges[p.id] = [];
      });
      this.showTPBoard("¡Todos empiezan en ⭐ CENTRO! Tira el dado para salir por cualquier radio.");
    }

    _renderTPBoardSvg(highlightMoves = []) {
      const CX = 280;
      const CY = 280;
      const g = this.state.tpBoard;
      const players = this.host.getActivePlayers();
      const activeP = players[this.state.tpTurnIdx % players.length] || players[0];
      const activeNode = g[this.state.tpPos[activeP.id] || 0] || g[0];
      const catColor = (cid) => (TRIVIAL_CATS.find((c) => c.id === cid) || { color: "#94a3b8" }).color;
      const catIcon = (cid) => (TRIVIAL_CATS.find((c) => c.id === cid) || { icon: "★" }).icon;

      // Wheel frame: bold outer ring track + 6 crisp spokes
      let linesSvg = `
        <circle cx="${CX}" cy="${CY}" r="244" fill="none" stroke="rgba(251,191,36,0.22)" stroke-width="34"/>
        <circle cx="${CX}" cy="${CY}" r="244" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="2" stroke-dasharray="6 6"/>
      `;
      for (let s = 0; s < 6; s++) {
        const ang = ((s * 60 - 90) * Math.PI) / 180;
        const x2 = (CX + 244 * Math.cos(ang)).toFixed(1);
        const y2 = (CY + 244 * Math.sin(ang)).toFixed(1);
        linesSvg += `<line x1="${CX}" y1="${CY}" x2="${x2}" y2="${y2}" stroke="rgba(251,191,36,0.2)" stroke-width="26" stroke-linecap="round"/>`;
      }

      // Draw all 73 spaces — EVERY SINGLE SPACE HAS ITS CLEAR CATEGORY LOGO!
      let nodesSvg = "";
      Object.values(g).forEach((n) => {
        if (n.type === "center") {
          // 6-color ring around Center Hub
          const rimSlices = TRIVIAL_CATS.map((c, idx) => {
            const a0 = ((idx * 60 - 90) * Math.PI) / 180;
            const a1 = (((idx + 1) * 60 - 90) * Math.PI) / 180;
            const x0 = (CX + 41 * Math.cos(a0)).toFixed(1);
            const y0 = (CY + 41 * Math.sin(a0)).toFixed(1);
            const x1 = (CX + 41 * Math.cos(a1)).toFixed(1);
            const y1 = (CY + 41 * Math.sin(a1)).toFixed(1);
            return `<path d="M${CX},${CY} L${x0},${y0} A41,41 0 0,1 ${x1},${y1} Z" fill="${c.color}" opacity="0.88"/>`;
          }).join("");
          nodesSvg += `
            ${rimSlices}
            <circle cx="${CX}" cy="${CY}" r="33" fill="#0d1740" stroke="#ffd23f" stroke-width="3.5"/>
            <text x="${CX}" y="${CY + 4}" text-anchor="middle" font-size="24">⭐</text>
            <text x="${CX}" y="${CY + 21}" text-anchor="middle" fill="#fde68a" font-size="8.5" font-weight="900" letter-spacing="0.8">CENTRO</text>
          `;
        } else if (n.type === "hq") {
          // Big Quesito HQ Medallion + floating 🧀 badge on outer edge!
          const bx = (CX + 271 * Math.cos(n.ang)).toFixed(1);
          const by = (CY + 271 * Math.sin(n.ang)).toFixed(1);
          nodesSvg += `
            <circle cx="${n.x}" cy="${n.y}" r="23.5" fill="${catColor(n.catId)}" stroke="#ffd23f" stroke-width="4"/>
            <circle cx="${n.x}" cy="${n.y}" r="19" fill="none" stroke="#ffffff" stroke-width="1.8" opacity="0.9"/>
            <text x="${n.x}" y="${n.y + 7.5}" text-anchor="middle" font-size="21">${catIcon(n.catId)}</text>
            <circle cx="${bx}" cy="${by}" r="10.5" fill="#071130" stroke="#ffd23f" stroke-width="2"/>
            <text x="${bx}" y="${Number(by) + 4}" text-anchor="middle" font-size="11">🧀</text>
          `;
        } else if (n.type === "roll") {
          nodesSvg += `
            <circle cx="${n.x}" cy="${n.y}" r="14.5" fill="#fef08a" stroke="#b45309" stroke-width="2.6"/>
            <text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15">🎲</text>
          `;
        } else {
          nodesSvg += `
            <circle cx="${n.x}" cy="${n.y}" r="14.5" fill="${catColor(n.catId)}" stroke="#071130" stroke-width="2.2"/>
            <text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="14">${catIcon(n.catId)}</text>
          `;
        }
      });

      // Faint dashed guide lines + big glowing A, B, C... destination markers!
      let guidesSvg = "";
      let movesSvg = "";
      highlightMoves.forEach((m) => {
        const n = g[m.nodeId];
        if (!n) return;
        guidesSvg += `<line x1="${activeNode.x}" y1="${activeNode.y}" x2="${n.x}" y2="${n.y}" stroke="#ffd23f" stroke-width="2.6" stroke-dasharray="6 5" opacity="0.55"/>`;
        const lx = n.id === 0 ? CX : (n.x + 22 * Math.cos(n.ang || -Math.PI / 2)).toFixed(1);
        const ly = n.id === 0 ? CY - 34 : (n.y + 22 * Math.sin(n.ang || -Math.PI / 2)).toFixed(1);
        const targetR = n.type === "hq" ? 27 : n.type === "center" ? 44 : 19.5;
        movesSvg += `
          <g class="tp-dest-g">
            <circle cx="${n.x}" cy="${n.y}" r="${targetR}" fill="rgba(255,210,63,0.22)" stroke="#ffffff" stroke-width="4" class="tp-dest-pulse"/>
            <circle cx="${n.x}" cy="${n.y}" r="${targetR + 3}" fill="none" stroke="#ffd23f" stroke-width="2.5" class="tp-dest-pulse"/>
            <circle cx="${lx}" cy="${ly}" r="14" fill="#ffd23f" stroke="#071130" stroke-width="3"/>
            <text x="${lx}" y="${Number(ly) + 5.2}" text-anchor="middle" fill="#071130" font-size="15" font-weight="900">${m.letter}</text>
          </g>
        `;
      });

      // Draw player pawns cleanly around space edge so logos stay legible!
      const byNode = {};
      players.forEach((p) => {
        const nid = this.state.tpPos[p.id] || 0;
        if (!byNode[nid]) byNode[nid] = [];
        byNode[nid].push(p);
      });
      let pawnsSvg = "";
      Object.entries(byNode).forEach(([nid, list]) => {
        const n = g[nid];
        if (!n) return;
        list.forEach((p, idx) => {
          const isAct = activeP && p.id === activeP.id;
          const spread = list.length > 1 ? 14 : 0;
          const a = (idx / list.length) * Math.PI * 2 - Math.PI / 2;
          const px = (n.x + spread * Math.cos(a)).toFixed(1);
          const py = (n.y + spread * Math.sin(a)).toFixed(1);
          pawnsSvg += `
            ${isAct ? `<circle cx="${px}" cy="${py}" r="17.5" fill="none" stroke="#ffd23f" stroke-width="3.5" class="tp-dest-pulse"/>` : ""}
            <circle cx="${px}" cy="${py}" r="${isAct ? 13 : 10}" fill="${p.color}" stroke="#ffffff" stroke-width="${isAct ? 3.2 : 2.2}"/>
            <text x="${px}" y="${Number(py) + 4.5}" text-anchor="middle" fill="#fff" font-size="${isAct ? 12.5 : 10}" font-weight="900">${escapeHtml((p.name || "P")[0].toUpperCase())}</text>
          `;
        });
      });

      return `
        <svg class="tp-board-svg" viewBox="-16 -16 592 592">
          <defs>
            <radialGradient id="tpBgGrad" cx="50%" cy="50%" r="52%">
              <stop offset="0%" stop-color="#172d6e"/>
              <stop offset="100%" stop-color="#071130"/>
            </radialGradient>
          </defs>
          <circle cx="${CX}" cy="${CY}" r="276" fill="url(#tpBgGrad)" stroke="#fbbf24" stroke-width="4" opacity="0.96"/>
          ${linesSvg}
          ${guidesSvg}
          ${nodesSvg}
          ${pawnsSvg}
          ${movesSvg}
        </svg>
      `;
    }

    _renderTPActivePlayerCompact(activeP) {
      const wedges = (this.state.tpWedges && this.state.tpWedges[activeP.id]) || [];
      const readyFinal = wedges.length >= this.state.tpTargetWedges;
      return `
        <div class="tp-active-mini" style="--pcol:${activeP.color}">
          <div class="tp-active-head">
            <span class="tp-pawn-dot" style="background:${activeP.color};">${escapeHtml((activeP.name || "P")[0].toUpperCase())}</span>
            <strong class="tp-active-name">${escapeHtml(activeP.name)}</strong>
            <span class="tp-active-cnt">${readyFinal ? "⭐ ¡AL CENTRO!" : `🧀 ${wedges.length}/${this.state.tpTargetWedges}`}</span>
          </div>
          <div class="triv-crown-dots tp-mini-dots">
            ${TRIVIAL_CATS.map((c) => `<span class="triv-c-dot ${wedges.includes(c.id) ? "owned" : ""}" style="--ccol:${c.color}" title="${c.name}">${c.icon}</span>`).join("")}
          </div>
        </div>
      `;
    }

    _renderTPMiniLegend() {
      return `
        <div class="tp-mini-legend">
          ${TRIVIAL_CATS.map((c) => `<span class="tp-leg-tag" style="--ccol:${c.color}">${c.icon} ${c.short}</span>`).join("")}
          <span class="tp-leg-tag" style="--ccol:#d97706">🧀 Sede</span>
          <span class="tp-leg-tag" style="--ccol:#ca8a04">🎲 Repetir</span>
        </div>
      `;
    }

    _renderTPPlayersStrip() {
      const players = this.host.getActivePlayers().slice().sort((a, b) => {
        const wa = ((this.state.tpWedges && this.state.tpWedges[a.id]) || []).length;
        const wb = ((this.state.tpWedges && this.state.tpWedges[b.id]) || []).length;
        return wb - wa || (b.score || 0) - (a.score || 0);
      });
      const activeP = this.host.getActivePlayers()[this.state.tpTurnIdx % Math.max(1, players.length)];
      return `
        <div class="triv-players-col tp-rank-list">
          ${players.map((p, rank) => {
            const wedges = (this.state.tpWedges && this.state.tpWedges[p.id]) || [];
            const isTurn = activeP && activeP.id === p.id;
            const readyFinal = wedges.length >= this.state.tpTargetWedges;
            return `
              <div class="triv-p-row focusable ${isTurn ? "active-turn" : ""}" tabindex="0" style="--pcol:${p.color}">
                <span class="tp-pawn-dot" style="background:${p.color};">${rank + 1}</span>
                <div class="triv-p-info">
                  <div class="triv-p-name">
                    <span>${isTurn ? "▶ " : ""}${escapeHtml(p.name)}</span>
                    <span class="triv-p-pts">${readyFinal ? "⭐ ¡AL CENTRO!" : `🧀 ${wedges.length}/${this.state.tpTargetWedges}`} · ${p.score} pts</span>
                  </div>
                  <div class="triv-crown-dots">
                    ${TRIVIAL_CATS.map((c) => `<span class="triv-c-dot ${wedges.includes(c.id) ? "owned" : ""}" style="--ccol:${c.color}">${c.icon}</span>`).join("")}
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    _bindTPRankToggle() {
      const btn = document.getElementById("btn-tp-rank-toggle");
      const box = document.getElementById("tp-rank-drawer");
      if (!btn || !box) return;
      btn.onclick = () => {
        const open = box.classList.toggle("hidden");
        btn.textContent = open ? "📊 Ranking y Quesitos" : "✖ Cerrar Ranking";
      };
    }

    showTPBoard(statusMsg = "") {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "TP_ROLL";
      this.state.tpRolling = false;
      this.state.tpValidMoves = [];

      const players = this.host.getActivePlayers();
      const activeP = players[this.state.tpTurnIdx % players.length] || players[0];
      const wedges = this.state.tpWedges[activeP.id] || [];
      this.setRoundBadge(`🎲 Turno: ${activeP.name} · 🧀 ${wedges.length}/${this.state.tpTargetWedges}`);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");

      this.stageEl.innerHTML = `
        <div class="game-card tp-board-stage">
          <div class="tp-board-left">
            ${this._renderTPBoardSvg([])}
          </div>
          <div class="tp-board-right">
            ${this._renderTPActivePlayerCompact(activeP)}
            <div class="tp-dice-row">
              <div class="tp-dice-box" id="tp-dice-box">${this.state.tpDice || "🎲"}</div>
              <div class="tp-dice-info">
                <div class="tp-status-txt" id="tp-status-txt">${escapeHtml(statusMsg || `Tira el dado desde el móvil de ${activeP.name} o la TV`)}</div>
                <button class="tv-btn primary focusable" id="btn-tp-roll" data-autofocus="true">🎲 ¡Tirar Dado!</button>
              </div>
            </div>
            ${this._renderTPMiniLegend()}
            <button class="tv-btn ghost sm focusable" id="btn-tp-rank-toggle">📊 Ranking y Quesitos</button>
            <div class="tp-rank-drawer hidden" id="tp-rank-drawer">${this._renderTPPlayersStrip()}</div>
          </div>
        </div>
      `;

      this.broadcastAllMobileStates();
      document.getElementById("btn-tp-roll").onclick = () => this.rollTrivialDice();
      this._bindTPRankToggle();
      window.PartyDPad.setScope("#screen-game", true);

      if (activeP && activeP.bot) {
        this.scheduleBot(1500, () => {
          if (this.phase === "TP_ROLL" && !this.state.tpRolling) this.rollTrivialDice();
        });
      }
    }

    rollTrivialDice() {
      if (this.phase !== "TP_ROLL" || this.state.tpRolling) return;
      this.clearTimers();
      this.state.tpRolling = true;
      const btn = document.getElementById("btn-tp-roll");
      if (btn) btn.disabled = true;

      const finalDie = 1 + Math.floor(Math.random() * 6);
      this.state.tpDice = finalDie;
      const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
      const box = document.getElementById("tp-dice-box");
      const st = document.getElementById("tp-status-txt");
      if (st) st.textContent = "🎲 ¡Tirando el dado...!";

      this.broadcastAllMobileStates();
      [0, 90, 190, 310, 450, 620, 820].forEach((ms, i) => {
        this.scheduleBot(ms, () => {
          if (window.PartyAudio) window.PartyAudio.playTick(false);
          if (box) box.textContent = faces[(finalDie + i) % 6];
        });
      });

      this.transitionTimer = setTimeout(() => {
        if (!this.active) return;
        if (window.PartyAudio) window.PartyAudio.playSelect();
        if (box) box.textContent = `${finalDie}`;
        this.showTPMoveOptions(finalDie);
      }, 1000);
    }

    showTPMoveOptions(die) {
      this.clearTimers();
      this.phase = "TP_MOVE";
      const players = this.host.getActivePlayers();
      const activeP = players[this.state.tpTurnIdx % players.length] || players[0];
      const curNodeId = this.state.tpPos[activeP.id] || 0;
      const myWedges = this.state.tpWedges[activeP.id] || [];
      const hasAllWedges = myWedges.length >= this.state.tpTargetWedges;

      const nodeIds = this._getTPReachable(curNodeId, die);
      const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
      const moves = nodeIds.slice(0, 10).map((nid, i) => {
        const n = this.state.tpBoard[nid];
        const cat = n.catId ? TRIVIAL_CATS.find((c) => c.id === n.catId) : null;
        let label = n.label;
        let color = cat ? cat.color : n.type === "roll" ? "#f59e0b" : "#fbbf24";
        if (n.type === "center") label = hasAllWedges ? "⭐ CENTRO (¡FINAL!)" : "⭐ CENTRO (Aleatoria)";
        else if (n.type === "hq" && myWedges.includes(n.catId)) label = `${cat.icon} Sede ${cat.short} (ya tienes)`;
        return { letter: letters[i], nodeId: nid, label, type: n.type, catId: n.catId, color };
      });
      this.state.tpValidMoves = moves;

      this.stageEl.innerHTML = `
        <div class="game-card tp-board-stage">
          <div class="tp-board-left">
            ${this._renderTPBoardSvg(moves)}
          </div>
          <div class="tp-board-right">
            ${this._renderTPActivePlayerCompact(activeP)}
            <div class="pill-badge" style="text-align:center;margin:0;">🎲 SACASTE UN ${die} · ELIGE CASILLA</div>
            <div class="tp-moves-grid">
              ${moves.map((m, i) => `
                <button class="tv-btn focusable tp-move-btn" data-move-nid="${m.nodeId}" ${i === 0 ? 'data-autofocus="true"' : ""} style="border-color:${m.color};">
                  <span class="tp-m-let">${m.letter}</span> ${escapeHtml(m.label)}
                </button>
              `).join("")}
            </div>
            <button class="tv-btn ghost sm focusable" id="btn-tp-rank-toggle">📊 Ranking y Quesitos</button>
            <div class="tp-rank-drawer hidden" id="tp-rank-drawer">${this._renderTPPlayersStrip()}</div>
          </div>
        </div>
      `;

      this.broadcastAllMobileStates();
      this.stageEl.querySelectorAll("[data-move-nid]").forEach((b) => {
        b.onclick = () => this.moveTPPlayer(Number(b.dataset.moveNid));
      });
      this._bindTPRankToggle();
      window.PartyDPad.setScope("#screen-game", true);

      if (activeP && activeP.bot) {
        this.scheduleBot(1700, () => {
          if (this.phase !== "TP_MOVE") return;
          let pick = hasAllWedges ? moves.find((m) => m.type === "center") : null;
          if (!pick) pick = moves.find((m) => m.type === "hq" && !myWedges.includes(m.catId));
          if (!pick) pick = moves.find((m) => m.type === "roll");
          if (!pick) pick = moves[Math.floor(Math.random() * moves.length)];
          if (pick) this.moveTPPlayer(pick.nodeId);
        });
      }
    }

    moveTPPlayer(destNodeId) {
      if (this.phase !== "TP_MOVE") return;
      const valid = (this.state.tpValidMoves || []).find((m) => m.nodeId === Number(destNodeId));
      if (!valid) return;

      const players = this.host.getActivePlayers();
      const activeP = players[this.state.tpTurnIdx % players.length] || players[0];
      this.state.tpPos[activeP.id] = valid.nodeId;
      const node = this.state.tpBoard[valid.nodeId];
      if (window.PartyAudio) window.PartyAudio.playSelect();

      // Official Roll-Again Space!
      if (node.type === "roll") {
        if (window.PartyFX) window.PartyFX.burst(28, 0.35, 0.5, ["#ffd23f", "#ffffff", "#38bdf8"]);
        this.showTPBoard(`🎲 ¡${activeP.name} cayó en VOLVER A TIRAR! Tira el dado de nuevo.`);
        return;
      }

      const myWedges = this.state.tpWedges[activeP.id] || [];
      const isFinal = node.type === "center" && myWedges.length >= this.state.tpTargetWedges;
      const isHQ = node.type === "hq";
      const cat = node.catId
        ? TRIVIAL_CATS.find((c) => c.id === node.catId)
        : TRIVIAL_CATS[Math.floor(Math.random() * TRIVIAL_CATS.length)];

      this.startTPQuestion(cat, isHQ, isFinal);
    }

    startTPQuestion(cat, isHQ, isFinal) {
      this.clearTimers();
      this._snapshotScores();
      this.state.currentCat = cat;
      this.state.tpIsHQ = Boolean(isHQ);
      this.state.tpIsFinal = Boolean(isFinal);
      this.state.currentQ = this._pullTrivialQuestion(cat.id);
      this.state.tpAnswer = null;
      this.phase = "TP_QUESTION";

      const q = this.state.currentQ;
      const players = this.host.getActivePlayers();
      const activeP = players[this.state.tpTurnIdx % players.length] || players[0];
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const letters = ["A", "B", "C", "D"];

      this.setRoundBadge(`${isFinal ? "⭐ FINAL TRIVIAL · " : isHQ ? "🧀 QUESITO · " : ""}${cat.icon} ${cat.short}`);

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage ${isFinal || isHQ ? "ps2-marquee-card" : ""}" style="border-color:${cat.color};">
          <div class="buzz-top-pills">
            ${isFinal ? `<span class="pill-badge">⭐ ¡PREGUNTA FINAL EN EL CENTRO!</span>` : isHQ ? `<span class="pill-badge">🧀 ¡CASILLA DE QUESITO!</span>` : ""}
            <span class="pill-badge" style="background:${cat.color};color:#fff;">${cat.icon} ${escapeHtml(cat.name)}</span>
            <span class="pill-badge alt">${window.PartyContent.getDiffLabel(q.diff || 1)}</span>
            <span class="pill-badge alt">Turno: ${escapeHtml(activeP.name)}</span>
          </div>
          <h2 class="game-question q-bounce">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt opt-stagger ${colors[idx]}" style="--stagger-i:${idx}"><span class="opt-letter">${letters[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          <div class="buzz-banner">
            ${isFinal
              ? `⭐ ¡Si ${escapeHtml(activeP.name)} acierta GANA EL TRIVIAL!`
              : isHQ
                ? `🧀 ¡Si ${escapeHtml(activeP.name)} acierta GANA EL QUESITO de ${cat.short} y repite turno!`
                : `🎲 Responde ${escapeHtml(activeP.name)} · Si acierta vuelve a tirar el dado`}
          </div>
          ${this._renderLiveDeskDock({ [activeP.id]: { cls: "desk-answered", badge: isFinal ? "⭐" : isHQ ? "🧀" : "🎲", charState: "react" } })}
        </div>
      `;

      this.broadcastAllMobileStates();
      if (activeP && activeP.bot) {
        this.scheduleBot(2400 + Math.random() * 1800, () => {
          if (this.phase === "TP_QUESTION") {
            const pick = Math.random() < 0.65 ? q.answer : Math.floor(Math.random() * 4);
            this._onTPAction(activeP, { action: "option", index: pick });
          }
        });
      }

      this.startTimer(this.resolveTime(22), (t) => this.setTimerBadge(t), () => this.revealTPQuestion(), true);
    }

    _onTPAction(player, msg) {
      const players = this.host.getActivePlayers();
      const activeP = players[this.state.tpTurnIdx % players.length] || players[0];
      if (!activeP || activeP.id !== player.id) return;

      if (this.phase === "TP_ROLL" && msg.action === "tp_roll") {
        this.rollTrivialDice();
      } else if (this.phase === "TP_MOVE" && msg.action === "tp_move") {
        this.moveTPPlayer(Number(msg.nodeId));
      } else if (this.phase === "TP_QUESTION" && msg.action === "option") {
        if (this.state.tpAnswer !== null) return;
        this.state.tpAnswer = Number(msg.index);
        if (window.PartyAudio) window.PartyAudio.playVote();
        this._markDeskReact(player.id, "✅", "desk-answered");
        setTimeout(() => { if (this.phase === "TP_QUESTION") this.revealTPQuestion(); }, 300);
      }
    }

    revealTPQuestion() {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "TP_REVEAL";
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");

      const q = this.state.currentQ;
      const cat = this.state.currentCat || TRIVIAL_CATS[0];
      const players = this.host.getActivePlayers();
      const activeP = players[this.state.tpTurnIdx % players.length] || players[0];
      const prevScores = this.state.prevScores || {};
      const deltas = {};
      const charStates = {};
      const isOk = this.state.tpAnswer === q.answer;
      let headline = "";
      let winnerId = null;
      let nextStatus = "";

      if (isOk) {
        charStates[activeP.id] = "win";
        if (this.state.tpIsFinal) {
          activeP.score += 500;
          deltas[activeP.id] = 500;
          winnerId = activeP.id;
          headline = `🏆 ¡${escapeHtml(activeP.name)} ACERTÓ LA FINAL EN EL CENTRO Y GANA EL TRIVIAL!`;
        } else if (this.state.tpIsHQ) {
          const w = this.state.tpWedges[activeP.id] || [];
          const gotNew = !w.includes(cat.id);
          if (gotNew) w.push(cat.id);
          this.state.tpWedges[activeP.id] = w;
          activeP.score += 200;
          deltas[activeP.id] = 200;
          const allDone = w.length >= this.state.tpTargetWedges;
          headline = gotNew
            ? `🧀 ¡QUESITO DE ${cat.short.toUpperCase()} PARA ${escapeHtml(activeP.name)}! (${w.length}/${this.state.tpTargetWedges})${allDone ? " · ⭐ ¡YA PUEDES IR AL CENTRO!" : " · ¡Vuelve a tirar!"}`
            : `✅ ¡Correcto, ${escapeHtml(activeP.name)}! (+200 pts) · ¡Vuelve a tirar el dado!`;
          nextStatus = allDone ? `⭐ ¡${activeP.name} tiene todos los quesitos! Llega al CENTRO para ganar.` : `🎲 ¡${activeP.name} acertó y vuelve a tirar!`;
        } else {
          activeP.score += 100;
          deltas[activeP.id] = 100;
          headline = `✅ ¡CORRECTO, ${escapeHtml(activeP.name)}! (+100 pts) · ¡Vuelve a tirar el dado!`;
          nextStatus = `🎲 ¡${activeP.name} acertó y repite turno!`;
        }
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(winnerId ? 85 : 46, 0.5, 0.38, [cat.color, "#ffd23f", "#10b981"]);
      } else {
        charStates[activeP.id] = "fail";
        this.state.tpTurnIdx = (this.state.tpTurnIdx + 1) % players.length;
        const nextP = players[this.state.tpTurnIdx];
        headline = `❌ ¡Falló ${escapeHtml(activeP.name)}! Pasa el turno a ${escapeHtml(nextP.name)}`;
        nextStatus = `🎲 Turno de ${nextP.name}: tira el dado`;
        if (window.PartyAudio) window.PartyAudio.playWrong();
        if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.36)");
      }

      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      const letters = ["A", "B", "C", "D"];
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage ${!isOk ? "stage-fail-shake" : ""}" style="border-color:${cat.color};">
          <div class="result-headline ${isOk ? "ok" : "bad"}">${headline}</div>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt ${colors[idx]} ${idx === q.answer ? "correct" : "dim"}"><span class="opt-letter">${letters[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">
              ${winnerId ? "🏆 ¡Ver Podio del Campeón!" : "🎲 Volver al Tablero ▶"}
            </button>
          </div>
        </div>
      `;
      this._runRevealAnimations();
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => {
        if (winnerId) this.showPodium(false, [winnerId]);
        else this.showTPBoard(nextStatus);
      };
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 2. EL IMPOSTOR (MULTI-RONDA SUPERVIVENCIA + Nº IMPOSTORES CONFIGURABLE) ====================
    startImpostorMatch(impConfig) {
      const players = this.host.getActivePlayers();
      players.forEach((p) => (p.alive = true));
      const isPop = this.gameId === "popurri";
      if (!this.state.deck || this.state.deck.length === 0) {
        this.state.deck = window.PartyContent.getPool("impostor", this.state.diffs);
      }
      const maxAllowedImp = Math.max(1, Math.floor((players.length - 1) / 2));
      let impCount = isPop ? 1 : (impConfig === "auto" ? (players.length >= 7 ? 2 : 1) : Number(impConfig) || 1);
      impCount = Math.max(1, Math.min(impCount, maxAllowedImp));

      const shuffled = shuffle(players);
      this.state.impostorIds = shuffled.slice(0, impCount).map((p) => p.id);
      this.state.card = this.state.deck.shift();
      window.PartyContent.markSeen("impostor", this.state.card);
      this.state.impSubRound = 0;
      if (!isPop) this.round = 0;
      this.nextImpostorSurvivalRound();
    }

    nextImpostorSurvivalRound() {
      this.clearTimers();
      const isPop = this.gameId === "popurri";
      this.state.impSubRound = (this.state.impSubRound || 0) + 1;
      if (!isPop) this.round++;
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      const aliveImp = alive.filter((p) => this.state.impostorIds.includes(p.id)).length;
      const aliveInn = alive.length - aliveImp;

      this.state.votes = {};
      this.state.turnOrder = shuffle(alive);
      this.phase = "IMP_ROLES";
      this.setRoundBadge(
        isPop
          ? `Popurrí ${this.round}/${this.maxRounds} · 🕵️ El Impostor`
          : `Ronda ${this.round} · 😇 ${aliveInn} vs 🕵️ ${aliveImp}`
      );

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="pill-badge">🕵️ ${isPop ? "IMPOSTOR EXPRÉS" : `RONDA ${this.round}`} · ${aliveInn} Inocentes vivos vs ${aliveImp} Impostor${aliveImp > 1 ? "es" : ""}</div>
          <h2 class="stage-title">${this.state.impSubRound === 1 ? "¡Mirad vuestros móviles y dad una pista!" : "¡Nueva ronda de pistas entre supervivientes!"}</h2>
          <p class="stage-sub">${isPop ? "1 ronda rápida de pistas y expulsión · Inocentes +180 pts · Impostor +220 pts." : "Dad una pista sin regalar la palabra · Los Impostores ganan si igualan a los inocentes."}</p>
          <div class="turn-chips">
            ${this.state.turnOrder.map((p, i) => `<div class="turn-chip" style="--pcol:${p.color}"><span>${i + 1}.</span> ${p.avatar} ${escapeHtml(p.name)}</div>`).join("")}
          </div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-imp-vote" data-autofocus="true">🗳️ Pasar a Votación</button>
          </div>
        </div>
      `;
      this.setTimerBadge(null);
      this.broadcastAllMobileStates();
      document.getElementById("btn-imp-vote").onclick = () => this.startImpostorVote();
      window.PartyDPad.setScope("#screen-game", true);
      if (this.state.customTime > 0) {
        this.startTimer(this.resolveTime(isPop ? 48 : 65), (t) => this.setTimerBadge(t), () => this.startImpostorVote(), false);
      }
    }

    startImpostorVote() {
      this.clearTimers();
      this.phase = "IMP_VOTE";
      this.state.votes = {};
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">🗳️</div>
          <h2 class="stage-title">¡HORA DE EXPULSAR A UN SOSPECHOSO!</h2>
          <p class="stage-sub">Votad desde el móvil quién creéis que es un Impostor.</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${alive.length} votos</div>
          <div class="stage-actions">
            <button class="tv-btn secondary focusable" id="btn-imp-reveal" data-autofocus="true">Cerrar votación ahora</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();

      alive.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(1800 + Math.random() * 3500, () => {
          if (this.phase === "IMP_VOTE") {
            const targets = alive.filter((p) => p.id !== bot.id);
            const pick = targets[Math.floor(Math.random() * targets.length)];
            if (pick) this._onImpostorAction(bot, { action: "vote", targetId: pick.id });
          }
        });
      });

      this.setTimerBadge(null);
      document.getElementById("btn-imp-reveal").onclick = () => this.revealImpostorEjection();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _onImpostorAction(player, msg) {
      if (this.phase === "IMP_VOTE" && msg.action === "vote" && player.alive !== false) {
        this.state.votes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
        const total = Object.keys(this.state.votes).length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${alive.length} votos`;
        if (window.PartyAudio) window.PartyAudio.playVote();
        if (total >= alive.length) this.revealImpostorEjection();
      }
    }

    revealImpostorEjection() {
      this.clearTimers();
      this.phase = "IMP_RESULT";
      this.setTimerBadge(null);
      if (window.PartyAudio) { window.PartyAudio.setMusicMode("lobby"); window.PartyAudio.playEject(); }

      const counts = {};
      Object.values(this.state.votes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      let topId = null, topVotes = 0;
      for (const [tid, c] of Object.entries(counts)) {
        if (c > topVotes) { topVotes = c; topId = tid; }
      }

      let ejectText = "Empate o sin votos — nadie fue expulsado esta ronda.";
      let wasImp = false;
      if (topId) {
        const ejected = this.host.getPlayerById(topId);
        if (ejected) {
          ejected.alive = false;
          wasImp = this.state.impostorIds.includes(ejected.id);
          ejectText = `${ejected.avatar} ${ejected.name} ha sido expulsado... ¡Y ERA ${wasImp ? "🕵️ IMPOSTOR!" : "😇 INOCENTE!"}`;
        }
      }

      // Check exact survival win conditions!
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      const aliveImp = alive.filter((p) => this.state.impostorIds.includes(p.id)).length;
      const aliveInn = alive.length - aliveImp;

      const impostorsWin = aliveImp >= aliveInn && aliveImp > 0;
      const innocentsWin = aliveImp === 0;

      if (this.gameId === "popurri" || impostorsWin || innocentsWin) {
        const isPop = this.gameId === "popurri";
        const innPts = isPop ? 180 : 200;
        const impPts = isPop ? 220 : 300;
        const impostors = this.state.impostorIds.map((id) => this.host.getPlayerById(id)).filter(Boolean);
        // Reset alive flags so subsequent Popurrí rounds have everyone active!
        if (isPop) this.host.getActivePlayers().forEach((p) => (p.alive = true));
        if (innocentsWin) {
          if (window.PartyAudio) window.PartyAudio.playWin();
          this.host.getActivePlayers().forEach((p) => { if (!this.state.impostorIds.includes(p.id)) p.score += innPts; });
        } else {
          if (window.PartyAudio) window.PartyAudio.playWrong();
          impostors.forEach((p) => (p.score += impPts));
        }

        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="stage-sub">${escapeHtml(ejectText)}</div>
            <div class="result-headline ${innocentsWin ? "ok" : "bad"}">
              ${innocentsWin ? `🎉 ¡VICTORIA DE LOS INOCENTES! (+${innPts} pts)` : `😈 ¡VICTORIA DE LOS IMPOSTORES! (+${impPts} pts)`}
            </div>
            <h2 class="stage-title">Impostores: ${impostors.map((p) => `${p.avatar} ${escapeHtml(p.name)}`).join(", ")}</h2>
            <div class="secret-reveal-box">Palabra secreta: <strong>${escapeHtml(this.state.card.word)}</strong></div>
            <div class="stage-actions">
              <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">${isPop ? "Siguiente ronda ▶" : "Ver Podio 🏆"}</button>
            </div>
          </div>
        `;
        this.broadcastAllMobileStates();
        document.getElementById("btn-game-next").onclick = () =>
          isPop ? this.nextPopurriRound() : this.showPodium();
        window.PartyDPad.setScope("#screen-game", true);
        return;
      }

      // Game continues!
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="result-headline ${wasImp ? "ok" : "bad"}">${escapeHtml(ejectText)}</div>
          <h2 class="stage-title">¡La partida continúa!</h2>
          <p class="stage-sub">Quedan <strong>${aliveInn} Inocente(s)</strong> y <strong>${aliveImp} Impostor(es)</strong> en juego.</p>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-imp-continue" data-autofocus="true">Siguiente ronda de pistas ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-imp-continue").onclick = () => this.nextImpostorSurvivalRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 3. ¿QUIÉN ES MÁS PROBABLE? ====================
    nextMostLikelyRound() {
      this.clearTimers();
      this._snapshotScores();
      const isPop = this.gameId === "popurri";
      if (!isPop) {
        this.round++;
        if (this.round > this.maxRounds) return this.showPodium();
      }
      if (!this.state.deck || this.state.deck.length === 0) {
        this.state.deck = window.PartyContent.getPool("most_likely", this.state.diffs);
      }
      this.state.prompt = this.state.deck.shift();
      window.PartyContent.markSeen("most_likely", this.state.prompt);
      this.state.votes = {};
      this.phase = "ML_VOTE";
      this.setRoundBadge(isPop ? `Popurrí ${this.round}/${this.maxRounds} · 👉 Más Probable` : `Ronda ${this.round} / ${this.maxRounds}`);
      const allPlayers = this.host.getActivePlayers();

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="pill-badge">${this.state.prompt.spicy ? "🌶️ Picante" : window.PartyContent.getGenBadge(this.state.prompt.gen)}</div>
          <h2 class="game-question q-bounce">${escapeHtml(this.state.prompt.text)}</h2>
          <div id="vote-progress" class="vote-progress-pill">0 / ${allPlayers.length} votos</div>
          ${this._renderLiveDeskDock()}
          <div class="stage-actions">
            <button class="tv-btn secondary focusable" id="btn-ml-reveal" data-autofocus="true">Mostrar resultados</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();

      allPlayers.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(1500 + Math.random() * 3500, () => {
          if (this.phase === "ML_VOTE") {
            const pick = allPlayers[Math.floor(Math.random() * allPlayers.length)];
            this._onMostLikelyAction(bot, { action: "vote", targetId: pick.id });
          }
        });
      });

      document.getElementById("btn-ml-reveal").onclick = () => this.revealMostLikely();
      window.PartyDPad.setScope("#screen-game", true);
      this.startTimer(this.resolveTime(22), (t) => this.setTimerBadge(t), () => this.revealMostLikely(), true);
    }

    _onMostLikelyAction(player, msg) {
      if (this.phase === "ML_VOTE" && msg.action === "vote") {
        this.state.votes[player.id] = msg.targetId;
        this.syncPlayer(player);
        this._markDeskReact(player.id, "✅", "desk-answered");
        const total = Object.keys(this.state.votes).length;
        const needed = this.host.getActivePlayers().length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${needed} votos`;
        if (window.PartyAudio) window.PartyAudio.playVote();
        if (total >= needed) {
          setTimeout(() => { if (this.phase === "ML_VOTE") this.revealMostLikely(); }, 300);
        }
      }
    }

    revealMostLikely() {
      this.clearTimers();
      this.phase = "ML_REVEAL";
      this.setTimerBadge(null);
      if (window.PartyAudio) { window.PartyAudio.setMusicMode("lobby"); window.PartyAudio.playCorrect(); }
      if (window.PartyFX) window.PartyFX.burst(42, 0.5, 0.4);

      const prevScores = this.state.prevScores || {};
      const deltas = {};
      const charStates = {};
      const counts = {};
      Object.values(this.state.votes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      const ranked = this.host.getActivePlayers().map((p) => ({ player: p, votes: counts[p.id] || 0 })).sort((a, b) => b.votes - a.votes);
      const maxV = ranked[0] ? ranked[0].votes : 0;
      const topIds = ranked.filter((r) => r.votes === maxV && maxV > 0).map((r) => r.player.id);

      const mlReward = this.gameId === "popurri" ? 160 : 100;
      for (const [voterId, targetId] of Object.entries(this.state.votes)) {
        if (topIds.includes(targetId)) {
          const vp = this.host.getPlayerById(voterId);
          if (vp) {
            vp.score += mlReward;
            deltas[vp.id] = mlReward;
            charStates[vp.id] = "win";
          }
        }
      }
      const winner = ranked[0] && ranked[0].votes > 0 ? ranked[0].player : null;
      const totalVotes = Math.max(1, Object.keys(this.state.votes).length);

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="stage-sub">${escapeHtml(this.state.prompt.text)}</div>
          <h2 class="stage-title">${winner ? `👑 ¡${escapeHtml(winner.name)} se lleva la corona!` : "Sin votos esta ronda"}</h2>
          <div class="bars-list">
            ${ranked.slice(0, 4).map((r) => `
              <div class="bar-row">
                <div class="bar-name">${r.player.avatar} ${escapeHtml(r.player.name)}</div>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.round((r.votes / totalVotes) * 100)}%; background:${r.player.color}"></div></div>
                <div class="bar-val">${r.votes}</div>
              </div>
            `).join("")}
          </div>
          ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda ▶</button>
          </div>
        </div>
      `;
      this._runRevealAnimations();
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () =>
        this.gameId === "popurri" ? this.nextPopurriRound() : this.nextMostLikelyRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 4. PUEBLO DUERME (ROLES CONFIGURABLES + FASES NOCTURNAS SECUENCIALES) ====================
    startPuebloDuerme(requestedWolves, roleToggles) {
      const players = shuffle(this.host.getActivePlayers());
      players.forEach((p) => (p.alive = true));
      const maxWolves = Math.max(1, Math.floor((players.length - 1) / 2));
      const wolfCount = Math.max(1, Math.min(requestedWolves || 1, maxWolves));

      const roles = {};
      const specialQueue = [];
      if (roleToggles.vidente) specialQueue.push({ id: "vidente", name: "Vidente", icon: "🔮", team: "pueblo", desc: "Cada noche investiga a un jugador para ver si es Lobo o del Pueblo." });
      if (roleToggles.medico) specialQueue.push({ id: "medico", name: "Médico", icon: "🩺", team: "pueblo", desc: "Cada noche protege a un jugador del ataque de los lobos." });
      if (roleToggles.cazador) specialQueue.push({ id: "cazador", name: "Cazador", icon: "🏹", team: "pueblo", desc: "Si muere, dispara inmediatamente a otro jugador antes de irse." });
      if (roleToggles.cupido) specialQueue.push({ id: "cupido", name: "Cupido", icon: "💘", team: "pueblo", desc: "La primera noche enamora a 2 jugadores: si uno muere, el otro también." });

      players.forEach((p, idx) => {
        if (idx < wolfCount) {
          roles[p.id] = { id: "lobo", name: "Lobo", icon: "🐺", team: "lobos", desc: "Por la noche eliges a quién devorar. De día disimula y sobrevive." };
        } else if (specialQueue.length > 0) {
          roles[p.id] = specialQueue.shift();
        } else {
          roles[p.id] = { id: "aldeano", name: "Aldeano", icon: "🏡", team: "pueblo", desc: "Observa, debate y vota cada día para expulsar a los lobos." };
        }
      });

      this.state.roles = roles;
      this.state.lovers = [];
      this.state.nightNum = 0;
      this.phase = "PD_ROLES";
      this.setRoundBadge("Reparto de Roles");
      this.setTimerBadge(null);

      const activeRoleNames = [...new Set(Object.values(roles).map((r) => `${r.icon} ${r.name}`))];
      this.stageEl.innerHTML = `
        <div class="game-card center-stage night-card">
          <div class="big-emoji">🌙</div>
          <h2 class="stage-title">Pueblo Duerme — Mirad vuestros roles en secreto</h2>
          <p class="stage-sub">Roles en esta partida: <strong>${activeRoleNames.join(" · ")}</strong></p>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-pd-night" data-autofocus="true">🌙 Comenzar la Noche 1</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-night").onclick = () => this.startPuebloNightSequence();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _renderNightStepper(activeStep) {
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      const steps = [];
      if (this.state.nightNum === 1 && alive.some((p) => this.state.roles[p.id].id === "cupido")) {
        steps.push({ id: "cupido", label: "💘 Cupido" });
      }
      steps.push({ id: "wolves", label: "🐺 Lobos" });
      if (alive.some((p) => this.state.roles[p.id].id === "vidente")) steps.push({ id: "seer", label: "🔮 Vidente" });
      if (alive.some((p) => this.state.roles[p.id].id === "medico")) steps.push({ id: "doctor", label: "🩺 Médico" });
      steps.push({ id: "dawn", label: "☀️ Amanecer" });
      return `<div class="night-stepper">${steps.map((s) => `<span class="ns-step ${s.id === activeStep ? "active" : ""}">${s.label}</span>`).join(" → ")}</div>`;
    }

    startPuebloNightSequence() {
      this.clearTimers();
      this.state.nightNum++;
      this.state.nightKill = {};
      this.state.nightSave = null;
      this.state.seerResult = null;
      if (window.PartyAudio) { window.PartyAudio.setMusicMode("night"); window.PartyAudio.playNight(); }

      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      const cupido = this.state.nightNum === 1 ? alive.find((p) => this.state.roles[p.id].id === "cupido") : null;
      if (cupido) this.runNightPhaseCupido(cupido);
      else this.runNightPhaseWolves();
    }

    runNightPhaseCupido(cupido) {
      this.clearTimers();
      this.phase = "PD_NIGHT_CUPIDO";
      this.state.lovers = [];
      this.setRoundBadge(`Noche 1 · Fase Cupido`);
      this.stageEl.innerHTML = `
        <div class="game-card center-stage night-card">
          ${this._renderNightStepper("cupido")}
          <div class="big-emoji">💘</div>
          <h2 class="stage-title">Fase: Cupido despierta</h2>
          <p class="stage-sub">El pueblo duerme. Cupido elige en su móvil a 2 jugadores enamorados.</p>
          <div class="stage-actions"><button class="tv-btn secondary sm focusable" id="btn-pd-skip" data-autofocus="true">Saltar fase ▶</button></div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-skip").onclick = () => this.runNightPhaseWolves();
      window.PartyDPad.setScope("#screen-game", true);
      if (cupido.bot) {
        const pair = shuffle(this.host.getActivePlayers().filter((p) => p.alive !== false)).slice(0, 2);
        this.scheduleBot(2200, () => { this.state.lovers = pair.map((p) => p.id); this.runNightPhaseWolves(); });
      }
      this.startTimer(this.resolveTime(20, 0.3, 14), (t) => this.setTimerBadge(t), () => this.runNightPhaseWolves());
    }

    runNightPhaseWolves() {
      this.clearTimers();
      this.phase = "PD_NIGHT_WOLVES";
      this.setRoundBadge(`Noche ${this.state.nightNum} · 🐺 Fase Lobos`);
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      const wolves = alive.filter((p) => this.state.roles[p.id].id === "lobo");

      this.stageEl.innerHTML = `
        <div class="game-card center-stage night-card">
          ${this._renderNightStepper("wolves")}
          <div class="big-emoji">🐺🌙</div>
          <h2 class="stage-title">Fase 1: Los Lobos despiertan</h2>
          <p class="stage-sub">Todo el pueblo mantiene los ojos cerrados. Solo los Lobos eligen víctima en su móvil.</p>
          <div class="vote-progress-pill" id="pd-phase-progress">0 / ${wolves.length} lobos han elegido</div>
          <div class="stage-actions"><button class="tv-btn secondary sm focusable" id="btn-pd-skip" data-autofocus="true">Siguiente fase ▶</button></div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-skip").onclick = () => this.advanceAfterWolves();
      window.PartyDPad.setScope("#screen-game", true);

      wolves.filter((w) => w.bot).forEach((botWolf) => {
        this.scheduleBot(2200 + Math.random() * 1500, () => {
          if (this.phase === "PD_NIGHT_WOLVES") {
            const victims = alive.filter((p) => this.state.roles[p.id].id !== "lobo");
            const pick = victims[Math.floor(Math.random() * victims.length)];
            if (pick) this._onPuebloAction(botWolf, { action: "vote", targetId: pick.id });
          }
        });
      });

      this.startTimer(this.resolveTime(22, 0.32, 14), (t) => this.setTimerBadge(t), () => this.advanceAfterWolves());
    }

    advanceAfterWolves() {
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      const seer = alive.find((p) => this.state.roles[p.id].id === "vidente");
      if (seer) this.runNightPhaseSeer(seer);
      else this.advanceAfterSeer();
    }

    runNightPhaseSeer(seer) {
      this.clearTimers();
      this.phase = "PD_NIGHT_SEER";
      this.setRoundBadge(`Noche ${this.state.nightNum} · 🔮 Fase Vidente`);
      this.stageEl.innerHTML = `
        <div class="game-card center-stage night-card">
          ${this._renderNightStepper("seer")}
          <div class="big-emoji">🔮</div>
          <h2 class="stage-title">Fase 2: La Vidente despierta</h2>
          <p class="stage-sub">Los Lobos duermen. La Vidente investiga en secreto a un jugador desde su móvil.</p>
          <div class="stage-actions"><button class="tv-btn secondary sm focusable" id="btn-pd-skip" data-autofocus="true">Siguiente fase ▶</button></div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-skip").onclick = () => this.advanceAfterSeer();
      window.PartyDPad.setScope("#screen-game", true);
      if (seer.bot) {
        this.scheduleBot(2200, () => { if (this.phase === "PD_NIGHT_SEER") this.advanceAfterSeer(); });
      }
      this.startTimer(this.resolveTime(18, 0.26, 12), (t) => this.setTimerBadge(t), () => this.advanceAfterSeer());
    }

    advanceAfterSeer() {
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      const doc = alive.find((p) => this.state.roles[p.id].id === "medico");
      if (doc) this.runNightPhaseDoctor(doc);
      else this.resolvePuebloDawn();
    }

    runNightPhaseDoctor(doc) {
      this.clearTimers();
      this.phase = "PD_NIGHT_DOCTOR";
      this.setRoundBadge(`Noche ${this.state.nightNum} · 🩺 Fase Médico`);
      this.stageEl.innerHTML = `
        <div class="game-card center-stage night-card">
          ${this._renderNightStepper("doctor")}
          <div class="big-emoji">🩺</div>
          <h2 class="stage-title">Fase 3: El Médico despierta</h2>
          <p class="stage-sub">El Médico elige en su móvil a quién proteger del ataque de esta noche.</p>
          <div class="stage-actions"><button class="tv-btn secondary sm focusable" id="btn-pd-skip" data-autofocus="true">Amanecer ▶</button></div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-skip").onclick = () => this.resolvePuebloDawn();
      window.PartyDPad.setScope("#screen-game", true);
      if (doc.bot) {
        const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
        const pick = alive[Math.floor(Math.random() * alive.length)];
        this.scheduleBot(2200, () => { if (this.phase === "PD_NIGHT_DOCTOR" && pick) this._onPuebloAction(doc, { action: "vote", targetId: pick.id }); });
      }
      this.startTimer(this.resolveTime(18, 0.26, 12), (t) => this.setTimerBadge(t), () => this.resolvePuebloDawn());
    }

    _onPuebloAction(player, msg) {
      if (this.phase === "PD_HUNTER_SHOT" && msg.action === "vote" && player.id === this.state.hunterShooterId) {
        const target = this.host.getPlayerById(msg.targetId);
        if (target) {
          target.alive = false;
          if (window.PartyAudio) window.PartyAudio.playEject();
          const msgTxt = `🏹 ¡El Cazador disparó antes de caer y se llevó a ${target.avatar} ${target.name}!`;
          if (this.checkPuebloWin(msgTxt)) return;
          this.startPuebloDayDebate(msgTxt);
        }
        return;
      }

      if (player.alive === false) return;
      const role = this.state.roles[player.id];

      if (this.phase === "PD_NIGHT_CUPIDO" && role.id === "cupido" && msg.action === "vote") {
        if (!this.state.lovers.includes(msg.targetId)) this.state.lovers.push(msg.targetId);
        this.syncPlayer(player);
        if (this.state.lovers.length >= 2) this.runNightPhaseWolves();
        return;
      }

      if (this.phase === "PD_NIGHT_WOLVES" && role.id === "lobo" && msg.action === "vote") {
        this.state.nightKill[player.id] = msg.targetId;
        this.syncPlayer(player);
        const wolves = this.host.getActivePlayers().filter((p) => p.alive !== false && this.state.roles[p.id].id === "lobo");
        const done = Object.keys(this.state.nightKill).length;
        const el = document.getElementById("pd-phase-progress");
        if (el) el.textContent = `${done} / ${wolves.length} lobos han elegido`;
        if (done >= wolves.length) setTimeout(() => this.phase === "PD_NIGHT_WOLVES" && this.advanceAfterWolves(), 900);
        return;
      }

      if (this.phase === "PD_NIGHT_SEER" && role.id === "vidente" && msg.action === "vote" && !this.state.seerResult) {
        const t = this.host.getPlayerById(msg.targetId);
        const tr = this.state.roles[msg.targetId];
        this.state.seerResult = t && tr ? `${t.name} es ${tr.id === "lobo" ? "🐺 ¡LOBO!" : "🏡 del Pueblo"}` : "Sin visión";
        this.syncPlayer(player);
        setTimeout(() => this.phase === "PD_NIGHT_SEER" && this.advanceAfterSeer(), 4000);
        return;
      }

      if (this.phase === "PD_NIGHT_DOCTOR" && role.id === "medico" && msg.action === "vote") {
        this.state.nightSave = msg.targetId;
        this.syncPlayer(player);
        setTimeout(() => this.phase === "PD_NIGHT_DOCTOR" && this.resolvePuebloDawn(), 900);
        return;
      }

      if (this.phase === "PD_VOTE" && msg.action === "vote") {
        this.state.dayVotes[player.id] = msg.targetId;
        this.syncPlayer(player);
        const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
        const done = Object.keys(this.state.dayVotes).length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${done} / ${alive.length} votos`;
        if (window.PartyAudio) window.PartyAudio.playVote();
        if (done >= alive.length) this.resolvePuebloDayVote();
      }
    }

    resolvePuebloDawn() {
      this.clearTimers();
      this.setTimerBadge(null);
      if (window.PartyAudio) { window.PartyAudio.setMusicMode("lobby"); window.PartyAudio.playDawn(); }

      const killTargets = Object.values(this.state.nightKill);
      const victimId = killTargets[0] || null;
      let headline = "☀️ ¡Amanece tranquilo! Nadie murió esta noche.";
      let deadHunter = null;

      if (victimId && victimId === this.state.nightSave) {
        headline = "🩺 ¡El Médico salvó a la víctima justo a tiempo! Nadie murió.";
      } else if (victimId) {
        const vp = this.host.getPlayerById(victimId);
        if (vp) {
          vp.alive = false;
          headline = `💀 ¡Tragedia! ${vp.avatar} ${vp.name} ha sido devorado esta noche.`;
          if (this.state.roles[vp.id].id === "cazador") deadHunter = vp;
          // Check Cupido lover heartbreak
          if (this.state.lovers && this.state.lovers.includes(vp.id)) {
            const otherId = this.state.lovers.find((id) => id !== vp.id);
            const other = this.host.getPlayerById(otherId);
            if (other && other.alive !== false) {
              other.alive = false;
              headline += ` 💔 ${other.avatar} ${other.name} muere de amor por su pareja.`;
            }
          }
        }
      }

      if (deadHunter) {
        this.phase = "PD_HUNTER_SHOT";
        this.state.hunterShooterId = deadHunter.id;
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="result-headline bad">${escapeHtml(headline)}</div>
            <div class="big-emoji">🏹</div>
            <h2 class="stage-title">¡${escapeHtml(deadHunter.name)} era el Cazador! Elige a quién disparar</h2>
          </div>
        `;
        this.broadcastAllMobileStates();
        if (deadHunter.bot) {
          const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
          if (alive[0]) this.scheduleBot(2200, () => this._onPuebloAction(deadHunter, { action: "vote", targetId: alive[0].id }));
        }
        return;
      }

      if (this.checkPuebloWin(headline)) return;
      this.startPuebloDayDebate(headline);
    }

    startPuebloDayDebate(headline) {
      this.clearTimers();
      this.phase = "PD_VOTE";
      this.state.dayVotes = {};
      const alive = this.host.getActivePlayers().filter((p) => p.alive !== false);
      this.setRoundBadge(`☀️ Día ${this.state.nightNum} · Debate y Voto`);

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="result-headline">${escapeHtml(headline)}</div>
          <h2 class="stage-title">Debatid y votad desde el móvil</h2>
          <div class="turn-chips">${alive.map((p) => `<div class="turn-chip" style="--pcol:${p.color}">${p.avatar} ${escapeHtml(p.name)}</div>`).join("")}</div>
          <div id="vote-progress" class="vote-progress-pill">0 / ${alive.length} votos</div>
          <div class="stage-actions"><button class="tv-btn primary focusable" id="btn-pd-resolve" data-autofocus="true">Cerrar votación</button></div>
        </div>
      `;
      this.broadcastAllMobileStates();
      alive.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(2500 + Math.random() * 4000, () => {
          if (this.phase === "PD_VOTE") {
            const targets = alive.filter((p) => p.id !== bot.id);
            const pick = targets[Math.floor(Math.random() * targets.length)];
            if (pick) this._onPuebloAction(bot, { action: "vote", targetId: pick.id });
          }
        });
      });
      document.getElementById("btn-pd-resolve").onclick = () => this.resolvePuebloDayVote();
      window.PartyDPad.setScope("#screen-game", true);
      this.startTimer(this.resolveTime(75), (t) => this.setTimerBadge(t), () => this.resolvePuebloDayVote());
    }

    resolvePuebloDayVote() {
      this.clearTimers();
      this.setTimerBadge(null);
      const counts = {};
      Object.values(this.state.dayVotes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      let topId = null, topV = 0;
      for (const [tid, c] of Object.entries(counts)) { if (c > topV) { topV = c; topId = tid; } }
      let msg = "No hubo mayoría. Nadie fue expulsado hoy.";
      if (topId) {
        const exp = this.host.getPlayerById(topId);
        const r = this.state.roles[topId];
        if (exp) {
          exp.alive = false;
          if (window.PartyAudio) window.PartyAudio.playEject();
          msg = `⚖️ El pueblo expulsó a ${exp.avatar} ${exp.name} — ¡Era ${r.icon} ${r.name}!`;
        }
      }
      if (this.checkPuebloWin(msg)) return;

      this.phase = "PD_TRANSITION";
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <h2 class="stage-title">${escapeHtml(msg)}</h2>
          <p class="stage-sub">Cae la oscuridad de nuevo sobre el pueblo...</p>
          <div class="stage-actions"><button class="tv-btn primary focusable" id="btn-pd-next-night" data-autofocus="true">🌙 Siguiente Noche</button></div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pd-next-night").onclick = () => this.startPuebloNightSequence();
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
          if ((villageWon && team === "pueblo") || (!villageWon && team === "lobos")) p.score += 300;
        });
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="stage-sub">${escapeHtml(lastHeadline)}</div>
            <div class="big-emoji">${villageWon ? "🏡🎉" : "🐺🔥"}</div>
            <h2 class="stage-title">${villageWon ? "¡VICTORIA DEL PUEBLO! (+300 pts)" : "¡VICTORIA DE LOS LOBOS! (+300 pts)"}</h2>
            <div class="turn-chips">
              ${this.host.getActivePlayers().map((p) => {
                const r = this.state.roles[p.id];
                return `<div class="turn-chip" style="--pcol:${p.color}">${p.avatar} ${escapeHtml(p.name)}: ${r.icon} ${r.name}</div>`;
              }).join("")}
            </div>
            <div class="stage-actions"><button class="tv-btn primary focusable" id="btn-pd-podium" data-autofocus="true">Ver Podio 🏆</button></div>
          </div>
        `;
        this.broadcastAllMobileStates();
        document.getElementById("btn-pd-podium").onclick = () => this.showPodium();
        window.PartyDPad.setScope("#screen-game", true);
        return true;
      }
      return false;
    }

    // ==================== 5. PINTURILLO & GARTIC ====================
    _renderPinturilloRanking(justScoredIds = []) {
      const players = this.host.getActivePlayers().slice().sort((a, b) => (b.score || 0) - (a.score || 0));
      const medals = ["🥇", "🥈", "🥉"];
      const gains = this.state.roundGains || {};
      const guessed = this.state.guessedIds || [];
      return players
        .map((p, idx) => {
          const isDrawer = p.id === this.state.drawerId;
          const hasGuessed = guessed.includes(p.id);
          const pop = justScoredIds.includes(p.id);
          const status = isDrawer
            ? `<span class="dr-tag draw">✏️${gains[p.id] ? ` +${gains[p.id]}` : ""}</span>`
            : hasGuessed
              ? `<span class="dr-tag ok">✅ +${gains[p.id] || ""}</span>`
              : `<span class="dr-tag wait">⏳</span>`;
          return `
            <div class="draw-rank-row focusable ${idx === 0 && p.score > 0 ? "leader" : ""} ${hasGuessed ? "guessed" : ""} ${pop ? "rank-pop" : ""}" tabindex="0" style="--pcol:${p.color}">
              <span class="dr-pos">${medals[idx] || `#${idx + 1}`}</span>
              <span class="dr-av">${this.host.renderCharHtml ? this.host.renderCharHtml(p, "xs", pop ? "win" : isDrawer ? "react" : "idle") : p.avatar}</span>
              <div class="dr-info">
                <div class="dr-name">${escapeHtml(p.name)}</div>
                <div class="dr-pts">${p.score || 0} pts</div>
              </div>
              ${status}
            </div>
          `;
        })
        .join("");
    }

    _updatePinturilloRanking(justScoredIds = []) {
      const listEl = document.getElementById("draw-rank-list");
      if (listEl) listEl.innerHTML = this._renderPinturilloRanking(justScoredIds);
    }

    nextPinturilloRound() {
      this.clearTimers();
      const isPop = this.gameId === "popurri";
      if (!isPop) {
        this.round++;
        if (this.round > this.maxRounds) return this.showPodium();
      }
      const humans = this.getHumanPlayers();
      if (!this.state.deck || this.state.deck.length === 0) {
        this.state.deck = window.PartyContent.getPool("pinturillo", this.state.diffs).filter((w) => w && w.word && !/[\s-]/.test(String(w.word).trim()));
      }
      const drawerIdx = isPop ? ((this.state.popDrawIdx++ || 0) % humans.length) : ((this.round - 1) % humans.length);
      const drawer = humans[drawerIdx];
      this.state.drawerId = drawer.id;
      this.state.word = this.state.deck.shift();
      window.PartyContent.markSeen("pinturillo", this.state.word);
      this.state.guessedIds = [];
      this.state.roundGains = {};
      this.phase = "DRAW_ACTIVE";
      this.setRoundBadge(isPop ? `Popurrí ${this.round}/${this.maxRounds} · 🎨 Pinturillo` : `Turno ${this.round} / ${this.maxRounds}`);

      this.stageEl.innerHTML = `
        <div class="game-card draw-stage">
          <div class="draw-header">
            <div class="drawer-pill" style="--pcol:${drawer.color}">🎨 Dibuja: ${drawer.avatar} ${escapeHtml(drawer.name)}</div>
            <div class="word-mask" id="draw-mask">${this.state.word.word.replace(/[^\s]/g, "_ ")}</div>
            <button class="tv-btn secondary sm focusable" id="btn-draw-skip" data-autofocus="true">Revelar ▶</button>
          </div>
          <div class="draw-main-grid">
            <div class="draw-left-col">
              <div class="tv-canvas-wrap"><canvas id="tv-draw-canvas" width="960" height="540"></canvas></div>
              <div class="draw-count" id="draw-guess-log">¡Dibuja en tu móvil! Los demás adivinan desde el suyo.</div>
            </div>
            <aside class="draw-rank-panel">
              <div class="draw-rank-head">🏆 Ranking en directo</div>
              <div class="draw-rank-list" id="draw-rank-list">${this._renderPinturilloRanking()}</div>
            </aside>
          </div>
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
      this.startTimer(this.resolveTime(this.gameId === "popurri" ? 55 : 65), (t) => this.setTimerBadge(t), () => this.endPinturilloRound(), true);
    }

    _onPinturilloAction(player, msg) {
      if (this.phase !== "DRAW_ACTIVE") return;
      if (player.id === this.state.drawerId && msg.action === "draw_stroke" && this.state.drawCtx) {
        const ctx = this.state.drawCtx, w = this.state.drawCanvas.width, h = this.state.drawCanvas.height;
        if (msg.clear) { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); return; }
        if (msg.snapshot) {
          const img = new Image();
          img.onload = () => {
            if (this.state.drawCtx) {
              this.state.drawCtx.fillStyle = "#ffffff";
              this.state.drawCtx.fillRect(0, 0, w, h);
              this.state.drawCtx.drawImage(img, 0, 0, w, h);
            }
          };
          img.src = msg.snapshot;
          return;
        }
        ctx.strokeStyle = msg.color || "#111827";
        ctx.lineWidth = (msg.size || 6) * 1.4;
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath(); ctx.moveTo(msg.x1 * w, msg.y1 * h); ctx.lineTo(msg.x2 * w, msg.y2 * h); ctx.stroke();
      } else if (player.id !== this.state.drawerId && msg.action === "guess") {
        if (this.state.guessedIds.includes(player.id)) return;
        const attempt = normalizeText(msg.text), target = normalizeText(this.state.word.word);
        const logEl = document.getElementById("draw-guess-log");
        if (attempt && (attempt === target || (target.length > 4 && attempt.includes(target)))) {
          this.state.guessedIds.push(player.id);
          const isPop = this.gameId === "popurri";
          const bonus = isPop
            ? Math.max(100, 200 - (this.state.guessedIds.length - 1) * 40)
            : Math.max(80, 220 - (this.state.guessedIds.length - 1) * 40);
          player.score += bonus;
          this.state.roundGains[player.id] = bonus;
          const scoredIds = [player.id];
          const drawer = this.host.getPlayerById(this.state.drawerId);
          const drawerStep = isPop ? 40 : 35;
          const drawerCap = isPop ? 160 : 9999;
          const curDrawerGain = drawer ? (this.state.roundGains[drawer.id] || 0) : 0;
          const addDrawer = drawer ? Math.max(0, Math.min(drawerStep, drawerCap - curDrawerGain)) : 0;
          if (drawer && addDrawer > 0) {
            drawer.score += addDrawer;
            this.state.roundGains[drawer.id] = curDrawerGain + addDrawer;
            scoredIds.push(drawer.id);
            // Send lightweight score update only so we NEVER interrupt the drawer's canvas!
            if (drawer.clientId) {
              this.host.sendToPlayer(drawer, { type: "score_update", score: drawer.score, wins: drawer.wins || 0 });
            }
          }
          if (window.PartyAudio) window.PartyAudio.playCorrect();
          if (window.PartyFX) window.PartyFX.burst(28, 0.82, 0.35);
          if (logEl) logEl.textContent = `✅ ¡${player.name} acertó! (+${bonus} pts${addDrawer > 0 ? ` · 🎨 +${addDrawer} al dibujante` : ""})`;
          this._updatePinturilloRanking(scoredIds);
          this.syncPlayer(player);
          const nonDrawers = this.getHumanPlayers().filter((p) => p.id !== this.state.drawerId);
          if (nonDrawers.length > 0 && this.state.guessedIds.length >= nonDrawers.length) this.endPinturilloRound();
        } else if (logEl) {
          logEl.textContent = `💬 ${player.name}: "${msg.text}"`;
        }
      }
    }

    endPinturilloRound() {
      this.clearTimers();
      this.phase = "DRAW_REVEAL";
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      this._updatePinturilloRanking();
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

    startGarticChain() {
      const players = this.getHumanPlayers();
      const isPop = this.gameId === "popurri";
      this.state.variant = "gartic";
      this.state.chains = players.map((p) => ({ ownerId: p.id, ownerName: p.name, steps: [] }));
      this.state.submissions = {};
      this.phase = "GARTIC_PROMPT";
      this.setRoundBadge(isPop ? `Popurrí ${this.round}/${this.maxRounds} · 📞 Gartic 1/3` : "Gartic · Paso 1/3: Frase");
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">📝📞</div>
          <h2 class="stage-title">Teléfono Roto — ¡Todos escriben una frase loca!</h2>
          <p class="stage-sub">${isPop ? "Todos participáis a la vez. Al final se votará cada historia y solo puntuarán sus 3 participantes." : "Escribe algo divertido en tu móvil para que otro jugador intente dibujarlo."}</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${players.length} enviados</div>
          <div class="stage-actions"><button class="tv-btn secondary focusable" id="btn-gartic-skip" data-autofocus="true">Pasar al dibujo ▶</button></div>
        </div>
      `;
      document.getElementById("btn-gartic-skip").onclick = () => this.advanceGarticToDraw();
      window.PartyDPad.setScope("#screen-game", true);
      this.broadcastAllMobileStates();
      const promptSec = isPop ? this.resolveTime(26, 1, 15) : this.resolveTime(35, 0.45, 20);
      this.startTimer(promptSec, (t) => this.setTimerBadge(t), () => this.advanceGarticToDraw(), true);
    }

    advanceGarticToDraw() {
      this.clearTimers();
      const isPop = this.gameId === "popurri";
      this.state.drafts = {};
      this.state.garticClosing = false;
      this.state.assignments = {};

      const players = this.getHumanPlayers();
      this.state.chains.forEach((ch) =>
        ch.steps.push({ type: "text", playerId: ch.ownerId, author: ch.ownerName, value: this.state.submissions[ch.ownerId] || "Un perro haciendo paella" })
      );
      this.state.submissions = {};
      players.forEach((p, idx) => { this.state.assignments[p.id] = this.state.chains[(idx + 1) % players.length].steps[0].value; });
      this.phase = "GARTIC_DRAW";
      const gDrawSec = isPop ? this.resolveTime(60, 1, 32) : this.resolveTime(90);
      this.setRoundBadge(
        isPop
          ? `Popurrí ${this.round}/${this.maxRounds} · 📞 Gartic 2/3 (${gDrawSec === 0 ? "∞" : `${gDrawSec}s`})`
          : `Gartic · Paso 2/3: Dibujo (${gDrawSec === 0 ? "∞" : `${gDrawSec}s`})`
      );
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">🎨</div>
          <h2 class="stage-title">¡A dibujar la frase que te ha tocado!</h2>
          <p class="stage-sub">${gDrawSec === 0 ? "<strong>Sin límite de tiempo</strong> — dibuja con calma y pulsa Enviar dibujo." : `Tienes <strong>${gDrawSec} segundos</strong>. Si no le das a enviar, ¡tu dibujo se enviará automáticamente!`}</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${players.length} dibujos</div>
          <div class="stage-actions"><button class="tv-btn secondary focusable" id="btn-gartic-skip" data-autofocus="true">Pasar a adivinar ▶</button></div>
        </div>
      `;
      document.getElementById("btn-gartic-skip").onclick = () => this.finishGarticDrawAndAdvance();
      window.PartyDPad.setScope("#screen-game", true);
      this.broadcastAllMobileStates();
      this.startTimer(gDrawSec, (t) => this.setTimerBadge(t), () => this.finishGarticDrawAndAdvance(), true);
    }

    finishGarticDrawAndAdvance() {
      if (this.phase !== "GARTIC_DRAW" || this.state.garticClosing) return;
      this.clearTimers();
      this.state.garticClosing = true;
      const pending = this.getHumanPlayers().filter((p) => !this.state.submissions[p.id] && p.connected && p.clientId);
      if (pending.length > 0) {
        pending.forEach((p) => {
          this.host.sendToPlayer(p, { type: "game_state", view: "draw_submit", forPhase: "GARTIC_DRAW", forceSubmit: true });
        });
        this.transitionTimer = setTimeout(() => {
          if (this.active && this.phase === "GARTIC_DRAW") this.advanceGarticToGuess();
        }, 650);
      } else {
        this.advanceGarticToGuess();
      }
    }

    advanceGarticToGuess() {
      this.clearTimers();
      const isPop = this.gameId === "popurri";
      this.state.assignments = {};
      const players = this.getHumanPlayers();
      players.forEach((p, idx) => {
        const finalImg = this.state.submissions[p.id] || (this.state.drafts && this.state.drafts[p.id]) || "";
        this.state.chains[(idx + 1) % players.length].steps.push({ type: "image", playerId: p.id, author: p.name, value: finalImg });
      });
      this.state.submissions = {};
      this.state.drafts = {};
      players.forEach((p, idx) => {
        const ch = this.state.chains[(idx + 2) % players.length];
        this.state.assignments[p.id] = ch.steps[ch.steps.length - 1]?.value || "";
      });
      this.phase = "GARTIC_GUESS";
      this.setRoundBadge(isPop ? `Popurrí ${this.round}/${this.maxRounds} · 📞 Gartic 3/3` : "Gartic · Paso 3/3: Adivina");
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="big-emoji">🤔</div>
          <h2 class="stage-title">¿Qué acaba de dibujar tu amigo?</h2>
          <p class="stage-sub">Mira el dibujo en tu móvil y escribe qué crees que es.</p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${players.length} respuestas</div>
          <div class="stage-actions"><button class="tv-btn secondary focusable" id="btn-gartic-skip" data-autofocus="true">Ver álbum y votar ▶</button></div>
        </div>
      `;
      document.getElementById("btn-gartic-skip").onclick = () => this.showGarticGallery(0);
      window.PartyDPad.setScope("#screen-game", true);
      this.broadcastAllMobileStates();
      const guessSec = isPop ? this.resolveTime(26, 1, 15) : this.resolveTime(35, 0.45, 20);
      this.startTimer(guessSec, (t) => this.setTimerBadge(t), () => this.showGarticGallery(0), true);
    }

    _onGarticAction(player, msg) {
      if (msg.forPhase && msg.forPhase !== this.phase) return;

      if (msg.action === "gartic_vote" && this.phase === "GARTIC_VOTE") {
        const eligible = this.state.garticEligibleIds || [];
        if (!eligible.includes(player.id)) return;
        if (!GARTIC_VOTE_OPTS.some((o) => o.id === msg.category)) return;
        this.state.garticVotes[player.id] = msg.category;
        this.syncPlayer(player);
        const total = Object.keys(this.state.garticVotes).length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${eligible.length} votos`;
        if (window.PartyAudio) window.PartyAudio.playVote();
        if (total >= eligible.length) {
          setTimeout(() => {
            if (this.phase === "GARTIC_VOTE") this.resolveGarticChainVote(this.state.garticVoteIdx || 0);
          }, 320);
        }
        return;
      }

      if (msg.action === "gartic_draft" && this.phase === "GARTIC_DRAW") {
        if (!this.state.drafts) this.state.drafts = {};
        if (msg.value) this.state.drafts[player.id] = msg.value;
        return;
      }
      if (msg.action === "gartic_submit") {
        if (this.state.submissions[player.id]) return;
        this.state.submissions[player.id] = msg.value;
        if (!this.state.garticClosing) this.syncPlayer(player);
        const total = Object.keys(this.state.submissions).length;
        const needed = this.getHumanPlayers().length;
        const el = document.getElementById("vote-progress");
        if (el) el.textContent = `${total} / ${needed} listos`;
        if (window.PartyAudio && !this.state.garticClosing) window.PartyAudio.playVote();
        if (total >= needed) {
          if (this.phase === "GARTIC_PROMPT") this.advanceGarticToDraw();
          else if (this.phase === "GARTIC_DRAW") this.advanceGarticToGuess();
          else if (this.phase === "GARTIC_GUESS") this.showGarticGallery(0);
        }
      }
    }

    showGarticGallery(index) {
      this.clearTimers();
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      if (index === 0 && this.state.chains && this.state.chains[0] && this.state.chains[0].steps.length < 3) {
        const players = this.getHumanPlayers();
        players.forEach((p, idx) => {
          this.state.chains[(idx + 2) % players.length].steps.push({ type: "text", playerId: p.id, author: p.name, value: this.state.submissions[p.id] || "???" });
        });
      }
      if (!this.state.chains || index >= this.state.chains.length) {
        return this.gameId === "popurri" ? this.nextPopurriRound() : this.showPodium();
      }
      this.startGarticChainVote(index);
    }

    startGarticChainVote(index) {
      this.clearTimers();
      this.setTimerBadge(null);
      this._snapshotScores();
      const isPop = this.gameId === "popurri";
      const chain = this.state.chains[index];
      const participantIds = [...new Set(chain.steps.map((s) => s.playerId).filter(Boolean))];
      const participants = participantIds.map((id) => this.host.getPlayerById(id)).filter(Boolean);
      const allPlayers = this.host.getActivePlayers();
      // Story participants do NOT vote UNLESS 4 or fewer players are playing!
      const canParticipantsVote = allPlayers.length <= 4;
      const eligibleVoters = canParticipantsVote
        ? allPlayers
        : allPlayers.filter((p) => !participantIds.includes(p.id));

      this.phase = "GARTIC_VOTE";
      this.state.garticVoteIdx = index;
      this.state.garticVotes = {};
      this.state.garticParticipants = participantIds;
      this.state.garticEligibleIds = eligibleVoters.map((p) => p.id);

      this.setRoundBadge(
        isPop
          ? `Popurrí ${this.round}/${this.maxRounds} · 🗳️ Votar Historia`
          : `Historia ${index + 1} / ${this.state.chains.length} · 🗳️ Votación`
      );
      if (window.PartyAudio) window.PartyAudio.playSelect();

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="pill-badge">📖 HISTORIA DE ${escapeHtml(chain.ownerName).toUpperCase()} · 🗳️ VOTACIÓN</div>
          <div class="gartic-strip">
            ${chain.steps.map((st) =>
              st.type === "image"
                ? `<div class="gartic-step"><div class="g-author">🎨 ${escapeHtml(st.author)}</div>${st.value ? `<img src="${st.value}" class="gartic-img"/>` : `<div class="g-empty">Sin dibujo</div>`}</div>`
                : `<div class="gartic-step"><div class="g-author">💬 ${escapeHtml(st.author)}</div><div class="g-text">"${escapeHtml(st.value)}"</div></div>`
            ).join("")}
          </div>
          <div class="gv-participants">
            👥 Participantes evaluados: ${participants.map((p) => `${p.avatar} ${escapeHtml(p.name)}`).join(" · ")}
          </div>
          <div class="gartic-vote-legend">
            ${GARTIC_VOTE_OPTS.map((o) => `<span class="gv-pill" style="--gvcol:${o.color}">${o.icon} ${o.label} (+${isPop ? o.popPts : o.pts})</span>`).join("")}
          </div>
          <p class="stage-sub" style="margin:0.15rem 0 0.35rem;">
            ${canParticipantsVote ? "✅ Votan todos (≤ 4 jugadores) · Empate entre categorías = media de puntos." : "🚫 Los participantes de esta historia no votan · Empate entre categorías = media de puntos."}
          </p>
          <div id="vote-progress" class="vote-progress-pill">0 / ${eligibleVoters.length} votos</div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-gartic-close-vote" data-autofocus="true">Cerrar votación y puntuar ▶</button>
          </div>
        </div>
      `;

      this.broadcastAllMobileStates();
      document.getElementById("btn-gartic-close-vote").onclick = () => this.resolveGarticChainVote(index);
      window.PartyDPad.setScope("#screen-game", true);

      // Bots among eligible voters vote automatically
      eligibleVoters.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(1400 + Math.random() * 2600, () => {
          if (this.phase === "GARTIC_VOTE" && this.state.garticVoteIdx === index) {
            const pick = GARTIC_VOTE_OPTS[Math.floor(Math.random() * GARTIC_VOTE_OPTS.length)].id;
            this._onGarticAction(bot, { action: "gartic_vote", category: pick });
          }
        });
      });
    }

    resolveGarticChainVote(index, forcedCatId = null) {
      if (this.phase !== "GARTIC_VOTE") return;
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "GARTIC_GALLERY";

      const isPop = this.gameId === "popurri";
      const chain = this.state.chains[index];
      const participantIds = this.state.garticParticipants || [...new Set(chain.steps.map((s) => s.playerId).filter(Boolean))];
      const participants = participantIds.map((id) => this.host.getPlayerById(id)).filter(Boolean);
      const prevScores = this.state.prevScores || {};
      const counts = {};
      GARTIC_VOTE_OPTS.forEach((o) => (counts[o.id] = 0));
      Object.values(this.state.garticVotes || {}).forEach((cid) => {
        if (counts[cid] !== undefined) counts[cid]++;
      });

      let winners = [];
      let awardedPts = 0;
      let headline = "";

      if (forcedCatId) {
        const opt = GARTIC_VOTE_OPTS.find((o) => o.id === forcedCatId) || GARTIC_VOTE_OPTS[0];
        winners = [opt];
        awardedPts = isPop ? opt.popPts : opt.pts;
        headline = `👑 Validado por Admin: ${opt.icon} ${opt.label} (+${awardedPts} pts)`;
      } else {
        const maxV = Math.max(...Object.values(counts));
        if (maxV <= 0) {
          headline = "🤷 Sin votos registrados — 0 pts esta historia";
        } else {
          winners = GARTIC_VOTE_OPTS.filter((o) => counts[o.id] === maxV);
          awardedPts = Math.round(
            winners.reduce((sum, o) => sum + (isPop ? o.popPts : o.pts), 0) / winners.length
          );
          if (winners.length === 1) {
            headline = `${winners[0].icon} ¡${winners[0].label.toUpperCase()}! (+${awardedPts} pts)`;
          } else {
            headline = `⚖️ ¡EMPATE (${winners.map((w) => w.label).join(" + ")})! Media: +${awardedPts} pts`;
          }
        }
      }

      const deltas = {};
      const charStates = {};
      if (awardedPts > 0) {
        participants.forEach((p) => {
          p.score += awardedPts;
          deltas[p.id] = awardedPts;
          charStates[p.id] = "win";
        });
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(46, 0.5, 0.4);
      } else {
        participants.forEach((p) => (charStates[p.id] = "fail"));
        if (window.PartyAudio) window.PartyAudio.playWrong();
      }

      const totalVotes = Math.max(1, Object.values(counts).reduce((a, b) => a + b, 0));
      const hasMore = index + 1 < this.state.chains.length;

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="result-headline ${awardedPts > 0 ? "ok" : "bad"}">${escapeHtml(headline)}</div>
          <div class="gv-participants">
            ${awardedPts > 0
              ? `🎉 Suman +${awardedPts} pts: ${participants.map((p) => `${p.avatar} ${escapeHtml(p.name)}`).join(" · ")}`
              : `👥 Participantes: ${participants.map((p) => `${p.avatar} ${escapeHtml(p.name)}`).join(" · ")}`}
          </div>
          <div class="bars-list" style="margin:0.35rem auto;">
            ${GARTIC_VOTE_OPTS.map((o) => `
              <div class="bar-row">
                <div class="bar-name">${o.icon} ${escapeHtml(o.label)} (${isPop ? o.popPts : o.pts})</div>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.round((counts[o.id] / totalVotes) * 100)}%; background:${o.color}"></div></div>
                <div class="bar-val">${counts[o.id]}</div>
              </div>
            `).join("")}
          </div>
          ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-gartic-next" data-autofocus="true">
              ${hasMore ? "Siguiente historia ▶" : (isPop ? "Siguiente ronda Popurrí ▶" : "Ver Podio 🏆")}
            </button>
          </div>
        </div>
      `;
      this._runRevealAnimations();
      this.broadcastAllMobileStates();
      document.getElementById("btn-gartic-next").onclick = () => {
        if (hasMore) this.showGarticGallery(index + 1);
        else if (isPop) this.nextPopurriRound();
        else this.showPodium();
      };
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 6. POPURRÍ RENOVADO (SIN PUEBLO DUERME NI TRIVIAL + PUNTOS NIVELADOS) ====================
    _getPopurriEligibleModes() {
      const n = this.host.getActivePlayers().length;
      const modes = ["buzz", "preguntados", "pinturillo", "tap_frenzy"];
      if (n >= 2) modes.push("most_likely");
      if (n >= 3) modes.push("mente_vacuna", "impostor", "gartic");
      if (n >= 4) modes.push("pop_cn");
      return modes;
    }

    nextPopurriRound() {
      this.clearTimers();
      this.round++;
      if (this.round > this.maxRounds) return this.showPodium();

      if (!this.state.popQueue || this.state.popQueue.length === 0) {
        const eligible = shuffle(this._getPopurriEligibleModes());
        if (eligible.length > 1 && eligible[0] === this.state.popLastMode) {
          eligible.push(eligible.shift());
        }
        this.state.popQueue = eligible;
      }
      const pick = this.state.popQueue.shift();
      this.state.popLastMode = pick;

      const POP_META = {
        buzz:         { eff: "buzz",         ico: "⚡", name: "Buzz! Concurso",           desc: "Pregunta rápida estilo PS2 (puntos nivelados hasta 200 pts)." },
        preguntados:  { eff: "pop_triv",     ico: "🎡", name: "Preguntados Relámpago",    desc: "Categoría aleatoria — ¡todos responden a la vez por velocidad!" },
        impostor:     { eff: "impostor",     ico: "🕵️", name: "El Impostor Exprés",       desc: "1 ronda de pistas y votación · Inocentes +180 · Impostor +220." },
        most_likely:  { eff: "most_likely",  ico: "👉", name: "¿Quién es más probable?",  desc: "Vota en secreto — acertar la mayoría suma +160 pts." },
        pinturillo:   { eff: "pinturillo",   ico: "🎨", name: "Pinturillo Exprés",        desc: "1 jugador dibuja en vivo y el resto adivina rápido." },
        gartic:       { eff: "gartic",       ico: "📞", name: "Gartic Phone (Todos)",     desc: "¡Todos jugáis a la vez! Cada historia se vota al final." },
        mente_vacuna: { eff: "mente_vacuna", ico: "🐄", name: "Mente Vacuna Exprés",      desc: "Coincide con la mayoría (+180 pts) y evita la Vaca Rosa (-60 pts)." },
        pop_cn:       { eff: "pop_cn",       ico: "🕵️‍♂️", name: "Código Secreto 3×4 (2 Equipos)", desc: "Rojo vs Azul EN SECRETO a la vez: 4 palabras cada uno + 1 💀 negra. ¡Se revela al acabar ambos!" },
        tap_frenzy:   { eff: "tap_frenzy",   ico: "👆", name: "Dedos de Rayo",            desc: "¡Pulsa sin parar! Podio de velocidad: +200 / +130 / +70 pts." },
      };
      const meta = POP_META[pick] || POP_META.buzz;
      this.state.subMode = meta.eff;
      this.phase = "POP_SPLASH";
      this.setTimerBadge(null);
      this.setRoundBadge(`Popurrí ${this.round} / ${this.maxRounds}`);

      const speedVal = typeof this.state.customTime === "number" ? this.state.customTime : 1;
      const splashMs = speedVal === 0 ? 2800 : Math.max(1700, Math.min(3400, Math.round(2500 * speedVal)));

      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playModeTransition();
      }
      if (window.PartyFX) window.PartyFX.burst(28, 0.5, 0.45);

      const launchPicked = () => {
        this.clearTimers();
        if (pick === "buzz") { this.state.deck = this.state.buzzDeck; this.nextBuzzRound(); }
        else if (pick === "preguntados") { this.startPopurriPreguntadosRound(); }
        else if (pick === "impostor") { this.state.deck = this.state.impDeck; this.startImpostorMatch(1); }
        else if (pick === "most_likely") { this.state.deck = this.state.mlDeck; this.nextMostLikelyRound(); }
        else if (pick === "pinturillo") { this.state.deck = this.state.drawDeck; this.nextPinturilloRound(); }
        else if (pick === "gartic") { this.startGarticChain(); }
        else if (pick === "mente_vacuna") { this.nextCowRound(); }
        else if (pick === "pop_cn") { this.startPopurriCodenamesRound(); }
        else { this.startTapFrenzyRound(); }
      };

      this.stageEl.innerHTML = `
        <div class="game-card center-stage mode-transition-card ps2-marquee-card">
          <div class="pill-badge">🎰 POPURRÍ · RONDA ${this.round} DE ${this.maxRounds}</div>
          <div class="transition-emoji">${meta.ico}</div>
          <h2 class="transition-title">${escapeHtml(meta.name)}</h2>
          <div class="mode-rule-box">
            <div class="mode-rule-label">📋 MINIJUEGO DE ESTA RONDA</div>
            <p class="mode-rule-text">${escapeHtml(meta.desc)}</p>
          </div>
          <div class="transition-bar"><div class="transition-bar-fill" style="animation-duration:${(splashMs / 1000).toFixed(1)}s;"></div></div>
          <div class="stage-actions">
            <button class="tv-btn primary sm focusable" id="btn-pop-go" data-autofocus="true">¡Empezar ya! ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-pop-go").onclick = launchPicked;
      window.PartyDPad.setScope("#screen-game", true);
      this.transitionTimer = setTimeout(launchPicked, splashMs);
    }

    // --- POPURRÍ MINI-ENGINE A: PREGUNTADOS RELÁMPAGO ---
    startPopurriPreguntadosRound() {
      this.clearTimers();
      const cat = TRIVIAL_CATS[Math.floor(Math.random() * TRIVIAL_CATS.length)];
      this._launchPopTrivQuestion(cat);
    }

    _launchPopTrivQuestion(cat) {
      this._snapshotScores();
      this.state.currentCat = cat;
      this.state.currentQ = this._pullTrivialQuestion(cat.id);
      this.state.answers = {};
      this.state.openedAt = performance.now();
      this.phase = "POP_TRIV_Q";
      const q = this.state.currentQ;
      const allPlayers = this.host.getActivePlayers();
      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      this.setRoundBadge(`Popurrí ${this.round}/${this.maxRounds} · ${cat.icon} ${cat.short}`);

      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage">
          <div class="buzz-top-pills">
            <span class="pill-badge" style="background:${cat.color};color:#fff;">${cat.icon} ${escapeHtml(cat.name)}</span>
            <span class="pill-badge alt">🎡 Preguntados</span>
            <span class="pill-badge alt">${window.PartyContent.getDiffLabel(q.diff || 2)}</span>
          </div>
          <h2 class="game-question q-bounce">${escapeHtml(q.q)}</h2>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt opt-stagger ${colors[idx]}" style="--stagger-i:${idx}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          <div class="buzz-banner" id="pop-triv-progress">⚡ Todos responden desde su móvil · 0 / ${allPlayers.length}</div>
          ${this._renderLiveDeskDock()}
        </div>
      `;
      this.broadcastAllMobileStates();
      allPlayers.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(1800 + Math.random() * 4200, () => {
          if (this.phase === "POP_TRIV_Q") {
            const pick = Math.random() < 0.62 ? q.answer : Math.floor(Math.random() * 4);
            this._onPopTrivAction(bot, { action: "option", index: pick });
          }
        });
      });
      this.startTimer(this.resolveTime(18), (t) => this.setTimerBadge(t), () => this.revealPopTrivQuestion(), true);
    }

    _onPopTrivAction(player, msg) {
      if (this.phase === "POP_TRIV_Q" && msg.action === "option") {
        if (this.state.answers[player.id] !== undefined) return;
        const ms = Math.max(15, Math.round(performance.now() - this.state.openedAt));
        this.state.answers[player.id] = { index: Number(msg.index), ms };
        if (window.PartyAudio) window.PartyAudio.playVote();
        this._markDeskReact(player.id, "✅", "desk-answered");
        this.syncPlayer(player);
        const total = this.host.getActivePlayers().length;
        const done = Object.keys(this.state.answers).length;
        const el = document.getElementById("pop-triv-progress");
        if (el) el.textContent = `⚡ ${done} / ${total} respuestas recibidas`;
        if (done >= total) {
          setTimeout(() => { if (this.phase === "POP_TRIV_Q") this.revealPopTrivQuestion(); }, 320);
        }
      }
    }

    revealPopTrivQuestion() {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "POP_TRIV_REVEAL";
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      const q = this.state.currentQ;
      const cat = this.state.currentCat || TRIVIAL_CATS[0];
      const maxMs = (this.state.roundDurationSec || 18) * 1000;
      const prevScores = this.state.prevScores || {};
      const deltas = {};
      const charStates = {};
      const entries = Object.entries(this.state.answers || {})
        .map(([pid, d]) => ({ player: this.host.getPlayerById(pid), ...d }))
        .filter((e) => e.player)
        .sort((a, b) => a.ms - b.ms);
      const correctEntries = entries.filter((e) => e.index === q.answer);

      correctEntries.forEach((e) => {
        const speedRatio = Math.max(0, Math.min(1, 1 - e.ms / maxMs));
        const pts = Math.round(110 + speedRatio * 90);
        e.player.score += pts;
        deltas[e.player.id] = pts;
        charStates[e.player.id] = "win";
      });
      entries.filter((e) => e.index !== q.answer).forEach((e) => (charStates[e.player.id] = "fail"));

      if (correctEntries.length > 0) {
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(46, 0.5, 0.38);
      } else {
        if (window.PartyAudio) window.PartyAudio.playWrong();
        if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.34)");
      }

      const colors = ["buzz-blue", "buzz-orange", "buzz-green", "buzz-yellow"];
      this.stageEl.innerHTML = `
        <div class="game-card buzz-stage ${correctEntries.length === 0 ? "stage-fail-shake" : ""}">
          <div class="result-headline ${correctEntries.length ? "ok" : "bad"}">
            ${correctEntries.length ? `${cat.icon} ¡${correctEntries.length} acierto(s)!` : `${cat.icon} ¡Nadie acertó esta pregunta!`}
          </div>
          <div class="buzz-options-grid">
            ${q.options.map((opt, idx) => `<div class="buzz-opt ${colors[idx]} ${idx === q.answer ? "correct" : "dim"}"><span class="opt-letter">${"ABCD"[idx]}</span>${escapeHtml(opt)}</div>`).join("")}
          </div>
          ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda Popurrí ▶</button>
          </div>
        </div>
      `;
      this._runRevealAnimations();
      this.broadcastAllMobileStates();
      document.getElementById("btn-game-next").onclick = () => this.nextPopurriRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // --- POPURRÍ MINI-ENGINE B: CÓDIGO SECRETO 3×4 SIMULTÁNEO EN SECRETO (2 EQUIPOS · ≥4 JUGADORES) ---
    startPopurriCodenamesRound() {
      this.clearTimers();
      this._snapshotScores();
      const players = shuffle(this.host.getActivePlayers());
      const teams = {};
      players.forEach((p, idx) => {
        teams[p.id] = idx % 2 === 0 ? "red" : "blue";
      });
      const redMembers = players.filter((p) => teams[p.id] === "red");
      const blueMembers = players.filter((p) => teams[p.id] === "blue");

      this.state.teams = teams;
      this.state.spymasters = {
        red: (redMembers.find((p) => !p.bot) || redMembers[0])?.id || null,
        blue: (blueMembers.find((p) => !p.bot) || blueMembers[0])?.id || null,
      };
      this.state.popCnTeams = {
        red:  { stage: "clue", clue: null, guessesLeft: 0, picks: [] },
        blue: { stage: "clue", clue: null, guessesLeft: 0, picks: [] },
      };

      if (!this.state.cnDeck || this.state.cnDeck.length < 12) {
        this.state.cnDeck = window.PartyContent.getPool("codigo_secreto", [1, 2, 3]);
      }
      const chosen = this.state.cnDeck.splice(0, 12);
      chosen.forEach((w) => window.PartyContent.markSeen("codigo_secreto", w));
      // 3x4 = 12 words: 4 Red, 4 Blue, 1 Shared Black Assassin 💀, 3 Neutral!
      const colors = shuffle([
        ...Array(4).fill("red"),
        ...Array(4).fill("blue"),
        "black",
        ...Array(3).fill("neutral"),
      ]);
      this.state.board = chosen.map((item, idx) => ({
        word: item.word,
        color: colors[idx],
        revealed: false,
      }));
      this.phase = "POP_CN_PLAY";
      this._renderPopCodenamesBoard();

      // Auto-drive any bot spymaster
      ["red", "blue"].forEach((t) => {
        const spy = this.host.getPlayerById(this.state.spymasters[t]);
        if (spy && spy.bot) {
          this.scheduleBot(2200 + Math.random() * 1500, () => {
            if (this.phase === "POP_CN_PLAY" && this.state.popCnTeams[t].stage === "clue") {
              this._onPopCodenamesAction(spy, { action: "cn_clue", word: "SECRETO", num: 2 });
            }
          });
        }
      });

      this.startTimer(this.resolveTime(75, 1, 35), (t) => this.setTimerBadge(t), () => this.finishPopCodenames("⏱ ¡Tiempo agotado! Revelando selecciones..."), false);
    }

    _syncPopCnTeam(team) {
      this.host.players.forEach((p) => {
        if (p.connected && p.clientId && this.state.teams[p.id] === team) {
          this.syncPlayer(p);
        }
      });
    }

    _renderPopCodenamesBoard(broadcastAll = true) {
      const redT = this.state.popCnTeams.red;
      const blueT = this.state.popCnTeams.blue;
      const redSpy = this.host.getPlayerById(this.state.spymasters.red);
      const blueSpy = this.host.getPlayerById(this.state.spymasters.blue);
      const fmtStatus = (ts, spy) => {
        if (ts.stage === "done") return `✅ ¡Listo! (${ts.picks.length} 🔒)`;
        if (ts.stage === "guess") return `🎯 Eligiendo (${ts.picks.length}/${ts.clue ? ts.clue.num : "?"})`;
        return `🕵️ ${spy ? escapeHtml(spy.name) : "Jefe"} pensando pista...`;
      };

      this.setRoundBadge(`Popurrí ${this.round}/${this.maxRounds} · 🕵️‍♂️ Código 3×4`);
      this.stageEl.innerHTML = `
        <div class="cn-stage">
          <div class="cn-hud">
            <div class="cn-score-pill red ${redT.stage !== "done" ? "active" : ""}">🔴 ROJO: <strong>${fmtStatus(redT, redSpy)}</strong></div>
            <div class="cn-clue-banner blue">🔒 ¡EN SECRETO! 4 🔴 · 4 🔵 · 1 💀 Negra · Se revela al acabar los dos equipos</div>
            <div class="cn-score-pill blue ${blueT.stage !== "done" ? "active" : ""}">🔵 AZUL: <strong>${fmtStatus(blueT, blueSpy)}</strong></div>
          </div>
          <div class="cn-grid-5x5 cn-grid-3x4">
            ${this.state.board
              .map(
                (c) => `
              <div class="cn-card unrevealed">
                <span class="cn-word">${escapeHtml(c.word)}</span>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="cn-footer">
            <span class="cn-log">Ambos equipos eligen en secreto desde sus móviles — nada se revela hasta el final.</span>
            <button class="tv-btn primary sm focusable" id="btn-pop-cn-reveal" data-autofocus="true">Revelar ya ▶</button>
          </div>
        </div>
      `;
      document.getElementById("btn-pop-cn-reveal").onclick = () => this.finishPopCodenames("🎬 ¡Revelación simultánea!");
      if (broadcastAll) this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _onPopCodenamesAction(player, msg) {
      if (this.phase !== "POP_CN_PLAY") return;
      const team = this.state.teams && this.state.teams[player.id];
      if (!team || !this.state.popCnTeams[team]) return;
      const ts = this.state.popCnTeams[team];
      const isSpy = this.state.spymasters[team] === player.id;

      if (ts.stage === "clue" && msg.action === "cn_clue" && isSpy) {
        const word = String(msg.word || "").trim().toUpperCase().split(/\s+/)[0].slice(0, 20);
        const num = Math.max(1, Math.min(4, Number(msg.num) || 1));
        if (!word) return;
        ts.clue = { word, num };
        ts.guessesLeft = num;
        ts.stage = "guess";
        if (window.PartyAudio) window.PartyAudio.playSelect();
        this._renderPopCodenamesBoard(false);
        this._syncPopCnTeam(team);

        // If all non-spymaster members of this team are bots, let a bot pick secretly
        const humanAgents = this.host.getActivePlayers().filter((p) => !p.bot && this.state.teams[p.id] === team && p.id !== this.state.spymasters[team]);
        if (humanAgents.length === 0) {
          const botAgent = this.host.getActivePlayers().find((p) => p.bot && this.state.teams[p.id] === team && p.id !== this.state.spymasters[team]);
          if (botAgent) {
            this.scheduleBot(2000, () => {
              if (this.phase === "POP_CN_PLAY" && ts.stage === "guess") {
                const candidates = this.state.board.map((c, idx) => ({ c, idx })).filter((x) => !ts.picks.includes(x.idx));
                const pick = candidates.find((x) => x.c.color === team) || candidates[0];
                if (pick) this._onPopCodenamesAction(botAgent, { action: "cn_pick", index: pick.idx });
                if (this.phase === "POP_CN_PLAY" && ts.stage === "guess") this._onPopCodenamesAction(botAgent, { action: "cn_pass" });
              }
            });
          }
        }
        return;
      }

      if (ts.stage === "guess" && !isSpy) {
        if (msg.action === "cn_pick") {
          const idx = Number(msg.index);
          if (idx < 0 || idx >= this.state.board.length || ts.picks.includes(idx)) return;
          ts.picks.push(idx);
          ts.guessesLeft--;
          if (window.PartyAudio) window.PartyAudio.playVote();
          if (ts.guessesLeft <= 0) ts.stage = "done";
          if (this.state.popCnTeams.red.stage === "done" && this.state.popCnTeams.blue.stage === "done") {
            this.finishPopCodenames("🎉 ¡Ambos equipos han terminado! Revelando tablero...");
          } else {
            this._renderPopCodenamesBoard(false);
            this._syncPopCnTeam(team);
          }
        } else if (msg.action === "cn_pass") {
          ts.stage = "done";
          if (window.PartyAudio) window.PartyAudio.playVote();
          if (this.state.popCnTeams.red.stage === "done" && this.state.popCnTeams.blue.stage === "done") {
            this.finishPopCodenames("🎉 ¡Ambos equipos han terminado! Revelando tablero...");
          } else {
            this._renderPopCodenamesBoard(false);
            this._syncPopCnTeam(team);
          }
        }
      }
    }

    finishPopCodenames(reasonText) {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "POP_CN_END";
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");

      const redPicks = (this.state.popCnTeams?.red?.picks) || [];
      const bluePicks = (this.state.popCnTeams?.blue?.picks) || [];
      const evalTeam = (team, picks) => {
        const opp = team === "red" ? "blue" : "red";
        let own = 0, rival = 0, black = false;
        picks.forEach((idx) => {
          const c = this.state.board[idx];
          if (!c) return;
          if (c.color === "black") black = true;
          else if (c.color === team) own++;
          else if (c.color === opp) rival++;
        });
        const pts = black ? -60 : Math.max(0, own * 50 - rival * 25);
        return { own, rival, black, pts };
      };
      const redRes = evalTeam("red", redPicks);
      const blueRes = evalTeam("blue", bluePicks);

      const prevScores = this.state.prevScores || {};
      const deltas = {};
      const charStates = {};
      this.host.getActivePlayers().forEach((p) => {
        const t = this.state.teams[p.id];
        const res = t === "red" ? redRes : blueRes;
        if (res.pts > 0) {
          p.score += res.pts;
          deltas[p.id] = res.pts;
          charStates[p.id] = "win";
        } else if (res.pts < 0) {
          p.score = Math.max(0, p.score + res.pts);
          deltas[p.id] = res.pts;
          charStates[p.id] = "fail";
        }
      });

      if (redRes.black || blueRes.black) {
        if (window.PartyAudio) window.PartyAudio.playSpyAssassin();
      } else if (redRes.pts > 0 || blueRes.pts > 0) {
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(42, 0.5, 0.4);
      }

      const fmtTeamSum = (ico, name, res, clue) =>
        `${ico} ${name}${clue ? ` (${clue.word}·${clue.num})` : ""}: ${res.black ? "💀 NEGRA (-60 pts)" : `${res.own}/4 aciertos${res.rival ? ` · ${res.rival} rival` : ""} (+${res.pts} pts)`}`;

      this.stageEl.innerHTML = `
        <div class="cn-stage">
          <div class="result-headline ok" style="margin-bottom:0.25rem;font-size:1.05rem;">
            ${escapeHtml(fmtTeamSum("🔴", "Rojo", redRes, this.state.popCnTeams?.red?.clue))} &nbsp;|&nbsp; ${escapeHtml(fmtTeamSum("🔵", "Azul", blueRes, this.state.popCnTeams?.blue?.clue))}
          </div>
          <div class="cn-grid-5x5 cn-grid-3x4 compact">
            ${this.state.board
              .map((c, idx) => {
                const byRed = redPicks.includes(idx);
                const byBlue = bluePicks.includes(idx);
                const tag = (byRed ? "🔴" : "") + (byBlue ? "🔵" : "");
                return `
              <div class="cn-card revealed c-${c.color} ${tag ? "" : "dim-unpicked"}">
                <span class="cn-word">${escapeHtml(c.word)}</span>
                ${c.color === "black" ? '<span class="cn-skull">💀</span>' : ""}
                ${tag ? `<span class="cn-pick-tags">${tag}</span>` : ""}
              </div>
            `;
              })
              .join("")}
          </div>
          ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
          <div class="stage-actions" style="margin-top:0.35rem;">
            <button class="tv-btn primary focusable" id="btn-pop-cn-next" data-autofocus="true">Siguiente ronda Popurrí ▶</button>
          </div>
        </div>
      `;
      this._runRevealAnimations();
      this.broadcastAllMobileStates();
      document.getElementById("btn-pop-cn-next").onclick = () => this.nextPopurriRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    startTapFrenzyRound() {
      const isPop = this.gameId === "popurri";
      if (!isPop) this.round++;
      this._snapshotScores();
      this.phase = "TAP_ACTIVE";
      this.state.taps = {};
      this.host.getActivePlayers().forEach((p) => (this.state.taps[p.id] = 0));
      this.setRoundBadge(`Popurrí ${this.round}/${this.maxRounds} · 👆 Rayo`);

      const renderBars = () => {
        const list = this.host.getActivePlayers().map((p) => ({ p, c: this.state.taps[p.id] || 0 })).sort((a, b) => b.c - a.c);
        const maxC = Math.max(15, list[0] ? list[0].c : 15);
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="pill-badge">👆 MINIJUEGO DE VELOCIDAD</div>
            <h2 class="stage-title">¡DEDOS DE RAYO! Pulsa sin parar en tu móvil</h2>
            <div class="bars-list">
              ${list.slice(0, 6).map((r) => `
                <div class="bar-row">
                  <div class="bar-name">${r.p.avatar} ${escapeHtml(r.p.name)}</div>
                  <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Math.round((r.c / maxC) * 100))}%; background:${r.p.color}"></div></div>
                  <div class="bar-val">${r.c}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      };
      this._renderTapBars = renderBars;
      renderBars();
      this.broadcastAllMobileStates();

      this.host.getActivePlayers().filter((p) => p.bot).forEach((bot) => {
        const botTaps = 18 + Math.floor(Math.random() * 28);
        for (let k = 0; k < botTaps; k++) {
          this.scheduleBot(300 + k * 250 + Math.random() * 140, () => {
            if (this.phase === "TAP_ACTIVE") this._onTapFrenzyAction(bot, { action: "tap" });
          });
        }
      });

      const tapSec = this.resolveTime(10, 1, 6) || 10;
      this.startTimer(tapSec, (t) => this.setTimerBadge(t), () => {
        this.phase = "TAP_RESULT";
        this.setTimerBadge(null);
        if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
        const list = this.host.getActivePlayers().map((p) => ({ p, c: this.state.taps[p.id] || 0 })).sort((a, b) => b.c - a.c);
        const prizes = [200, 130, 70];
        const prevScores = this.state.prevScores || {};
        const deltas = {};
        const charStates = {};
        list.forEach((r, idx) => {
          if (r.c > 0 && prizes[idx]) {
            r.p.score += prizes[idx];
            deltas[r.p.id] = prizes[idx];
            charStates[r.p.id] = "win";
          }
        });
        if (list[0] && list[0].c > 0) {
          if (window.PartyAudio) window.PartyAudio.playCorrect();
          if (window.PartyFX) window.PartyFX.burst(46, 0.5, 0.38);
        }
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="result-headline ok">${list[0] && list[0].c > 0 ? `⚡ ¡${escapeHtml(list[0].p.name)} ganó con ${list[0].c} toques! (+200 / +130 / +70)` : "Sin toques esta ronda"}</div>
            ${this._renderRevealRankingHtml(prevScores, deltas, charStates)}
            <div class="stage-actions">
              <button class="tv-btn primary focusable" id="btn-game-next" data-autofocus="true">Siguiente ronda Popurrí ▶</button>
            </div>
          </div>
        `;
        this._runRevealAnimations();
        document.getElementById("btn-game-next").onclick = () => this.nextPopurriRound();
        window.PartyDPad.setScope("#screen-game", true);
        this.broadcastAllMobileStates();
      }, true);
    }

    _onTapFrenzyAction(player, msg) {
      if (this.phase === "TAP_ACTIVE" && msg.action === "tap") {
        this.state.taps[player.id] = (this.state.taps[player.id] || 0) + 1;
        if (this._renderTapBars) this._renderTapBars();
      }
    }

    // ==================== 7A. UNIVERSAL SECRET DRINK DISTRIBUTION & LEDGER REVEAL ====================
    /**
     * Universal Previa drink assignment & reveal phase (shared by ALL Previa games).
     * Prevents alliances and enables betrayals (named OR anonymous with witty phrases!).
     * @param {Object} opts
     *   - selfDrinks: { [playerId]: { amount: number, reason: string } }
     *   - toAssign: { [playerId]: number }
     *   - title: string
     *   - subtitle: string
     *   - nextLabel: string
     *   - onComplete: () => void
     */
    startDrinkAssignPhase(opts) {
      this.clearTimers();
      this.setTimerBadge(null);
      const selfDrinks = opts.selfDrinks || {};
      const toAssign = opts.toAssign || {};
      const assigners = this.host.getActivePlayers().filter((p) => (toAssign[p.id] || 0) > 0);

      this.state.drinkAssignCtx = {
        selfDrinks,
        toAssign,
        title: opts.title || "🍻 Reparto secreto de tragos",
        subtitle: opts.subtitle || "",
        nextLabel: opts.nextLabel || "Siguiente ronda 🍺 ▶",
        onComplete: opts.onComplete || (() => this.showPodium(true)),
        submissions: {},
      };

      // If nobody has drinks to assign (e.g. only self drinks or all 0), jump straight to reveal!
      if (assigners.length === 0) {
        this.revealDrinkLedger();
        return;
      }

      this.phase = "DRINK_ASSIGN";
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("tension");
        window.PartyAudio.playDrink();
      }

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="pill-badge">${this.state.drinkAnonymous ? "🕵️ REPARTO SECRETO · MODO ANÓNIMO" : "🍻 REPARTO SECRETO DE TRAGOS"}</div>
          <h2 class="stage-title">${escapeHtml(opts.title || "¡Hora de mandar tragos en secreto!")}</h2>
          ${opts.subtitle ? `<p class="stage-sub">${escapeHtml(opts.subtitle)}</p>` : ""}
          <div class="turn-chips">
            ${assigners.map((p) => `<div class="turn-chip" id="da-chip-${p.id}" style="--pcol:${p.color}">${p.avatar} ${escapeHtml(p.name)}: reparte <strong>${toAssign[p.id]} 🍺</strong> <span data-da-st="${p.id}">⏳</span></div>`).join("")}
          </div>
          <div id="vote-progress" class="vote-progress-pill">0 / ${assigners.length} repartos enviados</div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-da-reveal" data-autofocus="true">Revelar tragos ahora 🍻 ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-da-reveal").onclick = () => this.revealDrinkLedger();
      window.PartyDPad.setScope("#screen-game", true);

      // Bots auto-distribute their drinks randomly among other players
      const allPlayers = this.host.getActivePlayers();
      assigners.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(1500 + Math.random() * 2500, () => {
          if (this.phase !== "DRINK_ASSIGN") return;
          const quota = toAssign[bot.id] || 0;
          const others = allPlayers.filter((x) => x.id !== bot.id);
          const pool = others.length ? others : allPlayers;
          const alloc = {};
          for (let i = 0; i < quota; i++) {
            const victim = pool[Math.floor(Math.random() * pool.length)];
            alloc[victim.id] = (alloc[victim.id] || 0) + 1;
          }
          this._onDrinkAssignAction(bot, { action: "drink_assign_submit", allocations: alloc });
        });
      });
    }

    _onDrinkAssignAction(player, msg) {
      if (this.phase !== "DRINK_ASSIGN" || msg.action !== "drink_assign_submit") return;
      const ctx = this.state.drinkAssignCtx;
      if (!ctx) return;
      const quota = (ctx.toAssign && ctx.toAssign[player.id]) || 0;
      if (quota <= 0 || ctx.submissions[player.id]) return;

      // Sanitize allocations so total never exceeds quota and values are positive ints
      const clean = {};
      let used = 0;
      const rawAlloc = msg.allocations && typeof msg.allocations === "object" ? msg.allocations : {};
      for (const [tid, countRaw] of Object.entries(rawAlloc)) {
        const count = Math.max(0, Math.floor(Number(countRaw) || 0));
        if (count <= 0) continue;
        const target = this.host.getPlayerById(tid);
        if (!target) continue;
        const take = Math.min(count, quota - used);
        if (take > 0) {
          clean[tid] = (clean[tid] || 0) + take;
          used += take;
        }
        if (used >= quota) break;
      }

      ctx.submissions[player.id] = clean;
      this.syncPlayer(player);
      if (window.PartyAudio) window.PartyAudio.playVote();

      const stEl = document.querySelector(`[data-da-st="${player.id}"]`);
      if (stEl) stEl.textContent = "✅";

      const assigners = this.host.getActivePlayers().filter((p) => (ctx.toAssign[p.id] || 0) > 0);
      const done = Object.keys(ctx.submissions).length;
      const prog = document.getElementById("vote-progress");
      if (prog) prog.textContent = `${done} / ${assigners.length} repartos enviados`;
      if (done >= assigners.length) {
        setTimeout(() => {
          if (this.phase === "DRINK_ASSIGN") this.revealDrinkLedger();
        }, 420);
      }
    }

    revealDrinkLedger() {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "DRINK_LEDGER";
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playDrink();
      }
      if (window.PartyFX) window.PartyFX.burst(42, 0.5, 0.35, ["#fde047", "#f59e0b", "#ffffff", "#fb923c"]);

      const ctx = this.state.drinkAssignCtx || { selfDrinks: {}, submissions: {}, nextLabel: "Siguiente ▶", onComplete: () => this.showPodium(true) };
      const anon = Boolean(this.state.drinkAnonymous);
      const phraseDeck = shuffle(ANON_DRINK_PHRASES);
      let phraseIdx = 0;
      const nextPhrase = () => phraseDeck[(phraseIdx++) % phraseDeck.length];

      const players = this.host.getActivePlayers();
      const giftsByTarget = {};
      players.forEach((p) => (giftsByTarget[p.id] = []));

      Object.entries(ctx.submissions || {}).forEach(([fromId, alloc]) => {
        const sender = this.host.getPlayerById(fromId);
        if (!sender) return;
        Object.entries(alloc || {}).forEach(([toId, amt]) => {
          if (amt > 0 && giftsByTarget[toId]) {
            giftsByTarget[toId].push({
              fromId,
              fromName: sender.name,
              fromAvatar: sender.avatar,
              amount: amt,
              phrase: nextPhrase(),
            });
          }
        });
      });

      const ledger = players
        .map((p) => {
          const ownEntry = ctx.selfDrinks && ctx.selfDrinks[p.id];
          const own = ownEntry ? (ownEntry.amount || 0) : 0;
          const ownReason = ownEntry ? (ownEntry.reason || "") : "";
          const gifts = giftsByTarget[p.id] || [];
          const receivedTotal = gifts.reduce((s, g) => s + g.amount, 0);
          const totalRound = own + receivedTotal;
          p.sips = (p.sips || 0) + totalRound;
          return { player: p, own, ownReason, gifts, totalRound };
        })
        .sort((a, b) => b.totalRound - a.totalRound || (b.player.sips || 0) - (a.player.sips || 0));

      this.state.drinkLedger = ledger;

      this.stageEl.innerHTML = `
        <div class="game-card center-stage" style="max-width:72rem;width:100%;">
          <div class="pill-badge">${anon ? "🕵️ REVELACIÓN DE TRAGOS · ANÓNIMO" : "🍻 REVELACIÓN DE TRAGOS · ¡A BEBER!"}</div>
          <h2 class="stage-title" style="margin:0.15rem 0 0.3rem;">¡Cuentas claras! Esto bebe cada uno esta ronda</h2>
          <div class="drink-ledger-grid">
            ${ledger
              .map((e) => {
                const cls = e.totalRound >= 4 ? "heavy" : e.totalRound === 0 ? "safe" : "";
                const itemsHtml = [];
                if (e.own > 0) {
                  itemsHtml.push(`<div class="dl-gift-row own">📌 <strong>+${e.own} propio${e.own > 1 ? "s" : ""}</strong>${e.ownReason ? ` (${escapeHtml(e.ownReason)})` : ""}</div>`);
                }
                e.gifts.forEach((g) => {
                  if (anon) {
                    itemsHtml.push(`<div class="dl-gift-row anon">🎭 <strong>+${g.amount} 🍺</strong> — "${escapeHtml(g.phrase)}"</div>`);
                  } else {
                    itemsHtml.push(`<div class="dl-gift-row">🎯 <strong>+${g.amount} 🍺</strong> de ${g.fromAvatar} <strong>${escapeHtml(g.fromName)}</strong></div>`);
                  }
                });
                if (itemsHtml.length === 0) {
                  itemsHtml.push(`<div class="dl-gift-row">😌 ¡Te libraste por completo esta ronda!</div>`);
                }
                return `
                  <div class="drink-ledger-card focusable ${cls}" tabindex="0">
                    <div class="dl-head">
                      <div class="dl-who">
                        ${this.host.renderCharHtml ? this.host.renderCharHtml(e.player, "xs", e.totalRound > 0 ? "react" : "win") : e.player.avatar}
                        <span>${escapeHtml(e.player.name)}</span>
                      </div>
                      <span class="dl-total">${e.totalRound > 0 ? `🍺 ${e.totalRound}` : "✨ 0"}</span>
                    </div>
                    <div class="dl-items">${itemsHtml.join("")}</div>
                    <div class="dl-cum">Acumulado previa: <strong>${e.player.sips || 0} 🍺</strong></div>
                  </div>
                `;
              })
              .join("")}
          </div>
          <div class="stage-actions" style="margin-top:0.45rem;">
            <button class="tv-btn primary focusable" id="btn-dl-next" data-autofocus="true">${escapeHtml(ctx.nextLabel || "Siguiente ronda 🍺 ▶")}</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-dl-next").onclick = () => {
        if (typeof ctx.onComplete === "function") ctx.onComplete();
      };
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 7B. CARRERA DE CABALLOS (PREVIA · 7 ETAPAS + 6 RETROCESOS) ====================
    startHorseRaceGame(totalRaces = 3) {
      this.maxRounds = totalRaces;
      this.round = 0;
      this.state.horsePaceMs = typeof this.state.customTime === "number" && this.state.customTime >= 400 ? this.state.customTime : 1050;
      this.nextHorseRace();
    }

    nextHorseRace() {
      this.clearTimers();
      this.round++;
      if (this.round > this.maxRounds) return this.showPodium(true);

      this.phase = "HORSE_BET";
      this.state.horseBets = {};
      this.setTimerBadge(null);
      this.setRoundBadge(this.maxRounds >= 99 ? `🐎 Carrera #${this.round}` : `🐎 Carrera ${this.round} / ${this.maxRounds}`);
      if (window.PartyAudio) window.PartyAudio.playDrink();

      this._renderHorseBetLobby();
      this.broadcastAllMobileStates();

      // Bots automatically pick a horse and bet 1-5 drinks
      this.host.getActivePlayers().filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(1200 + Math.random() * 2400, () => {
          if (this.phase === "HORSE_BET" && !this.state.horseBets[bot.id]) {
            const suit = HORSE_SUITS[Math.floor(Math.random() * HORSE_SUITS.length)].id;
            const amount = 1 + Math.floor(Math.random() * 5);
            this._onHorseAction(bot, { action: "horse_bet", suit, amount });
          }
        });
      });
    }

    _renderHorseBetLobby() {
      const players = this.host.getActivePlayers();
      const bets = this.state.horseBets || {};
      const placed = Object.keys(bets).length;

      this.stageEl.innerHTML = `
        <div class="game-card center-stage horse-stage">
          <div class="pill-badge">🐎 CARRERA DE CABALLOS · APUESTAS (1–5 TRAGOS)</div>
          <h2 class="stage-title" style="margin:0.1rem 0;">¡Elige tu caballo y apuesta desde el móvil!</h2>
          <p class="stage-sub" style="margin:0;">🥇 1º: reparte ×2 · 🥈 2º: reparte mitad (bebe 1 si impar) · 🥉 3º: 0 · 💀 4º: bebe su apuesta</p>
          <div class="horse-bet-grid">
            ${HORSE_SUITS.map((h) => {
              const backers = players.filter((p) => bets[p.id] && bets[p.id].suit === h.id);
              return `
                <div class="horse-bet-col" style="--hcol:${h.color}">
                  <h4>${h.icon} ${h.name} ${h.horse}</h4>
                  ${backers.length
                    ? backers.map((p) => `<div class="horse-bet-chip"><span>${p.avatar} ${escapeHtml(p.name)}</span><strong>${bets[p.id].amount} 🍺</strong></div>`).join("")
                    : `<div class="small-muted" style="text-align:center;">Sin apuestas aún</div>`}
                </div>
              `;
            }).join("")}
          </div>
          <div id="vote-progress" class="vote-progress-pill">${placed} / ${players.length} apuestas confirmadas</div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-horse-go" data-autofocus="true">🏁 ¡Dar la salida!</button>
          </div>
        </div>
      `;
      document.getElementById("btn-horse-go").onclick = () => this.launchHorseTrack();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _onHorseAction(player, msg) {
      if (this.phase === "HORSE_BET" && msg.action === "horse_bet") {
        if (!HORSE_SUITS.some((h) => h.id === msg.suit)) return;
        const amount = Math.max(1, Math.min(5, Math.floor(Number(msg.amount) || 1)));
        this.state.horseBets[player.id] = { suit: msg.suit, amount };
        this.syncPlayer(player);
        if (window.PartyAudio) window.PartyAudio.playVote();
        this._renderHorseBetLobby();
        const total = Object.keys(this.state.horseBets).length;
        if (total >= this.host.getActivePlayers().length) {
          this.transitionTimer = setTimeout(() => {
            if (this.active && this.phase === "HORSE_BET") this.launchHorseTrack();
          }, 800);
        }
      }
    }

    launchHorseTrack() {
      this.clearTimers();
      this.phase = "HORSE_RACE";
      // Assign a default random bet for any player who didn't pick before start
      this.host.getActivePlayers().forEach((p) => {
        if (!this.state.horseBets[p.id]) {
          this.state.horseBets[p.id] = {
            suit: HORSE_SUITS[Math.floor(Math.random() * HORSE_SUITS.length)].id,
            amount: 1,
          };
        }
      });

      // Authentic 40-card deck (9 remaining per suit): 6 face-down setback cards + 30 draw pile
      const fullDeck = shuffle([
        ...Array(9).fill("oros"),
        ...Array(9).fill("copas"),
        ...Array(9).fill("espadas"),
        ...Array(9).fill("bastos"),
      ]);
      const setbackCards = fullDeck.splice(0, 6).map((suit, i) => ({ stage: i + 1, suit, flipped: false }));

      this.state.horses = HORSE_SUITS.map((h) => ({ ...h, pos: 0 }));
      this.state.horseDeck = fullDeck;
      this.state.horseSetbacks = setbackCards;
      this.state.horseFinishOrder = [];
      this.state.horseLastCard = { text: "🏁 ¡SALIDA! Todos en la línea de partida", isSetback: false };
      this.state.horsePendingSetbackStage = null;

      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("quiz_fast");
        window.PartyAudio.playModeTransition();
      }
      this._renderHorseTrack();
      this.broadcastAllMobileStates();
      this._scheduleNextHorseStep(900);
    }

    _scheduleNextHorseStep(delayMs) {
      this.transitionTimer = setTimeout(() => {
        if (this.active && this.phase === "HORSE_RACE") this._stepHorseRace();
      }, delayMs || this.state.horsePaceMs || 1050);
    }

    _stepHorseRace() {
      if (this.phase !== "HORSE_RACE") return;
      const horses = this.state.horses;
      const finished = this.state.horseFinishOrder;

      // 1. If a setback flip is pending (all 4 horses reached/passed stage S), execute the setback now!
      if (this.state.horsePendingSetbackStage) {
        const sIdx = this.state.horsePendingSetbackStage - 1;
        const sb = this.state.horseSetbacks[sIdx];
        this.state.horsePendingSetbackStage = null;
        if (sb && !sb.flipped) {
          sb.flipped = true;
          // Prefer the dealt card's horse if still racing; otherwise pick a random unfinished horse so every setback creates drama!
          const activeHorses = horses.filter((h) => !finished.includes(h.id));
          let victim = activeHorses.find((h) => h.id === sb.suit);
          if (!victim && activeHorses.length > 0) {
            victim = activeHorses[Math.floor(Math.random() * activeHorses.length)];
            sb.suit = victim.id;
          }
          if (victim) {
            victim.pos = Math.max(0, victim.pos - 1);
            this.state.horseLastCard = {
              text: `🔄 ¡RETROCESO ETAPA ${sb.stage}! ${victim.icon} ${victim.name} retrocede 1 paso`,
              isSetback: true,
            };
            if (window.PartyAudio) window.PartyAudio.playWrong();
            if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.28)");
          }
        }
        this._renderHorseTrack();
        this._scheduleNextHorseStep();
        return;
      }

      // 2. Draw next card from deck (reshuffle active suits if deck empties)
      const racingIds = horses.filter((h) => !finished.includes(h.id)).map((h) => h.id);
      if (racingIds.length <= 1) {
        this._finishHorseRace();
        return;
      }

      let drawnSuit = null;
      while (!drawnSuit) {
        if (this.state.horseDeck.length === 0) {
          this.state.horseDeck = shuffle([
            ...Array(6).fill("oros"),
            ...Array(6).fill("copas"),
            ...Array(6).fill("espadas"),
            ...Array(6).fill("bastos"),
          ]);
        }
        const cand = this.state.horseDeck.shift();
        if (racingIds.includes(cand)) drawnSuit = cand;
      }

      const runner = horses.find((h) => h.id === drawnSuit);
      runner.pos = Math.min(7, runner.pos + 1);
      if (window.PartyAudio) window.PartyAudio.playCardFlip();

      if (runner.pos >= 7 && !finished.includes(runner.id)) {
        finished.push(runner.id);
        const medals = ["🥇 1º", "🥈 2º", "🥉 3º"];
        this.state.horseLastCard = {
          text: `${medals[finished.length - 1] || "🏁"} ¡${runner.icon} ${runner.name} CRUZA LA META!`,
          isSetback: false,
        };
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(36, 0.85, 0.45);

        // Once 3 horses finish, the 4th is immediately determined!
        if (finished.length >= 3) {
          const last = horses.find((h) => !finished.includes(h.id));
          if (last) finished.push(last.id);
          this._renderHorseTrack();
          this.transitionTimer = setTimeout(() => {
            if (this.active && this.phase === "HORSE_RACE") this._finishHorseRace();
          }, 1400);
          return;
        }
      } else {
        this.state.horseLastCard = {
          text: `🃏 Sale ${runner.icon} ${runner.name} — ¡avanza a etapa ${runner.pos}/7!`,
          isSetback: false,
        };
      }

      // 3. Check if ALL 4 horses have reached/passed an unflipped setback stage (1..6)!
      const nextUnflipped = this.state.horseSetbacks.find((sb) => !sb.flipped && horses.every((h) => h.pos >= sb.stage));
      if (nextUnflipped) {
        this.state.horsePendingSetbackStage = nextUnflipped.stage;
      }

      this._renderHorseTrack();
      this._scheduleNextHorseStep(nextUnflipped ? Math.max(700, Math.round(this.state.horsePaceMs * 0.85)) : this.state.horsePaceMs);
    }

    _renderHorseTrack() {
      const horses = this.state.horses || [];
      const bets = this.state.horseBets || {};
      const players = this.host.getActivePlayers();
      const finished = this.state.horseFinishOrder || [];
      const setbacks = this.state.horseSetbacks || [];
      const last = this.state.horseLastCard || { text: "🏁 Carrera en curso...", isSetback: false };
      const rankLabels = ["🥇 1º", "🥈 2º", "🥉 3º", "💀 4º"];

      this.stageEl.innerHTML = `
        <div class="game-card horse-stage">
          <div class="horse-top-strip">
            <div class="pill-badge" style="margin:0;">🐎 CARRERA DE CABALLOS · 7 ETAPAS</div>
            <div class="horse-drawn-card ${last.isSetback ? "setback" : ""}">${escapeHtml(last.text)}</div>
            <button class="tv-btn secondary sm focusable" id="btn-horse-speed" data-autofocus="true">
              ${this.state.horsePaceMs <= 700 ? "⚡ Velocidad: Turbo" : "⚡ Acelerar"}
            </button>
          </div>
          <div class="horse-track-wrap">
            ${horses
              .map((h) => {
                const fIdx = finished.indexOf(h.id);
                const backers = players
                  .filter((p) => bets[p.id] && bets[p.id].suit === h.id)
                  .map((p) => `${p.name}(${bets[p.id].amount})`)
                  .join(", ");
                return `
                  <div class="horse-lane" style="--hcol:${h.color}">
                    <div class="horse-lane-meta">
                      <div class="horse-lane-title">${h.icon} ${h.name}</div>
                      <div class="horse-lane-bets">${escapeHtml(backers || "Sin apuestas")}</div>
                    </div>
                    ${Array.from({ length: 8 }, (_, col) => {
                      const here = h.pos === col;
                      return `
                        <div class="horse-cell ${col === 7 ? "finish" : ""}">
                          ${here ? `<div class="horse-token">${h.icon}${h.horse}</div>` : (col === 7 ? "🏁" : "")}
                          ${here && fIdx >= 0 ? `<span class="horse-rank-badge">${rankLabels[fIdx]}</span>` : ""}
                        </div>
                      `;
                    }).join("")}
                  </div>
                `;
              })
              .join("")}
            <div class="horse-setback-row">
              <div class="horse-setback-lbl">🔄 Retrocesos:</div>
              <div style="text-align:center;font-size:0.72rem;color:#fde68a;font-weight:800;">SALIDA</div>
              ${setbacks
                .map((sb) => {
                  const hs = HORSE_SUITS.find((x) => x.id === sb.suit);
                  return `
                    <div class="setback-card ${sb.flipped ? "flipped" : ""}">
                      ${sb.flipped ? `<span>${hs ? hs.icon : "🃏"} -1</span>` : `<span>🂠 E${sb.stage}</span>`}
                    </div>
                  `;
                })
                .join("")}
              <div style="text-align:center;font-size:0.76rem;color:#fde047;font-weight:900;">🏁 META</div>
            </div>
          </div>
        </div>
      `;
      const spBtn = document.getElementById("btn-horse-speed");
      if (spBtn) {
        spBtn.onclick = () => {
          this.state.horsePaceMs = this.state.horsePaceMs <= 700 ? 1050 : 520;
          spBtn.textContent = this.state.horsePaceMs <= 700 ? "⚡ Velocidad: Turbo" : "⚡ Acelerar";
        };
      }
      window.PartyDPad.setScope("#screen-game", false);
    }

    _finishHorseRace() {
      this.clearTimers();
      const order = this.state.horseFinishOrder || HORSE_SUITS.map((h) => h.id);
      const bets = this.state.horseBets || {};
      const selfDrinks = {};
      const toAssign = {};

      this.host.getActivePlayers().forEach((p) => {
        const b = bets[p.id];
        if (!b) return;
        const rank = order.indexOf(b.suit) + 1; // 1, 2, 3, or 4
        if (rank === 1) {
          toAssign[p.id] = b.amount * 2;
        } else if (rank === 2) {
          // 2nd place distributes half (rounded up) and drinks 1 if odd to level it!
          toAssign[p.id] = Math.ceil(b.amount / 2);
          if (b.amount % 2 === 1) {
            selfDrinks[p.id] = { amount: 1, reason: `2º caballo (apuesta impar de ${b.amount})` };
          }
        } else if (rank === 4) {
          selfDrinks[p.id] = { amount: b.amount, reason: `4º caballo (${b.amount} apostados)` };
        }
        // rank === 3 -> 0 self, 0 assign
      });

      const podiumTxt = order
        .map((sid, i) => {
          const h = HORSE_SUITS.find((x) => x.id === sid);
          return `${["🥇", "🥈", "🥉", "💀"][i]} ${h ? `${h.icon} ${h.name}` : sid}`;
        })
        .join("  ·  ");

      const hasMore = this.round < this.maxRounds;
      this.startDrinkAssignPhase({
        selfDrinks,
        toAssign,
        title: `🏁 Resultado: ${podiumTxt}`,
        subtitle: "Los ganadores (1º ×2 y 2º mitad) reparten sus tragos EN SECRETO desde el móvil.",
        nextLabel: hasMore ? "🐎 Siguiente carrera ▶" : "🏆 Ver Podio de la Previa",
        onComplete: () => (hasMore ? this.nextHorseRace() : this.showPodium(true)),
      });
    }

    // ==================== 7. DRINK! PREVIAS (CARTAS CLÁSICAS) ====================
    nextDrinkRound() {
      this.clearTimers();
      this.round++;
      if (this.round > this.maxRounds || !this.state.deck || this.state.deck.length === 0) return this.showPodium(true);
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
        this.startTimer(this.resolveTime(12, 0.65, 8), (t) => this.setTimerBadge(t), () => this.resolveDrinkSpeed(), true);
        return;
      }

      if (card.kind === "mas_probable") {
        this.phase = "DRINK_VOTE";
        this.stageEl.innerHTML = `
          <div class="game-card center-stage drink-card">
            <div class="pill-badge">🍻 ¿QUIÉN BEBE?</div>
            <h2 class="game-question">${escapeHtml(card.text)}</h2>
            <div id="vote-progress" class="vote-progress-pill">0 / ${players.length} votos</div>
            <div class="stage-actions"><button class="tv-btn secondary focusable" id="btn-drink-res" data-autofocus="true">Ver quién bebe</button></div>
          </div>
        `;
        this.broadcastAllMobileStates();
        document.getElementById("btn-drink-res").onclick = () => this.resolveDrinkVote();
        window.PartyDPad.setScope("#screen-game", true);
        this.startTimer(this.resolveTime(20), (t) => this.setTimerBadge(t), () => this.resolveDrinkVote(), true);
        return;
      }

      this.phase = "DRINK_CARD";
      this.setTimerBadge(null);
      const kindLabels = { yo_nunca: "🙋 YO NUNCA...", verdad_o_trago: `🔥 VERDAD O TRAGO · ${target ? target.avatar + " " + target.name : ""}`, reto: "👑 REGLA / RETO" };
      this.stageEl.innerHTML = `
        <div class="game-card center-stage drink-card">
          <div class="pill-badge">${escapeHtml(kindLabels[card.kind] || "🍻 PREVIA")}</div>
          <h2 class="game-question">${escapeHtml(card.text)}</h2>
          <div id="drink-log" class="vote-progress-pill">🍺 Tragos en esta carta: ${card.sips || 1}</div>
          <div class="stage-actions"><button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente carta 🍻</button></div>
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
        if (Number(msg.index) === 0) { player.score += 120; if (log) log.textContent = `✅ ¡${player.name} ha confesado! (+120 pts)`; }
        else { player.sips = (player.sips || 0) + (card.sips || 2); if (log) log.textContent = `🍻 ¡${player.name} bebe ${card.sips || 2} tragos!`; }
        if (window.PartyAudio) window.PartyAudio.playDrink();
      }
    }

    resolveDrinkSpeed() {
      this.clearTimers();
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
          const sips = card.sips || 2;
          this.startDrinkAssignPhase({
            selfDrinks: {},
            toAssign: { [first.id]: sips },
            title: `⚡ ¡${first.name} fue el más rápido y reparte ${sips} tragos!`,
            subtitle: "Reparto secreto desde el móvil.",
            nextLabel: "Siguiente carta 🍻 ▶",
            onComplete: () => this.nextDrinkRound(),
          });
          return;
        }
        msg = "Nadie pulsó a tiempo — ¡todos beben 1 trago!";
      } else {
        const loser = missing[0] || this.state.pressOrder[this.state.pressOrder.length - 1];
        if (loser) { const lp = this.host.getPlayerById(loser.id); if (lp) lp.sips = (lp.sips || 0) + (card.sips || 2); msg = `💣 ¡${loser.avatar} ${loser.name} fue el más lento! Bebe ${card.sips || 2} tragos 🍻`; }
      }
      this.stageEl.innerHTML = `
        <div class="game-card center-stage drink-card">
          <div class="big-emoji">🍻</div>
          <h2 class="stage-title">${escapeHtml(msg)}</h2>
          <div class="stage-actions"><button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente carta ▶</button></div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-drink-next").onclick = () => this.nextDrinkRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    resolveDrinkVote() {
      this.clearTimers();
      this.setTimerBadge(null);
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      this.phase = "DRINK_REVEAL";
      const counts = {};
      Object.values(this.state.votes).forEach((tid) => (counts[tid] = (counts[tid] || 0) + 1));
      const ranked = this.host.getActivePlayers().map((p) => ({ p, v: counts[p.id] || 0 })).sort((a, b) => b.v - a.v);
      const top = ranked[0];
      if (top && top.v > 0) top.p.sips = (top.p.sips || 0) + (this.state.card.sips || 2);
      this.stageEl.innerHTML = `
        <div class="game-card center-stage drink-card">
          <div class="big-emoji">🍺</div>
          <h2 class="stage-title">${top && top.v > 0 ? `${top.p.avatar} ${escapeHtml(top.p.name)} gana (${top.v} votos) — ¡Bebe ${this.state.card.sips || 2} tragos!` : "Sin votos esta ronda"}</h2>
          <div class="stage-actions"><button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente carta ▶</button></div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-drink-next").onclick = () => this.nextDrinkRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 8. MENTE VACUNA (CLÁSICO, POPURRÍ Y EDICIÓN PREVIA 3 TRAGOS) ====================
    startMenteVacuna(targetPts = 8, isDrinkCow = false) {
      this.state.drinkCowMode = Boolean(isDrinkCow);
      this.state.targetPts = targetPts;
      this.maxRounds = targetPts;
      this.state.cowDeck = window.PartyContent.getPool("mente_vacuna", [1, 2, 3]);
      this.state.pinkCowHolderId = null;
      this.round = 0;
      this.nextCowRound();
    }

    nextCowRound() {
      this.clearTimers();
      const isPop = this.gameId === "popurri";
      const isDrinkCow = Boolean(this.state.drinkCowMode);
      if (!isPop) this.round++;
      if (isDrinkCow && this.round > this.maxRounds) return this.showPodium(true);
      if (!this.state.cowDeck || this.state.cowDeck.length === 0) {
        this.state.cowDeck = window.PartyContent.getPool("mente_vacuna", [1, 2, 3]);
      }
      const prompt = this.state.cowDeck.shift();
      window.PartyContent.markSeen("mente_vacuna", prompt);
      this.state.currentCow = prompt;
      this.state.cowAnswers = {};
      this.phase = "COW_INPUT";

      const allPlayers = this.host.getActivePlayers();
      const pinkHolder = this.host.getPlayerById(this.state.pinkCowHolderId);
      this.setRoundBadge(
        isPop
          ? `Popurrí ${this.round}/${this.maxRounds} · 🐄 Mente Vacuna`
          : isDrinkCow
            ? `🍺 Mente Vacuna · Ronda ${this.round}/${this.maxRounds}`
            : `Ronda ${this.round} · Objetivo: ${this.state.targetPts} 🐮`
      );

      this.stageEl.innerHTML = `
        <div class="game-card center-stage cow-stage">
          <div class="buzz-top-pills">
            <span class="pill-badge">${isDrinkCow ? "🍺🐄 MENTE VACUNA (PREVIA)" : "🐄 MENTE VACUNA"}</span>
            <span class="pill-badge alt">${escapeHtml(prompt.cat || "Rebaño")}</span>
            ${pinkHolder ? `<span class="pill-badge pink-cow-pill">🩷 Vaca Rosa: ${pinkHolder.avatar} ${escapeHtml(pinkHolder.name)}</span>` : ""}
          </div>
          <h2 class="game-question q-bounce">${escapeHtml(prompt.q)}</h2>
          <p class="stage-sub">${isDrinkCow ? "Mayoría = mandas 3 tragos en secreto · Ni mayoría ni solo = 0 · 🩷 Vaca Rosa = bebes 3." : "Escribe en tu móvil lo mismo que crees que dirá la MAYORÍA del grupo."}</p>
          <div class="vote-progress-pill" id="cow-progress">0 / ${allPlayers.length} respuestas</div>
          ${this._renderLiveDeskDock()}
        </div>
      `;
      this.broadcastAllMobileStates();

      // Simulate bots with realistic majority-leaning answers
      const samples = Array.isArray(prompt.samples) && prompt.samples.length ? prompt.samples : ["Sí", "No", "Pizza", "Playa"];
      allPlayers.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(2200 + Math.random() * 5000, () => {
          if (this.phase === "COW_INPUT") {
            const pick = Math.random() < 0.65 ? samples[0] : samples[Math.floor(Math.random() * samples.length)];
            this._onCowAction(bot, { action: "cow_answer", text: pick });
          }
        });
      });

      this.startTimer(
        this.resolveTime(28),
        (t) => this.setTimerBadge(t),
        () => this.revealCowRound(),
        true
      );
    }

    _normalizeCowAnswer(raw) {
      let s = normalizeText(raw).replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
      s = s.replace(/^(el|la|los|las|un|una|unos|unas)\s+/, "");
      // Collapse minor Spanish phonetic differences (v/b, h silent at start, repeated letters like rr/ll vs r/l)
      if (s.length > 4 && s.endsWith("es")) s = s.slice(0, -2);
      else if (s.length > 3 && s.endsWith("s")) s = s.slice(0, -1);
      return s || "sin respuesta";
    }

    _levenshtein(a, b) {
      if (a === b) return 0;
      const m = a.length, n = b.length;
      if (Math.abs(m - n) > 1) return 2;
      const dp = Array.from({ length: n + 1 }, (_, j) => j);
      for (let i = 1; i <= m; i++) {
        let prev = dp[0];
        dp[0] = i;
        for (let j = 1; j <= n; j++) {
          const temp = dp[j];
          dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
          prev = temp;
        }
      }
      return dp[n];
    }

    _onCowAction(player, msg) {
      if (this.phase !== "COW_INPUT" || msg.action !== "cow_answer") return;
      const val = String(msg.text || "").trim().slice(0, 42);
      if (!val) return;
      this.state.cowAnswers[player.id] = val;
      this.syncPlayer(player);
      if (window.PartyAudio) window.PartyAudio.playVote();
      this._markDeskReact(player.id, "✅", "desk-answered");

      const all = this.host.getActivePlayers();
      const count = Object.keys(this.state.cowAnswers).length;
      const prog = document.getElementById("cow-progress");
      if (prog) prog.textContent = `${count} / ${all.length} respuestas`;
      if (count >= all.length) {
        setTimeout(() => { if (this.phase === "COW_INPUT") this.revealCowRound(); }, 320);
      }
    }

    revealCowRound() {
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "COW_REVEAL";
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playCowMoo();
      }

      // Group answers with fuzzy tolerance (accents, uppercase, articles, plurals, and 1-letter typo for >=5 chars!)
      const groups = [];
      Object.entries(this.state.cowAnswers).forEach(([pid, raw]) => {
        const key = this._normalizeCowAnswer(raw);
        const p = this.host.getPlayerById(pid);
        if (!p) return;
        let target = groups.find(
          (g) => g.key === key || (key.length >= 5 && g.key.length >= 5 && this._levenshtein(g.key, key) <= 1)
        );
        if (!target) {
          target = { key, label: raw, items: [] };
          groups.push(target);
        }
        target.items.push({ player: p, raw });
      });

      const clusters = groups.sort((a, b) => b.items.length - a.items.length);
      const topCount = clusters[0] ? clusters[0].items.length : 0;
      const topTied = clusters.filter((c) => c.items.length === topCount).length > 1;
      const hasMajority = topCount >= 2 && !topTied;

      const isPop = this.gameId === "popurri";
      const isDrinkCow = Boolean(this.state.drinkCowMode);
      const majPts = isPop ? 180 : 1;
      const pinkPen = isPop ? 60 : 1;
      this.state.cowDrinkMajorityIds = new Set();
      this.state.cowDrinkPinkId = null;

      let headline = isDrinkCow ? "🤷 ¡Empate! Nadie reparte tragos esta ronda" : "🤷 ¡Empate! Nadie suma puntos esta ronda";
      if (hasMajority) {
        clusters[0].isMajority = true;
        if (isDrinkCow) {
          clusters[0].items.forEach(({ player }) => this.state.cowDrinkMajorityIds.add(player.id));
          headline = `🐮 ¡MAYORÍA! "${clusters[0].label}" — Reparten 3 🍺 cada uno (${clusters[0].items.length} ganadores)`;
        } else {
          clusters[0].items.forEach(({ player }) => (player.score += majPts));
          headline = `🐮 ¡MAYORÍA! "${clusters[0].label}" (+${majPts} ${isPop ? "pts" : "punto"} a los ${clusters[0].items.length} que coincidieron)`;
        }
        if (window.PartyFX) window.PartyFX.burst(42, 0.5, 0.4);
      }

      // If EXACTLY ONE player is alone (lone outlier), Pink Cow penalty!
      const loneClusters = clusters.filter((c) => c.items.length === 1);
      let pinkMsg = "";
      if (loneClusters.length === 1 && clusters.length > 1) {
        const victim = loneClusters[0].items[0].player;
        this.state.pinkCowHolderId = victim.id;
        loneClusters[0].isPinkCow = true;
        if (isDrinkCow) {
          this.state.cowDrinkPinkId = victim.id;
          pinkMsg = `🩷 ¡VACA ROSA! ${victim.avatar} ${victim.name} se quedó SOLO con "${loneClusters[0].items[0].raw}" → ¡BEBE 3 TRAGOS! 🍺`;
        } else {
          victim.score = Math.max(0, victim.score - pinkPen);
          pinkMsg = `🩷 ¡VACA ROSA! ${victim.avatar} ${victim.name} se quedó SOLO con "${loneClusters[0].items[0].raw}" y pierde -${pinkPen} ${isPop ? "pts" : "punto"}`;
        }
      } else {
        this.state.pinkCowHolderId = null;
      }

      // Assign distinct matching group color classes so players who matched share the exact same vivid color!
      let paletteIdx = 1;
      clusters.forEach((c) => {
        if (c.isMajority) {
          c.colorClass = "cow-g-maj";
        } else if (c.isPinkCow) {
          c.colorClass = "cow-g-pink";
        } else if (c.items.length >= 2) {
          c.colorClass = `cow-g-${paletteIdx}`;
          paletteIdx = (paletteIdx % 4) + 1;
        } else {
          c.colorClass = "cow-g-solo";
        }
      });

      // Build ordered individual player cards (grouped by matching answer color!)
      const orderedCards = [];
      clusters.forEach((c) => {
        c.items.forEach(({ player, raw }) => {
          orderedCards.push({
            player,
            raw,
            colorClass: c.colorClass,
            delta: isDrinkCow
              ? (c.isMajority ? "🎯 Manda 3 🍺" : c.isPinkCow ? "🩷 Bebe 3 🍺" : "0 🍺")
              : (c.isMajority ? `+${majPts} 🐮` : c.isPinkCow ? `-${pinkPen} 🩷` : c.items.length >= 2 ? `×${c.items.length}` : "Solo"),
            isMajority: Boolean(c.isMajority),
            isPinkCow: Boolean(c.isPinkCow),
          });
        });
      });

      // Players who didn't answer in time
      this.host.getActivePlayers().forEach((p) => {
        if (!this.state.cowAnswers[p.id]) {
          orderedCards.push({ player: p, raw: "(Sin respuesta)", colorClass: "cow-g-none", delta: "0", isMajority: false, isPinkCow: false });
        }
      });

      this.state.cowRevealHeadline = headline;
      this.state.cowRevealHasMaj = hasMajority;
      this.state.cowRevealPinkMsg = pinkMsg;
      this.state.cowRevealCards = orderedCards;
      this.state.cowAdminAdj = {};
      this._renderCowReveal();
    }

    _renderCowReveal() {
      const isPop = this.gameId === "popurri";
      const isDrinkCow = Boolean(this.state.drinkCowMode);
      const orderedCards = this.state.cowRevealCards || [];
      const adjMap = this.state.cowAdminAdj || {};
      const winners = (isPop || isDrinkCow) ? [] : this.host.getActivePlayers().filter((p) => p.score >= this.state.targetPts);

      this.stageEl.innerHTML = `
        <div class="game-card center-stage cow-stage">
          <div class="result-headline ${this.state.cowRevealHasMaj ? "ok" : "bad"}">${escapeHtml(this.state.cowRevealHeadline || "")}</div>
          ${this.state.cowRevealPinkMsg ? `<div class="pink-cow-alert">${escapeHtml(this.state.cowRevealPinkMsg)}</div>` : ""}
          <div class="cow-player-grid">
            ${orderedCards
              .map((card) => {
                const adj = adjMap[card.player.id] || 0;
                const isMajNow = isDrinkCow && this.state.cowDrinkMajorityIds && this.state.cowDrinkMajorityIds.has(card.player.id);
                const effDelta = isDrinkCow
                  ? (isMajNow ? "🎯 Manda 3 🍺" : card.isPinkCow ? "🩷 Bebe 3 🍺" : "0 🍺")
                  : card.delta;
                const adjTag = !isDrinkCow && adj !== 0 ? ` <span class="cow-adj-tag">⚖️ ${adj > 0 ? `+${adj}` : adj}</span>` : (isDrinkCow && adj !== 0 ? ` <span class="cow-adj-tag">⚖️ Admin</span>` : "");
                const effClass = isDrinkCow && isMajNow ? "cow-g-maj" : card.colorClass;
                return `
              <div class="cow-pcard ${effClass} ${card.isPinkCow ? "stage-fail-shake" : ""}">
                <div class="cow-pcard-top">
                  ${this.host.renderCharHtml ? this.host.renderCharHtml(card.player, "xs", (isMajNow || card.isMajority) ? "win" : card.isPinkCow ? "fail" : "idle") : `<span class="cow-pav">${card.player.avatar}</span>`}
                  <span class="cow-pname">${escapeHtml(card.player.name)}</span>
                  <span class="cow-pdelta">${effDelta}${adjTag}</span>
                </div>
                <div class="cow-panswer">"${escapeHtml(card.raw)}"</div>
                <div class="cow-pscore">${isDrinkCow ? `Acumulado: ${card.player.sips || 0} 🍺` : isPop ? `Total: ${card.player.score} pts` : `Total: ${card.player.score}/${this.state.targetPts} pts`}</div>
              </div>
            `;
              })
              .join("")}
          </div>
          <p class="small-muted" style="margin:0 0 0.35rem;">👑 El Admin puede ajustar desde su móvil ${isDrinkCow ? "(+1 para incluir sinónimos en la mayoría de 3 tragos)" : `${isPop ? "+90 / -90" : "+1 / -1"} si dos respuestas significan lo mismo (ej: fútbol / soccer)`}.</p>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-cow-next" data-autofocus="true">
              ${isDrinkCow ? "🍻 Repartir tragos en secreto ▶" : isPop ? "Siguiente ronda Popurrí ▶" : (winners.length ? "🏆 ¡Ver Ganador!" : "Siguiente pregunta 🐄 ▶")}
            </button>
          </div>
        </div>
      `;

      this.broadcastAllMobileStates();
      document.getElementById("btn-cow-next").onclick = () => {
        if (isDrinkCow) {
          const toAssign = {};
          const selfDrinks = {};
          (this.state.cowDrinkMajorityIds || new Set()).forEach((pid) => {
            toAssign[pid] = 3;
          });
          if (this.state.cowDrinkPinkId) {
            selfDrinks[this.state.cowDrinkPinkId] = { amount: 3, reason: "🩷 Vaca Rosa (se quedó solo)" };
          }
          const hasMore = this.round < this.maxRounds;
          if (Object.keys(toAssign).length === 0 && Object.keys(selfDrinks).length === 0) {
            if (hasMore) this.nextCowRound();
            else this.showPodium(true);
            return;
          }
          this.startDrinkAssignPhase({
            selfDrinks,
            toAssign,
            title: "🐄 Mente Vacuna — Reparto secreto de tragos",
            subtitle: "Los ganadores de la mayoría mandan 3 tragos en secreto · Vaca Rosa bebe 3.",
            nextLabel: hasMore ? "Siguiente pregunta 🐄 ▶" : "🏆 Ver Podio de la Previa",
            onComplete: () => (hasMore ? this.nextCowRound() : this.showPodium(true)),
          });
        } else if (isPop) {
          this.nextPopurriRound();
        } else if (winners.length) {
          this.showPodium(false, winners.map((w) => w.id));
        } else {
          this.nextCowRound();
        }
      };
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 9. CÓDIGO SECRETO (5×5 CODENAMES) ====================
    startCodigoSecreto(mode = "setup") {
      this.clearTimers();
      const players = this.host.getActivePlayers();
      const teams = {};
      const shuffled = shuffle(players);
      shuffled.forEach((p, idx) => {
        teams[p.id] = idx % 2 === 0 ? "red" : "blue";
      });
      const redTeam = shuffled.filter((p) => teams[p.id] === "red");
      const blueTeam = shuffled.filter((p) => teams[p.id] === "blue");

      this.state.teams = teams;
      this.state.spymasters = {
        red: (redTeam.find((p) => !p.bot) || redTeam[0] || players[0])?.id || null,
        blue: (blueTeam.find((p) => !p.bot) || blueTeam[0] || players[1] || players[0])?.id || null,
      };

      if (mode === "auto") {
        this.launchCodenamesBoard();
      } else {
        this.phase = "CN_SETUP";
        this.renderCodenamesSetup();
      }
    }

    renderCodenamesSetup() {
      const players = this.host.getActivePlayers();
      const redPlayers = players.filter((p) => this.state.teams[p.id] === "red");
      const bluePlayers = players.filter((p) => this.state.teams[p.id] === "blue");
      this.setRoundBadge("Configurar Equipos · 5×5");
      this.setTimerBadge(null);

      this.stageEl.innerHTML = `
        <div class="game-card cn-setup-card">
          <div class="buzz-top-pills">
            <span class="pill-badge">🕵️‍♂️ CÓDIGO SECRETO · 25 PALABRAS</span>
            <span class="pill-badge alt">Elige equipo y Jefe de Espías en tu móvil</span>
          </div>
          <div class="cn-teams-grid">
            <div class="cn-team-box red">
              <h3>🔴 EQUIPO ROJO (${redPlayers.length})</h3>
              <div class="cn-team-list">
                ${redPlayers.map((p) => `<div class="cn-member">${p.avatar} ${escapeHtml(p.name)} ${this.state.spymasters.red === p.id ? '<span class="spy-tag">🕵️ JEFE</span>' : ""}</div>`).join("") || '<div class="small-muted">Sin jugadores</div>'}
              </div>
            </div>
            <div class="cn-team-box blue">
              <h3>🔵 EQUIPO AZUL (${bluePlayers.length})</h3>
              <div class="cn-team-list">
                ${bluePlayers.map((p) => `<div class="cn-member">${p.avatar} ${escapeHtml(p.name)} ${this.state.spymasters.blue === p.id ? '<span class="spy-tag">🕵️ JEFE</span>' : ""}</div>`).join("") || '<div class="small-muted">Sin jugadores</div>'}
              </div>
            </div>
          </div>
          <p class="small-muted" style="text-align:center;margin:0.4rem 0;">1 Jefe de Espías por equipo verá los colores secretos (9 vs 8 + 1 negra 💀) en su móvil.</p>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-cn-start" data-autofocus="true">🚀 ¡Desplegar Tablero 5×5!</button>
            <button class="tv-btn secondary focusable" id="btn-cn-shuffle">🎲 Mezclar equipos</button>
          </div>
        </div>
      `;

      this.broadcastAllMobileStates();
      document.getElementById("btn-cn-start").onclick = () => this.launchCodenamesBoard();
      document.getElementById("btn-cn-shuffle").onclick = () => {
        const sh = shuffle(players);
        sh.forEach((p, idx) => (this.state.teams[p.id] = idx % 2 === 0 ? "red" : "blue"));
        const rt = sh.filter((p) => this.state.teams[p.id] === "red");
        const bt = sh.filter((p) => this.state.teams[p.id] === "blue");
        this.state.spymasters.red = (rt.find((p) => !p.bot) || rt[0])?.id || null;
        this.state.spymasters.blue = (bt.find((p) => !p.bot) || bt[0])?.id || null;
        if (window.PartyAudio) window.PartyAudio.playTab();
        this.renderCodenamesSetup();
      };
      window.PartyDPad.setScope("#screen-game", true);
    }

    launchCodenamesBoard() {
      this.clearTimers();
      // Ensure both teams have valid spymasters
      const players = this.host.getActivePlayers();
      ["red", "blue"].forEach((t) => {
        const members = players.filter((p) => this.state.teams[p.id] === t);
        if (!members.some((p) => p.id === this.state.spymasters[t]) && members.length > 0) {
          this.state.spymasters[t] = (members.find((p) => !p.bot) || members[0]).id;
        }
      });

      const pool = window.PartyContent.getPool("codigo_secreto", [1, 2, 3]);
      const chosen = pool.slice(0, 25);
      chosen.forEach((w) => window.PartyContent.markSeen("codigo_secreto", w));

      const starter = Math.random() < 0.5 ? "red" : "blue";
      const other = starter === "red" ? "blue" : "red";
      // Exact official rules: Starting team = 9, Second team = 8, Neutral = 7, Black Assassin = 1 (Total = 25!)
      const colors = shuffle([
        ...Array(9).fill(starter),
        ...Array(8).fill(other),
        ...Array(7).fill("neutral"),
        "black",
      ]);

      this.state.starter = starter;
      this.state.turn = starter;
      this.state.remRed = starter === "red" ? 9 : 8;
      this.state.remBlue = starter === "blue" ? 9 : 8;
      this.state.clue = null;
      this.state.guessesLeft = 0;
      this.state.lastLog = `Empieza el ${starter === "red" ? "🔴 Equipo Rojo (9 palabras)" : "🔵 Equipo Azul (9 palabras)"}`;
      this.state.board = chosen.map((item, idx) => ({
        word: item.word,
        color: colors[idx],
        revealed: false,
        justRevealed: false,
      }));
      this.phase = "CN_CLUE";

      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playModeTransition();
      }
      this.renderCodenamesBoard();
    }

    renderCodenamesBoard() {
      const turnLabel = this.state.turn === "red" ? "🔴 EQUIPO ROJO" : "🔵 EQUIPO AZUL";
      const spy = this.host.getPlayerById(this.state.spymasters[this.state.turn]);
      this.setRoundBadge(`${turnLabel} · ${this.phase === "CN_CLUE" ? "Dando pista" : "Adivinando"}`);
      const turnKey = `${this.state.turn}_${this.phase}`;
      if (this.state.customTime > 0) {
        if (this.state.cnTimerKey !== turnKey) {
          this.state.cnTimerKey = turnKey;
          this.startTimer(this.resolveTime(60), (t) => this.setTimerBadge(t), () => {
            this.state.turn = this.state.turn === "red" ? "blue" : "red";
            this.state.clue = null;
            this.state.guessesLeft = 0;
            this.phase = "CN_CLUE";
            this.state.cnTimerKey = null;
            this.state.lastLog = `⏱ ¡Tiempo agotado! Turno del ${this.state.turn === "red" ? "🔴 Equipo Rojo" : "🔵 Equipo Azul"}`;
            if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
            this.renderCodenamesBoard();
          }, false);
        }
      } else {
        this.setTimerBadge(null);
      }

      const clueHtml =
        this.phase === "CN_CLUE"
          ? `<div class="cn-clue-banner ${this.state.turn}">🕵️ ${spy ? escapeHtml(spy.name) : "Jefe"} está pensando una pista...</div>`
          : `<div class="cn-clue-banner ${this.state.turn} active">🎯 PISTA ${turnLabel}: <strong>${escapeHtml(this.state.clue.word)} · ${this.state.clue.num}</strong> <span class="cn-gleft">(${this.state.guessesLeft > 20 ? "∞" : this.state.guessesLeft} intentos)</span></div>`;

      this.stageEl.innerHTML = `
        <div class="cn-stage">
          <div class="cn-hud">
            <div class="cn-score-pill red ${this.state.turn === "red" ? "active" : ""}">🔴 ROJO: <strong>${this.state.remRed}</strong></div>
            ${clueHtml}
            <div class="cn-score-pill blue ${this.state.turn === "blue" ? "active" : ""}">🔵 AZUL: <strong>${this.state.remBlue}</strong></div>
          </div>

          <div class="cn-grid-5x5">
            ${this.state.board
              .map(
                (c, i) => `
              <button class="cn-card focusable ${c.revealed ? `revealed c-${c.color}` : "unrevealed"} ${c.justRevealed ? "flip-in" : ""}" data-cn-idx="${i}">
                <span class="cn-word">${escapeHtml(c.word)}</span>
                ${c.revealed && c.color === "black" ? '<span class="cn-skull">💀</span>' : ""}
              </button>
            `
              )
              .join("")}
          </div>

          <div class="cn-footer">
            <span class="cn-log">${escapeHtml(this.state.lastLog || "")}</span>
            ${this.phase === "CN_GUESS" ? `<button class="tv-btn secondary sm focusable" id="btn-cn-pass" data-autofocus="true">✋ Pasar turno</button>` : ""}
          </div>
        </div>
      `;

      // Clear transient flip animation flag
      this.state.board.forEach((c) => (c.justRevealed = false));

      // Allow TV remote / mouse to ALSO click a card during Guess phase!
      this.stageEl.querySelectorAll(".cn-card.unrevealed").forEach((btn) => {
        btn.onclick = () => {
          if (this.phase === "CN_GUESS") {
            this._pickCodenamesCard(Number(btn.dataset.cnIdx), null);
          }
        };
      });
      const passBtn = document.getElementById("btn-cn-pass");
      if (passBtn) passBtn.onclick = () => this._passCodenamesTurn();

      this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", false);
    }

    _passCodenamesTurn() {
      if (this.phase !== "CN_GUESS") return;
      this.state.turn = this.state.turn === "red" ? "blue" : "red";
      this.state.clue = null;
      this.state.guessesLeft = 0;
      this.phase = "CN_CLUE";
      this.state.lastLog = `✋ Turno pasado al ${this.state.turn === "red" ? "🔴 Equipo Rojo" : "🔵 Equipo Azul"}`;
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      this.renderCodenamesBoard();
    }

    _pickCodenamesCard(idx, picker) {
      if (this.phase !== "CN_GUESS") return;
      const card = this.state.board[idx];
      if (!card || card.revealed) return;

      card.revealed = true;
      card.justRevealed = true;
      if (window.PartyAudio) window.PartyAudio.playCardFlip();

      const cur = this.state.turn;
      const opp = cur === "red" ? "blue" : "red";
      const who = picker ? `${picker.avatar} ${picker.name}` : cur === "red" ? "🔴 Rojo" : "🔵 Azul";

      if (card.color === "black") {
        if (window.PartyAudio) window.PartyAudio.playSpyAssassin();
        if (window.PartyFX) window.PartyFX.flashScreen("rgba(220, 38, 38, 0.55)");
        this.finishCodenames(opp, `💀 ¡${who} tocó la PALABRA NEGRA ("${card.word}")! Gana el ${opp === "red" ? "🔴 EQUIPO ROJO" : "🔵 EQUIPO AZUL"}`);
        return;
      }

      if (card.color === "red") this.state.remRed--;
      if (card.color === "blue") this.state.remBlue--;

      if (this.state.remRed <= 0) {
        this.finishCodenames("red", `🎉 ¡EL EQUIPO ROJO DESCUBRIÓ TODAS SUS PALABRAS!`);
        return;
      }
      if (this.state.remBlue <= 0) {
        this.finishCodenames("blue", `🎉 ¡EL EQUIPO AZUL DESCUBRIÓ TODAS SUS PALABRAS!`);
        return;
      }

      if (card.color === cur) {
        if (window.PartyAudio) window.PartyAudio.playSpyGood();
        if (window.PartyFX) window.PartyFX.burst(24, 0.5, 0.5, cur === "red" ? ["#ef4444", "#ffd23f", "#fff"] : ["#3b82f6", "#67e8f9", "#fff"]);
        this.state.guessesLeft--;
        this.state.lastLog = `✅ ¡${who} acertó "${card.word}"!`;
        if (this.state.guessesLeft <= 0) {
          this.state.turn = opp;
          this.state.clue = null;
          this.phase = "CN_CLUE";
          if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
        }
      } else if (card.color === "neutral") {
        if (window.PartyAudio) window.PartyAudio.playSpyNeutral();
        this.state.lastLog = `😐 "${card.word}" era NEUTRAL — cambia el turno`;
        this.state.turn = opp;
        this.state.clue = null;
        this.phase = "CN_CLUE";
        if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      } else {
        if (window.PartyAudio) window.PartyAudio.playWrong();
        this.state.lastLog = `😬 ¡Ups! "${card.word}" era del equipo rival — cambia el turno`;
        this.state.turn = opp;
        this.state.clue = null;
        this.phase = "CN_CLUE";
        if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      }

      this.renderCodenamesBoard();
    }

    _onCodenamesAction(player, msg) {
      if (this.phase === "CN_SETUP") {
        if (msg.action === "cn_team" && (msg.team === "red" || msg.team === "blue")) {
          const oldTeam = this.state.teams[player.id];
          this.state.teams[player.id] = msg.team;
          if (this.state.spymasters[oldTeam] === player.id) this.state.spymasters[oldTeam] = null;
          if (window.PartyAudio) window.PartyAudio.playTab();
          this.renderCodenamesSetup();
        } else if (msg.action === "cn_spy") {
          const t = this.state.teams[player.id] || "red";
          this.state.spymasters[t] = player.id;
          if (window.PartyAudio) window.PartyAudio.playSelect();
          this.renderCodenamesSetup();
        }
        return;
      }

      const team = this.state.teams[player.id];
      const isSpy = this.state.spymasters[team] === player.id;

      if (this.phase === "CN_CLUE" && msg.action === "cn_clue" && isSpy && team === this.state.turn) {
        const word = String(msg.word || "").trim().toUpperCase().split(/\s+/)[0].slice(0, 20);
        const num = msg.num === "∞" ? "∞" : Math.max(0, Math.min(9, Number(msg.num) || 1));
        if (!word) return;
        this.state.clue = { word, num };
        this.state.guessesLeft = num === "∞" || num === 0 ? 99 : num;
        this.state.lastLog = `🕵️ ${player.name} dio la pista: ${word} · ${num}`;
        this.phase = "CN_GUESS";
        if (window.PartyAudio) {
          window.PartyAudio.playSelect();
          window.PartyAudio.setMusicMode("tension");
        }
        this.renderCodenamesBoard();
        return;
      }

      if (this.phase === "CN_GUESS" && team === this.state.turn && !isSpy) {
        if (msg.action === "cn_pick") {
          this._pickCodenamesCard(Number(msg.index), player);
        } else if (msg.action === "cn_pass") {
          this._passCodenamesTurn();
        }
      }
    }

    finishCodenames(winningTeam, reasonText) {
      this.clearTimers();
      this.phase = "CN_END";
      const winners = this.host.getActivePlayers().filter((p) => this.state.teams[p.id] === winningTeam);
      winners.forEach((p) => (p.score += 500));
      if (!this.state.winsAwarded) {
        this.state.winsAwarded = true;
        this.host.awardWins(winners.map((w) => w.id));
      }
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playWin();
      }
      if (window.PartyFX) window.PartyFX.celebratePodium();

      // Reveal entire 5x5 board so everyone sees all secret colors!
      this.stageEl.innerHTML = `
        <div class="cn-stage">
          <div class="result-headline ok" style="margin-bottom:0.4rem;">${escapeHtml(reasonText)}</div>
          <div class="cn-grid-5x5 compact">
            ${this.state.board
              .map(
                (c) => `
              <div class="cn-card revealed c-${c.color} ${c.revealed ? "" : "dim-unpicked"}">
                <span class="cn-word">${escapeHtml(c.word)}</span>
                ${c.color === "black" ? '<span class="cn-skull">💀</span>' : ""}
              </div>
            `
              )
              .join("")}
          </div>
          <div class="stage-actions" style="margin-top:0.5rem;">
            <button class="tv-btn primary focusable" id="btn-cn-podium" data-autofocus="true">🏆 Ver Podio y Victorias</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-cn-podium").onclick = () => this.showPodium(false, winners.map((w) => w.id));
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== PODIUM ====================
    showPodium(isDrink = false, explicitWinnerIds = null) {
      this.clearTimers();
      this.phase = "PODIUM";
      this.setTimerBadge(null);
      this.setRoundBadge("Resultados Finales");
      if (window.PartyAudio) { window.PartyAudio.setMusicMode("lobby"); window.PartyAudio.playWin(); }
      if (window.PartyFX) window.PartyFX.celebratePodium();

      const sorted = this.host.players.slice().sort((a, b) => (isDrink ? (b.sips || 0) - (a.sips || 0) : b.score - a.score));

      // Award persistent victory trophies (+1 🏆) once per finished match!
      if (!this.state.winsAwarded && sorted.length > 0) {
        this.state.winsAwarded = true;
        let winIds = explicitWinnerIds;
        if (!winIds) {
          const topVal = isDrink ? sorted[0].sips || 0 : sorted[0].score;
          winIds = topVal > 0
            ? sorted.filter((p) => (isDrink ? (p.sips || 0) === topVal : p.score === topVal)).map((p) => p.id)
            : [sorted[0].id];
        }
        this.host.awardWins(winIds);
      }

      const manyCls = sorted.length > 5 ? "many" : "";
      const medals = ["🥇", "🥈", "🥉"];
      this.stageEl.innerHTML = `
        <div class="game-card center-stage podium-stage ps2-marquee-card">
          <div class="podium-head-row">
            <span class="podium-trophy">🏆</span>
            <h2 class="stage-title" style="margin:0;">${isDrink ? "¡FIN DE LA PREVIA!" : "¡PODIO FINAL!"}</h2>
            <span class="pill-badge" style="margin:0;">${sorted.length} jugadores</span>
          </div>
          ${sorted.length > 6 ? `<p class="small-muted" style="margin:0.15rem 0 0.2rem;">↕️ Usa las flechas del mando TV para recorrer toda la clasificación</p>` : ""}
          <div class="podium-list ${manyCls}">
            ${sorted.map((p, i) => `
              <div class="podium-row focusable ${i === 0 ? "gold" : i === 1 ? "silver" : i === 2 ? "bronze" : ""}" tabindex="0">
                <div class="podium-rank">${medals[i] || `#${i + 1}`}</div>
                <div class="podium-avatar">${this.host.renderCharHtml ? this.host.renderCharHtml(p, sorted.length > 8 ? "xs" : "sm", i === 0 ? "win" : i === sorted.length - 1 && sorted.length > 2 ? "fail" : "idle") : p.avatar}</div>
                <div class="podium-name">${escapeHtml(p.name)} <span class="win-pill">🏆 ${p.wins || 0}</span></div>
                <div class="podium-score">${isDrink ? `🍺 ${p.sips || 0} · ${p.score} pts` : `${p.score} pts`}</div>
              </div>
            `).join("")}
          </div>
          <p class="small-muted" style="margin:0.25rem 0 0;">Los puntos se reinician al empezar otra partida · Tus victorias 🏆 se conservan.</p>
          <div class="stage-actions" style="margin-top:0.55rem;">
            <button class="tv-btn primary focusable" id="btn-podium-again" data-autofocus="true">🔄 Jugar otra vez</button>
            <button class="tv-btn secondary focusable" id="btn-podium-games">🎮 Elegir otro juego</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-podium-again").onclick = () => this.start(this.gameId, this.configValue, this.lobbyOpts);
      document.getElementById("btn-podium-games").onclick = () => this.host.exitGameToModes();
      window.PartyDPad.setScope("#screen-game", true);
    }
  }

  window.PARTY_GAMES = GAME_CATALOG;
  window.PARTY_PREVIA_GAMES = PREVIA_CATALOG;
  window.PARTY_ANON_DRINK_PHRASES = ANON_DRINK_PHRASES;
  window.PartyGameRunner = GameRunner;
})();
