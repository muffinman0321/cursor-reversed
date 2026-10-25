var C5S = class {
    constructor(e) {
      this.edits = e.slice().sort(OP(t => t.offset, b5));
    }
    applyToArray(e) {
      for (let t = this.edits.length - 1; t >= 0; t--) {
        const n = this.edits[t];
        e.splice(n.offset, n.length, ...new Array(n.newLength));
      }
    }
  },
  T5S = class {
    constructor(e, t, n) {
      this.offset = e, this.length = t, this.newLength = n;
    }
    toString() {
      return `[${this.offset}, +${this.length}) -> +${this.newLength}}`;
    }
  },
  L_m = class jeg {
    constructor(t) {
      this.transformation = t, this.idx = 0, this.offset = 0;
    }
    static fromMany(t) {
      const n = t.map(i => new jeg(i));
      return new E5S(n);
    }
    transform(t) {
      let n = this.transformation.edits[this.idx];
      for (; n && n.offset + n.length <= t;) this.offset += n.newLength - n.length, this.idx++, n = this.transformation.edits[this.idx];
      if (!(n && n.offset <= t)) return t + this.offset;
    }
  },
  E5S = class {
    constructor(e) {
      this.transformers = e;
    }
    transform(e) {
      for (const t of this.transformers) {
        const n = t.transform(e);
        if (n === void 0) return;
        e = n;
      }
      return e;
    }
  },
  N_m = class Veg extends Ee {
    constructor(t, n, i, r, s, o) {
      super(), this._model = t, this._worker = n, this._languageIdCodec = i, this._backgroundTokenizationStore = r, this._configurationService = s, this._maxTokenizationLineLength = o, this.controllerId = Veg._id++, this._pendingChanges = [], this._states = new zas(), this._loggingEnabled = JW("editor.experimental.asyncTokenizationLogging", !1, this._configurationService), this._register(g3t(this._loggingEnabled)), this._register(this._model.onDidChangeContent(l => {
        this._shouldLog && console.log("model change", {
          fileName: this._model.uri.fsPath.split("\\").pop(),
          changes: Fga(l.changes)
        }), this._worker.$acceptModelChanged(this.controllerId, l), this._pendingChanges.push({
          event: l,
          fullLineEdit: x5S(l.changes)
        });
      })), this._register(this._model.onDidChangeLanguage(l => {
        const u = this._model.getLanguageId(),
          h = this._languageIdCodec.encodeLanguageId(u);
        this._worker.$acceptModelLanguageChanged(this.controllerId, u, h);
      }));
      const a = this._model.getLanguageId(),
        c = this._languageIdCodec.encodeLanguageId(a);
      this._worker.$acceptNewModel({
        uri: this._model.uri,
        versionId: this._model.getVersionId(),
        lines: this._model.getLinesContent(),
        EOL: this._model.getEOL(),
        languageId: a,
        encodedLanguageId: c,
        maxTokenizationLineLength: this._maxTokenizationLineLength.get(),
        controllerId: this.controllerId
      }), this._register(Kc(l => {
        const u = this._maxTokenizationLineLength.read(l);
        this._worker.$acceptMaxTokenizationLineLength(this.controllerId, u);
      }));
    }
    dispose() {
      super.dispose(), this._worker.$acceptRemovedModel(this.controllerId);
    }
    requestTokens(t, n) {
      this._worker.$retokenize(this.controllerId, t, n);
    }
    async setTokensAndStates(t, n, i, r) {
      if (this.controllerId !== t) return;
      let s = LBt.deserialize(new Uint8Array(i));
      if (this._shouldLog && console.log("received background tokenization result", {
        fileName: this._model.uri.fsPath.split("\\").pop(),
        updatedTokenLines: s.map(a => a.getLineRange()).join(" & "),
        updatedStateLines: r.map(a => new Zl(a.startLineNumber, a.startLineNumber + a.stateDeltas.length).toString()).join(" & ")
      }), this._shouldLog) {
        const a = this._pendingChanges.filter(c => c.event.versionId <= n).map(c => c.event.changes).map(c => Fga(c)).join(" then ");
        console.log("Applying changes to local states", a);
      }
      for (; this._pendingChanges.length > 0 && this._pendingChanges[0].event.versionId <= n;) {
        const a = this._pendingChanges.shift();
        this._states.acceptChanges(a.event.changes);
      }
      if (this._pendingChanges.length > 0) {
        if (this._shouldLog) {
          const l = this._pendingChanges.map(u => u.event.changes).map(u => Fga(u)).join(" then ");
          console.log("Considering non-processed changes", l);
        }
        const a = L_m.fromMany(this._pendingChanges.map(l => l.fullLineEdit)),
          c = new LBt();
        for (const l of s) for (let u = l.startLineNumber; u <= l.endLineNumber; u++) a.transform(u - 1) !== void 0 && c.add(u, l.getLineTokens(u));
        s = c.finalize();
        for (const l of this._pendingChanges) for (const u of l.event.changes) for (let h = 0; h < s.length; h++) s[h].applyEdit(u.range, u.text);
      }
      const o = L_m.fromMany(this._pendingChanges.map(a => a.fullLineEdit));
      if (!this._applyStateStackDiffFn || !this._initialState) {
        const {
          applyStateStackDiff: a,
          INITIAL: c
        } = await Mz("vscode-textmate", "release/main.js");
        this._applyStateStackDiffFn = a, this._initialState = c;
      }
      for (const a of r) {
        let c = a.startLineNumber <= 1 ? this._initialState : this._states.getEndState(a.startLineNumber - 1);
        for (let l = 0; l < a.stateDeltas.length; l++) {
          const u = a.stateDeltas[l];
          let h;
          u ? (h = this._applyStateStackDiffFn(c, u), this._states.setEndState(a.startLineNumber + l, h)) : h = this._states.getEndState(a.startLineNumber + l);
          const p = o.transform(a.startLineNumber + l - 1);
          p !== void 0 && this._backgroundTokenizationStore.setEndState(p + 1, h), a.startLineNumber + l >= this._model.getLineCount() - 1 && this._backgroundTokenizationStore.backgroundTokenizationFinished(), c = h;
        }
      }
      this._backgroundTokenizationStore.setTokens(s);
    }
    get _shouldLog() {
      return this._loggingEnabled.get();
    }
  };
