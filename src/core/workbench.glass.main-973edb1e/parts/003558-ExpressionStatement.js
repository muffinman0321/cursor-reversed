cXc = Ae([F(8, _n), F(9, N8)], cXc), E(), Ve(), $j(), Js(), Pm(), PW(), rB(), pAr(), hu(), Ep(), Wj(), tCe(), P6e();
var yNb = class {
    constructor(t) {
      this._modelReference = t, this.model = this._modelReference.object.textEditorModel, this._edits = [];
    }
    dispose() {
      this._modelReference.dispose();
    }
    isNoOp() {
      return !(this._edits.length > 0 || this._newEol !== void 0 && this._newEol !== this.model.getEndOfLineSequence());
    }
    addEdit(t) {
      this._expectedModelVersionId = t.versionId;
      const {
        textEdit: e
      } = t;
      if (typeof e.eol == "number" && (this._newEol = e.eol), !e.range && !e.text || zt.isEmpty(e.range) && !e.text) return;
      let n;
      e.range ? n = zt.lift(e.range) : n = this.model.getFullModelRange(), this._edits.push({
        ...Ak.replaceMove(n, e.text),
        insertAsSnippet: e.insertAsSnippet,
        keepWhitespace: e.keepWhitespace
      });
    }
    validate() {
      return typeof this._expectedModelVersionId > "u" || this.model.getVersionId() === this._expectedModelVersionId ? {
        canApply: !0
      } : {
        canApply: !1,
        reason: this.model.uri
      };
    }
    getBeforeCursorState() {
      return null;
    }
    apply() {
      this._edits.length > 0 && (this._edits = this._edits.map(this._transformSnippetStringToInsertText, this).sort((t, e) => zt.compareRangesUsingStarts(t.range, e.range)), this.model.pushEditOperations(null, this._edits, () => null)), this._newEol !== void 0 && this.model.pushEOL(this._newEol);
    }
    _transformSnippetStringToInsertText(t) {
      if (!t.insertAsSnippet || !t.text) return t;
      const e = T0e.asInsertText(t.text);
      return {
        ...t,
        insertAsSnippet: !1,
        text: e
      };
    }
  },
  ayI = class extends yNb {
    constructor(t, e) {
      super(t), this._editor = e;
    }
    getBeforeCursorState() {
      return this._canUseEditor() ? this._editor.getSelections() : null;
    }
    apply() {
      if (!this._canUseEditor()) {
        super.apply();
        return;
      }
      if (this._edits.length > 0) {
        const t = $x.get(this._editor);
        if (t && this._edits.some(e => e.insertAsSnippet)) {
          const e = [];
          for (const n of this._edits) n.range && n.text !== null && e.push({
            range: zt.lift(n.range),
            template: n.insertAsSnippet ? n.text : T0e.escape(n.text),
            keepWhitespace: n.keepWhitespace
          });
          t.apply(e, {
            undoStopBefore: !1,
            undoStopAfter: !1
          });
        } else this._edits = this._edits.map(this._transformSnippetStringToInsertText, this).sort((e, n) => zt.compareRangesUsingStarts(e.range, n.range)), this._editor.executeEdits("", this._edits);
      }
      this._newEol !== void 0 && this._editor.hasModel() && this._editor.getModel().pushEOL(this._newEol);
    }
    _canUseEditor() {
      return this._editor?.getModel()?.uri.toString() === this.model.uri.toString();
    }
  },
  uXc = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      this._label = t, this._code = e, this._editor = n, this._undoRedoGroup = i, this._undoRedoSource = r, this._progress = s, this._token = o, this._editorWorker = l, this._modelService = c, this._textModelResolverService = u, this._undoRedoService = d, this._edits = new od();
      for (const h of a) {
        let p = this._edits.get(h.resource);
        p || (p = [], this._edits.set(h.resource, p)), p.push(h);
      }
    }
    _validateBeforePrepare() {
      for (const t of this._edits.values()) for (const e of t) if (typeof e.versionId == "number") {
        const n = this._modelService.getModel(e.resource);
        if (n && n.getVersionId() !== e.versionId) throw new Error(`${n.uri.toString()} has changed in the meantime`);
      }
    }
    async _createEditsTasks() {
      const t = [],
        e = [];
      for (const [n, i] of this._edits) {
        const r = this._textModelResolverService.createModelReference(n).then(async s => {
          let o,
            a = !1;
          if (this._editor?.getModel()?.uri.toString() === s.object.textEditorModel.uri.toString() ? (o = new ayI(s, this._editor), a = !0) : o = new yNb(s), t.push(o), !a) {
            i.forEach(o.addEdit, o);
            return;
          }
          const l = async (d, h) => {
            const p = i.slice(d, h),
              f = await this._editorWorker.computeMoreMinimalEdits(s.object.textEditorModel.uri, p.map(g => g.textEdit), !1);
            f ? f.forEach(g => o.addEdit(new bRe(s.object.textEditorModel.uri, g, void 0, void 0))) : p.forEach(o.addEdit, o);
          };
          let c = 0,
            u = 0;
          for (; u < i.length; u++) (i[u].textEdit.insertAsSnippet || i[u].metadata) && (await l(c, u), o.addEdit(i[u]), c = u + 1);
          await l(c, u);
        });
        e.push(r);
      }
      return await Promise.all(e), t;
    }
    _validateTasks(t) {
      for (const e of t) {
        const n = e.validate();
        if (!n.canApply) return n;
      }
      return {
        canApply: !0
      };
    }
    async apply() {
      this._validateBeforePrepare();
      const t = await this._createEditsTasks();
      try {
        if (this._token.isCancellationRequested) return [];
        const e = [],
          n = this._validateTasks(t);
        if (!n.canApply) throw new Error(`${n.reason.toString()} has changed in the meantime`);
        if (t.length === 1) {
          const i = t[0];
          if (!i.isNoOp()) {
            const r = new oli(this._label, this._code, i.model, i.getBeforeCursorState());
            this._undoRedoService.pushElement(r, this._undoRedoGroup, this._undoRedoSource), i.apply(), r.close(), e.push(i.model.uri);
          }
          this._progress.report(void 0);
        } else {
          const i = new ali(this._label, this._code, t.map(r => new oli(this._label, this._code, r.model, r.getBeforeCursorState())));
          this._undoRedoService.pushElement(i, this._undoRedoGroup, this._undoRedoSource);
          for (const r of t) r.apply(), this._progress.report(void 0), e.push(r.model.uri);
          i.close();
        }
        return e;
      } finally {
        Bc(t);
      }
    }
  };
