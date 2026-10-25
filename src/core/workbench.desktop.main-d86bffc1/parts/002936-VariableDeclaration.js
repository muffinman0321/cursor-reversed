var Gek = "NotebookEditorViewState",
  KRt = class extends jx {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
      super(KRt.ID, e, t, i), this._instantiationService = n, this._editorService = r, this._editorGroupService = s, this._notebookWidgetService = o, this._contextKeyService = a, this._fileService = c, this._editorProgressService = u, this._notebookService = h, this._extensionsWorkbenchService = p, this._workingCopyBackupService = g, this.logService = f, this._preferencesService = v, this._metricsService = b, this._groupListener = this._register(new We()), this._widgetDisposableStore = this._register(new We()), this._widget = {
        value: void 0
      }, this._inputListener = this._register(new on()), this._onDidFocusWidget = this._register(new be()), this._onDidBlurWidget = this._register(new be()), this._onDidChangeModel = this._register(new be()), this.onDidChangeModel = this._onDidChangeModel.event, this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event, this._onDidChangeScroll = this._register(new be()), this.onDidChangeScroll = this._onDidChangeScroll.event, this._editorMemento = this.getEditorMemento(s, l, Gek), this._register(this._fileService.onDidChangeFileSystemProviderCapabilities(y => this._onDidChangeFileSystemProvider(y.scheme))), this._register(this._fileService.onDidChangeFileSystemProviderRegistrations(y => this._onDidChangeFileSystemProvider(y.scheme)));
    }
    get onDidFocus() {
      return this._onDidFocusWidget.event;
    }
    get onDidBlur() {
      return this._onDidBlurWidget.event;
    }
    _onDidChangeFileSystemProvider(e) {
      this.input instanceof BC && this.input.resource?.scheme === e && this._updateReadonly(this.input);
    }
    _onDidChangeInputCapabilities(e) {
      this.input === e && this._updateReadonly(e);
    }
    _updateReadonly(e) {
      this._widget.value?.setOptions({
        isReadOnly: !!e.isReadonly()
      });
    }
    get textModel() {
      return this._widget.value?.textModel;
    }
    get minimumWidth() {
      return 220;
    }
    get maximumWidth() {
      return Number.POSITIVE_INFINITY;
    }
    set minimumWidth(e) {}
    set maximumWidth(e) {}
    get scopedContextKeyService() {
      return this._widget.value?.scopedContextKeyService;
    }
    createEditor(e) {
      this._rootElement = Ze(e, ze(".notebook-editor")), this._rootElement.id = `notebook-editor-element-${zn()}`;
    }
    getActionViewItem(e, t) {
      if (e.id === lxe) return this._register(this._instantiationService.createInstance(jRt, e, this, t));
    }
    getControl() {
      return this._widget.value;
    }
    setVisible(e) {
      super.setVisible(e), e || this._widget.value?.onWillHide();
    }
    setEditorVisible(e) {
      super.setEditorVisible(e), this._groupListener.clear(), this._groupListener.add(this.group.onWillCloseEditor(t => this._saveEditorViewState(t.editor))), this._groupListener.add(this.group.onDidModelChange(() => {
        this._editorGroupService.activeGroup !== this.group && this._widget?.value?.updateEditorFocus();
      })), e || (this._saveEditorViewState(this.input), this.input && this._widget.value && this._widget.value.onWillHide());
    }
    focus() {
      super.focus(), this._widget.value?.focus();
    }
    hasFocus() {
      const e = this._widget.value;
      return e ? !!e && SM(e.getDomNode() || SM(e.getOverflowContainerDomNode())) : !1;
    }
    async setInput(e, t, n, i, r) {
      let s = !1;
      const o = $l(3e4),
        a = new Aek();
      o.then(() => {
        s || (s = !0, this._handlePerfMark(a, e, void 0, "timeout_30s"));
      });
      try {
        a.mark("startTime"), this._inputListener.value = e.onDidChangeCapabilities(() => this._onDidChangeInputCapabilities(e)), this._widgetDisposableStore.clear(), this._widget.value?.onWillHide(), this._widget = this._instantiationService.invokeFunction(this._notebookWidgetService.retrieveWidget, this.group.id, e, void 0, this._pagePosition?.dimension, this.window), this._rootElement && this._widget.value.getDomNode() && (this._rootElement.setAttribute("aria-flowto", this._widget.value.getDomNode().id || ""), V_n(this._widget.value.getDomNode(), this._rootElement)), this._widgetDisposableStore.add(this._widget.value.onDidChangeModel(() => this._onDidChangeModel.fire())), this._widgetDisposableStore.add(this._widget.value.onDidChangeActiveCell(() => this._onDidChangeSelection.fire({
          reason: 2
        }))), this._pagePosition && this._widget.value.layout(this._pagePosition.dimension, this._rootElement, this._pagePosition.position), await super.setInput(e, t, n, i);
        const c = await e.resolve(t, a);
        if (a.mark("inputLoaded"), i.isCancellationRequested) {
          o.cancel(), s || (s = !0, this._handlePerfMark(a, e, void 0, "cancelled"));
          return;
        }
        if (!this._widget.value) {
          if (r) {
            o.cancel(), s || (s = !0, this._handlePerfMark(a, e, void 0, "cancelled"));
            return;
          }
          return o.cancel(), this.setInput(e, t, n, i, !0);
        }
        if (c === null) {
          const h = this._notebookService.getViewTypeProvider(e.viewType);
          if (!h) throw new Error(k(8228, null, e.viewType));
          await this._extensionsWorkbenchService.whenInitialized;
          const p = this._extensionsWorkbenchService.local.find(g => g.identifier.id === h);
          throw e6t(new Error(k(8229, null, e.viewType)), [uh({
            id: "workbench.notebook.action.installOrEnableMissing",
            label: k(p ? 8230 : 8231, null, e.viewType),
            run: async () => {
              const g = this._notebookService.onAddViewType(v => {
                  v === e.viewType && (this._editorService.openEditor({
                    resource: e.resource
                  }), g.dispose());
                }),
                f = this._extensionsWorkbenchService.local.find(v => v.identifier.id === h);
              try {
                f ? await this._extensionsWorkbenchService.setEnablement(f, f.enablementState === 10 ? 12 : 11) : await this._instantiationService.createInstance(mct, h).run();
              } catch (v) {
                this.logService.error(`Failed to install or enable extension ${h}`, v), g.dispose();
              }
            }
          }), uh({
            id: "workbench.notebook.action.openAsText",
            label: k(8232, null),
            run: async () => {
              const g = await this._workingCopyBackupService.resolve({
                resource: e.resource,
                typeId: JVt.create(e.viewType)
              });
              if (g) {
                const f = await b6(g.value);
                this._editorService.openEditor({
                  resource: void 0,
                  contents: f.toString()
                });
              } else this._editorService.openEditor({
                resource: e.resource,
                options: {
                  override: yS.id,
                  pinned: !0
                }
              });
            }
          })], {
            allowDialog: !0
          });
        }
        this._widgetDisposableStore.add(c.notebook.onDidChangeContent(() => this._onDidChangeSelection.fire({
          reason: 3
        })));
        const l = t?.viewState ?? this._loadNotebookEditorViewState(e);
        this._widget.value.setParentContextKeyService(this._contextKeyService), this._widget.value.setEditorProgressService(this._editorProgressService), await this._widget.value.setModel(c.notebook, l, a);
        const u = !!e.isReadonly();
        await this._widget.value.setOptions({
          ...t,
          isReadOnly: u
        }), this._widgetDisposableStore.add(this._widget.value.onDidFocusWidget(() => this._onDidFocusWidget.fire())), this._widgetDisposableStore.add(this._widget.value.onDidBlurWidget(() => this._onDidBlurWidget.fire())), this._widgetDisposableStore.add(this._editorGroupService.createEditorDropTarget(this._widget.value.getDomNode(), {
          containsGroup: h => this.group.id === h.id
        })), this._widgetDisposableStore.add(this._widget.value.onDidScroll(() => {
          this._onDidChangeScroll.fire();
        })), a.mark("editorLoaded"), o.cancel(), s || (s = !0, this._handlePerfMark(a, e, c.notebook, "success")), this._onDidChangeControl.fire();
      } catch (c) {
        if (o.cancel(), s || (s = !0, this._handlePerfMark(a, e, void 0, "error")), this.logService.warn("NotebookEditorWidget#setInput failed", c), J9t(c)) throw c;
        if (c.fileOperationResult === 7) {
          let u;
          throw c instanceof cft ? u = k(8233, null, zT.formatSize(c.size)) : u = k(8234, null), Ogs(this.group, e, t, u, this._preferencesService);
        }
        throw e6t(c instanceof Error ? c : new Error(c ? c.message : ""), [uh({
          id: "workbench.notebook.action.openInTextEditor",
          label: k(8235, null),
          run: async () => {
            const u = this._editorService.activeEditorPane;
            if (!u) return;
            const h = Cd.getCanonicalUri(u.input);
            if (h && h.toString() === e.resource?.toString()) return this._editorService.openEditor({
              resource: h,
              options: {
                override: yS.id,
                pinned: !0
              }
            });
          }
        })], {
          allowDialog: !0
        });
      }
    }
    _handlePerfMark(e, t, n, i = "success") {
      const r = e.value,
        s = r.startTime,
        o = r.extensionActivated,
        a = r.inputLoaded,
        c = r.webviewCommLoaded,
        l = r.customMarkdownLoaded,
        u = r.editorLoaded,
        h = r.webviewCreateStarted,
        p = r.webviewContentGenerated,
        g = r.webviewInsetCreated,
        f = r.webviewMounted,
        v = r.webviewNotebookInitialized;
      let b = -1,
        y = -1,
        w = -1,
        E = -1,
        x = -1,
        A = -1,
        M = -1,
        D = -1,
        L = -1,
        O = -1,
        F = -1;
      s !== void 0 && o !== void 0 && (b = o - s, a !== void 0 && (y = a - o), c !== void 0 && (w = c - o), l !== void 0 && (E = l - s, c !== void 0 && (x = l - c)), u !== void 0 && (A = u - s)), h !== void 0 && p !== void 0 && (M = p - h), p !== void 0 && g !== void 0 && (D = g - p), g !== void 0 && f !== void 0 && (L = f - g), f !== void 0 && v !== void 0 && (O = v - f), h !== void 0 && v !== void 0 && (F = v - h);
      let H, B, G, j;
      if (n) for (const q of n.cells) q.cellKind === eu.Code ? (H = (H || 0) + 1, G = (G || 0) + q.outputs.length, j = (j || 0) + q.outputs.reduce((z, Y) => z + Y.outputs.reduce((Z, X) => Z + X.data.byteLength, 0), 0)) : B = (B || 0) + 1;
      this.logService.trace(`[NotebookEditor] open notebook perf ${n?.uri.toString() ?? ""} - extensionActivation: ${b}, inputLoad: ${y}, webviewComm: ${w}, customMarkdown: ${E}, editorLoad: ${A}`), this._emitNotebookOpenMetrics(t, {
        extensionActivation: b,
        inputLoading: y,
        webviewCommLoading: w,
        markdownWarmup: x,
        editorLoading: A,
        webviewGenerateContent: M,
        webviewCreateInset: D,
        webviewMount: L,
        webviewMountToNotebookInitialized: O,
        webviewCreateToNotebookInitialized: F
      }, {
        outcome: i,
        webviewLastPhase: jek(r),
        codeCellCount: H,
        mdCellCount: B,
        outputCount: G,
        outputBytes: j
      });
    }
    _emitNotebookOpenMetrics(e, t, n) {
      const i = {
        outcome: n.outcome,
        scheme: e.resource.scheme,
        ext: o1(e.resource) || "none",
        viewType: e.viewType,
        codeCellCount: ewa(n.codeCellCount),
        mdCellCount: ewa(n.mdCellCount),
        outputCount: ewa(n.outputCount),
        outputBytes: Vek(n.outputBytes)
      };
      this._metricsService.increment({
        stat: "notebook.open.count",
        value: 1,
        tags: i
      }), this._emitNotebookOpenPhase("extension_activation", t.extensionActivation, i), this._emitNotebookOpenPhase("input_load", t.inputLoading, i), this._emitNotebookOpenPhase("webview_comm", t.webviewCommLoading, i), this._emitNotebookOpenPhase("markdown_warmup", t.markdownWarmup, i), this._emitNotebookOpenPhase("editor_load", t.editorLoading, i), this._emitNotebookOpenWebviewMetrics({
        ...i,
        lastPhase: n.webviewLastPhase
      }, {
        generateContent: t.webviewGenerateContent,
        createInset: t.webviewCreateInset,
        mount: t.webviewMount,
        mountToNotebookInitialized: t.webviewMountToNotebookInitialized,
        createToNotebookInitialized: t.webviewCreateToNotebookInitialized
      }), t.editorLoading >= 0 && this._metricsService.distribution({
        stat: "notebook.open.total_ms",
        value: t.editorLoading,
        tags: i
      });
    }
    _emitNotebookOpenPhase(e, t, n) {
      t < 0 || this._metricsService.distribution({
        stat: "notebook.open.phase_ms",
        value: t,
        tags: {
          ...n,
          phase: e
        }
      });
    }
    _emitNotebookOpenWebviewMetrics(e, t) {
      this._metricsService.increment({
        stat: "notebook.open.webview.count",
        value: 1,
        tags: e
      }), this._emitNotebookOpenWebviewPhase("generate_content", t.generateContent, e), this._emitNotebookOpenWebviewPhase("create_inset", t.createInset, e), this._emitNotebookOpenWebviewPhase("mount", t.mount, e), this._emitNotebookOpenWebviewPhase("mount_to_notebook_initialized", t.mountToNotebookInitialized, e), this._emitNotebookOpenWebviewPhase("create_to_notebook_initialized", t.createToNotebookInitialized, e);
    }
    _emitNotebookOpenWebviewPhase(e, t, n) {
      t < 0 || this._metricsService.distribution({
        stat: "notebook.open.webview.phase_ms",
        value: t,
        tags: {
          ...n,
          phase: e
        }
      });
    }
    clearInput() {
      this._inputListener.clear(), this._widget.value && (this._saveEditorViewState(this.input), this._widget.value.onWillHide()), super.clearInput();
    }
    setOptions(e) {
      this._widget.value?.setOptions(e), super.setOptions(e);
    }
    saveState() {
      this._saveEditorViewState(this.input), super.saveState();
    }
    getViewState() {
      const e = this.input;
      if (e instanceof BC) return this._saveEditorViewState(e), this._loadNotebookEditorViewState(e);
    }
    getSelection() {
      if (this._widget.value) {
        const e = this._widget.value.getActiveCell();
        if (e) {
          const t = e.uri;
          return new qek(t, e.getSelections());
        }
      }
    }
    getScrollPosition() {
      const e = this.getControl();
      if (!e) throw new Error("Notebook widget has not yet been initialized");
      return {
        scrollTop: e.scrollTop,
        scrollLeft: 0
      };
    }
    setScrollPosition(e) {
      const t = this.getControl();
      if (!t) throw new Error("Control has not yet been initialized");
      t.setScrollTop(e.scrollTop);
    }
    _saveEditorViewState(e) {
      if (this._widget.value && e instanceof BC) {
        if (this._widget.value.isDisposed) return;
        const t = this._widget.value.getEditorViewState();
        this._editorMemento.saveEditorState(this.group, e.resource, t);
      }
    }
    _loadNotebookEditorViewState(e) {
      const t = this._editorMemento.loadEditorState(this.group, e.resource);
      if (t) return t;
      for (const n of this._editorGroupService.getGroups(1)) if (n.activeEditorPane !== this && n.activeEditorPane instanceof KRt && n.activeEditor?.matches(e)) return n.activeEditorPane._widget.value?.getEditorViewState();
    }
    layout(e, t) {
      this._rootElement.classList.toggle("mid-width", e.width < 1e3 && e.width >= 600), this._rootElement.classList.toggle("narrow-width", e.width < 600), this._pagePosition = {
        dimension: e,
        position: t
      }, !(!this._widget.value || !(this.input instanceof BC)) && (this.input.resource.toString() !== this.textModel?.uri.toString() && this._widget.value?.hasModel() || this.isVisible() && this._widget.value.layout(e, this._rootElement, t));
    }
  };
