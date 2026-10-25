var k1m = class extends Ee {
    constructor(e) {
      super(), this.notebookModel = e, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._textBufferHash = null, this.uri = kZi.generate(this.notebookModel.uri), this._register(this.notebookModel.onDidChangeContent(t => {
        t.rawEvents.some(n => n.kind === xf.ChangeDocumentMetadata || n.kind === xf.ModelChange) && (this._textBuffer?.dispose(), this._textBuffer = void 0, this._textBufferHash = null, this._onDidChange.fire());
      }));
    }
    get metadata() {
      return this.notebookModel.metadata;
    }
    get textBuffer() {
      if (this._textBuffer) return this._textBuffer;
      const e = uSa(this.notebookModel.transientOptions.transientDocumentMetadata, this.metadata);
      return this._textBuffer = this._register(jyn(e, 1).textBuffer), this._register(this._textBuffer.onDidChangeContent(() => {
        this._onDidChange.fire();
      })), this._textBuffer;
    }
    getHash() {
      if (this._textBufferHash !== null) return this._textBufferHash;
      const e = new Zre(),
        t = this.textBuffer.createSnapshot(!1);
      let n;
      for (; n = t.read();) e.update(n);
      return this._textBufferHash = e.digest(), this._textBufferHash;
    }
    getValue() {
      const e = this.getFullModelRange();
      return this.textBuffer.getEOL() === `
` ? this.textBuffer.getValueInRange(e, 1) : this.textBuffer.getValueInRange(e, 2);
    }
    getFullModelRange() {
      const e = this.textBuffer.getLineCount();
      return new _t(1, 1, e, this.textBuffer.getLineLength(e) + 1);
    }
  },
  Dnn = class extends Ee {
    constructor(e, t, n) {
      super(), this.codeEditorService = n, this._uriComparisonKeyComputer = this._register(new on()), this.updateCellUndoRedoComparisonKey(t, e), this._register(t.onDidChangeConfiguration(i => {
        i.affectsConfiguration(Kr.undoRedoPerCell) && this.updateCellUndoRedoComparisonKey(t, e);
      })), this.codeEditorService.registerDecorationType("comment-controller", hGp, {});
    }
    updateCellUndoRedoComparisonKey(e, t) {
      const n = e.getValue(Kr.undoRedoPerCell);
      n ? this._uriComparisonKeyComputer.clear() : this._uriComparisonKeyComputer.value || (this._uriComparisonKeyComputer.value = t.registerUriComparisonKeyComputer(vm.scheme, {
        getComparisonKey: i => n ? i.toString() : Dnn._getCellUndoRedoComparisonKey(i)
      }));
    }
    static _getCellUndoRedoComparisonKey(e) {
      const t = vm.parse(e);
      return t ? t.notebook.toString() : e.toString();
    }
  };
