var Gwa = class {
  constructor(e, t, n, i, r, s, o, a) {
    this._editor = e, this._target = t, this._themeService = n, this._configurationService = i, this._contextMenuService = r, this._contextKeyService = s, this._menuService = o, this._instantiationService = a, this.templateId = _Er.templateId;
  }
  renderTemplate(e) {
    const t = new We();
    e.classList.add("notebook-outline-element", "show-file-icons");
    const n = document.createElement("div");
    e.append(n);
    const i = new oG(e, {
        supportHighlights: !0
      }),
      r = document.createElement("div");
    r.className = "element-decoration", e.append(r);
    const s = document.createElement("div");
    return s.className = "action-menu", e.append(s), new _Er(e, n, i, r, s, t);
  }
  renderElement(e, t, n, i) {
    const r = [],
      s = {
        matches: LE(e.filterData),
        labelEscapeNewLines: !0,
        extraClasses: r
      },
      o = e.element.cell.cellKind === eu.Code;
    e.element.level >= 8 ? n.iconClass.className = "element-icon " + Ft.asClassNameArray(e.element.icon).join(" ") : o && this._themeService.getFileIconTheme().hasFileIcons && !e.element.isExecuting ? (n.iconClass.className = "", r.push(...qWt(e.element.cell.language ?? ""))) : n.iconClass.className = "element-icon " + Ft.asClassNameArray(e.element.icon).join(" "), n.iconLabel.setLabel(" " + e.element.label, void 0, s);
    const {
      markerInfo: a
    } = e.element;
    if (n.container.style.removeProperty("--outline-element-color"), n.decoration.innerText = "", a) {
      const c = this._configurationService.getValue("problems.visibility");
      !this._configurationService.getValue("outline.problems.badges") || !c ? (n.decoration.classList.remove("bubble"), n.decoration.innerText = "") : a.count === 0 ? (n.decoration.classList.add("bubble"), n.decoration.innerText = "\uEA71") : (n.decoration.classList.remove("bubble"), n.decoration.innerText = a.count > 9 ? "9+" : String(a.count));
      const u = this._themeService.getColorTheme().getColor(a.topSev === ac.Error ? N9e : Hbn);
      if (c === void 0) return;
      !this._configurationService.getValue("outline.problems.colors") || !c ? (n.container.style.removeProperty("--outline-element-color"), n.decoration.style.setProperty("--outline-element-color", u?.toString() ?? "inherit")) : n.container.style.setProperty("--outline-element-color", u?.toString() ?? "inherit");
    }
    if (this._target === 1) {
      if (!this._editor) return;
      const c = e.element.cell,
        l = this._editor.getViewModel();
      if (!l) return;
      const u = l.getCellIndex(c),
        h = o ? 0 : l.getFoldedLength(u),
        p = n.elementDisposables.add(this._contextKeyService.createScoped(n.container));
      e3.CellKind.bindTo(p).set(o ? eu.Code : eu.Markup), e3.CellHasChildren.bindTo(p).set(h > 0), e3.CellHasHeader.bindTo(p).set(e.element.level !== 7), e3.OutlineElementTarget.bindTo(p).set(this._target), this.setupFolding(o, l, p, n, c);
      const g = n.elementDisposables.add(new yve(n.actionMenu, this._contextMenuService, {
          actionViewItemProvider: b => {
            if (b instanceof iv) return this._instantiationService.createInstance(V3, b, void 0);
          }
        })),
        f = n.elementDisposables.add(this._menuService.createMenu(Le.NotebookOutlineActionMenu, p)),
        v = jwa(f, {
          notebookEditor: this._editor,
          outlineEntry: e.element
        });
      g.setActions(v.primary, v.secondary), this.setupToolbarListeners(this._editor, g, f, v, e.element, n), n.actionMenu.style.padding = "0 0.8em 0 0.4em";
    }
  }
  disposeTemplate(e) {
    e.iconLabel.dispose(), e.elementDisposables.dispose();
  }
  disposeElement(e, t, n, i) {
    n.elementDisposables.clear(), Hd(n.actionMenu);
  }
  setupFolding(e, t, n, i, r) {
    const s = e ? 0 : r.foldingState,
      o = e3.CellFoldingState.bindTo(n);
    o.set(s), e || i.elementDisposables.add(t.onDidFoldingStateChanged(() => {
      const a = r.foldingState;
      e3.CellFoldingState.bindTo(n).set(a), o.set(a);
    }));
  }
  setupToolbarListeners(e, t, n, i, r, s) {
    let o = !1,
      a;
    t.setActions(i.primary, i.secondary), s.elementDisposables.add(n.onDidChange(() => {
      if (o) {
        const l = jwa(n, {
          notebookEditor: e,
          outlineEntry: r
        });
        a = () => t.setActions(l.primary, l.secondary);
        return;
      }
      const c = jwa(n, {
        notebookEditor: e,
        outlineEntry: r
      });
      t.setActions(c.primary, c.secondary);
    })), s.container.classList.remove("notebook-outline-toolbar-dropdown-active"), s.elementDisposables.add(t.onDidChangeDropdownVisibility(c => {
      o = c, c ? s.container.classList.add("notebook-outline-toolbar-dropdown-active") : s.container.classList.remove("notebook-outline-toolbar-dropdown-active"), a && !c && (nl(() => {
        a?.();
      }, 0, s.elementDisposables), a = void 0);
    }));
  }
};
Gwa = re([Aj(2, Gr), Aj(3, qt), Aj(4, Jo), Aj(5, Tn), Aj(6, hu), Aj(7, wt)], Gwa);
function jwa(e, t) {
  return dN(e.getActions({
    shouldForwardArgs: !0,
    arg: t
  }), n => /^inline/.test(n));
}
var eik = class {
    getAriaLabel(e) {
      return e.label;
    }
    getWidgetAriaLabel() {
      return "";
    }
  },
  tik = class {
    getKeyboardNavigationLabel(e) {
      return e.label;
    }
  },
  nik = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return _Er.templateId;
    }
  },
  Vwa = class {
    constructor(e, t, n) {
      this.notebookCellOutlineDataSourceRef = e, this._configurationService = t, this._themeService = n, this._disposables = new We(), this.gotoShowCodeCellSymbols = this._configurationService.getValue(Kr.gotoSymbolsAllSymbols), this._disposables.add(this._configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration(Kr.gotoSymbolsAllSymbols) && (this.gotoShowCodeCellSymbols = this._configurationService.getValue(Kr.gotoSymbolsAllSymbols));
      }));
    }
    getQuickPickElements() {
      const e = [];
      for (const s of this.notebookCellOutlineDataSourceRef?.object?.entries ?? []) s.asFlatList(e);
      const t = [],
        {
          hasFileIcons: n
        } = this._themeService.getFileIconTheme(),
        i = s => !!s.symbolKind,
        r = s => s.cell.cellKind === eu.Code && s.level === 7;
      for (let s = 0; s < e.length; s++) {
        const o = e[s],
          a = e[s + 1];
        if (!this.gotoShowCodeCellSymbols && i(o) || this.gotoShowCodeCellSymbols && r(o) && a && i(a)) continue;
        const c = n && !o.symbolKind;
        t.push({
          element: o,
          label: c ? o.label : `$(${o.icon.id}) ${o.label}`,
          ariaLabel: o.label,
          iconClasses: c ? qWt(o.cell.language ?? "") : void 0
        });
      }
      return t;
    }
    dispose() {
      this._disposables.dispose();
    }
  };
