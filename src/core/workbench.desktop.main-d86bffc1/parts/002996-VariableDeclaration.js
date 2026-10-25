var vE = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super({
      ...e,
      titleMenuId: Le.BulkEditTitle
    }, u, h, p, c, l, t, g, f, v), this._instaService = t, this._editorService = n, this._labelService = i, this._textModelService = r, this._dialogService = s, this._contextMenuService = o, this._storageService = a, this._treeViewStates = new Map(), this._disposables = new We(), this._sessionDisposables = new We(), this._computeResourceDiffEditorInputs = new Mts(async b => {
      const y = new RFt(async A => {
          const M = A.uri,
            D = this._currentProvider.asPreviewUri(M);
          if (A.type & 4) return {
            original: {
              resource: Ae.revive(D)
            },
            modified: {
              resource: void 0
            },
            goToFileResource: A.uri
          };
          {
            let L;
            try {
              (await this._textModelService.createModelReference(M)).dispose(), L = M;
            } catch {
              L = IFe.emptyPreview;
            }
            return {
              original: {
                resource: Ae.revive(L)
              },
              modified: {
                resource: Ae.revive(D)
              },
              goToFileResource: L
            };
          }
        }),
        w = b.slice().sort(tNm),
        E = [];
      for (const A of w) E.push(await y.get(A));
      return {
        resources: E,
        getResourceDiffEditorInputIdOfOperation: async A => {
          const M = await y.get(A);
          return {
            original: M.original.resource,
            modified: M.modified.resource
          };
        }
      };
    }), this.element.classList.add("bulk-edit-panel", "show-file-icons"), this._ctxHasCategories = vE.ctxHasCategories.bindTo(c), this._ctxGroupByFile = vE.ctxGroupByFile.bindTo(c), this._ctxHasCheckedChanges = vE.ctxHasCheckedChanges.bindTo(c);
  }
  dispose() {
    this._tree.dispose(), this._disposables.dispose(), this._sessionDisposables.dispose(), super.dispose();
  }
  renderBody(e) {
    super.renderBody(e);
    const t = this._instaService.createInstance(CH, {
      onDidChangeVisibility: this.onDidChangeBodyVisibility
    });
    this._disposables.add(t);
    const n = document.createElement("div");
    n.className = "content", e.appendChild(n);
    const i = document.createElement("div");
    n.appendChild(i), this._treeDataSource = this._instaService.createInstance(BEa), this._treeDataSource.groupByFile = this._storageService.getBoolean(vE._memGroupByFile, 0, !0), this._ctxGroupByFile.set(this._treeDataSource.groupByFile), this._tree = this._instaService.createInstance(qU, this.id, i, new xyk(), [this._instaService.createInstance(Trn), this._instaService.createInstance(Crn, t), this._instaService.createInstance(wrn)], this._treeDataSource, {
      accessibilityProvider: this._instaService.createInstance(UEa),
      identityProvider: new Eyk(),
      expandOnlyOnTwistieClick: !0,
      multipleSelectionSupport: !1,
      keyboardNavigationLabelProvider: new Ayk(),
      sorter: new Tyk(),
      selectionNavigation: !0
    }), this._disposables.add(this._tree.onContextMenu(this._onContextMenu, this)), this._disposables.add(this._tree.onDidOpen(c => this._openElementInMultiDiffEditor(c)));
    const r = document.createElement("div");
    r.className = "buttons", n.appendChild(r);
    const s = new EIt(r);
    this._disposables.add(s);
    const o = s.addButton({
      supportIcons: !0,
      ...RI
    });
    o.label = k(4871, null), o.onDidClick(() => this.accept(), this, this._disposables);
    const a = s.addButton({
      ...RI,
      secondary: !0
    });
    a.label = k(4872, null), a.onDidClick(() => this.discard(), this, this._disposables), this._message = document.createElement("span"), this._message.className = "message", this._message.innerText = k(4873, null), e.appendChild(this._message), this._setState("message");
  }
  layoutBody(e, t) {
    super.layoutBody(e, t);
    const n = e - 50;
    this._tree.getHTMLElement().parentElement.style.height = `${n}px`, this._tree.layout(n, t);
  }
  _setState(e) {
    this.element.dataset.state = e;
  }
  async setInput(e, t) {
    this._setState("data"), this._sessionDisposables.clear(), this._treeViewStates.clear(), this._currentResolve && (this._currentResolve(void 0), this._currentResolve = void 0);
    const n = await this._instaService.invokeFunction(xZn.create, e);
    if (t.isCancellationRequested || this._sessionDisposables.isDisposed) {
      n.dispose();
      return;
    }
    this._currentProvider = this._instaService.createInstance(IFe, n), this._sessionDisposables.add(this._currentProvider), this._sessionDisposables.add(n);
    const i = n.categories.length > 1;
    return this._ctxHasCategories.set(i), this._treeDataSource.groupByFile = !i || this._treeDataSource.groupByFile, this._ctxHasCheckedChanges.set(n.checked.checkedCount > 0), this._currentInput = n, new Promise(r => {
      t.onCancellationRequested(() => r(void 0)), this._currentResolve = r, this._setTreeInput(n), this._sessionDisposables.add(n.checked.onDidChange(() => {
        this._tree.updateChildren(), this._ctxHasCheckedChanges.set(n.checked.checkedCount > 0);
      }));
    });
  }
  hasInput() {
    return !!this._currentInput;
  }
  async _setTreeInput(e) {
    const t = this._treeViewStates.get(this._treeDataSource.groupByFile);
    if (await this._tree.setInput(e, t), this._tree.domFocus(), t) return;
    const n = [...this._tree.getNode(e).children].slice(0, 10);
    for (; n.length > 0;) {
      const {
        element: i
      } = n.shift();
      i instanceof Ume && (await this._tree.expand(i, !0)), i instanceof Bme && (await this._tree.expand(i, !0), n.push(...this._tree.getNode(i).children));
    }
  }
  accept() {
    const e = this._currentInput?.conflicts.list();
    if (!e || e.length === 0) {
      this._done(!0);
      return;
    }
    let t;
    e.length === 1 ? t = k(4874, null, this._labelService.getUriLabel(e[0], {
      relative: !0
    })) : t = k(4875, null, e.length), this._dialogService.warn(t).finally(() => this._done(!1));
  }
  discard() {
    this._done(!1);
  }
  _done(e) {
    this._currentResolve?.(e ? this._currentInput?.getWorkspaceEdit() : void 0), this._currentInput = void 0, this._setState("message"), this._sessionDisposables.clear();
  }
  toggleChecked() {
    const [e] = this._tree.getFocus();
    ((e instanceof Ume || e instanceof pje) && !e.isDisabled() || e instanceof Bme) && e.setChecked(!e.isChecked());
  }
  groupByFile() {
    this._treeDataSource.groupByFile || this.toggleGrouping();
  }
  groupByType() {
    this._treeDataSource.groupByFile && this.toggleGrouping();
  }
  toggleGrouping() {
    const e = this._tree.getInput();
    if (e) {
      const t = this._tree.getViewState();
      this._treeViewStates.set(this._treeDataSource.groupByFile, t), this._treeDataSource.groupByFile = !this._treeDataSource.groupByFile, this._setTreeInput(e), this._storageService.store(vE._memGroupByFile, this._treeDataSource.groupByFile, 0, 0), this._ctxGroupByFile.set(this._treeDataSource.groupByFile);
    }
  }
  async _openElementInMultiDiffEditor(e) {
    const t = this._currentInput?.fileOperations;
    if (!t) return;
    let n, i;
    if (e.element instanceof pje) i = e.element.parent, n = e.element.edit.textEdit.textEdit.range;else if (e.element instanceof Ume) i = e.element, n = e.element.edit.textEdits[0]?.textEdit.textEdit.range;else return;
    const r = await this._computeResourceDiffEditorInputs.get(t),
      s = await r.getResourceDiffEditorInputIdOfOperation(i.edit),
      o = {
        ...e.editorOptions,
        viewState: {
          revealData: {
            resource: s,
            range: n
          }
        }
      },
      a = Ae.from({
        scheme: vE.Schema
      }),
      c = "Refactor Preview";
    this._editorService.openEditor({
      multiDiffSource: a,
      label: c,
      options: o,
      isTransient: !0,
      description: c,
      resources: r.resources
    }, e.sideBySide ? cb : f1);
  }
  _onContextMenu(e) {
    this._contextMenuService.showContextMenu({
      menuId: Le.BulkEditContext,
      contextKeyService: this.contextKeyService,
      getAnchor: () => e.anchor
    });
  }
};
vE.ID = "refactorPreview", vE.Schema = "vscode-bulkeditpreview-multieditor", vE.ctxHasCategories = new Mt("refactorPreview.hasCategories", !1), vE.ctxGroupByFile = new Mt("refactorPreview.groupByFile", !0), vE.ctxHasCheckedChanges = new Mt("refactorPreview.hasCheckedChanges", !0), vE._memGroupByFile = `${vE.ID}.groupByFile`, vE = re([C(1, wt), C(2, hn), C(3, pc), C(4, wc), C(5, Mc), C(6, Jo), C(7, _n), C(8, Tn), C(9, ah), C(10, Yr), C(11, Jo), C(12, qt), C(13, zs), C(14, Gr), C(15, _a)], vE), bd(), Op(), Id(), ut(), dn(), Gc(), Hr(), Em(), wm(), ni(), Nc(), Lr(), jc(), Zp(), Si(), hh(), Gx();
async function DMt(e) {
  const t = await e.openView(vE.ID, !0);
  if (t instanceof vE) return t;
}
var WEa = class {
  constructor(e, t) {
    this._paneCompositeService = e, this._editorGroupsService = t, this._activePanel = e.getActivePaneComposite(1)?.getId();
  }
  async restore(e, t) {
    if (e && (typeof this._activePanel == "string" ? await this._paneCompositeService.openPaneComposite(this._activePanel, 1) : this._paneCompositeService.hideActivePaneComposite(1)), t) for (const n of this._editorGroupsService.groups) {
      const i = [];
      for (const r of n.editors) Cd.getCanonicalUri(r, {
        supportSideBySide: Qd.PRIMARY
      })?.scheme === vE.Schema && i.push(r);
      i.length && n.closeEditors(i, {
        preserveFocus: !0
      });
    }
  }
};
WEa = re([C(0, UC), C(1, ys)], WEa);
var nNm = class {
    constructor(e, t = new So()) {
      this.uxState = e, this.cts = t;
    }
  },
  cie = class {
    constructor(e, t, n, i, r, s) {
      this._paneCompositeService = e, this._viewsService = t, this._editorGroupsService = n, this._dialogService = i, r.setPreviewHandler(o => this._previewEdit(o)), this._ctxEnabled = cie.ctxEnabled.bindTo(s);
    }
    async _previewEdit(e) {
      this._ctxEnabled.set(!0);
      const t = this._activeSession?.uxState ?? new WEa(this._paneCompositeService, this._editorGroupsService),
        n = await DMt(this._viewsService);
      if (!n) return this._ctxEnabled.set(!1), e;
      if (n.hasInput()) {
        const {
          confirmed: r
        } = await this._dialogService.confirm({
          type: Ws.Info,
          message: k(4853, null),
          detail: k(4854, null),
          primaryButton: k(4855, null)
        });
        if (!r) return [];
      }
      let i;
      this._activeSession ? (await this._activeSession.uxState.restore(!1, !0), this._activeSession.cts.dispose(!0), i = new nNm(t)) : i = new nNm(t), this._activeSession = i;
      try {
        return (await n.setInput(e, i.cts.token)) ?? [];
      } finally {
        this._activeSession === i && (await this._activeSession.uxState.restore(!0, !0), this._activeSession.cts.dispose(), this._ctxEnabled.set(!1), this._activeSession = void 0);
      }
    }
  };