N_m._id = 0;
var I5S = N_m;
function x5S(e) {
  return new C5S(e.map(t => new T5S(t.range.startLineNumber - 1, t.range.endLineNumber - t.range.startLineNumber + 1, LYe(t.text)[0] + 1)));
}
function Fga(e) {
  return e.map(t => _t.lift(t.range).toString() + " => " + t.text).join(" & ");
}
nHe();
var enn = class {
  constructor(e, t, n, i, r, s) {
    this._shouldTokenizeAsync = e, this._extensionResourceLoaderService = t, this._configurationService = n, this._languageService = i, this._environmentService = r, this._notificationService = s, this._workerProxyPromise = null, this._worker = null, this._workerProxy = null, this._workerDisposed = new $p(), this._workerTokenizerControllers = new Map(), this._currentTheme = null, this._currentTokenColorMap = null, this._grammarDefinitions = [];
  }
  dispose() {
    this._disposeWorker();
  }
  createBackgroundTokenizer(e, t, n) {
    if (!this._shouldTokenizeAsync() || e.isTooLargeForSyncing()) return;
    const i = new We(),
      r = this._getWorkerProxy().then(s => {
        if (i.isDisposed || !s) return;
        const o = {
          controller: void 0,
          worker: this._worker
        };
        return i.add(A5S(e, () => {
          const a = new I5S(e, s, this._languageService.languageIdCodec, t, this._configurationService, n);
          return o.controller = a, this._workerTokenizerControllers.set(a.controllerId, a), en(() => {
            o.controller = void 0, this._workerTokenizerControllers.delete(a.controllerId), a.dispose();
          });
        })), o;
      });
    return {
      dispose() {
        i.dispose();
      },
      requestTokens: async (s, o) => {
        const a = await r;
        a?.controller && a.worker === this._worker && a.controller.requestTokens(s, o);
      },
      reportMismatchingTokens: s => {
        enn._reportedMismatchingTokens || (enn._reportedMismatchingTokens = !0, this._notificationService.error({
          message: "Async Tokenization Token Mismatch in line " + s,
          name: "Async Tokenization Token Mismatch"
        }));
      }
    };
  }
  async tokenizeLines(e, t) {
    const n = await this._getWorkerProxy();
    if (!n || n !== this._workerProxy) return null;
    const i = this._languageService.languageIdCodec.encodeLanguageId(e),
      r = this._configurationService.getValue("editor.maxTokenizationLineLength", {
        overrideIdentifier: e
      }) ?? -1;
    return Promise.race([n.$tokenizeLines(e, i, r, t), this._workerDisposed.p]);
  }
  setGrammarDefinitions(e) {
    this._grammarDefinitions = e, this._disposeWorker();
  }
  acceptTheme(e, t) {
    this._currentTheme = e, this._currentTokenColorMap = t, this._currentTheme && this._currentTokenColorMap && this._workerProxy && this._workerProxy.$acceptTheme(this._currentTheme, this._currentTokenColorMap);
  }
  _getWorkerProxy() {
    return this._workerProxyPromise || (this._workerProxyPromise = this._createWorkerProxy()), this._workerProxyPromise;
  }
  async _createWorkerProxy() {
    const e = `${XKe}/vscode-oniguruma`,
      t = `${$Ft}/vscode-oniguruma`,
      r = `${NEt && this._environmentService.isBuilt && !Fl ? t : e}/release/onig.wasm`,
      s = {
        grammarDefinitions: this._grammarDefinitions,
        onigurumaWASMUri: $d.asBrowserUri(r).toString(!0)
      },
      o = this._worker = TEt($d.asBrowserUri("vs/workbench/services/textMate/browser/backgroundTokenization/worker/textMateTokenizationWorker.workerMain.js"), "TextMateWorker");
    w5S.setChannel(o, {
      $readFile: async c => {
        const l = Ae.revive(c);
        return this._extensionResourceLoaderService.readExtensionResource(l);
      },
      $setTokensAndStates: async (c, l, u, h) => {
        const p = this._workerTokenizerControllers.get(c);
        p && p.setTokensAndStates(c, l, u, h);
      },
      $reportTokenizationTime: () => {}
    });
    const a = this._workerDisposed.p;
    try {
      await Promise.race([o.proxy.$init(s), a]);
    } catch {
      return null;
    }
    return this._worker !== o ? null : (this._workerProxy = o.proxy, this._currentTheme && this._currentTokenColorMap && this._workerProxy.$acceptTheme(this._currentTheme, this._currentTokenColorMap), o.proxy);
  }
  _disposeWorker() {
    for (const e of this._workerTokenizerControllers.values()) e.dispose();
    this._workerTokenizerControllers.clear(), this._worker && (this._worker.dispose(), this._worker = null, this._workerDisposed.complete(null), this._workerDisposed = new $p()), this._workerProxy = null, this._workerProxyPromise = null;
  }
};
enn._reportedMismatchingTokens = !1, enn = re([C(1, dot), C(2, qt), C(3, gc), C(4, rv), C(5, pi)], enn);
function A5S(e, t) {
  const n = new We(),
    i = n.add(new We());
  function r() {
    e.isAttachedToEditor() ? i.add(t()) : i.clear();
  }
  return r(), n.add(e.onDidChangeAttached(() => {
    r();
  })), n;
}
I(), we(), I(), Ui();
var R5S = class {
    constructor() {
      this._scopeNameToLanguageRegistration = Object.create(null);
    }
    reset() {
      this._scopeNameToLanguageRegistration = Object.create(null);
    }
    register(e) {
      if (this._scopeNameToLanguageRegistration[e.scopeName]) {
        const t = this._scopeNameToLanguageRegistration[e.scopeName];
        xc(t.location, e.location) || console.warn(`Overwriting grammar scope name to file mapping for scope ${e.scopeName}.
Old grammar file: ${t.location.toString()}.
New grammar file: ${e.location.toString()}`);
      }
      this._scopeNameToLanguageRegistration[e.scopeName] = e;
    }
    getGrammarDefinition(e) {
      return this._scopeNameToLanguageRegistration[e] || null;
    }
  },
  G0r = "No TM Grammar registered for this language.",
  M5S = class extends Ee {
    constructor(e, t, n, i) {
      super(), this._host = e, this._initialState = n.INITIAL, this._scopeRegistry = new R5S(), this._injections = {}, this._injectedEmbeddedLanguages = {}, this._languageToScope = new Map(), this._grammarRegistry = this._register(new n.Registry({
        onigLib: i,
        loadGrammar: async r => {
          const s = this._scopeRegistry.getGrammarDefinition(r);
          if (!s) return this._host.logTrace(`No grammar found for scope ${r}`), null;
          const o = s.location;
          try {
            const a = await this._host.readFile(o);
            return n.parseRawGrammar(a, o.path);
          } catch (a) {
            return this._host.logError(`Unable to load and parse grammar for scope ${r} from ${o}`, a), null;
          }
        },
        getInjections: r => {
          const s = r.split(".");
          let o = [];
          for (let a = 1; a <= s.length; a++) {
            const c = s.slice(0, a).join(".");
            o = [...o, ...(this._injections[c] || [])];
          }
          return o;
        }
      }));
      for (const r of t) {
        if (this._scopeRegistry.register(r), r.injectTo) {
          for (const s of r.injectTo) {
            let o = this._injections[s];
            o || (this._injections[s] = o = []), o.push(r.scopeName);
          }
          if (r.embeddedLanguages) for (const s of r.injectTo) {
            let o = this._injectedEmbeddedLanguages[s];
            o || (this._injectedEmbeddedLanguages[s] = o = []), o.push(r.embeddedLanguages);
          }
        }
        r.language && this._languageToScope.set(r.language, r.scopeName);
      }
    }
    has(e) {
      return this._languageToScope.has(e);
    }
    setTheme(e, t) {
      this._grammarRegistry.setTheme(e, t);
    }
    getColorMap() {
      return this._grammarRegistry.getColorMap();
    }
    async createGrammar(e, t) {
      const n = this._languageToScope.get(e);
      if (typeof n != "string") throw new Error(G0r);
      const i = this._scopeRegistry.getGrammarDefinition(n);
      if (!i) throw new Error(G0r);
      const r = i.embeddedLanguages;
      if (this._injectedEmbeddedLanguages[n]) {
        const a = this._injectedEmbeddedLanguages[n];
        for (const c of a) for (const l of Object.keys(c)) r[l] = c[l];
      }
      const s = Object.keys(r).length > 0;
      let o;
      try {
        o = await this._grammarRegistry.loadGrammarWithConfiguration(n, t, {
          embeddedLanguages: r,
          tokenTypes: i.tokenTypes,
          balancedBracketSelectors: i.balancedBracketSelectors,
          unbalancedBracketSelectors: i.unbalancedBracketSelectors
        });
      } catch (a) {
        throw a.message && a.message.startsWith("No grammar provided for") ? new Error(G0r) : a;
      }
      return {
        languageId: e,
        grammar: o,
        initialState: this._initialState,
        containsEmbeddedLanguages: s,
        sourceExtensionId: i.sourceExtensionId
      };
    }
  };
