function clone(e) {
  return doClone(e);
}
function doClone(e) {
  return Array.isArray(e) ? cloneArray(e) : e instanceof RegExp ? e : "object" == typeof e ? cloneObj(e) : e;
}
function cloneArray(e) {
  let n = [];
  for (let t = 0, a = e.length; t < a; t++) n[t] = doClone(e[t]);
  return n;
}
function cloneObj(e) {
  let n = {};
  for (let t in e) n[t] = doClone(e[t]);
  return n;
}
function mergeObjects(e, ...n) {
  return n.forEach(n => {
    for (let t in n) e[t] = n[t];
  }), e;
}
function basename(e) {
  const n = ~e.lastIndexOf("/") || ~e.lastIndexOf("\\");
  return 0 === n ? e : ~n == e.length - 1 ? basename(e.substring(0, e.length - 1)) : e.substr(1 + ~n);
}
var CAPTURING_REGEX_SOURCE = /\$(\d+)|\${(\d+):\/(downcase|upcase)}/g,
  RegexSource = class {
    static hasCaptures(e) {
      return null !== e && (CAPTURING_REGEX_SOURCE.lastIndex = 0, CAPTURING_REGEX_SOURCE.test(e));
    }
    static replaceCaptures(e, n, t) {
      return e.replace(CAPTURING_REGEX_SOURCE, (e, a, r, s) => {
        let i = t[parseInt(a || r, 10)];
        if (!i) return e;
        {
          let e = n.substring(i.start, i.end);
          for (; "." === e[0];) e = e.substring(1);
          switch (s) {
            case "downcase":
              return e.toLowerCase();
            case "upcase":
              return e.toUpperCase();
            default:
              return e;
          }
        }
      });
    }
  };
