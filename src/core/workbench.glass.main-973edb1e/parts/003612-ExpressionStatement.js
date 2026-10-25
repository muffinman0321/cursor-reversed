gZs.ID = "workbench.contrib.aiFixCodeActions", gZs = Ae([F(0, _n), F(1, Dd), F(2, ep)], gZs), LMi(), E(), Lt(), ur(), Cy(), ss(), xze(), Oa(), gD();
var vTI = class extends ln {
  constructor() {
    super({
      id: "editor.action.toggleScreenReaderAccessibilityMode",
      title: xt(4941, "Toggle Screen Reader Accessibility Mode"),
      metadata: {
        description: xt(4942, "Toggles an optimized mode for usage with screen readers, braille devices, and other assistive technologies.")
      },
      f1: !0,
      keybinding: [{
        primary: dt.CtrlCmd | Xe.KeyE,
        weight: 210,
        when: R4e
      }, {
        primary: dt.Alt | Xe.F1 | dt.Shift,
        linux: {
          primary: dt.Alt | Xe.F4 | dt.Shift
        },
        weight: 210
      }]
    });
  }
  async run(t) {
    const e = t.get(Q1),
      n = t.get(fi),
      i = e.isScreenReaderOptimized();
    n.updateValue("editor.accessibilitySupport", i ? "off" : "on", 2), R8(i ? R5.screenReaderModeDisabled : R5.screenReaderModeEnabled);
  }
};
Ht(vTI), E(), Ve(), Qc(), Fd(), mT(), Lt(), kt(), Gs(), To(), r5(), E(), lf(), _Re(), Lt(), Vi(), nu(), E(), Ve(), lf(), ds(), Vi(), kt(), nu(), E(), Vi(), kt(), E(), Fd(), lf(), boe(), Vi(), kt(), ds(), LMi(), E(), Lt(), fo(), Ve(), Vi(), DRn(), vs(), Fd(), hf(), Oa(), nu(), $j(), wy(), qc(), Js(), ss(), Eo(), FT(), gu(), na(), Ri();
var v6b = new pn("editorDictation.inProgress", !1),
  _6b = xt(4945, "Voice"),
  _TI = class extends fP {
    constructor() {
      super({
        id: "workbench.action.editorDictation.start",
        title: xt(4946, "Start Dictation in Editor"),
        category: _6b,
        precondition: ft.and(LCf, OCf.toNegated(), ui.readOnly.toNegated()),
        f1: !0,
        keybinding: {
          primary: dt.CtrlCmd | dt.Alt | Xe.KeyV,
          weight: 200,
          secondary: La ? [dt.Alt | Xe.Backquote] : void 0
        }
      });
    }
    runEditorCommand(t, e) {
      const i = t.get(Nl).enableKeybindingHoldMode(this.desc.id);
      if (i) {
        let r = !1;
        const s = setTimeout(() => {
          r = !0;
        }, 500);
        i.finally(() => {
          clearTimeout(s), r && bIe.get(e)?.stop();
        });
      }
      bIe.get(e)?.start();
    }
  },
  b6b = class Xfy extends fP {
    constructor() {
      super({
        id: Xfy.ID,
        title: xt(4947, "Stop Dictation in Editor"),
        category: _6b,
        precondition: v6b,
        f1: !0,
        keybinding: {
          primary: Xe.Escape,
          weight: 300
        }
      });
    }
    runEditorCommand(e, n) {
      bIe.get(n)?.stop();
    }
  };
