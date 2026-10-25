var BGn = class {
    constructor(e, t) {
      this.snippet = e, this.label = {
        label: e.prefix,
        description: e.name
      }, this.detail = k(9693, null, e.description || e.name, e.source), this.insertText = e.codeSnippet, this.extensionId = e.extensionId, this.range = t, this.sortText = `${e.snippetSource === 3 ? "z" : "a"}-${e.prefix}`, this.kind = 27, this.insertTextRules = 4, this.command = {
        id: eGp,
        title: "",
        arguments: [e]
      };
    }
    resolve() {
      return this.documentation = new Lc().appendCodeblock("", Lae.asInsertText(this.snippet.codeSnippet)), this;
    }
    static compareByLabel(e, t) {
      return k5(e.label.label, t.label.label);
    }
  },
  qta = class {
    constructor(e, t, n) {
      this._languageService = e, this._snippets = t, this._languageConfigurationService = n, this._debugDisplayName = "snippetCompletions";
    }
    async provideCompletionItems(e, t, n) {
      const i = new Dk(),
        r = t.lineNumber,
        s = e.getWordAtPosition(t) ?? {
          startColumn: t.column,
          endColumn: t.column,
          word: ""
        },
        o = e.getLineContent(t.lineNumber).toLowerCase(),
        a = o.substring(0, s.startColumn + s.word.length - 1),
        c = this._computeSnippetPositions(e, r, s, a),
        l = t.column - 1,
        u = n.triggerCharacter?.toLowerCase() ?? "",
        h = this._getLanguageIdAtPosition(e, t),
        p = this._languageConfigurationService.getLanguageConfiguration(h),
        g = new Set(await this._snippets.getSnippets(h)),
        f = [];
      for (const v of g) {
        if (n.triggerKind === 1 && !v.prefixLow.startsWith(u)) continue;
        let b;
        for (const L of c) if (!(L.prefixLow.match(/^\s/) && !v.prefixLow.match(/^\s/)) && sJc(L.prefixLow, 0, L.prefixLow.length, v.prefixLow, 0, v.prefixLow.length)) {
          b = L;
          break;
        }
        if (!b) continue;
        const y = b.startColumn - 1,
          w = v.prefixLow.length - (l - y),
          E = byi(o, v.prefixLow, l, l + w, l - y),
          x = t.with(void 0, y + 1);
        let A = E === 0 ? t.column + w : t.column;
        l < o.length && p.getAutoClosingPairs().autoClosingPairsCloseSingleChar.get(o[l])?.some(F => F.open === o[x.column - 1] && v.prefix.startsWith(F.open) && v.prefix[v.prefix.length - 1] === F.close) && A++;
        const M = _t.fromPositions({
            lineNumber: r,
            column: b.startColumn
          }, {
            lineNumber: r,
            column: A
          }),
          D = M.setEndPosition(r, t.column);
        f.push(new BGn(v, {
          replace: M,
          insert: D
        })), g.delete(v);
      }
      if (!u && (/\s/.test(o[t.column - 2]) || !o)) for (const v of g) {
        const b = _t.fromPositions(t),
          y = o.indexOf(v.prefixLow, l) === l ? b.setEndPosition(t.lineNumber, t.column + v.prefixLow.length) : b;
        f.push(new BGn(v, {
          replace: y,
          insert: b
        }));
      }
      return this._disambiguateSnippets(f), {
        suggestions: f,
        duration: i.elapsed()
      };
    }
    _disambiguateSnippets(e) {
      e.sort(BGn.compareByLabel);
      for (let t = 0; t < e.length; t++) {
        const n = e[t];
        let i = t + 1;
        for (; i < e.length && n.label === e[i].label; i++) e[i].label.label = k(9694, null, e[i].label.label, e[i].snippet.name);
        i > t + 1 && (e[t].label.label = k(9695, null, e[t].label.label, e[t].snippet.name), t = i);
      }
    }
    resolveCompletionItem(e) {
      return e instanceof BGn ? e.resolve() : e;
    }
    _computeSnippetPositions(e, t, n, i) {
      const r = [];
      for (let s = Math.max(1, n.startColumn - mAy); s < n.startColumn; s++) {
        const o = e.getWordAtPosition(new Yn(t, s));
        r.push({
          startColumn: s,
          prefixLow: i.substring(s - 1),
          isWord: !!o
        }), o && (s = o.endColumn, r.push({
          startColumn: o.endColumn,
          prefixLow: i.substring(o.endColumn - 1),
          isWord: !1
        }));
      }
      return (n.word.length > 0 || r.length === 0) && r.push({
        startColumn: n.startColumn,
        prefixLow: i.substring(n.startColumn - 1),
        isWord: !0
      }), r;
    }
    _getLanguageIdAtPosition(e, t) {
      e.tokenization.tokenizeIfCheap(t.lineNumber);
      let n = e.getLanguageIdAtPosition(t.lineNumber, t.column);
      return this._languageService.getLanguageName(n) || (n = e.getLanguageId()), n;
    }
  };
