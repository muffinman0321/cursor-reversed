class AnnotationEditorLayer {
  #na;
  #Nl = !1;
  #Ul = null;
  #Hl = null;
  #zl = null;
  #Gl = new Map();
  #Wl = !1;
  #Vl = !1;
  #$l = !1;
  #jl = null;
  #ql = null;
  #Xl = null;
  #Kl = null;
  #Yl = null;
  #Ql = -1;
  #b;
  static _initialized = !1;
  static #$ = new Map([FreeTextEditor, InkEditor, StampEditor, HighlightEditor, SignatureEditor].map(t => [t._editorType, t]));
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
    const d = [...AnnotationEditorLayer.#$.values()];
    if (!AnnotationEditorLayer._initialized) {
      AnnotationEditorLayer._initialized = !0;
      for (const e of d) e.initialize(h, t);
    }
    t.registerEditorTypes(d);
    this.#b = t;
    this.pageIndex = e;
    this.div = i;
    this.#na = n;
    this.#Ul = r;
    this.viewport = l;
    this.#Xl = o;
    this.drawLayer = a;
    this._structTree = s;
    this.#b.addLayer(this);
  }
  get isEmpty() {
    return 0 === this.#Gl.size;
  }
  get isInvisible() {
    return this.isEmpty && this.#b.getMode() === p.NONE;
  }
  updateToolbar(t) {
    this.#b.updateToolbar(t);
  }
  updateMode(t = this.#b.getMode()) {
    this.#Jl();
    switch (t) {
      case p.NONE:
        this.div.classList.toggle("nonEditing", !0);
        this.disableTextSelection();
        this.togglePointerEvents(!1);
        this.toggleAnnotationLayerPointerEvents(!0);
        this.disableClick();
        return;
      case p.INK:
        this.disableTextSelection();
        this.togglePointerEvents(!0);
        this.enableClick();
        break;
      case p.HIGHLIGHT:
        this.enableTextSelection();
        this.togglePointerEvents(!1);
        this.disableClick();
        break;
      default:
        this.disableTextSelection();
        this.togglePointerEvents(!0);
        this.enableClick();
    }
    this.toggleAnnotationLayerPointerEvents(!1);
    const {
      classList: e
    } = this.div;
    e.toggle("nonEditing", !1);
    if (t === p.POPUP) e.toggle("commentEditing", !0);else {
      e.toggle("commentEditing", !1);
      for (const i of AnnotationEditorLayer.#$.values()) e.toggle(`${i._type}Editing`, t === i._editorType);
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
    return 0 !== this.#Gl.size ? this.#Gl.values() : this.#b.getEditors(this.pageIndex);
  }
  async enable() {
    this.#$l = !0;
    this.div.tabIndex = 0;
    this.togglePointerEvents(!0);
    this.div.classList.toggle("nonEditing", !1);
    this.#Yl?.abort();
    this.#Yl = null;
    const t = new Set();
    for (const e of this.#Zl) {
      e.enableEditing();
      e.show(!0);
      if (e.annotationElementId) {
        this.#b.removeChangedExistingAnnotation(e);
        t.add(e.annotationElementId);
      }
    }
    const e = this.#Ul;
    if (e) for (const i of e.getEditableAnnotations()) {
      i.hide();
      if (this.#b.isDeletedAnnotationElement(i.data.id)) continue;
      if (t.has(i.data.id)) continue;
      const e = await this.deserialize(i);
      if (e) {
        this.addOrRebuild(e);
        e.enableEditing();
      }
    }
    this.#$l = !1;
    this.#b._eventBus.dispatch("editorsrendered", {
      source: this,
      pageNumber: this.pageIndex + 1
    });
  }
  disable() {
    this.#Vl = !0;
    this.div.tabIndex = -1;
    this.togglePointerEvents(!1);
    this.div.classList.toggle("nonEditing", !0);
    if (this.#Xl && !this.#Yl) {
      this.#Yl = new AbortController();
      const t = this.#b.combinedSignal(this.#Yl);
      this.#Xl.div.addEventListener("pointerdown", t => {
        const {
          clientX: e,
          clientY: i,
          timeStamp: s
        } = t;
        if (s - this.#Ql > 500) {
          this.#Ql = s;
          return;
        }
        this.#Ql = -1;
        const {
          classList: n
        } = this.div;
        n.toggle("getElements", !0);
        const r = document.elementsFromPoint(e, i);
        n.toggle("getElements", !1);
        if (!this.div.contains(r[0])) return;
        let a;
        const o = new RegExp(`^${u}[0-9]+$`);
        for (const t of r) if (o.test(t.id)) {
          a = t.id;
          break;
        }
        if (!a) return;
        const l = this.#Gl.get(a);
        if (null === l?.annotationElementId) {
          t.stopPropagation();
          t.preventDefault();
          l.dblclick(t);
        }
      }, {
        signal: t,
        capture: !0
      });
    }
    const t = this.#Ul;
    if (t) {
      const e = new Map(),
        i = new Map();
      for (const s of this.#Zl) {
        s.disableEditing();
        if (s.annotationElementId) {
          if (null === s.serialize()) {
            i.set(s.annotationElementId, s);
            this.getEditableAnnotation(s.annotationElementId)?.show();
            s.remove();
          } else e.set(s.annotationElementId, s);
        } else s.updateFakeAnnotationElement(t);
      }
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
        if (n) {
          n.resetAnnotationElement(t);
          n.show(!1);
          t.show();
        } else {
          n = e.get(s);
          if (n) {
            this.#b.addChangedExistingAnnotation(n);
            n.renderAnnotationElement(t) && n.show(!1);
          }
          t.show();
        }
      }
    }
    this.#Jl();
    this.isEmpty && (this.div.hidden = !0);
    const {
      classList: e
    } = this.div;
    for (const t of AnnotationEditorLayer.#$.values()) e.remove(`${t._type}Editing`);
    this.disableTextSelection();
    this.toggleAnnotationLayerPointerEvents(!0);
    this.#Vl = !1;
  }
  getEditableAnnotation(t) {
    return this.#Ul?.getEditableAnnotation(t) || null;
  }
  setActiveEditor(t) {
    this.#b.getActive() !== t && this.#b.setActiveEditor(t);
  }
  enableTextSelection() {
    this.div.tabIndex = -1;
    if (this.#Xl?.div && !this.#Kl) {
      this.#Kl = new AbortController();
      const t = this.#b.combinedSignal(this.#Kl);
      this.#Xl.div.addEventListener("pointerdown", this.#th.bind(this), {
        signal: t
      });
      this.#Xl.div.classList.add("highlighting");
    }
  }
  disableTextSelection() {
    this.div.tabIndex = 0;
    if (this.#Xl?.div && this.#Kl) {
      this.#Kl.abort();
      this.#Kl = null;
      this.#Xl.div.classList.remove("highlighting");
    }
  }
  #th(t) {
    this.#b.unselectAll();
    const {
      target: e
    } = t;
    if (e === this.#Xl.div || ("img" === e.getAttribute("role") || e.classList.contains("endOfContent")) && this.#Xl.div.contains(e)) {
      const {
        isMac: e
      } = util_FeatureTest.platform;
      if (0 !== t.button || t.ctrlKey && e) return;
      this.#b.showAllEditors("highlight", !0, !0);
      this.#Xl.div.classList.add("free");
      this.toggleDrawing();
      HighlightEditor.startHighlighting(this, "ltr" === this.#b.direction, {
        target: this.#Xl.div,
        x: t.x,
        y: t.y
      });
      this.#Xl.div.addEventListener("pointerup", () => {
        this.#Xl.div.classList.remove("free");
        this.toggleDrawing(!0);
      }, {
        once: !0,
        signal: this.#b._signal
      });
      t.preventDefault();
    }
  }
  enableClick() {
    if (this.#Hl) return;
    this.#Hl = new AbortController();
    const t = this.#b.combinedSignal(this.#Hl);
    this.div.addEventListener("pointerdown", this.pointerdown.bind(this), {
      signal: t
    });
    const e = this.pointerup.bind(this);
    this.div.addEventListener("pointerup", e, {
      signal: t
    });
    this.div.addEventListener("pointercancel", e, {
      signal: t
    });
  }
  disableClick() {
    this.#Hl?.abort();
    this.#Hl = null;
  }
  attach(t) {
    this.#Gl.set(t.id, t);
    const {
      annotationElementId: e
    } = t;
    e && this.#b.isDeletedAnnotationElement(e) && this.#b.removeDeletedAnnotationElement(t);
  }
  detach(t) {
    this.#Gl.delete(t.id);
    this.#na?.removePointerInTextLayer(t.contentDiv);
    !this.#Vl && t.annotationElementId && this.#b.addDeletedAnnotationElement(t);
  }
  remove(t) {
    this.detach(t);
    this.#b.removeEditor(t);
    t.div.remove();
    t.isAttachedToDOM = !1;
  }
  changeParent(t) {
    if (t.parent !== this) {
      if (t.parent && t.annotationElementId) {
        this.#b.addDeletedAnnotationElement(t.annotationElementId);
        AnnotationEditor.deleteAnnotationElement(t);
        t.annotationElementId = null;
      }
      this.attach(t);
      t.parent?.detach(t);
      t.setParent(this);
      if (t.div && t.isAttachedToDOM) {
        t.div.remove();
        this.div.append(t.div);
      }
    }
  }
  add(t) {
    if (t.parent !== this || !t.isAttachedToDOM) {
      this.changeParent(t);
      this.#b.addEditor(t);
      this.attach(t);
      if (!t.isAttachedToDOM) {
        const e = t.render();
        this.div.append(e);
        t.isAttachedToDOM = !0;
      }
      t.fixAndSetPosition();
      t.onceAdded(!this.#$l);
      this.#b.addToAnnotationStorage(t);
      t._reportTelemetry(t.telemetryInitialData);
    }
  }
  moveEditorInDOM(t) {
    if (!t.isAttachedToDOM) return;
    const {
      activeElement: e
    } = document;
    if (t.div.contains(e) && !this.#zl) {
      t._focusEventsAllowed = !1;
      this.#zl = setTimeout(() => {
        this.#zl = null;
        if (t.div.contains(document.activeElement)) t._focusEventsAllowed = !0;else {
          t.div.addEventListener("focusin", () => {
            t._focusEventsAllowed = !0;
          }, {
            once: !0,
            signal: this.#b._signal
          });
          e.focus();
        }
      }, 0);
    }
    t._structTreeParentId = this.#na?.moveElementInDOM(this.div, t.div, t.contentDiv, !0);
  }
  addOrRebuild(t) {
    if (t.needsToBeRebuilt()) {
      t.parent ||= this;
      t.rebuild();
      t.show();
    } else this.add(t);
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
    for (const e of this.#Gl.values()) if (e.uid === t) return e;
    return null;
  }
  getNextId() {
    return this.#b.getId();
  }
  get #eh() {
    return AnnotationEditorLayer.#$.get(this.#b.getMode());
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
    this.updateToolbar(t);
    await this.#b.updateMode(t.mode);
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
    return (await AnnotationEditorLayer.#$.get(t.annotationType ?? t.annotationEditorType)?.deserialize(t, this, this.#b)) || null;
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
    n && this.add(n);
    return n;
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
    } = util_FeatureTest.platform;
    if (0 !== t.button || t.ctrlKey && e) return;
    if (t.target !== this.div) return;
    if (!this.#Wl) return;
    this.#Wl = !1;
    if (this.#eh?.isDrawer && this.#eh.supportMultipleDrawings) return;
    if (!this.#Nl) {
      this.#Nl = !0;
      return;
    }
    const i = this.#b.getMode();
    i !== p.STAMP && i !== p.SIGNATURE ? this.createAndAddNewEditor(t, !1) : this.#b.unselectAll();
  }
  pointerdown(t) {
    this.#b.getMode() === p.HIGHLIGHT && this.enableTextSelection();
    if (this.#Wl) {
      this.#Wl = !1;
      return;
    }
    const {
      isMac: e
    } = util_FeatureTest.platform;
    if (0 !== t.button || t.ctrlKey && e) return;
    if (t.target !== this.div) return;
    this.#Wl = !0;
    if (this.#eh?.isDrawer) {
      this.startDrawingSession(t);
      return;
    }
    const i = this.#b.getActive();
    this.#Nl = !i || i.isEmpty();
  }
  startDrawingSession(t) {
    this.div.focus({
      preventScroll: !0
    });
    if (this.#jl) {
      this.#eh.startDrawing(this, this.#b, !1, t);
      return;
    }
    this.#b.setCurrentDrawingSession(this);
    this.#jl = new AbortController();
    const e = this.#b.combinedSignal(this.#jl);
    this.div.addEventListener("blur", ({
      relatedTarget: t
    }) => {
      if (t && !this.div.contains(t)) {
        this.#ql = null;
        this.commitOrRemove();
      }
    }, {
      signal: e
    });
    this.#eh.startDrawing(this, this.#b, !1, t);
  }
  pause(t) {
    if (t) {
      const {
        activeElement: t
      } = document;
      this.div.contains(t) && (this.#ql = t);
      return;
    }
    this.#ql && setTimeout(() => {
      this.#ql?.focus();
      this.#ql = null;
    }, 0);
  }
  endDrawingSession(t = !1) {
    if (!this.#jl) return null;
    this.#b.setCurrentDrawingSession(null);
    this.#jl.abort();
    this.#jl = null;
    this.#ql = null;
    return this.#eh.endDrawing(t);
  }
  findNewParent(t, e, i) {
    const s = this.#b.findParent(e, i);
    if (null === s || s === this) return !1;
    s.changeParent(t);
    return !0;
  }
  commitOrRemove() {
    if (this.#jl) {
      this.endDrawingSession();
      return !0;
    }
    return !1;
  }
  onScaleChanging() {
    this.#jl && this.#eh.onScaleChangingWhenDrawing(this);
  }
  destroy() {
    this.commitOrRemove();
    if (this.#b.getActive()?.parent === this) {
      this.#b.commitOrRemove();
      this.#b.setActiveEditor(null);
    }
    if (this.#zl) {
      clearTimeout(this.#zl);
      this.#zl = null;
    }
    for (const t of this.#Gl.values()) {
      this.#na?.removePointerInTextLayer(t.contentDiv);
      t.setParent(null);
      t.isAttachedToDOM = !1;
      t.div.remove();
    }
    this.div = null;
    this.#Gl.clear();
    this.#b.removeLayer(this);
  }
  #Jl() {
    for (const t of this.#Gl.values()) t.isEmpty() && t.remove();
  }
  render({
    viewport: t
  }) {
    this.viewport = t;
    setLayerDimensions(this.div, t);
    for (const t of this.#b.getEditors(this.pageIndex)) {
      this.add(t);
      t.rebuild();
    }
    this.updateMode();
  }
  update({
    viewport: t
  }) {
    this.#b.commitOrRemove();
    this.#Jl();
    const e = this.viewport.rotation,
      i = t.rotation;
    this.viewport = t;
    setLayerDimensions(this.div, {
      rotation: i
    });
    if (e !== i) for (const t of this.#Gl.values()) t.rotate(i);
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
class DrawLayer {
  #Dr = null;
  #nh = new Map();
  #rh = new Map();
  static #v = 0;
  constructor({
    pageIndex: t
  }) {
    this.pageIndex = t;
  }
  setParent(t) {
    if (this.#Dr) {
      if (this.#Dr !== t) {
        if (this.#nh.size > 0) for (const e of this.#nh.values()) {
          e.remove();
          t.append(e);
        }
        this.#Dr = t;
      }
    } else this.#Dr = t;
  }
  static get _svgFactory() {
    return shadow(this, "_svgFactory", new DOMSVGFactory());
  }
  static #ah(t, [e, i, s, n]) {
    const {
      style: r
    } = t;
    r.top = 100 * i + "%";
    r.left = 100 * e + "%";
    r.width = 100 * s + "%";
    r.height = 100 * n + "%";
  }
  #oh() {
    const t = DrawLayer._svgFactory.create(1, 1, !0);
    this.#Dr.append(t);
    t.setAttribute("aria-hidden", !0);
    return t;
  }
  #lh(t, e) {
    const i = DrawLayer._svgFactory.createElement("clipPath");
    t.append(i);
    const s = `clip_${e}`;
    i.setAttribute("id", s);
    i.setAttribute("clipPathUnits", "objectBoundingBox");
    const n = DrawLayer._svgFactory.createElement("use");
    i.append(n);
    n.setAttribute("href", `#${e}`);
    n.classList.add("clip");
    return s;
  }
  #hh(t, e) {
    for (const [i, s] of Object.entries(e)) null === s ? t.removeAttribute(i) : t.setAttribute(i, s);
  }
  draw(t, e = !1, i = !1) {
    const s = DrawLayer.#v++,
      n = this.#oh(),
      r = DrawLayer._svgFactory.createElement("defs");
    n.append(r);
    const a = DrawLayer._svgFactory.createElement("path");
    r.append(a);
    const o = `path_p${this.pageIndex}_${s}`;
    a.setAttribute("id", o);
    a.setAttribute("vector-effect", "non-scaling-stroke");
    e && this.#rh.set(s, a);
    const l = i ? this.#lh(r, o) : null,
      h = DrawLayer._svgFactory.createElement("use");
    n.append(h);
    h.setAttribute("href", `#${o}`);
    this.updateProperties(n, t);
    this.#nh.set(s, n);
    return {
      id: s,
      clipPathId: `url(#${l})`
    };
  }
  drawOutline(t, e) {
    const i = DrawLayer.#v++,
      s = this.#oh(),
      n = DrawLayer._svgFactory.createElement("defs");
    s.append(n);
    const r = DrawLayer._svgFactory.createElement("path");
    n.append(r);
    const a = `path_p${this.pageIndex}_${i}`;
    r.setAttribute("id", a);
    r.setAttribute("vector-effect", "non-scaling-stroke");
    let o;
    if (e) {
      const t = DrawLayer._svgFactory.createElement("mask");
      n.append(t);
      o = `mask_p${this.pageIndex}_${i}`;
      t.setAttribute("id", o);
      t.setAttribute("maskUnits", "objectBoundingBox");
      const e = DrawLayer._svgFactory.createElement("rect");
      t.append(e);
      e.setAttribute("width", "1");
      e.setAttribute("height", "1");
      e.setAttribute("fill", "white");
      const s = DrawLayer._svgFactory.createElement("use");
      t.append(s);
      s.setAttribute("href", `#${a}`);
      s.setAttribute("stroke", "none");
      s.setAttribute("fill", "black");
      s.setAttribute("fill-rule", "nonzero");
      s.classList.add("mask");
    }
    const l = DrawLayer._svgFactory.createElement("use");
    s.append(l);
    l.setAttribute("href", `#${a}`);
    o && l.setAttribute("mask", `url(#${o})`);
    const h = l.cloneNode();
    s.append(h);
    l.classList.add("mainOutline");
    h.classList.add("secondaryOutline");
    this.updateProperties(s, t);
    this.#nh.set(i, s);
    return i;
  }
  finalizeDraw(t, e) {
    this.#rh.delete(t);
    this.updateProperties(t, e);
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
      i && this.#hh(a, i);
      s && DrawLayer.#ah(a, s);
      if (n) {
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
    if (i) {
      e.#Dr.append(i);
      this.#nh.delete(t);
      e.#nh.set(t, i);
    }
  }
  remove(t) {
    this.#rh.delete(t);
    if (null !== this.#Dr) {
      this.#nh.get(t).remove();
      this.#nh.delete(t);
    }
  }
  destroy() {
    this.#Dr = null;
    for (const t of this.#nh.values()) t.remove();
    this.#nh.clear();
    this.#rh.clear();
  }
}
globalThis._pdfjsTestingUtils = {
  HighlightOutliner
};
globalThis.pdfjsLib = {
  AbortException,
  AnnotationEditorLayer,
  AnnotationEditorParamsType: g,
  AnnotationEditorType: p,
  AnnotationEditorUIManager,
  AnnotationLayer,
  AnnotationMode: c,
  AnnotationType: E,
  applyOpacity,
  build: Rt,
  ColorPicker,
  createValidAbsoluteUrl,
  CSSConstants,
  DOMSVGFactory,
  DrawLayer,
  FeatureTest: util_FeatureTest,
  fetchData,
  findContrastColor,
  getDocument,
  getFilenameFromUrl,
  getPdfFilenameFromUrl,
  getRGB,
  getUuid,
  getXfaPageViewport,
  GlobalWorkerOptions,
  ImageKind: x,
  InvalidPDFException,
  isDataScheme,
  isPdfFile,
  isValidExplicitDest: K,
  MathClamp,
  noContextMenu,
  normalizeUnicode,
  OPS: k,
  OutputScale,
  PasswordResponses: L,
  PDFDataRangeTransport,
  PDFDateString,
  PDFWorker,
  PermissionFlag: m,
  PixelsPerInch,
  RenderingCancelledException,
  renderRichText,
  ResponseException,
  setLayerDimensions,
  shadow,
  SignatureExtractor,
  stopEvent,
  SupportedImageMimeTypes: W,
  TextLayer,
  TouchManager,
  updateUrlHash,
  Util,
  VerbosityLevel: M,
  version: Ft,
  XfaLayer
};
export { AbortException, AnnotationEditorLayer, g as AnnotationEditorParamsType, p as AnnotationEditorType, AnnotationEditorUIManager, AnnotationLayer, c as AnnotationMode, E as AnnotationType, CSSConstants, ColorPicker, DOMSVGFactory, DrawLayer, util_FeatureTest as FeatureTest, GlobalWorkerOptions, x as ImageKind, InvalidPDFException, MathClamp, k as OPS, OutputScale, PDFDataRangeTransport, PDFDateString, PDFWorker, L as PasswordResponses, m as PermissionFlag, PixelsPerInch, RenderingCancelledException, ResponseException, SignatureExtractor, W as SupportedImageMimeTypes, TextLayer, TouchManager, Util, M as VerbosityLevel, XfaLayer, applyOpacity, Rt as build, createValidAbsoluteUrl, fetchData, findContrastColor, getDocument, getFilenameFromUrl, getPdfFilenameFromUrl, getRGB, getUuid, getXfaPageViewport, isDataScheme, isPdfFile, K as isValidExplicitDest, noContextMenu, normalizeUnicode, renderRichText, setLayerDimensions, shadow, stopEvent, updateUrlHash, Ft as version };
!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "968fcd2a-5a51-571f-b799-fc8addbc0420");
  } catch (e) {}
}();