KRt.ID = Ant, KRt = re([C(1, Gr), C(2, wt), C(3, _n), C(4, hn), C(5, ys), C(6, LH), C(7, Tn), C(8, Mi), C(9, Fv), C(10, _2), C(11, P_), C(12, mh), C(13, wH), C(14, Gn), C(15, sg), C(16, yp)], KRt);
function ewa(e) {
  return e === void 0 ? "unknown" : e === 0 ? "0" : e <= 10 ? "1_10" : e <= 50 ? "11_50" : e <= 200 ? "51_200" : "201_plus";
}
function jek(e) {
  return e.webviewNotebookInitialized !== void 0 ? "notebook_initialized" : e.webviewMounted !== void 0 ? "mounted" : e.webviewInsetCreated !== void 0 ? "inset_created" : e.webviewContentGenerated !== void 0 ? "content_generated" : e.webviewCreateStarted !== void 0 ? "create_started" : "not_started";
}
function Vek(e) {
  return e === void 0 ? "unknown" : e === 0 ? "0" : e <= 1024 * 1024 ? "1mb_or_less" : e <= 10 * 1024 * 1024 ? "1mb_10mb" : e <= 100 * 1024 * 1024 ? "10mb_100mb" : "100mb_plus";
}
var qek = class wtg {
  constructor(t, n) {
    this.cellUri = t, this.selections = n;
  }
  compare(t) {
    return t instanceof wtg && xc(this.cellUri, t.cellUri) ? 1 : 3;
  }
  restore(t) {
    const n = {
      cellOptions: {
        resource: this.cellUri,
        options: {
          selection: this.selections[0]
        }
      }
    };
    return Object.assign(n, t), n;
  }
  log() {
    return this.cellUri.fragment;
  }
};
ZZ(), I(), we(), ut(), Sn(), dn(), wm(), pr(), bd(), I(), gn(), ut(), mm(), ni(), wi(), Sn(), dn(), ka(), yu(), nt(), ao(), Em(), lo(), tc(), us(), bd(), I(), Lr(), ut();
var zek = class {
  constructor(e) {
    this.notebookKernelService = e, this.cancellationTokenSource = new So();
  }
  hasChildren(e) {
    return e.kind === "root" || e.hasNamedChildren || e.indexedChildrenCount > 0;
  }
  cancel() {
    this.cancellationTokenSource.cancel(), this.cancellationTokenSource.dispose(), this.cancellationTokenSource = new So();
  }
  async getChildren(e) {
    return e.kind === "empty" ? [] : e.kind === "root" ? this.getRootVariables(e.notebook) : this.getVariables(e);
  }
  async getVariables(e) {
    const t = this.notebookKernelService.getMatchingKernel(e.notebook).selected;
    if (t && t.hasVariableProvider) {
      let n = [];
      if (e.hasNamedChildren) {
        const r = await t.provideVariables(e.notebook.uri, e.extHostId, "named", 0, this.cancellationTokenSource.token).map(s => this.createVariableElement(s, e.notebook)).toPromise();
        n = n.concat(r);
      }
      if (e.indexedChildrenCount > 0) {
        const i = await this.getIndexedChildren(e, t);
        n = n.concat(i);
      }
      return n;
    }
    return [];
  }
  async getIndexedChildren(e, t) {
    const n = [];
    if (e.indexedChildrenCount > kna) {
      const i = Math.floor(Math.max(e.indexedChildrenCount / kna, 100)),
        r = 1e6;
      let s = e.indexStart ?? 0;
      const o = s + Math.min(e.indexedChildrenCount, r);
      for (; s < o; s += i) {
        let a = s + i;
        a > o && (a = o), n.push({
          kind: "variable",
          notebook: e.notebook,
          id: e.id + `${s}`,
          extHostId: e.extHostId,
          name: `[${s}..${a - 1}]`,
          value: "",
          indexedChildrenCount: a - s,
          indexStart: s,
          hasNamedChildren: !1
        });
      }
      e.indexedChildrenCount > r && n.push({
        kind: "variable",
        notebook: e.notebook,
        id: e.id + `${o + 1}`,
        extHostId: e.extHostId,
        name: k(7962, null),
        value: "",
        indexedChildrenCount: 0,
        hasNamedChildren: !1
      });
    } else if (e.indexedChildrenCount > 0) {
      const i = t.provideVariables(e.notebook.uri, e.extHostId, "indexed", e.indexStart ?? 0, this.cancellationTokenSource.token);
      for await (const r of i) if (n.push(this.createVariableElement(r, e.notebook)), n.length >= kna) break;
    }
    return n;
  }
  async getRootVariables(e) {
    const t = this.notebookKernelService.getMatchingKernel(e).selected;
    return t && t.hasVariableProvider ? await t.provideVariables(e.uri, void 0, "named", 0, this.cancellationTokenSource.token).map(i => this.createVariableElement(i, e)).toPromise() : [];
  }
  createVariableElement(e, t) {
    return {
      ...e,
      kind: "variable",
      notebook: t,
      extHostId: e.id,
      id: `${e.id}`
    };
  }
};
I(), Jt(), we(), ut(), nt(), I(), Jt(), Ff(), we(), wi(), M8(), Sn(), yu(), nt(), b$(), I(), Ct(), Zp(), Ir(), eo(), ut();
var UEm = 1e4,
  Kek = 0,
  twa = () => `topReplElement:${Kek++}`,
  gct = class {
    constructor(e, t, n, i, r, s) {
      this.session = e, this.id = t, this.value = n, this.severity = i, this.sourceData = r, this.expression = s, this._count = 1, this._onDidChangeCount = new be();
    }
    toString(e = !1) {
      let t = this.value;
      for (let i = 1; i < this.count; i++) t += (t.endsWith(`
`) ? "" : `
`) + this.value;
      const n = this.sourceData && e ? ` ${this.sourceData.source.name}` : "";
      return t + n;
    }
    getId() {
      return this.id;
    }
    getChildren() {
      return this.expression?.getChildren() || Promise.resolve([]);
    }
    set count(e) {
      this._count = e, this._onDidChangeCount.fire();
    }
    get count() {
      return this._count;
    }
    get onDidChangeCount() {
      return this._onDidChangeCount.event;
    }
    get hasChildren() {
      return !!this.expression?.hasChildren;
    }
  },
  nEr = class {
    constructor(e, t, n, i) {
      this.session = e, this.expression = t, this.severity = n, this.sourceData = i, this.id = zn(), this.hasChildren = t.hasChildren;
    }
    getSession() {
      return this.session;
    }
    getChildren() {
      return this.expression.getChildren();
    }
    toString() {
      return this.expression.toString();
    }
    getId() {
      return this.id;
    }
  },
  $Em = class Bri {
    constructor(t, n, i, r, s) {
      this.id = t, this.name = n, this.valueObj = i, this.sourceData = r, this.annotation = s;
    }
    getId() {
      return this.id;
    }
    getSession() {}
    get value() {
      return this.valueObj === null ? "null" : Array.isArray(this.valueObj) ? `Array[${this.valueObj.length}]` : up(this.valueObj) ? "Object" : ns(this.valueObj) ? `"${this.valueObj}"` : String(this.valueObj) || "";
    }
    get hasChildren() {
      return Array.isArray(this.valueObj) && this.valueObj.length > 0 || up(this.valueObj) && Object.getOwnPropertyNames(this.valueObj).length > 0;
    }
    evaluateLazy() {
      throw new Error("Method not implemented.");
    }
    getChildren() {
      let t = [];
      return Array.isArray(this.valueObj) ? t = this.valueObj.slice(0, Bri.MAX_CHILDREN).map((n, i) => new Bri(`${this.id}:${i}`, String(i), n)) : up(this.valueObj) && (t = Object.getOwnPropertyNames(this.valueObj).slice(0, Bri.MAX_CHILDREN).map((n, i) => new Bri(`${this.id}:${i}`, n, this.valueObj[n]))), Promise.resolve(t);
    }
    toString() {
      return `${this.name}
${this.value}`;
    }
  };