qta = re([C(0, gc), C(1, xIe), C(2, bC)], qta), lc(), Vn(), Ir(), nt(), Dg(), VT(), py(), br();
var syr;
(e => {
  function t(n, i, r) {
    if (S5(i.path)) return n.collector.error(k(9716, null, n.description.name, String(i.path))), null;
    if (S5(i.language) && !i.path.endsWith(".code-snippets")) return n.collector.error(k(9717, null, n.description.name, String(i.path))), null;
    if (!S5(i.language) && !r.isRegisteredLanguageId(i.language)) return n.collector.error(k(9718, null, n.description.name, String(i.language))), null;
    const s = n.description.extensionLocation,
      o = Zr(s, i.path);
    return P3(o, s) ? {
      language: i.language,
      location: o
    } : (n.collector.error(k(9719, null, n.description.name, o.path, s.path)), null);
  }
  e.toValidSnippet = t, e.snippetsContribution = {
    description: k(9720, null),
    type: "array",
    defaultSnippets: [{
      body: [{
        language: "",
        path: ""
      }]
    }],
    items: {
      type: "object",
      defaultSnippets: [{
        body: {
          language: "${1:id}",
          path: "./snippets/${2:id}.json."
        }
      }],
      properties: {
        language: {
          description: k(9721, null),
          type: "string"
        },
        path: {
          description: k(9722, null),
          type: "string"
        }
      }
    }
  }, e.point = Iw.registerExtensionPoint({
    extensionPoint: "snippets",
    deps: [BJt],
    jsonSchema: e.snippetsContribution
  });
})(syr || (syr = {}));
function gAy(e, t, n) {
  return T_(e.watch(t), e.onDidFilesChange(i => {
    i.affects(t) && n();
  }));
}
var UJt = class {
  constructor(e) {
    this._storageService = e;
    const t = e.get(UJt._key, 0, "");
    let n;
    try {
      n = JSON.parse(t);
    } catch {}
    this._ignored = XRe(n) ? new Set(n) : new Set();
  }
  isIgnored(e) {
    return this._ignored.has(e);
  }
  updateIgnored(e, t) {
    let n = !1;
    this._ignored.has(e) && !t ? (this._ignored.delete(e), n = !0) : !this._ignored.has(e) && t && (this._ignored.add(e), n = !0), n && this._storageService.store(UJt._key, JSON.stringify(Array.from(this._ignored)), 0, 0);
  }
};
UJt._key = "snippets.ignoredSnippets", UJt = re([C(0, _n)], UJt);
var $Jt = class {
  constructor(e) {
    this._storageService = e;
    const t = e.get($Jt._key, 0, "");
    let n;
    try {
      n = JSON.parse(t);
    } catch {
      n = [];
    }
    this._usages = Array.isArray(n) ? new Map(n) : new Map();
  }
  getUsageTimestamp(e) {
    return this._usages.get(e);
  }
  updateUsageTimestamp(e) {
    this._usages.delete(e), this._usages.set(e, Date.now());
    const t = [...this._usages].slice(-100);
    this._storageService.store($Jt._key, JSON.stringify(t), 0, 0);
  }
};
$Jt._key = "snippets.usageTimestamps", $Jt = re([C(0, _n)], $Jt);
var zta = class {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    this._environmentService = e, this._userDataProfileService = t, this._contextService = n, this._languageService = i, this._logService = r, this._fileService = s, this._textfileService = o, this._extensionResourceLoaderService = a, this._disposables = new We(), this._pendingWork = new Set(), this._files = new $c(), this._trackPendingWork(Promise.resolve(c.when(3).then(() => {
      this._disposables.isDisposed || this._contextService.isDisposed || (this._initExtensionSnippets(), this._initUserSnippets(), this._initWorkspaceSnippets());
    })));
    const h = this._disposables.add(xEb(new qta(this._languageService, this, u)));
    this._disposables.add(c.onDidShutdown(() => h.dispose())), this._enablement = l.createInstance(UJt), this._usageTimestamps = l.createInstance($Jt);
  }
  dispose() {
    this._disposables.dispose();
  }
  isEnabled(e) {
    return !this._enablement.isIgnored(e.snippetIdentifier);
  }
  updateEnablement(e, t) {
    this._enablement.updateIgnored(e.snippetIdentifier, !t);
  }
  updateUsageTimestamp(e) {
    this._usageTimestamps.updateUsageTimestamp(e.snippetIdentifier);
  }
  async _joinSnippets() {
    const e = [...this._pendingWork];
    await Promise.all(e);
  }
  _trackPendingWork(e) {
    this._pendingWork.add(e), e.then(() => this._pendingWork.delete(e), t => {
      this._pendingWork.delete(e), this._logService.error(t);
    });
  }
  async getSnippetFiles() {
    return await this._joinSnippets(), this._files.values();
  }
  async getSnippets(e, t) {
    await this._joinSnippets();
    const n = [],
      i = [];
    if (e) {
      if (this._languageService.isRegisteredLanguageId(e)) for (const r of this._files.values()) i.push(r.load().then(s => s.select(e, n)).catch(s => this._logService.error(s, r.location.toString())));
    } else for (const r of this._files.values()) i.push(r.load().then(s => Ybi(n, n.length, s.data)).catch(s => this._logService.error(s, r.location.toString())));
    return await Promise.all(i), this._filterAndSortSnippets(n, t);
  }
  getSnippetsSync(e, t) {
    const n = [];
    if (this._languageService.isRegisteredLanguageId(e)) for (const i of this._files.values()) i.load().catch(r => {}), i.select(e, n);
    return this._filterAndSortSnippets(n, t);
  }
  _filterAndSortSnippets(e, t) {
    const n = [];
    for (const i of e) !i.prefix && !t?.includeNoPrefixSnippets || !this.isEnabled(i) && !t?.includeDisabledSnippets || typeof t?.fileTemplateSnippets == "boolean" && t.fileTemplateSnippets !== i.isFileTemplate || n.push(i);
    return n.sort((i, r) => {
      let s = 0;
      if (!t?.noRecencySort) {
        const o = this._usageTimestamps.getUsageTimestamp(i.snippetIdentifier) ?? -1;
        s = (this._usageTimestamps.getUsageTimestamp(r.snippetIdentifier) ?? -1) - o;
      }
      return s === 0 && (s = this._compareSnippet(i, r)), s;
    });
  }
  _compareSnippet(e, t) {
    return e.snippetSource < t.snippetSource ? -1 : e.snippetSource > t.snippetSource ? 1 : e.source < t.source ? -1 : e.source > t.source || e.name > t.name ? 1 : e.name < t.name ? -1 : 0;
  }
  _initExtensionSnippets() {
    this._disposables.add(syr.point.setHandler(e => {
      for (const [t, n] of this._files) n.source === 3 && this._files.delete(t);
      for (const t of e) for (const n of t.value) {
        const i = syr.toValidSnippet(t, n, this._languageService);
        if (!i) continue;
        const r = this._files.get(i.location);
        if (r) r.defaultScopes ? r.defaultScopes.push(i.language) : r.defaultScopes = [];else {
          const s = new Wta(3, i.location, i.language ? [i.language] : void 0, t.description, this._fileService, this._extensionResourceLoaderService);
          this._files.set(s.location, s), this._environmentService.isExtensionDevelopment && s.load().then(o => {
            o.data.some(a => a.isBogous) && t.collector.warn(k(9723, null, t.description.name));
          }, o => {
            t.collector.warn(k(9724, null, s.location.toString()));
          });
        }
      }
    }));
  }
  _initWorkspaceSnippets() {
    if (this._disposables.isDisposed || this._contextService.isDisposed) return;
    const e = new We(),
      t = () => {
        e.clear(), this._trackPendingWork(this._initWorkspaceFolderSnippets(this._contextService.getWorkspace(), e));
      };
    this._disposables.add(e), this._disposables.add(this._contextService.onDidChangeWorkspaceFolders(t)), this._disposables.add(this._contextService.onDidChangeWorkbenchState(t)), t();
  }
  async _initWorkspaceFolderSnippets(e, t) {
    const n = e.folders.map(async i => {
      const r = i.toResource(".vscode");
      (await this._fileService.exists(r)) ? this._initFolderSnippets(2, r, t) : t.add(this._fileService.onDidFilesChange(o => {
        o.contains(r, 1) && this._initFolderSnippets(2, r, t);
      }));
    });
    await Promise.all(n);
  }
  async _initUserSnippets() {
    if (this._disposables.isDisposed || this._contextService.isDisposed) return;
    const e = new We(),
      t = async () => {
        e.clear();
        const n = this._userDataProfileService.currentProfile.snippetsHome;
        await this._fileService.createFolder(n), await this._initFolderSnippets(1, n, e);
      };
    this._disposables.add(e), this._disposables.add(this._userDataProfileService.onDidChangeCurrentProfile(n => n.join((async () => {
      this._trackPendingWork(t());
    })()))), await t();
  }
  _initFolderSnippets(e, t, n) {
    const i = new We(),
      r = async () => {
        if (i.clear(), !!(await this._fileService.exists(t))) try {
          const s = await this._fileService.resolve(t);
          for (const o of s.children || []) i.add(this._addSnippetFile(o.resource, e));
        } catch (s) {
          this._logService.error(`Failed snippets from folder '${t.toString()}'`, s);
        }
      };
    return n.add(this._textfileService.files.onDidSave(s => {
      P3(s.model.resource, t) && r();
    })), n.add(gAy(this._fileService, t, r)), n.add(i), r();
  }
  _addSnippetFile(e, t) {
    const n = o1(e);
    if (t === 1 && n === ".json") {
      const i = _o(e).replace(/\.json/, "");
      this._files.set(e, new Wta(t, e, [i], void 0, this._fileService, this._extensionResourceLoaderService));
    } else n === ".code-snippets" && this._files.set(e, new Wta(t, e, void 0, void 0, this._fileService, this._extensionResourceLoaderService));
    return {
      dispose: () => this._files.delete(e)
    };
  }
};
zta = re([C(0, rv), C(1, Z_), C(2, ei), C(3, gc), C(4, Gn), C(5, Mi), C(6, tm), C(7, dot), C(8, Ed), C(9, wt), C(10, bC)], zta);
function fAy(e, t) {
  const i = e.getLineContent(t.lineNumber).substr(0, t.column - 1),
    r = Math.max(0, i.length - 100);
  for (let s = i.length - 1; s >= r; s--) {
    const o = i.charAt(s);
    if (/\s/.test(o)) return i.substr(s + 1);
  }
  return r === 0 ? i : "";
}
we(), rr(), Cc(), wd(), Lp(), wve(), Ih();
var Nne = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._editor = e, this._snippetService = t, this._clipboardService = n, this._languageFeaturesService = i, this._selectionListener = this._register(new on()), this._activeSnippets = [], this._completionProvider = this._register(new on()), this._hasSnippets = Nne.ContextKey.bindTo(r), this._configListener = this._editor.onDidChangeConfiguration(s => {
      s.hasChanged(128) && this._update();
    }), this._update();
  }
  static get(e) {
    return e.getContribution(Nne.ID);
  }
  dispose() {
    this._configListener.dispose(), super.dispose();
  }
  _update() {
    const e = this._editor.getOption(128) === "onlySnippets";
    this._enabled !== e && (this._enabled = e, this._enabled ? (this._selectionListener.value = this._editor.onDidChangeCursorSelection(t => this._updateSnippets()), this._editor.getModel() && this._updateSnippets()) : this._selectionListener.clear());
  }
  _updateSnippets() {
    if (this._activeSnippets = [], this._completionProvider.clear(), !this._editor.hasModel()) return;
    const e = this._editor.getSelection(),
      t = this._editor.getModel();
    t.tokenization.tokenizeIfCheap(e.positionLineNumber);
    const n = t.getLanguageIdAtPosition(e.positionLineNumber, e.positionColumn),
      i = this._snippetService.getSnippetsSync(n);
    if (!i) {
      this._hasSnippets.set(!1);
      return;
    }
    if (_t.isEmpty(e)) {
      const s = fAy(t, e.getPosition());
      if (s) for (const o of i) s.endsWith(o.prefix) && this._activeSnippets.push(o);
    } else if (!_t.spansMultipleLines(e) && t.getValueLengthInRange(e) <= 100) {
      const s = t.getValueInRange(e);
      if (s) for (const o of i) s === o.prefix && this._activeSnippets.push(o);
    }
    const r = this._activeSnippets.length;
    if (r === 0) this._hasSnippets.set(!1);else if (r === 1) this._hasSnippets.set(!0);else {
      this._hasSnippets.set(!0);
      const s = {
        _debugDisplayName: "tabCompletion",
        dispose: () => {
          o.dispose();
        },
        provideCompletionItems: (a, c) => a !== t || !e.containsPosition(c) ? void 0 : {
          suggestions: this._activeSnippets.map(u => {
            const h = _t.fromPositions(c.delta(0, -u.prefix.length), c);
            return new BGn(u, h);
          })
        }
      };
      this._completionProvider.value = s;
      const o = this._languageFeaturesService.completionProvider.register({
        language: t.getLanguageId(),
        pattern: t.uri.fsPath,
        scheme: t.uri.scheme
      }, s);
    }
  }
  async performSnippetCompletions() {
    if (this._editor.hasModel()) if (this._activeSnippets.length === 1) {
      const [e] = this._activeSnippets;
      let t;
      if (e.needsClipboard) {
        const n = new ikn(this._editor, 5);
        if (t = await this._clipboardService.readText(), !n.validate(this._editor)) return;
      }
      Ew.get(this._editor)?.insert(e.codeSnippet, {
        overwriteBefore: e.prefix.length,
        overwriteAfter: 0,
        clipboardText: t
      });
    } else this._activeSnippets.length > 1 && this._completionProvider.value && mDp(this._editor, this._completionProvider.value);
  }
};
Nne.ID = "editor.tabCompletionController", Nne.ContextKey = new Mt("hasSnippetCompletions", void 0), Nne = re([C(1, xIe), C(2, Fu), C(3, sl), C(4, Tn)], Nne), vp(Nne.ID, Nne, 0);
var vAy = h2.bindToContribution(Nne.get);
Hc(new vAy({
  id: "insertSnippet",
  precondition: Nne.ContextKey,
  handler: e => e.performSnippetCompletions(),
  kbOpts: {
    weight: 100,
    kbExpr: he.and(mn.editorTextFocus, mn.tabDoesNotMoveFocus, Ew.InSnippetMode.toNegated()),
    primary: ve.Tab
  }
})), us(), tr(), Hp(), VT(), Ih(), mA(), lse(), IXe(), I();
var bWe = "editor.contrib.selectionClipboard";
ni(), nLe(), EXt();
var oyr = new Mt("commentEditorFocused", !1),
  UGn = 90,
  _Ay = 450,
  yWe = class extends Ow {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      const g = {
        contributions: [{
          id: zpe.ID,
          ctor: zpe,
          instantiation: 2
        }, {
          id: xH.ID,
          ctor: xH,
          instantiation: 2
        }, {
          id: pP.ID,
          ctor: pP,
          instantiation: 0
        }, {
          id: Ew.ID,
          ctor: Ew,
          instantiation: 4
        }, {
          id: Nne.ID,
          ctor: Nne,
          instantiation: 0
        }, {
          id: Xae.ID,
          ctor: Xae,
          instantiation: 4
        }, ...YC.getSomeEditorContributions([CL.ID, AH.ID, XHe.ID, y2.ID, FI.ID, Tae.ID, bWe, F1.ID, J8.ID, ofr.ID])],
        contextMenuId: Le.SimpleEditorContext
      };
      super(e, t, g, r, s, o, n, a, c, l, u, h, p), this._commentEditorFocused = oyr.bindTo(n), this._commentEditorEmpty = zI.commentIsEmpty.bindTo(n), this._commentEditorEmpty.set(!this.getModel()?.getValueLength()), this._parentThread = i, this._register(this.onDidFocusEditorWidget(f => this._commentEditorFocused.set(!0))), this._register(this.onDidChangeModelContent(f => this._commentEditorEmpty.set(!this.getModel()?.getValueLength()))), this._register(this.onDidBlurEditorWidget(f => this._commentEditorFocused.reset()));
    }
    getParentThread() {
      return this._parentThread;
    }
    _getActions() {
      return YC.getEditorActions();
    }
    updateOptions(e) {
      const t = {
        ...e,
        lineNumbers: "off"
      };
      super.updateOptions(t);
    }
    static getEditorOptions(e) {
      return {
        wordWrap: "on",
        glyphMargin: !1,
        lineNumbers: "off",
        folding: !1,
        selectOnLineNumbers: !1,
        scrollbar: {
          vertical: "visible",
          verticalScrollbarSize: 14,
          horizontal: "auto",
          useShadows: !0,
          verticalHasArrows: !1,
          horizontalHasArrows: !1,
          alwaysConsumeMouseWheel: !1
        },
        overviewRulerLanes: 2,
        lineDecorationsWidth: 0,
        scrollBeyondLastLine: !1,
        renderLineHighlight: "none",
        fixedOverflowWidgets: !0,
        acceptSuggestionOnEnter: "smart",
        minimap: {
          enabled: !1
        },
        dropIntoEditor: {
          enabled: !0
        },
        autoClosingBrackets: e.getValue("editor.autoClosingBrackets"),
        quickSuggestions: !1,
        accessibilitySupport: e.getValue("editor.accessibilitySupport"),
        fontFamily: e.getValue("editor.fontFamily"),
        fontSize: e.getValue("editor.fontSize")
      };
    }
  };