b6b.ID = "workbench.action.editorDictation.stop";
var wJc = b6b,
  bTI = class extends at {
    constructor(t, e) {
      super(), this.editor = t, this.suppressMouseDown = !0, this.allowEditorOverflow = !0, this.domNode = document.createElement("div");
      const n = this._register(new cR(this.domNode)),
        i = e.lookupKeybinding(wJc.ID)?.getLabel();
      n.push(Cf({
        id: wJc.ID,
        label: i ? D(4943, null, i) : D(4944, null),
        class: ni.asClassName(yt.micFilled),
        run: () => bIe.get(t)?.stop()
      }), {
        icon: !0,
        label: !1,
        keybinding: i
      }), this.domNode.classList.add("editor-dictation-widget"), this.domNode.appendChild(n.domNode);
    }
    getId() {
      return "editorDictation";
    }
    getDomNode() {
      return this.domNode;
    }
    getPosition() {
      if (!this.editor.hasModel()) return null;
      const t = this.editor.getSelection();
      return {
        position: t.getPosition(),
        preference: [t.getPosition().equals(t.getStartPosition()) ? 1 : 2, 0]
      };
    }
    beforeRender() {
      const t = this.editor.getOption(68),
        e = this.editor.getLayoutInfo().contentWidth * .7;
      return this.domNode.style.setProperty("--vscode-editor-dictation-widget-height", `${t}px`), this.domNode.style.setProperty("--vscode-editor-dictation-widget-width", `${e}px`), null;
    }
    show() {
      this.editor.addContentWidget(this);
    }
    layout() {
      this.editor.layoutContentWidget(this);
    }
    active() {
      this.domNode.classList.add("recording");
    }
    hide() {
      this.domNode.classList.remove("recording"), this.editor.removeContentWidget(this);
    }
  },
  bIe = class extends at {
    constructor(t, e, n, i) {
      super(), this.editor = t, this.speechService = e, this.sessionDisposables = this._register(new ei()), this.widget = this._register(new bTI(this.editor, i)), this.editorDictationInProgress = v6b.bindTo(n);
    }
    static get(t) {
      return t.getContribution(bIe.ID);
    }
    async start() {
      const t = new Pt();
      this.sessionDisposables.value = t, this.widget.show(), t.add(On(() => this.widget.hide())), this.editorDictationInProgress.set(!0), t.add(On(() => this.editorDictationInProgress.reset()));
      const e = this.editor.createDecorationsCollection();
      t.add(On(() => e.clear())), t.add(this.editor.onDidChangeCursorPosition(() => this.widget.layout()));
      let n,
        i = 0;
      const r = (a, l) => {
          n || (n = Pd(this.editor.getPosition()));
          const c = new rr(n.lineNumber, n.column + a.length);
          this.editor.executeEdits(bIe.ID, [Ak.replace(zt.fromPositions(n, n.with(void 0, n.column + i)), a)], [_u.fromPositions(c)]), l ? e.set([{
            range: zt.fromPositions(n, n.with(void 0, n.column + a.length)),
            options: {
              description: "editor-dictation-preview",
              inlineClassName: "ghost-text-decoration-preview"
            }
          }]) : e.clear(), i = a.length, l || (n = void 0, i = 0), this.editor.revealPositionInCenterIfOutsideViewport(c);
        },
        s = new Al();
      t.add(On(() => s.dispose(!0)));
      const o = await this.speechService.createSpeechToTextSession(s.token, "editor");
      t.add(o.onDidChange(a => {
        if (!s.token.isCancellationRequested) switch (a.status) {
          case MRn.Started:
            this.widget.active();
            break;
          case MRn.Stopped:
            t.dispose();
            break;
          case MRn.Recognizing:
            {
              if (!a.text) return;
              r(a.text, !0);
              break;
            }
          case MRn.Recognized:
            {
              if (!a.text) return;
              r(`${a.text} `, !1);
              break;
            }
        }
      }));
    }
    stop() {
      this.sessionDisposables.clear();
    }
  };
bIe.ID = "editorDictation", bIe = Ae([F(1, PRn), F(2, Dr), F(3, Nl)], bIe), nv(bIe.ID, bIe, 4), Ht(_TI), Ht(wJc), IXr(), cqt(), tCe(), E(), Oa(), Vi(), E(), kt();
var F8e = Qn("snippetService");
E(), Ve(), Rr(), Da(), Vp(), vot(), Lt(), hb(), fs(), jp(), Xi(), wr(), E(), PM(), Lt(), Gl(), P6e(), iJp(), Rr(), Eo(), PT(), qn();
var yTI = class {
    constructor(t) {
      this.isBogous = !1, this.isTrivial = !1, this.usesClipboardVariable = !1, this.usesSelectionVariable = !1, this.codeSnippet = t;
      const e = new T0e().parse(t, !1),
        n = new Map();
      let i = 0;
      for (const s of e.placeholders) i = Math.max(i, s.index);
      if (e.placeholders.length === 0) this.isTrivial = !0;else if (i === 0) {
        const s = e.children.at(-1);
        this.isTrivial = s instanceof Vve && s.isFinalTabstop;
      }
      const r = [...e.children];
      for (; r.length > 0;) {
        const s = r.shift();
        if (s instanceof Qci) {
          if (s.children.length === 0 && !nJp[s.name]) {
            const o = n.has(s.name) ? n.get(s.name) : ++i;
            n.set(s.name, o);
            const a = new Vve(o).appendChild(new nne(s.name));
            e.replace(s, [a]), this.isBogous = !0;
          }
          switch (s.name) {
            case "CLIPBOARD":
              this.usesClipboardVariable = !0;
              break;
            case "SELECTION":
            case "TM_SELECTED_TEXT":
              this.usesSelectionVariable = !0;
              break;
          }
        } else r.push(...s.children);
      }
      this.isBogous && (this.codeSnippet = e.toTextmateString());
    }
  },
  CJc = class {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      this.isFileTemplate = t, this.scopes = e, this.name = n, this.prefix = i, this.description = r, this.body = s, this.source = o, this.snippetSource = a, this.snippetIdentifier = l, this.extensionId = c, this.prefixLow = i.toLowerCase(), this._bodyInsights = new Fyt(al(), () => new yTI(this.body));
    }
    get codeSnippet() {
      return this._bodyInsights.value.codeSnippet;
    }
    get isBogous() {
      return this._bodyInsights.value.isBogous;
    }
    get isTrivial() {
      return this._bodyInsights.value.isTrivial;
    }
    get needsClipboard() {
      return this._bodyInsights.value.usesClipboardVariable;
    }
    get usesSelection() {
      return this._bodyInsights.value.usesSelectionVariable;
    }
  };
