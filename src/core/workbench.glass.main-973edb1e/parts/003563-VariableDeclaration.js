var Gee = class extends fct {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(Gee.ID, t, e, i, s, r, o, a, l), this.contextKeyService = n, this._codeEditorService = c, this._sessionDisposables = new Pt(), this._viewModel = Sc(this, void 0), this._grid = this._register(new ei()), this.input1View = this._register(this.instantiationService.createInstance(AQs, 1, this._viewModel)), this.baseView = Sc(this, void 0), this.baseViewOptions = Sc(this, void 0), this.input2View = this._register(this.instantiationService.createInstance(AQs, 2, this._viewModel)), this.inputResultView = this._register(this.instantiationService.createInstance(HXc, this._viewModel)), this._layoutMode = this.instantiationService.createInstance(Zjn), this._layoutModeObs = Sc(this, this._layoutMode.value), this._ctxIsMergeEditor = P5.bindTo(this.contextKeyService), this._ctxUsesColumnLayout = sUn.bindTo(this.contextKeyService), this._ctxShowBase = sVs.bindTo(this.contextKeyService), this._ctxShowBaseAtTop = m7c.bindTo(this.contextKeyService), this._ctxResultUri = g0E.bindTo(this.contextKeyService), this._ctxBaseUri = f0E.bindTo(this.contextKeyService), this._ctxShowNonConflictingChanges = Qfb.bindTo(this.contextKeyService), this._inputModel = Sc(this, void 0), this.viewZoneComputer = new HyI(this.input1View.editor, this.input2View.editor, this.inputResultView.editor), this.scrollSynchronizer = this._register(new LyI(this._viewModel, this.input1View, this.input2View, this.baseView, this.inputResultView, this._layoutModeObs)), this._onDidChangeSizeConstraints = this._register(new Ze()), this.onDidChangeSizeConstraints = this._onDidChangeSizeConstraints.event, this.baseViewDisposables = this._register(new Pt()), this.showNonConflictingChangesStore = this.instantiationService.createInstance(l7c, "mergeEditor/showNonConflictingChanges"), this.showNonConflictingChanges = Sc(this, this.showNonConflictingChangesStore.get() ?? !1);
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
    return this.input ? this.input.getName() : D(7840, null);
  }
  createEditorControl(t, e) {
    this.rootHtmlElement = t, t.classList.add("merge-editor"), this.applyLayout(this._layoutMode.value), this.applyOptions(e);
  }
  updateEditorControlOptions(t) {
    this.applyOptions(t);
  }
  applyOptions(t) {
    const e = a7c(t, {
        minimap: {
          enabled: !1
        },
        glyphMargin: !1,
        lineNumbersMinChars: 2
      }),
      n = a7c(e, {
        readOnly: !0,
        readOnlyMessage: void 0
      });
    this.input1View.updateOptions(n), this.input2View.updateOptions(n), this.baseViewOptions.set({
      ...this.input2View.editor.getRawOptions()
    }, void 0), this.inputResultView.updateOptions(e);
  }
  getMainControl() {
    return this.inputResultView.editor;
  }
  layout(t) {
    this._grid.value?.layout(t.width, t.height);
  }
  async setInput(t, e, n, i) {
    if (!(t instanceof gfe)) throw new Ph("ONLY MergeEditorInput is supported");
    await super.setInput(t, e, n, i), this._sessionDisposables.clear(), vf(u => {
      this._viewModel.set(void 0, u), this._inputModel.set(void 0, u);
    });
    const r = await t.resolve(),
      s = r.model,
      o = this.instantiationService.createInstance(BXc, s, this.input1View, this.input2View, this.inputResultView, this.baseView, this.showNonConflictingChanges);
    s.telemetry.reportMergeEditorOpened({
      combinableConflictCount: s.combinableConflictCount,
      conflictCount: s.conflictCount,
      baseTop: this._layoutModeObs.get().showBaseAtTop,
      baseVisible: this._layoutModeObs.get().showBase,
      isColumnView: this._layoutModeObs.get().kind === "columns"
    }), vf(u => {
      this._viewModel.set(o, u), this._inputModel.set(r, u);
    }), this._sessionDisposables.add(o), this._ctxResultUri.set(r.resultUri.toString()), this._ctxBaseUri.set(s.base.uri.toString()), this._sessionDisposables.add(On(() => {
      this._ctxBaseUri.reset(), this._ctxResultUri.reset();
    })), this._sessionDisposables.add(BI((u, d) => {
      const h = this.baseView.read(u);
      this.inputResultView.editor.changeViewZones(p => {
        const f = this._layoutModeObs.read(u),
          g = f.kind === "columns",
          _ = f.kind === "mixed" && !f.showBaseAtTop;
        this.input1View.editor.changeViewZones(b => {
          this.input2View.editor.changeViewZones(y => {
            h ? h.editor.changeViewZones(S => {
              d.add(this.setViewZones(u, o, this.input1View.editor, b, this.input2View.editor, y, h.editor, S, _, this.inputResultView.editor, p, g));
            }) : d.add(this.setViewZones(u, o, this.input1View.editor, b, this.input2View.editor, y, void 0, void 0, !1, this.inputResultView.editor, p, g));
          });
        });
      }), this.scrollSynchronizer.updateScrolling();
    }));
    const a = this.loadEditorViewState(t, n);
    a ? this._applyViewState(a) : this._sessionDisposables.add(rXy(s.onInitialized, () => {
      const u = s.modifiedBaseRanges.get().find(d => d.isConflicting);
      u && (this.input1View.editor.revealLineInCenter(u.input1Range.startLineNumber), vf(d => {
        o.setActiveModifiedBaseRange(u, d);
      }));
    }));
    const l = u => {
      const d = dYi(u, this._codeEditorService);
      rmt(s.input2.textModel, d, this._codeEditorService), rmt(s.input1.textModel, d, this._codeEditorService), rmt(s.resultTextModel, d, this._codeEditorService);
      const h = this.baseView.get()?.editor.getModel();
      h && rmt(h, d, this._codeEditorService);
    };
    this._sessionDisposables.add(this._codeEditorService.onDidChangeTransientModelProperty(u => {
      l(u);
    })), l(this.inputResultView.editor.getModel());
    const c = this;
    this._sessionDisposables.add(new class {
      constructor() {
        this._disposable = new Pt();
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
        c.editorService.replaceEditors([{
          editor: t,
          replacement: {
            resource: t.result,
            options: {
              preserveFocus: !0
            }
          },
          forceReplaceDirty: !0
        }], c.group);
      }
    }());
  }
  setViewZones(t, e, n, i, r, s, o, a, l, c, u, d) {
    const h = [],
      p = [],
      f = [],
      g = [],
      _ = this.viewZoneComputer.computeViewZones(t, e, {
        codeLensesVisible: !0,
        showNonConflictingChanges: this.showNonConflictingChanges.read(t),
        shouldAlignBase: l,
        shouldAlignResult: d
      }),
      b = new Pt();
    if (a) for (const y of _.baseViewZones) y.create(a, f, b);
    for (const y of _.resultViewZones) y.create(u, g, b);
    for (const y of _.input1ViewZones) y.create(i, h, b);
    for (const y of _.input2ViewZones) y.create(s, p, b);
    return b.add({
      dispose: () => {
        n.changeViewZones(y => {
          for (const S of h) y.removeZone(S);
        }), r.changeViewZones(y => {
          for (const S of p) y.removeZone(S);
        }), o?.changeViewZones(y => {
          for (const S of f) y.removeZone(S);
        }), c.changeViewZones(y => {
          for (const S of g) y.removeZone(S);
        });
      }
    }), b;
  }
  setOptions(t) {
    super.setOptions(t), t && PVe(t, this.inputResultView.editor, 0);
  }
  clearInput() {
    super.clearInput(), this._sessionDisposables.clear();
    for (const {
      editor: t
    } of [this.input1View, this.input2View, this.inputResultView]) t.setModel(null);
  }
  focus() {
    super.focus(), (this.getControl() ?? this.inputResultView.editor).focus();
  }
  hasFocus() {
    for (const {
      editor: t
    } of [this.input1View, this.input2View, this.inputResultView]) if (t.hasTextFocus()) return !0;
    return super.hasFocus();
  }
  setEditorVisible(t) {
    super.setEditorVisible(t);
    for (const {
      editor: e
    } of [this.input1View, this.input2View, this.inputResultView]) t ? e.onVisible() : e.onHide();
    this._ctxIsMergeEditor.set(t);
  }
  getControl() {
    return this.inputResultView.editor;
  }
  get scopedContextKeyService() {
    return this.getControl()?.invokeWithinContext(e => e.get(Dr));
  }
  toggleBase() {
    this.setLayout({
      ...this._layoutMode.value,
      showBase: !this._layoutMode.value.showBase
    });
  }
  toggleShowBaseTop() {
    const t = this._layoutMode.value.showBase && this._layoutMode.value.showBaseAtTop;
    this.setLayout({
      ...this._layoutMode.value,
      showBaseAtTop: !0,
      showBase: !t
    });
  }
  toggleShowBaseCenter() {
    const t = this._layoutMode.value.showBase && !this._layoutMode.value.showBaseAtTop;
    this.setLayout({
      ...this._layoutMode.value,
      showBaseAtTop: !1,
      showBase: !t
    });
  }
  setLayoutKind(t) {
    this.setLayout({
      ...this._layoutMode.value,
      kind: t
    });
  }
  setLayout(t) {
    const e = this._layoutMode.value;
    JSON.stringify(e) !== JSON.stringify(t) && (this.model?.telemetry.reportLayoutChange({
      baseTop: t.showBaseAtTop,
      baseVisible: t.showBase,
      isColumnView: t.kind === "columns"
    }), this.applyLayout(t));
  }
  applyLayout(t) {
    vf(e => {
      if (t.showBase && !this.baseView.get()) {
        this.baseViewDisposables.clear();
        const n = this.baseViewDisposables.add(this.instantiationService.createInstance(FXc, this.viewModel));
        this.baseViewDisposables.add(eh(i => {
          const r = this.baseViewOptions.read(i);
          r && n.updateOptions(r);
        })), this.baseView.set(n, e);
      } else !t.showBase && this.baseView.get() && (this.baseView.set(void 0, e), this.baseViewDisposables.clear());
      t.kind === "mixed" ? this.setGrid([t.showBaseAtTop && t.showBase ? {
        size: 38,
        data: this.baseView.get().view
      } : void 0, {
        size: 38,
        groups: [{
          data: this.input1View.view
        }, !t.showBaseAtTop && t.showBase ? {
          data: this.baseView.get().view
        } : void 0, {
          data: this.input2View.view
        }].filter(Ym)
      }, {
        size: 62,
        data: this.inputResultView.view
      }].filter(Ym)) : t.kind === "columns" && this.setGrid([t.showBase ? {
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
      }].filter(Ym)), this._layoutMode.value = t, this._ctxUsesColumnLayout.set(t.kind), this._ctxShowBase.set(t.showBase), this._ctxShowBaseAtTop.set(t.showBaseAtTop), this._onDidChangeSizeConstraints.fire(), this._layoutModeObs.set(t, e);
    });
  }
  setGrid(t) {
    let e = -1,
      n = -1;
    this._grid.value && (e = this._grid.value.width, n = this._grid.value.height), this._grid.value = QUc.from({
      orientation: D_.VERTICAL,
      size: 100,
      groups: t
    }, {
      styles: {
        separatorBorder: this.theme.getColor(zyI) ?? hs.transparent
      },
      proportionalLayout: !0
    }), yE(this.rootHtmlElement, this._grid.value.element), e !== -1 && this._grid.value.layout(e, n);
  }
  _applyViewState(t) {
    t && (this.inputResultView.editor.restoreViewState(t), t.input1State && this.input1View.editor.restoreViewState(t.input1State), t.input2State && this.input2View.editor.restoreViewState(t.input2State), t.focusIndex >= 0 && [this.input1View.editor, this.input2View.editor, this.inputResultView.editor][t.focusIndex].focus());
  }
  computeEditorViewState(t) {
    if (!Xc(this.inputModel.get()?.resultUri, t)) return;
    const e = this.inputResultView.editor.saveViewState();
    if (!e) return;
    const n = this.input1View.editor.saveViewState() ?? void 0,
      i = this.input2View.editor.saveViewState() ?? void 0,
      r = [this.input1View.editor, this.input2View.editor, this.inputResultView.editor].findIndex(s => s.hasWidgetFocus());
    return {
      ...e,
      input1State: n,
      input2State: i,
      focusIndex: r
    };
  }
  tracksEditorViewState(t) {
    return t instanceof gfe;
  }
  toggleShowNonConflictingChanges() {
    this.showNonConflictingChanges.set(!this.showNonConflictingChanges.get(), void 0), this.showNonConflictingChangesStore.set(this.showNonConflictingChanges.get()), this._ctxShowNonConflictingChanges.set(this.showNonConflictingChanges.get());
  }
};
Gee.ID = "mergeEditor", Gee = Ae([F(1, _n), F(2, Dr), F(3, yi), F(4, Ul), F(5, ew), F(6, mr), F(7, wa), F(8, Vr), F(9, Xu)], Gee);
var Zjn = class {
  constructor(t) {
    this._storageService = t, this._value = {
      kind: "mixed",
      showBase: !1,
      showBaseAtTop: !0
    };
    const e = t.get(Zjn._key, 0, "mixed");
    if (e === "mixed" || e === "columns") this._value = {
      kind: e,
      showBase: !1,
      showBaseAtTop: !0
    };else if (e) try {
      this._value = JSON.parse(e);
    } catch (n) {
      Sr(n);
    }
  }
  get value() {
    return this._value;
  }
  set value(t) {
    this._value !== t && (this._value = t, this._storageService.store(Zjn._key, JSON.stringify(this._value), 0, 0));
  }
};
Zjn._key = "mergeEditor/layout", Zjn = Ae([F(0, yi)], Zjn);
var WXc = class extends at {
  constructor(t, e) {
    super(), this._editorService = t, this._store.add(e.registerCodeEditorOpenHandler(this.openCodeEditorFromMergeEditor.bind(this)));
  }
  async openCodeEditorFromMergeEditor(t, e, n) {
    const i = this._editorService.activeEditorPane;
    if (!n && t.options && i instanceof Gee && i.getControl() && i.input instanceof gfe && Xc(t.resource, i.input.result)) {
      const r = i.getControl();
      return PVe(t.options, r, 0), r;
    }
    return null;
  }
};
WXc = Ae([F(0, mr), F(1, Xu)], WXc);
var lXi = class extends at {
  constructor(t, e) {
    super();
    const n = i => ({
      editor: e.createInstance(gfe, i.base.resource, {
        uri: i.input1.resource,
        title: i.input1.label ?? Ta(i.input1.resource),
        description: i.input1.description ?? "",
        detail: i.input1.detail
      }, {
        uri: i.input2.resource,
        title: i.input2.label ?? Ta(i.input2.resource),
        description: i.input2.description ?? "",
        detail: i.input2.detail
      }, i.result.resource)
    });
    this._register(t.registerEditor("*", {
      id: lT.id,
      label: lT.displayName,
      detail: lT.providerDisplayName,
      priority: nw.builtin
    }, {}, {
      createMergeEditorInput: n
    }));
  }
};
lXi.ID = "workbench.contrib.mergeEditorResolver", lXi = Ae([F(0, NF), F(1, _n)], lXi), $o();
var D8e = class extends ln {
    constructor(t) {
      super(t);
    }
    run(t) {
      const {
        activeEditorPane: e
      } = t.get(mr);
      if (e instanceof Gee) {
        const n = e.viewModel.get();
        if (!n) return;
        this.runWithViewModel(n, t);
      }
    }
  },
  YyI = class extends ln {
    constructor(t) {
      super(t);
    }
    run(t, ...e) {
      const {
        activeEditorPane: n
      } = t.get(mr);
      if (n instanceof Gee) {
        const i = n.viewModel.get();
        return i ? this.runWithMergeEditor({
          viewModel: i,
          inputModel: n.inputModel.get(),
          input: n.input,
          editorIdentifier: {
            editor: n.input,
            groupId: n.group.id
          }
        }, t, ...e) : void 0;
      }
    }
  },
  XyI = class extends ln {
    constructor() {
      super({
        id: "_open.mergeEditor",
        title: xt(7714, "Open Merge Editor")
      });
    }
    run(t, ...e) {
      const n = GXc.validate(e[0]),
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
      t.get(mr).openEditor(i);
    }
  },
  GXc;
