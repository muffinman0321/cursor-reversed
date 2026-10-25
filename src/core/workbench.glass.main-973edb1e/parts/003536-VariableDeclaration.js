var RpI = class extends at {
    constructor(t, e, n, i) {
      super(), this._composerId = t, this._composerDataService = e, this._steps = n, this._initialDelayMs = i, this._aborted = !1, this._register(On(() => {
        this._aborted = !0, this._activeTimer !== void 0 && (clearTimeout(this._activeTimer), this._activeTimer = void 0), this._cleanUpGeneratingState();
      }));
    }
    async run() {
      if (await this._delay(this._initialDelayMs), !this._shouldStop()) for (const t of this._steps) {
        if (this._shouldStop()) return;
        switch (t.type) {
          case "text":
            await this._streamText(t.content);
            break;
          case "thinking":
            await this._showThinking(t.shimmerMs, t.thinkingDurationMs);
            break;
          default:
            {
              const e = t;
              throw new Error(`Unexpected welcome step type: ${e.type}`);
            }
        }
      }
    }
    _shouldStop() {
      if (this._aborted) return !0;
      try {
        const t = this._composerDataService.getHandleIfLoaded(this._composerId);
        return t ? this._composerDataService.getLoadedConversation(t).some(n => n.type === qr.HUMAN) ? (this._aborted = !0, !0) : !1 : (this._aborted = !0, !0);
      } catch {
        return this._aborted = !0, !0;
      }
    }
    _delay(t) {
      return new Promise(e => {
        this._activeTimer = setTimeout(e, t);
      });
    }
    _getHandle() {
      return this._composerDataService.getHandleIfLoaded(this._composerId);
    }
    _cleanUpGeneratingState() {
      const t = this._getHandle();
      t && (this._composerDataService.updateComposerDataSetStore(t, e => e("generatingBubbleIds", [])), this._composerDataService.updateComposerDataSetStore(t, e => e("status", "completed")));
    }
    _streamText(t) {
      return new Promise(e => {
        if (this._shouldStop()) {
          e();
          return;
        }
        const n = this._getHandle();
        if (!n) {
          e();
          return;
        }
        const i = {
            ...Q_(),
            type: qr.AI,
            text: ""
          },
          r = i.bubbleId;
        this._composerDataService.appendComposerBubbles(n, [i]).then(() => {
          this._composerDataService.updateComposerDataSetStore(n, c => c("generatingBubbleIds", [r])), this._composerDataService.updateComposerDataSetStore(n, c => c("status", "generating"));
          const s = ApI(t),
            o = Math.max(1, Math.ceil(t.length / s));
          let a = 0;
          const l = () => {
            if (this._shouldStop()) {
              this._cleanUpGeneratingState(), e();
              return;
            }
            const c = this._getHandle();
            if (!c) {
              e();
              return;
            }
            if (a = Math.min(t.length, a + o), this._composerDataService.updateComposerBubbleSetStore(c, r, u => u("text", t.slice(0, a))), a >= t.length) {
              this._composerDataService.updateComposerBubbleSetStore(c, r, u => u("text", t + IpI)), this._composerDataService.updateComposerDataSetStore(c, u => u("generatingBubbleIds", [])), this._composerDataService.updateComposerDataSetStore(c, u => u("status", "completed")), e();
              return;
            }
            this._activeTimer = setTimeout(l, TpI);
          };
          this._activeTimer = setTimeout(l, 0);
        }).catch(() => e());
      });
    }
    _showThinking(t, e) {
      return new Promise(n => {
        if (this._shouldStop()) {
          n();
          return;
        }
        const i = this._getHandle();
        if (!i) {
          n();
          return;
        }
        const r = {
            ...Q_(),
            type: qr.AI,
            text: "",
            capabilityType: lo.TOOL_FORMER
          },
          s = r.bubbleId;
        this._composerDataService.appendComposerBubbles(i, [r]).then(() => {
          this._composerDataService.updateComposerDataSetStore(i, o => o("generatingBubbleIds", [s])), this._composerDataService.updateComposerDataSetStore(i, o => o("status", "generating")), this._activeTimer = setTimeout(() => {
            if (this._shouldStop()) {
              this._cleanUpGeneratingState(), n();
              return;
            }
            const o = this._getHandle();
            if (!o) {
              n();
              return;
            }
            this._composerDataService.updateComposerBubbleSetStore(o, s, a => {
              a("capabilityType", lo.THINKING), a("thinking", {
                text: "",
                signature: ""
              }), a("thinkingDurationMs", e);
            }), this._composerDataService.updateComposerDataSetStore(o, a => a("generatingBubbleIds", [])), this._composerDataService.updateComposerDataSetStore(o, a => a("status", "completed")), n();
          }, t);
        }).catch(() => n());
      });
    }
  },
  HXs = "onboarding.agentFirst.pendingProjectUri",
  Qsn = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this.composerService = t, this.composerDataService = e, this.editorService = n, this.fileDialogService = i, this.fileService = r, this.hostService = s, this.storageService = o, this.layoutService = a, this.pathService = l;
    }
    async createProjectAndReload() {
      const t = st.joinPath(this.pathService.userHome({
          preferLocal: !0
        }), "Projects"),
        e = await this.fileDialogService.showOpenDialog({
          title: "Choose a folder for your new project",
          canSelectFiles: !1,
          canSelectFolders: !0,
          canSelectMany: !1,
          defaultUri: t,
          openLabel: "Create Project Here"
        });
      if (!e?.[0]) return;
      const n = e[0];
      await this.fileService.createFolder(n), this.storageService.store(HXs, n.toString(), -1, 1), this.storageService.store(Y9t, n.toString(), -1, 1), this.storageService.store(Mbt, "true", -1, 1);
      try {
        await this.hostService.openWindow([{
          folderUri: n
        }], {
          forceReuseWindow: !0
        });
      } catch {
        throw this.storageService.remove(HXs, -1), this.storageService.remove(Y9t, -1), this.storageService.store(Mbt, "false", -1, 1), new Error("Failed to open window for onboarding agent intro");
      }
    }
    async resumeAfterWorkspaceOpen() {
      try {
        this.layoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar"), this.storageService.store("workbench.unifiedSidebar.hidden", "true", 1, 1);
        const t = await this.composerService.createComposer({
          partialState: {
            unifiedMode: "agent",
            name: "Welcome to Cursor"
          },
          view: "pane"
        });
        if (!t) return;
        const e = t.composerId,
          n = xpI();
        this._register(new RpI(e, this.composerDataService, n, CpI)).run();
      } catch {
        try {
          this.layoutService.setPartHidden(!1, "workbench.parts.sidebar");
        } catch (t) {
          Sr(t);
        }
      }
    }
  };
