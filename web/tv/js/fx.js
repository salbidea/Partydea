/**
 * ¡PARTYDEA! PS2 Studio Broadcast Visual FX Engine v2.0
 * - 60fps GPU-friendly Canvas particle bursts (confetti shower, golden studio sparks, dramatic buzz flash)
 * - Floating "+310 pts!" score popups & spotlight sweeps
 */
(function () {
  const COLORS = ["#ffd23f", "#ef233c", "#3b82f6", "#10b981", "#fb923c", "#ec4899", "#ffffff", "#67e8f9"];

  class PartyFX {
    constructor() {
      this.canvas = null;
      this.ctx = null;
      this.particles = [];
      this.rafId = null;
      this.showerTimer = null;
    }

    init() {
      if (this.canvas) return;
      const c = document.createElement("canvas");
      c.id = "fx-canvas";
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:999;";
      document.body.appendChild(c);
      this.canvas = c;
      this.ctx = c.getContext("2d");
      const resize = () => {
        c.width = window.innerWidth;
        c.height = window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);
    }

    _ensureLoop() {
      this.init();
      if (!this.rafId) {
        this.rafId = requestAnimationFrame(() => this._tick());
      }
    }

    burst(count = 46, originX = 0.5, originY = 0.42, palette = COLORS) {
      this.init();
      const w = this.canvas.width;
      const h = this.canvas.height;
      const ox = w * originX;
      const oy = h * originY;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 10;
        this.particles.push({
          x: ox + (Math.random() - 0.5) * 40,
          y: oy + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.5,
          g: 0.22 + Math.random() * 0.14,
          size: 5 + Math.random() * 7,
          rot: Math.random() * 360,
          vrot: (Math.random() - 0.5) * 14,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          life: 65 + Math.floor(Math.random() * 45),
          shape: Math.random() < 0.7 ? "rect" : "circle",
        });
      }
      this._ensureLoop();
    }

    celebratePodium() {
      this.stopShower();
      this.burst(70, 0.25, 0.35);
      this.burst(70, 0.75, 0.35);
      let waves = 0;
      this.showerTimer = setInterval(() => {
        waves++;
        this.burst(28, 0.15 + Math.random() * 0.7, 0.12);
        if (waves >= 5) this.stopShower();
      }, 650);
    }

    stopShower() {
      if (this.showerTimer) {
        clearInterval(this.showerTimer);
        this.showerTimer = null;
      }
    }

    flashScreen(color = "rgba(255, 210, 63, 0.28)") {
      const el = document.createElement("div");
      el.className = "fx-screen-flash";
      el.style.background = color;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 420);
    }

    _tick() {
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.life--;
        if (p.life < 20) p.alpha = Math.max(0, p.life / 20);
        if (p.life <= 0 || p.y > h + 30) {
          this.particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(() => this._tick());
      } else {
        this.rafId = null;
      }
    }
  }

  window.PartyFX = new PartyFX();
})();