yWe = re([C(4, wt), C(5, ic), C(6, Wn), C(7, Gr), C(8, pi), C(9, Cm), C(10, bC), C(11, sl), C(12, EY)], yWe);
function tGp(e, t, n) {
  const i = t.getLayoutInfo(),
    r = t.getOption(68),
    s = t._getViewModel()?.getLineCount() * r;
  if (s > i.height || s < i.height && n > UGn) {
    const o = Math.ceil((s - i.height) / r),
      a = i.height + r * o;
    return H_(a, UGn, H_(e.getLayoutInfo().height - 90, UGn, _Ay));
  }
  return n;
}
yu(), ka(), ya();
var bAy = 0,
  Kta = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
      super(), this.owner = e, this._parentEditor = n, this._commentThread = i, this._scopedInstatiationService = r, this._contextKeyService = s, this._commentMenus = o, this._commentOptions = a, this._pendingComment = c, this._parentThread = l, this._actionRunDelegate = h, this.commentService = p, this.keybindingService = f, this.contextMenuService = v, this.hoverService = b, this.textModelService = y, this._commentThreadDisposables = this._register(new We()), this._editorHeight = UGn, this._container = Ze(t, ze(".comment-form-container")), this._form = Ze(this._container, ze(".comment-form")), this.commentEditor = this._register(this._scopedInstatiationService.createInstance(yWe, this._form, yWe.getEditorOptions(g), s, this._parentThread)), this.commentEditorIsEmpty = zI.commentIsEmpty.bindTo(this._contextKeyService), this.commentEditorIsEmpty.set(!this._pendingComment), this.initialize(u);
    }
    async initialize(e) {
      this.avatar = Ze(this._form, ze(".avatar-container")), this.updateAuthorInfo();
      const t = this._commentThread.comments && this._commentThread.comments.length > 0,
        n = zn() + "-" + (t ? this._commentThread.threadId : ++bAy),
        i = JSON.stringify({
          extensionId: this._commentThread.extensionId,
          commentThreadId: this._commentThread.threadId
        });
      let r = Ae.from({
        scheme: ft.commentsInput,
        path: `/${this._commentThread.extensionId}/commentinput-${n}.md?${i}`
      });
      const s = this.commentService.getCommentController(this.owner);
      s && (r = r.with({
        authority: s.id
      }));
      const o = await this.textModelService.createModelReference(r);
      o.object.textEditorModel.setValue(this._pendingComment?.body || ""), this._register(o), this.commentEditor.setModel(o.object.textEditorModel), this._pendingComment && this.commentEditor.setPosition(this._pendingComment.cursor), this.calculateEditorHeight(), this._register(o.object.textEditorModel.onDidChangeContent(() => {
        this.setCommentEditorDecorations(), this.commentEditorIsEmpty?.set(!this.commentEditor.getValue()), this.calculateEditorHeight() && (this.commentEditor.layout({
          height: this._editorHeight,
          width: this.commentEditor.getLayoutInfo().width
        }), this.commentEditor.render(!0));
      })), this.createTextModelListener(this.commentEditor, this._form), this.setCommentEditorDecorations(), this._pendingComment ? this.expandReplyArea() : t ? this.createReplyButton(this.commentEditor, this._form) : e && this._commentThread.comments && this._commentThread.comments.length === 0 && this.expandReplyArea(), this._error = Ze(this._container, ze(".validation-error.hidden"));
      const a = Ze(this._container, ze(".form-actions"));
      this._formActions = Ze(a, ze(".other-actions")), this.createCommentWidgetFormActions(this._formActions, o.object.textEditorModel), this._editorActions = Ze(a, ze(".editor-actions")), this.createCommentWidgetEditorActions(this._editorActions, o.object.textEditorModel);
    }
    calculateEditorHeight() {
      const e = tGp(this._parentEditor, this.commentEditor, this._editorHeight);
      return e !== this._editorHeight ? (this._editorHeight = e, !0) : !1;
    }
    updateCommentThread(e) {
      const t = this.commentEditor.hasTextFocus(),
        n = !this._commentThread.comments?.length && !e.comments?.length;
      this._reviewThreadReplyButton || this.createReplyButton(this.commentEditor, this._form), this._commentThread.comments && this._commentThread.comments.length === 0 && !n && this.expandReplyArea(), t && this.commentEditor.focus();
    }
    getPendingComment() {
      const e = this.commentEditor.getModel();
      if (e && e.getValueLength() > 0) return {
        body: e.getValue(),
        cursor: this.commentEditor.getPosition() ?? new Yn(1, 1)
      };
    }
    setPendingComment(e) {
      this._pendingComment = e, this.expandReplyArea(), this.commentEditor.setValue(e.body), this.commentEditor.setPosition(e.cursor);
    }
    layout(e) {
      this.commentEditor.layout({
        height: this._editorHeight,
        width: e - 54
      });
    }
    focusIfNeeded() {
      !this._commentThread.comments || !this._commentThread.comments.length ? this.commentEditor.focus() : (this.commentEditor.getModel()?.getValueLength() ?? 0) > 0 && this.expandReplyArea();
    }
    focusCommentEditor() {
      this.commentEditor.focus();
    }
    expandReplyAreaAndFocusCommentEditor() {
      this.expandReplyArea(), this.commentEditor.focus();
    }
    isCommentEditorFocused() {
      return this.commentEditor.hasWidgetFocus();
    }
    updateAuthorInfo() {
      if (this.avatar.textContent = "", typeof this._commentThread.canReply != "boolean" && this._commentThread.canReply.iconPath) {
        this.avatar.style.display = "block";
        const e = Ze(this.avatar, ze("img.avatar"));
        e.src = $d.uriToBrowserUri(Ae.revive(this._commentThread.canReply.iconPath)).toString(!0);
      } else this.avatar.style.display = "none";
    }
    updateCanReply() {
      this.updateAuthorInfo(), this._commentThread.canReply ? this._container.style.display = "block" : this._container.style.display = "none";
    }
    async submitComment() {
      await this._commentFormActions?.triggerDefaultAction(), this._pendingComment = void 0;
    }
    setCommentEditorDecorations() {
      const t = this._commentThread.comments && this._commentThread.comments.length > 0 ? this._commentOptions?.placeHolder || k(5106, null) : this._commentOptions?.placeHolder || k(5107, null);
      this.commentEditor.updateOptions({
        placeholder: t
      });
    }
    createTextModelListener(e, t) {
      this._commentThreadDisposables.add(e.onDidFocusEditorWidget(() => {
        this._commentThread.input = {
          uri: e.getModel().uri,
          value: e.getValue()
        }, this.commentService.setActiveEditingCommentThread(this._commentThread), this.commentService.setActiveCommentAndThread(this.owner, {
          thread: this._commentThread
        });
      })), this._commentThreadDisposables.add(e.getModel().onDidChangeContent(() => {
        const n = e.getValue();
        if (this._commentThread.input && this._commentThread.input.uri === e.getModel().uri && this._commentThread.input.value !== n) {
          const i = this._commentThread.input;
          i.value = n, this._commentThread.input = i;
        }
        this.commentService.setActiveEditingCommentThread(this._commentThread);
      })), this._commentThreadDisposables.add(this._commentThread.onDidChangeInput(n => {
        const i = this._commentThread,
          r = e.getModel();
        i.input && r && i.input.uri !== r.uri || n && e.getValue() !== n.value && (e.setValue(n.value), n.value === "" && (this._pendingComment = {
          body: "",
          cursor: new Yn(1, 1)
        }, t.classList.remove("expand"), e.getDomNode().style.outline = "", this._error.textContent = "", this._error.classList.add("hidden")));
      }));
    }
    createCommentWidgetFormActions(e, t) {
      const n = this._commentMenus.getCommentThreadActions(this._contextKeyService);
      this._register(n), this._register(n.onDidChange(() => {
        this._commentFormActions.setActions(n);
      })), this._commentFormActions = new FGn(this.keybindingService, this._contextKeyService, this.contextMenuService, e, async i => {
        await this._actionRunDelegate?.(), await i.run({
          thread: this._commentThread,
          text: this.commentEditor.getValue(),
          $mid: G0.CommentThreadReply
        }), this.hideReplyArea();
      }), this._register(this._commentFormActions), this._commentFormActions.setActions(n);
    }
    createCommentWidgetEditorActions(e, t) {
      const n = this._commentMenus.getCommentEditorActions(this._contextKeyService);
      this._register(n), this._register(n.onDidChange(() => {
        this._commentEditorActions.setActions(n, !0);
      })), this._commentEditorActions = new FGn(this.keybindingService, this._contextKeyService, this.contextMenuService, e, async i => {
        this._actionRunDelegate?.(), i.run({
          thread: this._commentThread,
          text: this.commentEditor.getValue(),
          $mid: G0.CommentThreadReply
        }), this.focusCommentEditor();
      }), this._register(this._commentEditorActions), this._commentEditorActions.setActions(n, !0);
    }
    get isReplyExpanded() {
      return this._container.classList.contains("expand");
    }
    expandReplyArea() {
      this.isReplyExpanded || (this._container.classList.add("expand"), this.commentEditor.focus(), this.commentEditor.layout());
    }
    clearAndExpandReplyArea() {
      this.isReplyExpanded || (this.commentEditor.setValue(""), this.expandReplyArea());
    }
    hideReplyArea() {
      const e = this.commentEditor.getDomNode();
      e && (e.style.outline = ""), this.commentEditor.setValue(""), this._pendingComment = {
        body: "",
        cursor: new Yn(1, 1)
      }, this._container.classList.remove("expand"), this._error.textContent = "", this._error.classList.add("hidden");
    }
    createReplyButton(e, t) {
      this._reviewThreadReplyButton = Ze(t, ze(`button.review-thread-reply-button.${s0e}`)), this._register(this.hoverService.setupManagedHover(dh("mouse"), this._reviewThreadReplyButton, this._commentOptions?.prompt || k(5108, null))), this._reviewThreadReplyButton.textContent = this._commentOptions?.prompt || k(5109, null), this._register(Yt(this._reviewThreadReplyButton, "click", n => this.clearAndExpandReplyArea())), this._register(Yt(this._reviewThreadReplyButton, "focus", n => this.clearAndExpandReplyArea())), this._register(e.onDidBlurEditorWidget(() => {
        e.getModel().getValueLength() === 0 && t.classList.contains("expand") && t.classList.remove("expand");
      }));
    }
  };
