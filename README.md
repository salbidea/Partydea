# 🎉 Partydea — App Smart TV tipo "Party"

App de juegos sociales para **Android TV / Google TV / Fire TV** donde la TV muestra la partida y los jugadores conectan sus móviles en segundos escaneando un código **QR** (sin instalar nada en el móvil y con latencia ultrabaja por Wi-Fi local).

> **📺 Instalación directa en Smart TV / Fire TV (app Downloader):** escribe el código **`2164577`** (`https://aftv.news/2164577`). Descarga siempre la última versión automáticamente.
>
> **💬 Comunidad oficial de Discord:** https://discord.gg/A4yjngb2B

---

## ✨ Características principales

- **Mantén pulsado `OK` más de 2 segundos en cualquier pantalla**: despliega un panel emergente con el **código QR** y la **lista de jugadores activos y sus huecos**. Si alguien se desconecta, su puesto y puntuación quedan guardados para volver con un toque sin perder progreso.
- **Respuesta ultrarrápida desde el móvil**: servidor HTTP + WebSocket integrado dentro de la propia TV en red local (`pointerdown` instantáneo, sin retardos de servidores externos).
- **Animación de entrada y Menú Principal** con los 4 botones a la izquierda (`Jugar`, `Editor de contenido`, `Ayuda`, `Ajustes`), diseño visual interactivo a la derecha y efectos de sonido al mover y seleccionar.
- **7 Modos de Juego** con **pantalla común de inicio** (solo cambian nombre, icono y configuración rápida):
  1. ⚡ **Buzz! Pulsador Rápido** (reflejos al milisegundo + trivia + robo)
  2. 🕵️ **El Impostor** (palabra secreta en móvil + pista al impostor + votación)
  3. 👉 **¿Quién es más probable?** (votación secreta y gráficas animadas)
  4. 🐺 **Pueblo Duerme** (Lobo, Médico, Vidente, Aldeanos — noche y día guiados)
  5. 🎨 **Pinturillo / Gartic Phone** (dibujo en vivo en TV + variante Teléfono Roto)
  6. 🎰 **Popurrí** *(EXTRA)* — mezcla rápida de rondas de varios juegos + Dedos de Rayo
  7. 🍻 **Drink! Previas** *(EXTRA)* — Yo Nunca, Verdad o Trago, Más Probable y pulsadores de reflejos
- **Editor de contenido**:
  - **Añadir contenido** propio a cualquier juego (desde la TV o cómodamente desde el teclado de cualquier móvil conectado con el botón `✏️`).
  - **Sugerir contenido**: se guarda en la Bandeja local, se envía automáticamente a tu **Webhook de Discord / Formspree** si lo configuras en Ajustes, y genera un enlace/QR directo para abrirlo en **GitHub Issues**.
- **Ayuda paso a paso** interactiva con botón *Siguiente*.
- **Ajustes** con volúmenes independientes, tema visual, velocidad de rondas, filtro familiar +18 y **buscador/instalador automático de actualizaciones desde GitHub Releases**.

---

## 🖥️ Probar ahora mismo en tu PC (sin instalar nada)

Solo necesitas Python 3 (ya lo tienes instalado):

```powershell
python server.py
```

1. Abre en tu navegador (F11 pantalla completa): `http://localhost:8080/tv/`
   - Controles de teclado: **Flechas** = D-Pad, **Enter** = OK (**mantener > 2s** = abrir QR y huecos), **Esc** = Atrás.
2. Conecta tu móvil al mismo Wi-Fi y escanea el QR (o abre `http://<TU_IP_LAN>:8080/play` en otra pestaña).

---

## 📺 Subir a GitHub, generar la APK y código de 7 dígitos en Downloader

1. Crea un repositorio en GitHub (por ejemplo `salbidea/Partydea`) y sube esta carpeta:
   ```powershell
   git init
   git add .
   git commit -m "Primera versión de Partydea Smart TV"
   git branch -M main
   git remote add origin https://github.com/salbidea/Partydea.git
   git push -u origin main
   ```
2. Lanza la compilación automática de la APK en GitHub:
   - Opción A (etiqueta): `git tag v1.0.0` y `git push origin v1.0.0`
   - Opción B (manual): En tu repo ve a **Actions → Build & Release Partydea Android TV APK → Run workflow**.
3. En 2–3 minutos aparecerá tu **GitHub Release** con el archivo **`Partydea-latest.apk`**.
4. En la app **Downloader** de tu Smart TV / Fire TV, introduce el código corto **`2164577`** (`https://aftv.news/2164577`), que apunta de forma permanente a `https://github.com/salbidea/Partydea/releases/latest/download/Partydea-latest.apk`.
5. Para futuras versiones: solo haz push de un nuevo tag (ej. `v1.1.0`) y en tu TV entra en **Ajustes → Buscar actualizaciones → Descargar e Instalar APK**.

---

## 💡 Cómo recibir las "Sugerencias de contenido"

Tienes 3 vías integradas (puedes usar la que prefieras):
1. **Discord (recomendado, 100% automático y gratis)**: Crea un canal privado en tu servidor de Discord → *Ajustes del canal → Integraciones → Webhooks → Nuevo Webhook → Copiar URL* y pégala en **Ajustes → Webhook de Sugerencias** (o en `web/config.json`). Cada sugerencia llegará al instante a tu Discord.
2. **GitHub Issues**: Al enviar una sugerencia desde el móvil o TV, aparece un botón/QR que abre un Issue ya rellenado en `github.com/salbidea/Partydea/issues`.
3. **Bandeja local**: Todas las sugerencias quedan guardadas en la propia TV dentro de *Editor de contenido → Sugerir contenido*.
