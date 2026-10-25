var SQE = class {
    constructor(t) {
      this.edits = t.slice().sort(x6(e => e.offset, Ij));
    }
    applyToArray(t) {
      for (let e = this.edits.length - 1; e >= 0; e--) {
        const n = this.edits[e];
        t.splice(n.offset, n.length, ...new Array(n.newLength));
      }
    }
  },
  kQE = class {
    constructor(t, e, n) {
      this.offset = t, this.length = e, this.newLength = n;
    }
    toString() {
      return `[${this.offset}, +${this.length}) -> +${this.newLength}}`;
    }
  },
  VTb = class afy {
    constructor(e) {
      this.transformation = e, this.idx = 0, this.offset = 0;
    }
    static fromMany(e) {
      const n = e.map(i => new afy(i));
      return new wQE(n);
    }
    transform(e) {
      let n = this.transformation.edits[this.idx];
      for (; n && n.offset + n.length <= e;) this.offset += n.newLength - n.length, this.idx++, n = this.transformation.edits[this.idx];
      if (!(n && n.offset <= e)) return e + this.offset;
    }
  },
  wQE = class {
    constructor(t) {
      this.transformers = t;
    }
    transform(t) {
      for (const e of this.transformers) {
        const n = e.transform(t);
        if (n === void 0) return;
        t = n;
      }
      return t;
    }
  },
  KTb = class lfy extends at {
    constructor(e, n, i, r, s, o) {
      super(), this._model = e, this._worker = n, this._languageIdCodec = i, this._backgroundTokenizationStore = r, this._configurationService = s, this._maxTokenizationLineLength = o, this.controllerId = lfy._id++, this._pendingChanges = [], this._states = new EXo(), this._loggingEnabled = cRe("editor.experimental.asyncTokenizationLogging", !1, this._configurationService), this._register(Dvn(this._loggingEnabled)), this._register(this._model.onDidChangeContent(c => {
        this._shouldLog && console.log("model change", {
          fileName: this._model.uri.fsPath.split("\\").pop(),
          changes: nWc(c.changes)
        }), this._worker.$acceptModelChanged(this.controllerId, c), this._pendingChanges.push({
          event: c,
          fullLineEdit: TQE(c.changes)
        });
      })), this._register(this._model.onDidChangeLanguage(c => {
        const u = this._model.getLanguageId(),
          d = this._languageIdCodec.encodeLanguageId(u);
        this._worker.$acceptModelLanguageChanged(this.controllerId, u, d);
      }));
      const a = this._model.getLanguageId(),
        l = this._languageIdCodec.encodeLanguageId(a);
      this._worker.$acceptNewModel({
        uri: this._model.uri,
        versionId: this._model.getVersionId(),
        lines: this._model.getLinesContent(),
        EOL: this._model.getEOL(),
        languageId: a,
        encodedLanguageId: l,
        maxTokenizationLineLength: this._maxTokenizationLineLength.get(),
        controllerId: this.controllerId
      }), this._register(eh(c => {
        const u = this._maxTokenizationLineLength.read(c);
        this._worker.$acceptMaxTokenizationLineLength(this.controllerId, u);
      }));
    }
    dispose() {
      super.dispose(), this._worker.$acceptRemovedModel(this.controllerId);
    }
    requestTokens(e, n) {
      this._worker.$retokenize(this.controllerId, e, n);
    }
    async setTokensAndStates(e, n, i, r) {
      if (this.controllerId !== e) return;
      let s = P_n.deserialize(new Uint8Array(i));
      if (this._shouldLog && console.log("received background tokenization result", {
        fileName: this._model.uri.fsPath.split("\\").pop(),
        updatedTokenLines: s.map(a => a.getLineRange()).join(" & "),
        updatedStateLines: r.map(a => new md(a.startLineNumber, a.startLineNumber + a.stateDeltas.length).toString()).join(" & ")
      }), this._shouldLog) {
        const a = this._pendingChanges.filter(l => l.event.versionId <= n).map(l => l.event.changes).map(l => nWc(l)).join(" then ");
        console.log("Applying changes to local states", a);
      }
      for (; this._pendingChanges.length > 0 && this._pendingChanges[0].event.versionId <= n;) {
        const a = this._pendingChanges.shift();
        this._states.acceptChanges(a.event.changes);
      }
      if (this._pendingChanges.length > 0) {
        if (this._shouldLog) {
          const c = this._pendingChanges.map(u => u.event.changes).map(u => nWc(u)).join(" then ");
          console.log("Considering non-processed changes", c);
        }
        const a = VTb.fromMany(this._pendingChanges.map(c => c.fullLineEdit)),
          l = new P_n();
        for (const c of s) for (let u = c.startLineNumber; u <= c.endLineNumber; u++) a.transform(u - 1) !== void 0 && l.add(u, c.getLineTokens(u));
        s = l.finalize();
        for (const c of this._pendingChanges) for (const u of c.event.changes) for (let d = 0; d < s.length; d++) s[d].applyEdit(u.range, u.text);
      }
      const o = VTb.fromMany(this._pendingChanges.map(a => a.fullLineEdit));
      if (!this._applyStateStackDiffFn || !this._initialState) {
        const {
          applyStateStackDiff: a,
          INITIAL: l
        } = await Lie("vscode-textmate", "release/main.js");
        this._applyStateStackDiffFn = a, this._initialState = l;
      }
      for (const a of r) {
        let l = a.startLineNumber <= 1 ? this._initialState : this._states.getEndState(a.startLineNumber - 1);
        for (let c = 0; c < a.stateDeltas.length; c++) {
          const u = a.stateDeltas[c];
          let d;
          u ? (d = this._applyStateStackDiffFn(l, u), this._states.setEndState(a.startLineNumber + c, d)) : d = this._states.getEndState(a.startLineNumber + c);
          const h = o.transform(a.startLineNumber + c - 1);
          h !== void 0 && this._backgroundTokenizationStore.setEndState(h + 1, d), a.startLineNumber + c >= this._model.getLineCount() - 1 && this._backgroundTokenizationStore.backgroundTokenizationFinished(), l = d;
        }
      }
      this._backgroundTokenizationStore.setTokens(s);
    }
    get _shouldLog() {
      return this._loggingEnabled.get();
    }
  };
