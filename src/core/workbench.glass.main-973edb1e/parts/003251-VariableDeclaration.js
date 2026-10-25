var cpE = class extends xu {
    constructor() {
      super({
        id: RFc,
        label: xt(989, "Quick Fix..."),
        precondition: ft.and(ui.writable, ui.hasCodeActionsProvider),
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: dt.CtrlCmd | Xe.Period,
          weight: 100
        }
      });
    }
    run(t, e) {
      return Prn(e, D(973, null), void 0, void 0, Bee.QuickFix);
    }
  },
  upE = class extends Uj {
    constructor() {
      super({
        id: AFc,
        precondition: ft.and(ui.writable, ui.hasCodeActionsProvider),
        metadata: {
          description: "Trigger a code action",
          args: [{
            name: "args",
            schema: OFc
          }]
        }
      });
    }
    runEditorCommand(t, e, n) {
      const i = xqs.fromUser(n, {
        kind: PC.Empty,
        apply: "ifSingle"
      });
      return Prn(e, typeof n?.kind == "string" ? i.preferred ? D(974, null, n.kind) : D(975, null, n.kind) : i.preferred ? D(976, null) : D(977, null), {
        include: i.kind,
        includeSourceActions: !0,
        onlyIncludePreferredActions: i.preferred
      }, i.apply);
    }
  },
  dpE = class extends xu {
    constructor() {
      super({
        id: PFc,
        label: xt(990, "Refactor..."),
        precondition: ft.and(ui.writable, ui.hasCodeActionsProvider),
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyR,
          mac: {
            primary: dt.WinCtrl | dt.Shift | Xe.KeyR
          },
          weight: 100
        },
        contextMenuOpts: {
          group: "1_modification",
          order: 2,
          when: ft.and(ui.writable, pqi(dS.Refactor))
        },
        metadata: {
          description: "Refactor...",
          args: [{
            name: "args",
            schema: OFc
          }]
        }
      });
    }
    run(t, e, n) {
      const i = xqs.fromUser(n, {
        kind: dS.Refactor,
        apply: "never"
      });
      return Prn(e, typeof n?.kind == "string" ? i.preferred ? D(978, null, n.kind) : D(979, null, n.kind) : i.preferred ? D(980, null) : D(981, null), {
        include: dS.Refactor.contains(i.kind) ? i.kind : PC.None,
        onlyIncludePreferredActions: i.preferred
      }, i.apply, Bee.Refactor);
    }
  },
  hpE = class extends xu {
    constructor() {
      super({
        id: MFc,
        label: xt(991, "Source Action..."),
        precondition: ft.and(ui.writable, ui.hasCodeActionsProvider),
        contextMenuOpts: {
          group: "1_modification",
          order: 2.1,
          when: ft.and(ui.writable, pqi(dS.Source))
        },
        metadata: {
          description: "Source Action...",
          args: [{
            name: "args",
            schema: OFc
          }]
        }
      });
    }
    run(t, e, n) {
      const i = xqs.fromUser(n, {
        kind: dS.Source,
        apply: "never"
      });
      return Prn(e, typeof n?.kind == "string" ? i.preferred ? D(982, null, n.kind) : D(983, null, n.kind) : i.preferred ? D(984, null) : D(985, null), {
        include: dS.Source.contains(i.kind) ? i.kind : PC.None,
        includeSourceActions: !0,
        onlyIncludePreferredActions: i.preferred
      }, i.apply, Bee.SourceAction);
    }
  },
  ppE = class extends xu {
    constructor() {
      super({
        id: DFc,
        label: xt(992, "Organize Imports"),
        precondition: ft.and(ui.writable, pqi(dS.SourceOrganizeImports)),
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: dt.Shift | dt.Alt | Xe.KeyO,
          weight: 100
        },
        metadata: {
          description: xt(993, "Organize imports in the current file. Also called 'Optimize Imports' by some tools")
        }
      });
    }
    run(t, e) {
      return Prn(e, D(986, null), {
        include: dS.SourceOrganizeImports,
        includeSourceActions: !0
      }, "ifSingle", Bee.OrganizeImports);
    }
  },
  mpE = class extends xu {
    constructor() {
      super({
        id: NFc,
        label: xt(994, "Fix All"),
        precondition: ft.and(ui.writable, pqi(dS.SourceFixAll))
      });
    }
    run(t, e) {
      return Prn(e, D(987, null), {
        include: dS.SourceFixAll,
        includeSourceActions: !0
      }, "ifSingle", Bee.FixAll);
    }
  },
  fpE = class extends xu {
    constructor() {
      super({
        id: jub,
        label: xt(995, "Auto Fix..."),
        precondition: ft.and(ui.writable, pqi(dS.QuickFix)),
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: dt.Alt | dt.Shift | Xe.Period,
          mac: {
            primary: dt.CtrlCmd | dt.Alt | Xe.Period
          },
          weight: 100
        }
      });
    }
    run(t, e) {
      return Prn(e, D(988, null), {
        include: dS.QuickFix,
        onlyIncludePreferredActions: !0
      }, "ifSingle", Bee.AutoFix);
    }
  };