$Em.MAX_CHILDREN = 1e3;
var Yek = $Em,
  iEr = class {
    constructor(e) {
      this.value = e, this.id = zn();
    }
    toString() {
      return this.value;
    }
    getId() {
      return this.id;
    }
  },
  YRt = class extends Fot {
    constructor(e) {
      super(void 0, void 0, 0, zn()), this.originalExpression = e, this._available = !0;
    }
    get available() {
      return this._available;
    }
    async evaluateExpression(e, t, n, i) {
      const r = await super.evaluateExpression(e, t, n, i);
      return this._available = r, r;
    }
    toString() {
      return `${this.value}`;
    }
  },
  HEm = class NLr {
    constructor(t, n, i, r) {
      this.session = t, this.name = n, this.autoExpand = i, this.sourceData = r, this.children = [], this.ended = !1, this.id = `replGroup:${NLr.COUNTER++}`;
    }
    get hasChildren() {
      return !0;
    }
    getId() {
      return this.id;
    }
    toString(t = !1) {
      const n = t && this.sourceData ? ` ${this.sourceData.source.name}` : "";
      return this.name + n;
    }
    addChild(t) {
      const n = this.children.length ? this.children[this.children.length - 1] : void 0;
      n instanceof NLr && !n.hasEnded ? n.addChild(t) : this.children.push(t);
    }
    getChildren() {
      return this.children;
    }
    end() {
      const t = this.children.length ? this.children[this.children.length - 1] : void 0;
      t instanceof NLr && !t.hasEnded ? t.end() : this.ended = !0;
    }
    get hasEnded() {
      return this.ended;
    }
  };