I(), ut();
var SGe = Iw.registerExtensionPoint({
  extensionPoint: "grammars",
  deps: [BJt],
  jsonSchema: {
    description: k(13052, null),
    type: "array",
    defaultSnippets: [{
      body: [{
        language: "${1:id}",
        scopeName: "source.${2:id}",
        path: "./syntaxes/${3:id}.tmLanguage."
      }]
    }],
    items: {
      type: "object",
      defaultSnippets: [{
        body: {
          language: "${1:id}",
          scopeName: "source.${2:id}",
          path: "./syntaxes/${3:id}.tmLanguage."
        }
      }],
      properties: {
        language: {
          description: k(13053, null),
          type: "string"
        },
        scopeName: {
          description: k(13054, null),
          type: "string"
        },
        path: {
          description: k(13055, null),
          type: "string"
        },
        embeddedLanguages: {
          description: k(13056, null),
          type: "object"
        },
        tokenTypes: {
          description: k(13057, null),
          type: "object",
          additionalProperties: {
            enum: ["string", "comment", "other"]
          }
        },
        injectTo: {
          description: k(13058, null),
          type: "array",
          items: {
            type: "string"
          }
        },
        balancedBracketScopes: {
          description: k(13059, null),
          type: "array",
          items: {
            type: "string"
          },
          default: ["*"]
        },
        unbalancedBracketScopes: {
          description: k(13060, null),
          type: "array",
          items: {
            type: "string"
          },
          default: []
        }
      },
      required: ["scopeName", "path"]
    }
  }
});
w4();
var D5S = "editor_tokenization_metrics_config",
  P5S = 500,
  Bga = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this._languageService = e, this._themeService = t, this._extensionResourceLoaderService = n, this._notificationService = i, this._logService = r, this._configurationService = s, this._progressService = o, this._environmentService = a, this._instantiationService = c, this._metricsService = l, this._experimentService = u, this._metricsSampledForSession = !1, this._createdModes = [], this._encounteredLanguages = [], this._debugMode = !1, this._debugModePrintFunc = () => {}, this._grammarDefinitions = null, this._grammarFactory = null, this._tokenizersRegistrations = this._register(new We()), this._currentTheme = null, this._currentTokenColorMap = null, this._threadedBackgroundTokenizerFactory = this._register(this._instantiationService.createInstance(enn, () => this.getAsyncTokenizationEnabled())), this._vscodeOniguruma = null, this._styleElement = pS(), this._styleElement.className = "vscode-tokens-styles", this._register(SGe.setHandler(h => this._handleGrammarsExtPoint(h))), this._updateTheme(this._themeService.getColorTheme(), !0), this._register(this._themeService.onDidColorThemeChange(() => {
        this._updateTheme(this._themeService.getColorTheme(), !1);
      })), this._register(this._languageService.onDidRequestRichLanguageFeatures(h => {
        this._createdModes.push(h);
      }));
    }
    dispose() {
      this._tokenizersRegistrations.clear(), this._grammarFactory?.dispose(), this._grammarFactory = null, super.dispose();
    }
    getAsyncTokenizationEnabled() {
      return !!this._configurationService.getValue("editor.experimental.asyncTokenization");
    }
    getAsyncTokenizationVerification() {
      return !!this._configurationService.getValue("editor.experimental.asyncTokenizationVerification");
    }
    _handleGrammarsExtPoint(e) {
      const t = [];
      for (const r of e) for (const s of r.value) {
        const o = this._validateGrammarDefinition(r, s);
        o && t.push(o);
      }
      if (this._environmentService.isGlass && this._grammarDefinitions && this._areSameGrammars(this._grammarDefinitions, t)) return;
      const n = new Set();
      if (this._environmentService.isGlass) for (const r of t) r.language && qy.get(r.language) && n.add(r.language);
      this._grammarDefinitions = null, this._grammarFactory && (this._grammarFactory.dispose(), this._grammarFactory = null), this._tokenizersRegistrations.clear(), this._grammarDefinitions = t;
      for (const r of this._grammarDefinitions) if (r.language) {
        const s = new $as(() => this._createTokenizationSupport(r.language));
        this._tokenizersRegistrations.add(s), this._tokenizersRegistrations.add(qy.registerFactory(r.language, s));
      }
      this._threadedBackgroundTokenizerFactory.setGrammarDefinitions(this._grammarDefinitions);
      const i = new Set(this._createdModes);
      for (const r of n) i.add(r);
      for (const r of i) qy.getOrCreate(r);
    }
    _areSameGrammars(e, t) {
      if (e.length !== t.length) return !1;
      const n = new Set(e.map(i => i.scopeName));
      return t.every(i => n.has(i.scopeName));
    }
    _validateGrammarDefinition(e, t) {
      if (!O5S(e.description.extensionLocation, t, e.collector, this._languageService)) return null;
      const n = Zr(e.description.extensionLocation, t.path),
        i = Object.create(null);
      if (t.embeddedLanguages) {
        const a = Object.keys(t.embeddedLanguages);
        for (let c = 0, l = a.length; c < l; c++) {
          const u = a[c],
            h = t.embeddedLanguages[u];
          typeof h == "string" && this._languageService.isRegisteredLanguageId(h) && (i[u] = this._languageService.languageIdCodec.encodeLanguageId(h));
        }
      }
      const r = Object.create(null);
      if (t.tokenTypes) {
        const a = Object.keys(t.tokenTypes);
        for (const c of a) switch (t.tokenTypes[c]) {
          case "string":
            r[c] = 2;
            break;
          case "other":
            r[c] = 0;
            break;
          case "comment":
            r[c] = 1;
            break;
        }
      }
      const s = t.language && this._languageService.isRegisteredLanguageId(t.language) ? t.language : void 0;
      function o(a, c) {
        return !Array.isArray(a) || !a.every(l => typeof l == "string") ? c : a;
      }
      return {
        location: n,
        language: s,
        scopeName: t.scopeName,
        embeddedLanguages: i,
        tokenTypes: r,
        injectTo: t.injectTo,
        balancedBracketSelectors: o(t.balancedBracketScopes, ["*"]),
        unbalancedBracketSelectors: o(t.unbalancedBracketScopes, []),
        sourceExtensionId: e.description.id
      };
    }
    startDebugMode(e, t) {
      if (this._debugMode) {
        this._notificationService.error(k(13041, null));
        return;
      }
      this._debugModePrintFunc = e, this._debugMode = !0, this._debugMode && this._progressService.withProgress({
        location: 15,
        buttons: [k(13042, null)]
      }, n => (n.report({
        message: k(13043, null)
      }), this._getVSCodeOniguruma().then(i => (i.setDefaultDebugCall(!0), n.report({
        message: k(13044, null)
      }), new Promise((r, s) => {})))), n => {
        this._getVSCodeOniguruma().then(i => {
          this._debugModePrintFunc = () => {}, this._debugMode = !1, i.setDefaultDebugCall(!1), t();
        });
      });
    }
    _canCreateGrammarFactory() {
      return !!this._grammarDefinitions;
    }
    async _getOrCreateGrammarFactory() {
      if (this._grammarFactory) return this._grammarFactory;
      const [e, t] = await Promise.all([Mz("vscode-textmate", "release/main.js"), this._getVSCodeOniguruma()]),
        n = Promise.resolve({
          createOnigScanner: i => t.createOnigScanner(i),
          createOnigString: i => t.createOnigString(i)
        });
      return this._grammarFactory ? this._grammarFactory : (this._grammarFactory = new M5S({
        logTrace: i => this._logService.trace(i),
        logError: (i, r) => this._logService.error(i, r),
        readFile: i => this._extensionResourceLoaderService.readExtensionResource(i)
      }, this._grammarDefinitions || [], e, n), this._updateTheme(this._themeService.getColorTheme(), !0), this._grammarFactory);
    }
    async _createTokenizationSupport(e) {
      if (!this._languageService.isRegisteredLanguageId(e) || !this._canCreateGrammarFactory()) return null;
      try {
        const t = await this._getOrCreateGrammarFactory();
        if (!t.has(e)) return null;
        const n = this._languageService.languageIdCodec.encodeLanguageId(e),
          i = await t.createGrammar(e, n);
        if (!i.grammar) return null;
        const r = F5S("editor.maxTokenizationLineLength", e, -1, this._configurationService),
          s = new We(),
          o = s.add(new S5S(i.grammar, i.initialState, i.containsEmbeddedLanguages, (a, c) => this._threadedBackgroundTokenizerFactory.createBackgroundTokenizer(a, c, r), () => this.getAsyncTokenizationVerification(), (a, c, l) => this._reportTokenizationTime(a, e, i.sourceExtensionId, c, l), !0));
        return s.add(o.onDidEncounterLanguage(a => {
          if (!this._encounteredLanguages[a]) {
            const c = this._languageService.languageIdCodec.decodeLanguageId(a);
            this._encounteredLanguages[a] = !0, this._languageService.requestBasicLanguageFeatures(c);
          }
        })), new k5S(n, o, s, r);
      } catch (t) {
        return t.message && t.message === G0r || Vr(t), null;
      }
    }
    _updateTheme(e, t) {
      if (!t && this._currentTheme && this._currentTokenColorMap && N5S(this._currentTheme.settings, e.tokenColors) && nh(this._currentTokenColorMap, e.tokenColorMap)) return;
      this._currentTheme = {
        name: e.label,
        settings: e.tokenColors
      }, this._currentTokenColorMap = e.tokenColorMap, this._grammarFactory?.setTheme(this._currentTheme, this._currentTokenColorMap);
      const n = L5S(this._currentTokenColorMap),
        i = Yqn(n);
      this._styleElement.textContent = i, qy.setColorMap(n), this._currentTheme && this._currentTokenColorMap && this._threadedBackgroundTokenizerFactory.acceptTheme(this._currentTheme, this._currentTokenColorMap);
    }
    tokenizeLinesInWorker(e, t) {
      return this._threadedBackgroundTokenizerFactory.tokenizeLines(e, t);
    }
    async createTokenizer(e) {
      if (!this._languageService.isRegisteredLanguageId(e)) return null;
      const t = await this._getOrCreateGrammarFactory();
      if (!t.has(e)) return null;
      const n = this._languageService.languageIdCodec.encodeLanguageId(e),
        {
          grammar: i
        } = await t.createGrammar(e, n);
      return i;
    }
    _getVSCodeOniguruma() {
      return this._vscodeOniguruma || (this._vscodeOniguruma = (async () => {
        const [e, t] = await Promise.all([Mz("vscode-oniguruma", "release/main.js"), this._loadVSCodeOnigurumaWASM()]);
        return await e.loadWASM({
          data: t,
          print: n => {
            this._debugModePrintFunc(n);
          }
        }), e;
      })()), this._vscodeOniguruma;
    }
    async _loadVSCodeOnigurumaWASM() {
      return Fl ? await (await fetch(pq_("vscode-oniguruma", "release/onig.wasm"))).arrayBuffer() : await fetch(NEt && this._environmentService.isBuilt ? $d.asBrowserUri(`${cns}/vscode-oniguruma/release/onig.wasm`).toString(!0) : $d.asBrowserUri(`${XKe}/vscode-oniguruma/release/onig.wasm`).toString(!0));
    }
    _reportTokenizationTime(e, t, n, i, r) {
      const s = this._experimentService.getDynamicConfig(D5S, {
        disableExposureLog: !0
      });
      if (!s.enabled || s.sample_rate <= 0) {
        this._metricsLastSampleRate = void 0, this._metricsSampledForSession = !1;
        return;
      }
      if (this._metricsLastSampleRate !== s.sample_rate && (this._metricsLastSampleRate = s.sample_rate, this._metricsSampledForSession = s.sample_rate >= 1 || Math.random() < s.sample_rate), !this._metricsSampledForSession) return;
      const o = typeof s.time_limit_ms == "number" && s.time_limit_ms > 0 ? s.time_limit_ms : P5S,
        a = this.getAsyncTokenizationEnabled() ? this.getAsyncTokenizationVerification() ? 2 : 1 : 0,
        c = {
          languageId: t,
          hit_time_limit: e >= o ? "true" : "false",
          sampled: r ? "true" : "false",
          tokenization_setting: String(a),
          ...(n ? {
            source_extension_id: n
          } : {})
        };
      this._metricsService.distribution({
        stat: "editor.tokenization.time_ms",
        value: e,
        tags: c
      }), this._metricsService.distribution({
        stat: "editor.tokenization.line_length",
        value: i,
        tags: c
      });
    }
  };
