/**
 * ¡PARTYDEA! Articulated Cartoon TV-Show Contestants v2.0
 * - 20 expressive cartoon characters built in layered SVG
 * - Full modular customization: skin tone, jacket color, aura background, and extra accessories
 * - GPU-accelerated CSS states: 'idle', 'enter', 'react', 'win', 'fail'
 * - Zero external dependencies, 100% offline, razor-sharp on Android TV 1080p/4K and Mobile
 */
(function () {
  const ROSTER = [
    {
      id: "char_0", name: "Rockero", badge: "🎸", skin: "#ffcdb2", shirt: "#e11d48", accent: "#facc15", bg: "#3b0764",
      hair: `<path d="M18 42 L14 20 L28 28 L34 10 L46 24 L58 8 L62 26 L78 16 L76 38 L82 46 Q68 32 50 32 Q32 32 18 42Z" fill="#ec4899" stroke="#1e1b4b" stroke-width="2.5" stroke-linejoin="round"/>`,
      accessory: `<g class="ch-prop"><rect x="24" y="42" width="21" height="12" rx="4" fill="#111827" stroke="#facc15" stroke-width="2.2"/><rect x="55" y="42" width="21" height="12" rx="4" fill="#111827" stroke="#facc15" stroke-width="2.2"/><line x1="45" y1="47" x2="55" y2="47" stroke="#facc15" stroke-width="2.4"/></g>`,
    },
    {
      id: "char_1", name: "Diva Pop", badge: "🎤", skin: "#f9c6a2", shirt: "#9333ea", accent: "#fde047", bg: "#4c1d95",
      hair: `<path d="M16 58 Q10 34 24 22 Q36 12 50 14 Q64 12 76 22 Q90 34 84 58 Q80 42 74 36 Q62 28 50 30 Q38 28 26 36 Q20 42 16 58Z" fill="#fbbf24" stroke="#1e1b4b" stroke-width="2.5"/>`,
      accessory: `<g class="ch-prop"><polygon points="36,20 43,9 50,18 57,9 64,20" fill="#fde047" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="56" r="3.5" fill="#fde047" stroke="#b45309" stroke-width="1.5"/><circle cx="80" cy="56" r="3.5" fill="#fde047" stroke="#b45309" stroke-width="1.5"/></g>`,
    },
    {
      id: "char_2", name: "Genio Loco", badge: "🧪", skin: "#fde2c8", shirt: "#0284c7", accent: "#38bdf8", bg: "#0c4a6e",
      hair: `<path d="M16 44 Q6 32 18 24 Q14 10 30 16 Q42 4 54 14 Q68 4 74 18 Q90 16 84 32 Q94 42 82 48 Q74 32 50 32 Q26 32 16 44Z" fill="#f8fafc" stroke="#334155" stroke-width="2.4"/>`,
      accessory: `<g class="ch-prop"><circle cx="37" cy="48" r="10.5" fill="rgba(186,230,253,0.45)" stroke="#0f172a" stroke-width="3"/><circle cx="63" cy="48" r="10.5" fill="rgba(186,230,253,0.45)" stroke="#0f172a" stroke-width="3"/><line x1="47.5" y1="48" x2="52.5" y2="48" stroke="#0f172a" stroke-width="3"/><polygon points="43,78 50,82 43,86" fill="#ef4444"/><polygon points="57,78 50,82 57,86" fill="#ef4444"/><circle cx="50" cy="82" r="2.6" fill="#facc15"/></g>`,
    },
    {
      id: "char_3", name: "Gamer Pro", badge: "🎧", skin: "#ffcfb3", shirt: "#06b6d4", accent: "#22d3ee", bg: "#164e63",
      hair: `<circle cx="22" cy="24" r="10" fill="#0ea5e9" stroke="#0f172a" stroke-width="2.4"/><circle cx="78" cy="24" r="10" fill="#0ea5e9" stroke="#0f172a" stroke-width="2.4"/><path d="M22 44 Q24 22 50 22 Q76 22 78 44 Q65 32 50 34 Q35 32 22 44Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2.4"/>`,
      accessory: `<g class="ch-prop"><path d="M18 50 Q18 16 50 16 Q82 16 82 50" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/><rect x="13" y="42" width="9" height="18" rx="4" fill="#f43f5e" stroke="#0f172a" stroke-width="2"/><rect x="78" y="42" width="9" height="18" rx="4" fill="#f43f5e" stroke="#0f172a" stroke-width="2"/></g>`,
    },
    {
      id: "char_4", name: "Pirata", badge: "🏴‍☠️", skin: "#f1b58d", shirt: "#b91c1c", accent: "#fbbf24", bg: "#7f1d1d",
      hair: `<path d="M20 38 Q22 16 50 16 Q78 16 80 38 Z" fill="#dc2626" stroke="#1e1b4b" stroke-width="2.5"/><path d="M20 34 Q50 26 80 34" fill="none" stroke="#fbbf24" stroke-width="3.5"/><path d="M77 28 L90 36 L82 42 Z" fill="#dc2626" stroke="#1e1b4b" stroke-width="2"/>`,
      accessory: `<g class="ch-prop"><line x1="23" y1="38" x2="77" y2="52" stroke="#111827" stroke-width="2.8"/><circle cx="62" cy="48" r="8.5" fill="#111827" stroke="#fbbf24" stroke-width="1.8"/><circle cx="20" cy="57" r="4" fill="none" stroke="#fbbf24" stroke-width="2.4"/></g>`,
    },
    {
      id: "char_5", name: "Robot TV", badge: "🤖", skin: "#cbd5e1", shirt: "#475569", accent: "#34d399", bg: "#0f172a", isRobot: true,
      hair: `<g class="ch-prop"><line x1="50" y1="22" x2="50" y2="8" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="7" r="5" fill="#34d399" stroke="#064e3b" stroke-width="2"/></g>`,
      accessory: `<rect x="26" y="38" width="48" height="24" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/><circle cx="17" cy="49" r="5" fill="#94a3b8" stroke="#334155" stroke-width="2"/><circle cx="83" cy="49" r="5" fill="#94a3b8" stroke="#334155" stroke-width="2"/>`,
    },
    {
      id: "char_6", name: "Mago Show", badge: "🎩", skin: "#ffd7ba", shirt: "#4f46e5", accent: "#facc15", bg: "#1e1b4b",
      hair: `<path d="M24 38 Q50 28 76 38" fill="none" stroke="#312e81" stroke-width="5"/>`,
      accessory: `<g class="ch-prop"><ellipse cx="50" cy="29" rx="34" ry="7" fill="#1e1b4b" stroke="#facc15" stroke-width="2.2"/><rect x="30" y="6" width="40" height="24" rx="4" fill="#1e1b4b" stroke="#facc15" stroke-width="2.2"/><rect x="30" y="21" width="40" height="6" fill="#e11d48"/><path d="M35 61 Q43 56 50 61 Q57 56 65 61 Q57 65 50 62 Q43 65 35 61Z" fill="#312e81"/></g>`,
    },
    {
      id: "char_7", name: "Alien Funk", badge: "👽", skin: "#86efac", shirt: "#7c3aed", accent: "#fde047", bg: "#064e3b",
      hair: `<g class="ch-prop"><path d="M36 24 Q28 10 22 12" fill="none" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/><circle cx="21" cy="12" r="5" fill="#fde047" stroke="#14532d" stroke-width="2"/><path d="M64 24 Q72 10 78 12" fill="none" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/><circle cx="79" cy="12" r="5" fill="#fde047" stroke="#14532d" stroke-width="2"/></g>`,
      accessory: `<circle cx="50" cy="34" r="4" fill="#22c55e" opacity="0.55"/>`,
    },
    {
      id: "char_8", name: "Chef Top", badge: "👨‍🍳", skin: "#ffcfb3", shirt: "#f8fafc", accent: "#ef4444", bg: "#7c2d12",
      hair: `<g class="ch-prop"><path d="M26 30 C16 24 20 10 34 12 C38 4 62 4 66 12 C80 10 84 24 74 30 Z" fill="#ffffff" stroke="#334155" stroke-width="2.4"/><rect x="28" y="25" width="44" height="8" rx="2" fill="#f1f5f9" stroke="#334155" stroke-width="2"/></g>`,
      accessory: `<path d="M34 75 Q50 86 66 75 L58 88 L50 83 L42 88 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.8"/>`,
    },
    {
      id: "char_9", name: "Ninja Cool", badge: "🥷", skin: "#fbd0b0", shirt: "#1e293b", accent: "#f97316", bg: "#0f172a",
      hair: `<path d="M22 36 Q26 16 50 16 Q74 16 78 36 Z" fill="#0f172a" stroke="#334155" stroke-width="2.4"/>`,
      accessory: `<g class="ch-prop"><rect x="21" y="30" width="58" height="10" rx="4" fill="#f97316" stroke="#7c2d12" stroke-width="2"/><rect x="41" y="31" width="18" height="8" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/><path d="M78 35 L92 29 L88 40 Z" fill="#f97316"/><path d="M23 54 Q50 58 77 54 L74 70 Q50 76 26 70 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/></g>`,
    },
    {
      id: "char_10", name: "Exploradora", badge: "🧭", skin: "#e8a87c", shirt: "#16a34a", accent: "#f59e0b", bg: "#14532d",
      hair: `<path d="M18 54 Q16 32 30 24 L70 24 Q84 32 82 54 Q76 42 72 36 L28 36 Q24 42 18 54Z" fill="#78350f" stroke="#1e1b4b" stroke-width="2.3"/>`,
      accessory: `<g class="ch-prop"><ellipse cx="50" cy="27" rx="35" ry="7" fill="#d97706" stroke="#78350f" stroke-width="2.2"/><path d="M28 26 Q32 10 50 10 Q68 10 72 26 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.2"/><rect x="29" y="21" width="42" height="5" fill="#78350f"/></g>`,
    },
    {
      id: "char_11", name: "Abuelo Crack", badge: "🕶️", skin: "#fdd2b5", shirt: "#f59e0b", accent: "#10b981", bg: "#065f46",
      hair: `<path d="M18 44 Q18 28 28 28 Q26 38 24 46 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><path d="M82 44 Q82 28 72 28 Q74 38 76 46 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>`,
      accessory: `<g class="ch-prop"><rect x="25" y="42" width="20" height="11" rx="5" fill="#0ea5e9" stroke="#facc15" stroke-width="2.2"/><rect x="55" y="42" width="20" height="11" rx="5" fill="#0ea5e9" stroke="#facc15" stroke-width="2.2"/><line x1="45" y1="47" x2="55" y2="47" stroke="#facc15" stroke-width="2.2"/><path d="M35 60 Q43 55 50 60 Q57 55 65 60 Q57 67 50 63 Q43 67 35 60Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/></g>`,
    },
    // ==================== +8 NEW CHARACTERS ====================
    {
      id: "char_12", name: "Astronauta", badge: "👨‍🚀", skin: "#ffdbb8", shirt: "#f1f5f9", accent: "#38bdf8", bg: "#0f172a",
      hair: `<circle cx="50" cy="48" r="32" fill="rgba(186,230,253,0.18)" stroke="#e2e8f0" stroke-width="4"/>`,
      accessory: `<g class="ch-prop"><path d="M27 36 Q38 28 50 30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.65"/><rect x="38" y="76" width="24" height="12" rx="3" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/></g>`,
    },
    {
      id: "char_13", name: "Vikingo", badge: "🪓", skin: "#f7c29f", shirt: "#92400e", accent: "#fbbf24", bg: "#451a03",
      hair: `<path d="M24 34 Q24 14 50 14 Q76 14 76 34 Z" fill="#64748b" stroke="#1e293b" stroke-width="2.5"/><path d="M26 24 Q10 14 14 4 Q22 14 31 18Z" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><path d="M74 24 Q90 14 86 4 Q78 14 69 18Z" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>`,
      accessory: `<path d="M27 57 Q50 82 73 57 Q64 72 50 75 Q36 72 27 57Z" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>`,
    },
    {
      id: "char_14", name: "Detective", badge: "🕵️", skin: "#f9cfb2", shirt: "#78350f", accent: "#fde047", bg: "#1c1917",
      hair: `<path d="M22 34 Q26 15 50 15 Q74 15 78 34 Z" fill="#a16207" stroke="#422006" stroke-width="2.4"/><ellipse cx="50" cy="32" rx="34" ry="5.5" fill="#ca8a04" stroke="#422006" stroke-width="2"/>`,
      accessory: `<g class="ch-prop"><circle cx="78" cy="66" r="9" fill="rgba(186,230,253,0.45)" stroke="#fbbf24" stroke-width="2.8"/><line x1="84" y1="73" x2="92" y2="83" stroke="#78350f" stroke-width="4" stroke-linecap="round"/></g>`,
    },
    {
      id: "char_15", name: "Gato Punk", badge: "🐱", skin: "#fdba74", shirt: "#ec4899", accent: "#fde047", bg: "#500724",
      hair: `<polygon points="22,36 20,12 40,26" fill="#fb923c" stroke="#1e1b4b" stroke-width="2.5" stroke-linejoin="round"/><polygon points="78,36 80,12 60,26" fill="#fb923c" stroke="#1e1b4b" stroke-width="2.5" stroke-linejoin="round"/><polygon points="25,31 24,18 35,26" fill="#fda4af"/><polygon points="75,31 76,18 65,26" fill="#fda4af"/>`,
      accessory: `<g class="ch-prop"><polygon points="46,54 54,54 50,58" fill="#ec4899"/><line x1="18" y1="53" x2="31" y2="55" stroke="#1e1b4b" stroke-width="2"/><line x1="18" y1="59" x2="31" y2="58" stroke="#1e1b4b" stroke-width="2"/><line x1="82" y1="53" x2="69" y2="55" stroke="#1e1b4b" stroke-width="2"/><line x1="82" y1="59" x2="69" y2="58" stroke="#1e1b4b" stroke-width="2"/></g>`,
    },
    {
      id: "char_16", name: "Vampiro", badge: "🧛", skin: "#e2e8f0", shirt: "#111827", accent: "#ef4444", bg: "#450a0a",
      hair: `<path d="M22 40 Q22 18 50 18 Q78 18 78 40 Q65 28 50 38 Q35 28 22 40Z" fill="#0f172a" stroke="#334155" stroke-width="2.2"/>`,
      accessory: `<g class="ch-prop"><polygon points="15,82 26,64 34,78" fill="#991b1b" stroke="#0f172a" stroke-width="2"/><polygon points="85,82 74,64 66,78" fill="#991b1b" stroke="#0f172a" stroke-width="2"/><polygon points="43,62 45,67 47,62" fill="#fff"/><polygon points="53,62 55,67 57,62" fill="#fff"/></g>`,
    },
    {
      id: "char_17", name: "Faraón", badge: "🏺", skin: "#e0a370", shirt: "#1d4ed8", accent: "#ffd23f", bg: "#172554",
      hair: `<path d="M14 68 L22 22 Q50 10 78 22 L86 68 L74 66 L72 34 Q50 28 28 34 L26 66 Z" fill="#fbbf24" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><line x1="18" y1="42" x2="27" y2="42" stroke="#1d4ed8" stroke-width="3"/><line x1="73" y1="42" x2="82" y2="42" stroke="#1d4ed8" stroke-width="3"/><line x1="16" y1="54" x2="26" y2="54" stroke="#1d4ed8" stroke-width="3"/><line x1="74" y1="54" x2="84" y2="54" stroke="#1d4ed8" stroke-width="3"/>`,
      accessory: `<circle cx="50" cy="24" r="5" fill="#ef4444" stroke="#fef08a" stroke-width="2"/>`,
    },
    {
      id: "char_18", name: "DJ Neón", badge: "🎛️", skin: "#d69566", shirt: "#7c3aed", accent: "#22d3ee", bg: "#2e1065",
      hair: `<path d="M36 28 L42 8 L50 20 L58 6 L64 28 Z" fill="#22d3ee" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>`,
      accessory: `<g class="ch-prop"><rect x="22" y="42" width="56" height="12" rx="6" fill="#0f172a" stroke="#22d3ee" stroke-width="2.4"/><line x1="27" y1="48" x2="73" y2="48" stroke="#f43f5e" stroke-width="3.2" stroke-dasharray="6 4"/></g>`,
    },
    {
      id: "char_19", name: "Hechicera", badge: "🔮", skin: "#ffd8be", shirt: "#6d28d9", accent: "#f472b6", bg: "#3b0764",
      hair: `<path d="M18 58 Q16 32 30 26 L70 26 Q84 32 82 58 Q74 44 68 38 L32 38 Q26 44 18 58Z" fill="#db2777" stroke="#1e1b4b" stroke-width="2.3"/>`,
      accessory: `<g class="ch-prop"><ellipse cx="50" cy="28" rx="38" ry="6.5" fill="#4c1d95" stroke="#fde047" stroke-width="2"/><polygon points="28,26 50,2 72,26" fill="#5b21b6" stroke="#fde047" stroke-width="2" stroke-linejoin="round"/><text x="50" y="21" text-anchor="middle" font-size="11">⭐</text></g>`,
    },
  ];

  // Modular Customization Palettes
  const CUSTOM_OPTS = {
    skins: [
      { id: "default", label: "Base", hex: null },
      { id: "light",   label: "Claro", hex: "#ffe0bd" },
      { id: "warm",    label: "Cálido", hex: "#f5c29b" },
      { id: "tan",     label: "Moreno", hex: "#d69566" },
      { id: "brown",   label: "Oscuro", hex: "#9c6244" },
      { id: "deep",    label: "Ébano", hex: "#683c2b" },
      { id: "alien",   label: "Alien", hex: "#86efac" },
      { id: "ice",     label: "Hielo", hex: "#93c5fd" },
    ],
    shirts: [
      { id: "default", label: "Base", hex: null },
      { id: "red",     label: "Rojo", hex: "#e11d48" },
      { id: "blue",    label: "Azul", hex: "#2563eb" },
      { id: "green",   label: "Verde", hex: "#10b981" },
      { id: "gold",    label: "Oro", hex: "#f59e0b" },
      { id: "purple",  label: "Morado", hex: "#9333ea" },
      { id: "pink",    label: "Rosa", hex: "#ec4899" },
      { id: "dark",    label: "Negro", hex: "#1e293b" },
    ],
    bgs: [
      { id: "default", label: "Base", hex: null },
      { id: "royal",   label: "Azul", hex: "#0c4a6e" },
      { id: "violet",  label: "Violeta", hex: "#3b0764" },
      { id: "crimson", label: "Rojo", hex: "#7f1d1d" },
      { id: "emerald", label: "Verde", hex: "#064e3b" },
      { id: "amber",   label: "Dorado", hex: "#78350f" },
      { id: "night",   label: "Noche", hex: "#0f172a" },
    ],
    accessories: [
      { id: "default",    label: "✨ Base",    svg: null },
      { id: "none",       label: "🚫 Nada",    svg: "" },
      { id: "sunglasses", label: "🕶️ Gafas",   svg: `<g class="ch-prop"><rect x="23" y="41" width="22" height="12" rx="4" fill="#0f172a" stroke="#facc15" stroke-width="2.2"/><rect x="55" y="41" width="22" height="12" rx="4" fill="#0f172a" stroke="#facc15" stroke-width="2.2"/><line x1="45" y1="47" x2="55" y2="47" stroke="#facc15" stroke-width="2.4"/></g>` },
      { id: "crown",      label: "👑 Corona",  svg: `<g class="ch-prop"><polygon points="31,22 39,7 50,18 61,7 69,22" fill="#ffd23f" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/><circle cx="50" cy="18" r="2.6" fill="#ef4444"/></g>` },
      { id: "headphones", label: "🎧 Cascos",  svg: `<g class="ch-prop"><path d="M18 49 Q18 14 50 14 Q82 14 82 49" fill="none" stroke="#1e293b" stroke-width="5.2" stroke-linecap="round"/><rect x="12" y="41" width="9" height="18" rx="4" fill="#f43f5e" stroke="#0f172a" stroke-width="2"/><rect x="79" y="41" width="9" height="18" rx="4" fill="#f43f5e" stroke="#0f172a" stroke-width="2"/></g>` },
      { id: "cap",        label: "🧢 Gorra",   svg: `<g class="ch-prop"><path d="M22 33 Q26 14 50 14 Q74 14 78 33 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2"/><path d="M22 32 L86 30 Q84 37 64 36 L22 34 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1.8"/></g>` },
      { id: "bow",        label: "🎀 Lazo",    svg: `<g class="ch-prop"><polygon points="50,21 35,12 37,26" fill="#ec4899" stroke="#831843" stroke-width="2"/><polygon points="50,21 65,12 63,26" fill="#ec4899" stroke="#831843" stroke-width="2"/><circle cx="50" cy="20" r="4" fill="#f472b6" stroke="#831843" stroke-width="1.8"/></g>` },
      { id: "mustache",   label: "🥸 Bigote",  svg: `<g class="ch-prop"><path d="M32 59 Q41 53 50 59 Q59 53 68 59 Q59 66 50 61 Q41 66 32 59Z" fill="#451a03" stroke="#1c1917" stroke-width="1.5"/></g>` },
      { id: "halo",       label: "😇 Halo",    svg: `<g class="ch-prop"><ellipse cx="50" cy="11" rx="22" ry="5" fill="none" stroke="#fde047" stroke-width="3.6"/></g>` },
    ],
  };

  const LEGACY_EMOJI_MAP = {
    "🦊": "char_0", "🐼": "char_1", "🐸": "char_2", "🦁": "char_3",
    "🐙": "char_4", "🦄": "char_5", "🤖": "char_5", "👽": "char_7",
    "🐯": "char_6", "🐧": "char_8", "🐲": "char_9", "🦖": "char_10",
  };

  let svgCounter = 1;

  function resolveChar(avatarId) {
    if (!avatarId) return ROSTER[0];
    const mapped = LEGACY_EMOJI_MAP[avatarId] || avatarId;
    const found = ROSTER.find((c) => c.id === mapped);
    if (found) return found;
    let h = 0;
    const s = String(avatarId);
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return ROSTER[h % ROSTER.length];
  }

  function applyCustom(baseCh, custom) {
    if (!custom || typeof custom !== "object") return baseCh;
    const ch = { ...baseCh };
    if (custom.skin && custom.skin !== "default") {
      const f = CUSTOM_OPTS.skins.find((x) => x.id === custom.skin);
      if (f && f.hex) ch.skin = f.hex;
    }
    if (custom.shirt && custom.shirt !== "default") {
      const f = CUSTOM_OPTS.shirts.find((x) => x.id === custom.shirt);
      if (f && f.hex) ch.shirt = f.hex;
    }
    if (custom.bg && custom.bg !== "default") {
      const f = CUSTOM_OPTS.bgs.find((x) => x.id === custom.bg);
      if (f && f.hex) ch.bg = f.hex;
    }
    if (custom.acc && custom.acc !== "default") {
      const f = CUSTOM_OPTS.accessories.find((x) => x.id === custom.acc);
      if (f && f.svg !== null) ch.accessory = f.svg;
    }
    return ch;
  }

  function buildSVG(ch) {
    const gid = `cg_${svgCounter++}`;
    const eyeFill = ch.isRobot ? "#34d399" : "#111827";
    const headShape = ch.isRobot
      ? `<rect x="22" y="24" width="56" height="48" rx="14" fill="${ch.skin}" stroke="#334155" stroke-width="2.8"/>`
      : `<circle cx="21" cy="50" r="6" fill="${ch.skin}" stroke="#1e1b4b" stroke-width="2.2"/>
         <circle cx="79" cy="50" r="6" fill="${ch.skin}" stroke="#1e1b4b" stroke-width="2.2"/>
         <rect x="23" y="23" width="54" height="51" rx="25" fill="${ch.skin}" stroke="#1e1b4b" stroke-width="2.6"/>`;

    return `
      <svg class="char-svg" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <radialGradient id="${gid}" cx="50%" cy="32%" r="65%">
            <stop offset="0%" stop-color="${ch.accent}" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="${ch.bg}" stop-opacity="0.95"/>
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="47" fill="url(#${gid})" stroke="${ch.accent}" stroke-width="2.4" opacity="0.95"/>
        <g class="ch-rig">
          <g class="ch-body">
            <path d="M18 94 Q20 74 50 74 Q80 74 82 94 Z" fill="${ch.shirt}" stroke="#1e1b4b" stroke-width="2.6"/>
            <path d="M40 74 L50 86 L60 74" fill="none" stroke="${ch.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
          <g class="ch-head">
            ${headShape}
            <g class="ch-eyes ch-eyes-normal">
              <circle cx="38" cy="48" r="4.5" fill="${eyeFill}"/>
              <circle cx="62" cy="48" r="4.5" fill="${eyeFill}"/>
              <circle cx="39.5" cy="46.5" r="1.6" fill="#fff"/>
              <circle cx="63.5" cy="46.5" r="1.6" fill="#fff"/>
            </g>
            <g class="ch-eyes ch-eyes-happy">
              <path d="M32 49 Q38 42 44 49" fill="none" stroke="${eyeFill}" stroke-width="3.4" stroke-linecap="round"/>
              <path d="M56 49 Q62 42 68 49" fill="none" stroke="${eyeFill}" stroke-width="3.4" stroke-linecap="round"/>
            </g>
            <g class="ch-eyes ch-eyes-fail">
              <path d="M34 44 L42 52 M42 44 L34 52" stroke="${eyeFill}" stroke-width="3" stroke-linecap="round"/>
              <path d="M58 44 L66 52 M66 44 L58 52" stroke="${eyeFill}" stroke-width="3" stroke-linecap="round"/>
            </g>
            <g class="ch-mouth ch-mouth-idle">
              <path d="M41 61 Q50 67 59 61" fill="none" stroke="#1e1b4b" stroke-width="2.8" stroke-linecap="round"/>
            </g>
            <g class="ch-mouth ch-mouth-cheer">
              <path d="M38 59 Q50 73 62 59 Z" fill="#ef4444" stroke="#1e1b4b" stroke-width="2.4" stroke-linejoin="round"/>
              <path d="M42 60 L58 60" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
            </g>
            <g class="ch-mouth ch-mouth-fail">
              <path d="M41 66 Q50 59 59 66" fill="none" stroke="#1e1b4b" stroke-width="2.8" stroke-linecap="round"/>
            </g>
            ${ch.hair || ""}
            ${ch.accessory || ""}
          </g>
          <g class="ch-fx ch-fx-win">
            <text x="10" y="26" font-size="14">✨</text>
            <text x="76" y="24" font-size="14">⭐</text>
          </g>
          <g class="ch-fx ch-fx-fail">
            <path d="M79 34 Q84 42 79 46 Q74 42 79 34Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/>
          </g>
          <g class="ch-fx ch-fx-react">
            <circle cx="50" cy="50" r="44" fill="none" stroke="#fde047" stroke-width="3.5"/>
          </g>
        </g>
      </svg>
    `;
  }

  const activeTimers = new Map();

  window.PartyCharacters = {
    ROSTER,
    CUSTOM_OPTS,
    IDS: ROSTER.map((c) => c.id),
    resolve: resolveChar,

    render(avatarId, opts = {}) {
      const base = resolveChar(avatarId);
      const ch = applyCustom(base, opts.custom);
      const state = opts.state || "idle";
      const size = opts.size || "md";
      const pidAttr = opts.playerId ? ` data-char-pid="${opts.playerId}"` : "";
      const extra = opts.extraClass ? ` ${opts.extraClass}` : "";
      const delay = (ROSTER.indexOf(base) % 5) * -0.65;
      return `<div class="char-avatar size-${size} state-${state}${extra}"${pidAttr} style="--char-accent:${opts.color || ch.accent};--char-delay:${delay}s;">${buildSVG(ch)}</div>`;
    },

    triggerState(playerId, state = "react", durationMs = 1100) {
      if (!playerId) return;
      const nodes = document.querySelectorAll(`[data-char-pid="${playerId}"]`);
      if (!nodes.length) return;
      if (activeTimers.has(playerId)) clearTimeout(activeTimers.get(playerId));

      nodes.forEach((el) => {
        el.classList.remove("state-idle", "state-enter", "state-react", "state-win", "state-fail");
        void el.offsetWidth;
        el.classList.add(`state-${state}`);
      });

      if (state !== "idle" && durationMs > 0) {
        const tid = setTimeout(() => {
          document.querySelectorAll(`[data-char-pid="${playerId}"]`).forEach((el) => {
            el.classList.remove(`state-${state}`);
            el.classList.add("state-idle");
          });
          activeTimers.delete(playerId);
        }, durationMs);
        activeTimers.set(playerId, tid);
      }
    },
  };
})();