Vwa = re([Aj(1, qt), Aj(2, Gr)], Vwa);
function qwa(e, t, n, i) {
  return !!(t && e.cell.cellKind === eu.Markup && e.level === 7 || !n && e.cell.cellKind === eu.Code || !i && e.cell.cellKind === eu.Code && e.level > 7);
}
var zwa = class {
  constructor(e, t) {
    this.outlineDataSourceRef = e, this._configurationService = t, this._disposables = new We(), this.showCodeCells = this._configurationService.getValue(Kr.outlineShowCodeCells), this.showCodeCellSymbols = this._configurationService.getValue(Kr.outlineShowCodeCellSymbols), this.showMarkdownHeadersOnly = this._configurationService.getValue(Kr.outlineShowMarkdownHeadersOnly), this._disposables.add(this._configurationService.onDidChangeConfiguration(n => {
      n.affectsConfiguration(Kr.outlineShowCodeCells) && (this.showCodeCells = this._configurationService.getValue(Kr.outlineShowCodeCells)), n.affectsConfiguration(Kr.outlineShowCodeCellSymbols) && (this.showCodeCellSymbols = this._configurationService.getValue(Kr.outlineShowCodeCellSymbols)), n.affectsConfiguration(Kr.outlineShowMarkdownHeadersOnly) && (this.showMarkdownHeadersOnly = this._configurationService.getValue(Kr.outlineShowMarkdownHeadersOnly));
    }));
  }
  getActiveEntry() {
    const e = this.outlineDataSourceRef?.object?.activeElement;
    if (!e) return;
    if (!qwa(e, this.showMarkdownHeadersOnly, this.showCodeCells, this.showCodeCellSymbols)) return e;
    let t = e.parent;
    for (; t;) if (qwa(t, this.showMarkdownHeadersOnly, this.showCodeCells, this.showCodeCellSymbols)) t = t.parent;else return t;
  }
  *getChildren(e) {
    const n = e instanceof bEr ? this.outlineDataSourceRef?.object?.entries ?? [] : e.children;
    for (const i of n) i.cell.cellKind === eu.Markup ? this.showMarkdownHeadersOnly ? i.level < 7 && (yield i) : yield i : this.showCodeCells && i.cell.cellKind === eu.Code && (this.showCodeCellSymbols ? yield i : i.level === 7 && (yield i));
  }
  dispose() {
    this._disposables.dispose();
  }
};
zwa = re([Aj(1, qt)], zwa);
var Kwa = class {
  constructor(e, t) {
    this.outlineDataSourceRef = e, this._configurationService = t, this._disposables = new We(), this.showCodeCells = this._configurationService.getValue(Kr.breadcrumbsShowCodeCells), this._disposables.add(this._configurationService.onDidChangeConfiguration(n => {
      n.affectsConfiguration(Kr.breadcrumbsShowCodeCells) && (this.showCodeCells = this._configurationService.getValue(Kr.breadcrumbsShowCodeCells));
    }));
  }
  getBreadcrumbElements() {
    const e = [];
    let t = this.outlineDataSourceRef?.object?.activeElement;
    for (; t;) (this.showCodeCells || t.cell.cellKind !== eu.Code) && e.unshift(t), t = t.parent;
    return e;
  }
  dispose() {
    this._disposables.dispose();
  }
};
Kwa = re([Aj(1, qt)], Kwa);
var iik = class {
    constructor() {
      this._collator = new k9e(rn, () => new Intl.Collator(void 0, {
        numeric: !0
      }));
    }
    compareByPosition(e, t) {
      return e.index - t.index;
    }
    compareByType(e, t) {
      return e.cell.cellKind - t.cell.cellKind || this._collator.value.compare(e.label, t.label);
    }
    compareByName(e, t) {
      return this._collator.value.compare(e.label, t.label);
    }
  },
  bEr = class {
    constructor(e, t, n, i, r, s, o, a) {
      this._editor = e, this._target = t, this._themeService = n, this._editorService = i, this._instantiationService = r, this._configurationService = s, this._languageFeaturesService = o, this._notebookExecutionStateService = a, this.outlineKind = "notebookCells", this._disposables = new We(), this._modelDisposables = new We(), this._dataSourceDisposables = new We(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this.delayerRecomputeState = this._disposables.add(new bg(300)), this.delayerRecomputeActive = this._disposables.add(new bg(200)), this.delayerRecomputeSymbols = this._disposables.add(new bg(2e3)), this.outlineShowCodeCells = this._configurationService.getValue(Kr.outlineShowCodeCells), this.outlineShowCodeCellSymbols = this._configurationService.getValue(Kr.outlineShowCodeCellSymbols), this.outlineShowMarkdownHeadersOnly = this._configurationService.getValue(Kr.outlineShowMarkdownHeadersOnly), this.initializeOutline();
      const c = new nik(),
        l = [this._instantiationService.createInstance(Gwa, this._editor.getControl(), this._target)],
        u = new iik(),
        h = {
          collapseByDefault: this._target === 2 || this._target === 1 && this._configurationService.getValue("outline.collapseItems") === "alwaysCollapse",
          expandOnlyOnTwistieClick: !0,
          multipleSelectionSupport: !1,
          accessibilityProvider: new eik(),
          identityProvider: {
            getId: p => p.cell.uri.toString()
          },
          keyboardNavigationLabelProvider: new tik()
        };
      this.config = {
        treeDataSource: this._treeDataSource,
        quickPickDataSource: this._quickPickDataSource,
        breadcrumbsDataSource: this._breadcrumbsDataSource,
        delegate: c,
        renderers: l,
        comparator: u,
        options: h
      };
    }
    get activeElement() {
      if (this.checkDelayer(), this._target === 1) return this.config.treeDataSource.getActiveEntry();
      console.error("activeElement should not be called outside of the OutlinePane");
    }
    get entries() {
      return this.checkDelayer(), this._outlineDataSourceReference?.object?.entries ?? [];
    }
    get uri() {
      return this._outlineDataSourceReference?.object?.uri;
    }
    get isEmpty() {
      return this._outlineDataSourceReference?.object?.entries ? !this._outlineDataSourceReference.object.entries.some(e => !qwa(e, this.outlineShowMarkdownHeadersOnly, this.outlineShowCodeCells, this.outlineShowCodeCellSymbols)) : !0;
    }
    checkDelayer() {
      this.delayerRecomputeState.isTriggered() && (this.delayerRecomputeState.cancel(), this.recomputeState());
    }
    initializeOutline() {
      this.setDataSources(), this.setModelListeners(), this._disposables.add(this._editor.onDidChangeModel(() => {
        this.setDataSources(), this.setModelListeners(), this.computeSymbols();
      })), this._disposables.add(this._languageFeaturesService.documentSymbolProvider.onDidChange(() => {
        this.delayedComputeSymbols();
      })), this._disposables.add(this._editor.onDidChangeSelection(() => {
        this.delayedRecomputeActive();
      })), this._disposables.add(this._configurationService.onDidChangeConfiguration(e => {
        (e.affectsConfiguration(Kr.outlineShowMarkdownHeadersOnly) || e.affectsConfiguration(Kr.outlineShowCodeCells) || e.affectsConfiguration(Kr.outlineShowCodeCellSymbols) || e.affectsConfiguration(Kr.breadcrumbsShowCodeCells)) && (this.outlineShowCodeCells = this._configurationService.getValue(Kr.outlineShowCodeCells), this.outlineShowCodeCellSymbols = this._configurationService.getValue(Kr.outlineShowCodeCellSymbols), this.outlineShowMarkdownHeadersOnly = this._configurationService.getValue(Kr.outlineShowMarkdownHeadersOnly), this.delayedRecomputeState());
      })), this._disposables.add(this._notebookExecutionStateService.onDidChangeExecution(e => {
        e.type === Wz.cell && this._editor.textModel && e.affectsNotebook(this._editor.textModel?.uri) && this.delayedRecomputeState();
      })), this._disposables.add(this._configurationService.onDidChangeConfiguration(e => {
        e.affectsConfiguration(Kr.outlineShowCodeCellSymbols) && (this.outlineShowCodeCellSymbols = this._configurationService.getValue(Kr.outlineShowCodeCellSymbols), this.computeSymbols());
      })), this._disposables.add(this._themeService.onDidFileIconThemeChange(() => {
        this._onDidChange.fire({});
      })), this.recomputeState();
    }
    setDataSources() {
      const e = this._editor.getControl();
      this._outlineDataSourceReference?.dispose(), this._dataSourceDisposables.clear(), e?.hasModel() ? (this._outlineDataSourceReference = this._dataSourceDisposables.add(this._instantiationService.invokeFunction(t => t.get(Ska).getOrCreate(e))), this._dataSourceDisposables.add(this._outlineDataSourceReference.object.onDidChange(() => {
        this._onDidChange.fire({});
      }))) : this._outlineDataSourceReference = void 0, this._treeDataSource = this._dataSourceDisposables.add(this._instantiationService.createInstance(zwa, this._outlineDataSourceReference)), this._quickPickDataSource = this._dataSourceDisposables.add(this._instantiationService.createInstance(Vwa, this._outlineDataSourceReference)), this._breadcrumbsDataSource = this._dataSourceDisposables.add(this._instantiationService.createInstance(Kwa, this._outlineDataSourceReference));
    }
    setModelListeners() {
      this._modelDisposables.clear(), this._editor.textModel && (this.entries.length || this.computeSymbols(), this._modelDisposables.add(this._editor.textModel.onDidChangeContent(e => {
        e.rawEvents.some(t => t.kind === xf.ChangeCellContent || t.kind === xf.ChangeCellInternalMetadata || t.kind === xf.Move || t.kind === xf.ModelChange) && this.delayedRecomputeState();
      })));
    }
    async computeSymbols(e = ur.None) {
      this._target === 1 && this.outlineShowCodeCellSymbols && this.doComputeSymbols(e);
    }
    async doComputeSymbols(e) {
      await this._outlineDataSourceReference?.object?.computeFullSymbols(e);
    }
    async delayedComputeSymbols() {
      this.delayerRecomputeState.cancel(), this.delayerRecomputeActive.cancel(), this.delayerRecomputeSymbols.trigger(() => {
        this.computeSymbols();
      });
    }
    recomputeState() {
      this._outlineDataSourceReference?.object?.recomputeState();
    }
    delayedRecomputeState() {
      this.delayerRecomputeActive.cancel(), this.delayerRecomputeState.trigger(() => {
        this.recomputeState();
      });
    }
    recomputeActive() {
      this._outlineDataSourceReference?.object?.recomputeActive();
    }
    delayedRecomputeActive() {
      this.delayerRecomputeActive.trigger(() => {
        this.recomputeActive();
      });
    }
    async reveal(e, t, n) {
      const i = {
        ...t,
        override: this._editor.input?.editorId,
        cellRevealType: 2,
        selection: e.position,
        viewState: void 0
      };
      await this._editorService.openEditor({
        resource: e.cell.uri,
        options: i
      }, n ? cb : void 0);
    }
    preview(e) {
      const t = this._editor.getControl();
      if (!t) return Ee.None;
      if (e.range) {
        const r = _t.lift(e.range);
        t.revealRangeInCenterIfOutsideViewportAsync(e.cell, r);
      } else t.revealInCenterIfOutsideViewport(e.cell);
      const n = t.deltaCellDecorations([], [{
        handle: e.cell.handle,
        options: {
          className: "nb-symbolHighlight",
          outputClassName: "nb-symbolHighlight"
        }
      }]);
      let i;
      return t.changeModelDecorations(r => {
        if (e.range) {
          const s = [{
              range: e.range,
              options: {
                description: "document-symbols-outline-range-highlight",
                className: "rangeHighlight",
                isWholeLine: !0
              }
            }],
            o = {
              ownerId: e.cell.handle,
              decorations: s
            };
          i = r.deltaDecorations([], [o]);
        }
      }), en(() => {
        t.deltaCellDecorations(n, []), i?.length && t.changeModelDecorations(r => {
          r.deltaDecorations(i, []);
        });
      });
    }
    captureViewState() {
      const e = this._editor.getControl(),
        t = e?.getEditorViewState();
      return en(() => {
        t && e?.restoreListViewState(t);
      });
    }
    dispose() {
      this._onDidChange.dispose(), this._disposables.dispose(), this._modelDisposables.dispose(), this._dataSourceDisposables.dispose(), this._outlineDataSourceReference?.dispose();
    }
  };
bEr = re([Aj(2, Gr), Aj(3, hn), Aj(4, wt), Aj(5, qt), Aj(6, sl), Aj(7, ET)], bEr);
var Ywa = class {
  constructor(e, t) {
    this._instantiationService = t;
    const n = e.registerOutlineCreator(this);
    this.dispose = () => n.dispose();
  }
  matches(e) {
    return e.getId() === Ant;
  }
  async createOutline(e, t, n) {
    var i = [];
    try {
      const o = Qnk(i, new kFt(this._instantiationService.createInstance(bEr, e, t)));
      return t === 4 && (await o.value.doComputeSymbols(n)), o.transferOut();
    } catch (o) {
      var r = o,
        s = !0;
    } finally {
      Jnk(i, r, s);
    }
  }
};
Ywa = re([Aj(0, R1t), Aj(1, wt)], Ywa), yn.as(Mu.Workbench).registerWorkbenchContribution(Ywa, 4), yn.as(gu.Configuration).registerConfiguration({
  id: "notebook",
  order: 100,
  type: "object",
  properties: {
    [Kr.outlineShowMarkdownHeadersOnly]: {
      type: "boolean",
      default: !0,
      markdownDescription: k(7967, null)
    },
    [Kr.outlineShowCodeCells]: {
      type: "boolean",
      default: !1,
      markdownDescription: k(7968, null)
    },
    [Kr.outlineShowCodeCellSymbols]: {
      type: "boolean",
      default: !0,
      markdownDescription: k(7969, null)
    },
    [Kr.breadcrumbsShowCodeCells]: {
      type: "boolean",
      default: !0,
      markdownDescription: k(7970, null)
    },
    [Kr.gotoSymbolsAllSymbols]: {
      type: "boolean",
      default: !0,
      markdownDescription: k(7971, null)
    }
  }
}), Fn.appendMenuItem(Le.ViewTitle, {
  submenu: Le.NotebookOutlineFilter,
  title: k(7972, null),
  icon: Oe.filter,
  group: "navigation",
  order: -1,
  when: he.and(he.equals("view", xj.Id), IT)
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.outline.toggleShowMarkdownHeadersOnly",
      title: k(7973, null),
      f1: !1,
      toggled: {
        condition: he.equals("config.notebook.outline.showMarkdownHeadersOnly", !0)
      },
      menu: {
        id: Le.NotebookOutlineFilter,
        group: "0_markdown_cells"
      }
    });
  }
  run(t, ...n) {
    const i = t.get(qt),
      r = i.getValue(Kr.outlineShowMarkdownHeadersOnly);
    i.updateValue(Kr.outlineShowMarkdownHeadersOnly, !r);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.outline.toggleCodeCells",
      title: k(7974, null),
      f1: !1,
      toggled: {
        condition: he.equals("config.notebook.outline.showCodeCells", !0)
      },
      menu: {
        id: Le.NotebookOutlineFilter,
        order: 1,
        group: "1_code_cells"
      }
    });
  }
  run(t, ...n) {
    const i = t.get(qt),
      r = i.getValue(Kr.outlineShowCodeCells);
    i.updateValue(Kr.outlineShowCodeCells, !r);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.outline.toggleCodeCellSymbols",
      title: k(7975, null),
      f1: !1,
      toggled: {
        condition: he.equals("config.notebook.outline.showCodeCellSymbols", !0)
      },
      menu: {
        id: Le.NotebookOutlineFilter,
        order: 2,
        group: "1_code_cells"
      }
    });
  }
  run(t, ...n) {
    const i = t.get(qt),
      r = i.getValue(Kr.outlineShowCodeCellSymbols);
    i.updateValue(Kr.outlineShowCodeCellSymbols, !r);
  }
}), I(), ut(), ni(), Sn(), dd();
var rik = {
  default: {
    [Kr.focusIndicator]: "gutter",
    [Kr.insertToolbarLocation]: "both",
    [Kr.globalToolbar]: !0,
    [Kr.cellToolbarLocation]: {
      default: "right"
    },
    [Kr.compactView]: !0,
    [Kr.showCellStatusBar]: "visible",
    [Kr.consolidatedRunButton]: !0,
    [Kr.undoRedoPerCell]: !1
  },
  jupyter: {
    [Kr.focusIndicator]: "gutter",
    [Kr.insertToolbarLocation]: "notebookToolbar",
    [Kr.globalToolbar]: !0,
    [Kr.cellToolbarLocation]: {
      default: "left"
    },
    [Kr.compactView]: !0,
    [Kr.showCellStatusBar]: "visible",
    [Kr.consolidatedRunButton]: !1,
    [Kr.undoRedoPerCell]: !0
  },
  colab: {
    [Kr.focusIndicator]: "border",
    [Kr.insertToolbarLocation]: "betweenCells",
    [Kr.globalToolbar]: !1,
    [Kr.cellToolbarLocation]: {
      default: "right"
    },
    [Kr.compactView]: !1,
    [Kr.showCellStatusBar]: "hidden",
    [Kr.consolidatedRunButton]: !0,
    [Kr.undoRedoPerCell]: !1
  }
};
async function sik(e, t) {
  const n = [];
  for (const i in t) n.push(e.updateValue(i, t[i]));
  await Promise.all(n);
}
Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.setProfile",
      title: k(7976, null)
    });
  }
  async run(e, t) {
    if (!oik(t)) return;
    const n = e.get(qt);
    return sik(n, rik[t.profile]);
  }
});
function oik(e) {
  const t = e;
  return t.profile === "colab" || t.profile === "default" || t.profile === "jupyter";
}
I(), we(), lc(), El(), ut(), Sn(), nt(), ao(), pr(), ms(), Kg(), dd(), zw(), E2e();
var Xwa = class {
  constructor(e, t) {
    this._notebookService = e, this._languageService = t, this.viewType = "*";
  }
  async provideCellStatusBarItems(e, t, n) {
    const r = this._notebookService.getNotebookTextModel(e)?.cells[t];
    if (!r) return;
    const s = [];
    let o = r.language;
    if (r.cellKind === eu.Markup) o = "markdown";else if (this._languageService.getLanguageIdByLanguageName(r.language)) o = this._languageService.getLanguageName(o) ?? o;else {
      const c = k(7894, null, r.language);
      s.push({
        text: "$(dialog-warning)",
        command: {
          id: "workbench.extensions.search",
          arguments: [`@tag:${r.language}`],
          title: "Search Extensions"
        },
        tooltip: c,
        alignment: 2,
        priority: -Number.MAX_SAFE_INTEGER + 1
      });
    }
    return s.push({
      text: `${o} $(drop-down-button)`,
      command: tBo,
      tooltip: k(7895, null),
      alignment: 2,
      priority: -Number.MAX_SAFE_INTEGER
    }), {
      items: s
    };
  }
};
Xwa = re([C(0, P_), C(1, gc)], Xwa);
var Zwa = class {
  constructor(e, t, n, i, r, s) {
    this._notebookService = e, this._notebookKernelService = t, this._languageService = n, this._configurationService = i, this._languageDetectionService = r, this._keybindingService = s, this.viewType = "*", this.cache = new $c();
  }
  async provideCellStatusBarItems(e, t, n) {
    const i = this._notebookService.getNotebookTextModel(e),
      r = i?.cells[t];
    if (!r) return;
    const s = this._configurationService.getValue("workbench.editor.languageDetectionHints");
    if (!(typeof s == "object" && s?.notebookEditors)) return;
    const a = r.uri,
      c = r.textModel?.getVersionId();
    if (!c) return;
    const l = r.cellKind === eu.Markup ? "markdown" : this._languageService.getLanguageIdByLanguageName(r.language) || r.language;
    this.cache.has(a) || this.cache.set(a, {
      cellLanguage: l,
      updateTimestamp: 0,
      contentVersion: 1
    });
    const u = this.cache.get(a);
    if (u.cellLanguage !== l || u.updateTimestamp < Date.now() - 1e3 && u.contentVersion !== c) {
      u.updateTimestamp = Date.now(), u.cellLanguage = l, u.contentVersion = c;
      const p = this._notebookKernelService.getSelectedOrSuggestedKernel(i);
      if (p) {
        const g = [...p.supportedLanguages, "markdown"];
        u.guess = await this._languageDetectionService.detectLanguage(r.uri, g);
      }
    }
    const h = [];
    if (u.guess && l !== u.guess) {
      const p = this._languageService.getLanguageName(u.guess) || u.guess;
      let g = k(7896, null, p);
      const v = this._keybindingService.lookupKeybinding(Bar)?.getLabel();
      v && (g += ` (${v})`), h.push({
        text: "$(lightbulb-autofix)",
        command: Bar,
        tooltip: g,
        alignment: 2,
        priority: -Number.MAX_SAFE_INTEGER + 1
      });
    }
    return {
      items: h
    };
  }
};
Zwa = re([C(0, P_), C(1, ZF), C(2, gc), C(3, qt), C(4, Ape), C(5, Yr)], Zwa);
var Qwa = class extends Ee {
  constructor(e, t) {
    super(), [Xwa, Zwa].forEach(i => {
      this._register(t.registerCellStatusBarItemProvider(e.createInstance(i)));
    });
  }
};
Qwa = re([C(0, wt), C(1, I_r)], Qwa), yn.as(Mu.Workbench).registerWorkbenchContribution(Qwa, 3), I(), gn(), Lr(), we(), I(), Dfe(), Ct(), we(), Ir(), DEe();
var ZIm = class extends Ee {
    constructor(e) {
      super(), this._notebookEditor = e, this._onDidChangeVisibleCells = this._register(new be()), this.onDidChangeVisibleCells = this._onDidChangeVisibleCells.event, this._viewModelDisposables = this._register(new We()), this._visibleCells = [], this._register(this._notebookEditor.onDidChangeVisibleRanges(this._updateVisibleCells, this)), this._register(this._notebookEditor.onDidChangeModel(this._onModelChange, this)), this._updateVisibleCells();
    }
    get visibleCells() {
      return this._visibleCells;
    }
    _onModelChange() {
      this._viewModelDisposables.clear(), this._notebookEditor.hasModel() && this._viewModelDisposables.add(this._notebookEditor.onDidChangeViewCells(() => this.updateEverything())), this.updateEverything();
    }
    updateEverything() {
      this._onDidChangeVisibleCells.fire({
        added: [],
        removed: Array.from(this._visibleCells)
      }), this._visibleCells = [], this._updateVisibleCells();
    }
    _updateVisibleCells() {
      if (!this._notebookEditor.hasModel()) return;
      const e = cne(this._notebookEditor.visibleRanges).map(o => this._notebookEditor.cellAt(o)).filter(Pl),
        t = new Set(e.map(o => o.handle)),
        n = new Set(this._visibleCells.map(o => o.handle)),
        i = Rvn(n, t),
        r = i.added.map(o => this._notebookEditor.getCellByHandle(o)).filter(Pl),
        s = i.removed.map(o => this._notebookEditor.getCellByHandle(o)).filter(Pl);
      this._visibleCells = e, this._onDidChangeVisibleCells.fire({
        added: r,
        removed: s
      });
    }
  },
  eXn = class extends Ee {
    constructor(e, t) {
      super(), this._notebookEditor = e, this._notebookCellStatusBarService = t, this._visibleCells = new Map(), this._observer = this._register(new ZIm(this._notebookEditor)), this._register(this._observer.onDidChangeVisibleCells(this._updateVisibleCells, this)), this._updateEverything(), this._register(this._notebookCellStatusBarService.onDidChangeProviders(this._updateEverything, this)), this._register(this._notebookCellStatusBarService.onDidChangeItems(this._updateEverything, this));
    }
    _updateEverything() {
      const e = this._observer.visibleCells.filter(s => !this._visibleCells.has(s.handle)),
        t = new Set(this._observer.visibleCells.map(s => s.handle)),
        n = Array.from(this._visibleCells.keys()),
        i = n.filter(s => !t.has(s)),
        r = n.filter(s => t.has(s));
      this._updateVisibleCells({
        added: e,
        removed: i.map(s => ({
          handle: s
        }))
      }), r.forEach(s => this._visibleCells.get(s)?.update());
    }
    _updateVisibleCells(e) {
      const t = this._notebookEditor.getViewModel();
      if (t) {
        for (const n of e.added) {
          const i = new aik(t, n, this._notebookCellStatusBarService);
          this._visibleCells.set(n.handle, i);
        }
        for (const n of e.removed) this._visibleCells.get(n.handle)?.dispose(), this._visibleCells.delete(n.handle);
      }
    }
    dispose() {
      super.dispose(), this._visibleCells.forEach(e => e.dispose()), this._visibleCells.clear();
    }
  };