Qsn.ID = "workbench.contrib.onboardingAgentFirst", Qsn = Ae([F(0, ep), F(1, no), F(2, mr), F(3, Zy), F(4, Vr), F(5, Ec), F(6, yi), F(7, Td), F(8, yd)], Qsn), us.registerCommand(qVg, () => f9t(Qsn.ID).createProjectAndReload()), Wo(Qsn.ID, Qsn, {
  lazy: !0
});
var SYi = class {
  constructor(t, e) {
    const n = () => {
        t.remove(HXs, -1), t.remove(Y9t, -1), t.store(Mbt, "false", -1, 1);
      },
      i = t.get(HXs, -1);
    if (i) {
      let r = !1;
      try {
        r = e.isCurrentWorkspace(st.parse(i));
      } catch {
        n();
      }
      if (!r) {
        n();
        return;
      }
      n(), f9t(Qsn.ID).resumeAfterWorkspaceOpen().catch(Sr);
    }
  }
};
SYi.ID = "workbench.contrib.onboardingResumeCheck", SYi = Ae([F(0, yi), F(1, kr)], SYi), Wo(SYi.ID, SYi, Ho.AfterRestored), E(), Ve(), wg(), ED(), sa();
var kYi = class extends at {
  constructor(t, e) {
    super();
    const n = i => t.activeContainer.classList.toggle("context-menu-visible", i);
    this._register(e.onDidShowContextMenu(() => n(!0))), this._register(e.onDidHideContextMenu(() => n(!1)));
  }
};
kYi.ID = "workbench.contrib.contextMenuVisibility", kYi = Ae([F(0, WI), F(1, Og)], kYi), Wo(kYi.ID, kYi, Ho.Eventually), E(), Un(), E(), hu(), Ve(), Nd(), kt(), AIt(), qt(), $o(), Vi(), E(), Vi(), oU();
var WHR = new pn("userHasOpenedNotebook", !1),
  GHR = new pn("notebookFindWidgetFocused", !1),
  PpI = new pn("interactiveWindowOpen", !1),
  MpI = new pn("mostRecentReplEditor", void 0),
  qHR = ft.equals("activeEditor", nil),
  zHR = ft.equals("activeEditor", Rsf),
  VHR = ft.equals("activeEditor", Psf),
  KHR = new pn("isCompositeNotebook", !1),
  YHR = new pn("notebookEditorFocused", !1),
  XHR = new pn("notebookCellListFocused", !1),
  QHR = new pn("notebookOutputFocused", !1),
  ZHR = new pn("notebookOutputInputFocused", !1),
  DpI = new pn("notebookEditable", !0),
  JHR = new pn("notebookHasRunningCell", !1),
  eWR = new pn("notebookHasSomethingRunning", !1),
  tWR = new pn("notebookUseConsolidatedOutputButton", !1),
  nWR = new pn("notebookCellToolbarLocation", "left"),
  iWR = new pn("notebookCursorNavigationMode", !1),
  rWR = new pn("notebookLastCellFailed", !1),
  sWR = new pn("notebookType", void 0),
  oWR = new pn("notebookCellType", void 0),
  aWR = new pn("notebookCellEditable", !1),
  lWR = new pn("notebookCellFocused", !1),
  cWR = new pn("notebookCellEditorFocused", !1),
  uWR = new pn("notebookCellMarkdownEditMode", !1),
  dWR = new pn("notebookCellLineNumbers", "inherit"),
  hWR = new pn("notebookCellExecutionState", void 0),
  pWR = new pn("notebookCellExecuting", !1),
  mWR = new pn("notebookCellHasOutputs", !1),
  fWR = new pn("notebookCellIsFirstOutput", !1),
  gWR = new pn("hasHiddenOutputs", !1),
  vWR = new pn("notebookCellOutputMimeType", void 0),
  _WR = new pn("notebookCellInputIsCollapsed", !1),
  bWR = new pn("notebookCellOutputIsCollapsed", !1),
  yWR = new pn("notebookCellResource", ""),
  SWR = new pn("notebookCellGenerateByChat", !1),
  kWR = new pn("notebookCellHasErrorDiagnostics", !1),
  wWR = new pn("notebookKernel", void 0),
  CWR = new pn("notebookKernelCount", 0),
  TWR = new pn("notebookKernelSourceCount", 0),
  EWR = new pn("notebookKernelSelected", !1),
  IWR = new pn("notebookInterruptibleKernel", !1),
  xWR = new pn("notebookMissingKernelExtension", !1),
  AWR = new pn("notebookHasOutputs", !1),
  RWR = new pn("kernelHasVariableProvider", !1);