function STI(t) {
  return Sg(t) && !!t.body;
}
var TJc = class {
  constructor(t, e, n, i, r, s) {
    this.source = t, this.location = e, this.defaultScopes = n, this._extension = i, this._fileService = r, this._extensionResourceLoaderService = s, this.data = [], this.isGlobalSnippets = ZL(e.path) === ".code-snippets", this.isUserSnippets = !this._extension;
  }
  select(t, e) {
    this.isGlobalSnippets || !this.isUserSnippets ? this._scopeSelect(t, e) : this._filepathSelect(t, e);
  }
  _filepathSelect(t, e) {
    t + ".json" === Yu(this.location.path) && e.push(...this.data);
  }
  _scopeSelect(t, e) {
    for (const i of this.data) {
      const r = i.scopes.length;
      if (r === 0) e.push(i);else for (let s = 0; s < r; s++) if (i.scopes[s] === t) {
        e.push(i);
        break;
      }
    }
    const n = t.lastIndexOf(".");
    n >= 0 && this._scopeSelect(t.substring(0, n), e);
  }
  async _load() {
    return this._extension ? this._extensionResourceLoaderService.readExtensionResource(this.location) : (await this._fileService.readFile(this.location)).value.toString();
  }
  load() {
    return this._loadPromise || (this._loadPromise = Promise.resolve(this._load()).then(t => {
      const e = VT(t);
      if (o4e(e) === "object") for (const [n, i] of Object.entries(e)) if (STI(i)) this._parseSnippet(n, i, this.data);else for (const [r, s] of Object.entries(i)) this._parseSnippet(r, s, this.data);
      return this;
    })), this._loadPromise;
  }
  reset() {
    this._loadPromise = void 0, this.data.length = 0;
  }
  _parseSnippet(t, e, n) {
    let {
      isFileTemplate: i,
      prefix: r,
      body: s,
      description: o
    } = e;
    if (r || (r = ""), Array.isArray(s) && (s = s.join(`
`)), typeof s != "string") return;
    Array.isArray(o) && (o = o.join(`
`));
    let a;
    this.defaultScopes ? a = this.defaultScopes : typeof e.scope == "string" ? a = e.scope.split(",").map(c => c.trim()).filter(Boolean) : a = [];
    let l;
    this._extension ? l = this._extension.displayName || this._extension.name : this.source === 2 ? l = D(9713, null) : this.isGlobalSnippets ? l = D(9714, null) : l = D(9715, null);
    for (const c of ip.wrap(r)) n.push(new CJc(!!i, a, t, c, o, s, l, this.source, this._extension ? `${hD(this._extension.extensionLocation, this.location)}/${t}` : `${Yu(this.location.path)}/${t}`, this._extension?.identifier));
  }
};
d5(), E(), Rk(), Da(), qc(), Js(), Vp(), P6e(), Lt(), hF(), GN(), vD(), ds();
var y6b = "_snippet.markAsUsed",
  kTI = 200;