KTb._id = 0;
var CQE = KTb;
function TQE(t) {
  return new SQE(t.map(e => new kQE(e.range.startLineNumber - 1, e.range.endLineNumber - e.range.startLineNumber + 1, s1t(e.text)[0] + 1)));
}
function nWc(t) {
  return t.map(e => zt.lift(e.range).toString() + " => " + e.text).join(" & ");
}
b9e();
var ZUn = class {
  constructor(t, e, n, i, r, s) {
    this._shouldTokenizeAsync = t, this._extensionResourceLoaderService = e, this._configurationService = n, this._languageService = i, this._environmentService = r, this._notificationService = s, this._workerProxyPromise = null, this._worker = null, this._workerProxy = null, this._workerDisposed = new df(), this._workerTokenizerControllers = new Map(), this._currentTheme = null, this._currentTokenColorMap = null, this._grammarDefinitions = [];
  }
  dispose() {
    this._disposeWorker();
  }
  createBackgroundTokenizer(t, e, n) {
    if (!this._shouldTokenizeAsync() || t.isTooLargeForSyncing()) return;
    const i = new Pt(),
      r = this._getWorkerProxy().then(s => {
        if (i.isDisposed || !s) return;
        const o = {
          controller: void 0,
          worker: this._worker
        };
        return i.add(EQE(t, () => {
          const a = new CQE(t, s, this._languageService.languageIdCodec, e, this._configurationService, n);
          return o.controller = a, this._workerTokenizerControllers.set(a.controllerId, a), On(() => {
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
        ZUn._reportedMismatchingTokens || (ZUn._reportedMismatchingTokens = !0, this._notificationService.error({
          message: "Async Tokenization Token Mismatch in line " + s,
          name: "Async Tokenization Token Mismatch"
        }));
      }
    };
  }
  async tokenizeLines(t, e) {
    const n = await this._getWorkerProxy();
    if (!n || n !== this._workerProxy) return null;
    const i = this._languageService.languageIdCodec.encodeLanguageId(t),
      r = this._configurationService.getValue("editor.maxTokenizationLineLength", {
        overrideIdentifier: t
      }) ?? -1;
    return Promise.race([n.$tokenizeLines(t, i, r, e), this._workerDisposed.p]);
  }
  setGrammarDefinitions(t) {
    this._grammarDefinitions = t, this._disposeWorker();
  }
  acceptTheme(t, e) {
    this._currentTheme = t, this._currentTokenColorMap = e, this._currentTheme && this._currentTokenColorMap && this._workerProxy && this._workerProxy.$acceptTheme(this._currentTheme, this._currentTokenColorMap);
  }
  _getWorkerProxy() {
    return this._workerProxyPromise || (this._workerProxyPromise = this._createWorkerProxy()), this._workerProxyPromise;
  }
  async _createWorkerProxy() {
    const t = `${rbt}/vscode-oniguruma`,
      e = `${Vpn}/vscode-oniguruma`,
      r = `${OXt && this._environmentService.isBuilt && !ih ? e : t}/release/onig.wasm`,
      s = {
        grammarDefinitions: this._grammarDefinitions,
        onigurumaWASMUri: Gp.asBrowserUri(r).toString(!0)
      },
      o = this._worker = qMn(Gp.asBrowserUri("vs/workbench/services/textMate/browser/backgroundTokenization/worker/textMateTokenizationWorker.workerMain.js"), "TextMateWorker");
    yQE.setChannel(o, {
      $readFile: async l => {
        const c = st.revive(l);
        return this._extensionResourceLoaderService.readExtensionResource(c);
      },
      $setTokensAndStates: async (l, c, u, d) => {
        const h = this._workerTokenizerControllers.get(l);
        h && h.setTokensAndStates(l, c, u, d);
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
    for (const t of this._workerTokenizerControllers.values()) t.dispose();
    this._workerTokenizerControllers.clear(), this._worker && (this._worker.dispose(), this._worker = null, this._workerDisposed.complete(null), this._workerDisposed = new df()), this._workerProxy = null, this._workerProxyPromise = null;
  }
};
ZUn._reportedMismatchingTokens = !1, ZUn = Ae([F(1, qVe), F(2, fi), F(3, Dh), F(4, oy), F(5, $r)], ZUn);
function EQE(t, e) {
  const n = new Pt(),
    i = n.add(new Pt());
  function r() {
    t.isAttachedToEditor() ? i.add(e()) : i.clear();
  }
  return r(), n.add(t.onDidChangeAttached(() => {
    r();
  })), n;
}
E(), Ve(), E(), Rr();
var IQE = class {
    constructor() {
      this._scopeNameToLanguageRegistration = Object.create(null);
    }
    reset() {
      this._scopeNameToLanguageRegistration = Object.create(null);
    }
    register(t) {
      if (this._scopeNameToLanguageRegistration[t.scopeName]) {
        const e = this._scopeNameToLanguageRegistration[t.scopeName];
        Xc(e.location, t.location) || console.warn(`Overwriting grammar scope name to file mapping for scope ${t.scopeName}.
Old grammar file: ${e.location.toString()}.
New grammar file: ${t.location.toString()}`);
      }
      this._scopeNameToLanguageRegistration[t.scopeName] = t;
    }
    getGrammarDefinition(t) {
      return this._scopeNameToLanguageRegistration[t] || null;
    }
  },
  VYs = "No TM Grammar registered for this language.",
  xQE = class extends at {
    constructor(t, e, n, i) {
      super(), this._host = t, this._initialState = n.INITIAL, this._scopeRegistry = new IQE(), this._injections = {}, this._injectedEmbeddedLanguages = {}, this._languageToScope = new Map(), this._grammarRegistry = this._register(new n.Registry({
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
            const l = s.slice(0, a).join(".");
            o = [...o, ...(this._injections[l] || [])];
          }
          return o;
        }
      }));
      for (const r of e) {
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
    has(t) {
      return this._languageToScope.has(t);
    }
    setTheme(t, e) {
      this._grammarRegistry.setTheme(t, e);
    }
    getColorMap() {
      return this._grammarRegistry.getColorMap();
    }
    async createGrammar(t, e) {
      const n = this._languageToScope.get(t);
      if (typeof n != "string") throw new Error(VYs);
      const i = this._scopeRegistry.getGrammarDefinition(n);
      if (!i) throw new Error(VYs);
      const r = i.embeddedLanguages;
      if (this._injectedEmbeddedLanguages[n]) {
        const a = this._injectedEmbeddedLanguages[n];
        for (const l of a) for (const c of Object.keys(l)) r[c] = l[c];
      }
      const s = Object.keys(r).length > 0;
      let o;
      try {
        o = await this._grammarRegistry.loadGrammarWithConfiguration(n, e, {
          embeddedLanguages: r,
          tokenTypes: i.tokenTypes,
          balancedBracketSelectors: i.balancedBracketSelectors,
          unbalancedBracketSelectors: i.unbalancedBracketSelectors
        });
      } catch (a) {
        throw a.message && a.message.startsWith("No grammar provided for") ? new Error(VYs) : a;
      }
      return {
        languageId: t,
        grammar: o,
        initialState: this._initialState,
        containsEmbeddedLanguages: s,
        sourceExtensionId: i.sourceExtensionId
      };
    }
  };
E(), Lt(), d5();
var zpt = vI.registerExtensionPoint({
  extensionPoint: "grammars",
  deps: [GUn],
  jsonSchema: {
    description: D(13052, null),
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
          description: D(13053, null),
          type: "string"
        },
        scopeName: {
          description: D(13054, null),
          type: "string"
        },
        path: {
          description: D(13055, null),
          type: "string"
        },
        embeddedLanguages: {
          description: D(13056, null),
          type: "object"
        },
        tokenTypes: {
          description: D(13057, null),
          type: "object",
          additionalProperties: {
            enum: ["string", "comment", "other"]
          }
        },
        injectTo: {
          description: D(13058, null),
          type: "array",
          items: {
            type: "string"
          }
        },
        balancedBracketScopes: {
          description: D(13059, null),
          type: "array",
          items: {
            type: "string"
          },
          default: ["*"]
        },
        unbalancedBracketScopes: {
          description: D(13060, null),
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
DF();
var AQE = "editor_tokenization_metrics_config",
  RQE = 500,
  iWc = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this._languageService = t, this._themeService = e, this._extensionResourceLoaderService = n, this._notificationService = i, this._logService = r, this._configurationService = s, this._progressService = o, this._environmentService = a, this._instantiationService = l, this._metricsService = c, this._experimentService = u, this._metricsSampledForSession = !1, this._createdModes = [], this._encounteredLanguages = [], this._debugMode = !1, this._debugModePrintFunc = () => {}, this._grammarDefinitions = null, this._grammarFactory = null, this._tokenizersRegistrations = this._register(new Pt()), this._currentTheme = null, this._currentTokenColorMap = null, this._threadedBackgroundTokenizerFactory = this._register(this._instantiationService.createInstance(ZUn, () => this.getAsyncTokenizationEnabled())), this._vscodeOniguruma = null, this._styleElement = mP(), this._styleElement.className = "vscode-tokens-styles", this._register(zpt.setHandler(d => this._handleGrammarsExtPoint(d))), this._updateTheme(this._themeService.getColorTheme(), !0), this._register(this._themeService.onDidColorThemeChange(() => {
        this._updateTheme(this._themeService.getColorTheme(), !1);
      })), this._register(this._languageService.onDidRequestRichLanguageFeatures(d => {
        this._createdModes.push(d);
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
    _handleGrammarsExtPoint(t) {
      const e = [];
      for (const r of t) for (const s of r.value) {
        const o = this._validateGrammarDefinition(r, s);
        o && e.push(o);
      }
      if (this._environmentService.isGlass && this._grammarDefinitions && this._areSameGrammars(this._grammarDefinitions, e)) return;
      const n = new Set();
      if (this._environmentService.isGlass) for (const r of e) r.language && HI.get(r.language) && n.add(r.language);
      this._grammarDefinitions = null, this._grammarFactory && (this._grammarFactory.dispose(), this._grammarFactory = null), this._tokenizersRegistrations.clear(), this._grammarDefinitions = e;
      for (const r of this._grammarDefinitions) if (r.language) {
        const s = new bXo(() => this._createTokenizationSupport(r.language));
        this._tokenizersRegistrations.add(s), this._tokenizersRegistrations.add(HI.registerFactory(r.language, s));
      }
      this._threadedBackgroundTokenizerFactory.setGrammarDefinitions(this._grammarDefinitions);
      const i = new Set(this._createdModes);
      for (const r of n) i.add(r);
      for (const r of i) HI.getOrCreate(r);
    }
    _areSameGrammars(t, e) {
      if (t.length !== e.length) return !1;
      const n = new Set(t.map(i => i.scopeName));
      return e.every(i => n.has(i.scopeName));
    }
    _validateGrammarDefinition(t, e) {
      if (!DQE(t.description.extensionLocation, e, t.collector, this._languageService)) return null;
      const n = js(t.description.extensionLocation, e.path),
        i = Object.create(null);
      if (e.embeddedLanguages) {
        const a = Object.keys(e.embeddedLanguages);
        for (let l = 0, c = a.length; l < c; l++) {
          const u = a[l],
            d = e.embeddedLanguages[u];
          typeof d == "string" && this._languageService.isRegisteredLanguageId(d) && (i[u] = this._languageService.languageIdCodec.encodeLanguageId(d));
        }
      }
      const r = Object.create(null);
      if (e.tokenTypes) {
        const a = Object.keys(e.tokenTypes);
        for (const l of a) switch (e.tokenTypes[l]) {
          case "string":
            r[l] = 2;
            break;
          case "other":
            r[l] = 0;
            break;
          case "comment":
            r[l] = 1;
            break;
        }
      }
      const s = e.language && this._languageService.isRegisteredLanguageId(e.language) ? e.language : void 0;
      function o(a, l) {
        return !Array.isArray(a) || !a.every(c => typeof c == "string") ? l : a;
      }
      return {
        location: n,
        language: s,
        scopeName: e.scopeName,
        embeddedLanguages: i,
        tokenTypes: r,
        injectTo: e.injectTo,
        balancedBracketSelectors: o(e.balancedBracketScopes, ["*"]),
        unbalancedBracketSelectors: o(e.unbalancedBracketScopes, []),
        sourceExtensionId: t.description.id
      };
    }
    startDebugMode(t, e) {
      if (this._debugMode) {
        this._notificationService.error(D(13041, null));
        return;
      }
      this._debugModePrintFunc = t, this._debugMode = !0, this._debugMode && this._progressService.withProgress({
        location: 15,
        buttons: [D(13042, null)]
      }, n => (n.report({
        message: D(13043, null)
      }), this._getVSCodeOniguruma().then(i => (i.setDefaultDebugCall(!0), n.report({
        message: D(13044, null)
      }), new Promise((r, s) => {})))), n => {
        this._getVSCodeOniguruma().then(i => {
          this._debugModePrintFunc = () => {}, this._debugMode = !1, i.setDefaultDebugCall(!1), e();
        });
      });
    }
    _canCreateGrammarFactory() {
      return !!this._grammarDefinitions;
    }
    async _getOrCreateGrammarFactory() {
      if (this._grammarFactory) return this._grammarFactory;
      const [t, e] = await Promise.all([Lie("vscode-textmate", "release/main.js"), this._getVSCodeOniguruma()]),
        n = Promise.resolve({
          createOnigScanner: i => e.createOnigScanner(i),
          createOnigString: i => e.createOnigString(i)
        });
      return this._grammarFactory ? this._grammarFactory : (this._grammarFactory = new xQE({
        logTrace: i => this._logService.trace(i),
        logError: (i, r) => this._logService.error(i, r),
        readFile: i => this._extensionResourceLoaderService.readExtensionResource(i)
      }, this._grammarDefinitions || [], t, n), this._updateTheme(this._themeService.getColorTheme(), !0), this._grammarFactory);
    }
    async _createTokenizationSupport(t) {
      if (!this._languageService.isRegisteredLanguageId(t) || !this._canCreateGrammarFactory()) return null;
      try {
        const e = await this._getOrCreateGrammarFactory();
        if (!e.has(t)) return null;
        const n = this._languageService.languageIdCodec.encodeLanguageId(t),
          i = await e.createGrammar(t, n);
        if (!i.grammar) return null;
        const r = NQE("editor.maxTokenizationLineLength", t, -1, this._configurationService),
          s = new Pt(),
          o = s.add(new _QE(i.grammar, i.initialState, i.containsEmbeddedLanguages, (a, l) => this._threadedBackgroundTokenizerFactory.createBackgroundTokenizer(a, l, r), () => this.getAsyncTokenizationVerification(), (a, l, c) => this._reportTokenizationTime(a, t, i.sourceExtensionId, l, c), !0));
        return s.add(o.onDidEncounterLanguage(a => {
          if (!this._encounteredLanguages[a]) {
            const l = this._languageService.languageIdCodec.decodeLanguageId(a);
            this._encounteredLanguages[a] = !0, this._languageService.requestBasicLanguageFeatures(l);
          }
        })), new bQE(n, o, s, r);
      } catch (e) {
        return e.message && e.message === VYs || Sr(e), null;
      }
    }
    _updateTheme(t, e) {
      if (!e && this._currentTheme && this._currentTokenColorMap && MQE(this._currentTheme.settings, t.tokenColors) && dm(this._currentTokenColorMap, t.tokenColorMap)) return;
      this._currentTheme = {
        name: t.label,
        settings: t.tokenColors
      }, this._currentTokenColorMap = t.tokenColorMap, this._grammarFactory?.setTheme(this._currentTheme, this._currentTokenColorMap);
      const n = PQE(this._currentTokenColorMap),
        i = yEw(n);
      this._styleElement.textContent = i, HI.setColorMap(n), this._currentTheme && this._currentTokenColorMap && this._threadedBackgroundTokenizerFactory.acceptTheme(this._currentTheme, this._currentTokenColorMap);
    }
    tokenizeLinesInWorker(t, e) {
      return this._threadedBackgroundTokenizerFactory.tokenizeLines(t, e);
    }
    async createTokenizer(t) {
      if (!this._languageService.isRegisteredLanguageId(t)) return null;
      const e = await this._getOrCreateGrammarFactory();
      if (!e.has(t)) return null;
      const n = this._languageService.languageIdCodec.encodeLanguageId(t),
        {
          grammar: i
        } = await e.createGrammar(t, n);
      return i;
    }
    _getVSCodeOniguruma() {
      return this._vscodeOniguruma || (this._vscodeOniguruma = (async () => {
        const [t, e] = await Promise.all([Lie("vscode-oniguruma", "release/main.js"), this._loadVSCodeOnigurumaWASM()]);
        return await t.loadWASM({
          data: e,
          print: n => {
            this._debugModePrintFunc(n);
          }
        }), t;
      })()), this._vscodeOniguruma;
    }
    async _loadVSCodeOnigurumaWASM() {
      return ih ? await (await fetch(DT0("vscode-oniguruma", "release/onig.wasm"))).arrayBuffer() : await fetch(OXt && this._environmentService.isBuilt ? Gp.asBrowserUri(`${ZMo}/vscode-oniguruma/release/onig.wasm`).toString(!0) : Gp.asBrowserUri(`${rbt}/vscode-oniguruma/release/onig.wasm`).toString(!0));
    }
    _reportTokenizationTime(t, e, n, i, r) {
      const s = this._experimentService.getDynamicConfig(AQE, {
        disableExposureLog: !0
      });
      if (!s.enabled || s.sample_rate <= 0) {
        this._metricsLastSampleRate = void 0, this._metricsSampledForSession = !1;
        return;
      }
      if (this._metricsLastSampleRate !== s.sample_rate && (this._metricsLastSampleRate = s.sample_rate, this._metricsSampledForSession = s.sample_rate >= 1 || Math.random() < s.sample_rate), !this._metricsSampledForSession) return;
      const o = typeof s.time_limit_ms == "number" && s.time_limit_ms > 0 ? s.time_limit_ms : RQE,
        a = this.getAsyncTokenizationEnabled() ? this.getAsyncTokenizationVerification() ? 2 : 1 : 0,
        l = {
          languageId: e,
          hit_time_limit: t >= o ? "true" : "false",
          sampled: r ? "true" : "false",
          tokenization_setting: String(a),
          ...(n ? {
            source_extension_id: n
          } : {})
        };
      this._metricsService.distribution({
        stat: "editor.tokenization.time_ms",
        value: t,
        tags: l
      }), this._metricsService.distribution({
        stat: "editor.tokenization.line_length",
        value: i,
        tags: l
      });
    }
  };
iWc = Ae([F(0, Dh), F(1, M$), F(2, qVe), F(3, $r), F(4, Ni), F(5, fi), F(6, HS), F(7, cs), F(8, _n), F(9, Mh), F(10, Pr)], iWc);
function PQE(t) {
  const e = [null];
  for (let n = 1, i = t.length; n < i; n++) e[n] = hs.fromHex(t[n]);
  return e;
}
function MQE(t, e) {
  if (!e || !t || e.length !== t.length) return !1;
  for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n],
      r = t[n];
    if (i.scope !== r.scope) return !1;
    const s = i.settings,
      o = r.settings;
    if (s && o) {
      if (s.fontStyle !== o.fontStyle || s.foreground !== o.foreground || s.background !== o.background) return !1;
    } else if (!s || !o) return !1;
  }
  return !0;
}
function DQE(t, e, n, i) {
  if (e.language && (typeof e.language != "string" || !i.isRegisteredLanguageId(e.language))) return n.error(D(13045, null, zpt.name, String(e.language))), !1;
  if (!e.scopeName || typeof e.scopeName != "string") return n.error(D(13046, null, zpt.name, String(e.scopeName))), !1;
  if (!e.path || typeof e.path != "string") return n.error(D(13047, null, zpt.name, String(e.path))), !1;
  if (e.injectTo && (!Array.isArray(e.injectTo) || e.injectTo.some(s => typeof s != "string"))) return n.error(D(13048, null, zpt.name, JSON.stringify(e.injectTo))), !1;
  if (e.embeddedLanguages && !Sg(e.embeddedLanguages)) return n.error(D(13049, null, zpt.name, JSON.stringify(e.embeddedLanguages))), !1;
  if (e.tokenTypes && !Sg(e.tokenTypes)) return n.error(D(13050, null, zpt.name, JSON.stringify(e.tokenTypes))), !1;
  const r = js(t, e.path);
  return t2(r, t) || n.warn(D(13051, null, zpt.name, r.path, t.path)), !0;
}
function NQE(t, e, n, i) {
  return qv(r => i.onDidChangeConfiguration(s => {
    s.affectsConfiguration(t, {
      overrideIdentifier: e
    }) && r(s);
  }), () => i.getValue(t, {
    overrideIdentifier: e
  }) ?? n);
}
sa(), ds(), Ey(), y_(), GN();
var jVi = class {
  constructor(t) {}
};
jVi.ID = "workbench.contrib.textMateTokenizationInstantiator", jVi = Ae([F(0, BOn)], jVi), Cn(BOn, iWc, 0), Wo(jVi.ID, jVi, Ho.BlockRestore), us.registerCommand("_workbench.colorizeTextMateTokens", async (t, e) => {
  const n = t.get(lv),
    i = e ? (await n.files.resolve(e)).textEditorModel : void 0;
  if (!i) throw new Error(`Cannot resolve text model for resource ${e}`);
  const r = await HI.getOrCreate(i.getLanguageId());
  if (!r) throw new Error(`Cannot resolve tokenizer for language ${i.getLanguageId()}`);
  const s = new eT();
  let o = r.getInitialState();
  for (let a = 1; a <= i.getLineCount(); a++) o = r.tokenizeEncoded(i.getLineContent(a), !0, o).endState;
  return s.stop(), {
    tokenizeTime: s.elapsed()
  };
}), E(), cM(), Xn(), Ve(), Ri(), ta(), Un(), au(), ybe(), ao(), Wde();
var LQE = class {},
  rWc = class extends at {
    constructor(t, e) {
      super(), this.productService = t, this.workbenchEnvironmentService = e, this.ffResolvedMap = new Map(), this.extResolvedMap = new Map(), this.experimentServiceListener = this._register(new ei()), this.state = "unknown", this.sessionId = xi(), this.flushTimer = this._register(new JE()), this.pending = [];
    }
    report(t, e, n, i) {
      if (this.state === "disabled") return;
      this.pending.push({
        metric: t,
        value: e,
        timestampMs: Date.now(),
        context: n,
        featureFlagHash: n.featureFlagHash,
        enabledExtensionsHash: n.enabledExtensionsHash,
        agentHostModule: i
      }), this.pending.length >= 1e3 && this.pending.splice(0, 100);
    }
    setCurrentFeatureFlagHash(t) {
      this.featureFlagHash = t.hash, this.registerFeatureFlagHash(t);
    }
    registerFeatureFlagHash(t) {
      this.ffResolvedMap.get(t.hash) !== !0 && this.ffResolvedMap.set(t.hash, t.resolved);
    }
    registerExtensionsHash(t) {
      this.extResolvedMap.get(t.hash) !== !0 && this.extResolvedMap.set(t.hash, t.resolved);
    }
    setAIClientService(t) {
      this.aiClientService = t;
    }
    setExperimentService(t) {
      this.experimentService = t, this.experimentServiceListener.value = t.onDidChangeGates(() => {
        this.startReportingIfEnabled();
      });
    }
    dispose() {
      this.state === "enabled" && this.flush(this.pending.length).catch(() => {}), super.dispose();
    }
    startReportingIfEnabled() {
      if (!this.experimentService || !this.aiClientService) return;
      const e = this.experimentService.checkFeatureGate("client_numeric_metrics", {
        disableExposureLog: !1
      }) ? "enabled" : "disabled";
      if (this.state === e) return;
      const n = this.state === "enabled";
      this.state = e, this.state === "enabled" ? this.flushTimer.cancelAndSet(() => this.flush().catch(() => {}), 6e4) : (this.flushTimer.cancel(), n ? this.flush(this.pending.length).catch(() => {}) : this.pending.length = 0);
    }
    async flush(t) {
      const n = this.pending.splice(0, t ?? 250);
      if (n.length === 0 || !this.aiClientService) return;
      const i = new Set(),
        r = new Set(),
        s = n.map(o => {
          const a = o.featureFlagHash ?? this.featureFlagHash;
          let l = "";
          if (a && !i.has(a)) {
            const d = this.ffResolvedMap.get(a);
            typeof d == "string" && (l = d, i.add(a));
          }
          const c = o.enabledExtensionsHash ?? o.context.enabledExtensionsHash;
          let u = "";
          if (c && !r.has(c)) {
            const d = this.extResolvedMap.get(c);
            typeof d == "string" && (u = d, r.add(c));
          }
          return new Tzo({
            metric: o.metric,
            value: o.value,
            timestampMs: BigInt(o.timestampMs),
            ffHash: a,
            ffResolved: l,
            enabledExtensionsHash: c,
            extensionsResolved: u,
            clientVersion: this.productService.version,
            sessionId: this.sessionId,
            os: aAe,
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
    async submit(t) {
      const e = this.aiClientService;
      e && (await (await e.aiClient()).reportClientNumericMetrics({
        metrics: t
      }));
    }
  };
rWc = Ae([F(0, _c), F(1, cs)], rWc);
var sWc = class extends at {
  constructor(t, e, n) {
    super(), this.windowClientNumericMetricsService = t, this.agentHostModuleService = n, this.context = new LQE(), this.extensionServiceListeners = this._register(new Pt()), this.ownsWindowProvider = !e.isGlass || e.glassWorkspaceRole === "rootWorkspace";
  }
  report(t, e, n) {
    this.windowClientNumericMetricsService.report(t, e, this.context, n ?? this.agentHostModuleService.metricTags());
  }
  setFeatureFlagHash(t, e) {
    this.context.featureFlagHash = t;
    const n = {
      hash: t,
      resolved: e
    };
    this.ownsWindowProvider ? this.windowClientNumericMetricsService.setCurrentFeatureFlagHash(n) : this.windowClientNumericMetricsService.registerFeatureFlagHash(n);
  }
  setExtensionsHash(t, e) {
    this.context.enabledExtensionsHash = t, this.windowClientNumericMetricsService.registerExtensionsHash({
      hash: t,
      resolved: e
    });
  }
  setAIClientService(t) {
    this.ownsWindowProvider && this.windowClientNumericMetricsService.setAIClientService(t);
  }
  setExperimentService(t) {
    this.ownsWindowProvider && this.windowClientNumericMetricsService.setExperimentService(t);
  }
  setExtensionService(t) {
    this.extensionServiceListeners.clear(), this.extensionService = t, this.extensionServiceListeners.add(t.onDidChangeExtensions(() => {
      this._recalculateExtensionsHash(t);
    })), this.extensionServiceListeners.add(t.onDidRegisterExtensions(() => {
      this._recalculateExtensionsHash(t);
    }));
  }
  dispose() {
    this.extensionService = void 0, super.dispose();
  }
  async _recalculateExtensionsHash(t) {
    const n = t.extensions.map(l => l.identifier.value);
    n.sort();
    const i = n.join("|"),
      r = new TextEncoder(),
      s = await crypto.subtle.digest("SHA-256", r.encode(i)),
      a = Array.from(new Uint8Array(s)).map(l => l.toString(16).padStart(2, "0")).join("");
    this.extensionService === t && this.setExtensionsHash(a.substring(0, 16), i);
  }
};
sWc = Ae([F(0, jFo), F(1, cs), F(2, VFe)], sWc), Cn(jFo, rWc, 1, 1), Cn(SY, sWc, 1), E(), _a(), qn(), Ns(), ho(), mp(), Ve(), sp(), Ri(), ur(), E();
var OQE = "telemetry-source",
  FQE = "telemetry_source",
  BQE = "smoke_test",
  UQE = /^[a-z][a-z0-9_]{0,31}$/;
function jQE(t) {
  const e = t[OQE];
  return typeof e == "string" && UQE.test(e) ? e : t["enable-smoke-test-driver"] ? BQE : void 0;
}
Un(), au(), er(), E();
function JUn(t) {
  return t.urlProtocol === "cursor-dev" ? "debug" : t.version.includes("nightly") || t.version.includes("-pre") ? "nightly" : "stable";
}