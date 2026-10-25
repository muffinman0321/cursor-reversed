var Ajn = class extends at {
  constructor(t, e, n) {
    super(), this.codeEditorService = n, this._uriComparisonKeyComputer = this._register(new ei()), this.updateCellUndoRedoComparisonKey(e, t), this._register(e.onDidChangeConfiguration(i => {
      i.affectsConfiguration(Qb.undoRedoPerCell) && this.updateCellUndoRedoComparisonKey(e, t);
    })), this.codeEditorService.registerDecorationType("comment-controller", omI, {});
  }
  updateCellUndoRedoComparisonKey(t, e) {
    const n = t.getValue(Qb.undoRedoPerCell);
    n ? this._uriComparisonKeyComputer.clear() : this._uriComparisonKeyComputer.value || (this._uriComparisonKeyComputer.value = e.registerUriComparisonKeyComputer(RM.scheme, {
      getComparisonKey: i => n ? i.toString() : Ajn._getCellUndoRedoComparisonKey(i)
    }));
  }
  static _getCellUndoRedoComparisonKey(t) {
    const e = RM.parse(t);
    return e ? e.notebook.toString() : t.toString();
  }
};
Ajn.ID = "workbench.contrib.notebook", Ajn = Ae([F(0, N8), F(1, fi), F(2, Xu)], Ajn);
var TYi = class {
  constructor(t, e, n, i) {
    this._modelService = e, this._languageService = n, this._notebookModelResolverService = i, this._registration = t.registerTextModelContentProvider(RM.scheme, this);
  }
  dispose() {
    this._registration.dispose();
  }
  async provideTextContent(t) {
    const e = this._modelService.getModel(t);
    if (e) return e;
    const n = RM.parse(t);
    if (!n) return null;
    const i = await this._notebookModelResolverService.resolve(n.notebook);
    let r = null;
    if (!i.object.isResolved()) return null;
    for (const o of i.object.notebook.cells) if (o.uri.toString() === t.toString()) {
      const a = {
          create: u => {
            const d = u === 2 ? `\r
` : `
`;
            return o.textBuffer.setEOL(d), {
              textBuffer: o.textBuffer,
              disposable: at.None
            };
          },
          getFirstLineText: u => o.textBuffer.getLineContent(1).substring(0, u)
        },
        l = this._languageService.getLanguageIdByLanguageName(o.language),
        c = l ? this._languageService.createById(l) : o.cellKind === Ipe.Markup ? this._languageService.createById("markdown") : this._languageService.createByFilepathOrFirstLine(t, o.textBuffer.getLineContent(1));
      r = this._modelService.createModel(a, c, t);
      break;
    }
    if (!r) return i.dispose(), null;
    const s = sn.any(r.onWillDispose, i.object.notebook.onWillDispose)(() => {
      s.dispose(), i.dispose();
    });
    return r;
  }
};
TYi.ID = "workbench.contrib.cellContentProvider", TYi = Ae([F(0, zh), F(1, ld), F(2, Dh), F(3, nMe)], TYi);
var EYi = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._modelService = e, this._languageService = n, this._labelService = i, this._notebookModelResolverService = r, this._disposables = this._register(new Pt()), this._disposables.add(t.registerTextModelContentProvider(Mt.vscodeNotebookCellMetadata, {
      provideTextContent: this.provideMetadataTextContent.bind(this)
    })), this._disposables.add(t.registerTextModelContentProvider(Mt.vscodeNotebookCellOutput, {
      provideTextContent: this.provideOutputTextContent.bind(this)
    })), this._disposables.add(this._labelService.registerFormatter({
      scheme: Mt.vscodeNotebookCellMetadata,
      formatting: {
        label: "${path} (metadata)",
        separator: "/"
      }
    })), this._disposables.add(this._labelService.registerFormatter({
      scheme: Mt.vscodeNotebookCellOutput,
      formatting: {
        label: "${path} (output)",
        separator: "/"
      }
    }));
  }
  async provideMetadataTextContent(t) {
    const e = this._modelService.getModel(t);
    if (e) return e;
    const n = RM.parseCellPropertyUri(t, Mt.vscodeNotebookCellMetadata);
    if (!n) return null;
    const i = await this._notebookModelResolverService.resolve(n.notebook);
    let r = null;
    const s = this._languageService.createById("json"),
      o = new Pt();
    for (const l of i.object.notebook.cells) if (l.handle === n.handle) {
      const c = i.object.notebook.cells.indexOf(l),
        u = GVc(i.object.notebook.transientOptions.transientCellMetadata, l.metadata, l.language, !0);
      r = this._modelService.createModel(u, s, t), this._disposables.add(o.add(i.object.notebook.onDidChangeContent(d => {
        if (r && d.rawEvents.some(h => (h.kind === IP.ChangeCellMetadata || h.kind === IP.ChangeCellLanguage) && h.index === c)) {
          const h = GVc(i.object.notebook.transientOptions.transientCellMetadata, l.metadata, l.language, !0);
          r.getValue() !== h && r.setValue(h);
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
  parseStreamOutput(t) {
    if (!t) return;
    const e = pMb(t.outputs);
    if (e) return {
      content: e,
      mode: this._languageService.createById(oR)
    };
  }
  _getResult(t, e) {
    let n;
    const i = this._languageService.createById("json"),
      r = e.outputs.find(l => l.outputId === t.outputId || l.alternativeOutputId === t.outputId),
      s = this.parseStreamOutput(r);
    if (s) return n = s, n;
    const o = e.outputs.map(l => ({
      metadata: l.metadata,
      outputItems: l.outputs.map(c => ({
        mimeType: c.mime,
        data: c.data.toString()
      }))
    }));
    return n = {
      content: Qrs(o, {}),
      mode: i
    }, n;
  }
  async provideOutputsTextContent(t) {
    const e = this._modelService.getModel(t);
    if (e) return e;
    const n = RM.parseCellPropertyUri(t, Mt.vscodeNotebookCellOutput);
    if (!n) return null;
    const i = await this._notebookModelResolverService.resolve(n.notebook),
      r = i.object.notebook.cells.find(c => c.handle === n.handle);
    if (!r) return i.dispose(), null;
    const s = this._languageService.createById("json"),
      o = this._modelService.createModel(mMb(r.outputs || []), s, t, !0),
      a = sn.any(r.onDidChangeOutputs ?? sn.None, r.onDidChangeOutputItems ?? sn.None)(() => {
        o.setValue(mMb(r.outputs || []));
      }),
      l = o.onWillDispose(() => {
        l.dispose(), a.dispose(), i.dispose();
      });
    return o;
  }
  async provideOutputTextContent(t) {
    const e = this._modelService.getModel(t);
    if (e) return e;
    const n = RM.parseCellOutputUri(t);
    if (!n) return this.provideOutputsTextContent(t);
    const i = await this._notebookModelResolverService.resolve(n.notebook),
      r = i.object.notebook.cells.find(c => !!c.outputs.find(u => u.outputId === n.outputId || u.alternativeOutputId === n.outputId));
    if (!r) return i.dispose(), null;
    const s = this._getResult(n, r);
    if (!s) return i.dispose(), null;
    const o = this._modelService.createModel(s.content, s.mode, t),
      a = sn.any(r.onDidChangeOutputs ?? sn.None, r.onDidChangeOutputItems ?? sn.None)(() => {
        const c = this._getResult(n, r);
        c && (o.setValue(c.content), o.setLanguage(c.mode.languageId));
      }),
      l = o.onWillDispose(() => {
        l.dispose(), a.dispose(), i.dispose();
      });
    return o;
  }
};
EYi.ID = "workbench.contrib.cellInfoContentProvider", EYi = Ae([F(0, zh), F(1, ld), F(2, Dh), F(3, Kp), F(4, nMe)], EYi);
var IYi = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._modelService = e, this._languageService = n, this._labelService = i, this._notebookModelResolverService = r, this._disposables = this._register(new Pt()), this._disposables.add(t.registerTextModelContentProvider(Mt.vscodeNotebookMetadata, {
      provideTextContent: this.provideMetadataTextContent.bind(this)
    })), this._disposables.add(this._labelService.registerFormatter({
      scheme: Mt.vscodeNotebookMetadata,
      formatting: {
        label: "${path} (metadata)",
        separator: "/"
      }
    }));
  }
  async provideMetadataTextContent(t) {
    const e = this._modelService.getModel(t);
    if (e) return e;
    const n = sil.parse(t);
    if (!n) return null;
    const i = await this._notebookModelResolverService.resolve(n);
    let r = null;
    const s = this._languageService.createById("json"),
      o = new Pt(),
      a = SMb(i.object.notebook.transientOptions.transientDocumentMetadata, i.object.notebook.metadata);
    if (r = this._modelService.createModel(a, s, t), !r) return i.dispose(), null;
    this._disposables.add(o.add(i.object.notebook.onDidChangeContent(c => {
      if (r && c.rawEvents.some(u => u.kind === IP.ChangeCellContent || u.kind === IP.ChangeDocumentMetadata || u.kind === IP.ModelChange)) {
        const u = SMb(i.object.notebook.transientOptions.transientDocumentMetadata, i.object.notebook.metadata);
        r.getValue() !== u && r.setValue(u);
      }
    })));
    const l = r.onWillDispose(() => {
      o.dispose(), l.dispose(), i.dispose();
    });
    return r;
  }
};
IYi.ID = "workbench.contrib.notebookMetadataContentProvider", IYi = Ae([F(0, zh), F(1, ld), F(2, Dh), F(3, Kp), F(4, nMe)], IYi);
var sKc = class extends at {
  constructor() {
    super(), this.registerMetadataSchemas();
  }
  registerMetadataSchemas() {
    const t = Ui.as(w8.JSONContribution),
      e = {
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
    t.registerSchema("vscode://schemas/notebook/cellmetadata", e);
  }
};
sKc.ID = "workbench.contrib.registerCellSchemas";
var xYi = class {
  constructor(t, e) {
    this._notebookService = t, e.setNotebookTypeResolver(this._getNotebookInfo.bind(this));
  }
  _getNotebookInfo(t) {
    const e = RM.parse(t);
    if (!e) return;
    const n = this._notebookService.getNotebookTextModel(e.notebook);
    if (n) return {
      uri: n.uri,
      type: n.viewType
    };
  }
};
xYi.ID = "workbench.contrib.notebookLanguageSelectorScoreRefine", xYi = Ae([F(0, zae), F(1, Dd)], xYi), Wo(Ajn.ID, Ajn, Ho.BlockStartup), Wo(TYi.ID, TYi, Ho.BlockStartup), Wo(EYi.ID, EYi, Ho.BlockStartup), Wo(IYi.ID, IYi, Ho.BlockStartup), Wo(sKc.ID, sKc, Ho.BlockStartup), Wo(xYi.ID, xYi, Ho.BlockRestore), Cn(zae, CYi, 1), Cn(nMe, JVc, 1), Cn(m_b, tmI, 1), Cn(WVc, eKc, 1), Cn(KVc, KXs, 1);
var oKc = {};
function lmI(t) {
  return typeof t.type < "u" || typeof t.anyOf < "u";
}
for (const t of t1t) {
  const e = t.schema;
  if (e) if (lmI(e)) oKc[`editor.${t.name}`] = e;else for (const n in e) Object.hasOwnProperty.call(e, n) && (oKc[n] = e[n]);
}
var cmI = {
    description: D(8146, null),
    default: {},
    allOf: [{
      properties: oKc
    }],
    tags: ["notebookLayout"]
  },
  umI = Ui.as(_p.Configuration);
umI.registerConfiguration({
  id: "notebook",
  order: 100,
  title: D(8147, null),
  type: "object",
  properties: {
    [Qb.displayOrder]: {
      description: D(8148, null),
      type: "array",
      items: {
        type: "string"
      },
      default: []
    },
    [Qb.cellToolbarLocation]: {
      description: D(8149, null),
      type: "object",
      additionalProperties: {
        markdownDescription: D(8150, null),
        type: "string",
        enum: ["left", "right", "hidden"]
      },
      default: {
        default: "right"
      },
      tags: ["notebookLayout"]
    },
    [Qb.showCellStatusBar]: {
      description: D(8151, null),
      type: "string",
      enum: ["hidden", "visible", "visibleAfterExecute"],
      enumDescriptions: [D(8152, null), D(8153, null), D(8154, null)],
      default: "visible",
      tags: ["notebookLayout"]
    },
    [Qb.cellExecutionTimeVerbosity]: {
      description: D(8155, null),
      type: "string",
      enum: ["default", "verbose"],
      enumDescriptions: [D(8156, null), D(8157, null)],
      default: "default",
      tags: ["notebookLayout"]
    },
    [Qb.textDiffEditorPreview]: {
      description: D(8158, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Qb.diffOverviewRuler]: {
      description: D(8159, null),
      type: "boolean",
      default: !1,
      tags: ["notebookLayout"]
    },
    [Qb.cellToolbarVisibility]: {
      markdownDescription: D(8160, null),
      type: "string",
      enum: ["hover", "click"],
      default: "click",
      tags: ["notebookLayout"]
    },
    [Qb.undoRedoPerCell]: {
      description: D(8161, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Qb.compactView]: {
      description: D(8162, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Qb.focusIndicator]: {
      description: D(8163, null),
      type: "string",
      enum: ["border", "gutter"],
      default: "gutter",
      tags: ["notebookLayout"]
    },
    [Qb.insertToolbarLocation]: {
      description: D(8164, null),
      type: "string",
      enum: ["betweenCells", "notebookToolbar", "both", "hidden"],
      enumDescriptions: [D(8165, null), D(8166, null), D(8167, null), D(8168, null)],
      default: "both",
      tags: ["notebookLayout"]
    },
    [Qb.globalToolbar]: {
      description: D(8169, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Qb.stickyScrollEnabled]: {
      description: D(8170, null),
      type: "boolean",
      default: !1,
      tags: ["notebookLayout"]
    },
    [Qb.stickyScrollMode]: {
      description: D(8171, null),
      type: "string",
      enum: ["flat", "indented"],
      enumDescriptions: [D(8172, null), D(8173, null)],
      default: "indented",
      tags: ["notebookLayout"]
    },
    [Qb.consolidatedOutputButton]: {
      description: D(8174, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Qb.showFoldingControls]: {
      description: D(8175, null),
      type: "string",
      enum: ["always", "never", "mouseover"],
      enumDescriptions: [D(8176, null), D(8177, null), D(8178, null)],
      default: "mouseover",
      tags: ["notebookLayout"]
    },
    [Qb.dragAndDropEnabled]: {
      description: D(8179, null),
      type: "boolean",
      default: !0,
      tags: ["notebookLayout"]
    },
    [Qb.consolidatedRunButton]: {
      description: D(8180, null),
      type: "boolean",
      default: !1,
      tags: ["notebookLayout"]
    },
    [Qb.globalToolbarShowLabel]: {
      description: D(8181, null),
      type: "string",
      enum: ["always", "never", "dynamic"],
      default: "always",
      tags: ["notebookLayout"]
    },
    [Qb.textOutputLineLimit]: {
      markdownDescription: D(8182, null, "`#notebook.output.scrolling#`"),
      type: "number",
      default: 30,
      tags: ["notebookLayout", "notebookOutputLayout"],
      minimum: 1
    },
    [Qb.LinkifyOutputFilePaths]: {
      description: D(8183, null),
      type: "boolean",
      default: !0,
      tags: ["notebookOutputLayout"]
    },
    [Qb.minimalErrorRendering]: {
      description: D(8184, null),
      type: "boolean",
      default: !1,
      tags: ["notebookOutputLayout"]
    },
    [Qb.markupFontSize]: {
      markdownDescription: D(8185, null, "`0`", "`#editor.fontSize#`"),
      type: "number",
      default: 0,
      tags: ["notebookLayout"]
    },
    [Qb.markdownLineHeight]: {
      markdownDescription: D(8186, null, "`0`", "`normal`"),
      type: "number",
      default: 0,
      tags: ["notebookLayout"]
    },
    [Qb.cellEditorOptionsCustomizations]: cmI,
    [Qb.interactiveWindowCollapseCodeCells]: {
      markdownDescription: D(8187, null),
      type: "string",
      enum: ["always", "never", "fromEditor"],
      default: "fromEditor"
    },
    [Qb.outputLineHeight]: {
      markdownDescription: D(8188, null),
      type: "number",
      default: 0,
      tags: ["notebookLayout", "notebookOutputLayout"]
    },
    [Qb.outputFontSize]: {
      markdownDescription: D(8189, null, "`#editor.fontSize#`"),
      type: "number",
      default: 0,
      tags: ["notebookLayout", "notebookOutputLayout"]
    },
    [Qb.outputFontFamily]: {
      markdownDescription: D(8190, null, "`#editor.fontFamily#`"),
      type: "string",
      tags: ["notebookLayout", "notebookOutputLayout"]
    },
    [Qb.outputScrolling]: {
      markdownDescription: D(8191, null),
      type: "boolean",
      tags: ["notebookLayout", "notebookOutputLayout"],
      default: typeof Qw.quality == "string" && Qw.quality !== "stable"
    },
    [Qb.outputWordWrap]: {
      markdownDescription: D(8192, null),
      type: "boolean",
      tags: ["notebookLayout", "notebookOutputLayout"],
      default: !1
    },
    [Qb.defaultFormatter]: {
      description: D(8193, null),
      type: ["string", "null"],
      default: null,
      enum: VM.extensionIds,
      enumItemLabels: VM.extensionItemLabels,
      markdownEnumDescriptions: VM.extensionDescriptions
    },
    [Qb.formatOnSave]: {
      markdownDescription: D(8194, null, "`#files.autoSave#`"),
      type: "boolean",
      tags: ["notebookLayout"],
      default: !1
    },
    [Qb.insertFinalNewline]: {
      markdownDescription: D(8195, null),
      type: "boolean",
      tags: ["notebookLayout"],
      default: !1
    },
    [Qb.formatOnCellExecution]: {
      markdownDescription: D(8196, null),
      type: "boolean",
      default: !1
    },
    [Qb.confirmDeleteRunningCell]: {
      markdownDescription: D(8197, null),
      type: "boolean",
      default: !0
    },
    [Qb.findFilters]: {
      markdownDescription: D(8198, null),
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
    [Qb.remoteSaving]: {
      markdownDescription: D(8199, null),
      type: "boolean",
      default: typeof Qw.quality == "string" && Qw.quality !== "stable",
      tags: ["experimental"]
    },
    [Qb.scrollToRevealCell]: {
      markdownDescription: D(8200, null, "notebook.cell.executeAndSelectBelow"),
      type: "string",
      enum: ["fullCell", "firstLine", "none"],
      markdownEnumDescriptions: [D(8201, null), D(8202, null), D(8203, null)],
      default: "fullCell"
    },
    [Qb.cellGenerate]: {
      markdownDescription: D(8204, null),
      type: "boolean",
      default: !0
    },
    [Qb.notebookVariablesView]: {
      markdownDescription: D(8205, null),
      type: "boolean",
      default: !1
    },
    [Qb.notebookInlineValues]: {
      markdownDescription: D(8206, null),
      type: "string",
      enum: ["on", "auto", "off"],
      enumDescriptions: [D(8207, null), D(8208, null), D(8209, null)],
      default: "off"
    },
    [Qb.cellFailureDiagnostics]: {
      markdownDescription: D(8210, null),
      type: "boolean",
      default: !0
    },
    [Qb.outputBackupSizeLimit]: {
      markdownDescription: D(8211, null),
      type: "number",
      default: 1e4
    },
    [Qb.multiCursor]: {
      markdownDescription: D(8212, null),
      type: "boolean",
      default: !1
    },
    [Qb.markupFontFamily]: {
      markdownDescription: D(8213, null),
      type: "string",
      default: "",
      tags: ["notebookLayout"]
    }
  }
}), Cn(Lzs, $Vc, 1), E(), qt(), Ve(), Un(), DRn();
var dmI = class {
  constructor() {
    this.onDidChangeHasSpeechProvider = sn.None, this.hasSpeechProvider = !1, this.onDidStartSpeechToTextSession = sn.None, this.onDidEndSpeechToTextSession = sn.None, this.hasActiveSpeechToTextSession = !1, this.onDidStartTextToSpeechSession = sn.None, this.onDidEndTextToSpeechSession = sn.None, this.hasActiveTextToSpeechSession = !1, this.onDidStartKeywordRecognition = sn.None, this.onDidEndKeywordRecognition = sn.None, this.hasActiveKeywordRecognition = !1;
  }
  registerSpeechProvider(t, e) {
    return at.None;
  }
  createSpeechToTextSession(t, e) {
    throw new Error("Speech-to-text is not supported in Glass.");
  }
  createTextToSpeechSession(t, e) {
    throw new Error("Text-to-speech is not supported in Glass.");
  }
  recognizeKeyword(t) {
    return Promise.resolve(Vpl.Stopped);
  }
};
Cn(PRn, dmI, 1), E(), Un(), E(), Ve(), Yi(), Qc(), Rr(), Eo(), Sn(), Lt(), kt(), Xf(), au(), wr(), ao(), jM(), If();
var hmI = Qn("IMcpConfigPathsService"),
  aKc = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._environmentService = i;
      const o = t.getWorkspace().configuration,
        a = [{
          id: "usrlocal",
          key: "userLocalValue",
          target: 3,
          label: D(7671, null, e.nameShort),
          scope: 0,
          order: 200,
          uri: s.userSettingsResource,
          section: [MUc]
        }, o && {
          id: "workspace",
          key: "workspaceValue",
          target: 5,
          label: Ta(o),
          scope: 1,
          order: 100,
          remoteAuthority: i.remoteAuthority,
          uri: o,
          section: ["settings", MUc]
        }, ...t.getWorkspace().folders.map(l => this._fromWorkspaceFolder(l))];
      this._paths = Sc("mcpConfigPaths", a.filter(Ym)), r.getEnvironment().then(l => {
        const c = i.remoteAuthority ? n.getHostLabel(Mt.vscodeRemote, i.remoteAuthority) : "Remote";
        this._paths.set([...this.paths.get(), {
          id: "usrremote",
          key: "userRemoteValue",
          target: 4,
          label: c,
          scope: 0,
          order: 150,
          uri: l?.settingsPath,
          remoteAuthority: i.remoteAuthority,
          section: [MUc]
        }], void 0);
      }), this._register(t.onDidChangeWorkspaceFolders(l => {
        const c = this._paths.get().slice();
        for (const u of l.added) c.push(this._fromWorkspaceFolder(u));
        for (const u of l.removed) {
          const d = c.findIndex(h => h.workspaceFolder === u);
          d !== -1 && c.splice(d, 1);
        }
        this._paths.set(c, void 0);
      }));
    }
    get paths() {
      return this._paths;
    }
    _fromWorkspaceFolder(t) {
      return {
        id: `wf${t.index}`,
        key: "workspaceFolderValue",
        target: 6,
        label: `${t.name}/.vscode/mcp.json`,
        scope: 1,
        remoteAuthority: this._environmentService.remoteAuthority,
        order: 0,
        uri: st.joinPath(t.uri, ZMn, "../mcp.json"),
        workspaceFolder: t
      };
    }
  };
aKc = Ae([F(0, kr), F(1, _c), F(2, Kp), F(3, cs), F(4, Fh), F(5, xy)], aKc), E(), qt(), yy(), Rk(), cP(), Ve(), Qc(), Rr(), Lt(), _d(), kt(), Gs(), E(), x8(), Ve(), nnt(), tnt(), er();
function pmI(t) {
  return (e, n, i) => new lKc(t, e, n, i);
}
var lKc = class extends Ayt {
  constructor(t, e, n, i) {
    t.defaultValue && typeof t.defaultValue == "object" && (t.toStorage ??= a => JSON.stringify(a), t.fromStorage ??= a => JSON.parse(a));
    let r = t.defaultValue;
    const s = i.get(t.key, e);
    if (s !== void 0 && t.fromStorage) try {
      r = t.fromStorage(s);
    } catch {
      r = t.defaultValue;
    }
    super(new eB(void 0, `storage/${t.key}`, void 0), r, $te), this._store = new Pt(), this._didChange = !1;
    const o = i.onDidChangeValue(e, t.key, this._store);
    this._store.add(o(a => {
      a.external && a.key === t.key && !this._didChange && this.set(t.defaultValue, void 0);
    })), this._store.add(i.onWillSaveState(() => {
      if (this._didChange) {
        this._didChange = !1;
        const a = this.get();
        t.toStorage ? i.store(t.key, t.toStorage(a), e, n) : i.store(t.key, String(a), e, n);
      }
    }));
  }
  _setValue(t) {
    super._setValue(t), this._didChange = !0;
  }
  dispose() {
    this._store.dispose();
  }
};
lKc = Ae([F(3, yi)], lKc), au(), er(), qx(), wle(), bYt(), $o(), E(), Xn(), za(), cP(), Ve(), Eo(), Xi(), er();
var kMb = "mcpEncryptionKey",
  YXs = "AES-GCM",
  mmI = 256,
  fmI = 12,
  cKc = 1,
  wMb = "mcpInputs",
  Rjn = class extends at {
    constructor(t, e, n, i, r) {
      super(), this._scope = t, this._storageService = n, this._secretStorageService = i, this._logService = r, this._secretsSealerSequencer = new pAe(), this._getEncryptionKey = new A1(() => Rjn.secretSequencer.queue(async () => {
        const s = await this._secretStorageService.get(kMb);
        if (s) try {
          const l = JSON.parse(s);
          return await crypto.subtle.importKey("jwk", l, YXs, !1, ["encrypt", "decrypt"]);
        } catch {}
        const o = await crypto.subtle.generateKey({
            name: YXs,
            length: mmI
          }, !0, ["encrypt", "decrypt"]),
          a = await crypto.subtle.exportKey("jwk", o);
        return await this._secretStorageService.set(kMb, JSON.stringify(a)), o;
      })), this._didChange = !1, this._record = new A1(() => {
        const s = this._storageService.getObject(wMb, this._scope);
        return s?.version === cKc ? {
          ...s
        } : {
          version: cKc,
          values: {}
        };
      }), this._register(n.onWillSaveState(() => {
        this._didChange && (this._storageService.store(wMb, {
          version: cKc,
          values: this._record.value.values,
          secrets: this._record.value.secrets
        }, this._scope, e), this._didChange = !1);
      }));
    }
    clearAll() {
      this._record.value.values = {}, this._record.value.secrets = void 0, this._record.value.unsealedSecrets = void 0, this._didChange = !0;
    }
    async clear(t) {
      const e = await this._unsealSecrets();
      delete this._record.value.values[t], this._didChange = !0, e.hasOwnProperty(t) && (delete e[t], await this._sealSecrets());
    }
    async getMap() {
      const t = await this._unsealSecrets();
      return {
        ...this._record.value.values,
        ...t
      };
    }
    async setPlainText(t) {
      Object.assign(this._record.value.values, t), this._didChange = !0;
    }
    async setSecrets(t) {
      const e = await this._unsealSecrets();
      Object.assign(e, t), await this._sealSecrets();
    }
    async _sealSecrets() {
      const t = await this._getEncryptionKey.value;
      return this._secretsSealerSequencer.queue(async () => {
        if (!this._record.value.unsealedSecrets || NOe(this._record.value.unsealedSecrets)) {
          this._record.value.secrets = void 0;
          return;
        }
        const e = JSON.stringify(this._record.value.unsealedSecrets),
          n = crypto.getRandomValues(new Uint8Array(fmI)),
          i = await crypto.subtle.encrypt({
            name: YXs,
            iv: n.buffer
          }, t, new TextEncoder().encode(e).buffer),
          r = e2(Ar.wrap(new Uint8Array(i)));
        this._record.value.secrets = {
          iv: e2(Ar.wrap(n)),
          value: r
        }, this._didChange = !0;
      });
    }
    async _unsealSecrets() {
      if (!this._record.value.secrets) return this._record.value.unsealedSecrets ??= {};
      if (this._record.value.unsealedSecrets) return this._record.value.unsealedSecrets;
      try {
        const t = await this._getEncryptionKey.value,
          e = P3(this._record.value.secrets.iv),
          n = P3(this._record.value.secrets.value),
          i = await crypto.subtle.decrypt({
            name: YXs,
            iv: e.buffer
          }, t, n.buffer),
          r = JSON.parse(new TextDecoder().decode(i));
        return this._record.value.unsealedSecrets = r, r;
      } catch (t) {
        this._logService.warn("Error unsealing MCP secrets", t), this._record.value.secrets = void 0;
      }
      return {};
    }
  };
Rjn.secretSequencer = new pAe(), Rjn = Ae([F(2, yi), F(3, S3t), F(4, Ni)], Rjn), E(), fo(), Ve(), Qc(), Lt(), kt(), Xi(), E(), ho(), Xn(), fo(), bi(), qt(), Ve(), Qc(), Xi(), au(), E();
var J3t;
(t => {
  t.LATEST_PROTOCOL_VERSION = "2024-11-05", t.JSONRPC_VERSION = "2.0", t.PARSE_ERROR = -32700, t.INVALID_REQUEST = -32600, t.METHOD_NOT_FOUND = -32601, t.INVALID_PARAMS = -32602, t.INTERNAL_ERROR = -32603;
})(J3t || (J3t = {}));