var dCa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.editor = e, this.debugService = t, this.uriIdentityService = n, this.logService = i, this.decorations = this.editor.createDecorationsCollection();
    const r = () => this.decorations.set(this.createCallStackDecorations());
    this._register(It.any(this.debugService.getViewModel().onDidFocusStackFrame, this.debugService.getModel().onDidChangeCallStack)(() => {
      r();
    })), this._register(this.editor.onDidChangeModel(s => {
      s.newModelUrl && r();
    })), r();
  }
  createCallStackDecorations() {
    const e = this.editor;
    if (!e.hasModel()) return [];
    const t = this.debugService.getViewModel().focusedStackFrame,
      n = [];
    return this.debugService.getModel().getSessions().forEach(i => {
      const r = i === t?.thread.session;
      i.getAllThreads().forEach(s => {
        if (s.stopped) {
          const o = s.getCallStack(),
            a = [];
          o.length > 0 && (t && !t.equals(o[0]) && a.push(t), a.push(o[0])), a.forEach(c => {
            if (c && this.uriIdentityService.extUri.isEqual(c.source.uri, e.getModel()?.uri)) {
              if (c.range.startLineNumber > e.getModel()?.getLineCount() || c.range.startLineNumber < 1) {
                this.logService.warn(`CallStackEditorContribution: invalid stack frame line number: ${c.range.startLineNumber}`);
                return;
              }
              const l = e.getModel().getLineFirstNonWhitespaceColumn(c.range.startLineNumber) >= c.range.startColumn;
              n.push(...Gik(c, r, l));
            }
          });
        }
      });
    }), eg(n, i => `${i.options.className} ${i.options.glyphMarginClassName} ${i.range.startLineNumber} ${i.range.startColumn}`);
  }
  dispose() {
    super.dispose(), this.decorations.clear();
  }
};
dCa = re([C(1, nu), C(2, xa), C(3, Gn)], dCa), Kg(), dd();
var oXn = class extends Ee {
  constructor(e, t, n) {
    super(), this._notebookEditor = e, this._debugService = t, this._notebookExecutionStateService = n, this._currentTopDecorations = [], this._currentOtherDecorations = [], this._executingCellDecorations = [];
    const i = this._register(new bg(200));
    this._register(t.getModel().onDidChangeCallStack(() => this.updateExecutionDecorations())), this._register(t.getViewModel().onDidFocusStackFrame(() => this.updateExecutionDecorations())), this._register(n.onDidChangeExecution(r => {
      r.type === Wz.cell && this._notebookEditor.textModel && r.affectsNotebook(this._notebookEditor.textModel.uri) && i.trigger(() => this.updateExecutionDecorations());
    }));
  }
  updateExecutionDecorations() {
    const e = this._notebookEditor.textModel ? this._notebookExecutionStateService.getCellExecutionsByHandleForNotebook(this._notebookEditor.textModel.uri) : void 0,
      t = [];
    let n;
    const i = o => {
      const a = vm.parse(o.source.uri);
      if (a && a.notebook.toString() === this._notebookEditor.textModel?.uri.toString()) return {
        handle: a.handle,
        range: o.range
      };
    };
    for (const o of this._debugService.getModel().getSessions()) for (const a of o.getAllThreads()) {
      const c = a.getTopStackFrame();
      if (c) {
        const l = i(c);
        l && (t.push(l), e?.delete(l.handle));
      }
    }
    const r = this._debugService.getViewModel().focusedStackFrame;
    if (r && r.thread.stopped) {
      const o = i(r);
      o && !t.some(a => a.handle === o?.handle && _t.equalsRange(a.range, o?.range)) && (n = o, e?.delete(n.handle));
    }
    this.setTopFrameDecoration(t), this.setFocusedFrameDecoration(n);
    const s = e ? Array.from(e.entries()).filter(([o, a]) => a.state === R1.Executing).map(([o]) => o) : [];
    this.setExecutingCellDecorations(s);
  }
  setTopFrameDecoration(e) {
    const t = e.map(({
      handle: n,
      range: i
    }) => {
      const r = {
        overviewRuler: {
          color: wEr,
          includeOutput: !1,
          modelRanges: [i],
          position: W8.Full
        }
      };
      return {
        handle: n,
        options: r
      };
    });
    this._currentTopDecorations = this._notebookEditor.deltaCellDecorations(this._currentTopDecorations, t);
  }
  setFocusedFrameDecoration(e) {
    let t = [];
    if (e) {
      const n = {
        overviewRuler: {
          color: CEr,
          includeOutput: !1,
          modelRanges: [e.range],
          position: W8.Full
        }
      };
      t = [{
        handle: e.handle,
        options: n
      }];
    }
    this._currentOtherDecorations = this._notebookEditor.deltaCellDecorations(this._currentOtherDecorations, t);
  }
  setExecutingCellDecorations(e) {
    const t = e.map(n => {
      const i = {
        overviewRuler: {
          color: JJS,
          includeOutput: !1,
          modelRanges: [new _t(0, 0, 0, 0)],
          position: W8.Left
        }
      };
      return {
        handle: n,
        options: i
      };
    });
    this._executingCellDecorations = this._notebookEditor.deltaCellDecorations(this._executingCellDecorations, t);
  }
};
oXn.id = "workbench.notebook.debug.pausedCellDecorations", oXn = re([C(1, nu), C(2, ET)], oXn), Tj(oXn.id, oXn);
var aXn = class extends Ee {
  constructor(e, t, n) {
    super(), this._notebookEditor = e, this._debugService = t, this._configService = n, this._currentDecorations = [], this._register(t.getModel().onDidChangeBreakpoints(() => this.updateDecorations())), this._register(n.onDidChangeConfiguration(i => i.affectsConfiguration("debug.showBreakpointsInOverviewRuler") && this.updateDecorations()));
  }
  updateDecorations() {
    const t = this._configService.getValue("debug.showBreakpointsInOverviewRuler") ? this._debugService.getModel().getBreakpoints().map(n => {
      const i = vm.parse(n.uri);
      if (!i || i.notebook.toString() !== this._notebookEditor.textModel.uri.toString()) return null;
      const r = {
        overviewRuler: {
          color: uCa,
          includeOutput: !1,
          modelRanges: [new _t(n.lineNumber, 0, n.lineNumber, 0)],
          position: W8.Left
        }
      };
      return {
        handle: i.handle,
        options: r
      };
    }).filter(n => !!n) : [];
    this._currentDecorations = this._notebookEditor.deltaCellDecorations(this._currentDecorations, t);
  }
};
aXn.id = "workbench.notebook.debug.notebookBreakpointDecorations", aXn = re([C(1, nu), C(2, qt)], aXn), Tj(aXn.id, aXn), I(), dw(), we(), dd();
var Sin = class extends Ee {
  constructor(e, t, n) {
    super(), this._notebookEditor = e, this._notebookExecutionStateService = t, this._userActivity = n, this._activityMutex = this._register(new on()), this._register(e.onDidScroll(() => this._update())), this._register(t.onDidChangeExecution(i => {
      i.notebook.toString() === this._notebookEditor.textModel?.uri.toString() && this._update();
    })), this._register(e.onDidChangeModel(() => this._update()));
  }
  _update() {
    if (!this._notebookEditor.hasModel()) return;
    const e = this._notebookExecutionStateService.getCellExecutionsForNotebook(this._notebookEditor.textModel?.uri).filter(o => o.state === R1.Executing),
      t = this._notebookExecutionStateService.getExecution(this._notebookEditor.textModel?.uri),
      n = o => {
        for (const a of this._notebookEditor.visibleRanges) for (const c of this._notebookEditor.getCellsInRange(a)) if (c.handle === o.cellHandle) {
          const l = this._notebookEditor.getAbsoluteTopOfElement(c);
          if (this._notebookEditor.scrollTop < l + 5) return !0;
        }
        return !1;
      },
      i = e.length || t;
    i && !this._activityMutex.value ? this._activityMutex.value = this._userActivity.markActive() : !i && this._activityMutex.value && this._activityMutex.clear();
    const r = e.length && !e.some(n) && !e.some(o => o.isPaused);
    !!t || r ? this._notebookEditor.showProgress() : this._notebookEditor.hideProgress();
  }
};
Sin.id = "workbench.notebook.executionEditorProgress", re([Bft(100)], Sin.prototype, "_update", null), Sin = re([C(1, ET), C(2, cxt)], Sin), Tj(Sin.id, Sin), I(), we(), pr(), ms(), mc();
var hCa = class extends Ee {
  constructor(e, t, n) {
    super(), this._notebookKernelService = e, this._extensionService = t, this._notebookLoggingService = n, this._detectionMap = new Map(), this._localDisposableStore = this._register(new We()), this._registerListeners();
  }
  _registerListeners() {
    this._localDisposableStore.clear(), this._localDisposableStore.add(this._extensionService.onWillActivateByEvent(t => {
      if (t.event.startsWith("onNotebook:")) {
        if (this._extensionService.activationEventIsDone(t.event)) return;
        const n = t.event.substring(11);
        if (n === "*") return;
        let i = !1;
        const r = this._extensionService.getExtensionsStatus();
        if (this._extensionService.extensions.forEach(s => {
          r[s.identifier.value].activationTimes || s.activationEvents?.includes(t.event) && (i = !0);
        }), i && !this._detectionMap.has(n)) {
          this._notebookLoggingService.debug("KernelDetection", `start extension activation for ${n}`);
          const s = this._notebookKernelService.registerNotebookKernelDetectionTask({
            notebookType: n
          });
          this._detectionMap.set(n, s);
        }
      }
    }));
    let e = null;
    this._localDisposableStore.add(this._extensionService.onDidChangeExtensionsStatus(() => {
      e && clearTimeout(e), e = setTimeout(() => {
        const t = [];
        for (const [n, i] of this._detectionMap) this._extensionService.activationEventIsDone(`onNotebook:${n}`) && (this._notebookLoggingService.debug("KernelDetection", `finish extension activation for ${n}`), t.push(n), i.dispose());
        t.forEach(n => {
          this._detectionMap.delete(n);
        });
      });
    })), this._localDisposableStore.add({
      dispose: () => {
        e && clearTimeout(e);
      }
    });
  }
};
hCa = re([C(0, ZF), C(1, Ua), C(2, kWe)], hCa), yn.as(Mu.Workbench).registerWorkbenchContribution(hCa, 3), I(), I(), we(), W_(), Sn(), dd(), Ct();
var oMt = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.notebookEditor = e, this.notebookExecutionStateService = t, this.markerService = n, this.configurationService = i, this.enabled = !1, this.listening = !1, this.diagnosticsByHandle = new Map(), this.updateEnabled(), this._register(i.onDidChangeConfiguration(r => {
      r.affectsConfiguration(Kr.cellFailureDiagnostics) && this.updateEnabled();
    }));
  }
  updateEnabled() {
    const e = this.configurationService.getValue(Kr.cellFailureDiagnostics);
    this.enabled && !e ? (this.enabled = !1, this.clearAll()) : !this.enabled && e && (this.enabled = !0, this.listening || (this.listening = !0, this._register(It.accumulate(this.notebookExecutionStateService.onDidChangeExecution, 200)(t => this.handleChangeExecutionState(t)))));
  }
  handleChangeExecutionState(e) {
    if (!this.enabled) return;
    const t = new Set();
    for (const n of e.reverse()) {
      const i = this.notebookEditor.textModel?.uri;
      n.type === Wz.cell && i && n.affectsNotebook(i) && !t.has(n.cellHandle) && (t.add(n.cellHandle), n.changed ? this.clear(n.cellHandle) : this.setDiagnostics(n.cellHandle));
    }
  }
  clearAll() {
    for (const e of this.diagnosticsByHandle.keys()) this.clear(e);
  }
  clear(e) {
    const t = this.diagnosticsByHandle.get(e);
    if (t) {
      for (const n of t) n.dispose();
      this.diagnosticsByHandle.delete(e);
    }
  }
  setDiagnostics(e) {
    if (this.diagnosticsByHandle.has(e)) return;
    const t = this.notebookEditor.getCellByHandle(e);
    if (!t || t.cellKind !== eu.Code) return;
    const n = t.model.internalMetadata;
    if (t instanceof OQ && !n.lastRunSuccess && n?.error?.location) {
      const i = [],
        r = n.error.name ? `${n.error.name}: ${n.error.message}` : n.error.message,
        s = this.createMarkerData(r, n.error.location);
      this.markerService.changeOne(oMt.ID, t.uri, [s]), i.push(en(() => this.markerService.changeOne(oMt.ID, t.uri, []))), t.executionErrorDiagnostic.set(n.error, void 0), i.push(en(() => t.executionErrorDiagnostic.set(void 0, void 0))), i.push(t.model.onDidChangeOutputs(() => {
        t.model.outputs.length === 0 && this.clear(e);
      })), i.push(t.model.onDidChangeContent(() => {
        this.clear(e);
      })), this.diagnosticsByHandle.set(e, i);
    }
  }
  createMarkerData(e, t) {
    return {
      severity: 8,
      message: e,
      startLineNumber: t.startLineNumber + 1,
      startColumn: t.startColumn + 1,
      endLineNumber: t.endLineNumber + 1,
      endColumn: t.endColumn + 1,
      source: "Cell Execution Error"
    };
  }
  dispose() {
    super.dispose(), this.clearAll();
  }
};
oMt.ID = "workbench.notebook.cellDiagnostics", oMt = re([C(1, ET), C(2, tT), C(3, qt)], oMt), Tj(oMt.ID, oMt), I(), Hr(), rr(), ut(), ni(), dn();
var pCa = "notebook.cell.openFailureActions";
Ye(class extends JR {
  constructor() {
    super({
      id: pCa,
      title: De(7885, "Show Cell Failure Actions"),
      precondition: he.and(fSa, bSa, sct.toNegated()),
      f1: !0,
      keybinding: {
        when: he.and(fSa, bSa, sct.toNegated()),
        primary: Me.CtrlCmd | ve.Period,
        weight: 200
      }
    });
  }
  async runWithContext(e, t) {
    if (t.cell instanceof OQ) {
      const n = t.cell.executionErrorDiagnostic.get();
      if (n?.location) {
        const i = _t.lift({
          startLineNumber: n.location.startLineNumber + 1,
          startColumn: n.location.startColumn + 1,
          endLineNumber: n.location.endLineNumber + 1,
          endColumn: n.location.endColumn + 1
        });
        t.notebookEditor.setCellEditorSelection(t.cell, _t.lift(i));
        const r = oZS(t, t.cell);
        r && J8.get(r)?.manualTriggerAtCurrentPosition(k(7884, null), D4.Default, {
          include: lv.QuickFix
        });
      }
    }
  }
}), I(), we(), Ya(), ut(), nt(), ao();
var cXn = class extends Ee {
  constructor(e, t) {
    super(), this._register(new Jwa(e, (n, i) => i instanceof OQ ? t.createInstance(mCa, n, i) : Ee.None));
  }
};
cXn.id = "workbench.notebook.statusBar.diagtnostic", cXn = re([C(1, wt)], cXn), Tj(cXn.id, cXn);
var mCa = class extends Ee {
  constructor(e, t, n) {
    super(), this._notebookViewModel = e, this.cell = t, this.keybindingService = n, this._currentItemIds = [], this._register(Kc(i => this.updateSparkleItem(i.readObservable(t.executionErrorDiagnostic))));
  }
  async updateSparkleItem(e) {
    let t;
    if (e?.location) {
      const i = this.keybindingService.lookupKeybinding(pCa)?.getLabel();
      t = {
        text: "$(sparkle)",
        tooltip: k(7886, null, `(${i})`),
        alignment: 1,
        command: pCa,
        priority: Number.MAX_SAFE_INTEGER - 1
      };
    }
    const n = t ? [t] : [];
    this._currentItemIds = this._notebookViewModel.deltaCellStatusBarItems(this._currentItemIds, [{
      handle: this.cell.handle,
      items: n
    }]);
  }
  dispose() {
    super.dispose(), this._notebookViewModel.deltaCellStatusBarItems(this._currentItemIds, [{
      handle: this.cell.handle,
      items: []
    }]);
  }
};
mCa = re([C(2, Yr)], mCa), I(), Ct(), we(), vf(), Sn();
var lXn = class extends Ee {
  constructor(e, t) {
    super(), this.notebookEditor = e, this.configurationService = t, this.isEnabled = !1, this.cellDecorationIds = new Map(), this.anchorDisposables = new We(), this.isEnabled = this.configurationService.getValue("editor.selectionHighlight"), this._register(this.configurationService.onDidChangeConfiguration(n => {
      n.affectsConfiguration("editor.selectionHighlight") && (this.isEnabled = this.configurationService.getValue("editor.selectionHighlight"));
    })), this._register(this.notebookEditor.onDidChangeActiveCell(async () => {
      if (!this.isEnabled || (this.anchorCell = this.notebookEditor.activeCellAndCodeEditor, !this.anchorCell)) return;
      const n = this.notebookEditor.getActiveCell();
      n && (n.editorAttached || (await It.toPromise(n.onDidChangeEditorAttachState)), this.clearNotebookSelectionDecorations(), this.anchorDisposables.clear(), this.anchorDisposables.add(this.anchorCell[1].onDidChangeCursorPosition(i => {
        if (i.reason !== 3) {
          this.clearNotebookSelectionDecorations();
          return;
        }
        this.anchorCell && this.notebookEditor.hasModel() && (this.clearNotebookSelectionDecorations(), this._update(this.notebookEditor));
      })), this.notebookEditor.getEditorViewState().editorFocused && this.notebookEditor.hasModel() && this._update(this.notebookEditor));
    }));
  }
  _update(e) {
    if (!this.anchorCell || !this.isEnabled) return;
    const t = this.anchorCell[0].textModel;
    if (!t || t.isTooLargeForTokenization()) return;
    const n = this.anchorCell[0].getSelections()[0];
    if (n.startLineNumber !== n.endLineNumber || n.isEmpty()) return;
    const i = this.getSearchText(n, t);
    if (!i) return;
    const r = e.textModel.findMatches(i, !1, !0, null);
    for (const s of r) {
      const o = e.getCellByHandle(s.cell.handle);
      o && this.updateCellDecorations(o, s.matches);
    }
  }
  updateCellDecorations(e, t) {
    const n = t.map(s => Ja.fromRange(s.range, 0)),
      i = [];
    n?.map(s => {
      s.isEmpty() || i.push({
        range: s,
        options: {
          description: "",
          className: ".nb-selection-highlight"
        }
      });
    });
    const r = this.cellDecorationIds.get(e) ?? [];
    this.cellDecorationIds.set(e, e.deltaModelDecorations(r, i));
  }
  clearNotebookSelectionDecorations() {
    this.cellDecorationIds.forEach((e, t) => {
      const n = this.cellDecorationIds.get(t) ?? [];
      n && (t.deltaModelDecorations(n, []), this.cellDecorationIds.delete(t));
    });
  }
  getSearchText(e, t) {
    return t.getValueInRange(e).replace(/\r\n/g, `
`);
  }
  dispose() {
    super.dispose(), this.anchorDisposables.dispose();
  }
};
lXn.id = "notebook.selectionHighlighter", lXn = re([C(1, qt)], lXn), Tj(lXn.id, lXn), I(), Lr(), ii(), Ct(), we(), lc(), Ui(), Ls(), ya(), rr(), Ih(), ut(), ni(), Sn(), I(), Jt(), f$(), jg(), gn(), Lr(), dw(), ii(), Ct(), YE(), T7e(), Hr(), we(), mA(), ga(), qn(), Ls(), Ir(), aN(), Qt(), _Ye(), hR(), ya(), rr(), gMe(), Ab(), Tve(), Ih(), Gl(), nLe(), ut(), wi(), Sn(), dn(), nt(), oc(), ul(), I(), Jt(), kx(), br(), Lr(), Hr(), we(), mA(), qn(), A5(), rr(), Av(), Ih(), ut(), ni(), dn(), ka(), nt(), Em(), Xn(), oc(), I(), Jt(), Pve(), zo(), br(), gn(), Lr(), Si(), Ky(), we(), Ar(), ut(), mm(), ni(), Lp(), wi(), Sn(), dn(), ka(), yu(), nt(), ao(), Em(), tr(), lo(), us(), bd(), $i(), mc(), Op();
var gCa = ze,
  EEr = !0,
  IEr,
  Rj,
  fCa = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
      super(e, i, t, r, a, o, s, c, l, u), this.debugService = n, this.menuService = h, this.needsRefresh = !1, this.savedViewState = new Map(), this.autoExpandedScopes = new Set(), this.bodyListeners = this._register(new We()), this.updateTreeScheduler = new sc(async () => {
        const p = this.debugService.getViewModel().focusedStackFrame;
        this.needsRefresh = !1;
        const g = this.tree.getInput();
        if (g && this.savedViewState.set(g.getId(), this.tree.getViewState()), !p) {
          await this.tree.setInput(null);
          return;
        }
        const f = this.savedViewState.get(p.getId());
        await this.tree.setInput(p, f);
        const b = (await p.getScopes()).find(y => !y.expensive);
        b && this.tree.hasNode(b) && (this.autoExpandedScopes.add(b.getId()), await this.tree.expand(b));
      }, 400);
    }
    get treeSelection() {
      return this.tree.getSelection();
    }
    renderBody(e) {
      super.renderBody(e), this.element.classList.add("debug-pane"), e.classList.add("debug-variables");
      const t = rEr(e),
        n = this.instantiationService.createInstance(nMt);
      this.tree = this.instantiationService.createInstance(qU, "VariablesView", t, new qik(), [this.instantiationService.createInstance(vFe, n), this.instantiationService.createInstance(Ime, n), new cxm(), new uxm()], this.instantiationService.createInstance(Vik), {
        accessibilityProvider: new zik(),
        identityProvider: {
          getId: r => r.getId()
        },
        keyboardNavigationLabelProvider: WEm,
        overrideStyles: this.getLocationBasedColors().listOverrideStyles
      }), this._register(Ime.rendererOnVisualizationRange(this.debugService.getViewModel(), this.tree)), this.tree.setInput(this.debugService.getViewModel().focusedStackFrame ?? null), aWp.bindTo(this.tree.contextKeyService), this.bodyListeners.clear(), this.bodyListeners.add(this.debugService.getViewModel().onDidFocusStackFrame(r => {
        if (!this.isBodyVisible()) {
          this.needsRefresh = !0;
          return;
        }
        const s = r.explicit ? 0 : void 0;
        this.updateTreeScheduler.schedule(s);
      })), this.bodyListeners.add(this.debugService.getViewModel().onWillUpdateViews(() => {
        const r = this.debugService.getViewModel().focusedStackFrame;
        r && EEr && r.forgetScopes(), EEr = !0, this.tree.updateChildren();
      })), this._register(this.tree), this._register(this.tree.onMouseDblClick(r => this.onMouseDblClick(r))), this._register(this.tree.onContextMenu(async r => await this.onContextMenu(r))), this.bodyListeners.add(this.onDidChangeBodyVisibility(r => {
        r && this.needsRefresh && this.updateTreeScheduler.schedule();
      }));
      let i;
      this.bodyListeners.add(this.debugService.getViewModel().onDidSelectExpression(r => {
        const s = r?.expression;
        s && this.tree.hasNode(s) ? (i = this.tree.options.horizontalScrolling, i && this.tree.updateOptions({
          horizontalScrolling: !1
        }), this.tree.rerender(s)) : !r && i !== void 0 && (this.tree.updateOptions({
          horizontalScrolling: i
        }), i = void 0);
      })), this.bodyListeners.add(this.debugService.getViewModel().onDidEvaluateLazyExpression(async r => {
        r instanceof Yx && this.tree.hasNode(r) && (await this.tree.updateChildren(r, !1, !0), await this.tree.expand(r));
      })), this.bodyListeners.add(this.debugService.onDidEndSession(() => {
        this.savedViewState.clear(), this.autoExpandedScopes.clear();
      }));
    }
    layoutBody(e, t) {
      super.layoutBody(t, e), this.tree.layout(e, t);
    }
    focus() {
      super.focus(), this.tree.domFocus();
    }
    collapseAll() {
      this.tree.collapseAll();
    }
    onMouseDblClick(e) {
      this.canSetExpressionValue(e.element) && this.debugService.getViewModel().setSelectedExpression(e.element, !1);
    }
    canSetExpressionValue(e) {
      return this.debugService.getViewModel().focusedSession ? e instanceof Bot ? !!e.treeItem.canEdit : e instanceof Yx && !e.presentationHint?.attributes?.includes("readOnly") && !e.presentationHint?.lazy : !1;
    }
    async onContextMenu(e) {
      const t = e.element;
      if (!(!(t instanceof Yx) || !t.value)) return sxm(this.contextKeyService, this.menuService, this.contextMenuService, Le.DebugVariablesContext, e);
    }
  };
