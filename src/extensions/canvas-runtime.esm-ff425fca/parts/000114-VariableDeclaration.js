var AttributedScopeStack = class e {
    constructor(e, n, t) {
      this.parent = e, this.scopePath = n, this.tokenAttributes = t;
    }
    static fromExtension(n, t) {
      let a = n,
        r = n?.scopePath ?? null;
      for (const n of t) r = ScopeStack.push(r, n.scopeNames), a = new e(a, r, n.encodedTokenAttributes);
      return a;
    }
    static createRoot(n, t) {
      return new e(null, new ScopeStack(null, n), t);
    }
    static createRootAndLookUpScopeName(n, t, a) {
      const r = a.getMetadataForScope(n),
        s = new ScopeStack(null, n),
        i = a.themeProvider.themeMatch(s),
        o = e.mergeAttributes(t, r, i);
      return new e(null, s, o);
    }
    get scopeName() {
      return this.scopePath.scopeName;
    }
    toString() {
      return this.getScopeNames().join(" ");
    }
    equals(n) {
      return e.equals(this, n);
    }
    static equals(e, n) {
      for (;;) {
        if (e === n) return !0;
        if (!e && !n) return !0;
        if (!e || !n) return !1;
        if (e.scopeName !== n.scopeName || e.tokenAttributes !== n.tokenAttributes) return !1;
        e = e.parent, n = n.parent;
      }
    }
    static mergeAttributes(e, n, t) {
      let a = -1,
        r = 0,
        s = 0;
      return null !== t && (a = t.fontStyle, r = t.foregroundId, s = t.backgroundId), EncodedTokenMetadata.set(e, n.languageId, n.tokenType, null, a, r, s);
    }
    pushAttributed(n, t) {
      if (null === n) return this;
      if (-1 === n.indexOf(" ")) return e._pushAttributed(this, n, t);
      const a = n.split(/ /g);
      let r = this;
      for (const n of a) r = e._pushAttributed(r, n, t);
      return r;
    }
    static _pushAttributed(n, t, a) {
      const r = a.getMetadataForScope(t),
        s = n.scopePath.push(t),
        i = a.themeProvider.themeMatch(s),
        o = e.mergeAttributes(n.tokenAttributes, r, i);
      return new e(n, s, o);
    }
    getScopeNames() {
      return this.scopePath.getSegments();
    }
    getExtensionIfDefined(e) {
      const n = [];
      let t = this;
      for (; t && t !== e;) n.push({
        encodedTokenAttributes: t.tokenAttributes,
        scopeNames: t.scopePath.getExtensionIfDefined(t.parent?.scopePath ?? null)
      }), t = t.parent;
      return t === e ? n.reverse() : void 0;
    }
  },
  StateStackImpl = class e {
    constructor(e, n, t, a, r, s, i, o) {
      this.parent = e, this.ruleId = n, this.beginRuleCapturedEOL = r, this.endRule = s, this.nameScopesList = i, this.contentNameScopesList = o, this.depth = this.parent ? this.parent.depth + 1 : 1, this._enterPos = t, this._anchorPos = a;
    }
    _stackElementBrand = void 0;
    static NULL = new e(null, 0, 0, 0, !1, null, null, null);
    _enterPos;
    _anchorPos;
    depth;
    equals(n) {
      return null !== n && e._equals(this, n);
    }
    static _equals(e, n) {
      return e === n || !!this._structuralEquals(e, n) && AttributedScopeStack.equals(e.contentNameScopesList, n.contentNameScopesList);
    }
    static _structuralEquals(e, n) {
      for (;;) {
        if (e === n) return !0;
        if (!e && !n) return !0;
        if (!e || !n) return !1;
        if (e.depth !== n.depth || e.ruleId !== n.ruleId || e.endRule !== n.endRule) return !1;
        e = e.parent, n = n.parent;
      }
    }
    clone() {
      return this;
    }
    static _reset(e) {
      for (; e;) e._enterPos = -1, e._anchorPos = -1, e = e.parent;
    }
    reset() {
      e._reset(this);
    }
    pop() {
      return this.parent;
    }
    safePop() {
      return this.parent ? this.parent : this;
    }
    push(n, t, a, r, s, i, o) {
      return new e(this, n, t, a, r, s, i, o);
    }
    getEnterPos() {
      return this._enterPos;
    }
    getAnchorPos() {
      return this._anchorPos;
    }
    getRule(e) {
      return e.getRule(this.ruleId);
    }
    toString() {
      const e = [];
      return this._writeString(e, 0), "[" + e.join(",") + "]";
    }
    _writeString(e, n) {
      return this.parent && (n = this.parent._writeString(e, n)), e[n++] = `(${this.ruleId}, ${this.nameScopesList?.toString()}, ${this.contentNameScopesList?.toString()})`, n;
    }
    withContentNameScopesList(e) {
      return this.contentNameScopesList === e ? this : this.parent.push(this.ruleId, this._enterPos, this._anchorPos, this.beginRuleCapturedEOL, this.endRule, this.nameScopesList, e);
    }
    withEndRule(n) {
      return this.endRule === n ? this : new e(this.parent, this.ruleId, this._enterPos, this._anchorPos, this.beginRuleCapturedEOL, n, this.nameScopesList, this.contentNameScopesList);
    }
    hasSameRuleAs(e) {
      let n = this;
      for (; n && n._enterPos === e._enterPos;) {
        if (n.ruleId === e.ruleId) return !0;
        n = n.parent;
      }
      return !1;
    }
    toStateStackFrame() {
      return {
        ruleId: ruleIdToNumber(this.ruleId),
        beginRuleCapturedEOL: this.beginRuleCapturedEOL,
        endRule: this.endRule,
        nameScopesList: this.nameScopesList?.getExtensionIfDefined(this.parent?.nameScopesList ?? null) ?? [],
        contentNameScopesList: this.contentNameScopesList?.getExtensionIfDefined(this.nameScopesList) ?? []
      };
    }
    static pushFrame(n, t) {
      const a = AttributedScopeStack.fromExtension(n?.nameScopesList ?? null, t.nameScopesList);
      return new e(n, ruleIdFromNumber(t.ruleId), t.enterPos ?? -1, t.anchorPos ?? -1, t.beginRuleCapturedEOL, t.endRule, a, AttributedScopeStack.fromExtension(a, t.contentNameScopesList));
    }
  },
  BalancedBracketSelectors = class {
    balancedBracketScopes;
    unbalancedBracketScopes;
    allowAny = !1;
    constructor(e, n) {
      this.balancedBracketScopes = e.flatMap(e => "*" === e ? (this.allowAny = !0, []) : createMatchers(e, nameMatcher).map(e => e.matcher)), this.unbalancedBracketScopes = n.flatMap(e => createMatchers(e, nameMatcher).map(e => e.matcher));
    }
    get matchesAlways() {
      return this.allowAny && 0 === this.unbalancedBracketScopes.length;
    }
    get matchesNever() {
      return 0 === this.balancedBracketScopes.length && !this.allowAny;
    }
    match(e) {
      for (const n of this.unbalancedBracketScopes) if (n(e)) return !1;
      for (const n of this.balancedBracketScopes) if (n(e)) return !0;
      return this.allowAny;
    }
  },
  LineTokens = class {
    constructor(e, n, t, a) {
      this.balancedBracketSelectors = a, this._emitBinaryTokens = e, this._tokenTypeOverrides = t, this._lineText = null, this._tokens = [], this._binaryTokens = [], this._lastTokenEndIndex = 0;
    }
    _emitBinaryTokens;
    _lineText;
    _tokens;
    _binaryTokens;
    _lastTokenEndIndex;
    _tokenTypeOverrides;
    produce(e, n) {
      this.produceFromScopes(e.contentNameScopesList, n);
    }
    produceFromScopes(e, n) {
      if (this._lastTokenEndIndex >= n) return;
      if (this._emitBinaryTokens) {
        let t = e?.tokenAttributes ?? 0,
          a = !1;
        if (this.balancedBracketSelectors?.matchesAlways && (a = !0), this._tokenTypeOverrides.length > 0 || this.balancedBracketSelectors && !this.balancedBracketSelectors.matchesAlways && !this.balancedBracketSelectors.matchesNever) {
          const n = e?.getScopeNames() ?? [];
          for (const e of this._tokenTypeOverrides) e.matcher(n) && (t = EncodedTokenMetadata.set(t, 0, toOptionalTokenType(e.type), null, -1, 0, 0));
          this.balancedBracketSelectors && (a = this.balancedBracketSelectors.match(n));
        }
        return a && (t = EncodedTokenMetadata.set(t, 0, 8, a, -1, 0, 0)), this._binaryTokens.length > 0 && this._binaryTokens[this._binaryTokens.length - 1] === t ? void (this._lastTokenEndIndex = n) : (this._binaryTokens.push(this._lastTokenEndIndex), this._binaryTokens.push(t), void (this._lastTokenEndIndex = n));
      }
      const t = e?.getScopeNames() ?? [];
      this._tokens.push({
        startIndex: this._lastTokenEndIndex,
        endIndex: n,
        scopes: t
      }), this._lastTokenEndIndex = n;
    }
    getResult(e, n) {
      return this._tokens.length > 0 && this._tokens[this._tokens.length - 1].startIndex === n - 1 && this._tokens.pop(), 0 === this._tokens.length && (this._lastTokenEndIndex = -1, this.produce(e, n), this._tokens[this._tokens.length - 1].startIndex = 0), this._tokens;
    }
    getBinaryResult(e, n) {
      this._binaryTokens.length > 0 && this._binaryTokens[this._binaryTokens.length - 2] === n - 1 && (this._binaryTokens.pop(), this._binaryTokens.pop()), 0 === this._binaryTokens.length && (this._lastTokenEndIndex = -1, this.produce(e, n), this._binaryTokens[this._binaryTokens.length - 2] = 0);
      const t = new Uint32Array(this._binaryTokens.length);
      for (let e = 0, n = this._binaryTokens.length; e < n; e++) t[e] = this._binaryTokens[e];
      return t;
    }
  },
  SyncRegistry = class {
    constructor(e, n) {
      this._onigLib = n, this._theme = e;
    }
    _grammars = new Map();
    _rawGrammars = new Map();
    _injectionGrammars = new Map();
    _theme;
    dispose() {
      for (const e of this._grammars.values()) e.dispose();
    }
    setTheme(e) {
      this._theme = e;
    }
    getColorMap() {
      return this._theme.getColorMap();
    }
    addGrammar(e, n) {
      this._rawGrammars.set(e.scopeName, e), n && this._injectionGrammars.set(e.scopeName, n);
    }
    lookup(e) {
      return this._rawGrammars.get(e);
    }
    injections(e) {
      return this._injectionGrammars.get(e);
    }
    getDefaults() {
      return this._theme.getDefaults();
    }
    themeMatch(e) {
      return this._theme.match(e);
    }
    grammarForScopeName(e, n, t, a, r) {
      if (!this._grammars.has(e)) {
        let s = this._rawGrammars.get(e);
        if (!s) return null;
        this._grammars.set(e, createGrammar(e, s, n, t, a, r, this, this._onigLib));
      }
      return this._grammars.get(e);
    }
  },
  Registry = class {
    _options;
    _syncRegistry;
    _ensureGrammarCache;
    constructor(e) {
      this._options = e, this._syncRegistry = new SyncRegistry(Theme.createFromRawTheme(e.theme, e.colorMap), e.onigLib), this._ensureGrammarCache = new Map();
    }
    dispose() {
      this._syncRegistry.dispose();
    }
    setTheme(e, n) {
      this._syncRegistry.setTheme(Theme.createFromRawTheme(e, n));
    }
    getColorMap() {
      return this._syncRegistry.getColorMap();
    }
    loadGrammarWithEmbeddedLanguages(e, n, t) {
      return this.loadGrammarWithConfiguration(e, n, {
        embeddedLanguages: t
      });
    }
    loadGrammarWithConfiguration(e, n, t) {
      return this._loadGrammar(e, n, t.embeddedLanguages, t.tokenTypes, new BalancedBracketSelectors(t.balancedBracketSelectors || [], t.unbalancedBracketSelectors || []));
    }
    loadGrammar(e) {
      return this._loadGrammar(e, 0, null, null, null);
    }
    _loadGrammar(e, n, t, a, r) {
      const s = new ScopeDependencyProcessor(this._syncRegistry, e);
      for (; s.Q.length > 0;) s.Q.map(e => this._loadSingleGrammar(e.scopeName)), s.processQueue();
      return this._grammarForScopeName(e, n, t, a, r);
    }
    _loadSingleGrammar(e) {
      this._ensureGrammarCache.has(e) || (this._doLoadSingleGrammar(e), this._ensureGrammarCache.set(e, !0));
    }
    _doLoadSingleGrammar(e) {
      const n = this._options.loadGrammar(e);
      if (n) {
        const t = "function" == typeof this._options.getInjections ? this._options.getInjections(e) : void 0;
        this._syncRegistry.addGrammar(n, t);
      }
    }
    addGrammar(e, n = [], t = 0, a = null) {
      return this._syncRegistry.addGrammar(e, n), this._grammarForScopeName(e.scopeName, t, a);
    }
    _grammarForScopeName(e, n = 0, t = null, a = null, r = null) {
      return this._syncRegistry.grammarForScopeName(e, n, t, a, r);
    }
  },
  INITIAL = StateStackImpl.NULL;