Kta = re([C(12, yQ), C(13, qt), C(14, Yr), C(15, Jo), C(16, _a), C(17, wc)], Kta), I(), Jt(), ut(), we(), Vp(), Ct(), jg(), Hr(), I(), ut(), Jt(), Vp(), tg(), zo(), we(), Qt(), nt(), Ct(), tr(), jMe(), ka(), I(), sMe(), Jt(), we(), qn(), B0i();
var HJt = (e => (e[e.ABSOLUTE = 1] = "ABSOLUTE", e[e.FIXED = 2] = "FIXED", e[e.FIXED_SHADOW = 3] = "FIXED_SHADOW", e))(HJt || {});
function nGp(e) {
  const t = e;
  return !!t && typeof t.x == "number" && typeof t.y == "number";
}
var i7 = (e => (e[e.LEFT = 0] = "LEFT", e[e.RIGHT = 1] = "RIGHT", e))(i7 || {}),
  Yta = (e => (e[e.BELOW = 0] = "BELOW", e[e.ABOVE = 1] = "ABOVE", e))(Yta || {}),
  Xta = (e => (e[e.VERTICAL = 0] = "VERTICAL", e[e.HORIZONTAL = 1] = "HORIZONTAL", e))(Xta || {});
function WJt(e, t, n) {
  const i = n.mode === 1 ? n.offset : n.offset + n.size,
    r = n.mode === 1 ? n.offset + n.size : n.offset;
  return n.position === 0 ? t <= e - i ? i : t <= r ? r - t : Math.max(e - t, 0) : t <= r ? r - t : t <= e - i ? i : 0;
}