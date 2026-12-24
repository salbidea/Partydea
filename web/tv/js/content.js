/**
 * Partydea Content Packs, Custom Content CRUD & Suggestions Manager
 * Rich built-in Spanish packs for every game mode + persistent custom user additions.
 */
(function () {
  const DEFAULT_CONTENT = {
    buzz: [
      { q: "¿Cuál es el planeta más grande del sistema solar?", options: ["Saturno", "Júpiter", "Neptuno", "Urano"], answer: 1, cat: "Ciencia" },
      { q: "¿Qué país tiene más copas del mundo de fútbol masculino?", options: ["Alemania", "Argentina", "Brasil", "Italia"], answer: 2, cat: "Deporte" },
      { q: "¿Cuántos huesos tiene aproximadamente el cuerpo humano adulto?", options: ["186", "206", "226", "256"], answer: 1, cat: "Ciencia" },
      { q: "¿En qué año llegó el ser humano a la Luna?", options: ["1965", "1969", "1972", "1961"], answer: 1, cat: "Historia" },
      { q: "¿Qué videojuego popularizó la frase 'The cake is a lie'?", options: ["Half-Life 2", "Portal", "Minecraft", "Bioshock"], answer: 1, cat: "Videojuegos" },
      { q: "¿Cuál es el río más largo del mundo?", options: ["Nilo", "Amazonas", "Yangtsé", "Misisipi"], answer: 1, cat: "Geografía" },
      { q: "¿Qué elemento químico tiene el símbolo 'Au'?", options: ["Plata", "Aluminio", "Oro", "Argón"], answer: 2, cat: "Ciencia" },
      { q: "¿Quién pintó 'La noche estrellada'?", options: ["Picasso", "Dalí", "Van Gogh", "Monet"], answer: 2, cat: "Arte" },
      { q: "¿Cuántos minutos dura un partido reglamentario de fútbol?", options: ["80", "90", "100", "60"], answer: 1, cat: "Deporte" },
      { q: "¿Cuál es la capital de Australia?", options: ["Sídney", "Melbourne", "Canberra", "Brisbane"], answer: 2, cat: "Geografía" },
      { q: "¿Qué instrumento musical tiene 88 teclas estándar?", options: ["Acordeón", "Piano", "Órgano", "Clave"], answer: 1, cat: "Música" },
      { q: "¿Qué saga de películas incluye el planeta Tatooine?", options: ["Star Trek", "Dune", "Star Wars", "Avatar"], answer: 2, cat: "Cine" },
      { q: "¿Cuál es el animal terrestre más rápido del planeta?", options: ["León", "Guepardo", "Antílope", "Galgo"], answer: 1, cat: "Naturaleza" },
      { q: "¿En qué ciudad española se encuentra la Alhambra?", options: ["Sevilla", "Córdoba", "Granada", "Toledo"], answer: 2, cat: "Geografía" },
      { q: "¿Qué red social tuvo originalmente un pájaro azul como logo?", options: ["Facebook", "Twitter", "Telegram", "Snapchat"], answer: 1, cat: "Tech" },
      { q: "¿Cuántos lados tiene un dodecágono?", options: ["10", "12", "14", "20"], answer: 1, cat: "Mates" },
      { q: "¿Qué gas respiramos en mayor proporción en el aire?", options: ["Oxígeno", "Dióxido de carbono", "Nitrógeno", "Hidrógeno"], answer: 2, cat: "Ciencia" },
      { q: "¿Qué película de Pixar trata sobre emociones dentro de la cabeza?", options: ["Coco", "Soul", "Del Revés (Inside Out)", "Up"], answer: 2, cat: "Cine" },
      { q: "¿Cuál es el océano más grande de la Tierra?", options: ["Atlántico", "Índico", "Pacífico", "Ártico"], answer: 2, cat: "Geografía" },
      { q: "¿Qué consola lanzó Nintendo en 2017 con mandos Joy-Con?", options: ["Wii U", "Nintendo 3DS", "Nintendo Switch", "GameCube"], answer: 2, cat: "Videojuegos" },
      { q: "¿Qué fruta es famosa por caer sobre la cabeza de Newton?", options: ["Pera", "Manzana", "Naranja", "Melocotón"], answer: 1, cat: "Historia" },
      { q: "¿Cuál es el idioma más hablado del mundo por hablantes nativos?", options: ["Inglés", "Español", "Chino mandarín", "Hindi"], answer: 2, cat: "Cultura" }
    ],

    impostor: [
      { word: "Pizza", hint: "Comida italiana", cat: "Comida" },
      { word: "Aeropuerto", hint: "Viajes", cat: "Lugares" },
      { word: "Guitarra", hint: "Música", cat: "Objetos" },
      { word: "Vampiro", hint: "Terror", cat: "Personajes" },
      { word: "Playa", hint: "Verano", cat: "Lugares" },
      { word: "Sushi", hint: "Gastronomía asiática", cat: "Comida" },
      { word: "Bombero", hint: "Emergencias", cat: "Profesiones" },
      { word: "Paraguas", hint: "Clima", cat: "Objetos" },
      { word: "Gimnasio", hint: "Deporte", cat: "Lugares" },
      { word: "Chocolate", hint: "Dulce", cat: "Comida" },
      { word: "Astronauta", hint: "Espacio", cat: "Profesiones" },
      { word: "Cine", hint: "Ocio", cat: "Lugares" },
      { word: "Dinosaurio", hint: "Prehistoria", cat: "Animales" },
      { word: "Cafetera", hint: "Desayuno", cat: "Objetos" },
      { word: "Supermercado", hint: "Compras", cat: "Lugares" },
      { word: "Pirata", hint: "Mar", cat: "Personajes" },
      { word: "Hamburguesa", hint: "Comida rápida", cat: "Comida" },
      { word: "Hospital", hint: "Salud", cat: "Lugares" },
      { word: "Bicicleta", hint: "Transporte", cat: "Objetos" },
      { word: "Pingüino", hint: "Frío", cat: "Animales" },
      { word: "Discoteca", hint: "Fiesta", cat: "Lugares" },
      { word: "Reloj", hint: "Tiempo", cat: "Objetos" },
      { word: "Croqueta", hint: "Tapas", cat: "Comida" },
      { word: "Mago", hint: "Espectáculo", cat: "Profesiones" },
      { word: "Montaña Rusa", hint: "Adrenalina", cat: "Lugares" },
      { word: "Smartphone", hint: "Tecnología", cat: "Objetos" }
    ],

    most_likely: [
      { text: "¿Quién es más probable que llegue tarde a su propia boda?", spicy: false },
      { text: "¿Quién es más probable que sobreviva primero a un apocalipsis zombi?", spicy: false },
      { text: "¿Quién es más probable que se haga famoso por un meme viral?", spicy: false },
      { text: "¿Quién es más probable que pierda el móvil teniéndolo en la mano?", spicy: false },
      { text: "¿Quién es más probable que se gaste todo el sueldo en una noche?", spicy: false },
      { text: "¿Quién es más probable que acabe hablando con desconocidos a las 4 AM?", spicy: false },
      { text: "¿Quién es más probable que olvide el cumpleaños de su mejor amigo?", spicy: false },
      { text: "¿Quién es más probable que se ría en el momento más serio posible?", spicy: false },
      { text: "¿Quién es más probable que monte un negocio millonario por accidente?", spicy: false },
      { text: "¿Quién es más probable que adopte 5 perros sin avisar a nadie?", spicy: false },
      { text: "¿Quién es más probable que haga trampa en un juego de mesa y lo niegue a muerte?", spicy: false },
      { text: "¿Quién es más probable que se duerma viendo una película de acción?", spicy: false },
      { text: "¿Quién es más probable que envíe un mensaje al grupo equivocado?", spicy: false },
      { text: "¿Quién es más probable que cante en la ducha como si estuviera en un estadio?", spicy: false },
      { text: "¿Quién es más probable que vuelva con su ex después de decir 'jamás'?", spicy: true },
      { text: "¿Quién es más probable que mande un audio de 4 minutos borracho?", spicy: true },
      { text: "¿Quién es más probable que ligue sin darse cuenta?", spicy: true },
      { text: "¿Quién es más probable que acabe en otra ciudad tras salir 'solo a tomar una'?", spicy: true },
      { text: "¿Quién es más probable que tenga un crush secreto en esta sala?", spicy: true },
      { text: "¿Quién es más probable que diga 'yo controlo' justo antes de liarla?", spicy: true },
      { text: "¿Quién es más probable que publique una historia de la que se arrepienta mañana?", spicy: true },
      { text: "¿Quién es más probable que se cuele en una fiesta VIP?", spicy: false }
    ],

    pinturillo: [
      { word: "Gato", diff: "Fácil" },
      { word: "Pizza", diff: "Fácil" },
      { word: "Cohete", diff: "Fácil" },
      { word: "Paraguas", diff: "Fácil" },
      { word: "Castillo", diff: "Fácil" },
      { word: "Helado", diff: "Fácil" },
      { word: "Fantasma", diff: "Fácil" },
      { word: "Bicicleta", diff: "Fácil" },
      { word: "Volcán", diff: "Medio" },
      { word: "Submarino", diff: "Medio" },
      { word: "Guitarra eléctrica", diff: "Medio" },
      { word: "Unicornio", diff: "Medio" },
      { word: "Astronauta", diff: "Medio" },
      { word: "Sirena", diff: "Medio" },
      { word: "Cactus", diff: "Fácil" },
      { word: "Pingüino", diff: "Fácil" },
      { word: "Hoguera", diff: "Fácil" },
      { word: "Tiburón", diff: "Fácil" },
      { word: "Faro", diff: "Medio" },
      { word: "Dinosaurio", diff: "Medio" },
      { word: "Robot", diff: "Fácil" },
      { word: "Hamburguesa", diff: "Fácil" },
      { word: "Arcoíris", diff: "Fácil" },
      { word: "Pulpo", diff: "Medio" },
      { word: "Montaña rusa", diff: "Difícil" },
      { word: "Mago", diff: "Medio" },
      { word: "Pirata", diff: "Medio" },
      { word: "Cafetera", diff: "Medio" },
      { word: "Espada láser", diff: "Medio" },
      { word: "Avión de papel", diff: "Fácil" },
      { word: "Pez globo", diff: "Medio" },
      { word: "Rascacielos", diff: "Medio" }
    ],

    drink: [
      { kind: "yo_nunca", text: "Yo nunca he fingido estar dormido para evitar hablar con alguien.", sips: 2, level: 1 },
      { kind: "yo_nunca", text: "Yo nunca he mirado el móvil de otra persona a escondidas.", sips: 2, level: 2 },
      { kind: "yo_nunca", text: "Yo nunca he salido 'de tranqui' y vuelto a casa de día.", sips: 2, level: 1 },
      { kind: "yo_nunca", text: "Yo nunca he enviado un mensaje del que me arrepentí al segundo siguiente.", sips: 2, level: 1 },
      { kind: "yo_nunca", text: "Yo nunca he besado a alguien cuyo nombre olvidé.", sips: 3, level: 3 },
      { kind: "yo_nunca", text: "Yo nunca me he colado en una cola o en una fiesta.", sips: 2, level: 2 },
      { kind: "yo_nunca", text: "Yo nunca he mentido diciendo 'ya estoy saliendo' estando en pijama.", sips: 1, level: 1 },
      { kind: "mas_probable", text: "¿Quién es más probable que acabe pidiendo kebab a las 5 AM? El más votado bebe.", sips: 2, level: 1 },
      { kind: "mas_probable", text: "¿Quién es más probable que mande un mensaje a su ex esta noche? El más votado bebe.", sips: 3, level: 3 },
      { kind: "mas_probable", text: "¿Quién es más probable que sea el primero en caer hoy? El más votado bebe.", sips: 2, level: 2 },
      { kind: "mas_probable", text: "¿Quién tiene peor aguante bebiendo? El más votado reparte 2 tragos.", sips: 2, level: 2 },
      { kind: "verdad_o_trago", text: "Cuenta la mayor vergüenza que pasaste este año... ¡o bebe 3 tragos!", sips: 3, level: 2 },
      { kind: "verdad_o_trago", text: "Enseña la última foto de tu galería a todos... ¡o bebe 3 tragos!", sips: 3, level: 2 },
      { kind: "verdad_o_trago", text: "Di quién de esta sala liga mejor... ¡o bebe 2 tragos!", sips: 2, level: 1 },
      { kind: "verdad_o_trago", text: "Confiesa una mentira que le hayas dicho a alguien presente... ¡o bebe 4 tragos!", sips: 4, level: 3 },
      { kind: "reto", text: "¡BRINDIS EXPRESS! El último en pulsar el botón en su móvil bebe 2 tragos.", sips: 2, level: 1, interactive: "speed_last" },
      { kind: "reto", text: "¡REFLEJOS DE PREVIA! El PRIMERO en pulsar el botón reparte 3 tragos a quien quiera.", sips: 3, level: 2, interactive: "speed_first" },
      { kind: "reto", text: "Regla del Rey: Durante las próximas 2 rondas nadie puede decir 'SÍ' ni 'NO'. Quien falle bebe 2 tragos.", sips: 2, level: 2 },
      { kind: "reto", text: "Todos los que lleven algo de color NEGRO beben 1 trago.", sips: 1, level: 1 },
      { kind: "reto", text: "Todos los que tengan menos del 50% de batería en el móvil beben 2 tragos.", sips: 2, level: 1 },
      { kind: "reto", text: "Cascada rápida: ¡Todos brindan y beben 1 trago por la fiesta!", sips: 1, level: 1 },
      { kind: "reto", text: "¡DUELO DE PULSADOR! El último en tocar su pantalla se toma 3 tragos.", sips: 3, level: 3, interactive: "speed_last" }
    ]
  };

  class ContentStore {
    constructor() {
      this.custom = {
        buzz: [],
        impostor: [],
        most_likely: [],
        pinturillo: [],
        drink: [],
      };
      this.suggestions = [];
      this.settings = {
        masterVol: 80,
        sfxVol: 85,
        musicVol: 35,
        musicEnabled: true,
        roundSpeed: "normal", // fast | normal | relaxed
        theme: "neon",        // neon | retro | sunset
        spicyFilter: false,   // true = family friendly (hide spicy)
        githubRepo: "salbidea/Partydea",
        suggestionsWebhook: "",
      };
      this.onChange = null;
    }

    async load(serverConfig = {}) {
      // Load from localStorage first as fast fallback
      try {
        const ls = JSON.parse(localStorage.getItem("partydea_store_v1") || "null");
        if (ls) this._mergeState(ls);
      } catch (_) {}

      // Then sync from server /api/storage
      try {
        const res = await fetch("/api/storage");
        if (res.ok) {
          const data = await res.json();
          this._mergeState(data);
        }
      } catch (_) {}

      if (serverConfig.githubRepo && (!this.settings.githubRepo || this.settings.githubRepo === "salbidea/Partydea")) {
        this.settings.githubRepo = serverConfig.githubRepo;
      }
      if (serverConfig.suggestionsWebhook && !this.settings.suggestionsWebhook) {
        this.settings.suggestionsWebhook = serverConfig.suggestionsWebhook;
      }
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
            this.custom[key] = data.customContent[key];
          }
        }
      }
      if (Array.isArray(data.suggestions)) {
        this.suggestions = data.suggestions;
      }
    }

    async persist() {
      const payload = {
        settings: this.settings,
        customContent: this.custom,
        suggestions: this.suggestions,
      };
      try {
        localStorage.setItem("partydea_store_v1", JSON.stringify(payload));
      } catch (_) {}
      try {
        await fetch("/api/storage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch (_) {}
      this._notify();
    }

    _notify() {
      if (typeof this.onChange === "function") this.onChange();
    }

    getPool(gameKey) {
      const base = DEFAULT_CONTENT[gameKey] || [];
      const extra = this.custom[gameKey] || [];
      let merged = [...extra, ...base];
      if (gameKey === "most_likely" && this.settings.spicyFilter) {
        merged = merged.filter((x) => !x.spicy);
      }
      return merged;
    }

    async addCustomItem(gameKey, item) {
      if (!this.custom[gameKey]) return false;
      const entry = {
        ...item,
        id: "u_" + Date.now() + "_" + Math.floor(Math.random() * 999),
        custom: true,
        createdAt: new Date().toISOString(),
      };
      this.custom[gameKey].unshift(entry);
      await this.persist();
      return entry;
    }

    async removeCustomItem(gameKey, id) {
      if (!this.custom[gameKey]) return;
      this.custom[gameKey] = this.custom[gameKey].filter((x) => x.id !== id);
      await this.persist();
    }

    getAllCustomFlat() {
      const out = [];
      for (const [game, items] of Object.entries(this.custom)) {
        for (const item of items) out.push({ game, ...item });
      }
      return out;
    }

    async addSuggestion({ game, author, text }) {
      const entry = {
        id: "sug_" + Date.now(),
        game: game || "general",
        author: author || "Anónimo",
        text: String(text || "").trim(),
        createdAt: new Date().toLocaleString("es-ES"),
        sentRemote: false,
      };
      if (!entry.text) return { ok: false, error: "Vacío" };

      // Attempt remote webhook delivery (Discord / Formspree / custom JSON endpoint)
      const webhook = (this.settings.suggestionsWebhook || "").trim();
      if (webhook) {
        try {
          const isDiscord = webhook.includes("discord.com/api/webhooks");
          const body = isDiscord
            ? {
                content: `🎉 **Nueva sugerencia para Partydea**\n**Juego:** ${entry.game}\n**Autor:** ${entry.author}\n**Contenido:** ${entry.text}`,
              }
            : entry;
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

    buildGithubIssueUrl(game, text, author) {
      const repo = (this.settings.githubRepo || "salbidea/Partydea").trim();
      const title = encodeURIComponent(`[Sugerencia ${game}] ${(text || "").slice(0, 60)}`);
      const body = encodeURIComponent(
        `### Sugerencia de contenido para Partydea\n- **Juego:** ${game}\n- **Enviado por:** ${author || "Jugador"}\n- **Propuesta:**\n\n${text || ""}\n`
      );
      return `https://github.com/${repo}/issues/new?labels=sugerencia&title=${title}&body=${body}`;
    }
  }

  window.PartyContent = new ContentStore();
})();