function resolveColorReplacements(e, n) {
  const t = "string" == typeof e ? {} : {
      ...e.colorReplacements
    },
    a = "string" == typeof e ? e : e.name;
  for (const [e, r] of Object.entries(n?.colorReplacements || {})) "string" == typeof r ? t[e] = r : e === a && Object.assign(t, r);
  return t;
}
function applyColorReplacements(e, n) {
  return e && n?.[e?.toLowerCase()] || e;
}
function toArray(e) {
  return Array.isArray(e) ? e : [e];
}
async function normalizeGetter(e) {
  return Promise.resolve("function" == typeof e ? e() : e).then(e => e.default || e);
}
function isPlainLang(e) {
  return !e || ["plaintext", "txt", "text", "plain"].includes(e);
}
function isSpecialLang(e) {
  return "ansi" === e || isPlainLang(e);
}
function isNoneTheme(e) {
  return "none" === e;
}
function isSpecialTheme(e) {
  return isNoneTheme(e);
}
function splitLines(e, n = !1) {
  if (0 === e.length) return [["", 0]];
  const t = e.split(/(\r?\n)/g);
  let a = 0;
  const r = [];
  for (let e = 0; e < t.length; e += 2) {
    const s = n ? t[e] + (t[e + 1] || "") : t[e];
    r.push([s, a]), a += t[e].length, a += t[e + 1]?.length || 0;
  }
  return r;
}
var VSCODE_FALLBACK_EDITOR_FG = {
    light: "#333333",
    dark: "#bbbbbb"
  },
  VSCODE_FALLBACK_EDITOR_BG = {
    light: "#fffffe",
    dark: "#1e1e1e"
  },
  RESOLVED_KEY = "__shiki_resolved";
