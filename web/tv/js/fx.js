/**
 * ¡PARTYDEA! Android TV-Optimized Broadcast Visual FX Engine v3.0
 * - Renders to a lightweight capped backing buffer (max 640x360, CSS-scaled 100%) -> 4x-9x faster on Android TV GPUs!
 * - Zero ctx.save()/restore() per particle, capped particle budget (max 36), automatic pause during Reflex modal.
 */
(function () {
  const COLORS = ["#ffd23f", "#ef233c", "#3b82f6", "#10b981", "#fb923c", "#ec4899", "#ffffff", "#67e8f9"];
  const MAX_PARTICLES = 36;

  class PartyFX {
    constructor() {
      this.canvas = null;
      this.ctx = null;
      this.particles = [];
      this.ambient = [];
      this.ambientOn = false;
      this.paused = false;
      this.rafId = null;
      this.showerTimer = null;
      this._lastFrameTs = 0;
    }

    init() {
      if (this.canvas) return;
      const c = document.createElement("canvas");
      c.id = "fx-canvas";
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:999;";
      document.body.appendChild(c);
      this.canvas = c;
      this.ctx = c.getContext("2d", { alpha: true, desynchronized: true }) || c.getContext("2d");
      const resize = () => {
        // Cap internal resolution to 640x360 so even 4K/low-GPU Android TV sticks stay 60fps
        const scale = Math.min(0.5, 640 / Math.max(1, window.innerWidth));
        c.width = Math.max(320, Math.round(window.innerWidth * scale));
        c.height = Math.max(180, Math.round(window.innerHeight * scale));
        if (this.ambient.length === 0) this._seedAmbient();
      };
      resize();
      window.addEventListener("resize", resize);
    }

    _seedAmbient() {
      const w = this.canvas ? this.canvas.width : 640;
      const h = this.canvas ? this.canvas.height : 360;
      const palette = ["rgba(255,210,63,", "rgba(103,232,249,", "rgba(251,146,60,", "rgba(255,255,255,"];
      this.ambient = Array.from({ length: 12 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.4 + Math.random() * 2.6,
        vy: -0.14 - Math.random() * 0.22,
        vx: (Math.random() - 0.5) * 0.14,
        phase: Math.random() * Math.PI * 2,
        colorPrefix: palette[Math.floor(Math.random() * palette.length)],
        baseAlpha: 0.16 + Math.random() * 0.2,
      }));
    }

    setAmbient(enabled) {
      this.ambientOn = Boolean(enabled);
      if (this.ambientOn && !this.paused) {
        this.init();
        if (this.ambient.length === 0) this._seedAmbient();
        this._ensureLoop();
      }
    }

    /** Immediately clears and pauses all canvas rendering (e.g., during Reflex Alert for zero TV lag) */
    setPaused(paused) {
      this.paused = Boolean(paused);
      if (this.paused) {
        this.stopShower();
        this.particles.length = 0;
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        if (this.ctx && this.canvas) {
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
      } else if (this.ambientOn) {
        this._ensureLoop();
      }
    }

    _ensureLoop() {
      if (this.paused) return;
      this.init();
      if (!this.rafId) {
        this._lastFrameTs = 0;
        this.rafId = requestAnimationFrame((ts) => this._tick(ts));
      }
    }

    burst(count = 28, originX = 0.5, originY = 0.42, palette = COLORS) {
      if (this.paused) return;
      this.init();
      const w = this.canvas.width;
      const h = this.canvas.height;
      const ox = w * originX;
      const oy = h * originY;
      // Lightweight particle budget for Android TV smoothness
      const scaled = Math.max(8, Math.min(26, Math.round(count * 0.55)));
      const room = Math.max(0, MAX_PARTICLES - this.particles.length);
      const toSpawn = Math.min(scaled, room);
      for (let i = 0; i < toSpawn; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.8 + Math.random() * 5.2;
        this.particles.push({
          x: ox + (Math.random() - 0.5) * 20,
          y: oy + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.1,
          g: 0.13 + Math.random() * 0.08,
          size: 3.2 + Math.random() * 3.8,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.25,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          life: 46 + Math.floor(Math.random() * 26),
        });
      }
      if (this.particles.length > 0) this._ensureLoop();
    }

    celebratePodium() {
      if (this.paused) return;
      this.stopShower();
      this.burst(28, 0.28, 0.35);
      this.burst(28, 0.72, 0.35);
      let waves = 0;
      this.showerTimer = setInterval(() => {
        waves++;
        this.burst(16, 0.2 + Math.random() * 0.6, 0.14);
        if (waves >= 3) this.stopShower();
      }, 750);
    }

    stopShower() {
      if (this.showerTimer) {
        clearInterval(this.showerTimer);
        this.showerTimer = null;
      }
    }

    flashScreen(color = "rgba(255, 210, 63, 0.26)") {
      const el = document.createElement("div");
      el.className = "fx-screen-flash";
      el.style.background = color;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 340);
    }

    _tick(ts) {
      if (this.paused) {
        this.rafId = null;
        return;
      }
      // Cap ambient-only refresh to ~30fps to save TV CPU/GPU
      const minGap = this.particles.length > 0 ? 15 : 32;
      if (this._lastFrameTs && ts - this._lastFrameTs < minGap) {
        this.rafId = requestAnimationFrame((t) => this._tick(t));
        return;
      }
      this._lastFrameTs = ts;

      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);

      // 1. Soft floating TV Studio ambient bokeh lights (only in Menu/Lobby!)
      if (this.ambientOn) {
        for (let i = 0; i < this.ambient.length; i++) {
          const a = this.ambient[i];
          a.x += a.vx + Math.sin(a.phase) * 0.1;
          a.y += a.vy;
          a.phase += 0.03;
          if (a.y < -8) { a.y = h + 8; a.x = Math.random() * w; }
          if (a.x < -8) a.x = w + 8;
          if (a.x > w + 8) a.x = -8;
          const tw = 0.62 + 0.38 * Math.sin(a.phase * 1.4);
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fillStyle = `${a.colorPrefix}${(a.baseAlpha * tw).toFixed(2)})`;
          ctx.fill();
        }
      }

      // 2. Burst confetti (fast transform matrix without save/restore stack churn)
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.life--;
        if (p.life < 16) p.alpha = Math.max(0, p.life / 16);
        if (p.life <= 0 || p.y > h + 16) {
          this.particles.splice(i, 1);
          continue;
        }
        const cos = Math.cos(p.rot);
        const sin = Math.sin(p.rot);
        ctx.setTransform(cos, sin, -sin, cos, p.x, p.y);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size * 0.5, -p.size * 0.32, p.size, p.size * 0.64);
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;

      if (this.particles.length > 0 || this.ambientOn) {
        this.rafId = requestAnimationFrame((t) => this._tick(t));
      } else {
        this.rafId = null;
      }
    }
  }

  window.PartyFX = new PartyFX();
})();