us.registerCommand(y6b, (t, ...e) => {
  const n = t.get(F8e),
    [i] = e;
  i instanceof CJc && n.updateUsageTimestamp(i);
});
var XXi = class {
    constructor(t, e) {
      this.snippet = t, this.label = {
        label: t.prefix,
        description: t.name
      }, this.detail = D(9693, null, t.description || t.name, t.source), this.insertText = t.codeSnippet, this.extensionId = t.extensionId, this.range = e, this.sortText = `${t.snippetSource === 3 ? "z" : "a"}-${t.prefix}`, this.kind = 27, this.insertTextRules = 4, this.command = {
        id: y6b,
        title: "",
        arguments: [t]
      };
    }
    resolve() {
      return this.documentation = new zg().appendCodeblock("", T0e.asInsertText(this.snippet.codeSnippet)), this;
    }
    static compareByLabel(t, e) {
      return cZ(t.label.label, e.label.label);
    }
  },
  EJc = class {
    constructor(t, e, n) {
      this._languageService = t, this._snippets = e, this._languageConfigurationService = n, this._debugDisplayName = "snippetCompletions";
    }
    async provideCompletionItems(t, e, n) {
      const i = new eT(),
        r = e.lineNumber,
        s = t.getWordAtPosition(e) ?? {
          startColumn: e.column,
          endColumn: e.column,
          word: ""
        },
        o = t.getLineContent(e.lineNumber).toLowerCase(),
        a = o.substring(0, s.startColumn + s.word.length - 1),
        l = this._computeSnippetPositions(t, r, s, a),
        c = e.column - 1,
        u = n.triggerCharacter?.toLowerCase() ?? "",
        d = this._getLanguageIdAtPosition(t, e),
        h = this._languageConfigurationService.getLanguageConfiguration(d),
        p = new Set(await this._snippets.getSnippets(d)),
        f = [];
      for (const g of p) {
        if (n.triggerKind === 1 && !g.prefixLow.startsWith(u)) continue;
        let _;
        for (const A of l) if (!(A.prefixLow.match(/^\s/) && !g.prefixLow.match(/^\s/)) && alh(A.prefixLow, 0, A.prefixLow.length, g.prefixLow, 0, g.prefixLow.length)) {
          _ = A;
          break;
        }
        if (!_) continue;
        const b = _.startColumn - 1,
          y = g.prefixLow.length - (c - b),
          S = ryr(o, g.prefixLow, c, c + y, c - b),
          k = e.with(void 0, b + 1);
        let w = S === 0 ? e.column + y : e.column;
        c < o.length && h.getAutoClosingPairs().autoClosingPairsCloseSingleChar.get(o[c])?.some(M => M.open === o[k.column - 1] && g.prefix.startsWith(M.open) && g.prefix[g.prefix.length - 1] === M.close) && w++;
        const T = zt.fromPositions({
            lineNumber: r,
            column: _.startColumn
          }, {
            lineNumber: r,
            column: w
          }),
          I = T.setEndPosition(r, e.column);
        f.push(new XXi(g, {
          replace: T,
          insert: I
        })), p.delete(g);
      }
      if (!u && (/\s/.test(o[e.column - 2]) || !o)) for (const g of p) {
        const _ = zt.fromPositions(e),
          b = o.indexOf(g.prefixLow, c) === c ? _.setEndPosition(e.lineNumber, e.column + g.prefixLow.length) : _;
        f.push(new XXi(g, {
          replace: b,
          insert: _
        }));
      }
      return this._disambiguateSnippets(f), {
        suggestions: f,
        duration: i.elapsed()
      };
    }
    _disambiguateSnippets(t) {
      t.sort(XXi.compareByLabel);
      for (let e = 0; e < t.length; e++) {
        const n = t[e];
        let i = e + 1;
        for (; i < t.length && n.label === t[i].label; i++) t[i].label.label = D(9694, null, t[i].label.label, t[i].snippet.name);
        i > e + 1 && (t[e].label.label = D(9695, null, t[e].label.label, t[e].snippet.name), e = i);
      }
    }
    resolveCompletionItem(t) {
      return t instanceof XXi ? t.resolve() : t;
    }
    _computeSnippetPositions(t, e, n, i) {
      const r = [];
      for (let s = Math.max(1, n.startColumn - kTI); s < n.startColumn; s++) {
        const o = t.getWordAtPosition(new rr(e, s));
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
    _getLanguageIdAtPosition(t, e) {
      t.tokenization.tokenizeIfCheap(e.lineNumber);
      let n = t.getLanguageIdAtPosition(e.lineNumber, e.column);
      return this._languageService.getLanguageName(n) || (n = t.getLanguageId()), n;
    }
  };
EJc = Ae([F(0, Dh), F(1, F8e), F(2, yA)], EJc), zxt(), hu(), er(), Eo(), kt(), y_(), vD(), Rw(), ho();
var vZs;
(t => {
  function e(n, i, r) {
    if (lz(i.path)) return n.collector.error(D(9716, null, n.description.name, String(i.path))), null;
    if (lz(i.language) && !i.path.endsWith(".code-snippets")) return n.collector.error(D(9717, null, n.description.name, String(i.path))), null;
    if (!lz(i.language) && !r.isRegisteredLanguageId(i.language)) return n.collector.error(D(9718, null, n.description.name, String(i.language))), null;
    const s = n.description.extensionLocation,
      o = js(s, i.path);
    return t2(o, s) ? {
      language: i.language,
      location: o
    } : (n.collector.error(D(9719, null, n.description.name, o.path, s.path)), null);
  }
  t.toValidSnippet = e, t.snippetsContribution = {
    description: D(9720, null),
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
          description: D(9721, null),
          type: "string"
        },
        path: {
          description: D(9722, null),
          type: "string"
        }
      }
    }
  }, t.point = vI.registerExtensionPoint({
    extensionPoint: "snippets",
    deps: [GUn],
    jsonSchema: t.snippetsContribution
  });
})(vZs || (vZs = {}));
function wTI(t, e, n) {
  return bS(t.watch(e), t.onDidFilesChange(i => {
    i.affects(e) && n();
  }));
}
var R$n = class {
  constructor(t) {
    this._storageService = t;
    const e = t.get(R$n._key, 0, "");
    let n;
    try {
      n = JSON.parse(e);
    } catch {}
    this._ignored = o$e(n) ? new Set(n) : new Set();
  }
  isIgnored(t) {
    return this._ignored.has(t);
  }
  updateIgnored(t, e) {
    let n = !1;
    this._ignored.has(t) && !e ? (this._ignored.delete(t), n = !0) : !this._ignored.has(t) && e && (this._ignored.add(t), n = !0), n && this._storageService.store(R$n._key, JSON.stringify(Array.from(this._ignored)), 0, 0);
  }
};
R$n._key = "snippets.ignoredSnippets", R$n = Ae([F(0, yi)], R$n);
var P$n = class {
  constructor(t) {
    this._storageService = t;
    const e = t.get(P$n._key, 0, "");
    let n;
    try {
      n = JSON.parse(e);
    } catch {
      n = [];
    }
    this._usages = Array.isArray(n) ? new Map(n) : new Map();
  }
  getUsageTimestamp(t) {
    return this._usages.get(t);
  }
  updateUsageTimestamp(t) {
    this._usages.delete(t), this._usages.set(t, Date.now());
    const e = [...this._usages].slice(-100);
    this._storageService.store(P$n._key, JSON.stringify(e), 0, 0);
  }
};
P$n._key = "snippets.usageTimestamps", P$n = Ae([F(0, yi)], P$n);
var IJc = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    this._environmentService = t, this._userDataProfileService = e, this._contextService = n, this._languageService = i, this._logService = r, this._fileService = s, this._textfileService = o, this._extensionResourceLoaderService = a, this._disposables = new Pt(), this._pendingWork = new Set(), this._files = new od(), this._trackPendingWork(Promise.resolve(l.when(3).then(() => {
      this._disposables.isDisposed || this._contextService.isDisposed || (this._initExtensionSnippets(), this._initUserSnippets(), this._initWorkspaceSnippets());
    })));
    const d = this._disposables.add(Jgk(new EJc(this._languageService, this, u)));
    this._disposables.add(l.onDidShutdown(() => d.dispose())), this._enablement = c.createInstance(R$n), this._usageTimestamps = c.createInstance(P$n);
  }
  dispose() {
    this._disposables.dispose();
  }
  isEnabled(t) {
    return !this._enablement.isIgnored(t.snippetIdentifier);
  }
  updateEnablement(t, e) {
    this._enablement.updateIgnored(t.snippetIdentifier, !e);
  }
  updateUsageTimestamp(t) {
    this._usageTimestamps.updateUsageTimestamp(t.snippetIdentifier);
  }
  async _joinSnippets() {
    const t = [...this._pendingWork];
    await Promise.all(t);
  }
  _trackPendingWork(t) {
    this._pendingWork.add(t), t.then(() => this._pendingWork.delete(t), e => {
      this._pendingWork.delete(t), this._logService.error(e);
    });
  }
  async getSnippetFiles() {
    return await this._joinSnippets(), this._files.values();
  }
  async getSnippets(t, e) {
    await this._joinSnippets();
    const n = [],
      i = [];
    if (t) {
      if (this._languageService.isRegisteredLanguageId(t)) for (const r of this._files.values()) i.push(r.load().then(s => s.select(t, n)).catch(s => this._logService.error(s, r.location.toString())));
    } else for (const r of this._files.values()) i.push(r.load().then(s => Dbr(n, n.length, s.data)).catch(s => this._logService.error(s, r.location.toString())));
    return await Promise.all(i), this._filterAndSortSnippets(n, e);
  }
  getSnippetsSync(t, e) {
    const n = [];
    if (this._languageService.isRegisteredLanguageId(t)) for (const i of this._files.values()) i.load().catch(r => {}), i.select(t, n);
    return this._filterAndSortSnippets(n, e);
  }
  _filterAndSortSnippets(t, e) {
    const n = [];
    for (const i of t) !i.prefix && !e?.includeNoPrefixSnippets || !this.isEnabled(i) && !e?.includeDisabledSnippets || typeof e?.fileTemplateSnippets == "boolean" && e.fileTemplateSnippets !== i.isFileTemplate || n.push(i);
    return n.sort((i, r) => {
      let s = 0;
      if (!e?.noRecencySort) {
        const o = this._usageTimestamps.getUsageTimestamp(i.snippetIdentifier) ?? -1;
        s = (this._usageTimestamps.getUsageTimestamp(r.snippetIdentifier) ?? -1) - o;
      }
      return s === 0 && (s = this._compareSnippet(i, r)), s;
    });
  }
  _compareSnippet(t, e) {
    return t.snippetSource < e.snippetSource ? -1 : t.snippetSource > e.snippetSource ? 1 : t.source < e.source ? -1 : t.source > e.source || t.name > e.name ? 1 : t.name < e.name ? -1 : 0;
  }
  _initExtensionSnippets() {
    this._disposables.add(vZs.point.setHandler(t => {
      for (const [e, n] of this._files) n.source === 3 && this._files.delete(e);
      for (const e of t) for (const n of e.value) {
        const i = vZs.toValidSnippet(e, n, this._languageService);
        if (!i) continue;
        const r = this._files.get(i.location);
        if (r) r.defaultScopes ? r.defaultScopes.push(i.language) : r.defaultScopes = [];else {
          const s = new TJc(3, i.location, i.language ? [i.language] : void 0, e.description, this._fileService, this._extensionResourceLoaderService);
          this._files.set(s.location, s), this._environmentService.isExtensionDevelopment && s.load().then(o => {
            o.data.some(a => a.isBogous) && e.collector.warn(D(9723, null, e.description.name));
          }, o => {
            e.collector.warn(D(9724, null, s.location.toString()));
          });
        }
      }
    }));
  }
  _initWorkspaceSnippets() {
    if (this._disposables.isDisposed || this._contextService.isDisposed) return;
    const t = new Pt(),
      e = () => {
        t.clear(), this._trackPendingWork(this._initWorkspaceFolderSnippets(this._contextService.getWorkspace(), t));
      };
    this._disposables.add(t), this._disposables.add(this._contextService.onDidChangeWorkspaceFolders(e)), this._disposables.add(this._contextService.onDidChangeWorkbenchState(e)), e();
  }
  async _initWorkspaceFolderSnippets(t, e) {
    const n = t.folders.map(async i => {
      const r = i.toResource(".vscode");
      (await this._fileService.exists(r)) ? this._initFolderSnippets(2, r, e) : e.add(this._fileService.onDidFilesChange(o => {
        o.contains(r, 1) && this._initFolderSnippets(2, r, e);
      }));
    });
    await Promise.all(n);
  }
  async _initUserSnippets() {
    if (this._disposables.isDisposed || this._contextService.isDisposed) return;
    const t = new Pt(),
      e = async () => {
        t.clear();
        const n = this._userDataProfileService.currentProfile.snippetsHome;
        await this._fileService.createFolder(n), await this._initFolderSnippets(1, n, t);
      };
    this._disposables.add(t), this._disposables.add(this._userDataProfileService.onDidChangeCurrentProfile(n => n.join((async () => {
      this._trackPendingWork(e());
    })()))), await e();
  }
  _initFolderSnippets(t, e, n) {
    const i = new Pt(),
      r = async () => {
        if (i.clear(), !!(await this._fileService.exists(e))) try {
          const s = await this._fileService.resolve(e);
          for (const o of s.children || []) i.add(this._addSnippetFile(o.resource, t));
        } catch (s) {
          this._logService.error(`Failed snippets from folder '${e.toString()}'`, s);
        }
      };
    return n.add(this._textfileService.files.onDidSave(s => {
      t2(s.model.resource, e) && r();
    })), n.add(wTI(this._fileService, e, r)), n.add(i), r();
  }
  _addSnippetFile(t, e) {
    const n = n2(t);
    if (e === 1 && n === ".json") {
      const i = Ta(t).replace(/\.json/, "");
      this._files.set(t, new TJc(e, t, [i], void 0, this._fileService, this._extensionResourceLoaderService));
    } else n === ".code-snippets" && this._files.set(t, new TJc(e, t, void 0, void 0, this._fileService, this._extensionResourceLoaderService));
    return {
      dispose: () => this._files.delete(t)
    };
  }
};
IJc = Ae([F(0, oy), F(1, O0), F(2, kr), F(3, Dh), F(4, Ni), F(5, Vr), F(6, lv), F(7, qVe), F(8, Cp), F(9, _n), F(10, yA)], IJc);
function CTI(t, e) {
  const i = t.getLineContent(e.lineNumber).substr(0, e.column - 1),
    r = Math.max(0, i.length - 100);
  for (let s = i.length - 1; s >= r; s--) {
    const o = i.charAt(s);
    if (/\s/.test(o)) return i.substr(s + 1);
  }
  return r === 0 ? i : "";
}
Ve(), Js(), Fd(), tCe(), vot(), hf(), M_(), M6e(), Bf();
var oNe = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._editor = t, this._snippetService = e, this._clipboardService = n, this._languageFeaturesService = i, this._selectionListener = this._register(new ei()), this._activeSnippets = [], this._completionProvider = this._register(new ei()), this._hasSnippets = oNe.ContextKey.bindTo(r), this._configListener = this._editor.onDidChangeConfiguration(s => {
      s.hasChanged(128) && this._update();
    }), this._update();
  }
  static get(t) {
    return t.getContribution(oNe.ID);
  }
  dispose() {
    this._configListener.dispose(), super.dispose();
  }
  _update() {
    const t = this._editor.getOption(128) === "onlySnippets";
    this._enabled !== t && (this._enabled = t, this._enabled ? (this._selectionListener.value = this._editor.onDidChangeCursorSelection(e => this._updateSnippets()), this._editor.getModel() && this._updateSnippets()) : this._selectionListener.clear());
  }
  _updateSnippets() {
    if (this._activeSnippets = [], this._completionProvider.clear(), !this._editor.hasModel()) return;
    const t = this._editor.getSelection(),
      e = this._editor.getModel();
    e.tokenization.tokenizeIfCheap(t.positionLineNumber);
    const n = e.getLanguageIdAtPosition(t.positionLineNumber, t.positionColumn),
      i = this._snippetService.getSnippetsSync(n);
    if (!i) {
      this._hasSnippets.set(!1);
      return;
    }
    if (zt.isEmpty(t)) {
      const s = CTI(e, t.getPosition());
      if (s) for (const o of i) s.endsWith(o.prefix) && this._activeSnippets.push(o);
    } else if (!zt.spansMultipleLines(t) && e.getValueLengthInRange(t) <= 100) {
      const s = e.getValueInRange(t);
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
        provideCompletionItems: (a, l) => a !== e || !t.containsPosition(l) ? void 0 : {
          suggestions: this._activeSnippets.map(u => {
            const d = zt.fromPositions(l.delta(0, -u.prefix.length), l);
            return new XXi(u, d);
          })
        }
      };
      this._completionProvider.value = s;
      const o = this._languageFeaturesService.completionProvider.register({
        language: e.getLanguageId(),
        pattern: e.uri.fsPath,
        scheme: e.uri.scheme
      }, s);
    }
  }
  async performSnippetCompletions() {
    if (this._editor.hasModel()) if (this._activeSnippets.length === 1) {
      const [t] = this._activeSnippets;
      let e;
      if (t.needsClipboard) {
        const n = new sPr(this._editor, 5);
        if (e = await this._clipboardService.readText(), !n.validate(this._editor)) return;
      }
      $x.get(this._editor)?.insert(t.codeSnippet, {
        overwriteBefore: t.prefix.length,
        overwriteAfter: 0,
        clipboardText: e
      });
    } else this._activeSnippets.length > 1 && this._completionProvider.value && XZp(this._editor, this._completionProvider.value);
  }
};
oNe.ID = "editor.tabCompletionController", oNe.ContextKey = new pn("hasSnippetCompletions", void 0), oNe = Ae([F(1, F8e), F(2, Wf), F(3, Dd), F(4, Dr)], oNe), nv(oNe.ID, oNe, 0);
var TTI = Uj.bindToContribution(oNe.get);
Zc(new TTI({
  id: "insertSnippet",
  precondition: oNe.ContextKey,
  handler: t => t.performSnippetCompletions(),
  kbOpts: {
    weight: 100,
    kbExpr: ft.and(ui.editorTextFocus, ui.tabDoesNotMoveFocus, $x.InSnippetMode.toNegated()),
    primary: Xe.Tab
  }
})), jl(), Gs(), Cy(), E(), Lt(), Vi();
var _Zs;
(t => {
  t.activeCursorHasCommentingRange = new pn("activeCursorHasCommentingRange", !1, {
    description: D(5232, null),
    type: "boolean"
  }), t.activeCursorHasComment = new pn("activeCursorHasComment", !1, {
    description: D(5233, null),
    type: "boolean"
  }), t.activeEditorHasCommentingRange = new pn("activeEditorHasCommentingRange", !1, {
    description: D(5234, null),
    type: "boolean"
  }), t.WorkspaceHasCommenting = new pn("workspaceHasCommenting", !1, {
    description: D(5235, null),
    type: "boolean"
  }), t.commentThreadIsEmpty = new pn("commentThreadIsEmpty", !1, {
    type: "boolean",
    description: D(5236, null)
  }), t.commentIsEmpty = new pn("commentIsEmpty", !1, {
    type: "boolean",
    description: D(5237, null)
  }), t.commentContext = new pn("comment", void 0, {
    type: "string",
    description: D(5238, null)
  }), t.commentThreadContext = new pn("commentThread", void 0, {
    type: "string",
    description: D(5239, null)
  }), t.commentControllerContext = new pn("commentController", void 0, {
    type: "string",
    description: D(5240, null)
  }), t.commentFocused = new pn("commentFocused", !1, {
    type: "boolean",
    description: D(5241, null)
  }), t.commentingEnabled = new pn("commentingEnabled", !0, {
    description: D(5242, null),
    type: "boolean"
  });
})(_Zs || (_Zs = {})), vD(), Bf(), aF(), d0e(), Ubn(), eui(), E();
var S6b = "editor.contrib.selectionClipboard";
ss(), SEn(), LEl();
var ETI = new pn("commentEditorFocused", !1),
  ezR = 90,
  tzR = 450,
  k6b = class extends k4 {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      const p = {
        contributions: [{
          id: ict.ID,
          ctor: ict,
          instantiation: 2
        }, {
          id: eCe.ID,
          ctor: eCe,
          instantiation: 2
        }, {
          id: oX.ID,
          ctor: oX,
          instantiation: 0
        }, {
          id: $x.ID,
          ctor: $x,
          instantiation: 4
        }, {
          id: oNe.ID,
          ctor: oNe,
          instantiation: 0
        }, {
          id: bIe.ID,
          ctor: bIe,
          instantiation: 4
        }, ...wW.getSomeEditorContributions([w4.ID, Qce.ID, QDt.ID, Rz.ID, Q6.ID, wVe.ID, S6b, $R.ID, dfe.ID, X4c.ID])],
        contextMenuId: Nt.SimpleEditorContext
      };
      super(t, e, p, r, s, o, n, a, l, c, u, d, h), this._commentEditorFocused = ETI.bindTo(n), this._commentEditorEmpty = _Zs.commentIsEmpty.bindTo(n), this._commentEditorEmpty.set(!this.getModel()?.getValueLength()), this._parentThread = i, this._register(this.onDidFocusEditorWidget(f => this._commentEditorFocused.set(!0))), this._register(this.onDidChangeModelContent(f => this._commentEditorEmpty.set(!this.getModel()?.getValueLength()))), this._register(this.onDidBlurEditorWidget(f => this._commentEditorFocused.reset()));
    }
    getParentThread() {
      return this._parentThread;
    }
    _getActions() {
      return wW.getEditorActions();
    }
    updateOptions(t) {
      const e = {
        ...t,
        lineNumbers: "off"
      };
      super.updateOptions(e);
    }
    static getEditorOptions(t) {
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
        autoClosingBrackets: t.getValue("editor.autoClosingBrackets"),
        quickSuggestions: !1,
        accessibilitySupport: t.getValue("editor.accessibilitySupport"),
        fontFamily: t.getValue("editor.fontFamily"),
        fontSize: t.getValue("editor.fontSize")
      };
    }
  };
