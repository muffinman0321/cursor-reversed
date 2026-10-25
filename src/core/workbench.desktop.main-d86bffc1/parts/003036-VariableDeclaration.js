var Nj = class extends uHe {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(Nj.ID, e, t, i, s, r, o, a, c), this.contextKeyService = n, this._codeEditorService = l, this._sessionDisposables = new We(), this._viewModel = Qo(this, void 0), this._grid = this._register(new on()), this.input1View = this._register(this.instantiationService.createInstance(Dxr, 1, this._viewModel)), this.baseView = Qo(this, void 0), this.baseViewOptions = Qo(this, void 0), this.input2View = this._register(this.instantiationService.createInstance(Dxr, 2, this._viewModel)), this.inputResultView = this._register(this.instantiationService.createInstance(wAa, this._viewModel)), this._layoutMode = this.instantiationService.createInstance(osn), this._layoutModeObs = Qo(this, this._layoutMode.value), this._ctxIsMergeEditor = EL.bindTo(this.contextKeyService), this._ctxUsesColumnLayout = iJt.bindTo(this.contextKeyService), this._ctxShowBase = Uvr.bindTo(this.contextKeyService), this._ctxShowBaseAtTop = NZo.bindTo(this.contextKeyService), this._ctxResultUri = v9b.bindTo(this.contextKeyService), this._ctxBaseUri = f9b.bindTo(this.contextKeyService), this._ctxShowNonConflictingChanges = x3p.bindTo(this.contextKeyService), this._inputModel = Qo(this, void 0), this.viewZoneComputer = new n0k(this.input1View.editor, this.input2View.editor, this.inputResultView.editor), this.scrollSynchronizer = this._register(new YCk(this._viewModel, this.input1View, this.input2View, this.baseView, this.inputResultView, this._layoutModeObs)), this._onDidChangeSizeConstraints = this._register(new be()), this.onDidChangeSizeConstraints = this._onDidChangeSizeConstraints.event, this.baseViewDisposables = this._register(new We()), this.showNonConflictingChangesStore = this.instantiationService.createInstance(AZo, "mergeEditor/showNonConflictingChanges"), this.showNonConflictingChanges = Qo(this, this.showNonConflictingChangesStore.get() ?? !1);
  }
  get viewModel() {
    return this._viewModel;
  }
  get inputModel() {
    return this._inputModel;
  }
  get model() {
    return this.inputModel.get()?.model;
  }
  dispose() {
    this._sessionDisposables.dispose(), this._ctxIsMergeEditor.reset(), this._ctxUsesColumnLayout.reset(), this._ctxShowNonConflictingChanges.reset(), super.dispose();
  }
  get minimumWidth() {
    return this._layoutMode.value.kind === "mixed" ? this.input1View.view.minimumWidth + this.input2View.view.minimumWidth : this.input1View.view.minimumWidth + this.input2View.view.minimumWidth + this.inputResultView.view.minimumWidth;
  }
  getTitle() {
    return this.input ? this.input.getName() : k(7840, null);
  }
  createEditorControl(e, t) {
    this.rootHtmlElement = e, e.classList.add("merge-editor"), this.applyLayout(this._layoutMode.value), this.applyOptions(t);
  }
  updateEditorControlOptions(e) {
    this.applyOptions(e);
  }
  applyOptions(e) {
    const t = xZo(e, {
        minimap: {
          enabled: !1
        },
        glyphMargin: !1,
        lineNumbersMinChars: 2
      }),
      n = xZo(t, {
        readOnly: !0,
        readOnlyMessage: void 0
      });
    this.input1View.updateOptions(n), this.input2View.updateOptions(n), this.baseViewOptions.set({
      ...this.input2View.editor.getRawOptions()
    }, void 0), this.inputResultView.updateOptions(t);
  }
  getMainControl() {
    return this.inputResultView.editor;
  }
  layout(e) {
    this._grid.value?.layout(e.width, e.height);
  }
  async setInput(e, t, n, i) {
    if (!(e instanceof Rne)) throw new ld("ONLY MergeEditorInput is supported");
    await super.setInput(e, t, n, i), this._sessionDisposables.clear(), Gh(u => {
      this._viewModel.set(void 0, u), this._inputModel.set(void 0, u);
    });
    const r = await e.resolve(),
      s = r.model,
      o = this.instantiationService.createInstance(bAa, s, this.input1View, this.input2View, this.inputResultView, this.baseView, this.showNonConflictingChanges);
    s.telemetry.reportMergeEditorOpened({
      combinableConflictCount: s.combinableConflictCount,
      conflictCount: s.conflictCount,
      baseTop: this._layoutModeObs.get().showBaseAtTop,
      baseVisible: this._layoutModeObs.get().showBase,
      isColumnView: this._layoutModeObs.get().kind === "columns"
    }), Gh(u => {
      this._viewModel.set(o, u), this._inputModel.set(r, u);
    }), this._sessionDisposables.add(o), this._ctxResultUri.set(r.resultUri.toString()), this._ctxBaseUri.set(s.base.uri.toString()), this._sessionDisposables.add(en(() => {
      this._ctxBaseUri.reset(), this._ctxResultUri.reset();
    })), this._sessionDisposables.add(aw((u, h) => {
      const p = this.baseView.read(u);
      this.inputResultView.editor.changeViewZones(g => {
        const f = this._layoutModeObs.read(u),
          v = f.kind === "columns",
          b = f.kind === "mixed" && !f.showBaseAtTop;
        this.input1View.editor.changeViewZones(y => {
          this.input2View.editor.changeViewZones(w => {
            p ? p.editor.changeViewZones(E => {
              h.add(this.setViewZones(u, o, this.input1View.editor, y, this.input2View.editor, w, p.editor, E, b, this.inputResultView.editor, g, v));
            }) : h.add(this.setViewZones(u, o, this.input1View.editor, y, this.input2View.editor, w, void 0, void 0, !1, this.inputResultView.editor, g, v));
          });
        });
      }), this.scrollSynchronizer.updateScrolling();
    }));
    const a = this.loadEditorViewState(e, n);
    a ? this._applyViewState(a) : this._sessionDisposables.add(x4g(s.onInitialized, () => {
      const u = s.modifiedBaseRanges.get().find(h => h.isConflicting);
      u && (this.input1View.editor.revealLineInCenter(u.input1Range.startLineNumber), Gh(h => {
        o.setActiveModifiedBaseRange(u, h);
      }));
    }));
    const c = u => {
      const h = Tnn(u, this._codeEditorService);
      aFe(s.input2.textModel, h, this._codeEditorService), aFe(s.input1.textModel, h, this._codeEditorService), aFe(s.resultTextModel, h, this._codeEditorService);
      const p = this.baseView.get()?.editor.getModel();
      p && aFe(p, h, this._codeEditorService);
    };
    this._sessionDisposables.add(this._codeEditorService.onDidChangeTransientModelProperty(u => {
      c(u);
    })), c(this.inputResultView.editor.getModel());
    const l = this;
    this._sessionDisposables.add(new class {
      constructor() {
        this._disposable = new We();
        for (const u of this.baseInput1Input2()) this._disposable.add(u.onDidChangeContent(() => this._checkBaseInput1Input2AllEmpty()));
      }
      dispose() {
        this._disposable.dispose();
      }
      *baseInput1Input2() {
        yield s.base, yield s.input1.textModel, yield s.input2.textModel;
      }
      _checkBaseInput1Input2AllEmpty() {
        for (const u of this.baseInput1Input2()) if (u.getValueLength() > 0) return;
        l.editorService.replaceEditors([{
          editor: e,
          replacement: {
            resource: e.result,
            options: {
              preserveFocus: !0
            }
          },
          forceReplaceDirty: !0
        }], l.group);
      }
    }());
  }
  setViewZones(e, t, n, i, r, s, o, a, c, l, u, h) {
    const p = [],
      g = [],
      f = [],
      v = [],
      b = this.viewZoneComputer.computeViewZones(e, t, {
        codeLensesVisible: !0,
        showNonConflictingChanges: this.showNonConflictingChanges.read(e),
        shouldAlignBase: c,
        shouldAlignResult: h
      }),
      y = new We();
    if (a) for (const w of b.baseViewZones) w.create(a, f, y);
    for (const w of b.resultViewZones) w.create(u, v, y);
    for (const w of b.input1ViewZones) w.create(i, p, y);
    for (const w of b.input2ViewZones) w.create(s, g, y);
    return y.add({
      dispose: () => {
        n.changeViewZones(w => {
          for (const E of p) w.removeZone(E);
        }), r.changeViewZones(w => {
          for (const E of g) w.removeZone(E);
        }), o?.changeViewZones(w => {
          for (const E of f) w.removeZone(E);
        }), l.changeViewZones(w => {
          for (const E of v) w.removeZone(E);
        });
      }
    }), y;
  }
  setOptions(e) {
    super.setOptions(e), e && lHe(e, this.inputResultView.editor, 0);
  }
  clearInput() {
    super.clearInput(), this._sessionDisposables.clear();
    for (const {
      editor: e
    } of [this.input1View, this.input2View, this.inputResultView]) e.setModel(null);
  }
  focus() {
    super.focus(), (this.getControl() ?? this.inputResultView.editor).focus();
  }
  hasFocus() {
    for (const {
      editor: e
    } of [this.input1View, this.input2View, this.inputResultView]) if (e.hasTextFocus()) return !0;
    return super.hasFocus();
  }
  setEditorVisible(e) {
    super.setEditorVisible(e);
    for (const {
      editor: t
    } of [this.input1View, this.input2View, this.inputResultView]) e ? t.onVisible() : t.onHide();
    this._ctxIsMergeEditor.set(e);
  }
  getControl() {
    return this.inputResultView.editor;
  }
  get scopedContextKeyService() {
    return this.getControl()?.invokeWithinContext(t => t.get(Tn));
  }
  toggleBase() {
    this.setLayout({
      ...this._layoutMode.value,
      showBase: !this._layoutMode.value.showBase
    });
  }
  toggleShowBaseTop() {
    const e = this._layoutMode.value.showBase && this._layoutMode.value.showBaseAtTop;
    this.setLayout({
      ...this._layoutMode.value,
      showBaseAtTop: !0,
      showBase: !e
    });
  }
  toggleShowBaseCenter() {
    const e = this._layoutMode.value.showBase && !this._layoutMode.value.showBaseAtTop;
    this.setLayout({
      ...this._layoutMode.value,
      showBaseAtTop: !1,
      showBase: !e
    });
  }
  setLayoutKind(e) {
    this.setLayout({
      ...this._layoutMode.value,
      kind: e
    });
  }
  setLayout(e) {
    const t = this._layoutMode.value;
    JSON.stringify(t) !== JSON.stringify(e) && (this.model?.telemetry.reportLayoutChange({
      baseTop: e.showBaseAtTop,
      baseVisible: e.showBase,
      isColumnView: e.kind === "columns"
    }), this.applyLayout(e));
  }
  applyLayout(e) {
    Gh(t => {
      if (e.showBase && !this.baseView.get()) {
        this.baseViewDisposables.clear();
        const n = this.baseViewDisposables.add(this.instantiationService.createInstance(_Aa, this.viewModel));
        this.baseViewDisposables.add(Kc(i => {
          const r = this.baseViewOptions.read(i);
          r && n.updateOptions(r);
        })), this.baseView.set(n, t);
      } else !e.showBase && this.baseView.get() && (this.baseView.set(void 0, t), this.baseViewDisposables.clear());
      e.kind === "mixed" ? this.setGrid([e.showBaseAtTop && e.showBase ? {
        size: 38,
        data: this.baseView.get().view
      } : void 0, {
        size: 38,
        groups: [{
          data: this.input1View.view
        }, !e.showBaseAtTop && e.showBase ? {
          data: this.baseView.get().view
        } : void 0, {
          data: this.input2View.view
        }].filter(Pl)
      }, {
        size: 62,
        data: this.inputResultView.view
      }].filter(Pl)) : e.kind === "columns" && this.setGrid([e.showBase ? {
        size: 40,
        data: this.baseView.get().view
      } : void 0, {
        size: 60,
        groups: [{
          data: this.input1View.view
        }, {
          data: this.inputResultView.view
        }, {
          data: this.input2View.view
        }]
      }].filter(Pl)), this._layoutMode.value = e, this._ctxUsesColumnLayout.set(e.kind), this._ctxShowBase.set(e.showBase), this._ctxShowBaseAtTop.set(e.showBaseAtTop), this._onDidChangeSizeConstraints.fire(), this._layoutModeObs.set(e, t);
    });
  }
  setGrid(e) {
    let t = -1,
      n = -1;
    this._grid.value && (t = this._grid.value.width, n = this._grid.value.height), this._grid.value = Vna.from({
      orientation: Ap.VERTICAL,
      size: 100,
      groups: e
    }, {
      styles: {
        separatorBorder: this.theme.getColor(bya) ?? Ri.transparent
      },
      proportionalLayout: !0
    }), Cp(this.rootHtmlElement, this._grid.value.element), t !== -1 && this._grid.value.layout(t, n);
  }
  _applyViewState(e) {
    e && (this.inputResultView.editor.restoreViewState(e), e.input1State && this.input1View.editor.restoreViewState(e.input1State), e.input2State && this.input2View.editor.restoreViewState(e.input2State), e.focusIndex >= 0 && [this.input1View.editor, this.input2View.editor, this.inputResultView.editor][e.focusIndex].focus());
  }
  computeEditorViewState(e) {
    if (!xc(this.inputModel.get()?.resultUri, e)) return;
    const t = this.inputResultView.editor.saveViewState();
    if (!t) return;
    const n = this.input1View.editor.saveViewState() ?? void 0,
      i = this.input2View.editor.saveViewState() ?? void 0,
      r = [this.input1View.editor, this.input2View.editor, this.inputResultView.editor].findIndex(s => s.hasWidgetFocus());
    return {
      ...t,
      input1State: n,
      input2State: i,
      focusIndex: r
    };
  }
  tracksEditorViewState(e) {
    return e instanceof Rne;
  }
  toggleShowNonConflictingChanges() {
    this.showNonConflictingChanges.set(!this.showNonConflictingChanges.get(), void 0), this.showNonConflictingChangesStore.set(this.showNonConflictingChanges.get()), this._ctxShowNonConflictingChanges.set(this.showNonConflictingChanges.get());
  }
};
Nj.ID = "mergeEditor", Nj = re([C(1, wt), C(2, Tn), C(3, _n), C(4, Gr), C(5, Fv), C(6, hn), C(7, ys), C(8, Mi), C(9, ic)], Nj);
var osn = class {
  constructor(e) {
    this._storageService = e, this._value = {
      kind: "mixed",
      showBase: !1,
      showBaseAtTop: !0
    };
    const t = e.get(osn._key, 0, "mixed");
    if (t === "mixed" || t === "columns") this._value = {
      kind: t,
      showBase: !1,
      showBaseAtTop: !0
    };else if (t) try {
      this._value = JSON.parse(t);
    } catch (n) {
      Vr(n);
    }
  }
  get value() {
    return this._value;
  }
  set value(e) {
    this._value !== e && (this._value = e, this._storageService.store(osn._key, JSON.stringify(this._value), 0, 0));
  }
};
osn._key = "mergeEditor/layout", osn = re([C(0, _n)], osn);
var CAa = class extends Ee {
  constructor(e, t) {
    super(), this._editorService = e, this._store.add(t.registerCodeEditorOpenHandler(this.openCodeEditorFromMergeEditor.bind(this)));
  }
  async openCodeEditorFromMergeEditor(e, t, n) {
    const i = this._editorService.activeEditorPane;
    if (!n && e.options && i instanceof Nj && i.getControl() && i.input instanceof Rne && xc(e.resource, i.input.result)) {
      const r = i.getControl();
      return lHe(e.options, r, 0), r;
    }
    return null;
  }
};
CAa = re([C(0, hn), C(1, ic)], CAa);
var lQn = class extends Ee {
  constructor(e, t) {
    super();
    const n = i => ({
      editor: t.createInstance(Rne, i.base.resource, {
        uri: i.input1.resource,
        title: i.input1.label ?? _o(i.input1.resource),
        description: i.input1.description ?? "",
        detail: i.input1.detail
      }, {
        uri: i.input2.resource,
        title: i.input2.label ?? _o(i.input2.resource),
        description: i.input2.description ?? "",
        detail: i.input2.detail
      }, i.result.resource)
    });
    this._register(e.registerEditor("*", {
      id: yS.id,
      label: yS.displayName,
      detail: yS.providerDisplayName,
      priority: _b.builtin
    }, {}, {
      createMergeEditorInput: n
    }));
  }
};
lQn.ID = "workbench.contrib.mergeEditorResolver", lQn = re([C(0, Vx), C(1, wt)], lQn), $i();
var Exe = class extends vt {
    constructor(e) {
      super(e);
    }
    run(e) {
      const {
        activeEditorPane: t
      } = e.get(hn);
      if (t instanceof Nj) {
        const n = t.viewModel.get();
        if (!n) return;
        this.runWithViewModel(n, e);
      }
    }
  },
  a0k = class extends vt {
    constructor(e) {
      super(e);
    }
    run(e, ...t) {
      const {
        activeEditorPane: n
      } = e.get(hn);
      if (n instanceof Nj) {
        const i = n.viewModel.get();
        return i ? this.runWithMergeEditor({
          viewModel: i,
          inputModel: n.inputModel.get(),
          input: n.input,
          editorIdentifier: {
            editor: n.input,
            groupId: n.group.id
          }
        }, e, ...t) : void 0;
      }
    }
  },
  c0k = class extends vt {
    constructor() {
      super({
        id: "_open.mergeEditor",
        title: De(7714, "Open Merge Editor")
      });
    }
    run(e, ...t) {
      const n = TAa.validate(t[0]),
        i = {
          base: {
            resource: n.base
          },
          input1: {
            resource: n.input1.uri,
            label: n.input1.title,
            description: n.input1.description,
            detail: n.input1.detail
          },
          input2: {
            resource: n.input2.uri,
            label: n.input2.title,
            description: n.input2.description,
            detail: n.input2.detail
          },
          result: {
            resource: n.output
          },
          options: {
            preserveFocus: !0
          }
        };
      e.get(hn).openEditor(i);
    }
  },
  TAa;