uXc = Ae([F(8, CD), F(9, ld), F(10, zh), F(11, N8)], uXc), $o(), jp(), G4(), E(), Eo(), Wj(), rB();
var dXc = class Roo extends Kci {
    constructor(e, n, i, r) {
      super(r), this.resource = e, this.undo = n, this.redo = i;
    }
    static is(e) {
      return e instanceof Roo ? !0 : Sg(e) && !!(e.undo && e.redo);
    }
    static lift(e) {
      return e instanceof Roo ? e : new Roo(e.resource, e.undo, e.redo, e.metadata);
    }
  },
  hXc = class {
    constructor(t, e, n, i, r, s) {
      this._undoRedoGroup = t, this._undoRedoSource = e, this._progress = n, this._token = i, this._edits = r, this._undoRedoService = s;
    }
    async apply() {
      const t = [];
      for (const e of this._edits) {
        if (this._token.isCancellationRequested) break;
        await e.redo(), this._undoRedoService.pushElement({
          type: 0,
          resource: e.resource,
          label: e.metadata?.label || "Custom Edit",
          code: "paste",
          undo: e.undo,
          redo: e.redo,
          rebase: () => {}
        }, this._undoRedoGroup, this._undoRedoSource), this._progress.report(void 0), t.push(e.resource);
      }
      return t;
    }
  };
