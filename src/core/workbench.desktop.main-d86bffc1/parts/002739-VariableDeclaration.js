var xFS = class {
    constructor(e, t, n) {
      this.model = e, this._modelEventListeners = new We(), this.model = e, this._modelEventListeners.add(e.onWillDispose(() => t(e))), this._modelEventListeners.add(e.onDidChangeLanguage(i => n(e, i)));
    }
    dispose() {
      this._modelEventListeners.dispose();
    }
  },
  AFS = ff || Di ? 1 : 2,
  RFS = class {
    constructor(e, t, n, i, r, s, o, a) {
      this.uri = e, this.initialUndoRedoSnapshot = t, this.time = n, this.sharesUndoRedoStack = i, this.heapSize = r, this.sha1 = s, this.versionId = o, this.alternativeVersionId = a;
    }
  },
  fGe = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._configurationService = e, this._resourcePropertiesService = t, this._undoRedoService = n, this._instantiationService = i, this.logService = r, this._languageService = s, this._onModelAdded = this._register(new be()), this.onModelAdded = this._onModelAdded.event, this._onModelRemoved = this._register(new be()), this.onModelRemoved = this._onModelRemoved.event, this._onModelModeChanged = this._register(new be()), this.onModelLanguageChanged = this._onModelModeChanged.event, this._onModelSyncRequested = this._register(new be()), this.onModelSyncRequested = this._onModelSyncRequested.event, this._modelCreationOptionsByLanguageAndResource = Object.create(null), this._models = {}, this._disposedModels = new Map(), this._disposedModelsHeapSize = 0, this._register(this._configurationService.onDidChangeConfiguration(o => this._updateModelOptions(o))), this._updateModelOptions(void 0);
    }
    static _readModelOptions(e, t) {
      let n = RU.tabSize;
      if (e.editor && typeof e.editor.tabSize < "u") {
        const h = parseInt(e.editor.tabSize, 10);
        isNaN(h) || (n = h), n < 1 && (n = 1);
      }
      let i = "tabSize";
      if (e.editor && typeof e.editor.indentSize < "u" && e.editor.indentSize !== "tabSize") {
        const h = parseInt(e.editor.indentSize, 10);
        isNaN(h) || (i = Math.max(h, 1));
      }
      let r = RU.insertSpaces;
      e.editor && typeof e.editor.insertSpaces < "u" && (r = e.editor.insertSpaces === "false" ? !1 : !!e.editor.insertSpaces);
      let s = AFS;
      const o = e.eol;
      o === `\r
` ? s = 2 : o === `
` && (s = 1);
      let a = RU.trimAutoWhitespace;
      e.editor && typeof e.editor.trimAutoWhitespace < "u" && (a = e.editor.trimAutoWhitespace === "false" ? !1 : !!e.editor.trimAutoWhitespace);
      let c = RU.detectIndentation;
      e.editor && typeof e.editor.detectIndentation < "u" && (c = e.editor.detectIndentation === "false" ? !1 : !!e.editor.detectIndentation);
      let l = RU.largeFileOptimizations;
      e.editor && typeof e.editor.largeFileOptimizations < "u" && (l = e.editor.largeFileOptimizations === "false" ? !1 : !!e.editor.largeFileOptimizations);
      let u = RU.bracketPairColorizationOptions;
      return e.editor?.bracketPairColorization && typeof e.editor.bracketPairColorization == "object" && (u = {
        enabled: !!e.editor.bracketPairColorization.enabled,
        independentColorPoolPerBracketType: !!e.editor.bracketPairColorization.independentColorPoolPerBracketType
      }), {
        isForSimpleWidget: t,
        tabSize: n,
        indentSize: i,
        insertSpaces: r,
        detectIndentation: c,
        defaultEOL: s,
        trimAutoWhitespace: a,
        largeFileOptimizations: l,
        bracketPairColorizationOptions: u
      };
    }
    _getEOL(e, t) {
      if (e) return this._resourcePropertiesService.getEOL(e, t);
      const n = this._configurationService.getValue("files.eol", {
        overrideIdentifier: t
      });
      return n && typeof n == "string" && n !== "auto" ? n : dp === Wl.Linux || dp === Wl.Macintosh ? `
` : `\r
`;
    }
    _shouldRestoreUndoStack() {
      const e = this._configurationService.getValue("files.restoreUndoStack");
      return typeof e == "boolean" ? e : !0;
    }
    getCreationOptions(e, t, n) {
      const i = typeof e == "string" ? e : e.languageId;
      let r = this._modelCreationOptionsByLanguageAndResource[i + t];
      if (!r) {
        const s = this._configurationService.getValue("editor", {
            overrideIdentifier: i,
            resource: t
          }),
          o = this._getEOL(t, i);
        r = fGe._readModelOptions({
          editor: s,
          eol: o
        }, n), this._modelCreationOptionsByLanguageAndResource[i + t] = r;
      }
      return r;
    }
    _updateModelOptions(e) {
      const t = this._modelCreationOptionsByLanguageAndResource;
      this._modelCreationOptionsByLanguageAndResource = Object.create(null);
      const n = Object.keys(this._models);
      for (let i = 0, r = n.length; i < r; i++) {
        const s = n[i],
          o = this._models[s],
          a = o.model.getLanguageId(),
          c = o.model.uri;
        if (e && !e.affectsConfiguration("editor", {
          overrideIdentifier: a,
          resource: c
        }) && !e.affectsConfiguration("files.eol", {
          overrideIdentifier: a,
          resource: c
        })) continue;
        const l = t[a + c],
          u = this.getCreationOptions(a, c, o.model.isForSimpleWidget);
        fGe._setModelOptionsForModel(o.model, u, l);
      }
    }
    static _setModelOptionsForModel(e, t, n) {
      n && n.defaultEOL !== t.defaultEOL && e.getLineCount() === 1 && e.setEOL(t.defaultEOL === 1 ? 0 : 1), !(n && n.detectIndentation === t.detectIndentation && n.insertSpaces === t.insertSpaces && n.tabSize === t.tabSize && n.indentSize === t.indentSize && n.trimAutoWhitespace === t.trimAutoWhitespace && Wd(n.bracketPairColorizationOptions, t.bracketPairColorizationOptions)) && (t.detectIndentation ? (e.detectIndentation(t.insertSpaces, t.tabSize), e.updateOptions({
        trimAutoWhitespace: t.trimAutoWhitespace,
        bracketColorizationOptions: t.bracketPairColorizationOptions
      })) : e.updateOptions({
        insertSpaces: t.insertSpaces,
        tabSize: t.tabSize,
        indentSize: t.indentSize,
        trimAutoWhitespace: t.trimAutoWhitespace,
        bracketColorizationOptions: t.bracketPairColorizationOptions
      }));
    }
    _insertDisposedModel(e) {
      this._disposedModels.set(Wat(e.uri), e), this._disposedModelsHeapSize += e.heapSize;
    }
    _removeDisposedModel(e) {
      const t = this._disposedModels.get(Wat(e));
      return t && (this._disposedModelsHeapSize -= t.heapSize), this._disposedModels.delete(Wat(e)), t;
    }
    _ensureDisposedModelsHeapSize(e) {
      if (this._disposedModelsHeapSize > e) {
        const t = [];
        for (this._disposedModels.forEach(n => {
          n.sharesUndoRedoStack || t.push(n);
        }), t.sort((n, i) => n.time - i.time); t.length > 0 && this._disposedModelsHeapSize > e;) {
          const n = t.shift();
          this._removeDisposedModel(n.uri), n.initialUndoRedoSnapshot !== null && this._undoRedoService.restoreSnapshot(n.initialUndoRedoSnapshot);
        }
      }
    }
    _createModelData(e, t, n, i, r, s) {
      const o = this.getCreationOptions(t, n, i),
        a = this._instantiationService.createInstance(wD, e, t, o, n, r, s);
      if (n && this._disposedModels.has(Wat(n))) {
        const u = this._removeDisposedModel(n),
          h = this._undoRedoService.getElements(n),
          p = this._getSHA1Computer(),
          g = p.canComputeSHA1(a) ? p.computeSHA1(a) === u.sha1 : !1;
        if (g || u.sharesUndoRedoStack) {
          for (const f of h.past) q9e(f) && f.matchesResource(n) && f.setModel(a);
          for (const f of h.future) q9e(f) && f.matchesResource(n) && f.setModel(a);
          this._undoRedoService.setElementsValidFlag(n, !0, f => q9e(f) && f.matchesResource(n)), g && (a._overwriteVersionId(u.versionId), a._overwriteAlternativeVersionId(u.alternativeVersionId), a._overwriteInitialUndoRedoSnapshot(u.initialUndoRedoSnapshot));
        } else u.initialUndoRedoSnapshot !== null && this._undoRedoService.restoreSnapshot(u.initialUndoRedoSnapshot);
      }
      const c = Wat(a.uri);
      if (this._models[c]) throw new Error("ModelService: Cannot add model because it already exists!");
      const l = new xFS(a, u => this._onWillDispose(u), (u, h) => this._onDidChangeLanguage(u, h));
      return this._models[c] = l, l;
    }
    updateModel(e, t) {
      const n = this.getCreationOptions(e.getLanguageId(), e.uri, e.isForSimpleWidget),
        {
          textBuffer: i,
          disposable: r
        } = jyn(t, n.defaultEOL);
      if (e.equalsTextBuffer(i)) {
        r.dispose();
        return;
      }
      e.pushStackElement(), e.pushEOL(i.getEOL() === `\r
` ? 1 : 0), e.pushEditOperations([], fGe._computeEdits(e, i), () => []), e.pushStackElement(), r.dispose();
    }
    static _commonPrefix(e, t, n, i, r, s) {
      const o = Math.min(t, r);
      let a = 0;
      for (let c = 0; c < o && e.getLineContent(n + c) === i.getLineContent(s + c); c++) a++;
      return a;
    }
    static _commonSuffix(e, t, n, i, r, s) {
      const o = Math.min(t, r);
      let a = 0;
      for (let c = 0; c < o && e.getLineContent(n + t - c) === i.getLineContent(s + r - c); c++) a++;
      return a;
    }
    static _computeEdits(e, t) {
      const n = e.getLineCount(),
        i = t.getLineCount(),
        r = this._commonPrefix(e, n, 1, t, i, 1);
      if (n === i && r === n) return [];
      const s = this._commonSuffix(e, n - r, r, t, i - r, r);
      let o, a;
      return s > 0 ? (o = new _t(r + 1, 1, n - s + 1, 1), a = new _t(r + 1, 1, i - s + 1, 1)) : r > 0 ? (o = new _t(r, e.getLineMaxColumn(r), n, e.getLineMaxColumn(n)), a = new _t(r, 1 + t.getLineLength(r), i, 1 + t.getLineLength(i))) : (o = new _t(1, 1, n, e.getLineMaxColumn(n)), a = new _t(1, 1, i, 1 + t.getLineLength(i))), [Iv.replaceMove(o, t.getValueInRange(a, 0))];
    }
    createModel(e, t, n, i, r, s) {
      let o;
      return n?.scheme.endsWith("-anysphere") ? (i === void 0 && (i = !0), r === void 0 && (r = !0), s === void 0 && (s = r), i || this.logService.debug("Creating model with anysphere scheme that is not as a simple widget: ", n.toString()), r || this.logService.debug("Creating model with anysphere scheme and not skipping lsp sync: ", n.toString())) : (i === void 0 && (i = !1), r === void 0 && (r = !1), s === void 0 && (s = r)), t ? o = this._createModelData(e, t, n, i, r, s) : o = this._createModelData(e, ky, n, i, r, s), this._onModelAdded.fire(o.model), o.model;
    }
    destroyModel(e) {
      const t = this._models[Wat(e)];
      t && t.model.dispose();
    }
    getModels() {
      const e = [],
        t = Object.keys(this._models);
      for (let n = 0, i = t.length; n < i; n++) {
        const r = t[n];
        e.push(this._models[r].model);
      }
      return e;
    }
    getModel(e) {
      const t = Wat(e),
        n = this._models[t];
      return n ? n.model : null;
    }
    syncModelWithLSP(e) {
      e.syncedWithLSP || (e.skipLSPSync = !1, e.skipLSPRegistration = !1, this._languageService.requestRichLanguageFeatures(e.getLanguageId()), this._onModelSyncRequested.fire(e));
    }
    _schemaShouldMaintainUndoRedoElements(e) {
      return e.scheme === ft.file || e.scheme === ft.vscodeRemote || e.scheme === ft.vscodeUserData || e.scheme === ft.vscodeNotebookCell || e.scheme === "fake-fs";
    }
    _onWillDispose(e) {
      const t = Wat(e.uri),
        n = this._models[t],
        i = this._undoRedoService.getUriComparisonKey(e.uri) !== e.uri.toString();
      let r = !1,
        s = 0;
      if (i || this._shouldRestoreUndoStack() && this._schemaShouldMaintainUndoRedoElements(e.uri)) {
        const c = this._undoRedoService.getElements(e.uri);
        if (c.past.length > 0 || c.future.length > 0) {
          for (const l of c.past) q9e(l) && l.matchesResource(e.uri) && (r = !0, s += l.heapSize(e.uri), l.setModel(e.uri));
          for (const l of c.future) q9e(l) && l.matchesResource(e.uri) && (r = !0, s += l.heapSize(e.uri), l.setModel(e.uri));
        }
      }
      const o = fGe.MAX_MEMORY_FOR_CLOSED_FILES_UNDO_STACK,
        a = this._getSHA1Computer();
      if (r) {
        if (!i && (s > o || !a.canComputeSHA1(e))) {
          const c = n.model.getInitialUndoRedoSnapshot();
          c !== null && this._undoRedoService.restoreSnapshot(c);
        } else this._ensureDisposedModelsHeapSize(o - s), this._undoRedoService.setElementsValidFlag(e.uri, !1, c => q9e(c) && c.matchesResource(e.uri)), this._insertDisposedModel(new RFS(e.uri, n.model.getInitialUndoRedoSnapshot(), Date.now(), i, s, a.computeSHA1(e), e.getVersionId(), e.getAlternativeVersionId()));
      } else if (!i) {
        const c = n.model.getInitialUndoRedoSnapshot();
        c !== null && this._undoRedoService.restoreSnapshot(c);
      }
      delete this._models[t], n.dispose(), delete this._modelCreationOptionsByLanguageAndResource[e.getLanguageId() + e.uri], this._onModelRemoved.fire(e);
    }
    _onDidChangeLanguage(e, t) {
      const n = t.oldLanguage,
        i = e.getLanguageId(),
        r = this.getCreationOptions(n, e.uri, e.isForSimpleWidget),
        s = this.getCreationOptions(i, e.uri, e.isForSimpleWidget);
      fGe._setModelOptionsForModel(e, s, r), this._onModelModeChanged.fire({
        model: e,
        oldLanguageId: n
      });
    }
    _getSHA1Computer() {
      return new MFS();
    }
  };
