var Rule = class {
    $location;
    id;
    _nameIsCapturing;
    _name;
    _contentNameIsCapturing;
    _contentName;
    constructor(e, n, t, a) {
      this.$location = e, this.id = n, this._name = t || null, this._nameIsCapturing = RegexSource.hasCaptures(this._name), this._contentName = a || null, this._contentNameIsCapturing = RegexSource.hasCaptures(this._contentName);
    }
    get debugName() {
      const e = this.$location ? `${basename(this.$location.filename)}:${this.$location.line}` : "unknown";
      return `${this.constructor.name}#${this.id} @ ${e}`;
    }
    getName(e, n) {
      return this._nameIsCapturing && null !== this._name && null !== e && null !== n ? RegexSource.replaceCaptures(this._name, e, n) : this._name;
    }
    getContentName(e, n) {
      return this._contentNameIsCapturing && null !== this._contentName ? RegexSource.replaceCaptures(this._contentName, e, n) : this._contentName;
    }
  },
  CaptureRule = class extends Rule {
    retokenizeCapturedWithRuleId;
    constructor(e, n, t, a, r) {
      super(e, n, t, a), this.retokenizeCapturedWithRuleId = r;
    }
    dispose() {}
    collectPatterns(e, n) {
      throw new Error("Not supported!");
    }
    compile(e, n) {
      throw new Error("Not supported!");
    }
    compileAG(e, n, t, a) {
      throw new Error("Not supported!");
    }
  },
  MatchRule = class extends Rule {
    _match;
    captures;
    _cachedCompiledPatterns;
    constructor(e, n, t, a, r) {
      super(e, n, t, null), this._match = new RegExpSource(a, this.id), this.captures = r, this._cachedCompiledPatterns = null;
    }
    dispose() {
      this._cachedCompiledPatterns && (this._cachedCompiledPatterns.dispose(), this._cachedCompiledPatterns = null);
    }
    get debugMatchRegExp() {
      return `${this._match.source}`;
    }
    collectPatterns(e, n) {
      n.push(this._match);
    }
    compile(e, n) {
      return this._getCachedCompiledPatterns(e).compile(e);
    }
    compileAG(e, n, t, a) {
      return this._getCachedCompiledPatterns(e).compileAG(e, t, a);
    }
    _getCachedCompiledPatterns(e) {
      return this._cachedCompiledPatterns || (this._cachedCompiledPatterns = new RegExpSourceList(), this.collectPatterns(e, this._cachedCompiledPatterns)), this._cachedCompiledPatterns;
    }
  },
  IncludeOnlyRule = class extends Rule {
    hasMissingPatterns;
    patterns;
    _cachedCompiledPatterns;
    constructor(e, n, t, a, r) {
      super(e, n, t, a), this.patterns = r.patterns, this.hasMissingPatterns = r.hasMissingPatterns, this._cachedCompiledPatterns = null;
    }
    dispose() {
      this._cachedCompiledPatterns && (this._cachedCompiledPatterns.dispose(), this._cachedCompiledPatterns = null);
    }
    collectPatterns(e, n) {
      for (const t of this.patterns) {
        e.getRule(t).collectPatterns(e, n);
      }
    }
    compile(e, n) {
      return this._getCachedCompiledPatterns(e).compile(e);
    }
    compileAG(e, n, t, a) {
      return this._getCachedCompiledPatterns(e).compileAG(e, t, a);
    }
    _getCachedCompiledPatterns(e) {
      return this._cachedCompiledPatterns || (this._cachedCompiledPatterns = new RegExpSourceList(), this.collectPatterns(e, this._cachedCompiledPatterns)), this._cachedCompiledPatterns;
    }
  },
  BeginEndRule = class extends Rule {
    _begin;
    beginCaptures;
    _end;
    endHasBackReferences;
    endCaptures;
    applyEndPatternLast;
    hasMissingPatterns;
    patterns;
    _cachedCompiledPatterns;
    constructor(e, n, t, a, r, s, i, o, l, c) {
      super(e, n, t, a), this._begin = new RegExpSource(r, this.id), this.beginCaptures = s, this._end = new RegExpSource(i || "￿", -1), this.endHasBackReferences = this._end.hasBackReferences, this.endCaptures = o, this.applyEndPatternLast = l || !1, this.patterns = c.patterns, this.hasMissingPatterns = c.hasMissingPatterns, this._cachedCompiledPatterns = null;
    }
    dispose() {
      this._cachedCompiledPatterns && (this._cachedCompiledPatterns.dispose(), this._cachedCompiledPatterns = null);
    }
    get debugBeginRegExp() {
      return `${this._begin.source}`;
    }
    get debugEndRegExp() {
      return `${this._end.source}`;
    }
    getEndWithResolvedBackReferences(e, n) {
      return this._end.resolveBackReferences(e, n);
    }
    collectPatterns(e, n) {
      n.push(this._begin);
    }
    compile(e, n) {
      return this._getCachedCompiledPatterns(e, n).compile(e);
    }
    compileAG(e, n, t, a) {
      return this._getCachedCompiledPatterns(e, n).compileAG(e, t, a);
    }
    _getCachedCompiledPatterns(e, n) {
      if (!this._cachedCompiledPatterns) {
        this._cachedCompiledPatterns = new RegExpSourceList();
        for (const n of this.patterns) {
          e.getRule(n).collectPatterns(e, this._cachedCompiledPatterns);
        }
        this.applyEndPatternLast ? this._cachedCompiledPatterns.push(this._end.hasBackReferences ? this._end.clone() : this._end) : this._cachedCompiledPatterns.unshift(this._end.hasBackReferences ? this._end.clone() : this._end);
      }
      return this._end.hasBackReferences && (this.applyEndPatternLast ? this._cachedCompiledPatterns.setSource(this._cachedCompiledPatterns.length() - 1, n) : this._cachedCompiledPatterns.setSource(0, n)), this._cachedCompiledPatterns;
    }
  },
  BeginWhileRule = class extends Rule {
    _begin;
    beginCaptures;
    whileCaptures;
    _while;
    whileHasBackReferences;
    hasMissingPatterns;
    patterns;
    _cachedCompiledPatterns;
    _cachedCompiledWhilePatterns;
    constructor(e, n, t, a, r, s, i, o, l) {
      super(e, n, t, a), this._begin = new RegExpSource(r, this.id), this.beginCaptures = s, this.whileCaptures = o, this._while = new RegExpSource(i, whileRuleId), this.whileHasBackReferences = this._while.hasBackReferences, this.patterns = l.patterns, this.hasMissingPatterns = l.hasMissingPatterns, this._cachedCompiledPatterns = null, this._cachedCompiledWhilePatterns = null;
    }
    dispose() {
      this._cachedCompiledPatterns && (this._cachedCompiledPatterns.dispose(), this._cachedCompiledPatterns = null), this._cachedCompiledWhilePatterns && (this._cachedCompiledWhilePatterns.dispose(), this._cachedCompiledWhilePatterns = null);
    }
    get debugBeginRegExp() {
      return `${this._begin.source}`;
    }
    get debugWhileRegExp() {
      return `${this._while.source}`;
    }
    getWhileWithResolvedBackReferences(e, n) {
      return this._while.resolveBackReferences(e, n);
    }
    collectPatterns(e, n) {
      n.push(this._begin);
    }
    compile(e, n) {
      return this._getCachedCompiledPatterns(e).compile(e);
    }
    compileAG(e, n, t, a) {
      return this._getCachedCompiledPatterns(e).compileAG(e, t, a);
    }
    _getCachedCompiledPatterns(e) {
      if (!this._cachedCompiledPatterns) {
        this._cachedCompiledPatterns = new RegExpSourceList();
        for (const n of this.patterns) {
          e.getRule(n).collectPatterns(e, this._cachedCompiledPatterns);
        }
      }
      return this._cachedCompiledPatterns;
    }
    compileWhile(e, n) {
      return this._getCachedCompiledWhilePatterns(e, n).compile(e);
    }
    compileWhileAG(e, n, t, a) {
      return this._getCachedCompiledWhilePatterns(e, n).compileAG(e, t, a);
    }
    _getCachedCompiledWhilePatterns(e, n) {
      return this._cachedCompiledWhilePatterns || (this._cachedCompiledWhilePatterns = new RegExpSourceList(), this._cachedCompiledWhilePatterns.push(this._while.hasBackReferences ? this._while.clone() : this._while)), this._while.hasBackReferences && this._cachedCompiledWhilePatterns.setSource(0, n || "￿"), this._cachedCompiledWhilePatterns;
    }
  },
  RuleFactory = class e {
    static createCaptureRule(e, n, t, a, r) {
      return e.registerRule(e => new CaptureRule(n, e, t, a, r));
    }
    static getCompiledRuleId(n, t, a) {
      return n.id || t.registerRule(r => {
        if (n.id = r, n.match) return new MatchRule(n.$vscodeTextmateLocation, n.id, n.name, n.match, e._compileCaptures(n.captures, t, a));
        if (void 0 === n.begin) {
          n.repository && (a = mergeObjects({}, a, n.repository));
          let r = n.patterns;
          return void 0 === r && n.include && (r = [{
            include: n.include
          }]), new IncludeOnlyRule(n.$vscodeTextmateLocation, n.id, n.name, n.contentName, e._compilePatterns(r, t, a));
        }
        return n.while ? new BeginWhileRule(n.$vscodeTextmateLocation, n.id, n.name, n.contentName, n.begin, e._compileCaptures(n.beginCaptures || n.captures, t, a), n.while, e._compileCaptures(n.whileCaptures || n.captures, t, a), e._compilePatterns(n.patterns, t, a)) : new BeginEndRule(n.$vscodeTextmateLocation, n.id, n.name, n.contentName, n.begin, e._compileCaptures(n.beginCaptures || n.captures, t, a), n.end, e._compileCaptures(n.endCaptures || n.captures, t, a), n.applyEndPatternLast, e._compilePatterns(n.patterns, t, a));
      }), n.id;
    }
    static _compileCaptures(n, t, a) {
      let r = [];
      if (n) {
        let s = 0;
        for (const e in n) {
          if ("$vscodeTextmateLocation" === e) continue;
          const n = parseInt(e, 10);
          n > s && (s = n);
        }
        for (let e = 0; e <= s; e++) r[e] = null;
        for (const s in n) {
          if ("$vscodeTextmateLocation" === s) continue;
          const i = parseInt(s, 10);
          let o = 0;
          n[s].patterns && (o = e.getCompiledRuleId(n[s], t, a)), r[i] = e.createCaptureRule(t, n[s].$vscodeTextmateLocation, n[s].name, n[s].contentName, o);
        }
      }
      return r;
    }
    static _compilePatterns(n, t, a) {
      let r = [];
      if (n) for (let s = 0, i = n.length; s < i; s++) {
        const i = n[s];
        let o = -1;
        if (i.include) {
          const n = parseInclude(i.include);
          switch (n.kind) {
            case 0:
            case 1:
              o = e.getCompiledRuleId(a[i.include], t, a);
              break;
            case 2:
              let r = a[n.ruleName];
              r && (o = e.getCompiledRuleId(r, t, a));
              break;
            case 3:
            case 4:
              const s = n.scopeName,
                l = 4 === n.kind ? n.ruleName : null,
                c = t.getExternalGrammar(s, a);
              if (c) if (l) {
                let n = c.repository[l];
                n && (o = e.getCompiledRuleId(n, t, c.repository));
              } else o = e.getCompiledRuleId(c.repository.$self, t, c.repository);
          }
        } else o = e.getCompiledRuleId(i, t, a);
        if (-1 !== o) {
          const e = t.getRule(o);
          let n = !1;
          if ((e instanceof IncludeOnlyRule || e instanceof BeginEndRule || e instanceof BeginWhileRule) && e.hasMissingPatterns && 0 === e.patterns.length && (n = !0), n) continue;
          r.push(o);
        }
      }
      return {
        patterns: r,
        hasMissingPatterns: (n ? n.length : 0) !== r.length
      };
    }
  },
  RegExpSource = class e {
    source;
    ruleId;
    hasAnchor;
    hasBackReferences;
    _anchorCache;
    constructor(e, n) {
      if (e && "string" == typeof e) {
        const n = e.length;
        let t = 0,
          a = [],
          r = !1;
        for (let s = 0; s < n; s++) {
          if ("\\" === e.charAt(s) && s + 1 < n) {
            const n = e.charAt(s + 1);
            "z" === n ? (a.push(e.substring(t, s)), a.push("$(?!\\n)(?<!\\n)"), t = s + 2) : "A" !== n && "G" !== n || (r = !0), s++;
          }
        }
        this.hasAnchor = r, 0 === t ? this.source = e : (a.push(e.substring(t, n)), this.source = a.join(""));
      } else this.hasAnchor = !1, this.source = e;
      this.hasAnchor ? this._anchorCache = this._buildAnchorCache() : this._anchorCache = null, this.ruleId = n, "string" == typeof this.source ? this.hasBackReferences = HAS_BACK_REFERENCES.test(this.source) : this.hasBackReferences = !1;
    }
    clone() {
      return new e(this.source, this.ruleId);
    }
    setSource(e) {
      this.source !== e && (this.source = e, this.hasAnchor && (this._anchorCache = this._buildAnchorCache()));
    }
    resolveBackReferences(e, n) {
      if ("string" != typeof this.source) throw new Error("This method should only be called if the source is a string");
      let t = n.map(n => e.substring(n.start, n.end));
      return BACK_REFERENCING_END.lastIndex = 0, this.source.replace(BACK_REFERENCING_END, (e, n) => escapeRegExpCharacters(t[parseInt(n, 10)] || ""));
    }
    _buildAnchorCache() {
      if ("string" != typeof this.source) throw new Error("This method should only be called if the source is a string");
      let e,
        n,
        t,
        a,
        r = [],
        s = [],
        i = [],
        o = [];
      for (e = 0, n = this.source.length; e < n; e++) t = this.source.charAt(e), r[e] = t, s[e] = t, i[e] = t, o[e] = t, "\\" === t && e + 1 < n && (a = this.source.charAt(e + 1), "A" === a ? (r[e + 1] = "￿", s[e + 1] = "￿", i[e + 1] = "A", o[e + 1] = "A") : "G" === a ? (r[e + 1] = "￿", s[e + 1] = "G", i[e + 1] = "￿", o[e + 1] = "G") : (r[e + 1] = a, s[e + 1] = a, i[e + 1] = a, o[e + 1] = a), e++);
      return {
        A0_G0: r.join(""),
        A0_G1: s.join(""),
        A1_G0: i.join(""),
        A1_G1: o.join("")
      };
    }
    resolveAnchors(e, n) {
      return this.hasAnchor && this._anchorCache && "string" == typeof this.source ? e ? n ? this._anchorCache.A1_G1 : this._anchorCache.A1_G0 : n ? this._anchorCache.A0_G1 : this._anchorCache.A0_G0 : this.source;
    }
  },
  RegExpSourceList = class {
    _items;
    _hasAnchors;
    _cached;
    _anchorCache;
    constructor() {
      this._items = [], this._hasAnchors = !1, this._cached = null, this._anchorCache = {
        A0_G0: null,
        A0_G1: null,
        A1_G0: null,
        A1_G1: null
      };
    }
    dispose() {
      this._disposeCaches();
    }
    _disposeCaches() {
      this._cached && (this._cached.dispose(), this._cached = null), this._anchorCache.A0_G0 && (this._anchorCache.A0_G0.dispose(), this._anchorCache.A0_G0 = null), this._anchorCache.A0_G1 && (this._anchorCache.A0_G1.dispose(), this._anchorCache.A0_G1 = null), this._anchorCache.A1_G0 && (this._anchorCache.A1_G0.dispose(), this._anchorCache.A1_G0 = null), this._anchorCache.A1_G1 && (this._anchorCache.A1_G1.dispose(), this._anchorCache.A1_G1 = null);
    }
    push(e) {
      this._items.push(e), this._hasAnchors = this._hasAnchors || e.hasAnchor;
    }
    unshift(e) {
      this._items.unshift(e), this._hasAnchors = this._hasAnchors || e.hasAnchor;
    }
    length() {
      return this._items.length;
    }
    setSource(e, n) {
      this._items[e].source !== n && (this._disposeCaches(), this._items[e].setSource(n));
    }
    compile(e) {
      if (!this._cached) {
        let n = this._items.map(e => e.source);
        this._cached = new CompiledRule(e, n, this._items.map(e => e.ruleId));
      }
      return this._cached;
    }
    compileAG(e, n, t) {
      return this._hasAnchors ? n ? t ? (this._anchorCache.A1_G1 || (this._anchorCache.A1_G1 = this._resolveAnchors(e, n, t)), this._anchorCache.A1_G1) : (this._anchorCache.A1_G0 || (this._anchorCache.A1_G0 = this._resolveAnchors(e, n, t)), this._anchorCache.A1_G0) : t ? (this._anchorCache.A0_G1 || (this._anchorCache.A0_G1 = this._resolveAnchors(e, n, t)), this._anchorCache.A0_G1) : (this._anchorCache.A0_G0 || (this._anchorCache.A0_G0 = this._resolveAnchors(e, n, t)), this._anchorCache.A0_G0) : this.compile(e);
    }
    _resolveAnchors(e, n, t) {
      let a = this._items.map(e => e.resolveAnchors(n, t));
      return new CompiledRule(e, a, this._items.map(e => e.ruleId));
    }
  },
  CompiledRule = class {
    constructor(e, n, t) {
      this.regExps = n, this.rules = t, this.scanner = e.createOnigScanner(n);
    }
    scanner;
    dispose() {
      "function" == typeof this.scanner.dispose && this.scanner.dispose();
    }
    toString() {
      const e = [];
      for (let n = 0, t = this.rules.length; n < t; n++) e.push("   - " + this.rules[n] + ": " + this.regExps[n]);
      return e.join("\n");
    }
    findNextMatchSync(e, n, t) {
      const a = this.scanner.findNextMatchSync(e, n, t);
      return a ? {
        ruleId: this.rules[a.index],
        captureIndices: a.captureIndices
      } : null;
    }
  },
  BasicScopeAttributes = class {
    constructor(e, n) {
      this.languageId = e, this.tokenType = n;
    }
  },
  BasicScopeAttributesProvider = class e {
    _defaultAttributes;
    _embeddedLanguagesMatcher;
    constructor(e, n) {
      this._defaultAttributes = new BasicScopeAttributes(e, 8), this._embeddedLanguagesMatcher = new ScopeMatcher(Object.entries(n || {}));
    }
    getDefaultAttributes() {
      return this._defaultAttributes;
    }
    getBasicScopeAttributes(n) {
      return null === n ? e._NULL_SCOPE_METADATA : this._getBasicScopeAttributes.get(n);
    }
    static _NULL_SCOPE_METADATA = new BasicScopeAttributes(0, 0);
    _getBasicScopeAttributes = new CachedFn(e => {
      const n = this._scopeToLanguage(e),
        t = this._toStandardTokenType(e);
      return new BasicScopeAttributes(n, t);
    });
    _scopeToLanguage(e) {
      return this._embeddedLanguagesMatcher.match(e) || 0;
    }
    _toStandardTokenType(n) {
      const t = n.match(e.STANDARD_TOKEN_TYPE_REGEXP);
      if (!t) return 8;
      switch (t[1]) {
        case "comment":
          return 1;
        case "string":
          return 2;
        case "regex":
          return 3;
        case "meta.embedded":
          return 0;
      }
      throw new Error("Unexpected match for standard token type!");
    }
    static STANDARD_TOKEN_TYPE_REGEXP = /\b(comment|string|regex|meta\.embedded)\b/;
  },
  ScopeMatcher = class {
    values;
    scopesRegExp;
    constructor(e) {
      if (0 === e.length) this.values = null, this.scopesRegExp = null;else {
        this.values = new Map(e);
        const n = e.map(([e, n]) => escapeRegExpCharacters(e));
        n.sort(), n.reverse(), this.scopesRegExp = new RegExp(`^((${n.join(")|(")}))($|\\.)`, "");
      }
    }
    match(e) {
      if (!this.scopesRegExp) return;
      const n = e.match(this.scopesRegExp);
      return n ? this.values.get(n[1]) : void 0;
    }
  },
  DebugFlags = {
    InDebugMode: "undefined" != typeof process && !!process.env.VSCODE_TEXTMATE_DEBUG
  },
  UseOnigurumaFindOptions = !1,
  TokenizeStringResult = class {
    constructor(e, n) {
      this.stack = e, this.stoppedEarly = n;
    }
  };