HEm.COUNTER = 0;
var rin = HEm;
function Xek(e, t) {
  return !e && !t ? !0 : e && t ? e.column === t.column && e.lineNumber === t.lineNumber && e.source.uri.toString() === t.source.uri.toString() : !1;
}
var Zek = class Ctg {
  constructor(t) {
    this.configurationService = t, this.replElements = [], this._onDidChangeElements = new be(), this.onDidChangeElements = this._onDidChangeElements.event;
  }
  getReplElements() {
    return this.replElements;
  }
  async addReplExpression(t, n, i) {
    this.addReplElement(new iEr(i));
    const r = new YRt(i);
    await r.evaluateExpression(i, t, n, "repl"), this.addReplElement(r);
  }
  appendToRepl(t, {
    output: n,
    expression: i,
    sev: r,
    source: s
  }) {
    const o = "\x1B[2J",
      a = n.lastIndexOf(o);
    if (a !== -1 && (this.removeReplExpressions(), this.appendToRepl(t, {
      output: k(6173, null),
      sev: Ws.Ignore
    }), n = n.substring(a + o.length)), i) {
      this.addReplElement(n ? new gct(t, twa(), n, r, s, i) : new nEr(t, i, r, s));
      return;
    }
    const c = this.replElements.length ? this.replElements[this.replElements.length - 1] : void 0;
    if (c instanceof gct && c.severity === r) {
      const u = this.configurationService.getValue("debug");
      if (c.value === n && Xek(c.sourceData, s) && u.console.collapseIdenticalLines) {
        c.count++;
        return;
      }
      if (!c.value.endsWith(`
`) && !c.value.endsWith(`\r
`) && c.count === 1) {
        this.replElements[this.replElements.length - 1] = new gct(t, twa(), c.value + n, r, s), this._onDidChangeElements.fire(void 0);
        return;
      }
    }
    const l = new gct(t, twa(), n, r, s);
    this.addReplElement(l);
  }
  startGroup(t, n, i, r) {
    const s = new rin(t, n, i, r);
    this.addReplElement(s);
  }
  endGroup() {
    const t = this.replElements[this.replElements.length - 1];
    t instanceof rin && t.end();
  }
  addReplElement(t) {
    const n = this.replElements.length ? this.replElements[this.replElements.length - 1] : void 0;
    n instanceof rin && !n.hasEnded ? n.addChild(t) : (this.replElements.push(t), this.replElements.length > UEm && this.replElements.splice(0, this.replElements.length - UEm)), this._onDidChangeElements.fire(t);
  }
  removeReplExpressions() {
    this.replElements.length > 0 && (this.replElements = [], this._onDidChangeElements.fire(void 0));
  }
  clone() {
    const t = new Ctg(this.configurationService);
    return t.replElements = this.replElements.slice(), t;
  }
};
I(), Jt(), tg(), Pve(), Ff(), sG(), Si(), Ky(), r$(), Hr(), we(), Ls(), Ar(), ut(), ka(), yu(), rf();
var fct = ze;
function rEr(e) {
  const t = fct(".");
  return t.classList.add("debug-view-content", "file-icon-themable-tree"), e.appendChild(t), t;
}
var Qek = (e, t) => {
    const n = e.name.length,
      i = e.name.length + 2,
      r = [],
      s = [];
    for (const o of t) o.start < n && r.push({
      start: o.start,
      end: Math.min(o.end, n)
    }), o.end > i && s.push({
      start: Math.max(o.start - i, 0),
      end: o.end - i
    });
    return {
      name: r,
      value: s
    };
  },
  WEm = {
    getKeyboardNavigationLabel(e) {
      const t = e.getSession()?.rememberedCapabilities?.supportsANSIStyling;
      return `${e.name}: ${t ? tue(e.value) : e.value}`;
    }
  },
  BYn = class {
    constructor(e, t) {
      this.debugService = e, this.debugVisualizer = t;
    }
    async getChildren(e) {
      const t = this.debugService.getViewModel(),
        n = await this.doGetChildren(e);
      return Promise.all(n.map(async i => {
        const r = t.getVisualizedExpression(i);
        if (typeof r == "string") {
          const s = await this.debugVisualizer.getVisualizedNodeFor(r, i);
          if (s) return t.setVisualizedExpression(i, s), s;
        } else if (r) return r;
        return i;
      }));
    }
  };