cie.ID = "workbench.contrib.bulkEditPreview", cie.ctxEnabled = new Mt("refactorPreview.enabled", !1), cie = re([C(0, UC), C(1, Oc), C(2, ys), C(3, Mc), C(4, wL), C(5, Tn)], cie), Ye(class extends vt {
  constructor() {
    super({
      id: "refactorPreview.apply",
      title: De(4857, "Apply Refactoring"),
      category: De(4858, "Refactor Preview"),
      icon: Oe.check,
      precondition: he.and(cie.ctxEnabled, vE.ctxHasCheckedChanges),
      menu: [{
        id: Le.BulkEditContext,
        order: 1
      }],
      keybinding: {
        weight: 90,
        when: he.and(cie.ctxEnabled, bT.isEqualTo(vE.ID)),
        primary: Me.CtrlCmd + ve.Enter
      }
    });
  }
  async run(t) {
    const n = t.get(Oc);
    (await DMt(n))?.accept();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "refactorPreview.discard",
      title: De(4859, "Discard Refactoring"),
      category: De(4860, "Refactor Preview"),
      icon: Oe.clearAll,
      precondition: cie.ctxEnabled,
      menu: [{
        id: Le.BulkEditContext,
        order: 2
      }]
    });
  }
  async run(t) {
    const n = t.get(Oc);
    (await DMt(n))?.discard();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "refactorPreview.toggleCheckedState",
      title: De(4861, "Toggle Change"),
      category: De(4862, "Refactor Preview"),
      precondition: cie.ctxEnabled,
      keybinding: {
        weight: 200,
        when: QC,
        primary: ve.Space
      },
      menu: {
        id: Le.BulkEditContext,
        group: "navigation"
      }
    });
  }
  async run(t) {
    const n = t.get(Oc);
    (await DMt(n))?.toggleChecked();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "refactorPreview.groupByFile",
      title: De(4863, "Group Changes By File"),
      category: De(4864, "Refactor Preview"),
      icon: Oe.ungroupByRefType,
      precondition: he.and(vE.ctxHasCategories, vE.ctxGroupByFile.negate(), cie.ctxEnabled),
      menu: [{
        id: Le.BulkEditTitle,
        when: he.and(vE.ctxHasCategories, vE.ctxGroupByFile.negate()),
        group: "navigation",
        order: 3
      }]
    });
  }
  async run(t) {
    const n = t.get(Oc);
    (await DMt(n))?.groupByFile();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "refactorPreview.groupByType",
      title: De(4865, "Group Changes By Type"),
      category: De(4866, "Refactor Preview"),
      icon: Oe.groupByRefType,
      precondition: he.and(vE.ctxHasCategories, vE.ctxGroupByFile, cie.ctxEnabled),
      menu: [{
        id: Le.BulkEditTitle,
        when: he.and(vE.ctxHasCategories, vE.ctxGroupByFile),
        group: "navigation",
        order: 3
      }]
    });
  }
  async run(t) {
    const n = t.get(Oc);
    (await DMt(n))?.groupByType();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "refactorPreview.toggleGrouping",
      title: De(4867, "Group Changes By Type"),
      category: De(4868, "Refactor Preview"),
      icon: Oe.listTree,
      toggled: vE.ctxGroupByFile.negate(),
      precondition: he.and(vE.ctxHasCategories, cie.ctxEnabled),
      menu: [{
        id: Le.BulkEditContext,
        order: 3
      }]
    });
  }
  async run(t) {
    const n = t.get(Oc);
    (await DMt(n))?.toggleGrouping();
  }
}), ls(cie.ID, cie, ds.BlockRestore);
var iNm = Fi("refactor-preview-view-icon", Oe.lightbulb, k(4856, null)),
  Ryk = yn.as(Am.ViewContainersRegistry).registerViewContainer({
    id: vE.ID,
    title: De(4869, "Refactor Preview"),
    hideIfEmpty: !0,
    ctorDescriptor: new uc(s7, [vE.ID, {
      mergeViewWithContainerWhenSingleView: !0
    }]),
    icon: iNm,
    storageId: vE.ID
  }, 1);