Bga = re([C(0, gc), C(1, OF), C(2, dot), C(3, pi), C(4, Gn), C(5, qt), C(6, Om), C(7, nr), C(8, wt), C(9, yp), C(10, zr)], Bga);
function L5S(e) {
  const t = [null];
  for (let n = 1, i = e.length; n < i; n++) t[n] = Ri.fromHex(e[n]);
  return t;
}
function N5S(e, t) {
  if (!t || !e || t.length !== e.length) return !1;
  for (let n = t.length - 1; n >= 0; n--) {
    const i = t[n],
      r = e[n];
    if (i.scope !== r.scope) return !1;
    const s = i.settings,
      o = r.settings;
    if (s && o) {
      if (s.fontStyle !== o.fontStyle || s.foreground !== o.foreground || s.background !== o.background) return !1;
    } else if (!s || !o) return !1;
  }
  return !0;
}
function O5S(e, t, n, i) {
  if (t.language && (typeof t.language != "string" || !i.isRegisteredLanguageId(t.language))) return n.error(k(13045, null, SGe.name, String(t.language))), !1;
  if (!t.scopeName || typeof t.scopeName != "string") return n.error(k(13046, null, SGe.name, String(t.scopeName))), !1;
  if (!t.path || typeof t.path != "string") return n.error(k(13047, null, SGe.name, String(t.path))), !1;
  if (t.injectTo && (!Array.isArray(t.injectTo) || t.injectTo.some(s => typeof s != "string"))) return n.error(k(13048, null, SGe.name, JSON.stringify(t.injectTo))), !1;
  if (t.embeddedLanguages && !up(t.embeddedLanguages)) return n.error(k(13049, null, SGe.name, JSON.stringify(t.embeddedLanguages))), !1;
  if (t.tokenTypes && !up(t.tokenTypes)) return n.error(k(13050, null, SGe.name, JSON.stringify(t.tokenTypes))), !1;
  const r = Zr(e, t.path);
  return P3(r, e) || n.warn(k(13051, null, SGe.name, r.path, e.path)), !0;
}
function F5S(e, t, n, i) {
  return Yp(r => i.onDidChangeConfiguration(s => {
    s.affectsConfiguration(e, {
      overrideIdentifier: t
    }) && r(s);
  }), () => i.getValue(e, {
    overrideIdentifier: t
  }) ?? n);
}
ms(), wi(), Vp(), Dg(), sR();
var fzn = class {
  constructor(e) {}
};
fzn.ID = "workbench.contrib.textMateTokenizationInstantiator", fzn = re([C(0, Jtn)], fzn), un(Jtn, Bga, 0), ls(fzn.ID, fzn, ds.BlockRestore), xi.registerCommand("_workbench.colorizeTextMateTokens", async (e, t) => {
  const n = e.get(tm),
    i = t ? (await n.files.resolve(t)).textEditorModel : void 0;
  if (!i) throw new Error(`Cannot resolve text model for resource ${t}`);
  const r = await qy.getOrCreate(i.getLanguageId());
  if (!r) throw new Error(`Cannot resolve tokenizer for language ${i.getLanguageId()}`);
  const s = new Dk();
  let o = r.getInitialState();
  for (let a = 1; a <= i.getLineCount(); a++) o = r.tokenizeEncoded(i.getLineContent(a), !0, o).endState;
  return s.stop(), {
    tokenizeTime: s.elapsed()
  };
}), I(), RA(), gn(), we(), qn(), eo(), Mn(), Xa(), Ohe(), jr(), Lhe();
var B5S = class {},
  Uga = class extends Ee {
    constructor(e, t) {
      super(), this.productService = e, this.workbenchEnvironmentService = t, this.ffResolvedMap = new Map(), this.extResolvedMap = new Map(), this.experimentServiceListener = this._register(new on()), this.state = "unknown", this.sessionId = zn(), this.flushTimer = this._register(new CI()), this.pending = [];
    }
    report(e, t, n, i) {
      if (this.state === "disabled") return;
      this.pending.push({
        metric: e,
        value: t,
        timestampMs: Date.now(),
        context: n,
        featureFlagHash: n.featureFlagHash,
        enabledExtensionsHash: n.enabledExtensionsHash,
        agentHostModule: i
      }), this.pending.length >= 1e3 && this.pending.splice(0, 100);
    }
    setCurrentFeatureFlagHash(e) {
      this.featureFlagHash = e.hash, this.registerFeatureFlagHash(e);
    }
    registerFeatureFlagHash(e) {
      this.ffResolvedMap.get(e.hash) !== !0 && this.ffResolvedMap.set(e.hash, e.resolved);
    }
    registerExtensionsHash(e) {
      this.extResolvedMap.get(e.hash) !== !0 && this.extResolvedMap.set(e.hash, e.resolved);
    }
    setAIClientService(e) {
      this.aiClientService = e;
    }
    setExperimentService(e) {
      this.experimentService = e, this.experimentServiceListener.value = e.onDidChangeGates(() => {
        this.startReportingIfEnabled();
      });
    }
    dispose() {
      this.state === "enabled" && this.flush(this.pending.length).catch(() => {}), super.dispose();
    }
    startReportingIfEnabled() {
      if (!this.experimentService || !this.aiClientService) return;
      const t = this.experimentService.checkFeatureGate("client_numeric_metrics", {
        disableExposureLog: !1
      }) ? "enabled" : "disabled";
      if (this.state === t) return;
      const n = this.state === "enabled";
      this.state = t, this.state === "enabled" ? this.flushTimer.cancelAndSet(() => this.flush().catch(() => {}), 6e4) : (this.flushTimer.cancel(), n ? this.flush(this.pending.length).catch(() => {}) : this.pending.length = 0);
    }
    async flush(e) {
      const n = this.pending.splice(0, e ?? 250);
      if (n.length === 0 || !this.aiClientService) return;
      const i = new Set(),
        r = new Set(),
        s = n.map(o => {
          const a = o.featureFlagHash ?? this.featureFlagHash;
          let c = "";
          if (a && !i.has(a)) {
            const h = this.ffResolvedMap.get(a);
            typeof h == "string" && (c = h, i.add(a));
          }
          const l = o.enabledExtensionsHash ?? o.context.enabledExtensionsHash;
          let u = "";
          if (l && !r.has(l)) {
            const h = this.extResolvedMap.get(l);
            typeof h == "string" && (u = h, r.add(l));
          }
          return new hso({
            metric: o.metric,
            value: o.value,
            timestampMs: BigInt(o.timestampMs),
            ffHash: a,
            ffResolved: c,
            enabledExtensionsHash: l,
            extensionsResolved: u,
            clientVersion: this.productService.version,
            sessionId: this.sessionId,
            os: Bfe,
            windowType: this.workbenchEnvironmentService.isGlass ? "glass" : "ide",
            moduleVersion: o.agentHostModule?.module_version,
            moduleChannel: o.agentHostModule?.module_channel,
            serving: o.agentHostModule?.serving
          });
        });
      try {
        await this.submit(s);
        for (const o of i) this.ffResolvedMap.set(o, !0);
        for (const o of r) this.extResolvedMap.set(o, !0);
      } catch (o) {
        throw this.pending.unshift(...n), o;
      }
    }
    async submit(e) {
      const t = this.aiClientService;
      t && (await (await t.aiClient()).reportClientNumericMetrics({
        metrics: e
      }));
    }
  };