(e => {
  function t(s) {
    if (!s || typeof s != "object") throw new TypeError("invalid argument");
    const o = s,
      a = i(o.base),
      c = i(o.output),
      l = n(o.input1),
      u = n(o.input2);
    return {
      base: a,
      input1: l,
      input2: u,
      output: c
    };
  }
  e.validate = t;
  function n(s) {
    if (typeof s == "string") return new SWn(Ae.parse(s, !0), void 0, void 0, void 0);
    if (!s || typeof s != "object") throw new TypeError("invalid argument");
    if (r(s)) return new SWn(Ae.revive(s), void 0, void 0, void 0);
    const o = s,
      a = o.title,
      c = i(o.uri),
      l = o.detail,
      u = o.description;
    return new SWn(c, a, l, u);
  }
  function i(s) {
    if (typeof s == "string") return Ae.parse(s, !0);
    if (s && typeof s == "object") return Ae.revive(s);
    throw new TypeError("invalid argument");
  }
  function r(s) {
    if (!s || typeof s != "object") return !1;
    const o = s;
    return typeof o.scheme == "string" && typeof o.authority == "string" && typeof o.path == "string" && typeof o.query == "string" && typeof o.fragment == "string";
  }
})(TAa || (TAa = {}));
var l0k = class extends vt {
    constructor() {
      super({
        id: "merge.mixedLayout",
        title: De(7715, "Mixed Layout"),
        toggled: iJt.isEqualTo("mixed"),
        menu: [{
          id: Le.EditorTitle,
          when: EL,
          group: "1_merge",
          order: 9
        }],
        precondition: EL
      });
    }
    run(e) {
      const {
        activeEditorPane: t
      } = e.get(hn);
      t instanceof Nj && t.setLayoutKind("mixed");
    }
  },
  u0k = class extends vt {
    constructor() {
      super({
        id: "merge.columnLayout",
        title: De(7716, "Column Layout"),
        toggled: iJt.isEqualTo("columns"),
        menu: [{
          id: Le.EditorTitle,
          when: EL,
          group: "1_merge",
          order: 10
        }],
        precondition: EL
      });
    }
    run(e) {
      const {
        activeEditorPane: t
      } = e.get(hn);
      t instanceof Nj && t.setLayoutKind("columns");
    }
  },
  d0k = class extends vt {
    constructor() {
      super({
        id: "merge.showNonConflictingChanges",
        title: De(7717, "Show Non-Conflicting Changes"),
        toggled: x3p.isEqualTo(!0),
        menu: [{
          id: Le.EditorTitle,
          when: EL,
          group: "3_merge",
          order: 9
        }],
        precondition: EL
      });
    }
    run(e) {
      const {
        activeEditorPane: t
      } = e.get(hn);
      t instanceof Nj && t.toggleShowNonConflictingChanges();
    }
  },
  h0k = class extends vt {
    constructor() {
      super({
        id: "merge.showBase",
        title: De(7718, "Show Base"),
        toggled: Uvr.isEqualTo(!0),
        menu: [{
          id: Le.EditorTitle,
          when: he.and(EL, iJt.isEqualTo("columns")),
          group: "2_merge",
          order: 9
        }]
      });
    }
    run(e) {
      const {
        activeEditorPane: t
      } = e.get(hn);
      t instanceof Nj && t.toggleBase();
    }
  },
  p0k = class extends vt {
    constructor() {
      super({
        id: "merge.showBaseTop",
        title: De(7719, "Show Base Top"),
        toggled: he.and(Uvr, NZo),
        menu: [{
          id: Le.EditorTitle,
          when: he.and(EL, iJt.isEqualTo("mixed")),
          group: "2_merge",
          order: 10
        }]
      });
    }
    run(e) {
      const {
        activeEditorPane: t
      } = e.get(hn);
      t instanceof Nj && t.toggleShowBaseTop();
    }
  },
  m0k = class extends vt {
    constructor() {
      super({
        id: "merge.showBaseCenter",
        title: De(7720, "Show Base Center"),
        toggled: he.and(Uvr, NZo.negate()),
        menu: [{
          id: Le.EditorTitle,
          when: he.and(EL, iJt.isEqualTo("mixed")),
          group: "2_merge",
          order: 11
        }]
      });
    }
    run(e) {
      const {
        activeEditorPane: t
      } = e.get(hn);
      t instanceof Nj && t.toggleShowBaseCenter();
    }
  },
  Gme = De(7721, "Merge Editor"),
  g0k = class extends Exe {
    constructor() {
      super({
        id: "merge.openResult",
        icon: Oe.goToFile,
        title: De(7722, "Open File"),
        category: Gme,
        menu: [{
          id: Le.EditorTitle,
          when: EL,
          group: "navigation",
          order: 1
        }],
        precondition: EL
      });
    }
    runWithViewModel(e, t) {
      t.get(hn).openEditor({
        resource: e.model.resultTextModel.uri
      });
    }
  },
  f0k = class extends Exe {
    constructor() {
      super({
        id: "merge.goToNextUnhandledConflict",
        category: Gme,
        title: De(7723, "Go to Next Unhandled Conflict"),
        icon: Oe.arrowDown,
        menu: [{
          id: Le.EditorTitle,
          when: EL,
          group: "navigation",
          order: 3
        }],
        f1: !0,
        precondition: EL
      });
    }
    runWithViewModel(e) {
      e.model.telemetry.reportNavigationToNextConflict(), e.goToNextModifiedBaseRange(t => !e.model.isHandled(t).get());
    }
  },
  v0k = class extends Exe {
    constructor() {
      super({
        id: "merge.goToPreviousUnhandledConflict",
        category: Gme,
        title: De(7724, "Go to Previous Unhandled Conflict"),
        icon: Oe.arrowUp,
        menu: [{
          id: Le.EditorTitle,
          when: EL,
          group: "navigation",
          order: 2
        }],
        f1: !0,
        precondition: EL
      });
    }
    runWithViewModel(e) {
      e.model.telemetry.reportNavigationToPreviousConflict(), e.goToPreviousModifiedBaseRange(t => !e.model.isHandled(t).get());
    }
  },
  _0k = class extends Exe {
    constructor() {
      super({
        id: "merge.toggleActiveConflictInput1",
        category: Gme,
        title: De(7725, "Toggle Current Conflict from Left"),
        f1: !0,
        precondition: EL
      });
    }
    runWithViewModel(e) {
      e.toggleActiveConflict(1);
    }
  },
  b0k = class extends Exe {
    constructor() {
      super({
        id: "merge.toggleActiveConflictInput2",
        category: Gme,
        title: De(7726, "Toggle Current Conflict from Right"),
        f1: !0,
        precondition: EL
      });
    }
    runWithViewModel(e) {
      e.toggleActiveConflict(2);
    }
  },
  y0k = class extends Exe {
    constructor() {
      super({
        id: "mergeEditor.compareInput1WithBase",
        category: Gme,
        title: De(7727, "Compare Input 1 With Base"),
        shortTitle: k(7708, null),
        f1: !0,
        precondition: EL,
        menu: {
          id: Le.MergeInput1Toolbar,
          group: "primary"
        },
        icon: Oe.compareChanges
      });
    }
    runWithViewModel(e, t) {
      const n = t.get(hn);
      BOm(e, n, 1);
    }
  },
  S0k = class extends Exe {
    constructor() {
      super({
        id: "mergeEditor.compareInput2WithBase",
        category: Gme,
        title: De(7728, "Compare Input 2 With Base"),
        shortTitle: k(7709, null),
        f1: !0,
        precondition: EL,
        menu: {
          id: Le.MergeInput2Toolbar,
          group: "primary"
        },
        icon: Oe.compareChanges
      });
    }
    runWithViewModel(e, t) {
      const n = t.get(hn);
      BOm(e, n, 2);
    }
  };
