/**
 * Partydea Smart TV D-Pad Navigation + Global 2-Second OK Long-Press Controller
 *
 * Features:
 * - Spatial 2D D-Pad navigation among `.focusable` elements inside the active scope/modal.
 * - Plays subtle move tick on focus shift, big confirm chime on OK click, back sound on Back.
 * - Holding OK (Enter / DPAD_CENTER / Space) for >= 2000ms triggers `onLongPressOk`
 *   globally across EVERY screen (opening the QR & Player Slots Reconnect Modal).
 * - Visual circular hold-progress indicator appears after 280ms so the user gets clear feedback.
 */
(function () {
  const HOLD_DURATION_MS = 2000;
  const SHOW_RING_AFTER_MS = 260;

  class DPadController {
    constructor() {
      this.currentEl = null;
      this.scopeSelector = "#screen-main";
      this.onBack = null;
      this.onLongPressOk = null;

      // Long-press state
      this.okDownAt = 0;
      this.okHolding = false;
      this.okLongTriggered = false;
      this.rafId = null;
      this.ringEl = null;
      this.ringCircle = null;

      this._bindEvents();
    }

    init({ onBack, onLongPressOk }) {
      this.onBack = onBack;
      this.onLongPressOk = onLongPressOk;
      this.ringEl = document.getElementById("ok-hold-indicator");
      this.ringCircle = document.getElementById("ok-hold-circle");
    }

    setScope(selector, focusFirst = true) {
      this.scopeSelector = selector;
      if (focusFirst) {
        requestAnimationFrame(() => this.focusFirst());
      }
    }

    getFocusableElements() {
      const scope = document.querySelector(this.scopeSelector);
      if (!scope) return [];
      const list = Array.from(scope.querySelectorAll(".focusable:not([disabled]):not(.hidden)"));
      return list.filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && getComputedStyle(el).visibility !== "hidden";
      });
    }

    focusFirst() {
      const els = this.getFocusableElements();
      if (els.length > 0) {
        const preferred = els.find((e) => e.dataset.autofocus === "true") || els[0];
        this.focus(preferred, false);
      }
    }

    focus(el, playSound = true) {
      if (!el) return;
      if (this.currentEl && this.currentEl !== el) {
        this.currentEl.classList.remove("focused");
      }
      const changed = this.currentEl !== el;
      this.currentEl = el;
      el.classList.add("focused");
      if (typeof el.focus === "function") {
        try {
          el.focus({ preventScroll: true });
        } catch (_) {}
      }
      const inScrollList = Boolean(
        el.closest(".modes-grid, .podium-list, .flip-rank-board, .triv-players-col, .draw-rank-list, .slots-list, .players-grid")
      );
      el.scrollIntoView({ block: inScrollList ? "center" : "nearest", inline: "nearest", behavior: "smooth" });
      if (changed && playSound && window.PartyAudio) {
        window.PartyAudio.playMove();
      }
      el.dispatchEvent(new CustomEvent("tvfocus", { bubbles: true }));
    }

    move(dir) {
      const els = this.getFocusableElements();
      if (els.length === 0) return;
      if (!this.currentEl || !els.includes(this.currentEl)) {
        this.focus(els[0], true);
        return;
      }

      // If focused element is a range slider or select-like stepper, Left/Right adjusts it!
      if ((dir === "left" || dir === "right") && this.currentEl.dataset.steppable === "true") {
        const delta = dir === "right" ? 1 : -1;
        this.currentEl.dispatchEvent(new CustomEvent("tvstep", { detail: { delta }, bubbles: true }));
        if (window.PartyAudio) window.PartyAudio.playMove();
        return;
      }

      const cur = this.currentEl.getBoundingClientRect();
      const cx = cur.left + cur.width / 2;
      const cy = cur.top + cur.height / 2;

      let best = null;
      let bestScore = Infinity;

      for (const el of els) {
        if (el === this.currentEl) continue;
        const r = el.getBoundingClientRect();
        const ex = r.left + r.width / 2;
        const ey = r.top + r.height / 2;
        const dx = ex - cx;
        const dy = ey - cy;

        let valid = false;
        let primary = 0;
        let secondary = 0;
        if (dir === "up" && dy < -8) {
          valid = true; primary = -dy; secondary = Math.abs(dx);
        } else if (dir === "down" && dy > 8) {
          valid = true; primary = dy; secondary = Math.abs(dx);
        } else if (dir === "left" && dx < -8) {
          valid = true; primary = -dx; secondary = Math.abs(dy);
        } else if (dir === "right" && dx > 8) {
          valid = true; primary = dx; secondary = Math.abs(dy);
        }

        if (valid) {
          const score = primary + secondary * 2.4;
          if (score < bestScore) {
            bestScore = score;
            best = el;
          }
        }
      }

      if (best) {
        this.focus(best, true);
      }
    }

    _isOkKey(e) {
      const k = e.key;
      const kc = e.keyCode;
      return k === "Enter" || k === " " || k === "Accept" || k === "Select" || kc === 13 || kc === 23 || kc === 66;
    }

    _isBackKey(e) {
      const k = e.key;
      const kc = e.keyCode;
      return k === "Escape" || k === "GoBack" || k === "BrowserBack" || kc === 27 || kc === 4 || (k === "Backspace" && !this._isTextInputFocused());
    }

    _isTextInputFocused() {
      const a = document.activeElement;
      return a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT");
    }

    startOkHold() {
      if (this.okHolding) return;
      this.okHolding = true;
      this.okLongTriggered = false;
      this.okDownAt = performance.now();
      const tick = () => {
        if (!this.okHolding) return;
        const elapsed = performance.now() - this.okDownAt;
        if (elapsed >= SHOW_RING_AFTER_MS && this.ringEl) {
          this.ringEl.classList.add("visible");
          const pct = Math.min(1, (elapsed - SHOW_RING_AFTER_MS) / (HOLD_DURATION_MS - SHOW_RING_AFTER_MS));
          if (this.ringCircle) {
            const circ = 2 * Math.PI * 34;
            this.ringCircle.style.strokeDashoffset = String(circ * (1 - pct));
          }
        }
        if (elapsed >= HOLD_DURATION_MS) {
          this.okLongTriggered = true;
          this.cancelOkHoldVisual();
          this.okHolding = false;
          if (window.PartyAudio) window.PartyAudio.playOverlayOpen();
          if (typeof this.onLongPressOk === "function") {
            this.onLongPressOk();
          }
          return;
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    endOkHold(triggerClickIfShort = true) {
      if (!this.okHolding) return;
      const wasLong = this.okLongTriggered;
      this.okHolding = false;
      this.cancelOkHoldVisual();
      if (!wasLong && triggerClickIfShort) {
        this.activateCurrent();
      }
    }

    cancelOkHoldVisual() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (this.ringEl) this.ringEl.classList.remove("visible");
      if (this.ringCircle) {
        const circ = 2 * Math.PI * 34;
        this.ringCircle.style.strokeDashoffset = String(circ);
      }
    }

    activateCurrent() {
      if (!this.currentEl) return;
      if (window.PartyAudio) window.PartyAudio.playSelect();
      this.currentEl.classList.add("pressed");
      setTimeout(() => this.currentEl && this.currentEl.classList.remove("pressed"), 140);
      this.currentEl.click();
    }

    _bindEvents() {
      window.addEventListener("keydown", (e) => {
        if (window.PartyAudio) window.PartyAudio.ensureContext();

        // Allow typing naturally when inside an actual text input
        if (this._isTextInputFocused() && e.key !== "Escape" && e.key !== "ArrowDown" && e.key !== "ArrowUp") {
          return;
        }

        if (this._isOkKey(e)) {
          e.preventDefault();
          if (!e.repeat) {
            this.startOkHold();
          }
          return;
        }

        if (this._isBackKey(e)) {
          e.preventDefault();
          this.endOkHold(false);
          if (window.PartyAudio) window.PartyAudio.playBack();
          if (typeof this.onBack === "function") this.onBack();
          return;
        }

        if (e.key === "ArrowUp" || e.keyCode === 38 || e.keyCode === 19) {
          e.preventDefault();
          this.move("up");
        } else if (e.key === "ArrowDown" || e.keyCode === 40 || e.keyCode === 20) {
          e.preventDefault();
          this.move("down");
        } else if (e.key === "ArrowLeft" || e.keyCode === 37 || e.keyCode === 21) {
          e.preventDefault();
          this.move("left");
        } else if (e.key === "ArrowRight" || e.keyCode === 39 || e.keyCode === 22) {
          e.preventDefault();
          this.move("right");
        }
      });

      window.addEventListener("keyup", (e) => {
        if (this._isOkKey(e)) {
          e.preventDefault();
          this.endOkHold(true);
        }
      });

      window.addEventListener("blur", () => this.endOkHold(false));

      // Mouse hover / click support for PC testing & pointer remotes
      document.addEventListener("mouseover", (e) => {
        const target = e.target.closest(".focusable");
        if (target && this.getFocusableElements().includes(target)) {
          this.focus(target, true);
        }
      });
    }
  }

  const controller = new DPadController();
  window.PartyDPad = controller;

  // Native Android TV bridge hook (called from MainActivity.kt for hardware remote keys)
  window.PartyTVNativeKey = function (action) {
    if (window.PartyAudio) window.PartyAudio.ensureContext();
    if (action === "LONG_OK") {
      controller.endOkHold(false);
      if (window.PartyAudio) window.PartyAudio.playOverlayOpen();
      if (typeof controller.onLongPressOk === "function") controller.onLongPressOk();
    } else if (action === "OK_DOWN") {
      controller.startOkHold();
    } else if (action === "OK_UP") {
      controller.endOkHold(true);
    } else if (action === "BACK") {
      if (window.PartyAudio) window.PartyAudio.playBack();
      if (typeof controller.onBack === "function") controller.onBack();
    } else if (action === "UP") controller.move("up");
    else if (action === "DOWN") controller.move("down");
    else if (action === "LEFT") controller.move("left");
    else if (action === "RIGHT") controller.move("right");
  };
})();