fCa = re([C(1, Jo), C(2, nu), C(3, Yr), C(4, qt), C(5, wt), C(6, ah), C(7, Tn), C(8, zs), C(9, Gr), C(10, _a), C(11, hu)], fCa);
async function sxm(e, t, n, i, r) {
  const s = r.element;
  if (!(s instanceof Yx) || !s.value) return;
  const o = await jik(e, s),
    a = vCa(s),
    c = t.getMenuActions(i, o, {
      arg: a,
      shouldForwardArgs: !1
    }),
    {
      secondary: l
    } = Pue(c, "inline");
  n.showContextMenu({
    getAnchor: () => r.anchor,
    getActions: () => l
  });
}
var vCa = e => ({
  sessionId: e.getSession()?.getId(),
  container: e.parent instanceof KR ? {
    expression: e.parent.name
  } : e.parent.toDebugProtocolObject(),
  variable: e.toDebugProtocolObject()
});
async function jik(e, t) {
  const n = t.getSession();
  if (!n || !n.capabilities.supportsDataBreakpoints) return xEr(e, t);
  const i = [];
  Rj = await n.dataBreakpointInfo(t.name, t.parent.reference);
  const r = Rj?.dataId,
    s = Rj?.accessTypes;
  if (!s) i.push([Kbr.key, !!r]);else for (const o of s) switch (o) {
    case "read":
      i.push([Sta.key, !!r]);
      break;
    case "write":
      i.push([Kbr.key, !!r]);
      break;
    case "readWrite":
      i.push([yta.key, !!r]);
      break;
  }
  return xEr(e, t, i);
}
function xEr(e, t, n = []) {
  return IEr = t, DWp(e, t, n);
}
function oxm(e) {
  return e instanceof vSe;
}
var Vik = class extends BYn {
    hasChildren(e) {
      return e ? oxm(e) ? !0 : e.hasChildren : !1;
    }
    doGetChildren(e) {
      return oxm(e) ? e.getScopes() : e.getChildren();
    }
  },
  qik = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      return e instanceof NWp ? uxm.ID : e instanceof MGn ? cxm.ID : e instanceof Bot ? Ime.ID : vFe.ID;
    }
  },
  axm = class Ptg {
    get templateId() {
      return Ptg.ID;
    }
    renderTemplate(t) {
      const n = Ze(t, gCa(".scope")),
        i = new nT(n);
      return {
        name: n,
        label: i
      };
    }
    renderElement(t, n, i) {
      i.label.set(t.element.name, LE(t.filterData));
    }
    disposeTemplate(t) {
      t.label.dispose();
    }
  };
