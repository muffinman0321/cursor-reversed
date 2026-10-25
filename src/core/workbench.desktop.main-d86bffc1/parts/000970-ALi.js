function ALi(e, t) {
  const n = typeof e == "string" ? {} : {
      ...e.colorReplacements
    },
    i = typeof e == "string" ? e : e.name;
  for (const [r, s] of Object.entries(t?.colorReplacements || {})) typeof s == "string" ? n[r] = s : r === i && Object.assign(n, s);
  return n;
}
function cQe(e, t) {
  return e && (t?.[e?.toLowerCase()] || e);
}
function iIf(e) {
  return Array.isArray(e) ? e : [e];
}
async function r4l(e) {
  return Promise.resolve(typeof e == "function" ? e() : e).then(t => t.default || t);
}
function RLi(e) {
  return !e || ["plaintext", "txt", "text", "plain"].includes(e);
}
function rIf(e) {
  return e === "ansi" || RLi(e);
}
function MLi(e) {
  return e === "none";
}
function sIf(e) {
  return MLi(e);
}
function DLi(e, t = !1) {
  if (e.length === 0) return [["", 0]];
  const n = e.split(/(\r?\n)/g);
  let i = 0;
  const r = [];
  for (let s = 0; s < n.length; s += 2) {
    const o = t ? n[s] + (n[s + 1] || "") : n[s];
    r.push([o, i]), i += n[s].length, i += n[s + 1]?.length || 0;
  }
  return r;
}
function XIs(e) {
  if (e?.[exs]) return e;
  const t = {
    ...e
  };
  t.tokenColors && !t.settings && (t.settings = t.tokenColors, delete t.tokenColors), t.type || (t.type = "dark"), t.colorReplacements = {
    ...t.colorReplacements
  }, t.settings || (t.settings = []);
  let {
    bg: n,
    fg: i
  } = t;
  if (!n || !i) {
    const a = t.settings ? t.settings.find(c => !c.name && !c.scope) : void 0;
    a?.settings?.foreground && (i = a.settings.foreground), a?.settings?.background && (n = a.settings.background), !i && t?.colors?.["editor.foreground"] && (i = t.colors["editor.foreground"]), !n && t?.colors?.["editor.background"] && (n = t.colors["editor.background"]), i || (i = t.type === "light" ? QIs.light : QIs.dark), n || (n = t.type === "light" ? JIs.light : JIs.dark), t.fg = i, t.bg = n;
  }
  t.settings[0] && t.settings[0].settings && !t.settings[0].scope || t.settings.unshift({
    settings: {
      foreground: t.fg,
      background: t.bg
    }
  });
  let r = 0;
  const s = new Map();
  function o(a) {
    if (s.has(a)) return s.get(a);
    r += 1;
    const c = `#${r.toString(16).padStart(8, "0").toLowerCase()}`;
    return t.colorReplacements?.[`#${c}`] ? o(a) : (s.set(a, c), c);
  }
  t.settings = t.settings.map(a => {
    const c = a.settings?.foreground && !a.settings.foreground.startsWith("#"),
      l = a.settings?.background && !a.settings.background.startsWith("#");
    if (!c && !l) return a;
    const u = {
      ...a,
      settings: {
        ...a.settings
      }
    };
    if (c) {
      const h = o(a.settings.foreground);
      t.colorReplacements[h] = a.settings.foreground, u.settings.foreground = h;
    }
    if (l) {
      const h = o(a.settings.background);
      t.colorReplacements[h] = a.settings.background, u.settings.background = h;
    }
    return u;
  });
  for (const a of Object.keys(t.colors || {})) if ((a === "editor.foreground" || a === "editor.background" || a.startsWith("terminal.ansi")) && !t.colors[a]?.startsWith("#")) {
    const c = o(t.colors[a]);
    t.colorReplacements[c] = t.colors[a], t.colors[a] = c;
  }
  return Object.defineProperty(t, exs, {
    enumerable: !1,
    writable: !1,
    value: !0
  }), t;
}
async function oIf(e) {
  return Array.from(new Set((await Promise.all(e.filter(t => !rIf(t)).map(async t => await r4l(t).then(n => Array.isArray(n) ? n : [n])))).flat()));
}
async function aIf(e) {
  return (await Promise.all(e.map(async t => sIf(t) ? null : XIs(await r4l(t))))).filter(t => !!t);
}
function s4l(e, t) {
  if (!t) return e;
  if (t[e]) {
    const n = new Set([e]);
    for (; t[e];) {
      if (e = t[e], n.has(e)) throw new I2(`Circular alias \`${Array.from(n).join(" -> ")} -> ${e}\``);
      n.add(e);
    }
  }
  return e;
}
function cIf(e) {
  HUt += 1, e.warnings !== !1 && HUt >= 10 && HUt % 10 === 0 && console.warn(`[Shiki] ${HUt} instances have been created. Shiki is supposed to be used as a singleton, consider refactoring your code to cache your highlighter instance; Or call \`highlighter.dispose()\` to release unused instances.`);
  let t = !1;
  if (!e.engine) throw new I2("`engine` option is required for synchronous mode");
  const n = (e.langs || []).flat(1),
    i = (e.themes || []).flat(1).map(XIs),
    r = new d4l(new h4l(e.engine, n), i, n, e.langAlias);
  let s;
  function o(w) {
    return s4l(w, e.langAlias);
  }
  function a(w) {
    b();
    const E = r.getGrammar(typeof w == "string" ? w : w.name);
    if (!E) throw new I2(`Language \`${w}\` not found, you may need to load it first`);
    return E;
  }
  function c(w) {
    if (w === "none") return {
      bg: "",
      fg: "",
      name: "none",
      settings: [],
      type: "dark"
    };
    b();
    const E = r.getTheme(w);
    if (!E) throw new I2(`Theme \`${w}\` not found, you may need to load it first`);
    return E;
  }
  function l(w) {
    b();
    const E = c(w);
    return s !== w && (r.setTheme(E), s = w), {
      theme: E,
      colorMap: r.getColorMap()
    };
  }
  function u() {
    return b(), r.getLoadedThemes();
  }
  function h() {
    return b(), r.getLoadedLanguages();
  }
  function p(...w) {
    b(), r.loadLanguages(w.flat(1));
  }
  async function g(...w) {
    return p(await oIf(w));
  }
  function f(...w) {
    b();
    for (const E of w.flat(1)) r.loadTheme(E);
  }
  async function v(...w) {
    return b(), f(await aIf(w));
  }
  function b() {
    if (t) throw new I2("Shiki instance has been disposed");
  }
  function y() {
    t || (t = !0, r.dispose(), HUt -= 1);
  }
  return {
    setTheme: l,
    getTheme: c,
    getLanguage: a,
    getLoadedThemes: u,
    getLoadedLanguages: h,
    resolveLangAlias: o,
    loadLanguage: g,
    loadLanguageSync: p,
    loadTheme: v,
    loadThemeSync: f,
    dispose: y,
    [Symbol.dispose]: y
  };
}
function PLi(e, t) {
  txs.set(e, t);
}
function vEn(e) {
  return txs.get(e);
}
function lIf(e) {
  const t = [],
    n = new Set();
  function i(r) {
    if (n.has(r)) return;
    n.add(r);
    const s = r?.nameScopesList?.scopeName;
    s && t.push(s), r.parent && i(r.parent);
  }
  return i(e), t;
}
function uIf(e, t) {
  if (!(e instanceof _En)) throw new I2("Invalid grammar state");
  return e.getInternalStack(t);
}
function o4l(e, t, n = {}) {
  const {
    theme: i = e.getLoadedThemes()[0]
  } = n;
  if (RLi(e.resolveLangAlias(n.lang || "text")) || MLi(i)) return DLi(t).map(a => [{
    content: a[0],
    offset: a[1]
  }]);
  const {
      theme: r,
      colorMap: s
    } = e.setTheme(i),
    o = e.getLanguage(n.lang || "text");
  if (n.grammarState) {
    if (n.grammarState.lang !== o.name) throw new I2(`Grammar state language "${n.grammarState.lang}" does not match highlight language "${o.name}"`);
    if (!n.grammarState.themes.includes(r.name)) throw new I2(`Grammar state themes "${n.grammarState.themes}" do not contain highlight theme "${r.name}"`);
  }
  return hIf(t, o, r, s, n);
}
function dIf(...e) {
  if (e.length === 2) return vEn(e[1]);
  const [t, n, i = {}] = e,
    {
      lang: r = "text",
      theme: s = t.getLoadedThemes()[0]
    } = i;
  if (RLi(r) || MLi(s)) throw new I2("Plain language does not have grammar state");
  if (r === "ansi") throw new I2("ANSI language does not have grammar state");
  const {
      theme: o,
      colorMap: a
    } = t.setTheme(s),
    c = t.getLanguage(r);
  return new _En(ZIs(n, c, o, a, i).stateStack, c.name, o.name);
}
function hIf(e, t, n, i, r) {
  const s = ZIs(e, t, n, i, r),
    o = new _En(s.stateStack, t.name, n.name);
  return PLi(s.tokens, o), s.tokens;
}
function ZIs(e, t, n, i, r) {
  const s = ALi(n, r),
    {
      tokenizeMaxLineLength: o = 0,
      tokenizeTimeLimit: a = 500
    } = r,
    c = DLi(e);
  let l = r.grammarState ? uIf(r.grammarState, n.name) ?? xLi : r.grammarContextCode != null ? ZIs(r.grammarContextCode, t, n, i, {
      ...r,
      grammarState: void 0,
      grammarContextCode: void 0
    }).stateStack : xLi,
    u = [];
  const h = [];
  for (let p = 0, g = c.length; p < g; p++) {
    const [f, v] = c[p];
    if (f === "") {
      u = [], h.push([]);
      continue;
    }
    if (o > 0 && f.length >= o) {
      u = [], h.push([{
        content: f,
        offset: v,
        color: "",
        fontStyle: 0
      }]);
      continue;
    }
    let b, y, w;
    r.includeExplanation && (b = t.tokenizeLine(f, l, a), y = b.tokens, w = 0);
    const E = t.tokenizeLine2(f, l, a),
      x = E.tokens.length / 2;
    for (let A = 0; A < x; A++) {
      const M = E.tokens[2 * A],
        D = A + 1 < x ? E.tokens[2 * A + 2] : f.length;
      if (M === D) continue;
      const L = E.tokens[2 * A + 1],
        O = cQe(i[Ibt.getForeground(L)], s),
        F = Ibt.getFontStyle(L),
        H = {
          content: f.substring(M, D),
          offset: v + M,
          color: O,
          fontStyle: F
        };
      if (r.includeExplanation) {
        const B = [];
        if (r.includeExplanation !== "scopeName") for (const j of n.settings) {
          let q;
          switch (typeof j.scope) {
            case "string":
              q = j.scope.split(/,/).map(z => z.trim());
              break;
            case "object":
              q = j.scope;
              break;
            default:
              continue;
          }
          B.push({
            settings: j,
            selectors: q.map(z => z.split(/ /))
          });
        }
        H.explanation = [];
        let G = 0;
        for (; M + G < D;) {
          const j = y[w],
            q = f.substring(j.startIndex, j.endIndex);
          G += q.length, H.explanation.push({
            content: q,
            scopes: r.includeExplanation === "scopeName" ? pIf(j.scopes) : mIf(B, j.scopes)
          }), w += 1;
        }
      }
      u.push(H);
    }
    h.push(u), u = [], l = E.ruleStack;
  }
  return {
    tokens: h,
    stateStack: l
  };
}
function pIf(e) {
  return e.map(t => ({
    scopeName: t
  }));
}
function mIf(e, t) {
  const n = [];
  for (let i = 0, r = t.length; i < r; i++) {
    const s = t[i];
    n[i] = {
      scopeName: s,
      themeMatches: fIf(e, s, t.slice(0, i))
    };
  }
  return n;
}
function a4l(e, t) {
  return e === t || t.substring(0, e.length) === e && t[e.length] === ".";
}
function gIf(e, t, n) {
  if (!a4l(e[e.length - 1], t)) return !1;
  let i = e.length - 2,
    r = n.length - 1;
  for (; i >= 0 && r >= 0;) a4l(e[i], n[r]) && (i -= 1), r -= 1;
  return i === -1;
}
function fIf(e, t, n) {
  const i = [];
  for (const {
    selectors: r,
    settings: s
  } of e) for (const o of r) if (gIf(o, t, n)) {
    i.push(s);
    break;
  }
  return i;
}
function c4l(e, t, n, i = o4l) {
  const r = Object.entries(n.themes).filter(l => l[1]).map(l => ({
      color: l[0],
      theme: l[1]
    })),
    s = r.map(l => {
      const u = i(e, t, {
        ...n,
        theme: l.theme
      });
      return {
        tokens: u,
        state: vEn(u),
        theme: typeof l.theme == "string" ? l.theme : l.theme.name
      };
    }),
    o = vIf(...s.map(l => l.tokens)),
    a = o[0].map((l, u) => l.map((h, p) => {
      const g = {
        content: h.content,
        variants: {},
        offset: h.offset
      };
      return "includeExplanation" in n && n.includeExplanation && (g.explanation = h.explanation), o.forEach((f, v) => {
        const {
          content: b,
          explanation: y,
          offset: w,
          ...E
        } = f[u][p];
        g.variants[r[v].color] = E;
      }), g;
    })),
    c = s[0].state ? new _En(Object.fromEntries(s.map(l => [l.theme, l.state?.getInternalStack(l.theme)])), s[0].state.lang) : void 0;
  return c && PLi(a, c), a;
}
function vIf(...e) {
  const t = e.map(() => []),
    n = e.length;
  for (let i = 0; i < e[0].length; i++) {
    const r = e.map(c => c[i]),
      s = t.map(() => []);
    t.forEach((c, l) => c.push(s[l]));
    const o = r.map(() => 0),
      a = r.map(c => c[0]);
    for (; a.every(c => c);) {
      const c = Math.min(...a.map(l => l.content.length));
      for (let l = 0; l < n; l++) {
        const u = a[l];
        u.content.length === c ? (s[l].push(u), o[l] += 1, a[l] = r[l][o[l]]) : (s[l].push({
          ...u,
          content: u.content.slice(0, c)
        }), a[l] = {
          ...u,
          content: u.content.slice(c),
          offset: u.offset + c
        });
      }
    }
  }
  return t;
}
var l4l,
  u4l,
  Bse,
  QIs,
  JIs,
  exs,
  d4l,
  h4l,
  HUt,
  txs,
  _En,
  _If = W({
    "index.js"() {
      I(), f6l(), i4l(), l4l = Object.defineProperty, u4l = (e, t, n) => t in e ? l4l(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, Bse = (e, t, n) => u4l(e, typeof t != "symbol" ? t + "" : t, n), QIs = {
        light: "#333333",
        dark: "#bbbbbb"
      }, JIs = {
        light: "#fffffe",
        dark: "#1e1e1e"
      }, exs = "__shiki_resolved", d4l = class extends n4l {
        constructor(e, t, n, i = {}) {
          super(e), Bse(this, "_resolvedThemes", new Map()), Bse(this, "_resolvedGrammars", new Map()), Bse(this, "_langMap", new Map()), Bse(this, "_langGraph", new Map()), Bse(this, "_textmateThemeCache", new WeakMap()), Bse(this, "_loadedThemesCache", null), Bse(this, "_loadedLanguagesCache", null), this._resolver = e, this._themes = t, this._langs = n, this._alias = i, this._themes.map(r => this.loadTheme(r)), this.loadLanguages(this._langs);
        }
        getTheme(e) {
          return typeof e == "string" ? this._resolvedThemes.get(e) : this.loadTheme(e);
        }
        loadTheme(e) {
          const t = XIs(e);
          return t.name && (this._resolvedThemes.set(t.name, t), this._loadedThemesCache = null), t;
        }
        getLoadedThemes() {
          return this._loadedThemesCache || (this._loadedThemesCache = [...this._resolvedThemes.keys()]), this._loadedThemesCache;
        }
        setTheme(e) {
          let t = this._textmateThemeCache.get(e);
          t || (t = gEn.createFromRawTheme(e), this._textmateThemeCache.set(e, t)), this._syncRegistry.setTheme(t);
        }
        getGrammar(e) {
          return e = s4l(e, this._alias), this._resolvedGrammars.get(e);
        }
        loadLanguage(e) {
          if (this.getGrammar(e.name)) return;
          const t = new Set([...this._langMap.values()].filter(r => r.embeddedLangsLazy?.includes(e.name)));
          this._resolver.addLanguage(e);
          const n = {
            balancedBracketSelectors: e.balancedBracketSelectors || ["*"],
            unbalancedBracketSelectors: e.unbalancedBracketSelectors || []
          };
          this._syncRegistry._rawGrammars.set(e.scopeName, e);
          const i = this.loadGrammarWithConfiguration(e.scopeName, 1, n);
          if (i.name = e.name, this._resolvedGrammars.set(e.name, i), e.aliases && e.aliases.forEach(r => {
            this._alias[r] = e.name;
          }), this._loadedLanguagesCache = null, t.size) for (const r of t) this._resolvedGrammars.delete(r.name), this._loadedLanguagesCache = null, this._syncRegistry?._injectionGrammars?.delete(r.scopeName), this._syncRegistry?._grammars?.delete(r.scopeName), this.loadLanguage(this._langMap.get(r.name));
        }
        dispose() {
          super.dispose(), this._resolvedThemes.clear(), this._resolvedGrammars.clear(), this._langMap.clear(), this._langGraph.clear(), this._loadedThemesCache = null;
        }
        loadLanguages(e) {
          for (const i of e) this.resolveEmbeddedLanguages(i);
          const t = Array.from(this._langGraph.entries()),
            n = t.filter(([i, r]) => !r);
          if (n.length) {
            const i = t.filter(([r, s]) => s ? (s.embeddedLanguages || s.embeddedLangs)?.some(o => n.map(([a]) => a).includes(o)) : !1).filter(r => !n.includes(r));
            throw new I2(`Missing languages ${n.map(([r]) => `\`${r}\``).join(", ")}, required by ${i.map(([r]) => `\`${r}\``).join(", ")}`);
          }
          for (const [i, r] of t) this._resolver.addLanguage(r);
          for (const [i, r] of t) this.loadLanguage(r);
        }
        getLoadedLanguages() {
          return this._loadedLanguagesCache || (this._loadedLanguagesCache = [...new Set([...this._resolvedGrammars.keys(), ...Object.keys(this._alias)])]), this._loadedLanguagesCache;
        }
        resolveEmbeddedLanguages(e) {
          this._langMap.set(e.name, e), this._langGraph.set(e.name, e);
          const t = e.embeddedLanguages ?? e.embeddedLangs;
          if (t) for (const n of t) this._langGraph.set(n, this._langMap.get(n));
        }
      }, h4l = class {
        constructor(e, t) {
          Bse(this, "_langs", new Map()), Bse(this, "_scopeToLang", new Map()), Bse(this, "_injections", new Map()), Bse(this, "_onigLib"), this._onigLib = {
            createOnigScanner: n => e.createScanner(n),
            createOnigString: n => e.createString(n)
          }, t.forEach(n => this.addLanguage(n));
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
          this._langs.set(e.name, e), e.aliases && e.aliases.forEach(t => {
            this._langs.set(t, e);
          }), this._scopeToLang.set(e.scopeName, e), e.injectTo && e.injectTo.forEach(t => {
            this._injections.get(t) || this._injections.set(t, []), this._injections.get(t).push(e.scopeName);
          });
        }
        getInjections(e) {
          const t = e.split(".");
          let n = [];
          for (let i = 1; i <= t.length; i++) {
            const r = t.slice(0, i).join(".");
            n = [...n, ...(this._injections.get(r) || [])];
          }
          return n;
        }
      }, HUt = 0, txs = new WeakMap(), _En = class _Xm {
        constructor(...t) {
          if (Bse(this, "_stacks", {}), Bse(this, "lang"), t.length === 2) {
            const [n, i] = t;
            this.lang = i, this._stacks = n;
          } else {
            const [n, i, r] = t;
            this.lang = i, this._stacks = {
              [r]: n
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
        static initial(t, n) {
          return new _Xm(Object.fromEntries(iIf(n).map(i => [i, xLi])), t);
        }
        getInternalStack(t = this.theme) {
          return this._stacks[t];
        }
        getScopes(t = this.theme) {
          return lIf(this._stacks[t]);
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
    }
  });
function bIf(e, t) {
  if (e = e.replace(t.subset ? yIf(t.subset) : p4l, i), t.subset || t.escapeOnly) return e;
  return e.replace(m4l, n).replace(g4l, i);
  function n(r, s, o) {
    return t.format((r.charCodeAt(0) - 55296) * 1024 + r.charCodeAt(1) - 56320 + 65536, o.charCodeAt(s + 2), t);
  }
  function i(r, s, o) {
    return t.format(r.charCodeAt(0), o.charCodeAt(s + 1), t);
  }
}
function yIf(e) {
  let t = nxs.get(e);
  return t || (t = SIf(e), nxs.set(e, t)), t;
}
function SIf(e) {
  const t = [];
  let n = -1;
  for (; ++n < e.length;) t.push(e[n].replace(f4l, "\\$&"));
  return new RegExp("(?:" + t.join("|") + ")", "g");
}
var p4l,
  m4l,
  g4l,
  f4l,
  nxs,
  kIf = W({
    "core.js"() {
      I(), p4l = /["&'<>`]/g, m4l = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, g4l = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, f4l = /[|\\{}()[\]^$+*?.]/g, nxs = new WeakMap();
    }
  });
function wIf(e, t, n) {
  const i = "&#x" + e.toString(16).toUpperCase();
  return n && t && !v4l.test(String.fromCharCode(t)) ? i : i + ";";
}
var v4l,
  CIf = W({
    "to-hexadecimal.js"() {
      I(), v4l = /[\dA-Fa-f]/;
    }
  });
function TIf(e, t, n) {
  const i = "&#" + String(e);
  return n && t && !_4l.test(String.fromCharCode(t)) ? i : i + ";";
}
var _4l,
  EIf = W({
    "to-decimal.js"() {
      I(), _4l = /\d/;
    }
  }),
  b4l,
  IIf = W({
    "index.js"() {
      I(), b4l = ["AElig", "AMP", "Aacute", "Acirc", "Agrave", "Aring", "Atilde", "Auml", "COPY", "Ccedil", "ETH", "Eacute", "Ecirc", "Egrave", "Euml", "GT", "Iacute", "Icirc", "Igrave", "Iuml", "LT", "Ntilde", "Oacute", "Ocirc", "Ograve", "Oslash", "Otilde", "Ouml", "QUOT", "REG", "THORN", "Uacute", "Ucirc", "Ugrave", "Uuml", "Yacute", "aacute", "acirc", "acute", "aelig", "agrave", "amp", "aring", "atilde", "auml", "brvbar", "ccedil", "cedil", "cent", "copy", "curren", "deg", "divide", "eacute", "ecirc", "egrave", "eth", "euml", "frac12", "frac14", "frac34", "gt", "iacute", "icirc", "iexcl", "igrave", "iquest", "iuml", "laquo", "lt", "macr", "micro", "middot", "nbsp", "not", "ntilde", "oacute", "ocirc", "ograve", "ordf", "ordm", "oslash", "otilde", "ouml", "para", "plusmn", "pound", "quot", "raquo", "reg", "sect", "shy", "sup1", "sup2", "sup3", "szlig", "thorn", "times", "uacute", "ucirc", "ugrave", "uml", "uuml", "yacute", "yen", "yuml"];
    }
  }),
  LLi,
  xIf = W({
    "index.js"() {
      I(), LLi = {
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
  y4l,
  AIf = W({
    "dangerous.js"() {
      I(), y4l = ["cent", "copy", "divide", "gt", "lt", "not", "para", "times"];
    }
  });
function RIf(e, t, n, i) {
  const r = String.fromCharCode(e);
  if (ixs.call(NLi, r)) {
    const s = NLi[r],
      o = "&" + s;
    return n && b4l.includes(s) && !y4l.includes(s) && (!i || t && t !== 61 && S4l.test(String.fromCharCode(t))) ? o : o + ";";
  }
  return "";
}
var ixs,
  NLi,
  OLi,
  S4l,
  MIf = W({
    "to-named.js"() {
      I(), IIf(), xIf(), AIf(), ixs = {}.hasOwnProperty, NLi = {};
      for (OLi in LLi) ixs.call(LLi, OLi) && (NLi[LLi[OLi]] = OLi);
      S4l = /[^\dA-Za-z]/;
    }
  });
function DIf(e, t, n) {
  let i = wIf(e, t, n.omitOptionalSemicolons),
    r;
  if ((n.useNamedReferences || n.useShortestReferences) && (r = RIf(e, t, n.omitOptionalSemicolons, n.attribute)), (n.useShortestReferences || !r) && n.useShortestReferences) {
    const s = TIf(e, t, n.omitOptionalSemicolons);
    s.length < i.length && (i = s);
  }
  return r && (!n.useShortestReferences || r.length < i.length) ? r : i;
}
var PIf = W({
  "format-smart.js"() {
    I(), CIf(), EIf(), MIf();
  }
});
function WUt(e, t) {
  return bIf(e, Object.assign({
    format: DIf
  }, t));
}
var rxs = W({
  "index.js"() {
    I(), kIf(), PIf();
  }
});
function LIf(e, t, n, i) {
  return i.settings.bogusComments ? "<?" + WUt(e.value, Object.assign({}, i.settings.characterReferences, {
    subset: w4l
  })) + ">" : "<!--" + e.value.replace(k4l, r) + "-->";
  function r(s) {
    return WUt(s, Object.assign({}, i.settings.characterReferences, {
      subset: C4l
    }));
  }
}
var k4l,
  w4l,
  C4l,
  NIf = W({
    "comment.js"() {
      I(), rxs(), k4l = /^>|^->|<!--|-->|--!>|<!-$/g, w4l = [">"], C4l = ["<", ">"];
    }
  });
function OIf(e, t, n, i) {
  return "<!" + (i.settings.upperDoctype ? "DOCTYPE" : "doctype") + (i.settings.tightDoctype ? "" : " ") + "html>";
}
var FIf = W({
  "doctype.js"() {
    I();
  }
});
function T4l(e) {
  return t;
  function t(n, i, r) {
    const s = n ? n.children : E4l;
    let o = (i || 0) + e,
      a = s[o];
    if (!r) for (; a && dPi(a);) o += e, a = s[o];
    return a;
  }
}
var r8,
  sxs,
  E4l,
  I4l = W({
    "siblings.js"() {
      I(), hPi(), r8 = T4l(1), sxs = T4l(-1), E4l = [];
    }
  });
function x4l(e) {
  return t;
  function t(n, i, r) {
    return A4l.call(e, n.tagName) && e[n.tagName](n, i, r);
  }
}
var A4l,
  R4l = W({
    "omission.js"() {
      I(), A4l = {}.hasOwnProperty;
    }
  });
function oxs(e, t, n) {
  const i = r8(n, t, !0);
  return !i || i.type !== "comment" && !(i.type === "text" && dPi(i.value.charAt(0)));
}
function BIf(e, t, n) {
  const i = r8(n, t);
  return !i || i.type !== "comment";
}
function UIf(e, t, n) {
  const i = r8(n, t);
  return !i || i.type !== "comment";
}
function $If(e, t, n) {
  const i = r8(n, t);
  return i ? i.type === "element" && (i.tagName === "address" || i.tagName === "article" || i.tagName === "aside" || i.tagName === "blockquote" || i.tagName === "details" || i.tagName === "div" || i.tagName === "dl" || i.tagName === "fieldset" || i.tagName === "figcaption" || i.tagName === "figure" || i.tagName === "footer" || i.tagName === "form" || i.tagName === "h1" || i.tagName === "h2" || i.tagName === "h3" || i.tagName === "h4" || i.tagName === "h5" || i.tagName === "h6" || i.tagName === "header" || i.tagName === "hgroup" || i.tagName === "hr" || i.tagName === "main" || i.tagName === "menu" || i.tagName === "nav" || i.tagName === "ol" || i.tagName === "p" || i.tagName === "pre" || i.tagName === "section" || i.tagName === "table" || i.tagName === "ul") : !n || !(n.type === "element" && (n.tagName === "a" || n.tagName === "audio" || n.tagName === "del" || n.tagName === "ins" || n.tagName === "map" || n.tagName === "noscript" || n.tagName === "video"));
}
function HIf(e, t, n) {
  const i = r8(n, t);
  return !i || i.type === "element" && i.tagName === "li";
}
function WIf(e, t, n) {
  const i = r8(n, t);
  return !!(i && i.type === "element" && (i.tagName === "dt" || i.tagName === "dd"));
}
function GIf(e, t, n) {
  const i = r8(n, t);
  return !i || i.type === "element" && (i.tagName === "dt" || i.tagName === "dd");
}
function M4l(e, t, n) {
  const i = r8(n, t);
  return !i || i.type === "element" && (i.tagName === "rp" || i.tagName === "rt");
}
function jIf(e, t, n) {
  const i = r8(n, t);
  return !i || i.type === "element" && i.tagName === "optgroup";
}
function VIf(e, t, n) {
  const i = r8(n, t);
  return !i || i.type === "element" && (i.tagName === "option" || i.tagName === "optgroup");
}
function qIf(e, t, n) {
  const i = r8(n, t);
  return !!(i && i.type === "element" && (i.tagName === "tbody" || i.tagName === "tfoot"));
}
function zIf(e, t, n) {
  const i = r8(n, t);
  return !i || i.type === "element" && (i.tagName === "tbody" || i.tagName === "tfoot");
}
function KIf(e, t, n) {
  return !r8(n, t);
}
function YIf(e, t, n) {
  const i = r8(n, t);
  return !i || i.type === "element" && i.tagName === "tr";
}
function D4l(e, t, n) {
  const i = r8(n, t);
  return !i || i.type === "element" && (i.tagName === "td" || i.tagName === "th");
}
var FLi,
  P4l = W({
    "closing.js"() {
      I(), I4l(), R4l(), hPi(), FLi = x4l({
        body: UIf,
        caption: oxs,
        colgroup: oxs,
        dd: GIf,
        dt: WIf,
        head: oxs,
        html: BIf,
        li: HIf,
        optgroup: jIf,
        option: VIf,
        p: $If,
        rp: M4l,
        rt: M4l,
        tbody: zIf,
        td: D4l,
        tfoot: KIf,
        th: D4l,
        thead: qIf,
        tr: YIf
      });
    }
  });
function XIf(e) {
  const t = r8(e, -1);
  return !t || t.type !== "comment";
}
function ZIf(e) {
  const t = new Set();
  for (const i of e.children) if (i.type === "element" && (i.tagName === "base" || i.tagName === "title")) {
    if (t.has(i.tagName)) return !1;
    t.add(i.tagName);
  }
  const n = e.children[0];
  return !n || n.type === "element";
}
function QIf(e) {
  const t = r8(e, -1, !0);
  return !t || t.type !== "comment" && !(t.type === "text" && dPi(t.value.charAt(0))) && !(t.type === "element" && (t.tagName === "meta" || t.tagName === "link" || t.tagName === "script" || t.tagName === "style" || t.tagName === "template"));
}
function JIf(e, t, n) {
  const i = sxs(n, t),
    r = r8(e, -1, !0);
  return n && i && i.type === "element" && i.tagName === "colgroup" && FLi(i, n.children.indexOf(i), n) ? !1 : !!(r && r.type === "element" && r.tagName === "col");
}
function exf(e, t, n) {
  const i = sxs(n, t),
    r = r8(e, -1);
  return n && i && i.type === "element" && (i.tagName === "thead" || i.tagName === "tbody") && FLi(i, n.children.indexOf(i), n) ? !1 : !!(r && r.type === "element" && r.tagName === "tr");
}
var L4l,
  txf = W({
    "opening.js"() {
      I(), I4l(), P4l(), R4l(), hPi(), L4l = x4l({
        body: QIf,
        colgroup: JIf,
        head: ZIf,
        html: XIf,
        tbody: exf
      });
    }
  });
function nxf(e, t, n, i) {
  const r = i.schema,
    s = r.space === "svg" ? !1 : i.settings.omitOptionalTags;
  let o = r.space === "svg" ? i.settings.closeEmptyElements : i.settings.voids.includes(e.tagName.toLowerCase());
  const a = [];
  let c;
  r.space === "html" && e.tagName === "svg" && (i.schema = G0e);
  const l = ixf(i, e.properties),
    u = i.all(r.space === "html" && e.tagName === "template" ? e.content : e);
  return i.schema = r, u && (o = !1), (l || !s || !L4l(e, t, n)) && (a.push("<", e.tagName, l ? " " + l : ""), o && (r.space === "svg" || i.settings.closeSelfClosing) && (c = l.charAt(l.length - 1), (!i.settings.tightSelfClosing || c === "/" || c && c !== '"' && c !== "'") && a.push(" "), a.push("/")), a.push(">")), a.push(u), !o && (!s || !FLi(e, t, n)) && a.push("</" + e.tagName + ">"), a.join("");
}
function ixf(e, t) {
  const n = [];
  let i = -1,
    r;
  if (t) {
    for (r in t) if (t[r] !== null && t[r] !== void 0) {
      const s = rxf(e, r, t[r]);
      s && n.push(s);
    }
  }
  for (; ++i < n.length;) {
    const s = e.settings.tightAttributes ? n[i].charAt(n[i].length - 1) : void 0;
    i !== n.length - 1 && s !== '"' && s !== "'" && (n[i] += " ");
  }
  return n.join("");
}
function rxf(e, t, n) {
  const i = uTn(e.schema, t),
    r = e.settings.allowParseErrors && e.schema.space === "html" ? 0 : 1,
    s = e.settings.allowDangerousCharacters ? 0 : 1;
  let o = e.quote,
    a;
  if (i.overloadedBoolean && (n === i.attribute || n === "") ? n = !0 : (i.boolean || i.overloadedBoolean) && (typeof n != "string" || n === i.attribute || n === "") && (n = !!n), n == null || n === !1 || typeof n == "number" && Number.isNaN(n)) return "";
  const c = WUt(i.attribute, Object.assign({}, e.settings.characterReferences, {
    subset: bEn.name[r][s]
  }));
  return n === !0 || (n = Array.isArray(n) ? (i.commaSeparated ? i0s : s0s)(n, {
    padLeft: !e.settings.tightCommaSeparatedLists
  }) : String(n), e.settings.collapseEmptyAttributes && !n) ? c : (e.settings.preferUnquoted && (a = WUt(n, Object.assign({}, e.settings.characterReferences, {
    attribute: !0,
    subset: bEn.unquoted[r][s]
  }))), a !== n && (e.settings.quoteSmart && jDi(n, o) > jDi(n, e.alternative) && (o = e.alternative), a = o + WUt(n, Object.assign({}, e.settings.characterReferences, {
    subset: (o === "'" ? bEn.single : bEn.double)[r][s],
    attribute: !0
  })) + o), c + (a && "=" + a));
}