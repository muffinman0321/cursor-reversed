var HJS = 21,
  $Tr = 8,
  WJS = class {
    constructor(e, t, n, i) {
      this.notebookEditor = e, this.editorToolbar = t, this.goToMenu = n, this.instantiationService = i;
    }
    actionProvider(e, t) {
      if (e.id === lxe) return this.instantiationService.createInstance(jRt, e, this.notebookEditor, t);
      if (e instanceof iv) return this.instantiationService.createInstance(tka, e, {
        hoverDelegate: t.hoverDelegate
      });
      if (e instanceof d2 && e.item.submenu.id === Le.NotebookCellExecuteGoTo.id) return this.instantiationService.createInstance(Unn, e, {
        hoverDelegate: t.hoverDelegate
      }, !0, {
        getActions: () => this.goToMenu.getActions().find(([n]) => n === "navigation/execute")?.[1] ?? []
      }, this.actionProvider.bind(this));
    }
    calculateActions(e) {
      const t = this.editorToolbar.primaryActions,
        n = this.editorToolbar.secondaryActions,
        i = cEm(t, n, e);
      return {
        primaryActions: i.primaryActions.map(r => r.action),
        secondaryActions: i.secondaryActions
      };
    }
  },
  GJS = class {
    constructor(e, t, n, i) {
      this.notebookEditor = e, this.editorToolbar = t, this.goToMenu = n, this.instantiationService = i;
    }
    actionProvider(e, t) {
      if (e.id === lxe) return this.instantiationService.createInstance(jRt, e, this.notebookEditor, t);
      if (e instanceof iv) return this.instantiationService.createInstance(V3, e, {
        hoverDelegate: t.hoverDelegate
      });
      if (e instanceof d2) return e.item.submenu.id === Le.NotebookCellExecuteGoTo.id ? this.instantiationService.createInstance(Unn, e, {
        hoverDelegate: t.hoverDelegate
      }, !1, {
        getActions: () => this.goToMenu.getActions().find(([n]) => n === "navigation/execute")?.[1] ?? []
      }, this.actionProvider.bind(this)) : this.instantiationService.createInstance(qMe, e, {
        hoverDelegate: t.hoverDelegate
      });
    }
    calculateActions(e) {
      const t = this.editorToolbar.primaryActions,
        n = this.editorToolbar.secondaryActions,
        i = cEm(t, n, e);
      return {
        primaryActions: i.primaryActions.map(r => r.action),
        secondaryActions: i.secondaryActions
      };
    }
  },
  jJS = class {
    constructor(e, t, n, i) {
      this.notebookEditor = e, this.editorToolbar = t, this.goToMenu = n, this.instantiationService = i;
    }
    actionProvider(e, t) {
      if (e.id === lxe) return this.instantiationService.createInstance(jRt, e, this.notebookEditor, t);
      const n = this.editorToolbar.primaryActions.find(i => i.action.id === e.id);
      return !n || n.renderLabel ? e instanceof iv ? this.instantiationService.createInstance(tka, e, {
        hoverDelegate: t.hoverDelegate
      }) : e instanceof d2 && e.item.submenu.id === Le.NotebookCellExecuteGoTo.id ? this.instantiationService.createInstance(Unn, e, {
        hoverDelegate: t.hoverDelegate
      }, !0, {
        getActions: () => this.goToMenu.getActions().find(([i]) => i === "navigation/execute")?.[1] ?? []
      }, this.actionProvider.bind(this)) : void 0 : e instanceof iv ? this.instantiationService.createInstance(V3, e, {
        hoverDelegate: t.hoverDelegate
      }) : e instanceof d2 ? e.item.submenu.id === Le.NotebookCellExecuteGoTo.id ? this.instantiationService.createInstance(Unn, e, {
        hoverDelegate: t.hoverDelegate
      }, !1, {
        getActions: () => this.goToMenu.getActions().find(([i]) => i === "navigation/execute")?.[1] ?? []
      }, this.actionProvider.bind(this)) : this.instantiationService.createInstance(qMe, e, {
        hoverDelegate: t.hoverDelegate
      }) : void 0;
    }
    calculateActions(e) {
      const t = this.editorToolbar.primaryActions,
        n = this.editorToolbar.secondaryActions,
        i = $JS(t, n, e);
      return {
        primaryActions: i.primaryActions.map(r => r.action),
        secondaryActions: i.secondaryActions
      };
    }
  },
  mka = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this.notebookEditor = e, this.contextKeyService = t, this.notebookOptions = n, this.domNode = i, this.instantiationService = r, this.configurationService = s, this.contextMenuService = o, this.menuService = a, this.editorService = c, this.keybindingService = l, this.experimentService = u, this._useGlobalToolbar = !1, this._renderLabel = 0, this._visible = !1, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._dimension = null, this._deferredActionUpdate = this._register(new on()), this._primaryActions = [], this._secondaryActions = [], this._buildBody(), this._register(It.debounce(this.editorService.onDidActiveEditorChange, (h, p) => h, 200)(this._updatePerEditorChange, this)), this._registerNotebookActionsToolbar(), this._register(Yt(this.domNode, On.CONTEXT_MENU, h => {
        const p = new sb(Ii(this.domNode), h);
        this.contextMenuService.showContextMenu({
          menuId: Le.NotebookToolbarContext,
          getAnchor: () => p
        });
      }));
    }
    get primaryActions() {
      return this._primaryActions;
    }
    get secondaryActions() {
      return this._secondaryActions;
    }
    set visible(e) {
      this._visible !== e && (this._visible = e, this._onDidChangeVisibility.fire(e));
    }
    get useGlobalToolbar() {
      return this._useGlobalToolbar;
    }
    _buildBody() {
      this._notebookTopLeftToolbarContainer = document.createElement("div"), this._notebookTopLeftToolbarContainer.classList.add("notebook-toolbar-left"), this._leftToolbarScrollable = new JO(this._notebookTopLeftToolbarContainer, {
        vertical: u1.Hidden,
        horizontal: u1.Visible,
        horizontalScrollbarSize: 3,
        useShadows: !1,
        scrollYToX: !0
      }), this._register(this._leftToolbarScrollable), Ze(this.domNode, this._leftToolbarScrollable.getDomNode()), this._notebookTopRightToolbarContainer = document.createElement("div"), this._notebookTopRightToolbarContainer.classList.add("notebook-toolbar-right"), Ze(this.domNode, this._notebookTopRightToolbarContainer);
    }
    _updatePerEditorChange() {
      if (this.editorService.activeEditorPane?.getId() === Ant && this.editorService.activeEditorPane.getControl() === this.notebookEditor) {
        this._showNotebookActionsinEditorToolbar();
        return;
      }
    }
    _registerNotebookActionsToolbar() {
      this._notebookGlobalActionsMenu = this._register(this.menuService.createMenu(this.notebookEditor.creationOptions.menuIds.notebookToolbar, this.contextKeyService)), this._executeGoToActionsMenu = this._register(this.menuService.createMenu(Le.NotebookCellExecuteGoTo, this.contextKeyService)), this._useGlobalToolbar = this.notebookOptions.getDisplayOptions().globalToolbar, this._renderLabel = this._convertConfiguration(this.configurationService.getValue(Kr.globalToolbarShowLabel)), this._updateStrategy();
      const e = {
          ui: !0,
          notebookEditor: this.notebookEditor,
          source: "notebookToolbar"
        },
        t = (o, a) => {
          if (o.id === lxe) return this.instantiationService.createInstance(jRt, o, this.notebookEditor, a);
          if (this._renderLabel !== 1) {
            const c = this._primaryActions.find(l => l.action.id === o.id);
            return c && c.renderLabel ? o instanceof iv ? this.instantiationService.createInstance(tka, o, {
              hoverDelegate: a.hoverDelegate
            }) : void 0 : o instanceof iv ? this.instantiationService.createInstance(V3, o, {
              hoverDelegate: a.hoverDelegate
            }) : void 0;
          } else return o instanceof iv ? this.instantiationService.createInstance(V3, o, {
            hoverDelegate: a.hoverDelegate
          }) : void 0;
        },
        n = this._register(this.instantiationService.createInstance(Lue, "element", {
          instantHover: !0
        }, {}));
      n.setInstantHoverTimeLimit(600);
      const i = {
        hiddenItemStrategy: 1,
        resetMenu: Le.NotebookToolbar,
        actionViewItemProvider: (o, a) => this._strategy.actionProvider(o, a),
        getKeyBinding: o => this.keybindingService.lookupKeybinding(o.id),
        renderDropdownAsChildElement: !0,
        hoverDelegate: n
      };
      this._notebookLeftToolbar = this.instantiationService.createInstance(MI, this._notebookTopLeftToolbarContainer, i), this._register(this._notebookLeftToolbar), this._notebookLeftToolbar.context = e, this._notebookRightToolbar = new yve(this._notebookTopRightToolbarContainer, this.contextMenuService, {
        getKeyBinding: o => this.keybindingService.lookupKeybinding(o.id),
        actionViewItemProvider: t,
        renderDropdownAsChildElement: !0,
        hoverDelegate: n
      }), this._register(this._notebookRightToolbar), this._notebookRightToolbar.context = e, this._showNotebookActionsinEditorToolbar();
      let r = !1,
        s;
      this._register(this._notebookGlobalActionsMenu.onDidChange(() => {
        if (r) {
          s = () => this._showNotebookActionsinEditorToolbar();
          return;
        }
        this.notebookEditor.isVisible && this._showNotebookActionsinEditorToolbar();
      })), this._register(this._notebookLeftToolbar.onDidChangeDropdownVisibility(o => {
        r = o, s && !o && (setTimeout(() => {
          s?.();
        }, 0), s = void 0);
      })), this._register(this.notebookOptions.onDidChangeOptions(o => {
        o.globalToolbar !== void 0 && (this._useGlobalToolbar = this.notebookOptions.getDisplayOptions().globalToolbar, this._showNotebookActionsinEditorToolbar());
      })), this._register(this.configurationService.onDidChangeConfiguration(o => {
        if (o.affectsConfiguration(Kr.globalToolbarShowLabel)) {
          this._renderLabel = this._convertConfiguration(this.configurationService.getValue(Kr.globalToolbarShowLabel)), this._updateStrategy(), this._notebookLeftToolbar.getElement().remove(), this._notebookLeftToolbar.dispose(), this._notebookLeftToolbar = this.instantiationService.createInstance(MI, this._notebookTopLeftToolbarContainer, i), this._register(this._notebookLeftToolbar), this._notebookLeftToolbar.context = e, this._showNotebookActionsinEditorToolbar();
          return;
        }
      })), this.experimentService && this.experimentService.getTreatment("nbtoolbarineditor").then(o => {
        o !== void 0 && this._useGlobalToolbar !== o && (this._useGlobalToolbar = o, this._showNotebookActionsinEditorToolbar());
      });
    }
    _updateStrategy() {
      switch (this._renderLabel) {
        case 0:
          this._strategy = new WJS(this.notebookEditor, this, this._executeGoToActionsMenu, this.instantiationService);
          break;
        case 1:
          this._strategy = new GJS(this.notebookEditor, this, this._executeGoToActionsMenu, this.instantiationService);
          break;
        case 2:
          this._strategy = new jJS(this.notebookEditor, this, this._executeGoToActionsMenu, this.instantiationService);
          break;
      }
    }
    _convertConfiguration(e) {
      switch (e) {
        case !0:
          return 0;
        case !1:
          return 1;
        case "always":
          return 0;
        case "never":
          return 1;
        case "dynamic":
          return 2;
      }
    }
    _showNotebookActionsinEditorToolbar() {
      if (!this.notebookEditor.hasModel()) {
        this._deferredActionUpdate.clear(), this.visible = !1;
        return;
      }
      this._deferredActionUpdate.value || (this._useGlobalToolbar ? this._deferredActionUpdate.value = nl(async () => {
        await this._setNotebookActions(), this.visible = !0, this._deferredActionUpdate.clear();
      }, 50) : (this.domNode.style.display = "none", this._deferredActionUpdate.clear(), this.visible = !1));
    }
    async _setNotebookActions() {
      const e = this._notebookGlobalActionsMenu.getActions({
        shouldForwardArgs: !0,
        renderShortTitle: !0
      });
      this.domNode.style.display = "flex";
      const t = e.filter(o => /^navigation/.test(o[0])),
        n = [];
      t.sort((o, a) => o[0] === "navigation" ? 1 : a[0] === "navigation" ? -1 : 0).forEach((o, a) => {
        n.push(...o[1]), a < t.length - 1 && n.push(new Jc());
      });
      const i = e.find(o => /^status/.test(o[0])),
        r = i ? i[1] : [],
        s = e.filter(o => !/^navigation/.test(o[0]) && !/^status/.test(o[0])).reduce((o, a) => (o.push(...a[1]), o), []);
      this._notebookLeftToolbar.setActions([], []), this._primaryActions = n.map(o => ({
        action: o,
        size: o instanceof Jc ? 1 : 0,
        renderLabel: !0,
        visible: !0
      })), this._notebookLeftToolbar.setActions(n, s), this._secondaryActions = s, this._notebookRightToolbar.setActions(r, []), this._secondaryActions = s, this._dimension && this._dimension.width >= 0 && this._dimension.height >= 0 && this._cacheItemSizes(this._notebookLeftToolbar), this._computeSizes();
    }
    _cacheItemSizes(e) {
      for (let t = 0; t < e.getItemsLength(); t++) {
        const n = e.getItemAction(t);
        if (n && n.id !== "toolbar.toggle.more") {
          const i = this._primaryActions.find(r => r.action.id === n.id);
          i && (i.size = e.getItemWidth(t));
        }
      }
    }
    _computeSizes() {
      const e = this._notebookLeftToolbar,
        t = this._notebookRightToolbar;
      if (e && t && this._dimension && this._dimension.height >= 0 && this._dimension.width >= 0) {
        if (this._primaryActions.length === 0 && e.getItemsLength() !== this._primaryActions.length && this._cacheItemSizes(this._notebookLeftToolbar), this._primaryActions.length === 0) return;
        const n = (t.getItemsLength() ? t.getItemWidth(0) : 0) + $Tr,
          i = this._dimension.width - n - ($Tr + HJS) - $Tr - $Tr,
          r = this._strategy.calculateActions(i);
        this._notebookLeftToolbar.setActions(r.primaryActions, r.secondaryActions);
      }
    }
    layout(e) {
      this._dimension = e, this._useGlobalToolbar ? this.domNode.style.display = "flex" : this.domNode.style.display = "none", this._computeSizes();
    }
    dispose() {
      this._notebookLeftToolbar.context = void 0, this._notebookRightToolbar.context = void 0, this._notebookLeftToolbar.dispose(), this._notebookRightToolbar.dispose(), this._notebookLeftToolbar = null, this._notebookRightToolbar = null, this._deferredActionUpdate.clear(), super.dispose();
    }
  };
