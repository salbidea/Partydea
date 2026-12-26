/**
 * ¡PARTYDEA! Authentic 40-Card Spanish Deck (Baraja Española Real)
 * Pure crisp SVG artwork — ZERO emojis.
 * Includes authentic "la pinta" frame breaks:
 *  - Oros (0 breaks), Copas (1 break), Espadas (2 breaks), Bastos (3 breaks)
 * Values: 1 (As), 2, 3, 4, 5, 6, 7, 10 (Sota), 11 (Caballo), 12 (Rey)
 */
(function () {
  const SUITS = [
    { id: "oros",    name: "Oros",    color: "#d97706", dark: "#92400e", tint: "#fef3c7", breaks: 0 },
    { id: "copas",   name: "Copas",   color: "#dc2626", dark: "#7f1d1d", tint: "#fee2e2", breaks: 1 },
    { id: "espadas", name: "Espadas", color: "#1d4ed8", dark: "#1e3a8a", tint: "#dbeafe", breaks: 2 },
    { id: "bastos",  name: "Bastos",  color: "#15803d", dark: "#14532d", tint: "#dcfce7", breaks: 3 },
  ];

  const VALUES = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];

  const VALUE_NAMES = {
    1: "As",
    2: "Dos",
    3: "Tres",
    4: "Cuatro",
    5: "Cinco",
    6: "Seis",
    7: "Siete",
    10: "Sota",
    11: "Caballo",
    12: "Rey",
  };

  function getSuitMeta(suitId) {
    return SUITS.find((s) => s.id === suitId) || SUITS[0];
  }

  /** Crisp SVG suit emblem centered inside a 0..40 x 0..40 viewBox */
  function suitGlyphInner(suitId) {
    if (suitId === "oros") {
      return `
        <circle cx="20" cy="20" r="16" fill="#facc15" stroke="#92400e" stroke-width="2.2"/>
        <circle cx="20" cy="20" r="11.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.4"/>
        <polygon points="20,9 22.8,16 30,16 24.2,20.5 26.3,28 20,23.5 13.7,28 15.8,20.5 10,16 17.2,16" fill="#fef08a" stroke="#92400e" stroke-width="0.9"/>
        <circle cx="20" cy="20" r="3.2" fill="#b45309"/>
      `;
    }
    if (suitId === "copas") {
      return `
        <path d="M10,8 H30 C30,18 25,22 22,23 V29 H28 V33 H12 V29 H18 V23 C15,22 10,18 10,8 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" stroke-linejoin="round"/>
        <path d="M13,10 H27 C27,16 23.5,19 20,19 C16.5,19 13,16 13,10 Z" fill="#facc15"/>
        <rect x="14" y="29" width="12" height="3.5" rx="1" fill="#f59e0b" stroke="#7f1d1d" stroke-width="1"/>
        <circle cx="20" cy="25.5" r="2.2" fill="#fde047" stroke="#7f1d1d" stroke-width="1"/>
      `;
    }
    if (suitId === "espadas") {
      return `
        <path d="M20,3 L24.2,11 L22.8,27 H17.2 L15.8,11 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>
        <line x1="20" y1="5" x2="20" y2="26" stroke="#3b82f6" stroke-width="1.4"/>
        <path d="M10,26.5 C14,24.5 26,24.5 30,26.5 C28,29.5 12,29.5 10,26.5 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.6"/>
        <rect x="18" y="28.5" width="4" height="6.5" rx="1" fill="#1d4ed8" stroke="#1e293b" stroke-width="1.4"/>
        <circle cx="20" cy="36.2" r="2.6" fill="#facc15" stroke="#78350f" stroke-width="1.3"/>
      `;
    }
    // bastos
    return `
      <path d="M17.5,5 C19,3.5 21.5,3.5 22.8,5 L25.5,33 C25.5,35.5 23,37 20,37 C17,37 14.5,35.5 14.5,33 Z" fill="#92400e" stroke="#451a03" stroke-width="1.9"/>
      <path d="M17.5,8 L18.5,34" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
      <circle cx="15.8" cy="14" r="2.3" fill="#78350f" stroke="#451a03" stroke-width="1.1"/>
      <circle cx="24.2" cy="21" r="2.5" fill="#78350f" stroke="#451a03" stroke-width="1.1"/>
      <path d="M13,12 C8,9 9,5 15,9 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.1"/>
      <path d="M26,18 C31,15 31,21 25.5,22 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.1"/>
      <path d="M14,27 C9,25 9,30 14.8,30 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.1"/>
    `;
  }

  function renderSuitSvg(suitId, sizePx = 28) {
    return `<svg class="sp-suit-svg" width="${sizePx}" height="${sizePx}" viewBox="0 0 40 40" aria-hidden="true">${suitGlyphInner(suitId)}</svg>`;
  }

  /** Authentic "la pinta" top/bottom border breaks: 0=oros, 1=copas, 2=espadas, 3=bastos */
  function pintaFrameSvg(suitMeta) {
    const c = suitMeta.color;
    const b = suitMeta.breaks;
    const horiz = (y) => {
      if (b === 0) return `<line x1="12" y1="${y}" x2="108" y2="${y}" stroke="${c}" stroke-width="2.6"/>`;
      if (b === 1) return `<line x1="12" y1="${y}" x2="52" y2="${y}" stroke="${c}" stroke-width="2.6"/><line x1="68" y1="${y}" x2="108" y2="${y}" stroke="${c}" stroke-width="2.6"/>`;
      if (b === 2) return `<line x1="12" y1="${y}" x2="40" y2="${y}" stroke="${c}" stroke-width="2.6"/><line x1="50" y1="${y}" x2="70" y2="${y}" stroke="${c}" stroke-width="2.6"/><line x1="80" y1="${y}" x2="108" y2="${y}" stroke="${c}" stroke-width="2.6"/>`;
      return `<line x1="12" y1="${y}" x2="32" y2="${y}" stroke="${c}" stroke-width="2.6"/><line x1="41" y1="${y}" x2="55" y2="${y}" stroke="${c}" stroke-width="2.6"/><line x1="65" y1="${y}" x2="79" y2="${y}" stroke="${c}" stroke-width="2.6"/><line x1="88" y1="${y}" x2="108" y2="${y}" stroke="${c}" stroke-width="2.6"/>`;
    };
    return `
      ${horiz(11)}
      ${horiz(169)}
      <line x1="12" y1="11" x2="12" y2="169" stroke="${c}" stroke-width="2.4"/>
      <line x1="108" y1="11" x2="108" y2="169" stroke="${c}" stroke-width="2.4"/>
    `;
  }

  /** Pip coordinates inside 120x180 card */
  const PIP_LAYOUTS = {
    1: [[60, 90, 1.85]],
    2: [[60, 52, 1.15], [60, 128, 1.15]],
    3: [[60, 44, 1.05], [60, 90, 1.05], [60, 136, 1.05]],
    4: [[40, 52, 1.0], [80, 52, 1.0], [40, 128, 1.0], [80, 128, 1.0]],
    5: [[40, 46, 0.96], [80, 46, 0.96], [60, 90, 0.96], [40, 134, 0.96], [80, 134, 0.96]],
    6: [[40, 44, 0.92], [80, 44, 0.92], [40, 90, 0.92], [80, 90, 0.92], [40, 136, 0.92], [80, 136, 0.92]],
    7: [[40, 42, 0.88], [80, 42, 0.88], [60, 68, 0.88], [40, 96, 0.88], [80, 96, 0.88], [40, 138, 0.88], [80, 138, 0.88]],
  };

  function courtIllustrationSvg(value, suitMeta) {
    const c = suitMeta.color;
    const d = suitMeta.dark;
    const label = value === 10 ? "SOTA" : value === 11 ? "CABALLO" : "REY";
    const headDecor =
      value === 12
        ? `<polygon points="43,49 48,37 55,45 60,34 65,45 72,37 77,49" fill="#facc15" stroke="#78350f" stroke-width="1.8"/>`
        : value === 11
          ? `<path d="M44,50 C46,38 56,34 68,38 C74,40 76,46 75,52 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/><path d="M52,37 C58,31 68,32 74,38" stroke="#facc15" stroke-width="2.4" fill="none"/>`
          : `<path d="M44,50 C48,39 72,39 76,50 Z" fill="${c}" stroke="${d}" stroke-width="1.6"/><circle cx="74" cy="44" r="3" fill="#facc15"/>`;

    const horseLower =
      value === 11
        ? `
          <path d="M26,112 C34,94 64,92 86,102 C95,106 96,118 90,130 L84,148 H74 L77,128 H44 L40,148 H30 L34,124 C26,122 24,117 26,112 Z" fill="#d97706" stroke="#78350f" stroke-width="2"/>
          <path d="M80,98 C86,88 94,88 98,95 C95,101 90,104 85,104 Z" fill="#b45309" stroke="#78350f" stroke-width="1.8"/>
          <circle cx="91" cy="94" r="1.4" fill="#fff"/>
        `
        : `
          <path d="M35,148 L41,82 C44,75 76,75 79,82 L85,148 Z" fill="${c}" stroke="${d}" stroke-width="2"/>
          <path d="M51,80 L60,148 L69,80 Z" fill="#facc15" opacity="0.9"/>
          <line x1="39" y1="106" x2="81" y2="106" stroke="#78350f" stroke-width="3.2"/>
          <rect x="55" y="102" width="10" height="8" rx="1.5" fill="#fde047" stroke="#78350f" stroke-width="1.2"/>
        `;

    return `
      <rect x="20" y="24" width="80" height="132" rx="6" fill="${suitMeta.tint}" stroke="${c}" stroke-width="1.2"/>
      ${horseLower}
      <circle cx="60" cy="61" r="12.5" fill="#fde68a" stroke="#78350f" stroke-width="1.8"/>
      <circle cx="55.5" cy="59.5" r="1.4" fill="#1e293b"/>
      <circle cx="64.5" cy="59.5" r="1.4" fill="#1e293b"/>
      <path d="M56,66 Q60,69 64,66" stroke="#78350f" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      ${headDecor}
      <g transform="translate(65, 76) scale(0.75)">${suitGlyphInner(suitMeta.id)}</g>
      <rect x="24" y="139" width="72" height="15" rx="4" fill="${d}"/>
      <text x="60" y="150" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fef3c7" font-family="Georgia, serif" letter-spacing="0.8">${label}</text>
    `;
  }

  function renderCard(card, opts = {}) {
    if (!card) return renderBack(opts);
    const suit = getSuitMeta(card.suit);
    const val = Number(card.value) || 1;
    const size = opts.size || "md"; // xs, sm, md, lg
    const extraCls = opts.className || "";

    let centerContent = "";
    if (val >= 10) {
      centerContent = courtIllustrationSvg(val, suit);
    } else {
      const pips = PIP_LAYOUTS[val] || PIP_LAYOUTS[1];
      centerContent = pips
        .map(([cx, cy, sc]) => `<g transform="translate(${cx - 20 * sc}, ${cy - 20 * sc}) scale(${sc})">${suitGlyphInner(suit.id)}</g>`)
        .join("");
      if (val === 1) {
        centerContent = `
          <circle cx="60" cy="90" r="42" fill="${suit.tint}" stroke="${suit.color}" stroke-width="1.6" stroke-dasharray="4 3"/>
          ${centerContent}
        `;
      }
    }

    return `
      <div class="sp-card sp-size-${size} ${extraCls}" data-suit="${suit.id}" data-val="${val}">
        <svg viewBox="0 0 120 180" class="sp-card-svg" role="img" aria-label="${VALUE_NAMES[val] || val} de ${suit.name}">
          <rect x="2" y="2" width="116" height="176" rx="11" fill="#fffdf5" stroke="#d6c5a3" stroke-width="2.4"/>
          ${pintaFrameSvg(suit)}
          <text x="19" y="29" font-size="16" font-weight="900" fill="${suit.dark}" font-family="Georgia, serif">${val}</text>
          <g transform="translate(88, 15) scale(0.4)">${suitGlyphInner(suit.id)}</g>
          ${centerContent}
          <g transform="rotate(180 60 90)">
            <text x="19" y="29" font-size="16" font-weight="900" fill="${suit.dark}" font-family="Georgia, serif">${val}</text>
            <g transform="translate(88, 15) scale(0.4)">${suitGlyphInner(suit.id)}</g>
          </g>
        </svg>
      </div>
    `;
  }

  let backClipSeq = 0;

  function cardLabel(card) {
    if (!card) return "";
    const suit = getSuitMeta(card.suit);
    const val = Number(card.value) || 1;
    return card.name || `${VALUE_NAMES[val] || val} de ${suit.name}`;
  }

  function renderBack(opts = {}) {
    const o = typeof opts === "string" ? { size: opts } : (opts || {});
    const size = o.size || "md";
    const extraCls = o.className || "";
    const clipId = `sp-logo-clip-${++backClipSeq}`;
    const gradId = `sp-back-bg-${backClipSeq}`;
    const badge = o.label
      ? `<rect x="20" y="140" width="80" height="19" rx="5" fill="#78350f" stroke="#fde047" stroke-width="1.3"/><text x="60" y="153" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fef08a" font-family="Georgia, serif">${o.label}</text>`
      : "";
    return `
      <div class="sp-card sp-card-back sp-size-${size} ${extraCls}">
        <svg viewBox="0 0 120 180" class="sp-card-svg" role="img" aria-label="Carta boca abajo">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#1e3a8a"/>
              <stop offset="50%" stop-color="#0f172a"/>
              <stop offset="100%" stop-color="#1e1b4b"/>
            </linearGradient>
            <clipPath id="${clipId}">
              <circle cx="60" cy="88" r="36"/>
            </clipPath>
          </defs>
          <rect x="2" y="2" width="116" height="176" rx="11" fill="#fffdf5" stroke="#d6c5a3" stroke-width="2.4"/>
          <rect x="9" y="9" width="102" height="162" rx="7" fill="url(#${gradId})" stroke="#f59e0b" stroke-width="2.4"/>
          <rect x="14.5" y="14.5" width="91" height="151" rx="4.5" fill="none" stroke="#fde047" stroke-width="1.1" stroke-dasharray="3.5 2.5"/>
          <polygon points="60,22 96,88 60,154 24,88" fill="none" stroke="rgba(250,204,21,0.35)" stroke-width="1.3"/>
          <circle cx="22" cy="24" r="3.2" fill="#facc15"/><circle cx="98" cy="24" r="3.2" fill="#facc15"/>
          <circle cx="22" cy="156" r="3.2" fill="#facc15"/><circle cx="98" cy="156" r="3.2" fill="#facc15"/>
          <circle cx="60" cy="88" r="40" fill="none" stroke="#f59e0b" stroke-width="2.4"/>
          <circle cx="60" cy="88" r="36.5" fill="#0b122e" stroke="#fef08a" stroke-width="1.6"/>
          <image href="/tv/assets/logo-square.jpg" x="23" y="51" width="74" height="74" clip-path="url(#${clipId})" preserveAspectRatio="xMidYMid slice"/>
          <circle cx="60" cy="88" r="36.5" fill="none" stroke="#fde047" stroke-width="1.6"/>
          ${badge}
        </svg>
      </div>
    `;
  }

  function createDeck() {
    const deck = [];
    SUITS.forEach((s) => {
      VALUES.forEach((v, idx) => {
        deck.push({
          id: `${s.id}_${v}`,
          suit: s.id,
          suitName: s.name,
          value: v,
          rank: idx + 1, // 1..10 natural order: 1 < 2 < 3 < 4 < 5 < 6 < 7 < 10 < 11 < 12
          name: `${VALUE_NAMES[v]} de ${s.name}`,
          short: `${v} ${s.name}`,
        });
      });
    });
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }

  window.SpanishDeck = {
    SUITS,
    VALUES,
    VALUE_NAMES,
    getSuitMeta,
    cardLabel,
    createDeck,
    renderCard,
    renderBack,
    renderSuitSvg,
  };
})();