axm.ID = "scope";
var cxm = axm,
  lxm = class Ltg {
    get templateId() {
      return Ltg.ID;
    }
    renderTemplate(t) {
      const n = Ze(t, gCa(".scope"));
      return {
        error: Ze(n, gCa(".error"))
      };
    }
    renderElement(t, n, i) {
      i.error.innerText = t.element.name;
    }
    disposeTemplate() {}
  };
lxm.ID = "scopeError";
var uxm = lxm,
  Ime = class extends sin {
    constructor(e, t, n, i, r, s) {
      super(t, n, i), this.expressionRenderer = e, this.menuService = r, this.contextKeyService = s;
    }
    static rendererOnVisualizationRange(e, t) {
      return e.onDidChangeVisualization(({
        original: n
      }) => {
        if (!t.hasNode(n)) return;
        const i = t.getParentElement(n);
        t.updateChildren(i, !1, !1);
      });
    }
    get templateId() {
      return Ime.ID;
    }
    renderElement(e, t, n) {
      n.elementDisposable.clear(), super.renderExpressionElement(e.element, e, n);
    }
    renderExpression(e, t, n) {
      const i = e;
      let r = i.name;
      i.value && typeof i.name == "string" && (r += ":"), t.label.set(r, n, i.name), t.elementDisposable.add(this.expressionRenderer.renderValue(t.value, i, {
        showChanged: !1,
        maxValueLength: 1024,
        colorize: !0,
        session: e.getSession()
      }));
    }
    getInputBoxOptions(e) {
      const t = e;
      return {
        initialValue: e.value,
        ariaLabel: k(5950, null),
        validationOptions: {
          validation: () => t.errorMessage ? {
            content: t.errorMessage
          } : null
        },
        onFinish: (n, i) => {
          t.errorMessage = void 0, i && t.edit(n).then(() => {
            EEr = !1, this.debugService.getViewModel().updateViews();
          });
        }
      };
    }
    renderActionBar(e, t, n) {
      const i = t,
        r = i.original ? xEr(this.contextKeyService, i.original) : this.contextKeyService,
        s = i.original ? vCa(i.original) : void 0,
        o = this.menuService.getMenuActions(Le.DebugVariablesContext, r, {
          arg: s,
          shouldForwardArgs: !1
        }),
        {
          primary: a
        } = Pue(o, "inline");
      if (i.original) {
        const c = new dr("debugViz", k(5951, null), Ft.asClassName(Oe.eye), !0, () => this.debugService.getViewModel().setVisualizedExpression(i.original, void 0));
        c.checked = !0, a.push(c), e.domNode.style.display = "initial";
      }
      e.clear(), e.context = s, e.push(a, {
        icon: !0,
        label: !1
      });
    }
  };