function normalizeTheme(e) {
  if (e?.[RESOLVED_KEY]) return e;
  const n = {
    ...e
  };
  n.tokenColors && !n.settings && (n.settings = n.tokenColors, delete n.tokenColors), n.type ||= "dark", n.colorReplacements = {
    ...n.colorReplacements
  }, n.settings ||= [];
  let {
    bg: t,
    fg: a
  } = n;
  if (!t || !a) {
    const e = n.settings ? n.settings.find(e => !e.name && !e.scope) : void 0;
    e?.settings?.foreground && (a = e.settings.foreground), e?.settings?.background && (t = e.settings.background), !a && n?.colors?.["editor.foreground"] && (a = n.colors["editor.foreground"]), !t && n?.colors?.["editor.background"] && (t = n.colors["editor.background"]), a || (a = "light" === n.type ? VSCODE_FALLBACK_EDITOR_FG.light : VSCODE_FALLBACK_EDITOR_FG.dark), t || (t = "light" === n.type ? VSCODE_FALLBACK_EDITOR_BG.light : VSCODE_FALLBACK_EDITOR_BG.dark), n.fg = a, n.bg = t;
  }
  n.settings[0] && n.settings[0].settings && !n.settings[0].scope || n.settings.unshift({
    settings: {
      foreground: n.fg,
      background: n.bg
    }
  });
  let r = 0;
  const s = new Map();
  function i(e) {
    if (s.has(e)) return s.get(e);
    r += 1;
    const t = `#${r.toString(16).padStart(8, "0").toLowerCase()}`;
    return n.colorReplacements?.[`#${t}`] ? i(e) : (s.set(e, t), t);
  }
  n.settings = n.settings.map(e => {
    const t = e.settings?.foreground && !e.settings.foreground.startsWith("#"),
      a = e.settings?.background && !e.settings.background.startsWith("#");
    if (!t && !a) return e;
    const r = {
      ...e,
      settings: {
        ...e.settings
      }
    };
    if (t) {
      const t = i(e.settings.foreground);
      n.colorReplacements[t] = e.settings.foreground, r.settings.foreground = t;
    }
    if (a) {
      const t = i(e.settings.background);
      n.colorReplacements[t] = e.settings.background, r.settings.background = t;
    }
    return r;
  });
  for (const e of Object.keys(n.colors || {})) if (("editor.foreground" === e || "editor.background" === e || e.startsWith("terminal.ansi")) && !n.colors[e]?.startsWith("#")) {
    const t = i(n.colors[e]);
    n.colorReplacements[t] = n.colors[e], n.colors[e] = t;
  }
  return Object.defineProperty(n, RESOLVED_KEY, {
    enumerable: !1,
    writable: !1,
    value: !0
  }), n;
}
async function resolveLangs(e) {
  return Array.from(new Set((await Promise.all(e.filter(e => !isSpecialLang(e)).map(async e => await normalizeGetter(e).then(e => Array.isArray(e) ? e : [e])))).flat()));
}
async function resolveThemes(e) {
  return (await Promise.all(e.map(async e => isSpecialTheme(e) ? null : normalizeTheme(await normalizeGetter(e))))).filter(e => !!e);
}
function resolveLangAlias(e, n) {
  if (!n) return e;
  if (n[e]) {
    const t = new Set([e]);
    for (; n[e];) {
      if (e = n[e], t.has(e)) throw new ShikiError(`Circular alias \`${Array.from(t).join(" -> ")} -> ${e}\``);
      t.add(e);
    }
  }
  return e;
}
var Registry2 = class extends Registry {
    _resolvedThemes = new Map();
    _resolvedGrammars = new Map();
    _langMap = new Map();
    _langGraph = new Map();
    _textmateThemeCache = new WeakMap();
    _loadedThemesCache = null;
    _loadedLanguagesCache = null;
    constructor(e, n, t, a = {}) {
      super(e), this._resolver = e, this._themes = n, this._langs = t, this._alias = a, this._themes.map(e => this.loadTheme(e)), this.loadLanguages(this._langs);
    }
    getTheme(e) {
      return "string" == typeof e ? this._resolvedThemes.get(e) : this.loadTheme(e);
    }
    loadTheme(e) {
      const n = normalizeTheme(e);
      return n.name && (this._resolvedThemes.set(n.name, n), this._loadedThemesCache = null), n;
    }
    getLoadedThemes() {
      return this._loadedThemesCache || (this._loadedThemesCache = [...this._resolvedThemes.keys()]), this._loadedThemesCache;
    }
    setTheme(e) {
      let n = this._textmateThemeCache.get(e);
      n || (n = Theme.createFromRawTheme(e), this._textmateThemeCache.set(e, n)), this._syncRegistry.setTheme(n);
    }
    getGrammar(e) {
      return e = resolveLangAlias(e, this._alias), this._resolvedGrammars.get(e);
    }
    loadLanguage(e) {
      if (this.getGrammar(e.name)) return;
      const n = new Set([...this._langMap.values()].filter(n => n.embeddedLangsLazy?.includes(e.name)));
      this._resolver.addLanguage(e);
      const t = {
        balancedBracketSelectors: e.balancedBracketSelectors || ["*"],
        unbalancedBracketSelectors: e.unbalancedBracketSelectors || []
      };
      this._syncRegistry._rawGrammars.set(e.scopeName, e);
      const a = this.loadGrammarWithConfiguration(e.scopeName, 1, t);
      if (a.name = e.name, this._resolvedGrammars.set(e.name, a), e.aliases && e.aliases.forEach(n => {
        this._alias[n] = e.name;
      }), this._loadedLanguagesCache = null, n.size) for (const e of n) this._resolvedGrammars.delete(e.name), this._loadedLanguagesCache = null, this._syncRegistry?._injectionGrammars?.delete(e.scopeName), this._syncRegistry?._grammars?.delete(e.scopeName), this.loadLanguage(this._langMap.get(e.name));
    }
    dispose() {
      super.dispose(), this._resolvedThemes.clear(), this._resolvedGrammars.clear(), this._langMap.clear(), this._langGraph.clear(), this._loadedThemesCache = null;
    }
    loadLanguages(e) {
      for (const n of e) this.resolveEmbeddedLanguages(n);
      const n = Array.from(this._langGraph.entries()),
        t = n.filter(([e, n]) => !n);
      if (t.length) {
        const e = n.filter(([e, n]) => !!n && (n.embeddedLanguages || n.embeddedLangs)?.some(e => t.map(([e]) => e).includes(e))).filter(e => !t.includes(e));
        throw new ShikiError(`Missing languages ${t.map(([e]) => `\`${e}\``).join(", ")}, required by ${e.map(([e]) => `\`${e}\``).join(", ")}`);
      }
      for (const [e, t] of n) this._resolver.addLanguage(t);
      for (const [e, t] of n) this.loadLanguage(t);
    }
    getLoadedLanguages() {
      return this._loadedLanguagesCache || (this._loadedLanguagesCache = [...new Set([...this._resolvedGrammars.keys(), ...Object.keys(this._alias)])]), this._loadedLanguagesCache;
    }
    resolveEmbeddedLanguages(e) {
      this._langMap.set(e.name, e), this._langGraph.set(e.name, e);
      const n = e.embeddedLanguages ?? e.embeddedLangs;
      if (n) for (const e of n) this._langGraph.set(e, this._langMap.get(e));
    }
  },
  Resolver = class {
    _langs = new Map();
    _scopeToLang = new Map();
    _injections = new Map();
    _onigLib;
    constructor(e, n) {
      this._onigLib = {
        createOnigScanner: n => e.createScanner(n),
        createOnigString: n => e.createString(n)
      }, n.forEach(e => this.addLanguage(e));
    }
    get onigLib() {
      return this._onigLib;
    }
    getLangRegistration(e) {
      return this._langs.get(e);
    }
    loadGrammar(e) {
      return this._scopeToLang.get(e);
    }
    addLanguage(e) {
      this._langs.set(e.name, e), e.aliases && e.aliases.forEach(n => {
        this._langs.set(n, e);
      }), this._scopeToLang.set(e.scopeName, e), e.injectTo && e.injectTo.forEach(n => {
        this._injections.get(n) || this._injections.set(n, []), this._injections.get(n).push(e.scopeName);
      });
    }
    getInjections(e) {
      const n = e.split(".");
      let t = [];
      for (let e = 1; e <= n.length; e++) {
        const a = n.slice(0, e).join(".");
        t = [...t, ...(this._injections.get(a) || [])];
      }
      return t;
    }
  },
  instancesCount = 0;
function createShikiPrimitive(e) {
  instancesCount += 1, !1 !== e.warnings && instancesCount >= 10 && instancesCount % 10 == 0 && console.warn(`[Shiki] ${instancesCount} instances have been created. Shiki is supposed to be used as a singleton, consider refactoring your code to cache your highlighter instance; Or call \`highlighter.dispose()\` to release unused instances.`);
  let n = !1;
  if (!e.engine) throw new ShikiError("`engine` option is required for synchronous mode");
  const t = (e.langs || []).flat(1),
    a = (e.themes || []).flat(1).map(normalizeTheme),
    r = new Registry2(new Resolver(e.engine, t), a, t, e.langAlias);
  let s;
  function i(e) {
    if ("none" === e) return {
      bg: "",
      fg: "",
      name: "none",
      settings: [],
      type: "dark"
    };
    c();
    const n = r.getTheme(e);
    if (!n) throw new ShikiError(`Theme \`${e}\` not found, you may need to load it first`);
    return n;
  }
  function o(...e) {
    c(), r.loadLanguages(e.flat(1));
  }
  function l(...e) {
    c();
    for (const n of e.flat(1)) r.loadTheme(n);
  }
  function c() {
    if (n) throw new ShikiError("Shiki instance has been disposed");
  }
  function u() {
    n || (n = !0, r.dispose(), instancesCount -= 1);
  }
  return {
    setTheme: function (e) {
      c();
      const n = i(e);
      return s !== e && (r.setTheme(n), s = e), {
        theme: n,
        colorMap: r.getColorMap()
      };
    },
    getTheme: i,
    getLanguage: function (e) {
      c();
      const n = r.getGrammar("string" == typeof e ? e : e.name);
      if (!n) throw new ShikiError(`Language \`${e}\` not found, you may need to load it first`);
      return n;
    },
    getLoadedThemes: function () {
      return c(), r.getLoadedThemes();
    },
    getLoadedLanguages: function () {
      return c(), r.getLoadedLanguages();
    },
    resolveLangAlias: function (n) {
      return resolveLangAlias(n, e.langAlias);
    },
    loadLanguage: async function (...e) {
      return o(await resolveLangs(e));
    },
    loadLanguageSync: o,
    loadTheme: async function (...e) {
      return c(), l(await resolveThemes(e));
    },
    loadThemeSync: l,
    dispose: u,
    [Symbol.dispose]: u
  };
}
var _grammarStateMap = new WeakMap();
function setLastGrammarStateToMap(e, n) {
  _grammarStateMap.set(e, n);
}
function getLastGrammarStateFromMap(e) {
  return _grammarStateMap.get(e);
}
var GrammarState = class e {
  _stacks = {};
  lang;
  get themes() {
    return Object.keys(this._stacks);
  }
  get theme() {
    return this.themes[0];
  }
  get _stack() {
    return this._stacks[this.theme];
  }
  static initial(n, t) {
    return new e(Object.fromEntries(toArray(t).map(e => [e, INITIAL])), n);
  }
  constructor(...e) {
    if (2 === e.length) {
      const [n, t] = e;
      this.lang = t, this._stacks = n;
    } else {
      const [n, t, a] = e;
      this.lang = t, this._stacks = {
        [a]: n
      };
    }
  }
  getInternalStack(e = this.theme) {
    return this._stacks[e];
  }
  getScopes(e = this.theme) {
    return getScopes(this._stacks[e]);
  }
  toJSON() {
    return {
      lang: this.lang,
      theme: this.theme,
      themes: this.themes,
      scopes: this.getScopes()
    };
  }
};
function getScopes(e) {
  const n = [],
    t = new Set();
  return function e(a) {
    if (t.has(a)) return;
    t.add(a);
    const r = a?.nameScopesList?.scopeName;
    r && n.push(r), a.parent && e(a.parent);
  }(e), n;
}
function getGrammarStack(e, n) {
  if (!(e instanceof GrammarState)) throw new ShikiError("Invalid grammar state");
  return e.getInternalStack(n);
}
function codeToTokensBase(e, n, t = {}) {
  const {
    theme: a = e.getLoadedThemes()[0]
  } = t;
  if (isPlainLang(e.resolveLangAlias(t.lang || "text")) || isNoneTheme(a)) return splitLines(n).map(e => [{
    content: e[0],
    offset: e[1]
  }]);
  const {
      theme: r,
      colorMap: s
    } = e.setTheme(a),
    i = e.getLanguage(t.lang || "text");
  if (t.grammarState) {
    if (t.grammarState.lang !== i.name) throw new ShikiError(`Grammar state language "${t.grammarState.lang}" does not match highlight language "${i.name}"`);
    if (!t.grammarState.themes.includes(r.name)) throw new ShikiError(`Grammar state themes "${t.grammarState.themes}" do not contain highlight theme "${r.name}"`);
  }
  return tokenizeWithTheme(n, i, r, s, t);
}
function getLastGrammarState(...e) {
  if (2 === e.length) return getLastGrammarStateFromMap(e[1]);
  const [n, t, a = {}] = e,
    {
      lang: r = "text",
      theme: s = n.getLoadedThemes()[0]
    } = a;
  if (isPlainLang(r) || isNoneTheme(s)) throw new ShikiError("Plain language does not have grammar state");
  if ("ansi" === r) throw new ShikiError("ANSI language does not have grammar state");
  const {
      theme: i,
      colorMap: o
    } = n.setTheme(s),
    l = n.getLanguage(r);
  return new GrammarState(_tokenizeWithTheme(t, l, i, o, a).stateStack, l.name, i.name);
}
function tokenizeWithTheme(e, n, t, a, r) {
  const s = _tokenizeWithTheme(e, n, t, a, r),
    i = new GrammarState(s.stateStack, n.name, t.name);
  return setLastGrammarStateToMap(s.tokens, i), s.tokens;
}
function _tokenizeWithTheme(e, n, t, a, r) {
  const s = resolveColorReplacements(t, r),
    {
      tokenizeMaxLineLength: i = 0,
      tokenizeTimeLimit: o = 500
    } = r,
    l = splitLines(e);
  let c = r.grammarState ? getGrammarStack(r.grammarState, t.name) ?? INITIAL : null != r.grammarContextCode ? _tokenizeWithTheme(r.grammarContextCode, n, t, a, {
      ...r,
      grammarState: void 0,
      grammarContextCode: void 0
    }).stateStack : INITIAL,
    u = [];
  const p = [];
  for (let e = 0, d = l.length; e < d; e++) {
    const [d, m] = l[e];
    if ("" === d) {
      u = [], p.push([]);
      continue;
    }
    if (i > 0 && d.length >= i) {
      u = [], p.push([{
        content: d,
        offset: m,
        color: "",
        fontStyle: 0
      }]);
      continue;
    }
    let g, h, b;
    r.includeExplanation && (g = n.tokenizeLine(d, c, o), h = g.tokens, b = 0);
    const f = n.tokenizeLine2(d, c, o),
      y = f.tokens.length / 2;
    for (let e = 0; e < y; e++) {
      const n = f.tokens[2 * e],
        i = e + 1 < y ? f.tokens[2 * e + 2] : d.length;
      if (n === i) continue;
      const o = f.tokens[2 * e + 1],
        l = applyColorReplacements(a[EncodedTokenMetadata.getForeground(o)], s),
        c = EncodedTokenMetadata.getFontStyle(o),
        p = {
          content: d.substring(n, i),
          offset: m + n,
          color: l,
          fontStyle: c
        };
      if (r.includeExplanation) {
        const e = [];
        if ("scopeName" !== r.includeExplanation) for (const n of t.settings) {
          let t;
          switch (typeof n.scope) {
            case "string":
              t = n.scope.split(/,/).map(e => e.trim());
              break;
            case "object":
              t = n.scope;
              break;
            default:
              continue;
          }
          e.push({
            settings: n,
            selectors: t.map(e => e.split(/ /))
          });
        }
        p.explanation = [];
        let a = 0;
        for (; n + a < i;) {
          const n = h[b],
            t = d.substring(n.startIndex, n.endIndex);
          a += t.length, p.explanation.push({
            content: t,
            scopes: "scopeName" === r.includeExplanation ? explainThemeScopesNameOnly(n.scopes) : explainThemeScopesFull(e, n.scopes)
          }), b += 1;
        }
      }
      u.push(p);
    }
    p.push(u), u = [], c = f.ruleStack;
  }
  return {
    tokens: p,
    stateStack: c
  };
}
function explainThemeScopesNameOnly(e) {
  return e.map(e => ({
    scopeName: e
  }));
}
function explainThemeScopesFull(e, n) {
  const t = [];
  for (let a = 0, r = n.length; a < r; a++) {
    const r = n[a];
    t[a] = {
      scopeName: r,
      themeMatches: explainThemeScope(e, r, n.slice(0, a))
    };
  }
  return t;
}
function matchesOne(e, n) {
  return e === n || n.substring(0, e.length) === e && "." === n[e.length];
}
function matches(e, n, t) {
  if (!matchesOne(e[e.length - 1], n)) return !1;
  let a = e.length - 2,
    r = t.length - 1;
  for (; a >= 0 && r >= 0;) matchesOne(e[a], t[r]) && (a -= 1), r -= 1;
  return -1 === a;
}
function explainThemeScope(e, n, t) {
  const a = [];
  for (const {
    selectors: r,
    settings: s
  } of e) for (const e of r) if (matches(e, n, t)) {
    a.push(s);
    break;
  }
  return a;
}
function codeToTokensWithThemes(e, n, t, a = codeToTokensBase) {
  const r = Object.entries(t.themes).filter(e => e[1]).map(e => ({
      color: e[0],
      theme: e[1]
    })),
    s = r.map(r => {
      const s = a(e, n, {
        ...t,
        theme: r.theme
      });
      return {
        tokens: s,
        state: getLastGrammarStateFromMap(s),
        theme: "string" == typeof r.theme ? r.theme : r.theme.name
      };
    }),
    i = alignThemesTokenization(...s.map(e => e.tokens)),
    o = i[0].map((e, n) => e.map((e, a) => {
      const s = {
        content: e.content,
        variants: {},
        offset: e.offset
      };
      return "includeExplanation" in t && t.includeExplanation && (s.explanation = e.explanation), i.forEach((e, t) => {
        const {
          content: i,
          explanation: o,
          offset: l,
          ...c
        } = e[n][a];
        s.variants[r[t].color] = c;
      }), s;
    })),
    l = s[0].state ? new GrammarState(Object.fromEntries(s.map(e => [e.theme, e.state?.getInternalStack(e.theme)])), s[0].state.lang) : void 0;
  return l && setLastGrammarStateToMap(o, l), o;
}
function alignThemesTokenization(...e) {
  const n = e.map(() => []),
    t = e.length;
  for (let a = 0; a < e[0].length; a++) {
    const r = e.map(e => e[a]),
      s = n.map(() => []);
    n.forEach((e, n) => e.push(s[n]));
    const i = r.map(() => 0),
      o = r.map(e => e[0]);
    for (; o.every(e => e);) {
      const e = Math.min(...o.map(e => e.content.length));
      for (let n = 0; n < t; n++) {
        const t = o[n];
        t.content.length === e ? (s[n].push(t), i[n] += 1, o[n] = r[n][i[n]]) : (s[n].push({
          ...t,
          content: t.content.slice(0, e)
        }), o[n] = {
          ...t,
          content: t.content.slice(e),
          offset: t.offset + e
        });
      }
    }
  }
  return n;
}
var htmlVoidElements = ["area", "base", "basefont", "bgsound", "br", "col", "command", "embed", "frame", "hr", "image", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"],
  Schema = class {
    constructor(e, n, t) {
      this.normal = n, this.property = e, t && (this.space = t);
    }
  };
function merge(e, n) {
  const t = {},
    a = {};
  for (const n of e) Object.assign(t, n.property), Object.assign(a, n.normal);
  return new Schema(t, a, n);
}
function normalize(e) {
  return e.toLowerCase();
}
Schema.prototype.normal = {}, Schema.prototype.property = {}, Schema.prototype.space = void 0;
var Info = class {
  constructor(e, n) {
    this.attribute = n, this.property = e;
  }
};
Info.prototype.attribute = "", Info.prototype.booleanish = !1, Info.prototype.boolean = !1, Info.prototype.commaOrSpaceSeparated = !1, Info.prototype.commaSeparated = !1, Info.prototype.defined = !1, Info.prototype.mustUseProperty = !1, Info.prototype.number = !1, Info.prototype.overloadedBoolean = !1, Info.prototype.property = "", Info.prototype.spaceSeparated = !1, Info.prototype.space = void 0;
var types_exports = {};
__export(types_exports, {
  boolean: () => boolean,
  booleanish: () => booleanish,
  commaOrSpaceSeparated: () => commaOrSpaceSeparated,
  commaSeparated: () => commaSeparated,
  number: () => number,
  overloadedBoolean: () => overloadedBoolean,
  spaceSeparated: () => spaceSeparated
});
var powers = 0,
  boolean = increment(),
  booleanish = increment(),
  overloadedBoolean = increment(),
  number = increment(),
  spaceSeparated = increment(),
  commaSeparated = increment(),
  commaOrSpaceSeparated = increment();
function increment() {
  return 2 ** ++powers;
}
var checks = Object.keys(types_exports),
  DefinedInfo = class extends Info {
    constructor(e, n, t, a) {
      let r = -1;
      if (super(e, n), mark(this, "space", a), "number" == typeof t) for (; ++r < checks.length;) {
        const e = checks[r];
        mark(this, checks[r], (t & types_exports[e]) === types_exports[e]);
      }
    }
  };
function mark(e, n, t) {
  t && (e[n] = t);
}
function create(e) {
  const n = {},
    t = {};
  for (const [a, r] of Object.entries(e.properties)) {
    const s = new DefinedInfo(a, e.transform(e.attributes || {}, a), r, e.space);
    e.mustUseProperty && e.mustUseProperty.includes(a) && (s.mustUseProperty = !0), n[a] = s, t[normalize(a)] = a, t[normalize(s.attribute)] = a;
  }
  return new Schema(n, t, e.space);
}
DefinedInfo.prototype.defined = !0;
var aria = create({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: booleanish,
    ariaAutoComplete: null,
    ariaBusy: booleanish,
    ariaChecked: booleanish,
    ariaColCount: number,
    ariaColIndex: number,
    ariaColSpan: number,
    ariaControls: spaceSeparated,
    ariaCurrent: null,
    ariaDescribedBy: spaceSeparated,
    ariaDetails: null,
    ariaDisabled: booleanish,
    ariaDropEffect: spaceSeparated,
    ariaErrorMessage: null,
    ariaExpanded: booleanish,
    ariaFlowTo: spaceSeparated,
    ariaGrabbed: booleanish,
    ariaHasPopup: null,
    ariaHidden: booleanish,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: spaceSeparated,
    ariaLevel: number,
    ariaLive: null,
    ariaModal: booleanish,
    ariaMultiLine: booleanish,
    ariaMultiSelectable: booleanish,
    ariaOrientation: null,
    ariaOwns: spaceSeparated,
    ariaPlaceholder: null,
    ariaPosInSet: number,
    ariaPressed: booleanish,
    ariaReadOnly: booleanish,
    ariaRelevant: null,
    ariaRequired: booleanish,
    ariaRoleDescription: spaceSeparated,
    ariaRowCount: number,
    ariaRowIndex: number,
    ariaRowSpan: number,
    ariaSelected: booleanish,
    ariaSetSize: number,
    ariaSort: null,
    ariaValueMax: number,
    ariaValueMin: number,
    ariaValueNow: number,
    ariaValueText: null,
    role: null
  },
  transform: (e, n) => "role" === n ? n : "aria-" + n.slice(4).toLowerCase()
});
function caseSensitiveTransform(e, n) {
  return n in e ? e[n] : n;
}
function caseInsensitiveTransform(e, n) {
  return caseSensitiveTransform(e, n.toLowerCase());
}