sb(), E(), cd(), mct(), Fle(), AIt(), $o();
var NpI = class extends w9e {
    constructor(t, e) {
      super(), this.original = t, this.modified = e;
    }
  },
  omt = class extends DP {
    constructor(t, e, n, i, r, s) {
      super(t, e, n, i, void 0, s), this.original = n, this.modified = i, this.viewType = r, this._modifiedTextModel = null, this._originalTextModel = null, this._cachedModel = void 0;
    }
    static create(t, e, n, i, r, s) {
      const o = DG.getOrCreate(t, r, void 0, s),
        a = DG.getOrCreate(t, e, void 0, s);
      return t.createInstance(omt, n, i, o, a, s);
    }
    get resource() {
      return this.modified.resource;
    }
    get editorId() {
      return this.viewType;
    }
    get typeId() {
      return omt.ID;
    }
    async resolve() {
      const [t, e] = await Promise.all([this.original.resolve(), this.modified.resolve()]);
      if (this._cachedModel?.dispose(), !e) throw new Error(`Fail to resolve modified editor model for resource ${this.modified.resource} with notebookType ${this.viewType}`);
      if (!t) throw new Error(`Fail to resolve original editor model for resource ${this.original.resource} with notebookType ${this.viewType}`);
      return this._originalTextModel = t, this._modifiedTextModel = e, this._cachedModel = new NpI(this._originalTextModel, this._modifiedTextModel), this._cachedModel;
    }
    toUntyped() {
      const t = {
          resource: this.original.resource
        },
        e = {
          resource: this.resource
        };
      return {
        original: t,
        modified: e,
        primary: e,
        secondary: t,
        options: {
          override: this.viewType
        }
      };
    }
    matches(t) {
      return this === t ? !0 : t instanceof omt ? this.modified.matches(t.modified) && this.original.matches(t.original) && this.viewType === t.viewType : sne(t) ? this.modified.matches(t.modified) && this.original.matches(t.original) && this.editorId !== void 0 && (this.editorId === t.options?.override || t.options?.override === void 0) : !1;
    }
    dispose() {
      super.dispose(), this._cachedModel?.dispose(), this._cachedModel = void 0, this.original.dispose(), this.modified.dispose(), this._originalTextModel = null, this._modifiedTextModel = null;
    }
  };