async function BOm(e, t, n) {
  t.openEditor(t.activeEditor, {
    pinned: !0
  });
  const r = e.model.base,
    s = n === 1 ? e.inputCodeEditorView1.editor : e.inputCodeEditorView2.editor,
    o = s.getPosition().lineNumber;
  await t.openEditor({
    original: {
      resource: r.uri
    },
    modified: {
      resource: s.getModel().uri
    },
    options: {
      selection: {
        startLineNumber: o,
        startColumn: 1
      },
      revealIfOpened: !0,
      revealIfVisible: !0
    }
  });
}
var k0k = class extends Exe {
    constructor() {
      super({
        id: "merge.openBaseEditor",
        category: Gme,
        title: De(7729, "Open Base File"),
        f1: !0,
        precondition: EL
      });
    }
    runWithViewModel(e, t) {
      t.get(zs).open(e.model.base.uri);
    }
  },
  w0k = class extends Exe {
    constructor() {
      super({
        id: "merge.acceptAllInput1",
        category: Gme,
        title: De(7730, "Accept All Changes from Left"),
        f1: !0,
        precondition: EL,
        menu: {
          id: Le.MergeInput1Toolbar,
          group: "primary"
        },
        icon: Oe.checkAll
      });
    }
    runWithViewModel(e) {
      e.acceptAll(1);
    }
  },
  C0k = class extends Exe {
    constructor() {
      super({
        id: "merge.acceptAllInput2",
        category: Gme,
        title: De(7731, "Accept All Changes from Right"),
        f1: !0,
        precondition: EL,
        menu: {
          id: Le.MergeInput2Toolbar,
          group: "primary"
        },
        icon: Oe.checkAll
      });
    }
    runWithViewModel(e) {
      e.acceptAll(2);
    }
  },
  T0k = class extends Exe {
    constructor() {
      super({
        id: "mergeEditor.resetResultToBaseAndAutoMerge",
        category: Gme,
        title: De(7732, "Reset Result"),
        shortTitle: k(7710, null),
        f1: !0,
        precondition: EL,
        menu: {
          id: Le.MergeInputResultToolbar,
          group: "primary"
        },
        icon: Oe.discard
      });
    }
    runWithViewModel(e, t) {
      e.model.reset();
    }
  },
  E0k = class extends vt {
    constructor() {
      super({
        id: "mergeEditor.resetCloseWithConflictsChoice",
        category: Gme,
        title: De(7733, "Reset Choice for 'Close with Conflicts'"),
        f1: !0
      });
    }
    run(e) {
      e.get(_n).remove(OZo, 0);
    }
  },
  I0k = class extends a0k {
    constructor() {
      super({
        id: "mergeEditor.acceptMerge",
        category: Gme,
        title: De(7734, "Complete Merge"),
        f1: !1,
        precondition: EL
      });
    }
    async runWithMergeEditor({
      inputModel: e,
      editorIdentifier: t,
      viewModel: n
    }, i) {
      const r = i.get(Mc),
        s = i.get(hn);
      if (n.model.unhandledConflictsCount.get() > 0) {
        const {
          confirmed: o
        } = await r.confirm({
          message: k(7711, null, _o(e.resultUri)),
          detail: k(7712, null),
          primaryButton: k(7713, null)
        });
        if (!o) return {
          successful: !1
        };
      }
      return await e.accept(), await s.closeEditor(t), {
        successful: !0
      };
    }
  };