Ime.ID = "viz", Ime = re([C(1, nu), C(2, Mv), C(3, _a), C(4, hu), C(5, Tn)], Ime);
var vFe = class extends sin {
  constructor(e, t, n, i, r, s, o, a) {
    super(s, o, a), this.expressionRenderer = e, this.menuService = t, this.contextKeyService = n, this.visualization = i, this.contextMenuService = r;
  }
  get templateId() {
    return vFe.ID;
  }
  renderExpression(e, t, n) {
    t.elementDisposable.add(this.expressionRenderer.renderVariable(t, e, {
      highlights: n,
      showChanged: !0
    }));
  }
  renderElement(e, t, n) {
    n.elementDisposable.clear(), super.renderExpressionElement(e.element, e, n);
  }
  getInputBoxOptions(e) {
    const t = e;
    return {
      initialValue: e.value,
      ariaLabel: k(5952, null),
      validationOptions: {
        validation: () => t.errorMessage ? {
          content: t.errorMessage
        } : null
      },
      onFinish: (n, i) => {
        t.errorMessage = void 0;
        const r = this.debugService.getViewModel().focusedStackFrame;
        i && t.value !== n && r && t.setVariable(n, r).then(() => {
          EEr = !1, this.debugService.getViewModel().updateViews();
        });
      }
    };
  }
  renderActionBar(e, t, n) {
    const i = t,
      r = xEr(this.contextKeyService, i),
      s = vCa(i),
      o = this.menuService.getMenuActions(Le.DebugVariablesContext, r, {
        arg: s,
        shouldForwardArgs: !1
      }),
      {
        primary: a
      } = Pue(o, "inline");
    e.clear(), e.context = s, e.push(a, {
      icon: !0,
      label: !1
    });
    const c = new So();
    n.elementDisposable.add(en(() => c.dispose(!0))), this.visualization.getApplicableFor(t, c.token).then(l => {
      if (n.elementDisposable.isDisposed) {
        l.dispose();
        return;
      }
      n.elementDisposable.add(l);
      const u = t instanceof Bot && t.original || t,
        h = l.object.map(p => new dr("debugViz", p.name, p.iconClass || "debug-viz-icon", void 0, this.useVisualizer(p, u, c.token)));
      h.length === 0 || (h.length === 1 ? e.push(h[0], {
        icon: !0,
        label: !1
      }) : e.push(new dr("debugViz", k(5953, null), Ft.asClassName(Oe.eye), void 0, () => this.pickVisualizer(h, u, n)), {
        icon: !0,
        label: !1
      }));
    });
  }
  pickVisualizer(e, t, n) {
    this.contextMenuService.showContextMenu({
      getAnchor: () => n.actionBar.getContainer(),
      getActions: () => e
    });
  }
  useVisualizer(e, t, n) {
    return async () => {
      const i = await e.resolve(n);
      if (!n.isCancellationRequested) if (i.type === 0) e.execute();else {
        const r = await this.visualization.getVisualizedNodeFor(i.id, t);
        r && this.debugService.getViewModel().setVisualizedExpression(t, r);
      }
    };
  }
};
vFe.ID = "variable", vFe = re([C(1, hu), C(2, Tn), C(3, eyr), C(4, Jo), C(5, nu), C(6, Mv), C(7, _a)], vFe);
var zik = class {
    getWidgetAriaLabel() {
      return k(5954, null);
    }
    getAriaLabel(e) {
      return e instanceof MGn ? k(5955, null, e.name) : e instanceof Yx ? k(5956, null, e.name, e.value) : null;
    }
  },
  dxm = "debug.setVariable";