omt.ID = "workbench.input.diffNotebookInput", omt = Ae([F(5, mr)], omt);
var $Vc = class {
  constructor(t, e, n, i) {
    this.editorGroupService = t, this.instantiationService = i, this._tokenPool = 1, this._disposables = new Pt(), this._notebookEditors = new Map(), this.groupListener = new Map(), this._onNotebookEditorAdd = new Ze(), this._onNotebookEditorsRemove = new Ze(), this.onDidAddNotebookEditor = this._onNotebookEditorAdd.event, this.onDidRemoveNotebookEditor = this._onNotebookEditorsRemove.event, this._borrowableEditors = new Map();
    const r = o => {
      const {
          id: a
        } = o,
        l = [];
      l.push(o.onDidCloseEditor(c => {
        const u = this._borrowableEditors.get(o.id);
        if (!u) return;
        (c.editor instanceof DG || c.editor instanceof omt ? [c.editor] : MPi(c.editor) ? c.editor.editorInputs : []).forEach(h => {
          const p = u.get(h.resource),
            f = p?.findIndex(_ => _.editorType === h.typeId);
          if (!p || f === void 0 || f === -1) return;
          const g = p.splice(f, 1)[0];
          g.token = void 0, this._disposeWidget(g.widget), g.disposableStore.dispose(), g.widget = void 0;
        });
      })), l.push(o.onWillMoveEditor(c => {
        u_0(c.editor) && this._allowWidgetMove(c.editor, c.groupId, c.target), MPi(c.editor) && c.editor.editorInputs.forEach(u => {
          this._allowWidgetMove(u, c.groupId, c.target);
        });
      })), this.groupListener.set(a, l);
    };
    this._disposables.add(t.onDidAddGroup(r)), t.whenReady.then(() => t.groups.forEach(r)), this._disposables.add(t.onDidRemoveGroup(o => {
      const a = this.groupListener.get(o.id);
      a && (a.forEach(c => c.dispose()), this.groupListener.delete(o.id));
      const l = this._borrowableEditors.get(o.id);
      if (this._borrowableEditors.delete(o.id), l) for (const c of l.values()) for (const u of c) u.token = void 0, this._disposeWidget(u.widget), u.disposableStore.dispose();
    })), this._mostRecentRepl = MpI.bindTo(n);
    const s = PpI.bindTo(n);
    this._disposables.add(e.onDidEditorsChange(o => {
      o.event.kind === 5 && !s.get() ? e.editors.find(a => MPi(a)) && s.set(!0) : o.event.kind === 6 && s.get() && (e.editors.find(a => MPi(a)) || s.set(!1));
    }));
  }
  dispose() {
    this._disposables.dispose(), this._onNotebookEditorAdd.dispose(), this._onNotebookEditorsRemove.dispose(), this.groupListener.forEach(t => {
      t.forEach(e => e.dispose());
    }), this.groupListener.clear(), this._borrowableEditors.forEach(t => {
      t.forEach(e => {
        e.forEach(n => n.disposableStore.dispose());
      });
    });
  }
  _disposeWidget(t) {
    t.onWillHide();
    const e = t.getDomNode();
    t.dispose(), e.remove();
  }
  _allowWidgetMove(t, e, n) {
    const i = this.editorGroupService.getPart(e),
      r = this.editorGroupService.getPart(n);
    if (i.windowId !== r.windowId) return;
    const s = this._borrowableEditors.get(n)?.get(t.resource)?.findIndex(u => u.editorType === t.typeId);
    if (s !== void 0 && s !== -1) return;
    const o = this._borrowableEditors.get(e)?.get(t.resource)?.find(u => u.editorType === t.typeId);
    if (!o) throw new Error("no widget at source group");
    const a = this._borrowableEditors.get(e)?.get(t.resource);
    if (a) {
      const u = a.findIndex(d => d.editorType === t.typeId);
      u !== -1 && a.splice(u, 1);
    }
    let l = this._borrowableEditors.get(n);
    l || (l = new od(), this._borrowableEditors.set(n, l));
    const c = l.get(t.resource) ?? [];
    c?.push(o), l.set(t.resource, c);
  }
  retrieveExistingWidgetFromURI(t) {
    for (const e of this._borrowableEditors.values()) {
      const n = e.get(t);
      if (n && n.length > 0) return this._createBorrowValue(n[0].token, n[0]);
    }
  }
  retrieveAllExistingWidgets() {
    const t = [];
    for (const e of this._borrowableEditors.values()) for (const n of e.values()) for (const i of n) t.push(this._createBorrowValue(i.token, i));
    return t;
  }
  retrieveWidget(t, e, n, i, r, s) {
    let o = this._borrowableEditors.get(e)?.get(n.resource)?.find(a => a.editorType === n.typeId);
    if (o) o.token = this._tokenPool++;else {
      const a = t.get(Dr),
        l = t.get(Jte),
        c = new Pt(),
        u = this.createWidget(a, c, l, i, s, r),
        d = this._tokenPool++;
      o = {
        widget: u,
        editorType: n.typeId,
        token: d,
        disposableStore: c
      };
      let h = this._borrowableEditors.get(e);
      h || (h = new od(), this._borrowableEditors.set(e, h));
      const p = h.get(n.resource) ?? [];
      p.push(o), h.set(n.resource, p);
    }
    return this._createBorrowValue(o.token, o);
  }
  createWidget(t, e, n, i, r, s) {
    throw new Error("Notebook editor widgets are unavailable in this workbench: no widget-capable INotebookEditorService is registered");
  }
  _createBorrowValue(t, e) {
    return {
      get value() {
        return e.token === t ? e.widget : void 0;
      }
    };
  }
  addNotebookEditor(t) {
    this._notebookEditors.set(t.getId(), t), this._onNotebookEditorAdd.fire(t);
  }
  removeNotebookEditor(t) {
    const e = t.getViewModel()?.notebookDocument.uri;
    this._notebookEditors.has(t.getId()) && (this._notebookEditors.delete(t.getId()), this._onNotebookEditorsRemove.fire(t)), this._mostRecentRepl.get() === e?.toString() && this._mostRecentRepl.reset();
  }
  getNotebookEditor(t) {
    return this._notebookEditors.get(t);
  }
  getNotebookEditorByCellEditorId(t) {
    for (const e of this._notebookEditors.values()) if (e.codeEditors.some(n => n[1].getId() === t)) return e;
  }
  getCellEditorsBeforeCellEditorId(t) {
    for (const e of this._notebookEditors.values()) if (e.codeEditors.some(n => n[1].getId() === t)) {
      const n = e.codeEditors.findIndex(r => r[1].getId() === t),
        i = e.codeEditors[n][0];
      return e.codeEditors.slice(0, n).map(r => r[1]);
    }
  }
  listNotebookEditors() {
    return [...this._notebookEditors].map(t => t[1]);
  }
  updateReplContextKey(t) {
    this._mostRecentRepl.set(t);
  }
};
$Vc = Ae([F(0, wa), F(1, mr), F(2, Dr), F(3, _n)], $Vc), E(), Yi(), Ve(), Jxn(), Ep(), Vp(), Pm(), Lt(), Jf(), Un(), To(), sa(), Gqe(), E(), Lt(), gu(), nT(), qt(), PT(), cP(), Ve(), hu(), Yi(), Rr(), Eo(), Sn(), Cy(), ur(), fs(), kt(), er(), l9e(), E(), Lt(), d5(), oU(), Ve(), US(), To();
var Zsn = Object.freeze({
    type: "type",
    displayName: "displayName",
    selector: "selector",
    priority: "priority"
  }),
  lIe = Object.freeze({
    id: "id",
    displayName: "displayName",
    mimeTypes: "mimeTypes",
    entrypoint: "entrypoint",
    hardDependencies: "dependencies",
    optionalDependencies: "optionalDependencies",
    requiresMessaging: "requiresMessaging"
  }),
  wYi = Object.freeze({
    type: "type",
    entrypoint: "entrypoint",
    localResourceRoots: "localResourceRoots"
  }),
  LpI = {
    description: D(8260, null),
    type: "array",
    defaultSnippets: [{
      body: [{
        type: "",
        displayName: "",
        selector: [{
          filenamePattern: ""
        }]
      }]
    }],
    items: {
      type: "object",
      required: [Zsn.type, Zsn.displayName, Zsn.selector],
      properties: {
        [Zsn.type]: {
          type: "string",
          description: D(8261, null)
        },
        [Zsn.displayName]: {
          type: "string",
          description: D(8262, null)
        },
        [Zsn.selector]: {
          type: "array",
          description: D(8263, null),
          items: {
            type: "object",
            properties: {
              filenamePattern: {
                type: "string",
                description: D(8264, null)
              },
              excludeFileNamePattern: {
                type: "string",
                description: D(8265, null)
              }
            }
          }
        },
        [Zsn.priority]: {
          type: "string",
          markdownDeprecationMessage: D(8266, null),
          enum: [CEi.default, CEi.option],
          markdownEnumDescriptions: [D(8267, null), D(8268, null)],
          default: "default"
        }
      }
    }
  },
  hMb = Object.freeze({
    id: "",
    displayName: "",
    mimeTypes: [""],
    entrypoint: ""
  }),
  OpI = {
    description: D(8269, null),
    type: "array",
    defaultSnippets: [{
      body: [hMb]
    }],
    items: {
      defaultSnippets: [{
        body: hMb
      }],
      allOf: [{
        type: "object",
        required: [lIe.id, lIe.displayName],
        properties: {
          [lIe.id]: {
            type: "string",
            description: D(8270, null)
          },
          [lIe.displayName]: {
            type: "string",
            description: D(8271, null)
          },
          [lIe.hardDependencies]: {
            type: "array",
            uniqueItems: !0,
            items: {
              type: "string"
            },
            markdownDescription: D(8272, null)
          },
          [lIe.optionalDependencies]: {
            type: "array",
            uniqueItems: !0,
            items: {
              type: "string"
            },
            markdownDescription: D(8273, null)
          },
          [lIe.requiresMessaging]: {
            default: "never",
            enum: ["always", "optional", "never"],
            enumDescriptions: [D(8274, null), D(8275, null), D(8276, null)],
            description: D(8277, null)
          }
        }
      }, {
        oneOf: [{
          required: [lIe.entrypoint, lIe.mimeTypes],
          properties: {
            [lIe.mimeTypes]: {
              type: "array",
              description: D(8278, null),
              items: {
                type: "string"
              }
            },
            [lIe.entrypoint]: {
              description: D(8279, null),
              type: "string"
            }
          }
        }, {
          required: [lIe.entrypoint],
          properties: {
            [lIe.entrypoint]: {
              description: D(8280, null),
              type: "object",
              required: ["extends", "path"],
              properties: {
                extends: {
                  type: "string",
                  description: D(8281, null)
                },
                path: {
                  type: "string",
                  description: D(8282, null)
                }
              }
            }
          }
        }]
      }]
    }
  },
  FpI = {
    description: D(8283, null),
    type: "array",
    defaultSnippets: [{
      body: [{
        type: "",
        entrypoint: ""
      }]
    }],
    items: {
      type: "object",
      required: [wYi.type, wYi.entrypoint],
      properties: {
        [wYi.type]: {
          type: "string",
          description: D(8284, null)
        },
        [wYi.entrypoint]: {
          type: "string",
          description: D(8285, null)
        },
        [wYi.localResourceRoots]: {
          type: "array",
          items: {
            type: "string"
          },
          description: D(8286, null)
        }
      }
    }
  },
  BpI = vI.registerExtensionPoint({
    extensionPoint: "notebooks",
    jsonSchema: LpI,
    activationEventsGenerator: (t, e) => {
      for (const n of t) n.type && e.push(`onNotebookSerializer:${n.type}`);
    }
  }),
  UpI = vI.registerExtensionPoint({
    extensionPoint: "notebookRenderer",
    jsonSchema: OpI,
    activationEventsGenerator: (t, e) => {
      for (const n of t) n.id && e.push(`onRenderer:${n.id}`);
    }
  }),
  jpI = vI.registerExtensionPoint({
    extensionPoint: "notebookPreload",
    jsonSchema: FpI
  }),
  $pI = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.notebooks;
    }
    render(t) {
      const e = t.contributes?.notebooks || [];
      if (!e.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [D(8287, null), D(8288, null)],
        i = e.sort((r, s) => r.type.localeCompare(s.type)).map(r => [r.type, r.displayName]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  },
  HpI = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.notebookRenderer;
    }
    render(t) {
      const e = t.contributes?.notebookRenderer || [];
      if (!e.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [D(8289, null), D(8290, null)],
        i = e.sort((r, s) => r.displayName.localeCompare(s.displayName)).map(r => [r.displayName, r.mimeTypes.join(",")]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  };
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "notebooks",
  label: D(8291, null),
  access: {
    canToggle: !1
  },
  renderer: new qp($pI)
}), Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "notebookRenderer",
  label: D(8292, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(HpI)
}), E(), mui(), qt(), yy(), Ve(), Yi(), sp(), Rr(), Eo(), qc(), Js(), Vp(), AC(), m1t(), Ep(), rB(), hxt(), oU(), E(), kt();
var HVc = (t => (t[t.cell = 0] = "cell", t[t.notebook = 1] = "notebook", t))(HVc || {}),
  WVc = Qn("INotebookExecutionStateService");
