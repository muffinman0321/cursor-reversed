class AnnotationEditorUIManager {
  #k = new AbortController();
  #P = null;
  #I = null;
  #F = new Map();
  #R = new Map();
  #L = null;
  #B = null;
  #O = null;
  #N = new CommandManager();
  #U = null;
  #H = null;
  #z = null;
  #G = 0;
  #W = new Set();
  #V = null;
  #$ = null;
  #j = new Set();
  _editorUndoBar = null;
  #q = !1;
  #X = !1;
  #K = !1;
  #Y = null;
  #Q = null;
  #J = null;
  #Z = null;
  #tt = !1;
  #et = null;
  #it = new IdManager();
  #st = !1;
  #nt = !1;
  #rt = !1;
  #at = null;
  #ot = null;
  #lt = null;
  #ht = null;
  #dt = null;
  #ct = p.NONE;
  #ut = new Set();
  #pt = null;
  #gt = null;
  #mt = null;
  #ft = null;
  #bt = null;
  #wt = {
    isEditing: !1,
    isEmpty: !0,
    hasSomethingToUndo: !1,
    hasSomethingToRedo: !1,
    hasSelectedEditor: !1,
    hasSelectedText: !1
  };
  #yt = [0, 0];
  #At = null;
  #vt = null;
  #xt = null;
  #Et = null;
  #Ct = null;
  static TRANSLATE_SMALL = 1;
  static TRANSLATE_BIG = 10;
  static get _keyboardManager() {
    const t = AnnotationEditorUIManager.prototype,
      arrowChecker = t => t.#vt.contains(document.activeElement) && "BUTTON" !== document.activeElement.tagName && t.hasSomethingToControl(),
      textInputChecker = (t, {
        target: e
      }) => {
        if (e instanceof HTMLInputElement) {
          const {
            type: t
          } = e;
          return "text" !== t && "number" !== t;
        }
        return !0;
      },
      e = this.TRANSLATE_SMALL,
      i = this.TRANSLATE_BIG;
    return shadow(this, "_keyboardManager", new KeyboardManager([[["ctrl+a", "mac+meta+a"], t.selectAll, {
      checker: textInputChecker
    }], [["ctrl+z", "mac+meta+z"], t.undo, {
      checker: textInputChecker
    }], [["ctrl+y", "ctrl+shift+z", "mac+meta+shift+z", "ctrl+shift+Z", "mac+meta+shift+Z"], t.redo, {
      checker: textInputChecker
    }], [["Backspace", "alt+Backspace", "ctrl+Backspace", "shift+Backspace", "mac+Backspace", "mac+alt+Backspace", "mac+ctrl+Backspace", "Delete", "ctrl+Delete", "shift+Delete", "mac+Delete"], t.delete, {
      checker: textInputChecker
    }], [["Enter", "mac+Enter"], t.addNewEditorFromKeyboard, {
      checker: (t, {
        target: e
      }) => !(e instanceof HTMLButtonElement) && t.#vt.contains(e) && !t.isEnterHandled
    }], [[" ", "mac+ "], t.addNewEditorFromKeyboard, {
      checker: (t, {
        target: e
      }) => !(e instanceof HTMLButtonElement) && t.#vt.contains(document.activeElement)
    }], [["Escape", "mac+Escape"], t.unselectAll], [["ArrowLeft", "mac+ArrowLeft"], t.translateSelectedEditors, {
      args: [-e, 0],
      checker: arrowChecker
    }], [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], t.translateSelectedEditors, {
      args: [-i, 0],
      checker: arrowChecker
    }], [["ArrowRight", "mac+ArrowRight"], t.translateSelectedEditors, {
      args: [e, 0],
      checker: arrowChecker
    }], [["ctrl+ArrowRight", "mac+shift+ArrowRight"], t.translateSelectedEditors, {
      args: [i, 0],
      checker: arrowChecker
    }], [["ArrowUp", "mac+ArrowUp"], t.translateSelectedEditors, {
      args: [0, -e],
      checker: arrowChecker
    }], [["ctrl+ArrowUp", "mac+shift+ArrowUp"], t.translateSelectedEditors, {
      args: [0, -i],
      checker: arrowChecker
    }], [["ArrowDown", "mac+ArrowDown"], t.translateSelectedEditors, {
      args: [0, e],
      checker: arrowChecker
    }], [["ctrl+ArrowDown", "mac+shift+ArrowDown"], t.translateSelectedEditors, {
      args: [0, i],
      checker: arrowChecker
    }]]));
  }
  constructor(t, e, i, s, n, r, a, o, l, h, d, c, u, p, g, m) {
    const f = this._signal = this.#k.signal;
    this.#vt = t;
    this.#xt = e;
    this.#Et = i;
    this.#L = s;
    this.#U = n;
    this.#gt = r;
    this.#bt = o;
    this._eventBus = a;
    a._on("editingaction", this.onEditingAction.bind(this), {
      signal: f
    });
    a._on("pagechanging", this.onPageChanging.bind(this), {
      signal: f
    });
    a._on("scalechanging", this.onScaleChanging.bind(this), {
      signal: f
    });
    a._on("rotationchanging", this.onRotationChanging.bind(this), {
      signal: f
    });
    a._on("setpreference", this.onSetPreference.bind(this), {
      signal: f
    });
    a._on("switchannotationeditorparams", t => this.updateParams(t.type, t.value), {
      signal: f
    });
    window.addEventListener("pointerdown", () => {
      this.#nt = !0;
    }, {
      capture: !0,
      signal: f
    });
    window.addEventListener("pointerup", () => {
      this.#nt = !1;
    }, {
      capture: !0,
      signal: f
    });
    this.#_t();
    this.#St();
    this.#Tt();
    this.#B = o.annotationStorage;
    this.#Y = o.filterFactory;
    this.#mt = l;
    this.#Z = h || null;
    this.#q = d;
    this.#X = c;
    this.#K = u;
    this.#dt = p || null;
    this.viewParameters = {
      realScale: PixelsPerInch.PDF_TO_CSS_UNITS,
      rotation: 0
    };
    this.isShiftKeyDown = !1;
    this._editorUndoBar = g || null;
    this._supportsPinchToZoom = !1 !== m;
    n?.setSidebarUiManager(this);
  }
  destroy() {
    this.#Ct?.resolve();
    this.#Ct = null;
    this.#k?.abort();
    this.#k = null;
    this._signal = null;
    for (const t of this.#R.values()) t.destroy();
    this.#R.clear();
    this.#F.clear();
    this.#j.clear();
    this.#ht?.clear();
    this.#P = null;
    this.#ut.clear();
    this.#N.destroy();
    this.#L?.destroy();
    this.#U?.destroy();
    this.#gt?.destroy();
    this.#et?.hide();
    this.#et = null;
    this.#lt?.destroy();
    this.#lt = null;
    this.#I = null;
    if (this.#Q) {
      clearTimeout(this.#Q);
      this.#Q = null;
    }
    if (this.#At) {
      clearTimeout(this.#At);
      this.#At = null;
    }
    this._editorUndoBar?.destroy();
    this.#bt = null;
  }
  combinedSignal(t) {
    return AbortSignal.any([this._signal, t.signal]);
  }
  get mlManager() {
    return this.#dt;
  }
  get useNewAltTextFlow() {
    return this.#X;
  }
  get useNewAltTextWhenAddingImage() {
    return this.#K;
  }
  get hcmFilter() {
    return shadow(this, "hcmFilter", this.#mt ? this.#Y.addHCMFilter(this.#mt.foreground, this.#mt.background) : "none");
  }
  get direction() {
    return shadow(this, "direction", getComputedStyle(this.#vt).direction);
  }
  get _highlightColors() {
    return shadow(this, "_highlightColors", this.#Z ? new Map(this.#Z.split(",").map(t => {
      (t = t.split("=").map(t => t.trim()))[1] = t[1].toUpperCase();
      return t;
    })) : null);
  }
  get highlightColors() {
    const {
      _highlightColors: t
    } = this;
    if (!t) return shadow(this, "highlightColors", null);
    const e = new Map(),
      i = !!this.#mt;
    for (const [s, n] of t) {
      const t = s.endsWith("_HCM");
      i && t ? e.set(s.replace("_HCM", ""), n) : i || t || e.set(s, n);
    }
    return shadow(this, "highlightColors", e);
  }
  get highlightColorNames() {
    return shadow(this, "highlightColorNames", this.highlightColors ? new Map(Array.from(this.highlightColors, t => t.reverse())) : null);
  }
  getNonHCMColor(t) {
    if (!this._highlightColors) return t;
    const e = this.highlightColorNames.get(t);
    return this._highlightColors.get(e) || t;
  }
  getNonHCMColorName(t) {
    return this.highlightColorNames.get(t) || t;
  }
  setCurrentDrawingSession(t) {
    if (t) {
      this.unselectAll();
      this.disableUserSelect(!0);
    } else this.disableUserSelect(!1);
    this.#z = t;
  }
  setMainHighlightColorPicker(t) {
    this.#lt = t;
  }
  editAltText(t, e = !1) {
    this.#L?.editAltText(this, t, e);
  }
  hasCommentManager() {
    return !!this.#U;
  }
  editComment(t, e, i, s) {
    this.#U?.showDialog(this, t, e, i, s);
  }
  selectComment(t, e) {
    const i = this.#R.get(t),
      s = i?.getEditorByUID(e);
    s?.toggleComment(!0, !0);
  }
  updateComment(t) {
    this.#U?.updateComment(t.getData());
  }
  updatePopupColor(t) {
    this.#U?.updatePopupColor(t);
  }
  removeComment(t) {
    this.#U?.removeComments([t.uid]);
  }
  toggleComment(t, e, i = void 0) {
    this.#U?.toggleCommentPopup(t, e, i);
  }
  makeCommentColor(t, e) {
    return t && this.#U?.makeCommentColor(t, e) || null;
  }
  getCommentDialogElement() {
    return this.#U?.dialogElement || null;
  }
  async waitForEditorsRendered(t) {
    if (this.#R.has(t - 1)) return;
    const {
        resolve: e,
        promise: i
      } = Promise.withResolvers(),
      onEditorsRendered = i => {
        if (i.pageNumber === t) {
          this._eventBus._off("editorsrendered", onEditorsRendered);
          e();
        }
      };
    this._eventBus.on("editorsrendered", onEditorsRendered);
    await i;
  }
  getSignature(t) {
    this.#gt?.getSignature({
      uiManager: this,
      editor: t
    });
  }
  get signatureManager() {
    return this.#gt;
  }
  switchToMode(t, e) {
    this._eventBus.on("annotationeditormodechanged", e, {
      once: !0,
      signal: this._signal
    });
    this._eventBus.dispatch("showannotationeditorui", {
      source: this,
      mode: t
    });
  }
  setPreference(t, e) {
    this._eventBus.dispatch("setpreference", {
      source: this,
      name: t,
      value: e
    });
  }
  onSetPreference({
    name: t,
    value: e
  }) {
    if ("enableNewAltTextWhenAddingImage" === t) this.#K = e;
  }
  onPageChanging({
    pageNumber: t
  }) {
    this.#G = t - 1;
  }
  focusMainContainer() {
    this.#vt.focus();
  }
  findParent(t, e) {
    for (const i of this.#R.values()) {
      const {
        x: s,
        y: n,
        width: r,
        height: a
      } = i.div.getBoundingClientRect();
      if (t >= s && t <= s + r && e >= n && e <= n + a) return i;
    }
    return null;
  }
  disableUserSelect(t = !1) {
    this.#xt.classList.toggle("noUserSelect", t);
  }
  addShouldRescale(t) {
    this.#j.add(t);
  }
  removeShouldRescale(t) {
    this.#j.delete(t);
  }
  onScaleChanging({
    scale: t
  }) {
    this.commitOrRemove();
    this.viewParameters.realScale = t * PixelsPerInch.PDF_TO_CSS_UNITS;
    for (const t of this.#j) t.onScaleChanging();
    this.#z?.onScaleChanging();
  }
  onRotationChanging({
    pagesRotation: t
  }) {
    this.commitOrRemove();
    this.viewParameters.rotation = t;
  }
  #Dt({
    anchorNode: t
  }) {
    return t.nodeType === Node.TEXT_NODE ? t.parentElement : t;
  }
  #Mt(t) {
    const {
      currentLayer: e
    } = this;
    if (e.hasTextLayer(t)) return e;
    for (const e of this.#R.values()) if (e.hasTextLayer(t)) return e;
    return null;
  }
  highlightSelection(t = "", e = !1) {
    const i = document.getSelection();
    if (!i || i.isCollapsed) return;
    const {
        anchorNode: s,
        anchorOffset: n,
        focusNode: r,
        focusOffset: a
      } = i,
      o = i.toString(),
      l = this.#Dt(i).closest(".textLayer"),
      h = this.getSelectionBoxes(l);
    if (!h) return;
    i.empty();
    const d = this.#Mt(l),
      c = this.#ct === p.NONE,
      callback = () => {
        const i = d?.createAndAddNewEditor({
          x: 0,
          y: 0
        }, !1, {
          methodOfCreation: t,
          boxes: h,
          anchorNode: s,
          anchorOffset: n,
          focusNode: r,
          focusOffset: a,
          text: o
        });
        c && this.showAllEditors("highlight", !0, !0);
        e && i?.editComment();
      };
    c ? this.switchToMode(p.HIGHLIGHT, callback) : callback();
  }
  commentSelection(t = "") {
    this.highlightSelection(t, !0);
  }
  #kt() {
    const t = document.getSelection();
    if (!t || t.isCollapsed) return;
    const e = this.#Dt(t).closest(".textLayer"),
      i = this.getSelectionBoxes(e);
    if (i) {
      this.#et ||= new FloatingToolbar(this);
      this.#et.show(e, i, "ltr" === this.direction);
    }
  }
  getAndRemoveDataFromAnnotationStorage(t) {
    if (!this.#B) return null;
    const e = `${u}${t}`,
      i = this.#B.getRawValue(e);
    i && this.#B.remove(e);
    return i;
  }
  addToAnnotationStorage(t) {
    t.isEmpty() || !this.#B || this.#B.has(t.id) || this.#B.setValue(t.id, t);
  }
  a11yAlert(t, e = null) {
    const i = this.#Et;
    if (i) {
      i.setAttribute("data-l10n-id", t);
      e ? i.setAttribute("data-l10n-args", JSON.stringify(e)) : i.removeAttribute("data-l10n-args");
    }
  }
  #Pt() {
    const t = document.getSelection();
    if (!t || t.isCollapsed) {
      if (this.#pt) {
        this.#et?.hide();
        this.#pt = null;
        this.#It({
          hasSelectedText: !1
        });
      }
      return;
    }
    const {
      anchorNode: e
    } = t;
    if (e === this.#pt) return;
    const i = this.#Dt(t).closest(".textLayer");
    if (i) {
      this.#et?.hide();
      this.#pt = e;
      this.#It({
        hasSelectedText: !0
      });
      if (this.#ct === p.HIGHLIGHT || this.#ct === p.NONE) {
        this.#ct === p.HIGHLIGHT && this.showAllEditors("highlight", !0, !0);
        this.#tt = this.isShiftKeyDown;
        if (!this.isShiftKeyDown) {
          const t = this.#ct === p.HIGHLIGHT ? this.#Mt(i) : null;
          t?.toggleDrawing();
          if (this.#nt) {
            const e = new AbortController(),
              i = this.combinedSignal(e),
              pointerup = i => {
                if ("pointerup" !== i.type || 0 === i.button) {
                  e.abort();
                  t?.toggleDrawing(!0);
                  "pointerup" === i.type && this.#Ft("main_toolbar");
                }
              };
            window.addEventListener("pointerup", pointerup, {
              signal: i
            });
            window.addEventListener("blur", pointerup, {
              signal: i
            });
          } else {
            t?.toggleDrawing(!0);
            this.#Ft("main_toolbar");
          }
        }
      }
    } else if (this.#pt) {
      this.#et?.hide();
      this.#pt = null;
      this.#It({
        hasSelectedText: !1
      });
    }
  }
  #Ft(t = "") {
    this.#ct === p.HIGHLIGHT ? this.highlightSelection(t) : this.#q && this.#kt();
  }
  #_t() {
    document.addEventListener("selectionchange", this.#Pt.bind(this), {
      signal: this._signal
    });
  }
  #Rt() {
    if (this.#J) return;
    this.#J = new AbortController();
    const t = this.combinedSignal(this.#J);
    window.addEventListener("focus", this.focus.bind(this), {
      signal: t
    });
    window.addEventListener("blur", this.blur.bind(this), {
      signal: t
    });
  }
  #Lt() {
    this.#J?.abort();
    this.#J = null;
  }
  blur() {
    this.isShiftKeyDown = !1;
    if (this.#tt) {
      this.#tt = !1;
      this.#Ft("main_toolbar");
    }
    if (!this.hasSelection) return;
    const {
      activeElement: t
    } = document;
    for (const e of this.#ut) if (e.div.contains(t)) {
      this.#ot = [e, t];
      e._focusEventsAllowed = !1;
      break;
    }
  }
  focus() {
    if (!this.#ot) return;
    const [t, e] = this.#ot;
    this.#ot = null;
    e.addEventListener("focusin", () => {
      t._focusEventsAllowed = !0;
    }, {
      once: !0,
      signal: this._signal
    });
    e.focus();
  }
  #Tt() {
    if (this.#at) return;
    this.#at = new AbortController();
    const t = this.combinedSignal(this.#at);
    window.addEventListener("keydown", this.keydown.bind(this), {
      signal: t
    });
    window.addEventListener("keyup", this.keyup.bind(this), {
      signal: t
    });
  }
  #Bt() {
    this.#at?.abort();
    this.#at = null;
  }
  #Ot() {
    if (this.#H) return;
    this.#H = new AbortController();
    const t = this.combinedSignal(this.#H);
    document.addEventListener("copy", this.copy.bind(this), {
      signal: t
    });
    document.addEventListener("cut", this.cut.bind(this), {
      signal: t
    });
    document.addEventListener("paste", this.paste.bind(this), {
      signal: t
    });
  }
  #Nt() {
    this.#H?.abort();
    this.#H = null;
  }
  #St() {
    const t = this._signal;
    document.addEventListener("dragover", this.dragOver.bind(this), {
      signal: t
    });
    document.addEventListener("drop", this.drop.bind(this), {
      signal: t
    });
  }
  addEditListeners() {
    this.#Tt();
    this.#Ot();
  }
  removeEditListeners() {
    this.#Bt();
    this.#Nt();
  }
  dragOver(t) {
    for (const {
      type: e
    } of t.dataTransfer.items) for (const i of this.#$) if (i.isHandlingMimeForPasting(e)) {
      t.dataTransfer.dropEffect = "copy";
      t.preventDefault();
      return;
    }
  }
  drop(t) {
    for (const e of t.dataTransfer.items) for (const i of this.#$) if (i.isHandlingMimeForPasting(e.type)) {
      i.paste(e, this.currentLayer);
      t.preventDefault();
      return;
    }
  }
  copy(t) {
    t.preventDefault();
    this.#P?.commitOrRemove();
    if (!this.hasSelection) return;
    const e = [];
    for (const t of this.#ut) {
      const i = t.serialize(!0);
      i && e.push(i);
    }
    0 !== e.length && t.clipboardData.setData("application/pdfjs", JSON.stringify(e));
  }
  cut(t) {
    this.copy(t);
    this.delete();
  }
  async paste(t) {
    t.preventDefault();
    const {
      clipboardData: e
    } = t;
    for (const t of e.items) for (const e of this.#$) if (e.isHandlingMimeForPasting(t.type)) {
      e.paste(t, this.currentLayer);
      return;
    }
    let i = e.getData("application/pdfjs");
    if (!i) return;
    try {
      i = JSON.parse(i);
    } catch (t) {
      warn(`paste: "${t.message}".`);
      return;
    }
    if (!Array.isArray(i)) return;
    this.unselectAll();
    const s = this.currentLayer;
    try {
      const t = [];
      for (const e of i) {
        const i = await s.deserialize(e);
        if (!i) return;
        t.push(i);
      }
      const cmd = () => {
          for (const e of t) this.#Ut(e);
          this.#Ht(t);
        },
        undo = () => {
          for (const e of t) e.remove();
        };
      this.addCommands({
        cmd,
        undo,
        mustExec: !0
      });
    } catch (t) {
      warn(`paste: "${t.message}".`);
    }
  }
  keydown(t) {
    this.isShiftKeyDown || "Shift" !== t.key || (this.isShiftKeyDown = !0);
    this.#ct === p.NONE || this.isEditorHandlingKeyboard || AnnotationEditorUIManager._keyboardManager.exec(this, t);
  }
  keyup(t) {
    if (this.isShiftKeyDown && "Shift" === t.key) {
      this.isShiftKeyDown = !1;
      if (this.#tt) {
        this.#tt = !1;
        this.#Ft("main_toolbar");
      }
    }
  }
  onEditingAction({
    name: t
  }) {
    switch (t) {
      case "undo":
      case "redo":
      case "delete":
      case "selectAll":
        this[t]();
        break;
      case "highlightSelection":
        this.highlightSelection("context_menu");
        break;
      case "commentSelection":
        this.commentSelection("context_menu");
    }
  }
  #It(t) {
    if (Object.entries(t).some(([t, e]) => this.#wt[t] !== e)) {
      this._eventBus.dispatch("annotationeditorstateschanged", {
        source: this,
        details: Object.assign(this.#wt, t)
      });
      this.#ct === p.HIGHLIGHT && !1 === t.hasSelectedEditor && this.#zt([[g.HIGHLIGHT_FREE, !0]]);
    }
  }
  #zt(t) {
    this._eventBus.dispatch("annotationeditorparamschanged", {
      source: this,
      details: t
    });
  }
  setEditingState(t) {
    if (t) {
      this.#Rt();
      this.#Ot();
      this.#It({
        isEditing: this.#ct !== p.NONE,
        isEmpty: this.#Gt(),
        hasSomethingToUndo: this.#N.hasSomethingToUndo(),
        hasSomethingToRedo: this.#N.hasSomethingToRedo(),
        hasSelectedEditor: !1
      });
    } else {
      this.#Lt();
      this.#Nt();
      this.#It({
        isEditing: !1
      });
      this.disableUserSelect(!1);
    }
  }
  registerEditorTypes(t) {
    if (!this.#$) {
      this.#$ = t;
      for (const t of this.#$) this.#zt(t.defaultPropertiesToUpdate);
    }
  }
  getId() {
    return this.#it.id;
  }
  get currentLayer() {
    return this.#R.get(this.#G);
  }
  getLayer(t) {
    return this.#R.get(t);
  }
  get currentPageIndex() {
    return this.#G;
  }
  addLayer(t) {
    this.#R.set(t.pageIndex, t);
    this.#st ? t.enable() : t.disable();
  }
  removeLayer(t) {
    this.#R.delete(t.pageIndex);
  }
  async updateMode(t, e = null, i = !1, s = !1, n = !1) {
    if (this.#ct !== t) {
      if (this.#Ct) {
        await this.#Ct.promise;
        if (!this.#Ct) return;
      }
      this.#Ct = Promise.withResolvers();
      this.#z?.commitOrRemove();
      this.#ct === p.POPUP && this.#U?.hideSidebar();
      this.#U?.destroyPopup();
      this.#ct = t;
      if (t !== p.NONE) {
        for (const t of this.#F.values()) t.addStandaloneCommentButton();
        t === p.SIGNATURE && (await this.#gt?.loadSignatures());
        this.setEditingState(!0);
        await this.#Wt();
        this.unselectAll();
        for (const e of this.#R.values()) e.updateMode(t);
        if (t === p.POPUP) {
          this.#I ||= await this.#bt.getAnnotationsByType(new Set(this.#$.map(t => t._editorType)));
          const t = new Set(),
            e = [];
          for (const i of this.#F.values()) {
            const {
              annotationElementId: s,
              hasComment: n,
              deleted: r
            } = i;
            s && t.add(s);
            n && !r && e.push(i.getData());
          }
          for (const i of this.#I) {
            const {
              id: s,
              popupRef: n,
              contentsObj: r
            } = i;
            n && r?.str && !t.has(s) && !this.#W.has(s) && e.push(i);
          }
          this.#U?.showSidebar(e);
        }
        if (e) {
          for (const t of this.#F.values()) if (t.uid === e) {
            this.setSelected(t);
            n ? t.editComment() : s ? t.enterInEditMode() : t.focus();
          } else t.unselect();
          this.#Ct.resolve();
        } else {
          i && this.addNewEditorFromKeyboard();
          this.#Ct.resolve();
        }
      } else {
        this.setEditingState(!1);
        this.#Vt();
        for (const t of this.#F.values()) t.hideStandaloneCommentButton();
        this._editorUndoBar?.hide();
        this.toggleComment(null);
        this.#Ct.resolve();
      }
    }
  }
  addNewEditorFromKeyboard() {
    this.currentLayer.canCreateNewEmptyEditor() && this.currentLayer.addNewEditor();
  }
  updateToolbar(t) {
    t.mode !== this.#ct && this._eventBus.dispatch("switchannotationeditormode", {
      source: this,
      ...t
    });
  }
  updateParams(t, e) {
    if (this.#$) {
      switch (t) {
        case g.CREATE:
          this.currentLayer.addNewEditor(e);
          return;
        case g.HIGHLIGHT_SHOW_ALL:
          this._eventBus.dispatch("reporttelemetry", {
            source: this,
            details: {
              type: "editing",
              data: {
                type: "highlight",
                action: "toggle_visibility"
              }
            }
          });
          (this.#ft ||= new Map()).set(t, e);
          this.showAllEditors("highlight", e);
      }
      if (this.hasSelection) for (const i of this.#ut) i.updateParams(t, e);else for (const i of this.#$) i.updateDefaultParams(t, e);
    }
  }
  showAllEditors(t, e, i = !1) {
    for (const i of this.#F.values()) i.editorType === t && i.show(e);
    (this.#ft?.get(g.HIGHLIGHT_SHOW_ALL) ?? !0) !== e && this.#zt([[g.HIGHLIGHT_SHOW_ALL, e]]);
  }
  enableWaiting(t = !1) {
    if (this.#rt !== t) {
      this.#rt = t;
      for (const e of this.#R.values()) {
        t ? e.disableClick() : e.enableClick();
        e.div.classList.toggle("waiting", t);
      }
    }
  }
  async #Wt() {
    if (!this.#st) {
      this.#st = !0;
      const t = [];
      for (const e of this.#R.values()) t.push(e.enable());
      await Promise.all(t);
      for (const t of this.#F.values()) t.enable();
    }
  }
  #Vt() {
    this.unselectAll();
    if (this.#st) {
      this.#st = !1;
      for (const t of this.#R.values()) t.disable();
      for (const t of this.#F.values()) t.disable();
    }
  }
  *getEditors(t) {
    for (const e of this.#F.values()) e.pageIndex === t && (yield e);
  }
  getEditor(t) {
    return this.#F.get(t);
  }
  addEditor(t) {
    this.#F.set(t.id, t);
  }
  removeEditor(t) {
    if (t.div.contains(document.activeElement)) {
      this.#Q && clearTimeout(this.#Q);
      this.#Q = setTimeout(() => {
        this.focusMainContainer();
        this.#Q = null;
      }, 0);
    }
    this.#F.delete(t.id);
    t.annotationElementId && this.#ht?.delete(t.annotationElementId);
    this.unselect(t);
    t.annotationElementId && this.#W.has(t.annotationElementId) || this.#B?.remove(t.id);
  }
  addDeletedAnnotationElement(t) {
    this.#W.add(t.annotationElementId);
    this.addChangedExistingAnnotation(t);
    t.deleted = !0;
  }
  isDeletedAnnotationElement(t) {
    return this.#W.has(t);
  }
  removeDeletedAnnotationElement(t) {
    this.#W.delete(t.annotationElementId);
    this.removeChangedExistingAnnotation(t);
    t.deleted = !1;
  }
  #Ut(t) {
    const e = this.#R.get(t.pageIndex);
    if (e) e.addOrRebuild(t);else {
      this.addEditor(t);
      this.addToAnnotationStorage(t);
    }
  }
  setActiveEditor(t) {
    if (this.#P !== t) {
      this.#P = t;
      t && this.#zt(t.propertiesToUpdate);
    }
  }
  get #$t() {
    let t = null;
    for (t of this.#ut);
    return t;
  }
  updateUI(t) {
    this.#$t === t && this.#zt(t.propertiesToUpdate);
  }
  updateUIForDefaultProperties(t) {
    this.#zt(t.defaultPropertiesToUpdate);
  }
  toggleSelected(t) {
    if (this.#ut.has(t)) {
      this.#ut.delete(t);
      t.unselect();
      this.#It({
        hasSelectedEditor: this.hasSelection
      });
    } else {
      this.#ut.add(t);
      t.select();
      this.#zt(t.propertiesToUpdate);
      this.#It({
        hasSelectedEditor: !0
      });
    }
  }
  setSelected(t) {
    this.updateToolbar({
      mode: t.mode,
      editId: t.id
    });
    this.#z?.commitOrRemove();
    for (const e of this.#ut) e !== t && e.unselect();
    this.#ut.clear();
    this.#ut.add(t);
    t.select();
    this.#zt(t.propertiesToUpdate);
    this.#It({
      hasSelectedEditor: !0
    });
  }
  isSelected(t) {
    return this.#ut.has(t);
  }
  get firstSelectedEditor() {
    return this.#ut.values().next().value;
  }
  unselect(t) {
    t.unselect();
    this.#ut.delete(t);
    this.#It({
      hasSelectedEditor: this.hasSelection
    });
  }
  get hasSelection() {
    return 0 !== this.#ut.size;
  }
  get isEnterHandled() {
    return 1 === this.#ut.size && this.firstSelectedEditor.isEnterHandled;
  }
  undo() {
    this.#N.undo();
    this.#It({
      hasSomethingToUndo: this.#N.hasSomethingToUndo(),
      hasSomethingToRedo: !0,
      isEmpty: this.#Gt()
    });
    this._editorUndoBar?.hide();
  }
  redo() {
    this.#N.redo();
    this.#It({
      hasSomethingToUndo: !0,
      hasSomethingToRedo: this.#N.hasSomethingToRedo(),
      isEmpty: this.#Gt()
    });
  }
  addCommands(t) {
    this.#N.add(t);
    this.#It({
      hasSomethingToUndo: !0,
      hasSomethingToRedo: !1,
      isEmpty: this.#Gt()
    });
  }
  cleanUndoStack(t) {
    this.#N.cleanType(t);
  }
  #Gt() {
    if (0 === this.#F.size) return !0;
    if (1 === this.#F.size) for (const t of this.#F.values()) return t.isEmpty();
    return !1;
  }
  delete() {
    this.commitOrRemove();
    const t = this.currentLayer?.endDrawingSession(!0);
    if (!this.hasSelection && !t) return;
    const e = t ? [t] : [...this.#ut],
      undo = () => {
        for (const t of e) this.#Ut(t);
      };
    this.addCommands({
      cmd: () => {
        this._editorUndoBar?.show(undo, 1 === e.length ? e[0].editorType : e.length);
        for (const t of e) t.remove();
      },
      undo,
      mustExec: !0
    });
  }
  commitOrRemove() {
    this.#P?.commitOrRemove();
  }
  hasSomethingToControl() {
    return this.#P || this.hasSelection;
  }
  #Ht(t) {
    for (const t of this.#ut) t.unselect();
    this.#ut.clear();
    for (const e of t) if (!e.isEmpty()) {
      this.#ut.add(e);
      e.select();
    }
    this.#It({
      hasSelectedEditor: this.hasSelection
    });
  }
  selectAll() {
    for (const t of this.#ut) t.commit();
    this.#Ht(this.#F.values());
  }
  unselectAll() {
    if (this.#P) {
      this.#P.commitOrRemove();
      if (this.#ct !== p.NONE) return;
    }
    if (!this.#z?.commitOrRemove() && this.hasSelection) {
      for (const t of this.#ut) t.unselect();
      this.#ut.clear();
      this.#It({
        hasSelectedEditor: !1
      });
    }
  }
  translateSelectedEditors(t, e, i = !1) {
    i || this.commitOrRemove();
    if (!this.hasSelection) return;
    this.#yt[0] += t;
    this.#yt[1] += e;
    const [s, n] = this.#yt,
      r = [...this.#ut];
    this.#At && clearTimeout(this.#At);
    this.#At = setTimeout(() => {
      this.#At = null;
      this.#yt[0] = this.#yt[1] = 0;
      this.addCommands({
        cmd: () => {
          for (const t of r) if (this.#F.has(t.id)) {
            t.translateInPage(s, n);
            t.translationDone();
          }
        },
        undo: () => {
          for (const t of r) if (this.#F.has(t.id)) {
            t.translateInPage(-s, -n);
            t.translationDone();
          }
        },
        mustExec: !1
      });
    }, 1e3);
    for (const i of r) {
      i.translateInPage(t, e);
      i.translationDone();
    }
  }
  setUpDragSession() {
    if (this.hasSelection) {
      this.disableUserSelect(!0);
      this.#V = new Map();
      for (const t of this.#ut) this.#V.set(t, {
        savedX: t.x,
        savedY: t.y,
        savedPageIndex: t.pageIndex,
        newX: 0,
        newY: 0,
        newPageIndex: -1
      });
    }
  }
  endDragSession() {
    if (!this.#V) return !1;
    this.disableUserSelect(!1);
    const t = this.#V;
    this.#V = null;
    let e = !1;
    for (const [{
      x: i,
      y: s,
      pageIndex: n
    }, r] of t) {
      r.newX = i;
      r.newY = s;
      r.newPageIndex = n;
      e ||= i !== r.savedX || s !== r.savedY || n !== r.savedPageIndex;
    }
    if (!e) return !1;
    const move = (t, e, i, s) => {
      if (this.#F.has(t.id)) {
        const n = this.#R.get(s);
        if (n) t._setParentAndPosition(n, e, i);else {
          t.pageIndex = s;
          t.x = e;
          t.y = i;
        }
      }
    };
    this.addCommands({
      cmd: () => {
        for (const [e, {
          newX: i,
          newY: s,
          newPageIndex: n
        }] of t) move(e, i, s, n);
      },
      undo: () => {
        for (const [e, {
          savedX: i,
          savedY: s,
          savedPageIndex: n
        }] of t) move(e, i, s, n);
      },
      mustExec: !0
    });
    return !0;
  }
  dragSelectedEditors(t, e) {
    if (this.#V) for (const i of this.#V.keys()) i.drag(t, e);
  }
  rebuild(t) {
    if (null === t.parent) {
      const e = this.getLayer(t.pageIndex);
      if (e) {
        e.changeParent(t);
        e.addOrRebuild(t);
      } else {
        this.addEditor(t);
        this.addToAnnotationStorage(t);
        t.rebuild();
      }
    } else t.parent.addOrRebuild(t);
  }
  get isEditorHandlingKeyboard() {
    return this.getActive()?.shouldGetKeyboardEvents() || 1 === this.#ut.size && this.firstSelectedEditor.shouldGetKeyboardEvents();
  }
  isActive(t) {
    return this.#P === t;
  }
  getActive() {
    return this.#P;
  }
  getMode() {
    return this.#ct;
  }
  isEditingMode() {
    return this.#ct !== p.NONE;
  }
  get imageManager() {
    return shadow(this, "imageManager", new ImageManager());
  }
  getSelectionBoxes(t) {
    if (!t) return null;
    const e = document.getSelection();
    for (let i = 0, s = e.rangeCount; i < s; i++) if (!t.contains(e.getRangeAt(i).commonAncestorContainer)) return null;
    const {
      x: i,
      y: s,
      width: n,
      height: r
    } = t.getBoundingClientRect();
    let a;
    switch (t.getAttribute("data-main-rotation")) {
      case "90":
        a = (t, e, a, o) => ({
          x: (e - s) / r,
          y: 1 - (t + a - i) / n,
          width: o / r,
          height: a / n
        });
        break;
      case "180":
        a = (t, e, a, o) => ({
          x: 1 - (t + a - i) / n,
          y: 1 - (e + o - s) / r,
          width: a / n,
          height: o / r
        });
        break;
      case "270":
        a = (t, e, a, o) => ({
          x: 1 - (e + o - s) / r,
          y: (t - i) / n,
          width: o / r,
          height: a / n
        });
        break;
      default:
        a = (t, e, a, o) => ({
          x: (t - i) / n,
          y: (e - s) / r,
          width: a / n,
          height: o / r
        });
    }
    const o = [];
    for (let t = 0, i = e.rangeCount; t < i; t++) {
      const i = e.getRangeAt(t);
      if (!i.collapsed) for (const {
        x: t,
        y: e,
        width: s,
        height: n
      } of i.getClientRects()) 0 !== s && 0 !== n && o.push(a(t, e, s, n));
    }
    return 0 === o.length ? null : o;
  }
  addChangedExistingAnnotation({
    annotationElementId: t,
    id: e
  }) {
    (this.#O ||= new Map()).set(t, e);
  }
  removeChangedExistingAnnotation({
    annotationElementId: t
  }) {
    this.#O?.delete(t);
  }
  renderAnnotationElement(t) {
    const e = this.#O?.get(t.data.id);
    if (!e) return;
    const i = this.#B.getRawValue(e);
    i && (this.#ct !== p.NONE || i.hasBeenModified) && i.renderAnnotationElement(t);
  }
  setMissingCanvas(t, e, i) {
    const s = this.#ht?.get(t);
    if (s) {
      s.setCanvas(e, i);
      this.#ht.delete(t);
    }
  }
  addMissingCanvas(t, e) {
    (this.#ht ||= new Map()).set(t, e);
  }
}