function _tokenizeString(e, n, t, a, r, s, i, o) {
  const l = n.content.length;
  let c = !1,
    u = -1;
  if (i) {
    const i = _checkWhileConditions(e, n, t, a, r, s);
    r = i.stack, a = i.linePos, t = i.isFirstLine, u = i.anchorPosition;
  }
  const p = Date.now();
  for (; !c;) {
    if (0 !== o) {
      if (Date.now() - p > o) return new TokenizeStringResult(r, !0);
    }
    d();
  }
  return new TokenizeStringResult(r, !1);
  function d() {
    const i = matchRuleOrInjections(e, n, t, a, r, u);
    if (!i) return s.produce(r, l), void (c = !0);
    const o = i.captureIndices,
      p = i.matchedRuleId,
      d = !!(o && o.length > 0) && o[0].end > a;
    if (p === endRuleId) {
      const i = r.getRule(e);
      0, s.produce(r, o[0].start), r = r.withContentNameScopesList(r.nameScopesList), handleCaptures(e, n, t, r, s, i.endCaptures, o), s.produce(r, o[0].end);
      const p = r;
      if (r = r.parent, u = p.getAnchorPos(), !d && p.getEnterPos() === a) return r = p, s.produce(r, l), void (c = !0);
    } else {
      const i = e.getRule(p);
      s.produce(r, o[0].start);
      const m = r,
        g = i.getName(n.content, o),
        h = r.contentNameScopesList.pushAttributed(g, e);
      if (r = r.push(p, a, u, o[0].end === l, null, h, h), i instanceof BeginEndRule) {
        const a = i;
        0, handleCaptures(e, n, t, r, s, a.beginCaptures, o), s.produce(r, o[0].end), u = o[0].end;
        const p = a.getContentName(n.content, o),
          g = h.pushAttributed(p, e);
        if (r = r.withContentNameScopesList(g), a.endHasBackReferences && (r = r.withEndRule(a.getEndWithResolvedBackReferences(n.content, o))), !d && m.hasSameRuleAs(r)) return r = r.pop(), s.produce(r, l), void (c = !0);
      } else if (i instanceof BeginWhileRule) {
        const a = i;
        0, handleCaptures(e, n, t, r, s, a.beginCaptures, o), s.produce(r, o[0].end), u = o[0].end;
        const p = a.getContentName(n.content, o),
          g = h.pushAttributed(p, e);
        if (r = r.withContentNameScopesList(g), a.whileHasBackReferences && (r = r.withEndRule(a.getWhileWithResolvedBackReferences(n.content, o))), !d && m.hasSameRuleAs(r)) return r = r.pop(), s.produce(r, l), void (c = !0);
      } else {
        const a = i;
        if (handleCaptures(e, n, t, r, s, a.captures, o), s.produce(r, o[0].end), r = r.pop(), !d) return r = r.safePop(), s.produce(r, l), void (c = !0);
      }
    }
    o[0].end > a && (a = o[0].end, t = !1);
  }
}
function _checkWhileConditions(e, n, t, a, r, s) {
  let i = r.beginRuleCapturedEOL ? 0 : -1;
  const o = [];
  for (let n = r; n; n = n.pop()) {
    const t = n.getRule(e);
    t instanceof BeginWhileRule && o.push({
      rule: t,
      stack: n
    });
  }
  for (let l = o.pop(); l; l = o.pop()) {
    const {
        ruleScanner: o,
        findOptions: c
      } = prepareRuleWhileSearch(l.rule, e, l.stack.endRule, t, a === i),
      u = o.findNextMatchSync(n, a, c);
    if (!u) {
      0, r = l.stack.pop();
      break;
    }
    if (u.ruleId !== whileRuleId) {
      r = l.stack.pop();
      break;
    }
    u.captureIndices && u.captureIndices.length && (s.produce(l.stack, u.captureIndices[0].start), handleCaptures(e, n, t, l.stack, s, l.rule.whileCaptures, u.captureIndices), s.produce(l.stack, u.captureIndices[0].end), i = u.captureIndices[0].end, u.captureIndices[0].end > a && (a = u.captureIndices[0].end, t = !1));
  }
  return {
    stack: r,
    linePos: a,
    anchorPosition: i,
    isFirstLine: t
  };
}
function matchRuleOrInjections(e, n, t, a, r, s) {
  const i = matchRule(e, n, t, a, r, s),
    o = e.getInjections();
  if (0 === o.length) return i;
  const l = matchInjections(o, e, n, t, a, r, s);
  if (!l) return i;
  if (!i) return l;
  const c = i.captureIndices[0].start,
    u = l.captureIndices[0].start;
  return u < c || l.priorityMatch && u === c ? l : i;
}
function matchRule(e, n, t, a, r, s) {
  const i = r.getRule(e),
    {
      ruleScanner: o,
      findOptions: l
    } = prepareRuleSearch(i, e, r.endRule, t, a === s),
    c = o.findNextMatchSync(n, a, l);
  return c ? {
    captureIndices: c.captureIndices,
    matchedRuleId: c.ruleId
  } : null;
}
function matchInjections(e, n, t, a, r, s, i) {
  let o,
    l = Number.MAX_VALUE,
    c = null,
    u = 0;
  const p = s.contentNameScopesList.getScopeNames();
  for (let s = 0, d = e.length; s < d; s++) {
    const d = e[s];
    if (!d.matcher(p)) continue;
    const m = n.getRule(d.ruleId),
      {
        ruleScanner: g,
        findOptions: h
      } = prepareRuleSearch(m, n, null, a, r === i),
      b = g.findNextMatchSync(t, r, h);
    if (!b) continue;
    0;
    const f = b.captureIndices[0].start;
    if (!(f >= l) && (l = f, c = b.captureIndices, o = b.ruleId, u = d.priority, l === r)) break;
  }
  return c ? {
    priorityMatch: -1 === u,
    captureIndices: c,
    matchedRuleId: o
  } : null;
}
function prepareRuleSearch(e, n, t, a, r) {
  if (UseOnigurumaFindOptions) {
    return {
      ruleScanner: e.compile(n, t),
      findOptions: getFindOptions(a, r)
    };
  }
  return {
    ruleScanner: e.compileAG(n, t, a, r),
    findOptions: 0
  };
}
function prepareRuleWhileSearch(e, n, t, a, r) {
  if (UseOnigurumaFindOptions) {
    return {
      ruleScanner: e.compileWhile(n, t),
      findOptions: getFindOptions(a, r)
    };
  }
  return {
    ruleScanner: e.compileWhileAG(n, t, a, r),
    findOptions: 0
  };
}
function getFindOptions(e, n) {
  let t = 0;
  return e || (t |= 1), n || (t |= 4), t;
}
function handleCaptures(e, n, t, a, r, s, i) {
  if (0 === s.length) return;
  const o = n.content,
    l = Math.min(s.length, i.length),
    c = [],
    u = i[0].end;
  for (let n = 0; n < l; n++) {
    const l = s[n];
    if (null === l) continue;
    const p = i[n];
    if (0 === p.length) continue;
    if (p.start > u) break;
    for (; c.length > 0 && c[c.length - 1].endPos <= p.start;) r.produceFromScopes(c[c.length - 1].scopes, c[c.length - 1].endPos), c.pop();
    if (c.length > 0 ? r.produceFromScopes(c[c.length - 1].scopes, p.start) : r.produce(a, p.start), l.retokenizeCapturedWithRuleId) {
      const n = l.getName(o, i),
        s = a.contentNameScopesList.pushAttributed(n, e),
        c = l.getContentName(o, i),
        u = s.pushAttributed(c, e),
        d = a.push(l.retokenizeCapturedWithRuleId, p.start, -1, !1, null, s, u),
        m = e.createOnigString(o.substring(0, p.end));
      _tokenizeString(e, m, t && 0 === p.start, p.start, d, r, !1, 0), disposeOnigString(m);
      continue;
    }
    const d = l.getName(o, i);
    if (null !== d) {
      const n = (c.length > 0 ? c[c.length - 1].scopes : a.contentNameScopesList).pushAttributed(d, e);
      c.push(new LocalStackElement(n, p.end));
    }
  }
  for (; c.length > 0;) r.produceFromScopes(c[c.length - 1].scopes, c[c.length - 1].endPos), c.pop();
}
var LocalStackElement = class {
  scopes;
  endPos;
  constructor(e, n) {
    this.scopes = e, this.endPos = n;
  }
};
function createGrammar(e, n, t, a, r, s, i, o) {
  return new Grammar(e, n, t, a, r, s, i, o);
}
function collectInjections(e, n, t, a, r) {
  const s = createMatchers(n, nameMatcher),
    i = RuleFactory.getCompiledRuleId(t, a, r.repository);
  for (const t of s) e.push({
    debugSelector: n,
    matcher: t.matcher,
    ruleId: i,
    grammar: r,
    priority: t.priority
  });
}
function nameMatcher(e, n) {
  if (n.length < e.length) return !1;
  let t = 0;
  return e.every(e => {
    for (let a = t; a < n.length; a++) if (scopesAreMatching(n[a], e)) return t = a + 1, !0;
    return !1;
  });
}
function scopesAreMatching(e, n) {
  if (!e) return !1;
  if (e === n) return !0;
  const t = n.length;
  return e.length > t && e.substr(0, t) === n && "." === e[t];
}
var Grammar = class {
  constructor(e, n, t, a, r, s, i, o) {
    if (this._rootScopeName = e, this.balancedBracketSelectors = s, this._onigLib = o, this._basicScopeAttributesProvider = new BasicScopeAttributesProvider(t, a), this._rootId = -1, this._lastRuleId = 0, this._ruleId2desc = [null], this._includedGrammars = {}, this._grammarRepository = i, this._grammar = initGrammar(n, null), this._injections = null, this._tokenTypeMatchers = [], r) for (const e of Object.keys(r)) {
      const n = createMatchers(e, nameMatcher);
      for (const t of n) this._tokenTypeMatchers.push({
        matcher: t.matcher,
        type: r[e]
      });
    }
  }
  _rootId;
  _lastRuleId;
  _ruleId2desc;
  _includedGrammars;
  _grammarRepository;
  _grammar;
  _injections;
  _basicScopeAttributesProvider;
  _tokenTypeMatchers;
  get themeProvider() {
    return this._grammarRepository;
  }
  dispose() {
    for (const e of this._ruleId2desc) e && e.dispose();
  }
  createOnigScanner(e) {
    return this._onigLib.createOnigScanner(e);
  }
  createOnigString(e) {
    return this._onigLib.createOnigString(e);
  }
  getMetadataForScope(e) {
    return this._basicScopeAttributesProvider.getBasicScopeAttributes(e);
  }
  _collectInjections() {
    const e = e => e === this._rootScopeName ? this._grammar : this.getExternalGrammar(e),
      n = [],
      t = this._rootScopeName,
      a = e(t);
    if (a) {
      const e = a.injections;
      if (e) for (let t in e) collectInjections(n, t, e[t], this, a);
      const r = this._grammarRepository.injections(t);
      r && r.forEach(e => {
        const t = this.getExternalGrammar(e);
        if (t) {
          const e = t.injectionSelector;
          e && collectInjections(n, e, t, this, t);
        }
      });
    }
    return n.sort((e, n) => e.priority - n.priority), n;
  }
  getInjections() {
    return null === this._injections && (this._injections = this._collectInjections()), this._injections;
  }
  registerRule(e) {
    const n = ++this._lastRuleId,
      t = e(ruleIdFromNumber(n));
    return this._ruleId2desc[n] = t, t;
  }
  getRule(e) {
    return this._ruleId2desc[ruleIdToNumber(e)];
  }
  getExternalGrammar(e, n) {
    if (this._includedGrammars[e]) return this._includedGrammars[e];
    if (this._grammarRepository) {
      const t = this._grammarRepository.lookup(e);
      if (t) return this._includedGrammars[e] = initGrammar(t, n && n.$base), this._includedGrammars[e];
    }
  }
  tokenizeLine(e, n, t = 0) {
    const a = this._tokenize(e, n, !1, t);
    return {
      tokens: a.lineTokens.getResult(a.ruleStack, a.lineLength),
      ruleStack: a.ruleStack,
      stoppedEarly: a.stoppedEarly
    };
  }
  tokenizeLine2(e, n, t = 0) {
    const a = this._tokenize(e, n, !0, t);
    return {
      tokens: a.lineTokens.getBinaryResult(a.ruleStack, a.lineLength),
      ruleStack: a.ruleStack,
      stoppedEarly: a.stoppedEarly
    };
  }
  _tokenize(e, n, t, a) {
    let r;
    if (-1 === this._rootId && (this._rootId = RuleFactory.getCompiledRuleId(this._grammar.repository.$self, this, this._grammar.repository), this.getInjections()), n && n !== StateStackImpl.NULL) r = !1, n.reset();else {
      r = !0;
      const e = this._basicScopeAttributesProvider.getDefaultAttributes(),
        t = this.themeProvider.getDefaults(),
        a = EncodedTokenMetadata.set(0, e.languageId, e.tokenType, null, t.fontStyle, t.foregroundId, t.backgroundId),
        s = this.getRule(this._rootId).getName(null, null);
      let i;
      i = s ? AttributedScopeStack.createRootAndLookUpScopeName(s, a, this) : AttributedScopeStack.createRoot("unknown", a), n = new StateStackImpl(null, this._rootId, -1, -1, !1, null, i, i);
    }
    e += "\n";
    const s = this.createOnigString(e),
      i = s.content.length,
      o = new LineTokens(t, e, this._tokenTypeMatchers, this.balancedBracketSelectors),
      l = _tokenizeString(this, s, r, 0, n, o, !0, a);
    return disposeOnigString(s), {
      lineLength: i,
      lineTokens: o,
      ruleStack: l.stack,
      stoppedEarly: l.stoppedEarly
    };
  }
};
function initGrammar(e, n) {
  return (e = clone(e)).repository = e.repository || {}, e.repository.$self = {
    $vscodeTextmateLocation: e.$vscodeTextmateLocation,
    patterns: e.patterns,
    name: e.scopeName
  }, e.repository.$base = n || e.repository.$self, e;
}