mka = re([C(4, wt), C(5, qt), C(6, Jo), C(7, hu), C(8, hn), C(9, Yr), C(10, izn)], mka), I(), Jt(), we(), dn(), Kg(), mc();
var gka = class {
  constructor(e, t, n, i, r) {
    this._editor = e, this._notebookKernelService = t, this._extensionService = i, this._notebookExecutionStateService = r, this._disposables = new We(), this._viewModelDisposables = new We(), this._cellOutputsListeners = new We(), this._selectedKernelDisposables = new We(), this._notebookKernel = ySa.bindTo(n), this._notebookKernelCount = lTr.bindTo(n), this._notebookKernelSelected = nZS.bindTo(n), this._interruptibleKernel = UGe.bindTo(n), this._hasVariableProvider = uTr.bindTo(n), this._someCellRunning = BRt.bindTo(n), this._kernelRunning = FGe.bindTo(n), this._useConsolidatedOutputButton = mSa.bindTo(n), this._hasOutputs = A1m.bindTo(n), this._viewType = QXS.bindTo(n), this._missingKernelExtension = x1m.bindTo(n), this._notebookKernelSourceCount = SSa.bindTo(n), this._cellToolbarLocation = ZXS.bindTo(n), this._lastCellFailed = oTr.bindTo(n), this._handleDidChangeModel(), this._updateForNotebookOptions(), this._disposables.add(e.onDidChangeModel(this._handleDidChangeModel, this)), this._disposables.add(t.onDidAddKernel(this._updateKernelContext, this)), this._disposables.add(t.onDidChangeSelectedNotebooks(this._updateKernelContext, this)), this._disposables.add(t.onDidChangeSourceActions(this._updateKernelContext, this)), this._disposables.add(e.notebookOptions.onDidChangeOptions(this._updateForNotebookOptions, this)), this._disposables.add(i.onDidChangeExtensions(this._updateForInstalledExtension, this)), this._disposables.add(r.onDidChangeExecution(this._updateForExecution, this)), this._disposables.add(r.onDidChangeLastRunFailState(this._updateForLastRunFailState, this));
  }
  dispose() {
    this._disposables.dispose(), this._viewModelDisposables.dispose(), this._selectedKernelDisposables.dispose(), this._cellOutputsListeners.dispose(), this._notebookKernelCount.reset(), this._notebookKernelSourceCount.reset(), this._interruptibleKernel.reset(), this._hasVariableProvider.reset(), this._someCellRunning.reset(), this._kernelRunning.reset(), this._viewType.reset();
  }
  _handleDidChangeModel() {
    if (this._updateKernelContext(), this._updateForNotebookOptions(), this._viewModelDisposables.clear(), this._cellOutputsListeners.clear(), !this._editor.hasModel()) return;
    const e = () => {
        let r = !1;
        if (this._editor.hasModel()) {
          for (let s = 0; s < this._editor.getLength(); s++) if (this._editor.cellAt(s).outputsViewModels.length > 0) {
            r = !0;
            break;
          }
        }
        this._hasOutputs.set(r);
      },
      t = this._viewModelDisposables.add(new We()),
      n = r => r.model.onDidChangeOutputs(() => {
        t.clear(), t.add(E_(Ii(this._editor.getDomNode()), () => {
          e();
        }));
      }),
      i = () => {
        if (this._cellOutputsListeners.clear(), !!this._editor.hasModel()) for (let r = 0; r < this._editor.getLength(); r++) this._cellOutputsListeners.add(n(this._editor.cellAt(r)));
      };
    i(), e(), this._updateForInstalledExtension(), this._viewModelDisposables.add(this._editor.onDidChangeViewCells(() => {
      i();
    })), this._viewType.set(this._editor.textModel.viewType);
  }
  _updateForExecution(e) {
    if (this._editor.textModel) {
      const t = this._notebookExecutionStateService.getExecution(this._editor.textModel.uri),
        n = this._notebookExecutionStateService.getCellExecutionsForNotebook(this._editor.textModel.uri);
      this._kernelRunning.set(n.length > 0 || !!t), e.type === Wz.cell && this._someCellRunning.set(n.length > 0);
    } else this._kernelRunning.set(!1), e.type === Wz.cell && this._someCellRunning.set(!1);
  }
  _updateForLastRunFailState(e) {
    e.notebook === this._editor.textModel?.uri && this._lastCellFailed.set(e.visible);
  }
  async _updateForInstalledExtension() {
    if (!this._editor.hasModel()) return;
    const e = this._editor.textModel.viewType,
      t = mXh.get(e);
    this._missingKernelExtension.set(!!t && !(await this._extensionService.getExtension(t)));
  }
  _updateKernelContext() {
    if (!this._editor.hasModel()) {
      this._notebookKernelCount.reset(), this._notebookKernelSourceCount.reset(), this._interruptibleKernel.reset(), this._hasVariableProvider.reset();
      return;
    }
    const {
        selected: e,
        all: t
      } = this._notebookKernelService.getMatchingKernel(this._editor.textModel),
      n = this._notebookKernelService.getSourceActions(this._editor.textModel, this._editor.scopedContextKeyService);
    this._notebookKernelCount.set(t.length), this._notebookKernelSourceCount.set(n.length), this._interruptibleKernel.set(e?.implementsInterrupt ?? !1), this._hasVariableProvider.set(e?.hasVariableProvider ?? !1), this._notebookKernelSelected.set(!!e), this._notebookKernel.set(e?.id ?? ""), this._selectedKernelDisposables.clear(), e && this._selectedKernelDisposables.add(e.onDidChange(() => {
      this._interruptibleKernel.set(e?.implementsInterrupt ?? !1);
    }));
  }
  _updateForNotebookOptions() {
    const e = this._editor.notebookOptions.getDisplayOptions();
    this._useConsolidatedOutputButton.set(e.consolidatedOutputButton), this._cellToolbarLocation.set(this._editor.notebookOptions.computeCellToolbarLocation(this._editor.textModel?.viewType));
  }
};
gka = re([C(1, ZF), C(2, Tn), C(3, Ua), C(4, ET)], gka), I(), Jt(), II(), yee(), us(), Kg();
var fka = class extends GW {
  constructor(e, t, n) {
    super(n), this.notebookEditor = e, this._lanes = 3, this._domNode = x_(document.createElement("canvas")), this._domNode.setPosition("relative"), this._domNode.setLayerHinting(!0), this._domNode.setContain("strict"), t.appendChild(this._domNode.domNode), this._register(e.onDidChangeDecorations(() => {
      this.layout();
    })), this._register(M5.getInstance(Ii(this._domNode.domNode)).onDidChange(() => {
      this.layout();
    }));
  }
  layout() {
    const t = this.notebookEditor.getLayoutInfo(),
      n = t.scrollHeight,
      i = t.height,
      r = M5.getInstance(Ii(this._domNode.domNode)).value;
    this._domNode.setWidth(10), this._domNode.setHeight(i), this._domNode.domNode.width = 10 * r, this._domNode.domNode.height = i * r;
    const s = this._domNode.domNode.getContext("2d");
    s.clearRect(0, 0, 10 * r, i * r), this._render(s, 10 * r, i * r, n * r, r);
  }
  _render(e, t, n, i, r) {
    const s = this.notebookEditor.getViewModel(),
      o = this.notebookEditor.getLayoutInfo().fontInfo,
      a = t / this._lanes;
    let c = 0;
    if (s) {
      for (let u = 0; u < s.viewCells.length; u++) {
        const h = s.viewCells[u],
          p = h.textBuffer,
          g = h.getCellDecorations(),
          f = h.layoutInfo.totalHeight / i * r * n;
        g.filter(v => v.overviewRuler).forEach(v => {
          const b = v.overviewRuler,
            y = this.getColor(b.color) ?? "#000000",
            w = Math.min(o.lineHeight, h.layoutInfo.editorHeight / i / p.getLineCount() * r * n),
            E = b.modelRanges.map(M => M.startLineNumber).reduce((M, D) => ((M.length === 0 || M[M.length - 1] !== D) && M.push(D), M), []);
          let x = 0;
          switch (b.position) {
            case W8.Left:
              x = 0;
              break;
            case W8.Center:
              x = a;
              break;
            case W8.Right:
              x = a * 2;
              break;
            default:
              break;
          }
          const A = b.position === W8.Full ? a * 3 : a;
          for (let M = 0; M < E.length; M++) {
            e.fillStyle = y;
            const L = (E[M] - 1) * w;
            e.fillRect(x, c + L, A, w);
          }
          if (b.includeOutput) {
            e.fillStyle = y;
            const M = h.layoutInfo.editorHeight / i * r * n,
              D = o.lineHeight / i * r * n;
            e.fillRect(a, c + M, a, D);
          }
        }), c += f;
      }
      const l = s.getOverviewRulerDecorations();
      for (let u = 0; u < l.length; u++) {
        const h = l[u];
        if (!h.options.overviewRuler) continue;
        const p = this.notebookEditor.getViewZoneLayoutInfo(h.viewZoneId);
        if (!p) continue;
        const g = this.getColor(h.options.overviewRuler.color) ?? "#000000";
        let f = 0;
        switch (h.options.overviewRuler.position) {
          case W8.Left:
            f = 0;
            break;
          case W8.Center:
            f = a;
            break;
          case W8.Right:
            f = a * 2;
            break;
          default:
            break;
        }
        const v = h.options.overviewRuler.position === W8.Full ? a * 3 : a;
        e.fillStyle = g;
        const b = p.height / i * r * n,
          y = p.top / i * r * n;
        e.fillRect(f, y, v, b);
      }
    }
  }
};
fka = re([C(2, Gr)], fka), I(), Jt(), we(), ID(), ni(), ka(), nt();
var vka = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.notebookEditor = e, this.notebookOptions = t, this.instantiationService = n, this.contextMenuService = i, this.menuService = r, this.viewZone = this._register(new on()), this._modelDisposables = this._register(new We()), this.topCellToolbarContainer = ze("div"), this.topCellToolbar = ze(".cell-list-top-cell-toolbar-container"), this.topCellToolbarContainer.appendChild(this.topCellToolbar), this._register(this.notebookEditor.onDidAttachViewModel(() => {
      this.updateTopToolbar();
    })), this._register(this.notebookOptions.onDidChangeOptions(s => {
      (s.insertToolbarAlignment || s.insertToolbarPosition || s.cellToolbarLocation) && this.updateTopToolbar();
    }));
  }
  updateTopToolbar() {
    const e = this.notebookOptions.getLayoutConfiguration();
    if (this.viewZone.value = new We(), e.insertToolbarPosition === "hidden" || e.insertToolbarPosition === "notebookToolbar") {
      const t = this.notebookOptions.computeTopInsertToolbarHeight(this.notebookEditor.textModel?.viewType);
      t !== 0 && this.notebookEditor.changeViewZones(n => {
        const i = n.addZone({
          afterModelPosition: 0,
          heightInPx: t,
          domNode: ze("div")
        });
        n.layoutZone(i), this.viewZone.value?.add({
          dispose: () => {
            this.notebookEditor.isDisposed || this.notebookEditor.changeViewZones(r => {
              r.removeZone(i);
            });
          }
        });
      });
      return;
    }
    this.notebookEditor.changeViewZones(t => {
      const n = this.notebookOptions.computeTopInsertToolbarHeight(this.notebookEditor.textModel?.viewType),
        i = t.addZone({
          afterModelPosition: 0,
          heightInPx: n,
          domNode: this.topCellToolbarContainer
        });
      t.layoutZone(i), this.viewZone.value?.add({
        dispose: () => {
          this.notebookEditor.isDisposed || this.notebookEditor.changeViewZones(s => {
            s.removeZone(i);
          });
        }
      }), Hd(this.topCellToolbar);
      const r = this.instantiationService.createInstance(UV, this.topCellToolbar, this.notebookEditor.creationOptions.menuIds.cellTopInsertToolbar, {
        actionViewItemProvider: (s, o) => {
          if (s instanceof iv) return this.instantiationService.createInstance(RYn, s, {
            hoverDelegate: o.hoverDelegate
          });
        },
        menuOptions: {
          shouldForwardArgs: !0
        },
        toolbarOptions: {
          primaryGroup: s => /^inline/.test(s)
        },
        hiddenItemStrategy: 0
      });
      this.notebookEditor.hasModel() && (r.context = {
        notebookEditor: this.notebookEditor
      }), this.viewZone.value?.add(r), this.viewZone.value?.add(this.notebookEditor.onDidChangeModel(() => {
        this._modelDisposables.clear(), this.notebookEditor.hasModel() && (this._modelDisposables.add(this.notebookEditor.onDidChangeViewCells(() => {
          this.updateClass();
        })), this.updateClass());
      })), this.updateClass();
    });
  }
  updateClass() {
    this.notebookEditor.hasModel() && this.notebookEditor.getLength() === 0 ? this.topCellToolbar.classList.add("emptyNotebook") : this.topCellToolbar.classList.remove("emptyNotebook");
  }
};
vka = re([C(2, wt), C(3, Jo), C(4, hu)], vka), dd(), I(), yee(), Ct(), we(), Ya(), Ir(), Mft(), kd(), e0e(), Sn(), dd();