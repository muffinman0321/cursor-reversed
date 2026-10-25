class AltText {
  #o = null;
  #jt = !1;
  #qt = null;
  #Xt = null;
  #Kt = null;
  #Yt = null;
  #Qt = !1;
  #Jt = null;
  #r = null;
  #Zt = null;
  #te = null;
  #ee = !1;
  static #ie = null;
  static _l10n = null;
  constructor(t) {
    this.#r = t;
    this.#ee = t._uiManager.useNewAltTextFlow;
    AltText.#ie ||= Object.freeze({
      added: "pdfjs-editor-new-alt-text-added-button",
      "added-label": "pdfjs-editor-new-alt-text-added-button-label",
      missing: "pdfjs-editor-new-alt-text-missing-button",
      "missing-label": "pdfjs-editor-new-alt-text-missing-button-label",
      review: "pdfjs-editor-new-alt-text-to-review-button",
      "review-label": "pdfjs-editor-new-alt-text-to-review-button-label"
    });
  }
  static initialize(t) {
    AltText._l10n ??= t;
  }
  async render() {
    const t = this.#qt = document.createElement("button");
    t.className = "altText";
    t.tabIndex = "0";
    const e = this.#Xt = document.createElement("span");
    t.append(e);
    if (this.#ee) {
      t.classList.add("new");
      t.setAttribute("data-l10n-id", AltText.#ie.missing);
      e.setAttribute("data-l10n-id", AltText.#ie["missing-label"]);
    } else {
      t.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-button");
      e.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-button-label");
    }
    const i = this.#r._uiManager._signal;
    t.addEventListener("contextmenu", noContextMenu, {
      signal: i
    });
    t.addEventListener("pointerdown", t => t.stopPropagation(), {
      signal: i
    });
    const onClick = t => {
      t.preventDefault();
      this.#r._uiManager.editAltText(this.#r);
      this.#ee && this.#r._reportTelemetry({
        action: "pdfjs.image.alt_text.image_status_label_clicked",
        data: {
          label: this.#se
        }
      });
    };
    t.addEventListener("click", onClick, {
      capture: !0,
      signal: i
    });
    t.addEventListener("keydown", e => {
      if (e.target === t && "Enter" === e.key) {
        this.#Qt = !0;
        onClick(e);
      }
    }, {
      signal: i
    });
    await this.#ne();
    return t;
  }
  get #se() {
    return (this.#o ? "added" : null === this.#o && this.guessedText && "review") || "missing";
  }
  finish() {
    if (this.#qt) {
      this.#qt.focus({
        focusVisible: this.#Qt
      });
      this.#Qt = !1;
    }
  }
  isEmpty() {
    return this.#ee ? null === this.#o : !this.#o && !this.#jt;
  }
  hasData() {
    return this.#ee ? null !== this.#o || !!this.#Zt : this.isEmpty();
  }
  get guessedText() {
    return this.#Zt;
  }
  async setGuessedText(t) {
    if (null === this.#o) {
      this.#Zt = t;
      this.#te = await AltText._l10n.get("pdfjs-editor-new-alt-text-generated-alt-text-with-disclaimer", {
        generatedAltText: t
      });
      this.#ne();
    }
  }
  toggleAltTextBadge(t = !1) {
    if (this.#ee && !this.#o) {
      if (!this.#Jt) {
        const t = this.#Jt = document.createElement("div");
        t.className = "noAltTextBadge";
        this.#r.div.append(t);
      }
      this.#Jt.classList.toggle("hidden", !t);
    } else {
      this.#Jt?.remove();
      this.#Jt = null;
    }
  }
  serialize(t) {
    let e = this.#o;
    t || this.#Zt !== e || (e = this.#te);
    return {
      altText: e,
      decorative: this.#jt,
      guessedText: this.#Zt,
      textWithDisclaimer: this.#te
    };
  }
  get data() {
    return {
      altText: this.#o,
      decorative: this.#jt
    };
  }
  set data({
    altText: t,
    decorative: e,
    guessedText: i,
    textWithDisclaimer: s,
    cancel: n = !1
  }) {
    if (i) {
      this.#Zt = i;
      this.#te = s;
    }
    if (this.#o !== t || this.#jt !== e) {
      if (!n) {
        this.#o = t;
        this.#jt = e;
      }
      this.#ne();
    }
  }
  toggle(t = !1) {
    if (this.#qt) {
      if (!t && this.#Yt) {
        clearTimeout(this.#Yt);
        this.#Yt = null;
      }
      this.#qt.disabled = !t;
    }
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
    this.#qt?.remove();
    this.#qt = null;
    this.#Xt = null;
    this.#Kt = null;
    this.#Jt?.remove();
    this.#Jt = null;
  }
  async #ne() {
    const t = this.#qt;
    if (!t) return;
    if (this.#ee) {
      t.classList.toggle("done", !!this.#o);
      t.setAttribute("data-l10n-id", AltText.#ie[this.#se]);
      this.#Xt?.setAttribute("data-l10n-id", AltText.#ie[`${this.#se}-label`]);
      if (!this.#o) {
        this.#Kt?.remove();
        return;
      }
    } else {
      if (!this.#o && !this.#jt) {
        t.classList.remove("done");
        this.#Kt?.remove();
        return;
      }
      t.classList.add("done");
      t.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-edit-button");
    }
    let e = this.#Kt;
    if (!e) {
      this.#Kt = e = document.createElement("span");
      e.className = "tooltip";
      e.setAttribute("role", "tooltip");
      e.id = `alt-text-tooltip-${this.#r.id}`;
      const i = 100,
        s = this.#r._uiManager._signal;
      s.addEventListener("abort", () => {
        clearTimeout(this.#Yt);
        this.#Yt = null;
      }, {
        once: !0
      });
      t.addEventListener("mouseenter", () => {
        this.#Yt = setTimeout(() => {
          this.#Yt = null;
          this.#Kt.classList.add("show");
          this.#r._reportTelemetry({
            action: "alt_text_tooltip"
          });
        }, i);
      }, {
        signal: s
      });
      t.addEventListener("mouseleave", () => {
        if (this.#Yt) {
          clearTimeout(this.#Yt);
          this.#Yt = null;
        }
        this.#Kt?.classList.remove("show");
      }, {
        signal: s
      });
    }
    if (this.#jt) e.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-decorative-tooltip");else {
      e.removeAttribute("data-l10n-id");
      e.textContent = this.#o;
    }
    e.parentNode || t.append(e);
    const i = this.#r.getElementForAltText();
    i?.setAttribute("aria-describedby", e.id);
  }
}
class Comment {
  #re = null;
  #ae = null;
  #oe = !1;
  #r = null;
  #le = null;
  #he = null;
  #de = null;
  #ce = null;
  #ue = !1;
  #pe = null;
  constructor(t) {
    this.#r = t;
  }
  renderForToolbar() {
    const t = this.#ae = document.createElement("button");
    t.className = "comment";
    return this.#w(t, !1);
  }
  renderForStandalone() {
    const t = this.#re = document.createElement("button");
    t.className = "annotationCommentButton";
    const e = this.#r.commentButtonPosition;
    if (e) {
      const {
        style: i
      } = t;
      i.insetInlineEnd = `calc(${100 * ("ltr" === this.#r._uiManager.direction ? 1 - e[0] : e[0])}% - var(--comment-button-dim))`;
      i.top = `calc(${100 * e[1]}% - var(--comment-button-dim))`;
      const s = this.#r.commentButtonColor;
      s && (i.backgroundColor = s);
    }
    return this.#w(t, !0);
  }
  focusButton() {
    setTimeout(() => {
      (this.#re ?? this.#ae)?.focus();
    }, 0);
  }
  onUpdatedColor() {
    if (!this.#re) return;
    const t = this.#r.commentButtonColor;
    t && (this.#re.style.backgroundColor = t);
    this.#r._uiManager.updatePopupColor(this.#r);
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
    this.#re?.remove();
    this.#re = null;
  }
  removeToolbarCommentButton() {
    this.#ae?.remove();
    this.#ae = null;
  }
  setCommentButtonStates({
    selected: t,
    hasPopup: e
  }) {
    if (this.#re) {
      this.#re.classList.toggle("selected", t);
      this.#re.ariaExpanded = e;
    }
  }
  #w(t, e) {
    if (!this.#r._uiManager.hasCommentManager()) return null;
    t.tabIndex = "0";
    t.ariaHasPopup = "dialog";
    if (e) {
      t.ariaControls = "commentPopup";
      t.setAttribute("data-l10n-id", "pdfjs-show-comment-button");
    } else {
      t.ariaControlsElements = [this.#r._uiManager.getCommentDialogElement()];
      t.setAttribute("data-l10n-id", "pdfjs-editor-edit-comment-button");
    }
    const i = this.#r._uiManager._signal;
    if (!(i instanceof AbortSignal) || i.aborted) return t;
    t.addEventListener("contextmenu", noContextMenu, {
      signal: i
    });
    if (e) {
      t.addEventListener("focusin", t => {
        this.#r._focusEventsAllowed = !1;
        stopEvent(t);
      }, {
        capture: !0,
        signal: i
      });
      t.addEventListener("focusout", t => {
        this.#r._focusEventsAllowed = !0;
        stopEvent(t);
      }, {
        capture: !0,
        signal: i
      });
    }
    t.addEventListener("pointerdown", t => t.stopPropagation(), {
      signal: i
    });
    const onClick = e => {
      e.preventDefault();
      t === this.#ae ? this.edit() : this.#r.toggleComment(!0);
    };
    t.addEventListener("click", onClick, {
      capture: !0,
      signal: i
    });
    t.addEventListener("keydown", e => {
      if (e.target === t && "Enter" === e.key) {
        this.#oe = !0;
        onClick(e);
      }
    }, {
      signal: i
    });
    t.addEventListener("pointerenter", () => {
      this.#r.toggleComment(!1, !0);
    }, {
      signal: i
    });
    t.addEventListener("pointerleave", () => {
      this.#r.toggleComment(!1, !1);
    }, {
      signal: i
    });
    return t;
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
      i = n + i * t;
      s = r + s * e;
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
    if (this.#ae) {
      this.#ae.focus({
        focusVisible: this.#oe
      });
      this.#oe = !1;
    }
  }
  isDeleted() {
    return this.#ue || "" === this.#de;
  }
  isEmpty() {
    return null === this.#de;
  }
  hasBeenEdited() {
    return this.isDeleted() || this.#de !== this.#le;
  }
  serialize() {
    return this.data;
  }
  get data() {
    return {
      text: this.#de,
      richText: this.#he,
      date: this.#ce,
      deleted: this.isDeleted()
    };
  }
  set data(t) {
    t !== this.#de && (this.#he = null);
    if (null !== t) {
      this.#de = t;
      this.#ce = new Date();
      this.#ue = !1;
    } else {
      this.#de = "";
      this.#ue = !0;
    }
  }
  setInitialText(t, e = null) {
    this.#le = t;
    this.data = t;
    this.#ce = null;
    this.#he = e;
  }
  shown() {}
  destroy() {
    this.#ae?.remove();
    this.#ae = null;
    this.#re?.remove();
    this.#re = null;
    this.#de = "";
    this.#he = null;
    this.#ce = null;
    this.#r = null;
    this.#oe = !1;
    this.#ue = !1;
  }
}
class TouchManager {
  #vt;
  #ge = !1;
  #me = null;
  #fe;
  #be;
  #we;
  #ye;
  #Ae = null;
  #ve;
  #xe = null;
  #Ee;
  #Ce = null;
  constructor({
    container: t,
    isPinchingDisabled: e = null,
    isPinchingStopped: i = null,
    onPinchStart: s = null,
    onPinching: n = null,
    onPinchEnd: r = null,
    signal: a
  }) {
    this.#vt = t;
    this.#me = i;
    this.#fe = e;
    this.#be = s;
    this.#we = n;
    this.#ye = r;
    this.#Ee = new AbortController();
    this.#ve = AbortSignal.any([a, this.#Ee.signal]);
    t.addEventListener("touchstart", this.#_e.bind(this), {
      passive: !1,
      signal: this.#ve
    });
  }
  get MIN_TOUCH_DISTANCE_TO_PINCH() {
    return 35 / OutputScale.pixelRatio;
  }
  #_e(t) {
    if (this.#fe?.()) return;
    if (1 === t.touches.length) {
      if (this.#Ae) return;
      const t = this.#Ae = new AbortController(),
        e = AbortSignal.any([this.#ve, t.signal]),
        i = this.#vt,
        s = {
          capture: !0,
          signal: e,
          passive: !1
        },
        cancelPointerDown = t => {
          if ("touch" === t.pointerType) {
            this.#Ae?.abort();
            this.#Ae = null;
          }
        };
      i.addEventListener("pointerdown", t => {
        if ("touch" === t.pointerType) {
          stopEvent(t);
          cancelPointerDown(t);
        }
      }, s);
      i.addEventListener("pointerup", cancelPointerDown, s);
      i.addEventListener("pointercancel", cancelPointerDown, s);
      return;
    }
    if (!this.#Ce) {
      this.#Ce = new AbortController();
      const t = AbortSignal.any([this.#ve, this.#Ce.signal]),
        e = this.#vt,
        i = {
          signal: t,
          capture: !1,
          passive: !1
        };
      e.addEventListener("touchmove", this.#Se.bind(this), i);
      const s = this.#Te.bind(this);
      e.addEventListener("touchend", s, i);
      e.addEventListener("touchcancel", s, i);
      i.capture = !0;
      e.addEventListener("pointerdown", stopEvent, i);
      e.addEventListener("pointermove", stopEvent, i);
      e.addEventListener("pointercancel", stopEvent, i);
      e.addEventListener("pointerup", stopEvent, i);
      this.#be?.();
    }
    stopEvent(t);
    if (2 !== t.touches.length || this.#me?.()) {
      this.#xe = null;
      return;
    }
    let [e, i] = t.touches;
    e.identifier > i.identifier && ([e, i] = [i, e]);
    this.#xe = {
      touch0X: e.screenX,
      touch0Y: e.screenY,
      touch1X: i.screenX,
      touch1Y: i.screenY
    };
  }
  #Se(t) {
    if (!this.#xe || 2 !== t.touches.length) return;
    stopEvent(t);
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
      o = this.#xe,
      {
        touch0X: l,
        touch0Y: h,
        touch1X: d,
        touch1Y: c
      } = o,
      u = d - l,
      p = c - h,
      g = r - s,
      m = a - n,
      f = Math.hypot(g, m) || 1,
      b = Math.hypot(u, p) || 1;
    if (!this.#ge && Math.abs(b - f) <= TouchManager.MIN_TOUCH_DISTANCE_TO_PINCH) return;
    o.touch0X = s;
    o.touch0Y = n;
    o.touch1X = r;
    o.touch1Y = a;
    if (!this.#ge) {
      this.#ge = !0;
      return;
    }
    const w = [(s + r) / 2, (n + a) / 2];
    this.#we?.(w, b, f);
  }
  #Te(t) {
    if (!(t.touches.length >= 2)) {
      if (this.#Ce) {
        this.#Ce.abort();
        this.#Ce = null;
        this.#ye?.();
      }
      if (this.#xe) {
        stopEvent(t);
        this.#xe = null;
        this.#ge = !1;
      }
    }
  }
  destroy() {
    this.#Ee?.abort();
    this.#Ee = null;
    this.#Ae?.abort();
    this.#Ae = null;
  }
}