k6b = Ae([F(4, _n), F(5, Xu), F(6, sr), F(7, Ul), F(8, $r), F(9, Q1), F(10, yA), F(11, Dd), F(12, ohe)], k6b), Lt(), E(), gD(), Oa(), t8t(), Lt(), ss();
var w6b = class Qfy extends ln {
  constructor() {
    super({
      id: Qfy.ID,
      title: xt(1664, "Toggle Tab Key Moves Focus"),
      precondition: void 0,
      keybinding: {
        primary: dt.CtrlCmd | Xe.KeyM,
        mac: {
          primary: dt.WinCtrl | dt.Shift | Xe.KeyM
        },
        weight: 100
      },
      metadata: {
        description: xt(1665, "Determines whether the tab key moves focus around the workbench or inserts the tab character in the current editor. This is also called tab trapping, tab navigation, or tab focus mode.")
      },
      f1: !0
    });
  }
  run() {
    const n = !oRe.getTabFocusMode();
    oRe.setTabFocusMode(n), R8(D(n ? 1662 : 1663, null));
  }
};
w6b.ID = "editor.action.toggleTabFocusMode";
var C6b = w6b;
Ht(C6b), Ve();
var uNt;
(t => {
  t.intro = D(5131, null), t.tabFocus = D(5132, null, `<keybinding:${C6b.ID}>`), t.commentCommands = D(5133, null), t.escape = D(5134, null), t.nextRange = D(5135, null, "<keybinding:editor.action.nextCommentingRange>"), t.previousRange = D(5136, null, "<keybinding:editor.action.previousCommentingRange>"), t.nextCommentThread = D(5137, null, "<keybinding:editor.action.nextCommentThreadAction>"), t.previousCommentThread = D(5138, null, "<keybinding:editor.action.previousCommentThreadAction>"), t.nextCommentedRange = D(5139, null, "<keybinding:editor.action.nextCommentedRangeAction>"), t.previousCommentedRange = D(5140, null, "<keybinding:editor.action.previousCommentedRangeAction>"), t.addComment = D(5141, null, "<keybinding:workbench.action.addComment>"), t.submitComment = D(5142, null, "<keybinding:editor.action.submitComment>");
})(uNt || (uNt = {})), _ut(), Cy(), ur();