eXn.id = "workbench.notebook.statusBar.contributed", eXn = re([C(1, I_r)], eXn);
var aik = class extends Ee {
  constructor(e, t, n) {
    super(), this._notebookViewModel = e, this._cell = t, this._notebookCellStatusBarService = n, this._currentItemIds = [], this._currentItemLists = [], this._isDisposed = !1, this._updateThrottler = this._register(new LW()), this._register(en(() => this._activeToken?.dispose(!0))), this._updateSoon(), this._register(this._cell.model.onDidChangeContent(() => this._updateSoon())), this._register(this._cell.model.onDidChangeLanguage(() => this._updateSoon())), this._register(this._cell.model.onDidChangeMetadata(() => this._updateSoon())), this._register(this._cell.model.onDidChangeInternalMetadata(() => this._updateSoon())), this._register(this._cell.model.onDidChangeOutputs(() => this._updateSoon()));
  }
  update() {
    this._updateSoon();
  }
  _updateSoon() {
    setTimeout(() => {
      this._isDisposed || this._updateThrottler.queue(() => this._update());
    }, 0);
  }
  async _update() {
    const e = this._notebookViewModel.getCellIndex(this._cell),
      t = this._notebookViewModel.notebookDocument.uri,
      n = this._notebookViewModel.notebookDocument.viewType;
    this._activeToken?.dispose(!0);
    const i = this._activeToken = new So(),
      r = await this._notebookCellStatusBarService.getStatusBarItemsForCell(t, e, n, i.token);
    if (i.token.isCancellationRequested) {
      r.forEach(a => a.dispose && a.dispose());
      return;
    }
    const s = r.map(a => a.items).flat(),
      o = this._notebookViewModel.deltaCellStatusBarItems(this._currentItemIds, [{
        handle: this._cell.handle,
        items: s
      }]);
    this._currentItemLists.forEach(a => a.dispose && a.dispose()), this._currentItemLists = r, this._currentItemIds = o;
  }
  dispose() {
    super.dispose(), this._isDisposed = !0, this._activeToken?.dispose(!0), this._notebookViewModel.deltaCellStatusBarItems(this._currentItemIds, [{
      handle: this._cell.handle,
      items: []
    }]), this._currentItemLists.forEach(e => e.dispose && e.dispose());
  }
};
Tj(eXn.id, eXn), I(), gn(), we(), qn(), ut(), Sn(), nt(), us(), Ar(), dd(), zw();
function iMt(e, t = !0) {
  if (t && e < 1e3) return `${e}ms`;
  const n = Math.floor(e / 1e3 / 60),
    i = Math.floor(e / 1e3) % 60,
    r = Math.floor(e % 1e3 / 100);
  return n > 0 ? `${n}m ${i}.${r}s` : `${i}.${r}s`;
}
var Jwa = class extends Ee {
    constructor(e, t) {
      super(), this._notebookEditor = e, this._itemFactory = t, this._visibleCells = new Map(), this._observer = this._register(new ZIm(this._notebookEditor)), this._register(this._observer.onDidChangeVisibleCells(this._updateVisibleCells, this)), this._updateEverything();
    }
    _updateEverything() {
      this._visibleCells.forEach(Oo), this._visibleCells.clear(), this._updateVisibleCells({
        added: this._observer.visibleCells,
        removed: []
      });
    }
    _updateVisibleCells(e) {
      const t = this._notebookEditor.getViewModel();
      if (t) {
        for (const n of e.removed) this._visibleCells.get(n.handle)?.dispose(), this._visibleCells.delete(n.handle);
        for (const n of e.added) this._visibleCells.set(n.handle, this._itemFactory(t, n));
      }
    }
    dispose() {
      super.dispose(), this._visibleCells.forEach(Oo), this._visibleCells.clear();
    }
  },
  rMt = class extends Ee {
    constructor(e, t) {
      super(), this._register(new Jwa(e, (n, i) => t.createInstance(tXn, n, i)));
    }
  };