BYn = re([C(0, nu), C(1, eyr)], BYn);
var sin = class {
  constructor(e, t, n) {
    this.debugService = e, this.contextViewService = t, this.hoverService = n;
  }
  renderTemplate(e) {
    const t = new We(),
      n = Ze(e, fct(".expression")),
      i = Ze(n, fct("span.name")),
      r = Ze(n, fct("span.lazy-button"));
    r.classList.add(...Ft.asClassNameArray(Oe.eye)), t.add(this.hoverService.setupManagedHover(dh("mouse"), r, k(5403, null)));
    const s = Ze(n, fct("span.type")),
      o = Ze(n, fct("span.value")),
      a = t.add(new nT(i)),
      c = Ze(n, fct(".inputBoxContainer"));
    let l;
    this.renderActionBar && (Ze(n, fct(".span.actionbar-spacer")), l = t.add(new pm(n)));
    const u = {
      expression: n,
      name: i,
      type: s,
      value: o,
      label: a,
      inputBoxContainer: c,
      actionBar: l,
      elementDisposable: new We(),
      templateDisposable: t,
      lazyButton: r,
      currentElement: void 0
    };
    return t.add(Yt(r, On.CLICK, () => {
      u.currentElement && this.debugService.getViewModel().evaluateLazyExpression(u.currentElement);
    })), u;
  }
  renderExpressionElement(e, t, n) {
    n.currentElement = e, this.renderExpression(t.element, n, LE(t.filterData)), n.actionBar && this.renderActionBar(n.actionBar, e, n);
    const i = this.debugService.getViewModel().getSelectedExpression();
    if (e === i?.expression || e instanceof Yx && e.errorMessage) {
      const r = this.getInputBoxOptions(e, !!i?.settingWatch);
      r && n.elementDisposable.add(this.renderInputBox(n.name, n.value, n.inputBoxContainer, r));
    }
  }
  renderInputBox(e, t, n, i) {
    e.style.display = "none", t.style.display = "none", n.style.display = "initial", Hd(n);
    const r = new L5(n, this.contextViewService, {
      ...i,
      inputBoxStyles: uN
    });
    r.value = i.initialValue, r.focus(), r.select();
    const s = f6((a, c) => {
        e.style.display = "", t.style.display = "", n.style.display = "none";
        const l = r.value;
        Oo(o), c && (this.debugService.getViewModel().setSelectedExpression(void 0, !1), i.onFinish(l, a));
      }),
      o = [r, Xp(r.inputElement, On.KEY_DOWN, a => {
        const c = a.equals(ve.Escape),
          l = a.equals(ve.Enter);
        (c || l) && (a.preventDefault(), a.stopPropagation(), s(l, !0));
      }), Yt(r.inputElement, On.BLUR, () => {
        s(!0, !0);
      }), Yt(r.inputElement, On.CLICK, a => {
        a.preventDefault(), a.stopPropagation();
      })];
    return en(() => {
      s(!1, !1);
    });
  }
  disposeElement(e, t, n) {
    n.elementDisposable.clear();
  }
  disposeTemplate(e) {
    e.elementDisposable.dispose(), e.templateDisposable.dispose();
  }
};
sin = re([C(0, nu), C(1, Mv), C(2, _a)], sin), I(), Tm(), Ir(), oc(), us(), My(), fHe();