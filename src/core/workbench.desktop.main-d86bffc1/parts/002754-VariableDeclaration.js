var Qtn = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._instantiationService = e, this._configurationService = t, this._keybindingService = i, this.configurationService = r, this._layoutService = s, this._accessibilityService = o, this._currentDelayedHoverWasShown = !1, this._delayedHovers = new Map(), this._managedHovers = new Map(), this._lastGlobalClickTime = 0, this._register(n.onDidShowContextMenu(() => this.hideHover())), this._contextViewHandler = this._register(new H0r(this._layoutService));
  }
  showInstantHover(e, t, n, i) {
    const r = this._createHover(e, n);
    if (r) return this._showHover(r, e, t), r;
  }
  showDelayedHover(e, t) {
    if (e.id === void 0 && (e.id = E_m(e.content)), !this._currentDelayedHover || this._currentDelayedHoverWasShown) {
      if (this._currentHover?.isLocked) return;
      if (Zat(this._currentHoverOptions) === Zat(e)) return this._currentHover;
      if (this._currentHover && !this._currentHover.isDisposed && this._currentDelayedHoverGroupId !== void 0 && this._currentDelayedHoverGroupId === t?.groupId) return this.showInstantHover({
        ...e,
        appearance: {
          ...e.appearance,
          skipFadeInAnimation: !0
        }
      });
    } else if (this._currentDelayedHover && Zat(this._currentHoverOptions) === Zat(e)) return this._currentDelayedHover;
    const n = this._createHover(e, void 0);
    if (!n) {
      this._currentDelayedHover = void 0, this._currentDelayedHoverWasShown = !1, this._currentDelayedHoverGroupId = void 0;
      return;
    }
    return this._currentDelayedHover = n, this._currentDelayedHoverWasShown = !1, this._currentDelayedHoverGroupId = t?.groupId, $l(this._configurationService.getValue("workbench.hover.delay")).then(() => {
      n && !n.isDisposed && (this._currentDelayedHoverWasShown = !0, this._showHover(n, e));
    }), n;
  }
  setupDelayedHover(e, t, n) {
    const i = () => ({
      ...(typeof t == "function" ? t() : t),
      target: e
    });
    return this._setupDelayedHover(e, i, n);
  }
  setupDelayedHoverAtMouse(e, t, n) {
    const i = r => ({
      ...(typeof t == "function" ? t() : t),
      target: {
        targetElements: [e],
        x: r !== void 0 ? r.x + 10 : void 0
      }
    });
    return this._setupDelayedHover(e, i, n);
  }
  _setupDelayedHover(e, t, n) {
    const i = new We();
    return i.add(Yt(e, On.MOUSE_OVER, r => {
      this.showDelayedHover(t(r), {
        groupId: n?.groupId
      });
    })), n?.setupKeyboardEvents && i.add(Yt(e, On.KEY_DOWN, r => {
      const s = new Cu(r);
      (s.equals(ve.Space) || s.equals(ve.Enter)) && this.showInstantHover(t(), !0);
    })), this._delayedHovers.set(e, {
      show: r => {
        this.showInstantHover(t(), r);
      }
    }), i.add(en(() => this._delayedHovers.delete(e))), i;
  }
  _createHover(e, t) {
    if (this._currentDelayedHover = void 0, this._currentHover?.isLocked || (e.id === void 0 && (e.id = E_m(e.content)), Zat(this._currentHoverOptions) === Zat(e))) return;
    this._currentHoverOptions = e, this._lastHoverOptions = e;
    const n = e.trapFocus || this._accessibilityService.isScreenReaderOptimized(),
      i = mS();
    t || (n && i ? i.classList.contains("monaco-hover") || (this._lastFocusedElementBeforeOpen = i) : this._lastFocusedElementBeforeOpen = void 0);
    const r = new We(),
      s = this._instantiationService.createInstance(Dga, e);
    if (e.persistence?.sticky && (s.isLocked = !0), e.position?.hoverPosition && !R0(e.position.hoverPosition) && (e.target = {
      targetElements: cu(e.target) ? [e.target] : e.target.targetElements,
      x: e.position.hoverPosition.x + 10
    }), s.onDispose(() => {
      this._currentHover?.domNode && SM(this._currentHover.domNode) && this._lastFocusedElementBeforeOpen?.focus(), Zat(this._currentHoverOptions) === Zat(e) && this.doHideHover(), r.dispose();
    }, void 0, r), !e.container) {
      const o = cu(e.target) ? e.target : e.target.targetElements[0];
      e.container = this._layoutService.getContainer(Ii(o));
    }
    if (s.onRequestLayout(() => this._contextViewHandler.layout(), void 0, r), e.persistence?.sticky) r.add(Yt(Ii(e.container).document, On.MOUSE_DOWN, o => {
      !lw(o.target, s.domNode) && e.dontHideHoverOnClick !== !0 && this.doHideHover();
    }));else {
      if ("targetElements" in e.target) for (const a of e.target.targetElements) e.dontHideHoverOnClick !== !0 && r.add(Yt(a, On.CLICK, () => this.hideHover()));else r.add(Yt(e.target, On.CLICK, () => this.hideHover()));
      const o = mS();
      if (o) {
        const a = Ii(o).document;
        r.add(Yt(o, On.KEY_DOWN, c => this._keyDown(c, s, !!e.persistence?.hideOnKeyDown))), r.add(Yt(a, On.KEY_DOWN, c => this._keyDown(c, s, !!e.persistence?.hideOnKeyDown))), r.add(Yt(o, On.KEY_UP, c => this._keyUp(c, s))), r.add(Yt(a, On.KEY_UP, c => this._keyUp(c, s)));
      }
    }
    if ("IntersectionObserver" in rn) {
      const o = new IntersectionObserver(c => this._intersectionChange(c, s), {
          threshold: 0
        }),
        a = "targetElements" in e.target ? e.target.targetElements[0] : e.target;
      o.observe(a), r.add(en(() => o.disconnect()));
    }
    return this._currentHover = s, s;
  }
  _showHover(e, t, n) {
    this._contextViewHandler.showContextView(new l5S(e, n), t.container);
  }
  hideHover(e) {
    !e && this._currentHover?.isLocked || !this._currentHoverOptions || this.doHideHover();
  }
  doHideHover() {
    this._currentHover = void 0, this._currentHoverOptions = void 0, this._lastHoverOptions = void 0, this._contextViewHandler.hideContextView();
  }
  _intersectionChange(e, t) {
    e[e.length - 1].isIntersecting || t.dispose();
  }
  showAndFocusLastHover() {
    this._lastHoverOptions && this.showInstantHover(this._lastHoverOptions, !0, !0);
  }
  showAndFocusHoverForActiveElement() {
    let e = mS();
    for (; e;) {
      const t = this._delayedHovers.get(e) ?? this._managedHovers.get(e);
      if (t) {
        t.show(!0);
        return;
      }
      e = e.parentElement;
    }
  }
  _keyDown(e, t, n) {
    if (e.key === "Alt") {
      t.isLocked = !0;
      return;
    }
    const i = new Cu(e);
    this._keybindingService.resolveKeyboardEvent(i).getSingleModifierDispatchChords().some(s => !!s) || this._keybindingService.softDispatch(i, i.target).kind !== 0 || n && (!this._currentHoverOptions?.trapFocus || e.key !== "Tab") && (this.hideHover(), this._lastFocusedElementBeforeOpen?.focus());
  }
  _keyUp(e, t) {
    e.key === "Alt" && (t.isLocked = !1, t.isMouseIn || (this.hideHover(), this._lastFocusedElementBeforeOpen?.focus()));
  }
  setupManagedHover(e, t, n, i) {
    t.setAttribute("custom-hover", "true"), t.title !== "" && (console.warn("HTML element already has a title attribute, which will conflict with the custom hover. Please remove the title attribute."), console.trace("Stack trace:", t.title), t.title = "");
    let r, s;
    const o = (p, g) => {
        const f = s !== void 0;
        p && (s?.dispose(), s = void 0), g && (r?.dispose(), r = void 0), f && (e.onDidHideHover?.(), s = void 0);
      },
      a = (p, g, f, v) => new IE(async () => {
        (!s || s.isDisposed) && (s = new c5S(e, f || t, p > 0), await s.update(typeof n == "function" ? n() : n, g, {
          ...i,
          trapFocus: v
        }));
      }, p),
      c = new We();
    let l = !1;
    c.add(Yt(t, On.MOUSE_DOWN, () => {
      l = !0, this._lastGlobalClickTime = Date.now(), o(!0, !0);
    }, !0)), c.add(Yt(t, On.MOUSE_UP, () => {
      l = !1;
    }, !0)), c.add(Yt(t, On.MOUSE_LEAVE, p => {
      l = !1, o(!1, p.fromElement === t);
    }, !0)), c.add(Yt(t, On.MOUSE_OVER, p => {
      if (r || Date.now() - this._lastGlobalClickTime < Qtn.CLICK_COOLDOWN_MS) return;
      const g = new We(),
        f = {
          targetElements: [t],
          dispose: () => {}
        };
      if (e.placement === void 0 || e.placement === "mouse") {
        const v = b => {
          f.x = b.x + 10, cu(b.target) && I_m(b.target, t) !== t && o(!0, !0);
        };
        g.add(Yt(t, On.MOUSE_MOVE, v, !0));
      }
      r = g, !(cu(p.target) && I_m(p.target, t) !== t) && g.add(a(typeof e.delay == "function" ? e.delay(n) : e.delay, !1, f));
    }, !0));
    const u = () => {
      if (l || r) return;
      const p = {
          targetElements: [t],
          dispose: () => {}
        },
        g = new We(),
        f = () => o(!0, !0);
      g.add(Yt(t, On.BLUR, f, !0)), g.add(a(typeof e.delay == "function" ? e.delay(n) : e.delay, !1, p)), r = g;
    };
    C5(t) || c.add(Yt(t, On.FOCUS, u, !0));
    const h = {
      show: p => {
        o(!1, !0), a(0, p, void 0, p);
      },
      hide: () => {
        o(!0, !0);
      },
      update: async (p, g) => {
        n = p, await s?.update(n, void 0, g);
      },
      dispose: () => {
        this._managedHovers.delete(t), c.dispose(), o(!0, !0);
      }
    };
    return this._managedHovers.set(t, h), h;
  }
  showManagedHover(e) {
    const t = this._managedHovers.get(e);
    t && t.show(!0);
  }
  dispose() {
    this._managedHovers.forEach(e => e.dispose()), super.dispose();
  }
};
Qtn.CLICK_COOLDOWN_MS = 200, Qtn = re([C(0, wt), C(1, qt), C(2, Jo), C(3, Yr), C(4, qt), C(5, kC), C(6, Cm)], Qtn);
function Zat(e) {
  if (e !== void 0) return e?.id ?? e;
}
function E_m(e) {
  if (!cu(e)) return typeof e == "string" ? e.toString() : e.value;
}
var l5S = class {
  constructor(e, t = !1) {
    this._hover = e, this._focus = t, this.layer = 1;
  }
  get anchorPosition() {
    return this._hover.anchor;
  }
  render(e) {
    return this._hover.render(e), this._focus && this._hover.focus(), this._hover;
  }
  getAnchor() {
    return {
      x: this._hover.x,
      y: this._hover.y
    };
  }
  layout() {
    this._hover.layout();
  }
};
function I_m(e, t) {
  for (t = t ?? Ii(e).document.body; !e.hasAttribute("custom-hover") && e !== t;) e = e.parentElement;
  return e;
}
un(_a, Qtn, 1), rs.registerCommandAndKeybindingRule({
  id: "workbench.action.showHover",
  weight: 199,
  when: mn.editorTextFocus.negate(),
  primary: Js(Me.CtrlCmd | ve.KeyK, Me.CtrlCmd | ve.KeyI),
  handler: e => {
    const t = e.get(_a);
    t instanceof Qtn && t.showAndFocusHoverForActiveElement();
  }
}), yx((e, t) => {
  const n = e.getColor(Dbn);
  n && (t.addRule(`.monaco-workbench .workbench-hover .hover-row:not(:first-child):not(:empty) { border-top: 1px solid ${n.transparent(.5)}; }`), t.addRule(`.monaco-workbench .workbench-hover hr { border-top: 1px solid ${n.transparent(.5)}; }`));
}), I(), we(), l2(), Mn(), xzt(), Ct();
var u5S = class {
  constructor() {
    this._factories = new hA(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
  }
  canCreateOutline(e) {
    for (const t of this._factories) if (t.matches(e)) return !0;
    return !1;
  }
  async createOutline(e, t, n) {
    for (const i of this._factories) if (i.matches(e)) return await i.createOutline(e, t, n);
  }
  registerOutlineCreator(e) {
    const t = this._factories.push(e);
    return this._onDidChange.fire(), en(() => {
      t(), this._onDidChange.fire();
    });
  }
};
un(R1t, u5S, 1), I(), we(), hi(), jr(), Sn(), El(), Qt(), qn(), Gl(), I(), nt();
var d5S = "diagnosticsService",
  x_m = vn(d5S);
di(), $i(), Vn(), lc(), Xn(), pHe(), nHe(), Jt(), ro(), I(), gn(), we(), Qt(), ya(), rr(), gMe(), I(), Ls(), ya(), Aft();
var h5S = 64,
  p5S = class {
    constructor(e, t, n, i) {
      this._uri = e, this._lines = t, this._eol = n, this._versionId = i, this._lineStarts = null, this._cachedTextValue = null;
    }
    dispose() {
      this._lines.length = 0;
    }
    get version() {
      return this._versionId;
    }
    getText() {
      return this._cachedTextValue === null && (this._cachedTextValue = this._lines.join(this._eol)), this._cachedTextValue;
    }
    getTextLength() {
      const e = this._lines.length - 1;
      return e < 0 ? 0 : (this._ensureLineStarts(), this._lineStarts.getPrefixSum(e - 1) + this._lines[e].length);
    }
    getMemoryEstimate(e) {
      let t = 0;
      for (let r = 0; r < this._lines.length; r++) {
        if (r % h5S === 0 && e?.shouldContinue?.() === !1) return;
        t += this._lines[r].length;
      }
      const n = t * 2,
        i = this._cachedTextValue === null ? 0 : this._cachedTextValue.length * 2;
      return n + i;
    }
    onEvents(e) {
      e.eol && e.eol !== this._eol && (this._eol = e.eol, this._lineStarts = null);
      const t = e.changes;
      for (const n of t) this._acceptDeleteRange(n.range), this._acceptInsertText(new Yn(n.range.startLineNumber, n.range.startColumn), n.text);
      this._versionId = e.versionId, this._cachedTextValue = null;
    }
    _ensureLineStarts() {
      if (!this._lineStarts) {
        const e = this._eol.length,
          t = this._lines.length,
          n = new Uint32Array(t);
        for (let i = 0; i < t; i++) n[i] = this._lines[i].length + e;
        this._lineStarts = new QBt(n);
      }
    }
    _setLineText(e, t) {
      this._lines[e] = t, this._lineStarts && this._lineStarts.setValue(e, this._lines[e].length + this._eol.length);
    }
    _acceptDeleteRange(e) {
      if (e.startLineNumber === e.endLineNumber) {
        if (e.startColumn === e.endColumn) return;
        this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.startLineNumber - 1].substring(e.endColumn - 1));
        return;
      }
      this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.endLineNumber - 1].substring(e.endColumn - 1)), this._lines.splice(e.startLineNumber, e.endLineNumber - e.startLineNumber), this._lineStarts && this._lineStarts.removeValues(e.startLineNumber, e.endLineNumber - e.startLineNumber);
    }
    _acceptInsertText(e, t) {
      if (t.length === 0) return;
      const n = ry(t);
      if (n.length === 1) {
        this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0] + this._lines[e.lineNumber - 1].substring(e.column - 1));
        return;
      }
      n[n.length - 1] += this._lines[e.lineNumber - 1].substring(e.column - 1), this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0]);
      const i = new Uint32Array(n.length - 1);
      for (let r = 1; r < n.length; r++) this._lines.splice(e.lineNumber + r - 1, 0, n[r]), i[r - 1] = n[r].length + this._eol.length;
      this._lineStarts && this._lineStarts.insertValues(e.lineNumber, i);
    }
  },
  A_m = 60 * 1e3,
  R_m = "workerTextModelSync",
  Pga = class Geg extends Ee {
    constructor(t, n, i = !1) {
      if (super(), this._syncedModels = Object.create(null), this._syncedModelsLastUsedTime = Object.create(null), this._proxy = t, this._modelService = n, !i) {
        const r = new CI();
        r.cancelAndSet(() => this._checkStopModelSync(), Math.round(A_m / 2)), this._register(r);
      }
    }
    static create(t, n) {
      return new Geg(t.getChannel(R_m), n);
    }
    dispose() {
      for (const t in this._syncedModels) Oo(this._syncedModels[t]);
      this._syncedModels = Object.create(null), this._syncedModelsLastUsedTime = Object.create(null), super.dispose();
    }
    ensureSyncedResources(t, n = !1) {
      for (const i of t) {
        const r = i.toString();
        this._syncedModels[r] || this._beginModelSync(i, n), this._syncedModels[r] && (this._syncedModelsLastUsedTime[r] = new Date().getTime());
      }
    }
    _checkStopModelSync() {
      const t = new Date().getTime(),
        n = [];
      for (const i in this._syncedModelsLastUsedTime) t - this._syncedModelsLastUsedTime[i] > A_m && n.push(i);
      for (const i of n) this._stopModelSync(i);
    }
    _beginModelSync(t, n) {
      const i = this._modelService.getModel(t);
      if (!i || !n && i.isTooLargeForSyncing()) return;
      const r = t.toString();
      this._proxy.$acceptNewModel({
        url: i.uri.toString(),
        lines: i.getLinesContent(),
        EOL: i.getEOL(),
        versionId: i.getVersionId()
      });
      const s = new We();
      s.add(i.onDidChangeContent(o => {
        this._proxy.$acceptModelChanged(r.toString(), o);
      })), s.add(i.onWillDispose(() => {
        this._stopModelSync(r);
      })), s.add(en(() => {
        this._proxy.$acceptRemovedModel(r);
      })), this._syncedModels[r] = s;
    }
    _stopModelSync(t) {
      const n = this._syncedModels[t];
      delete this._syncedModels[t], delete this._syncedModelsLastUsedTime[t], Oo(n);
    }
  },
  m5S = class {
    constructor() {
      this._models = Object.create(null);
    }
    bindToServer(e) {
      e.setChannel(R_m, this);
    }
    getModel(e) {
      return this._models[e];
    }
    getModels() {
      const e = [];
      return Object.keys(this._models).forEach(t => e.push(this._models[t])), e;
    }
    $acceptNewModel(e) {
      this._models[e.url] = new g5S(Ae.parse(e.url), e.lines, e.EOL, e.versionId);
    }
    $acceptModelChanged(e, t) {
      if (!this._models[e]) return;
      this._models[e].onEvents(t);
    }
    $acceptRemovedModel(e) {
      this._models[e] && delete this._models[e];
    }
  },
  g5S = class extends p5S {
    get uri() {
      return this._uri;
    }
    get eol() {
      return this._eol;
    }
    getValue() {
      return this.getText();
    }
    findMatches(e) {
      const t = [];
      for (let n = 0; n < this._lines.length; n++) {
        const i = this._lines[n],
          r = this.offsetAt(new Yn(n + 1, 1)),
          s = i.matchAll(e);
        for (const o of s) (o.index || o.index === 0) && (o.index = o.index + r), t.push(o);
      }
      return t;
    }
    getLinesContent() {
      return this._lines.slice(0);
    }
    getLineCount() {
      return this._lines.length;
    }
    getLineContent(e) {
      return this._lines[e - 1];
    }
    getWordAtPosition(e, t) {
      const n = L3t(e.column, lbn(t), this._lines[e.lineNumber - 1], 0);
      return n ? new _t(e.lineNumber, n.startColumn, e.lineNumber, n.endColumn) : null;
    }
    getWordUntilPosition(e, t) {
      const n = this.getWordAtPosition(e, t);
      return n ? {
        word: this._lines[e.lineNumber - 1].substring(n.startColumn - 1, e.column - 1),
        startColumn: n.startColumn,
        endColumn: e.column
      } : {
        word: "",
        startColumn: e.column,
        endColumn: e.column
      };
    }
    words(e) {
      const t = this._lines,
        n = this._wordenize.bind(this);
      let i = 0,
        r = "",
        s = 0,
        o = [];
      return {
        *[Symbol.iterator]() {
          for (;;) if (s < o.length) {
            const a = r.substring(o[s].start, o[s].end);
            s += 1, yield a;
          } else if (i < t.length) r = t[i], o = n(r, e), s = 0, i += 1;else break;
        }
      };
    }
    getLineWords(e, t) {
      const n = this._lines[e - 1],
        i = this._wordenize(n, t),
        r = [];
      for (const s of i) r.push({
        word: n.substring(s.start, s.end),
        startColumn: s.start + 1,
        endColumn: s.end + 1
      });
      return r;
    }
    _wordenize(e, t) {
      const n = [];
      let i;
      for (t.lastIndex = 0; (i = t.exec(e)) && i[0].length !== 0;) n.push({
        start: i.index,
        end: i.index + i[0].length
      });
      return n;
    }
    getValueInRange(e) {
      if (e = this._validateRange(e), e.startLineNumber === e.endLineNumber) return this._lines[e.startLineNumber - 1].substring(e.startColumn - 1, e.endColumn - 1);
      const t = this._eol,
        n = e.startLineNumber - 1,
        i = e.endLineNumber - 1,
        r = [];
      r.push(this._lines[n].substring(e.startColumn - 1));
      for (let s = n + 1; s < i; s++) r.push(this._lines[s]);
      return r.push(this._lines[i].substring(0, e.endColumn - 1)), r.join(t);
    }
    offsetAt(e) {
      return e = this._validatePosition(e), this._ensureLineStarts(), this._lineStarts.getPrefixSum(e.lineNumber - 2) + (e.column - 1);
    }
    positionAt(e) {
      e = Math.floor(e), e = Math.max(0, e), this._ensureLineStarts();
      const t = this._lineStarts.getIndexOf(e),
        n = this._lines[t.index].length;
      return {
        lineNumber: 1 + t.index,
        column: 1 + Math.min(t.remainder, n)
      };
    }
    _validateRange(e) {
      const t = this._validatePosition({
          lineNumber: e.startLineNumber,
          column: e.startColumn
        }),
        n = this._validatePosition({
          lineNumber: e.endLineNumber,
          column: e.endColumn
        });
      return t.lineNumber !== e.startLineNumber || t.column !== e.startColumn || n.lineNumber !== e.endLineNumber || n.column !== e.endColumn ? {
        startLineNumber: t.lineNumber,
        startColumn: t.column,
        endLineNumber: n.lineNumber,
        endColumn: n.column
      } : e;
    }
    _validatePosition(e) {
      if (!Yn.isIPosition(e)) throw new Error("bad position");
      let {
          lineNumber: t,
          column: n
        } = e,
        i = !1;
      if (t < 1) t = 1, n = 1, i = !0;else if (t > this._lines.length) t = this._lines.length, n = this._lines[t - 1].length + 1, i = !0;else {
        const r = this._lines[t - 1].length + 1;
        n < 1 ? (n = 1, i = !0) : n > r && (n = r, i = !0);
      }
      return i ? {
        lineNumber: t,
        column: n
      } : e;
    }
  };