E();
var WpI = class {
    constructor(t, e, n, i, r, s, o) {
      this.resource = t, this.fromIndex = e, this.length = n, this.toIndex = i, this.editingDelegate = r, this.beforedSelections = s, this.endSelections = o, this.type = 0, this.code = "undoredo.textBufferEdit";
    }
    get label() {
      return this.length === 1 ? "Move Cell" : "Move Cells";
    }
    undo() {
      if (!this.editingDelegate.moveCell) throw new Error("Notebook Move Cell not implemented for Undo/Redo");
      this.editingDelegate.moveCell(this.toIndex, this.length, this.fromIndex, this.endSelections, this.beforedSelections);
    }
    redo() {
      if (!this.editingDelegate.moveCell) throw new Error("Notebook Move Cell not implemented for Undo/Redo");
      this.editingDelegate.moveCell(this.fromIndex, this.length, this.toIndex, this.beforedSelections, this.endSelections);
    }
    rebase(t, e, n, i) {}
  },
  GpI = class {
    constructor(t, e, n, i, r) {
      this.resource = t, this.diffs = e, this.editingDelegate = n, this.beforeHandles = i, this.endHandles = r, this.type = 0, this.code = "undoredo.textBufferEdit";
    }
    get label() {
      return this.diffs.length === 1 && this.diffs[0][1].length === 0 ? this.diffs[0][2].length > 1 ? "Insert Cells" : "Insert Cell" : this.diffs.length === 1 && this.diffs[0][2].length === 0 ? this.diffs[0][1].length > 1 ? "Delete Cells" : "Delete Cell" : "Insert Cell";
    }
    rebase(t, e, n, i) {}
    undo() {
      if (!this.editingDelegate.replaceCell) throw new Error("Notebook Replace Cell not implemented for Undo/Redo");
      this.diffs.forEach(t => {
        this.editingDelegate.replaceCell(t[0], t[2].length, t[1], this.beforeHandles);
      });
    }
    redo() {
      if (!this.editingDelegate.replaceCell) throw new Error("Notebook Replace Cell not implemented for Undo/Redo");
      this.diffs.reverse().forEach(t => {
        this.editingDelegate.replaceCell(t[0], t[1].length, t[2], this.endHandles);
      });
    }
  },
  qpI = class {
    constructor(t, e, n, i, r) {
      this.resource = t, this.index = e, this.oldMetadata = n, this.newMetadata = i, this.editingDelegate = r, this.type = 0, this.label = "Update Cell Metadata", this.code = "undoredo.textBufferEdit";
    }
    rebase(t, e, n, i) {}
    undo() {
      this.editingDelegate.updateCellMetadata && this.editingDelegate.updateCellMetadata(this.index, this.oldMetadata);
    }
    redo() {
      this.editingDelegate.updateCellMetadata && this.editingDelegate.updateCellMetadata(this.index, this.newMetadata);
    }
  };