Dnn.ID = "workbench.contrib.notebook", Dnn = re([C(0, qP), C(1, qt), C(2, ic)], Dnn);
var dYn = class {
  constructor(e, t, n, i) {
    this._modelService = t, this._languageService = n, this._notebookModelResolverService = i, this._registration = e.registerTextModelContentProvider(vm.scheme, this);
  }
  dispose() {
    this._registration.dispose();
  }
  async provideTextContent(e) {
    const t = this._modelService.getModel(e);
    if (t) return t;
    const n = vm.parse(e);
    if (!n) return null;
    const i = await this._notebookModelResolverService.resolve(n.notebook);
    let r = null;
    if (!i.object.isResolved()) return null;
    for (const o of i.object.notebook.cells) if (o.uri.toString() === e.toString()) {
      const a = {
          create: u => {
            const h = u === 2 ? `\r
` : `
`;
            return o.textBuffer.setEOL(h), {
              textBuffer: o.textBuffer,
              disposable: Ee.None
            };
          },
          getFirstLineText: u => o.textBuffer.getLineContent(1).substring(0, u)
        },
        c = this._languageService.getLanguageIdByLanguageName(o.language),
        l = c ? this._languageService.createById(c) : o.cellKind === eu.Markup ? this._languageService.createById("markdown") : this._languageService.createByFilepathOrFirstLine(e, o.textBuffer.getLineContent(1));
      r = this._modelService.createModel(a, l, e);
      break;
    }
    if (!r) return i.dispose(), null;
    const s = It.any(r.onWillDispose, i.object.notebook.onWillDispose)(() => {
      s.dispose(), i.dispose();
    });
    return r;
  }
};
dYn.ID = "workbench.contrib.cellContentProvider", dYn = re([C(0, wc), C(1, yc), C(2, gc), C(3, XG)], dYn);
var hYn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._modelService = t, this._languageService = n, this._labelService = i, this._notebookModelResolverService = r, this._disposables = this._register(new We()), this._disposables.add(e.registerTextModelContentProvider(ft.vscodeNotebookCellMetadata, {
      provideTextContent: this.provideMetadataTextContent.bind(this)
    })), this._disposables.add(e.registerTextModelContentProvider(ft.vscodeNotebookCellOutput, {
      provideTextContent: this.provideOutputTextContent.bind(this)
    })), this._disposables.add(this._labelService.registerFormatter({
      scheme: ft.vscodeNotebookCellMetadata,
      formatting: {
        label: "${path} (metadata)",
        separator: "/"
      }
    })), this._disposables.add(this._labelService.registerFormatter({
      scheme: ft.vscodeNotebookCellOutput,
      formatting: {
        label: "${path} (output)",
        separator: "/"
      }
    }));
  }
  async provideMetadataTextContent(e) {
    const t = this._modelService.getModel(e);
    if (t) return t;
    const n = vm.parseCellPropertyUri(e, ft.vscodeNotebookCellMetadata);
    if (!n) return null;
    const i = await this._notebookModelResolverService.resolve(n.notebook);
    let r = null;
    const s = this._languageService.createById("json"),
      o = new We();
    for (const c of i.object.notebook.cells) if (c.handle === n.handle) {
      const l = i.object.notebook.cells.indexOf(c),
        u = NRt(i.object.notebook.transientOptions.transientCellMetadata, c.metadata, c.language, !0);
      r = this._modelService.createModel(u, s, e), this._disposables.add(o.add(i.object.notebook.onDidChangeContent(h => {
        if (r && h.rawEvents.some(p => (p.kind === xf.ChangeCellMetadata || p.kind === xf.ChangeCellLanguage) && p.index === l)) {
          const p = NRt(i.object.notebook.transientOptions.transientCellMetadata, c.metadata, c.language, !0);
          r.getValue() !== p && r.setValue(p);
        }
      })));
      break;
    }
    if (!r) return i.dispose(), null;
    const a = r.onWillDispose(() => {
      o.dispose(), a.dispose(), i.dispose();
    });
    return r;
  }
  parseStreamOutput(e) {
    if (!e) return;
    const t = f1m(e.outputs);
    if (t) return {
      content: t,
      mode: this._languageService.createById(ky)
    };
  }
  _getResult(e, t) {
    let n;
    const i = this._languageService.createById("json"),
      r = t.outputs.find(c => c.outputId === e.outputId || c.alternativeOutputId === e.outputId),
      s = this.parseStreamOutput(r);
    if (s) return n = s, n;
    const o = t.outputs.map(c => ({
      metadata: c.metadata,
      outputItems: c.outputs.map(l => ({
        mimeType: l.mime,
        data: l.data.toString()
      }))
    }));
    return n = {
      content: $Zi(o, {}),
      mode: i
    }, n;
  }
  async provideOutputsTextContent(e) {
    const t = this._modelService.getModel(e);
    if (t) return t;
    const n = vm.parseCellPropertyUri(e, ft.vscodeNotebookCellOutput);
    if (!n) return null;
    const i = await this._notebookModelResolverService.resolve(n.notebook),
      r = i.object.notebook.cells.find(l => l.handle === n.handle);
    if (!r) return i.dispose(), null;
    const s = this._languageService.createById("json"),
      o = this._modelService.createModel(xnn(r.outputs || []), s, e, !0),
      a = It.any(r.onDidChangeOutputs ?? It.None, r.onDidChangeOutputItems ?? It.None)(() => {
        o.setValue(xnn(r.outputs || []));
      }),
      c = o.onWillDispose(() => {
        c.dispose(), a.dispose(), i.dispose();
      });
    return o;
  }
  async provideOutputTextContent(e) {
    const t = this._modelService.getModel(e);
    if (t) return t;
    const n = vm.parseCellOutputUri(e);
    if (!n) return this.provideOutputsTextContent(e);
    const i = await this._notebookModelResolverService.resolve(n.notebook),
      r = i.object.notebook.cells.find(l => !!l.outputs.find(u => u.outputId === n.outputId || u.alternativeOutputId === n.outputId));
    if (!r) return i.dispose(), null;
    const s = this._getResult(n, r);
    if (!s) return i.dispose(), null;
    const o = this._modelService.createModel(s.content, s.mode, e),
      a = It.any(r.onDidChangeOutputs ?? It.None, r.onDidChangeOutputItems ?? It.None)(() => {
        const l = this._getResult(n, r);
        l && (o.setValue(l.content), o.setLanguage(l.mode.languageId));
      }),
      c = o.onWillDispose(() => {
        c.dispose(), a.dispose(), i.dispose();
      });
    return o;
  }
};
hYn.ID = "workbench.contrib.cellInfoContentProvider", hYn = re([C(0, wc), C(1, yc), C(2, gc), C(3, pc), C(4, XG)], hYn);
var pYn = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._modelService = t, this._languageService = n, this._labelService = i, this._notebookModelResolverService = r, this._disposables = this._register(new We()), this._disposables.add(e.registerTextModelContentProvider(ft.vscodeNotebookMetadata, {
      provideTextContent: this.provideMetadataTextContent.bind(this)
    })), this._disposables.add(this._labelService.registerFormatter({
      scheme: ft.vscodeNotebookMetadata,
      formatting: {
        label: "${path} (metadata)",
        separator: "/"
      }
    }));
  }
  async provideMetadataTextContent(e) {
    const t = this._modelService.getModel(e);
    if (t) return t;
    const n = kZi.parse(e);
    if (!n) return null;
    const i = await this._notebookModelResolverService.resolve(n);
    let r = null;
    const s = this._languageService.createById("json"),
      o = new We(),
      a = uSa(i.object.notebook.transientOptions.transientDocumentMetadata, i.object.notebook.metadata);
    if (r = this._modelService.createModel(a, s, e), !r) return i.dispose(), null;
    this._disposables.add(o.add(i.object.notebook.onDidChangeContent(l => {
      if (r && l.rawEvents.some(u => u.kind === xf.ChangeCellContent || u.kind === xf.ChangeDocumentMetadata || u.kind === xf.ModelChange)) {
        const u = uSa(i.object.notebook.transientOptions.transientDocumentMetadata, i.object.notebook.metadata);
        r.getValue() !== u && r.setValue(u);
      }
    })));
    const c = r.onWillDispose(() => {
      o.dispose(), c.dispose(), i.dispose();
    });
    return r;
  }
};
pYn.ID = "workbench.contrib.notebookMetadataContentProvider", pYn = re([C(0, wc), C(1, yc), C(2, gc), C(3, pc), C(4, XG)], pYn);
var dSa = class extends Ee {
  constructor() {
    super(), this.registerMetadataSchemas();
  }
  registerMetadataSchemas() {
    const e = yn.as(p2.JSONContribution),
      t = {
        properties: {
          language: {
            type: "string",
            description: "The language for the cell"
          }
        },
        additionalProperties: !0,
        allowTrailingCommas: !0,
        allowComments: !0
      };
    e.registerSchema("vscode://schemas/notebook/cellmetadata", t);
  }
};
dSa.ID = "workbench.contrib.registerCellSchemas";
var mYn = class {
  constructor(e, t) {
    this._notebookService = e, t.setNotebookTypeResolver(this._getNotebookInfo.bind(this));
  }
  _getNotebookInfo(e) {
    const t = vm.parse(e);
    if (!t) return;
    const n = this._notebookService.getNotebookTextModel(t.notebook);
    if (n) return {
      uri: n.uri,
      type: n.viewType
    };
  }
};
mYn.ID = "workbench.contrib.notebookLanguageSelectorScoreRefine", mYn = re([C(0, P_), C(1, sl)], mYn), ls(Dnn.ID, Dnn, ds.BlockStartup), ls(dYn.ID, dYn, ds.BlockStartup), ls(hYn.ID, hYn, ds.BlockStartup), ls(pYn.ID, pYn, ds.BlockStartup), ls(dSa.ID, dSa, ds.BlockStartup), ls(mYn.ID, mYn, ds.BlockRestore), un(P_, uYn, 1), un(XG, rSa, 1), un(I_r, WXS, 1), un(ET, sSa, 1), un(kWe, sTr, 1);
var hSa = {};
function qXS(e) {
  return typeof e.type < "u" || typeof e.anyOf < "u";
}
for (const e of MYe) {
  const t = e.schema;
  if (t) if (qXS(t)) hSa[`editor.${e.name}`] = t;else for (const n in t) Object.hasOwnProperty.call(t, n) && (hSa[n] = t[n]);
}
var zXS = {
    description: k(8146, null),
    default: {},
    allOf: [{
      properties: hSa
    }],
    tags: ["notebookLayout"]
  },
  KXS = yn.as(gu.Configuration);