hXc = Ae([F(5, N8)], hXc);
function lyI(t) {
  return t.map(e => {
    if (bRe.is(e)) return bRe.lift(e);
    if (uB.is(e)) return uB.lift(e);
    if (rzi.is(e)) return rzi.lift(e);
    if (dXc.is(e)) return dXc.lift(e);
    throw new Error("Unsupported edit");
  });
}
var pXc = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    this._label = t, this._code = e, this._editor = n, this._progress = i, this._token = r, this._edits = s, this._undoRedoGroup = o, this._undoRedoSource = a, this._confirmBeforeUndo = l, this._instaService = c, this._logService = u;
  }
  ariaMessage() {
    const t = new od(),
      e = new od();
    let n = 0;
    for (const i of this._edits) i instanceof bRe ? (n += 1, e.set(i.resource, !0)) : i instanceof uB && t.set(i.oldResource ?? i.newResource, !0);
    return this._edits.length === 0 ? D(4835, null) : t.size === 0 ? n > 1 && e.size > 1 ? D(4836, null, n, e.size) : D(4837, null, n) : D(4838, null, n, e.size, t.size);
  }
  async perform() {
    if (this._edits.length === 0) return [];
    const t = [1];
    for (let s = 1; s < this._edits.length; s++) Object.getPrototypeOf(this._edits[s - 1]) === Object.getPrototypeOf(this._edits[s]) ? t[t.length - 1]++ : t.push(1);
    const e = this._edits.length > 1 ? 0 : void 0;
    this._progress.report({
      increment: e,
      total: 100
    });
    const n = {
        report: s => this._progress.report({
          increment: 100 / this._edits.length
        })
      },
      i = [];
    let r = 0;
    for (const s of t) {
      if (this._token.isCancellationRequested) break;
      const o = this._edits.slice(r, r + s);
      o[0] instanceof uB ? i.push(await this._performFileEdits(o, this._undoRedoGroup, this._undoRedoSource, this._confirmBeforeUndo, n)) : o[0] instanceof bRe ? i.push(await this._performTextEdits(o, this._undoRedoGroup, this._undoRedoSource, n)) : o[0] instanceof rzi ? i.push(await this._performCellEdits(o, this._undoRedoGroup, this._undoRedoSource, n)) : o[0] instanceof dXc ? i.push(await this._performOpaqueEdits(o, this._undoRedoGroup, this._undoRedoSource, n)) : console.log("UNKNOWN EDIT"), r = r + s;
    }
    return i.flat();
  }
  async _performFileEdits(t, e, n, i, r) {
    return this._logService.debug("_performFileEdits", JSON.stringify(t)), await this._instaService.createInstance(cXc, this._label || D(4839, null), this._code || "undoredo.workspaceEdit", e, n, i, r, this._token, t).apply();
  }
  async _performTextEdits(t, e, n, i) {
    return this._logService.debug("_performTextEdits", JSON.stringify(t)), await this._instaService.createInstance(uXc, this._label || D(4840, null), this._code || "undoredo.workspaceEdit", this._editor, e, n, i, this._token, t).apply();
  }
  async _performCellEdits(t, e, n, i) {
    return this._logService.debug("_performCellEdits", JSON.stringify(t)), await this._instaService.createInstance(zBc, e, n, i, this._token, t).apply();
  }
  async _performOpaqueEdits(t, e, n, i) {
    return this._logService.debug("_performOpaqueEdits", JSON.stringify(t)), await this._instaService.createInstance(hXc, e, n, i, this._token, t).apply();
  }
};
pXc = Ae([F(9, _n), F(10, Ni)], pXc);
var mXc = class {
  constructor(t, e, n, i, r, s, o) {
    this._instaService = t, this._logService = e, this._editorService = n, this._lifecycleService = i, this._dialogService = r, this._workingCopyService = s, this._configService = o, this._activeUndoRedoGroups = new WN();
  }
  setPreviewHandler(t) {
    return this._previewHandler = t, On(() => {
      this._previewHandler === t && (this._previewHandler = void 0);
    });
  }
  hasPreviewHandler() {
    return !!this._previewHandler;
  }
  async apply(t, e) {
    let n = lyI(Array.isArray(t) ? t : t.edits);
    if (n.length === 0) return {
      ariaSummary: D(4841, null),
      isApplied: !1
    };
    this._previewHandler && (e?.showPreview || n.some(c => c.metadata?.needsConfirmation)) && (n = await this._previewHandler(n, e));
    let i = e?.editor;
    if (!i) {
      const c = this._editorService.activeTextEditorControl;
      Z1(c) ? i = c : Gj(c) && (i = c.getModifiedEditor());
    }
    i && i.getOption(96) && (i = void 0);
    let r,
      s = () => {};
    if (typeof e?.undoRedoGroupId == "number") {
      for (const c of this._activeUndoRedoGroups) if (c.id === e.undoRedoGroupId) {
        r = c;
        break;
      }
    }
    r || (r = new Cli(), s = this._activeUndoRedoGroups.push(r));
    const o = e?.quotableLabel || e?.label,
      a = this._instaService.createInstance(pXc, o, e?.code, i, e?.progress ?? dRe.None, e?.token ?? Qs.None, n, r, e?.undoRedoSource, !!e?.confirmBeforeUndo);
    let l;
    try {
      l = this._lifecycleService.onBeforeShutdown(u => u.veto(this._shouldVeto(o, u.reason), "veto.blukEditService"));
      const c = await a.perform();
      return e?.respectAutoSaveConfig && this._configService.getValue(SNb) === !0 && c.length > 1 && (await this._saveAll(c)), {
        ariaSummary: a.ariaMessage(),
        isApplied: n.length > 0
      };
    } catch (c) {
      throw this._logService.error(c), c;
    } finally {
      l?.dispose(), s();
    }
  }
  async _saveAll(t) {
    const e = new lZ(t),
      n = this._workingCopyService.dirtyWorkingCopies.map(async r => {
        e.has(r.resource) && (await r.save());
      }),
      i = await Promise.allSettled(n);
    for (const r of i) r.status === "rejected" && this._logService.warn(r.reason);
  }
  async _shouldVeto(t, e) {
    let n, i;
    switch (e) {
      case 1:
        n = D(4842, null), i = D(4843, null);
        break;
      case 4:
        n = D(4844, null), i = D(4845, null);
        break;
      case 3:
        n = D(4846, null), i = D(4847, null);
        break;
      default:
        n = D(4848, null), i = D(4849, null);
        break;
    }
    return !(await this._dialogService.confirm({
      message: n,
      detail: D(4850, null, t || D(4851, null)),
      primaryButton: i
    })).confirmed;
  }
};
mXc = Ae([F(0, _n), F(1, Ni), F(2, mr), F(3, Cp), F(4, ud), F(5, i5), F(6, fi)], mXc), Cn(R6e, mXc, 1);
var SNb = "files.refactoring.autoSave";
Ui.as(_p.Configuration).registerConfiguration({
  id: "files",
  properties: {
    [SNb]: {
      description: D(4852, null),
      default: !0,
      type: "boolean"
    }
  }
}), E(), E(), Eo(), ds(), lAi();
function cyI() {
  us.registerCommand("_executeWorkspaceSymbolProvider", async function (t, ...e) {
    const [n] = e;
    return Gv(typeof n == "string"), (await TCf(n)).map(r => r.symbol);
  });
}
E(), Ri(), Lt(), Jf(), To(), r5(), oN();
var uyI = "search.mode";
function dyI() {
  Ui.as(_p.Configuration).registerConfiguration({
    id: "search",
    order: 13,
    title: D(9551, null),
    type: "object",
    properties: {
      [ldl]: {
        type: "object",
        markdownDescription: D(9552, null),
        default: {
          "**/node_modules": !0,
          "**/bower_components": !0,
          "**/*.code-search": !0
        },
        additionalProperties: {
          anyOf: [{
            type: "boolean",
            description: D(9553, null)
          }, {
            type: "object",
            properties: {
              when: {
                type: "string",
                pattern: "\\w*\\$\\(basename\\)\\w*",
                default: "$(basename).ext",
                markdownDescription: D(9554, null)
              }
            }
          }]
        },
        scope: 5
      },
      [uyI]: {
        type: "string",
        enum: ["view", "reuseEditor", "newEditor"],
        default: "view",
        markdownDescription: D(9555, null),
        enumDescriptions: [D(9556, null), D(9557, null), D(9558, null)]
      },
      "search.useRipgrep": {
        type: "boolean",
        description: D(9559, null),
        deprecationMessage: D(9560, null),
        default: !0
      },
      "search.maintainFileSearchCache": {
        type: "boolean",
        deprecationMessage: D(9561, null),
        description: D(9562, null),
        default: !1
      },
      "search.useIgnoreFiles": {
        type: "boolean",
        markdownDescription: D(9563, null),
        default: !0,
        scope: 5
      },
      "search.useGlobalIgnoreFiles": {
        type: "boolean",
        markdownDescription: D(9564, null, "`#search.useIgnoreFiles#`"),
        default: !1,
        scope: 5
      },
      "search.useParentIgnoreFiles": {
        type: "boolean",
        markdownDescription: D(9565, null, "`#search.useIgnoreFiles#`"),
        default: !1,
        scope: 5
      },
      "search.quickOpen.includeSymbols": {
        type: "boolean",
        description: D(9566, null),
        default: !1
      },
      "search.ripgrep.maxThreads": {
        type: "number",
        description: D(9567, null),
        default: 0
      },
      "search.quickOpen.includeHistory": {
        type: "boolean",
        description: D(9568, null),
        default: !0
      },
      "search.quickOpen.history.filterSortOrder": {
        type: "string",
        enum: ["default", "recency"],
        default: "default",
        enumDescriptions: [D(9569, null), D(9570, null)],
        description: D(9571, null)
      },
      "search.quickOpen.useVscodeSearch": {
        type: "boolean",
        description: D(9572, null),
        default: !1
      },
      "search.followSymlinks": {
        type: "boolean",
        description: D(9573, null),
        default: !0
      },
      "search.smartCase": {
        type: "boolean",
        description: D(9574, null),
        default: !1
      },
      "search.globalFindClipboard": {
        type: "boolean",
        default: !1,
        description: D(9575, null),
        included: vr
      },
      "search.location": {
        type: "string",
        enum: ["sidebar", "panel"],
        default: "sidebar",
        description: D(9576, null),
        deprecationMessage: D(9577, null)
      },
      "search.maxResults": {
        type: ["number", "null"],
        default: oRn,
        markdownDescription: D(9578, null)
      },
      "search.collapseResults": {
        type: "string",
        enum: ["auto", "alwaysCollapse", "alwaysExpand"],
        enumDescriptions: [D(9579, null), "", ""],
        default: "alwaysExpand",
        description: D(9580, null)
      },
      "search.useReplacePreview": {
        type: "boolean",
        default: !0,
        description: D(9581, null)
      },
      "search.showLineNumbers": {
        type: "boolean",
        default: !1,
        description: D(9582, null)
      },
      "search.usePCRE2": {
        type: "boolean",
        default: !1,
        description: D(9583, null),
        deprecationMessage: D(9584, null)
      },
      "search.actionsPosition": {
        type: "string",
        enum: ["auto", "right"],
        enumDescriptions: [D(9585, null), D(9586, null)],
        default: "right",
        description: D(9587, null)
      },
      "search.searchOnType": {
        type: "boolean",
        default: !0,
        description: D(9588, null)
      },
      "search.seedWithNearestWord": {
        type: "boolean",
        default: !1,
        description: D(9589, null)
      },
      "search.seedOnFocus": {
        type: "boolean",
        default: !1,
        markdownDescription: D(9590, null)
      },
      "search.searchOnTypeDebouncePeriod": {
        type: "number",
        default: 300,
        markdownDescription: D(9591, null, "`#search.searchOnType#`")
      },
      "search.searchEditor.doubleClickBehaviour": {
        type: "string",
        enum: ["selectWord", "goToLocation", "openLocationToSide"],
        default: "goToLocation",
        enumDescriptions: [D(9592, null), D(9593, null), D(9594, null)],
        markdownDescription: D(9595, null)
      },
      "search.searchEditor.singleClickBehaviour": {
        type: "string",
        enum: ["default", "peekDefinition"],
        default: "default",
        enumDescriptions: [D(9596, null), D(9597, null)],
        markdownDescription: D(9598, null)
      },
      "search.searchEditor.reusePriorSearchConfiguration": {
        type: "boolean",
        default: !1,
        markdownDescription: D(9599, null)
      },
      "search.searchEditor.defaultNumberOfContextLines": {
        type: ["number", "null"],
        default: 1,
        markdownDescription: D(9600, null)
      },
      "search.searchEditor.focusResultsOnSearch": {
        type: "boolean",
        default: !1,
        markdownDescription: D(9601, null)
      },
      "search.sortOrder": {
        type: "string",
        enum: ["default", "fileNames", "type", "modified", "countDescending", "countAscending"],
        default: "default",
        enumDescriptions: [D(9602, null), D(9603, null), D(9604, null), D(9605, null), D(9606, null), D(9607, null)],
        description: D(9608, null)
      },
      "search.decorations.colors": {
        type: "boolean",
        description: D(9609, null),
        default: !0
      },
      "search.decorations.badges": {
        type: "boolean",
        description: D(9610, null),
        default: !0
      },
      "search.defaultViewMode": {
        type: "string",
        enum: ["tree", "list"],
        default: "list",
        enumDescriptions: [D(9611, null), D(9612, null)],
        description: D(9613, null)
      },
      "search.quickAccess.preserveInput": {
        type: "boolean",
        description: D(9614, null),
        default: !1
      },
      "search.quickAccess.excludeSymbolProviders": {
        type: "array",
        default: [],
        items: {
          type: "string"
        },
        markdownDescription: D(9615, null)
      },
      "search.experimental.closedNotebookRichContentResults": {
        type: "boolean",
        description: D(9616, null),
        default: !1
      }
    }
  }), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
    key: "search.experimental.quickAccess.preserveInput",
    migrateFn: (e, n) => [["search.quickAccess.preserveInput", {
      value: e
    }], ["search.experimental.quickAccess.preserveInput", {
      value: void 0
    }]]
  }]);
}
dyI(), cyI(), E(), Lt(), Jf(), To(), r5(), sa(), E(), aF(), w0e(), qt(), Ve(), ur(), ED();
var hyI = 14,
  pyI = 12,
  fXc = class {
    constructor(t, e) {
      this.configurationService = t, this.layoutService = e, this.disposables = new Pt(), sn.filter(t.onDidChangeConfiguration, s => s.affectsConfiguration("workbench.sash.size"))(this.onDidChangeSize, this, this.disposables), this.onDidChangeSize(), sn.filter(t.onDidChangeConfiguration, s => s.affectsConfiguration("workbench.sash.hoverDelay"))(this.onDidChangeHoverDelay, this, this.disposables), this.onDidChangeHoverDelay(), sn.filter(t.onDidChangeConfiguration, s => s.affectsConfiguration("editor.scrollbar.verticalScrollbarSize") || s.affectsConfiguration("editor.scrollbar.horizontalScrollbarSize"))(this.onDidChangeScrollbarSize, this, this.disposables), this.onDidChangeScrollbarSize();
    }
    onDidChangeSize() {
      const t = this.configurationService.getValue("workbench.sash.size"),
        e = R1(t, 4, 20),
        n = R1(t, 1, 8);
      this.layoutService.mainContainer.style.setProperty("--vscode-sash-size", e + "px"), this.layoutService.mainContainer.style.setProperty("--vscode-sash-hover-size", n + "px"), nv1(e);
    }
    onDidChangeHoverDelay() {
      iv1(this.configurationService.getValue("workbench.sash.hoverDelay"));
    }
    onDidChangeScrollbarSize() {
      const t = this.configurationService.getValue("editor.scrollbar.verticalScrollbarSize") ?? hyI,
        e = this.configurationService.getValue("editor.scrollbar.horizontalScrollbarSize") ?? pyI;
      this.layoutService.mainContainer.style.setProperty("--vscode-scrollbar-vertical-size", t + "px"), this.layoutService.mainContainer.style.setProperty("--vscode-scrollbar-horizontal-size", e + "px");
    }
    dispose() {
      this.disposables.dispose();
    }
  };