Lt(), Jf(), To(), nv(dfe.ID, dfe, 3), nv(O3e.ID, O3e, 4), Il(cpE), Il(dpE), Il(hpE), Il(ppE), Il(fpE), Il(mpE), Zc(new upE()), Ui.as(_p.Configuration).registerConfiguration({
  ...c8e,
  properties: {
    "editor.codeActionWidget.showHeaders": {
      type: "boolean",
      scope: 6,
      description: D(996, null),
      default: !0
    }
  }
}), Ui.as(_p.Configuration).registerConfiguration({
  ...c8e,
  properties: {
    "editor.codeActionWidget.includeNearbyQuickFixes": {
      type: "boolean",
      scope: 6,
      description: D(997, null),
      default: !0
    }
  }
}), Ui.as(_p.Configuration).registerConfiguration({
  ...c8e,
  properties: {
    "editor.codeActions.triggerOnFocusChange": {
      type: "boolean",
      scope: 6,
      markdownDescription: D(998, null, "`#editor.codeActionsOnSave#`", "`#files.autoSave#`", "`afterDelay`", "`always`"),
      default: !1
    }
  }
}), E(), Xn(), bi(), Ve(), obn(), Fd(), u2(), hf(), E(), fo(), bi(), Ve(), Eo(), Sn(), Ep(), ds(), Bf();
var FFc = class bpy extends at {
  constructor() {
    super(...arguments), this.lenses = [], this._lists = this._register(new ei());
  }
  dispose() {
    this !== bpy.Empty && super.dispose();
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  add(e, n) {
    Cke(e) && (this._lists.value ??= new Pt(), this._lists.value.add(e));
    for (const i of e.lenses) this.lenses.push({
      symbol: i,
      provider: n
    });
  }
};
FFc.Empty = nF(new FFc());
var Pqs = FFc;
async function Yub(t, e, n) {
  const i = t.ordered(e),
    r = new Map(),
    s = new Pqs(),
    o = i.map(async (a, l) => {
      r.set(a, l);
      try {
        const c = await Promise.resolve(a.provideCodeLenses(e, n));
        c && s.add(c, a);
      } catch (c) {
        aP(c);
      }
    });
  return await Promise.all(o), n.isCancellationRequested ? (s.dispose(), Pqs.Empty) : (s.lenses = s.lenses.sort((a, l) => a.symbol.range.startLineNumber < l.symbol.range.startLineNumber ? -1 : a.symbol.range.startLineNumber > l.symbol.range.startLineNumber ? 1 : r.get(a.provider) < r.get(l.provider) ? -1 : r.get(a.provider) > r.get(l.provider) ? 1 : a.symbol.range.startColumn < l.symbol.range.startColumn ? -1 : a.symbol.range.startColumn > l.symbol.range.startColumn ? 1 : 0), s);
}
us.registerCommand("_executeCodeLensProvider", function (t, ...e) {
  let [n, i] = e;
  Gv(st.isUri(n)), Gv(typeof i == "number" || !i);
  const {
      codeLensProvider: r
    } = t.get(Dd),
    s = t.get(ld).getModel(n);
  if (!s) throw _S();
  const o = [],
    a = new Pt();
  return sve(Yub(r, s, Qs.None), a).then(l => {
    const c = [];
    for (const u of l.lenses) i == null || u.symbol.command ? o.push(u.symbol) : i-- > 0 && u.provider.resolveCodeLens && c.push(Promise.resolve(u.provider.resolveCodeLens(s, u.symbol, Qs.None)).then(d => o.push(d || u.symbol)));
    return Promise.all(c);
  }).then(() => o).finally(() => {
    setTimeout(() => a.dispose(), 100);
  });
}), E(), qt(), hu(), Js(), Un(), kt(), er(), Ns(), qn();
var Xub = Qn("ICodeLensCache"),
  Qub = class {
    constructor(t, e) {
      this.lineCount = t, this.data = e;
    }
  },
  BFc = class {
    constructor(t) {
      this._fakeProvider = new class {
        provideCodeLenses() {
          throw new Error("not supported");
        }
      }(), this._cache = new Mv(20, .75);
      const e = "codelens/cache";
      _4(Ut, () => t.remove(e, 1));
      const n = "codelens/cache2",
        i = t.get(n, 1, "{}");
      this._deserialize(i);
      const r = sn.filter(t.onWillSaveState, s => s.reason === uve.SHUTDOWN);
      sn.once(r)(s => {
        t.store(n, this._serialize(), 1, 1);
      });
    }
    put(t, e) {
      const n = e.lenses.map(s => ({
          range: s.symbol.range,
          command: s.symbol.command && {
            id: "",
            title: s.symbol.command?.title
          }
        })),
        i = new Pqs();
      i.add({
        lenses: n
      }, this._fakeProvider);
      const r = new Qub(t.getLineCount(), i);
      this._cache.set(t.uri.toString(), r);
    }
    get(t) {
      const e = this._cache.get(t.uri.toString());
      return e && e.lineCount === t.getLineCount() ? e.data : void 0;
    }
    delete(t) {
      this._cache.delete(t.uri.toString());
    }
    _serialize() {
      const t = Object.create(null);
      for (const [e, n] of this._cache) {
        const i = new Set();
        for (const r of n.data.lenses) i.add(r.symbol.range.startLineNumber);
        t[e] = {
          lineCount: n.lineCount,
          lines: [...i.values()]
        };
      }
      return JSON.stringify(t);
    }
    _deserialize(t) {
      try {
        const e = JSON.parse(t);
        for (const n in e) {
          const i = e[n],
            r = [];
          for (const o of i.lines) r.push({
            range: new zt(o, 1, o, 11)
          });
          const s = new Pqs();
          s.add({
            lenses: r
          }, this._fakeProvider), this._cache.set(n, new Qub(i.lineCount, s));
        }
      } catch {}
    }
  };
BFc = Ae([F(0, yi)], BFc), Cn(Xub, BFc, 1), E(), qn(), AW(), Sz(), Js(), AC();
var gpE = class {
    constructor(t, e, n) {
      this.afterColumn = rI.MAX_SAFE_SMALL_INTEGER, this.afterLineNumber = t, this.heightInPx = e, this._onHeight = n, this.suppressMouseDown = !0, this.domNode = document.createElement("div");
    }
    onComputedHeight(t) {
      this._lastHeight === void 0 ? this._lastHeight = t : this._lastHeight !== t && (this._lastHeight = t, this._onHeight());
    }
    isVisible() {
      return this._lastHeight !== 0 && this.domNode.hasAttribute("monaco-visible-view-zone");
    }
  },
  Zub = class Kvu {
    constructor(e, n) {
      this.allowEditorOverflow = !1, this.suppressMouseDown = !0, this._commands = new Map(), this._isEmpty = !0, this._editor = e, this._id = `codelens.widget-${Kvu._idPool++}`, this.updatePosition(n), this._domNode = document.createElement("span"), this._domNode.className = "codelens-decoration";
    }
    withCommands(e, n) {
      this._commands.clear();
      const i = [];
      let r = !1;
      for (let s = 0; s < e.length; s++) {
        const o = e[s];
        if (o && (r = !0, o.command)) {
          const a = O6(o.command.title.trim());
          if (o.command.id) {
            const l = `c${Kvu._idPool++}`;
            i.push(wi("a", {
              id: l,
              title: o.command.tooltip,
              role: "button"
            }, ...a)), this._commands.set(l, o.command);
          } else i.push(wi("span", {
            title: o.command.tooltip
          }, ...a));
          s + 1 < e.length && i.push(wi("span", void 0, "\xA0|\xA0"));
        }
      }
      r ? (yE(this._domNode, ...i), this._isEmpty && n && this._domNode.classList.add("fadein"), this._isEmpty = !1) : yE(this._domNode, wi("span", void 0, "no commands"));
    }
    getCommand(e) {
      return e.parentElement === this._domNode ? this._commands.get(e.id) : void 0;
    }
    getId() {
      return this._id;
    }
    getDomNode() {
      return this._domNode;
    }
    updatePosition(e) {
      const n = this._editor.getModel().getLineFirstNonWhitespaceColumn(e);
      this._widgetPosition = {
        position: {
          lineNumber: e,
          column: n
        },
        preference: [1]
      };
    }
    getPosition() {
      return this._widgetPosition || null;
    }
  };
Zub._idPool = 0;
var vpE = Zub,
  UFc = class {
    constructor() {
      this._removeDecorations = [], this._addDecorations = [], this._addDecorationsCallbacks = [];
    }
    addDecoration(t, e) {
      this._addDecorations.push(t), this._addDecorationsCallbacks.push(e);
    }
    removeDecoration(t) {
      this._removeDecorations.push(t);
    }
    commit(t) {
      const e = t.deltaDecorations(this._removeDecorations, this._addDecorations);
      for (let n = 0, i = e.length; n < i; n++) this._addDecorationsCallbacks[n](e[n]);
    }
  },
  Jub = eg.register({
    collapseOnReplaceEdit: !0,
    description: "codelens"
  }),
  edb = class {
    constructor(t, e, n, i, r, s) {
      this._isDisposed = !1, this._editor = e, this._data = t, this._decorationIds = [];
      let o;
      const a = [];
      this._data.forEach((l, c) => {
        l.symbol.command && a.push(l.symbol), n.addDecoration({
          range: l.symbol.range,
          options: Jub
        }, u => this._decorationIds[c] = u), o ? o = zt.plusRange(o, l.symbol.range) : o = zt.lift(l.symbol.range);
      }), this._viewZone = new gpE(o.startLineNumber - 1, r, s), this._viewZoneId = i.addZone(this._viewZone), a.length > 0 && (this._createContentWidgetIfNecessary(), this._contentWidget.withCommands(a, !1));
    }
    _createContentWidgetIfNecessary() {
      this._contentWidget ? this._editor.layoutContentWidget(this._contentWidget) : (this._contentWidget = new vpE(this._editor, this._viewZone.afterLineNumber + 1), this._editor.addContentWidget(this._contentWidget));
    }
    dispose(t, e) {
      this._decorationIds.forEach(t.removeDecoration, t), this._decorationIds = [], e?.removeZone(this._viewZoneId), this._contentWidget && (this._editor.removeContentWidget(this._contentWidget), this._contentWidget = void 0), this._isDisposed = !0;
    }
    isDisposed() {
      return this._isDisposed;
    }
    isValid() {
      return this._decorationIds.some((t, e) => {
        const n = this._editor.getModel().getDecorationRange(t),
          i = this._data[e].symbol;
        return !!(n && zt.isEmpty(i.range) === n.isEmpty());
      });
    }
    updateCodeLensSymbols(t, e) {
      this._decorationIds.forEach(e.removeDecoration, e), this._decorationIds = [], this._data = t, this._data.forEach((n, i) => {
        e.addDecoration({
          range: n.symbol.range,
          options: Jub
        }, r => this._decorationIds[i] = r);
      });
    }
    updateHeight(t, e) {
      this._viewZone.heightInPx = t, e.layoutZone(this._viewZoneId), this._contentWidget && this._editor.layoutContentWidget(this._contentWidget);
    }
    computeIfNecessary(t) {
      if (!this._viewZone.isVisible()) return null;
      for (let e = 0; e < this._decorationIds.length; e++) {
        const n = t.getDecorationRange(this._decorationIds[e]);
        n && (this._data[e].symbol.range = n);
      }
      return this._data;
    }
    updateCommands(t) {
      this._createContentWidgetIfNecessary(), this._contentWidget.withCommands(t, !0);
      for (let e = 0; e < this._data.length; e++) {
        const n = t[e];
        if (n) {
          const {
            symbol: i
          } = this._data[e];
          i.command = n.command || i.command;
        }
      }
    }
    getCommand(t) {
      return this._contentWidget?.getCommand(t);
    }
    getLineNumber() {
      const t = this._editor.getModel().getDecorationRange(this._decorationIds[0]);
      return t ? t.startLineNumber : -1;
    }
    update(t) {
      if (this.isValid()) {
        const e = this._editor.getModel().getDecorationRange(this._decorationIds[0]);
        e && (this._viewZone.afterLineNumber = e.startLineNumber - 1, t.layoutZone(this._viewZoneId), this._contentWidget && (this._contentWidget.updatePosition(e.startLineNumber), this._editor.layoutContentWidget(this._contentWidget)));
      }
    }
    getItems() {
      return this._data;
    }
  };
Lt(), ds(), Gs(), Gu(), MHe(), Bf();
var Mrn = class {
  constructor(t, e, n, i, r, s) {
    this._editor = t, this._languageFeaturesService = e, this._commandService = i, this._notificationService = r, this._codeLensCache = s, this._disposables = new Pt(), this._localToDispose = new Pt(), this._lenses = [], this._oldCodeLensModels = new Pt(), this._provideCodeLensDebounce = n.for(e.codeLensProvider, "CodeLensProvide", {
      min: 250
    }), this._resolveCodeLensesDebounce = n.for(e.codeLensProvider, "CodeLensResolve", {
      min: 250,
      salt: "resolve"
    }), this._resolveCodeLensesScheduler = new Wu(() => this._resolveCodeLensesInViewport(), this._resolveCodeLensesDebounce.default()), this._disposables.add(this._editor.onDidChangeModel(() => this._onModelChange())), this._disposables.add(this._editor.onDidChangeModelLanguage(() => this._onModelChange())), this._disposables.add(this._editor.onDidChangeConfiguration(o => {
      (o.hasChanged(52) || o.hasChanged(19) || o.hasChanged(18)) && this._updateLensStyle(), o.hasChanged(17) && this._onModelChange();
    })), this._disposables.add(e.codeLensProvider.onDidChange(this._onModelChange, this)), this._onModelChange(), this._updateLensStyle();
  }
  dispose() {
    this._localDispose(), this._localToDispose.dispose(), this._disposables.dispose(), this._oldCodeLensModels.dispose(), this._currentCodeLensModel?.dispose();
  }
  _getLayoutInfo() {
    const t = Math.max(1.3, this._editor.getOption(68) / this._editor.getOption(54));
    let e = this._editor.getOption(19);
    return (!e || e < 5) && (e = this._editor.getOption(54) * .9 | 0), {
      fontSize: e,
      codeLensHeight: e * t | 0
    };
  }
  _updateLensStyle() {
    const {
        codeLensHeight: t,
        fontSize: e
      } = this._getLayoutInfo(),
      n = this._editor.getOption(18),
      i = this._editor.getOption(52),
      {
        style: r
      } = this._editor.getContainerDomNode();
    r.setProperty("--vscode-editorCodeLens-lineHeight", `${t}px`), r.setProperty("--vscode-editorCodeLens-fontSize", `${e}px`), r.setProperty("--vscode-editorCodeLens-fontFeatureSettings", i.fontFeatureSettings), n && (r.setProperty("--vscode-editorCodeLens-fontFamily", n), r.setProperty("--vscode-editorCodeLens-fontFamilyDefault", W3.fontFamily)), this._editor.changeViewZones(s => {
      for (const o of this._lenses) o.updateHeight(t, s);
    });
  }
  _localDispose() {
    this._getCodeLensModelPromise?.cancel(), this._getCodeLensModelPromise = void 0, this._resolveCodeLensesPromise?.cancel(), this._resolveCodeLensesPromise = void 0, this._localToDispose.clear(), this._oldCodeLensModels.clear(), this._currentCodeLensModel?.dispose();
  }
  _onModelChange() {
    this._localDispose();
    const t = this._editor.getModel();
    if (!t || !this._editor.getOption(17) || t.isTooLargeForTokenization()) return;
    const e = this._codeLensCache.get(t);
    if (e && this._renderCodeLensSymbols(e), !this._languageFeaturesService.codeLensProvider.has(t)) {
      e && $l(() => {
        const i = this._codeLensCache.get(t);
        e === i && (this._codeLensCache.delete(t), this._onModelChange());
      }, 30 * 1e3, this._localToDispose);
      return;
    }
    for (const i of this._languageFeaturesService.codeLensProvider.all(t)) if (typeof i.onDidChange == "function") {
      const r = i.onDidChange(() => n.schedule());
      this._localToDispose.add(r);
    }
    const n = new Wu(() => {
      const i = Date.now();
      this._getCodeLensModelPromise?.cancel(), this._getCodeLensModelPromise = XE(r => Yub(this._languageFeaturesService.codeLensProvider, t, r)), this._getCodeLensModelPromise.then(r => {
        this._currentCodeLensModel && this._oldCodeLensModels.add(this._currentCodeLensModel), this._currentCodeLensModel = r, this._codeLensCache.put(t, r);
        const s = this._provideCodeLensDebounce.update(t, Date.now() - i);
        n.delay = s, this._renderCodeLensSymbols(r), this._resolveCodeLensesInViewportSoon();
      }, Sr);
    }, this._provideCodeLensDebounce.get(t));
    this._localToDispose.add(n), this._localToDispose.add(On(() => this._resolveCodeLensesScheduler.cancel())), this._localToDispose.add(this._editor.onDidChangeModelContent(() => {
      this._editor.changeDecorations(i => {
        this._editor.changeViewZones(r => {
          const s = [];
          let o = -1;
          this._lenses.forEach(l => {
            !l.isValid() || o === l.getLineNumber() ? s.push(l) : (l.update(r), o = l.getLineNumber());
          });
          const a = new UFc();
          s.forEach(l => {
            l.dispose(a, r), this._lenses.splice(this._lenses.indexOf(l), 1);
          }), a.commit(i);
        });
      }), n.schedule(), this._resolveCodeLensesScheduler.cancel(), this._resolveCodeLensesPromise?.cancel(), this._resolveCodeLensesPromise = void 0;
    })), this._localToDispose.add(this._editor.onDidFocusEditorText(() => {
      n.schedule();
    })), this._localToDispose.add(this._editor.onDidBlurEditorText(() => {
      n.cancel();
    })), this._localToDispose.add(this._editor.onDidScrollChange(i => {
      i.scrollTopChanged && this._lenses.length > 0 && this._resolveCodeLensesInViewportSoon();
    })), this._localToDispose.add(this._editor.onDidLayoutChange(() => {
      this._resolveCodeLensesInViewportSoon();
    })), this._localToDispose.add(On(() => {
      if (this._editor.getModel()) {
        const i = Bnt.capture(this._editor);
        this._editor.changeDecorations(r => {
          this._editor.changeViewZones(s => {
            this._disposeAllLenses(r, s);
          });
        }), i.restore(this._editor);
      } else this._disposeAllLenses(void 0, void 0);
    })), this._localToDispose.add(this._editor.onMouseDown(i => {
      if (i.target.type !== 9) return;
      let r = i.target.element;
      if (r?.tagName === "SPAN" && (r = r.parentElement), r?.tagName === "A") for (const s of this._lenses) {
        const o = s.getCommand(r);
        if (o) {
          this._commandService.executeCommand(o.id, ...(o.arguments || [])).catch(a => this._notificationService.error(a));
          break;
        }
      }
    })), n.schedule();
  }
  _disposeAllLenses(t, e) {
    const n = new UFc();
    for (const i of this._lenses) i.dispose(n, e);
    t && n.commit(t), this._lenses.length = 0;
  }
  _renderCodeLensSymbols(t) {
    if (!this._editor.hasModel()) return;
    const e = this._editor.getModel().getLineCount(),
      n = [];
    let i;
    for (const o of t.lenses) {
      const a = o.symbol.range.startLineNumber;
      a < 1 || a > e || (i && i[i.length - 1].symbol.range.startLineNumber === a ? i.push(o) : (i = [o], n.push(i)));
    }
    if (!n.length && !this._lenses.length) return;
    const r = Bnt.capture(this._editor),
      s = this._getLayoutInfo();
    this._editor.changeDecorations(o => {
      this._editor.changeViewZones(a => {
        const l = new UFc();
        let c = 0,
          u = 0;
        for (; u < n.length && c < this._lenses.length;) {
          const d = n[u][0].symbol.range.startLineNumber,
            h = this._lenses[c].getLineNumber();
          h < d ? (this._lenses[c].dispose(l, a), this._lenses.splice(c, 1)) : h === d ? (this._lenses[c].updateCodeLensSymbols(n[u], l), u++, c++) : (this._lenses.splice(c, 0, new edb(n[u], this._editor, l, a, s.codeLensHeight, () => this._resolveCodeLensesInViewportSoon())), c++, u++);
        }
        for (; c < this._lenses.length;) this._lenses[c].dispose(l, a), this._lenses.splice(c, 1);
        for (; u < n.length;) this._lenses.push(new edb(n[u], this._editor, l, a, s.codeLensHeight, () => this._resolveCodeLensesInViewportSoon())), u++;
        l.commit(o);
      });
    }), r.restore(this._editor);
  }
  _resolveCodeLensesInViewportSoon() {
    this._editor.getModel() && this._resolveCodeLensesScheduler.schedule();
  }
  _resolveCodeLensesInViewport() {
    this._resolveCodeLensesPromise?.cancel(), this._resolveCodeLensesPromise = void 0;
    const t = this._editor.getModel();
    if (!t) return;
    const e = [],
      n = [];
    if (this._lenses.forEach(s => {
      const o = s.computeIfNecessary(t);
      o && (e.push(o), n.push(s));
    }), e.length === 0) return;
    const i = Date.now(),
      r = XE(s => {
        const o = e.map((a, l) => {
          const c = new Array(a.length),
            u = a.map((d, h) => !d.symbol.command && typeof d.provider.resolveCodeLens == "function" ? Promise.resolve(d.provider.resolveCodeLens(t, d.symbol, s)).then(p => {
              c[h] = p;
            }, aP) : (c[h] = d.symbol, Promise.resolve(void 0)));
          return Promise.all(u).then(() => {
            !s.isCancellationRequested && !n[l].isDisposed() && n[l].updateCommands(c);
          });
        });
        return Promise.all(o);
      });
    this._resolveCodeLensesPromise = r, this._resolveCodeLensesPromise.then(() => {
      const s = this._resolveCodeLensesDebounce.update(t, Date.now() - i);
      this._resolveCodeLensesScheduler.delay = s, this._currentCodeLensModel && this._codeLensCache.put(t, this._currentCodeLensModel), this._oldCodeLensModels.clear(), r === this._resolveCodeLensesPromise && (this._resolveCodeLensesPromise = void 0);
    }, s => {
      Sr(s), r === this._resolveCodeLensesPromise && (this._resolveCodeLensesPromise = void 0);
    });
  }
  async getModel() {
    return await this._getCodeLensModelPromise, await this._resolveCodeLensesPromise, this._currentCodeLensModel?.isDisposed ? void 0 : this._currentCodeLensModel;
  }
};
Mrn.ID = "css.editor.codeLens", Mrn = Ae([F(1, Dd), F(2, E0e), F(3, sr), F(4, $r), F(5, Xub)], Mrn), nv(Mrn.ID, Mrn, 1), Il(class extends xu {
  constructor() {
    super({
      id: "codelens.showLensesInCurrentLine",
      precondition: ui.hasCodeLensProvider,
      label: xt(1020, "Show CodeLens Commands for Current Line")
    });
  }
  async run(e, n) {
    if (!n.hasModel()) return;
    const i = e.get(Pl),
      r = e.get(sr),
      s = e.get($r),
      o = n.getSelection().positionLineNumber,
      a = n.getContribution(Mrn.ID);
    if (!a) return;
    const l = await a.getModel();
    if (!l) return;
    const c = [];
    for (const h of l.lenses) h.symbol.command && h.symbol.range.startLineNumber === o && c.push({
      label: h.symbol.command.title,
      command: h.symbol.command
    });
    if (c.length === 0) return;
    const u = await i.pick(c, {
      canPickMany: !1,
      placeHolder: D(1019, null)
    });
    if (!u) return;
    let d = u.command;
    if (l.isDisposed) {
      const p = (await a.getModel())?.lenses.find(f => f.symbol.range.startLineNumber === o && f.symbol.command?.title === d.title);
      if (!p || !p.symbol.command) return;
      d = p.symbol.command;
    }
    try {
      await r.executeCommand(d.id, ...(d.arguments || []));
    } catch (h) {
      s.error(h);
    }
  }
}), E(), fo(), bi(), Sn(), ss(), ds(), Fd(), E();
var tdb = [];
function mqi(t) {
  tdb.push(t);
}
function _pE() {
  return tdb.slice(0);
}
SRe(), _Pr(), iui(), vta(), E(), Ve(), Js(), SEn(), zQp();
var Mqs = class extends at {
  constructor(t) {
    super(), this._editor = t, this._register(t.onMouseDown(e => this.onMouseDown(e)));
  }
  dispose() {
    super.dispose();
  }
  onMouseDown(t) {
    const e = this._editor.getOption(154);
    if (e !== "click" && e !== "clickAndHover" || !qQp(t)) return;
    const n = this._editor.getContribution(Q6.ID);
    if (!n || n.isColorPickerVisible) return;
    const i = t.target.range;
    if (!i) return;
    const r = new zt(i.startLineNumber, i.startColumn + 1, i.endLineNumber, i.endColumn + 1);
    n.showContentHover(r, 1, 1, !1);
  }
};
Mqs.ID = "editor.contrib.colorContribution", Mqs.RECOMPUTE_TIME = 1e3, uph(), E(), Fd(), Oa(), Lt(), hf(), ss(), E(), Vi(), kt(), hf(), E(), sSt(), Ve(), kt(), jhh(), nu(), qt(), Bf(), vta(), PW(), E(), fo(), Ve(), jl(), _Pr(), iui(), cph(), sph(), Js(), qn();
var bpE = class ypy {
    constructor(e, n, i, r) {
      this.owner = e, this.range = n, this.model = i, this.provider = r;
    }
    static fromBaseColor(e, n) {
      return new ypy(e, n.range, n.model, n.provider);
    }
  },
  ypE = class extends at {
    constructor(t, e, n, i) {
      super();
      const r = t.getModel(),
        s = n.model;
      this.color = n.model.color, this.colorPicker = this._register(new Nta(e.fragment, s, t.getOption(149), i, "hover")), this._register(s.onColorFlushed(a => {
        this.color = a;
      })), this._register(s.onDidChangeColor(a => {
        lui(r, s, a, n.range, n);
      }));
      let o = !1;
      this._register(t.onDidChangeModelContent(a => {
        o ? o = !1 : (e.hide(), t.focus());
      })), lui(r, s, this.color, n.range, n);
    }
  },
  jFc = class {
    constructor(t, e) {
      this._editor = t, this._themeService = e, this.hoverOrdinal = 2;
    }
    async createColorHover(t, e, n) {
      if (!this._editor.hasModel() || !D6e.get(this._editor)) return null;
      const r = await ahh(n, this._editor.getModel(), Qs.None);
      let s = null,
        o = null;
      for (const d of r) {
        const h = d.colorInfo;
        zt.containsRange(h.range, t.range) && (s = h, o = d.provider);
      }
      const a = s ?? t,
        l = o ?? e,
        c = !!s;
      return {
        colorHover: bpE.fromBaseColor(this, await aph(this._editor.getModel(), a, l)),
        foundInEditor: c
      };
    }
    async updateEditorModel(t) {
      if (!this._editor.hasModel()) return;
      const e = t.model;
      let n = new zt(t.range.startLineNumber, t.range.startColumn, t.range.endLineNumber, t.range.endColumn);
      this._color && (await lui(this._editor.getModel(), e, this._color, n, t), n = lph(this._editor, n, e));
    }
    renderHoverParts(t, e) {
      if (!(e.length === 0 || !this._editor.hasModel())) return this._setMinimumDimensions(t), this._renderedParts = new ypE(this._editor, t, e[0], this._themeService), this._renderedParts;
    }
    _setMinimumDimensions(t) {
      const e = this._editor.getOption(68) + 8;
      t.setMinimumDimensions(new ed(302, e));
    }
    get _color() {
      return this._renderedParts?.color;
    }
  };
jFc = Ae([F(1, Ul)], jFc), qn(), f1();
var SpE = class {
    constructor(t, e) {
      this.value = t, this.foundInEditor = e;
    }
  },
  ndb = 8,
  kpE = 22,
  fqi = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      super(), this._editor = t, this._standaloneColorPickerVisible = e, this._standaloneColorPickerFocused = n, this._keybindingService = r, this._languageFeaturesService = s, this._editorWorkerService = o, this._hoverService = a, this.allowEditorOverflow = !0, this._position = void 0, this._body = document.createElement("div"), this._colorHover = null, this._selectionSetInEditor = !1, this._onResult = this._register(new Ze()), this.onResult = this._onResult.event, this._renderedHoverParts = this._register(new ei()), this._renderedStatusBar = this._register(new ei()), this._standaloneColorPickerVisible.set(!0), this._standaloneColorPickerParticipant = i.createInstance(jFc, this._editor), this._position = this._editor._getViewModel()?.getPrimaryCursorState().modelState.position;
      const l = this._editor.getSelection(),
        c = l ? {
          startLineNumber: l.startLineNumber,
          startColumn: l.startColumn,
          endLineNumber: l.endLineNumber,
          endColumn: l.endColumn
        } : {
          startLineNumber: 0,
          endLineNumber: 0,
          endColumn: 0,
          startColumn: 0
        },
        u = this._register(U3(this._body));
      this._register(u.onDidBlur(d => {
        this.hide();
      })), this._register(u.onDidFocus(d => {
        this.focus();
      })), this._register(this._editor.onDidChangeCursorPosition(() => {
        this._selectionSetInEditor ? this._selectionSetInEditor = !1 : this.hide();
      })), this._register(this._editor.onMouseMove(d => {
        const h = d.target.element?.classList;
        h && h.contains("colorpicker-color-decoration") && this.hide();
      })), this._register(this.onResult(d => {
        this._render(d.value, d.foundInEditor);
      })), this._start(c), this._body.style.zIndex = "50", this._editor.addContentWidget(this);
    }
    updateEditor() {
      this._colorHover && this._standaloneColorPickerParticipant.updateEditorModel(this._colorHover);
    }
    getId() {
      return fqi.ID;
    }
    getDomNode() {
      return this._body;
    }
    getPosition() {
      if (!this._position) return null;
      const t = this._editor.getOption(62).above;
      return {
        position: this._position,
        secondaryPosition: this._position,
        preference: t ? [1, 2] : [2, 1],
        positionAffinity: 2
      };
    }
    hide() {
      this.dispose(), this._standaloneColorPickerVisible.set(!1), this._standaloneColorPickerFocused.set(!1), this._editor.removeContentWidget(this), this._editor.focus();
    }
    focus() {
      this._standaloneColorPickerFocused.set(!0), this._body.focus();
    }
    async _start(t) {
      const e = await this._computeAsync(t);
      e && this._onResult.fire(new SpE(e.result, e.foundInEditor));
    }
    async _computeAsync(t) {
      if (!this._editor.hasModel()) return null;
      const e = {
          range: t,
          color: {
            red: 0,
            green: 0,
            blue: 0,
            alpha: 1
          }
        },
        n = await this._standaloneColorPickerParticipant.createColorHover(e, new $bn(this._editorWorkerService), this._languageFeaturesService.colorProvider);
      return n ? {
        result: n.colorHover,
        foundInEditor: n.foundInEditor
      } : null;
    }
    _render(t, e) {
      const n = document.createDocumentFragment();
      this._renderedStatusBar.value = this._register(new sui(this._keybindingService, this._hoverService));
      const i = {
        fragment: n,
        statusBar: this._renderedStatusBar.value,
        onContentsChanged: () => {},
        setMinimumDimensions: () => {},
        hide: () => this.hide(),
        focus: () => this.focus()
      };
      if (this._colorHover = t, this._renderedHoverParts.value = this._standaloneColorPickerParticipant.renderHoverParts(i, [t]), !this._renderedHoverParts.value) {
        this._renderedStatusBar.clear(), this._renderedHoverParts.clear();
        return;
      }
      const r = this._renderedHoverParts.value.colorPicker;
      this._body.classList.add("standalone-colorpicker-body"), this._body.style.maxHeight = Math.max(this._editor.getLayoutInfo().height / 4, 250) + "px", this._body.style.maxWidth = Math.max(this._editor.getLayoutInfo().width * .66, 500) + "px", this._body.tabIndex = 0, this._body.appendChild(n), r.layout();
      const s = r.body,
        o = s.saturationBox.domNode.clientWidth,
        a = s.domNode.clientWidth - o - kpE - ndb,
        l = r.body.enterButton;
      l?.onClicked(() => {
        this.updateEditor(), this.hide();
      });
      const c = r.header,
        u = c.pickedColorNode;
      u.style.width = o + ndb + "px";
      const d = c.originalColorNode;
      d.style.width = a + "px", r.header.closeButton?.onClicked(() => {
        this.hide();
      }), e && (l && (l.button.textContent = "Replace"), this._selectionSetInEditor = !0, this._editor.setSelection(t.range)), this._editor.layoutContentWidget(this);
    }
  };