xi.registerCommand({
  id: dxm,
  handler: e => {
    e.get(nu).getViewModel().setSelectedExpression(IEr, !1);
  }
}), xi.registerCommand({
  metadata: {
    description: lwa
  },
  id: hin,
  handler: async (e, t, n) => {
    if (!t) {
      const h = e.get(Oc),
        p = h.getActiveViewWithId(tme) || h.getActiveViewWithId(Pot);
    }
    const i = e.get(nu),
      r = e.get(Fu);
    let s = "",
      o;
    if (t) t instanceof Yx || t instanceof KR ? (s = "watch", o = n || []) : (s = "variables", o = IEr ? [IEr] : []);else {
      const h = e.get(Oc),
        p = h.getFocusedView();
      let g;
      if (p?.id === tme ? (g = h.getActiveViewWithId(tme), s = "watch") : p?.id === Pot && (g = h.getActiveViewWithId(Pot), s = "variables"), !g) return;
      o = g.treeSelection.filter(f => f instanceof KR || f instanceof Yx);
    }
    const a = i.getViewModel().focusedStackFrame,
      c = i.getViewModel().focusedSession;
    if (!a || !c || o.length === 0) return;
    const l = c.capabilities.supportsClipboardContext ? "clipboard" : s,
      u = o.map(h => h instanceof Yx ? h.evaluateName || h.value : h.name);
    try {
      const h = await Promise.all(u.map(g => c.evaluate(g, a.frameId, l))),
        p = id(h).map(g => g.body.result);
      p.length && r.writeText(p.join(`
`));
    } catch {
      const p = o.map(g => g.value);
      r.writeText(p.join(`
`));
    }
  }
});
var AEr = "workbench.debug.viewlet.action.viewMemory",
  hxm = "ms-vscode.hexeditor",
  Kik = "hexEditor.hexedit";