Uga = re([C(0, Ko), C(1, nr)], Uga);
var $ga = class extends Ee {
  constructor(e, t, n) {
    super(), this.windowClientNumericMetricsService = e, this.agentHostModuleService = n, this.context = new B5S(), this.extensionServiceListeners = this._register(new We()), this.ownsWindowProvider = !t.isGlass || t.glassWorkspaceRole === "rootWorkspace";
  }
  report(e, t, n) {
    this.windowClientNumericMetricsService.report(e, t, this.context, n ?? this.agentHostModuleService.metricTags());
  }
  setFeatureFlagHash(e, t) {
    this.context.featureFlagHash = e;
    const n = {
      hash: e,
      resolved: t
    };
    this.ownsWindowProvider ? this.windowClientNumericMetricsService.setCurrentFeatureFlagHash(n) : this.windowClientNumericMetricsService.registerFeatureFlagHash(n);
  }
  setExtensionsHash(e, t) {
    this.context.enabledExtensionsHash = e, this.windowClientNumericMetricsService.registerExtensionsHash({
      hash: e,
      resolved: t
    });
  }
  setAIClientService(e) {
    this.ownsWindowProvider && this.windowClientNumericMetricsService.setAIClientService(e);
  }
  setExperimentService(e) {
    this.ownsWindowProvider && this.windowClientNumericMetricsService.setExperimentService(e);
  }
  setExtensionService(e) {
    this.extensionServiceListeners.clear(), this.extensionService = e, this.extensionServiceListeners.add(e.onDidChangeExtensions(() => {
      this._recalculateExtensionsHash(e);
    })), this.extensionServiceListeners.add(e.onDidRegisterExtensions(() => {
      this._recalculateExtensionsHash(e);
    }));
  }
  dispose() {
    this.extensionService = void 0, super.dispose();
  }
  async _recalculateExtensionsHash(e) {
    const n = e.extensions.map(c => c.identifier.value);
    n.sort();
    const i = n.join("|"),
      r = new TextEncoder(),
      s = await crypto.subtle.digest("SHA-256", r.encode(i)),
      a = Array.from(new Uint8Array(s)).map(c => c.toString(16).padStart(2, "0")).join("");
    this.extensionService === e && this.setExtensionsHash(a.substring(0, 16), i);
  }
};
$ga = re([C(0, Mvo), C(1, nr), C(2, XLe)], $ga), un(Mvo, Uga, 1, 1), un(fZ, $ga, 1), I(), Sc(), Jt(), ro(), br(), A_(), we(), bu(), qn(), Sn(), I();
var U5S = "telemetry-source",
  $5S = "telemetry_source",
  H5S = "smoke_test",
  W5S = /^[a-z][a-z0-9_]{0,31}$/;
function G5S(e) {
  const t = e[U5S];
  return typeof t == "string" && W5S.test(t) ? t : e["enable-smoke-test-driver"] ? H5S : void 0;
}
Mn(), Xa(), Vn(), I();
function tnn(e) {
  return e.urlProtocol === "cursor-dev" ? "debug" : e.version.includes("nightly") || e.version.includes("-pre") ? "nightly" : "stable";
}