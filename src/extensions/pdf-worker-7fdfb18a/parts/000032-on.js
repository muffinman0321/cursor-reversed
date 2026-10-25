class on {
    #na;
    #Nl = !1;
    #Ul = null;
    #zl = null;
    #Hl = null;
    #jl = new Map();
    #$l = !1;
    #Vl = !1;
    #Gl = !1;
    #Wl = null;
    #ql = null;
    #Xl = null;
    #Yl = null;
    #Kl = null;
    #Ql = -1;
    #b;
    static _initialized = !1;
    static #G = new Map([Us, Zs, an, qs, rn].map(t => [t._editorType, t]));
    constructor({
      uiManager: t,
      pageIndex: e,
      div: i,
      structTreeLayer: s,
      accessibilityManager: n,
      annotationLayer: r,
      drawLayer: a,
      textLayer: o,
      viewport: l,
      l10n: h
    }) {
      const c = [...on.#G.values()];
      if (!on._initialized) {
        on._initialized = !0;
        for (const e of c) e.initialize(h, t);
      }
      t.registerEditorTypes(c), this.#b = t, this.pageIndex = e, this.div = i, this.#na = n, this.#Ul = r, this.viewport = l, this.#Xl = o, this.drawLayer = a, this._structTree = s, this.#b.addLayer(this);
    }
    get isEmpty() {
      return 0 === this.#jl.size;
    }
    get isInvisible() {
      return this.isEmpty && this.#b.getMode() === d.NONE;
    }
    updateToolbar(t) {
      this.#b.updateToolbar(t);
    }
    updateMode(t = this.#b.getMode()) {
      switch (this.#Jl(), t) {
        case d.NONE:
          return this.div.classList.toggle("nonEditing", !0), this.disableTextSelection(), this.togglePointerEvents(!1), this.toggleAnnotationLayerPointerEvents(!0), void this.disableClick();
        case d.INK:
          this.disableTextSelection(), this.togglePointerEvents(!0), this.enableClick();
          break;
        case d.HIGHLIGHT:
          this.enableTextSelection(), this.togglePointerEvents(!1), this.disableClick();
          break;
        default:
          this.disableTextSelection(), this.togglePointerEvents(!0), this.enableClick();
      }
      this.toggleAnnotationLayerPointerEvents(!1);
      const {
        classList: e
      } = this.div;
      if (e.toggle("nonEditing", !1), t === d.POPUP) e.toggle("commentEditing", !0);else {
        e.toggle("commentEditing", !1);
        for (const i of on.#G.values()) e.toggle(`${i._type}Editing`, t === i._editorType);
      }
      this.div.hidden = !1;
    }
    hasTextLayer(t) {
      return t === this.#Xl?.div;
    }
    setEditingState(t) {
      this.#b.setEditingState(t);
    }
    addCommands(t) {
      this.#b.addCommands(t);
    }
    cleanUndoStack(t) {
      this.#b.cleanUndoStack(t);
    }
    toggleDrawing(t = !1) {
      this.div.classList.toggle("drawing", !t);
    }
    togglePointerEvents(t = !1) {
      this.div.classList.toggle("disabled", !t);
    }
    toggleAnnotationLayerPointerEvents(t = !1) {
      this.#Ul?.div.classList.toggle("disabled", !t);
    }
    get #Zl() {
      return 0 !== this.#jl.size ? this.#jl.values() : this.#b.getEditors(this.pageIndex);
    }
    async enable() {
      this.#Gl = !0, this.div.tabIndex = 0, this.togglePointerEvents(!0), this.div.classList.toggle("nonEditing", !1), this.#Kl?.abort(), this.#Kl = null;
      const t = new Set();
      for (const e of this.#Zl) e.enableEditing(), e.show(!0), e.annotationElementId && (this.#b.removeChangedExistingAnnotation(e), t.add(e.annotationElementId));
      const e = this.#Ul;
      if (e) for (const i of e.getEditableAnnotations()) {
        if (i.hide(), this.#b.isDeletedAnnotationElement(i.data.id)) continue;
        if (t.has(i.data.id)) continue;
        const e = await this.deserialize(i);
        e && (this.addOrRebuild(e), e.enableEditing());
      }
      this.#Gl = !1, this.#b._eventBus.dispatch("editorsrendered", {
        source: this,
        pageNumber: this.pageIndex + 1
      });
    }
    disable() {
      if (this.#Vl = !0, this.div.tabIndex = -1, this.togglePointerEvents(!1), this.div.classList.toggle("nonEditing", !0), this.#Xl && !this.#Kl) {
        this.#Kl = new AbortController();
        const t = this.#b.combinedSignal(this.#Kl);
        this.#Xl.div.addEventListener("pointerdown", t => {
          const {
            clientX: e,
            clientY: i,
            timeStamp: s
          } = t;
          if (s - this.#Ql > 500) return void (this.#Ql = s);
          this.#Ql = -1;
          const {
            classList: n
          } = this.div;
          n.toggle("getElements", !0);
          const r = document.elementsFromPoint(e, i);
          if (n.toggle("getElements", !1), !this.div.contains(r[0])) return;
          let a;
          const o = new RegExp(`^${c}[0-9]+$`);
          for (const t of r) if (o.test(t.id)) {
            a = t.id;
            break;
          }
          if (!a) return;
          const l = this.#jl.get(a);
          null === l?.annotationElementId && (t.stopPropagation(), t.preventDefault(), l.dblclick(t));
        }, {
          signal: t,
          capture: !0
        });
      }
      const t = this.#Ul;
      if (t) {
        const e = new Map(),
          i = new Map();
        for (const s of this.#Zl) s.disableEditing(), s.annotationElementId ? null === s.serialize() ? (i.set(s.annotationElementId, s), this.getEditableAnnotation(s.annotationElementId)?.show(), s.remove()) : e.set(s.annotationElementId, s) : s.updateFakeAnnotationElement(t);
        const s = t.getEditableAnnotations();
        for (const t of s) {
          const {
            id: s
          } = t.data;
          if (this.#b.isDeletedAnnotationElement(s)) {
            t.updateEdited({
              deleted: !0
            });
            continue;
          }
          let n = i.get(s);
          n ? (n.resetAnnotationElement(t), n.show(!1), t.show()) : (n = e.get(s), n && (this.#b.addChangedExistingAnnotation(n), n.renderAnnotationElement(t) && n.show(!1)), t.show());
        }
      }
      this.#Jl(), this.isEmpty && (this.div.hidden = !0);
      const {
        classList: e
      } = this.div;
      for (const t of on.#G.values()) e.remove(`${t._type}Editing`);
      this.disableTextSelection(), this.toggleAnnotationLayerPointerEvents(!0), this.#Vl = !1;
    }
    getEditableAnnotation(t) {
      return this.#Ul?.getEditableAnnotation(t) || null;
    }
    setActiveEditor(t) {
      this.#b.getActive() !== t && this.#b.setActiveEditor(t);
    }
    enableTextSelection() {
      if (this.div.tabIndex = -1, this.#Xl?.div && !this.#Yl) {
        this.#Yl = new AbortController();
        const t = this.#b.combinedSignal(this.#Yl);
        this.#Xl.div.addEventListener("pointerdown", this.#th.bind(this), {
          signal: t
        }), this.#Xl.div.classList.add("highlighting");
      }
    }
    disableTextSelection() {
      this.div.tabIndex = 0, this.#Xl?.div && this.#Yl && (this.#Yl.abort(), this.#Yl = null, this.#Xl.div.classList.remove("highlighting"));
    }
    #th(t) {
      this.#b.unselectAll();
      const {
        target: e
      } = t;
      if (e === this.#Xl.div || ("img" === e.getAttribute("role") || e.classList.contains("endOfContent")) && this.#Xl.div.contains(e)) {
        const {
          isMac: e
        } = N.platform;
        if (0 !== t.button || t.ctrlKey && e) return;
        this.#b.showAllEditors("highlight", !0, !0), this.#Xl.div.classList.add("free"), this.toggleDrawing(), qs.startHighlighting(this, "ltr" === this.#b.direction, {
          target: this.#Xl.div,
          x: t.x,
          y: t.y
        }), this.#Xl.div.addEventListener("pointerup", () => {
          this.#Xl.div.classList.remove("free"), this.toggleDrawing(!0);
        }, {
          once: !0,
          signal: this.#b._signal
        }), t.preventDefault();
      }
    }
    enableClick() {
      if (this.#zl) return;
      this.#zl = new AbortController();
      const t = this.#b.combinedSignal(this.#zl);
      this.div.addEventListener("pointerdown", this.pointerdown.bind(this), {
        signal: t
      });
      const e = this.pointerup.bind(this);
      this.div.addEventListener("pointerup", e, {
        signal: t
      }), this.div.addEventListener("pointercancel", e, {
        signal: t
      });
    }
    disableClick() {
      this.#zl?.abort(), this.#zl = null;
    }
    attach(t) {
      this.#jl.set(t.id, t);
      const {
        annotationElementId: e
      } = t;
      e && this.#b.isDeletedAnnotationElement(e) && this.#b.removeDeletedAnnotationElement(t);
    }
    detach(t) {
      this.#jl.delete(t.id), this.#na?.removePointerInTextLayer(t.contentDiv), !this.#Vl && t.annotationElementId && this.#b.addDeletedAnnotationElement(t);
    }
    remove(t) {
      this.detach(t), this.#b.removeEditor(t), t.div.remove(), t.isAttachedToDOM = !1;
    }
    changeParent(t) {
      t.parent !== this && (t.parent && t.annotationElementId && (this.#b.addDeletedAnnotationElement(t.annotationElementId), Ut.deleteAnnotationElement(t), t.annotationElementId = null), this.attach(t), t.parent?.detach(t), t.setParent(this), t.div && t.isAttachedToDOM && (t.div.remove(), this.div.append(t.div)));
    }
    add(t) {
      if (t.parent !== this || !t.isAttachedToDOM) {
        if (this.changeParent(t), this.#b.addEditor(t), this.attach(t), !t.isAttachedToDOM) {
          const e = t.render();
          this.div.append(e), t.isAttachedToDOM = !0;
        }
        t.fixAndSetPosition(), t.onceAdded(!this.#Gl), this.#b.addToAnnotationStorage(t), t._reportTelemetry(t.telemetryInitialData);
      }
    }
    moveEditorInDOM(t) {
      if (!t.isAttachedToDOM) return;
      const {
        activeElement: e
      } = document;
      t.div.contains(e) && !this.#Hl && (t._focusEventsAllowed = !1, this.#Hl = setTimeout(() => {
        this.#Hl = null, t.div.contains(document.activeElement) ? t._focusEventsAllowed = !0 : (t.div.addEventListener("focusin", () => {
          t._focusEventsAllowed = !0;
        }, {
          once: !0,
          signal: this.#b._signal
        }), e.focus());
      }, 0)), t._structTreeParentId = this.#na?.moveElementInDOM(this.div, t.div, t.contentDiv, !0);
    }
    addOrRebuild(t) {
      t.needsToBeRebuilt() ? (t.parent ||= this, t.rebuild(), t.show()) : this.add(t);
    }
    addUndoableEditor(t) {
      this.addCommands({
        cmd: () => t._uiManager.rebuild(t),
        undo: () => {
          t.remove();
        },
        mustExec: !1
      });
    }
    getEditorByUID(t) {
      for (const e of this.#jl.values()) if (e.uid === t) return e;
      return null;
    }
    getNextId() {
      return this.#b.getId();
    }
    get #eh() {
      return on.#G.get(this.#b.getMode());
    }
    combinedSignal(t) {
      return this.#b.combinedSignal(t);
    }
    #ih(t) {
      const e = this.#eh;
      return e ? new e.prototype.constructor(t) : null;
    }
    canCreateNewEmptyEditor() {
      return this.#eh?.canCreateNewEmptyEditor();
    }
    async pasteEditor(t, e) {
      this.updateToolbar(t), await this.#b.updateMode(t.mode);
      const {
          offsetX: i,
          offsetY: s
        } = this.#sh(),
        n = this.getNextId(),
        r = this.#ih({
          parent: this,
          id: n,
          x: i,
          y: s,
          uiManager: this.#b,
          isCentered: !0,
          ...e
        });
      r && this.add(r);
    }
    async deserialize(t) {
      return (await on.#G.get(t.annotationType ?? t.annotationEditorType)?.deserialize(t, this, this.#b)) || null;
    }
    createAndAddNewEditor(t, e, i = {}) {
      const s = this.getNextId(),
        n = this.#ih({
          parent: this,
          id: s,
          x: t.offsetX,
          y: t.offsetY,
          uiManager: this.#b,
          isCentered: e,
          ...i
        });
      return n && this.add(n), n;
    }
    get boundingClientRect() {
      return this.div.getBoundingClientRect();
    }
    #sh() {
      const {
          x: t,
          y: e,
          width: i,
          height: s
        } = this.boundingClientRect,
        n = Math.max(0, t),
        r = Math.max(0, e),
        a = (n + Math.min(window.innerWidth, t + i)) / 2 - t,
        o = (r + Math.min(window.innerHeight, e + s)) / 2 - e,
        [l, h] = this.viewport.rotation % 180 == 0 ? [a, o] : [o, a];
      return {
        offsetX: l,
        offsetY: h
      };
    }
    addNewEditor(t = {}) {
      this.createAndAddNewEditor(this.#sh(), !0, t);
    }
    setSelected(t) {
      this.#b.setSelected(t);
    }
    toggleSelected(t) {
      this.#b.toggleSelected(t);
    }
    unselect(t) {
      this.#b.unselect(t);
    }
    pointerup(t) {
      const {
        isMac: e
      } = N.platform;
      if (0 !== t.button || t.ctrlKey && e) return;
      if (t.target !== this.div) return;
      if (!this.#$l) return;
      if (this.#$l = !1, this.#eh?.isDrawer && this.#eh.supportMultipleDrawings) return;
      if (!this.#Nl) return void (this.#Nl = !0);
      const i = this.#b.getMode();
      i !== d.STAMP && i !== d.SIGNATURE ? this.createAndAddNewEditor(t, !1) : this.#b.unselectAll();
    }
    pointerdown(t) {
      if (this.#b.getMode() === d.HIGHLIGHT && this.enableTextSelection(), this.#$l) return void (this.#$l = !1);
      const {
        isMac: e
      } = N.platform;
      if (0 !== t.button || t.ctrlKey && e) return;
      if (t.target !== this.div) return;
      if (this.#$l = !0, this.#eh?.isDrawer) return void this.startDrawingSession(t);
      const i = this.#b.getActive();
      this.#Nl = !i || i.isEmpty();
    }
    startDrawingSession(t) {
      if (this.div.focus({
        preventScroll: !0
      }), this.#Wl) return void this.#eh.startDrawing(this, this.#b, !1, t);
      this.#b.setCurrentDrawingSession(this), this.#Wl = new AbortController();
      const e = this.#b.combinedSignal(this.#Wl);
      this.div.addEventListener("blur", ({
        relatedTarget: t
      }) => {
        t && !this.div.contains(t) && (this.#ql = null, this.commitOrRemove());
      }, {
        signal: e
      }), this.#eh.startDrawing(this, this.#b, !1, t);
    }
    pause(t) {
      if (t) {
        const {
          activeElement: t
        } = document;
        this.div.contains(t) && (this.#ql = t);
      } else this.#ql && setTimeout(() => {
        this.#ql?.focus(), this.#ql = null;
      }, 0);
    }
    endDrawingSession(t = !1) {
      return this.#Wl ? (this.#b.setCurrentDrawingSession(null), this.#Wl.abort(), this.#Wl = null, this.#ql = null, this.#eh.endDrawing(t)) : null;
    }
    findNewParent(t, e, i) {
      const s = this.#b.findParent(e, i);
      return null !== s && s !== this && (s.changeParent(t), !0);
    }
    commitOrRemove() {
      return !!this.#Wl && (this.endDrawingSession(), !0);
    }
    onScaleChanging() {
      this.#Wl && this.#eh.onScaleChangingWhenDrawing(this);
    }
    destroy() {
      this.commitOrRemove(), this.#b.getActive()?.parent === this && (this.#b.commitOrRemove(), this.#b.setActiveEditor(null)), this.#Hl && (clearTimeout(this.#Hl), this.#Hl = null);
      for (const t of this.#jl.values()) this.#na?.removePointerInTextLayer(t.contentDiv), t.setParent(null), t.isAttachedToDOM = !1, t.div.remove();
      this.div = null, this.#jl.clear(), this.#b.removeLayer(this);
    }
    #Jl() {
      for (const t of this.#jl.values()) t.isEmpty() && t.remove();
    }
    render({
      viewport: t
    }) {
      this.viewport = t, gt(this.div, t);
      for (const t of this.#b.getEditors(this.pageIndex)) this.add(t), t.rebuild();
      this.updateMode();
    }
    update({
      viewport: t
    }) {
      this.#b.commitOrRemove(), this.#Jl();
      const e = this.viewport.rotation,
        i = t.rotation;
      if (this.viewport = t, gt(this.div, {
        rotation: i
      }), e !== i) for (const t of this.#jl.values()) t.rotate(i);
    }
    get pageDimensions() {
      const {
        pageWidth: t,
        pageHeight: e
      } = this.viewport.rawDims;
      return [t, e];
    }
    get scale() {
      return this.#b.viewParameters.realScale;
    }
  }
  class ln {
    #Mr = null;
    #nh = new Map();
    #rh = new Map();
    static #x = 0;
    constructor({
      pageIndex: t
    }) {
      this.pageIndex = t;
    }
    setParent(t) {
      if (this.#Mr) {
        if (this.#Mr !== t) {
          if (this.#nh.size > 0) for (const e of this.#nh.values()) e.remove(), t.append(e);
          this.#Mr = t;
        }
      } else this.#Mr = t;
    }
    static get _svgFactory() {
      return M(this, "_svgFactory", new as());
    }
    static #ah(t, [e, i, s, n]) {
      const {
        style: r
      } = t;
      r.top = 100 * i + "%", r.left = 100 * e + "%", r.width = 100 * s + "%", r.height = 100 * n + "%";
    }
    #oh() {
      const t = ln._svgFactory.create(1, 1, !0);
      return this.#Mr.append(t), t.setAttribute("aria-hidden", !0), t;
    }
    #lh(t, e) {
      const i = ln._svgFactory.createElement("clipPath");
      t.append(i);
      const s = `clip_${e}`;
      i.setAttribute("id", s), i.setAttribute("clipPathUnits", "objectBoundingBox");
      const n = ln._svgFactory.createElement("use");
      return i.append(n), n.setAttribute("href", `#${e}`), n.classList.add("clip"), s;
    }
    #hh(t, e) {
      for (const [i, s] of Object.entries(e)) null === s ? t.removeAttribute(i) : t.setAttribute(i, s);
    }
    draw(t, e = !1, i = !1) {
      const s = ln.#x++,
        n = this.#oh(),
        r = ln._svgFactory.createElement("defs");
      n.append(r);
      const a = ln._svgFactory.createElement("path");
      r.append(a);
      const o = `path_p${this.pageIndex}_${s}`;
      a.setAttribute("id", o), a.setAttribute("vector-effect", "non-scaling-stroke"), e && this.#rh.set(s, a);
      const l = i ? this.#lh(r, o) : null,
        h = ln._svgFactory.createElement("use");
      return n.append(h), h.setAttribute("href", `#${o}`), this.updateProperties(n, t), this.#nh.set(s, n), {
        id: s,
        clipPathId: `url(#${l})`
      };
    }
    drawOutline(t, e) {
      const i = ln.#x++,
        s = this.#oh(),
        n = ln._svgFactory.createElement("defs");
      s.append(n);
      const r = ln._svgFactory.createElement("path");
      n.append(r);
      const a = `path_p${this.pageIndex}_${i}`;
      let o;
      if (r.setAttribute("id", a), r.setAttribute("vector-effect", "non-scaling-stroke"), e) {
        const t = ln._svgFactory.createElement("mask");
        n.append(t), o = `mask_p${this.pageIndex}_${i}`, t.setAttribute("id", o), t.setAttribute("maskUnits", "objectBoundingBox");
        const e = ln._svgFactory.createElement("rect");
        t.append(e), e.setAttribute("width", "1"), e.setAttribute("height", "1"), e.setAttribute("fill", "white");
        const s = ln._svgFactory.createElement("use");
        t.append(s), s.setAttribute("href", `#${a}`), s.setAttribute("stroke", "none"), s.setAttribute("fill", "black"), s.setAttribute("fill-rule", "nonzero"), s.classList.add("mask");
      }
      const l = ln._svgFactory.createElement("use");
      s.append(l), l.setAttribute("href", `#${a}`), o && l.setAttribute("mask", `url(#${o})`);
      const h = l.cloneNode();
      return s.append(h), l.classList.add("mainOutline"), h.classList.add("secondaryOutline"), this.updateProperties(s, t), this.#nh.set(i, s), i;
    }
    finalizeDraw(t, e) {
      this.#rh.delete(t), this.updateProperties(t, e);
    }
    updateProperties(t, e) {
      if (!e) return;
      const {
          root: i,
          bbox: s,
          rootClass: n,
          path: r
        } = e,
        a = "number" == typeof t ? this.#nh.get(t) : t;
      if (a) {
        if (i && this.#hh(a, i), s && ln.#ah(a, s), n) {
          const {
            classList: t
          } = a;
          for (const [e, i] of Object.entries(n)) t.toggle(e, i);
        }
        if (r) {
          const t = a.firstChild.firstChild;
          this.#hh(t, r);
        }
      }
    }
    updateParent(t, e) {
      if (e === this) return;
      const i = this.#nh.get(t);
      i && (e.#Mr.append(i), this.#nh.delete(t), e.#nh.set(t, i));
    }
    remove(t) {
      this.#rh.delete(t), null !== this.#Mr && (this.#nh.get(t).remove(), this.#nh.delete(t));
    }
    destroy() {
      this.#Mr = null;
      for (const t of this.#nh.values()) t.remove();
      this.#nh.clear(), this.#rh.clear();
    }
  }
  globalThis._pdfjsTestingUtils = {
    HighlightOutliner: $s
  }, globalThis.pdfjsLib = {
    AbortException: B,
    AnnotationEditorLayer: on,
    AnnotationEditorParamsType: u,
    AnnotationEditorType: d,
    AnnotationEditorUIManager: Bt,
    AnnotationLayer: Os,
    AnnotationMode: h,
    AnnotationType: m,
    applyOpacity: yt,
    build: Zi,
    ColorPicker: ts,
    createValidAbsoluteUrl: C,
    CSSConstants: vt,
    DOMSVGFactory: as,
    DrawLayer: ln,
    FeatureTest: N,
    fetchData: J,
    findContrastColor: Et,
    getDocument: $i,
    getFilenameFromUrl: st,
    getPdfFilenameFromUrl: nt,
    getRGB: dt,
    getUuid: V,
    getXfaPageViewport: ct,
    GlobalWorkerOptions: pi,
    ImageKind: g,
    InvalidPDFException: I,
    isDataScheme: et,
    isPdfFile: it,
    isValidExplicitDest: Jt,
    MathClamp: W,
    noContextMenu: ot,
    normalizeUnicode: $,
    OPS: b,
    OutputScale: mt,
    PasswordResponses: v,
    PDFDataRangeTransport: Gi,
    PDFDateString: ht,
    PDFWorker: Xi,
    PermissionFlag: p,
    PixelsPerInch: Q,
    RenderingCancelledException: tt,
    renderRichText: Ct,
    ResponseException: R,
    setLayerDimensions: gt,
    shadow: M,
    SignatureExtractor: en,
    stopEvent: lt,
    SupportedImageMimeTypes: ft,
    TextLayer: ji,
    TouchManager: Nt,
    updateUrlHash: T,
    Util: z,
    VerbosityLevel: f,
    version: Ji,
    XfaLayer: Y
  };
  class hn extends Error {
    constructor(t, e) {
      void 0 !== e ? super(t ?? "Invalid PDF", {
        cause: e
      }) : super(t ?? "Invalid PDF"), this.name = "InvalidPDFException", Object.setPrototypeOf(this, hn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, hn);
    }
  }
  class cn extends Error {
    constructor(t, e) {
      void 0 !== e ? super(t ?? "Password required or incorrect", {
        cause: e
      }) : super(t ?? "Password required or incorrect"), this.name = "PasswordException", Object.setPrototypeOf(this, cn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, cn);
    }
  }
  class dn extends Error {
    constructor(t, e) {
      void 0 !== e ? super(t ?? "PDF format error", {
        cause: e
      }) : super(t ?? "PDF format error"), this.name = "FormatError", Object.setPrototypeOf(this, dn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, dn);
    }
  }
  class un extends Error {
    constructor(t, e, i) {
      void 0 !== i ? super(t ?? "Unknown error", {
        cause: i
      }) : super(t ?? "Unknown error"), this.name = "UnknownErrorException", Object.setPrototypeOf(this, un.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, un), this.details = e;
    }
  }
  class pn extends Error {
    constructor(t, e, i, s) {
      void 0 !== s ? super(t ?? "Response error", {
        cause: s
      }) : super(t ?? "Response error"), this.name = "ResponseException", Object.setPrototypeOf(this, pn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, pn), this.status = e, this.missing = i;
    }
  }
  class gn extends Error {
    constructor(t, e) {
      void 0 !== e ? super(t ?? "Operation aborted", {
        cause: e
      }) : super(t ?? "Operation aborted"), this.name = "AbortException", Object.setPrototypeOf(this, gn.prototype), "function" == typeof Error.captureStackTrace && Error.captureStackTrace(this, gn);
    }
  }
  class mn {
    static tolerance = 2;
    static applyTransform(t, e) {
      return [t[0] * e[0] + t[1] * e[2] + e[4], t[0] * e[1] + t[1] * e[3] + e[5]];
    }
  }
  class fn extends mn {
    x;
    y;
    constructor(t, e) {
      super(), this.x = t, this.y = e;
    }
    equal(t) {
      return t.x === this.x && t.y === this.y;
    }
    transform(t) {
      const e = mn.applyTransform([this.x, this.y], t);
      return this.x = e[0], this.y = e[1], this;
    }
  }
  var bn;
  !function (t) {
    t[t.None = 0] = "None", t[t.Horizontal = 1] = "Horizontal", t[t.Vertical = 2] = "Vertical";
  }(bn || (bn = {}));
  class vn extends mn {
    from;
    to;
    direction = bn.None;
    length = 0;
    intersections = [];
    gaps = [];
    constructor(t, e) {
      super(), this.from = t, this.to = e, this.init();
    }
    init() {
      let t = this.from,
        e = this.to;
      if (Math.abs(t.y - e.y) < mn.tolerance) {
        if (this.direction = bn.Horizontal, e.y = t.y, t.x > e.x) {
          const i = t;
          t = e, e = i;
        }
        this.length = e.x - t.x;
      } else if (Math.abs(t.x - e.x) < mn.tolerance) {
        if (this.direction = bn.Vertical, e.x = t.x, t.y > e.y) {
          const i = t;
          t = e, e = i;
        }
        this.length = e.y - t.y;
      }
      this.from = t, this.to = e;
    }
    _valid = void 0;
    get valid() {
      return void 0 === this._valid && (this._valid = this.direction !== bn.None && this.length > mn.tolerance), this._valid;
    }
    get normalized() {
      return this.direction === bn.Horizontal ? new vn(new fn(this.from.x - mn.tolerance, this.from.y), new fn(this.to.x + mn.tolerance, this.from.y)) : this.direction === bn.Vertical ? new vn(new fn(this.from.x, this.from.y - mn.tolerance), new fn(this.from.x, this.to.y + mn.tolerance)) : this;
    }
    addGap(t) {
      this.gaps.push(t);
    }
    containsPoint(t) {
      return this.direction === bn.Vertical ? this.from.x === t.x && t.y >= this.from.y && t.y <= this.to.y : this.direction === bn.Horizontal && this.from.y === t.y && t.x >= this.from.x && t.x <= this.to.x;
    }
    addIntersectionPoint(t) {
      for (const e of this.intersections) if (e.equal(t)) return;
      this.intersections.push(t);
    }
    intersection(t) {
      let e;
      if (!this.valid || !t.valid) return e;
      const i = this.normalized,
        s = t.normalized;
      if (this.direction === bn.Horizontal && t.direction === bn.Vertical) {
        const n = s.from.x,
          r = i.from.y;
        if (n > i.from.x && n < i.to.x && r > s.from.y && r < s.to.y) {
          const i = new fn(n, r);
          this.addIntersectionPoint(i), t.addIntersectionPoint(i), e = i;
        }
      } else if (this.direction === bn.Vertical && t.direction === bn.Horizontal) {
        const n = i.from.x,
          r = s.from.y;
        if (n > s.from.x && n < s.to.x && r > i.from.y && r < i.to.y) {
          const i = new fn(n, r);
          this.addIntersectionPoint(i), t.addIntersectionPoint(i), e = i;
        }
      }
      return e;
    }
    transform(t) {
      const e = this.from.transform(t),
        i = this.to.transform(t),
        s = Math.min(e.x, i.x),
        n = Math.min(e.y, i.y),
        r = Math.abs(e.x - i.x),
        a = Math.abs(e.y - i.y);
      return this.from = new fn(s, n), this.to = new fn(s + r, n + a), this.init(), this;
    }
  }
  class yn {
    minXY;
    maxXY;
    rows;
    rowPivots;
    colPivots;
    constructor(t, e, i, s) {
      this.minXY = t, this.maxXY = e, this.rows = [], this.rowPivots = i, this.colPivots = s;
    }
    findCell(t, e) {
      if (t >= this.minXY.x && e >= this.minXY.y && t <= this.maxXY.x && e <= this.maxXY.y) for (const i of this.rows) for (const s of i) if (s.minXY.x <= t && s.minXY.y <= e && s.maxXY.x >= t && s.maxXY.y >= e) return s;
    }
    get cellCount() {
      return this.rows.reduce((t, e) => t + e.length, 0);
    }
    get rowCount() {
      return this.rows.length;
    }
    check() {
      const t = (this.colPivots.length - 1) * (this.rowPivots.length - 1);
      let e = 0;
      for (const t of this.rows) for (const i of t) e += (i.colspan || 1) * (i.rowspan || 1);
      return t === e;
    }
    toArray() {
      const t = [];
      for (const e of this.rows) {
        const i = [];
        for (const t of e) {
          let e = t.text.join("");
          e = e.replace(/^[\s]+|[\s]+$/g, ""), e = e.trim(), i.push(e);
        }
        t.push(i);
      }
      return t;
    }
  }
  class wn {
    hLines = [];
    vLines = [];
    constructor(t) {
      t.direction === bn.Horizontal ? this.hLines.push(t) : t.direction === bn.Vertical && this.vLines.push(t);
    }
    get isValid() {
      return this.hLines.length + this.vLines.length > 4;
    }
    get rowPivots() {
      const t = new Set();
      for (const e of this.hLines) t.add(e.from.y);
      return [...t].sort((t, e) => t - e);
    }
    get colPivots() {
      const t = new Set();
      for (const e of this.vLines) t.add(e.from.x);
      return [...t].sort((t, e) => t - e);
    }
    add(t) {
      if (this.intersection(t)) {
        if (t.direction === bn.Horizontal) return this.hLines.push(t), !0;
        if (t.direction === bn.Vertical) return this.vLines.push(t), !0;
      }
      return !1;
    }
    intersection(t) {
      let e = !1;
      if (!t.valid) return e;
      if (t.direction === bn.Horizontal) for (const i of this.vLines) t.intersection(i) && (e = !0);else if (t.direction === bn.Vertical) for (const i of this.hLines) t.intersection(i) && (e = !0);
      return e;
    }
    getSameHorizontal(t) {
      const e = [t],
        i = [];
      for (; this.hLines.length > 0;) {
        const s = this.hLines.shift();
        s && (s.from.y === t.from.y ? e.push(s) : i.push(s));
      }
      return this.hLines = i, e;
    }
    getSameVertical(t) {
      const e = [t],
        i = [];
      for (; this.vLines.length > 0;) {
        const s = this.vLines.shift();
        s && (s.from.x === t.from.x ? e.push(s) : i.push(s));
      }
      return this.vLines = i, e;
    }
    mergeHorizontalLines(t) {
      t.sort((t, e) => t.from.x - e.from.x);
      const e = t[0].from.x,
        i = t[t.length - 1].to.x,
        s = new vn(new fn(e, t[0].from.y), new fn(i, t[0].from.y));
      for (let e = 1; e < t.length; e++) {
        const i = t[e - 1],
          n = t[e];
        if (Math.abs(i.to.x - n.from.x) > mn.tolerance) {
          const t = new vn(new fn(i.to.x, i.from.y), new fn(n.from.x, n.from.y));
          s.addGap(t);
        }
      }
      return s;
    }
    mergeVerticalLines(t) {
      t.sort((t, e) => t.from.y - e.from.y);
      const e = t[0].from.y,
        i = t[t.length - 1].to.y,
        s = new vn(new fn(t[0].from.x, e), new fn(t[0].from.x, i));
      for (let e = 1; e < t.length; e++) {
        const i = t[e - 1],
          n = t[e];
        if (Math.abs(i.to.y - n.from.y) > mn.tolerance) {
          const t = new vn(new fn(i.to.x, i.to.y), new fn(i.to.x, n.from.y));
          s.addGap(t);
        }
      }
      return s;
    }
    normalize() {
      this.hLines = this.hLines.filter(t => t.intersections.length > 1), this.vLines = this.vLines.filter(t => t.intersections.length > 1), this.hLines.sort((t, e) => t.from.y - e.from.y), this.vLines.sort((t, e) => t.from.x - e.from.x);
      const t = [];
      for (; this.hLines.length > 0;) {
        const e = this.hLines.shift();
        if (!e) continue;
        const i = this.getSameHorizontal(e),
          s = this.mergeHorizontalLines(i);
        t.push(s);
      }
      this.hLines = t;
      const e = [];
      for (; this.vLines.length > 0;) {
        const t = this.vLines.shift();
        if (!t) continue;
        const i = this.getSameVertical(t),
          s = this.mergeVerticalLines(i);
        e.push(s);
      }
      this.vLines = e;
    }
    verticalExists(t, e, i) {
      if (t.direction !== bn.Vertical) throw new Error("Line is not vertical");
      if (e >= i) throw new Error("y1 must be less than y2");
      if (t.from.y <= e && t.to.y >= i) {
        for (const s of t.gaps) if (s.from.y <= e && s.to.y >= i) return !1;
        return !0;
      }
      return !1;
    }
    horizontalExists(t, e, i) {
      if (t.direction !== bn.Horizontal) throw new Error("Line is not horizontal");
      if (e >= i) throw new Error("x1 must be less than x2");
      if (t.from.x <= e && t.to.x >= i) {
        for (const s of t.gaps) if (s.from.x <= e && s.to.x >= i) return !1;
        return !0;
      }
      return !1;
    }
    findBottomLineIndex(t, e) {
      for (let i = t; i < this.hLines.length; i++) {
        const t = this.hLines[i];
        if (t.from.x <= e && t.to.x >= e) return i;
      }
      return -1;
    }
    findVerticalLineIndexs(t, e) {
      const i = [];
      for (let s = 0; s < this.vLines.length; s++) {
        const n = this.vLines[s];
        n.from.y <= e && n.to.y >= e && t.intersection(n) && i.push(s);
      }
      return i;
    }
    getRow(t, e, i) {
      const s = [],
        n = this.hLines[t],
        r = this.findVerticalLineIndexs(n, i);
      for (let i = 1; i < r.length; i++) {
        const a = this.vLines[r[i - 1]],
          o = this.vLines[r[i]],
          l = (a.from.x + o.from.x) / 2,
          h = this.findBottomLineIndex(e, l),
          c = this.hLines[h],
          d = {
            minXY: new fn(a.from.x, n.from.y),
            maxXY: new fn(o.from.x, c.from.y),
            width: o.from.x - a.from.x,
            height: c.from.y - n.from.y,
            text: []
          },
          u = r[i] - r[i - 1],
          p = h - t;
        u > 1 && (d.colspan = u), p > 1 && (d.rowspan = p), s.push(d);
      }
      return s;
    }
    toData() {
      const t = this.rowPivots,
        e = this.colPivots,
        i = new fn(e[0], t[0]),
        s = new fn(e[e.length - 1], t[t.length - 1]),
        n = new yn(i, s, t, e);
      for (let t = 1; t < this.hLines.length; t++) {
        const e = this.hLines[t - 1],
          i = this.hLines[t],
          s = (e.from.y + i.from.y) / 2,
          r = this.getRow(t - 1, t, s);
        n.rows.push(r);
      }
      return n;
    }
  }