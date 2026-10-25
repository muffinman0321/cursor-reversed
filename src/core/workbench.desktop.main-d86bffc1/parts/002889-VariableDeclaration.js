var SXS = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._composerId = e, this._composerDataService = t, this._steps = n, this._initialDelayMs = i, this._aborted = !1, this._register(en(() => {
        this._aborted = !0, this._activeTimer !== void 0 && (clearTimeout(this._activeTimer), this._activeTimer = void 0), this._cleanUpGeneratingState();
      }));
    }
    async run() {
      if (await this._delay(this._initialDelayMs), !this._shouldStop()) for (const e of this._steps) {
        if (this._shouldStop()) return;
        switch (e.type) {
          case "text":
            await this._streamText(e.content);
            break;
          case "thinking":
            await this._showThinking(e.shimmerMs, e.thinkingDurationMs);
            break;
          default:
            {
              const t = e;
              throw new Error(`Unexpected welcome step type: ${t.type}`);
            }
        }
      }
    }
    _shouldStop() {
      if (this._aborted) return !0;
      try {
        const e = this._composerDataService.getHandleIfLoaded(this._composerId);
        return e ? this._composerDataService.getLoadedConversation(e).some(n => n.type === kr.HUMAN) ? (this._aborted = !0, !0) : !1 : (this._aborted = !0, !0);
      } catch {
        return this._aborted = !0, !0;
      }
    }
    _delay(e) {
      return new Promise(t => {
        this._activeTimer = setTimeout(t, e);
      });
    }
    _getHandle() {
      return this._composerDataService.getHandleIfLoaded(this._composerId);
    }
    _cleanUpGeneratingState() {
      const e = this._getHandle();
      e && (this._composerDataService.updateComposerDataSetStore(e, t => t("generatingBubbleIds", [])), this._composerDataService.updateComposerDataSetStore(e, t => t("status", "completed")));
    }
    _streamText(e) {
      return new Promise(t => {
        if (this._shouldStop()) {
          t();
          return;
        }
        const n = this._getHandle();
        if (!n) {
          t();
          return;
        }
        const i = {
            ...Ef(),
            type: kr.AI,
            text: ""
          },
          r = i.bubbleId;
        this._composerDataService.appendComposerBubbles(n, [i]).then(() => {
          this._composerDataService.updateComposerDataSetStore(n, l => l("generatingBubbleIds", [r])), this._composerDataService.updateComposerDataSetStore(n, l => l("status", "generating"));
          const s = yXS(e),
            o = Math.max(1, Math.ceil(e.length / s));
          let a = 0;
          const c = () => {
            if (this._shouldStop()) {
              this._cleanUpGeneratingState(), t();
              return;
            }
            const l = this._getHandle();
            if (!l) {
              t();
              return;
            }
            if (a = Math.min(e.length, a + o), this._composerDataService.updateComposerBubbleSetStore(l, r, u => u("text", e.slice(0, a))), a >= e.length) {
              this._composerDataService.updateComposerBubbleSetStore(l, r, u => u("text", e + _XS)), this._composerDataService.updateComposerDataSetStore(l, u => u("generatingBubbleIds", [])), this._composerDataService.updateComposerDataSetStore(l, u => u("status", "completed")), t();
              return;
            }
            this._activeTimer = setTimeout(c, fXS);
          };
          this._activeTimer = setTimeout(c, 0);
        }).catch(() => t());
      });
    }
    _showThinking(e, t) {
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
            ...Ef(),
            type: kr.AI,
            text: "",
            capabilityType: fs.TOOL_FORMER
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
              a("capabilityType", fs.THINKING), a("thinking", {
                text: "",
                signature: ""
              }), a("thinkingDurationMs", t);
            }), this._composerDataService.updateComposerDataSetStore(o, a => a("generatingBubbleIds", [])), this._composerDataService.updateComposerDataSetStore(o, a => a("status", "completed")), n();
          }, e);
        }).catch(() => n());
      });
    }
  },
  Q1r = "onboarding.agentFirst.pendingProjectUri",
  DRt = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this.composerService = e, this.composerDataService = t, this.editorService = n, this.fileDialogService = i, this.fileService = r, this.hostService = s, this.storageService = o, this.layoutService = a, this.pathService = c;
    }
    async createProjectAndReload() {
      const e = Ae.joinPath(this.pathService.userHome({
          preferLocal: !0
        }), "Projects"),
        t = await this.fileDialogService.showOpenDialog({
          title: "Choose a folder for your new project",
          canSelectFiles: !1,
          canSelectFolders: !0,
          canSelectMany: !1,
          defaultUri: e,
          openLabel: "Create Project Here"
        });
      if (!t?.[0]) return;
      const n = t[0];
      await this.fileService.createFolder(n), this.storageService.store(Q1r, n.toString(), -1, 1), this.storageService.store(_gt, n.toString(), -1, 1), this.storageService.store(iYe, "true", -1, 1);
      try {
        await this.hostService.openWindow([{
          folderUri: n
        }], {
          forceReuseWindow: !0
        });
      } catch {
        throw this.storageService.remove(Q1r, -1), this.storageService.remove(_gt, -1), this.storageService.store(iYe, "false", -1, 1), new Error("Failed to open window for onboarding agent intro");
      }
    }
    async resumeAfterWorkspaceOpen() {
      try {
        this.layoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar"), this.storageService.store("workbench.unifiedSidebar.hidden", "true", 1, 1);
        const e = await this.composerService.createComposer({
          partialState: {
            unifiedMode: "agent",
            name: "Welcome to Cursor"
          },
          view: "pane"
        });
        if (!e) return;
        const t = e.composerId,
          n = bXS();
        this._register(new SXS(t, this.composerDataService, n, gXS)).run();
      } catch {
        try {
          this.layoutService.setPartHidden(!1, "workbench.parts.sidebar");
        } catch (e) {
          Vr(e);
        }
      }
    }
  };