I(), Fo(), Si(), Qt(), El(), ut(), ni(), Lp(), jc(), Wi(), tr(), tc(), $i();
var EAa = De(7745, "Merge Editor (Dev)"),
  x0k = class extends vt {
    constructor() {
      super({
        id: "merge.dev.copyContentsJson",
        category: EAa,
        title: De(7746, "Copy Merge Editor State as JSON"),
        icon: Oe.layoutCentered,
        f1: !0,
        precondition: EL
      });
    }
    run(e) {
      const {
          activeEditorPane: t
        } = e.get(hn),
        n = e.get(Fu),
        i = e.get(pi);
      if (!(t instanceof Nj)) {
        i.info({
          name: k(7735, null),
          message: k(7736, null)
        });
        return;
      }
      const r = t.model;
      if (!r) return;
      const s = {
          languageId: r.resultTextModel.getLanguageId(),
          base: r.base.getValue(),
          input1: r.input1.textModel.getValue(),
          input2: r.input2.textModel.getValue(),
          result: r.resultTextModel.getValue(),
          initialResult: r.getInitialResultValue()
        },
        o = JSON.stringify(s, void 0, 4);
      n.writeText(o), i.info({
        name: k(7737, null),
        message: k(7738, null)
      });
    }
  },
  A0k = class extends vt {
    constructor() {
      super({
        id: "merge.dev.saveContentsToFolder",
        category: EAa,
        title: De(7747, "Save Merge Editor State to Folder"),
        icon: Oe.layoutCentered,
        f1: !0,
        precondition: EL
      });
    }
    async run(e) {
      const {
          activeEditorPane: t
        } = e.get(hn),
        n = e.get(pi),
        i = e.get(Uf),
        r = e.get(Mi),
        s = e.get(gc);
      if (!(t instanceof Nj)) {
        n.info({
          name: k(7739, null),
          message: k(7740, null)
        });
        return;
      }
      const o = t.model;
      if (!o) return;
      const a = await i.showOpenDialog({
        canSelectFiles: !1,
        canSelectFolders: !0,
        canSelectMany: !1,
        title: k(7741, null)
      });
      if (!a) return;
      const c = a[0],
        l = s.getExtensions(o.resultTextModel.getLanguageId())[0] || "";
      async function u(h, p) {
        await r.writeFile(Ae.joinPath(c, h + l), Ai.fromString(p), {});
      }
      await Promise.all([u("base", o.base.getValue()), u("input1", o.input1.textModel.getValue()), u("input2", o.input2.textModel.getValue()), u("result", o.resultTextModel.getValue()), u("initialResult", o.getInitialResultValue())]), n.info({
        name: k(7742, null),
        message: k(7743, null)
      });
    }
  },
  R0k = class extends vt {
    constructor() {
      super({
        id: "merge.dev.loadContentsFromFolder",
        category: EAa,
        title: De(7748, "Load Merge Editor State from Folder"),
        icon: Oe.layoutCentered,
        f1: !0
      });
    }
    async run(e, t) {
      const n = e.get(Uf),
        i = e.get(hn),
        r = e.get(Mi),
        s = e.get(Vs);
      t || (t = {});
      let o;
      if (t.folderUri) o = t.folderUri;else {
        const v = await n.showOpenDialog({
          canSelectFiles: !1,
          canSelectFolders: !0,
          canSelectMany: !1,
          title: k(7744, null)
        });
        if (!v) return;
        o = v[0];
      }
      const a = await r.resolve(o);
      function c(v) {
        return a.children.find(b => b.name.startsWith(v))?.resource;
      }
      const l = await M0k(s, t.resultState),
        u = c("base"),
        h = c("input1"),
        p = c("input2"),
        g = c(l ? "initialResult" : "result"),
        f = {
          base: {
            resource: u
          },
          input1: {
            resource: h,
            label: "Input 1",
            description: "Input 1",
            detail: "(from file)"
          },
          input2: {
            resource: p,
            label: "Input 2",
            description: "Input 2",
            detail: "(from file)"
          },
          result: {
            resource: g
          }
        };
      i.openEditor(f);
    }
  };
