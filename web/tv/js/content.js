/**
 * Partydea Content Packs, Generational Filters, Custom Content CRUD & Suggestions Manager
 * - Rich Spanish general culture across ALL games
 * - Toggleable generational packs in Settings:
 *     genBoomer     (Boomer / Gen X — 60s-80s España)
 *     genMillennial (Millennial — 90s-2000s España)
 *     genZ          (Generación Z — 2010s-hoy España)
 *     genAlfa       (Generación Alfa — peques / gamers)
 */
(function () {
  const GEN_BADGES = {
    general: "🇪🇸 Cultura General",
    boomer: "📺 Gen Boomer / X",
    millennial: "💿 Gen Millennial",
    genz: "📱 Gen Z",
    alfa: "🎮 Gen Alfa",
  };

  const DEFAULT_CONTENT = {
    buzz: [
      // === CULTURA GENERAL ESPAÑOLA ===
      { q: "¿En qué ciudad española se encuentra la Alhambra?", options: ["Sevilla", "Córdoba", "Granada", "Toledo"], answer: 2, cat: "🇪🇸 España", gen: "general" },
      { q: "¿Cuál es el pico más alto de toda España?", options: ["Mulhacén", "Aneto", "Teide", "Torre Cerredo"], answer: 2, cat: "🇪🇸 Geografía", gen: "general" },
      { q: "¿Qué río pasa por la ciudad de Zaragoza?", options: ["Duero", "Tajo", "Ebro", "Guadalquivir"], answer: 2, cat: "🇪🇸 Geografía", gen: "general" },
      { q: "¿En qué año ganó la Selección Española su primer Mundial de fútbol masculino?", options: ["2008", "2010", "2012", "2014"], answer: 1, cat: "🇪🇸 Deporte", gen: "general" },
      { q: "¿Quién escribió 'Don Quijote de la Mancha'?", options: ["Lope de Vega", "Quevedo", "Miguel de Cervantes", "Góngora"], answer: 2, cat: "🇪🇸 Cultura", gen: "general" },
      { q: "¿Qué comunidad autónoma tiene como plato típico la fabada?", options: ["Galicia", "Cantabria", "Asturias", "Navarra"], answer: 2, cat: "🇪🇸 Gastronomía", gen: "general" },
      { q: "¿Cuántas provincias tiene España en total?", options: ["48", "50", "52", "46"], answer: 1, cat: "🇪🇸 Geografía", gen: "general" },
      { q: "¿De qué ciudad son las famosas fiestas de Las Fallas?", options: ["Alicante", "Valencia", "Castellón", "Murcia"], answer: 1, cat: "🇪🇸 Tradiciones", gen: "general" },
      { q: "¿Qué pintor español creó el famoso cuadro 'El Guernica'?", options: ["Salvador Dalí", "Francisco de Goya", "Pablo Picasso", "Velázquez"], answer: 2, cat: "🇪🇸 Arte", gen: "general" },
      { q: "¿Qué famoso acueducto romano de dos pisos sigue en pie en Castilla y León?", options: ["Mérida", "Segovia", "Tarragona", "Ávila"], answer: 1, cat: "🇪🇸 Historia", gen: "general" },
      { q: "¿Qué famoso queso español con Denominación de Origen se elabora con leche de oveja en La Mancha?", options: ["Cabrales", "Tetilla", "Manchego", "Idiazábal"], answer: 2, cat: "🇪🇸 Gastronomía", gen: "general" },
      { q: "¿Cuál es la fiesta tradicional de Pamplona famosa por sus encierros en julio?", options: ["El Pilar", "San Fermín", "La Tomatina", "San Isidro"], answer: 1, cat: "🇪🇸 Tradiciones", gen: "general" },
      { q: "¿Quién es el tenista español que ha ganado 14 veces Roland Garros?", options: ["Carlos Alcaraz", "David Ferrer", "Rafa Nadal", "Juan Carlos Ferrero"], answer: 2, cat: "🇪🇸 Deporte", gen: "general" },
      { q: "¿Qué bebida tradicional madrileña se suele acompañar con churros o porras?", options: ["Horchata", "Chocolate caliente", "Sidra", "Sangría"], answer: 1, cat: "🇪🇸 Gastronomía", gen: "general" },
      { q: "¿En qué año entró en circulación el euro físico en España?", options: ["1999", "2000", "2002", "2004"], answer: 2, cat: "🇪🇸 Historia", gen: "general" },
      { q: "¿Qué archipiélago español está formado por Mallorca, Menorca, Ibiza y Formentera?", options: ["Canarias", "Baleares", "Cíes", "Chafarinas"], answer: 1, cat: "🇪🇸 Geografía", gen: "general" },
      { q: "¿Cuál es el planeta más grande del sistema solar?", options: ["Saturno", "Júpiter", "Neptuno", "Urano"], answer: 1, cat: "Ciencia", gen: "general" },
      { q: "¿Cuántos huesos tiene aproximadamente el cuerpo humano adulto?", options: ["186", "206", "226", "256"], answer: 1, cat: "Ciencia", gen: "general" },
      { q: "¿Qué elemento químico tiene el símbolo 'Au'?", options: ["Plata", "Aluminio", "Oro", "Argón"], answer: 2, cat: "Ciencia", gen: "general" },
      { q: "¿Cuál es la capital de Australia?", options: ["Sídney", "Melbourne", "Canberra", "Brisbane"], answer: 2, cat: "Geografía", gen: "general" },
      { q: "¿Qué gas respiramos en mayor proporción en el aire?", options: ["Oxígeno", "CO2", "Nitrógeno", "Hidrógeno"], answer: 2, cat: "Ciencia", gen: "general" },
      { q: "¿Cuál es el animal terrestre más rápido del planeta?", options: ["León", "Guepardo", "Antílope", "Galgo"], answer: 1, cat: "Naturaleza", gen: "general" },

      // === GENERACIÓN BOOMER / X (España 60s-80s) ===
      { q: "¿Quién era el entrañable pescador de 'Verano Azul' dueño de La Dorada?", options: ["Tito", "Chanquete", "Piraña", "Pancho"], answer: 1, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Cómo se llamaba la famosa calabaza mascota del concurso 'Un, dos, tres... responda otra vez'?", options: ["Ruperta", "Botilde", "Chollo", "Pumuky"], answer: 0, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Cuántas pesetas valía antiguamente 'un duro' en España?", options: ["1 peseta", "5 pesetas", "25 pesetas", "100 pesetas"], answer: 1, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Cuál era la mascota oficial del Mundial de Fútbol de España 1982?", options: ["Cobi", "Curro", "Naranjito", "Fluvi"], answer: 2, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Qué famoso coche popular motorizó a millones de familias españolas en los años 60?", options: ["Renault 5", "Seat 600", "Citroën 2CV", "Seat Ibiza"], answer: 1, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Qué frase gritaba Joaquín Prat al arrancar 'El Precio Justo'?", options: ["¡A jugar!", "¡Premio gordo!", "¡Que gire la ruleta!", "¡Hasta luego Lucas!"], answer: 0, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Qué significaba decir que algo estaba 'fetén' o 'dabuten' en los 70 y 80?", options: ["Que era carísimo", "Que era genial / estupendo", "Que estaba roto", "Que daba vergüenza"], answer: 1, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Para qué se usaba un bolígrafo BIC con una cinta de casete?", options: ["Para borrarla", "Para rebobinar la cinta a mano", "Para limpiarla", "Para grabarla"], answer: 1, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Qué presentadora infantil decía 'Solo no puedes, con amigos sí' en 'La Bola de Cristal'?", options: ["Leticia Sabater", "Alaska", "Teresa Rabal", "Miliki"], answer: 1, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Qué grupo español cantaba 'Hoy no me puedo levantar' y 'Hijo de la Luna'?", options: ["Hombres G", "Mecano", "Radio Futura", "Duncan Dhu"], answer: 1, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Quién popularizó el grito '¿Cómo están ustedeeees?' en televisión?", options: ["Los Payasos de la Tele", "Martes y Trece", "Cruz y Raya", "Chiquito de la Calzada"], answer: 0, cat: "📺 Boomer / X", gen: "boomer" },
      { q: "¿Qué famosa actriz protagonizó la serie española 'Farmacia de Guardia' como Lourdes Cano?", options: ["Lina Morgan", "Concha Cuetos", "Ana Duato", "Carmen Maura"], answer: 1, cat: "📺 Boomer / X", gen: "boomer" },

      // === GENERACIÓN MILLENNIAL (España 90s-2000s) ===
      { q: "¿Qué red social española reinó entre los jóvenes antes de Instagram donde se subían fotos con etiquetas?", options: ["Fotolog", "Tuenti", "MySpace", "Hi5"], answer: 1, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿Qué frase mítica repetía Emilio Delgado (el portero) en 'Aquí no hay quien viva'?", options: ["¡Qué follón!", "Un poquito de por favor", "Váyase señor Cuesta", "No somos nadie"], answer: 1, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿Qué herramienta de MSN Messenger hacía temblar la pantalla del amigo si no contestaba?", options: ["Toque", "Zumbido", "Flash", "Aviso"], answer: 1, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿Qué presentador con capa aparecía en las Campanadas y presentaba 'El Grand Prix del Verano'?", options: ["Carlos Sobera", "Ramón García", "Jordi Hurtado", "Jesús Vázquez"], answer: 1, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿Quién ganó la primera edición de Operación Triunfo en 2001?", options: ["David Bisbal", "David Bustamante", "Rosa López", "Chenoa"], answer: 2, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿Qué programa de manualidades decía siempre 'El mejunje Art Attack'?", options: ["Megatrix", "Art Attack", "El Club Disney", "Bricomanía"], answer: 1, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿En qué serie española el final resultó ser todo un sueño de Diego Serrano?", options: ["El Internado", "Los Serrano", "Los Hombres de Paco", "Aída"], answer: 1, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿Qué mascota virtual en llavero había que alimentar y limpiar en los 90 para que no muriera?", options: ["Furby", "Tamagotchi", "Digivice", "Game Boy"], answer: 1, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿Qué serie adolescente transcurría en el instituto Zurbarán?", options: ["Al salir de clase", "Compañeros", "Física o Química", "Élite"], answer: 2, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿Qué significaba decir 'me da mazo de pereza' o 'lo va a petar'?", options: ["Poca pereza / fracasar", "Mucha pereza / triunfar", "Dormir / correr", "Nada especial"], answer: 1, cat: "💿 Millennial", gen: "millennial" },
      { q: "¿Cómo se llamaba la calle ficticia de 'Aquí no hay quien viva'?", options: ["Mirador de Montepinar", "Desengaño 21", "Calle Mayor 13", "Avenida del Paraíso"], answer: 1, cat: "💿 Millennial", gen: "millennial" },

      // === GENERACIÓN Z (España 2010s-hoy) ===
      { q: "En jerga Gen Z española, ¿qué significa 'Me renta'?", options: ["Me cuesta caro", "Me conviene / me parece buena idea", "Me aburre", "Me da vergüenza"], answer: 1, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Qué streamer español organiza cada año el evento de boxeo 'La Velada del Año'?", options: ["AuronPlay", "ElRubius", "Ibai Llanos", "TheGrefg"], answer: 2, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Qué significa decir que alguien está 'delulu'?", options: ["Muy cansado", "Ilusionado / viviendo en su mundo de fantasía", "Enfadado", "Triste"], answer: 1, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Qué cantante canario protagonizó con Bizarrap la famosísima 'BZRP Music Sessions #52' (Quédate)?", options: ["C. Tangana", "Quevedo", "Rels B", "Saiko"], answer: 1, cat: "📱 Gen Z", gen: "genz" },
      { q: "En redes sociales, ¿qué significa 'hacer ghosting' a alguien?", options: ["Bloquear su Wi-Fi", "Desaparecer y dejar de contestar sin explicación", "Asustarle en Halloween", "Copiarle las fotos"], answer: 1, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Qué significa la expresión 'PEC' usada por la Gen Z en España?", options: ["Por el camino", "Por el culo (algo buenísimo / brutal)", "Para empezar claro", "Poco entusiasmo"], answer: 1, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Cómo se llama la liga de fútbol 7 con cartas especiales creada por Piqué e Ibai?", options: ["Superliga", "Kings League", "Twitch Cup", "EuroStream"], answer: 1, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Qué significa llamar a alguien 'NPC' en un meme?", options: ["Muy inteligente", "Persona que actúa como personaje de relleno sin personalidad", "Campeón de videojuegos", "Mejor amigo"], answer: 1, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Qué artista catalana lanzó el álbum 'Motomami'?", options: ["Aitana", "Bad Gyal", "Rosalía", "Lola Índigo"], answer: 2, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Qué significa 'funar' a alguien en internet?", options: ["Hacerle un regalo", "Cancelar / criticar masivamente a alguien", "Seguirle en TikTok", "Invitarle a una partida"], answer: 1, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Qué serie española hizo famosas las máscaras de Dalí y los monos rojos?", options: ["Vis a Vis", "La Casa de Papel", "Élite", "Berlín"], answer: 1, cat: "📱 Gen Z", gen: "genz" },
      { q: "¿Cómo se llama la app española que usamos casi todos para pasarnos dinero al instante entre amigos?", options: ["PayPal", "Bizum", "Verse", "Revolut"], answer: 1, cat: "📱 Gen Z", gen: "genz" },

      // === GENERACIÓN ALFA (Opcional — activar en Ajustes) ===
      { q: "¿Qué videojuego de cubos tiene Creepers verdes que explotan al acercarse?", options: ["Roblox", "Minecraft", "Fortnite", "Terraria"], answer: 1, cat: "🎮 Gen Alfa", gen: "alfa" },
      { q: "¿Cómo se llama la moneda virtual oficial dentro de Roblox?", options: ["PaVos", "Robux", "Gemas", "V-Coins"], answer: 1, cat: "🎮 Gen Alfa", gen: "alfa" },
      { q: "¿Qué youtuber estadounidense es famoso por retos gigantes y regalar islas o dinero?", options: ["PewDiePie", "MrBeast", "Mikecrack", "Vegetta777"], answer: 1, cat: "🎮 Gen Alfa", gen: "alfa" },
      { q: "En jerga Gen Alfa, ¿qué significa tener 'Rizz'?", options: ["Tener sueño", "Tener labia / carisma para ligar", "Ser rápido corriendo", "Tener mucha suerte"], answer: 1, cat: "🎮 Gen Alfa", gen: "alfa" },
      { q: "¿En qué videojuego móvil de Supercell luchas con Brawlers como Shelly, Colt o El Primo?", options: ["Clash Royale", "Brawl Stars", "Among Us", "Stumble Guys"], answer: 1, cat: "🎮 Gen Alfa", gen: "alfa" },
    ],

    impostor: [
      // Cultura española y general
      { word: "Paella", hint: "Gastronomía española", cat: "🇪🇸 Comida", gen: "general" },
      { word: "Mercadona", hint: "Supermercado", cat: "🇪🇸 Lugares", gen: "general" },
      { word: "Churros", hint: "Desayuno / Merienda", cat: "🇪🇸 Comida", gen: "general" },
      { word: "Croqueta", hint: "Tapas de bar", cat: "🇪🇸 Comida", gen: "general" },
      { word: "Feria de Abril", hint: "Fiesta andaluza", cat: "🇪🇸 Fiestas", gen: "general" },
      { word: "Sagrada Familia", hint: "Monumento en Barcelona", cat: "🇪🇸 Lugares", gen: "general" },
      { word: "Jamón Serrano", hint: "Embutido", cat: "🇪🇸 Comida", gen: "general" },
      { word: "Siesta", hint: "Costumbre española", cat: "🇪🇸 Vida", gen: "general" },
      { word: "Tortilla de patatas", hint: "Debate con o sin cebolla", cat: "🇪🇸 Comida", gen: "general" },
      { word: "Aeropuerto", hint: "Viajes", cat: "Lugares", gen: "general" },
      { word: "Guitarra", hint: "Música", cat: "Objetos", gen: "general" },
      { word: "Vampiro", hint: "Terror", cat: "Personajes", gen: "general" },
      { word: "Playa", hint: "Verano", cat: "Lugares", gen: "general" },
      { word: "Bombero", hint: "Emergencias", cat: "Profesiones", gen: "general" },
      { word: "Gimnasio", hint: "Deporte", cat: "Lugares", gen: "general" },
      { word: "Astronauta", hint: "Espacio", cat: "Profesiones", gen: "general" },
      { word: "Discoteca", hint: "Fiesta", cat: "Lugares", gen: "general" },
      // Generacionales
      { word: "Seat 600", hint: "Coche clásico español", cat: "📺 Boomer / X", gen: "boomer" },
      { word: "Peseta", hint: "Moneda antigua", cat: "📺 Boomer / X", gen: "boomer" },
      { word: "Naranjito", hint: "Mascota del Mundial 82", cat: "📺 Boomer / X", gen: "boomer" },
      { word: "Cinta VHS", hint: "Ver películas en casa", cat: "📺 Boomer / X", gen: "boomer" },
      { word: "Tuenti", hint: "Red social antigua", cat: "💿 Millennial", gen: "millennial" },
      { word: "Grand Prix", hint: "Programa de verano con vaquilla", cat: "💿 Millennial", gen: "millennial" },
      { word: "Tamagotchi", hint: "Mascota de bolsillo", cat: "💿 Millennial", gen: "millennial" },
      { word: "Desengaño 21", hint: "Comunidad de vecinos", cat: "💿 Millennial", gen: "millennial" },
      { word: "Bizum", hint: "Pagos entre amigos", cat: "📱 Gen Z", gen: "genz" },
      { word: "La Velada", hint: "Evento de streamers", cat: "📱 Gen Z", gen: "genz" },
      { word: "TikTok", hint: "Vídeos cortos", cat: "📱 Gen Z", gen: "genz" },
      { word: "Kings League", hint: "Fútbol con cartas", cat: "📱 Gen Z", gen: "genz" },
      { word: "Minecraft", hint: "Juego de bloques", cat: "🎮 Gen Alfa", gen: "alfa" },
      { word: "Brawl Stars", hint: "Juego móvil de arena", cat: "🎮 Gen Alfa", gen: "alfa" },
    ],

    most_likely: [
      { text: "¿Quién es más probable que pida un Bizum de 0,50 €?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que defienda a muerte la tortilla CON cebolla (o SIN cebolla) hasta discutir?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que llegue tarde a su propia boda?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que sobreviva primero a un apocalipsis zombi?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que pierda el móvil teniéndolo en la mano?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que acabe bailando 'Paquito el Chocolatero' el primero en una verbena?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que haga trampa en un juego de mesa y lo niegue a muerte?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que envíe un mensaje al grupo de WhatsApp equivocado?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que se duerma en la siesta y se despierte sin saber qué año es?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que acabe hablando con desconocidos a las 4 AM?", spicy: false, gen: "general" },
      { text: "¿Quién es más probable que diga 'en mis tiempos esto no pasaba'?", spicy: false, gen: "boomer" },
      { text: "¿Quién es más probable que siga pasando precios a pesetas en su cabeza?", spicy: false, gen: "boomer" },
      { text: "¿Quién es más probable que aún se sepa de memoria la sintonía del Grand Prix?", spicy: false, gen: "millennial" },
      { text: "¿Quién es más probable que cite frases de 'Aquí no hay quien viva' en la vida real?", spicy: false, gen: "millennial" },
      { text: "¿Quién es más probable que diga 'literal', 'bro' o 'me renta' en cada frase?", spicy: false, gen: "genz" },
      { text: "¿Quién es más probable que se haga viral en TikTok sin querer?", spicy: false, gen: "genz" },
      { text: "¿Quién es más probable que tenga un ataque de 'delulu' esta semana?", spicy: false, gen: "genz" },
      { text: "¿Quién es más probable que se gaste toda la paga en Robux o skins de Fortnite?", spicy: false, gen: "alfa" },
      { text: "¿Quién es más probable que vuelva con su ex después de decir 'jamás'?", spicy: true, gen: "general" },
      { text: "¿Quién es más probable que mande un audio de 4 minutos borracho?", spicy: true, gen: "general" },
      { text: "¿Quién es más probable que ligue sin darse cuenta?", spicy: true, gen: "general" },
      { text: "¿Quién es más probable que diga 'yo controlo' justo antes de liarla?", spicy: true, gen: "general" },
    ],

    pinturillo: [
      { word: "Paella", diff: "Fácil", gen: "general" },
      { word: "Churro con chocolate", diff: "Fácil", gen: "general" },
      { word: "Sagrada Familia", diff: "Difícil", gen: "general" },
      { word: "Botijo", diff: "Medio", gen: "general" },
      { word: "Abanico", diff: "Fácil", gen: "general" },
      { word: "Bombo de la lotería", diff: "Medio", gen: "general" },
      { word: "Tortilla de patatas", diff: "Fácil", gen: "general" },
      { word: "Gato", diff: "Fácil", gen: "general" },
      { word: "Pizza", diff: "Fácil", gen: "general" },
      { word: "Cohete", diff: "Fácil", gen: "general" },
      { word: "Paraguas", diff: "Fácil", gen: "general" },
      { word: "Castillo", diff: "Fácil", gen: "general" },
      { word: "Fantasma", diff: "Fácil", gen: "general" },
      { word: "Volcán", diff: "Medio", gen: "general" },
      { word: "Submarino", diff: "Medio", gen: "general" },
      { word: "Guitarra española", diff: "Medio", gen: "general" },
      { word: "Astronauta", diff: "Medio", gen: "general" },
      { word: "Cactus", diff: "Fácil", gen: "general" },
      { word: "Pingüino", diff: "Fácil", gen: "general" },
      { word: "Tiburón", diff: "Fácil", gen: "general" },
      { word: "Robot", diff: "Fácil", gen: "general" },
      { word: "Naranjito", diff: "Medio", gen: "boomer" },
      { word: "Casete", diff: "Fácil", gen: "boomer" },
      { word: "Seat 600", diff: "Medio", gen: "boomer" },
      { word: "Tamagotchi", diff: "Medio", gen: "millennial" },
      { word: "Vaquilla", diff: "Medio", gen: "millennial" },
      { word: "Game Boy", diff: "Fácil", gen: "millennial" },
      { word: "Máscara de Dalí", diff: "Medio", gen: "genz" },
      { word: "Guante de boxeo", diff: "Fácil", gen: "genz" },
      { word: "Creeper", diff: "Fácil", gen: "alfa" },
    ],

    drink: [
      { kind: "yo_nunca", text: "Yo nunca he salido 'solo a tomar una caña' y he vuelto a casa de día.", sips: 2, level: 1, gen: "general" },
      { kind: "yo_nunca", text: "Yo nunca he hecho un Bizum de madrugada para pagar un kebab o una pizza.", sips: 2, level: 1, gen: "general" },
      { kind: "yo_nunca", text: "Yo nunca he cantado 'Paquito el Chocolatero' o 'Mi Gran Noche' dándolo todo.", sips: 2, level: 1, gen: "general" },
      { kind: "yo_nunca", text: "Yo nunca he fingido estar dormido para evitar hablar con alguien.", sips: 2, level: 1, gen: "general" },
      { kind: "yo_nunca", text: "Yo nunca he mirado el móvil de otra persona a escondidas.", sips: 2, level: 2, gen: "general" },
      { kind: "yo_nunca", text: "Yo nunca he enviado un WhatsApp del que me arrepentí al segundo siguiente.", sips: 2, level: 1, gen: "general" },
      { kind: "yo_nunca", text: "Yo nunca he besado a alguien cuyo nombre olvidé.", sips: 3, level: 3, gen: "general" },
      { kind: "yo_nunca", text: "Yo nunca me he colado en una cola o en una discoteca.", sips: 2, level: 2, gen: "general" },
      { kind: "mas_probable", text: "¿Quién es más probable que acabe pidiendo kebab a las 5 AM? El más votado bebe.", sips: 2, level: 1, gen: "general" },
      { kind: "mas_probable", text: "¿Quién es más probable que mande un mensaje a su ex esta noche? El más votado bebe.", sips: 3, level: 3, gen: "general" },
      { kind: "mas_probable", text: "¿Quién es más probable que sea el primero en caer hoy? El más votado bebe.", sips: 2, level: 2, gen: "general" },
      { kind: "verdad_o_trago", text: "Cuenta la mayor vergüenza que pasaste este año... ¡o bebe 3 tragos!", sips: 3, level: 2, gen: "general" },
      { kind: "verdad_o_trago", text: "Enseña la última foto de tu galería a todos... ¡o bebe 3 tragos!", sips: 3, level: 2, gen: "general" },
      { kind: "verdad_o_trago", text: "Di quién de esta sala liga mejor... ¡o bebe 2 tragos!", sips: 2, level: 1, gen: "general" },
      { kind: "verdad_o_trago", text: "Confiesa una mentira que le hayas dicho a alguien presente... ¡o bebe 4 tragos!", sips: 4, level: 3, gen: "general" },
      { kind: "reto", text: "¡BRINDIS EXPRESS! El último en pulsar el botón en su móvil bebe 2 tragos.", sips: 2, level: 1, interactive: "speed_last", gen: "general" },
      { kind: "reto", text: "¡REFLEJOS DE PREVIA! El PRIMERO en pulsar el botón reparte 3 tragos a quien quiera.", sips: 3, level: 2, interactive: "speed_first", gen: "general" },
      { kind: "reto", text: "Regla del Rey: Durante las próximas 2 rondas nadie puede decir 'SÍ' ni 'NO'. Quien falle bebe 2 tragos.", sips: 2, level: 2, gen: "general" },
      { kind: "reto", text: "Todos los que tengan menos del 50% de batería en el móvil beben 2 tragos.", sips: 2, level: 1, gen: "general" },
      { kind: "reto", text: "Cascada rápida: ¡Todos brindan y beben 1 trago por la fiesta!", sips: 1, level: 1, gen: "general" },
      { kind: "reto", text: "¡DUELO DE PULSADOR! El último en tocar su pantalla se toma 3 tragos.", sips: 3, level: 3, interactive: "speed_last", gen: "general" },
    ],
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
        musicVol: 40,
        musicEnabled: true,
        roundSpeed: "normal",
        theme: "neon",
        spicyFilter: false,
        // Generational packs (toggleable from Settings!)
        genBoomer: true,
        genMillennial: true,
        genZ: true,
        genAlfa: false,
        githubRepo: "salbidea/Partydea",
        suggestionsWebhook: "",
      };
      // Fixed non-editable app endpoints (webhook injected securely at APK build time)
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
        const res = await fetch("/api/storage");
        if (res.ok) {
          const data = await res.json();
          this._mergeState(data);
        }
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

    getPool(gameKey) {
      const base = (DEFAULT_CONTENT[gameKey] || []).filter((item) => this._isGenAllowed(item.gen));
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
        gen: "general",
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

      // Deliver directly to the configured Partydea Discord #sugerencias-contenido webhook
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

    buildGithubIssueUrl(game, text, author) {
      const repo = (this.githubRepo || "salbidea/Partydea").trim();
      const title = encodeURIComponent(`[Sugerencia ${game}] ${(text || "").slice(0, 60)}`);
      const body = encodeURIComponent(
        `### Sugerencia de contenido para Partydea\n- **Juego:** ${game}\n- **Enviado por:** ${author || "Jugador"}\n- **Propuesta:**\n\n${text || ""}\n`
      );
      return `https://github.com/${repo}/issues/new?labels=sugerencia&title=${title}&body=${body}`;
    }
  }

  window.PartyContent = new ContentStore();
})();