xi.registerCommand({
  id: AEr,
  handler: async (e, t, n) => {
    const i = e.get(nu);
    let r, s;
    if ("sessionId" in t) {
      if (!t.sessionId || !t.variable.memoryReference) return;
      r = t.sessionId, s = t.variable.memoryReference;
    } else {
      if (!t.memoryReference) return;
      const h = i.getViewModel().focusedSession;
      if (!h) return;
      r = h.getId(), s = t.memoryReference;
    }
    const o = e.get(mh),
      a = e.get(hn),
      c = e.get(pi);
    ((await e.get(Ua).getExtension(hxm)) || (await Yik(o, c))) && (await a.openEditor({
      resource: Hxy(r, s),
      options: {
        revealIfOpened: !0,
        override: Kik
      }
    }, cb));
  }
});
async function Yik(e, t) {
  try {
    return await e.install(hxm, {
      justification: k(5957, null),
      enable: !0
    }, 15), !0;
  } catch (n) {
    return t.error(n), !1;
  }
}
var _Ca = "debug.breakWhenValueChanges";
xi.registerCommand({
  id: _Ca,
  handler: async e => {
    const t = e.get(nu);
    Rj && (await t.addDataBreakpoint({
      description: Rj.description,
      src: {
        type: 0,
        dataId: Rj.dataId
      },
      canPersist: !!Rj.canPersist,
      accessTypes: Rj.accessTypes,
      accessType: "write"
    }));
  }
});
var bCa = "debug.breakWhenValueIsAccessed";
xi.registerCommand({
  id: bCa,
  handler: async e => {
    const t = e.get(nu);
    Rj && (await t.addDataBreakpoint({
      description: Rj.description,
      src: {
        type: 0,
        dataId: Rj.dataId
      },
      canPersist: !!Rj.canPersist,
      accessTypes: Rj.accessTypes,
      accessType: "readWrite"
    }));
  }
});
var yCa = "debug.breakWhenValueIsRead";
xi.registerCommand({
  id: yCa,
  handler: async e => {
    const t = e.get(nu);
    Rj && (await t.addDataBreakpoint({
      description: Rj.description,
      src: {
        type: 0,
        dataId: Rj.dataId
      },
      canPersist: !!Rj.canPersist,
      accessTypes: Rj.accessTypes,
      accessType: "read"
    }));
  }
}), xi.registerCommand({
  metadata: {
    description: cwa
  },
  id: hEr,
  handler: async (e, t) => {
    await e.get(Fu).writeText(t.variable.evaluateName);
  }
}), xi.registerCommand({
  metadata: {
    description: uwa
  },
  id: swa,
  handler: async (e, t) => {
    e.get(nu).addWatchExpression(t.variable.evaluateName);
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "variables.collapse",
      viewId: Pot,
      title: k(5958, null),
      f1: !1,
      icon: Oe.collapseAll,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", Pot)
      }
    });
  }
  runInView(e, t) {
    t.collapseAll();
  }
});
var kin = ze;
async function pxm(e, t) {
  if (!e) return null;
  const i = (await e.getChildren()).filter(r => t[0] === r.name);
  return i.length !== 1 ? null : t.length === 1 ? i[0] : pxm(i[0], t.slice(1));
}
async function Xik(e, t) {
  const i = (await e.getScopes()).filter(s => !s.expensive),
    r = id(await Promise.all(i.map(s => pxm(s, t))));
  return r.length > 0 && r.every(s => s.value === r[0].value) ? r[0] : void 0;
}