fqi.ID = "editor.contrib.standaloneColorPickerWidget", fqi = Ae([F(3, _n), F(4, Nl), F(5, Dd), F(6, CD), F(7, iv)], fqi), Ve();
var vpt = class extends at {
  constructor(t, e, n) {
    super(), this._editor = t, this._instantiationService = n, this._standaloneColorPickerWidget = null, this._standaloneColorPickerVisible = ui.standaloneColorPickerVisible.bindTo(e), this._standaloneColorPickerFocused = ui.standaloneColorPickerFocused.bindTo(e);
  }
  showOrFocus() {
    this._editor.hasModel() && (this._standaloneColorPickerVisible.get() ? this._standaloneColorPickerFocused.get() || this._standaloneColorPickerWidget?.focus() : this._standaloneColorPickerWidget = this._instantiationService.createInstance(fqi, this._editor, this._standaloneColorPickerVisible, this._standaloneColorPickerFocused));
  }
  hide() {
    this._standaloneColorPickerFocused.set(!1), this._standaloneColorPickerVisible.set(!1), this._standaloneColorPickerWidget?.hide(), this._editor.focus();
  }
  insertColor() {
    this._standaloneColorPickerWidget?.updateEditor(), this.hide();
  }
  static get(t) {
    return t.getContribution(vpt.ID);
  }
};
vpt.ID = "editor.contrib.standaloneColorPickerController", vpt = Ae([F(1, Dr), F(2, _n)], vpt);