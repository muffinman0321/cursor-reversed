var QUn = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._instantiationService = t, this._configurationService = e, this._keybindingService = i, this.configurationService = r, this._layoutService = s, this._accessibilityService = o, this._currentDelayedHoverWasShown = !1, this._delayedHovers = new Map(), this._managedHovers = new Map(), this._lastGlobalClickTime = 0, this._register(n.onDidShowContextMenu(() => this.hideHover())), this._contextViewHandler = this._register(new qYs(this._layoutService));
  }
  showInstantHover(t, e, n, i) {
    const r = this._createHover(t, n);
    if (r) return this._showHover(r, t, e), r;
  }
  showDelayedHover(t, e) {
    if (t.id === void 0 && (t.id = UTb(t.content)), !this._currentDelayedHover || this._currentDelayedHoverWasShown) {
      if (this._currentHover?.isLocked) return;
      if (q3t(this._currentHoverOptions) === q3t(t)) return this._currentHover;
      if (this._currentHover && !this._currentHover.isDisposed && this._currentDelayedHoverGroupId !== void 0 && this._currentDelayedHoverGroupId === e?.groupId) return this.showInstantHover({
        ...t,
        appearance: {
          ...t.appearance,
          skipFadeInAnimation: !0
        }
      });
    } else if (this._currentDelayedHover && q3t(this._currentHoverOptions) === q3t(t)) return this._currentDelayedHover;
    const n = this._createHover(t, void 0);
    if (!n) {
      this._currentDelayedHover = void 0, this._currentDelayedHoverWasShown = !1, this._currentDelayedHoverGroupId = void 0;
      return;
    }
    return this._currentDelayedHover = n, this._currentDelayedHoverWasShown = !1, this._currentDelayedHoverGroupId = e?.groupId, pd(this._configurationService.getValue("workbench.hover.delay")).then(() => {
      n && !n.isDisposed && (this._currentDelayedHoverWasShown = !0, this._showHover(n, t));
    }), n;
  }
  setupDelayedHover(t, e, n) {
    const i = () => ({
      ...(typeof e == "function" ? e() : e),
      target: t
    });
    return this._setupDelayedHover(t, i, n);
  }
  setupDelayedHoverAtMouse(t, e, n) {
    const i = r => ({
      ...(typeof e == "function" ? e() : e),
      target: {
        targetElements: [t],
        x: r !== void 0 ? r.x + 10 : void 0
      }
    });
    return this._setupDelayedHover(t, i, n);
  }
  _setupDelayedHover(t, e, n) {
    const i = new Pt();
    return i.add(si(t, Mr.MOUSE_OVER, r => {
      this.showDelayedHover(e(r), {
        groupId: n?.groupId
      });
    })), n?.setupKeyboardEvents && i.add(si(t, Mr.KEY_DOWN, r => {
      const s = new tv(r);
      (s.equals(Xe.Space) || s.equals(Xe.Enter)) && this.showInstantHover(e(), !0);
    })), this._delayedHovers.set(t, {
      show: r => {
        this.showInstantHover(e(), r);
      }
    }), i.add(On(() => this._delayedHovers.delete(t))), i;
  }
  _createHover(t, e) {
    if (this._currentDelayedHover = void 0, this._currentHover?.isLocked || (t.id === void 0 && (t.id = UTb(t.content)), q3t(this._currentHoverOptions) === q3t(t))) return;
    this._currentHoverOptions = t, this._lastHoverOptions = t;
    const n = t.trapFocus || this._accessibilityService.isScreenReaderOptimized(),
      i = Y0();
    e || (n && i ? i.classList.contains("monaco-hover") || (this._lastFocusedElementBeforeOpen = i) : this._lastFocusedElementBeforeOpen = void 0);
    const r = new Pt(),
      s = this._instantiationService.createInstance(QHc, t);
    if (t.persistence?.sticky && (s.isLocked = !0), t.position?.hoverPosition && !ZR(t.position.hoverPosition) && (t.target = {
      targetElements: Vc(t.target) ? [t.target] : t.target.targetElements,
      x: t.position.hoverPosition.x + 10
    }), s.onDispose(() => {
      this._currentHover?.domNode && ooe(this._currentHover.domNode) && this._lastFocusedElementBeforeOpen?.focus(), q3t(this._currentHoverOptions) === q3t(t) && this.doHideHover(), r.dispose();
    }, void 0, r), !t.container) {
      const o = Vc(t.target) ? t.target : t.target.targetElements[0];
      t.container = this._layoutService.getContainer(Qr(o));
    }
    if (s.onRequestLayout(() => this._contextViewHandler.layout(), void 0, r), t.persistence?.sticky) r.add(si(Qr(t.container).document, Mr.MOUSE_DOWN, o => {
      !iI(o.target, s.domNode) && t.dontHideHoverOnClick !== !0 && this.doHideHover();
    }));else {
      if ("targetElements" in t.target) for (const a of t.target.targetElements) t.dontHideHoverOnClick !== !0 && r.add(si(a, Mr.CLICK, () => this.hideHover()));else r.add(si(t.target, Mr.CLICK, () => this.hideHover()));
      const o = Y0();
      if (o) {
        const a = Qr(o).document;
        r.add(si(o, Mr.KEY_DOWN, l => this._keyDown(l, s, !!t.persistence?.hideOnKeyDown))), r.add(si(a, Mr.KEY_DOWN, l => this._keyDown(l, s, !!t.persistence?.hideOnKeyDown))), r.add(si(o, Mr.KEY_UP, l => this._keyUp(l, s))), r.add(si(a, Mr.KEY_UP, l => this._keyUp(l, s)));
      }
    }
    if ("IntersectionObserver" in Ut) {
      const o = new IntersectionObserver(l => this._intersectionChange(l, s), {
          threshold: 0
        }),
        a = "targetElements" in t.target ? t.target.targetElements[0] : t.target;
      o.observe(a), r.add(On(() => o.disconnect()));
    }
    return this._currentHover = s, s;
  }
  _showHover(t, e, n) {
    this._contextViewHandler.showContextView(new oQE(t, n), e.container);
  }
  hideHover(t) {
    !t && this._currentHover?.isLocked || !this._currentHoverOptions || this.doHideHover();
  }
  doHideHover() {
    this._currentHover = void 0, this._currentHoverOptions = void 0, this._lastHoverOptions = void 0, this._contextViewHandler.hideContextView();
  }
  _intersectionChange(t, e) {
    t[t.length - 1].isIntersecting || e.dispose();
  }
  showAndFocusLastHover() {
    this._lastHoverOptions && this.showInstantHover(this._lastHoverOptions, !0, !0);
  }
  showAndFocusHoverForActiveElement() {
    let t = Y0();
    for (; t;) {
      const e = this._delayedHovers.get(t) ?? this._managedHovers.get(t);
      if (e) {
        e.show(!0);
        return;
      }
      t = t.parentElement;
    }
  }
  _keyDown(t, e, n) {
    if (t.key === "Alt") {
      e.isLocked = !0;
      return;
    }
    const i = new tv(t);
    this._keybindingService.resolveKeyboardEvent(i).getSingleModifierDispatchChords().some(s => !!s) || this._keybindingService.softDispatch(i, i.target).kind !== 0 || n && (!this._currentHoverOptions?.trapFocus || t.key !== "Tab") && (this.hideHover(), this._lastFocusedElementBeforeOpen?.focus());
  }
  _keyUp(t, e) {
    t.key === "Alt" && (e.isLocked = !1, e.isMouseIn || (this.hideHover(), this._lastFocusedElementBeforeOpen?.focus()));
  }
  setupManagedHover(t, e, n, i) {
    e.setAttribute("custom-hover", "true"), e.title !== "" && (console.warn("HTML element already has a title attribute, which will conflict with the custom hover. Please remove the title attribute."), console.trace("Stack trace:", e.title), e.title = "");
    let r, s;
    const o = (h, p) => {
        const f = s !== void 0;
        h && (s?.dispose(), s = void 0), p && (r?.dispose(), r = void 0), f && (t.onDidHideHover?.(), s = void 0);
      },
      a = (h, p, f, g) => new ZE(async () => {
        (!s || s.isDisposed) && (s = new sQE(t, f || e, h > 0), await s.update(typeof n == "function" ? n() : n, p, {
          ...i,
          trapFocus: g
        }));
      }, h),
      l = new Pt();
    let c = !1;
    l.add(si(e, Mr.MOUSE_DOWN, () => {
      c = !0, this._lastGlobalClickTime = Date.now(), o(!0, !0);
    }, !0)), l.add(si(e, Mr.MOUSE_UP, () => {
      c = !1;
    }, !0)), l.add(si(e, Mr.MOUSE_LEAVE, h => {
      c = !1, o(!1, h.fromElement === e);
    }, !0)), l.add(si(e, Mr.MOUSE_OVER, h => {
      if (r || Date.now() - this._lastGlobalClickTime < QUn.CLICK_COOLDOWN_MS) return;
      const p = new Pt(),
        f = {
          targetElements: [e],
          dispose: () => {}
        };
      if (t.placement === void 0 || t.placement === "mouse") {
        const g = _ => {
          f.x = _.x + 10, Vc(_.target) && jTb(_.target, e) !== e && o(!0, !0);
        };
        p.add(si(e, Mr.MOUSE_MOVE, g, !0));
      }
      r = p, !(Vc(h.target) && jTb(h.target, e) !== e) && p.add(a(typeof t.delay == "function" ? t.delay(n) : t.delay, !1, f));
    }, !0));
    const u = () => {
      if (c || r) return;
      const h = {
          targetElements: [e],
          dispose: () => {}
        },
        p = new Pt(),
        f = () => o(!0, !0);
      p.add(si(e, Mr.BLUR, f, !0)), p.add(a(typeof t.delay == "function" ? t.delay(n) : t.delay, !1, h)), r = p;
    };
    Gte(e) || l.add(si(e, Mr.FOCUS, u, !0));
    const d = {
      show: h => {
        o(!1, !0), a(0, h, void 0, h);
      },
      hide: () => {
        o(!0, !0);
      },
      update: async (h, p) => {
        n = h, await s?.update(n, void 0, p);
      },
      dispose: () => {
        this._managedHovers.delete(e), l.dispose(), o(!0, !0);
      }
    };
    return this._managedHovers.set(e, d), d;
  }
  showManagedHover(t) {
    const e = this._managedHovers.get(t);
    e && e.show(!0);
  }
  dispose() {
    this._managedHovers.forEach(t => t.dispose()), super.dispose();
  }
};
QUn.CLICK_COOLDOWN_MS = 200, QUn = Ae([F(0, _n), F(1, fi), F(2, Og), F(3, Nl), F(4, fi), F(5, WI), F(6, Q1)], QUn);
function q3t(t) {
  if (t !== void 0) return t?.id ?? t;
}
function UTb(t) {
  if (!Vc(t)) return typeof t == "string" ? t.toString() : t.value;
}
var oQE = class {
  constructor(t, e = !1) {
    this._hover = t, this._focus = e, this.layer = 1;
  }
  get anchorPosition() {
    return this._hover.anchor;
  }
  render(t) {
    return this._hover.render(t), this._focus && this._hover.focus(), this._hover;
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
function jTb(t, e) {
  for (e = e ?? Qr(t).document.body; !t.hasAttribute("custom-hover") && t !== e;) t = t.parentElement;
  return t;
}
Cn(iv, QUn, 1), Ga.registerCommandAndKeybindingRule({
  id: "workbench.action.showHover",
  weight: 199,
  when: ui.editorTextFocus.negate(),
  primary: Xl(dt.CtrlCmd | Xe.KeyK, dt.CtrlCmd | Xe.KeyI),
  handler: t => {
    const e = t.get(iv);
    e instanceof QUn && e.showAndFocusHoverForActiveElement();
  }
}), Yte((t, e) => {
  const n = t.getColor(Ixr);
  n && (e.addRule(`.monaco-workbench .workbench-hover .hover-row:not(:first-child):not(:empty) { border-top: 1px solid ${n.transparent(.5)}; }`), e.addRule(`.monaco-workbench .workbench-hover hr { border-top: 1px solid ${n.transparent(.5)}; }`));
}), E(), Ve(), v8(), Un(), Hcs(), qt();
var aQE = class {
  constructor() {
    this._factories = new WN(), this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event;
  }
  canCreateOutline(t) {
    for (const e of this._factories) if (e.matches(t)) return !0;
    return !1;
  }
  async createOutline(t, e, n) {
    for (const i of this._factories) if (i.matches(t)) return await i.createOutline(t, e, n);
  }
  registerOutlineCreator(t) {
    const e = this._factories.push(t);
    return this._onDidChange.fire(), On(() => {
      e(), this._onDidChange.fire();
    });
  }
};
Cn(dAi, aQE, 1), E(), Ve(), Yi(), ao(), ur(), Vp(), Sn(), Ri(), Ep(), E(), kt();
var lQE = "diagnosticsService",
  $Tb = Qn(lQE);
wr(), $o(), er(), hu(), Xi(), vct(), b9e(), qn(), Ns(), E(), Xn(), Ve(), Sn(), qc(), Js(), T7t(), E(), Da(), qc(), hQo();
var cQE = 64,
  uQE = class {
    constructor(t, e, n, i) {
      this._uri = t, this._lines = e, this._eol = n, this._versionId = i, this._lineStarts = null, this._cachedTextValue = null;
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
      const t = this._lines.length - 1;
      return t < 0 ? 0 : (this._ensureLineStarts(), this._lineStarts.getPrefixSum(t - 1) + this._lines[t].length);
    }
    getMemoryEstimate(t) {
      let e = 0;
      for (let r = 0; r < this._lines.length; r++) {
        if (r % cQE === 0 && t?.shouldContinue?.() === !1) return;
        e += this._lines[r].length;
      }
      const n = e * 2,
        i = this._cachedTextValue === null ? 0 : this._cachedTextValue.length * 2;
      return n + i;
    }
    onEvents(t) {
      t.eol && t.eol !== this._eol && (this._eol = t.eol, this._lineStarts = null);
      const e = t.changes;
      for (const n of e) this._acceptDeleteRange(n.range), this._acceptInsertText(new rr(n.range.startLineNumber, n.range.startColumn), n.text);
      this._versionId = t.versionId, this._cachedTextValue = null;
    }
    _ensureLineStarts() {
      if (!this._lineStarts) {
        const t = this._eol.length,
          e = this._lines.length,
          n = new Uint32Array(e);
        for (let i = 0; i < e; i++) n[i] = this._lines[i].length + t;
        this._lineStarts = new uQo(n);
      }
    }
    _setLineText(t, e) {
      this._lines[t] = e, this._lineStarts && this._lineStarts.setValue(t, this._lines[t].length + this._eol.length);
    }
    _acceptDeleteRange(t) {
      if (t.startLineNumber === t.endLineNumber) {
        if (t.startColumn === t.endColumn) return;
        this._setLineText(t.startLineNumber - 1, this._lines[t.startLineNumber - 1].substring(0, t.startColumn - 1) + this._lines[t.startLineNumber - 1].substring(t.endColumn - 1));
        return;
      }
      this._setLineText(t.startLineNumber - 1, this._lines[t.startLineNumber - 1].substring(0, t.startColumn - 1) + this._lines[t.endLineNumber - 1].substring(t.endColumn - 1)), this._lines.splice(t.startLineNumber, t.endLineNumber - t.startLineNumber), this._lineStarts && this._lineStarts.removeValues(t.startLineNumber, t.endLineNumber - t.startLineNumber);
    }
    _acceptInsertText(t, e) {
      if (e.length === 0) return;
      const n = C0(e);
      if (n.length === 1) {
        this._setLineText(t.lineNumber - 1, this._lines[t.lineNumber - 1].substring(0, t.column - 1) + n[0] + this._lines[t.lineNumber - 1].substring(t.column - 1));
        return;
      }
      n[n.length - 1] += this._lines[t.lineNumber - 1].substring(t.column - 1), this._setLineText(t.lineNumber - 1, this._lines[t.lineNumber - 1].substring(0, t.column - 1) + n[0]);
      const i = new Uint32Array(n.length - 1);
      for (let r = 1; r < n.length; r++) this._lines.splice(t.lineNumber + r - 1, 0, n[r]), i[r - 1] = n[r].length + this._eol.length;
      this._lineStarts && this._lineStarts.insertValues(t.lineNumber, i);
    }
  },
  HTb = 60 * 1e3,
  WTb = "workerTextModelSync",
  ZHc = class ofy extends at {
    constructor(e, n, i = !1) {
      if (super(), this._syncedModels = Object.create(null), this._syncedModelsLastUsedTime = Object.create(null), this._proxy = e, this._modelService = n, !i) {
        const r = new JE();
        r.cancelAndSet(() => this._checkStopModelSync(), Math.round(HTb / 2)), this._register(r);
      }
    }
    static create(e, n) {
      return new ofy(e.getChannel(WTb), n);
    }
    dispose() {
      for (const e in this._syncedModels) Bc(this._syncedModels[e]);
      this._syncedModels = Object.create(null), this._syncedModelsLastUsedTime = Object.create(null), super.dispose();
    }
    ensureSyncedResources(e, n = !1) {
      for (const i of e) {
        const r = i.toString();
        this._syncedModels[r] || this._beginModelSync(i, n), this._syncedModels[r] && (this._syncedModelsLastUsedTime[r] = new Date().getTime());
      }
    }
    _checkStopModelSync() {
      const e = new Date().getTime(),
        n = [];
      for (const i in this._syncedModelsLastUsedTime) e - this._syncedModelsLastUsedTime[i] > HTb && n.push(i);
      for (const i of n) this._stopModelSync(i);
    }
    _beginModelSync(e, n) {
      const i = this._modelService.getModel(e);
      if (!i || !n && i.isTooLargeForSyncing()) return;
      const r = e.toString();
      this._proxy.$acceptNewModel({
        url: i.uri.toString(),
        lines: i.getLinesContent(),
        EOL: i.getEOL(),
        versionId: i.getVersionId()
      });
      const s = new Pt();
      s.add(i.onDidChangeContent(o => {
        this._proxy.$acceptModelChanged(r.toString(), o);
      })), s.add(i.onWillDispose(() => {
        this._stopModelSync(r);
      })), s.add(On(() => {
        this._proxy.$acceptRemovedModel(r);
      })), this._syncedModels[r] = s;
    }
    _stopModelSync(e) {
      const n = this._syncedModels[e];
      delete this._syncedModels[e], delete this._syncedModelsLastUsedTime[e], Bc(n);
    }
  },
  dQE = class {
    constructor() {
      this._models = Object.create(null);
    }
    bindToServer(t) {
      t.setChannel(WTb, this);
    }
    getModel(t) {
      return this._models[t];
    }
    getModels() {
      const t = [];
      return Object.keys(this._models).forEach(e => t.push(this._models[e])), t;
    }
    $acceptNewModel(t) {
      this._models[t.url] = new hQE(st.parse(t.url), t.lines, t.EOL, t.versionId);
    }
    $acceptModelChanged(t, e) {
      if (!this._models[t]) return;
      this._models[t].onEvents(e);
    }
    $acceptRemovedModel(t) {
      this._models[t] && delete this._models[t];
    }
  },
  hQE = class extends uQE {
    get uri() {
      return this._uri;
    }
    get eol() {
      return this._eol;
    }
    getValue() {
      return this.getText();
    }
    findMatches(t) {
      const e = [];
      for (let n = 0; n < this._lines.length; n++) {
        const i = this._lines[n],
          r = this.offsetAt(new rr(n + 1, 1)),
          s = i.matchAll(t);
        for (const o of s) (o.index || o.index === 0) && (o.index = o.index + r), e.push(o);
      }
      return e;
    }
    getLinesContent() {
      return this._lines.slice(0);
    }
    getLineCount() {
      return this._lines.length;
    }
    getLineContent(t) {
      return this._lines[t - 1];
    }
    getWordAtPosition(t, e) {
      const n = hai(t.column, JIr(e), this._lines[t.lineNumber - 1], 0);
      return n ? new zt(t.lineNumber, n.startColumn, t.lineNumber, n.endColumn) : null;
    }
    getWordUntilPosition(t, e) {
      const n = this.getWordAtPosition(t, e);
      return n ? {
        word: this._lines[t.lineNumber - 1].substring(n.startColumn - 1, t.column - 1),
        startColumn: n.startColumn,
        endColumn: t.column
      } : {
        word: "",
        startColumn: t.column,
        endColumn: t.column
      };
    }
    words(t) {
      const e = this._lines,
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
          } else if (i < e.length) r = e[i], o = n(r, t), s = 0, i += 1;else break;
        }
      };
    }
    getLineWords(t, e) {
      const n = this._lines[t - 1],
        i = this._wordenize(n, e),
        r = [];
      for (const s of i) r.push({
        word: n.substring(s.start, s.end),
        startColumn: s.start + 1,
        endColumn: s.end + 1
      });
      return r;
    }
    _wordenize(t, e) {
      const n = [];
      let i;
      for (e.lastIndex = 0; (i = e.exec(t)) && i[0].length !== 0;) n.push({
        start: i.index,
        end: i.index + i[0].length
      });
      return n;
    }
    getValueInRange(t) {
      if (t = this._validateRange(t), t.startLineNumber === t.endLineNumber) return this._lines[t.startLineNumber - 1].substring(t.startColumn - 1, t.endColumn - 1);
      const e = this._eol,
        n = t.startLineNumber - 1,
        i = t.endLineNumber - 1,
        r = [];
      r.push(this._lines[n].substring(t.startColumn - 1));
      for (let s = n + 1; s < i; s++) r.push(this._lines[s]);
      return r.push(this._lines[i].substring(0, t.endColumn - 1)), r.join(e);
    }
    offsetAt(t) {
      return t = this._validatePosition(t), this._ensureLineStarts(), this._lineStarts.getPrefixSum(t.lineNumber - 2) + (t.column - 1);
    }
    positionAt(t) {
      t = Math.floor(t), t = Math.max(0, t), this._ensureLineStarts();
      const e = this._lineStarts.getIndexOf(t),
        n = this._lines[e.index].length;
      return {
        lineNumber: 1 + e.index,
        column: 1 + Math.min(e.remainder, n)
      };
    }
    _validateRange(t) {
      const e = this._validatePosition({
          lineNumber: t.startLineNumber,
          column: t.startColumn
        }),
        n = this._validatePosition({
          lineNumber: t.endLineNumber,
          column: t.endColumn
        });
      return e.lineNumber !== t.startLineNumber || e.column !== t.startColumn || n.lineNumber !== t.endLineNumber || n.column !== t.endColumn ? {
        startLineNumber: e.lineNumber,
        startColumn: e.column,
        endLineNumber: n.lineNumber,
        endColumn: n.column
      } : t;
    }
    _validatePosition(t) {
      if (!rr.isIPosition(t)) throw new Error("bad position");
      let {
          lineNumber: e,
          column: n
        } = t,
        i = !1;
      if (e < 1) e = 1, n = 1, i = !0;else if (e > this._lines.length) e = this._lines.length, n = this._lines[e - 1].length + 1, i = !0;else {
        const r = this._lines[e - 1].length + 1;
        n < 1 ? (n = 1, i = !0) : n > r && (n = r, i = !0);
      }
      return i ? {
        lineNumber: e,
        column: n
      } : t;
    }
  };