E(), qt(), Ve(), oU();
var WXs = class extends at {
  constructor(t) {
    super(), this._rawOutput = t, this._onDidChangeData = this._register(new Ze()), this.onDidChangeData = this._onDidChangeData.event, this._versionId = 0, this.versionedBufferLengths = {}, this._alternativeOutputId = this._rawOutput.outputId;
  }
  get outputs() {
    return this._rawOutput.outputs || [];
  }
  get metadata() {
    return this._rawOutput.metadata;
  }
  get outputId() {
    return this._rawOutput.outputId;
  }
  get alternativeOutputId() {
    return this._alternativeOutputId;
  }
  get versionId() {
    return this._versionId;
  }
  replaceData(t) {
    this.versionedBufferLengths = {}, this._rawOutput = t, this.optimizeOutputItems(), this._versionId = this._versionId + 1, this._onDidChangeData.fire();
  }
  appendData(t) {
    this.trackBufferLengths(), this._rawOutput.outputs.push(...t), this.optimizeOutputItems(), this._versionId = this._versionId + 1, this._onDidChangeData.fire();
  }
  trackBufferLengths() {
    this.outputs.forEach(t => {
      til(t.mime) && (this.versionedBufferLengths[t.mime] || (this.versionedBufferLengths[t.mime] = {}), this.versionedBufferLengths[t.mime][this.versionId] = t.data.byteLength);
    });
  }
  appendedSinceVersion(t, e) {
    const n = this.versionedBufferLengths[e]?.[t],
      i = this.outputs.find(r => r.mime === e);
    if (n && i) return i.data.slice(n);
  }
  optimizeOutputItems() {
    if (this.outputs.length > 1 && this.outputs.every(t => til(t.mime))) {
      const t = new Map(),
        e = [];
      this.outputs.forEach(n => {
        let i;
        t.has(n.mime) ? i = t.get(n.mime) : (i = [], t.set(n.mime, i), e.push(n.mime)), i.push(n.data.buffer);
      }), this.outputs.length = 0, e.forEach(n => {
        const i = eNk(t.get(n));
        this.outputs.push({
          mime: n,
          data: i.data
        }), i.didCompression && (this.versionedBufferLengths = {});
      });
    }
  }
  asDto() {
    return {
      metadata: this._rawOutput.metadata,
      outputs: this._rawOutput.outputs,
      outputId: this._rawOutput.outputId
    };
  }
  bumpVersion() {
    this._versionId = this._versionId + 1;
  }
};
function pMb(t) {
  if (!t.length) return null;
  const n = t[0].mime;
  return t.find(r => r.mime !== n) ? null : t.map(r => r.data.toString()).join("");
}
function mMb(t) {
  if (t.length === 1) {
    const e = pMb(t[0].outputs);
    if (e) return e;
  }
  return JSON.stringify(t.map(e => ({
    metadata: e.metadata,
    outputItems: e.outputs.map(n => ({
      mimeType: n.mime,
      data: n.data.toString()
    }))
  })), void 0, "	");
}
E(), qt(), yy(), Ve(), ta(), Js(), Jw(), fXo(), AC(), b4(), Xn(), Jxn(), Da();