I();
var M_m = class R8a {
  static getChannel(t) {
    return t.getChannel(R8a.CHANNEL_NAME);
  }
  static setChannel(t, n) {
    t.setChannel(R8a.CHANNEL_NAME, n);
  }
};
M_m.CHANNEL_NAME = "languageDetectionWorkerHost";
var f5S = M_m,
  W0r = 12,
  D_m = 300 * 1e3,
  v5S = `${XKe}/vscode-regexp-languagedetection`,
  _5S = `${$Ft}/vscode-regexp-languagedetection`,
  Lga = `${XKe}/@vscode/vscode-languagedetection`,
  Nga = `${$Ft}/@vscode/vscode-languagedetection`,
  Xne = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this._environmentService = e, this._configurationService = n, this._diagnosticsService = i, this._workspaceContextService = r, this._editorService = o, this._logService = c, this.hasResolvedWorkspaceLanguageIds = !1, this.workspaceLanguageIds = new Set(), this.sessionOpenedLanguageIds = new Set(), this.historicalGlobalOpenedLanguageIds = new ug(W0r), this.historicalWorkspaceOpenedLanguageIds = new ug(W0r), this.dirtyBiases = !0, this.langBiases = {};
      const l = NEt && this._environmentService.isBuilt && !Fl;
      this._languageDetectionWorkerClient = this._register(new b5S(s, t, l ? $d.asBrowserUri(`${Nga}/dist/lib/index.js`).toString(!0) : $d.asBrowserUri(`${Lga}/dist/lib/index.js`).toString(!0), l ? $d.asBrowserUri(`${Nga}/model/model.json`).toString(!0) : $d.asBrowserUri(`${Lga}/model/model.json`).toString(!0), l ? $d.asBrowserUri(`${Nga}/model/group1-shard1of1.bin`).toString(!0) : $d.asBrowserUri(`${Lga}/model/group1-shard1of1.bin`).toString(!0), l ? $d.asBrowserUri(`${_5S}/dist/index.js`).toString(!0) : $d.asBrowserUri(`${v5S}/dist/index.js`).toString(!0))), this.initEditorOpenedListeners(a);
    }
    async resolveWorkspaceLanguageIds() {
      if (this.hasResolvedWorkspaceLanguageIds) return;
      this.hasResolvedWorkspaceLanguageIds = !0;
      const e = await this._diagnosticsService.getWorkspaceFileExtensions(this._workspaceContextService.getWorkspace());
      let t = 0;
      for (const n of e.extensions) {
        const i = this._languageDetectionWorkerClient.getLanguageId(n);
        if (i && t < W0r && (this.workspaceLanguageIds.add(i), t++, t > W0r)) break;
      }
      this.dirtyBiases = !0;
    }
    isEnabledForLanguage(e) {
      return !!e && this._configurationService.getValue(Xne.enablementSettingKey, {
        overrideIdentifier: e
      });
    }
    getLanguageBiases() {
      if (!this.dirtyBiases) return this.langBiases;
      const e = {};
      return this.sessionOpenedLanguageIds.forEach(t => e[t] = (e[t] ?? 0) + 7), this.workspaceLanguageIds.forEach(t => e[t] = (e[t] ?? 0) + 5), [...this.historicalWorkspaceOpenedLanguageIds.keys()].forEach(t => e[t] = (e[t] ?? 0) + 3), [...this.historicalGlobalOpenedLanguageIds.keys()].forEach(t => e[t] = (e[t] ?? 0) + 1), this._logService.trace("Session Languages:", JSON.stringify([...this.sessionOpenedLanguageIds])), this._logService.trace("Workspace Languages:", JSON.stringify([...this.workspaceLanguageIds])), this._logService.trace("Historical Workspace Opened Languages:", JSON.stringify([...this.historicalWorkspaceOpenedLanguageIds.keys()])), this._logService.trace("Historical Globally Opened Languages:", JSON.stringify([...this.historicalGlobalOpenedLanguageIds.keys()])), this._logService.trace("Computed Language Detection Biases:", JSON.stringify(e)), this.dirtyBiases = !1, this.langBiases = e, e;
    }
    async detectLanguage(e, t) {
      const n = this._configurationService.getValue(Xne.historyBasedEnablementConfig),
        i = this._configurationService.getValue(Xne.preferHistoryConfig);
      n && (await this.resolveWorkspaceLanguageIds());
      const r = n ? this.getLanguageBiases() : void 0;
      return this._languageDetectionWorkerClient.detectLanguage(e, r, i, t);
    }
    initEditorOpenedListeners(e) {
      try {
        const t = JSON.parse(e.get(Xne.globalOpenedLanguagesStorageKey, 0, "[]"));
        this.historicalGlobalOpenedLanguageIds.fromJSON(t);
      } catch (t) {
        console.error(t);
      }
      try {
        const t = JSON.parse(e.get(Xne.workspaceOpenedLanguagesStorageKey, 1, "[]"));
        this.historicalWorkspaceOpenedLanguageIds.fromJSON(t);
      } catch (t) {
        console.error(t);
      }
      this._register(this._editorService.onDidActiveEditorChange(() => {
        const t = this._editorService.activeTextEditorLanguageId;
        t && this._editorService.activeEditor?.resource?.scheme !== ft.untitled && (this.sessionOpenedLanguageIds.add(t), this.historicalGlobalOpenedLanguageIds.set(t, !0), this.historicalWorkspaceOpenedLanguageIds.set(t, !0), e.store(Xne.globalOpenedLanguagesStorageKey, JSON.stringify(this.historicalGlobalOpenedLanguageIds.toJSON()), 0, 1), e.store(Xne.workspaceOpenedLanguagesStorageKey, JSON.stringify(this.historicalWorkspaceOpenedLanguageIds.toJSON()), 1, 1), this.dirtyBiases = !0);
      }));
    }
  };
