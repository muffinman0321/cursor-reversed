class ae {
      #o = null;
      #Wt = !1;
      #qt = null;
      #Xt = null;
      #Yt = null;
      #Kt = null;
      #Qt = !1;
      #Jt = null;
      #r = null;
      #Zt = null;
      #te = null;
      #ee = !1;
      static #ie = null;
      static _l10n = null;
      constructor(t) {
        this.#r = t, this.#ee = t._uiManager.useNewAltTextFlow, ae.#ie ||= Object.freeze({
          added: "pdfjs-editor-new-alt-text-added-button",
          "added-label": "pdfjs-editor-new-alt-text-added-button-label",
          missing: "pdfjs-editor-new-alt-text-missing-button",
          "missing-label": "pdfjs-editor-new-alt-text-missing-button-label",
          review: "pdfjs-editor-new-alt-text-to-review-button",
          "review-label": "pdfjs-editor-new-alt-text-to-review-button-label"
        });
      }
      static initialize(t) {
        ae._l10n ??= t;
      }
      async render() {
        const t = this.#qt = document.createElement("button");
        t.className = "altText", t.tabIndex = "0";
        const e = this.#Xt = document.createElement("span");
        t.append(e), this.#ee ? (t.classList.add("new"), t.setAttribute("data-l10n-id", ae.#ie.missing), e.setAttribute("data-l10n-id", ae.#ie["missing-label"])) : (t.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-button"), e.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-button-label"));
        const i = this.#r._uiManager._signal;
        t.addEventListener("contextmenu", Pt, {
          signal: i
        }), t.addEventListener("pointerdown", t => t.stopPropagation(), {
          signal: i
        });
        const s = t => {
          t.preventDefault(), this.#r._uiManager.editAltText(this.#r), this.#ee && this.#r._reportTelemetry({
            action: "pdfjs.image.alt_text.image_status_label_clicked",
            data: {
              label: this.#se
            }
          });
        };
        return t.addEventListener("click", s, {
          capture: !0,
          signal: i
        }), t.addEventListener("keydown", e => {
          e.target === t && "Enter" === e.key && (this.#Qt = !0, s(e));
        }, {
          signal: i
        }), await this.#ne(), t;
      }
      get #se() {
        return (this.#o ? "added" : null === this.#o && this.guessedText && "review") || "missing";
      }
      finish() {
        this.#qt && (this.#qt.focus({
          focusVisible: this.#Qt
        }), this.#Qt = !1);
      }
      isEmpty() {
        return this.#ee ? null === this.#o : !this.#o && !this.#Wt;
      }
      hasData() {
        return this.#ee ? null !== this.#o || !!this.#Zt : this.isEmpty();
      }
      get guessedText() {
        return this.#Zt;
      }
      async setGuessedText(t) {
        null === this.#o && (this.#Zt = t, this.#te = await ae._l10n.get("pdfjs-editor-new-alt-text-generated-alt-text-with-disclaimer", {
          generatedAltText: t
        }), this.#ne());
      }
      toggleAltTextBadge(t = !1) {
        if (!this.#ee || this.#o) return this.#Jt?.remove(), void (this.#Jt = null);
        if (!this.#Jt) {
          const t = this.#Jt = document.createElement("div");
          t.className = "noAltTextBadge", this.#r.div.append(t);
        }
        this.#Jt.classList.toggle("hidden", !t);
      }
      serialize(t) {
        let e = this.#o;
        return t || this.#Zt !== e || (e = this.#te), {
          altText: e,
          decorative: this.#Wt,
          guessedText: this.#Zt,
          textWithDisclaimer: this.#te
        };
      }
      get data() {
        return {
          altText: this.#o,
          decorative: this.#Wt
        };
      }
      set data({
        altText: t,
        decorative: e,
        guessedText: i,
        textWithDisclaimer: s,
        cancel: n = !1
      }) {
        i && (this.#Zt = i, this.#te = s), this.#o === t && this.#Wt === e || (n || (this.#o = t, this.#Wt = e), this.#ne());
      }
      toggle(t = !1) {
        this.#qt && (!t && this.#Kt && (clearTimeout(this.#Kt), this.#Kt = null), this.#qt.disabled = !t);
      }
      shown() {
        this.#r._reportTelemetry({
          action: "pdfjs.image.alt_text.image_status_label_displayed",
          data: {
            label: this.#se
          }
        });
      }
      destroy() {
        this.#qt?.remove(), this.#qt = null, this.#Xt = null, this.#Yt = null, this.#Jt?.remove(), this.#Jt = null;
      }
      async #ne() {
        const t = this.#qt;
        if (!t) return;
        if (this.#ee) {
          if (t.classList.toggle("done", !!this.#o), t.setAttribute("data-l10n-id", ae.#ie[this.#se]), this.#Xt?.setAttribute("data-l10n-id", ae.#ie[`${this.#se}-label`]), !this.#o) return void this.#Yt?.remove();
        } else {
          if (!this.#o && !this.#Wt) return t.classList.remove("done"), void this.#Yt?.remove();
          t.classList.add("done"), t.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-edit-button");
        }
        let e = this.#Yt;
        if (!e) {
          this.#Yt = e = document.createElement("span"), e.className = "tooltip", e.setAttribute("role", "tooltip"), e.id = `alt-text-tooltip-${this.#r.id}`;
          const i = 100,
            s = this.#r._uiManager._signal;
          s.addEventListener("abort", () => {
            clearTimeout(this.#Kt), this.#Kt = null;
          }, {
            once: !0
          }), t.addEventListener("mouseenter", () => {
            this.#Kt = setTimeout(() => {
              this.#Kt = null, this.#Yt.classList.add("show"), this.#r._reportTelemetry({
                action: "alt_text_tooltip"
              });
            }, i);
          }, {
            signal: s
          }), t.addEventListener("mouseleave", () => {
            this.#Kt && (clearTimeout(this.#Kt), this.#Kt = null), this.#Yt?.classList.remove("show");
          }, {
            signal: s
          });
        }
        this.#Wt ? e.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-decorative-tooltip") : (e.removeAttribute("data-l10n-id"), e.textContent = this.#o), e.parentNode || t.append(e);
        const i = this.#r.getElementForAltText();
        i?.setAttribute("aria-describedby", e.id);
      }
    }
    class oe {
      #re = null;
      #ae = null;
      #oe = !1;
      #r = null;
      #le = null;
      #he = null;
      #ce = null;
      #de = null;
      #ue = !1;
      #pe = null;
      constructor(t) {
        this.#r = t;
      }
      renderForToolbar() {
        const t = this.#ae = document.createElement("button");
        return t.className = "comment", this.#v(t, !1);
      }
      renderForStandalone() {
        const t = this.#re = document.createElement("button");
        t.className = "annotationCommentButton";
        const e = this.#r.commentButtonPosition;
        if (e) {
          const {
            style: i
          } = t;
          i.insetInlineEnd = `calc(${100 * ("ltr" === this.#r._uiManager.direction ? 1 - e[0] : e[0])}% - var(--comment-button-dim))`, i.top = `calc(${100 * e[1]}% - var(--comment-button-dim))`;
          const s = this.#r.commentButtonColor;
          s && (i.backgroundColor = s);
        }
        return this.#v(t, !0);
      }
      focusButton() {
        setTimeout(() => {
          (this.#re ?? this.#ae)?.focus();
        }, 0);
      }
      onUpdatedColor() {
        if (!this.#re) return;
        const t = this.#r.commentButtonColor;
        t && (this.#re.style.backgroundColor = t), this.#r._uiManager.updatePopupColor(this.#r);
      }
      get commentButtonWidth() {
        return (this.#re?.getBoundingClientRect().width ?? 0) / this.#r.parent.boundingClientRect.width;
      }
      get commentPopupPositionInLayer() {
        if (this.#pe) return this.#pe;
        if (!this.#re) return null;
        const {
            x: t,
            y: e,
            height: i
          } = this.#re.getBoundingClientRect(),
          {
            x: s,
            y: n,
            width: r,
            height: a
          } = this.#r.parent.boundingClientRect;
        return [(t - s) / r, (e + i - n) / a];
      }
      set commentPopupPositionInLayer(t) {
        this.#pe = t;
      }
      hasDefaultPopupPosition() {
        return null === this.#pe;
      }
      removeStandaloneCommentButton() {
        this.#re?.remove(), this.#re = null;
      }
      removeToolbarCommentButton() {
        this.#ae?.remove(), this.#ae = null;
      }
      setCommentButtonStates({
        selected: t,
        hasPopup: e
      }) {
        this.#re && (this.#re.classList.toggle("selected", t), this.#re.ariaExpanded = e);
      }
      #v(t, e) {
        if (!this.#r._uiManager.hasCommentManager()) return null;
        t.tabIndex = "0", t.ariaHasPopup = "dialog", e ? (t.ariaControls = "commentPopup", t.setAttribute("data-l10n-id", "pdfjs-show-comment-button")) : (t.ariaControlsElements = [this.#r._uiManager.getCommentDialogElement()], t.setAttribute("data-l10n-id", "pdfjs-editor-edit-comment-button"));
        const i = this.#r._uiManager._signal;
        if (!(i instanceof AbortSignal) || i.aborted) return t;
        t.addEventListener("contextmenu", Pt, {
          signal: i
        }), e && (t.addEventListener("focusin", t => {
          this.#r._focusEventsAllowed = !1, It(t);
        }, {
          capture: !0,
          signal: i
        }), t.addEventListener("focusout", t => {
          this.#r._focusEventsAllowed = !0, It(t);
        }, {
          capture: !0,
          signal: i
        })), t.addEventListener("pointerdown", t => t.stopPropagation(), {
          signal: i
        });
        const s = e => {
          e.preventDefault(), t === this.#ae ? this.edit() : this.#r.toggleComment(!0);
        };
        return t.addEventListener("click", s, {
          capture: !0,
          signal: i
        }), t.addEventListener("keydown", e => {
          e.target === t && "Enter" === e.key && (this.#oe = !0, s(e));
        }, {
          signal: i
        }), t.addEventListener("pointerenter", () => {
          this.#r.toggleComment(!1, !0);
        }, {
          signal: i
        }), t.addEventListener("pointerleave", () => {
          this.#r.toggleComment(!1, !1);
        }, {
          signal: i
        }), t;
      }
      edit(t) {
        const e = this.commentPopupPositionInLayer;
        let i, s;
        if (e) [i, s] = e;else {
          [i, s] = this.#r.commentButtonPosition;
          const {
            width: t,
            height: e,
            x: n,
            y: r
          } = this.#r;
          i = n + i * t, s = r + s * e;
        }
        const n = this.#r.parent.boundingClientRect,
          {
            x: r,
            y: a,
            width: o,
            height: l
          } = n;
        this.#r._uiManager.editComment(this.#r, r + i * o, a + s * l, {
          ...t,
          parentDimensions: n
        });
      }
      finish() {
        this.#ae && (this.#ae.focus({
          focusVisible: this.#oe
        }), this.#oe = !1);
      }
      isDeleted() {
        return this.#ue || "" === this.#ce;
      }
      isEmpty() {
        return null === this.#ce;
      }
      hasBeenEdited() {
        return this.isDeleted() || this.#ce !== this.#le;
      }
      serialize() {
        return this.data;
      }
      get data() {
        return {
          text: this.#ce,
          richText: this.#he,
          date: this.#de,
          deleted: this.isDeleted()
        };
      }
      set data(t) {
        if (t !== this.#ce && (this.#he = null), null === t) return this.#ce = "", void (this.#ue = !0);
        this.#ce = t, this.#de = new Date(), this.#ue = !1;
      }
      setInitialText(t, e = null) {
        this.#le = t, this.data = t, this.#de = null, this.#he = e;
      }
      shown() {}
      destroy() {
        this.#ae?.remove(), this.#ae = null, this.#re?.remove(), this.#re = null, this.#ce = "", this.#he = null, this.#de = null, this.#r = null, this.#oe = !1, this.#ue = !1;
      }
    }
    class le {
      #xt;
      #ge = !1;
      #me = null;
      #fe;
      #be;
      #ve;
      #ye;
      #we = null;
      #xe;
      #Ae = null;
      #_e;
      #Se = null;
      constructor({
        container: t,
        isPinchingDisabled: e = null,
        isPinchingStopped: i = null,
        onPinchStart: s = null,
        onPinching: n = null,
        onPinchEnd: r = null,
        signal: a
      }) {
        this.#xt = t, this.#me = i, this.#fe = e, this.#be = s, this.#ve = n, this.#ye = r, this.#_e = new AbortController(), this.#xe = AbortSignal.any([a, this.#_e.signal]), t.addEventListener("touchstart", this.#Ee.bind(this), {
          passive: !1,
          signal: this.#xe
        });
      }
      get MIN_TOUCH_DISTANCE_TO_PINCH() {
        return 35 / Ut.pixelRatio;
      }
      #Ee(t) {
        if (this.#fe?.()) return;
        if (1 === t.touches.length) {
          if (this.#we) return;
          const t = this.#we = new AbortController(),
            e = AbortSignal.any([this.#xe, t.signal]),
            i = this.#xt,
            s = {
              capture: !0,
              signal: e,
              passive: !1
            },
            n = t => {
              "touch" === t.pointerType && (this.#we?.abort(), this.#we = null);
            };
          return i.addEventListener("pointerdown", t => {
            "touch" === t.pointerType && (It(t), n(t));
          }, s), i.addEventListener("pointerup", n, s), void i.addEventListener("pointercancel", n, s);
        }
        if (!this.#Se) {
          this.#Se = new AbortController();
          const t = AbortSignal.any([this.#xe, this.#Se.signal]),
            e = this.#xt,
            i = {
              signal: t,
              capture: !1,
              passive: !1
            };
          e.addEventListener("touchmove", this.#Ce.bind(this), i);
          const s = this.#Te.bind(this);
          e.addEventListener("touchend", s, i), e.addEventListener("touchcancel", s, i), i.capture = !0, e.addEventListener("pointerdown", It, i), e.addEventListener("pointermove", It, i), e.addEventListener("pointercancel", It, i), e.addEventListener("pointerup", It, i), this.#be?.();
        }
        if (It(t), 2 !== t.touches.length || this.#me?.()) return void (this.#Ae = null);
        let [e, i] = t.touches;
        e.identifier > i.identifier && ([e, i] = [i, e]), this.#Ae = {
          touch0X: e.screenX,
          touch0Y: e.screenY,
          touch1X: i.screenX,
          touch1Y: i.screenY
        };
      }
      #Ce(t) {
        if (!this.#Ae || 2 !== t.touches.length) return;
        It(t);
        let [e, i] = t.touches;
        e.identifier > i.identifier && ([e, i] = [i, e]);
        const {
            screenX: s,
            screenY: n
          } = e,
          {
            screenX: r,
            screenY: a
          } = i,
          o = this.#Ae,
          {
            touch0X: l,
            touch0Y: h,
            touch1X: c,
            touch1Y: d
          } = o,
          u = c - l,
          p = d - h,
          g = r - s,
          m = a - n,
          f = Math.hypot(g, m) || 1,
          b = Math.hypot(u, p) || 1;
        if (!this.#ge && Math.abs(b - f) <= le.MIN_TOUCH_DISTANCE_TO_PINCH) return;
        if (o.touch0X = s, o.touch0Y = n, o.touch1X = r, o.touch1Y = a, !this.#ge) return void (this.#ge = !0);
        const v = [(s + r) / 2, (n + a) / 2];
        this.#ve?.(v, b, f);
      }
      #Te(t) {
        t.touches.length >= 2 || (this.#Se && (this.#Se.abort(), this.#Se = null, this.#ye?.()), this.#Ae && (It(t), this.#Ae = null, this.#ge = !1));
      }
      destroy() {
        this.#_e?.abort(), this.#_e = null, this.#we?.abort(), this.#we = null;
      }
    }