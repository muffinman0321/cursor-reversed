var Ny = f((y4, Oy) => {
  function my(t) {
    return t instanceof Map ? t.clear = t.delete = t.set = function () {
      throw new Error("map is read-only");
    } : t instanceof Set && (t.add = t.clear = t.delete = function () {
      throw new Error("set is read-only");
    }), Object.freeze(t), Object.getOwnPropertyNames(t).forEach(e => {
      let n = t[e],
        r = typeof n;
      (r === "object" || r === "function") && !Object.isFrozen(n) && my(n);
    }), t;
  }
  var Dl = class {
    constructor(e) {
      e.data === void 0 && (e.data = {}), this.data = e.data, this.isMatchIgnored = !1;
    }
    ignoreMatch() {
      this.isMatchIgnored = !0;
    }
  };
  function gy(t) {
    return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
  }
  function Yr(t, ...e) {
    let n = Object.create(null);
    for (let r in t) n[r] = t[r];
    return e.forEach(function (r) {
      for (let i in r) n[i] = r[i];
    }), n;
  }
  var fY = "</span>",
    cy = t => !!t.scope,
    EY = (t, {
      prefix: e
    }) => {
      if (t.startsWith("language:")) return t.replace("language:", "language-");
      if (t.includes(".")) {
        let n = t.split(".");
        return [`${e}${n.shift()}`, ...n.map((r, i) => `${r}${"_".repeat(i + 1)}`)].join(" ");
      }
      return `${e}${t}`;
    },
    df = class {
      constructor(e, n) {
        this.buffer = "", this.classPrefix = n.classPrefix, e.walk(this);
      }
      addText(e) {
        this.buffer += gy(e);
      }
      openNode(e) {
        if (!cy(e)) return;
        let n = EY(e.scope, {
          prefix: this.classPrefix
        });
        this.span(n);
      }
      closeNode(e) {
        cy(e) && (this.buffer += fY);
      }
      value() {
        return this.buffer;
      }
      span(e) {
        this.buffer += `<span class="${e}">`;
      }
    },
    ly = (t = {}) => {
      let e = {
        children: []
      };
      return Object.assign(e, t), e;
    },
    uf = class t {
      constructor() {
        this.rootNode = ly(), this.stack = [this.rootNode];
      }
      get top() {
        return this.stack[this.stack.length - 1];
      }
      get root() {
        return this.rootNode;
      }
      add(e) {
        this.top.children.push(e);
      }
      openNode(e) {
        let n = ly({
          scope: e
        });
        this.add(n), this.stack.push(n);
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop();
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.rootNode, null, 4);
      }
      walk(e) {
        return this.constructor._walk(e, this.rootNode);
      }
      static _walk(e, n) {
        return typeof n == "string" ? e.addText(n) : n.children && (e.openNode(n), n.children.forEach(r => this._walk(e, r)), e.closeNode(n)), e;
      }
      static _collapse(e) {
        typeof e != "string" && e.children && (e.children.every(n => typeof n == "string") ? e.children = [e.children.join("")] : e.children.forEach(n => {
          t._collapse(n);
        }));
      }
    },
    _f = class extends uf {
      constructor(e) {
        super(), this.options = e;
      }
      addText(e) {
        e !== "" && this.add(e);
      }
      startScope(e) {
        this.openNode(e);
      }
      endScope() {
        this.closeNode();
      }
      __addSublanguage(e, n) {
        let r = e.root;
        n && (r.scope = `language:${n}`), this.add(r);
      }
      toHTML() {
        return new df(this, this.options).value();
      }
      finalize() {
        return this.closeAllNodes(), !0;
      }
    };
  function xa(t) {
    return t ? typeof t == "string" ? t : t.source : null;
  }
  function fy(t) {
    return gi("(?=", t, ")");
  }
  function SY(t) {
    return gi("(?:", t, ")*");
  }
  function hY(t) {
    return gi("(?:", t, ")?");
  }
  function gi(...t) {
    return t.map(n => xa(n)).join("");
  }
  function TY(t) {
    let e = t[t.length - 1];
    return typeof e == "object" && e.constructor === Object ? (t.splice(t.length - 1, 1), e) : {};
  }
  function mf(...t) {
    return "(" + (TY(t).capture ? "" : "?:") + t.map(r => xa(r)).join("|") + ")";
  }
  function Ey(t) {
    return new RegExp(t.toString() + "|").exec("").length - 1;
  }
  function bY(t, e) {
    let n = t && t.exec(e);
    return n && n.index === 0;
  }
  var CY = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
  function gf(t, {
    joinWith: e
  }) {
    let n = 0;
    return t.map(r => {
      n += 1;
      let i = n,
        o = xa(r),
        a = "";
      for (; o.length > 0;) {
        let s = CY.exec(o);
        if (!s) {
          a += o;
          break;
        }
        a += o.substring(0, s.index), o = o.substring(s.index + s[0].length), s[0][0] === "\\" && s[1] ? a += "\\" + String(Number(s[1]) + i) : (a += s[0], s[0] === "(" && n++);
      }
      return a;
    }).map(r => `(${r})`).join(e);
  }
  var vY = /\b\B/,
    Sy = "[a-zA-Z]\\w*",
    ff = "[a-zA-Z_]\\w*",
    hy = "\\b\\d+(\\.\\d+)?",
    Ty = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
    by = "\\b(0b[01]+)",
    RY = "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
    yY = (t = {}) => {
      let e = /^#![ ]*\//;
      return t.binary && (t.begin = gi(e, /.*\b/, t.binary, /\b.*/)), Yr({
        scope: "meta",
        begin: e,
        end: /$/,
        relevance: 0,
        "on:begin": (n, r) => {
          n.index !== 0 && r.ignoreMatch();
        }
      }, t);
    },
    Ma = {
      begin: "\\\\[\\s\\S]",
      relevance: 0
    },
    OY = {
      scope: "string",
      begin: "'",
      end: "'",
      illegal: "\\n",
      contains: [Ma]
    },
    NY = {
      scope: "string",
      begin: '"',
      end: '"',
      illegal: "\\n",
      contains: [Ma]
    },
    IY = {
      begin: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
    },
    xl = function (t, e, n = {}) {
      let r = Yr({
        scope: "comment",
        begin: t,
        end: e,
        contains: []
      }, n);
      r.contains.push({
        scope: "doctag",
        begin: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
        end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
        excludeBegin: !0,
        relevance: 0
      });
      let i = mf("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
      return r.contains.push({
        begin: gi(/[ ]+/, "(", i, /[.]?[:]?([.][ ]|[ ])/, "){3}")
      }), r;
    },
    AY = xl("//", "$"),
    DY = xl("/\\*", "\\*/"),
    wY = xl("#", "$"),
    xY = {
      scope: "number",
      begin: hy,
      relevance: 0
    },
    MY = {
      scope: "number",
      begin: Ty,
      relevance: 0
    },
    PY = {
      scope: "number",
      begin: by,
      relevance: 0
    },
    LY = {
      scope: "regexp",
      begin: /\/(?=[^/\n]*\/)/,
      end: /\/[gimuy]*/,
      contains: [Ma, {
        begin: /\[/,
        end: /\]/,
        relevance: 0,
        contains: [Ma]
      }]
    },
    kY = {
      scope: "title",
      begin: Sy,
      relevance: 0
    },
    FY = {
      scope: "title",
      begin: ff,
      relevance: 0
    },
    UY = {
      begin: "\\.\\s*" + ff,
      relevance: 0
    },
    BY = function (t) {
      return Object.assign(t, {
        "on:begin": (e, n) => {
          n.data._beginMatch = e[1];
        },
        "on:end": (e, n) => {
          n.data._beginMatch !== e[1] && n.ignoreMatch();
        }
      });
    },
    Al = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: OY,
      BACKSLASH_ESCAPE: Ma,
      BINARY_NUMBER_MODE: PY,
      BINARY_NUMBER_RE: by,
      COMMENT: xl,
      C_BLOCK_COMMENT_MODE: DY,
      C_LINE_COMMENT_MODE: AY,
      C_NUMBER_MODE: MY,
      C_NUMBER_RE: Ty,
      END_SAME_AS_BEGIN: BY,
      HASH_COMMENT_MODE: wY,
      IDENT_RE: Sy,
      MATCH_NOTHING_RE: vY,
      METHOD_GUARD: UY,
      NUMBER_MODE: xY,
      NUMBER_RE: hy,
      PHRASAL_WORDS_MODE: IY,
      QUOTE_STRING_MODE: NY,
      REGEXP_MODE: LY,
      RE_STARTERS_RE: RY,
      SHEBANG: yY,
      TITLE_MODE: kY,
      UNDERSCORE_IDENT_RE: ff,
      UNDERSCORE_TITLE_MODE: FY
    });
  function qY(t, e) {
    t.input[t.index - 1] === "." && e.ignoreMatch();
  }
  function GY(t, e) {
    t.className !== void 0 && (t.scope = t.className, delete t.className);
  }
  function YY(t, e) {
    e && t.beginKeywords && (t.begin = "\\b(" + t.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", t.__beforeBegin = qY, t.keywords = t.keywords || t.beginKeywords, delete t.beginKeywords, t.relevance === void 0 && (t.relevance = 0));
  }
  function HY(t, e) {
    Array.isArray(t.illegal) && (t.illegal = mf(...t.illegal));
  }
  function VY(t, e) {
    if (t.match) {
      if (t.begin || t.end) throw new Error("begin & end are not supported with match");
      t.begin = t.match, delete t.match;
    }
  }
  function $Y(t, e) {
    t.relevance === void 0 && (t.relevance = 1);
  }
  var WY = (t, e) => {
      if (!t.beforeMatch) return;
      if (t.starts) throw new Error("beforeMatch cannot be used with starts");
      let n = Object.assign({}, t);
      Object.keys(t).forEach(r => {
        delete t[r];
      }), t.keywords = n.keywords, t.begin = gi(n.beforeMatch, fy(n.begin)), t.starts = {
        relevance: 0,
        contains: [Object.assign(n, {
          endsParent: !0
        })]
      }, t.relevance = 0, delete n.beforeMatch;
    },
    zY = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"],
    KY = "keyword";
  function Cy(t, e, n = KY) {
    let r = Object.create(null);
    return typeof t == "string" ? i(n, t.split(" ")) : Array.isArray(t) ? i(n, t) : Object.keys(t).forEach(function (o) {
      Object.assign(r, Cy(t[o], e, o));
    }), r;
    function i(o, a) {
      e && (a = a.map(s => s.toLowerCase())), a.forEach(function (s) {
        let c = s.split("|");
        r[c[0]] = [o, QY(c[0], c[1])];
      });
    }
  }
  function QY(t, e) {
    return e ? Number(e) : XY(t) ? 0 : 1;
  }
  function XY(t) {
    return zY.includes(t.toLowerCase());
  }
  var dy = {},
    mi = t => {
      console.error(t);
    },
    uy = (t, ...e) => {
      console.log(`WARN: ${t}`, ...e);
    },
    uo = (t, e) => {
      dy[`${t}/${e}`] || (console.log(`Deprecated as of ${t}. ${e}`), dy[`${t}/${e}`] = !0);
    },
    wl = new Error();
  function vy(t, e, {
    key: n
  }) {
    let r = 0,
      i = t[n],
      o = {},
      a = {};
    for (let s = 1; s <= e.length; s++) a[s + r] = i[s], o[s + r] = !0, r += Ey(e[s - 1]);
    t[n] = a, t[n]._emit = o, t[n]._multi = !0;
  }
  function ZY(t) {
    if (Array.isArray(t.begin)) {
      if (t.skip || t.excludeBegin || t.returnBegin) throw mi("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), wl;
      if (typeof t.beginScope != "object" || t.beginScope === null) throw mi("beginScope must be object"), wl;
      vy(t, t.begin, {
        key: "beginScope"
      }), t.begin = gf(t.begin, {
        joinWith: ""
      });
    }
  }
  function jY(t) {
    if (Array.isArray(t.end)) {
      if (t.skip || t.excludeEnd || t.returnEnd) throw mi("skip, excludeEnd, returnEnd not compatible with endScope: {}"), wl;
      if (typeof t.endScope != "object" || t.endScope === null) throw mi("endScope must be object"), wl;
      vy(t, t.end, {
        key: "endScope"
      }), t.end = gf(t.end, {
        joinWith: ""
      });
    }
  }
  function JY(t) {
    t.scope && typeof t.scope == "object" && t.scope !== null && (t.beginScope = t.scope, delete t.scope);
  }
  function eH(t) {
    JY(t), typeof t.beginScope == "string" && (t.beginScope = {
      _wrap: t.beginScope
    }), typeof t.endScope == "string" && (t.endScope = {
      _wrap: t.endScope
    }), ZY(t), jY(t);
  }
  function tH(t) {
    function e(a, s) {
      return new RegExp(xa(a), "m" + (t.case_insensitive ? "i" : "") + (t.unicodeRegex ? "u" : "") + (s ? "g" : ""));
    }
    class n {
      constructor() {
        this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0;
      }
      addRule(s, c) {
        c.position = this.position++, this.matchIndexes[this.matchAt] = c, this.regexes.push([c, s]), this.matchAt += Ey(s) + 1;
      }
      compile() {
        this.regexes.length === 0 && (this.exec = () => null);
        let s = this.regexes.map(c => c[1]);
        this.matcherRe = e(gf(s, {
          joinWith: "|"
        }), !0), this.lastIndex = 0;
      }
      exec(s) {
        this.matcherRe.lastIndex = this.lastIndex;
        let c = this.matcherRe.exec(s);
        if (!c) return null;
        let l = c.findIndex((_, u) => u > 0 && _ !== void 0),
          d = this.matchIndexes[l];
        return c.splice(0, l), Object.assign(c, d);
      }
    }
    class r {
      constructor() {
        this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0;
      }
      getMatcher(s) {
        if (this.multiRegexes[s]) return this.multiRegexes[s];
        let c = new n();
        return this.rules.slice(s).forEach(([l, d]) => c.addRule(l, d)), c.compile(), this.multiRegexes[s] = c, c;
      }
      resumingScanAtSamePosition() {
        return this.regexIndex !== 0;
      }
      considerAll() {
        this.regexIndex = 0;
      }
      addRule(s, c) {
        this.rules.push([s, c]), c.type === "begin" && this.count++;
      }
      exec(s) {
        let c = this.getMatcher(this.regexIndex);
        c.lastIndex = this.lastIndex;
        let l = c.exec(s);
        if (this.resumingScanAtSamePosition() && !(l && l.index === this.lastIndex)) {
          let d = this.getMatcher(0);
          d.lastIndex = this.lastIndex + 1, l = d.exec(s);
        }
        return l && (this.regexIndex += l.position + 1, this.regexIndex === this.count && this.considerAll()), l;
      }
    }
    function i(a) {
      let s = new r();
      return a.contains.forEach(c => s.addRule(c.begin, {
        rule: c,
        type: "begin"
      })), a.terminatorEnd && s.addRule(a.terminatorEnd, {
        type: "end"
      }), a.illegal && s.addRule(a.illegal, {
        type: "illegal"
      }), s;
    }
    function o(a, s) {
      let c = a;
      if (a.isCompiled) return c;
      [GY, VY, eH, WY].forEach(d => d(a, s)), t.compilerExtensions.forEach(d => d(a, s)), a.__beforeBegin = null, [YY, HY, $Y].forEach(d => d(a, s)), a.isCompiled = !0;
      let l = null;
      return typeof a.keywords == "object" && a.keywords.$pattern && (a.keywords = Object.assign({}, a.keywords), l = a.keywords.$pattern, delete a.keywords.$pattern), l = l || /\w+/, a.keywords && (a.keywords = Cy(a.keywords, t.case_insensitive)), c.keywordPatternRe = e(l, !0), s && (a.begin || (a.begin = /\B|\b/), c.beginRe = e(c.begin), !a.end && !a.endsWithParent && (a.end = /\B|\b/), a.end && (c.endRe = e(c.end)), c.terminatorEnd = xa(c.end) || "", a.endsWithParent && s.terminatorEnd && (c.terminatorEnd += (a.end ? "|" : "") + s.terminatorEnd)), a.illegal && (c.illegalRe = e(a.illegal)), a.contains || (a.contains = []), a.contains = [].concat(...a.contains.map(function (d) {
        return nH(d === "self" ? a : d);
      })), a.contains.forEach(function (d) {
        o(d, c);
      }), a.starts && o(a.starts, s), c.matcher = i(c), c;
    }
    if (t.compilerExtensions || (t.compilerExtensions = []), t.contains && t.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
    return t.classNameAliases = Yr(t.classNameAliases || {}), o(t);
  }
  function Ry(t) {
    return t ? t.endsWithParent || Ry(t.starts) : !1;
  }
  function nH(t) {
    return t.variants && !t.cachedVariants && (t.cachedVariants = t.variants.map(function (e) {
      return Yr(t, {
        variants: null
      }, e);
    })), t.cachedVariants ? t.cachedVariants : Ry(t) ? Yr(t, {
      starts: t.starts ? Yr(t.starts) : null
    }) : Object.isFrozen(t) ? Yr(t) : t;
  }
  var rH = "11.9.0",
    pf = class extends Error {
      constructor(e, n) {
        super(e), this.name = "HTMLInjectionError", this.html = n;
      }
    },
    lf = gy,
    _y = Yr,
    py = Symbol("nomatch"),
    iH = 7,
    yy = function (t) {
      let e = Object.create(null),
        n = Object.create(null),
        r = [],
        i = !0,
        o = "Could not find the language '{}', did you forget to load/include a language module?",
        a = {
          disableAutodetect: !0,
          name: "Plain text",
          contains: []
        },
        s = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: _f
        };
      function c(I) {
        return s.noHighlightRe.test(I);
      }
      function l(I) {
        let D = I.className + " ";
        D += I.parentNode ? I.parentNode.className : "";
        let q = s.languageDetectRe.exec(D);
        if (q) {
          let Y = K(q[1]);
          return Y || (uy(o.replace("{}", q[1])), uy("Falling back to no-highlight mode for this block.", I)), Y ? q[1] : "no-highlight";
        }
        return D.split(/\s+/).find(Y => c(Y) || K(Y));
      }
      function d(I, D, q) {
        let Y = "",
          Q = "";
        typeof D == "object" ? (Y = I, q = D.ignoreIllegals, Q = D.language) : (uo("10.7.0", "highlight(lang, code, ...args) has been deprecated."), uo("10.7.0", `Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`), Q = I, Y = D), q === void 0 && (q = !0);
        let ee = {
          code: Y,
          language: Q
        };
        b("before:highlight", ee);
        let be = ee.result ? ee.result : _(ee.language, ee.code, q);
        return be.code = ee.code, b("after:highlight", be), be;
      }
      function _(I, D, q, Y) {
        let Q = Object.create(null);
        function ee(ne, ae) {
          return ne.keywords[ae];
        }
        function be() {
          if (!de.keywords) {
            Ge.addText(ke);
            return;
          }
          let ne = 0;
          de.keywordPatternRe.lastIndex = 0;
          let ae = de.keywordPatternRe.exec(ke),
            R = "";
          for (; ae;) {
            R += ke.substring(ne, ae.index);
            let U = He.case_insensitive ? ae[0].toLowerCase() : ae[0],
              X = ee(de, U);
            if (X) {
              let [ie, Be] = X;
              if (Ge.addText(R), R = "", Q[U] = (Q[U] || 0) + 1, Q[U] <= iH && (tn += Be), ie.startsWith("_")) R += ae[0];else {
                let Fe = He.classNameAliases[ie] || ie;
                se(ae[0], Fe);
              }
            } else R += ae[0];
            ne = de.keywordPatternRe.lastIndex, ae = de.keywordPatternRe.exec(ke);
          }
          R += ke.substring(ne), Ge.addText(R);
        }
        function Ee() {
          if (ke === "") return;
          let ne = null;
          if (typeof de.subLanguage == "string") {
            if (!e[de.subLanguage]) {
              Ge.addText(ke);
              return;
            }
            ne = _(de.subLanguage, ke, !0, bn[de.subLanguage]), bn[de.subLanguage] = ne._top;
          } else ne = p(ke, de.subLanguage.length ? de.subLanguage : null);
          de.relevance > 0 && (tn += ne.relevance), Ge.__addSublanguage(ne._emitter, ne.language);
        }
        function ve() {
          de.subLanguage != null ? Ee() : be(), ke = "";
        }
        function se(ne, ae) {
          ne !== "" && (Ge.startScope(ae), Ge.addText(ne), Ge.endScope());
        }
        function bt(ne, ae) {
          let R = 1,
            U = ae.length - 1;
          for (; R <= U;) {
            if (!ne._emit[R]) {
              R++;
              continue;
            }
            let X = He.classNameAliases[ne[R]] || ne[R],
              ie = ae[R];
            X ? se(ie, X) : (ke = ie, be(), ke = ""), R++;
          }
        }
        function Kt(ne, ae) {
          return ne.scope && typeof ne.scope == "string" && Ge.openNode(He.classNameAliases[ne.scope] || ne.scope), ne.beginScope && (ne.beginScope._wrap ? (se(ke, He.classNameAliases[ne.beginScope._wrap] || ne.beginScope._wrap), ke = "") : ne.beginScope._multi && (bt(ne.beginScope, ae), ke = "")), de = Object.create(ne, {
            parent: {
              value: de
            }
          }), de;
        }
        function Z(ne, ae, R) {
          let U = bY(ne.endRe, R);
          if (U) {
            if (ne["on:end"]) {
              let X = new Dl(ne);
              ne["on:end"](ae, X), X.isMatchIgnored && (U = !1);
            }
            if (U) {
              for (; ne.endsParent && ne.parent;) ne = ne.parent;
              return ne;
            }
          }
          if (ne.endsWithParent) return Z(ne.parent, ae, R);
        }
        function we(ne) {
          return de.matcher.regexIndex === 0 ? (ke += ne[0], 1) : (Gt = !0, 0);
        }
        function j(ne) {
          let ae = ne[0],
            R = ne.rule,
            U = new Dl(R),
            X = [R.__beforeBegin, R["on:begin"]];
          for (let ie of X) if (ie && (ie(ne, U), U.isMatchIgnored)) return we(ae);
          return R.skip ? ke += ae : (R.excludeBegin && (ke += ae), ve(), !R.returnBegin && !R.excludeBegin && (ke = ae)), Kt(R, ne), R.returnBegin ? 0 : ae.length;
        }
        function _e(ne) {
          let ae = ne[0],
            R = D.substring(ne.index),
            U = Z(de, ne, R);
          if (!U) return py;
          let X = de;
          de.endScope && de.endScope._wrap ? (ve(), se(ae, de.endScope._wrap)) : de.endScope && de.endScope._multi ? (ve(), bt(de.endScope, ne)) : X.skip ? ke += ae : (X.returnEnd || X.excludeEnd || (ke += ae), ve(), X.excludeEnd && (ke = ae));
          do de.scope && Ge.closeNode(), !de.skip && !de.subLanguage && (tn += de.relevance), de = de.parent; while (de !== U.parent);
          return U.starts && Kt(U.starts, ne), X.returnEnd ? 0 : ae.length;
        }
        function ue() {
          let ne = [];
          for (let ae = de; ae !== He; ae = ae.parent) ae.scope && ne.unshift(ae.scope);
          ne.forEach(ae => Ge.openNode(ae));
        }
        let Ae = {};
        function Ce(ne, ae) {
          let R = ae && ae[0];
          if (ke += ne, R == null) return ve(), 0;
          if (Ae.type === "begin" && ae.type === "end" && Ae.index === ae.index && R === "") {
            if (ke += D.slice(ae.index, ae.index + 1), !i) {
              let U = new Error(`0 width match regex (${I})`);
              throw U.languageName = I, U.badRule = Ae.rule, U;
            }
            return 1;
          }
          if (Ae = ae, ae.type === "begin") return j(ae);
          if (ae.type === "illegal" && !q) {
            let U = new Error('Illegal lexeme "' + R + '" for mode "' + (de.scope || "<unnamed>") + '"');
            throw U.mode = de, U;
          } else if (ae.type === "end") {
            let U = _e(ae);
            if (U !== py) return U;
          }
          if (ae.type === "illegal" && R === "") return 1;
          if (Fn > 1e5 && Fn > ae.index * 3) throw new Error("potential infinite loop, way more iterations than matches");
          return ke += R, R.length;
        }
        let He = K(I);
        if (!He) throw mi(o.replace("{}", I)), new Error('Unknown language: "' + I + '"');
        let rt = tH(He),
          In = "",
          de = Y || rt,
          bn = {},
          Ge = new s.__emitter(s);
        ue();
        let ke = "",
          tn = 0,
          Qt = 0,
          Fn = 0,
          Gt = !1;
        try {
          if (He.__emitTokens) He.__emitTokens(D, Ge);else {
            for (de.matcher.considerAll();;) {
              Fn++, Gt ? Gt = !1 : de.matcher.considerAll(), de.matcher.lastIndex = Qt;
              let ne = de.matcher.exec(D);
              if (!ne) break;
              let ae = D.substring(Qt, ne.index),
                R = Ce(ae, ne);
              Qt = ne.index + R;
            }
            Ce(D.substring(Qt));
          }
          return Ge.finalize(), In = Ge.toHTML(), {
            language: I,
            value: In,
            relevance: tn,
            illegal: !1,
            _emitter: Ge,
            _top: de
          };
        } catch (ne) {
          if (ne.message && ne.message.includes("Illegal")) return {
            language: I,
            value: lf(D),
            illegal: !0,
            relevance: 0,
            _illegalBy: {
              message: ne.message,
              index: Qt,
              context: D.slice(Qt - 100, Qt + 100),
              mode: ne.mode,
              resultSoFar: In
            },
            _emitter: Ge
          };
          if (i) return {
            language: I,
            value: lf(D),
            illegal: !1,
            relevance: 0,
            errorRaised: ne,
            _emitter: Ge,
            _top: de
          };
          throw ne;
        }
      }
      function u(I) {
        let D = {
          value: lf(I),
          illegal: !1,
          relevance: 0,
          _top: a,
          _emitter: new s.__emitter(s)
        };
        return D._emitter.addText(I), D;
      }
      function p(I, D) {
        D = D || s.languages || Object.keys(e);
        let q = u(I),
          Y = D.filter(K).filter(O).map(ve => _(ve, I, !1));
        Y.unshift(q);
        let Q = Y.sort((ve, se) => {
            if (ve.relevance !== se.relevance) return se.relevance - ve.relevance;
            if (ve.language && se.language) {
              if (K(ve.language).supersetOf === se.language) return 1;
              if (K(se.language).supersetOf === ve.language) return -1;
            }
            return 0;
          }),
          [ee, be] = Q,
          Ee = ee;
        return Ee.secondBest = be, Ee;
      }
      function g(I, D, q) {
        let Y = D && n[D] || q;
        I.classList.add("hljs"), I.classList.add(`language-${Y}`);
      }
      function S(I) {
        let D = null,
          q = l(I);
        if (c(q)) return;
        if (b("before:highlightElement", {
          el: I,
          language: q
        }), I.dataset.highlighted) {
          console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", I);
          return;
        }
        if (I.children.length > 0 && (s.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(I)), s.throwUnescapedHTML)) throw new pf("One of your code blocks includes unescaped HTML.", I.innerHTML);
        D = I;
        let Y = D.textContent,
          Q = q ? d(Y, {
            language: q,
            ignoreIllegals: !0
          }) : p(Y);
        I.innerHTML = Q.value, I.dataset.highlighted = "yes", g(I, q, Q.language), I.result = {
          language: Q.language,
          re: Q.relevance,
          relevance: Q.relevance
        }, Q.secondBest && (I.secondBest = {
          language: Q.secondBest.language,
          relevance: Q.secondBest.relevance
        }), b("after:highlightElement", {
          el: I,
          result: Q,
          text: Y
        });
      }
      function T(I) {
        s = _y(s, I);
      }
      let N = () => {
        A(), uo("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.");
      };
      function v() {
        A(), uo("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.");
      }
      let y = !1;
      function A() {
        if (document.readyState === "loading") {
          y = !0;
          return;
        }
        document.querySelectorAll(s.cssSelector).forEach(S);
      }
      function P() {
        y && A();
      }
      typeof window < "u" && window.addEventListener && window.addEventListener("DOMContentLoaded", P, !1);
      function F(I, D) {
        let q = null;
        try {
          q = D(t);
        } catch (Y) {
          if (mi("Language definition for '{}' could not be registered.".replace("{}", I)), i) mi(Y);else throw Y;
          q = a;
        }
        q.name || (q.name = I), e[I] = q, q.rawDefinition = D.bind(null, t), q.aliases && W(q.aliases, {
          languageName: I
        });
      }
      function G(I) {
        delete e[I];
        for (let D of Object.keys(n)) n[D] === I && delete n[D];
      }
      function L() {
        return Object.keys(e);
      }
      function K(I) {
        return I = (I || "").toLowerCase(), e[I] || e[n[I]];
      }
      function W(I, {
        languageName: D
      }) {
        typeof I == "string" && (I = [I]), I.forEach(q => {
          n[q.toLowerCase()] = D;
        });
      }
      function O(I) {
        let D = K(I);
        return D && !D.disableAutodetect;
      }
      function M(I) {
        I["before:highlightBlock"] && !I["before:highlightElement"] && (I["before:highlightElement"] = D => {
          I["before:highlightBlock"](Object.assign({
            block: D.el
          }, D));
        }), I["after:highlightBlock"] && !I["after:highlightElement"] && (I["after:highlightElement"] = D => {
          I["after:highlightBlock"](Object.assign({
            block: D.el
          }, D));
        });
      }
      function H(I) {
        M(I), r.push(I);
      }
      function $(I) {
        let D = r.indexOf(I);
        D !== -1 && r.splice(D, 1);
      }
      function b(I, D) {
        let q = I;
        r.forEach(function (Y) {
          Y[q] && Y[q](D);
        });
      }
      function C(I) {
        return uo("10.7.0", "highlightBlock will be removed entirely in v12.0"), uo("10.7.0", "Please use highlightElement now."), S(I);
      }
      Object.assign(t, {
        highlight: d,
        highlightAuto: p,
        highlightAll: A,
        highlightElement: S,
        highlightBlock: C,
        configure: T,
        initHighlighting: N,
        initHighlightingOnLoad: v,
        registerLanguage: F,
        unregisterLanguage: G,
        listLanguages: L,
        getLanguage: K,
        registerAliases: W,
        autoDetection: O,
        inherit: _y,
        addPlugin: H,
        removePlugin: $
      }), t.debugMode = function () {
        i = !1;
      }, t.safeMode = function () {
        i = !0;
      }, t.versionString = rH, t.regex = {
        concat: gi,
        lookahead: fy,
        either: mf,
        optional: hY,
        anyNumberOfTimes: SY
      };
      for (let I in Al) typeof Al[I] == "object" && my(Al[I]);
      return Object.assign(t, Al), t;
    },
    _o = yy({});
  _o.newInstance = () => yy({});
  Oy.exports = _o;
  _o.HighlightJS = _o;
  _o.default = _o;
});