async function M0k(e, t) {
  return t ? t === "initial" : (await e.pick([{
    label: "result",
    result: !1
  }, {
    label: "initial result",
    result: !0
  }], {
    canPickMany: !1
  }))?.result;
}
I(), ii(), f2();
var D0k = class {
  canSerialize() {
    return !0;
  }
  serialize(e) {
    return JSON.stringify(this.toJSON(e));
  }
  toJSON(e) {
    return {
      base: e.base,
      input1: e.input1,
      input2: e.input2,
      result: e.result
    };
  }
  deserialize(e, t) {
    try {
      const n = CY(t);
      return e.createInstance(Rne, n.base, new SWn(n.input1.uri, n.input1.title, n.input1.detail, n.input1.description), new SWn(n.input2.uri, n.input2.title, n.input2.detail, n.input2.description), n.result);
    } catch (n) {
      Vr(n);
      return;
    }
  }
};
I(), kd(), ut(), dn();
var P0k = class {
  constructor() {
    this.name = "mergeEditor", this.type = "help", this.priority = 125, this.when = Bgt.create("isMergeEditor", !0);
  }
  getProvider(e) {
    const t = e.get(ic),
      n = t.getActiveCodeEditor() || t.getFocusedCodeEditor();
    if (!n) return;
    const i = [k(7752, null), k(7753, null, "<keybinding:merge.goToNextUnhandledConflict>", "<keybinding:merge.goToPreviousUnhandledConflict>"), k(7754, null, "<keybinding:merge.acceptAllInput1>", "<keybinding:merge.acceptAllInput2>")];
    return new qpe("mergeEditor", {
      type: "help"
    }, () => i.join(`
`), () => n.focus(), "accessibility.verbosity.mergeEditor");
  }
};
yn.as(Bh.EditorPane).registerEditorPane(ZS.create(Nj, Nj.ID, k(7749, null)), [new uc(Rne)]), yn.as(Bh.EditorFactory).registerEditorSerializer(Rne.ID, D0k), yn.as(gu.Configuration).registerConfiguration({
  properties: {
    "mergeEditor.diffAlgorithm": {
      type: "string",
      enum: ["legacy", "advanced"],
      default: "advanced",
      markdownEnumDescriptions: [k(7750, null), k(7751, null)]
    },
    "mergeEditor.showDeletionMarkers": {
      type: "boolean",
      default: !0,
      description: "Controls if deletions in base or one of the inputs should be indicated by a vertical bar."
    }
  }
}), Ye(g0k), Ye(l0k), Ye(u0k), Ye(c0k), Ye(k0k), Ye(d0k), Ye(h0k), Ye(p0k), Ye(m0k), Ye(f0k), Ye(v0k), Ye(_0k), Ye(b0k), Ye(y0k), Ye(S0k), Ye(w0k), Ye(C0k), Ye(T0k), Ye(I0k), Ye(E0k), Ye(x0k), Ye(A0k), Ye(R0k), yn.as(Mu.Workbench).registerWorkbenchContribution(CAa, 3), ls(lQn.ID, lQn, ds.BlockStartup), TB.register(new P0k()), I(), ut(), ni(), _h(), wm(), pr(), W0(), ms(), Nc(), I(), ii(), L_(), nt(), Vn(), us(), TH(), AEt(), Gc(), $i(), rr(), bp();
var jme = class extends T2e {
  constructor(e, t, n, i, r, s, o, a) {
    super(jme.ID, e, "multiDiffEditor", t, i, o, n, r, s), this.editorProgressService = a, this._multiDiffEditorWidget = void 0;
  }
  get viewModel() {
    return this._viewModel;
  }
  createEditor(e) {
    this._multiDiffEditorWidget = this._register(this.instantiationService.createInstance(KTr, e, this.instantiationService.createInstance(IAa))), this._register(this._multiDiffEditorWidget.onDidChangeActiveControl(() => {
      this._onDidChangeControl.fire();
    }));
  }
  async setInput(e, t, n, i) {
    if (await super.setInput(e, t, n, i), e.isDisposed() || i.isCancellationRequested) return;
    try {
      this._viewModel = await e.getViewModel();
    } catch (s) {
      if (Ia(s) || e.isDisposed()) return;
      throw s;
    }
    if (e.isDisposed() || i.isCancellationRequested) return;
    this._multiDiffEditorWidget.setViewModel(this._viewModel);
    const r = this.loadEditorViewState(e, n);
    r && this._multiDiffEditorWidget.setViewState(r), this._applyOptions(t);
  }
  setOptions(e) {
    this._applyOptions(e);
  }
  _applyOptions(e) {
    const t = e?.viewState;
    !t || !t.revealData || this._multiDiffEditorWidget?.reveal(t.revealData.resource, {
      range: t.revealData.range ? _t.lift(t.revealData.range) : void 0,
      highlight: !0
    });
  }
  async clearInput() {
    await super.clearInput(), this._multiDiffEditorWidget.setViewModel(void 0);
  }
  layout(e) {
    this._multiDiffEditorWidget.layout(e);
  }
  getControl() {
    return this._multiDiffEditorWidget.getActiveControl();
  }
  focus() {
    super.focus(), this._multiDiffEditorWidget?.getActiveControl()?.focus();
  }
  hasFocus() {
    return this._multiDiffEditorWidget?.getActiveControl()?.hasTextFocus() || super.hasFocus();
  }
  computeEditorViewState(e) {
    return this._multiDiffEditorWidget.getViewState();
  }
  tracksEditorViewState(e) {
    return e instanceof MH;
  }
  toEditorViewStateResource(e) {
    return e.resource;
  }
  tryGetCodeEditor(e) {
    return this._multiDiffEditorWidget.tryGetCodeEditor(e);
  }
  findDocumentDiffItem(e) {
    const t = this._multiDiffEditorWidget.findDocumentDiffItem(e);
    return t ? t.multiDiffEditorItem : void 0;
  }
  async showWhile(e) {
    return this.editorProgressService.showWhile(e);
  }
};
jme.ID = "multiDiffEditor", jme = re([C(1, wt), C(2, Gr), C(3, _n), C(4, hn), C(5, ys), C(6, Fv), C(7, _2)], jme);