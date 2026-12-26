/**
 * ¡PARTYDEA! Content Store v1.4
 * - Loads the Mega Pack (~1,830+ items) from window.PARTY_MEGA_PACK
 * - Equal-probability Generational Balanced Deck builder (all active generations get fair equal turns!)
 * - Multi-select Difficulty filter (any combo of Fácil=1, Normal=2, Difícil=3)
 * - Persistent anti-repeat history so questions don't repeat across games
 * - Non-editable Discord Webhook delivery to #sugerencias-contenido
 */
(function () {
  const GEN_BADGES = {
    general: "🌍 Cultura General",
    boomer: "📺 Gen Boomer / X",
    millennial: "💿 Gen Millennial",
    genz: "📱 Gen Z",
    alfa: "🎮 Gen Alfa",
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const GAME_LABELS = {
    buzz: "⚡ Buzz!",
    trivial: "🎡 Trivial",
    impostor: "🕵️ Impostor",
    most_likely: "👉 Más Probable",
    pinturillo: "🎨 Pinturillo",
    mente_vacuna: "🐄 Mente Vacuna",
    codigo_secreto: "🕵️‍♂️ Código Secreto",
    drink: "🍻 Yo Nunca / Previa",
    prefieres: "🔵🔴 ¿Qué Prefieres?",
    duelos: "⚔️ Duelos",
    five_sec: "⏱️ 5 Segundos",
    bomba: "💣 La Bomba",
  };

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function itemFingerprint(gameKey, item) {
    return gameKey + ":" + (item.q || item.word || item.text || (item.a ? `${item.a}|${item.b}` : "") || "").slice(0, 48);
  }

  class ContentStore {
    constructor() {
      this.custom = {
        buzz: [], trivial: [], impostor: [], most_likely: [], pinturillo: [],
        drink: [], mente_vacuna: [], codigo_secreto: [],
        prefieres: [], duelos: [], five_sec: [], bomba: [],
      };
      this.customPlayedToday = { date: todayKey(), ids: [] };
      this.suggestions = [];
      this.seen = {}; // Anti-repeat tracker per gameKey
      this.settings = {
        masterVol: 85,
        sfxVol: 90,
        musicVol: 55,
        musicEnabled: true,
        roundSpeed: "normal",
        theme: "neon",
        spicyFilter: false,
        mobileShowQA: false,
        genBoomer: true,
        genMillennial: true,
        genZ: true,
        genAlfa: false,
      };
      this.githubRepo = "salbidea/Partydea";
      this.discordInvite = "https://discord.gg/A4yjngb2B";
      this.suggestionsWebhook = "";
      this.onChange = null;
    }

    async load(serverConfig = {}) {
      try {
        const ls = JSON.parse(localStorage.getItem("partydea_store_v1") || "null");
        if (ls) this._mergeState(ls);
      } catch (_) {}
      try {
        const seenLs = JSON.parse(localStorage.getItem("partydea_seen_v1") || "null");
        if (seenLs && typeof seenLs === "object") this.seen = seenLs;
      } catch (_) {}

      try {
        const res = await fetch("/api/storage");
        if (res.ok) this._mergeState(await res.json());
      } catch (_) {}

      if (serverConfig.githubRepo) this.githubRepo = serverConfig.githubRepo;
      if (serverConfig.suggestionsWebhook) this.suggestionsWebhook = serverConfig.suggestionsWebhook;
      if (serverConfig.discordInvite) this.discordInvite = serverConfig.discordInvite;
      this._notify();
    }

    _mergeState(data) {
      if (!data || typeof data !== "object") return;
      if (data.settings && typeof data.settings === "object") {
        this.settings = { ...this.settings, ...data.settings };
      }
      if (data.customContent && typeof data.customContent === "object") {
        for (const key of Object.keys(this.custom)) {
          if (Array.isArray(data.customContent[key])) {
            this.custom[key] = data.customContent[key].map((it, idx) => ({
              ...it,
              id: it.id || `u_legacy_${key}_${idx}`,
              custom: true,
              enabled: it.enabled !== false,
            }));
          }
        }
      }
      if (data.customPlayedToday && typeof data.customPlayedToday === "object") {
        const t = todayKey();
        if (data.customPlayedToday.date === t && Array.isArray(data.customPlayedToday.ids)) {
          this.customPlayedToday = { date: t, ids: Array.from(new Set(data.customPlayedToday.ids)) };
        } else {
          this.customPlayedToday = { date: t, ids: [] };
        }
      }
      if (Array.isArray(data.suggestions)) this.suggestions = data.suggestions;
    }

    async persist() {
      this._ensureTodayBucket();
      const payload = {
        settings: this.settings,
        customContent: this.custom,
        customPlayedToday: this.customPlayedToday,
        suggestions: this.suggestions,
      };
      try { localStorage.setItem("partydea_store_v1", JSON.stringify(payload)); } catch (_) {}
      try {
        await fetch("/api/storage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch (_) {}
      this._notify();
    }

    _ensureTodayBucket() {
      const t = todayKey();
      if (!this.customPlayedToday || this.customPlayedToday.date !== t) {
        this.customPlayedToday = { date: t, ids: [] };
      }
    }

    getGameLabel(gameKey) {
      return GAME_LABELS[gameKey] || gameKey;
    }

    isCustomPlayedToday(item) {
      if (!item || !item.id) return false;
      this._ensureTodayBucket();
      return this.customPlayedToday.ids.includes(item.id);
    }

    markCustomPlayedToday(item) {
      if (!item || !item.custom || !item.id) return;
      this._ensureTodayBucket();
      if (!this.customPlayedToday.ids.includes(item.id)) {
        this.customPlayedToday.ids.push(item.id);
        this.persist();
      }
    }

    async resetCustomPlayedToday() {
      this.customPlayedToday = { date: todayKey(), ids: [] };
      await this.persist();
    }

    /**
     * Returns enabled custom items for `gameKey` that have NOT been played today,
     * interleaved near the start of `baseItems` so inside jokes are very likely to show up tonight,
     * yet never repeat again on the same day once played!
     */
    buildPrioritizedDeck(gameKey, baseItems) {
      this._ensureTodayBucket();
      const freshCustom = shuffle(
        (this.custom[gameKey] || []).filter((it) => it && it.enabled !== false && !this.isCustomPlayedToday(it))
      );
      const out = Array.isArray(baseItems) ? baseItems.slice() : [];
      if (freshCustom.length === 0) return out;

      // Interleave fresh custom items early (positions 0..1, 2..4, 5..7...) so they feel natural & high-priority!
      let cursor = Math.random() < 0.5 ? 0 : 1;
      for (const cItem of freshCustom) {
        const pos = Math.min(out.length, cursor);
        out.splice(pos, 0, cItem);
        cursor = pos + 2 + Math.floor(Math.random() * 2); // gap of 1–2 normal items between custom items
      }
      return out;
    }

    hasFreshCustom(gameKey) {
      this._ensureTodayBucket();
      return (this.custom[gameKey] || []).some((it) => it && it.enabled !== false && !this.isCustomPlayedToday(it));
    }

    markSeen(gameKey, item) {
      if (!item) return;
      if (item.custom && item.id) this.markCustomPlayedToday(item);
      const fp = itemFingerprint(gameKey, item);
      if (!Array.isArray(this.seen[gameKey])) this.seen[gameKey] = [];
      if (!this.seen[gameKey].includes(fp)) {
        this.seen[gameKey].push(fp);
        if (this.seen[gameKey].length > 2500) this.seen[gameKey].shift();
        try { localStorage.setItem("partydea_seen_v1", JSON.stringify(this.seen)); } catch (_) {}
      }
    }

    _notify() {
      if (typeof this.onChange === "function") this.onChange();
    }

    _isGenAllowed(gen) {
      if (!gen || gen === "general") return true;
      if (gen === "boomer") return this.settings.genBoomer !== false;
      if (gen === "millennial") return this.settings.genMillennial !== false;
      if (gen === "genz") return this.settings.genZ !== false;
      if (gen === "alfa") return this.settings.genAlfa === true;
      return true;
    }

    getGenBadge(gen) {
      return GEN_BADGES[gen] || GEN_BADGES.general;
    }

    getDiffLabel(diff) {
      if (diff === 1) return "🟢 Fácil";
      if (diff === 2) return "🟡 Normal";
      if (diff === 3) return "🔴 Difícil";
      if (diff === 4) return "💀 Difícil+";
      return "";
    }

    /**
     * Builds a fair, non-repeating deck where:
     * 1. Items match selected difficulty combo (e.g. [1, 2], [3, 4], [4], [1, 2, 3, 4])
     * 2. Active generations have EQUAL probability (round-robin stratified sampling across active buckets!)
     * 3. Unseen items always come before previously played items (so repeats are practically zero!)
     */
    getPool(gameKey, allowedDiffs = [1, 2, 3, 4]) {
      this._ensureTodayBucket();
      const diffs = Array.isArray(allowedDiffs) && allowedDiffs.length ? allowedDiffs : [1, 2, 3, 4];
      const baseAll = (window.PARTY_MEGA_PACK && window.PARTY_MEGA_PACK[gameKey]) || [];

      let candidates = baseAll.filter((item) => {
        if (!this._isGenAllowed(item.gen)) return false;
        if (gameKey === "most_likely" && this.settings.spicyFilter && item.spicy) return false;
        const d = Number(item.diff || item.level || 1);
        if (gameKey !== "drink" && gameKey !== "mente_vacuna" && gameKey !== "codigo_secreto" && !diffs.includes(d)) return false;
        return true;
      });

      // Fallback if strict filter returned empty
      if (candidates.length === 0) {
        candidates = baseAll.filter((item) => this._isGenAllowed(item.gen));
      }

      // Separate unseen vs recently seen so questions never repeat until pool is exhausted
      const seenSet = new Set(this.seen[gameKey] || []);
      const prioritizeFresh = (arr) => {
        const fresh = shuffle(arr.filter((x) => !seenSet.has(itemFingerprint(gameKey, x))));
        const old = shuffle(arr.filter((x) => seenSet.has(itemFingerprint(gameKey, x))));
        return [...fresh, ...old];
      };

      // Stratify by active generation bucket so EVERY active generation has equal probability!
      const buckets = {};
      for (const item of candidates) {
        const g = item.gen || "general";
        if (!buckets[g]) buckets[g] = [];
        buckets[g].push(item);
      }

      const bucketKeys = shuffle(Object.keys(buckets));
      bucketKeys.forEach((k) => {
        buckets[k] = prioritizeFresh(buckets[k]);
      });

      // Weighted round-robin: Base 'general' gets 2 slots per cycle, and EVERY active generation gets 1 equal slot each
      const balanced = [];
      let safety = 0;
      while (safety < 2000) {
        safety++;
        let addedAny = false;
        const cycleKeys = shuffle(bucketKeys);
        for (const k of cycleKeys) {
          const draws = k === "general" && bucketKeys.length > 1 ? 2 : 1;
          for (let i = 0; i < draws; i++) {
            if (buckets[k].length > 0) {
              balanced.push(buckets[k].shift());
              addedAny = true;
            }
          }
        }
        if (!addedAny) break;
      }

      // Boost enabled custom items not yet played today near the front (and never re-serve those already played today!)
      return this.buildPrioritizedDeck(gameKey, balanced);
    }

    async addCustomItem(gameKey, item) {
      if (!this.custom[gameKey]) this.custom[gameKey] = [];
      const entry = {
        ...item,
        id: "u_" + Date.now() + "_" + Math.floor(Math.random() * 999),
        custom: true,
        enabled: true,
        gen: "general",
        diff: item.diff || 2,
        createdAt: new Date().toISOString(),
      };
      this.custom[gameKey].unshift(entry);
      await this.persist();
      return entry;
    }

    async toggleCustomItem(gameKey, id) {
      const list = this.custom[gameKey];
      if (!Array.isArray(list)) return null;
      const item = list.find((x) => x.id === id);
      if (!item) return null;
      item.enabled = item.enabled === false;
      await this.persist();
      return item;
    }

    async removeCustomItem(gameKey, id) {
      if (!this.custom[gameKey]) return;
      this.custom[gameKey] = this.custom[gameKey].filter((x) => x.id !== id);
      await this.persist();
    }

    getAllCustomFlat(filterGame = "all") {
      this._ensureTodayBucket();
      const out = [];
      for (const [game, items] of Object.entries(this.custom)) {
        if (filterGame && filterGame !== "all" && game !== filterGame) continue;
        for (const item of items) {
          out.push({
            ...item,
            game,
            gameLabel: this.getGameLabel(game),
            enabled: item.enabled !== false,
            playedToday: this.isCustomPlayedToday(item),
          });
        }
      }
      return out;
    }

    async addSuggestion({ game, author, text }) {
      const entry = {
        id: "sug_" + Date.now(),
        game: game || "General",
        author: author || "Anónimo",
        text: String(text || "").trim(),
        createdAt: new Date().toLocaleString("es-ES"),
        sentRemote: false,
      };
      if (!entry.text) return { ok: false, error: "Vacío" };

      const webhook = (this.suggestionsWebhook || "").trim();
      if (webhook) {
        try {
          const body = {
            username: "Partydea TV",
            embeds: [
              {
                title: `💡 Nueva sugerencia — ${entry.game}`,
                description: entry.text,
                color: 16503359,
                footer: { text: `Enviado por ${entry.author} · ${entry.createdAt}` },
              },
            ],
          };
          const resp = await fetch(webhook, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(body),
          });
          if (resp.ok || resp.status === 204) entry.sentRemote = true;
        } catch (_) {}
      }

      this.suggestions.unshift(entry);
      if (this.suggestions.length > 100) this.suggestions.length = 100;
      await this.persist();
      return { ok: true, entry };
    }
  }

  window.PartyContent = new ContentStore();
})();