DRt.ID = "workbench.contrib.onboardingAgentFirst", DRt = re([C(0, Hh), C(1, Qs), C(2, hn), C(3, Uf), C(4, Mi), C(5, ec), C(6, _n), C(7, Vc), C(8, ql)], DRt), xi.registerCommand(SZy, () => dEt(DRt.ID).createProjectAndReload()), ls(DRt.ID, DRt, {
  lazy: !0
});
var aYn = class {
  constructor(e, t) {
    const n = () => {
        e.remove(Q1r, -1), e.remove(_gt, -1), e.store(iYe, "false", -1, 1);
      },
      i = e.get(Q1r, -1);
    if (i) {
      let r = !1;
      try {
        r = t.isCurrentWorkspace(Ae.parse(i));
      } catch {
        n();
      }
      if (!r) {
        n();
        return;
      }
      n(), dEt(DRt.ID).resumeAfterWorkspaceOpen().catch(Vr);
    }
  }
};
aYn.ID = "workbench.contrib.onboardingResumeCheck", aYn = re([C(0, _n), C(1, ei)], aYn), ls(aYn.ID, aYn, ds.AfterRestored), I(), we(), ka(), DI(), ms();
var cYn = class extends Ee {
  constructor(e, t) {
    super();
    const n = i => e.activeContainer.classList.toggle("context-menu-visible", i);
    this._register(t.onDidShowContextMenu(() => n(!0))), this._register(t.onDidHideContextMenu(() => n(!1)));
  }
};
cYn.ID = "workbench.contrib.contextMenuVisibility", cYn = re([C(0, kC), C(1, Jo)], cYn), ls(cYn.ID, cYn, ds.Eventually), I(), hi(), we(), uqt(), Gl(), El(), jl(), ut(), _h(), Mn(), pr(), ms(), zw(), I(), ut(), zo(), GS(), Ct(), Ag(), zC(), we(), lc(), hi(), Ui(), Ir(), Qt(), Hp(), Sn(), Wi(), nt(), Vn(), Iz(), I(), ut(), dd(), we(), wm(), pr();
var PRt = Object.freeze({
    type: "type",
    displayName: "displayName",
    selector: "selector",
    priority: "priority"
  }),
  kme = Object.freeze({
    id: "id",
    displayName: "displayName",
    mimeTypes: "mimeTypes",
    entrypoint: "entrypoint",
    hardDependencies: "dependencies",
    optionalDependencies: "optionalDependencies",
    requiresMessaging: "requiresMessaging"
  }),
  lYn = Object.freeze({
    type: "type",
    entrypoint: "entrypoint",
    localResourceRoots: "localResourceRoots"
  }),
  kXS = {
    description: k(8260, null),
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
      required: [PRt.type, PRt.displayName, PRt.selector],
      properties: {
        [PRt.type]: {
          type: "string",
          description: k(8261, null)
        },
        [PRt.displayName]: {
          type: "string",
          description: k(8262, null)
        },
        [PRt.selector]: {
          type: "array",
          description: k(8263, null),
          items: {
            type: "object",
            properties: {
              filenamePattern: {
                type: "string",
                description: k(8264, null)
              },
              excludeFileNamePattern: {
                type: "string",
                description: k(8265, null)
              }
            }
          }
        },
        [PRt.priority]: {
          type: "string",
          markdownDeprecationMessage: k(8266, null),
          enum: [sBn.default, sBn.option],
          markdownEnumDescriptions: [k(8267, null), k(8268, null)],
          default: "default"
        }
      }
    }
  },
  g1m = Object.freeze({
    id: "",
    displayName: "",
    mimeTypes: [""],
    entrypoint: ""
  }),
  wXS = {
    description: k(8269, null),
    type: "array",
    defaultSnippets: [{
      body: [g1m]
    }],
    items: {
      defaultSnippets: [{
        body: g1m
      }],
      allOf: [{
        type: "object",
        required: [kme.id, kme.displayName],
        properties: {
          [kme.id]: {
            type: "string",
            description: k(8270, null)
          },
          [kme.displayName]: {
            type: "string",
            description: k(8271, null)
          },
          [kme.hardDependencies]: {
            type: "array",
            uniqueItems: !0,
            items: {
              type: "string"
            },
            markdownDescription: k(8272, null)
          },
          [kme.optionalDependencies]: {
            type: "array",
            uniqueItems: !0,
            items: {
              type: "string"
            },
            markdownDescription: k(8273, null)
          },
          [kme.requiresMessaging]: {
            default: "never",
            enum: ["always", "optional", "never"],
            enumDescriptions: [k(8274, null), k(8275, null), k(8276, null)],
            description: k(8277, null)
          }
        }
      }, {
        oneOf: [{
          required: [kme.entrypoint, kme.mimeTypes],
          properties: {
            [kme.mimeTypes]: {
              type: "array",
              description: k(8278, null),
              items: {
                type: "string"
              }
            },
            [kme.entrypoint]: {
              description: k(8279, null),
              type: "string"
            }
          }
        }, {
          required: [kme.entrypoint],
          properties: {
            [kme.entrypoint]: {
              description: k(8280, null),
              type: "object",
              required: ["extends", "path"],
              properties: {
                extends: {
                  type: "string",
                  description: k(8281, null)
                },
                path: {
                  type: "string",
                  description: k(8282, null)
                }
              }
            }
          }
        }]
      }]
    }
  },
  CXS = {
    description: k(8283, null),
    type: "array",
    defaultSnippets: [{
      body: [{
        type: "",
        entrypoint: ""
      }]
    }],
    items: {
      type: "object",
      required: [lYn.type, lYn.entrypoint],
      properties: {
        [lYn.type]: {
          type: "string",
          description: k(8284, null)
        },
        [lYn.entrypoint]: {
          type: "string",
          description: k(8285, null)
        },
        [lYn.localResourceRoots]: {
          type: "array",
          items: {
            type: "string"
          },
          description: k(8286, null)
        }
      }
    }
  },
  TXS = Iw.registerExtensionPoint({
    extensionPoint: "notebooks",
    jsonSchema: kXS,
    activationEventsGenerator: (e, t) => {
      for (const n of e) n.type && t.push(`onNotebookSerializer:${n.type}`);
    }
  }),
  EXS = Iw.registerExtensionPoint({
    extensionPoint: "notebookRenderer",
    jsonSchema: wXS,
    activationEventsGenerator: (e, t) => {
      for (const n of e) n.id && t.push(`onRenderer:${n.id}`);
    }
  }),
  IXS = Iw.registerExtensionPoint({
    extensionPoint: "notebookPreload",
    jsonSchema: CXS
  }),
  xXS = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.notebooks;
    }
    render(e) {
      const t = e.contributes?.notebooks || [];
      if (!t.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [k(8287, null), k(8288, null)],
        i = t.sort((r, s) => r.type.localeCompare(s.type)).map(r => [r.type, r.displayName]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  },
  AXS = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.notebookRenderer;
    }
    render(e) {
      const t = e.contributes?.notebookRenderer || [];
      if (!t.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [k(8289, null), k(8290, null)],
        i = t.sort((r, s) => r.displayName.localeCompare(s.displayName)).map(r => [r.displayName, r.mimeTypes.join(",")]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  };
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "notebooks",
  label: k(8291, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(xXS)
}), yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "notebookRenderer",
  label: k(8292, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(AXS)
}), I(), Nc(), YEe(), Rz(), ZZ(), $i();
var RXS = class extends xpe {
    constructor(e, t) {
      super(), this.original = e, this.modified = t;
    }
  },
  wme = class extends rI {
    constructor(e, t, n, i, r, s) {
      super(e, t, n, i, void 0, s), this.original = n, this.modified = i, this.viewType = r, this._modifiedTextModel = null, this._originalTextModel = null, this._cachedModel = void 0;
    }
    static create(e, t, n, i, r, s) {
      const o = BC.getOrCreate(e, r, void 0, s),
        a = BC.getOrCreate(e, t, void 0, s);
      return e.createInstance(wme, n, i, o, a, s);
    }
    get resource() {
      return this.modified.resource;
    }
    get editorId() {
      return this.viewType;
    }
    get typeId() {
      return wme.ID;
    }
    async resolve() {
      const [e, t] = await Promise.all([this.original.resolve(), this.modified.resolve()]);
      if (this._cachedModel?.dispose(), !t) throw new Error(`Fail to resolve modified editor model for resource ${this.modified.resource} with notebookType ${this.viewType}`);
      if (!e) throw new Error(`Fail to resolve original editor model for resource ${this.original.resource} with notebookType ${this.viewType}`);
      return this._originalTextModel = e, this._modifiedTextModel = t, this._cachedModel = new RXS(this._originalTextModel, this._modifiedTextModel), this._cachedModel;
    }
    toUntyped() {
      const e = {
          resource: this.original.resource
        },
        t = {
          resource: this.resource
        };
      return {
        original: e,
        modified: t,
        primary: t,
        secondary: e,
        options: {
          override: this.viewType
        }
      };
    }
    matches(e) {
      return this === e ? !0 : e instanceof wme ? this.modified.matches(e.modified) && this.original.matches(e.original) && this.viewType === e.viewType : VV(e) ? this.modified.matches(e.modified) && this.original.matches(e.original) && this.editorId !== void 0 && (this.editorId === e.options?.override || e.options?.override === void 0) : !1;
    }
    dispose() {
      super.dispose(), this._cachedModel?.dispose(), this._cachedModel = void 0, this.original.dispose(), this.modified.dispose(), this._originalTextModel = null, this._modifiedTextModel = null;
    }
  };
wme.ID = "workbench.input.diffNotebookInput", wme = re([C(5, hn)], wme), I(), vkn(), Ct(), t_(), we(), hi(), bu(), Ui(), Ir(), ya(), rr(), El(), Av(), Y9e(), Gl(), zP(), E2e(), dd(), I();
var MXS = class {
    constructor(e, t, n, i, r, s, o) {
      this.resource = e, this.fromIndex = t, this.length = n, this.toIndex = i, this.editingDelegate = r, this.beforedSelections = s, this.endSelections = o, this.type = 0, this.code = "undoredo.textBufferEdit";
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
    rebase(e, t, n, i) {}
  },
  DXS = class {
    constructor(e, t, n, i, r) {
      this.resource = e, this.diffs = t, this.editingDelegate = n, this.beforeHandles = i, this.endHandles = r, this.type = 0, this.code = "undoredo.textBufferEdit";
    }
    get label() {
      return this.diffs.length === 1 && this.diffs[0][1].length === 0 ? this.diffs[0][2].length > 1 ? "Insert Cells" : "Insert Cell" : this.diffs.length === 1 && this.diffs[0][2].length === 0 ? this.diffs[0][1].length > 1 ? "Delete Cells" : "Delete Cell" : "Insert Cell";
    }
    rebase(e, t, n, i) {}
    undo() {
      if (!this.editingDelegate.replaceCell) throw new Error("Notebook Replace Cell not implemented for Undo/Redo");
      this.diffs.forEach(e => {
        this.editingDelegate.replaceCell(e[0], e[2].length, e[1], this.beforeHandles);
      });
    }
    redo() {
      if (!this.editingDelegate.replaceCell) throw new Error("Notebook Replace Cell not implemented for Undo/Redo");
      this.diffs.reverse().forEach(e => {
        this.editingDelegate.replaceCell(e[0], e[1].length, e[2], this.endHandles);
      });
    }
  },
  PXS = class {
    constructor(e, t, n, i, r) {
      this.resource = e, this.index = t, this.oldMetadata = n, this.newMetadata = i, this.editingDelegate = r, this.type = 0, this.label = "Update Cell Metadata", this.code = "undoredo.textBufferEdit";
    }
    rebase(e, t, n, i) {}
    undo() {
      this.editingDelegate.updateCellMetadata && this.editingDelegate.updateCellMetadata(this.index, this.oldMetadata);
    }
    redo() {
      this.editingDelegate.updateCellMetadata && this.editingDelegate.updateCellMetadata(this.index, this.newMetadata);
    }
  };
I(), Ct(), we(), dd();
var J1r = class extends Ee {
  constructor(e) {
    super(), this._rawOutput = e, this._onDidChangeData = this._register(new be()), this.onDidChangeData = this._onDidChangeData.event, this._versionId = 0, this.versionedBufferLengths = {}, this._alternativeOutputId = this._rawOutput.outputId;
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
  replaceData(e) {
    this.versionedBufferLengths = {}, this._rawOutput = e, this.optimizeOutputItems(), this._versionId = this._versionId + 1, this._onDidChangeData.fire();
  }
  appendData(e) {
    this.trackBufferLengths(), this._rawOutput.outputs.push(...e), this.optimizeOutputItems(), this._versionId = this._versionId + 1, this._onDidChangeData.fire();
  }
  trackBufferLengths() {
    this.outputs.forEach(e => {
      xnt(e.mime) && (this.versionedBufferLengths[e.mime] || (this.versionedBufferLengths[e.mime] = {}), this.versionedBufferLengths[e.mime][this.versionId] = e.data.byteLength);
    });
  }
  appendedSinceVersion(e, t) {
    const n = this.versionedBufferLengths[t]?.[e],
      i = this.outputs.find(r => r.mime === t);
    if (n && i) return i.data.slice(n);
  }
  optimizeOutputItems() {
    if (this.outputs.length > 1 && this.outputs.every(e => xnt(e.mime))) {
      const e = new Map(),
        t = [];
      this.outputs.forEach(n => {
        let i;
        e.has(n.mime) ? i = e.get(n.mime) : (i = [], e.set(n.mime, i), t.push(n.mime)), i.push(n.data.buffer);
      }), this.outputs.length = 0, t.forEach(n => {
        const i = po_(e.get(n));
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
function f1m(e) {
  if (!e.length) return null;
  const n = e[0].mime;
  return e.find(r => r.mime !== n) ? null : e.map(r => r.data.toString()).join("");
}
function xnn(e) {
  if (e.length === 1) {
    const t = f1m(e[0].outputs);
    if (t) return t;
  }
  return JSON.stringify(e.map(t => ({
    metadata: t.metadata,
    outputItems: t.outputs.map(n => ({
      mimeType: n.mime,
      data: n.data.toString()
    }))
  })), void 0, "	");
}
I(), Ct(), t_(), we(), eo(), rr(), Ab(), Oas(), Av(), jT(), gn(), uqt(), Ls();
var v1m = class V8a extends Ee {
  constructor(t, n, i, r, s, o, a, c, l, u, h, p, g = void 0) {
    super(), this.uri = t, this.handle = n, this._source = i, this._language = r, this._mime = s, this.cellKind = o, this.collapseState = u, this.transientOptions = h, this._languageService = p, this._languageDetectionService = g, this._onDidChangeTextModel = this._register(new be()), this.onDidChangeTextModel = this._onDidChangeTextModel.event, this._onDidChangeOutputs = this._register(new be()), this.onDidChangeOutputs = this._onDidChangeOutputs.event, this._onDidChangeOutputItems = this._register(new be()), this.onDidChangeOutputItems = this._onDidChangeOutputItems.event, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidChangeMetadata = this._register(new be()), this.onDidChangeMetadata = this._onDidChangeMetadata.event, this._onDidChangeInternalMetadata = this._register(new be()), this.onDidChangeInternalMetadata = this._onDidChangeInternalMetadata.event, this._onDidChangeLanguage = this._register(new be()), this.onDidChangeLanguage = this._onDidChangeLanguage.event, this._textBufferHash = null, this._hash = null, this._versionId = 1, this._alternativeId = 1, this._textModelDisposables = this._register(new We()), this._textModel = void 0, this.autoDetectLanguageThrottler = this._register(new qO(V8a.AUTO_DETECT_LANGUAGE_THROTTLE_DELAY)), this._autoLanguageDetectionEnabled = !1, this._hasLanguageSetExplicitly = !1, this._outputs = a.map(f => new J1r(f)), this._metadata = c ?? {}, this._internalMetadata = l ?? {};
  }
  get outputs() {
    return this._outputs;
  }
  get metadata() {
    return this._metadata;
  }
  set metadata(t) {
    this._metadata = t, this._hash = null, this._onDidChangeMetadata.fire();
  }
  get internalMetadata() {
    return this._internalMetadata;
  }
  set internalMetadata(t) {
    const n = this._internalMetadata.lastRunSuccess !== t.lastRunSuccess;
    t = {
      ...t,
      runStartTimeAdjustment: LXS(this._internalMetadata, t)
    }, this._internalMetadata = t, this._hash = null, this._onDidChangeInternalMetadata.fire({
      lastRunSuccessChanged: n
    });
  }
  get language() {
    return this._language;
  }
  set language(t) {
    this._textModel && this._textModel.getLanguageId() === this._languageService.getLanguageIdByLanguageName(t) && this._textModel.getLanguageId() === this._languageService.getLanguageIdByLanguageName(this.language) || (this._hasLanguageSetExplicitly = !0, this._setLanguageInternal(t));
  }
  get mime() {
    return this._mime;
  }
  set mime(t) {
    this._mime !== t && (this._mime = t, this._hash = null, this._onDidChangeContent.fire("mime"));
  }
  get textBuffer() {
    return this._textBuffer ? this._textBuffer : (this._textBuffer = this._register(jyn(this._source, Twi.LF).textBuffer), this._register(this._textBuffer.onDidChangeContent(() => {
      this._hash = null, this._textModel || this._onDidChangeContent.fire("content"), this.autoDetectLanguage();
    })), this._textBuffer);
  }
  get alternativeId() {
    return this._alternativeId;
  }
  get textModel() {
    return this._textModel;
  }
  set textModel(t) {
    this._textModel !== t && (this._textModelDisposables.clear(), this._textModel = t, this._textModel && (this.setRegisteredLanguage(this._languageService, this._textModel.getLanguageId(), this.language), this._textModelDisposables.add(this._textModel.onDidChangeLanguage(n => this.setRegisteredLanguage(this._languageService, n.newLanguage, this.language))), this._textModelDisposables.add(this._textModel.onWillDispose(() => this.textModel = void 0)), this._textModelDisposables.add(this._textModel.onDidChangeContent(n => {
      this._textModel && (this._versionId = this._textModel.getVersionId(), this._alternativeId = this._textModel.getAlternativeVersionId()), this._textBufferHash = null, this._onDidChangeContent.fire("content"), this._onDidChangeContent.fire({
        type: "model",
        event: n
      });
    })), this._textModel._overwriteVersionId(this._versionId), this._textModel._overwriteAlternativeVersionId(this._versionId), this._onDidChangeTextModel.fire()));
  }
  setRegisteredLanguage(t, n, i) {
    const r = n === ky || n === "jupyter";
    !t.isRegisteredLanguageId(i) && r ? this._onDidChangeLanguage.fire(i) : this.language = n;
  }
  get hasLanguageSetExplicitly() {
    return this._hasLanguageSetExplicitly;
  }
  enableAutoLanguageDetection() {
    this._autoLanguageDetectionEnabled = !0, this.autoDetectLanguage();
  }
  async autoDetectLanguage() {
    this._autoLanguageDetectionEnabled && this.autoDetectLanguageThrottler.trigger(() => this._doAutoDetectLanguage());
  }
  async _doAutoDetectLanguage() {
    if (this.hasLanguageSetExplicitly) return;
    const t = await this._languageDetectionService?.detectLanguage(this.uri);
    t && (this._textModel && this._textModel.getLanguageId() === this._languageService.getLanguageIdByLanguageName(t) && this._textModel.getLanguageId() === this._languageService.getLanguageIdByLanguageName(this.language) || this._setLanguageInternal(t));
  }
  _setLanguageInternal(t) {
    const n = this._languageService.getLanguageIdByLanguageName(t);
    if (n !== null) {
      if (this._textModel) {
        const i = this._languageService.createById(n);
        this._textModel.setLanguage(i.languageId);
      }
      this._language !== t && (this._language = t, this._hash = null, this._onDidChangeLanguage.fire(t), this._onDidChangeContent.fire("language"));
    }
  }
  resetTextBuffer(t) {
    this._textBuffer = t;
  }
  getValue() {
    const t = this.getFullModelRange();
    return this.textBuffer.getEOL() === `
` ? this.textBuffer.getValueInRange(t, PYe.LF) : this.textBuffer.getValueInRange(t, PYe.CRLF);
  }
  getTextBufferHash() {
    if (this._textBufferHash !== null) return this._textBufferHash;
    const t = new Zre(),
      n = this.textBuffer.createSnapshot(!1);
    let i;
    for (; i = n.read();) t.update(i);
    return this._textBufferHash = t.digest(), this._textBufferHash;
  }
  getHashValue() {
    return this._hash !== null ? this._hash : (this._hash = vC([vC(this.language), this.getTextBufferHash(), this._getPersisentMetadata(), this.transientOptions.transientOutputs ? [] : this._outputs.map(t => ({
      outputs: t.outputs.map(n => ({
        mime: n.mime,
        data: Array.from(n.data.buffer)
      })),
      metadata: t.metadata
    }))]), this._hash);
  }
  _getPersisentMetadata() {
    return NRt(this.transientOptions.transientCellMetadata, this.metadata, this.language);
  }
  getTextLength() {
    return this.textBuffer.getLength();
  }
  getFullModelRange() {
    const t = this.textBuffer.getLineCount();
    return new _t(1, 1, t, this.textBuffer.getLineLength(t) + 1);
  }
  spliceNotebookCellOutputs(t) {
    if (t.deleteCount > 0 && t.newOutputs.length > 0) {
      const n = Math.min(t.deleteCount, t.newOutputs.length);
      for (let r = 0; r < n; r++) {
        const s = this.outputs[t.start + r],
          o = t.newOutputs[r];
        this.replaceOutput(s.outputId, o);
      }
      this.outputs.splice(t.start + n, t.deleteCount - n, ...t.newOutputs.slice(n)).forEach(r => r.dispose()), this._onDidChangeOutputs.fire({
        start: t.start + n,
        deleteCount: t.deleteCount - n,
        newOutputs: t.newOutputs.slice(n)
      });
    } else this.outputs.splice(t.start, t.deleteCount, ...t.newOutputs).forEach(i => i.dispose()), this._onDidChangeOutputs.fire(t);
  }
  replaceOutput(t, n) {
    const i = this.outputs.findIndex(s => s.outputId === t);
    return i < 0 ? !1 : (this.outputs[i].replaceData({
      outputs: n.outputs,
      outputId: n.outputId,
      metadata: n.metadata
    }), n.dispose(), this._onDidChangeOutputItems.fire(), !0);
  }
  changeOutputItems(t, n, i) {
    const r = this.outputs.findIndex(o => o.outputId === t);
    if (r < 0) return !1;
    const s = this.outputs[r];
    return n ? s.appendData(i) : s.replaceData({
      outputId: t,
      outputs: i,
      metadata: s.metadata
    }), this._onDidChangeOutputItems.fire(), !0;
  }
  _outputNotEqualFastCheck(t, n) {
    if (t.length !== n.length) return !1;
    for (let i = 0; i < this.outputs.length; i++) {
      const r = t[i],
        s = n[i];
      if (r.outputs.length !== s.outputs.length) return !1;
      for (let o = 0; o < r.outputs.length; o++) if (r.outputs[o].mime !== s.outputs[o].mime || r.outputs[o].data.byteLength !== s.outputs[o].data.byteLength) return !1;
    }
    return !0;
  }
  equal(t) {
    return this.language !== t.language || this.outputs.length !== t.outputs.length || this.getTextLength() !== t.getTextLength() || !this.transientOptions.transientOutputs && !this._outputNotEqualFastCheck(this.outputs, t.outputs) ? !1 : this.getHashValue() === t.getHashValue();
  }
  fastEqual(t, n) {
    if (this.language !== t.language || this.mime !== t.mime || this.cellKind !== t.cellKind || !n && (this.internalMetadata?.executionOrder !== t.internalMetadata?.executionOrder || this.internalMetadata?.lastRunSuccess !== t.internalMetadata?.lastRunSuccess || this.internalMetadata?.runStartTime !== t.internalMetadata?.runStartTime || this.internalMetadata?.runStartTimeAdjustment !== t.internalMetadata?.runStartTimeAdjustment || this.internalMetadata?.runEndTime !== t.internalMetadata?.runEndTime)) return !1;
    if (this._textBuffer) {
      if (!V8a.linesAreEqual(this.textBuffer.getLinesContent(), t.source)) return !1;
    } else if (this._source !== t.source) return !1;
    return !0;
  }
  static linesAreEqual(t, n) {
    const i = ry(n);
    if (t.length !== i.length) return !1;
    for (let r = 0; r < t.length; r++) if (t[r] !== i[r]) return !1;
    return !0;
  }
  dispose() {
    Oo(this._outputs);
    const t = new Gwi([], "", `
`, !1, !1, !0, !0);
    t.dispose(), this._textBuffer = t, super.dispose();
  }
};
v1m.AUTO_DETECT_LANGUAGE_THROTTLE_DELAY = 600;
var Zya = v1m;
function LRt(e) {
  return {
    source: e.getValue(),
    language: e.language,
    mime: e.mime,
    cellKind: e.cellKind,
    outputs: e.outputs.map(t => ({
      outputs: t.outputs,
      outputId: zn()
    })),
    metadata: {}
  };
}
function LXS(e, t) {
  if (e.runStartTime !== t.runStartTime && typeof t.runStartTime == "number") {
    const n = Date.now() - t.runStartTime;
    return n < 0 ? Math.abs(n) : 0;
  } else return t.runStartTimeAdjustment;
}
function NRt(e, t, n, i) {
  let r = {};
  if (e) {
    const a = new Set([...Object.keys(t)]);
    for (const c of a) e[c] || (r[c] = t[c]);
  } else r = t;
  const s = {
    language: n,
    ...r
  };
  return n && (s.language = n), $Zi(i ? Qya(s) : s, {});
}
function Qya(e) {
  return Array.isArray(e) ? e.map(Qya) : e != null && typeof e == "object" && Object.keys(e).length > 0 ? Object.keys(e).sort().reduce((t, n) => (t[n] = Qya(e[n]), t), {}) : e;
}