fGe.MAX_MEMORY_FOR_CLOSED_FILES_UNDO_STACK = 20 * 1024 * 1024, fGe = re([C(0, qt), C(1, Mnt), C(2, qP), C(3, wt), C(4, Gn), C(5, gc)], fGe);
var avm = class Ueg {
  canComputeSHA1(t) {
    return t.getValueLength() <= Ueg.MAX_MODEL_SIZE;
  }
  computeSHA1(t) {
    const n = new Zre(),
      i = t.createSnapshot();
    let r;
    for (; r = i.read();) n.update(r);
    return n.digest();
  }
};
avm.MAX_MODEL_SIZE = 10 * 1024 * 1024;
var MFS = avm;
L_(), Sn(), Mn(), zP(), Tu(), nt(), Xn(), El();
var kma = class extends fGe {
  constructor(e, t, n, i, r, s, o) {
    super(e, t, n, r, s, o), this._pathService = i;
  }
  _schemaShouldMaintainUndoRedoElements(e) {
    return super._schemaShouldMaintainUndoRedoElements(e) || e.scheme === this._pathService.defaultUriScheme;
  }
};
kma = re([C(0, qt), C(1, Mnt), C(2, qP), C(3, ql), C(4, wt), C(5, Gn), C(6, gc)], kma), un(yc, kma, 1), iBn(), I(), nt(), wi(), mc(), Ct(), we(), Xn(), Mn(), gn(), dn(), ii(), M8();
var wma = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._instantiationService = e, this._extensionService = t, this._logService = n, this._contextKeyService = i, this._workbenchCommandRegistry = r, this._extensionHostIsReady = !1, this._agentLayoutActionIdServerAllowlist = new Set(), this._agentLayoutActionIdServerDenylist = new Set(), this._onWillExecuteCommand = this._register(new be()), this.onWillExecuteCommand = this._onWillExecuteCommand.event, this._onDidExecuteCommand = this._register(new be()), this.onDidExecuteCommand = this._onDidExecuteCommand.event, this._extensionService.whenInstalledExtensionsRegistered().then(s => this._extensionHostIsReady = s), this._starActivation = null;
  }
  _activateStar() {
    return this._starActivation || (this._starActivation = Promise.race([this._extensionService.activateByEvent("*"), $l(3e4)])), this._starActivation;
  }
  _signalE2ECommandCompletion(e, t) {
    const n = globalThis,
      i = n && n.__e2eCommandSeqById;
    return !i || typeof i != "object" ? t : t.finally(() => {
      const r = globalThis,
        s = r && r.__e2eCommandSeqById;
      if (s && typeof s == "object") {
        const o = typeof s[e] == "number" ? s[e] : 0;
        s[e] = o + 1;
      }
    });
  }
  async executeCommand(e, ...t) {
    return this.executeCommandImpl(e, void 0, ...t);
  }
  async executeCommandWithAbortSignal(e, t, ...n) {
    return this.executeCommandImpl(e, t, ...n);
  }
  async executeCommandImpl(e, t, ...n) {
    t?.throwIfAborted(), this._logService.trace("CommandService#executeCommand", e);
    const i = `onCommand:${e}`;
    if (!!this.getCommand(e)) {
      if (this._extensionService.activationEventIsDone(i)) {
        const l = this._tryExecuteCommand(e, n, t);
        return this._signalE2ECommandCompletion(e, l);
      }
      if (!this._extensionHostIsReady) {
        this._extensionService.activateByEvent(i);
        const l = this._tryExecuteCommand(e, n, t);
        return this._signalE2ECommandCompletion(e, l);
      }
      await this._extensionService.activateByEvent(i, void 0, void 0, t);
      const c = this._tryExecuteCommand(e, n, t);
      return this._signalE2ECommandCompletion(e, c);
    }
    const s = It.filter(It.any(xi.onDidRegisterCommand, this._workbenchCommandRegistry.onDidRegisterCommand), c => c === e),
      o = new We();
    try {
      await Promise.all([this._extensionService.activateByEvent(i, void 0, void 0, t), j5e(Promise.race([this._activateStar(), It.toPromise(s, o)]), "Waiting for activation aborted", t)]);
    } finally {
      o.dispose();
    }
    const a = this._tryExecuteCommand(e, n, t);
    return this._signalE2ECommandCompletion(e, a);
  }
  _tryExecuteCommand(e, t, n) {
    n?.throwIfAborted();
    const i = this.getCommand(e);
    if (!i) return Promise.reject(new Error(`command '${e}' not found`));
    try {
      this._onWillExecuteCommand.fire({
        commandId: e,
        args: t
      });
      const r = this._instantiationService.invokeFunction(i.handler, ...t);
      return this._onDidExecuteCommand.fire({
        commandId: e,
        args: t
      }), j5e(Promise.resolve(r), "Command execution aborted", n);
    } catch (r) {
      return Promise.reject(r);
    }
  }
  getCommand(e) {
    return this._workbenchCommandRegistry.getCommand(e);
  }
};
wma = re([C(0, wt), C(1, Ua), C(2, Gn), C(3, Tn), C(4, f4)], wma), un(Wn, wma, 1), I(), ut(), Ir(), mc(), w4(), Vn(), pr(), ii(), Sn(), I(), ga(), YE(), Tm(), w4(), I(), Tm(), oc(), RV();
var Cma = {};
function m7(e, t) {
  let n = Cma[e];
  n || (Cma[e] = n = []), n.push(t);
}
function cvm(e, t) {
  for (const n of e) if (t.textMateRules.push(n), !n.scope) {
    const i = n.settings;
    if (!i) n.settings = {};else for (const r in i) {
      const s = r,
        o = Cma[s];
      if (o) {
        const a = i[s];
        if (typeof a == "string") {
          const c = Ri.fromHex(a);
          for (const l of o) t.colors[l] = c;
        }
      }
      s !== "foreground" && s !== "background" && s !== "fontStyle" && delete i[s];
    }
  }
}
m7("background", Fh), m7("foreground", l1), m7("selection", nve), m7("inactiveSelection", ZWc), m7("selectionHighlightColor", Uss), m7("findMatchHighlight", ose), m7("currentFindMatchHighlight", Mbn), m7("hoverHighlight", $ss), m7("wordHighlight", "editor.wordHighlightBackground"), m7("wordHighlightStrong", "editor.wordHighlightStrongBackground"), m7("findRangeHighlight", eGc), m7("findMatchHighlight", "peekViewResult.matchHighlightBackground"), m7("referenceHighlight", "peekViewEditor.matchHighlightBackground"), m7("lineHighlight", Swi), m7("rangeHighlight", GVc), m7("caret", SBt), m7("invisibles", iyn), m7("guide", Yos), m7("activeGuide", Xos);
var DFS = ["ansiBlack", "ansiRed", "ansiGreen", "ansiYellow", "ansiBlue", "ansiMagenta", "ansiCyan", "ansiWhite", "ansiBrightBlack", "ansiBrightRed", "ansiBrightGreen", "ansiBrightYellow", "ansiBrightBlue", "ansiBrightMagenta", "ansiBrightCyan", "ansiBrightWhite"];
for (const e of DFS) m7(e, "terminal." + e);
ut(), Ir(), Ui(), oc(), us(), pr(), I();
function PFS(e) {
  return LFS(e, null, null);
}
function LFS(e, t, n) {
  const i = e.length;
  let r = 0,
    s = 1,
    o = 0;
  i > 0 && e.charCodeAt(0) === 65279 && (r = 1);
  function a(Q) {
    if (n === null) r = r + Q;else for (; Q > 0;) e.charCodeAt(r) === 10 ? (r++, s++, o = 0) : (r++, o++), Q--;
  }
  function c(Q) {
    n === null ? r = Q : a(Q - r);
  }
  function l() {
    for (; r < i;) {
      const Q = e.charCodeAt(r);
      if (Q !== 32 && Q !== 9 && Q !== 13 && Q !== 10) break;
      a(1);
    }
  }
  function u(Q) {
    return e.substr(r, Q.length) === Q ? (a(Q.length), !0) : !1;
  }
  function h(Q) {
    const te = e.indexOf(Q, r);
    c(te !== -1 ? te + Q.length : i);
  }
  function p(Q) {
    const te = e.indexOf(Q, r);
    if (te !== -1) {
      const ee = e.substring(r, te);
      return c(te + Q.length), ee;
    } else {
      const ee = e.substr(r);
      return c(i), ee;
    }
  }
  let g = 0,
    f = null;
  const v = [],
    b = [];
  let y = null;
  function w(Q, te) {
    v.push(g), b.push(f), g = Q, f = te;
  }
  function E() {
    if (v.length === 0) return x("illegal state stack");
    g = v.pop(), f = b.pop();
  }
  function x(Q) {
    throw new Error("Near offset " + r + ": " + Q + " ~~~" + e.substr(r, 50) + "~~~");
  }
  const A = {
      enterDict: function () {
        if (y === null) return x("missing <key>");
        const Q = {};
        n !== null && (Q[n] = {
          filename: t,
          line: s,
          char: o
        }), f[y] = Q, y = null, w(1, Q);
      },
      enterArray: function () {
        if (y === null) return x("missing <key>");
        const Q = [];
        f[y] = Q, y = null, w(2, Q);
      }
    },
    M = {
      enterDict: function () {
        const Q = {};
        n !== null && (Q[n] = {
          filename: t,
          line: s,
          char: o
        }), f.push(Q), w(1, Q);
      },
      enterArray: function () {
        const Q = [];
        f.push(Q), w(2, Q);
      }
    };
  function D() {
    g === 1 ? A.enterDict() : g === 2 ? M.enterDict() : (f = {}, n !== null && (f[n] = {
      filename: t,
      line: s,
      char: o
    }), w(1, f));
  }
  function L() {
    if (g === 1) E();else return x("unexpected </dict>");
  }
  function O() {
    g === 1 ? A.enterArray() : g === 2 ? M.enterArray() : (f = [], w(2, f));
  }
  function F() {
    if (g === 1) return x("unexpected </array>");
    if (g === 2) E();else return x("unexpected </array>");
  }
  function H(Q) {
    if (g === 1) {
      if (y !== null) return x("too many <key>");
      y = Q;
    } else return x("unexpected <key>");
  }
  function B(Q) {
    if (g === 1) {
      if (y === null) return x("missing <key>");
      f[y] = Q, y = null;
    } else g === 2 ? f.push(Q) : f = Q;
  }
  function G(Q) {
    if (isNaN(Q)) return x("cannot parse float");
    if (g === 1) {
      if (y === null) return x("missing <key>");
      f[y] = Q, y = null;
    } else g === 2 ? f.push(Q) : f = Q;
  }
  function j(Q) {
    if (isNaN(Q)) return x("cannot parse integer");
    if (g === 1) {
      if (y === null) return x("missing <key>");
      f[y] = Q, y = null;
    } else g === 2 ? f.push(Q) : f = Q;
  }
  function q(Q) {
    if (g === 1) {
      if (y === null) return x("missing <key>");
      f[y] = Q, y = null;
    } else g === 2 ? f.push(Q) : f = Q;
  }
  function z(Q) {
    if (g === 1) {
      if (y === null) return x("missing <key>");
      f[y] = Q, y = null;
    } else g === 2 ? f.push(Q) : f = Q;
  }
  function Y(Q) {
    if (g === 1) {
      if (y === null) return x("missing <key>");
      f[y] = Q, y = null;
    } else g === 2 ? f.push(Q) : f = Q;
  }
  function Z(Q) {
    return Q.replace(/&#([0-9]+);/g, function (te, ee) {
      return String.fromCodePoint(parseInt(ee, 10));
    }).replace(/&#x([0-9a-f]+);/g, function (te, ee) {
      return String.fromCodePoint(parseInt(ee, 16));
    }).replace(/&amp;|&lt;|&gt;|&quot;|&apos;/g, function (te) {
      switch (te) {
        case "&amp;":
          return "&";
        case "&lt;":
          return "<";
        case "&gt;":
          return ">";
        case "&quot;":
          return '"';
        case "&apos;":
          return "'";
      }
      return te;
    });
  }
  function X() {
    let Q = p(">"),
      te = !1;
    return Q.charCodeAt(Q.length - 1) === 47 && (te = !0, Q = Q.substring(0, Q.length - 1)), {
      name: Q.trim(),
      isClosed: te
    };
  }
  function K(Q) {
    if (Q.isClosed) return "";
    const te = p("</");
    return h(">"), Z(te);
  }
  for (; r < i && (l(), !(r >= i));) {
    const Q = e.charCodeAt(r);
    if (a(1), Q !== 60) return x("expected <");
    if (r >= i) return x("unexpected end of input");
    const te = e.charCodeAt(r);
    if (te === 63) {
      a(1), h("?>");
      continue;
    }
    if (te === 33) {
      if (a(1), u("--")) {
        h("-->");
        continue;
      }
      h(">");
      continue;
    }
    if (te === 47) {
      if (a(1), l(), u("plist")) {
        h(">");
        continue;
      }
      if (u("dict")) {
        h(">"), L();
        continue;
      }
      if (u("array")) {
        h(">"), F();
        continue;
      }
      return x("unexpected closed tag");
    }
    const ee = X();
    switch (ee.name) {
      case "dict":
        D(), ee.isClosed && L();
        continue;
      case "array":
        O(), ee.isClosed && F();
        continue;
      case "key":
        H(K(ee));
        continue;
      case "string":
        B(K(ee));
        continue;
      case "real":
        G(parseFloat(K(ee)));
        continue;
      case "integer":
        j(parseInt(K(ee), 10));
        continue;
      case "date":
        q(new Date(K(ee)));
        continue;
      case "data":
        z(K(ee));
        continue;
      case "true":
        K(ee), Y(!0);
        continue;
      case "false":
        K(ee), Y(!1);
        continue;
    }
    if (!/^plist/.test(ee.name)) return x("unexpected opened tag " + ee.name);
  }
  return f;
}
I();
function lvm(e, t, n) {
  const i = NFS(e);
  let r = i.next();
  for (; r !== null;) {
    let c = 0;
    if (r.length === 2 && r.charAt(1) === ":") {
      switch (r.charAt(0)) {
        case "R":
          c = 1;
          break;
        case "L":
          c = -1;
          break;
        default:
          console.log(`Unknown priority ${r} in scope selector`);
      }
      r = i.next();
    }
    const l = o();
    if (l && n.push({
      matcher: l,
      priority: c
    }), r !== ",") break;
    r = i.next();
  }
  function s() {
    if (r === "-") {
      r = i.next();
      const c = s();
      return c ? l => c(l) < 0 ? 0 : -1 : null;
    }
    if (r === "(") {
      r = i.next();
      const c = a();
      return r === ")" && (r = i.next()), c;
    }
    if (uvm(r)) {
      const c = [];
      do c.push(r), r = i.next(); while (uvm(r));
      return l => t(c, l);
    }
    return null;
  }
  function o() {
    let c = s();
    if (!c) return null;
    const l = [];
    for (; c;) l.push(c), c = s();
    return u => {
      let h = l[0](u);
      for (let p = 1; h >= 0 && p < l.length; p++) h = Math.min(h, l[p](u));
      return h;
    };
  }
  function a() {
    let c = o();
    if (!c) return null;
    const l = [];
    for (; c && (l.push(c), r === "|" || r === ",");) {
      do r = i.next(); while (r === "|" || r === ",");
      c = o();
    }
    return u => {
      let h = l[0](u);
      for (let p = 1; p < l.length; p++) h = Math.max(h, l[p](u));
      return h;
    };
  }
}
function uvm(e) {
  return !!e && !!e.match(/[\w\.:]+/);
}
function NFS(e) {
  const t = /([LR]:|[\w\.:][\w\.:\-]*|[\,\|\-\(\)])/g;
  let n = t.exec(e);
  return {
    next: () => {
      if (!n) return null;
      const i = n[0];
      return n = t.exec(e), i;
    }
  };
}
jy(), yC(), I(), Tm();
var OFS = /\b(comment|string|regex|regexp)\b/;
function FFS(e) {
  const t = e.match(OFS);
  if (!t) return 0;
  switch (t[1]) {
    case "comment":
      return 1;
    case "string":
      return 2;
    case "regex":
      return 3;
    case "regexp":
      return 3;
  }
  throw new Error("Unexpected match for standard token type!");
}
function Yqn(e) {
  const t = [];
  for (let n = 1, i = e.length; n < i; n++) {
    const r = e[n];
    t[n] = `.mtk${n} { color: ${r}; }`;
  }
  return t.push(".mtki { font-style: italic; }"), t.push(".mtkb { font-weight: bold; }"), t.push(".mtku { text-decoration: underline; text-underline-position: under; }"), t.push(".mtks { text-decoration: line-through; }"), t.push(".mtks.mtku { text-decoration: underline line-through; text-underline-position: under; }"), t.join(`
`);
}