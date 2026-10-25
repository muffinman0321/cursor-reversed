var DIt = class {
  constructor(e, t, n, i, r, s) {
    this._editor = e, this._languageFeaturesService = t, this._commandService = i, this._notificationService = r, this._codeLensCache = s, this._disposables = new We(), this._localToDispose = new We(), this._lenses = [], this._oldCodeLensModels = new We(), this._provideCodeLensDebounce = n.for(t.codeLensProvider, "CodeLensProvide", {
      min: 250
    }), this._resolveCodeLensesDebounce = n.for(t.codeLensProvider, "CodeLensResolve", {
      min: 250,
      salt: "resolve"
    }), this._resolveCodeLensesScheduler = new sc(() => this._resolveCodeLensesInViewport(), this._resolveCodeLensesDebounce.default()), this._disposables.add(this._editor.onDidChangeModel(() => this._onModelChange())), this._disposables.add(this._editor.onDidChangeModelLanguage(() => this._onModelChange())), this._disposables.add(this._editor.onDidChangeConfiguration(o => {
      (o.hasChanged(52) || o.hasChanged(19) || o.hasChanged(18)) && this._updateLensStyle(), o.hasChanged(17) && this._onModelChange();
    })), this._disposables.add(t.codeLensProvider.onDidChange(this._onModelChange, this)), this._onModelChange(), this._updateLensStyle();
  }
  dispose() {
    this._localDispose(), this._localToDispose.dispose(), this._disposables.dispose(), this._oldCodeLensModels.dispose(), this._currentCodeLensModel?.dispose();
  }
  _getLayoutInfo() {
    const e = Math.max(1.3, this._editor.getOption(68) / this._editor.getOption(54));
    let t = this._editor.getOption(19);
    return (!t || t < 5) && (t = this._editor.getOption(54) * .9 | 0), {
      fontSize: t,
      codeLensHeight: t * e | 0
    };
  }
  _updateLensStyle() {
    const {
        codeLensHeight: e,
        fontSize: t
      } = this._getLayoutInfo(),
      n = this._editor.getOption(18),
      i = this._editor.getOption(52),
      {
        style: r
      } = this._editor.getContainerDomNode();
    r.setProperty("--vscode-editorCodeLens-lineHeight", `${e}px`), r.setProperty("--vscode-editorCodeLens-fontSize", `${t}px`), r.setProperty("--vscode-editorCodeLens-fontFeatureSettings", i.fontFeatureSettings), n && (r.setProperty("--vscode-editorCodeLens-fontFamily", n), r.setProperty("--vscode-editorCodeLens-fontFamilyDefault", _A.fontFamily)), this._editor.changeViewZones(s => {
      for (const o of this._lenses) o.updateHeight(e, s);
    });
  }
  _localDispose() {
    this._getCodeLensModelPromise?.cancel(), this._getCodeLensModelPromise = void 0, this._resolveCodeLensesPromise?.cancel(), this._resolveCodeLensesPromise = void 0, this._localToDispose.clear(), this._oldCodeLensModels.clear(), this._currentCodeLensModel?.dispose();
  }
  _onModelChange() {
    this._localDispose();
    const e = this._editor.getModel();
    if (!e || !this._editor.getOption(17) || e.isTooLargeForTokenization()) return;
    const t = this._codeLensCache.get(e);
    if (t && this._renderCodeLensSymbols(t), !this._languageFeaturesService.codeLensProvider.has(e)) {
      t && nl(() => {
        const i = this._codeLensCache.get(e);
        t === i && (this._codeLensCache.delete(e), this._onModelChange());
      }, 30 * 1e3, this._localToDispose);
      return;
    }
    for (const i of this._languageFeaturesService.codeLensProvider.all(e)) if (typeof i.onDidChange == "function") {
      const r = i.onDidChange(() => n.schedule());
      this._localToDispose.add(r);
    }
    const n = new sc(() => {
      const i = Date.now();
      this._getCodeLensModelPromise?.cancel(), this._getCodeLensModelPromise = Vb(r => BMp(this._languageFeaturesService.codeLensProvider, e, r)), this._getCodeLensModelPromise.then(r => {
        this._currentCodeLensModel && this._oldCodeLensModels.add(this._currentCodeLensModel), this._currentCodeLensModel = r, this._codeLensCache.put(e, r);
        const s = this._provideCodeLensDebounce.update(e, Date.now() - i);
        n.delay = s, this._renderCodeLensSymbols(r), this._resolveCodeLensesInViewportSoon();
      }, Vr);
    }, this._provideCodeLensDebounce.get(e));
    this._localToDispose.add(n), this._localToDispose.add(en(() => this._resolveCodeLensesScheduler.cancel())), this._localToDispose.add(this._editor.onDidChangeModelContent(() => {
      this._editor.changeDecorations(i => {
        this._editor.changeViewZones(r => {
          const s = [];
          let o = -1;
          this._lenses.forEach(c => {
            !c.isValid() || o === c.getLineNumber() ? s.push(c) : (c.update(r), o = c.getLineNumber());
          });
          const a = new Cqo();
          s.forEach(c => {
            c.dispose(a, r), this._lenses.splice(this._lenses.indexOf(c), 1);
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
    })), this._localToDispose.add(en(() => {
      if (this._editor.getModel()) {
        const i = BMe.capture(this._editor);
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
  _disposeAllLenses(e, t) {
    const n = new Cqo();
    for (const i of this._lenses) i.dispose(n, t);
    e && n.commit(e), this._lenses.length = 0;
  }
  _renderCodeLensSymbols(e) {
    if (!this._editor.hasModel()) return;
    const t = this._editor.getModel().getLineCount(),
      n = [];
    let i;
    for (const o of e.lenses) {
      const a = o.symbol.range.startLineNumber;
      a < 1 || a > t || (i && i[i.length - 1].symbol.range.startLineNumber === a ? i.push(o) : (i = [o], n.push(i)));
    }
    if (!n.length && !this._lenses.length) return;
    const r = BMe.capture(this._editor),
      s = this._getLayoutInfo();
    this._editor.changeDecorations(o => {
      this._editor.changeViewZones(a => {
        const c = new Cqo();
        let l = 0,
          u = 0;
        for (; u < n.length && l < this._lenses.length;) {
          const h = n[u][0].symbol.range.startLineNumber,
            p = this._lenses[l].getLineNumber();
          p < h ? (this._lenses[l].dispose(c, a), this._lenses.splice(l, 1)) : p === h ? (this._lenses[l].updateCodeLensSymbols(n[u], c), u++, l++) : (this._lenses.splice(l, 0, new GMp(n[u], this._editor, c, a, s.codeLensHeight, () => this._resolveCodeLensesInViewportSoon())), l++, u++);
        }
        for (; l < this._lenses.length;) this._lenses[l].dispose(c, a), this._lenses.splice(l, 1);
        for (; u < n.length;) this._lenses.push(new GMp(n[u], this._editor, c, a, s.codeLensHeight, () => this._resolveCodeLensesInViewportSoon())), u++;
        c.commit(o);
      });
    }), r.restore(this._editor);
  }
  _resolveCodeLensesInViewportSoon() {
    this._editor.getModel() && this._resolveCodeLensesScheduler.schedule();
  }
  _resolveCodeLensesInViewport() {
    this._resolveCodeLensesPromise?.cancel(), this._resolveCodeLensesPromise = void 0;
    const e = this._editor.getModel();
    if (!e) return;
    const t = [],
      n = [];
    if (this._lenses.forEach(s => {
      const o = s.computeIfNecessary(e);
      o && (t.push(o), n.push(s));
    }), t.length === 0) return;
    const i = Date.now(),
      r = Vb(s => {
        const o = t.map((a, c) => {
          const l = new Array(a.length),
            u = a.map((h, p) => !h.symbol.command && typeof h.provider.resolveCodeLens == "function" ? Promise.resolve(h.provider.resolveCodeLens(e, h.symbol, s)).then(g => {
              l[p] = g;
            }, s1) : (l[p] = h.symbol, Promise.resolve(void 0)));
          return Promise.all(u).then(() => {
            !s.isCancellationRequested && !n[c].isDisposed() && n[c].updateCommands(l);
          });
        });
        return Promise.all(o);
      });
    this._resolveCodeLensesPromise = r, this._resolveCodeLensesPromise.then(() => {
      const s = this._resolveCodeLensesDebounce.update(e, Date.now() - i);
      this._resolveCodeLensesScheduler.delay = s, this._currentCodeLensModel && this._codeLensCache.put(e, this._currentCodeLensModel), this._oldCodeLensModels.clear(), r === this._resolveCodeLensesPromise && (this._resolveCodeLensesPromise = void 0);
    }, s => {
      Vr(s), r === this._resolveCodeLensesPromise && (this._resolveCodeLensesPromise = void 0);
    });
  }
  async getModel() {
    return await this._getCodeLensModelPromise, await this._resolveCodeLensesPromise, this._currentCodeLensModel?.isDisposed ? void 0 : this._currentCodeLensModel;
  }
};
DIt.ID = "css.editor.codeLens", DIt = re([C(1, sl), C(2, Cee), C(3, Wn), C(4, pi), C(5, UMp)], DIt), vp(DIt.ID, DIt, 1), vo(class extends Ka {
  constructor() {
    super({
      id: "codelens.showLensesInCurrentLine",
      precondition: mn.hasCodeLensProvider,
      label: De(1020, "Show CodeLens Commands for Current Line")
    });
  }
  async run(t, n) {
    if (!n.hasModel()) return;
    const i = t.get(Vs),
      r = t.get(Wn),
      s = t.get(pi),
      o = n.getSelection().positionLineNumber,
      a = n.getContribution(DIt.ID);
    if (!a) return;
    const c = await a.getModel();
    if (!c) return;
    const l = [];
    for (const p of c.lenses) p.symbol.command && p.symbol.range.startLineNumber === o && l.push({
      label: p.symbol.command.title,
      command: p.symbol.command
    });
    if (l.length === 0) return;
    const u = await i.pick(l, {
      canPickMany: !1,
      placeHolder: k(1019, null)
    });
    if (!u) return;
    let h = u.command;
    if (c.isDisposed) {
      const g = (await a.getModel())?.lenses.find(f => f.symbol.range.startLineNumber === o && f.symbol.command?.title === h.title);
      if (!g || !g.symbol.command) return;
      h = g.symbol.command;
    }
    try {
      await r.executeCommand(h.id, ...(h.arguments || []));
    } catch (p) {
      s.error(p);
    }
  }
}), I(), Lr(), ii(), Qt(), ni(), wi(), Cc(), I();
var jMp = [];
function aHn(e) {
  jMp.push(e);
}
function pTb() {
  return jMp.slice(0);
}
Eve(), P1i(), e9t(), whs(), I(), we(), rr(), nLe(), g5u();
var Igr = class extends Ee {
  constructor(e) {
    super(), this._editor = e, this._register(e.onMouseDown(t => this.onMouseDown(t)));
  }
  dispose() {
    super.dispose();
  }
  onMouseDown(e) {
    const t = this._editor.getOption(154);
    if (t !== "click" && t !== "clickAndHover" || !m5u(e)) return;
    const n = this._editor.getContribution(FI.ID);
    if (!n || n.isColorPickerVisible) return;
    const i = e.target.range;
    if (!i) return;
    const r = new _t(i.startLineNumber, i.startColumn + 1, i.endLineNumber, i.endColumn + 1);
    n.showContentHover(r, 1, 1, !1);
  }
};
Igr.ID = "editor.contrib.colorContribution", Igr.RECOMPUTE_TIME = 1e3, Lil(), I(), Cc(), Hr(), ut(), wd(), ni(), I(), dn(), nt(), wd(), I(), MXe(), we(), nt(), uil(), ao(), Ct(), Ih(), whs(), TD(), I(), Lr(), we(), us(), P1i(), e9t(), Pil(), Ail(), rr(), Jt();
var mTb = class GZm {
    constructor(t, n, i, r) {
      this.owner = t, this.range = n, this.model = i, this.provider = r;
    }
    static fromBaseColor(t, n) {
      return new GZm(t, n.range, n.model, n.provider);
    }
  },
  gTb = class extends Ee {
    constructor(e, t, n, i) {
      super();
      const r = e.getModel(),
        s = n.model;
      this.color = n.model.color, this.colorPicker = this._register(new $hs(t.fragment, s, e.getOption(149), i, "hover")), this._register(s.onColorFlushed(a => {
        this.color = a;
      })), this._register(s.onDidChangeColor(a => {
        ukn(r, s, a, n.range, n);
      }));
      let o = !1;
      this._register(e.onDidChangeModelContent(a => {
        o ? o = !1 : (t.hide(), e.focus());
      })), ukn(r, s, this.color, n.range, n);
    }
  },
  Tqo = class {
    constructor(e, t) {
      this._editor = e, this._themeService = t, this.hoverOrdinal = 2;
    }
    async createColorHover(e, t, n) {
      if (!this._editor.hasModel() || !Ive.get(this._editor)) return null;
      const r = await Mnl(n, this._editor.getModel(), ur.None);
      let s = null,
        o = null;
      for (const h of r) {
        const p = h.colorInfo;
        _t.containsRange(p.range, e.range) && (s = p, o = h.provider);
      }
      const a = s ?? e,
        c = o ?? t,
        l = !!s;
      return {
        colorHover: mTb.fromBaseColor(this, await Mil(this._editor.getModel(), a, c)),
        foundInEditor: l
      };
    }
    async updateEditorModel(e) {
      if (!this._editor.hasModel()) return;
      const t = e.model;
      let n = new _t(e.range.startLineNumber, e.range.startColumn, e.range.endLineNumber, e.range.endColumn);
      this._color && (await ukn(this._editor.getModel(), t, this._color, n, e), n = Dil(this._editor, n, t));
    }
    renderHoverParts(e, t) {
      if (!(t.length === 0 || !this._editor.hasModel())) return this._setMinimumDimensions(e), this._renderedParts = new gTb(this._editor, e, t[0], this._themeService), this._renderedParts;
    }
    _setMinimumDimensions(e) {
      const t = this._editor.getOption(68) + 8;
      e.setMinimumDimensions(new Pc(302, t));
    }
    get _color() {
      return this._renderedParts?.color;
    }
  };
Tqo = re([C(1, Gr)], Tqo), Jt(), yu();
var fTb = class {
    constructor(e, t) {
      this.value = e, this.foundInEditor = t;
    }
  },
  VMp = 8,
  vTb = 22,
  cHn = class extends Ee {
    constructor(e, t, n, i, r, s, o, a) {
      super(), this._editor = e, this._standaloneColorPickerVisible = t, this._standaloneColorPickerFocused = n, this._keybindingService = r, this._languageFeaturesService = s, this._editorWorkerService = o, this._hoverService = a, this.allowEditorOverflow = !0, this._position = void 0, this._body = document.createElement("div"), this._colorHover = null, this._selectionSetInEditor = !1, this._onResult = this._register(new be()), this.onResult = this._onResult.event, this._renderedHoverParts = this._register(new on()), this._renderedStatusBar = this._register(new on()), this._standaloneColorPickerVisible.set(!0), this._standaloneColorPickerParticipant = i.createInstance(Tqo, this._editor), this._position = this._editor._getViewModel()?.getPrimaryCursorState().modelState.position;
      const c = this._editor.getSelection(),
        l = c ? {
          startLineNumber: c.startLineNumber,
          startColumn: c.startColumn,
          endLineNumber: c.endLineNumber,
          endColumn: c.endColumn
        } : {
          startLineNumber: 0,
          endLineNumber: 0,
          endColumn: 0,
          startColumn: 0
        },
        u = this._register(uw(this._body));
      this._register(u.onDidBlur(h => {
        this.hide();
      })), this._register(u.onDidFocus(h => {
        this.focus();
      })), this._register(this._editor.onDidChangeCursorPosition(() => {
        this._selectionSetInEditor ? this._selectionSetInEditor = !1 : this.hide();
      })), this._register(this._editor.onMouseMove(h => {
        const p = h.target.element?.classList;
        p && p.contains("colorpicker-color-decoration") && this.hide();
      })), this._register(this.onResult(h => {
        this._render(h.value, h.foundInEditor);
      })), this._start(l), this._body.style.zIndex = "50", this._editor.addContentWidget(this);
    }
    updateEditor() {
      this._colorHover && this._standaloneColorPickerParticipant.updateEditorModel(this._colorHover);
    }
    getId() {
      return cHn.ID;
    }
    getDomNode() {
      return this._body;
    }
    getPosition() {
      if (!this._position) return null;
      const e = this._editor.getOption(62).above;
      return {
        position: this._position,
        secondaryPosition: this._position,
        preference: e ? [1, 2] : [2, 1],
        positionAffinity: 2
      };
    }
    hide() {
      this.dispose(), this._standaloneColorPickerVisible.set(!1), this._standaloneColorPickerFocused.set(!1), this._editor.removeContentWidget(this), this._editor.focus();
    }
    focus() {
      this._standaloneColorPickerFocused.set(!0), this._body.focus();
    }
    async _start(e) {
      const t = await this._computeAsync(e);
      t && this._onResult.fire(new fTb(t.result, t.foundInEditor));
    }
    async _computeAsync(e) {
      if (!this._editor.hasModel()) return null;
      const t = {
          range: e,
          color: {
            red: 0,
            green: 0,
            blue: 0,
            alpha: 1
          }
        },
        n = await this._standaloneColorPickerParticipant.createColorHover(t, new J5t(this._editorWorkerService), this._languageFeaturesService.colorProvider);
      return n ? {
        result: n.colorHover,
        foundInEditor: n.foundInEditor
      } : null;
    }
    _render(e, t) {
      const n = document.createDocumentFragment();
      this._renderedStatusBar.value = this._register(new akn(this._keybindingService, this._hoverService));
      const i = {
        fragment: n,
        statusBar: this._renderedStatusBar.value,
        onContentsChanged: () => {},
        setMinimumDimensions: () => {},
        hide: () => this.hide(),
        focus: () => this.focus()
      };
      if (this._colorHover = e, this._renderedHoverParts.value = this._standaloneColorPickerParticipant.renderHoverParts(i, [e]), !this._renderedHoverParts.value) {
        this._renderedStatusBar.clear(), this._renderedHoverParts.clear();
        return;
      }
      const r = this._renderedHoverParts.value.colorPicker;
      this._body.classList.add("standalone-colorpicker-body"), this._body.style.maxHeight = Math.max(this._editor.getLayoutInfo().height / 4, 250) + "px", this._body.style.maxWidth = Math.max(this._editor.getLayoutInfo().width * .66, 500) + "px", this._body.tabIndex = 0, this._body.appendChild(n), r.layout();
      const s = r.body,
        o = s.saturationBox.domNode.clientWidth,
        a = s.domNode.clientWidth - o - vTb - VMp,
        c = r.body.enterButton;
      c?.onClicked(() => {
        this.updateEditor(), this.hide();
      });
      const l = r.header,
        u = l.pickedColorNode;
      u.style.width = o + VMp + "px";
      const h = l.originalColorNode;
      h.style.width = a + "px", r.header.closeButton?.onClicked(() => {
        this.hide();
      }), t && (c && (c.button.textContent = "Replace"), this._selectionSetInEditor = !0, this._editor.setSelection(e.range)), this._editor.layoutContentWidget(this);
    }
  };
cHn.ID = "editor.contrib.standaloneColorPickerWidget", cHn = re([C(3, wt), C(4, Yr), C(5, sl), C(6, ZC), C(7, _a)], cHn), we();
var jHe = class extends Ee {
  constructor(e, t, n) {
    super(), this._editor = e, this._instantiationService = n, this._standaloneColorPickerWidget = null, this._standaloneColorPickerVisible = mn.standaloneColorPickerVisible.bindTo(t), this._standaloneColorPickerFocused = mn.standaloneColorPickerFocused.bindTo(t);
  }
  showOrFocus() {
    this._editor.hasModel() && (this._standaloneColorPickerVisible.get() ? this._standaloneColorPickerFocused.get() || this._standaloneColorPickerWidget?.focus() : this._standaloneColorPickerWidget = this._instantiationService.createInstance(cHn, this._editor, this._standaloneColorPickerVisible, this._standaloneColorPickerFocused));
  }
  hide() {
    this._standaloneColorPickerFocused.set(!1), this._standaloneColorPickerVisible.set(!1), this._standaloneColorPickerWidget?.hide(), this._editor.focus();
  }
  insertColor() {
    this._standaloneColorPickerWidget?.updateEditor(), this.hide();
  }
  static get(e) {
    return e.getContribution(jHe.ID);
  }
};
jHe.ID = "editor.contrib.standaloneColorPickerController", jHe = re([C(1, Tn), C(2, wt)], jHe);
var _Tb = class extends bx {
    constructor() {
      super({
        id: "editor.action.showOrFocusStandaloneColorPicker",
        title: {
          ...De(1025, "Show or Focus Standalone Color Picker"),
          mnemonicTitle: k(1024, null)
        },
        precondition: void 0,
        menu: [{
          id: Le.CommandPalette
        }],
        metadata: {
          description: De(1026, "Show or focus a standalone color picker which uses the default color provider. It displays hex/rgb/hsl colors.")
        }
      });
    }
    runEditorCommand(e, t) {
      jHe.get(t)?.showOrFocus();
    }
  },
  bTb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.hideColorPicker",
        label: De(1027, "Hide the Color Picker"),
        precondition: mn.standaloneColorPickerVisible.isEqualTo(!0),
        kbOpts: {
          primary: ve.Escape,
          weight: 100
        },
        metadata: {
          description: De(1028, "Hide the standalone color picker.")
        }
      });
    }
    run(e, t) {
      jHe.get(t)?.hide();
    }
  },
  yTb = class extends Ka {
    constructor() {
      super({
        id: "editor.action.insertColorWithStandaloneColorPicker",
        label: De(1029, "Insert Color with Standalone Color Picker"),
        precondition: mn.standaloneColorPickerFocused.isEqualTo(!0),
        kbOpts: {
          primary: ve.Enter,
          weight: 100
        },
        metadata: {
          description: De(1030, "Insert hex/rgb/hsl colors with the focused standalone color picker.")
        }
      });
    }
    run(e, t) {
      jHe.get(t)?.insertColor();
    }
  };
rr(), vo(bTb), vo(yTb), Ye(_Tb), vp(Igr.ID, Igr, 2), vp(jHe.ID, jHe, 1), vp(Ive.ID, Ive, 1), aHn(D1i), RXe.register(dkn), xi.registerCommand("_executeDocumentColorProvider", function (e, ...t) {
  const [n] = t;
  if (!(n instanceof Ae)) throw C_();
  const {
    model: i,
    colorProviderRegistry: r,
    defaultColorDecoratorsEnablement: s
  } = Pnl(e, n);
  return Chs(new Nnl(), r, i, ur.None, s);
}), xi.registerCommand("_executeColorPresentationProvider", function (e, ...t) {
  const [n, i] = t,
    {
      uri: r,
      range: s
    } = i;
  if (!(r instanceof Ae) || !Array.isArray(n) || n.length !== 4 || !_t.isIRange(s)) throw C_();
  const {
      model: o,
      colorProviderRegistry: a,
      defaultColorDecoratorsEnablement: c
    } = Pnl(e, r),
    [l, u, h, p] = n;
  return Chs(new Onl({
    range: s,
    color: {
      red: l,
      green: u,
      blue: h,
      alpha: p
    }
  }), a, o, ur.None, c);
}), I(), Hr(), Cc(), rr(), wd(), VT(), I(), jy(), hR(), ya(), rr(), vf();
var lHn = class jUa {
  constructor(t, n, i) {
    this.languageConfigurationService = i, this._selection = t, this._insertSpace = n, this._usedEndToken = null;
  }
  static _haystackHasNeedleAtOffset(t, n, i) {
    if (i < 0) return !1;
    const r = n.length,
      s = t.length;
    if (i + r > s) return !1;
    for (let o = 0; o < r; o++) {
      const a = t.charCodeAt(i + o),
        c = n.charCodeAt(o);
      if (a !== c && !(a >= Cn.A && a <= Cn.Z && a + 32 === c) && !(c >= Cn.A && c <= Cn.Z && c + 32 === a)) return !1;
    }
    return !0;
  }
  _createOperationsForBlockComment(t, n, i, r, s, o) {
    const a = t.startLineNumber,
      c = t.startColumn,
      l = t.endLineNumber,
      u = t.endColumn,
      h = s.getLineContent(a),
      p = s.getLineContent(l);
    let g = h.lastIndexOf(n, c - 1 + n.length),
      f = p.indexOf(i, u - 1 - i.length);
    if (g !== -1 && f !== -1) if (a === l) h.substring(g + n.length, f).indexOf(i) >= 0 && (g = -1, f = -1);else {
      const b = h.substring(g + n.length),
        y = p.substring(0, f);
      (b.indexOf(i) >= 0 || y.indexOf(i) >= 0) && (g = -1, f = -1);
    }
    let v;
    g !== -1 && f !== -1 ? (r && g + n.length < h.length && h.charCodeAt(g + n.length) === Cn.Space && (n = n + " "), r && f > 0 && p.charCodeAt(f - 1) === Cn.Space && (i = " " + i, f -= 1), v = jUa._createRemoveBlockCommentOperations(new _t(a, g + n.length + 1, l, f + 1), n, i)) : (v = jUa._createAddBlockCommentOperations(t, n, i, this._insertSpace), this._usedEndToken = v.length === 1 ? i : null);
    for (const b of v) o.addTrackedEditOperation(b.range, b.text);
  }
  static _createRemoveBlockCommentOperations(t, n, i) {
    const r = [];
    return _t.isEmpty(t) ? r.push(Iv.delete(new _t(t.startLineNumber, t.startColumn - n.length, t.endLineNumber, t.endColumn + i.length))) : (r.push(Iv.delete(new _t(t.startLineNumber, t.startColumn - n.length, t.startLineNumber, t.startColumn))), r.push(Iv.delete(new _t(t.endLineNumber, t.endColumn, t.endLineNumber, t.endColumn + i.length)))), r;
  }
  static _createAddBlockCommentOperations(t, n, i, r) {
    const s = [];
    return _t.isEmpty(t) ? s.push(Iv.replace(new _t(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn), n + "  " + i)) : (s.push(Iv.insert(new Yn(t.startLineNumber, t.startColumn), n + (r ? " " : ""))), s.push(Iv.insert(new Yn(t.endLineNumber, t.endColumn), (r ? " " : "") + i))), s;
  }
  getEditOperations(t, n) {
    const i = this._selection.startLineNumber,
      r = this._selection.startColumn;
    t.tokenization.tokenizeIfCheap(i);
    const s = t.getLanguageIdAtPosition(i, r),
      o = this.languageConfigurationService.getLanguageConfiguration(s).comments;
    !o || !o.blockCommentStartToken || !o.blockCommentEndToken || this._createOperationsForBlockComment(this._selection, o.blockCommentStartToken, o.blockCommentEndToken, this._insertSpace, t, n);
  }
  computeCursorState(t, n) {
    const i = n.getInverseEditOperations();
    if (i.length === 2) {
      const r = i[0],
        s = i[1];
      return new Ja(r.range.endLineNumber, r.range.endColumn, s.range.startLineNumber, s.range.startColumn);
    } else {
      const r = i[0].range,
        s = this._usedEndToken ? -this._usedEndToken.length - 1 : 0;
      return new Ja(r.endLineNumber, r.endColumn + s, r.endLineNumber, r.endColumn + s);
    }
  }
};
I(), jy(), Ls(), aN(), hR(), ya(), rr(), vf();
var qMp = class Vlt {
  constructor(t, n, i, r, s, o, a) {
    this.languageConfigurationService = t, this._selection = n, this._indentSize = i, this._type = r, this._insertSpace = s, this._selectionId = null, this._deltaColumn = 0, this._moveEndPositionDown = !1, this._ignoreEmptyLines = o, this._ignoreFirstLine = a || !1;
  }
  static _gatherPreflightCommentStrings(t, n, i, r) {
    t.tokenization.tokenizeIfCheap(n);
    const s = t.getLanguageIdAtPosition(n, 1),
      o = r.getLanguageConfiguration(s).comments,
      a = o ? o.lineCommentToken : null;
    if (!a) return null;
    const c = [];
    for (let l = 0, u = i - n + 1; l < u; l++) c[l] = {
      ignore: !1,
      commentStr: a,
      commentStrOffset: 0,
      commentStrLength: a.length
    };
    return c;
  }
  static _analyzeLines(t, n, i, r, s, o, a, c, l) {
    let u = !0;
    const p = c.getLanguageConfiguration(l).comments?.lineCommentNoIndent ?? !1;
    let g;
    t === 0 ? g = !0 : t === 1 ? g = !1 : g = !0;
    for (let f = 0, v = r.length; f < v; f++) {
      const b = r[f],
        y = s + f;
      if (y === s && a) {
        b.ignore = !0;
        continue;
      }
      const w = i.getLineContent(y),
        E = c$(w);
      if (E === -1) {
        b.ignore = o, b.commentStrOffset = p ? 0 : w.length;
        continue;
      }
      u = !1;
      const x = p ? 0 : E;
      if (b.ignore = !1, b.commentStrOffset = x, g && !lHn._haystackHasNeedleAtOffset(w, b.commentStr, x) && (t === 0 ? g = !1 : t === 1 || (b.ignore = !0)), g && n) {
        const A = E + b.commentStrLength;
        A < w.length && w.charCodeAt(A) === Cn.Space && (b.commentStrLength += 1);
      }
    }
    if (t === 0 && u) {
      g = !1;
      for (let f = 0, v = r.length; f < v; f++) r[f].ignore = !1;
    }
    return {
      supported: !0,
      shouldRemoveComments: g,
      lines: r
    };
  }
  static _gatherPreflightData(t, n, i, r, s, o, a, c) {
    const l = Vlt._gatherPreflightCommentStrings(i, r, s, c),
      u = i.getLanguageIdAtPosition(r, 1);
    return l === null ? {
      supported: !1
    } : Vlt._analyzeLines(t, n, i, l, r, o, a, c, u);
  }
  _executeLineComments(t, n, i, r) {
    let s;
    i.shouldRemoveComments ? s = Vlt._createRemoveLineCommentsOperations(i.lines, r.startLineNumber) : (Vlt._normalizeInsertionPoint(t, i.lines, r.startLineNumber, this._indentSize), s = this._createAddLineCommentsOperations(i.lines, r.startLineNumber));
    const o = new Yn(r.positionLineNumber, r.positionColumn);
    for (let a = 0, c = s.length; a < c; a++) n.addEditOperation(s[a].range, s[a].text), _t.isEmpty(s[a].range) && _t.getStartPosition(s[a].range).equals(o) && t.getLineContent(o.lineNumber).length + 1 === o.column && (this._deltaColumn = (s[a].text || "").length);
    this._selectionId = n.trackSelection(r);
  }
  _attemptRemoveBlockComment(t, n, i, r) {
    let s = n.startLineNumber,
      o = n.endLineNumber;
    const a = r.length + Math.max(t.getLineFirstNonWhitespaceColumn(n.startLineNumber), n.startColumn);
    let c = t.getLineContent(s).lastIndexOf(i, a - 1),
      l = t.getLineContent(o).indexOf(r, n.endColumn - 1 - i.length);
    return c !== -1 && l === -1 && (l = t.getLineContent(s).indexOf(r, c + i.length), o = s), c === -1 && l !== -1 && (c = t.getLineContent(o).lastIndexOf(i, l), s = o), n.isEmpty() && (c === -1 || l === -1) && (c = t.getLineContent(s).indexOf(i), c !== -1 && (l = t.getLineContent(s).indexOf(r, c + i.length))), c !== -1 && t.getLineContent(s).charCodeAt(c + i.length) === Cn.Space && (i += " "), l !== -1 && t.getLineContent(o).charCodeAt(l - 1) === Cn.Space && (r = " " + r, l -= 1), c !== -1 && l !== -1 ? lHn._createRemoveBlockCommentOperations(new _t(s, c + i.length + 1, o, l + 1), i, r) : null;
  }
  _executeBlockComment(t, n, i) {
    t.tokenization.tokenizeIfCheap(i.startLineNumber);
    const r = t.getLanguageIdAtPosition(i.startLineNumber, 1),
      s = this.languageConfigurationService.getLanguageConfiguration(r).comments;
    if (!s || !s.blockCommentStartToken || !s.blockCommentEndToken) return;
    const o = s.blockCommentStartToken,
      a = s.blockCommentEndToken;
    let c = this._attemptRemoveBlockComment(t, i, o, a);
    if (!c) {
      if (i.isEmpty()) {
        const l = t.getLineContent(i.startLineNumber);
        let u = c$(l);
        u === -1 && (u = l.length), c = lHn._createAddBlockCommentOperations(new _t(i.startLineNumber, u + 1, i.startLineNumber, l.length + 1), o, a, this._insertSpace);
      } else c = lHn._createAddBlockCommentOperations(new _t(i.startLineNumber, t.getLineFirstNonWhitespaceColumn(i.startLineNumber), i.endLineNumber, t.getLineMaxColumn(i.endLineNumber)), o, a, this._insertSpace);
      c.length === 1 && (this._deltaColumn = o.length + 1);
    }
    this._selectionId = n.trackSelection(i);
    for (const l of c) n.addEditOperation(l.range, l.text);
  }
  getEditOperations(t, n) {
    let i = this._selection;
    if (this._moveEndPositionDown = !1, i.startLineNumber === i.endLineNumber && this._ignoreFirstLine) {
      n.addEditOperation(new _t(i.startLineNumber, t.getLineMaxColumn(i.startLineNumber), i.startLineNumber + 1, 1), i.startLineNumber === t.getLineCount() ? "" : `
`), this._selectionId = n.trackSelection(i);
      return;
    }
    i.startLineNumber < i.endLineNumber && i.endColumn === 1 && (this._moveEndPositionDown = !0, i = i.setEndPosition(i.endLineNumber - 1, t.getLineMaxColumn(i.endLineNumber - 1)));
    const r = Vlt._gatherPreflightData(this._type, this._insertSpace, t, i.startLineNumber, i.endLineNumber, this._ignoreEmptyLines, this._ignoreFirstLine, this.languageConfigurationService);
    return r.supported ? this._executeLineComments(t, n, r, i) : this._executeBlockComment(t, n, i);
  }
  computeCursorState(t, n) {
    let i = n.getTrackedSelection(this._selectionId);
    return this._moveEndPositionDown && (i = i.setEndPosition(i.endLineNumber + 1, 1)), new Ja(i.selectionStartLineNumber, i.selectionStartColumn + this._deltaColumn, i.positionLineNumber, i.positionColumn + this._deltaColumn);
  }
  static _createRemoveLineCommentsOperations(t, n) {
    const i = [];
    for (let r = 0, s = t.length; r < s; r++) {
      const o = t[r];
      o.ignore || i.push(Iv.delete(new _t(n + r, o.commentStrOffset + 1, n + r, o.commentStrOffset + o.commentStrLength + 1)));
    }
    return i;
  }
  _createAddLineCommentsOperations(t, n) {
    const i = [],
      r = this._insertSpace ? " " : "";
    for (let s = 0, o = t.length; s < o; s++) {
      const a = t[s];
      a.ignore || i.push(Iv.insert(new Yn(n + s, a.commentStrOffset + 1), a.commentStr + r));
    }
    return i;
  }
  static nextVisibleColumn(t, n, i, r) {
    return i ? t + (n - t % n) : t + r;
  }
  static _normalizeInsertionPoint(t, n, i, r) {
    let s = Sy.MAX_SAFE_SMALL_INTEGER,
      o,
      a;
    for (let c = 0, l = n.length; c < l; c++) {
      if (n[c].ignore) continue;
      const u = t.getLineContent(i + c);
      let h = 0;
      for (let p = 0, g = n[c].commentStrOffset; h < s && p < g; p++) h = Vlt.nextVisibleColumn(h, r, u.charCodeAt(p) === Cn.Tab, 1);
      h < s && (s = h);
    }
    s = Math.floor(s / r) * r;
    for (let c = 0, l = n.length; c < l; c++) {
      if (n[c].ignore) continue;
      const u = t.getLineContent(i + c);
      let h = 0;
      for (o = 0, a = n[c].commentStrOffset; h < s && o < a; o++) h = Vlt.nextVisibleColumn(h, r, u.charCodeAt(o) === Cn.Tab, 1);
      h > s ? n[c].commentStrOffset = o - 1 : n[c].commentStrOffset = o;
    }
  }
};
ut(), ni();