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
      id: "drink",
      name: "Popurrí Borracho",
      icon: "🍻",
      accent: "#f59e0b",
      tag: "🍺 MIX PREVIA · +18",
      isPrevia: true,
      supportsDifficulty: false,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "Sin límite",
      desc: "Mix total: Yo Nunca, ¿Qué Prefieres?, Duelos, 5 Segundos, La Bomba, La Pirámide (Torre 4 pisos), Caballos (3 etapas), Mayor o Menor, Quinito y El Bicho.",
      configLabel: "Rondas",
      defaultConfigIdx: 1,
      configOptions: [
        { value: 8, label: "🍺 8 rondas (Calentar)" },
        { value: 12, label: "🔥 12 rondas (Fiesta)" },
        { value: 18, label: "💀 18 rondas (Larga)" },
        { value: 30, label: "∞ Maratón (30)" },
      ],
      defaultTimeIdx: 1,
      timeOptions: [
        { value: 12, label: "⚡ 12s" },
        { value: 20, label: "⏱ 20s (Normal)" },
        { value: 35, label: "🛋️ 35s" },
        { value: 0, label: "∞ Sin tiempo" },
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
      id: "drink_quinito",
      name: "Quinito: Mayor o Menor",
      icon: "🎲",
      accent: "#ef4444",
      tag: "🍺 Cubilete · Farol",
      isPrevia: true,
      supportsDifficulty: false,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "5–15 min",
      desc: "2 dados en cubilete secreto: anuncia una jugada mayor (o tírate un farol). El siguiente decide si se lo cree o levanta el cubilete.",
      configLabel: "Rondas",
      defaultConfigIdx: 1,
      configOptions: [
        { value: 5, label: "🎲 5 rondas" },
        { value: 8, label: "🎲 8 rondas" },
        { value: 12, label: "🔥 12 rondas" },
      ],
      defaultTimeIdx: 0,
      timeOptions: [
        { value: 0, label: "∞ Sin tiempo" },
        { value: 25, label: "⏱ 25s/turno" },
      ],
    },
    {
      id: "drink_bicho",
      name: "El Bicho",
      icon: "🪲",
      accent: "#10b981",
      tag: "🍺 Baraja Española",
      isPrevia: true,
      supportsDifficulty: false,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "5–15 min",
      desc: "Cada uno recibe 1 carta boca abajo. Cambia con el siguiente o plántate (el Rey bloquea). ¡La carta más baja bebe 2 y la mayor reparte 2!",
      configLabel: "Rondas",
      defaultConfigIdx: 1,
      configOptions: [
        { value: 5, label: "🪲 5 rondas" },
        { value: 8, label: "🪲 8 rondas" },
        { value: 12, label: "🔥 12 rondas" },
      ],
      defaultTimeIdx: 0,
      timeOptions: [
        { value: 0, label: "∞ Sin tiempo" },
        { value: 25, label: "⏱ 25s/turno" },
      ],
    },
    {
      id: "drink_duelos",
      name: "Duelos",
      icon: "⚔️",
      accent: "#f97316",
      tag: "🍺 Cara a Cara · 5 Rondas",
      isPrevia: true,
      supportsDifficulty: false,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "6–15 min",
      desc: "2 duelistas cara a cara en 5 preguntas picantes. Si coinciden en a quién votar, sobreviven y todos beben 1; si fallan, beben 5 − acertadas.",
      configLabel: "Duelos",
      defaultConfigIdx: 1,
      configOptions: [
        { value: 3, label: "⚔️ 3 duelos" },
        { value: 5, label: "⚔️ 5 duelos" },
        { value: 8, label: "🔥 8 duelos" },
      ],
      defaultTimeIdx: 0,
      timeOptions: [
        { value: 0, label: "∞ Sin tiempo" },
        { value: 20, label: "⏱ 20s/preg" },
      ],
    },
    {
      id: "drink_bomba",
      name: "Cultura Chupística / Bomba",
      icon: "💣",
      accent: "#dc2626",
      tag: "🍺 Tiempo Oculto · Mando o Móvil",
      isPrevia: true,
      supportsDifficulty: false,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "5–15 min",
      desc: "Categorías libres o por letra (sin W). Pasa la bomba (30–60s ocultos) desde el móvil o solo con el mando TV (OK pasa · ↑ vuelve al anterior).",
      configLabel: "Rondas",
      defaultConfigIdx: 1,
      configOptions: [
        { value: 4, label: "💣 4 bombas" },
        { value: 6, label: "💣 6 bombas" },
        { value: 10, label: "🔥 10 bombas" },
      ],
      defaultTimeIdx: 0,
      timeOptions: [
        { value: 0, label: "💣 Oculto (30–60s)" },
      ],
    },
    {
      id: "drink_piramide",
      name: "La Pirámide",
      icon: "🔺",
      accent: "#eab308",
      tag: "🍺 Baraja Española · Farol ×2",
      isPrevia: true,
      supportsDifficulty: false,
      minPlayers: 2,
      playersLabel: "2–24 jugadores",
      duration: "8–18 min",
      desc: "2 cartas por jugador y pirámide de 4 o 5 niveles. Manda tragos diciendo la verdad o faroleando; si te retan y pillan o fallan, ¡se bebe el DOBLE!",
      configLabel: "Pirámide",
      defaultConfigIdx: 1,
      configOptions: [
        { value: 3, label: "🔺 3 niveles (6 cartas)" },
        { value: 4, label: "🔺 4 niveles (10 cartas)" },
        { value: 5, label: "🔥 5 niveles (15 cartas)" },
        { value: 6, label: "💀 6 niveles (21 cartas)" },
      ],
      defaultTimeIdx: 0,
      timeOptions: [
        { value: 0, label: "∞ Sin tiempo" },
      ],
    },
  ];

  const HORSE_SUITS = [
    { id: "oros",    name: "Oros",    color: "#f59e0b" },
    { id: "copas",   name: "Copas",   color: "#ef4444" },
    { id: "espadas", name: "Espadas", color: "#3b82f6" },
    { id: "bastos",  name: "Bastos",  color: "#10b981" },
  ];

  // Authentic Spanish Quinito hand ranking (lowest rank=0 -> highest rank=20)
  const QUINITO_HANDS = [
    { id: "31", d1: 3, d2: 1, rank: 0,  label: "31" },
    { id: "32", d1: 3, d2: 2, rank: 1,  label: "32" },
    { id: "41", d1: 4, d2: 1, rank: 2,  label: "41" },
    { id: "42", d1: 4, d2: 2, rank: 3,  label: "42" },
    { id: "43", d1: 4, d2: 3, rank: 4,  label: "43" },
    { id: "51", d1: 5, d2: 1, rank: 5,  label: "51" },
    { id: "52", d1: 5, d2: 2, rank: 6,  label: "52" },
    { id: "53", d1: 5, d2: 3, rank: 7,  label: "53" },
    { id: "54", d1: 5, d2: 4, rank: 8,  label: "54" },
    { id: "61", d1: 6, d2: 1, rank: 9,  label: "61" },
    { id: "62", d1: 6, d2: 2, rank: 10, label: "62" },
    { id: "63", d1: 6, d2: 3, rank: 11, label: "63" },
    { id: "64", d1: 6, d2: 4, rank: 12, label: "64" },
    { id: "65", d1: 6, d2: 5, rank: 13, label: "65" },
    { id: "11", d1: 1, d2: 1, rank: 14, label: "Pareja 1-1", pair: true },
    { id: "22", d1: 2, d2: 2, rank: 15, label: "Pareja 2-2", pair: true },
    { id: "33", d1: 3, d2: 3, rank: 16, label: "Pareja 3-3", pair: true },
    { id: "44", d1: 4, d2: 4, rank: 17, label: "Pareja 4-4", pair: true },
    { id: "55", d1: 5, d2: 5, rank: 18, label: "Pareja 5-5", pair: true },
    { id: "66", d1: 6, d2: 6, rank: 19, label: "Pareja 6-6", pair: true },
    { id: "21", d1: 2, d2: 1, rank: 20, label: "21 ¡QUINITO!", quinito: true },
  ];
  // Second Quinito mode: Highest Sum 2..12!
  const QUINITO_SUM_HANDS = Array.from({ length: 11 }, (_, i) => {
    const val = i + 2;
    return {
      id: String(val),
      rank: i,
      label: val === 12 ? "12 ¡DOBLE SEIS!" : String(val),
      quinito: val === 12,
    };
  });
  const DIE_FACES = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

  function getQuinitoHandsList(mode) {
    return mode === "sum" ? QUINITO_SUM_HANDS : QUINITO_HANDS;
  }

  function getQuinitoHandForMode(mode, d1, d2) {
    if (mode === "sum") {
      const s = Number(d1) + Number(d2);
      return QUINITO_SUM_HANDS.find((h) => h.id === String(s)) || QUINITO_SUM_HANDS[0];
    }
    return getQuinitoHand(d1, d2);
  }

  function getQuinitoHand(a, b) {
    const d1 = Math.max(a, b), d2 = Math.min(a, b);
    const key = `${d1}${d2}`;
    return QUINITO_HANDS.find((h) => h.id === key) || QUINITO_HANDS[0];
  }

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

    isPreviaGame() {
      return ["drink", "drink_cow", "drink_quinito", "drink_bicho", "drink_horses", "drink_duelos", "drink_bomba", "drink_prefieres", "drink_fivesec", "drink_piramide"].includes(this.gameId);
    }

    _renderPreviaSipStrip() {
      const players = this.host.players || [];
      if (!players.length) return "";
      return `
        <div class="previa-sip-strip">
          ${players.map((p) => `
            <div class="previa-av-card ${p.connected || p.bot ? "" : "offline"}" style="--pcol:${p.color}">
              ${this.host.renderCharHtml(p, "xs", p.connected || p.bot ? "idle" : "fail")}
              <div class="pav-info">
                <span class="pav-name">${escapeHtml(p.name)}</span>
                <span class="pav-sips">🍺 ${p.sips || 0}</span>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }

    /** Computes clean perimeter seat coordinates (x%, y%) around a green felt table / ring arena */
    _calcPerimeterSeats(count, rx = 42, ry = 37) {
      const topY = Math.max(11, 50 - ry);
      const botY = Math.min(89, 50 + ry);
      const leftX = Math.max(9, 50 - rx);
      const rightX = Math.min(91, 50 + rx);
      if (count <= 1) return [{ x: 50, y: botY }];
      if (count === 2) return [{ x: 50, y: botY }, { x: 50, y: topY }];
      if (count === 3) return [{ x: 50, y: botY }, { x: leftX, y: Math.max(20, 50 - Math.round(ry * 0.55)) }, { x: rightX, y: Math.max(20, 50 - Math.round(ry * 0.55)) }];
      if (count === 4) return [{ x: 50, y: botY }, { x: leftX, y: 50 }, { x: 50, y: topY }, { x: rightX, y: 50 }];
      const out = [];
      for (let i = 0; i < count; i++) {
        // Start at bottom (90 deg = PI/2) and go clockwise
        const ang = Math.PI / 2 + (i * 2 * Math.PI) / count;
        out.push({
          x: Number((50 + Math.cos(ang) * rx).toFixed(1)),
          y: Number((50 + Math.sin(ang) * ry).toFixed(1)),
        });
      }
      return out;
    }

    /** Smoothly flies an HTML element from fromPos {x,y}% to toPos {x,y}% inside a container */
    _flyActor(containerEl, fromPos, toPos, html, durationMs = 500, extraTransform = "") {
      if (!containerEl || !fromPos || !toPos) return;
      const el = document.createElement("div");
      el.className = "fly-actor";
      el.style.left = `${fromPos.x}%`;
      el.style.top = `${fromPos.y}%`;
      el.style.transition = `left ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), top ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${durationMs}ms ease, opacity 180ms ease`;
      el.innerHTML = html;
      containerEl.appendChild(el);
      void el.offsetWidth;
      requestAnimationFrame(() => {
        el.style.left = `${toPos.x}%`;
        el.style.top = `${toPos.y}%`;
        if (extraTransform) el.style.transform = `translate(-50%, -50%) ${extraTransform}`;
      });
      setTimeout(() => {
        el.style.opacity = "0";
        setTimeout(() => el.remove(), 190);
      }, durationMs);
    }

    getEffectiveMode() {
      if (this.gameId === "popurri") return this.state.subMode;
      if (this.gameId === "drink" && this.state.drinkSubMode) return this.state.drinkSubMode;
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
      if (this.introInterval) { clearInterval(this.introInterval); this.introInterval = null; }
      if (this.bombaTimer) { clearTimeout(this.bombaTimer); this.bombaTimer = null; }
      if (this.bombaTickTimer) { clearInterval(this.bombaTickTimer); clearTimeout(this.bombaTickTimer); this.bombaTickTimer = null; }
      if (this.fiveSecInterval) { clearInterval(this.fiveSecInterval); this.fiveSecInterval = null; }
      this.botTimers.forEach((id) => clearTimeout(id));
      this.botTimers = [];
      this._timerArgs = null;
    }

    /** Shows a 5-second intro splash announcing the upcoming game so everyone can prepare */
    _showGameIntroSplash({ badge, icon, title, desc, sec = 5, onGo }) {
      this.clearTimers();
      this.phase = "GAME_INTRO";
      this.setTimerBadge(null);
      let rem = Math.max(2, Math.round(sec));
      if (window.PartyAudio) window.PartyAudio.playModeTransition();
      if (window.PartyFX) window.PartyFX.burst(28, 0.5, 0.42);

      let launched = false;
      const fireGo = () => {
        if (launched || !this.active) return;
        launched = true;
        this.clearTimers();
        if (typeof onGo === "function") onGo();
      };

      this.stageEl.innerHTML = `
        <div class="game-card center-stage mode-transition-card ps2-marquee-card">
          <div class="pill-badge">${escapeHtml(badge || "🎮 SIGUIENTE JUEGO")}</div>
          <div class="transition-emoji">${icon || "🎮"}</div>
          <h2 class="transition-title">${escapeHtml(title || "¡Prepárate!")}</h2>
          <div class="mode-rule-box">
            <div class="mode-rule-label">📋 PREPÁRATE — EMPIEZA EN <span id="intro-sec-num">${rem}</span>s</div>
            <p class="mode-rule-text">${escapeHtml(desc || "¡Atentos a la TV y al móvil!")}</p>
          </div>
          <div class="transition-bar"><div class="transition-bar-fill" style="animation-duration:${rem}s;"></div></div>
          <div class="stage-actions">
            <button class="tv-btn primary sm focusable" id="btn-intro-go" data-autofocus="true">¡Empezar ya! ▶</button>
          </div>
        </div>
      `;
      this.broadcastAllMobileStates();
      const goBtn = document.getElementById("btn-intro-go");
      if (goBtn) goBtn.onclick = fireGo;
      window.PartyDPad.setScope("#screen-game", true);

      this.introInterval = setInterval(() => {
        if (!this.active || this.phase !== "GAME_INTRO") {
          clearInterval(this.introInterval);
          this.introInterval = null;
          return;
        }
        rem--;
        const numEl = document.getElementById("intro-sec-num");
        if (numEl && rem > 0) numEl.textContent = String(rem);
        if (rem <= 0) {
          fireGo();
        }
      }, 1000);
    }

    isBusyForReflex() {
      // Never interrupt while a game countdown timer is actively running, or while typing/drawing/allocating drinks/5s clock/live bomb
      if (this.timer || this.fiveSecInterval || this.bombaTimer) return true;
      return ["COW_INPUT", "DRAW_ACTIVE", "GARTIC_PROMPT", "GARTIC_DRAW", "GARTIC_GUESS", "DRINK_ASSIGN", "DRINK_LEDGER", "FIVE_SEC_RUN", "BOMBA_LIVE"].includes(this.phase);
    }

    onArrowUp() {
      if (this.phase === "BOMBA_LIVE") {
        this._undoBomba();
        return true;
      }
      return false;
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
        adv: (lobbyOpts && lobbyOpts.adv && typeof lobbyOpts.adv === "object") ? { ...lobbyOpts.adv } : {},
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

      if (window.PartyAudio) {
        let baseAudio = "menu";
        if (gameId === "popurri" || gameId === "drink") {
          baseAudio = "popurri";
        } else if (gameId === "drink_bicho" || gameId === "drink_piramide" || gameId === "drink_horses") {
          baseAudio = "previa_cards";
        } else if (meta && meta.isPrevia) {
          baseAudio = "previa";
        }
        window.PartyAudio.setBaseMusicMode(baseAudio);
        window.PartyAudio.setMusicMode("lobby");
      }

      const launchGameBody = () => {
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
          this.maxRounds = Number(configValue) || 12;
          this.state.deck = window.PartyContent.getPool("drink", [1, 2, 3]);
          this.state.drinkQueue = [];
          this.state.drinkLastSub = null;
          this.state.drinkSubMode = null;
          this.nextDrinkRound();
        } else if (gameId === "drink_horses") {
          this.startHorseRaceGame(Number(configValue) || 3);
        } else if (gameId === "drink_cow") {
          this.startMenteVacuna(Number(configValue) || 8, true);
        } else if (gameId === "drink_quinito") {
          this.maxRounds = Number(configValue) || 8;
          this.state.quinitoMode = lobbyOpts.quinitoMode || "classic";
          this.startQuinitoRound();
        } else if (gameId === "drink_bicho") {
          this.maxRounds = Number(configValue) || 8;
          this.startBichoRound();
        } else if (gameId === "drink_duelos") {
          this.maxRounds = Number(configValue) || 5;
          this.state.duelosPickMode = lobbyOpts.duelosPickMode || "vote";
          this.startDueloRound();
        } else if (gameId === "drink_bomba") {
          this.maxRounds = Number(configValue) || 6;
          this.state.bombaOrder = lobbyOpts.bombaOrder || "order";
          this.state.bombaShowNext = lobbyOpts.bombaShowNext !== false;
          this.state.usedBombaPrompts = new Set();
          this.startBombaRound();
        } else if (gameId === "drink_piramide") {
          this.startPiramideGame(Math.max(3, Math.min(6, Number(configValue) || 4)), false);
        }
      };

      // Popurrí & Popurrí Borracho show their own 5s splash right before Round 1
      if (gameId === "popurri" || gameId === "drink") {
        launchGameBody();
      } else {
        this._showGameIntroSplash({
          badge: meta.isPrevia ? "🍺 ZONA PREVIA · ¡A JUGAR!" : "🎮 ¡EMPIEZA LA PARTIDA!",
          icon: meta.icon,
          title: meta.name,
          desc: meta.desc,
          sec: 5,
          onGo: launchGameBody,
        });
      }
    }

    stop(notifyMobiles = true) {
      this.clearTimers();
      this.active = false;
      this.phase = "IDLE";
      this.state = {};
      if (window.PartyAudio) {
        window.PartyAudio.setBaseMusicMode(this.host && this.host.inPreviaContext ? "previa" : "menu");
        window.PartyAudio.setMusicMode("lobby");
      }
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
        el.classList.toggle("urgent", isUrgent);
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
          stateKey: `${this.gameId || ""}|${this.state.subMode || this.state.drinkSubMode || ""}|${this.phase || ""}|${this.round || 0}|${this.state.garticVoteIdx ?? ""}`,
          phase: this.phase || "",
          score: player.score,
          sips: player.sips || 0,
          isPrevia: this.isPreviaGame(),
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
      else if (effMode === "drink_highlow") this._onHighLowAction(player, msg);
      else if (effMode === "drink_quinito") this._onQuinitoAction(player, msg);
      else if (effMode === "drink_bicho") this._onBichoAction(player, msg);
      else if (effMode === "drink_prefieres") this._onPrefieresAction(player, msg);
      else if (effMode === "drink_duelos") this._onDueloAction(player, msg);
      else if (effMode === "drink_fivesec") this._onFiveSecAction(player, msg);
      else if (effMode === "drink_bomba") this._onBombaAction(player, msg);
      else if (effMode === "drink_piramide") this._onPiramideAction(player, msg);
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
              title: `✅ Apuesta: Caballo de ${h.name} · ${myBet.amount} 🍺`,
              subtitle: "Esperando al resto de jugadores para dar la salida...",
            };
          }
          return {
            view: "horse_bet",
            title: "🐎 Carrera de Caballos (3 Etapas)",
            subtitle: "Elige tu caballo de la baraja española y apuesta 1 a 5 tragos",
            horses: HORSE_SUITS,
          };
        }
        return { view: "waiting", title: "🐎 ¡CARRERA EN DIRECTO!", subtitle: "¡Anima a tu caballo mirando la TV!" };
      }

      if (effMode === "drink_highlow") {
        if (this.phase === "HL_TURN") {
          const curP = this.state.hlTurnOrder && this.state.hlTurnOrder[this.state.hlIdx % this.state.hlTurnOrder.length];
          if (curP && curP.id === player.id) {
            return {
              view: "high_low",
              card: this.state.hlCurrentCard,
              penalty: Math.max(2, this.state.hlTurnNum || 1),
              streak: (this.state.hlTurnNum || 1) - 1,
            };
          }
          return {
            view: "waiting",
            title: `🃏 Turno de ${curP ? curP.name : "..."}`,
            subtitle: `Bote si falla: ${Math.max(2, this.state.hlTurnNum || 1)} tragos · ¡Mira la carta en la TV!`,
          };
        }
        return { view: "waiting", title: "🃏 Mayor o Menor", subtitle: "Mira el resultado en la TV" };
      }

      if (effMode === "drink_quinito") {
        const q = this.state.quinito;
        if (!q) return { view: "waiting", title: "🎲 Quinito", subtitle: "Preparando..." };
        const actor = this.host.getPlayerById(q.actorId);
        if (this.phase === "QUINITO_ROLL") {
          if (player.id === q.actorId) {
            return {
              view: "quinito_roll",
              mode: q.mode || "classic",
              pot: q.pot,
              minRank: q.declared ? q.declared.rank : -1,
              prevLabel: q.declared ? q.declared.label : null,
              currentDice: q.realDice || null,
              canPickSingle: Boolean(q.realDice && q.realDice.length === 2),
            };
          }
          return { view: "waiting", title: `🎲 Tira ${actor ? actor.name : "..."}`, subtitle: `Bote actual: ${q.pot} 🍺` };
        }
        if (this.phase === "QUINITO_DECLARE") {
          if (player.id === q.actorId) {
            const minRank = q.declared ? q.declared.rank : -1;
            const handsList = getQuinitoHandsList(q.mode);
            return {
              view: "quinito_declare",
              mode: q.mode || "classic",
              dice: q.realDice,
              realHand: q.realHand,
              pot: q.pot,
              prevLabel: q.declared ? q.declared.label : null,
              hands: handsList.map((h) => ({ ...h, allowed: h.rank > minRank, isReal: h.id === q.realHand.id })),
            };
          }
          return { view: "waiting", title: `🤫 ${actor ? actor.name : "..."} mira bajo el cubilete`, subtitle: "¿Dirá la verdad o se tirará un farol?" };
        }
        if (this.phase === "QUINITO_DECIDE") {
          if (player.id === q.challengerId) {
            const prevP = this.host.getPlayerById(q.actorId);
            const maxRank = getQuinitoHandsList(q.mode).length - 1;
            return {
              view: "quinito_decide",
              mode: q.mode || "classic",
              fromName: prevP ? prevP.name : "Rival",
              declared: q.declared,
              pot: q.pot,
              canBeat: q.declared && q.declared.rank < maxRank,
            };
          }
          const ch = this.host.getPlayerById(q.challengerId);
          return { view: "waiting", title: `🤔 Decide ${ch ? ch.name : "..."}`, subtitle: `${actor ? actor.name : "..."} anunció ${q.declared ? q.declared.label : ""} (Bote: ${q.pot} 🍺)` };
        }
        return { view: "waiting", title: "🎲 Quinito", subtitle: "Mira el cubilete en la TV" };
      }

      if (effMode === "drink_bicho") {
        const b = this.state.bicho;
        if (!b) return { view: "waiting", title: "🪲 El Bicho", subtitle: "Repartiendo cartas..." };
        const myCard = b.cards[player.id];
        if (this.phase === "BICHO_TURN") {
          const curP = b.order[b.idx];
          const isMyTurn = curP && curP.id === player.id;
          const isLast = b.idx === b.order.length - 1;
          const nextP = !isLast ? b.order[b.idx + 1] : null;
          return {
            view: "bicho_hand",
            card: myCard,
            isMyTurn,
            isLast,
            nextName: nextP ? nextP.name : null,
            turnName: curP ? curP.name : "...",
            lastMsg: b.lastMsg || "",
          };
        }
        return { view: "waiting", title: "🪲 El Bicho", subtitle: "¡Cartas boca arriba en la TV!" };
      }

      if (effMode === "drink_prefieres") {
        const pr = this.state.prefieres;
        if (this.phase === "PREF_VOTE" && pr) {
          return {
            view: "prefieres_vote",
            a: pr.q.a,
            b: pr.q.b,
            choice: pr.votes[player.id] || null,
          };
        }
        return { view: "waiting", title: "🔵🔴 ¿Qué Prefieres?", subtitle: "Mira los resultados en la TV" };
      }

      if (effMode === "drink_duelos") {
        const d = this.state.duelo;
        if (!d) return { view: "waiting", title: "⚔️ Duelos", subtitle: "Preparando..." };
        if (this.phase === "DUELO_NOMINATE") {
          const voted = d.nomVotes && d.nomVotes[player.id];
          return {
            view: "vote_player",
            title: "⚔️ ¿Quién quieres que salga al Duelo?",
            subtitle: voted ? "Voto enviado ✅ · Los 2 más votados se enfrentan" : "Elige a un jugador para el duelo",
            players: activePlayers,
            votedId: voted || null,
          };
        }
        if (this.phase === "DUELO_PICK_RIVAL") {
          if (player.id === d.pickerId) {
            return {
              view: "duelo_pick_rival",
              players: activePlayers.filter((p) => p.id !== player.id),
            };
          }
          const pk = this.host.getPlayerById(d.pickerId);
          return { view: "waiting", title: `⚔️ ${pk ? pk.name : "Un jugador"} elige rival...`, subtitle: "¡Cruza los dedos!" };
        }
        if (this.phase === "DUELO_VOTE") {
          const isA = player.id === d.fighterA.id;
          const isB = player.id === d.fighterB.id;
          if (isA || isB) {
            return {
              view: "duelo_vote",
              question: d.question,
              roundNum: d.subRound,
              streak: d.streak,
              failSips: Math.max(1, 5 - d.streak),
              myPick: d.picks[player.id] || null,
              optA: { id: d.fighterA.id, name: d.fighterA.name, avatar: d.fighterA.avatar, isMe: isA },
              optB: { id: d.fighterB.id, name: d.fighterB.name, avatar: d.fighterB.avatar, isMe: isB },
            };
          }
          return {
            view: "waiting",
            title: `⚔️ Duelo ${d.subRound}/5: ${d.fighterA.name} vs ${d.fighterB.name}`,
            subtitle: "Si coinciden en el mismo nombre, toda la sala bebe 1 🍺 · Si fallan, beben ellos",
          };
        }
        return { view: "waiting", title: "⚔️ Duelos", subtitle: "Mira la TV para el resultado" };
      }

      if (effMode === "drink_fivesec") {
        const fs = this.state.fiveSec;
        if (!fs) return { view: "waiting", title: "⏱️ 5 Segundos", subtitle: "Preparando..." };
        const isTarget = player.id === fs.target.id;
        if (this.phase === "FIVE_SEC_READY") {
          if (isTarget) {
            return { view: "five_sec_ready", prompt: null, mode: "ready" };
          }
          return { view: "waiting", title: `⏱️ 5 Segundos para ${fs.target.name}`, subtitle: "🔒 El reto se descubrirá en cuanto pulse ¡EMPEZAR! (5,5s)" };
        }
        if (this.phase === "FIVE_SEC_RUN") {
          if (isTarget) {
            return { view: "five_sec_ready", prompt: fs.prompt, mode: "run" };
          }
          return { view: "waiting", title: `🔥 ¡ESCUCHA A ${fs.target.name.toUpperCase()}!`, subtitle: fs.prompt };
        }
        if (this.phase === "FIVE_SEC_VOTE") {
          if (isTarget) {
            return { view: "waiting", title: "⚖️ El salón está juzgando tu respuesta...", subtitle: "¿Cuela o no cuela?" };
          }
          return {
            view: "five_sec_vote",
            targetName: fs.target.name,
            prompt: fs.prompt,
            timedOut: Boolean(fs.timedOut),
            myVote: fs.votes[player.id] || null,
          };
        }
        return { view: "waiting", title: "⏱️ 5 Segundos", subtitle: "Mira la TV" };
      }

      if (effMode === "drink_bomba") {
        const bm = this.state.bomba;
        if (!bm) return { view: "waiting", title: "💣 La Bomba", subtitle: "Preparando..." };
        if (this.phase === "BOMBA_LIVE") {
          const holder = bm.players[bm.holderIdx];
          const nextP = bm.players[bm.nextIdx];
          if (holder && holder.id === player.id) {
            return {
              view: "bomba_holder",
              prompt: bm.prompt.text,
              letter: bm.prompt.letter,
              passes: bm.passes,
            };
          }
          return {
            view: "bomba_wait",
            prompt: bm.prompt.text,
            holderName: holder ? holder.name : "...",
            isNext: Boolean(bm.showNext && nextP && nextP.id === player.id),
            nextName: bm.showNext && nextP ? nextP.name : null,
          };
        }
        return { view: "waiting", title: "💥 ¡BOOOOM!", subtitle: "Mira la TV para ver a quién le explotó" };
      }

      if (effMode === "drink_piramide") {
        const pr = this.state.piramide;
        if (!pr) return { view: "waiting", title: "🔺 La Pirámide", subtitle: "Repartiendo cartas..." };
        const myHand = pr.hands[player.id] || [];
        const curSlot = pr.slots[pr.curIdx];
        if (this.phase === "PIR_CLAIM" && curSlot) {
          const acted = Boolean(pr.acted[player.id]);
          const hasMatch = myHand.some((c) => Number(c.value) === Number(curSlot.card.value));
          return {
            view: "piramide_claim",
            hand: myHand,
            activeCard: curSlot.card,
            level: curSlot.level,
            isTower: Boolean(pr.isTower),
            hasMatch,
            acted,
            targets: activePlayers.filter((p) => p.id !== player.id),
          };
        }
        if (this.phase === "PIR_CHALLENGE" && pr.activeClaim) {
          const cl = pr.activeClaim;
          if (player.id === cl.toId) {
            const fromP = this.host.getPlayerById(cl.fromId);
            return {
              view: "piramide_challenge",
              fromName: fromP ? fromP.name : "Rival",
              fromAvatar: fromP ? fromP.avatar : "🎭",
              card: curSlot ? curSlot.card : null,
              sips: cl.sips,
              doubleSips: cl.sips * 2,
            };
          }
          const fromP = this.host.getPlayerById(cl.fromId);
          const toP = this.host.getPlayerById(cl.toId);
          return {
            view: "waiting",
            title: `⚖️ ${toP ? toP.name : "..."} decide si reta a ${fromP ? fromP.name : "..."}`,
            subtitle: `En juego: ${cl.sips} 🍺 (o ${cl.sips * 2} 🍺 si hay reto)`,
          };
        }
        if (this.phase === "PIR_TRUTH_CHOICE" && pr.truthChoice) {
          const tc = pr.truthChoice;
          if (player.id === tc.playerId) {
            return {
              view: "piramide_truth_choice",
              card: tc.shownCard,
              canDraw: tc.canDraw,
            };
          }
          const fp = this.host.getPlayerById(tc.playerId);
          return {
            view: "waiting",
            title: `✅ ¡Era verdad! ${fp ? fp.name : "..."} decide...`,
            subtitle: "¿Roba una carta nueva del mazo o se queda con la suya?",
          };
        }
        return { view: "waiting", title: "🔺 La Pirámide", subtitle: "Mira la TV para ver el resultado" };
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
            isDrinkCow: Boolean(this.state.drinkCowMode),
            submitted: submitted || null,
            targetPts: this.state.targetPts || 8,
          };
        }
        if (this.phase === "COW_REVEAL" && player.id === this.host.adminId) {
          return {
            view: "cow_admin_reveal",
            isPopurri: this.gameId === "popurri",
            isDrinkCow: Boolean(this.state.drinkCowMode),
            adjStep: this.gameId === "popurri" ? 90 : 1,
            prompt: this.state.currentCow ? this.state.currentCow.q : "",
            targetPts: this.state.targetPts || 8,
            entries: (this.state.cowRevealCards || []).map((c) => ({
              id: c.player.id,
              name: c.player.name,
              avatar: c.player.avatar,
              raw: c.raw,
              score: c.player.score,
              sips: c.player.sips || 0,
              inMajority: Boolean(this.state.cowDrinkMajorityIds && this.state.cowDrinkMajorityIds.has(c.player.id)),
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
        if (this.phase === "DRINK_YO_NUNCA") {
          const choice = this.state.ynChoices && this.state.ynChoices[player.id];
          return {
            view: "yo_nunca_vote",
            title: "🙋 Yo Nunca...",
            subtitle: card.text,
            sips: card.sips || 1,
            choice: choice || null,
          };
        }
        if (this.phase === "DRINK_CARD") {
          if (card.kind === "verdad_o_trago" && this.state.targetId === player.id) {
            return { view: "options", title: "🔥 ¡Verdad o Trago!", subtitle: card.text, options: ["✅ Confieso la verdad", `🍻 Bebo ${card.sips} tragos`] };
          }
          return { view: "waiting", title: "🍻 Popurrí Borracho", subtitle: `${card.text} · El Admin pasará cuando toque.` };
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
      if (n >= 2) modes.push("most_likely", "mente_vacuna");
      if (n >= 3) modes.push("impostor", "gartic");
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

      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      this._showGameIntroSplash({
        badge: `🎰 POPURRÍ · RONDA ${this.round} DE ${this.maxRounds}`,
        icon: meta.ico,
        title: meta.name,
        desc: meta.desc,
        sec: 5,
        onGo: launchPicked,
      });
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

    // ==================== 7B. CARRERA DE CABALLOS (3 ETAPAS + 2 RETROCESOS · BARAJA ESPAÑOLA REAL) ====================
    startHorseRaceGame(totalRaces = 1, inPopurriBorracho = false) {
      this.state.horseInPopurri = Boolean(inPopurriBorracho);
      if (!inPopurriBorracho) {
        this.maxRounds = totalRaces;
        this.round = 0;
      }
      this.state.horsePaceMs = 980;
      this.nextHorseRace();
    }

    nextHorseRace() {
      this.clearTimers();
      const inPop = Boolean(this.state.horseInPopurri);
      if (!inPop) {
        this.round++;
        if (this.round > this.maxRounds) return this.showPodium(true);
      }

      this.phase = "HORSE_BET";
      this.state.horseBets = {};
      this.setTimerBadge(null);
      this.setRoundBadge(inPop ? `Popurrí Borracho ${this.round}/${this.maxRounds} · 🐎 Caballos (3 etapas)` : `🐎 Carrera ${this.round} / ${this.maxRounds}`);
      if (window.PartyAudio) window.PartyAudio.playDrink();

      this._renderHorseBetLobby();
      this.broadcastAllMobileStates();

      this.host.getActivePlayers().filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(1100 + Math.random() * 2000, () => {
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
      const deckApi = window.SpanishDeck;
      const stageKey = `horse-bet-${this.round}`;
      const existing = this.stageEl.querySelector(`[data-stage-key="${stageKey}"]`);

      if (!existing) {
        this.stageEl.innerHTML = `
          <div class="game-card center-stage horse-stage" data-stage-key="${stageKey}">
            <div class="pill-badge">🐎 CARRERA DE CABALLOS (3 ETAPAS) · APUESTAS (1–5 TRAGOS)</div>
            <h2 class="stage-title" style="margin:0.1rem 0;">¡Elige tu Caballo de la baraja española y apuesta!</h2>
            <p class="stage-sub" style="margin:0;">🥇 1º: reparte ×2 · 🥈 2º: reparte mitad (bebe 1 si impar) · 🥉 3º: 0 · 💀 4º: bebe su apuesta</p>
            <div class="horse-bet-grid">
              ${HORSE_SUITS.map((h) => {
                const knightHtml = deckApi ? deckApi.renderCard({ suit: h.id, value: 11 }, { size: "xs" }) : "";
                return `
                  <div class="horse-bet-col" style="--hcol:${h.color}">
                    <div style="display:flex;align-items:center;justify-content:center;gap:0.45rem;">
                      ${knightHtml}
                      <h4>Caballo de ${h.name}</h4>
                    </div>
                    <div id="horse-backers-${h.id}"></div>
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

      HORSE_SUITS.forEach((h) => {
        const box = document.getElementById(`horse-backers-${h.id}`);
        if (!box) return;
        const backers = players.filter((p) => bets[p.id] && bets[p.id].suit === h.id);
        box.innerHTML = backers.length
          ? backers.map((p) => `<div class="horse-bet-chip chip-pop-in"><span>${p.avatar} ${escapeHtml(p.name)}</span><strong>${bets[p.id].amount} 🍺</strong></div>`).join("")
          : `<div class="small-muted" style="text-align:center;">Sin apuestas aún</div>`;
      });
      const prog = document.getElementById("vote-progress");
      if (prog) prog.textContent = `${placed} / ${players.length} apuestas confirmadas`;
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
          }, 750);
        }
      }
    }

    launchHorseTrack() {
      this.clearTimers();
      this.phase = "HORSE_RACE";
      this.host.getActivePlayers().forEach((p) => {
        if (!this.state.horseBets[p.id]) {
          this.state.horseBets[p.id] = {
            suit: HORSE_SUITS[Math.floor(Math.random() * HORSE_SUITS.length)].id,
            amount: 1,
          };
        }
      });

      // Authentic 40-card Spanish deck minus the 4 Knights (11): setback cards (stages 1..goal-1) + draw pile!
      const goalStages = Math.max(3, Math.min(6, Number(this.state.adv?.horseStages) || 3));
      const rawDeck = (window.SpanishDeck ? window.SpanishDeck.createDeck() : []).filter((c) => c.value !== 11);
      const setbackCards = rawDeck.splice(0, goalStages - 1).map((card, i) => ({ stage: i + 1, card, suit: card.suit, flipped: false }));

      this.state.horseGoal = goalStages;
      this.state.horses = HORSE_SUITS.map((h) => ({ ...h, pos: 0 }));
      this.state.horseDeck = rawDeck;
      this.state.horseSetbacks = setbackCards;
      this.state.horseFinishOrder = [];
      this.state.horseLastCard = { text: `🏁 ¡SALIDA! ${goalStages} etapas hasta la meta`, card: null, isSetback: false };
      this.state.horsePendingSetbackStage = null;

      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("quiz_fast");
        window.PartyAudio.playModeTransition();
      }
      this._mountHorseTrack();
      this._updateHorseTrack(null, false);
      this.broadcastAllMobileStates();
      this._scheduleNextHorseStep(850);
    }

    _scheduleNextHorseStep(delayMs) {
      this.transitionTimer = setTimeout(() => {
        if (this.active && this.phase === "HORSE_RACE") this._stepHorseRace();
      }, delayMs || this.state.horsePaceMs || 980);
    }

    _stepHorseRace() {
      if (this.phase !== "HORSE_RACE") return;
      const horses = this.state.horses;
      const finished = this.state.horseFinishOrder;
      const GOAL = this.state.horseGoal || 3;

      if (this.state.horsePendingSetbackStage) {
        const sIdx = this.state.horsePendingSetbackStage - 1;
        const sb = this.state.horseSetbacks[sIdx];
        this.state.horsePendingSetbackStage = null;
        if (sb && !sb.flipped) {
          sb.flipped = true;
          const activeHorses = horses.filter((h) => !finished.includes(h.id));
          let victim = activeHorses.find((h) => h.id === sb.suit);
          if (!victim && activeHorses.length > 0) {
            victim = activeHorses[Math.floor(Math.random() * activeHorses.length)];
            sb.suit = victim.id;
            sb.card = { ...sb.card, suit: victim.id, suitName: victim.name };
          }
          if (victim) {
            victim.pos = Math.max(0, victim.pos - 1);
            this.state.horseLastCard = {
              text: `🔄 ¡RETROCESO ETAPA ${sb.stage}! Sale ${sb.card ? sb.card.name : victim.name} → ${victim.name} retrocede`,
              card: sb.card,
              isSetback: true,
            };
            if (window.PartyAudio) window.PartyAudio.playWrong();
            if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.28)");
          }
        }
        this._updateHorseTrack(this.state.horseLastCard && this.state.horseLastCard.card ? this.state.horseLastCard.card.suit : null, true);
        this._scheduleNextHorseStep();
        return;
      }

      const racingIds = horses.filter((h) => !finished.includes(h.id)).map((h) => h.id);
      if (racingIds.length <= 1) {
        this._finishHorseRace();
        return;
      }

      let drawnCard = null;
      while (!drawnCard) {
        if (!this.state.horseDeck || this.state.horseDeck.length === 0) {
          this.state.horseDeck = (window.SpanishDeck ? window.SpanishDeck.createDeck() : []).filter((c) => c.value !== 11);
        }
        const cand = this.state.horseDeck.shift();
        if (cand && racingIds.includes(cand.suit)) drawnCard = cand;
      }

      const runner = horses.find((h) => h.id === drawnCard.suit);
      runner.pos = Math.min(GOAL, runner.pos + 1);
      if (window.PartyAudio) window.PartyAudio.playCardFlip();

      if (runner.pos >= GOAL && !finished.includes(runner.id)) {
        finished.push(runner.id);
        const medals = ["🥇 1º", "🥈 2º", "🥉 3º"];
        this.state.horseLastCard = {
          text: `${medals[finished.length - 1] || "🏁"} ¡Caballo de ${runner.name} CRUZA LA META!`,
          card: drawnCard,
          isSetback: false,
        };
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(36, 0.85, 0.45);

        if (finished.length >= 3) {
          const last = horses.find((h) => !finished.includes(h.id));
          if (last) finished.push(last.id);
          this._updateHorseTrack(runner.id, false);
          this.transitionTimer = setTimeout(() => {
            if (this.active && this.phase === "HORSE_RACE") this._finishHorseRace();
          }, 1300);
          return;
        }
      } else {
        this.state.horseLastCard = {
          text: `Sale ${drawnCard.name} — Caballo de ${runner.name} avanza (${runner.pos}/${GOAL})`,
          card: drawnCard,
          isSetback: false,
        };
      }

      const nextUnflipped = this.state.horseSetbacks.find((sb) => !sb.flipped && horses.every((h) => h.pos >= sb.stage));
      if (nextUnflipped) this.state.horsePendingSetbackStage = nextUnflipped.stage;

      this._updateHorseTrack(runner.id, false);
      this._scheduleNextHorseStep(nextUnflipped ? Math.max(700, Math.round(this.state.horsePaceMs * 0.85)) : this.state.horsePaceMs);
    }

    _mountHorseTrack() {
      const horses = this.state.horses || [];
      const bets = this.state.horseBets || {};
      const players = this.host.getActivePlayers();
      const setbacks = this.state.horseSetbacks || [];
      const deckApi = window.SpanishDeck;

      this.stageEl.innerHTML = `
        <div class="game-card horse-stage" id="horse-stage-mounted">
          <div class="horse-top-strip">
            <div class="pill-badge" style="margin:0;">🐎 CARRERA DE CABALLOS · 3 ETAPAS</div>
            <div class="horse-drawn-card" id="horse-drawn-box">
              <div id="horse-drawn-card-slot"></div>
              <span id="horse-drawn-text">🏁 ¡SALIDA! 3 etapas hasta la meta</span>
            </div>
            <button class="tv-btn secondary sm focusable" id="btn-horse-speed" data-autofocus="true">
              ${this.state.horsePaceMs <= 700 ? "⚡ Velocidad: Turbo" : "⚡ Acelerar"}
            </button>
          </div>
          <div class="horse-track-wrap">
            ${horses
              .map((h) => {
                const backers = players
                  .filter((p) => bets[p.id] && bets[p.id].suit === h.id)
                  .map((p) => `${p.name}(${bets[p.id].amount})`)
                  .join(", ");
                const knightCard = deckApi ? deckApi.renderCard({ suit: h.id, value: 11 }, { size: "xs" }) : h.name;
                return `
                  <div class="horse-lane" style="--hcol:${h.color};display:flex;align-items:center;gap:0.75rem;">
                    <div class="horse-lane-meta" style="width:11rem;flex-shrink:0;">
                      <div class="horse-lane-title">${deckApi ? deckApi.renderSuitSvg(h.id, 18) : ""} ${h.name}</div>
                      <div class="horse-lane-bets">${escapeHtml(backers || "Sin apuestas")}</div>
                    </div>
                    <div class="horse-track-rail">
                      <div class="horse-stage-mark" style="left:36%;"></div>
                      <div class="horse-stage-mark" style="left:64%;"></div>
                      <div class="horse-stage-mark" style="left:90%;border-left:3px solid #fde047;"></div>
                      <span style="position:absolute;right:0.6rem;top:50%;transform:translateY(-50%);font-size:1.5rem;opacity:0.45;">🏁</span>
                      <div class="horse-runner-sprite" id="horse-sprite-${h.id}" style="left:10%;">
                        ${knightCard}
                        <span class="horse-rank-badge" id="horse-rank-${h.id}" style="display:none;"></span>
                      </div>
                    </div>
                  </div>
                `;
              })
              .join("")}
            <div class="horse-setback-row stages-3">
              <div class="horse-setback-lbl">🔄 Retrocesos (2):</div>
              <div style="text-align:center;font-size:0.76rem;color:#fde68a;font-weight:800;">SALIDA</div>
              ${setbacks
                .map((sb) => `
                  <div class="setback-card" id="horse-sb-${sb.stage}">
                    ${deckApi ? deckApi.renderBack({ size: "xs", label: `E${sb.stage}` }) : `E${sb.stage}`}
                  </div>
                `)
                .join("")}
              <div style="text-align:center;font-size:0.78rem;color:#fde047;font-weight:900;">🏁 META</div>
            </div>
          </div>
        </div>
      `;
      const spBtn = document.getElementById("btn-horse-speed");
      if (spBtn) {
        spBtn.onclick = () => {
          this.state.horsePaceMs = this.state.horsePaceMs <= 700 ? 980 : 520;
          spBtn.textContent = this.state.horsePaceMs <= 700 ? "⚡ Velocidad: Turbo" : "⚡ Acelerar";
        };
      }
      window.PartyDPad.setScope("#screen-game", false);
    }

    _updateHorseTrack(movedSuit = null, isSetback = false) {
      if (!document.getElementById("horse-stage-mounted")) this._mountHorseTrack();
      const horses = this.state.horses || [];
      const finished = this.state.horseFinishOrder || [];
      const setbacks = this.state.horseSetbacks || [];
      const last = this.state.horseLastCard || { text: "🏁 Carrera en curso...", card: null, isSetback: false };
      const rankLabels = ["🥇 1º", "🥈 2º", "🥉 3º", "💀 4º"];
      const deckApi = window.SpanishDeck;
      const GOAL = this.state.horseGoal || 3;
      const pctForPos = (pos) => Math.round(10 + (Math.max(0, Math.min(GOAL, pos)) / GOAL) * 80);

      const drawnBox = document.getElementById("horse-drawn-box");
      const drawnSlot = document.getElementById("horse-drawn-card-slot");
      const drawnTxt = document.getElementById("horse-drawn-text");
      if (drawnBox) drawnBox.classList.toggle("setback", Boolean(last.isSetback));
      if (drawnSlot && last.card && deckApi) {
        drawnSlot.innerHTML = deckApi.renderCard(last.card, { size: "xs", className: "card-flip-3d" });
      }
      if (drawnTxt) drawnTxt.textContent = last.text;

      horses.forEach((h) => {
        const sp = document.getElementById(`horse-sprite-${h.id}`);
        if (sp) {
          sp.style.left = `${pctForPos(h.pos)}%`;
          if (h.id === movedSuit) {
            sp.classList.remove("gallop", "recoil");
            void sp.offsetWidth;
            sp.classList.add(isSetback ? "recoil" : "gallop");
          }
        }
        const rk = document.getElementById(`horse-rank-${h.id}`);
        const fIdx = finished.indexOf(h.id);
        if (rk && fIdx >= 0) {
          rk.style.display = "";
          rk.textContent = rankLabels[fIdx];
        }
      });

      setbacks.forEach((sb) => {
        const sbEl = document.getElementById(`horse-sb-${sb.stage}`);
        if (sbEl && sb.flipped && !sbEl.dataset.flipped) {
          sbEl.dataset.flipped = "1";
          sbEl.classList.add("flipped");
          if (deckApi) sbEl.innerHTML = deckApi.renderCard(sb.card, { size: "xs", className: "card-flip-3d" });
        }
      });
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
        const rank = order.indexOf(b.suit) + 1;
        if (rank === 1) {
          toAssign[p.id] = b.amount * 2;
        } else if (rank === 2) {
          toAssign[p.id] = Math.ceil(b.amount / 2);
          if (b.amount % 2 === 1) {
            selfDrinks[p.id] = { amount: 1, reason: `2º caballo (apuesta impar de ${b.amount})` };
          }
        } else if (rank === 4) {
          selfDrinks[p.id] = { amount: b.amount, reason: `4º caballo (${b.amount} apostados)` };
        }
      });

      const podiumTxt = order
        .map((sid, i) => {
          const h = HORSE_SUITS.find((x) => x.id === sid);
          return `${["🥇", "🥈", "🥉", "💀"][i]} ${h ? h.name : sid}`;
        })
        .join("  ·  ");

      const inPop = Boolean(this.state.horseInPopurri);
      const hasMore = this.round < this.maxRounds;
      this.startDrinkAssignPhase({
        selfDrinks,
        toAssign,
        title: `🏁 Resultado: ${podiumTxt}`,
        subtitle: "Los ganadores (1º ×2 y 2º mitad) reparten sus tragos EN SECRETO desde el móvil.",
        nextLabel: inPop ? "Siguiente ronda 🍻 ▶" : (hasMore ? "🐎 Siguiente carrera ▶" : "🏆 Resumen de la Previa"),
        onComplete: () => {
          if (inPop) { this.state.drinkSubMode = null; this.nextDrinkRound(); }
          else if (hasMore) this.nextHorseRace();
          else this.showPodium(true);
        },
      });
    }

    // ==================== 7C. MAYOR O MENOR (BARAJA ESPAÑOLA REAL + BOTE 2,2,3,4..N+1) ====================
    startHighLowRound() {
      this.clearTimers();
      this.setTimerBadge(null);
      const deck = window.SpanishDeck ? window.SpanishDeck.createDeck() : [];
      const firstCard = deck.shift();
      this.state.hlDeck = deck;
      this.state.hlCurrentCard = firstCard;
      this.state.hlPrevCard = null;
      this.state.hlTurnOrder = shuffle(this.host.getActivePlayers().filter((p) => p.connected || p.bot));
      if (this.state.hlTurnOrder.length === 0) this.state.hlTurnOrder = shuffle(this.host.getActivePlayers());
      this.state.hlSeats = this._calcPerimeterSeats(this.state.hlTurnOrder.length, 41, 36);
      this.state.hlIdx = 0;
      this.state.hlTurnNum = 1; // 1st->2, 2nd->2, 3rd->3, 4th->4, wraps to 1st->N+1!
      this.state.hlLog = "Carta inicial descubierta — ¡elige MAYOR o MENOR!";
      this.phase = "HL_TURN";
      this._mountHighLowFelt();
      this._renderHighLow();
      this._maybeBotHighLow();
    }

    _mountHighLowFelt() {
      const order = this.state.hlTurnOrder || [];
      const seats = this.state.hlSeats || this._calcPerimeterSeats(order.length, 41, 36);
      const deckApi = window.SpanishDeck;
      this.setRoundBadge(`Popurrí Borracho ${this.round}/${this.maxRounds} · Mayor o Menor`);
      this.stageEl.innerHTML = `
        <div class="felt-shell">
          <div class="felt-header-bar">🃏 MAYOR O MENOR · BARAJA ESPAÑOLA (1–12) · BOTE ACUMULATIVO</div>
          <div class="felt-table-wrap" id="hl-felt">
            ${order.map((p, i) => `
              <div class="felt-seat" id="hl-seat-${p.id}" style="left:${seats[i].x}%;top:${seats[i].y}%;--pcol:${p.color};">
                <div class="felt-nameplate">
                  <span>${p.avatar} ${escapeHtml(p.name)}</span>
                  <span class="felt-sip-pill" id="hl-sips-${p.id}">🍺 ${p.sips || 0}</span>
                </div>
                <div class="felt-status-bubble" id="hl-st-${p.id}" style="display:none;"></div>
              </div>
            `).join("")}
            <div class="felt-center">
              <div style="display:flex;align-items:center;justify-content:center;gap:1.1rem;">
                <div id="hl-deck-slot">${deckApi ? deckApi.renderBack({ size: "sm", label: "MAZO" }) : ""}</div>
                <div id="hl-card-slot"></div>
                <div class="hl-pot-box" style="min-width:9.5rem;padding:0.55rem 0.9rem;">
                  <div class="small-muted">SI FALLAS</div>
                  <div class="hl-pot-num" id="hl-pot-val" style="font-size:2rem;">2 🍺</div>
                  <div class="small-muted" id="hl-streak-val">Racha: 0</div>
                </div>
              </div>
            </div>
          </div>
          <div class="felt-footer-bar">
            <div class="felt-footer-log" id="hl-log-box"></div>
            <div class="felt-footer-actions" id="hl-actions"></div>
          </div>
        </div>
      `;
    }

    _maybeBotHighLow() {
      if (this.phase !== "HL_TURN") return;
      const order = this.state.hlTurnOrder || [];
      const curP = order[this.state.hlIdx % Math.max(1, order.length)];
      if (curP && curP.bot) {
        this.scheduleBot(1600, () => {
          if (this.phase === "HL_TURN") {
            const pick = (this.state.hlCurrentCard?.rank || 5) <= 5 ? "high" : "low";
            this._onHighLowAction(curP, { action: "hl_guess", guess: pick });
          }
        });
      }
    }

    _renderHighLow(failedInfo = null) {
      if (!document.getElementById("hl-felt")) this._mountHighLowFelt();
      const order = this.state.hlTurnOrder || [];
      const curIdx = this.state.hlIdx % Math.max(1, order.length);
      const curP = order[curIdx];
      const penalty = Math.max(2, this.state.hlTurnNum || 1);
      const deckApi = window.SpanishDeck;

      const cardSlot = document.getElementById("hl-card-slot");
      if (cardSlot && deckApi && this.state.hlCurrentCard) {
        cardSlot.innerHTML = deckApi.renderCard(this.state.hlCurrentCard, { size: "md", className: "card-flip-3d" });
      }
      const potVal = document.getElementById("hl-pot-val");
      const streakVal = document.getElementById("hl-streak-val");
      const logBox = document.getElementById("hl-log-box");
      if (potVal) potVal.textContent = `${penalty} 🍺`;
      if (streakVal) streakVal.textContent = `Racha: ${(this.state.hlTurnNum || 1) - 1}`;
      if (logBox) {
        logBox.textContent = failedInfo
          ? `💥 ¡FALLÓ ${failedInfo.player.name}! BEBE ${failedInfo.penalty} TRAGOS 🍺 · ${this.state.hlLog || ""}`
          : `Turno de ${curP ? curP.name : "..."} — ${this.state.hlLog || ""}`;
      }

      order.forEach((p, i) => {
        const seat = document.getElementById(`hl-seat-${p.id}`);
        if (seat) {
          seat.classList.toggle("active", !failedInfo && i === curIdx);
          seat.classList.toggle("loser", Boolean(failedInfo && failedInfo.player.id === p.id));
        }
        const sipEl = document.getElementById(`hl-sips-${p.id}`);
        if (sipEl) sipEl.textContent = `🍺 ${p.sips || 0}`;
        const stEl = document.getElementById(`hl-st-${p.id}`);
        if (stEl) {
          if (failedInfo && failedInfo.player.id === p.id) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble bad";
            stEl.textContent = `💥 Bebe ${failedInfo.penalty} 🍺`;
          } else if (!failedInfo && i === curIdx) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble warn";
            stEl.textContent = "⬆️ ¿Mayor o Menor? ⬇️";
          } else {
            stEl.style.display = "none";
          }
        }
      });

      const actEl = document.getElementById("hl-actions");
      if (actEl) {
        if (failedInfo) {
          actEl.innerHTML = `<button class="tv-btn primary focusable" id="btn-hl-next" data-autofocus="true">Siguiente ronda 🍻 ▶</button>`;
          document.getElementById("btn-hl-next").onclick = () => {
            this.state.drinkSubMode = null;
            this.nextDrinkRound();
          };
        } else {
          actEl.innerHTML = "";
        }
      }
      this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", Boolean(failedInfo));
    }

    _onHighLowAction(player, msg) {
      if (this.phase !== "HL_TURN" || msg.action !== "hl_guess") return;
      const order = this.state.hlTurnOrder || [];
      const curP = order[this.state.hlIdx % Math.max(1, order.length)];
      if (!curP || curP.id !== player.id) return;
      const guess = msg.guess === "low" ? "low" : "high";

      if (!this.state.hlDeck || this.state.hlDeck.length === 0) {
        this.state.hlDeck = window.SpanishDeck ? window.SpanishDeck.createDeck() : [];
      }
      const prev = this.state.hlCurrentCard;
      const next = this.state.hlDeck.shift();
      this.state.hlPrevCard = prev;
      this.state.hlCurrentCard = next;
      if (window.PartyAudio) window.PartyAudio.playCardFlip();

      const penalty = Math.max(2, this.state.hlTurnNum || 1);
      const isTie = next.rank === prev.rank;
      const isRight = isTie || (guess === "high" ? next.rank > prev.rank : next.rank < prev.rank);

      if (isRight) {
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        this.state.hlLog = isTie
          ? `🤝 ¡Salió ${next.name} (igual que ${prev.name})! ${player.name} se salva — el bote sube a ${Math.max(2, this.state.hlTurnNum + 1)} 🍺`
          : `✅ ¡${player.name} acertó (${guess === "high" ? "MAYOR" : "MENOR"}) con ${next.name}! Sube el bote a ${Math.max(2, this.state.hlTurnNum + 1)} 🍺`;
        this.state.hlTurnNum++;
        this.state.hlIdx = (this.state.hlIdx + 1) % order.length;
        this._renderHighLow();
        this._maybeBotHighLow();
      } else {
        this.phase = "HL_FAIL";
        player.sips = (player.sips || 0) + penalty;
        if (window.PartyAudio) window.PartyAudio.playWrong();
        if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.36)");
        this.state.hlLog = `Dijo ${guess === "high" ? "MAYOR" : "MENOR"} sobre ${prev.name} y salió ${next.name}. Acumulado de ${player.name}: ${player.sips} 🍺`;
        this._renderHighLow({ player, penalty });
      }
    }

    // ==================== 7D. QUINITO (2 MODOS: CLÁSICO 21 QUINITO O NÚMERO MÁS ALTO 2→12 · TAPETE VERDE ANIMADO) ====================
    startQuinitoRound() {
      this.clearTimers();
      this.setTimerBadge(null);
      const inPop = this.gameId === "drink";
      if (!inPop) {
        this.round++;
        if (this.round > this.maxRounds) return this.showPodium(true);
      }
      const order = shuffle(this.host.getActivePlayers().filter((p) => p.connected || p.bot));
      const pool = order.length ? order : shuffle(this.host.getActivePlayers());
      const adv = this.state.adv || {};
      const popMode = adv.quinitoPopMode || "mix";
      const mode = inPop
        ? (popMode === "mix" ? (Math.random() < 0.5 ? "sum" : "classic") : popMode)
        : (this.state.quinitoMode || "classic");
      const seats = this._calcPerimeterSeats(pool.length, 41, 36);
      this.state.quinito = {
        mode,
        order: pool,
        seats,
        idx: 0,
        actorId: pool[0].id,
        challengerId: pool[1 % pool.length].id,
        pot: Number(adv.quinitoStartPot) || 1,
        stepPot: Number(adv.quinitoStepPot) || 1,
        bonusSips: Number(adv.quinitoBonusSips) || 2,
        declared: null,
        realDice: null,
        realHand: null,
        exposedSide: null, // null (both covered) | 'left' (left exposed, right covered) | 'right' (right exposed, left covered)
        cupLifted: false,
        log: mode === "sum"
          ? "Modo Número más alto (2→12): tira ambos dados bajo el cubilete."
          : "Modo Clásico (31..65 < Parejas < 21 Quinito): tira ambos dados bajo el cubilete.",
      };
      this.phase = "QUINITO_ROLL";
      this._mountQuinitoTable();
      this._updateQuinitoTable(null, false);
      this._maybeBotQuinito();
    }

    _mountQuinitoTable() {
      const q = this.state.quinito;
      const inPop = this.gameId === "drink";
      const modeLbl = q.mode === "sum" ? "🔢 NÚMERO MÁS ALTO (2 → 12)" : "🎲 CLÁSICO (31..65 < PAREJAS < 🔥 21)";
      this.setRoundBadge(inPop ? `Popurrí Borracho ${this.round}/${this.maxRounds} · 🎲 Quinito` : `🎲 Quinito · Ronda ${this.round}/${this.maxRounds}`);

      this.stageEl.innerHTML = `
        <div class="felt-shell">
          <div class="felt-header-bar">🎲 QUINITO · ${modeLbl}</div>
          <div class="felt-table-wrap" id="quinito-felt">
            ${q.order.map((p, i) => `
              <div class="felt-seat" id="q-seat-${p.id}" style="left:${q.seats[i].x}%;top:${q.seats[i].y}%;--pcol:${p.color};">
                <div class="felt-nameplate">
                  <span>${p.avatar} ${escapeHtml(p.name)}</span>
                  <span class="felt-sip-pill" id="q-sips-${p.id}">🍺 ${p.sips || 0}</span>
                </div>
                <div class="felt-status-bubble" id="q-st-${p.id}" style="display:none;"></div>
              </div>
            `).join("")}
            <div class="quinito-flying-cup" id="quinito-flying-cup" style="left:${q.seats[0].x}%;top:${Math.max(24, q.seats[0].y - 11)}%;">
              <span class="qfc-ico">🥤</span>
              <span class="qfc-lbl" id="q-cup-lbl">🎲🎲</span>
            </div>
            <div class="felt-center">
              <div class="quinito-cup-box" style="min-width:18rem;padding:0.6rem 1.2rem;">
                <div class="q-table-cup-stage">
                  <div class="q-die-slot secret" id="q-die-left">
                    <span class="q-die-face">❓</span>
                    <span class="q-die-tag">IZQ</span>
                  </div>
                  <div class="q-die-slot secret" id="q-die-right">
                    <span class="q-die-face">❓</span>
                    <span class="q-die-tag">DRCH</span>
                  </div>
                  <div class="q-cup-lid state-cover-both" id="q-cup-lid">
                    <span style="font-size:1.55rem;line-height:1;">🥤</span>
                    <span id="q-lid-txt">CUBILETE</span>
                  </div>
                </div>
                <div class="quinito-declared" id="q-center-declared" style="font-size:1.28rem;margin-top:0.4rem;">Sin jugada aún</div>
                <div class="small-muted" style="margin-top:0.12rem;">Bote: <strong id="q-center-pot" style="color:#fde047;font-size:1.1rem;">1 🍺</strong></div>
              </div>
            </div>
          </div>
          <div class="felt-footer-bar">
            <div class="felt-footer-log" id="q-center-log"></div>
            <div class="felt-footer-actions" id="q-actions"></div>
          </div>
        </div>
      `;
    }

    _updateQuinitoTable(revealInfo = null, shakeCup = false) {
      const q = this.state.quinito;
      if (!document.getElementById("quinito-felt")) this._mountQuinitoTable();
      const inPop = this.gameId === "drink";
      const actor = this.host.getPlayerById(q.actorId);
      const chal = this.host.getPlayerById(q.challengerId);

      // Move flying cup smoothly to the player currently holding or judging the cup!
      const cupHolderId = this.phase === "QUINITO_DECIDE" ? q.challengerId : q.actorId;
      const cupIdx = Math.max(0, q.order.findIndex((p) => p.id === cupHolderId));
      const seatPos = q.seats[cupIdx] || { x: 50, y: 50 };
      const cupEl = document.getElementById("quinito-flying-cup");
      if (cupEl) {
        if (revealInfo) {
          cupEl.style.left = "50%";
          cupEl.style.top = "37%";
        } else {
          // Slightly toward center from the player's edge seat
          const cx = seatPos.x + (50 - seatPos.x) * 0.28;
          const cy = seatPos.y + (50 - seatPos.y) * 0.28;
          cupEl.style.left = `${cx}%`;
          cupEl.style.top = `${cy}%`;
        }
        cupEl.classList.remove("shaking");
        if (shakeCup) {
          void cupEl.offsetWidth;
          cupEl.classList.add("shaking");
        }
        const clbl = document.getElementById("q-cup-lbl");
        if (clbl) clbl.textContent = revealInfo && q.realHand ? q.realHand.label : (q.declared ? q.declared.label : "🎲🎲");
      }

      q.order.forEach((p) => {
        const seat = document.getElementById(`q-seat-${p.id}`);
        if (seat) {
          seat.classList.toggle("active", !revealInfo && p.id === cupHolderId);
        }
        const sipEl = document.getElementById(`q-sips-${p.id}`);
        if (sipEl) sipEl.textContent = `🍺 ${p.sips || 0}`;
        const stEl = document.getElementById(`q-st-${p.id}`);
        if (stEl) {
          if (!revealInfo && p.id === q.actorId && this.phase === "QUINITO_ROLL") {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble warn";
            stEl.textContent = "🎲 Tirando...";
          } else if (!revealInfo && p.id === q.actorId && this.phase === "QUINITO_DECLARE") {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble warn";
            stEl.textContent = "🤫 Mirando dados...";
          } else if (!revealInfo && p.id === q.challengerId && this.phase === "QUINITO_DECIDE") {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble bad";
            stEl.textContent = "🤔 ¿Verdad o mentira?";
          } else {
            stEl.style.display = "none";
          }
        }
      });

      const dieL = document.getElementById("q-die-left");
      const dieR = document.getElementById("q-die-right");
      const lidEl = document.getElementById("q-cup-lid");
      const lidTxt = document.getElementById("q-lid-txt");
      const decEl = document.getElementById("q-center-declared");
      const potEl = document.getElementById("q-center-pot");
      const logEl = document.getElementById("q-center-log");
      const actEl = document.getElementById("q-actions");

      // Show animated cup lift (on reveal OR after believing so everyone sees the dice before choosing 1 or 2!)
      const lifted = Boolean(revealInfo || q.cupLifted);
      const hasDice = Array.isArray(q.realDice) && q.realDice.length === 2;
      const showLeftFace = hasDice && (lifted || q.exposedSide === "left");
      const showRightFace = hasDice && (lifted || q.exposedSide === "right");

      if (dieL) {
        dieL.className = `q-die-slot ${showLeftFace ? "exposed" : "secret"}`;
        dieL.innerHTML = `<span class="q-die-face">${showLeftFace ? DIE_FACES[q.realDice[0]] : "❓"}</span><span class="q-die-tag">${showLeftFace ? (lifted ? `IZQ (${q.realDice[0]})` : `👁️ A LA VISTA`) : "🔒 SECRETO"}</span>`;
      }
      if (dieR) {
        dieR.className = `q-die-slot ${showRightFace ? "exposed" : "secret"}`;
        dieR.innerHTML = `<span class="q-die-face">${showRightFace ? DIE_FACES[q.realDice[1]] : "❓"}</span><span class="q-die-tag">${showRightFace ? (lifted ? `DRCH (${q.realDice[1]})` : `👁️ A LA VISTA`) : "🔒 SECRETO"}</span>`;
      }
      if (lidEl) {
        lidEl.classList.remove("state-lifted", "state-cover-both", "state-cover-left", "state-cover-right", "shaking");
        if (lifted) {
          lidEl.classList.add("state-lifted");
          if (lidTxt) lidTxt.textContent = revealInfo ? "¡LEVANTADO!" : "A LA VISTA";
        } else if (q.exposedSide === "left") {
          lidEl.classList.add("state-cover-right");
          if (lidTxt) lidTxt.textContent = "SECRETO";
        } else if (q.exposedSide === "right") {
          lidEl.classList.add("state-cover-left");
          if (lidTxt) lidTxt.textContent = "SECRETO";
        } else {
          lidEl.classList.add("state-cover-both");
          if (lidTxt) lidTxt.textContent = "CUBILETE";
        }
        if (shakeCup) {
          void lidEl.offsetWidth;
          lidEl.classList.add("shaking");
        }
      }
      if (decEl) {
        decEl.textContent = revealInfo
          ? `Real: ${q.realHand ? q.realHand.label : ""}`
          : (q.cupLifted && q.realHand
            ? `🔓 Destapados: ${q.realDice[0]} y ${q.realDice[1]} · Supera ${q.declared ? q.declared.label : ""}`
            : (q.declared ? `Anunciado: ${q.declared.label}` : "Sin jugada aún"));
      }
      if (potEl) potEl.textContent = `${q.pot} 🍺`;
      if (logEl) {
        logEl.textContent = revealInfo
          ? `${revealInfo.headline} · ${revealInfo.detail}`
          : (this.phase === "QUINITO_DECIDE"
            ? `${actor ? actor.name : "..."} anuncia «${q.declared ? q.declared.label : ""}» — ¿${chal ? chal.name : "..."} se lo cree o levanta?`
            : q.log);
      }

      if (actEl) {
        if (revealInfo) {
          actEl.innerHTML = `<button class="tv-btn primary focusable" id="btn-q-next" data-autofocus="true">${inPop ? "Siguiente ronda 🍻 ▶" : (this.round < this.maxRounds ? "Siguiente ronda Quinito ▶" : "🏆 Resumen de la Previa")}</button>`;
          document.getElementById("btn-q-next").onclick = () => {
            if (revealInfo.quinitoBonusWinner) {
              const winP = revealInfo.quinitoBonusWinner;
              const maxLbl = q.mode === "sum" ? "DOBLE SEIS (12)" : "QUINITO (2-1)";
              this.startDrinkAssignPhase({
                selfDrinks: {},
                toAssign: { [winP.id]: q.bonusSips || 2 },
                title: `🔥 ¡${winP.name} sacó ${maxLbl} REAL y manda ${q.bonusSips || 2} tragos!`,
                subtitle: "Reparto secreto desde el móvil.",
                nextLabel: inPop ? "Siguiente ronda 🍻 ▶" : "Siguiente ronda Quinito ▶",
                onComplete: () => {
                  if (inPop) { this.state.drinkSubMode = null; this.nextDrinkRound(); }
                  else this.startQuinitoRound();
                },
              });
              return;
            }
            if (inPop) { this.state.drinkSubMode = null; this.nextDrinkRound(); }
            else this.startQuinitoRound();
          };
        } else {
          actEl.innerHTML = "";
        }
      }
      this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", Boolean(revealInfo));
    }

    _maybeBotQuinito() {
      const q = this.state.quinito;
      if (!q) return;
      const handsList = getQuinitoHandsList(q.mode);
      const maxRank = handsList.length - 1;
      if (this.phase === "QUINITO_ROLL") {
        const act = this.host.getPlayerById(q.actorId);
        if (act && act.bot) {
          this.scheduleBot(1300, () => {
            if (this.phase === "QUINITO_ROLL") {
              let mode = "both";
              if (q.realDice && q.realDice.length === 2) {
                const [l, r] = q.realDice;
                if (q.mode === "sum") {
                  mode = l >= 5 && r < 4 ? "right" : (r >= 5 && l < 4 ? "left" : "both");
                } else {
                  if (l === 1 || l === 2 || l === 6) mode = "right";
                  else if (r === 1 || r === 2 || r === 6) mode = "left";
                  else mode = ["left", "right", "both"][Math.floor(Math.random() * 3)];
                }
              }
              this._onQuinitoAction(act, { action: "quinito_roll", mode });
            }
          });
        }
      } else if (this.phase === "QUINITO_DECLARE") {
        const act = this.host.getPlayerById(q.actorId);
        if (act && act.bot) {
          this.scheduleBot(1400, () => {
            if (this.phase === "QUINITO_DECLARE") {
              const minRank = q.declared ? q.declared.rank : -1;
              const targetRank = Math.min(maxRank, minRank + 1 + Math.floor(Math.random() * 2));
              const pick = q.realHand.rank > minRank
                ? q.realHand.id
                : (handsList.find((h) => h.rank === targetRank) || handsList[maxRank]).id;
              this._onQuinitoAction(act, { action: "quinito_declare", handId: pick });
            }
          });
        }
      } else if (this.phase === "QUINITO_DECIDE") {
        const ch = this.host.getPlayerById(q.challengerId);
        if (ch && ch.bot) {
          this.scheduleBot(1600, () => {
            if (this.phase === "QUINITO_DECIDE") {
              const callBluff = (q.declared && q.declared.rank >= maxRank - 1) || Math.random() < 0.35;
              this._onQuinitoAction(ch, { action: "quinito_decide", decision: callBluff ? "lift" : "believe" });
            }
          });
        }
      }
    }

    _onQuinitoAction(player, msg) {
      const q = this.state.quinito;
      if (!q) return;
      const handsList = getQuinitoHandsList(q.mode);
      const maxRank = handsList.length - 1;

      if (this.phase === "QUINITO_ROLL" && msg.action === "quinito_roll" && player.id === q.actorId) {
        const mode = (msg.mode === "left" || msg.mode === "right") && q.realDice && q.realDice.length === 2 ? msg.mode : "both";
        const rDie = () => 1 + Math.floor(Math.random() * 6);
        let dLeft, dRight;
        q.cupLifted = false;
        if (mode === "left") {
          dLeft = rDie();
          dRight = q.realDice[1];
          q.exposedSide = "right"; // Right die stays visibly exposed on the table; Left goes into the cup!
          q.log = `🎲 ${player.name} deja el ${dRight} (Drch) A LA VISTA y mete el Izq al cubilete...`;
        } else if (mode === "right") {
          dLeft = q.realDice[0];
          dRight = rDie();
          q.exposedSide = "left"; // Left die stays visibly exposed on the table; Right goes into the cup!
          q.log = `🎲 ${player.name} deja el ${dLeft} (Izq) A LA VISTA y mete el Drch al cubilete...`;
        } else {
          dLeft = rDie();
          dRight = rDie();
          q.exposedSide = null; // Both dice go under the cup in secret!
          q.log = `🎲🎲 ${player.name} mete AMBOS dados bajo el cubilete y agita...`;
        }
        q.realDice = [dLeft, dRight];
        q.realHand = getQuinitoHandForMode(q.mode, dLeft, dRight);
        this.phase = "QUINITO_DECLARE";
        if (window.PartyAudio) window.PartyAudio.playSelect();
        this._updateQuinitoTable(null, true);
        this._maybeBotQuinito();
        return;
      }

      if (this.phase === "QUINITO_DECLARE" && msg.action === "quinito_declare" && player.id === q.actorId) {
        const hand = handsList.find((h) => h.id === msg.handId);
        const minRank = q.declared ? q.declared.rank : -1;
        if (!hand || hand.rank <= minRank) return;
        q.declared = hand;
        q.challengerId = q.order[(q.idx + 1) % q.order.length].id;
        q.log = `${player.name} desliza el cubilete anunciando «${hand.label}»...`;
        this.phase = "QUINITO_DECIDE";
        if (window.PartyAudio) window.PartyAudio.playVote();
        this._updateQuinitoTable(null, false);
        this._maybeBotQuinito();
        return;
      }

      if (this.phase === "QUINITO_DECIDE" && msg.action === "quinito_decide" && player.id === q.challengerId) {
        if (msg.decision === "believe" && q.declared && q.declared.rank < maxRank) {
          q.pot += (q.stepPot || 1);
          q.idx = (q.idx + 1) % q.order.length;
          q.actorId = q.order[q.idx].id;
          q.challengerId = q.order[(q.idx + 1) % q.order.length].id;
          q.cupLifted = true; // Physically lift the cup on TV so EVERYONE sees the real dice (no cheating!)
          q.exposedSide = null;
          q.log = `🔓 ${player.name} se lo creyó y levanta el cubilete (${q.realDice ? `${q.realDice[0]} y ${q.realDice[1]}` : ""}) — ¡elige qué dado dejar fuera y cuál tirar para superar «${q.declared.label}»!`;
          this.phase = "QUINITO_ROLL";
          if (window.PartyAudio) window.PartyAudio.playCardFlip();
          this._updateQuinitoTable(null, false);
          this._maybeBotQuinito();
        } else {
          this.phase = "QUINITO_REVEAL";
          q.cupLifted = true;
          const actor = this.host.getPlayerById(q.actorId);
          const wasTruth = q.realHand && q.declared && q.realHand.rank >= q.declared.rank;
          const realMax = Boolean(q.realHand && q.realHand.quinito);
          if (wasTruth) {
            const drinks = q.pot + (realMax ? 1 : 0);
            player.sips = (player.sips || 0) + drinks;
            if (window.PartyAudio) window.PartyAudio.playCorrect();
            if (window.PartyFX) window.PartyFX.burst(38, 0.5, 0.4);
            this._updateQuinitoTable({
              headline: `✅ ¡ERA VERDAD (${q.realHand.label})! ${player.name} bebe ${drinks} 🍺`,
              detail: `${actor ? actor.name : ""} no mentía — ${player.name} paga el bote (${player.sips} 🍺 acumulados).`,
              quinitoBonusWinner: realMax ? actor : null,
            });
          } else {
            if (actor) actor.sips = (actor.sips || 0) + q.pot;
            if (window.PartyAudio) window.PartyAudio.playWrong();
            if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.36)");
            this._updateQuinitoTable({
              headline: `🚨 ¡PILLADO FAROL! ${actor ? actor.name : ""} tenía ${q.realHand ? q.realHand.label : "?"} y bebe ${q.pot} 🍺`,
              detail: `¡Bien visto por ${player.name}! ${actor ? `${actor.name} lleva ${actor.sips} 🍺.` : ""}`,
              quinitoBonusWinner: null,
            });
          }
        }
      }
    }

    // ==================== 7E. EL BICHO (TAPETE VERDE REAL + INTERCAMBIO ANIMADO DE CARTAS + 3D FLIP) ====================
    startBichoRound() {
      this.clearTimers();
      this.setTimerBadge(null);
      const inPop = this.gameId === "drink";
      if (!inPop) {
        this.round++;
        if (this.round > this.maxRounds) return this.showPodium(true);
      }
      const deck = window.SpanishDeck ? window.SpanishDeck.createDeck() : [];
      const order = shuffle(this.host.getActivePlayers().filter((p) => p.connected || p.bot));
      const pool = order.length ? order : shuffle(this.host.getActivePlayers());
      const cards = {};
      pool.forEach((p) => {
        cards[p.id] = deck.shift();
      });
      const seats = this._calcPerimeterSeats(pool.length, 40, 36);

      this.state.bicho = {
        order: pool,
        seats,
        idx: 0,
        deck,
        cards,
        revealedKings: new Set(),
        statusByPlayer: {},
        animating: false,
        lastMsg: "Mirad vuestra carta en secreto. Quien tenga la más baja bebe 2 🍺; la más alta reparte 2 🍺.",
      };
      this.phase = "BICHO_TURN";
      this._mountBichoTable();
      this._updateBichoTable(false);
      this._maybeBotBicho();
    }

    _bichoRank(card) {
      if (!card) return 0;
      return Number(card.value) || 0;
    }

    _mountBichoTable() {
      const b = this.state.bicho;
      const inPop = this.gameId === "drink";
      const deckApi = window.SpanishDeck;
      this.setRoundBadge(inPop ? `Popurrí Borracho ${this.round}/${this.maxRounds} · 🪲 El Bicho` : `🪲 El Bicho · Ronda ${this.round}/${this.maxRounds}`);

      this.stageEl.innerHTML = `
        <div class="felt-shell">
          <div class="felt-header-bar">🪲 EL BICHO · AS SOLO VENCE AL REY (12) · SI HAY IGUALES PIERDE EL 11 · REY BLOQUEA</div>
          <div class="felt-table-wrap" id="bicho-felt">
            ${b.order.map((p, i) => `
              <div class="felt-seat" id="bicho-seat-${p.id}" style="left:${b.seats[i].x}%;top:${b.seats[i].y}%;--pcol:${p.color};">
                <div class="felt-nameplate">
                  <span>${p.avatar} ${escapeHtml(p.name)}${i === b.order.length - 1 ? " (Banca)" : ""}</span>
                  <span class="felt-sip-pill" id="bicho-sips-${p.id}">🍺 ${p.sips || 0}</span>
                </div>
                <div class="felt-hand" id="bicho-card-${p.id}">
                  ${deckApi ? deckApi.renderBack({ size: "xs" }) : ""}
                </div>
                <div class="felt-status-bubble" id="bicho-st-${p.id}" style="display:none;"></div>
              </div>
            `).join("")}
            <div class="felt-center">
              <div id="bicho-deck-pile" style="position:relative;">
                ${deckApi ? deckApi.renderBack({ size: "sm", label: "MAZO" }) : ""}
              </div>
            </div>
          </div>
          <div class="felt-footer-bar">
            <div class="felt-footer-log" id="bicho-log"></div>
            <div class="felt-footer-actions" id="bicho-actions"></div>
          </div>
        </div>
      `;
    }

    _updateBichoTable(revealed = false, resultInfo = null) {
      const b = this.state.bicho;
      if (!document.getElementById("bicho-felt")) this._mountBichoTable();
      const inPop = this.gameId === "drink";
      const deckApi = window.SpanishDeck;
      const curP = b.order[b.idx];

      b.order.forEach((p, i) => {
        const seat = document.getElementById(`bicho-seat-${p.id}`);
        const isLoser = revealed && resultInfo && resultInfo.loserIds.includes(p.id);
        const isWinner = revealed && resultInfo && resultInfo.winnerIds.includes(p.id);
        if (seat) {
          seat.classList.toggle("active", !revealed && i === b.idx);
          seat.classList.toggle("loser", Boolean(isLoser));
          seat.classList.toggle("winner", Boolean(isWinner));
        }
        const sipEl = document.getElementById(`bicho-sips-${p.id}`);
        if (sipEl) sipEl.textContent = `🍺 ${p.sips || 0}`;

        const cardBox = document.getElementById(`bicho-card-${p.id}`);
        if (cardBox && deckApi) {
          const c = b.cards[p.id];
          if (b.revealedKings.has(p.id) && !cardBox.dataset.flippedKing) {
            cardBox.dataset.flippedKing = "1";
            cardBox.innerHTML = deckApi.renderCard(c, { size: "xs", className: "card-flip-3d" });
          } else if (revealed && !cardBox.dataset.revealed) {
            cardBox.dataset.revealed = "1";
            setTimeout(() => {
              if (cardBox) cardBox.innerHTML = deckApi.renderCard(c, { size: "xs", className: "card-flip-3d" });
              if (window.PartyAudio) window.PartyAudio.playCardFlip();
            }, i * 130);
          }
        }

        const stEl = document.getElementById(`bicho-st-${p.id}`);
        if (stEl) {
          if (isLoser) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble bad";
            stEl.textContent = "💀 Bebe 2 🍺";
          } else if (isWinner) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble ok";
            stEl.textContent = "👑 Manda 2 🍺";
          } else if (b.revealedKings.has(p.id)) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble warn";
            stEl.textContent = "👑 Rey (Bloqueo)";
          } else if (b.statusByPlayer[p.id]) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble";
            stEl.textContent = b.statusByPlayer[p.id];
          } else {
            stEl.style.display = "none";
          }
        }
      });

      const logEl = document.getElementById("bicho-log");
      if (logEl) {
        logEl.textContent = revealed && resultInfo
          ? resultInfo.headline
          : `Turno de ${curP ? curP.name : "..."} — ${b.lastMsg}`;
      }

      const actEl = document.getElementById("bicho-actions");
      if (actEl) {
        if (revealed && resultInfo) {
          actEl.innerHTML = `<button class="tv-btn primary focusable" id="btn-bicho-next" data-autofocus="true">🍻 Pasar al reparto secreto ▶</button>`;
          document.getElementById("btn-bicho-next").onclick = () => {
            const selfDrinks = {};
            const toAssign = {};
            resultInfo.loserIds.forEach((id) => (selfDrinks[id] = { amount: resultInfo.loseSips || 2, reason: "🪲 Carta más baja en El Bicho" }));
            resultInfo.winnerIds.forEach((id) => (toAssign[id] = resultInfo.winSips || 2));
            const hasMore = this.round < this.maxRounds;
            this.startDrinkAssignPhase({
              selfDrinks,
              toAssign,
              title: "🪲 El Bicho — Reparto secreto de tragos",
              subtitle: "Las cartas más altas mandan 2 tragos · Las más bajas beben 2.",
              nextLabel: inPop ? "Siguiente ronda 🍻 ▶" : (hasMore ? "Siguiente ronda El Bicho ▶" : "🏆 Resumen de la Previa"),
              onComplete: () => {
                if (inPop) { this.state.drinkSubMode = null; this.nextDrinkRound(); }
                else if (hasMore) this.startBichoRound();
                else this.showPodium(true);
              },
            });
          };
        } else {
          actEl.innerHTML = "";
        }
      }
      this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", revealed);
    }

    _maybeBotBicho() {
      const b = this.state.bicho;
      if (this.phase !== "BICHO_TURN" || !b || b.animating) return;
      const curP = b.order[b.idx];
      if (curP && curP.bot) {
        this.scheduleBot(1500, () => {
          if (this.phase === "BICHO_TURN" && !b.animating && b.order[b.idx]?.id === curP.id) {
            const myRank = this._bichoRank(b.cards[curP.id]);
            this._onBichoAction(curP, { action: "bicho_move", move: myRank <= 5 ? "swap" : "keep" });
          }
        });
      }
    }

    _onBichoAction(player, msg) {
      const b = this.state.bicho;
      if (this.phase !== "BICHO_TURN" || b.animating || msg.action !== "bicho_move" || !b) return;
      const curP = b.order[b.idx];
      if (!curP || curP.id !== player.id) return;

      const isLast = b.idx === b.order.length - 1;
      const felt = document.getElementById("bicho-felt");
      const deckApi = window.SpanishDeck;
      const finishTurn = () => {
        b.animating = false;
        b.idx++;
        if (b.idx >= b.order.length) this._revealBichoRound();
        else {
          this._updateBichoTable(false);
          this._maybeBotBicho();
        }
      };

      if (msg.move === "swap") {
        if (isLast) {
          const newCard = b.deck.shift();
          if (newCard) b.cards[player.id] = newCard;
          b.statusByPlayer[player.id] = "🃏 Cambió con mazo";
          b.lastMsg = `🃏 ${player.name} (Banca) cambió su carta con el mazo central.`;
          if (window.PartyAudio) window.PartyAudio.playCardFlip();
          b.animating = true;
          const myPos = b.seats[b.idx];
          const cBox = document.getElementById(`bicho-card-${player.id}`);
          if (cBox) cBox.style.opacity = "0";
          if (felt && deckApi) {
            this._flyActor(felt, myPos, { x: 50, y: 46 }, deckApi.renderBack({ size: "xs" }), 460, "rotate(-18deg)");
            this._flyActor(felt, { x: 50, y: 46 }, myPos, deckApi.renderBack({ size: "xs" }), 500, "rotate(8deg)");
          }
          setTimeout(() => {
            if (cBox) cBox.style.opacity = "1";
            finishTurn();
          }, 530);
          return;
        } else {
          const nextIdx = b.idx + 1;
          const nextP = b.order[nextIdx];
          const targetCard = b.cards[nextP.id];
          if (targetCard && targetCard.value === 12) {
            b.revealedKings.add(nextP.id);
            b.statusByPlayer[player.id] = "🚫 Bloqueado";
            b.lastMsg = `👑 ¡BLOQUEO! ${nextP.name} enseñó el ${targetCard.name} — ${player.name} no pudo cambiar.`;
            if (window.PartyAudio) window.PartyAudio.playWrong();
            finishTurn();
            return;
          } else {
            const tmp = b.cards[player.id];
            b.cards[player.id] = b.cards[nextP.id];
            b.cards[nextP.id] = tmp;
            b.statusByPlayer[player.id] = `🔄 Cambió con ${nextP.name}`;
            b.lastMsg = `🔄 ${player.name} y ${nextP.name} intercambian cartas sobre el tapete...`;
            if (window.PartyAudio) window.PartyAudio.playCardFlip();
            b.animating = true;
            const posA = b.seats[b.idx];
            const posB = b.seats[nextIdx];
            const boxA = document.getElementById(`bicho-card-${player.id}`);
            const boxB = document.getElementById(`bicho-card-${nextP.id}`);
            if (boxA) boxA.style.opacity = "0";
            if (boxB) boxB.style.opacity = "0";
            if (felt && deckApi) {
              // Two cards physically cross paths across the green felt!
              this._flyActor(felt, posA, posB, deckApi.renderBack({ size: "xs" }), 540, "rotate(14deg) scale(1.12)");
              this._flyActor(felt, posB, posA, deckApi.renderBack({ size: "xs" }), 540, "rotate(-14deg) scale(1.12)");
            }
            setTimeout(() => {
              if (boxA) boxA.style.opacity = "1";
              if (boxB) boxB.style.opacity = "1";
              finishTurn();
            }, 560);
            return;
          }
        }
      } else {
        b.statusByPlayer[player.id] = "✋ Se plantó";
        b.lastMsg = `✋ ${player.name} se plantó con su carta.`;
        if (window.PartyAudio) window.PartyAudio.playSelect();
        finishTurn();
      }
    }

    _revealBichoRound() {
      const b = this.state.bicho;
      this.phase = "BICHO_REVEAL";
      const entries = b.order.map((p) => ({ p, val: Number(b.cards[p.id]?.value) || 1 }));
      const hasKing = entries.some((e) => e.val === 12);
      const hasAce = entries.some((e) => e.val === 1);

      const counts = {};
      entries.forEach((e) => (counts[e.val] = (counts[e.val] || 0) + 1));
      const dupVals = Object.entries(counts).filter(([, c]) => c >= 2).map(([v]) => v);
      const hasDuplicateNum = dupVals.length > 0;
      const elevens = entries.filter((e) => e.val === 11);

      // 1) Winner: normally highest value (1 < 2 < ... < 12).
      // Special rule: As (1) loses to EVERY card except Rey (12) — if both As & Rey are on table, As beats Rey and WINS!
      let winners = [];
      let aceBeatKing = false;
      if (hasKing && hasAce) {
        winners = entries.filter((e) => e.val === 1).map((e) => e.p);
        aceBeatKing = true;
      } else {
        const maxV = Math.max(...entries.map((e) => e.val));
        winners = entries.filter((e) => e.val === maxV).map((e) => e.p);
      }

      const adv = this.state.adv || {};
      const loseSips = Number(adv.bichoLoseSips) || Number(adv.baseSips) || 2;
      const winSips = Number(adv.bichoWinSips) || Number(adv.baseSips) || 2;
      const useElevenRule = adv.bichoElevenRule !== false;

      // 2) Loser: if 2+ players share the same number AND someone holds an 11 (Caballo), the 11 LOSES!
      let losers = [];
      let elevenCurse = false;
      if (useElevenRule && hasDuplicateNum && elevens.length > 0) {
        losers = elevens.map((e) => e.p);
        elevenCurse = true;
        const loserSet = new Set(losers.map((p) => p.id));
        winners = winners.filter((p) => !loserSet.has(p.id));
        if (winners.length === 0) {
          const rem = entries.filter((e) => !loserSet.has(e.p.id));
          if (rem.length > 0) {
            const remMax = Math.max(...rem.map((e) => e.val));
            winners = rem.filter((e) => e.val === remMax).map((e) => e.p);
          }
        }
      } else {
        const winnerSet = new Set(winners.map((p) => p.id));
        const poolForLoser = aceBeatKing ? entries.filter((e) => !winnerSet.has(e.p.id)) : entries;
        const minV = Math.min(...poolForLoser.map((e) => e.val));
        losers = poolForLoser.filter((e) => e.val === minV).map((e) => e.p);
        if (losers.every((p) => winnerSet.has(p.id))) winners = [];
      }

      if (window.PartyAudio) window.PartyAudio.playDrink();
      if (window.PartyFX) window.PartyFX.burst(34, 0.5, 0.4);
      const notes = [];
      if (aceBeatKing) notes.push("⚡ ¡As vence al Rey!");
      if (elevenCurse) notes.push(`🐎 ¡Números iguales (${dupVals.join(",")}) → pierde el 11!`);
      const noteStr = notes.length ? ` [${notes.join(" · ")}]` : "";
      const headline = `💀 Pierde: ${losers.map((p) => p.name).join(", ")} (bebe ${loseSips} 🍺)${winners.length ? ` · 👑 Gana: ${winners.map((p) => p.name).join(", ")} (reparte ${winSips} 🍺)` : ""}${noteStr}`;
      this._updateBichoTable(true, {
        headline,
        loseSips,
        winSips,
        loserIds: losers.map((p) => p.id),
        winnerIds: winners.map((p) => p.id),
      });
    }

    // ==================== 7F. ¿QUÉ PREFIERES? (AZUL VS ROJO · MINORÍA BEBE) ====================
    startPrefieresRound() {
      this.clearTimers();
      this.setTimerBadge(null);
      const pack = (window.PARTY_PREVIA_PACK && window.PARTY_PREVIA_PACK.PREFIERES) || [
        { a: "Hablar siempre gritando", b: "Susurrar toda tu vida" },
      ];
      if (!this.state.prefDeck || this.state.prefDeck.length === 0) {
        this.state.prefDeck = window.PartyContent.buildPrioritizedDeck("prefieres", shuffle(pack));
      }
      const q = this.state.prefDeck.shift();
      window.PartyContent.markCustomPlayedToday(q);
      this.phase = "PREF_VOTE";
      this.state.prefieres = { q, votes: {} };
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("quiz");
        window.PartyAudio.playDrink();
      }
      this._renderPrefieres(false);

      this.host.getActivePlayers().filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(900 + Math.random() * 1800, () => {
          if (this.phase === "PREF_VOTE" && !this.state.prefieres.votes[bot.id]) {
            this._onPrefieresAction(bot, { action: "pref_vote", choice: Math.random() < 0.5 ? "a" : "b" });
          }
        });
      });
    }

    _renderPrefieres(revealed = false) {
      const pr = this.state.prefieres;
      const inPop = this.gameId === "drink";
      const players = this.host.getActivePlayers();
      const votesA = players.filter((p) => pr.votes[p.id] === "a");
      const votesB = players.filter((p) => pr.votes[p.id] === "b");
      const votedList = players.filter((p) => pr.votes[p.id]);
      const total = votesA.length + votesB.length;
      const pctA = total ? Math.round((votesA.length / total) * 100) : 0;
      const pctB = total ? 100 - pctA : 0;

      let loseSide = null;
      let headline = "🔵🔴 ¿QUÉ PREFIERES? — ¡La opción con menos votos bebe 2 🍺!";
      if (revealed) {
        if (votesA.length === votesB.length) {
          loseSide = "tie";
          headline = "🤝 ¡EMPATE EXACTO! Todos beben 1 trago por indecisos 🍺";
        } else if (votesA.length === 0 || votesB.length === 0) {
          loseSide = "none";
          headline = "🙌 ¡UNANIMIDAD TOTAL! Nadie bebe esta ronda";
        } else if (votesA.length < votesB.length) {
          loseSide = "a";
          headline = `🔵 ¡PIERDE EL AZUL (${votesA.length} vs ${votesB.length})! Beben 2 tragos 🍺`;
        } else {
          loseSide = "b";
          headline = `🔴 ¡PIERDE EL ROJO (${votesB.length} vs ${votesA.length})! Beben 2 tragos 🍺`;
        }
      }

      this.setRoundBadge(inPop ? `Popurrí Borracho ${this.round}/${this.maxRounds} · 🔵🔴 ¿Qué Prefieres?` : `🔵🔴 ¿Qué Prefieres? · ${this.round}/${this.maxRounds}`);

      const stageKey = `pref-${this.round}-${pr.q.a}`;
      const existing = this.stageEl.querySelector(`[data-stage-key="${CSS.escape ? CSS.escape(stageKey) : stageKey.replace(/"/g, "")}"]`);
      if (!existing) {
        this.stageEl.innerHTML = `
          <div class="game-card center-stage" data-stage-key="${escapeHtml(stageKey)}">
            <div class="pill-badge">🔵🔴 ¿QUÉ PREFIERES? · LA MINORÍA BEBE 2 TRAGOS</div>
            <h2 class="stage-title" id="pref-headline" style="margin:0.15rem 0;">${escapeHtml(headline)}</h2>
            <div class="pref-arena">
              <div class="pref-side blue" id="pref-side-a">
                <div class="pref-tag">🔵 BOTÓN AZUL</div>
                <div class="pref-txt">${escapeHtml(pr.q.a)}</div>
                <div id="pref-res-a"><div class="small-muted">Voto secreto en el móvil...</div></div>
              </div>
              <div class="pref-vs">VS</div>
              <div class="pref-side red" id="pref-side-b">
                <div class="pref-tag">🔴 BOTÓN ROJO</div>
                <div class="pref-txt">${escapeHtml(pr.q.b)}</div>
                <div id="pref-res-b"><div class="small-muted">Voto secreto en el móvil...</div></div>
              </div>
            </div>
            <div id="pref-progress-wrap">
              <div class="vote-progress-pill" id="pref-progress">${total} / ${players.length} votos recibidos</div>
              <div class="yn-chip-list" id="pref-voted-chips" style="justify-content:center;margin-top:0.3rem;"></div>
            </div>
            <div id="pref-sip-wrap">${this._renderPreviaSipStrip()}</div>
            <div class="stage-actions" id="pref-actions">
              <button class="tv-btn primary focusable" id="btn-pref-reveal" data-autofocus="true">Revelar votos 🔵🔴 ▶</button>
            </div>
          </div>
        `;
        document.getElementById("btn-pref-reveal").onclick = () => this._revealPrefieresRound();
        this.broadcastAllMobileStates();
        window.PartyDPad.setScope("#screen-game", true);
      }

      const hl = document.getElementById("pref-headline");
      if (hl) hl.textContent = headline;
      const sideA = document.getElementById("pref-side-a");
      const sideB = document.getElementById("pref-side-b");
      if (sideA) {
        sideA.classList.toggle("loser", revealed && (loseSide === "a" || loseSide === "tie"));
        sideA.classList.toggle("safe", revealed && !(loseSide === "a" || loseSide === "tie"));
      }
      if (sideB) {
        sideB.classList.toggle("loser", revealed && (loseSide === "b" || loseSide === "tie"));
        sideB.classList.toggle("safe", revealed && !(loseSide === "b" || loseSide === "tie"));
      }

      if (!revealed) {
        const prog = document.getElementById("pref-progress");
        if (prog) prog.textContent = `${total} / ${players.length} votos recibidos`;
        const chipsBox = document.getElementById("pref-voted-chips");
        if (chipsBox) {
          votedList.forEach((p) => {
            if (!chipsBox.querySelector(`[data-pid="${p.id}"]`)) {
              const sp = document.createElement("span");
              sp.className = "yn-chip chip-pop-in";
              sp.dataset.pid = p.id;
              sp.style.setProperty("--pcol", p.color);
              sp.textContent = `✅ ${p.avatar} ${p.name}`;
              chipsBox.appendChild(sp);
            }
          });
        }
      } else {
        const resA = document.getElementById("pref-res-a");
        const resB = document.getElementById("pref-res-b");
        if (resA) {
          resA.innerHTML = `
            <div class="pref-pct chip-pop-in">${pctA}% (${votesA.length})</div>
            <div class="yn-chip-list">${votesA.map((p) => `<span class="yn-chip chip-pop-in" style="--pcol:${p.color}">${p.avatar} ${escapeHtml(p.name)}</span>`).join("") || `<span class="small-muted">Nadie</span>`}</div>
          `;
        }
        if (resB) {
          resB.innerHTML = `
            <div class="pref-pct chip-pop-in">${pctB}% (${votesB.length})</div>
            <div class="yn-chip-list">${votesB.map((p) => `<span class="yn-chip chip-pop-in" style="--pcol:${p.color}">${p.avatar} ${escapeHtml(p.name)}</span>`).join("") || `<span class="small-muted">Nadie</span>`}</div>
          `;
        }
        const pw = document.getElementById("pref-progress-wrap");
        if (pw) pw.style.display = "none";
        const sw = document.getElementById("pref-sip-wrap");
        if (sw) sw.innerHTML = this._renderPreviaSipStrip();
        const act = document.getElementById("pref-actions");
        if (act && !document.getElementById("btn-pref-next")) {
          act.innerHTML = `<button class="tv-btn primary focusable" id="btn-pref-next" data-autofocus="true">Siguiente ronda 🍻 ▶</button>`;
          document.getElementById("btn-pref-next").onclick = () => {
            this.state.drinkSubMode = null;
            this.nextDrinkRound();
          };
          this.broadcastAllMobileStates();
          window.PartyDPad.setScope("#screen-game", true);
        }
      }
    }

    _onPrefieresAction(player, msg) {
      if (this.phase !== "PREF_VOTE" || msg.action !== "pref_vote") return;
      const c = msg.choice === "b" ? "b" : "a";
      this.state.prefieres.votes[player.id] = c;
      if (window.PartyAudio) window.PartyAudio.playPop();
      const players = this.host.getActivePlayers();
      const votedCount = players.filter((p) => this.state.prefieres.votes[p.id]).length;
      if (votedCount >= players.length) {
        this._revealPrefieresRound();
      } else {
        this._renderPrefieres(false);
      }
    }

    _revealPrefieresRound() {
      if (this.phase !== "PREF_VOTE") return;
      this.clearTimers();
      this.phase = "PREF_REVEAL";
      const pr = this.state.prefieres;
      const players = this.host.getActivePlayers();
      const votesA = players.filter((p) => pr.votes[p.id] === "a");
      const votesB = players.filter((p) => pr.votes[p.id] === "b");
      const prefSips = Number(this.state.adv?.baseSips) || 2;
      if (votesA.length === votesB.length && votesA.length > 0) {
        players.forEach((p) => (p.sips = (p.sips || 0) + 1));
      } else if (votesA.length > 0 && votesB.length > 0) {
        const losers = votesA.length < votesB.length ? votesA : votesB;
        losers.forEach((p) => (p.sips = (p.sips || 0) + prefSips));
      }
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playDrink();
      }
      if (window.PartyFX) window.PartyFX.burst(34, 0.5, 0.4);
      this._renderPrefieres(true);
    }

    // ==================== 7G. DUELOS (MODO NORMAL + POPURRÍ · 5 RONDAS CARA A CARA) ====================
    startDueloRound() {
      this.clearTimers();
      this.setTimerBadge(null);
      const inPop = this.gameId === "drink";
      if (!inPop) {
        this.round++;
        if (this.round > this.maxRounds) return this.showPodium(true);
      }
      const players = this.host.getActivePlayers();
      if (players.length < 2) {
        if (inPop) { this.state.drinkSubMode = null; return this.nextDrinkRound(); }
        return this.showPodium(true);
      }
      const pack = (window.PARTY_PREVIA_PACK && window.PARTY_PREVIA_PACK.DUELOS) || ["¿Quién bebe más?"];
      if (!this.state.dueloDeck || this.state.dueloDeck.length < 5) {
        this.state.dueloDeck = window.PartyContent.buildPrioritizedDeck("duelos", shuffle(pack).map((q) => ({ text: q })));
      }
      const adv = this.state.adv || {};
      const maxDueloRounds = Number(adv.dueloMaxRounds) || 5;
      const dueloRoomSips = Number(adv.dueloRoomSips) || 1;
      this.state.duelo = {
        fighterA: null,
        fighterB: null,
        pickerId: null,
        nomVotes: {},
        subRound: 0,
        maxSubRounds: maxDueloRounds,
        roomSips: dueloRoomSips,
        streak: 0,
        question: "",
        picks: {},
        history: [],
      };

      if (inPop) {
        // Popurrí: 1 random player picks their rival (or random!)
        const picker = players[Math.floor(Math.random() * players.length)];
        this.state.duelo.pickerId = picker.id;
        this.phase = "DUELO_PICK_RIVAL";
        this.setRoundBadge(`Popurrí Borracho ${this.round}/${this.maxRounds} · ⚔️ Duelos`);
        this.stageEl.innerHTML = `
          <div class="game-card center-stage">
            <div class="pill-badge">⚔️ ¡DUELO CARA A CARA! (5 RONDAS)</div>
            <h2 class="stage-title">${picker.avatar} ${escapeHtml(picker.name)} ha salido elegido al azar</h2>
            <p class="stage-sub">Elige a tu rival desde tu móvil o pulsa «Al azar» para empezar el duelo.</p>
            <div style="margin:0.5rem 0;">${this.host.renderCharHtml(picker, "lg", "react")}</div>
            ${this._renderPreviaSipStrip()}
            <div class="stage-actions">
              <button class="tv-btn primary focusable" id="btn-duelo-rand-rival" data-autofocus="true">🎲 Elegir rival al azar</button>
            </div>
          </div>
        `;
        document.getElementById("btn-duelo-rand-rival").onclick = () => {
          const others = players.filter((p) => p.id !== picker.id);
          const rival = others[Math.floor(Math.random() * others.length)] || players[0];
          this._launchDueloMatch(picker, rival);
        };
        this.broadcastAllMobileStates();
        window.PartyDPad.setScope("#screen-game", true);
        if (picker.bot) {
          this.scheduleBot(1400, () => {
            if (this.phase === "DUELO_PICK_RIVAL") {
              const others = players.filter((p) => p.id !== picker.id);
              const rival = others[Math.floor(Math.random() * others.length)];
              if (rival) this._launchDueloMatch(picker, rival);
            }
          });
        }
        return;
      }

      // Standalone Duelos: Vote who goes up OR Random
      if (this.state.duelosPickMode === "random" || players.length === 2) {
        const pair = shuffle(players).slice(0, 2);
        this._launchDueloMatch(pair[0], pair[1]);
        return;
      }

      this.phase = "DUELO_NOMINATE";
      this._renderDueloNominate();
      players.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(900 + Math.random() * 1400, () => {
          if (this.phase === "DUELO_NOMINATE" && !this.state.duelo.nomVotes[bot.id]) {
            const pick = players[Math.floor(Math.random() * players.length)];
            this._onDueloAction(bot, { action: "vote", targetId: pick.id });
          }
        });
      });
    }

    _renderDueloNominate() {
      const players = this.host.getActivePlayers();
      const d = this.state.duelo;
      const votedCount = Object.keys(d.nomVotes || {}).length;
      this.setRoundBadge(`⚔️ Duelos · Duelo ${this.round}/${this.maxRounds}`);

      const stageKey = `duelo-nom-${this.round}`;
      if (!this.stageEl.querySelector(`[data-stage-key="${stageKey}"]`)) {
        this.stageEl.innerHTML = `
          <div class="game-card center-stage" data-stage-key="${stageKey}">
            <div class="pill-badge">⚔️ DUELOS · VOTACIÓN DE DUELISTAS</div>
            <h2 class="stage-title">🗳️ ¿Qué 2 jugadores salen al Duelo?</h2>
            <p class="stage-sub">Votad desde vuestros móviles — los 2 más votados se enfrentarán cara a cara.</p>
            <div class="vote-progress-pill" id="duelo-nom-progress">${votedCount} / ${players.length} votos</div>
            <div class="yn-chip-list" id="duelo-nom-chips" style="justify-content:center;margin-top:0.2rem;"></div>
            ${this._renderPreviaSipStrip()}
            <div class="stage-actions">
              <button class="tv-btn primary focusable" id="btn-duelo-close-nom" data-autofocus="true">⚔️ Empezar con los más votados</button>
              <button class="tv-btn secondary focusable" id="btn-duelo-all-rand">🎲 Elegir 2 al azar</button>
            </div>
          </div>
        `;
        document.getElementById("btn-duelo-close-nom").onclick = () => this._resolveDueloNominate();
        document.getElementById("btn-duelo-all-rand").onclick = () => {
          const pair = shuffle(players).slice(0, 2);
          this._launchDueloMatch(pair[0], pair[1]);
        };
        this.broadcastAllMobileStates();
        window.PartyDPad.setScope("#screen-game", true);
      }

      const prog = document.getElementById("duelo-nom-progress");
      if (prog) prog.textContent = `${votedCount} / ${players.length} votos`;
      const chips = document.getElementById("duelo-nom-chips");
      if (chips) {
        Object.keys(d.nomVotes || {}).forEach((vid) => {
          if (!chips.querySelector(`[data-pid="${vid}"]`)) {
            const p = players.find((x) => x.id === vid);
            if (p) {
              const sp = document.createElement("span");
              sp.className = "yn-chip chip-pop-in";
              sp.dataset.pid = p.id;
              sp.style.setProperty("--pcol", p.color);
              sp.textContent = `✅ ${p.avatar} ${p.name}`;
              chips.appendChild(sp);
            }
          }
        });
      }
    }

    _resolveDueloNominate() {
      if (this.phase !== "DUELO_NOMINATE") return;
      const players = this.host.getActivePlayers();
      const counts = {};
      players.forEach((p) => (counts[p.id] = 0));
      Object.values(this.state.duelo.nomVotes || {}).forEach((tid) => {
        if (counts[tid] !== undefined) counts[tid]++;
      });
      const ranked = shuffle(players).sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0));
      this._launchDueloMatch(ranked[0], ranked[1]);
    }

    _launchDueloMatch(fighterA, fighterB) {
      this.clearTimers();
      const d = this.state.duelo;
      d.fighterA = fighterA;
      d.fighterB = fighterB;
      d.subRound = 0;
      d.streak = 0;
      d.history = [];
      if (window.PartyAudio) window.PartyAudio.playModeIntro();
      this._nextDueloQuestion();
    }

    _nextDueloQuestion() {
      this.clearTimers();
      const d = this.state.duelo;
      d.subRound++;
      d.picks = {};
      if (!this.state.dueloDeck || this.state.dueloDeck.length === 0) {
        const pack = (window.PARTY_PREVIA_PACK && window.PARTY_PREVIA_PACK.DUELOS) || ["¿Quién bebe más?"];
        this.state.dueloDeck = window.PartyContent.buildPrioritizedDeck("duelos", shuffle(pack).map((q) => ({ text: q })));
      }
      const rawQ = this.state.dueloDeck.shift();
      if (rawQ && typeof rawQ === "object") {
        window.PartyContent.markCustomPlayedToday(rawQ);
        d.question = rawQ.text || rawQ.q || "";
      } else {
        d.question = String(rawQ || "");
      }
      this.phase = "DUELO_VOTE";
      if (window.PartyAudio) window.PartyAudio.setMusicMode("tension");
      this._renderDueloStage(false);

      [d.fighterA, d.fighterB].filter((p) => p && p.bot).forEach((bot) => {
        this.scheduleBot(1000 + Math.random() * 1400, () => {
          if (this.phase === "DUELO_VOTE" && !d.picks[bot.id]) {
            const chosen = Math.random() < 0.55 ? d.fighterA.id : d.fighterB.id;
            this._onDueloAction(bot, { action: "duelo_pick", targetId: chosen });
          }
        });
      });
    }

    _renderDueloStage(revealed = false, matched = false, failPenalty = 0) {
      const d = this.state.duelo;
      const maxSub = d.maxSubRounds || 5;
      const inPop = this.gameId === "drink";
      const curPenalty = Math.max(1, maxSub - d.streak);
      const aPicked = Boolean(d.picks[d.fighterA.id]);
      const bPicked = Boolean(d.picks[d.fighterB.id]);
      const pickAName = d.picks[d.fighterA.id] === d.fighterA.id ? d.fighterA.name : d.fighterB.name;
      const pickBName = d.picks[d.fighterB.id] === d.fighterA.id ? d.fighterA.name : d.fighterB.name;

      this.setRoundBadge(inPop ? `Popurrí Borracho ${this.round}/${this.maxRounds} · ⚔️ Duelo ${d.subRound}/${maxSub}` : `⚔️ Duelo ${this.round}/${this.maxRounds} · Preg ${d.subRound}/${maxSub}`);

      let resultBanner = "";
      if (revealed) {
        if (matched && d.streak >= maxSub) {
          resultBanner = `<div class="result-headline ok">🏆 ¡${maxSub}/${maxSub}! ¡HAN AGUANTADO EL DUELO! Toda la sala bebió ${d.roomSips || 1} 🍺 en cada ronda</div>`;
        } else if (matched) {
          resultBanner = `<div class="result-headline ok">✅ ¡COINCIDENCIA (${escapeHtml(pickAName)})! Sobreviven · ¡TODOS LOS DEMÁS BEBEN ${d.roomSips || 1} TRAGO${(d.roomSips || 1) > 1 ? "S" : ""} 🍺!</div>`;
        } else {
          resultBanner = `<div class="result-headline bad">💥 ¡NO COINCIDIERON! ${escapeHtml(d.fighterA.name)} y ${escapeHtml(d.fighterB.name)} beben ${failPenalty} trago${failPenalty > 1 ? "s" : ""} 🍺 (${maxSub} − ${d.streak} acertadas)</div>`;
        }
      }

      const stageKey = `duelo-q-${this.round}-${d.subRound}`;
      const existing = !revealed && this.stageEl.querySelector(`[data-stage-key="${stageKey}"]`);
      if (existing) {
        const fA = document.getElementById("duelo-f-a");
        const fB = document.getElementById("duelo-f-b");
        const pA = document.getElementById("duelo-pick-a");
        const pB = document.getElementById("duelo-pick-b");
        if (fA) fA.classList.toggle("voted", aPicked);
        if (fB) fB.classList.toggle("voted", bPicked);
        if (pA) pA.textContent = aPicked ? "✅ ¡Listo!" : "⏳ Eligiendo...";
        if (pB) pB.textContent = bPicked ? "✅ ¡Listo!" : "⏳ Eligiendo...";
        return;
      }

      this.stageEl.innerHTML = `
        <div class="game-card center-stage" data-stage-key="${stageKey}">
          <div class="pill-badge">⚔️ DUELO CARA A CARA · SI COINCIDEN TODOS BEBEN ${d.roomSips || 1} 🍺 · FALLAR AHORA = ${curPenalty} 🍺</div>
          <div class="duelo-streak-bar">
            ${Array.from({ length: maxSub }, (_, i) => i + 1).map((n) => {
              const st = d.history[n - 1];
              const cls = st === "ok" ? "ok" : st === "fail" ? "fail" : (n === d.subRound ? "now" : "");
              return `<div class="duelo-dot ${cls}">${st === "ok" ? "✓" : st === "fail" ? "✕" : n}</div>`;
            }).join("")}
          </div>
          <h2 class="game-question" style="margin:0.2rem 0;">${escapeHtml(d.question)}</h2>
          ${resultBanner}
          <div class="duelo-arena">
            <div class="duelo-fighter ${aPicked ? "voted" : ""}" id="duelo-f-a" style="--pcol:${d.fighterA.color}">
              ${this.host.renderCharHtml(d.fighterA, "lg", revealed ? (matched ? "win" : "fail") : (aPicked ? "react" : "idle"))}
              <div class="duelo-fighter-name">${escapeHtml(d.fighterA.name)}</div>
              <div class="pav-sips">🍺 ${d.fighterA.sips || 0} tragos</div>
              <div class="duelo-fighter-pick" id="duelo-pick-a">
                ${revealed ? `Votó a: <strong>${escapeHtml(pickAName)}</strong>` : (aPicked ? "✅ ¡Listo!" : "⏳ Eligiendo...")}
              </div>
            </div>
            <div class="duelo-vs-badge">VS</div>
            <div class="duelo-fighter ${bPicked ? "voted" : ""}" id="duelo-f-b" style="--pcol:${d.fighterB.color}">
              ${this.host.renderCharHtml(d.fighterB, "lg", revealed ? (matched ? "win" : "fail") : (bPicked ? "react" : "idle"))}
              <div class="duelo-fighter-name">${escapeHtml(d.fighterB.name)}</div>
              <div class="pav-sips">🍺 ${d.fighterB.sips || 0} tragos</div>
              <div class="duelo-fighter-pick" id="duelo-pick-b">
                ${revealed ? `Votó a: <strong>${escapeHtml(pickBName)}</strong>` : (bPicked ? "✅ ¡Listo!" : "⏳ Eligiendo...")}
              </div>
            </div>
          </div>
          ${revealed ? `
            <div class="stage-actions">
              ${matched && d.streak < maxSub
                ? `<button class="tv-btn primary focusable" id="btn-duelo-nextq" data-autofocus="true">🔥 Siguiente pregunta (${d.subRound + 1}/${maxSub}) ▶</button>`
                : `<button class="tv-btn primary focusable" id="btn-duelo-done" data-autofocus="true">${inPop ? "Siguiente juego Popurrí 🍻 ▶" : (this.round < this.maxRounds ? "⚔️ Siguiente Duelo ▶" : "🏆 Resumen de la Previa")}</button>`}
            </div>
          ` : ""}
        </div>
      `;

      if (revealed) {
        const nextQ = document.getElementById("btn-duelo-nextq");
        if (nextQ) nextQ.onclick = () => this._nextDueloQuestion();
        const doneBtn = document.getElementById("btn-duelo-done");
        if (doneBtn) {
          doneBtn.onclick = () => {
            if (inPop) { this.state.drinkSubMode = null; this.nextDrinkRound(); }
            else this.startDueloRound();
          };
        }
      }
      this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", revealed);
    }

    _onDueloAction(player, msg) {
      const d = this.state.duelo;
      if (!d) return;
      if (this.phase === "DUELO_NOMINATE" && msg.action === "vote") {
        d.nomVotes[player.id] = msg.targetId;
        if (window.PartyAudio) window.PartyAudio.playPop();
        const players = this.host.getActivePlayers();
        if (Object.keys(d.nomVotes).length >= players.length) this._resolveDueloNominate();
        else this._renderDueloNominate();
        return;
      }
      if (this.phase === "DUELO_PICK_RIVAL" && msg.action === "duelo_pick_rival" && player.id === d.pickerId) {
        const players = this.host.getActivePlayers();
        const others = players.filter((p) => p.id !== player.id);
        let rival = msg.random ? others[Math.floor(Math.random() * others.length)] : this.host.getPlayerById(msg.targetId);
        if (!rival || rival.id === player.id) rival = others[0];
        if (rival) this._launchDueloMatch(player, rival);
        return;
      }
      if (this.phase === "DUELO_VOTE" && msg.action === "duelo_pick") {
        if (player.id !== d.fighterA.id && player.id !== d.fighterB.id) return;
        if (msg.targetId !== d.fighterA.id && msg.targetId !== d.fighterB.id) return;
        d.picks[player.id] = msg.targetId;
        if (window.PartyAudio) window.PartyAudio.playPop();
        if (d.picks[d.fighterA.id] && d.picks[d.fighterB.id]) {
          this.phase = "DUELO_REVEAL";
          if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
          const matched = d.picks[d.fighterA.id] === d.picks[d.fighterB.id];
          if (matched) {
            d.streak++;
            d.history.push("ok");
            const rSips = d.roomSips || 1;
            const others = this.host.getActivePlayers().filter((p) => p.id !== d.fighterA.id && p.id !== d.fighterB.id);
            others.forEach((p) => (p.sips = (p.sips || 0) + rSips));
            if (window.PartyAudio) window.PartyAudio.playCorrect();
            if (window.PartyFX) window.PartyFX.burst(d.streak >= (d.maxSubRounds || 5) ? 60 : 28, 0.5, 0.4);
            this._renderDueloStage(true, true, 0);
          } else {
            const failPenalty = Math.max(1, (d.maxSubRounds || 5) - d.streak);
            d.history.push("fail");
            d.fighterA.sips = (d.fighterA.sips || 0) + failPenalty;
            d.fighterB.sips = (d.fighterB.sips || 0) + failPenalty;
            if (window.PartyAudio) window.PartyAudio.playWrong();
            this._renderDueloStage(true, false, failPenalty);
          }
        } else {
          this._renderDueloStage(false);
        }
      }
    }

    // ==================== 7H. 5 SEGUNDOS (CUENTA ATRÁS BRUTAL + VOTACIÓN CUELA / NO CUELA) ====================
    startFiveSecRound() {
      this.clearTimers();
      this.setTimerBadge(null);
      const players = this.host.getActivePlayers();
      const target = players[Math.floor(Math.random() * players.length)];
      const pack = (window.PARTY_PREVIA_PACK && window.PARTY_PREVIA_PACK.FIVE_SEC) || ["Di 3 marcas de cerveza"];
      if (!this.state.fiveSecDeck || this.state.fiveSecDeck.length === 0) {
        this.state.fiveSecDeck = window.PartyContent.buildPrioritizedDeck("five_sec", shuffle(pack).map((q) => ({ text: q })));
      }
      const rawFs = this.state.fiveSecDeck.shift();
      if (rawFs && typeof rawFs === "object") window.PartyContent.markCustomPlayedToday(rawFs);
      const prompt = typeof rawFs === "object" ? (rawFs.text || rawFs.q || "") : String(rawFs || "");
      this.phase = "FIVE_SEC_READY";
      this.state.fiveSec = {
        target,
        prompt,
        msLeft: 5500,
        timedOut: false,
        votes: {},
      };
      this.setRoundBadge(`Popurrí Borracho ${this.round}/${this.maxRounds} · ⏱️ 5 Segundos`);
      if (window.PartyAudio) window.PartyAudio.playModeIntro();

      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="pill-badge">⏱️ ¡5 SEGUNDOS! — RETO CONTRARRELOJ</div>
          <div style="margin:0.3rem 0;">${this.host.renderCharHtml(target, "lg", "react")}</div>
          <h2 class="stage-title" style="margin:0.1rem 0;">Le toca a ${target.avatar} ${escapeHtml(target.name)}</h2>
          <div class="game-question" style="margin:0.35rem 0;color:#fde68a;">🔒 Pregunta oculta hasta pulsar empezar</div>
          <p class="small-muted">En cuanto pulses empezar saldrá el reto y tendrás <strong>5,5 segundos</strong> (para leerlo y responder en voz alta).</p>
          ${this._renderPreviaSipStrip()}
          <div class="stage-actions">
            <button class="tv-btn primary lg focusable" id="btn-5s-go" data-autofocus="true">🔥 ¡EMPEZAR (5,5s)!</button>
          </div>
        </div>
      `;
      document.getElementById("btn-5s-go").onclick = () => this._launchFiveSecClock();
      this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", true);

      if (target.bot) {
        this.scheduleBot(1600, () => {
          if (this.phase === "FIVE_SEC_READY") this._launchFiveSecClock();
        });
      }
    }

    _launchFiveSecClock() {
      if (this.phase !== "FIVE_SEC_READY") return;
      this.clearTimers();
      this.phase = "FIVE_SEC_RUN";
      const fs = this.state.fiveSec;
      const TOTAL_MS = 5500;
      fs.msLeft = TOTAL_MS;
      let lastWhole = 6;

      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("quiz_fast");
        window.PartyAudio.playBuzz();
      }

      this.stageEl.innerHTML = `
        <div class="game-card center-stage fivesec-stage">
          <div class="pill-badge" style="background:#dc2626;color:#fff;">🔥 ¡HABLA YA, ${escapeHtml(fs.target.name.toUpperCase())}!</div>
          <h2 class="game-question" style="margin:0.2rem 0;">«${escapeHtml(fs.prompt)}»</h2>
          <div id="fivesec-clock" class="fivesec-clock">5.5</div>
          <div class="fivesec-bar-track"><div id="fivesec-bar" class="fivesec-bar-fill" style="width:100%"></div></div>
          <div class="stage-actions">
            <button class="tv-btn primary focusable" id="btn-5s-done" data-autofocus="true">✅ ¡Lo dije! Pasar a votación</button>
          </div>
        </div>
      `;
      document.getElementById("btn-5s-done").onclick = () => this._finishFiveSecClock(false);
      this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", true);

      const startedAt = performance.now();
      this.fiveSecInterval = setInterval(() => {
        const elapsed = performance.now() - startedAt;
        const rem = Math.max(0, TOTAL_MS - elapsed);
        fs.msLeft = rem;
        const clk = document.getElementById("fivesec-clock");
        const bar = document.getElementById("fivesec-bar");
        if (clk) {
          clk.textContent = (rem / 1000).toFixed(1);
          clk.classList.toggle("danger", rem <= 2500);
        }
        if (bar) bar.style.width = `${Math.max(0, (rem / TOTAL_MS) * 100)}%`;
        const whole = Math.ceil(rem / 1000);
        if (whole < lastWhole && whole > 0) {
          lastWhole = whole;
          if (window.PartyAudio) window.PartyAudio.playTick(true);
        }
        if (rem <= 0) {
          this._finishFiveSecClock(true);
        }
      }, 60);

      if (fs.target.bot) {
        this.scheduleBot(2400 + Math.random() * 2200, () => {
          if (this.phase === "FIVE_SEC_RUN") this._finishFiveSecClock(false);
        });
      }
    }

    _finishFiveSecClock(timedOut) {
      if (this.phase !== "FIVE_SEC_RUN") return;
      this.clearTimers();
      const fs = this.state.fiveSec;
      fs.timedOut = Boolean(timedOut);
      this.phase = "FIVE_SEC_VOTE";
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        if (timedOut) window.PartyAudio.playTimeUp();
        else window.PartyAudio.playSelect();
      }
      this._renderFiveSecVote(false);

      const voters = this.host.getActivePlayers().filter((p) => p.id !== fs.target.id);
      if (voters.length === 0) {
        this._resolveFiveSecVote();
        return;
      }
      voters.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(800 + Math.random() * 1400, () => {
          if (this.phase === "FIVE_SEC_VOTE" && !fs.votes[bot.id]) {
            const ok = timedOut ? Math.random() < 0.25 : Math.random() < 0.7;
            this._onFiveSecAction(bot, { action: "fivesec_vote", vote: ok ? "pass" : "fail" });
          }
        });
      });
    }

    _renderFiveSecVote(resolved = false) {
      const fs = this.state.fiveSec;
      const voters = this.host.getActivePlayers().filter((p) => p.id !== fs.target.id);
      const passList = voters.filter((p) => fs.votes[p.id] === "pass");
      const failList = voters.filter((p) => fs.votes[p.id] === "fail");
      const passed = passList.length >= failList.length && (!fs.timedOut || passList.length > failList.length);
      const drinkPenalty = fs.timedOut ? 3 : 2;

      const stageKey = `fs-vote-${this.round}-${fs.prompt}`;
      const existing = this.stageEl.querySelector(`[data-stage-key="${CSS.escape ? CSS.escape(stageKey) : stageKey.replace(/"/g, "")}"]`);
      if (!existing) {
        this.stageEl.innerHTML = `
          <div class="game-card center-stage" data-stage-key="${escapeHtml(stageKey)}">
            <div class="pill-badge">${fs.timedOut ? "⏰ ¡SE ACABÓ EL TIEMPO!" : "⚖️ JUICIO DEL SALÓN · 5 SEGUNDOS"}</div>
            <h2 class="stage-title" id="fs-title" style="margin:0.1rem 0;">¿Cuela la respuesta de ${escapeHtml(fs.target.name)}?</h2>
            <p class="stage-sub" style="margin:0.1rem 0 0.35rem;">«${escapeHtml(fs.prompt)}»</p>
            <div class="yn-two-cols">
              <div class="yn-col no">
                <div class="yn-col-head"><span>✅ ¡CUELA!</span><span id="fs-pass-count">0</span></div>
                <div class="yn-chip-list" id="fs-pass-list"><span class="small-muted">Sin votos</span></div>
              </div>
              <div class="yn-col yes">
                <div class="yn-col-head"><span>❌ ¡NO CUELA!</span><span id="fs-fail-count">0</span></div>
                <div class="yn-chip-list" id="fs-fail-list"><span class="small-muted">Sin votos</span></div>
              </div>
            </div>
            <div id="fs-sip-wrap">${this._renderPreviaSipStrip()}</div>
            <div class="stage-actions" id="fs-actions">
              <button class="tv-btn primary focusable" id="btn-5s-resolve" data-autofocus="true">⚖️ Cerrar votación ▶</button>
            </div>
          </div>
        `;
        document.getElementById("btn-5s-resolve").onclick = () => this._resolveFiveSecVote();
        this.broadcastAllMobileStates();
        window.PartyDPad.setScope("#screen-game", true);
      }

      const pc = document.getElementById("fs-pass-count");
      const fc = document.getElementById("fs-fail-count");
      if (pc) pc.textContent = String(passList.length);
      if (fc) fc.textContent = String(failList.length);
      this._patchChipList("fs-pass-list", passList, "Sin votos");
      this._patchChipList("fs-fail-list", failList, "Sin votos");

      if (resolved) {
        const t = document.getElementById("fs-title");
        if (t) {
          t.textContent = passed
            ? `🎉 ¡CUELA! ${fs.target.name} se libra (0 🍺)`
            : `💀 ¡NO CUELA! ${fs.target.name} bebe ${drinkPenalty} tragos 🍺`;
        }
        const sw = document.getElementById("fs-sip-wrap");
        if (sw) sw.innerHTML = this._renderPreviaSipStrip();
        const act = document.getElementById("fs-actions");
        if (act && !document.getElementById("btn-5s-next")) {
          act.innerHTML = `<button class="tv-btn primary focusable" id="btn-5s-next" data-autofocus="true">Siguiente ronda 🍻 ▶</button>`;
          document.getElementById("btn-5s-next").onclick = () => {
            this.state.drinkSubMode = null;
            this.nextDrinkRound();
          };
          this.broadcastAllMobileStates();
          window.PartyDPad.setScope("#screen-game", true);
        }
      }
    }

    /** Patches a live player chip container in-place without re-creating existing chips or flickering the card */
    _patchChipList(elId, list, emptyText) {
      const box = document.getElementById(elId);
      if (!box) return;
      if (!list.length) {
        if (!box.querySelector(".small-muted")) {
          box.innerHTML = `<span class="small-muted">${escapeHtml(emptyText)}</span>`;
        }
        return;
      }
      const empty = box.querySelector(".small-muted");
      if (empty) empty.remove();
      const keepIds = new Set(list.map((p) => String(p.id)));
      Array.from(box.querySelectorAll(".yn-chip")).forEach((node) => {
        if (!keepIds.has(node.dataset.pid)) node.remove();
      });
      list.forEach((p) => {
        if (!box.querySelector(`.yn-chip[data-pid="${p.id}"]`)) {
          const sp = document.createElement("span");
          sp.className = "yn-chip chip-pop-in";
          sp.dataset.pid = p.id;
          sp.style.setProperty("--pcol", p.color);
          sp.textContent = `${p.avatar} ${p.name}`;
          box.appendChild(sp);
        }
      });
    }

    _onFiveSecAction(player, msg) {
      const fs = this.state.fiveSec;
      if (!fs) return;
      if (this.phase === "FIVE_SEC_READY" && msg.action === "fivesec_start" && player.id === fs.target.id) {
        this._launchFiveSecClock();
        return;
      }
      if (this.phase === "FIVE_SEC_RUN" && msg.action === "fivesec_done" && player.id === fs.target.id) {
        this._finishFiveSecClock(false);
        return;
      }
      if (this.phase === "FIVE_SEC_VOTE" && msg.action === "fivesec_vote" && player.id !== fs.target.id) {
        fs.votes[player.id] = msg.vote === "pass" ? "pass" : "fail";
        if (window.PartyAudio) window.PartyAudio.playPop();
        const voters = this.host.getActivePlayers().filter((p) => p.id !== fs.target.id);
        if (voters.every((v) => fs.votes[v.id])) {
          this._resolveFiveSecVote();
        } else {
          this._renderFiveSecVote(false);
        }
      }
    }

    _resolveFiveSecVote() {
      if (this.phase !== "FIVE_SEC_VOTE") return;
      this.clearTimers();
      this.phase = "FIVE_SEC_RESULT";
      const fs = this.state.fiveSec;
      const voters = this.host.getActivePlayers().filter((p) => p.id !== fs.target.id);
      const passCount = voters.filter((p) => fs.votes[p.id] === "pass").length;
      const failCount = voters.filter((p) => fs.votes[p.id] === "fail").length;
      const passed = passCount >= failCount && (!fs.timedOut || passCount > failCount);
      if (!passed) {
        fs.target.sips = (fs.target.sips || 0) + (fs.timedOut ? 3 : 2);
        if (window.PartyAudio) window.PartyAudio.playWrong();
      } else {
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(34, 0.5, 0.4);
      }
      this._renderFiveSecVote(true);
    }

    // ==================== 7I. CULTURA CHUPÍSTICA / LA BOMBA (MODO NORMAL + POPURRÍ · 30–60s OCULTO · TV OK + ↑ UNDO) ====================
    startBombaRound() {
      this.clearTimers();
      const inPop = this.gameId === "drink";
      if (!inPop) {
        this.round++;
        if (this.round > this.maxRounds) return this.showPodium(true);
      }
      // Include ALL players in the room (even if offline!) so 1 person with the TV remote can run it offline!
      const players = this.host.players.length ? this.host.players.slice() : this.host.getActivePlayers();
      if (!players.length) return this.showPodium(true);

      const pack = window.PARTY_PREVIA_PACK;
      if (!this.state.usedBombaPrompts) this.state.usedBombaPrompts = new Set();
      let prompt = null;
      if (window.PartyContent && window.PartyContent.hasFreshCustom("bomba") && Math.random() < 0.72) {
        const cItem = window.PartyContent.buildPrioritizedDeck("bomba", [])[0];
        if (cItem) {
          window.PartyContent.markCustomPlayedToday(cItem);
          prompt = { kind: "free", text: cItem.text || cItem.q || "Categoría personalizada", letter: null };
        }
      }
      const adv = this.state.adv || {};
      const catMode = adv.bombaCatMode || "mix";
      if (!prompt) {
        if (pack && catMode === "letter") {
          const topic = pack.BOMBA_LETTER_TOPICS[Math.floor(Math.random() * pack.BOMBA_LETTER_TOPICS.length)];
          const letter = pack.pickWeightedLetter();
          prompt = { kind: "letter", text: `${topic} «${letter}»`, letter, topic };
        } else if (pack && catMode === "free") {
          const txt = pack.BOMBA_FREE_CATS[Math.floor(Math.random() * pack.BOMBA_FREE_CATS.length)];
          prompt = { kind: "free", text: txt, letter: null, topic: txt };
        } else {
          prompt = pack ? pack.pickBombaPrompt(this.state.usedBombaPrompts) : { kind: "free", text: "Marcas de cerveza", letter: null };
        }
      }

      const orderMode = this.state.bombaOrder || "order";
      const showNext = this.state.bombaShowNext !== false;
      const startIdx = Math.floor(Math.random() * players.length);
      const nextIdx = this._pickNextBombaIdx(players.length, startIdx, orderMode);

      // Hidden duration based on advanced range (default 15–35s)
      const rangeMap = { "10_25": [10, 25], "15_30": [15, 30], "15_35": [15, 35], "20_40": [20, 40], "25_50": [25, 50], "30_60": [30, 60], "45_80": [45, 80], "45_90": [45, 90] };
      const [minS, maxS] = rangeMap[adv.bombaRange] || [15, 35];
      const durationMs = (minS + Math.floor(Math.random() * (maxS - minS + 1))) * 1000;
      const explodeAt = Date.now() + durationMs;
      const bombaSips = Number(adv.bombaSips) || Number(adv.baseSips) || 3;

      this.phase = "BOMBA_LIVE";
      const seats = this._calcPerimeterSeats(players.length, 40, 33);
      this.state.bomba = {
        players,
        seats,
        prompt,
        orderMode,
        showNext,
        holderIdx: startIdx,
        nextIdx,
        history: [],
        passes: 0,
        explodeAt,
        durationMs,
        sips: bombaSips,
      };

      this.setTimerBadge("💣 ???");
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("bomb");
        window.PartyAudio.playBuzz();
      }
      this._mountBombaArena();
      this._updateBombaArena(false);

      this.bombaTimer = setTimeout(() => {
        this.bombaTimer = null;
        this._explodeBomba();
      }, durationMs);

      // Constant, steady ticks — NEVER accelerates or changes pitch so ZERO clue of remaining time!
      this.bombaTickTimer = setInterval(() => {
        if (this.phase !== "BOMBA_LIVE" || !this.state.bomba) {
          clearInterval(this.bombaTickTimer);
          this.bombaTickTimer = null;
          return;
        }
        if (window.PartyAudio) window.PartyAudio.playTick(false);
      }, 950);
      this._maybeBotBomba();
    }

    _pickNextBombaIdx(len, curIdx, orderMode) {
      if (len <= 1) return 0;
      if (orderMode === "random") {
        // Strictly uniform 1/(len-1) across all other players (zero seat bias!)
        const others = [];
        for (let i = 0; i < len; i++) {
          if (i !== curIdx) others.push(i);
        }
        return others[Math.floor(Math.random() * others.length)];
      }
      return (curIdx + 1) % len;
    }

    _maybeBotBomba() {
      const bm = this.state.bomba;
      if (this.phase !== "BOMBA_LIVE" || !bm) return;
      const holder = bm.players[bm.holderIdx];
      if (holder && holder.bot) {
        this.scheduleBot(1500 + Math.random() * 2000, () => {
          if (this.phase === "BOMBA_LIVE" && bm.players[bm.holderIdx]?.id === holder.id) {
            this._passBomba();
          }
        });
      }
    }

    _mountBombaArena() {
      const bm = this.state.bomba;
      if (!bm) return;
      const inPop = this.gameId === "drink";
      this.setRoundBadge(inPop ? `Popurrí Borracho ${this.round}/${this.maxRounds} · 💣 La Bomba` : `💣 Cultura Chupística · Bomba ${this.round}/${this.maxRounds}`);

      const titleHtml = bm.prompt.letter
        ? `${escapeHtml(bm.prompt.topic)} <span class="bomba-letter-pill">${escapeHtml(bm.prompt.letter)}</span>`
        : escapeHtml(bm.prompt.text);
      const startSeat = bm.seats[bm.holderIdx] || { x: 50, y: 50 };

      this.stageEl.innerHTML = `
        <div class="felt-shell">
          <div class="felt-header-bar" style="border-color:#f87171;">
            💣 CULTURA CHUPÍSTICA · ${bm.orderMode === "random" ? "🎲 ALEATORIO" : "🔁 EN ORDEN"} · TIEMPO OCULTO · PASES: <span id="bm-pass-count">0</span>
          </div>
          <div class="bomba-ring-arena" id="bomba-ring-arena">
            ${bm.players.map((p, i) => `
              <div class="felt-seat" id="bm-seat-${p.id}" style="left:${bm.seats[i].x}%;top:${bm.seats[i].y}%;--pcol:${p.color};">
                ${this.host.renderCharHtml(p, "sm", "idle")}
                <div class="felt-nameplate">
                  <span>${escapeHtml(p.name)}</span>
                  <span class="felt-sip-pill">🍺 ${p.sips || 0}</span>
                </div>
                <div class="felt-status-bubble" id="bm-st-${p.id}" style="display:none;"></div>
              </div>
            `).join("")}
            <div class="bomba-flying-token" id="bomba-flying-token" style="left:${startSeat.x}%;top:${startSeat.y}%;">
              <span class="bf-inner">💣</span>
            </div>
            <div class="felt-center" style="max-width:52%;">
              <div class="felt-center-banner" style="font-size:1.3rem;border-color:#fde047;background:rgba(69,10,10,0.9);padding:0.55rem 1.15rem;">
                ${titleHtml}
              </div>
              <div class="small-muted" style="color:#fef3c7;font-weight:800;" id="bm-holder-banner">¡La tiene ...!</div>
            </div>
          </div>
          <div class="felt-footer-bar" style="justify-content:center;">
            <div class="felt-footer-actions" style="justify-content:center;">
              <button class="tv-btn primary focusable" id="btn-bomba-pass" data-autofocus="true">✅ Válida → Pasar Bomba (OK)</button>
              <button class="tv-btn secondary sm focusable" id="btn-bomba-undo" disabled>↩️ Volver (↑)</button>
              <button class="tv-btn ghost sm focusable" id="btn-bomba-toggle-next">${bm.showNext ? "🙈 Ocultar sig." : "👁️ Ver sig."}</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById("btn-bomba-pass").onclick = () => this._passBomba();
      document.getElementById("btn-bomba-undo").onclick = () => this._undoBomba();
      document.getElementById("btn-bomba-toggle-next").onclick = () => {
        bm.showNext = !bm.showNext;
        this.state.bombaShowNext = bm.showNext;
        const tb = document.getElementById("btn-bomba-toggle-next");
        if (tb) tb.textContent = bm.showNext ? "🙈 Ocultar sig." : "👁️ Ver sig.";
        this._updateBombaArena(false);
      };
      window.PartyDPad.setScope("#screen-game", true);
    }

    _updateBombaArena(animatePass = false) {
      const bm = this.state.bomba;
      if (!bm) return;
      if (!document.getElementById("bomba-ring-arena")) this._mountBombaArena();
      const holder = bm.players[bm.holderIdx];
      const nextP = bm.players[bm.nextIdx];
      const hPos = bm.seats[bm.holderIdx] || { x: 50, y: 50 };

      // Smoothly glide the single bomb token to the new holder's seat!
      const token = document.getElementById("bomba-flying-token");
      if (token) {
        const bx = hPos.x + (50 - hPos.x) * 0.24;
        const by = hPos.y + (50 - hPos.y) * 0.24;
        token.style.left = `${bx}%`;
        token.style.top = `${by}%`;
        if (animatePass) {
          token.classList.add("passing");
          setTimeout(() => token && token.classList.remove("passing"), 340);
        }
      }

      bm.players.forEach((p, i) => {
        const seat = document.getElementById(`bm-seat-${p.id}`);
        if (seat) {
          seat.classList.toggle("active", i === bm.holderIdx);
        }
        const stEl = document.getElementById(`bm-st-${p.id}`);
        if (stEl) {
          if (i === bm.holderIdx) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble bad";
            stEl.textContent = "💣 ¡LA TIENE!";
          } else if (bm.showNext && i === bm.nextIdx && bm.players.length > 1) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble warn";
            stEl.textContent = "⏭️ SIGUIENTE";
          } else {
            stEl.style.display = "none";
          }
        }
      });

      const cnt = document.getElementById("bm-pass-count");
      if (cnt) cnt.textContent = String(bm.passes);
      const hb = document.getElementById("bm-holder-banner");
      if (hb) hb.textContent = `💣 Tiene la bomba: ${holder ? holder.name : "..."}${bm.showNext && nextP && bm.players.length > 1 ? ` · ⏭️ Siguiente: ${nextP.name}` : ""}`;
      const undoBtn = document.getElementById("btn-bomba-undo");
      if (undoBtn) undoBtn.disabled = bm.history.length === 0;
      this.broadcastAllMobileStates();
    }

    _passBomba() {
      const bm = this.state.bomba;
      if (this.phase !== "BOMBA_LIVE" || !bm) return;
      bm.history.push(bm.holderIdx);
      if (bm.history.length > 30) bm.history.shift();
      bm.holderIdx = bm.nextIdx;
      bm.nextIdx = this._pickNextBombaIdx(bm.players.length, bm.holderIdx, bm.orderMode);
      bm.passes++;
      if (window.PartyAudio) window.PartyAudio.playPop();
      this._updateBombaArena(true);
      this._maybeBotBomba();
    }

    _undoBomba() {
      const bm = this.state.bomba;
      if (this.phase !== "BOMBA_LIVE" || !bm || bm.history.length === 0) return;
      const prevIdx = bm.history.pop();
      bm.nextIdx = bm.holderIdx;
      bm.holderIdx = prevIdx;
      bm.passes = Math.max(0, bm.passes - 1);
      if (window.PartyAudio) window.PartyAudio.playWrong();
      this._updateBombaArena(true);
      this._maybeBotBomba();
    }

    _onBombaAction(player, msg) {
      const bm = this.state.bomba;
      if (this.phase !== "BOMBA_LIVE" || !bm) return;
      const holder = bm.players[bm.holderIdx];
      if (msg.action === "bomba_pass" && ((holder && holder.id === player.id) || player.id === this.host.adminId)) {
        this._passBomba();
      } else if (msg.action === "bomba_undo" && player.id === this.host.adminId) {
        this._undoBomba();
      }
    }

    _explodeBomba() {
      if (this.phase !== "BOMBA_LIVE") return;
      this.clearTimers();
      this.setTimerBadge(null);
      this.phase = "BOMBA_BOOM";
      const bm = this.state.bomba;
      const inPop = this.gameId === "drink";
      const victim = bm.players[bm.holderIdx];
      const bSips = bm.sips || 3;
      if (victim) victim.sips = (victim.sips || 0) + bSips;

      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("lobby");
        window.PartyAudio.playTimeUp();
        window.PartyAudio.playDrink();
      }
      if (window.PartyFX) window.PartyFX.burst(70, 0.5, 0.4, ["#ef4444", "#f97316", "#fde047", "#ffffff"]);

      const hasMore = this.round < this.maxRounds;
      this.stageEl.innerHTML = `
        <div class="game-card center-stage">
          <div class="bomba-exploded">💥💣💥</div>
          <div class="result-headline bad" style="font-size:1.75rem;">
            ¡BOOOOM! Le explotó a ${victim ? `${victim.avatar} ${escapeHtml(victim.name)}` : "..."} — ¡BEBE ${bSips} TRAGOS 🍺!
          </div>
          <p class="stage-sub">Categoría: «${escapeHtml(bm.prompt.text)}» · Aguantasteis ${bm.passes} pases</p>
          ${victim ? `<div style="margin:0.35rem 0;">${this.host.renderCharHtml(victim, "lg", "fail")}</div>` : ""}
          ${this._renderPreviaSipStrip()}
          <div class="stage-actions">
            <button class="tv-btn primary lg focusable" id="btn-bomba-next" data-autofocus="true">
              ${inPop ? "Siguiente ronda Popurrí 🍻 ▶" : (hasMore ? "💣 Siguiente Bomba ▶" : "🏆 Resumen de la Previa")}
            </button>
          </div>
        </div>
      `;
      document.getElementById("btn-bomba-next").onclick = () => {
        if (inPop) { this.state.drinkSubMode = null; this.nextDrinkRound(); }
        else this.startBombaRound();
      };
      this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 7J. LA PIRÁMIDE (MODO NORMAL 4–5 NIVELES + TORRE 4 PISOS EN POPURRÍ + RETO ×2) ====================
    startPiramideGame(levels = 4, isTower = false) {
      this.clearTimers();
      this.setTimerBadge(null);
      const deckApi = window.SpanishDeck;
      const players = this.host.getActivePlayers();
      if (players.length < 2 || !deckApi) {
        if (this.gameId === "drink") { this.state.drinkSubMode = null; return this.nextDrinkRound(); }
        return this.showPodium(true);
      }

      const adv = this.state.adv || {};
      const effLevels = isTower ? Math.max(3, Math.min(5, Number(adv.towerFloors) || 4)) : levels;
      const cardsPerPlayer = isTower ? (Number(adv.towerHandCards) || 3) : (Number(adv.pirHandCards) || 2);
      const sipMult = isTower ? 1 : (Number(adv.pirSipMult) || 1);
      const challengeMult = isTower ? 2 : (Number(adv.pirChallengeMult) || 2);
      const numBoardCards = isTower ? effLevels : (effLevels * (effLevels + 1)) / 2;
      // Ensure enough cards even with large rooms
      let deck = deckApi.createDeck();
      while (deck.length < players.length * cardsPerPlayer + numBoardCards + 10) {
        deck = deck.concat(deckApi.createDeck());
      }

      // Deal secret hands to each player
      const hands = {};
      players.forEach((p) => {
        hands[p.id] = [];
        for (let k = 0; k < cardsPerPlayer; k++) {
          hands[p.id].push(deck.shift());
        }
      });

      // Build Pyramid slots (level 1 base -> level N peak) OR Popurrí 4-floor Tower (1 card/floor)
      const slots = [];
      if (isTower) {
        // Anti-boring guarantee: at least 2 distinct players hold numbers matching cards in the 4-floor central tower!
        const towerCards = [];
        const pickedPlayers = shuffle(players).slice(0, Math.min(players.length, 3));
        const usedVals = new Set();
        for (const gp of pickedPlayers) {
          if (towerCards.length >= 4) break;
          const gpVals = shuffle((hands[gp.id] || []).map((c) => c.value));
          let foundIdx = -1;
          for (const v of gpVals) {
            if (usedVals.has(v)) continue;
            foundIdx = deck.findIndex((c) => c.value === v);
            if (foundIdx !== -1) break;
          }
          if (foundIdx === -1) {
            foundIdx = deck.findIndex((c) => (hands[gp.id] || []).some((h) => h.value === c.value));
          }
          if (foundIdx !== -1) {
            const c = deck.splice(foundIdx, 1)[0];
            usedVals.add(c.value);
            towerCards.push(c);
          }
        }
        while (towerCards.length < effLevels && deck.length > 0) {
          towerCards.push(deck.shift());
        }
        const finalTower = shuffle(towerCards);
        for (let lvl = 1; lvl <= effLevels; lvl++) {
          slots.push({ level: lvl, pos: 0, card: finalTower[lvl - 1], flipped: false });
        }
      } else {
        for (let lvl = 1; lvl <= effLevels; lvl++) {
          const countInRow = effLevels - lvl + 1;
          for (let pos = 0; pos < countInRow; pos++) {
            slots.push({ level: lvl, pos, card: deck.shift(), flipped: false });
          }
        }
      }

      const seats = this._calcPerimeterSeats(players.length, 43, 40);
      this.state.piramide = {
        levels: effLevels,
        sipMult,
        challengeMult,
        isTower: Boolean(isTower),
        players,
        seats,
        deck,
        hands,
        slots,
        curIdx: -1,
        acted: {},
        pendingClaims: [],
        activeClaim: null,
        log: isTower
          ? "Cada jugador tiene 3 cartas boca abajo · Torre central de 4 pisos (1→4 🍺)."
          : `Cada jugador tiene 2 cartas boca abajo · Pirámide de ${levels} niveles (1→${levels} 🍺).`,
      };

      this._mountPiramideFelt();
      this._flipNextPiramideCard();
    }

    _mountPiramideFelt() {
      const pr = this.state.piramide;
      const deckApi = window.SpanishDeck;
      this.stageEl.innerHTML = `
        <div class="felt-shell">
          <div class="felt-header-bar" id="pir-hud-top">🔺 LA PIRÁMIDE</div>
          <div class="felt-table-wrap" id="pir-felt">
            ${pr.players.map((p, i) => `
              <div class="felt-seat" id="pir-seat-${p.id}" style="left:${pr.seats[i].x}%;top:${pr.seats[i].y}%;--pcol:${p.color};">
                <div class="felt-nameplate">
                  <span>${p.avatar} ${escapeHtml(p.name)}</span>
                  <span class="felt-sip-pill" id="pir-sips-${p.id}">🍺 ${p.sips || 0}</span>
                </div>
                <div class="felt-hand compact" id="pir-hand-${p.id}">
                  ${(pr.hands[p.id] || []).map(() => deckApi.renderBack({ size: "xs" })).join("")}
                </div>
                <div class="felt-status-bubble" id="pir-st-${p.id}" style="display:none;"></div>
              </div>
            `).join("")}
            <div class="felt-center" id="pir-center-zone" style="max-width:60%;">
              <div id="pir-board-wrap">${this._renderPiramideBoardHtml()}</div>
              <div id="pir-challenge-slot" style="display:none;width:100%;"></div>
            </div>
          </div>
          <div class="felt-footer-bar">
            <div class="felt-footer-log" id="pir-center-log"></div>
            <div class="felt-footer-actions" id="pir-actions-bar"></div>
          </div>
        </div>
      `;
    }

    _flipNextPiramideCard() {
      this.clearTimers();
      const pr = this.state.piramide;
      if (!pr) return;
      pr.curIdx++;
      if (pr.curIdx >= pr.slots.length) {
        if (this.gameId === "drink") {
          this.state.drinkSubMode = null;
          this.nextDrinkRound();
        } else {
          this.showPodium(true);
        }
        return;
      }

      pr.slots[pr.curIdx].flipped = true;
      pr.acted = {};
      pr.pendingClaims = [];
      pr.activeClaim = null;
      this.phase = "PIR_CLAIM";
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("quiz");
        window.PartyAudio.playCardFlip();
      }
      this._renderPiramideClaim();

      // Bots decide whether to send (truth or bluff!) or pass
      const curSlot = pr.slots[pr.curIdx];
      const activePlayers = this.host.getActivePlayers();
      activePlayers.filter((p) => p.bot).forEach((bot) => {
        this.scheduleBot(1100 + Math.random() * 1900, () => {
          if (this.phase !== "PIR_CLAIM" || pr.acted[bot.id]) return;
          const hand = pr.hands[bot.id] || [];
          const hasMatch = hand.some((c) => Number(c.value) === Number(curSlot.card.value));
          const shouldSend = hasMatch ? Math.random() < 0.85 : Math.random() < 0.22;
          if (shouldSend && activePlayers.length > 1) {
            const others = activePlayers.filter((p) => p.id !== bot.id);
            const target = others[Math.floor(Math.random() * others.length)];
            this._onPiramideAction(bot, { action: "pir_send", targetId: target.id });
          } else {
            this._onPiramideAction(bot, { action: "pir_pass" });
          }
        });
      });
    }

    _renderPiramideBoardHtml() {
      const pr = this.state.piramide;
      const deckApi = window.SpanishDeck;
      if (pr.isTower) {
        return `
          <div class="pir-tower">
            ${pr.slots.map((s, idx) => {
              const isCur = idx === pr.curIdx;
              const isPast = s.flipped && !isCur;
              return `
                <div class="pir-tower-floor ${isCur ? "current" : isPast ? "past" : ""}" id="pir-slot-${idx}">
                  <div class="small-muted" style="color:#fde047;font-weight:900;">Piso ${s.level} · ${s.level} 🍺</div>
                  <div id="pir-slot-card-${idx}">${s.flipped ? deckApi.renderCard(s.card, { size: "sm" }) : deckApi.renderBack({ size: "sm", label: `${s.level} 🍺` })}</div>
                </div>
              `;
            }).join("")}
          </div>
        `;
      }
      // Classic Pyramid: render from top (level N, 1 card) down to base (level 1, N cards)
      const rows = [];
      for (let lvl = pr.levels; lvl >= 1; lvl--) {
        const rowSlots = pr.slots
          .map((s, idx) => ({ s, idx }))
          .filter((x) => x.s.level === lvl);
        rows.push(`
          <div class="pir-row">
            <span class="pir-lvl-tag">N${lvl} · ${lvl} 🍺</span>
            ${rowSlots.map(({ s, idx }) => {
              const isCur = idx === pr.curIdx;
              const isPast = s.flipped && !isCur;
              return `
                <div class="pir-slot ${isCur ? "current" : isPast ? "past" : ""}" id="pir-slot-${idx}">
                  <div id="pir-slot-card-${idx}">${s.flipped ? deckApi.renderCard(s.card, { size: "xs" }) : deckApi.renderBack({ size: "xs" })}</div>
                </div>
              `;
            }).join("")}
          </div>
        `);
      }
      return `<div class="pir-pyramid levels-${pr.levels}">${rows.join("")}</div>`;
    }

    _renderPiramideClaim() {
      const pr = this.state.piramide;
      if (!document.getElementById("pir-felt")) this._mountPiramideFelt();
      const deckApi = window.SpanishDeck;
      const curSlot = pr.slots[pr.curIdx];
      const inPop = this.gameId === "drink";
      const players = pr.players || this.host.getActivePlayers();
      const actedCount = players.filter((p) => pr.acted[p.id]).length;

      // Show board, hide challenge card panel so center never overflows onto top/bottom seats
      const boardWrap = document.getElementById("pir-board-wrap");
      const chSlot = document.getElementById("pir-challenge-slot");
      if (boardWrap) boardWrap.style.display = "";
      if (chSlot) { chSlot.style.display = "none"; chSlot.innerHTML = ""; }

      this.setRoundBadge(
        inPop
          ? `Popurrí Borracho ${this.round}/${this.maxRounds} · 🔺 Torre Piso ${curSlot.level}/4`
          : `🔺 La Pirámide · Carta ${pr.curIdx + 1}/${pr.slots.length} (Nivel ${curSlot.level})`
      );

      const hud = document.getElementById("pir-hud-top");
      if (hud) hud.textContent = `🔺 ${pr.isTower ? "TORRE CENTRAL (4 PISOS)" : `LA PIRÁMIDE (${pr.levels} NIVELES)`} · CARTA ACTUAL: ${deckApi.cardLabel(curSlot.card)} (${curSlot.level} 🍺 · RETO ${curSlot.level * 2} 🍺)`;

      // Update pyramid slots in place with smooth 3D flip on the newly revealed card!
      if (boardWrap && !document.getElementById(`pir-slot-${pr.curIdx}`)) {
        boardWrap.innerHTML = this._renderPiramideBoardHtml();
      }
      pr.slots.forEach((s, idx) => {
        const slotEl = document.getElementById(`pir-slot-${idx}`);
        const cardEl = document.getElementById(`pir-slot-card-${idx}`);
        if (slotEl) {
          slotEl.classList.toggle("current", idx === pr.curIdx);
          slotEl.classList.toggle("past", s.flipped && idx !== pr.curIdx);
        }
        if (cardEl && s.flipped && !cardEl.dataset.flipped) {
          cardEl.dataset.flipped = "1";
          cardEl.innerHTML = deckApi.renderCard(s.card, { size: pr.isTower ? "sm" : "xs", className: "card-flip-3d" });
        }
      });

      players.forEach((p) => {
        const sipEl = document.getElementById(`pir-sips-${p.id}`);
        if (sipEl) sipEl.textContent = `🍺 ${p.sips || 0}`;
        const stEl = document.getElementById(`pir-st-${p.id}`);
        if (stEl) {
          const act = pr.acted[p.id];
          if (act === "sent") {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble warn";
            stEl.textContent = `🎯 Mandó ${curSlot.level} 🍺`;
          } else if (act === "pass") {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble";
            stEl.textContent = "Paso";
          } else {
            stEl.style.display = "none";
          }
        }
      });

      const logEl = document.getElementById("pir-center-log");
      if (logEl) {
        logEl.textContent = pr.pendingClaims.length
          ? `${actedCount}/${players.length} decidieron · ${pr.pendingClaims.length} envío(s) listos para retar o aceptar`
          : `Nivel ${curSlot.level} (${curSlot.level} 🍺): manda tragos si tienes un ${curSlot.card.value}... ¡o tírate un farol! (${actedCount}/${players.length})`;
      }

      const actBar = document.getElementById("pir-actions-bar");
      const btnLabel = pr.pendingClaims.length > 0
        ? `⚖️ Resolver ${pr.pendingClaims.length} envío(s) / retos ▶`
        : (pr.curIdx + 1 < pr.slots.length ? "🃏 Destapar siguiente carta ▶" : "🏁 Terminar Pirámide ▶");
      if (actBar) {
        const existingBtn = document.getElementById("btn-pir-advance");
        if (existingBtn) {
          existingBtn.textContent = btnLabel;
        } else {
          actBar.innerHTML = `<button class="tv-btn primary sm focusable" id="btn-pir-advance" data-autofocus="true">${btnLabel}</button>`;
          document.getElementById("btn-pir-advance").onclick = () => {
            if (pr.pendingClaims.length > 0) this._startNextPiramideChallenge();
            else this._flipNextPiramideCard();
          };
          window.PartyDPad.setScope("#screen-game", true);
        }
      }
      this.broadcastAllMobileStates();
    }

    _onPiramideAction(player, msg) {
      const pr = this.state.piramide;
      if (!pr) return;

      if (this.phase === "PIR_CLAIM") {
        const curSlot = pr.slots[pr.curIdx];
        if (!curSlot || pr.acted[player.id]) return;
        if (msg.action === "pir_send") {
          const target = this.host.getPlayerById(msg.targetId);
          if (!target || target.id === player.id) return;
          pr.acted[player.id] = "sent";
          const sentSips = curSlot.level * (pr.sipMult || 1);
          pr.pendingClaims.push({ fromId: player.id, toId: target.id, sips: sentSips });
          if (window.PartyAudio) window.PartyAudio.playPop();
          // Visually fly a glowing drink projectile from sender to target across the green felt!
          const felt = document.getElementById("pir-felt");
          const fromIdx = pr.players.findIndex((p) => p.id === player.id);
          const toIdx = pr.players.findIndex((p) => p.id === target.id);
          if (felt && fromIdx >= 0 && toIdx >= 0) {
            this._flyActor(felt, pr.seats[fromIdx], pr.seats[toIdx], `<div style="font-size:1.9rem;background:rgba(180,83,9,0.92);border:2px solid #fef08a;padding:0.2rem 0.55rem;border-radius:99px;font-weight:900;color:#fff;">🍺 ${curSlot.level}</div>`, 560, "scale(1.2)");
          }
        } else if (msg.action === "pir_pass") {
          pr.acted[player.id] = "pass";
        } else {
          return;
        }
        const players = pr.players || this.host.getActivePlayers();
        if (players.every((p) => pr.acted[p.id])) {
          setTimeout(() => {
            if (this.phase === "PIR_CLAIM") {
              if (pr.pendingClaims.length > 0) this._startNextPiramideChallenge();
              else this._flipNextPiramideCard();
            }
          }, 480);
        } else {
          this._renderPiramideClaim();
        }
        return;
      }

      if (this.phase === "PIR_CHALLENGE" && pr.activeClaim && msg.action === "pir_decide") {
        if (player.id !== pr.activeClaim.toId) return;
        this._resolvePiramideChallenge(msg.decision === "challenge");
        return;
      }

      if (this.phase === "PIR_TRUTH_CHOICE" && pr.truthChoice && msg.action === "pir_truth_choice") {
        if (player.id !== pr.truthChoice.playerId) return;
        this._finishPiramideTruthChoice(msg.choice === "draw");
      }
    }

    _startNextPiramideChallenge() {
      this.clearTimers();
      const pr = this.state.piramide;
      if (!pr || pr.pendingClaims.length === 0) {
        this._flipNextPiramideCard();
        return;
      }
      pr.activeClaim = pr.pendingClaims.shift();
      this.phase = "PIR_CHALLENGE";
      if (window.PartyAudio) {
        window.PartyAudio.setMusicMode("tension");
        window.PartyAudio.playBuzz();
      }
      this._renderPiramideChallenge(null);

      const target = this.host.getPlayerById(pr.activeClaim.toId);
      if (target && target.bot) {
        this.scheduleBot(1500, () => {
          if (this.phase === "PIR_CHALLENGE" && pr.activeClaim && pr.activeClaim.toId === target.id) {
            this._resolvePiramideChallenge(Math.random() < 0.45);
          }
        });
      }
    }

    _resolvePiramideChallenge(challenged) {
      if (this.phase !== "PIR_CHALLENGE") return;
      this.clearTimers();
      this.phase = "PIR_CHALLENGE_RESULT";
      const pr = this.state.piramide;
      const cl = pr.activeClaim;
      const curSlot = pr.slots[pr.curIdx];
      const fromP = this.host.getPlayerById(cl.fromId);
      const toP = this.host.getPlayerById(cl.toId);
      const fromHand = pr.hands[cl.fromId] || [];
      const matchIdx = fromHand.findIndex((c) => Number(c.value) === Number(curSlot.card.value));
      const hadCard = matchIdx !== -1;

      let result;
      if (!challenged) {
        if (toP) toP.sips = (toP.sips || 0) + cl.sips;
        if (window.PartyAudio) window.PartyAudio.playDrink();
        result = {
          challenged: false,
          headline: `🍺 ${toP ? toP.name : "?"} se lo creyó y bebe ${cl.sips} trago${cl.sips > 1 ? "s" : ""}`,
          detail: `${fromP ? fromP.name : "?"} mantiene sus cartas en secreto.`,
          revealedCards: [],
        };
      } else if (hadCard) {
        const dbl = cl.sips * (pr.challengeMult || 2);
        if (toP) toP.sips = (toP.sips || 0) + dbl;
        const shownCard = fromHand[matchIdx];
        if (window.PartyAudio) window.PartyAudio.playCorrect();
        if (window.PartyFX) window.PartyFX.burst(42, 0.5, 0.4);
        result = {
          challenged: true,
          truth: true,
          awaitingChoice: true,
          headline: `✅ ¡ERA VERDAD! ${fromP ? fromP.name : "?"} SÍ tenía el ${shownCard.value} — ¡${toP ? toP.name : "?"} BEBE EL DOBLE (${dbl} 🍺)!`,
          detail: `${fromP ? fromP.name : "?"} decide ahora si robar una carta nueva del mazo o quedarse con esta.`,
          revealedCards: [shownCard],
        };
        this.phase = "PIR_TRUTH_CHOICE";
        pr.truthChoice = {
          playerId: cl.fromId,
          matchIdx,
          shownCard,
          canDraw: pr.deck.length > 0,
          result,
        };
        if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
        this._renderPiramideChallenge(result);
        if (fromP && fromP.bot) {
          this.scheduleBot(1500, () => {
            if (this.phase === "PIR_TRUTH_CHOICE") this._finishPiramideTruthChoice(pr.deck.length > 0 && Math.random() < 0.65);
          });
        }
        return;
      } else {
        const dbl = cl.sips * (pr.challengeMult || 2);
        if (fromP) fromP.sips = (fromP.sips || 0) + dbl;
        if (window.PartyAudio) window.PartyAudio.playWrong();
        if (window.PartyFX) window.PartyFX.flashScreen("rgba(239, 68, 68, 0.36)");
        result = {
          challenged: true,
          truth: false,
          headline: `🚨 ¡FAROL PILLADO! ${fromP ? fromP.name : "?"} mentía — ¡BEBE EL DOBLE (${dbl} 🍺)!`,
          detail: `¡Bien retado por ${toP ? toP.name : "?"}! Las cartas siguen boca abajo en secreto.`,
          revealedCards: [],
        };
      }
      if (window.PartyAudio) window.PartyAudio.setMusicMode("lobby");
      this._renderPiramideChallenge(result);
    }

    _finishPiramideTruthChoice(doDraw) {
      if (this.phase !== "PIR_TRUTH_CHOICE") return;
      this.clearTimers();
      const pr = this.state.piramide;
      const tc = pr && pr.truthChoice;
      if (!tc) return;
      const fromP = this.host.getPlayerById(tc.playerId);
      const fromHand = pr.hands[tc.playerId] || [];
      let drew = false;
      if (doDraw && pr.deck.length > 0 && fromHand[tc.matchIdx]) {
        fromHand[tc.matchIdx] = pr.deck.shift();
        drew = true;
        if (window.PartyAudio) window.PartyAudio.playCardFlip();
      } else {
        if (window.PartyAudio) window.PartyAudio.playSelect();
      }
      const res = {
        ...tc.result,
        awaitingChoice: false,
        drewNewCard: drew,
        detail: drew
          ? `🃏 ${fromP ? fromP.name : "?"} robó una carta nueva boca abajo del mazo.`
          : `✋ ${fromP ? fromP.name : "?"} decidió quedarse con su ${tc.shownCard ? tc.shownCard.name : "carta"}.`,
      };
      this.phase = "PIR_CHALLENGE_RESULT";
      pr.truthChoice = null;
      this._renderPiramideChallenge(res);
    }

    _renderPiramideChallenge(result = null) {
      const pr = this.state.piramide;
      if (!document.getElementById("pir-felt")) this._mountPiramideFelt();
      const cl = pr.activeClaim;
      const curSlot = pr.slots[pr.curIdx];
      const deckApi = window.SpanishDeck;
      const fromP = this.host.getPlayerById(cl.fromId);
      const toP = this.host.getPlayerById(cl.toId);
      const players = pr.players || this.host.getActivePlayers();

      // Highlight sender & target seats directly on the persistent green felt table!
      players.forEach((p) => {
        const seat = document.getElementById(`pir-seat-${p.id}`);
        if (seat) {
          seat.classList.toggle("active", p.id === cl.fromId || p.id === cl.toId);
          seat.classList.toggle("loser", Boolean(result && ((result.challenged && !result.truth && p.id === cl.fromId) || ((!result.challenged || result.truth) && p.id === cl.toId))));
          seat.classList.toggle("winner", Boolean(result && ((result.challenged && result.truth && p.id === cl.fromId) || (result.challenged && !result.truth && p.id === cl.toId))));
        }
        const sipEl = document.getElementById(`pir-sips-${p.id}`);
        if (sipEl) sipEl.textContent = `🍺 ${p.sips || 0}`;
        const stEl = document.getElementById(`pir-st-${p.id}`);
        if (stEl) {
          if (p.id === cl.fromId) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble warn";
            stEl.textContent = result ? (result.challenged && !result.truth ? `🚨 Bebe ${cl.sips * 2} 🍺` : "✅ Verdad") : `🎯 Manda ${cl.sips} 🍺`;
          } else if (p.id === cl.toId) {
            stEl.style.display = "";
            stEl.className = "felt-status-bubble bad";
            stEl.textContent = result ? (result.challenged && !result.truth ? "😎 ¡Pillado!" : `🍺 Bebe ${result.challenged ? cl.sips * 2 : cl.sips} 🍺`) : "🤔 ¿Retas ×2?";
          } else {
            stEl.style.display = "none";
          }
        }
      });

      // If sender chose to draw a new card after proving truth, visually fly a fresh card back from center to sender's seat!
      const felt = document.getElementById("pir-felt");
      if (result && result.drewNewCard && felt) {
        const fromIdx = players.findIndex((p) => p.id === cl.fromId);
        if (fromIdx >= 0) {
          this._flyActor(felt, { x: 50, y: 48 }, pr.seats[fromIdx], deckApi.renderBack({ size: "xs" }), 520, "rotate(10deg)");
        }
      }

      // Swap center board cleanly with the compact challenge / card-reveal panel so it NEVER overlaps top or bottom players!
      const boardWrap = document.getElementById("pir-board-wrap");
      const chSlot = document.getElementById("pir-challenge-slot");
      if (boardWrap) boardWrap.style.display = "none";
      if (chSlot) {
        chSlot.style.display = "";
        const revealedHtml = result && result.revealedCards && result.revealedCards.length
          ? `<div class="pir-hand-reveal" style="margin:0.25rem 0 0;">${result.revealedCards.map((c) => deckApi.renderCard(c, { size: "sm", className: "card-flip-3d" })).join("")}</div>`
          : `<div class="pir-hand-reveal" style="margin:0.2rem 0 0;">${deckApi.renderCard(curSlot.card, { size: "sm" })}</div>`;
        chSlot.innerHTML = `
          <div class="pir-challenge-overlay-box">
            ${result
              ? `
                <div style="font-size:1.08rem;font-weight:900;color:${result.challenged && !result.truth ? "#fca5a5" : "#fde047"};">${escapeHtml(result.headline)}</div>
                <div class="small-muted" style="color:#e2e8f0;">${escapeHtml(result.detail)}</div>
                ${revealedHtml}
              `
              : `
                <div style="font-size:1.08rem;font-weight:900;color:#fde047;">🎯 ${fromP ? escapeHtml(fromP.name) : "?"} dice tener un ${curSlot.card.value} y manda ${cl.sips} 🍺 a ${toP ? escapeHtml(toP.name) : "?"}</div>
                <div class="small-muted" style="color:#fecaca;">¿Se lo cree (${cl.sips} 🍺) o le reta jugándose el DOBLE (${cl.sips * (pr.challengeMult || 2)} 🍺)?</div>
                ${revealedHtml}
              `}
          </div>
        `;
      }

      const logEl = document.getElementById("pir-center-log");
      if (logEl) {
        logEl.textContent = result
          ? result.headline
          : `⚖️ Reto en curso: ${toP ? toP.name : "?"} decide en su móvil si se lo cree o reta ×${pr.challengeMult || 2}`;
      }

      const actBar = document.getElementById("pir-actions-bar");
      if (actBar) {
        if (result && result.awaitingChoice) {
          actBar.innerHTML = `
            <button class="tv-btn primary focusable" id="btn-pir-tc-draw" data-autofocus="true">🃏 Robar nueva del mazo</button>
            <button class="tv-btn secondary focusable" id="btn-pir-tc-keep">✋ Quedarse con la carta</button>
          `;
          document.getElementById("btn-pir-tc-draw").onclick = () => this._finishPiramideTruthChoice(true);
          document.getElementById("btn-pir-tc-keep").onclick = () => this._finishPiramideTruthChoice(false);
        } else {
          actBar.innerHTML = result
            ? `<button class="tv-btn primary focusable" id="btn-pir-ch-next" data-autofocus="true">
                ${pr.pendingClaims.length > 0 ? `⚖️ Siguiente envío (${pr.pendingClaims.length} pendiente/s) ▶` : (pr.curIdx + 1 < pr.slots.length ? "🃏 Siguiente carta de la Pirámide ▶" : "🏁 Terminar Pirámide ▶")}
              </button>`
            : `<button class="tv-btn secondary sm focusable" id="btn-pir-auto-believe" data-autofocus="true">🍺 Creer y beber ${cl.sips} (TV)</button>`;

          if (result) {
            document.getElementById("btn-pir-ch-next").onclick = () => {
              players.forEach((p) => {
                const seat = document.getElementById(`pir-seat-${p.id}`);
                if (seat) seat.classList.remove("active", "loser", "winner");
              });
              if (pr.pendingClaims.length > 0) this._startNextPiramideChallenge();
              else this._flipNextPiramideCard();
            };
          } else {
            document.getElementById("btn-pir-auto-believe").onclick = () => this._resolvePiramideChallenge(false);
          }
        }
      }
      this.broadcastAllMobileStates();
      window.PartyDPad.setScope("#screen-game", true);
    }

    // ==================== 7. POPURRÍ BORRACHO (MIX TOTAL DE PREVIA — SIN PUNTOS) ====================
    nextDrinkRound() {
      this.clearTimers();
      this.round++;
      if (this.round > this.maxRounds) return this.showPodium(true);
      this.state.drinkSubMode = null;

      // Balanced bag mixing ALL Previa games (including Mente Vacuna Previa!); gently boost games with fresh custom inside jokes today!
      if (!this.state.drinkQueue || this.state.drinkQueue.length === 0) {
        const bag = shuffle(["card", "cow", "prefieres", "duelos", "fivesec", "bomba", "piramide", "horses", "highlow", "quinito", "bicho"]);
        const boostMap = [
          ["drink", "card"],
          ["prefieres", "prefieres"],
          ["duelos", "duelos"],
          ["five_sec", "fivesec"],
          ["bomba", "bomba"],
        ];
        boostMap.forEach(([storeKey, subKey]) => {
          if (window.PartyContent && window.PartyContent.hasFreshCustom(storeKey)) {
            const idx = bag.indexOf(subKey);
            if (idx > 2) {
              bag.splice(idx, 1);
              bag.splice(Math.floor(Math.random() * 2), 0, subKey);
            }
          }
        });
        if (bag.length > 1 && bag[0] === this.state.drinkLastSub) bag.push(bag.shift());
        this.state.drinkQueue = bag;
      }
      const subPick = this.state.drinkQueue.shift();
      this.state.drinkLastSub = subPick;

      const DRINK_SPLASH = {
        piramide:  { ico: "🔺", name: "La Pirámide (Torre 4 Pisos)", desc: "3 cartas boca abajo y torre de 1 a 4 tragos. ¡Manda tragos o tírate un farol!" },
        cow:       { ico: "🐄", name: "Mente Vacuna (Previa)",        desc: "Coincide con la mayoría para mandar 3 tragos en secreto · Vaca Rosa solitaria = bebes 3." },
        prefieres: { ico: "🔵🔴", name: "¿Qué Prefieres?",             desc: "Elige Azul o Rojo en secreto en tu móvil. ¡La opción con menos votos bebe!" },
        duelos:    { ico: "⚔️", name: "Duelo Cara a Cara",             desc: "2 duelistas frente a frente: si coinciden bebe la sala; si fallan beben ellos." },
        fivesec:   { ico: "⏱️", name: "5 Segundos",                    desc: "Di 3 cosas en 5,5 segundos — luego el salón vota si cuela o no cuela." },
        bomba:     { ico: "💣", name: "Cultura Chupística / La Bomba", desc: "Di algo de la categoría y pasa la bomba rápido. ¡A quien le explote bebe!" },
        horses:    { ico: "🐎", name: "Carrera de Caballos",           desc: "Elige tu caballo de la baraja española y apuesta de 1 a 5 tragos." },
        highlow:   { ico: "🃏", name: "Mayor o Menor",                 desc: "Adivina si la siguiente carta es mayor o menor. ¡El bote de tragos sube cada turno!" },
        quinito:   { ico: "🎲", name: "Quinito: Mayor o Menor",        desc: "Cubilete secreto con 2 dados: supera la jugada anterior o tírate un farol." },
        bicho:     { ico: "🪲", name: "El Bicho",                      desc: "Carta española boca abajo: la más alta reparte, la más baja bebe (As vence al Rey)." },
        card:      { ico: "🍻", name: "Carta de Previa",               desc: "Yo Nunca, Verdad o Trago, Reto o Reflejos — ¡atentos a la pantalla!" },
      };
      const sp = DRINK_SPLASH[subPick] || DRINK_SPLASH.card;

      const launchDrinkSub = () => {
        if (subPick === "piramide") {
          this.state.drinkSubMode = "drink_piramide";
          this.startPiramideGame(4, true);
          return;
        }
        if (subPick === "cow") {
          this.state.drinkSubMode = "mente_vacuna";
          this.state.drinkCowMode = true;
          this.nextCowRound();
          return;
        }
        if (subPick === "prefieres") {
          this.state.drinkSubMode = "drink_prefieres";
          this.startPrefieresRound();
          return;
        }
        if (subPick === "duelos") {
          this.state.drinkSubMode = "drink_duelos";
          this.startDueloRound();
          return;
        }
        if (subPick === "fivesec") {
          this.state.drinkSubMode = "drink_fivesec";
          this.startFiveSecRound();
          return;
        }
        if (subPick === "bomba") {
          this.state.drinkSubMode = "drink_bomba";
          this.state.bombaOrder = Math.random() < 0.5 ? "order" : "random";
          this.state.bombaShowNext = true;
          this.startBombaRound();
          return;
        }
        if (subPick === "horses") {
          this.state.drinkSubMode = "drink_horses";
          this.startHorseRaceGame(1, true);
          return;
        }
        if (subPick === "highlow") {
          this.state.drinkSubMode = "drink_highlow";
          this.startHighLowRound();
          return;
        }
        if (subPick === "quinito") {
          this.state.drinkSubMode = "drink_quinito";
          this.startQuinitoRound();
          return;
        }
        if (subPick === "bicho") {
          this.state.drinkSubMode = "drink_bicho";
          this.startBichoRound();
          return;
        }
        this._launchDrinkCardRound();
      };

      this.setRoundBadge(`Popurrí Borracho · Ronda ${this.round} / ${this.maxRounds}`);
      this._showGameIntroSplash({
        badge: `🍻 POPURRÍ BORRACHO · RONDA ${this.round} DE ${this.maxRounds}`,
        icon: sp.ico,
        title: sp.name,
        desc: sp.desc,
        sec: 5,
        onGo: launchDrinkSub,
      });
    }

    _launchDrinkCardRound() {

      if (!this.state.deck || this.state.deck.length === 0) {
        this.state.deck = window.PartyContent.getPool("drink", [1, 2, 3]);
      }
      const card = this.state.deck.shift();
      window.PartyContent.markSeen("drink", card);
      this.state.card = card;
      this.state.drankIds = new Set();
      this.state.ynChoices = {};
      this.state.votes = {};
      this.state.pressOrder = [];
      const players = this.host.getActivePlayers();
      const target = players[Math.floor(Math.random() * players.length)];
      this.state.targetId = target ? target.id : null;
      this.setRoundBadge(`Popurrí Borracho · Ronda ${this.round} / ${this.maxRounds}`);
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

      if (card.kind === "yo_nunca") {
        this.phase = "DRINK_YO_NUNCA";
        this.setTimerBadge(null);
        this._renderYoNuncaStage();
        this.broadcastAllMobileStates();
        players.filter((p) => p.bot).forEach((bot) => {
          this.scheduleBot(1200 + Math.random() * 2500, () => {
            if (this.phase === "DRINK_YO_NUNCA") {
              this._onDrinkAction(bot, { action: "yo_nunca", choice: Math.random() < 0.45 ? "yes" : "no" });
            }
          });
        });
        return;
      }

      this.phase = "DRINK_CARD";
      this.setTimerBadge(null);
      const kindLabels = { verdad_o_trago: `🔥 VERDAD O TRAGO · ${target ? target.avatar + " " + target.name : ""}`, reto: "👑 REGLA / RETO" };
      this.stageEl.innerHTML = `
        <div class="game-card center-stage drink-card">
          <div class="pill-badge">${escapeHtml(kindLabels[card.kind] || "🍻 PREVIA")}</div>
          <h2 class="game-question">${escapeHtml(card.text)}</h2>
          <div id="drink-log" class="vote-progress-pill">🍺 Tragos en esta carta: ${card.sips || 1}</div>
          <div class="stage-actions"><button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente ronda 🍻 ▶</button></div>
        </div>
      `;
      this.broadcastAllMobileStates();
      document.getElementById("btn-drink-next").onclick = () => this.nextDrinkRound();
      window.PartyDPad.setScope("#screen-game", true);
    }

    _renderYoNuncaStage() {
      const card = this.state.card || {};
      const sips = card.sips || 1;
      const players = this.host.getActivePlayers();
      const choices = this.state.ynChoices || {};
      const yesList = players.filter((p) => choices[p.id] === "yes");
      const noList = players.filter((p) => choices[p.id] === "no");
      const answered = yesList.length + noList.length;
      const stageKey = `yn-${this.round}-${card.text || ""}`;
      const existing = this.stageEl.querySelector(`[data-stage-key="${CSS.escape ? CSS.escape(stageKey) : stageKey.replace(/"/g, "")}"]`);

      if (!existing) {
        this.stageEl.innerHTML = `
          <div class="game-card center-stage drink-card" data-stage-key="${escapeHtml(stageKey)}" style="max-width:68rem;width:100%;">
            <div class="pill-badge">🙋 YO NUNCA... (${sips} TRAGO${sips > 1 ? "S" : ""})</div>
            <h2 class="game-question" style="margin:0.15rem 0 0.3rem;">${escapeHtml(card.text || "")}</h2>
            <div class="yn-two-cols">
              <div class="yn-col yes">
                <div class="yn-col-head"><span>🍻 YO SÍ (Beben ${sips} 🍺)</span><span id="yn-yes-count">0</span></div>
                <div class="yn-chip-list" id="yn-yes-list"><span class="small-muted">Nadie ha confesado aún...</span></div>
              </div>
              <div class="yn-col no">
                <div class="yn-col-head"><span>😇 YO NO (Se libran)</span><span id="yn-no-count">0</span></div>
                <div class="yn-chip-list" id="yn-no-list"><span class="small-muted">Esperando respuestas...</span></div>
              </div>
            </div>
            <div class="vote-progress-pill" id="yn-progress">${answered} / ${players.length} han respondido</div>
            <div id="yn-sip-wrap">${this._renderPreviaSipStrip()}</div>
            <div class="stage-actions">
              <button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente ronda 🍻 ▶</button>
            </div>
          </div>
        `;
        document.getElementById("btn-drink-next").onclick = () => this.nextDrinkRound();
        window.PartyDPad.setScope("#screen-game", true);
      }

      const yc = document.getElementById("yn-yes-count");
      const nc = document.getElementById("yn-no-count");
      const prog = document.getElementById("yn-progress");
      const sw = document.getElementById("yn-sip-wrap");
      if (yc) yc.textContent = String(yesList.length);
      if (nc) nc.textContent = String(noList.length);
      if (prog) prog.textContent = `${answered} / ${players.length} han respondido`;
      if (sw) sw.innerHTML = this._renderPreviaSipStrip();
      this._patchChipList("yn-yes-list", yesList, "Nadie ha confesado aún...");
      this._patchChipList("yn-no-list", noList, "Esperando respuestas...");
    }

    _onDrinkAction(player, msg) {
      const card = this.state.card;
      const humans = this.getHumanPlayers();
      if (this.phase === "DRINK_YO_NUNCA" && msg.action === "yo_nunca") {
        const choice = msg.choice === "yes" ? "yes" : "no";
        const prev = this.state.ynChoices[player.id];
        if (prev === choice) return;
        const sips = card.sips || 1;
        if (choice === "yes" && prev !== "yes") player.sips = (player.sips || 0) + sips;
        else if (choice === "no" && prev === "yes") player.sips = Math.max(0, (player.sips || 0) - sips);
        this.state.ynChoices[player.id] = choice;
        if (window.PartyAudio) {
          if (choice === "yes") window.PartyAudio.playDrink();
          else window.PartyAudio.playVote();
        }
        this._renderYoNuncaStage();
        this.syncPlayer(player);
        return;
      }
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
        const sips = 1;
        this.state.drankIds.add(player.id);
        player.sips = (player.sips || 0) + sips;
        if (window.PartyAudio) window.PartyAudio.playDrink();
        this.syncPlayer(player);
        const log = document.getElementById("drink-log");
        if (log) log.textContent = `🍺 ${player.avatar} ${player.name} suma ${sips} trago! (Acumulado: ${player.sips} 🍺)`;
      } else if (this.phase === "DRINK_CARD" && msg.action === "option" && player.id === this.state.targetId) {
        const log = document.getElementById("drink-log");
        if (Number(msg.index) === 0) {
          if (log) log.textContent = `✅ ¡${player.name} ha confesado la verdad!`;
        } else {
          player.sips = (player.sips || 0) + (card.sips || 2);
          if (log) log.textContent = `🍻 ¡${player.name} bebe ${card.sips || 2} tragos! (Total: ${player.sips} 🍺)`;
        }
        this.syncPlayer(player);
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
          const sips = card.sips || 2;
          this.startDrinkAssignPhase({
            selfDrinks: {},
            toAssign: { [first.id]: sips },
            title: `⚡ ¡${first.name} fue el más rápido y reparte ${sips} tragos!`,
            subtitle: "Reparto secreto desde el móvil.",
            nextLabel: "Siguiente ronda 🍻 ▶",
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
          <div class="stage-actions"><button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente ronda ▶</button></div>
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
          <div class="stage-actions"><button class="tv-btn primary focusable" id="btn-drink-next" data-autofocus="true">Siguiente ronda ▶</button></div>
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
      const isDrinkPop = this.gameId === "drink";
      const isDrinkCow = Boolean(this.state.drinkCowMode);
      if (!isPop && !isDrinkPop) this.round++;
      if (isDrinkCow && !isDrinkPop && this.round > this.maxRounds) return this.showPodium(true);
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
          : isDrinkPop
            ? `Popurrí Borracho ${this.round}/${this.maxRounds} · 🐄 Mente Vacuna`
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
        const cowWin = Number(this.state.adv?.cowWinSips) || 3;
        const cowPink = Number(this.state.adv?.cowPinkSips) || 3;
        if (isDrinkCow) {
          clusters[0].items.forEach(({ player }) => this.state.cowDrinkMajorityIds.add(player.id));
          headline = `🐮 ¡MAYORÍA! "${clusters[0].label}" — Reparten ${cowWin} 🍺 cada uno (${clusters[0].items.length} ganadores)`;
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
                const cowWinLbl = Number(this.state.adv?.cowWinSips) || 3;
                const cowPinkLbl = Number(this.state.adv?.cowPinkSips) || 3;
                const effDelta = isDrinkCow
                  ? (isMajNow ? `🎯 Manda ${cowWinLbl} 🍺` : card.isPinkCow ? `🩷 Bebe ${cowPinkLbl} 🍺` : "0 🍺")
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
        const isDrinkPop = this.gameId === "drink";
        if (isDrinkCow) {
          const cowWin = Number(this.state.adv?.cowWinSips) || 3;
          const cowPink = Number(this.state.adv?.cowPinkSips) || 3;
          const toAssign = {};
          const selfDrinks = {};
          (this.state.cowDrinkMajorityIds || new Set()).forEach((pid) => {
            toAssign[pid] = cowWin;
          });
          if (this.state.cowDrinkPinkId) {
            selfDrinks[this.state.cowDrinkPinkId] = { amount: cowPink, reason: "🩷 Vaca Rosa (se quedó solo)" };
          }
          const finishCowDrink = () => {
            if (isDrinkPop) {
              this.state.drinkCowMode = false;
              this.state.drinkSubMode = null;
              this.nextDrinkRound();
            } else if (this.round < this.maxRounds) {
              this.nextCowRound();
            } else {
              this.showPodium(true);
            }
          };
          if (Object.keys(toAssign).length === 0 && Object.keys(selfDrinks).length === 0) {
            finishCowDrink();
            return;
          }
          this.startDrinkAssignPhase({
            selfDrinks,
            toAssign,
            title: "🐄 Mente Vacuna — Reparto secreto de tragos",
            subtitle: `Los ganadores de la mayoría mandan ${cowWin} tragos en secreto · Vaca Rosa bebe ${cowPink}.`,
            nextLabel: isDrinkPop ? "Siguiente juego Popurrí 🍻 ▶" : (this.round < this.maxRounds ? "Siguiente pregunta 🐄 ▶" : "🏆 Ver Podio de la Previa"),
            onComplete: finishCowDrink,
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
                <div class="podium-name">${escapeHtml(p.name)}${isDrink ? "" : ` <span class="win-pill">🏆 ${p.wins || 0}</span>`}</div>
                <div class="podium-score">${isDrink ? `🍺 ${p.sips || 0} tragos` : `${p.score} pts`}</div>
              </div>
            `).join("")}
          </div>
          <p class="small-muted" style="margin:0.25rem 0 0;">${isDrink ? "🍺 Resumen de tragos de esta previa · ¡Hidrataos bien!" : "Los puntos se reinician al empezar otra partida · Tus victorias 🏆 se conservan."}</p>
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