Xne.enablementSettingKey = "workbench.editor.languageDetection", Xne.historyBasedEnablementConfig = "workbench.editor.historyBasedLanguageDetection", Xne.preferHistoryConfig = "workbench.editor.preferHistoryBasedLanguageDetection", Xne.workspaceOpenedLanguagesStorageKey = "workbench.editor.languageDetectionOpenedLanguages.workspace", Xne.globalOpenedLanguagesStorageKey = "workbench.editor.languageDetectionOpenedLanguages.global", Xne = re([C(0, nr), C(1, gc), C(2, qt), C(3, x_m), C(4, ei), C(5, yc), C(6, hn), C(7, _n), C(8, Gn)], Xne);
var b5S = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._modelService = e, this._languageService = t, this._indexJsUri = n, this._modelJsonUri = i, this._weightsUri = r, this._regexpModelUri = s, this._lastWorkerUsedTime = Date.now(), this._register(new S3t()).cancelAndSet(() => this._checkStopIdleWorker(), Math.round(D_m / 2), rn);
  }
  dispose() {
    this._disposeWorker(), super.dispose();
  }
  _disposeWorker() {
    this.worker && (this.worker.workerTextModelSyncClient.dispose(), this.worker.workerClient.dispose(), this.worker = void 0);
  }
  _checkStopIdleWorker() {
    this.worker && Date.now() - this._lastWorkerUsedTime > D_m && this._disposeWorker();
  }
  _getOrCreateLanguageDetectionWorker() {
    if (this._lastWorkerUsedTime = Date.now(), !this.worker) {
      const e = TEt($d.asBrowserUri("vs/workbench/services/languageDetection/browser/languageDetectionWebWorkerMain.js"), "LanguageDetectionWorker");
      f5S.setChannel(e, {
        $getIndexJsUri: async () => this.getIndexJsUri(),
        $getLanguageId: async n => this.getLanguageId(n),
        $sendTelemetryEvent: async () => {},
        $getRegexpModelUri: async () => this.getRegexpModelUri(),
        $getModelJsonUri: async () => this.getModelJsonUri(),
        $getWeightsUri: async () => this.getWeightsUri()
      });
      const t = Pga.create(e, this._modelService);
      this.worker = {
        workerClient: e,
        workerTextModelSyncClient: t
      };
    }
    return this.worker;
  }
  _guessLanguageIdByUri(e) {
    const t = this._languageService.guessLanguageIdByFilepathOrFirstLine(e);
    if (t && t !== "unknown") return t;
  }
  async getIndexJsUri() {
    return this._indexJsUri;
  }
  getLanguageId(e) {
    if (!e) return;
    if (this._languageService.isRegisteredLanguageId(e)) return e;
    const t = this._guessLanguageIdByUri(Ae.file(`file.${e}`));
    if (!(!t || t === "unknown")) return t;
  }
  async getModelJsonUri() {
    return this._modelJsonUri;
  }
  async getWeightsUri() {
    return this._weightsUri;
  }
  async getRegexpModelUri() {
    return this._regexpModelUri;
  }
  async detectLanguage(e, t, n, i) {
    const r = this._guessLanguageIdByUri(e);
    if (r) return r;
    const {
      workerClient: s,
      workerTextModelSyncClient: o
    } = this._getOrCreateLanguageDetectionWorker();
    await o.ensureSyncedResources([e]);
    const a = await s.proxy.$detectLanguage(e.toString(), t, n, i);
    return this.getLanguageId(a);
  }
};
E2e(), I(), Ih(), Mn();
var y5S = class {
  constructor() {
    this.referenceProvider = new mE(this._score.bind(this)), this.renameProvider = new mE(this._score.bind(this)), this.newSymbolNamesProvider = new mE(this._score.bind(this)), this.codeActionProvider = new mE(this._score.bind(this)), this.definitionProvider = new mE(this._score.bind(this)), this.typeDefinitionProvider = new mE(this._score.bind(this)), this.declarationProvider = new mE(this._score.bind(this)), this.implementationProvider = new mE(this._score.bind(this)), this.documentSymbolProvider = new mE(this._score.bind(this)), this.inlayHintsProvider = new mE(this._score.bind(this)), this.colorProvider = new mE(this._score.bind(this)), this.codeLensProvider = new mE(this._score.bind(this)), this.documentFormattingEditProvider = new mE(this._score.bind(this)), this.documentRangeFormattingEditProvider = new mE(this._score.bind(this)), this.onTypeFormattingEditProvider = new mE(this._score.bind(this)), this.signatureHelpProvider = new mE(this._score.bind(this)), this.hoverProvider = new mE(this._score.bind(this)), this.documentHighlightProvider = new mE(this._score.bind(this)), this.multiDocumentHighlightProvider = new mE(this._score.bind(this)), this.selectionRangeProvider = new mE(this._score.bind(this)), this.foldingRangeProvider = new mE(this._score.bind(this)), this.linkProvider = new mE(this._score.bind(this)), this.inlineCompletionsProvider = new mE(this._score.bind(this)), this.inlineEditProvider = new mE(this._score.bind(this)), this.completionProvider = new mE(this._score.bind(this)), this.linkedEditingRangeProvider = new mE(this._score.bind(this)), this.inlineValuesProvider = new mE(this._score.bind(this)), this.evaluatableExpressionProvider = new mE(this._score.bind(this)), this.documentRangeSemanticTokensProvider = new mE(this._score.bind(this)), this.documentSemanticTokensProvider = new mE(this._score.bind(this)), this.documentDropEditProvider = new mE(this._score.bind(this)), this.documentPasteEditProvider = new mE(this._score.bind(this));
  }
  setNotebookTypeResolver(e) {
    this._notebookTypeResolver = e;
  }
  _score(e) {
    return this._notebookTypeResolver?.(e);
  }
};
un(sl, y5S, 1), MN(), I(), we(), El(), us(), Xn(), Mn();
var Oga = class extends Ee {
  constructor(e, t, n) {
    super(), this._themeService = e, this._logService = t, this._languageService = n, this._caches = new WeakMap(), this._register(this._themeService.onDidColorThemeChange(() => {
      this._caches = new WeakMap();
    }));
  }
  getStyling(e) {
    return this._caches.has(e) || this._caches.set(e, new iKo(e.getLegend(), this._themeService, this._languageService, this._logService)), this._caches.get(e);
  }
};
Oga = re([C(0, Gr), C(1, Gn), C(2, gc)], Oga), un(lfr, Oga, 1), I(), Mn(), I(), nt();
var Jtn = vn("textMateTokenizationFeature");
I(), pHe(), cw(), br(), Tm(), ii(), we(), hi(), Ya(), qn(), Ui(), Ir(), Vp(), El(), ut(), Sn(), nt(), Xn(), tr(), bp(), Tp(), jr(), Ks(), I(), Ct(), we(), sR(), x9e(), Vp();
var S5S = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._grammar = e, this._initialState = t, this._containsEmbeddedLanguages = n, this._createBackgroundTokenizer = i, this._backgroundTokenizerShouldOnlyVerifyTokens = r, this._reportTokenizationTime = s, this._reportSlowTokenization = o, this._seenLanguages = [], this._onDidEncounterLanguage = this._register(new be()), this.onDidEncounterLanguage = this._onDidEncounterLanguage.event;
  }
  get backgroundTokenizerShouldOnlyVerifyTokens() {
    return this._backgroundTokenizerShouldOnlyVerifyTokens();
  }
  getInitialState() {
    return this._initialState;
  }
  tokenize(e, t, n) {
    throw new Error("Not supported!");
  }
  createBackgroundTokenizer(e, t) {
    if (this._createBackgroundTokenizer) return this._createBackgroundTokenizer(e, t);
  }
  tokenizeEncoded(e, t, n) {
    const i = Math.random() * 1e4 < 1,
      r = this._reportSlowTokenization || i,
      s = r ? new Dk(!0) : void 0,
      o = this._grammar.tokenizeLine2(e, n, 500);
    if (r) {
      const c = s.elapsed();
      (i || c > 32) && this._reportTokenizationTime(c, e.length, i);
    }
    if (o.stoppedEarly) return console.warn(`Time limit reached when tokenizing line: ${e.substring(0, 100)}`), new jwi(o.tokens, n);
    if (this._containsEmbeddedLanguages) {
      const c = this._seenLanguages,
        l = o.tokens;
      for (let u = 0, h = l.length >>> 1; u < h; u++) {
        const p = l[(u << 1) + 1],
          g = m2.getLanguageId(p);
        c[g] || (c[g] = !0, this._onDidEncounterLanguage.fire(g));
      }
    }
    let a;
    return n.equals(o.ruleStack) ? a = n : a = o.ruleStack, new jwi(o.tokens, a);
  }
};
I(), jas(), we(), Ya();
var k5S = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._encodedLanguageId = e, this._actual = t, this._maxTokenizationLineLength = i, this._register(g3t(this._maxTokenizationLineLength)), this._register(n);
  }
  get backgroundTokenizerShouldOnlyVerifyTokens() {
    return this._actual.backgroundTokenizerShouldOnlyVerifyTokens;
  }
  getInitialState() {
    return this._actual.getInitialState();
  }
  tokenize(e, t, n) {
    throw new Error("Not supported!");
  }
  tokenizeEncoded(e, t, n) {
    return e.length >= this._maxTokenizationLineLength.get() ? Was(this._encodedLanguageId, n) : this._actual.tokenizeEncoded(e, t, n);
  }
  createBackgroundTokenizer(e, t) {
    if (this._actual.createBackgroundTokenizer) return this._actual.createBackgroundTokenizer(e, t);
  }
};
I(), pHe(), gn(), we(), hi(), qn(), Qt(), El(), Sn(), tf(), tr(), I();
var P_m = class M8a {
  static getChannel(t) {
    return t.getChannel(M8a.CHANNEL_NAME);
  }
  static setChannel(t, n) {
    t.setChannel(M8a.CHANNEL_NAME, n);
  }
};
P_m.CHANNEL_NAME = "textMateWorkerHost";
var w5S = P_m;
I(), pHe(), we(), Ya(), NYe(), bA(), rr(), Kas(), qas(), b$(), I(), br();