E();
var GTb = class v_u {
  static getChannel(e) {
    return e.getChannel(v_u.CHANNEL_NAME);
  }
  static setChannel(e, n) {
    e.setChannel(v_u.CHANNEL_NAME, n);
  }
};
GTb.CHANNEL_NAME = "languageDetectionWorkerHost";
var pQE = GTb,
  zYs = 12,
  qTb = 300 * 1e3,
  mQE = `${rbt}/vscode-regexp-languagedetection`,
  fQE = `${Vpn}/vscode-regexp-languagedetection`,
  JHc = `${rbt}/@vscode/vscode-languagedetection`,
  eWc = `${Vpn}/@vscode/vscode-languagedetection`,
  Sfe = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this._environmentService = t, this._configurationService = n, this._diagnosticsService = i, this._workspaceContextService = r, this._editorService = o, this._logService = l, this.hasResolvedWorkspaceLanguageIds = !1, this.workspaceLanguageIds = new Set(), this.sessionOpenedLanguageIds = new Set(), this.historicalGlobalOpenedLanguageIds = new Mv(zYs), this.historicalWorkspaceOpenedLanguageIds = new Mv(zYs), this.dirtyBiases = !0, this.langBiases = {};
      const c = OXt && this._environmentService.isBuilt && !ih;
      this._languageDetectionWorkerClient = this._register(new gQE(s, e, c ? Gp.asBrowserUri(`${eWc}/dist/lib/index.js`).toString(!0) : Gp.asBrowserUri(`${JHc}/dist/lib/index.js`).toString(!0), c ? Gp.asBrowserUri(`${eWc}/model/model.json`).toString(!0) : Gp.asBrowserUri(`${JHc}/model/model.json`).toString(!0), c ? Gp.asBrowserUri(`${eWc}/model/group1-shard1of1.bin`).toString(!0) : Gp.asBrowserUri(`${JHc}/model/group1-shard1of1.bin`).toString(!0), c ? Gp.asBrowserUri(`${fQE}/dist/index.js`).toString(!0) : Gp.asBrowserUri(`${mQE}/dist/index.js`).toString(!0))), this.initEditorOpenedListeners(a);
    }
    async resolveWorkspaceLanguageIds() {
      if (this.hasResolvedWorkspaceLanguageIds) return;
      this.hasResolvedWorkspaceLanguageIds = !0;
      const t = await this._diagnosticsService.getWorkspaceFileExtensions(this._workspaceContextService.getWorkspace());
      let e = 0;
      for (const n of t.extensions) {
        const i = this._languageDetectionWorkerClient.getLanguageId(n);
        if (i && e < zYs && (this.workspaceLanguageIds.add(i), e++, e > zYs)) break;
      }
      this.dirtyBiases = !0;
    }
    isEnabledForLanguage(t) {
      return !!t && this._configurationService.getValue(Sfe.enablementSettingKey, {
        overrideIdentifier: t
      });
    }
    getLanguageBiases() {
      if (!this.dirtyBiases) return this.langBiases;
      const t = {};
      return this.sessionOpenedLanguageIds.forEach(e => t[e] = (t[e] ?? 0) + 7), this.workspaceLanguageIds.forEach(e => t[e] = (t[e] ?? 0) + 5), [...this.historicalWorkspaceOpenedLanguageIds.keys()].forEach(e => t[e] = (t[e] ?? 0) + 3), [...this.historicalGlobalOpenedLanguageIds.keys()].forEach(e => t[e] = (t[e] ?? 0) + 1), this._logService.trace("Session Languages:", JSON.stringify([...this.sessionOpenedLanguageIds])), this._logService.trace("Workspace Languages:", JSON.stringify([...this.workspaceLanguageIds])), this._logService.trace("Historical Workspace Opened Languages:", JSON.stringify([...this.historicalWorkspaceOpenedLanguageIds.keys()])), this._logService.trace("Historical Globally Opened Languages:", JSON.stringify([...this.historicalGlobalOpenedLanguageIds.keys()])), this._logService.trace("Computed Language Detection Biases:", JSON.stringify(t)), this.dirtyBiases = !1, this.langBiases = t, t;
    }
    async detectLanguage(t, e) {
      const n = this._configurationService.getValue(Sfe.historyBasedEnablementConfig),
        i = this._configurationService.getValue(Sfe.preferHistoryConfig);
      n && (await this.resolveWorkspaceLanguageIds());
      const r = n ? this.getLanguageBiases() : void 0;
      return this._languageDetectionWorkerClient.detectLanguage(t, r, i, e);
    }
    initEditorOpenedListeners(t) {
      try {
        const e = JSON.parse(t.get(Sfe.globalOpenedLanguagesStorageKey, 0, "[]"));
        this.historicalGlobalOpenedLanguageIds.fromJSON(e);
      } catch (e) {
        console.error(e);
      }
      try {
        const e = JSON.parse(t.get(Sfe.workspaceOpenedLanguagesStorageKey, 1, "[]"));
        this.historicalWorkspaceOpenedLanguageIds.fromJSON(e);
      } catch (e) {
        console.error(e);
      }
      this._register(this._editorService.onDidActiveEditorChange(() => {
        const e = this._editorService.activeTextEditorLanguageId;
        e && this._editorService.activeEditor?.resource?.scheme !== Mt.untitled && (this.sessionOpenedLanguageIds.add(e), this.historicalGlobalOpenedLanguageIds.set(e, !0), this.historicalWorkspaceOpenedLanguageIds.set(e, !0), t.store(Sfe.globalOpenedLanguagesStorageKey, JSON.stringify(this.historicalGlobalOpenedLanguageIds.toJSON()), 0, 1), t.store(Sfe.workspaceOpenedLanguagesStorageKey, JSON.stringify(this.historicalWorkspaceOpenedLanguageIds.toJSON()), 1, 1), this.dirtyBiases = !0);
      }));
    }
  };