function strcmp(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function strArrCmp(e, n) {
  if (null === e && null === n) return 0;
  if (!e) return -1;
  if (!n) return 1;
  let t = e.length,
    a = n.length;
  if (t === a) {
    for (let a = 0; a < t; a++) {
      let t = strcmp(e[a], n[a]);
      if (0 !== t) return t;
    }
    return 0;
  }
  return t - a;
}
function isValidHexColor(e) {
  return !!/^#[0-9a-f]{6}$/i.test(e) || !!/^#[0-9a-f]{8}$/i.test(e) || !!/^#[0-9a-f]{3}$/i.test(e) || !!/^#[0-9a-f]{4}$/i.test(e);
}
function escapeRegExpCharacters(e) {
  return e.replace(/[\-\\\{\}\*\+\?\|\^\$\.\,\[\]\(\)\#\s]/g, "\\$&");
}
var CachedFn = class {
    constructor(e) {
      this.fn = e;
    }
    cache = new Map();
    get(e) {
      if (this.cache.has(e)) return this.cache.get(e);
      const n = this.fn(e);
      return this.cache.set(e, n), n;
    }
  },
  Theme = class {
    constructor(e, n, t) {
      this._colorMap = e, this._defaults = n, this._root = t;
    }
    static createFromRawTheme(e, n) {
      return this.createFromParsedTheme(parseTheme(e), n);
    }
    static createFromParsedTheme(e, n) {
      return resolveParsedThemeRules(e, n);
    }
    _cachedMatchRoot = new CachedFn(e => this._root.match(e));
    getColorMap() {
      return this._colorMap.getColorMap();
    }
    getDefaults() {
      return this._defaults;
    }
    match(e) {
      if (null === e) return this._defaults;
      const n = e.scopeName,
        t = this._cachedMatchRoot.get(n).find(n => _scopePathMatchesParentScopes(e.parent, n.parentScopes));
      return t ? new StyleAttributes(t.fontStyle, t.foreground, t.background) : null;
    }
  },
  ScopeStack = class e {
    constructor(e, n) {
      this.parent = e, this.scopeName = n;
    }
    static push(n, t) {
      for (const a of t) n = new e(n, a);
      return n;
    }
    static from(...n) {
      let t = null;
      for (let a = 0; a < n.length; a++) t = new e(t, n[a]);
      return t;
    }
    push(n) {
      return new e(this, n);
    }
    getSegments() {
      let e = this;
      const n = [];
      for (; e;) n.push(e.scopeName), e = e.parent;
      return n.reverse(), n;
    }
    toString() {
      return this.getSegments().join(" ");
    }
    extends(e) {
      return this === e || null !== this.parent && this.parent.extends(e);
    }
    getExtensionIfDefined(e) {
      const n = [];
      let t = this;
      for (; t && t !== e;) n.push(t.scopeName), t = t.parent;
      return t === e ? n.reverse() : void 0;
    }
  };
function _scopePathMatchesParentScopes(e, n) {
  if (0 === n.length) return !0;
  for (let t = 0; t < n.length; t++) {
    let a = n[t],
      r = !1;
    if (">" === a) {
      if (t === n.length - 1) return !1;
      a = n[++t], r = !0;
    }
    for (; e && !_matchesScope(e.scopeName, a);) {
      if (r) return !1;
      e = e.parent;
    }
    if (!e) return !1;
    e = e.parent;
  }
  return !0;
}
function _matchesScope(e, n) {
  return n === e || e.startsWith(n) && "." === e[n.length];
}
var StyleAttributes = class {
  constructor(e, n, t) {
    this.fontStyle = e, this.foregroundId = n, this.backgroundId = t;
  }
};
function parseTheme(e) {
  if (!e) return [];
  if (!e.settings || !Array.isArray(e.settings)) return [];
  let n = e.settings,
    t = [],
    a = 0;
  for (let e = 0, r = n.length; e < r; e++) {
    let r,
      s = n[e];
    if (!s.settings) continue;
    if ("string" == typeof s.scope) {
      let e = s.scope;
      e = e.replace(/^[,]+/, ""), e = e.replace(/[,]+$/, ""), r = e.split(",");
    } else r = Array.isArray(s.scope) ? s.scope : [""];
    let i = -1;
    if ("string" == typeof s.settings.fontStyle) {
      i = 0;
      let e = s.settings.fontStyle.split(" ");
      for (let n = 0, t = e.length; n < t; n++) {
        switch (e[n]) {
          case "italic":
            i |= 1;
            break;
          case "bold":
            i |= 2;
            break;
          case "underline":
            i |= 4;
            break;
          case "strikethrough":
            i |= 8;
        }
      }
    }
    let o = null;
    "string" == typeof s.settings.foreground && isValidHexColor(s.settings.foreground) && (o = s.settings.foreground);
    let l = null;
    "string" == typeof s.settings.background && isValidHexColor(s.settings.background) && (l = s.settings.background);
    for (let n = 0, s = r.length; n < s; n++) {
      let s = r[n].trim().split(" "),
        c = s[s.length - 1],
        u = null;
      s.length > 1 && (u = s.slice(0, s.length - 1), u.reverse()), t[a++] = new ParsedThemeRule(c, u, e, i, o, l);
    }
  }
  return t;
}
var ParsedThemeRule = class {
    constructor(e, n, t, a, r, s) {
      this.scope = e, this.parentScopes = n, this.index = t, this.fontStyle = a, this.foreground = r, this.background = s;
    }
  },
  FontStyle = (e => (e[e.NotSet = -1] = "NotSet", e[e.None = 0] = "None", e[e.Italic = 1] = "Italic", e[e.Bold = 2] = "Bold", e[e.Underline = 4] = "Underline", e[e.Strikethrough = 8] = "Strikethrough", e))(FontStyle || {});
function resolveParsedThemeRules(e, n) {
  e.sort((e, n) => {
    let t = strcmp(e.scope, n.scope);
    return 0 !== t ? t : (t = strArrCmp(e.parentScopes, n.parentScopes), 0 !== t ? t : e.index - n.index);
  });
  let t = 0,
    a = "#000000",
    r = "#ffffff";
  for (; e.length >= 1 && "" === e[0].scope;) {
    let n = e.shift();
    -1 !== n.fontStyle && (t = n.fontStyle), null !== n.foreground && (a = n.foreground), null !== n.background && (r = n.background);
  }
  let s = new ColorMap(n),
    i = new StyleAttributes(t, s.getId(a), s.getId(r)),
    o = new ThemeTrieElement(new ThemeTrieElementRule(0, null, -1, 0, 0), []);
  for (let n = 0, t = e.length; n < t; n++) {
    let t = e[n];
    o.insert(0, t.scope, t.parentScopes, t.fontStyle, s.getId(t.foreground), s.getId(t.background));
  }
  return new Theme(s, i, o);
}
var ColorMap = class {
    _isFrozen;
    _lastColorId;
    _id2color;
    _color2id;
    constructor(e) {
      if (this._lastColorId = 0, this._id2color = [], this._color2id = Object.create(null), Array.isArray(e)) {
        this._isFrozen = !0;
        for (let n = 0, t = e.length; n < t; n++) this._color2id[e[n]] = n, this._id2color[n] = e[n];
      } else this._isFrozen = !1;
    }
    getId(e) {
      if (null === e) return 0;
      e = e.toUpperCase();
      let n = this._color2id[e];
      if (n) return n;
      if (this._isFrozen) throw new Error(`Missing color in color map - ${e}`);
      return n = ++this._lastColorId, this._color2id[e] = n, this._id2color[n] = e, n;
    }
    getColorMap() {
      return this._id2color.slice(0);
    }
  },
  emptyParentScopes = Object.freeze([]),
  ThemeTrieElementRule = class e {
    scopeDepth;
    parentScopes;
    fontStyle;
    foreground;
    background;
    constructor(e, n, t, a, r) {
      this.scopeDepth = e, this.parentScopes = n || emptyParentScopes, this.fontStyle = t, this.foreground = a, this.background = r;
    }
    clone() {
      return new e(this.scopeDepth, this.parentScopes, this.fontStyle, this.foreground, this.background);
    }
    static cloneArr(e) {
      let n = [];
      for (let t = 0, a = e.length; t < a; t++) n[t] = e[t].clone();
      return n;
    }
    acceptOverwrite(e, n, t, a) {
      this.scopeDepth > e ? console.log("how did this happen?") : this.scopeDepth = e, -1 !== n && (this.fontStyle = n), 0 !== t && (this.foreground = t), 0 !== a && (this.background = a);
    }
  },
  ThemeTrieElement = class e {
    constructor(e, n = [], t = {}) {
      this._mainRule = e, this._children = t, this._rulesWithParentScopes = n;
    }
    _rulesWithParentScopes;
    static _cmpBySpecificity(e, n) {
      if (e.scopeDepth !== n.scopeDepth) return n.scopeDepth - e.scopeDepth;
      let t = 0,
        a = 0;
      for (; ">" === e.parentScopes[t] && t++, ">" === n.parentScopes[a] && a++, !(t >= e.parentScopes.length || a >= n.parentScopes.length);) {
        const r = n.parentScopes[a].length - e.parentScopes[t].length;
        if (0 !== r) return r;
        t++, a++;
      }
      return n.parentScopes.length - e.parentScopes.length;
    }
    match(n) {
      if ("" !== n) {
        let e,
          t,
          a = n.indexOf(".");
        if (-1 === a ? (e = n, t = "") : (e = n.substring(0, a), t = n.substring(a + 1)), this._children.hasOwnProperty(e)) return this._children[e].match(t);
      }
      const t = this._rulesWithParentScopes.concat(this._mainRule);
      return t.sort(e._cmpBySpecificity), t;
    }
    insert(n, t, a, r, s, i) {
      if ("" === t) return void this._doInsertHere(n, a, r, s, i);
      let o,
        l,
        c,
        u = t.indexOf(".");
      -1 === u ? (o = t, l = "") : (o = t.substring(0, u), l = t.substring(u + 1)), this._children.hasOwnProperty(o) ? c = this._children[o] : (c = new e(this._mainRule.clone(), ThemeTrieElementRule.cloneArr(this._rulesWithParentScopes)), this._children[o] = c), c.insert(n + 1, l, a, r, s, i);
    }
    _doInsertHere(e, n, t, a, r) {
      if (null !== n) {
        for (let s = 0, i = this._rulesWithParentScopes.length; s < i; s++) {
          let i = this._rulesWithParentScopes[s];
          if (0 === strArrCmp(i.parentScopes, n)) return void i.acceptOverwrite(e, t, a, r);
        }
        -1 === t && (t = this._mainRule.fontStyle), 0 === a && (a = this._mainRule.foreground), 0 === r && (r = this._mainRule.background), this._rulesWithParentScopes.push(new ThemeTrieElementRule(e, n, t, a, r));
      } else this._mainRule.acceptOverwrite(e, t, a, r);
    }
  },
  EncodedTokenMetadata = class e {
    static toBinaryStr(e) {
      return e.toString(2).padStart(32, "0");
    }
    static print(n) {
      const t = e.getLanguageId(n),
        a = e.getTokenType(n),
        r = e.getFontStyle(n),
        s = e.getForeground(n),
        i = e.getBackground(n);
      console.log({
        languageId: t,
        tokenType: a,
        fontStyle: r,
        foreground: s,
        background: i
      });
    }
    static getLanguageId(e) {
      return (255 & e) >>> 0;
    }
    static getTokenType(e) {
      return (768 & e) >>> 8;
    }
    static containsBalancedBrackets(e) {
      return !!(1024 & e);
    }
    static getFontStyle(e) {
      return (30720 & e) >>> 11;
    }
    static getForeground(e) {
      return (16744448 & e) >>> 15;
    }
    static getBackground(e) {
      return (4278190080 & e) >>> 24;
    }
    static set(n, t, a, r, s, i, o) {
      let l = e.getLanguageId(n),
        c = e.getTokenType(n),
        u = e.containsBalancedBrackets(n) ? 1 : 0,
        p = e.getFontStyle(n),
        d = e.getForeground(n),
        m = e.getBackground(n);
      return 0 !== t && (l = t), 8 !== a && (c = fromOptionalTokenType(a)), null !== r && (u = r ? 1 : 0), -1 !== s && (p = s), 0 !== i && (d = i), 0 !== o && (m = o), (l | c << 8 | u << 10 | p << 11 | d << 15 | m << 24) >>> 0;
    }
  };
function toOptionalTokenType(e) {
  return e;
}
function fromOptionalTokenType(e) {
  return e;
}
function createMatchers(e, n) {
  const t = [],
    a = newTokenizer(e);
  let r = a.next();
  for (; null !== r;) {
    let e = 0;
    if (2 === r.length && ":" === r.charAt(1)) {
      switch (r.charAt(0)) {
        case "R":
          e = 1;
          break;
        case "L":
          e = -1;
          break;
        default:
          console.log(`Unknown priority ${r} in scope selector`);
      }
      r = a.next();
    }
    let n = i();
    if (t.push({
      matcher: n,
      priority: e
    }), "," !== r) break;
    r = a.next();
  }
  return t;
  function s() {
    if ("-" === r) {
      r = a.next();
      const e = s();
      return n => !!e && !e(n);
    }
    if ("(" === r) {
      r = a.next();
      const e = function () {
        const e = [];
        let n = i();
        for (; n && (e.push(n), "|" === r || "," === r);) {
          do {
            r = a.next();
          } while ("|" === r || "," === r);
          n = i();
        }
        return n => e.some(e => e(n));
      }();
      return ")" === r && (r = a.next()), e;
    }
    if (isIdentifier(r)) {
      const e = [];
      do {
        e.push(r), r = a.next();
      } while (isIdentifier(r));
      return t => n(e, t);
    }
    return null;
  }
  function i() {
    const e = [];
    let n = s();
    for (; n;) e.push(n), n = s();
    return n => e.every(e => e(n));
  }
}
function isIdentifier(e) {
  return !!e && !!e.match(/[\w\.:]+/);
}
function newTokenizer(e) {
  let n = /([LR]:|[\w\.:][\w\.:\-]*|[\,\|\-\(\)])/g,
    t = n.exec(e);
  return {
    next: () => {
      if (!t) return null;
      const a = t[0];
      return t = n.exec(e), a;
    }
  };
}
function disposeOnigString(e) {
  "function" == typeof e.dispose && e.dispose();
}
var TopLevelRuleReference = class {
    constructor(e) {
      this.scopeName = e;
    }
    toKey() {
      return this.scopeName;
    }
  },
  TopLevelRepositoryRuleReference = class {
    constructor(e, n) {
      this.scopeName = e, this.ruleName = n;
    }
    toKey() {
      return `${this.scopeName}#${this.ruleName}`;
    }
  },
  ExternalReferenceCollector = class {
    _references = [];
    _seenReferenceKeys = new Set();
    get references() {
      return this._references;
    }
    visitedRule = new Set();
    add(e) {
      const n = e.toKey();
      this._seenReferenceKeys.has(n) || (this._seenReferenceKeys.add(n), this._references.push(e));
    }
  },
  ScopeDependencyProcessor = class {
    constructor(e, n) {
      this.repo = e, this.initialScopeName = n, this.seenFullScopeRequests.add(this.initialScopeName), this.Q = [new TopLevelRuleReference(this.initialScopeName)];
    }
    seenFullScopeRequests = new Set();
    seenPartialScopeRequests = new Set();
    Q;
    processQueue() {
      const e = this.Q;
      this.Q = [];
      const n = new ExternalReferenceCollector();
      for (const t of e) collectReferencesOfReference(t, this.initialScopeName, this.repo, n);
      for (const e of n.references) if (e instanceof TopLevelRuleReference) {
        if (this.seenFullScopeRequests.has(e.scopeName)) continue;
        this.seenFullScopeRequests.add(e.scopeName), this.Q.push(e);
      } else {
        if (this.seenFullScopeRequests.has(e.scopeName)) continue;
        if (this.seenPartialScopeRequests.has(e.toKey())) continue;
        this.seenPartialScopeRequests.add(e.toKey()), this.Q.push(e);
      }
    }
  };
function collectReferencesOfReference(e, n, t, a) {
  const r = t.lookup(e.scopeName);
  if (!r) {
    if (e.scopeName === n) throw new Error(`No grammar provided for <${n}>`);
    return;
  }
  const s = t.lookup(n);
  e instanceof TopLevelRuleReference ? collectExternalReferencesInTopLevelRule({
    baseGrammar: s,
    selfGrammar: r
  }, a) : collectExternalReferencesInTopLevelRepositoryRule(e.ruleName, {
    baseGrammar: s,
    selfGrammar: r,
    repository: r.repository
  }, a);
  const i = t.injections(e.scopeName);
  if (i) for (const e of i) a.add(new TopLevelRuleReference(e));
}
function collectExternalReferencesInTopLevelRepositoryRule(e, n, t) {
  if (n.repository && n.repository[e]) {
    collectExternalReferencesInRules([n.repository[e]], n, t);
  }
}
function collectExternalReferencesInTopLevelRule(e, n) {
  e.selfGrammar.patterns && Array.isArray(e.selfGrammar.patterns) && collectExternalReferencesInRules(e.selfGrammar.patterns, {
    ...e,
    repository: e.selfGrammar.repository
  }, n), e.selfGrammar.injections && collectExternalReferencesInRules(Object.values(e.selfGrammar.injections), {
    ...e,
    repository: e.selfGrammar.repository
  }, n);
}
function collectExternalReferencesInRules(e, n, t) {
  for (const a of e) {
    if (t.visitedRule.has(a)) continue;
    t.visitedRule.add(a);
    const e = a.repository ? mergeObjects({}, n.repository, a.repository) : n.repository;
    Array.isArray(a.patterns) && collectExternalReferencesInRules(a.patterns, {
      ...n,
      repository: e
    }, t);
    const r = a.include;
    if (!r) continue;
    const s = parseInclude(r);
    switch (s.kind) {
      case 0:
        collectExternalReferencesInTopLevelRule({
          ...n,
          selfGrammar: n.baseGrammar
        }, t);
        break;
      case 1:
        collectExternalReferencesInTopLevelRule(n, t);
        break;
      case 2:
        collectExternalReferencesInTopLevelRepositoryRule(s.ruleName, {
          ...n,
          repository: e
        }, t);
        break;
      case 3:
      case 4:
        const a = s.scopeName === n.selfGrammar.scopeName ? n.selfGrammar : s.scopeName === n.baseGrammar.scopeName ? n.baseGrammar : void 0;
        if (a) {
          const r = {
            baseGrammar: n.baseGrammar,
            selfGrammar: a,
            repository: e
          };
          4 === s.kind ? collectExternalReferencesInTopLevelRepositoryRule(s.ruleName, r, t) : collectExternalReferencesInTopLevelRule(r, t);
        } else 4 === s.kind ? t.add(new TopLevelRepositoryRuleReference(s.scopeName, s.ruleName)) : t.add(new TopLevelRuleReference(s.scopeName));
    }
  }
}
var BaseReference = class {
    kind = 0;
  },
  SelfReference = class {
    kind = 1;
  },
  RelativeReference = class {
    constructor(e) {
      this.ruleName = e;
    }
    kind = 2;
  },
  TopLevelReference = class {
    constructor(e) {
      this.scopeName = e;
    }
    kind = 3;
  },
  TopLevelRepositoryReference = class {
    constructor(e, n) {
      this.scopeName = e, this.ruleName = n;
    }
    kind = 4;
  };
function parseInclude(e) {
  if ("$base" === e) return new BaseReference();
  if ("$self" === e) return new SelfReference();
  const n = e.indexOf("#");
  if (-1 === n) return new TopLevelReference(e);
  if (0 === n) return new RelativeReference(e.substring(1));
  {
    const t = e.substring(0, n),
      a = e.substring(n + 1);
    return new TopLevelRepositoryReference(t, a);
  }
}
var HAS_BACK_REFERENCES = /\\(\d+)/,
  BACK_REFERENCING_END = /\\(\d+)/g,
  ruleIdSymbol = Symbol("RuleId"),
  endRuleId = -1,
  whileRuleId = -2;
function ruleIdFromNumber(e) {
  return e;
}
function ruleIdToNumber(e) {
  return e;
}