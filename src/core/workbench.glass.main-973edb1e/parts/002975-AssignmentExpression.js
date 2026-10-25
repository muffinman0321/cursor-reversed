E0c = class BLt {
        #e = null;
        #t = !1;
        #i = null;
        #n = null;
        #r = null;
        #s = null;
        #o = !1;
        #a = null;
        #c = null;
        #l = null;
        #h = null;
        #d = !1;
        static #p = null;
        static _l10n = null;
        constructor(e) {
          this.#c = e, this.#d = e._uiManager.useNewAltTextFlow, BLt.#p ||= Object.freeze({
            added: "pdfjs-editor-new-alt-text-added-button",
            "added-label": "pdfjs-editor-new-alt-text-added-button-label",
            missing: "pdfjs-editor-new-alt-text-missing-button",
            "missing-label": "pdfjs-editor-new-alt-text-missing-button-label",
            review: "pdfjs-editor-new-alt-text-to-review-button",
            "review-label": "pdfjs-editor-new-alt-text-to-review-button-label"
          });
        }
        static initialize(e) {
          BLt._l10n ??= e;
        }
        async render() {
          const e = this.#i = document.createElement("button");
          e.className = "altText", e.tabIndex = "0";
          const n = this.#n = document.createElement("span");
          e.append(n), this.#d ? (e.classList.add("new"), e.setAttribute("data-l10n-id", BLt.#p.missing), n.setAttribute("data-l10n-id", BLt.#p["missing-label"])) : (e.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-button"), n.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-button-label"));
          const i = this.#c._uiManager._signal;
          e.addEventListener("contextmenu", AEe, {
            signal: i
          }), e.addEventListener("pointerdown", s => s.stopPropagation(), {
            signal: i
          });
          const r = s => {
            s.preventDefault(), this.#c._uiManager.editAltText(this.#c), this.#d && this.#c._reportTelemetry({
              action: "pdfjs.image.alt_text.image_status_label_clicked",
              data: {
                label: this.#g
              }
            });
          };
          return e.addEventListener("click", r, {
            capture: !0,
            signal: i
          }), e.addEventListener("keydown", s => {
            s.target === e && s.key === "Enter" && (this.#o = !0, r(s));
          }, {
            signal: i
          }), await this.#m(), e;
        }
        get #g() {
          return (this.#e ? "added" : this.#e === null && this.guessedText && "review") || "missing";
        }
        finish() {
          this.#i && (this.#i.focus({
            focusVisible: this.#o
          }), this.#o = !1);
        }
        isEmpty() {
          return this.#d ? this.#e === null : !this.#e && !this.#t;
        }
        hasData() {
          return this.#d ? this.#e !== null || !!this.#l : this.isEmpty();
        }
        get guessedText() {
          return this.#l;
        }
        async setGuessedText(e) {
          this.#e === null && (this.#l = e, this.#h = await BLt._l10n.get("pdfjs-editor-new-alt-text-generated-alt-text-with-disclaimer", {
            generatedAltText: e
          }), this.#m());
        }
        toggleAltTextBadge(e = !1) {
          if (this.#d && !this.#e) {
            if (!this.#a) {
              const n = this.#a = document.createElement("div");
              n.className = "noAltTextBadge", this.#c.div.append(n);
            }
            this.#a.classList.toggle("hidden", !e);
          } else this.#a?.remove(), this.#a = null;
        }
        serialize(e) {
          let n = this.#e;
          return e || this.#l !== n || (n = this.#h), {
            altText: n,
            decorative: this.#t,
            guessedText: this.#l,
            textWithDisclaimer: this.#h
          };
        }
        get data() {
          return {
            altText: this.#e,
            decorative: this.#t
          };
        }
        set data({
          altText: e,
          decorative: n,
          guessedText: i,
          textWithDisclaimer: r,
          cancel: s = !1
        }) {
          i && (this.#l = i, this.#h = r), (this.#e !== e || this.#t !== n) && (s || (this.#e = e, this.#t = n), this.#m());
        }
        toggle(e = !1) {
          this.#i && (!e && this.#s && (clearTimeout(this.#s), this.#s = null), this.#i.disabled = !e);
        }
        shown() {
          this.#c._reportTelemetry({
            action: "pdfjs.image.alt_text.image_status_label_displayed",
            data: {
              label: this.#g
            }
          });
        }
        destroy() {
          this.#i?.remove(), this.#i = null, this.#n = null, this.#r = null, this.#a?.remove(), this.#a = null;
        }
        async #m() {
          const e = this.#i;
          if (!e) return;
          if (this.#d) {
            if (e.classList.toggle("done", !!this.#e), e.setAttribute("data-l10n-id", BLt.#p[this.#g]), this.#n?.setAttribute("data-l10n-id", BLt.#p[`${this.#g}-label`]), !this.#e) {
              this.#r?.remove();
              return;
            }
          } else {
            if (!this.#e && !this.#t) {
              e.classList.remove("done"), this.#r?.remove();
              return;
            }
            e.classList.add("done"), e.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-edit-button");
          }
          let n = this.#r;
          if (!n) {
            this.#r = n = document.createElement("span"), n.className = "tooltip", n.setAttribute("role", "tooltip"), n.id = `alt-text-tooltip-${this.#c.id}`;
            const r = 100,
              s = this.#c._uiManager._signal;
            s.addEventListener("abort", () => {
              clearTimeout(this.#s), this.#s = null;
            }, {
              once: !0
            }), e.addEventListener("mouseenter", () => {
              this.#s = setTimeout(() => {
                this.#s = null, this.#r.classList.add("show"), this.#c._reportTelemetry({
                  action: "alt_text_tooltip"
                });
              }, r);
            }, {
              signal: s
            }), e.addEventListener("mouseleave", () => {
              this.#s && (clearTimeout(this.#s), this.#s = null), this.#r?.classList.remove("show");
            }, {
              signal: s
            });
          }
          this.#t ? n.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-decorative-tooltip") : (n.removeAttribute("data-l10n-id"), n.textContent = this.#e), n.parentNode || e.append(n), this.#c.getElementForAltText()?.setAttribute("aria-describedby", n.id);
        }
      }, Lji = class {
        #e = null;
        #t = null;
        #i = !1;
        #n = null;
        #r = null;
        #s = null;
        #o = null;
        #a = null;
        #c = !1;
        #l = null;
        constructor(t) {
          this.#n = t;
        }
        renderForToolbar() {
          const t = this.#t = document.createElement("button");
          return t.className = "comment", this.#h(t, !1);
        }
        renderForStandalone() {
          const t = this.#e = document.createElement("button");
          t.className = "annotationCommentButton";
          const e = this.#n.commentButtonPosition;
          if (e) {
            const {
              style: n
            } = t;
            n.insetInlineEnd = `calc(${100 * (this.#n._uiManager.direction === "ltr" ? 1 - e[0] : e[0])}% - var(--comment-button-dim))`, n.top = `calc(${100 * e[1]}% - var(--comment-button-dim))`;
            const i = this.#n.commentButtonColor;
            i && (n.backgroundColor = i);
          }
          return this.#h(t, !0);
        }
        focusButton() {
          setTimeout(() => {
            (this.#e ?? this.#t)?.focus();
          }, 0);
        }
        onUpdatedColor() {
          if (!this.#e) return;
          const t = this.#n.commentButtonColor;
          t && (this.#e.style.backgroundColor = t), this.#n._uiManager.updatePopupColor(this.#n);
        }
        get commentButtonWidth() {
          return (this.#e?.getBoundingClientRect().width ?? 0) / this.#n.parent.boundingClientRect.width;
        }
        get commentPopupPositionInLayer() {
          if (this.#l) return this.#l;
          if (!this.#e) return null;
          const {
              x: t,
              y: e,
              height: n
            } = this.#e.getBoundingClientRect(),
            {
              x: i,
              y: r,
              width: s,
              height: o
            } = this.#n.parent.boundingClientRect;
          return [(t - i) / s, (e + n - r) / o];
        }
        set commentPopupPositionInLayer(t) {
          this.#l = t;
        }
        hasDefaultPopupPosition() {
          return this.#l === null;
        }
        removeStandaloneCommentButton() {
          this.#e?.remove(), this.#e = null;
        }
        removeToolbarCommentButton() {
          this.#t?.remove(), this.#t = null;
        }
        setCommentButtonStates({
          selected: t,
          hasPopup: e
        }) {
          this.#e && (this.#e.classList.toggle("selected", t), this.#e.ariaExpanded = e);
        }
        #h(t, e) {
          if (!this.#n._uiManager.hasCommentManager()) return null;
          t.tabIndex = "0", t.ariaHasPopup = "dialog", e ? (t.ariaControls = "commentPopup", t.setAttribute("data-l10n-id", "pdfjs-show-comment-button")) : (t.ariaControlsElements = [this.#n._uiManager.getCommentDialogElement()], t.setAttribute("data-l10n-id", "pdfjs-editor-edit-comment-button"));
          const n = this.#n._uiManager._signal;
          if (!(n instanceof AbortSignal) || n.aborted) return t;
          t.addEventListener("contextmenu", AEe, {
            signal: n
          }), e && (t.addEventListener("focusin", r => {
            this.#n._focusEventsAllowed = !1, RU(r);
          }, {
            capture: !0,
            signal: n
          }), t.addEventListener("focusout", r => {
            this.#n._focusEventsAllowed = !0, RU(r);
          }, {
            capture: !0,
            signal: n
          })), t.addEventListener("pointerdown", r => r.stopPropagation(), {
            signal: n
          });
          const i = r => {
            r.preventDefault(), t === this.#t ? this.edit() : this.#n.toggleComment(!0);
          };
          return t.addEventListener("click", i, {
            capture: !0,
            signal: n
          }), t.addEventListener("keydown", r => {
            r.target === t && r.key === "Enter" && (this.#i = !0, i(r));
          }, {
            signal: n
          }), t.addEventListener("pointerenter", () => {
            this.#n.toggleComment(!1, !0);
          }, {
            signal: n
          }), t.addEventListener("pointerleave", () => {
            this.#n.toggleComment(!1, !1);
          }, {
            signal: n
          }), t;
        }
        edit(t) {
          const e = this.commentPopupPositionInLayer;
          let n, i;
          if (e) [n, i] = e;else {
            [n, i] = this.#n.commentButtonPosition;
            const {
              width: c,
              height: u,
              x: d,
              y: h
            } = this.#n;
            n = d + n * c, i = h + i * u;
          }
          const r = this.#n.parent.boundingClientRect,
            {
              x: s,
              y: o,
              width: a,
              height: l
            } = r;
          this.#n._uiManager.editComment(this.#n, s + n * a, o + i * l, {
            ...t,
            parentDimensions: r
          });
        }
        finish() {
          this.#t && (this.#t.focus({
            focusVisible: this.#i
          }), this.#i = !1);
        }
        isDeleted() {
          return this.#c || this.#o === "";
        }
        isEmpty() {
          return this.#o === null;
        }
        hasBeenEdited() {
          return this.isDeleted() || this.#o !== this.#r;
        }
        serialize() {
          return this.data;
        }
        get data() {
          return {
            text: this.#o,
            richText: this.#s,
            date: this.#a,
            deleted: this.isDeleted()
          };
        }
        set data(t) {
          t !== this.#o && (this.#s = null), t !== null ? (this.#o = t, this.#a = new Date(), this.#c = !1) : (this.#o = "", this.#c = !0);
        }
        setInitialText(t, e = null) {
          this.#r = t, this.data = t, this.#a = null, this.#s = e;
        }
        shown() {}
        destroy() {
          this.#t?.remove(), this.#t = null, this.#e?.remove(), this.#e = null, this.#o = "", this.#s = null, this.#a = null, this.#n = null, this.#i = !1, this.#c = !1;
        }
      }, FBs = class ipy {
        #e;
        #t = !1;
        #i = null;
        #n;
        #r;
        #s;
        #o;
        #a = null;
        #c;
        #l = null;
        #h;
        #d = null;
        constructor({
          container: e,
          isPinchingDisabled: n = null,
          isPinchingStopped: i = null,
          onPinchStart: r = null,
          onPinching: s = null,
          onPinchEnd: o = null,
          signal: a
        }) {
          this.#e = e, this.#i = i, this.#n = n, this.#r = r, this.#s = s, this.#o = o, this.#h = new AbortController(), this.#c = AbortSignal.any([a, this.#h.signal]), e.addEventListener("touchstart", this.#p.bind(this), {
            passive: !1,
            signal: this.#c
          });
        }
        get MIN_TOUCH_DISTANCE_TO_PINCH() {
          return 35 / yht.pixelRatio;
        }
        #p(e) {
          if (this.#n?.()) return;
          if (e.touches.length === 1) {
            if (this.#a) return;
            const r = this.#a = new AbortController(),
              s = AbortSignal.any([this.#c, r.signal]),
              o = this.#e,
              a = {
                capture: !0,
                signal: s,
                passive: !1
              },
              l = c => {
                c.pointerType === "touch" && (this.#a?.abort(), this.#a = null);
              };
            o.addEventListener("pointerdown", c => {
              c.pointerType === "touch" && (RU(c), l(c));
            }, a), o.addEventListener("pointerup", l, a), o.addEventListener("pointercancel", l, a);
            return;
          }
          if (!this.#d) {
            this.#d = new AbortController();
            const r = AbortSignal.any([this.#c, this.#d.signal]),
              s = this.#e,
              o = {
                signal: r,
                capture: !1,
                passive: !1
              };
            s.addEventListener("touchmove", this.#g.bind(this), o);
            const a = this.#m.bind(this);
            s.addEventListener("touchend", a, o), s.addEventListener("touchcancel", a, o), o.capture = !0, s.addEventListener("pointerdown", RU, o), s.addEventListener("pointermove", RU, o), s.addEventListener("pointercancel", RU, o), s.addEventListener("pointerup", RU, o), this.#r?.();
          }
          if (RU(e), e.touches.length !== 2 || this.#i?.()) {
            this.#l = null;
            return;
          }
          let [n, i] = e.touches;
          n.identifier > i.identifier && ([n, i] = [i, n]), this.#l = {
            touch0X: n.screenX,
            touch0Y: n.screenY,
            touch1X: i.screenX,
            touch1Y: i.screenY
          };
        }
        #g(e) {
          if (!this.#l || e.touches.length !== 2) return;
          RU(e);
          let [n, i] = e.touches;
          n.identifier > i.identifier && ([n, i] = [i, n]);
          const {
              screenX: r,
              screenY: s
            } = n,
            {
              screenX: o,
              screenY: a
            } = i,
            l = this.#l,
            {
              touch0X: c,
              touch0Y: u,
              touch1X: d,
              touch1Y: h
            } = l,
            p = d - c,
            f = h - u,
            g = o - r,
            _ = a - s,
            b = Math.hypot(g, _) || 1,
            y = Math.hypot(p, f) || 1;
          if (!this.#t && Math.abs(y - b) <= ipy.MIN_TOUCH_DISTANCE_TO_PINCH) return;
          if (l.touch0X = r, l.touch0Y = s, l.touch1X = o, l.touch1Y = a, !this.#t) {
            this.#t = !0;
            return;
          }
          const S = [(r + o) / 2, (s + a) / 2];
          this.#s?.(S, y, b);
        }
        #m(e) {
          e.touches.length >= 2 || (this.#d && (this.#d.abort(), this.#d = null, this.#o?.()), this.#l && (RU(e), this.#l = null, this.#t = !1));
        }
        destroy() {
          this.#h?.abort(), this.#h = null, this.#a?.abort(), this.#a = null;
        }
      }