Sfe.enablementSettingKey = "workbench.editor.languageDetection", Sfe.historyBasedEnablementConfig = "workbench.editor.historyBasedLanguageDetection", Sfe.preferHistoryConfig = "workbench.editor.preferHistoryBasedLanguageDetection", Sfe.workspaceOpenedLanguagesStorageKey = "workbench.editor.languageDetectionOpenedLanguages.workspace", Sfe.globalOpenedLanguagesStorageKey = "workbench.editor.languageDetectionOpenedLanguages.global", Sfe = Ae([F(0, cs), F(1, Dh), F(2, fi), F(3, $Tb), F(4, kr), F(5, ld), F(6, mr), F(7, yi), F(8, Ni)], Sfe);
var gQE = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._modelService = t, this._languageService = e, this._indexJsUri = n, this._modelJsonUri = i, this._weightsUri = r, this._regexpModelUri = s, this._lastWorkerUsedTime = Date.now(), this._register(new jvn()).cancelAndSet(() => this._checkStopIdleWorker(), Math.round(qTb / 2), Ut);
  }
  dispose() {
    this._disposeWorker(), super.dispose();
  }
  _disposeWorker() {
    this.worker && (this.worker.workerTextModelSyncClient.dispose(), this.worker.workerClient.dispose(), this.worker = void 0);
  }
  _checkStopIdleWorker() {
    this.worker && Date.now() - this._lastWorkerUsedTime > qTb && this._disposeWorker();
  }
  _getOrCreateLanguageDetectionWorker() {
    if (this._lastWorkerUsedTime = Date.now(), !this.worker) {
      const t = qMn(Gp.asBrowserUri("vs/workbench/services/languageDetection/browser/languageDetectionWebWorkerMain.js"), "LanguageDetectionWorker");
      pQE.setChannel(t, {
        $getIndexJsUri: async () => this.getIndexJsUri(),
        $getLanguageId: async n => this.getLanguageId(n),
        $sendTelemetryEvent: async () => {},
        $getRegexpModelUri: async () => this.getRegexpModelUri(),
        $getModelJsonUri: async () => this.getModelJsonUri(),
        $getWeightsUri: async () => this.getWeightsUri()
      });
      const e = ZHc.create(t, this._modelService);
      this.worker = {
        workerClient: t,
        workerTextModelSyncClient: e
      };
    }
    return this.worker;
  }
  _guessLanguageIdByUri(t) {
    const e = this._languageService.guessLanguageIdByFilepathOrFirstLine(t);
    if (e && e !== "unknown") return e;
  }
  async getIndexJsUri() {
    return this._indexJsUri;
  }
  getLanguageId(t) {
    if (!t) return;
    if (this._languageService.isRegisteredLanguageId(t)) return t;
    const e = this._guessLanguageIdByUri(st.file(`file.${t}`));
    if (!(!e || e === "unknown")) return e;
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
  async detectLanguage(t, e, n, i) {
    const r = this._guessLanguageIdByUri(t);
    if (r) return r;
    const {
      workerClient: s,
      workerTextModelSyncClient: o
    } = this._getOrCreateLanguageDetectionWorker();
    await o.ensureSyncedResources([t]);
    const a = await s.proxy.$detectLanguage(t.toString(), e, n, i);
    return this.getLanguageId(a);
  }
};
hxt(), E(), Bf(), Un();
var vQE = class {
  constructor() {
    this.referenceProvider = new HR(this._score.bind(this)), this.renameProvider = new HR(this._score.bind(this)), this.newSymbolNamesProvider = new HR(this._score.bind(this)), this.codeActionProvider = new HR(this._score.bind(this)), this.definitionProvider = new HR(this._score.bind(this)), this.typeDefinitionProvider = new HR(this._score.bind(this)), this.declarationProvider = new HR(this._score.bind(this)), this.implementationProvider = new HR(this._score.bind(this)), this.documentSymbolProvider = new HR(this._score.bind(this)), this.inlayHintsProvider = new HR(this._score.bind(this)), this.colorProvider = new HR(this._score.bind(this)), this.codeLensProvider = new HR(this._score.bind(this)), this.documentFormattingEditProvider = new HR(this._score.bind(this)), this.documentRangeFormattingEditProvider = new HR(this._score.bind(this)), this.onTypeFormattingEditProvider = new HR(this._score.bind(this)), this.signatureHelpProvider = new HR(this._score.bind(this)), this.hoverProvider = new HR(this._score.bind(this)), this.documentHighlightProvider = new HR(this._score.bind(this)), this.multiDocumentHighlightProvider = new HR(this._score.bind(this)), this.selectionRangeProvider = new HR(this._score.bind(this)), this.foldingRangeProvider = new HR(this._score.bind(this)), this.linkProvider = new HR(this._score.bind(this)), this.inlineCompletionsProvider = new HR(this._score.bind(this)), this.inlineEditProvider = new HR(this._score.bind(this)), this.completionProvider = new HR(this._score.bind(this)), this.linkedEditingRangeProvider = new HR(this._score.bind(this)), this.inlineValuesProvider = new HR(this._score.bind(this)), this.evaluatableExpressionProvider = new HR(this._score.bind(this)), this.documentRangeSemanticTokensProvider = new HR(this._score.bind(this)), this.documentSemanticTokensProvider = new HR(this._score.bind(this)), this.documentDropEditProvider = new HR(this._score.bind(this)), this.documentPasteEditProvider = new HR(this._score.bind(this));
  }
  setNotebookTypeResolver(t) {
    this._notebookTypeResolver = t;
  }
  _score(t) {
    return this._notebookTypeResolver?.(t);
  }
};
Cn(Dd, vQE, 1), U4(), E(), Ve(), Vp(), jl(), Xi(), BEl(), jEl(), Un();
var tWc = class extends at {
  constructor(t, e, n) {
    super(), this._themeService = t, this._logService = e, this._languageService = n, this._caches = new WeakMap(), this._register(this._themeService.onDidColorThemeChange(() => {
      this._caches = new WeakMap();
    }));
  }
  getStyling(t) {
    return this._caches.has(t) || this._caches.set(t, new f_s(t.getLegend(), this._themeService, this._languageService, this._logService)), this._caches.get(t);
  }
};
tWc = Ae([F(0, Ul), F(1, Ni), F(2, Dh)], tWc), Cn(DMi, tWc, 1), E(), Un(), h2s(), E(), vct(), B3(), ho(), pb(), bi(), Ve(), Yi(), Qc(), Ri(), Rr(), Eo(), Ey(), Vp(), YSv(), Lt(), ur(), zxt(), kt(), Xi(), Gs(), sb(), rp(), ao(), bs(), E(), qt(), Ve(), GN(), Wyt(), Ey();
var _QE = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._grammar = t, this._initialState = e, this._containsEmbeddedLanguages = n, this._createBackgroundTokenizer = i, this._backgroundTokenizerShouldOnlyVerifyTokens = r, this._reportTokenizationTime = s, this._reportSlowTokenization = o, this._seenLanguages = [], this._onDidEncounterLanguage = this._register(new Ze()), this.onDidEncounterLanguage = this._onDidEncounterLanguage.event;
  }
  get backgroundTokenizerShouldOnlyVerifyTokens() {
    return this._backgroundTokenizerShouldOnlyVerifyTokens();
  }
  getInitialState() {
    return this._initialState;
  }
  tokenize(t, e, n) {
    throw new Error("Not supported!");
  }
  createBackgroundTokenizer(t, e) {
    if (this._createBackgroundTokenizer) return this._createBackgroundTokenizer(t, e);
  }
  tokenizeEncoded(t, e, n) {
    const i = Math.random() * 1e4 < 1,
      r = this._reportSlowTokenization || i,
      s = r ? new eT(!0) : void 0,
      o = this._grammar.tokenizeLine2(t, n, 500);
    if (r) {
      const l = s.elapsed();
      (i || l > 32) && this._reportTokenizationTime(l, t.length, i);
    }
    if (o.stoppedEarly) return console.warn(`Time limit reached when tokenizing line: ${t.substring(0, 100)}`), new bAr(o.tokens, n);
    if (this._containsEmbeddedLanguages) {
      const l = this._seenLanguages,
        c = o.tokens;
      for (let u = 0, d = c.length >>> 1; u < d; u++) {
        const h = c[(u << 1) + 1],
          p = P8.getLanguageId(h);
        l[p] || (l[p] = !0, this._onDidEncounterLanguage.fire(p));
      }
    }
    let a;
    return n.equals(o.ruleStack) ? a = n : a = o.ruleStack, new bAr(o.tokens, a);
  }
};
E(), wXo(), Ve(), Qc();
var bQE = class extends at {
  constructor(t, e, n, i) {
    super(), this._encodedLanguageId = t, this._actual = e, this._maxTokenizationLineLength = i, this._register(Dvn(this._maxTokenizationLineLength)), this._register(n);
  }
  get backgroundTokenizerShouldOnlyVerifyTokens() {
    return this._actual.backgroundTokenizerShouldOnlyVerifyTokens;
  }
  getInitialState() {
    return this._actual.getInitialState();
  }
  tokenize(t, e, n) {
    throw new Error("Not supported!");
  }
  tokenizeEncoded(t, e, n) {
    return t.length >= this._maxTokenizationLineLength.get() ? SXo(this._encodedLanguageId, n) : this._actual.tokenizeEncoded(t, e, n);
  }
  createBackgroundTokenizer(t, e) {
    if (this._actual.createBackgroundTokenizer) return this._actual.createBackgroundTokenizer(t, e);
  }
};
E(), vct(), Xn(), Ve(), Yi(), Ri(), Sn(), Vp(), ur(), hb(), zxt(), Gs(), E();
var zTb = class __u {
  static getChannel(e) {
    return e.getChannel(__u.CHANNEL_NAME);
  }
  static setChannel(e, n) {
    e.setChannel(__u.CHANNEL_NAME, n);
  }
};
zTb.CHANNEL_NAME = "textMateWorkerHost";
var yQE = zTb;
E(), vct(), Ve(), Qc(), o1t(), yD(), Js(), IXo(), TXo(), uRe(), E(), ho();