(t => {
  function e(s) {
    if (!s || typeof s != "object") throw new TypeError("invalid argument");
    const o = s,
      a = i(o.base),
      l = i(o.output),
      c = n(o.input1),
      u = n(o.input2);
    return {
      base: a,
      input1: c,
      input2: u,
      output: l
    };
  }
  t.validate = e;
  function n(s) {
    if (typeof s == "string") return new dzi(st.parse(s, !0), void 0, void 0, void 0);
    if (!s || typeof s != "object") throw new TypeError("invalid argument");
    if (r(s)) return new dzi(st.revive(s), void 0, void 0, void 0);
    const o = s,
      a = o.title,
      l = i(o.uri),
      c = o.detail,
      u = o.description;
    return new dzi(l, a, c, u);
  }
  function i(s) {
    if (typeof s == "string") return st.parse(s, !0);
    if (s && typeof s == "object") return st.revive(s);
    throw new TypeError("invalid argument");
  }
  function r(s) {
    if (!s || typeof s != "object") return !1;
    const o = s;
    return typeof o.scheme == "string" && typeof o.authority == "string" && typeof o.path == "string" && typeof o.query == "string" && typeof o.fragment == "string";
  }
})(GXc || (GXc = {}));
var QyI = class extends ln {
    constructor() {
      super({
        id: "merge.mixedLayout",
        title: xt(7715, "Mixed Layout"),
        toggled: sUn.isEqualTo("mixed"),
        menu: [{
          id: Nt.EditorTitle,
          when: P5,
          group: "1_merge",
          order: 9
        }],
        precondition: P5
      });
    }
    run(t) {
      const {
        activeEditorPane: e
      } = t.get(mr);
      e instanceof Gee && e.setLayoutKind("mixed");
    }
  },
  ZyI = class extends ln {
    constructor() {
      super({
        id: "merge.columnLayout",
        title: xt(7716, "Column Layout"),
        toggled: sUn.isEqualTo("columns"),
        menu: [{
          id: Nt.EditorTitle,
          when: P5,
          group: "1_merge",
          order: 10
        }],
        precondition: P5
      });
    }
    run(t) {
      const {
        activeEditorPane: e
      } = t.get(mr);
      e instanceof Gee && e.setLayoutKind("columns");
    }
  },
  JyI = class extends ln {
    constructor() {
      super({
        id: "merge.showNonConflictingChanges",
        title: xt(7717, "Show Non-Conflicting Changes"),
        toggled: Qfb.isEqualTo(!0),
        menu: [{
          id: Nt.EditorTitle,
          when: P5,
          group: "3_merge",
          order: 9
        }],
        precondition: P5
      });
    }
    run(t) {
      const {
        activeEditorPane: e
      } = t.get(mr);
      e instanceof Gee && e.toggleShowNonConflictingChanges();
    }
  },
  e1I = class extends ln {
    constructor() {
      super({
        id: "merge.showBase",
        title: xt(7718, "Show Base"),
        toggled: sVs.isEqualTo(!0),
        menu: [{
          id: Nt.EditorTitle,
          when: ft.and(P5, sUn.isEqualTo("columns")),
          group: "2_merge",
          order: 9
        }]
      });
    }
    run(t) {
      const {
        activeEditorPane: e
      } = t.get(mr);
      e instanceof Gee && e.toggleBase();
    }
  },
  t1I = class extends ln {
    constructor() {
      super({
        id: "merge.showBaseTop",
        title: xt(7719, "Show Base Top"),
        toggled: ft.and(sVs, m7c),
        menu: [{
          id: Nt.EditorTitle,
          when: ft.and(P5, sUn.isEqualTo("mixed")),
          group: "2_merge",
          order: 10
        }]
      });
    }
    run(t) {
      const {
        activeEditorPane: e
      } = t.get(mr);
      e instanceof Gee && e.toggleShowBaseTop();
    }
  },
  n1I = class extends ln {
    constructor() {
      super({
        id: "merge.showBaseCenter",
        title: xt(7720, "Show Base Center"),
        toggled: ft.and(sVs, m7c.negate()),
        menu: [{
          id: Nt.EditorTitle,
          when: ft.and(P5, sUn.isEqualTo("mixed")),
          group: "2_merge",
          order: 11
        }]
      });
    }
    run(t) {
      const {
        activeEditorPane: e
      } = t.get(mr);
      e instanceof Gee && e.toggleShowBaseCenter();
    }
  },
  pIe = xt(7721, "Merge Editor"),
  i1I = class extends D8e {
    constructor() {
      super({
        id: "merge.openResult",
        icon: yt.goToFile,
        title: xt(7722, "Open File"),
        category: pIe,
        menu: [{
          id: Nt.EditorTitle,
          when: P5,
          group: "navigation",
          order: 1
        }],
        precondition: P5
      });
    }
    runWithViewModel(t, e) {
      e.get(mr).openEditor({
        resource: t.model.resultTextModel.uri
      });
    }
  },
  r1I = class extends D8e {
    constructor() {
      super({
        id: "merge.goToNextUnhandledConflict",
        category: pIe,
        title: xt(7723, "Go to Next Unhandled Conflict"),
        icon: yt.arrowDown,
        menu: [{
          id: Nt.EditorTitle,
          when: P5,
          group: "navigation",
          order: 3
        }],
        f1: !0,
        precondition: P5
      });
    }
    runWithViewModel(t) {
      t.model.telemetry.reportNavigationToNextConflict(), t.goToNextModifiedBaseRange(e => !t.model.isHandled(e).get());
    }
  },
  s1I = class extends D8e {
    constructor() {
      super({
        id: "merge.goToPreviousUnhandledConflict",
        category: pIe,
        title: xt(7724, "Go to Previous Unhandled Conflict"),
        icon: yt.arrowUp,
        menu: [{
          id: Nt.EditorTitle,
          when: P5,
          group: "navigation",
          order: 2
        }],
        f1: !0,
        precondition: P5
      });
    }
    runWithViewModel(t) {
      t.model.telemetry.reportNavigationToPreviousConflict(), t.goToPreviousModifiedBaseRange(e => !t.model.isHandled(e).get());
    }
  },
  o1I = class extends D8e {
    constructor() {
      super({
        id: "merge.toggleActiveConflictInput1",
        category: pIe,
        title: xt(7725, "Toggle Current Conflict from Left"),
        f1: !0,
        precondition: P5
      });
    }
    runWithViewModel(t) {
      t.toggleActiveConflict(1);
    }
  },
  a1I = class extends D8e {
    constructor() {
      super({
        id: "merge.toggleActiveConflictInput2",
        category: pIe,
        title: xt(7726, "Toggle Current Conflict from Right"),
        f1: !0,
        precondition: P5
      });
    }
    runWithViewModel(t) {
      t.toggleActiveConflict(2);
    }
  },
  l1I = class extends D8e {
    constructor() {
      super({
        id: "mergeEditor.compareInput1WithBase",
        category: pIe,
        title: xt(7727, "Compare Input 1 With Base"),
        shortTitle: D(7708, null),
        f1: !0,
        precondition: P5,
        menu: {
          id: Nt.MergeInput1Toolbar,
          group: "primary"
        },
        icon: yt.compareChanges
      });
    }
    runWithViewModel(t, e) {
      const n = e.get(mr);
      ONb(t, n, 1);
    }
  },
  c1I = class extends D8e {
    constructor() {
      super({
        id: "mergeEditor.compareInput2WithBase",
        category: pIe,
        title: xt(7728, "Compare Input 2 With Base"),
        shortTitle: D(7709, null),
        f1: !0,
        precondition: P5,
        menu: {
          id: Nt.MergeInput2Toolbar,
          group: "primary"
        },
        icon: yt.compareChanges
      });
    }
    runWithViewModel(t, e) {
      const n = e.get(mr);
      ONb(t, n, 2);
    }
  };
