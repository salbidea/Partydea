/**
 * Partydea Smart TV D-Pad Navigation + Global 2-Second OK Long-Press Controller v3.0
 *
 * Improvements:
 * - True Android TV FocusFinder-style 2-pass spatial navigation:
 *     * Pass 1 prioritizes candidates that actually overlap on the perpendicular axis (so wide buttons
 *       and stacked controls ALWAYS navigate cleanly Up/Down/Left/Right without jumping sideways!).
 *     * Pass 2 relaxes to a generous directional cone so Up/Down ALWAYS finds offset header/footer buttons
 *       like "← Menú" or "Siguiente".
 * - Click-to-edit mode (`data-click-edit="true"`): horizontal option selectors (like Advanced Menu)
 *   allow free Left/Right navigation between columns until you press OK to edit them!
 * - Holding OK (Enter / DPAD_CENTER / Space) for >= 2000ms triggers `onLongPressOk` globally.
 */
(function () {
  const HOLD_DURATION_MS = 2000;
  const SHOW_RING_AFTER_MS = 260;

  class DPadController {
    constructor() {
      this.currentEl = null;
      this.editingEl = null;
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
      this.exitEditMode();
      this.scopeSelector = selector;
      if (focusFirst) {
        requestAnimationFrame(() => this.focusFirst());
      }
    }

    exitEditMode() {
      if (this.editingEl) {
        this.editingEl.classList.remove("editing");
        this.editingEl = null;
      }
    }

    _isVisible(el) {
      if (!el || !el.isConnected) return false;
      if (el.disabled || el.classList.contains("hidden") || el.closest(".hidden")) return false;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return false;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none" || cs.opacity === "0") return false;
      return true;
    }

    getFocusableElements() {
      const scope = document.querySelector(this.scopeSelector);
      if (!scope) return [];
      const list = Array.from(scope.querySelectorAll(".focusable:not([disabled]):not(.hidden)"));
      return list.filter((el) => this._isVisible(el));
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
      if (this.editingEl && this.editingEl !== el) {
        this.exitEditMode();
      }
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
        el.closest(".modes-grid, .podium-list, .flip-rank-board, .triv-players-col, .draw-rank-list, .slots-list, .players-grid, .lobby-right, .settings-card")
      );
      el.scrollIntoView({ block: inScrollList ? "center" : "nearest", inline: "nearest", behavior: "smooth" });
      if (changed && playSound && window.PartyAudio) {
        window.PartyAudio.playMove();
      }
      el.dispatchEvent(new CustomEvent("tvfocus", { bubbles: true }));
    }

    /** Edge-to-edge gap + orthogonal overlap distance between current rect and candidate rect */
    _scoreCandidate(cur, r, dir) {
      const cx = (cur.left + cur.right) * 0.5;
      const cy = (cur.top + cur.bottom) * 0.5;
      const ex = (r.left + r.right) * 0.5;
      const ey = (r.top + r.bottom) * 0.5;
      const dx = ex - cx;
      const dy = ey - cy;

      if (dir === "up") {
        if (ey >= cy - 4 && r.bottom > cur.top + 6) return null;
        if (r.top >= cur.top - 2) return null;
        const primaryEdge = Math.max(0, cur.top - r.bottom);
        const primaryCenter = Math.max(1, cy - ey);
        const overlap = Math.min(cur.right, r.right) - Math.max(cur.left, r.left);
        const orthEdge = overlap > 0 ? 0 : Math.max(r.left - cur.right, cur.left - r.right);
        return { aligned: overlap > -4, primaryEdge, primaryCenter, orthEdge, centerDrift: Math.abs(dx), overlap };
      }
      if (dir === "down") {
        if (ey <= cy + 4 && r.top < cur.bottom - 6) return null;
        if (r.bottom <= cur.bottom + 2) return null;
        const primaryEdge = Math.max(0, r.top - cur.bottom);
        const primaryCenter = Math.max(1, ey - cy);
        const overlap = Math.min(cur.right, r.right) - Math.max(cur.left, r.left);
        const orthEdge = overlap > 0 ? 0 : Math.max(r.left - cur.right, cur.left - r.right);
        return { aligned: overlap > -4, primaryEdge, primaryCenter, orthEdge, centerDrift: Math.abs(dx), overlap };
      }
      if (dir === "left") {
        if (ex >= cx - 4 && r.right > cur.left + 6) return null;
        if (r.left >= cur.left - 2) return null;
        const primaryEdge = Math.max(0, cur.left - r.right);
        const primaryCenter = Math.max(1, cx - ex);
        const overlap = Math.min(cur.bottom, r.bottom) - Math.max(cur.top, r.top);
        const orthEdge = overlap > 0 ? 0 : Math.max(r.top - cur.bottom, cur.top - r.bottom);
        return { aligned: overlap > -4, primaryEdge, primaryCenter, orthEdge, centerDrift: Math.abs(dy), overlap };
      }
      if (dir === "right") {
        if (ex <= cx + 4 && r.left < cur.right - 6) return null;
        if (r.right <= cur.right + 2) return null;
        const primaryEdge = Math.max(0, r.left - cur.right);
        const primaryCenter = Math.max(1, ex - cx);
        const overlap = Math.min(cur.bottom, r.bottom) - Math.max(cur.top, r.top);
        const orthEdge = overlap > 0 ? 0 : Math.max(r.top - cur.bottom, cur.top - r.bottom);
        return { aligned: overlap > -4, primaryEdge, primaryCenter, orthEdge, centerDrift: Math.abs(dy), overlap };
      }
      return null;
    }

    move(dir) {
      const els = this.getFocusableElements();
      if (els.length === 0) return;
      if (!this.currentEl || !els.includes(this.currentEl)) {
        this.exitEditMode();
        this.focus(els[0], true);
        return;
      }

      // 1. If currently inside click-to-edit mode on a horizontal option control:
      if (this.editingEl && this.editingEl === this.currentEl) {
        if (dir === "left" || dir === "right") {
          const delta = dir === "right" ? 1 : -1;
          this.currentEl.dispatchEvent(new CustomEvent("tvstep", { detail: { delta }, bubbles: true }));
          if (window.PartyAudio) window.PartyAudio.playMove();
          return;
        }
        // Pressing Up/Down exits edit mode AND moves naturally to row above/below
        this.exitEditMode();
      }

      // 2. Direct steppable controls (full-width vertical settings rows WITHOUT data-click-edit)
      if (
        (dir === "left" || dir === "right") &&
        this.currentEl.dataset.steppable === "true" &&
        this.currentEl.dataset.clickEdit !== "true"
      ) {
        const delta = dir === "right" ? 1 : -1;
        this.currentEl.dispatchEvent(new CustomEvent("tvstep", { detail: { delta }, bubbles: true }));
        if (window.PartyAudio) window.PartyAudio.playMove();
        return;
      }

      const cur = this.currentEl.getBoundingClientRect();

      const pickBest = (pool) => {
        let bestAligned = null;
        let bestAlignedScore = Infinity;
        let bestFallback = null;
        let bestFallbackScore = Infinity;

        for (const el of pool) {
          if (el === this.currentEl) continue;
          const r = el.getBoundingClientRect();
          const m = this._scoreCandidate(cur, r, dir);
          if (!m) continue;

          if (m.aligned) {
            // Directly overlapping along the movement corridor: NEVER let off-row controls steal focus!
            const score = m.primaryEdge * 1.35 + m.primaryCenter * 0.45 + m.centerDrift * 0.18;
            if (score < bestAlignedScore) {
              bestAlignedScore = score;
              bestAligned = el;
            }
          } else {
            const score = m.primaryEdge * 1.15 + m.primaryCenter * 0.35 + m.orthEdge * 2.2 + m.centerDrift * 0.2;
            if (score < bestFallbackScore) {
              bestFallbackScore = score;
              bestFallback = el;
            }
          }
        }
        return bestAligned || bestFallback;
      };

      // When navigating Left/Right inside a multi-column grid (e.g., Características avanzadas),
      // stay inside that grid first so Right ALWAYS reaches the right column (even on odd bottom rows)!
      let chosen = null;
      if (dir === "left" || dir === "right") {
        const localGrid = this.currentEl.closest("#lobby-adv-panel, .adv-panel, .lobby-config-bar, .extra-toggles, .editor-tabs");
        if (localGrid) {
          const gridEls = els.filter((e) => localGrid.contains(e));
          chosen = pickBest(gridEls);
        }
      }
      if (!chosen) {
        chosen = pickBest(els);
      }

      if (chosen) {
        this.focus(chosen, true);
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
      // Toggle click-to-edit mode for horizontal options so Left/Right stay free for navigation until clicked!
      if (this.currentEl.dataset.clickEdit === "true") {
        if (window.PartyAudio) window.PartyAudio.playSelect();
        if (this.editingEl === this.currentEl) {
          this.exitEditMode();
        } else {
          this.exitEditMode();
          this.editingEl = this.currentEl;
          this.currentEl.classList.add("editing");
        }
        return;
      }
      if (window.PartyAudio) window.PartyAudio.playSelect();
      const target = this.currentEl;
      target.classList.add("pressed");
      setTimeout(() => target && target.classList.remove("pressed"), 140);
      target.click();
    }

    _handleBack() {
      if (this.editingEl) {
        this.exitEditMode();
        if (window.PartyAudio) window.PartyAudio.playBack();
        return;
      }
      if (window.PartyAudio) window.PartyAudio.playBack();
      if (typeof this.onBack === "function") this.onBack();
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
          this._handleBack();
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
      controller._handleBack();
    } else if (action === "UP") controller.move("up");
    else if (action === "DOWN") controller.move("down");
    else if (action === "LEFT") controller.move("left");
    else if (action === "RIGHT") controller.move("right");
  };
})();