rMt.id = "workbench.notebook.statusBar.execState", rMt = re([C(1, wt)], rMt), Tj(rMt.id, rMt);
var tXn = class extends Ee {
  constructor(e, t, n) {
    super(), this._notebookViewModel = e, this._cell = t, this._executionStateService = n, this._currentItemIds = [], this._clearExecutingStateTimer = this._register(new on()), this._update(), this._register(this._executionStateService.onDidChangeExecution(i => {
      i.type === Wz.cell && i.affectsCell(this._cell.uri) && this._update();
    })), this._register(this._cell.model.onDidChangeInternalMetadata(() => this._update()));
  }
  async _update() {
    const e = this._getItemsForCell();
    Array.isArray(e) && (this._currentItemIds = this._notebookViewModel.deltaCellStatusBarItems(this._currentItemIds, [{
      handle: this._cell.handle,
      items: e
    }]));
  }
  _getItemsForCell() {
    const e = this._executionStateService.getCellExecution(this._cell.uri);
    if (e?.state === R1.Executing && typeof this._showedExecutingStateTime != "number") this._showedExecutingStateTime = Date.now();else if (e?.state !== R1.Executing && typeof this._showedExecutingStateTime == "number") {
      const n = tXn.MIN_SPINNER_TIME - (Date.now() - this._showedExecutingStateTime);
      if (n > 0) {
        this._clearExecutingStateTimer.value || (this._clearExecutingStateTimer.value = nl(() => {
          this._showedExecutingStateTime = void 0, this._clearExecutingStateTimer.clear(), this._update();
        }, n));
        return;
      } else this._showedExecutingStateTime = void 0;
    }
    return this._getItemForState(e, this._cell.internalMetadata);
  }
  _getItemForState(e, t) {
    const n = e?.state,
      {
        lastRunSuccess: i
      } = t;
    return !n && i ? [{
      text: `$(${B1m.id})`,
      color: jS(QJS),
      tooltip: k(7887, null),
      alignment: 1,
      priority: Number.MAX_SAFE_INTEGER
    }] : !n && i === !1 ? [{
      text: `$(${U1m.id})`,
      color: jS(eek),
      tooltip: k(7888, null),
      alignment: 1,
      priority: Number.MAX_SAFE_INTEGER
    }] : n === R1.Pending || n === R1.Unconfirmed ? [{
      text: `$(${$1m.id})`,
      tooltip: k(7889, null),
      alignment: 1,
      priority: Number.MAX_SAFE_INTEGER
    }] : n === R1.Executing ? [{
      text: `$(${(e?.didPause ? $Ge : Ft.modify($Ge, "spin")).id})`,
      tooltip: k(7890, null),
      alignment: 1,
      priority: Number.MAX_SAFE_INTEGER
    }] : [];
  }
  dispose() {
    super.dispose(), this._notebookViewModel.deltaCellStatusBarItems(this._currentItemIds, [{
      handle: this._cell.handle,
      items: []
    }]);
  }
};
tXn.MIN_SPINNER_TIME = 500, tXn = re([C(2, ET)], tXn);
var sMt = class extends Ee {
  constructor(e, t) {
    super(), this._register(new Jwa(e, (n, i) => t.createInstance(nXn, n, i)));
  }
};
sMt.id = "workbench.notebook.statusBar.execTimer", sMt = re([C(1, wt)], sMt), Tj(sMt.id, sMt);