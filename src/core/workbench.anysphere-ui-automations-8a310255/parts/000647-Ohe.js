function Ohe(r, e) {
  const a = typeof r == "string" ? {} : {
      ...r.colorReplacements
    },
    s = typeof r == "string" ? r : r.name;
  for (const [l, u] of Object.entries(e?.colorReplacements || {})) typeof u == "string" ? a[l] = u : l === s && Object.assign(a, u);
  return a;
}
function s$(r, e) {
  return r && (e?.[r?.toLowerCase()] || r);
}
function G3r(r) {
  return Array.isArray(r) ? r : [r];
}
async function jFt(r) {
  return Promise.resolve(typeof r == "function" ? r() : r).then(e => e.default || e);
}
function zhe(r) {
  return !r || ["plaintext", "txt", "text", "plain"].includes(r);
}
function W3r(r) {
  return r === "ansi" || zhe(r);
}
function Bhe(r) {
  return r === "none";
}
function H3r(r) {
  return Bhe(r);
}
function qhe(r, e = !1) {
  if (r.length === 0) return [["", 0]];
  const a = r.split(/(\r?\n)/g);
  let s = 0;
  const l = [];
  for (let u = 0; u < a.length; u += 2) {
    const p = e ? a[u] + (a[u + 1] || "") : a[u];
    l.push([p, s]), s += a[u].length, s += a[u + 1]?.length || 0;
  }
  return l;
}
function QMe(r) {
  if (r?.[qFt]) return r;
  const e = {
    ...r
  };
  e.tokenColors && !e.settings && (e.settings = e.tokenColors, delete e.tokenColors), e.type || (e.type = "dark"), e.colorReplacements = {
    ...e.colorReplacements
  }, e.settings || (e.settings = []);
  let {
    bg: a,
    fg: s
  } = e;
  if (!a || !s) {
    const m = e.settings ? e.settings.find(b => !b.name && !b.scope) : void 0;
    m?.settings?.foreground && (s = m.settings.foreground), m?.settings?.background && (a = m.settings.background), !s && e?.colors?.["editor.foreground"] && (s = e.colors["editor.foreground"]), !a && e?.colors?.["editor.background"] && (a = e.colors["editor.background"]), s || (s = e.type === "light" ? zFt.light : zFt.dark), a || (a = e.type === "light" ? BFt.light : BFt.dark), e.fg = s, e.bg = a;
  }
  e.settings[0] && e.settings[0].settings && !e.settings[0].scope || e.settings.unshift({
    settings: {
      foreground: e.fg,
      background: e.bg
    }
  });
  let l = 0;
  const u = new Map();
  function p(m) {
    if (u.has(m)) return u.get(m);
    l += 1;
    const b = `#${l.toString(16).padStart(8, "0").toLowerCase()}`;
    return e.colorReplacements?.[`#${b}`] ? p(m) : (u.set(m, b), b);
  }
  i(p, "getReplacementColor"), e.settings = e.settings.map(m => {
    const b = m.settings?.foreground && !m.settings.foreground.startsWith("#"),
      g = m.settings?.background && !m.settings.background.startsWith("#");
    if (!b && !g) return m;
    const _ = {
      ...m,
      settings: {
        ...m.settings
      }
    };
    if (b) {
      const k = p(m.settings.foreground);
      e.colorReplacements[k] = m.settings.foreground, _.settings.foreground = k;
    }
    if (g) {
      const k = p(m.settings.background);
      e.colorReplacements[k] = m.settings.background, _.settings.background = k;
    }
    return _;
  });
  for (const m of Object.keys(e.colors || {})) if ((m === "editor.foreground" || m === "editor.background" || m.startsWith("terminal.ansi")) && !e.colors[m]?.startsWith("#")) {
    const b = p(e.colors[m]);
    e.colorReplacements[b] = e.colors[m], e.colors[m] = b;
  }
  return Object.defineProperty(e, qFt, {
    enumerable: !1,
    writable: !1,
    value: !0
  }), e;
}
async function V3r(r) {
  return Array.from(new Set((await Promise.all(r.filter(e => !W3r(e)).map(async e => await jFt(e).then(a => Array.isArray(a) ? a : [a])))).flat()));
}
async function Z3r(r) {
  return (await Promise.all(r.map(async e => H3r(e) ? null : QMe(await jFt(e))))).filter(e => !!e);
}
function LFt(r, e) {
  if (!e) return r;
  if (e[r]) {
    const a = new Set([r]);
    for (; e[r];) {
      if (r = e[r], a.has(r)) throw new pm(`Circular alias \`${Array.from(a).join(" -> ")} -> ${r}\``);
      a.add(r);
    }
  }
  return r;
}
function K3r(r) {
  nQ += 1, r.warnings !== !1 && nQ >= 10 && nQ % 10 === 0 && console.warn(`[Shiki] ${nQ} instances have been created. Shiki is supposed to be used as a singleton, consider refactoring your code to cache your highlighter instance; Or call \`highlighter.dispose()\` to release unused instances.`);
  let e = !1;
  if (!r.engine) throw new pm("`engine` option is required for synchronous mode");
  const a = (r.langs || []).flat(1),
    s = (r.themes || []).flat(1).map(QMe),
    l = new axr(new oxr(r.engine, a), s, a, r.langAlias);
  let u;
  function p(R) {
    return LFt(R, r.langAlias);
  }
  i(p, "resolveLangAlias$1");
  function m(R) {
    $();
    const M = l.getGrammar(typeof R == "string" ? R : R.name);
    if (!M) throw new pm(`Language \`${R}\` not found, you may need to load it first`);
    return M;
  }
  i(m, "getLanguage");
  function b(R) {
    if (R === "none") return {
      bg: "",
      fg: "",
      name: "none",
      settings: [],
      type: "dark"
    };
    $();
    const M = l.getTheme(R);
    if (!M) throw new pm(`Theme \`${R}\` not found, you may need to load it first`);
    return M;
  }
  i(b, "getTheme");
  function g(R) {
    $();
    const M = b(R);
    return u !== R && (l.setTheme(M), u = R), {
      theme: M,
      colorMap: l.getColorMap()
    };
  }
  i(g, "setTheme");
  function _() {
    return $(), l.getLoadedThemes();
  }
  i(_, "getLoadedThemes");
  function k() {
    return $(), l.getLoadedLanguages();
  }
  i(k, "getLoadedLanguages");
  function x(...R) {
    $(), l.loadLanguages(R.flat(1));
  }
  i(x, "loadLanguageSync");
  async function C(...R) {
    return x(await V3r(R));
  }
  i(C, "loadLanguage");
  function E(...R) {
    $();
    for (const M of R.flat(1)) l.loadTheme(M);
  }
  i(E, "loadThemeSync");
  async function A(...R) {
    return $(), E(await Z3r(R));
  }
  i(A, "loadTheme");
  function $() {
    if (e) throw new pm("Shiki instance has been disposed");
  }
  i($, "ensureNotDisposed");
  function I() {
    e || (e = !0, l.dispose(), nQ -= 1);
  }
  return i(I, "dispose"), {
    setTheme: g,
    getTheme: b,
    getLanguage: m,
    getLoadedThemes: _,
    getLoadedLanguages: k,
    resolveLangAlias: p,
    loadLanguage: C,
    loadLanguageSync: x,
    loadTheme: A,
    loadThemeSync: E,
    dispose: I,
    [Symbol.dispose]: I
  };
}
function Uhe(r, e) {
  WFt.set(r, e);
}
function tQ(r) {
  return WFt.get(r);
}
function X3r(r) {
  const e = [],
    a = new Set();
  function s(l) {
    if (a.has(l)) return;
    a.add(l);
    const u = l?.nameScopesList?.scopeName;
    u && e.push(u), l.parent && s(l.parent);
  }
  return i(s, "pushScope"), s(r), e;
}
function Y3r(r, e) {
  if (!(r instanceof Ghe)) throw new pm("Invalid grammar state");
  return r.getInternalStack(e);
}
function DFt(r, e, a = {}) {
  const {
    theme: s = r.getLoadedThemes()[0]
  } = a;
  if (zhe(r.resolveLangAlias(a.lang || "text")) || Bhe(s)) return qhe(e).map(m => [{
    content: m[0],
    offset: m[1]
  }]);
  const {
      theme: l,
      colorMap: u
    } = r.setTheme(s),
    p = r.getLanguage(a.lang || "text");
  if (a.grammarState) {
    if (a.grammarState.lang !== p.name) throw new pm(`Grammar state language "${a.grammarState.lang}" does not match highlight language "${p.name}"`);
    if (!a.grammarState.themes.includes(l.name)) throw new pm(`Grammar state themes "${a.grammarState.themes}" do not contain highlight theme "${l.name}"`);
  }
  return Q3r(e, p, l, u, a);
}
function J3r(...r) {
  if (r.length === 2) return tQ(r[1]);
  const [e, a, s = {}] = r,
    {
      lang: l = "text",
      theme: u = e.getLoadedThemes()[0]
    } = s;
  if (zhe(l) || Bhe(u)) throw new pm("Plain language does not have grammar state");
  if (l === "ansi") throw new pm("ANSI language does not have grammar state");
  const {
      theme: p,
      colorMap: m
    } = e.setTheme(u),
    b = e.getLanguage(l);
  return new Ghe(ePe(a, b, p, m, s).stateStack, b.name, p.name);
}
function Q3r(r, e, a, s, l) {
  const u = ePe(r, e, a, s, l),
    p = new Ghe(u.stateStack, e.name, a.name);
  return Uhe(u.tokens, p), u.tokens;
}
function ePe(r, e, a, s, l) {
  const u = Ohe(a, l),
    {
      tokenizeMaxLineLength: p = 0,
      tokenizeTimeLimit: m = 500
    } = l,
    b = qhe(r);
  let g = l.grammarState ? Y3r(l.grammarState, a.name) ?? JMe : l.grammarContextCode != null ? ePe(l.grammarContextCode, e, a, s, {
      ...l,
      grammarState: void 0,
      grammarContextCode: void 0
    }).stateStack : JMe,
    _ = [];
  const k = [];
  for (let x = 0, C = b.length; x < C; x++) {
    const [E, A] = b[x];
    if (E === "") {
      _ = [], k.push([]);
      continue;
    }
    if (p > 0 && E.length >= p) {
      _ = [], k.push([{
        content: E,
        offset: A,
        color: "",
        fontStyle: 0
      }]);
      continue;
    }
    let $, I, R;
    l.includeExplanation && ($ = e.tokenizeLine(E, g, m), I = $.tokens, R = 0);
    const M = e.tokenizeLine2(E, g, m),
      P = M.tokens.length / 2;
    for (let j = 0; j < P; j++) {
      const L = M.tokens[2 * j],
        z = j + 1 < P ? M.tokens[2 * j + 2] : E.length;
      if (L === z) continue;
      const B = M.tokens[2 * j + 1],
        F = s$(s[KB.getForeground(B)], u),
        q = KB.getFontStyle(B),
        H = {
          content: E.substring(L, z),
          offset: A + L,
          color: F,
          fontStyle: q
        };
      if (l.includeExplanation) {
        const Z = [];
        if (l.includeExplanation !== "scopeName") for (const K of a.settings) {
          let X;
          switch (typeof K.scope) {
            case "string":
              X = K.scope.split(/,/).map(J => J.trim());
              break;
            case "object":
              X = K.scope;
              break;
            default:
              continue;
          }
          Z.push({
            settings: K,
            selectors: X.map(J => J.split(/ /))
          });
        }
        H.explanation = [];
        let V = 0;
        for (; L + V < z;) {
          const K = I[R],
            X = E.substring(K.startIndex, K.endIndex);
          V += X.length, H.explanation.push({
            content: X,
            scopes: l.includeExplanation === "scopeName" ? exr(K.scopes) : txr(Z, K.scopes)
          }), R += 1;
        }
      }
      _.push(H);
    }
    k.push(_), _ = [], g = M.ruleStack;
  }
  return {
    tokens: k,
    stateStack: g
  };
}
function exr(r) {
  return r.map(e => ({
    scopeName: e
  }));
}
function txr(r, e) {
  const a = [];
  for (let s = 0, l = e.length; s < l; s++) {
    const u = e[s];
    a[s] = {
      scopeName: u,
      themeMatches: rxr(r, u, e.slice(0, s))
    };
  }
  return a;
}
function FFt(r, e) {
  return r === e || e.substring(0, r.length) === r && e[r.length] === ".";
}
function nxr(r, e, a) {
  if (!FFt(r[r.length - 1], e)) return !1;
  let s = r.length - 2,
    l = a.length - 1;
  for (; s >= 0 && l >= 0;) FFt(r[s], a[l]) && (s -= 1), l -= 1;
  return s === -1;
}
function rxr(r, e, a) {
  const s = [];
  for (const {
    selectors: l,
    settings: u
  } of r) for (const p of l) if (nxr(p, e, a)) {
    s.push(u);
    break;
  }
  return s;
}
function OFt(r, e, a, s = DFt) {
  const l = Object.entries(a.themes).filter(g => g[1]).map(g => ({
      color: g[0],
      theme: g[1]
    })),
    u = l.map(g => {
      const _ = s(r, e, {
        ...a,
        theme: g.theme
      });
      return {
        tokens: _,
        state: tQ(_),
        theme: typeof g.theme == "string" ? g.theme : g.theme.name
      };
    }),
    p = ixr(...u.map(g => g.tokens)),
    m = p[0].map((g, _) => g.map((k, x) => {
      const C = {
        content: k.content,
        variants: {},
        offset: k.offset
      };
      return "includeExplanation" in a && a.includeExplanation && (C.explanation = k.explanation), p.forEach((E, A) => {
        const {
          content: $,
          explanation: I,
          offset: R,
          ...M
        } = E[_][x];
        C.variants[l[A].color] = M;
      }), C;
    })),
    b = u[0].state ? new Ghe(Object.fromEntries(u.map(g => [g.theme, g.state?.getInternalStack(g.theme)])), u[0].state.lang) : void 0;
  return b && Uhe(m, b), m;
}
function ixr(...r) {
  const e = r.map(() => []),
    a = r.length;
  for (let s = 0; s < r[0].length; s++) {
    const l = r.map(b => b[s]),
      u = e.map(() => []);
    e.forEach((b, g) => b.push(u[g]));
    const p = l.map(() => 0),
      m = l.map(b => b[0]);
    for (; m.every(b => b);) {
      const b = Math.min(...m.map(g => g.content.length));
      for (let g = 0; g < a; g++) {
        const _ = m[g];
        _.content.length === b ? (u[g].push(_), p[g] += 1, m[g] = l[g][p[g]]) : (u[g].push({
          ..._,
          content: _.content.slice(0, b)
        }), m[g] = {
          ..._,
          content: _.content.slice(b),
          offset: _.offset + b
        });
      }
    }
  }
  return e;
}
var zFt,
  BFt,
  qFt,
  UFt,
  axr,
  GFt,
  oxr,
  nQ,
  WFt,
  tPe,
  Ghe,
  b9i = Te({
    "index.mjs"() {
      BMe(), U3r(), BMe(), i(Ohe, "resolveColorReplacements"), i(s$, "applyColorReplacements"), i(G3r, "toArray"), i(jFt, "normalizeGetter"), i(zhe, "isPlainLang"), i(W3r, "isSpecialLang"), i(Bhe, "isNoneTheme"), i(H3r, "isSpecialTheme"), i(qhe, "splitLines"), zFt = {
        light: "#333333",
        dark: "#bbbbbb"
      }, BFt = {
        light: "#fffffe",
        dark: "#1e1e1e"
      }, qFt = "__shiki_resolved", i(QMe, "normalizeTheme"), i(V3r, "resolveLangs"), i(Z3r, "resolveThemes"), i(LFt, "resolveLangAlias"), axr = (UFt = class extends q3r {
        constructor(r, e, a, s = {}) {
          super(r), Ye(this, "_resolvedThemes", new Map()), Ye(this, "_resolvedGrammars", new Map()), Ye(this, "_langMap", new Map()), Ye(this, "_langGraph", new Map()), Ye(this, "_textmateThemeCache", new WeakMap()), Ye(this, "_loadedThemesCache", null), Ye(this, "_loadedLanguagesCache", null), this._resolver = r, this._themes = e, this._langs = a, this._alias = s, this._themes.map(l => this.loadTheme(l)), this.loadLanguages(this._langs);
        }
        getTheme(r) {
          return typeof r == "string" ? this._resolvedThemes.get(r) : this.loadTheme(r);
        }
        loadTheme(r) {
          const e = QMe(r);
          return e.name && (this._resolvedThemes.set(e.name, e), this._loadedThemesCache = null), e;
        }
        getLoadedThemes() {
          return this._loadedThemesCache || (this._loadedThemesCache = [...this._resolvedThemes.keys()]), this._loadedThemesCache;
        }
        setTheme(r) {
          let e = this._textmateThemeCache.get(r);
          e || (e = Lhe.createFromRawTheme(r), this._textmateThemeCache.set(r, e)), this._syncRegistry.setTheme(e);
        }
        getGrammar(r) {
          return r = LFt(r, this._alias), this._resolvedGrammars.get(r);
        }
        loadLanguage(r) {
          if (this.getGrammar(r.name)) return;
          const e = new Set([...this._langMap.values()].filter(l => l.embeddedLangsLazy?.includes(r.name)));
          this._resolver.addLanguage(r);
          const a = {
            balancedBracketSelectors: r.balancedBracketSelectors || ["*"],
            unbalancedBracketSelectors: r.unbalancedBracketSelectors || []
          };
          this._syncRegistry._rawGrammars.set(r.scopeName, r);
          const s = this.loadGrammarWithConfiguration(r.scopeName, 1, a);
          if (s.name = r.name, this._resolvedGrammars.set(r.name, s), r.aliases && r.aliases.forEach(l => {
            this._alias[l] = r.name;
          }), this._loadedLanguagesCache = null, e.size) for (const l of e) this._resolvedGrammars.delete(l.name), this._loadedLanguagesCache = null, this._syncRegistry?._injectionGrammars?.delete(l.scopeName), this._syncRegistry?._grammars?.delete(l.scopeName), this.loadLanguage(this._langMap.get(l.name));
        }
        dispose() {
          super.dispose(), this._resolvedThemes.clear(), this._resolvedGrammars.clear(), this._langMap.clear(), this._langGraph.clear(), this._loadedThemesCache = null;
        }
        loadLanguages(r) {
          for (const s of r) this.resolveEmbeddedLanguages(s);
          const e = Array.from(this._langGraph.entries()),
            a = e.filter(([s, l]) => !l);
          if (a.length) {
            const s = e.filter(([l, u]) => u ? (u.embeddedLanguages || u.embeddedLangs)?.some(p => a.map(([m]) => m).includes(p)) : !1).filter(l => !a.includes(l));
            throw new pm(`Missing languages ${a.map(([l]) => `\`${l}\``).join(", ")}, required by ${s.map(([l]) => `\`${l}\``).join(", ")}`);
          }
          for (const [s, l] of e) this._resolver.addLanguage(l);
          for (const [s, l] of e) this.loadLanguage(l);
        }
        getLoadedLanguages() {
          return this._loadedLanguagesCache || (this._loadedLanguagesCache = [...new Set([...this._resolvedGrammars.keys(), ...Object.keys(this._alias)])]), this._loadedLanguagesCache;
        }
        resolveEmbeddedLanguages(r) {
          this._langMap.set(r.name, r), this._langGraph.set(r.name, r);
          const e = r.embeddedLanguages ?? r.embeddedLangs;
          if (e) for (const a of e) this._langGraph.set(a, this._langMap.get(a));
        }
      }, i(UFt, "Registry"), UFt), oxr = (GFt = class {
        constructor(r, e) {
          Ye(this, "_langs", new Map()), Ye(this, "_scopeToLang", new Map()), Ye(this, "_injections", new Map()), Ye(this, "_onigLib"), this._onigLib = {
            createOnigScanner: i(a => r.createScanner(a), "createOnigScanner"),
            createOnigString: i(a => r.createString(a), "createOnigString")
          }, e.forEach(a => this.addLanguage(a));
        }
        get onigLib() {
          return this._onigLib;
        }
        getLangRegistration(r) {
          return this._langs.get(r);
        }
        loadGrammar(r) {
          return this._scopeToLang.get(r);
        }
        addLanguage(r) {
          this._langs.set(r.name, r), r.aliases && r.aliases.forEach(e => {
            this._langs.set(e, r);
          }), this._scopeToLang.set(r.scopeName, r), r.injectTo && r.injectTo.forEach(e => {
            this._injections.get(e) || this._injections.set(e, []), this._injections.get(e).push(r.scopeName);
          });
        }
        getInjections(r) {
          const e = r.split(".");
          let a = [];
          for (let s = 1; s <= e.length; s++) {
            const l = e.slice(0, s).join(".");
            a = [...a, ...(this._injections.get(l) || [])];
          }
          return a;
        }
      }, i(GFt, "Resolver"), GFt), nQ = 0, i(K3r, "createShikiPrimitive"), WFt = new WeakMap(), i(Uhe, "setLastGrammarStateToMap"), i(tQ, "getLastGrammarStateFromMap"), Ghe = (tPe = class {
        constructor(...r) {
          if (Ye(this, "_stacks", {}), Ye(this, "lang"), r.length === 2) {
            const [e, a] = r;
            this.lang = a, this._stacks = e;
          } else {
            const [e, a, s] = r;
            this.lang = a, this._stacks = {
              [s]: e
            };
          }
        }
        get themes() {
          return Object.keys(this._stacks);
        }
        get theme() {
          return this.themes[0];
        }
        get _stack() {
          return this._stacks[this.theme];
        }
        static initial(r, e) {
          return new tPe(Object.fromEntries(G3r(e).map(a => [a, JMe])), r);
        }
        getInternalStack(r = this.theme) {
          return this._stacks[r];
        }
        getScopes(r = this.theme) {
          return X3r(this._stacks[r]);
        }
        toJSON() {
          return {
            lang: this.lang,
            theme: this.theme,
            themes: this.themes,
            scopes: this.getScopes()
          };
        }
      }, i(tPe, "GrammarState"), tPe), i(X3r, "getScopes"), i(Y3r, "getGrammarStack"), i(DFt, "codeToTokensBase"), i(J3r, "getLastGrammarState"), i(Q3r, "tokenizeWithTheme"), i(ePe, "_tokenizeWithTheme"), i(exr, "explainThemeScopesNameOnly"), i(txr, "explainThemeScopesFull"), i(FFt, "matchesOne"), i(nxr, "matches"), i(rxr, "explainThemeScope"), i(OFt, "codeToTokensWithThemes"), i(ixr, "alignThemesTokenization");
    }
  });
function sxr(r, e) {
  if (r = r.replace(e.subset ? cxr(e.subset) : uxr, s), e.subset || e.escapeOnly) return r;
  return r.replace(dxr, a).replace(pxr, s);
  function a(l, u, p) {
    return e.format((l.charCodeAt(0) - 55296) * 1024 + l.charCodeAt(1) - 56320 + 65536, p.charCodeAt(u + 2), e);
  }
  function s(l, u, p) {
    return e.format(l.charCodeAt(0), p.charCodeAt(u + 1), e);
  }
}
function cxr(r) {
  let e = HFt.get(r);
  return e || (e = lxr(r), HFt.set(r, e)), e;
}
function lxr(r) {
  const e = [];
  let a = -1;
  for (; ++a < r.length;) e.push(r[a].replace(mxr, "\\$&"));
  return new RegExp("(?:" + e.join("|") + ")", "g");
}
var uxr,
  dxr,
  pxr,
  mxr,
  HFt,
  y9i = Te({
    "core.js"() {
      uxr = /["&'<>`]/g, dxr = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, pxr = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, mxr = /[|\\{}()[\]^$+*?.]/g, HFt = new WeakMap(), i(sxr, "core"), i(cxr, "charactersToExpressionCached"), i(lxr, "charactersToExpression");
    }
  });
function fxr(r, e, a) {
  const s = "&#x" + r.toString(16).toUpperCase();
  return a && e && !hxr.test(String.fromCharCode(e)) ? s : s + ";";
}
var hxr,
  w9i = Te({
    "to-hexadecimal.js"() {
      hxr = /[\dA-Fa-f]/, i(fxr, "toHexadecimal");
    }
  });
function gxr(r, e, a) {
  const s = "&#" + String(r);
  return a && e && !bxr.test(String.fromCharCode(e)) ? s : s + ";";
}
var bxr,
  _9i = Te({
    "to-decimal.js"() {
      bxr = /\d/, i(gxr, "toDecimal");
    }
  }),
  yxr,
  v9i = Te({
    "index.js"() {
      yxr = ["AElig", "AMP", "Aacute", "Acirc", "Agrave", "Aring", "Atilde", "Auml", "COPY", "Ccedil", "ETH", "Eacute", "Ecirc", "Egrave", "Euml", "GT", "Iacute", "Icirc", "Igrave", "Iuml", "LT", "Ntilde", "Oacute", "Ocirc", "Ograve", "Oslash", "Otilde", "Ouml", "QUOT", "REG", "THORN", "Uacute", "Ucirc", "Ugrave", "Uuml", "Yacute", "aacute", "acirc", "acute", "aelig", "agrave", "amp", "aring", "atilde", "auml", "brvbar", "ccedil", "cedil", "cent", "copy", "curren", "deg", "divide", "eacute", "ecirc", "egrave", "eth", "euml", "frac12", "frac14", "frac34", "gt", "iacute", "icirc", "iexcl", "igrave", "iquest", "iuml", "laquo", "lt", "macr", "micro", "middot", "nbsp", "not", "ntilde", "oacute", "ocirc", "ograve", "ordf", "ordm", "oslash", "otilde", "ouml", "para", "plusmn", "pound", "quot", "raquo", "reg", "sect", "shy", "sup1", "sup2", "sup3", "szlig", "thorn", "times", "uacute", "ucirc", "ugrave", "uml", "uuml", "yacute", "yen", "yuml"];
    }
  }),
  nPe,
  k9i = Te({
    "index.js"() {
      nPe = {
        nbsp: "\xA0",
        iexcl: "\xA1",
        cent: "\xA2",
        pound: "\xA3",
        curren: "\xA4",
        yen: "\xA5",
        brvbar: "\xA6",
        sect: "\xA7",
        uml: "\xA8",
        copy: "\xA9",
        ordf: "\xAA",
        laquo: "\xAB",
        not: "\xAC",
        shy: "\xAD",
        reg: "\xAE",
        macr: "\xAF",
        deg: "\xB0",
        plusmn: "\xB1",
        sup2: "\xB2",
        sup3: "\xB3",
        acute: "\xB4",
        micro: "\xB5",
        para: "\xB6",
        middot: "\xB7",
        cedil: "\xB8",
        sup1: "\xB9",
        ordm: "\xBA",
        raquo: "\xBB",
        frac14: "\xBC",
        frac12: "\xBD",
        frac34: "\xBE",
        iquest: "\xBF",
        Agrave: "\xC0",
        Aacute: "\xC1",
        Acirc: "\xC2",
        Atilde: "\xC3",
        Auml: "\xC4",
        Aring: "\xC5",
        AElig: "\xC6",
        Ccedil: "\xC7",
        Egrave: "\xC8",
        Eacute: "\xC9",
        Ecirc: "\xCA",
        Euml: "\xCB",
        Igrave: "\xCC",
        Iacute: "\xCD",
        Icirc: "\xCE",
        Iuml: "\xCF",
        ETH: "\xD0",
        Ntilde: "\xD1",
        Ograve: "\xD2",
        Oacute: "\xD3",
        Ocirc: "\xD4",
        Otilde: "\xD5",
        Ouml: "\xD6",
        times: "\xD7",
        Oslash: "\xD8",
        Ugrave: "\xD9",
        Uacute: "\xDA",
        Ucirc: "\xDB",
        Uuml: "\xDC",
        Yacute: "\xDD",
        THORN: "\xDE",
        szlig: "\xDF",
        agrave: "\xE0",
        aacute: "\xE1",
        acirc: "\xE2",
        atilde: "\xE3",
        auml: "\xE4",
        aring: "\xE5",
        aelig: "\xE6",
        ccedil: "\xE7",
        egrave: "\xE8",
        eacute: "\xE9",
        ecirc: "\xEA",
        euml: "\xEB",
        igrave: "\xEC",
        iacute: "\xED",
        icirc: "\xEE",
        iuml: "\xEF",
        eth: "\xF0",
        ntilde: "\xF1",
        ograve: "\xF2",
        oacute: "\xF3",
        ocirc: "\xF4",
        otilde: "\xF5",
        ouml: "\xF6",
        divide: "\xF7",
        oslash: "\xF8",
        ugrave: "\xF9",
        uacute: "\xFA",
        ucirc: "\xFB",
        uuml: "\xFC",
        yacute: "\xFD",
        thorn: "\xFE",
        yuml: "\xFF",
        fnof: "\u0192",
        Alpha: "\u0391",
        Beta: "\u0392",
        Gamma: "\u0393",
        Delta: "\u0394",
        Epsilon: "\u0395",
        Zeta: "\u0396",
        Eta: "\u0397",
        Theta: "\u0398",
        Iota: "\u0399",
        Kappa: "\u039A",
        Lambda: "\u039B",
        Mu: "\u039C",
        Nu: "\u039D",
        Xi: "\u039E",
        Omicron: "\u039F",
        Pi: "\u03A0",
        Rho: "\u03A1",
        Sigma: "\u03A3",
        Tau: "\u03A4",
        Upsilon: "\u03A5",
        Phi: "\u03A6",
        Chi: "\u03A7",
        Psi: "\u03A8",
        Omega: "\u03A9",
        alpha: "\u03B1",
        beta: "\u03B2",
        gamma: "\u03B3",
        delta: "\u03B4",
        epsilon: "\u03B5",
        zeta: "\u03B6",
        eta: "\u03B7",
        theta: "\u03B8",
        iota: "\u03B9",
        kappa: "\u03BA",
        lambda: "\u03BB",
        mu: "\u03BC",
        nu: "\u03BD",
        xi: "\u03BE",
        omicron: "\u03BF",
        pi: "\u03C0",
        rho: "\u03C1",
        sigmaf: "\u03C2",
        sigma: "\u03C3",
        tau: "\u03C4",
        upsilon: "\u03C5",
        phi: "\u03C6",
        chi: "\u03C7",
        psi: "\u03C8",
        omega: "\u03C9",
        thetasym: "\u03D1",
        upsih: "\u03D2",
        piv: "\u03D6",
        bull: "\u2022",
        hellip: "\u2026",
        prime: "\u2032",
        Prime: "\u2033",
        oline: "\u203E",
        frasl: "\u2044",
        weierp: "\u2118",
        image: "\u2111",
        real: "\u211C",
        trade: "\u2122",
        alefsym: "\u2135",
        larr: "\u2190",
        uarr: "\u2191",
        rarr: "\u2192",
        darr: "\u2193",
        harr: "\u2194",
        crarr: "\u21B5",
        lArr: "\u21D0",
        uArr: "\u21D1",
        rArr: "\u21D2",
        dArr: "\u21D3",
        hArr: "\u21D4",
        forall: "\u2200",
        part: "\u2202",
        exist: "\u2203",
        empty: "\u2205",
        nabla: "\u2207",
        isin: "\u2208",
        notin: "\u2209",
        ni: "\u220B",
        prod: "\u220F",
        sum: "\u2211",
        minus: "\u2212",
        lowast: "\u2217",
        radic: "\u221A",
        prop: "\u221D",
        infin: "\u221E",
        ang: "\u2220",
        and: "\u2227",
        or: "\u2228",
        cap: "\u2229",
        cup: "\u222A",
        int: "\u222B",
        there4: "\u2234",
        sim: "\u223C",
        cong: "\u2245",
        asymp: "\u2248",
        ne: "\u2260",
        equiv: "\u2261",
        le: "\u2264",
        ge: "\u2265",
        sub: "\u2282",
        sup: "\u2283",
        nsub: "\u2284",
        sube: "\u2286",
        supe: "\u2287",
        oplus: "\u2295",
        otimes: "\u2297",
        perp: "\u22A5",
        sdot: "\u22C5",
        lceil: "\u2308",
        rceil: "\u2309",
        lfloor: "\u230A",
        rfloor: "\u230B",
        lang: "\u2329",
        rang: "\u232A",
        loz: "\u25CA",
        spades: "\u2660",
        clubs: "\u2663",
        hearts: "\u2665",
        diams: "\u2666",
        quot: '"',
        amp: "&",
        lt: "<",
        gt: ">",
        OElig: "\u0152",
        oelig: "\u0153",
        Scaron: "\u0160",
        scaron: "\u0161",
        Yuml: "\u0178",
        circ: "\u02C6",
        tilde: "\u02DC",
        ensp: "\u2002",
        emsp: "\u2003",
        thinsp: "\u2009",
        zwnj: "\u200C",
        zwj: "\u200D",
        lrm: "\u200E",
        rlm: "\u200F",
        ndash: "\u2013",
        mdash: "\u2014",
        lsquo: "\u2018",
        rsquo: "\u2019",
        sbquo: "\u201A",
        ldquo: "\u201C",
        rdquo: "\u201D",
        bdquo: "\u201E",
        dagger: "\u2020",
        Dagger: "\u2021",
        permil: "\u2030",
        lsaquo: "\u2039",
        rsaquo: "\u203A",
        euro: "\u20AC"
      };
    }
  }),
  wxr,
  x9i = Te({
    "dangerous.js"() {
      wxr = ["cent", "copy", "divide", "gt", "lt", "not", "para", "times"];
    }
  });
function _xr(r, e, a, s) {
  const l = String.fromCharCode(r);
  if (VFt.call(rPe, l)) {
    const u = rPe[l],
      p = "&" + u;
    return a && yxr.includes(u) && !wxr.includes(u) && (!s || e && e !== 61 && vxr.test(String.fromCharCode(e))) ? p : p + ";";
  }
  return "";
}
var VFt,
  rPe,
  iPe,
  vxr,
  C9i = Te({
    "to-named.js"() {
      v9i(), k9i(), x9i(), VFt = {}.hasOwnProperty, rPe = {};
      for (iPe in nPe) VFt.call(nPe, iPe) && (rPe[nPe[iPe]] = iPe);
      vxr = /[^\dA-Za-z]/, i(_xr, "toNamed");
    }
  });
function kxr(r, e, a) {
  let s = fxr(r, e, a.omitOptionalSemicolons),
    l;
  if ((a.useNamedReferences || a.useShortestReferences) && (l = _xr(r, e, a.omitOptionalSemicolons, a.attribute)), (a.useShortestReferences || !l) && a.useShortestReferences) {
    const u = gxr(r, e, a.omitOptionalSemicolons);
    u.length < s.length && (s = u);
  }
  return l && (!a.useShortestReferences || l.length < s.length) ? l : s;
}
var S9i = Te({
  "format-smart.js"() {
    w9i(), _9i(), C9i(), i(kxr, "formatSmart");
  }
});
function YB(r, e) {
  return sxr(r, Object.assign({
    format: kxr
  }, e));
}
var E9i = Te({
    "index.js"() {
      y9i(), S9i(), i(YB, "stringifyEntities");
    }
  }),
  ZFt = Te({
    "index.js"() {
      E9i();
    }
  });
function xxr(r, e, a, s) {
  return s.settings.bogusComments ? "<?" + YB(r.value, Object.assign({}, s.settings.characterReferences, {
    subset: Sxr
  })) + ">" : "<!--" + r.value.replace(Cxr, l) + "-->";
  function l(u) {
    return YB(u, Object.assign({}, s.settings.characterReferences, {
      subset: Exr
    }));
  }
}
var Cxr,
  Sxr,
  Exr,
  A9i = Te({
    "comment.js"() {
      ZFt(), Cxr = /^>|^->|<!--|-->|--!>|<!-$/g, Sxr = [">"], Exr = ["<", ">"], i(xxr, "comment");
    }
  });
function Axr(r, e, a, s) {
  return "<!" + (s.settings.upperDoctype ? "DOCTYPE" : "doctype") + (s.settings.tightDoctype ? "" : " ") + "html>";
}
var T9i = Te({
  "doctype.js"() {
    i(Axr, "doctype");
  }
});
function KFt(r) {
  return e;
  function e(a, s, l) {
    const u = a ? a.children : Txr;
    let p = (s || 0) + r,
      m = u[p];
    if (!l) for (; m && rhe(m);) p += r, m = u[p];
    return m;
  }
}
var Pg,
  XFt,
  Txr,
  $xr = Te({
    "siblings.js"() {
      ARe(), Pg = KFt(1), XFt = KFt(-1), Txr = [], i(KFt, "siblings");
    }
  });
function YFt(r) {
  return e;
  function e(a, s, l) {
    return Ixr.call(r, a.tagName) && r[a.tagName](a, s, l);
  }
}
var Ixr,
  Nxr = Te({
    "omission.js"() {
      Ixr = {}.hasOwnProperty, i(YFt, "omission");
    }
  });
function aPe(r, e, a) {
  const s = Pg(a, e, !0);
  return !s || s.type !== "comment" && !(s.type === "text" && rhe(s.value.charAt(0)));
}
function Rxr(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type !== "comment";
}
function Mxr(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type !== "comment";
}
function Pxr(r, e, a) {
  const s = Pg(a, e);
  return s ? s.type === "element" && (s.tagName === "address" || s.tagName === "article" || s.tagName === "aside" || s.tagName === "blockquote" || s.tagName === "details" || s.tagName === "div" || s.tagName === "dl" || s.tagName === "fieldset" || s.tagName === "figcaption" || s.tagName === "figure" || s.tagName === "footer" || s.tagName === "form" || s.tagName === "h1" || s.tagName === "h2" || s.tagName === "h3" || s.tagName === "h4" || s.tagName === "h5" || s.tagName === "h6" || s.tagName === "header" || s.tagName === "hgroup" || s.tagName === "hr" || s.tagName === "main" || s.tagName === "menu" || s.tagName === "nav" || s.tagName === "ol" || s.tagName === "p" || s.tagName === "pre" || s.tagName === "section" || s.tagName === "table" || s.tagName === "ul") : !a || !(a.type === "element" && (a.tagName === "a" || a.tagName === "audio" || a.tagName === "del" || a.tagName === "ins" || a.tagName === "map" || a.tagName === "noscript" || a.tagName === "video"));
}
function jxr(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type === "element" && s.tagName === "li";
}
function Lxr(r, e, a) {
  const s = Pg(a, e);
  return !!(s && s.type === "element" && (s.tagName === "dt" || s.tagName === "dd"));
}
function Dxr(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type === "element" && (s.tagName === "dt" || s.tagName === "dd");
}
function JFt(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type === "element" && (s.tagName === "rp" || s.tagName === "rt");
}
function Fxr(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type === "element" && s.tagName === "optgroup";
}
function Oxr(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type === "element" && (s.tagName === "option" || s.tagName === "optgroup");
}
function zxr(r, e, a) {
  const s = Pg(a, e);
  return !!(s && s.type === "element" && (s.tagName === "tbody" || s.tagName === "tfoot"));
}
function Bxr(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type === "element" && (s.tagName === "tbody" || s.tagName === "tfoot");
}
function qxr(r, e, a) {
  return !Pg(a, e);
}
function Uxr(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type === "element" && s.tagName === "tr";
}
function QFt(r, e, a) {
  const s = Pg(a, e);
  return !s || s.type === "element" && (s.tagName === "td" || s.tagName === "th");
}
var oPe,
  Gxr = Te({
    "closing.js"() {
      ARe(), $xr(), Nxr(), oPe = YFt({
        body: Mxr,
        caption: aPe,
        colgroup: aPe,
        dd: Dxr,
        dt: Lxr,
        head: aPe,
        html: Rxr,
        li: jxr,
        optgroup: Fxr,
        option: Oxr,
        p: Pxr,
        rp: JFt,
        rt: JFt,
        tbody: Bxr,
        td: QFt,
        tfoot: qxr,
        th: QFt,
        thead: zxr,
        tr: Uxr
      }), i(aPe, "headOrColgroupOrCaption"), i(Rxr, "html"), i(Mxr, "body"), i(Pxr, "p"), i(jxr, "li"), i(Lxr, "dt"), i(Dxr, "dd"), i(JFt, "rubyElement"), i(Fxr, "optgroup"), i(Oxr, "option"), i(zxr, "thead"), i(Bxr, "tbody"), i(qxr, "tfoot"), i(Uxr, "tr"), i(QFt, "cells");
    }
  });
function Wxr(r) {
  const e = Pg(r, -1);
  return !e || e.type !== "comment";
}
function Hxr(r) {
  const e = new Set();
  for (const s of r.children) if (s.type === "element" && (s.tagName === "base" || s.tagName === "title")) {
    if (e.has(s.tagName)) return !1;
    e.add(s.tagName);
  }
  const a = r.children[0];
  return !a || a.type === "element";
}
function Vxr(r) {
  const e = Pg(r, -1, !0);
  return !e || e.type !== "comment" && !(e.type === "text" && rhe(e.value.charAt(0))) && !(e.type === "element" && (e.tagName === "meta" || e.tagName === "link" || e.tagName === "script" || e.tagName === "style" || e.tagName === "template"));
}
function Zxr(r, e, a) {
  const s = XFt(a, e),
    l = Pg(r, -1, !0);
  return a && s && s.type === "element" && s.tagName === "colgroup" && oPe(s, a.children.indexOf(s), a) ? !1 : !!(l && l.type === "element" && l.tagName === "col");
}
function Kxr(r, e, a) {
  const s = XFt(a, e),
    l = Pg(r, -1);
  return a && s && s.type === "element" && (s.tagName === "thead" || s.tagName === "tbody") && oPe(s, a.children.indexOf(s), a) ? !1 : !!(l && l.type === "element" && l.tagName === "tr");
}
var Xxr,
  $9i = Te({
    "opening.js"() {
      ARe(), $xr(), Gxr(), Nxr(), Xxr = YFt({
        body: Vxr,
        colgroup: Zxr,
        head: Hxr,
        html: Wxr,
        tbody: Kxr
      }), i(Wxr, "html"), i(Hxr, "head"), i(Vxr, "body"), i(Zxr, "colgroup"), i(Kxr, "tbody");
    }
  });
function Yxr(r, e, a, s) {
  const l = s.schema,
    u = l.space === "svg" ? !1 : s.settings.omitOptionalTags;
  let p = l.space === "svg" ? s.settings.closeEmptyElements : s.settings.voids.includes(r.tagName.toLowerCase());
  const m = [];
  let b;
  l.space === "html" && r.tagName === "svg" && (s.schema = CC);
  const g = Jxr(s, r.properties),
    _ = s.all(l.space === "html" && r.tagName === "template" ? r.content : r);
  return s.schema = l, _ && (p = !1), (g || !u || !Xxr(r, e, a)) && (m.push("<", r.tagName, g ? " " + g : ""), p && (l.space === "svg" || s.settings.closeSelfClosing) && (b = g.charAt(g.length - 1), (!s.settings.tightSelfClosing || b === "/" || b && b !== '"' && b !== "'") && m.push(" "), m.push("/")), m.push(">")), m.push(_), !p && (!u || !oPe(r, e, a)) && m.push("</" + r.tagName + ">"), m.join("");
}