fXc = Ae([F(0, fi), F(1, WI)], fXc), Ri(), Ui.as(gf.Workbench).registerWorkbenchContribution(fXc, 3), Ui.as(_p.Configuration).registerConfiguration({
  ...Kpe,
  properties: {
    "workbench.sash.size": {
      type: "number",
      default: pY ? 20 : 4,
      minimum: 1,
      maximum: 20,
      description: D(9132, null)
    },
    "workbench.sash.hoverDelay": {
      type: "number",
      default: 300,
      minimum: 0,
      maximum: 2e3,
      description: D(9133, null)
    }
  }
}), E(), Lt(), To(), sa(), eic(), gL(), Oa(), ss(), E(), Lt(), Rr(), ho(), Ve(), qt(), gL(), Vi(), fL(), ur(), cd(), zp(), PT(), Nd(), Qc(), hu(), uRe();
var EQs = {
  ActiveRepositoryName: new pn("scmActiveRepositoryName", ""),
  ActiveRepositoryBranchName: new pn("scmActiveRepositoryBranchName", "")
};
function myI(t, e) {
  return typeof t != "object" || typeof e != "object" ? t === e : t.id === e.id && t.title === e.title && t.tooltip === e.tooltip && dm(t.arguments, e.arguments);
}
function fyI(t, e) {
  return t.id === e.id && t.entry.name === e.entry.name && t.entry.text === e.entry.text && t.entry.ariaLabel === e.entry.ariaLabel && t.entry.tooltip === e.entry.tooltip && myI(t.entry.command, e.entry.command);
}
var gXc = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this.activityService = t, this.configurationService = e, this.contextKeyService = n, this.scmService = i, this.scmViewService = r, this.statusbarService = s, this.titleService = o, this._statusBarDisposables = this._register(new Pt()), this._statusBarEntries = [], this._activeRepositoryNameContextKey = EQs.ActiveRepositoryName.bindTo(this.contextKeyService), this._activeRepositoryBranchNameContextKey = EQs.ActiveRepositoryBranchName.bindTo(this.contextKeyService), this.titleService.registerVariables([{
      name: "activeRepositoryName",
      contextKey: EQs.ActiveRepositoryName.key
    }, {
      name: "activeRepositoryBranchName",
      contextKey: EQs.ActiveRepositoryBranchName.key
    }]), this._countBadgeConfig = cRe("scm.countBadge", "all", this.configurationService), this._repositories = qv(this, sn.any(this.scmService.onDidAddRepository, this.scmService.onDidRemoveRepository), () => this.scmService.repositories), this._activeRepositoryHistoryItemRefName = ea(a => this.scmViewService.activeRepository.read(a)?.provider.historyProvider.read(a)?.historyItemRef.read(a)?.name), this._countBadgeRepositories = ea(this, a => {
      switch (this._countBadgeConfig.read(a)) {
        case "all":
          {
            const l = this._repositories.read(a);
            return [...ip.map(l, c => ({
              provider: c.provider,
              resourceCount: this._getRepositoryResourceCount(c)
            }))];
          }
        case "focused":
          {
            const l = this.scmViewService.activeRepository.read(a);
            return l ? [{
              provider: l.provider,
              resourceCount: this._getRepositoryResourceCount(l)
            }] : [];
          }
        case "off":
          return [];
        default:
          throw new Error("Invalid countBadge setting");
      }
    }), this._countBadge = ea(this, a => {
      let l = 0;
      for (const c of this._countBadgeRepositories.read(a)) {
        const u = c.provider.count?.read(a),
          d = c.resourceCount.read(a);
        l = l + (u ?? d);
      }
      return l;
    }), this._register(BI((a, l) => {
      const c = this._countBadge.read(a);
      this._updateActivityCountBadge(c, l);
    })), this._register(eh(a => {
      this._repositories.read(a);
      const l = this.scmViewService.activeRepository.read(a),
        c = l?.provider.statusBarCommands.read(a);
      this._updateStatusBar(l, c ?? []);
    })), this._register(eh(a => {
      const l = this.scmViewService.activeRepository.read(a),
        c = this._activeRepositoryHistoryItemRefName.read(a);
      this._updateActiveRepositoryContextKeys(l?.provider.name, c);
    }));
  }
  _getRepositoryResourceCount(t) {
    return qv(this, t.provider.onDidChangeResources, () => lwE(t.provider));
  }
  _updateActivityCountBadge(t, e) {
    if (t === 0) return;
    const n = new g8e(t, i => D(9134, null, i));
    e.add(this.activityService.showViewActivity(Sfl, {
      badge: n
    }));
  }
  _updateStatusBar(t, e) {
    const n = [];
    if (t) {
      const i = t.provider.rootUri ? `${Ta(t.provider.rootUri)} (${t.provider.label})` : t.provider.label;
      for (let r = 0; r < e.length; r++) {
        const s = e[r],
          o = `${i}${s.tooltip ? ` - ${s.tooltip}` : ""}`;
        let a = s.arguments?.[0];
        a && typeof a == "string" ? (a = a.substring(0, a.lastIndexOf("/")).replace(/^(?:git\.|remoteHub\.)/, ""), a.length > 1 && (a = a[0].toLocaleUpperCase() + a.slice(1))) : a = "";
        const l = {
          name: D(9135, null) + (a ? ` ${a}` : ""),
          text: s.title,
          ariaLabel: o,
          tooltip: o,
          command: s.id ? s : void 0
        };
        n.push({
          id: `status.scm.${r}`,
          entry: l,
          priorityOrLocation: r === 0 ? 1e4 : {
            location: {
              id: `status.scm.${r - 1}`,
              priority: 1e4
            },
            alignment: 1,
            compact: !0
          }
        });
      }
      if (this.scmService.repositoryCount > 1) {
        const r = {
          name: D(9136, null),
          text: `$(repo) ${t.provider.name}`,
          ariaLabel: i,
          tooltip: i,
          command: "scm.setActiveProvider"
        };
        n.push({
          id: "status.scm.provider",
          entry: r,
          priorityOrLocation: {
            location: {
              id: "status.scm.0",
              priority: 1e4
            },
            alignment: 0,
            compact: !0
          }
        });
      }
    }
    if (!dm(n, this._statusBarEntries, fyI)) {
      this._statusBarDisposables.clear();
      for (const {
        id: i,
        entry: r,
        priorityOrLocation: s
      } of n) this._statusBarDisposables.add(this.statusbarService.addEntry(r, i, 0, s));
      this._statusBarEntries = n;
    }
  }
  _updateActiveRepositoryContextKeys(t, e) {
    this._activeRepositoryNameContextKey.set(t ?? ""), this._activeRepositoryBranchNameContextKey.set(e ?? "");
  }
};
gXc = Ae([F(0, Ere), F(1, fi), F(2, Dr), F(3, OC), F(4, XPe), F(5, zD), F(6, BUn)], gXc);
var vXc = class extends at {
  constructor(t, e, n) {
    super(), this.scmService = e, this.uriIdentityService = n, this._repositoryResources = new Map(), this._onDidRepositoryChange = new Ze();
    const i = new pn("scmActiveResourceHasChanges", !1, D(9137, null)),
      r = new pn("scmActiveResourceRepository", void 0, D(9138, null));
    this._repositories = qv(this, sn.any(this.scmService.onDidAddRepository, this.scmService.onDidRemoveRepository), () => this.scmService.repositories), this._store.add(BI((a, l) => {
      this._repositoryResources.clear();
      for (const c of this._repositories.read(a)) l.add(c.provider.onDidChangeResourceGroups(() => {
        this._repositoryResources.delete(c);
      })), l.add(sn.runAndSubscribe(c.provider.onDidChangeResources, () => {
        this._repositoryResources.delete(c), this._onDidRepositoryChange.fire();
      }));
    }));
    const s = {
        contextKey: i,
        getGroupContextKeyValue: a => this._getEditorHasChanges(a.activeEditor),
        onDidChange: this._onDidRepositoryChange.event
      },
      o = {
        contextKey: r,
        getGroupContextKeyValue: a => this._getEditorRepositoryId(a.activeEditor),
        onDidChange: this._onDidRepositoryChange.event
      };
    this._store.add(t.registerContextKeyProvider(s)), this._store.add(t.registerContextKeyProvider(o));
  }
  _getEditorHasChanges(t) {
    const e = $m.getOriginalUri(t);
    if (!e) return !1;
    const n = this.scmService.getRepository(e);
    return n ? this._getRepositoryResources(n).has(e) : !1;
  }
  _getRepositoryResources(t) {
    let e = this._repositoryResources.get(t);
    if (!e) {
      e = new lZ(n => this.uriIdentityService.extUri.getComparisonKey(n));
      for (const n of t.provider.groups) for (const i of n.resources) e.add(i.sourceUri);
      this._repositoryResources.set(t, e);
    }
    return e;
  }
  _getEditorRepositoryId(t) {
    const e = $m.getOriginalUri(t);
    return e ? this.scmService.getRepository(e)?.id : void 0;
  }
  dispose() {
    this._onDidRepositoryChange.dispose(), super.dispose();
  }
};
vXc = Ae([F(0, wa), F(1, OC), F(2, rh)], vXc), Jf(), Vi(), ds(), NT(), Un(), E(), Ve(), qt(), gL(), Xi(), Vi(), er(), ina(), hu(), Sn(), PT(), wr(), Yi(), zp(), Qc();