yn.as(Am.ViewsRegistry).registerViews([{
  id: vE.ID,
  name: De(4870, "Refactor Preview"),
  when: cie.ctxEnabled,
  ctorDescriptor: new uc(vE),
  containerIcon: iNm
}], Ryk), I(), Hr(), I(), we(), Dv(), NRh(), ut();
var rNm = class ong extends bAo {
  constructor() {
    super({
      canAcceptInBackground: !0
    });
  }
  provideWithoutTextEditor(t) {
    const n = k(1476, null);
    return t.items = [{
      label: n
    }], t.ariaLabel = n, Ee.None;
  }
  provideWithTextEditor(t, n, i) {
    const r = t.editor,
      s = new We();
    s.add(n.onDidAccept(c => {
      const [l] = n.selectedItems;
      if (l) {
        if (!this.isValidLineNumber(r, l.lineNumber)) return;
        this.gotoLocation(t, {
          range: this.toRange(l.lineNumber, l.column),
          keyMods: n.keyMods,
          preserveFocus: c.inBackground
        }), c.inBackground || n.hide();
      }
    }));
    const o = () => {
      const c = this.parsePosition(r, n.value.trim().substr(ong.PREFIX.length)),
        l = this.getPickLabel(r, c.lineNumber, c.column);
      if (n.items = [{
        lineNumber: c.lineNumber,
        column: c.column,
        label: l
      }], n.ariaLabel = l, !this.isValidLineNumber(r, c.lineNumber)) {
        this.clearDecorations(r);
        return;
      }
      const u = this.toRange(c.lineNumber, c.column);
      r.revealRangeInCenter(u, 0), this.addDecorations(r, u);
    };
    o(), s.add(n.onDidChangeValue(() => o()));
    const a = iF(r);
    return a && a.getOptions().get(69).renderType === 2 && (a.updateOptions({
      lineNumbers: "on"
    }), s.add(en(() => a.updateOptions({
      lineNumbers: "relative"
    })))), s;
  }
  toRange(t = 1, n = 1) {
    return {
      startLineNumber: t,
      startColumn: n,
      endLineNumber: t,
      endColumn: n
    };
  }
  parsePosition(t, n) {
    const i = n.split(/,|:|#/).map(s => parseInt(s, 10)).filter(s => !isNaN(s)),
      r = this.lineCount(t) + 1;
    return {
      lineNumber: i[0] > 0 ? i[0] : r + i[0],
      column: i[1]
    };
  }
  getPickLabel(t, n, i) {
    if (this.isValidLineNumber(t, n)) return this.isValidColumn(t, n, i) ? k(1477, null, n, i) : k(1478, null, n);
    const r = t.getPosition() || {
        lineNumber: 1,
        column: 1
      },
      s = this.lineCount(t);
    return s > 1 ? k(1479, null, r.lineNumber, r.column, s) : k(1480, null, r.lineNumber, r.column);
  }
  isValidLineNumber(t, n) {
    return !n || typeof n != "number" ? !1 : n > 0 && n <= this.lineCount(t);
  }
  isValidColumn(t, n, i) {
    if (!i || typeof i != "number") return !1;
    const r = this.getModel(t);
    if (!r) return !1;
    const s = {
      lineNumber: n,
      column: i
    };
    return r.validatePosition(s).equals(s);
  }
  lineCount(t) {
    return this.getModel(t)?.getLineCount() ?? 0;
  }
};
rNm.PREFIX = ":";
var GEa = rNm;
ut(), dn(), wm(), Mn(), SZ(), pr(), aEe(), bd(), MAo(), dnr(), I(), Mn(), I(), nt();
var wxe = vn("replaceService");
I(), ut(), hi(), we(), $i(), Gl(), El(), I(), nt();
var jEa = vn("searchViewModelWorkbenchService");
jl(), nt(), Av(), Dg(), rr(), hR(), xu(), Ui(), gn(), Nc(), dd(), aae(), I(), Qt();
function PMt(e, t) {
  do if (t.includes(e)) return !0; while (!xFe(e.parent()) && (e = e.parent()));
  return !1;
}
var Ern = (e => (e[e.PANEL = 0] = "PANEL", e[e.QUICK_ACCESS = 1] = "QUICK_ACCESS", e))(Ern || {}),
  Myk = "plainTextSearch";
function sNm(e) {
  const t = [];
  let n = e;
  for (; !$me(n);) t.push(n), n = n.parent();
  return t;
}
var Dyk = "SEARCH_MODEL_",
  oNm = "SEARCH_RESULT_",
  VEa = "TEXT_SEARCH_HEADING_",
  aNm = "FOLDER_MATCH_",
  cNm = "FILE_MATCH_",
  qEa = "MATCH_";
function lNm(e) {
  const t = {
    elements: [],
    added: !1,
    removed: !1
  };
  return e.forEach(n => {
    n.added && (t.added = !0), n.removed && (t.removed = !0), t.elements = t.elements.concat(n.elements);
  }), t;
}
function xFe(e) {
  return typeof e == "object" && e !== null && typeof e.id == "function" && e.id().startsWith(oNm);
}
function $me(e) {
  return typeof e == "object" && e !== null && typeof e.id == "function" && e.id().startsWith(VEa);
}
function QM(e) {
  return typeof e == "object" && e !== null && typeof e.id == "function" && e.id().startsWith(aNm);
}
function Irn(e) {
  return QM(e) && e.resource instanceof Ae;
}
function xrn(e) {
  return Irn(e) && typeof e.createAndConfigureFileMatch == "function";
}
function AZn(e) {
  return QM(e) && typeof e.createAndConfigureFileMatch == "function";
}
function uI(e) {
  return typeof e == "object" && e !== null && typeof e.id == "function" && e.id().startsWith(cNm);
}
function rC(e) {
  return typeof e == "object" && e !== null && typeof e.id == "function" && e.id().startsWith(qEa);
}
function Pyk(e) {
  return typeof e == "object" && e !== null && typeof e.id == "function" && e.id().startsWith(VEa);
}
function uNm(e) {
  const t = [],
    n = [];
  return e.forEach(i => {
    uI(i) ? n.push(i) : t.push(i);
  }), n.concat(t.map(i => i.allDownstreamFileMatches()).flat());
}
I();
function RZn(e) {
  return e && typeof e.bindNotebookEditorWidget == "function" && typeof e.updateMatchesForEditorWidget == "function" && typeof e.unbindNotebookEditorWidget == "function" && typeof e.updateNotebookHighlights == "function" && uI(e);
}
function LMt(e) {
  return typeof e == "object" && e !== null && typeof e.parent == "function" && typeof e.cellParent == "object" && typeof e.isWebviewMatch == "function" && typeof e.cellIndex == "number" && (typeof e.webviewIndex == "number" || e.webviewIndex === void 0) && (typeof e.cell == "object" || e.cell === void 0);
}
var dNm = "replacePreview",
  hNm = e => e.with({
    scheme: ft.internal,
    fragment: dNm,
    query: JSON.stringify({
      scheme: e.scheme
    })
  }),
  Lyk = e => e.with({
    scheme: JSON.parse(e.query).scheme,
    fragment: "",
    query: ""
  }),
  MZn = class extends Ee {
    constructor(e, t) {
      super(), this.instantiationService = e, this.textModelResolverService = t, this._register(this.textModelResolverService.registerTextModelContentProvider(ft.internal, this));
    }
    provideTextContent(e) {
      return e.fragment === dNm ? this.instantiationService.createInstance(zEa).resolve(e) : null;
    }
  };
MZn.ID = "workbench.contrib.replacePreviewContentProvider", MZn = re([C(0, wt), C(1, wc)], MZn);
var zEa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.modelService = e, this.languageService = t, this.textModelResolverService = n, this.replaceService = i, this.searchWorkbenchService = r;
  }
  async resolve(e) {
    const t = Lyk(e),
      n = this.searchWorkbenchService.searchModel.searchResult.matches().filter(a => a.resource.toString() === t.toString())[0],
      r = this._register(await this.textModelResolverService.createModelReference(t)).object.textEditorModel,
      s = r.getLanguageId(),
      o = this.modelService.createModel(Gyn(r.createSnapshot()), this.languageService.createById(s), e);
    return this._register(n.onChange(({
      forceUpdateModel: a
    }) => this.update(r, o, n, a))), this._register(this.searchWorkbenchService.searchModel.onReplaceTermChanged(() => this.update(r, o, n))), this._register(n.onDispose(() => o.dispose())), this._register(o.onWillDispose(() => this.dispose())), this._register(r.onWillDispose(() => this.dispose())), o;
  }
  update(e, t, n, i = !1) {
    !e.isDisposed() && !t.isDisposed() && this.replaceService.updateReplacePreview(n, i);
  }
};
zEa = re([C(0, yc), C(1, gc), C(2, wc), C(3, wxe), C(4, jEa)], zEa);
var Arn = class {
  constructor(e, t, n, i, r, s) {
    this.textFileService = e, this.editorService = t, this.textModelResolverService = n, this.bulkEditorService = i, this.labelService = r, this.notebookEditorModelResolverService = s;
  }
  async replace(e, t = void 0, n = null) {
    const i = this.createEdits(e, n);
    await this.bulkEditorService.apply(i, {
      progress: t
    });
    const r = i.map(async s => {
      if (s.resource.scheme === ft.vscodeNotebookCell) {
        const o = vm.parse(s.resource)?.notebook;
        if (o) {
          let a;
          try {
            a = await this.notebookEditorModelResolverService.resolve(o), await a.object.save({
              source: Arn.REPLACE_SAVE_SOURCE
            });
          } finally {
            a?.dispose();
          }
        }
        return;
      } else return this.textFileService.files.get(s.resource)?.save({
        source: Arn.REPLACE_SAVE_SOURCE
      });
    });
    return Lm.settled(r);
  }
  async openReplacePreview(e, t, n, i) {
    const r = rC(e) ? e.parent() : e,
      s = await this.editorService.openEditor({
        original: {
          resource: r.resource
        },
        modified: {
          resource: hNm(r.resource)
        },
        label: k(9380, null, r.name(), r.name()),
        description: this.labelService.getUriLabel(fl(r.resource), {
          relative: !0
        }),
        options: {
          preserveFocus: t,
          pinned: i,
          revealIfVisible: !0
        }
      }),
      o = s?.input,
      a = r.onDispose(() => {
        o?.dispose(), a.dispose();
      });
    if (await this.updateReplacePreview(r), s) {
      const c = s.getControl();
      rC(e) && c && c.revealLineInCenter(e.range().startLineNumber, 1);
    }
  }
  async updateReplacePreview(e, t = !1) {
    const n = hNm(e.resource),
      [i, r] = await Promise.all([this.textModelResolverService.createModelReference(e.resource), this.textModelResolverService.createModelReference(n)]),
      s = i.object.textEditorModel,
      o = r.object.textEditorModel;
    try {
      s && o && (t ? o.setValue(s.getValue()) : o.undo(), this.applyEditsToPreview(e, o));
    } finally {
      i.dispose(), r.dispose();
    }
  }
  applyEditsToPreview(e, t) {
    const n = this.createEdits(e, t.uri),
      i = [];
    for (const r of n) i.push(Iv.replaceMove(_t.lift(r.textEdit.range), r.textEdit.text));
    t.pushEditOperations([], i.sort((r, s) => _t.compareRangesUsingStarts(r.range, s.range)), () => []);
  }
  createEdits(e, t = null) {
    const n = [];
    if (rC(e) && !e.isReadonly) if (LMt(e)) {
      const i = e;
      n.push(this.createEdit(i, i.replaceString, i.cell?.uri));
    } else {
      const i = e;
      n.push(this.createEdit(i, i.replaceString, t));
    }
    return uI(e) && (e = [e]), e instanceof Array && e.forEach(i => {
      const r = i;
      r.count() > 0 && n.push(...r.matches().flatMap(s => this.createEdits(s, t)));
    }), n;
  }
  createEdit(e, t, n = null) {
    const i = e.parent();
    return new zM(n ?? i.resource, {
      range: e.range(),
      text: t
    }, void 0, void 0);
  }
};
Arn.REPLACE_SAVE_SOURCE = U5.registerSource("searchReplace.source", k(9379, null)), Arn = re([C(0, tm), C(1, hn), C(2, wc), C(3, wL), C(4, pc), C(5, XG)], Arn), ms();
function Nyk() {
  un(wxe, Arn, 1), ls(MZn.ID, MZn, ds.BlockStartup);
}
I(), Mn(), I(), nt();
var pNm = vn("notebookSearchService");
I(), Lr(), lc(), Sn(), Xn(), ul(), zw(), I(), pT(), rr(), I(), pT(), rr();
function mNm(e) {
  return "cellResults" in e;
}
var KEa = "rawCell#";
function Oyk(e, t) {
  let n = -1;
  const i = [];
  let r = [];
  return e.forEach(o => {
    o.range.startLineNumber !== n && r.length > 0 && (i.push([...r]), r = []), r.push(o), n = o.range.endLineNumber;
  }), r.length > 0 && i.push([...r]), i.map(o => {
    const a = [],
      c = o[0].range.startLineNumber,
      l = o[o.length - 1].range.endLineNumber;
    for (let u = c; u <= l; u++) a.push(t.getLineContent(u));
    return new ttr(a.join(`
`) + `
`, o.map(u => new _t(u.range.startLineNumber - 1, u.range.startColumn - 1, u.range.endLineNumber - 1, u.range.endColumn - 1)));
  });
}
function Fyk(e) {
  return YEa(e) ? e.cell.id : `${KEa}${e.index}`;
}
function gNm(e) {
  return "cellResults" in e && e.cellResults instanceof Array && e.cellResults.every(YEa);
}
function YEa(e) {
  return "cell" in e;
}
function fNm(e, t) {
  return Oyk(e, t.textBuffer);
}
function vNm(e) {
  return e.map(t => t.searchPreviewInfo ? new ttr(t.searchPreviewInfo.line, new _t(0, t.searchPreviewInfo.range.start, 0, t.searchPreviewInfo.range.end), void 0, t.index) : void 0).filter(t => !!t);
}
pT(), br(), Ir(), qx(), Xte(), nt();
var XEa = class {
  constructor(e, t, n, i, r, s, o, a) {
    this.uriIdentityService = e, this.notebookEditorService = t, this.logService = n, this.notebookService = i, this.configurationService = r, this.editorResolverService = s, this.searchService = o, this.queryBuilder = a.createInstance(rz);
  }
  notebookSearch(e, t, n, i) {
    if (e.type !== 2) return {
      openFilesToScan: new UO(),
      completeData: Promise.resolve({
        messages: [],
        limitHit: !1,
        results: []
      }),
      allScannedFiles: Promise.resolve(new UO())
    };
    const r = this.getLocalNotebookWidgets(),
      s = r.map(c => c.viewModel.uri),
      a = (() => {
        const c = Date.now(),
          l = this.getLocalNotebookResults(e, t ?? ur.None, r, n),
          u = Date.now(),
          h = this.configurationService.getValue("search").experimental?.closedNotebookRichContentResults ?? !1;
        let p = Promise.resolve(void 0);
        h && (p = this.getClosedNotebookResults(e, new UO(s, f => this.uriIdentityService.extUri.getComparisonKey(f)), t ?? ur.None));
        const g = Promise.all([l, p]);
        return {
          completeData: g.then(f => {
            const v = f[0],
              b = f[1],
              y = f.filter(x => !!x),
              w = [...v.results.values(), ...(b?.results.values() ?? [])],
              E = id(w);
            return i && E.forEach(i), this.logService.trace(`local notebook search time | ${u - c}ms`), {
              messages: [],
              limitHit: y.reduce((x, A) => x || A.limitHit, !1),
              results: E
            };
          }),
          allScannedFiles: g.then(f => {
            const v = f[0],
              b = f[1],
              y = id([...v.results.keys(), ...(b?.results.keys() ?? [])]);
            return new UO(y, w => this.uriIdentityService.extUri.getComparisonKey(w));
          })
        };
      })();
    return {
      openFilesToScan: new UO(s),
      completeData: a.completeData,
      allScannedFiles: a.allScannedFiles
    };
  }
  async doesFileExist(e, t, n) {
    const i = e.map(async r => {
      const s = this.queryBuilder.file(t.map(o => o.folder), {
        includePattern: r.startsWith("/") ? r : "**/" + r,
        exists: !0,
        onlyFileScheme: !0
      });
      return this.searchService.fileSearch(s, n).then(o => !!o.limitHit);
    });
    return Promise.any(i);
  }
  async getClosedNotebookResults(e, t, n) {
    const i = this.editorResolverService.getAllUserAssociations(),
      r = new Map(),
      s = this.notebookService.getContributedNotebookTypes();
    i.forEach(f => {
      if (!f.filenamePattern) return;
      const v = {
          isFromSettings: !0,
          filenamePatterns: [f.filenamePattern]
        },
        b = r.get(f.viewType);
      b ? r.set(f.viewType, b.concat(v)) : r.set(f.viewType, [v]);
    });
    const o = [];
    s.forEach(f => {
      f.selectors.length > 0 && o.push((async () => {
        const v = f.selectors.map(y => (y.include || y).toString());
        if (await this.doesFileExist(v, e.folderQueries, n)) return (await this.notebookService.canResolve(f.id)) ? await (await this.notebookService.withNotebookDataProvider(f.id)).serializer.searchInNotebooks(e, n, r) : void 0;
      })());
    });
    const a = Date.now(),
      c = id(await Promise.all(o)),
      l = c.flatMap(f => f.results);
    let u = c.some(f => f.limitHit);
    const h = new $c(f => this.uriIdentityService.extUri.getComparisonKey(f));
    let p = 0;
    for (const f of l) {
      if (e.maxResults && p >= e.maxResults) {
        u = !0;
        break;
      }
      !t.has(f.resource) && !h.has(f.resource) && (h.set(f.resource, f.cellResults.length > 0 ? f : null), p++);
    }
    const g = Date.now();
    return this.logService.trace(`query: ${e.contentPattern.pattern}`), this.logService.trace(`closed notebook search time | ${g - a}ms`), {
      results: h,
      limitHit: u
    };
  }
  async getLocalNotebookResults(e, t, n, i) {
    const r = new $c(o => this.uriIdentityService.extUri.getComparisonKey(o));
    let s = !1;
    for (const o of n) {
      if (!o.hasModel()) continue;
      const a = (R0(e.maxResults) ? e.maxResults : v1t) + 1,
        c = o.viewModel.uri;
      if (!Y5n(e, c.fsPath)) continue;
      let l = await o.find(e.contentPattern.pattern, {
        regex: e.contentPattern.isRegExp,
        wholeWord: e.contentPattern.isWordMatch,
        caseSensitive: e.contentPattern.isCaseSensitive,
        includeMarkupInput: e.contentPattern.notebookInfo?.isInNotebookMarkdownInput ?? !0,
        includeMarkupPreview: e.contentPattern.notebookInfo?.isInNotebookMarkdownPreview ?? !0,
        includeCodeInput: e.contentPattern.notebookInfo?.isInNotebookCellInput ?? !0,
        includeOutput: e.contentPattern.notebookInfo?.isInNotebookCellOutput ?? !0
      }, t, !1, !0, i);
      if (l.length) {
        a && l.length >= a && (s = !0, l = l.slice(0, a - 1));
        const u = l.map(p => {
            const g = fNm(p.contentMatches, p.cell),
              f = vNm(p.webviewMatches);
            return {
              cell: p.cell,
              index: p.index,
              contentResults: g,
              webviewResults: f
            };
          }),
          h = {
            resource: c,
            cellResults: u
          };
        r.set(c, h);
      } else r.set(c, null);
    }
    return {
      results: r,
      limitHit: s
    };
  }
  getLocalNotebookWidgets() {
    return this.notebookEditorService.retrieveAllExistingWidgets().map(t => t.value).filter(t => !!t && t.hasModel());
  }
};
XEa = re([C(0, xa), C(1, LH), C(2, Gn), C(3, P_), C(4, qt), C(5, Vx), C(6, AZ), C(7, wt)], XEa);
function Byk() {
  un(pNm, XEa, 1);
}
I(), Si(), ut(), hh();
var uxr = Fi("search-details", Oe.ellipsis, k(9439, null)),
  Uyk = Fi("search-see-more", Oe.goToSearch, k(9440, null)),
  $yk = Fi("search-show-context", Oe.listSelection, k(9441, null)),
  ZEa = Fi("search-hide-replace", Oe.chevronRight, k(9442, null)),
  _Nm = Fi("search-show-replace", Oe.chevronDown, k(9443, null)),
  Hyk = Fi("search-replace-all", Oe.replaceAll, k(9444, null)),
  QEa = Fi("search-replace", Oe.replace, k(9445, null)),
  Wyk = Fi("search-remove", Oe.close, k(9446, null)),
  bNm = Fi("search-refresh", Oe.refresh, k(9447, null)),
  Gyk = Fi("search-collapse-results", Oe.collapseAll, k(9448, null)),
  jyk = Fi("search-expand-results", Oe.expandAll, k(9449, null)),
  Vyk = Fi("search-tree", Oe.listTree, k(9450, null)),
  qyk = Fi("search-list", Oe.listFlat, k(9451, null)),
  zyk = Fi("search-clear-results", Oe.clearAll, k(9452, null)),
  Kyk = Fi("search-stop", Oe.searchStop, k(9453, null)),
  yNm = Fi("search-view-icon", Oe.search, k(9454, null)),
  Yyk = Fi("search-new-editor", Oe.newFile, k(9455, null)),
  Xyk = Fi("search-open-in-file", Oe.goToFile, k(9456, null));
I(), Jt(), jg(), gS(), sG(), GU(), gn(), ii(), Ct(), Hr(), we(), qn(), Ls(), Qt(), hi(), Dv(), kd(), E$(), vf(), $Wt(), ut(), Hp(), ni(), wi(), Sn(), dn(), ka(), jc(), Wi(), nt(), XC(), ao(), Em(), tr(), lo(), bp(), Vn(), rf(), us(), Ar(), di(), TH(), Iz(), bd(), dd(), I(), Jt(), $U(), QO(), Si(), Ct(), Hr(), ut(), X1e(), OWt(), Sn(), dn(), ao(), rf(), Ff();