async function ONb(t, e, n) {
  e.openEditor(e.activeEditor, {
    pinned: !0
  });
  const r = t.model.base,
    s = n === 1 ? t.inputCodeEditorView1.editor : t.inputCodeEditorView2.editor,
    o = s.getPosition().lineNumber;
  await e.openEditor({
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
var u1I = class extends D8e {
    constructor() {
      super({
        id: "merge.openBaseEditor",
        category: pIe,
        title: xt(7729, "Open Base File"),
        f1: !0,
        precondition: P5
      });
    }
    runWithViewModel(t, e) {
      e.get(oc).open(t.model.base.uri);
    }
  },
  d1I = class extends D8e {
    constructor() {
      super({
        id: "merge.acceptAllInput1",
        category: pIe,
        title: xt(7730, "Accept All Changes from Left"),
        f1: !0,
        precondition: P5,
        menu: {
          id: Nt.MergeInput1Toolbar,
          group: "primary"
        },
        icon: yt.checkAll
      });
    }
    runWithViewModel(t) {
      t.acceptAll(1);
    }
  },
  h1I = class extends D8e {
    constructor() {
      super({
        id: "merge.acceptAllInput2",
        category: pIe,
        title: xt(7731, "Accept All Changes from Right"),
        f1: !0,
        precondition: P5,
        menu: {
          id: Nt.MergeInput2Toolbar,
          group: "primary"
        },
        icon: yt.checkAll
      });
    }
    runWithViewModel(t) {
      t.acceptAll(2);
    }
  },
  p1I = class extends D8e {
    constructor() {
      super({
        id: "mergeEditor.resetResultToBaseAndAutoMerge",
        category: pIe,
        title: xt(7732, "Reset Result"),
        shortTitle: D(7710, null),
        f1: !0,
        precondition: P5,
        menu: {
          id: Nt.MergeInputResultToolbar,
          group: "primary"
        },
        icon: yt.discard
      });
    }
    runWithViewModel(t, e) {
      t.model.reset();
    }
  },
  m1I = class extends ln {
    constructor() {
      super({
        id: "mergeEditor.resetCloseWithConflictsChoice",
        category: pIe,
        title: xt(7733, "Reset Choice for 'Close with Conflicts'"),
        f1: !0
      });
    }
    run(t) {
      t.get(yi).remove(f7c, 0);
    }
  },
  f1I = class extends YyI {
    constructor() {
      super({
        id: "mergeEditor.acceptMerge",
        category: pIe,
        title: xt(7734, "Complete Merge"),
        f1: !1,
        precondition: P5
      });
    }
    async runWithMergeEditor({
      inputModel: t,
      editorIdentifier: e,
      viewModel: n
    }, i) {
      const r = i.get(ud),
        s = i.get(mr);
      if (n.model.unhandledConflictsCount.get() > 0) {
        const {
          confirmed: o
        } = await r.confirm({
          message: D(7711, null, Ta(t.resultUri)),
          detail: D(7712, null),
          primaryButton: D(7713, null)
        });
        if (!o) return {
          successful: !1
        };
      }
      return await t.accept(), await s.closeEditor(e), {
        successful: !0
      };
    }
  };
E(), za(), vs(), Sn(), Vp(), Lt(), ss(), M_(), _d(), fs(), Gs(), Gu(), $o();
var qXc = xt(7745, "Merge Editor (Dev)"),
  g1I = class extends ln {
    constructor() {
      super({
        id: "merge.dev.copyContentsJson",
        category: qXc,
        title: xt(7746, "Copy Merge Editor State as JSON"),
        icon: yt.layoutCentered,
        f1: !0,
        precondition: P5
      });
    }
    run(t) {
      const {
          activeEditorPane: e
        } = t.get(mr),
        n = t.get(Wf),
        i = t.get($r);
      if (!(e instanceof Gee)) {
        i.info({
          name: D(7735, null),
          message: D(7736, null)
        });
        return;
      }
      const r = e.model;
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
        name: D(7737, null),
        message: D(7738, null)
      });
    }
  },
  v1I = class extends ln {
    constructor() {
      super({
        id: "merge.dev.saveContentsToFolder",
        category: qXc,
        title: xt(7747, "Save Merge Editor State to Folder"),
        icon: yt.layoutCentered,
        f1: !0,
        precondition: P5
      });
    }
    async run(t) {
      const {
          activeEditorPane: e
        } = t.get(mr),
        n = t.get($r),
        i = t.get(Zy),
        r = t.get(Vr),
        s = t.get(Dh);
      if (!(e instanceof Gee)) {
        n.info({
          name: D(7739, null),
          message: D(7740, null)
        });
        return;
      }
      const o = e.model;
      if (!o) return;
      const a = await i.showOpenDialog({
        canSelectFiles: !1,
        canSelectFolders: !0,
        canSelectMany: !1,
        title: D(7741, null)
      });
      if (!a) return;
      const l = a[0],
        c = s.getExtensions(o.resultTextModel.getLanguageId())[0] || "";
      async function u(d, h) {
        await r.writeFile(st.joinPath(l, d + c), Ar.fromString(h), {});
      }
      await Promise.all([u("base", o.base.getValue()), u("input1", o.input1.textModel.getValue()), u("input2", o.input2.textModel.getValue()), u("result", o.resultTextModel.getValue()), u("initialResult", o.getInitialResultValue())]), n.info({
        name: D(7742, null),
        message: D(7743, null)
      });
    }
  },
  _1I = class extends ln {
    constructor() {
      super({
        id: "merge.dev.loadContentsFromFolder",
        category: qXc,
        title: xt(7748, "Load Merge Editor State from Folder"),
        icon: yt.layoutCentered,
        f1: !0
      });
    }
    async run(t, e) {
      const n = t.get(Zy),
        i = t.get(mr),
        r = t.get(Vr),
        s = t.get(Pl);
      e || (e = {});
      let o;
      if (e.folderUri) o = e.folderUri;else {
        const g = await n.showOpenDialog({
          canSelectFiles: !1,
          canSelectFolders: !0,
          canSelectMany: !1,
          title: D(7744, null)
        });
        if (!g) return;
        o = g[0];
      }
      const a = await r.resolve(o);
      function l(g) {
        return a.children.find(_ => _.name.startsWith(g))?.resource;
      }
      const c = await b1I(s, e.resultState),
        u = l("base"),
        d = l("input1"),
        h = l("input2"),
        p = l(c ? "initialResult" : "result"),
        f = {
          base: {
            resource: u
          },
          input1: {
            resource: d,
            label: "Input 1",
            description: "Input 1",
            detail: "(from file)"
          },
          input2: {
            resource: h,
            label: "Input 2",
            description: "Input 2",
            detail: "(from file)"
          },
          result: {
            resource: p
          }
        };
      i.openEditor(f);
    }
  };
async function b1I(t, e) {
  return e ? e === "initial" : (await t.pick([{
    label: "result",
    result: !1
  }, {
    label: "initial result",
    result: !0
  }], {
    canPickMany: !1
  }))?.result;
}
E(), bi(), uz();
var y1I = class {
  canSerialize() {
    return !0;
  }
  serialize(t) {
    return JSON.stringify(this.toJSON(t));
  }
  toJSON(t) {
    return {
      base: t.base,
      input1: t.input1,
      input2: t.input2,
      result: t.result
    };
  }
  deserialize(t, e) {
    try {
      const n = _bt(e);
      return t.createInstance(gfe, n.base, new dzi(n.input1.uri, n.input1.title, n.input1.detail, n.input1.description), new dzi(n.input2.uri, n.input2.title, n.input2.detail, n.input2.description), n.result);
    } catch (n) {
      Sr(n);
      return;
    }
  }
};
E(), lf(), Lt(), Vi();
var S1I = class {
  constructor() {
    this.name = "mergeEditor", this.type = "help", this.priority = 125, this.when = p9t.create("isMergeEditor", !0);
  }
  getProvider(t) {
    const e = t.get(Xu),
      n = e.getActiveCodeEditor() || e.getFocusedCodeEditor();
    if (!n) return;
    const i = [D(7752, null), D(7753, null, "<keybinding:merge.goToNextUnhandledConflict>", "<keybinding:merge.goToPreviousUnhandledConflict>"), D(7754, null, "<keybinding:merge.acceptAllInput1>", "<keybinding:merge.acceptAllInput2>")];
    return new Xqs("mergeEditor", {
      type: "help"
    }, () => i.join(`
`), () => n.focus(), "accessibility.verbosity.mergeEditor");
  }
};
Ui.as(Vv.EditorPane).registerEditorPane(YD.create(Gee, Gee.ID, D(7749, null)), [new qp(gfe)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(gfe.ID, y1I), Ui.as(_p.Configuration).registerConfiguration({
  properties: {
    "mergeEditor.diffAlgorithm": {
      type: "string",
      enum: ["legacy", "advanced"],
      default: "advanced",
      markdownEnumDescriptions: [D(7750, null), D(7751, null)]
    },
    "mergeEditor.showDeletionMarkers": {
      type: "boolean",
      default: !0,
      description: "Controls if deletions in base or one of the inputs should be indicated by a vertical bar."
    }
  }
}), Ht(i1I), Ht(QyI), Ht(ZyI), Ht(XyI), Ht(u1I), Ht(JyI), Ht(e1I), Ht(t1I), Ht(n1I), Ht(r1I), Ht(s1I), Ht(o1I), Ht(a1I), Ht(l1I), Ht(c1I), Ht(d1I), Ht(h1I), Ht(p1I), Ht(f1I), Ht(m1I), Ht(g1I), Ht(v1I), Ht(_1I), Ui.as(gf.Workbench).registerWorkbenchContribution(WXc, 3), Wo(lXi.ID, lXi, Ho.BlockStartup), h8e.register(new S1I()), E(), Lt(), ss(), Jf(), US(), To(), Q4(), sa(), cd(), E(), bi(), E(), qt(), Fnt(), Ve(), Qc(), kt(), E(), Lt(), Ip();
var qGR = bn("multiDiffEditor.headerBackground", {
    dark: "#262626",
    light: "tab.inactiveBackground",
    hcDark: "tab.inactiveBackground",
    hcLight: "tab.inactiveBackground"
  }, D(264, null)),
  zGR = bn("multiDiffEditor.background", Jk, D(265, null)),
  VGR = bn("multiDiffEditor.border", {
    dark: "sideBarSectionHeader.border",
    light: "#cccccc",
    hcDark: "sideBarSectionHeader.border",
    hcLight: "#cccccc"
  }, D(266, null));
E(), qn(), Xnt(), vs(), Ve(), Qc(), RC(), C0e(), ss(), Vi(), kt(), IW(), Fd(), AZ(), _Re(), wdh();