KXS.registerConfiguration({
  id: "notebook",
  order: 100,
  title: k(8147, null),
  type: "object",
  properties: {
    [Kr.displayOrder]: {
      description: k(8148, null),
      type: "array",
      items: {
        type: "string"
      },
      default: []
    },
    [Kr.cellToolbarLocation]: {
      description: k(8149, null),
      type: "object",
      additionalProperties: {
        markdownDescription: k(8150, null),
        type: "string",
        enum: ["left", "right", "hidden"]
      },
      default: {
        default: "right"
      },
      tags: ["notebookLayout"]
    },
    [Kr.showCellStatusBar]: {
      description: k(8151, null),
      type: "string",
      enum: ["hidden", "visible", "visibleAfterExecute"],
      enumDescriptions: [k(8152, null), k(8153, null), k(8154, null)],
      default: "visible",
      tags: ["notebookLayout"]
    },
    [Kr.cellExecutionTimeVerbosity]: {
      description: k(8155, null),
      type: "string",
      enum: ["default", "verbose"],
      enumDescriptions: [k(8156, null), k(8157, null)],
      default: "default",
      tags: ["notebookLayout"]
    },
    [Kr.textDiffEditorPreview]: {
      description: k(8158, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Kr.diffOverviewRuler]: {
      description: k(8159, null),
      type: "boolean",
      default: !1,
      tags: ["notebookLayout"]
    },
    [Kr.cellToolbarVisibility]: {
      markdownDescription: k(8160, null),
      type: "string",
      enum: ["hover", "click"],
      default: "click",
      tags: ["notebookLayout"]
    },
    [Kr.undoRedoPerCell]: {
      description: k(8161, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Kr.compactView]: {
      description: k(8162, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Kr.focusIndicator]: {
      description: k(8163, null),
      type: "string",
      enum: ["border", "gutter"],
      default: "gutter",
      tags: ["notebookLayout"]
    },
    [Kr.insertToolbarLocation]: {
      description: k(8164, null),
      type: "string",
      enum: ["betweenCells", "notebookToolbar", "both", "hidden"],
      enumDescriptions: [k(8165, null), k(8166, null), k(8167, null), k(8168, null)],
      default: "both",
      tags: ["notebookLayout"]
    },
    [Kr.globalToolbar]: {
      description: k(8169, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Kr.stickyScrollEnabled]: {
      description: k(8170, null),
      type: "boolean",
      default: !1,
      tags: ["notebookLayout"]
    },
    [Kr.stickyScrollMode]: {
      description: k(8171, null),
      type: "string",
      enum: ["flat", "indented"],
      enumDescriptions: [k(8172, null), k(8173, null)],
      default: "indented",
      tags: ["notebookLayout"]
    },
    [Kr.consolidatedOutputButton]: {
      description: k(8174, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Kr.showFoldingControls]: {
      description: k(8175, null),
      type: "string",
      enum: ["always", "never", "mouseover"],
      enumDescriptions: [k(8176, null), k(8177, null), k(8178, null)],
      default: "mouseover",
      tags: ["notebookLayout"]
    },
    [Kr.dragAndDropEnabled]: {
      description: k(8179, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Kr.consolidatedRunButton]: {
      description: k(8180, null),
      type: "boolean",
      default: !1,
      tags: ["notebookLayout"]
    },
    [Kr.globalToolbarShowLabel]: {
      description: k(8181, null),
      type: "string",
      enum: ["always", "never", "dynamic"],
      default: "always",
      tags: ["notebookLayout"]
    },
    [Kr.textOutputLineLimit]: {
      markdownDescription: k(8182, null, "`#notebook.output.scrolling#`"),
      type: "number",
      default: 30,
      tags: ["notebookLayout", "notebookOutputLayout"],
      minimum: 1
    },
    [Kr.LinkifyOutputFilePaths]: {
      description: k(8183, null),
      type: "boolean",
      default: !0,
      tags: ["notebookOutputLayout"]
    },
    [Kr.minimalErrorRendering]: {
      description: k(8184, null),
      type: "boolean",
      default: !1,
      tags: ["notebookOutputLayout"]
    },
    [Kr.markupFontSize]: {
      markdownDescription: k(8185, null, "`0`", "`#editor.fontSize#`"),
      type: "number",
      default: 0,
      tags: ["notebookLayout"]
    },
    [Kr.markdownLineHeight]: {
      markdownDescription: k(8186, null, "`0`", "`normal`"),
      type: "number",
      default: 0,
      tags: ["notebookLayout"]
    },
    [Kr.cellEditorOptionsCustomizations]: zXS,
    [Kr.interactiveWindowCollapseCodeCells]: {
      markdownDescription: k(8187, null),
      type: "string",
      enum: ["always", "never", "fromEditor"],
      default: "fromEditor"
    },
    [Kr.outputLineHeight]: {
      markdownDescription: k(8188, null),
      type: "number",
      default: 0,
      tags: ["notebookLayout", "notebookOutputLayout"]
    },
    [Kr.outputFontSize]: {
      markdownDescription: k(8189, null, "`#editor.fontSize#`"),
      type: "number",
      default: 0,
      tags: ["notebookLayout", "notebookOutputLayout"]
    },
    [Kr.outputFontFamily]: {
      markdownDescription: k(8190, null, "`#editor.fontFamily#`"),
      type: "string",
      tags: ["notebookLayout", "notebookOutputLayout"]
    },
    [Kr.outputScrolling]: {
      markdownDescription: k(8191, null),
      type: "boolean",
      tags: ["notebookLayout", "notebookOutputLayout"],
      default: typeof sw.quality == "string" && sw.quality !== "stable"
    },
    [Kr.outputWordWrap]: {
      markdownDescription: k(8192, null),
      type: "boolean",
      tags: ["notebookLayout", "notebookOutputLayout"],
      default: !1
    },
    [Kr.defaultFormatter]: {
      description: k(8193, null),
      type: ["string", "null"],
      default: null,
      enum: Xx.extensionIds,
      enumItemLabels: Xx.extensionItemLabels,
      markdownEnumDescriptions: Xx.extensionDescriptions
    },
    [Kr.formatOnSave]: {
      markdownDescription: k(8194, null, "`#files.autoSave#`"),
      type: "boolean",
      tags: ["notebookLayout"],
      default: !1
    },
    [Kr.insertFinalNewline]: {
      markdownDescription: k(8195, null),
      type: "boolean",
      tags: ["notebookLayout"],
      default: !1
    },
    [Kr.formatOnCellExecution]: {
      markdownDescription: k(8196, null),
      type: "boolean",
      default: !1
    },
    [Kr.confirmDeleteRunningCell]: {
      markdownDescription: k(8197, null),
      type: "boolean",
      default: !0
    },
    [Kr.findFilters]: {
      markdownDescription: k(8198, null),
      type: "object",
      properties: {
        markupSource: {
          type: "boolean",
          default: !0
        },
        markupPreview: {
          type: "boolean",
          default: !0
        },
        codeSource: {
          type: "boolean",
          default: !0
        },
        codeOutput: {
          type: "boolean",
          default: !0
        }
      },
      default: {
        markupSource: !0,
        markupPreview: !0,
        codeSource: !0,
        codeOutput: !0
      },
      tags: ["notebookLayout"]
    },
    [Kr.remoteSaving]: {
      markdownDescription: k(8199, null),
      type: "boolean",
      default: typeof sw.quality == "string" && sw.quality !== "stable",
      tags: ["experimental"]
    },
    [Kr.scrollToRevealCell]: {
      markdownDescription: k(8200, null, "notebook.cell.executeAndSelectBelow"),
      type: "string",
      enum: ["fullCell", "firstLine", "none"],
      markdownEnumDescriptions: [k(8201, null), k(8202, null), k(8203, null)],
      default: "fullCell"
    },
    [Kr.cellGenerate]: {
      markdownDescription: k(8204, null),
      type: "boolean",
      default: !0
    },
    [Kr.notebookVariablesView]: {
      markdownDescription: k(8205, null),
      type: "boolean",
      default: !1
    },
    [Kr.notebookInlineValues]: {
      markdownDescription: k(8206, null),
      type: "string",
      enum: ["on", "auto", "off"],
      enumDescriptions: [k(8207, null), k(8208, null), k(8209, null)],
      default: "off"
    },
    [Kr.cellFailureDiagnostics]: {
      markdownDescription: k(8210, null),
      type: "boolean",
      default: !0
    },
    [Kr.outputBackupSizeLimit]: {
      markdownDescription: k(8211, null),
      type: "number",
      default: 1e4
    },
    [Kr.multiCursor]: {
      markdownDescription: k(8212, null),
      type: "boolean",
      default: !1
    },
    [Kr.markupFontFamily]: {
      markdownDescription: k(8213, null),
      type: "string",
      default: "",
      tags: ["notebookLayout"]
    }
  }
}), I(), I(), Ct(), ut(), ni(), Sn(), _h(), dn(), pr(), Id(), I(), I(), ut();
var Jz = De(8e3, "Notebook"),
  lxe = "_notebook.selectKernel";
Qt(), ut(), ni(), dn(), Kg(), I(), dn(), dd();
var YXS = new Mt("userHasOpenedNotebook", !1),
  pSa = new Mt("notebookFindWidgetFocused", !1),
  w1m = new Mt("interactiveWindowOpen", !1),
  FRt = new Mt("mostRecentReplEditor", void 0),
  IT = he.equals("activeEditor", Ant),
  C1m = he.equals("activeEditor", XVt),
  XXS = he.equals("activeEditor", yZi),
  eK = new Mt("isCompositeNotebook", !1),
  dv = new Mt("notebookEditorFocused", !1),
  R9 = new Mt("notebookCellListFocused", !1),
  OGe = new Mt("notebookOutputFocused", !1),
  gYn = new Mt("notebookOutputInputFocused", !1),
  Zx = new Mt("notebookEditable", !0),
  BRt = new Mt("notebookHasRunningCell", !1),
  FGe = new Mt("notebookHasSomethingRunning", !1),
  mSa = new Mt("notebookUseConsolidatedOutputButton", !1),
  ZXS = new Mt("notebookCellToolbarLocation", "left"),
  gSa = new Mt("notebookCursorNavigationMode", !1),
  oTr = new Mt("notebookLastCellFailed", !1),
  QXS = new Mt("notebookType", void 0),
  NQ = new Mt("notebookCellType", void 0),
  eie = new Mt("notebookCellEditable", !1),
  fSa = new Mt("notebookCellFocused", !1),
  sct = new Mt("notebookCellEditorFocused", !1),
  fYn = new Mt("notebookCellMarkdownEditMode", !1),
  vSa = new Mt("notebookCellLineNumbers", "inherit"),
  aTr = new Mt("notebookCellExecutionState", void 0),
  T1m = new Mt("notebookCellExecuting", !1),
  BGe = new Mt("notebookCellHasOutputs", !1),
  E1m = new Mt("notebookCellIsFirstOutput", !1),
  I1m = new Mt("hasHiddenOutputs", !1),
  JXS = new Mt("notebookCellOutputMimeType", void 0),
  cTr = new Mt("notebookCellInputIsCollapsed", !1),
  _Sa = new Mt("notebookCellOutputIsCollapsed", !1),
  eZS = new Mt("notebookCellResource", ""),
  tZS = new Mt("notebookCellGenerateByChat", !1),
  bSa = new Mt("notebookCellHasErrorDiagnostics", !1),
  ySa = new Mt("notebookKernel", void 0),
  lTr = new Mt("notebookKernelCount", 0),
  SSa = new Mt("notebookKernelSourceCount", 0),
  nZS = new Mt("notebookKernelSelected", !1),
  UGe = new Mt("notebookInterruptibleKernel", !1),
  x1m = new Mt("notebookMissingKernelExtension", !1),
  A1m = new Mt("notebookHasOutputs", !1),
  uTr = new Mt("kernelHasVariableProvider", !1);
DEe(), $i(), UF(), Ui();
var oct = "inline/cell",
  iZS = "inline/output",
  v7 = 100,
  rZS = 201;
function dTr(e) {
  const t = zv(e.activeEditorPane);
  if (!t || !t.hasModel()) return;
  const n = t.getActiveCell(),
    i = t.getSelectionViewModels();
  return {
    cell: n,
    selectedCells: i,
    notebookEditor: t
  };
}
function sZS(e, t) {
  const i = e.get(LH).listNotebookEditors().find(r => r.hasModel() && r.textModel.uri.toString() === t.toString());
  if (i && i.hasModel()) return i;
}
function kSa(e, t) {
  const n = Ae.revive(t);
  if (n) {
    const i = sZS(e, n);
    if (i) return {
      notebookEditor: i
    };
  }
}
function oZS(e, t) {
  let n;
  for (const [, i] of e.notebookEditor.codeEditors) if (xc(i.getModel()?.uri, t.uri)) {
    n = i;
    break;
  }
  return n;
}
var Y4 = class extends vt {
    constructor(e) {
      if (e.f1 !== !1) {
        e.f1 = !1;
        const t = {
          id: Le.CommandPalette,
          when: he.or(IT, C1m, XXS)
        };
        e.menu ? Array.isArray(e.menu) || (e.menu = [e.menu]) : e.menu = [], e.menu = [...e.menu, t];
      }
      e.category = Jz, super(e);
    }
    async run(e, t, ...n) {
      if (!(!this.isNotebookActionContext(t) && (t = this.getEditorContextFromArgsOrActive(e, t, ...n), !t))) return this.runWithContext(e, t);
    }
    isNotebookActionContext(e) {
      return !!e && !!e.notebookEditor;
    }
    getEditorContextFromArgsOrActive(e, t, ...n) {
      return dTr(e.get(hn));
    }
  },
  _7 = class extends vt {
    constructor(e) {
      if (e.f1 !== !1) {
        e.f1 = !1;
        const t = {
          id: Le.CommandPalette,
          when: IT
        };
        e.menu ? Array.isArray(e.menu) || (e.menu = [e.menu]) : e.menu = [], e.menu = [...e.menu, t];
      }
      e.category = Jz, super(e);
    }
    parseArgs(e, ...t) {}
    async run(e, ...t) {
      const n = t[0];
      if (aZS(n)) return this.runWithContext(e, n);
      const r = this.parseArgs(e, ...t);
      if (r) return this.runWithContext(e, r);
      const s = wSa(e);
      if (s) {
        const o = s.getSelections().length === 0 ? [s.getFocus()] : s.getSelections();
        return this.runWithContext(e, {
          ui: !1,
          notebookEditor: s,
          selectedCells: eBo(s, o)
        });
      }
    }
  },
  JR = class extends Y4 {
    isCellActionContext(e) {
      return !!e && !!e.notebookEditor && !!e.cell;
    }
    getCellContextFromArgs(e, t, ...n) {}
    async run(e, t, ...n) {
      if (this.isCellActionContext(t)) return this.runWithContext(e, t);
      const i = this.getCellContextFromArgs(e, t, ...n);
      if (i) return this.runWithContext(e, i);
      const r = this.getEditorContextFromArgsOrActive(e);
      if (this.isCellActionContext(r)) return this.runWithContext(e, r);
    }
  },
  R1m = he.or(he.greater(lTr.key, 0), he.greater(SSa.key, 0));
function aZS(e) {
  return !!e && !!e.notebookEditor && e.$mid === G0.NotebookCellActionContext;
}
function cZS(e) {
  if (e === void 0) return !1;
  const t = e.ranges;
  return !(!t || !Array.isArray(t) || t.some(n => !hXh(n)) || e.document && !Ae.revive(e.document));
}
function wSa(e, t) {
  const n = kSa(e, t)?.notebookEditor;
  if (n) return n;
  const i = zv(e.get(hn).activeEditorPane);
  if (!(!i || !i.hasModel())) return i;
}
function act(e, ...t) {
  const n = t[0];
  if (cZS(n)) {
    const r = wSa(e, n.document);
    if (!r) return;
    const o = n.ranges.map(c => r.getCellsInRange(c).slice(0)).flat(),
      a = n.autoReveal;
    return {
      ui: !1,
      notebookEditor: r,
      selectedCells: o,
      autoReveal: a
    };
  }
  if (hXh(n)) {
    const r = t[1],
      s = wSa(e, r);
    return s ? {
      ui: !1,
      notebookEditor: s,
      selectedCells: s.getCellsInRange(n)
    } : void 0;
  }
  const i = dTr(e.get(hn));
  return i ? {
    ui: !1,
    notebookEditor: i.notebookEditor,
    selectedCells: i.selectedCells ?? [],
    cell: i.cell
  } : void 0;
}
var CSa = [{
  isOptional: !0,
  name: "options",
  description: "The cell range options",
  schema: {
    type: "object",
    required: ["ranges"],
    properties: {
      ranges: {
        type: "array",
        items: [{
          type: "object",
          required: ["start", "end"],
          properties: {
            start: {
              type: "number"
            },
            end: {
              type: "number"
            }
          }
        }]
      },
      document: {
        type: "object",
        description: "The document uri"
      },
      autoReveal: {
        type: "boolean",
        description: "Whether the cell should be revealed into view automatically"
      }
    }
  }
}];
Fn.appendMenuItem(Le.NotebookCellTitle, {
  submenu: Le.NotebookCellInsert,
  title: k(7997, null),
  group: "2_insert",
  when: Zx.isEqualTo(!0)
}), Fn.appendMenuItem(Le.EditorContext, {
  submenu: Le.NotebookCellTitle,
  title: k(7998, null),
  group: "2_insert",
  when: dv
}), Fn.appendMenuItem(Le.NotebookCellTitle, {
  title: k(7999, null),
  submenu: Le.EditorContextShare,
  group: "4_share"
}), I(), Jt(), ii(), we();
var tie = class extends Ee {
    constructor() {
      super(), this.cellDisposables = this._register(new We());
    }
    prepareRenderCell(e) {}
    renderCell(e) {
      this.currentCell = e, fce(() => this.didRenderCell(e));
    }
    didRenderCell(e) {}
    unrenderCell(e) {
      this.currentCell = void 0, this.cellDisposables.clear();
    }
    prepareLayout() {}
    updateInternalLayoutNow(e) {}
    updateState(e, t) {}
    updateForExecutionState(e, t) {}
  },
  M1m = class extends Ee {
    constructor() {
      super(), this.cellDisposables = this._register(new We());
    }
    prepareRenderCell(e) {}
    renderCell(e) {
      this.currentCell = e, this.didRenderCell(e);
    }
    didRenderCell(e) {}
    unrenderCell(e) {
      this.currentCell = void 0, this.cellDisposables.clear();
    }
    updateInternalLayoutNow(e) {}
    updateState(e, t) {}
    updateForExecutionState(e, t) {}
  };
function fce(e) {
  try {
    return e();
  } catch (t) {
    return Vr(t), null;
  }
}
var D1m = class q8a extends Ee {
  constructor(t, n, i) {
    super(), this.targetWindow = t, this.contentParts = n, this.overlayParts = i, this._scheduledOverlayRendering = this._register(new on()), this._scheduledOverlayUpdateState = this._register(new on()), this._scheduledOverlayUpdateExecutionState = this._register(new on());
  }
  concatContentPart(t, n) {
    return new q8a(n, this.contentParts.concat(t), this.overlayParts);
  }
  concatOverlayPart(t, n) {
    return new q8a(n, this.contentParts, this.overlayParts.concat(t));
  }
  scheduleRenderCell(t) {
    for (const n of this.contentParts) fce(() => n.prepareRenderCell(t));
    for (const n of this.overlayParts) fce(() => n.prepareRenderCell(t));
    for (const n of this.contentParts) fce(() => n.renderCell(t));
    this._scheduledOverlayRendering.value = b3t(this.targetWindow, () => {
      for (const n of this.overlayParts) fce(() => n.renderCell(t));
    });
  }
  unrenderCell(t) {
    for (const n of this.contentParts) fce(() => n.unrenderCell(t));
    this._scheduledOverlayRendering.value = void 0, this._scheduledOverlayUpdateState.value = void 0, this._scheduledOverlayUpdateExecutionState.value = void 0;
    for (const n of this.overlayParts) fce(() => n.unrenderCell(t));
  }
  updateInternalLayoutNow(t) {
    for (const n of this.contentParts) fce(() => n.updateInternalLayoutNow(t));
    for (const n of this.overlayParts) fce(() => n.updateInternalLayoutNow(t));
  }
  prepareLayout() {
    for (const t of this.contentParts) fce(() => t.prepareLayout());
  }
  updateState(t, n) {
    for (const i of this.contentParts) fce(() => i.updateState(t, n));
    this._scheduledOverlayUpdateState.value = b3t(this.targetWindow, () => {
      for (const i of this.overlayParts) fce(() => i.updateState(t, n));
    });
  }
  updateForExecutionState(t, n) {
    for (const i of this.contentParts) fce(() => i.updateForExecutionState(t, n));
    this._scheduledOverlayUpdateExecutionState.value = b3t(this.targetWindow, () => {
      for (const i of this.overlayParts) fce(() => i.updateForExecutionState(t, n));
    });
  }
};
dd();
var vYn = class extends tie {
  constructor(e, t, n) {
    super(), this.base = e, this.notebookOptions = t, this.configurationService = n, this._lineNumbers = "inherit", this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._register(e.onDidChange(() => {
      this._recomputeOptions();
    })), this._value = this._computeEditorOptions();
  }
  set tabSize(e) {
    this._tabSize !== e && (this._tabSize = e, this._onDidChange.fire());
  }
  get tabSize() {
    return this._tabSize;
  }
  set indentSize(e) {
    this._indentSize !== e && (this._indentSize = e, this._onDidChange.fire());
  }
  get indentSize() {
    return this._indentSize;
  }
  set insertSpaces(e) {
    this._insertSpaces !== e && (this._insertSpaces = e, this._onDidChange.fire());
  }
  get insertSpaces() {
    return this._insertSpaces;
  }
  updateState(e, t) {
    t.cellLineNumberChanged && this.setLineNumbers(e.lineNumbers);
  }
  _recomputeOptions() {
    this._value = this._computeEditorOptions(), this._onDidChange.fire();
  }
  _computeEditorOptions() {
    const e = this.base.value,
      t = this.notebookOptions.getDisplayOptions().editorOptionsCustomizations,
      n = t?.["editor.indentSize"];
    n !== void 0 && (this.indentSize = n);
    const i = t?.["editor.insertSpaces"];
    i !== void 0 && (this.insertSpaces = i);
    const r = t?.["editor.tabSize"];
    r !== void 0 && (this.tabSize = r);
    let s = e.lineNumbers;
    switch (this._lineNumbers) {
      case "inherit":
        this.configurationService.getValue("notebook.lineNumbers") === "on" ? e.lineNumbers === "off" && (s = "on") : s = "off";
        break;
      case "on":
        e.lineNumbers === "off" && (s = "on");
        break;
      case "off":
        s = "off";
        break;
    }
    const o = {};
    return e.lineNumbers !== s && (o.lineNumbers = s), this.notebookOptions.getLayoutConfiguration().disableRulers && (o.rulers = []), {
      ...e,
      ...o
    };
  }
  getUpdatedValue(e, t) {
    const n = this.getValue(e, t);
    return delete n.hover, n;
  }
  getValue(e, t) {
    return {
      ...this._value,
      padding: this.notebookOptions.computeEditorPadding(e, t)
    };
  }
  getDefaultValue() {
    return {
      ...this._value,
      padding: {
        top: 12,
        bottom: 12
      }
    };
  }
  setLineNumbers(e) {
    this._lineNumbers = e, this._recomputeOptions();
  }
};
yn.as(gu.Configuration).registerConfiguration({
  id: "notebook",
  order: 100,
  type: "object",
  properties: {
    "notebook.lineNumbers": {
      type: "string",
      enum: ["off", "on"],
      default: "off",
      markdownDescription: k(8328, null)
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "notebook.toggleLineNumbers",
      title: De(8331, "Toggle Notebook Line Numbers"),
      precondition: dv,
      menu: [{
        id: Le.NotebookToolbar,
        group: "notebookLayout",
        order: 2,
        when: he.equals("config.notebook.globalToolbar", !0)
      }],
      category: Jz,
      f1: !0,
      toggled: {
        condition: he.notEquals("config.notebook.lineNumbers", "off"),
        title: k(8329, null)
      }
    });
  }
  async run(t) {
    const n = t.get(qt);
    n.getValue("notebook.lineNumbers") === "on" ? n.updateValue("notebook.lineNumbers", "off") : n.updateValue("notebook.lineNumbers", "on");
  }
}), Ye(class extends _7 {
  constructor() {
    super({
      id: "notebook.cell.toggleLineNumbers",
      title: k(8330, null),
      precondition: Uv.isEqualTo(Ant),
      menu: [{
        id: Le.NotebookCellTitle,
        group: "View",
        order: 1
      }],
      toggled: he.or(vSa.isEqualTo("on"), he.and(vSa.isEqualTo("inherit"), he.equals("config.notebook.lineNumbers", "on")))
    });
  }
  async runWithContext(t, n) {
    if (n.ui) this.updateCell(t.get(qt), n.cell);else {
      const i = t.get(qt);
      n.selectedCells.forEach(r => {
        this.updateCell(i, r);
      });
    }
  }
  updateCell(t, n) {
    const i = t.getValue("notebook.lineNumbers") === "on",
      r = n.lineNumbers;
    r === "on" || r === "inherit" && i ? n.lineNumbers = "off" : n.lineNumbers = "on";
  }
}), I(), Si(), Hr(), El(), ut(), ni(), dn(), sf(), I(), ya(), rr(), jT(), Kg(), dd(), DEe(), ut();