function pFr(t, e) {
  const n = typeof t == "string" ? {} : {
      ...t.colorReplacements
    },
    i = typeof t == "string" ? t : t.name;
  for (const [r, s] of Object.entries(e?.colorReplacements || {})) typeof s == "string" ? n[r] = s : r === i && Object.assign(n, s);
  return n;
}
function Ckt(t, e) {
  return t && (e?.[t?.toLowerCase()] || t);
}
function X71(t) {
  return Array.isArray(t) ? t : [t];
}
async function Ijh(t) {
  return Promise.resolve(typeof t == "function" ? t() : t).then(e => e.default || e);
}
function mFr(t) {
  return !t || ["plaintext", "txt", "text", "plain"].includes(t);
}
function Q71(t) {
  return t === "ansi" || mFr(t);
}
function fFr(t) {
  return t === "none";
}
function Z71(t) {
  return fFr(t);
}
function gFr(t, e = !1) {
  if (t.length === 0) return [["", 0]];
  const n = t.split(/(\r?\n)/g);
  let i = 0;
  const r = [];
  for (let s = 0; s < n.length; s += 2) {
    const o = e ? n[s] + (n[s + 1] || "") : n[s];
    r.push([o, i]), i += n[s].length, i += n[s + 1]?.length || 0;
  }
  return r;
}
function Fva(t) {
  if (t?.[$va]) return t;
  const e = {
    ...t
  };
  e.tokenColors && !e.settings && (e.settings = e.tokenColors, delete e.tokenColors), e.type || (e.type = "dark"), e.colorReplacements = {
    ...e.colorReplacements
  }, e.settings || (e.settings = []);
  let {
    bg: n,
    fg: i
  } = e;
  if (!n || !i) {
    const a = e.settings ? e.settings.find(l => !l.name && !l.scope) : void 0;
    a?.settings?.foreground && (i = a.settings.foreground), a?.settings?.background && (n = a.settings.background), !i && e?.colors?.["editor.foreground"] && (i = e.colors["editor.foreground"]), !n && e?.colors?.["editor.background"] && (n = e.colors["editor.background"]), i || (i = e.type === "light" ? Uva.light : Uva.dark), n || (n = e.type === "light" ? jva.light : jva.dark), e.fg = i, e.bg = n;
  }
  e.settings[0] && e.settings[0].settings && !e.settings[0].scope || e.settings.unshift({
    settings: {
      foreground: e.fg,
      background: e.bg
    }
  });
  let r = 0;
  const s = new Map();
  function o(a) {
    if (s.has(a)) return s.get(a);
    r += 1;
    const l = `#${r.toString(16).padStart(8, "0").toLowerCase()}`;
    return e.colorReplacements?.[`#${l}`] ? o(a) : (s.set(a, l), l);
  }
  e.settings = e.settings.map(a => {
    const l = a.settings?.foreground && !a.settings.foreground.startsWith("#"),
      c = a.settings?.background && !a.settings.background.startsWith("#");
    if (!l && !c) return a;
    const u = {
      ...a,
      settings: {
        ...a.settings
      }
    };
    if (l) {
      const d = o(a.settings.foreground);
      e.colorReplacements[d] = a.settings.foreground, u.settings.foreground = d;
    }
    if (c) {
      const d = o(a.settings.background);
      e.colorReplacements[d] = a.settings.background, u.settings.background = d;
    }
    return u;
  });
  for (const a of Object.keys(e.colors || {})) if ((a === "editor.foreground" || a === "editor.background" || a.startsWith("terminal.ansi")) && !e.colors[a]?.startsWith("#")) {
    const l = o(e.colors[a]);
    e.colorReplacements[l] = e.colors[a], e.colors[a] = l;
  }
  return Object.defineProperty(e, $va, {
    enumerable: !1,
    writable: !1,
    value: !0
  }), e;
}
async function J71(t) {
  return Array.from(new Set((await Promise.all(t.filter(e => !Q71(e)).map(async e => await Ijh(e).then(n => Array.isArray(n) ? n : [n])))).flat()));
}
async function e81(t) {
  return (await Promise.all(t.map(async e => Z71(e) ? null : Fva(await Ijh(e))))).filter(e => !!e);
}
function xjh(t, e) {
  if (!e) return t;
  if (e[t]) {
    const n = new Set([t]);
    for (; e[t];) {
      if (t = e[t], n.has(t)) throw new x4(`Circular alias \`${Array.from(n).join(" -> ")} -> ${t}\``);
      n.add(t);
    }
  }
  return t;
}
function t81(t) {
  VSn += 1, t.warnings !== !1 && VSn >= 10 && VSn % 10 === 0 && console.warn(`[Shiki] ${VSn} instances have been created. Shiki is supposed to be used as a singleton, consider refactoring your code to cache your highlighter instance; Or call \`highlighter.dispose()\` to release unused instances.`);
  let e = !1;
  if (!t.engine) throw new x4("`engine` option is required for synchronous mode");
  const n = (t.langs || []).flat(1),
    i = (t.themes || []).flat(1).map(Fva),
    r = new Njh(new Ljh(t.engine, n), i, n, t.langAlias);
  let s;
  function o(y) {
    return xjh(y, t.langAlias);
  }
  function a(y) {
    _();
    const S = r.getGrammar(typeof y == "string" ? y : y.name);
    if (!S) throw new x4(`Language \`${y}\` not found, you may need to load it first`);
    return S;
  }
  function l(y) {
    if (y === "none") return {
      bg: "",
      fg: "",
      name: "none",
      settings: [],
      type: "dark"
    };
    _();
    const S = r.getTheme(y);
    if (!S) throw new x4(`Theme \`${y}\` not found, you may need to load it first`);
    return S;
  }
  function c(y) {
    _();
    const S = l(y);
    return s !== y && (r.setTheme(S), s = y), {
      theme: S,
      colorMap: r.getColorMap()
    };
  }
  function u() {
    return _(), r.getLoadedThemes();
  }
  function d() {
    return _(), r.getLoadedLanguages();
  }
  function h(...y) {
    _(), r.loadLanguages(y.flat(1));
  }
  async function p(...y) {
    return h(await J71(y));
  }
  function f(...y) {
    _();
    for (const S of y.flat(1)) r.loadTheme(S);
  }
  async function g(...y) {
    return _(), f(await e81(y));
  }
  function _() {
    if (e) throw new x4("Shiki instance has been disposed");
  }
  function b() {
    e || (e = !0, r.dispose(), VSn -= 1);
  }
  return {
    setTheme: c,
    getTheme: l,
    getLanguage: a,
    getLoadedThemes: u,
    getLoadedLanguages: d,
    resolveLangAlias: o,
    loadLanguage: p,
    loadLanguageSync: h,
    loadTheme: g,
    loadThemeSync: f,
    dispose: b,
    [Symbol.dispose]: b
  };
}
function vFr(t, e) {
  Hva.set(t, e);
}
function tfi(t) {
  return Hva.get(t);
}
function n81(t) {
  const e = [],
    n = new Set();
  function i(r) {
    if (n.has(r)) return;
    n.add(r);
    const s = r?.nameScopesList?.scopeName;
    s && e.push(s), r.parent && i(r.parent);
  }
  return i(t), e;
}
function i81(t, e) {
  if (!(t instanceof nfi)) throw new x4("Invalid grammar state");
  return t.getInternalStack(e);
}
function Ajh(t, e, n = {}) {
  const {
    theme: i = t.getLoadedThemes()[0]
  } = n;
  if (mFr(t.resolveLangAlias(n.lang || "text")) || fFr(i)) return gFr(e).map(a => [{
    content: a[0],
    offset: a[1]
  }]);
  const {
      theme: r,
      colorMap: s
    } = t.setTheme(i),
    o = t.getLanguage(n.lang || "text");
  if (n.grammarState) {
    if (n.grammarState.lang !== o.name) throw new x4(`Grammar state language "${n.grammarState.lang}" does not match highlight language "${o.name}"`);
    if (!n.grammarState.themes.includes(r.name)) throw new x4(`Grammar state themes "${n.grammarState.themes}" do not contain highlight theme "${r.name}"`);
  }
  return s81(e, o, r, s, n);
}
function r81(...t) {
  if (t.length === 2) return tfi(t[1]);
  const [e, n, i = {}] = t,
    {
      lang: r = "text",
      theme: s = e.getLoadedThemes()[0]
    } = i;
  if (mFr(r) || fFr(s)) throw new x4("Plain language does not have grammar state");
  if (r === "ansi") throw new x4("ANSI language does not have grammar state");
  const {
      theme: o,
      colorMap: a
    } = e.setTheme(s),
    l = e.getLanguage(r);
  return new nfi(Bva(n, l, o, a, i).stateStack, l.name, o.name);
}
function s81(t, e, n, i, r) {
  const s = Bva(t, e, n, i, r),
    o = new nfi(s.stateStack, e.name, n.name);
  return vFr(s.tokens, o), s.tokens;
}
function Bva(t, e, n, i, r) {
  const s = pFr(n, r),
    {
      tokenizeMaxLineLength: o = 0,
      tokenizeTimeLimit: a = 500
    } = r,
    l = gFr(t);
  let c = r.grammarState ? i81(r.grammarState, n.name) ?? hFr : r.grammarContextCode != null ? Bva(r.grammarContextCode, e, n, i, {
      ...r,
      grammarState: void 0,
      grammarContextCode: void 0
    }).stateStack : hFr,
    u = [];
  const d = [];
  for (let h = 0, p = l.length; h < p; h++) {
    const [f, g] = l[h];
    if (f === "") {
      u = [], d.push([]);
      continue;
    }
    if (o > 0 && f.length >= o) {
      u = [], d.push([{
        content: f,
        offset: g,
        color: "",
        fontStyle: 0
      }]);
      continue;
    }
    let _, b, y;
    r.includeExplanation && (_ = e.tokenizeLine(f, c, a), b = _.tokens, y = 0);
    const S = e.tokenizeLine2(f, c, a),
      k = S.tokens.length / 2;
    for (let w = 0; w < k; w++) {
      const T = S.tokens[2 * w],
        I = w + 1 < k ? S.tokens[2 * w + 2] : f.length;
      if (T === I) continue;
      const A = S.tokens[2 * w + 1],
        P = Ckt(i[Xjt.getForeground(A)], s),
        M = Xjt.getFontStyle(A),
        N = {
          content: f.substring(T, I),
          offset: g + T,
          color: P,
          fontStyle: M
        };
      if (r.includeExplanation) {
        const O = [];
        if (r.includeExplanation !== "scopeName") for (const j of n.settings) {
          let $;
          switch (typeof j.scope) {
            case "string":
              $ = j.scope.split(/,/).map(H => H.trim());
              break;
            case "object":
              $ = j.scope;
              break;
            default:
              continue;
          }
          O.push({
            settings: j,
            selectors: $.map(H => H.split(/ /))
          });
        }
        N.explanation = [];
        let U = 0;
        for (; T + U < I;) {
          const j = b[y],
            $ = f.substring(j.startIndex, j.endIndex);
          U += $.length, N.explanation.push({
            content: $,
            scopes: r.includeExplanation === "scopeName" ? o81(j.scopes) : a81(O, j.scopes)
          }), y += 1;
        }
      }
      u.push(N);
    }
    d.push(u), u = [], c = S.ruleStack;
  }
  return {
    tokens: d,
    stateStack: c
  };
}
function o81(t) {
  return t.map(e => ({
    scopeName: e
  }));
}
function a81(t, e) {
  const n = [];
  for (let i = 0, r = e.length; i < r; i++) {
    const s = e[i];
    n[i] = {
      scopeName: s,
      themeMatches: c81(t, s, e.slice(0, i))
    };
  }
  return n;
}
function Rjh(t, e) {
  return t === e || e.substring(0, t.length) === t && e[t.length] === ".";
}
function l81(t, e, n) {
  if (!Rjh(t[t.length - 1], e)) return !1;
  let i = t.length - 2,
    r = n.length - 1;
  for (; i >= 0 && r >= 0;) Rjh(t[i], n[r]) && (i -= 1), r -= 1;
  return i === -1;
}
function c81(t, e, n) {
  const i = [];
  for (const {
    selectors: r,
    settings: s
  } of t) for (const o of r) if (l81(o, e, n)) {
    i.push(s);
    break;
  }
  return i;
}
function Pjh(t, e, n, i = Ajh) {
  const r = Object.entries(n.themes).filter(c => c[1]).map(c => ({
      color: c[0],
      theme: c[1]
    })),
    s = r.map(c => {
      const u = i(t, e, {
        ...n,
        theme: c.theme
      });
      return {
        tokens: u,
        state: tfi(u),
        theme: typeof c.theme == "string" ? c.theme : c.theme.name
      };
    }),
    o = u81(...s.map(c => c.tokens)),
    a = o[0].map((c, u) => c.map((d, h) => {
      const p = {
        content: d.content,
        variants: {},
        offset: d.offset
      };
      return "includeExplanation" in n && n.includeExplanation && (p.explanation = d.explanation), o.forEach((f, g) => {
        const {
          content: _,
          explanation: b,
          offset: y,
          ...S
        } = f[u][h];
        p.variants[r[g].color] = S;
      }), p;
    })),
    l = s[0].state ? new nfi(Object.fromEntries(s.map(c => [c.theme, c.state?.getInternalStack(c.theme)])), s[0].state.lang) : void 0;
  return l && vFr(a, l), a;
}
function u81(...t) {
  const e = t.map(() => []),
    n = t.length;
  for (let i = 0; i < t[0].length; i++) {
    const r = t.map(l => l[i]),
      s = e.map(() => []);
    e.forEach((l, c) => l.push(s[c]));
    const o = r.map(() => 0),
      a = r.map(l => l[0]);
    for (; a.every(l => l);) {
      const l = Math.min(...a.map(c => c.content.length));
      for (let c = 0; c < n; c++) {
        const u = a[c];
        u.content.length === l ? (s[c].push(u), o[c] += 1, a[c] = r[c][o[c]]) : (s[c].push({
          ...u,
          content: u.content.slice(0, l)
        }), a[c] = {
          ...u,
          content: u.content.slice(l),
          offset: u.offset + l
        });
      }
    }
  }
  return e;
}
var Mjh,
  Djh,
  f_e,
  Uva,
  jva,
  $va,
  Njh,
  Ljh,
  VSn,
  Hva,
  nfi,
  d81 = L({
    "index.js"() {
      E(), UUh(), Ejh(), Mjh = Object.defineProperty, Djh = (t, e, n) => e in t ? Mjh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, f_e = (t, e, n) => Djh(t, typeof e != "symbol" ? e + "" : e, n), Uva = {
        light: "#333333",
        dark: "#bbbbbb"
      }, jva = {
        light: "#fffffe",
        dark: "#1e1e1e"
      }, $va = "__shiki_resolved", Njh = class extends Tjh {
        constructor(t, e, n, i = {}) {
          super(t), f_e(this, "_resolvedThemes", new Map()), f_e(this, "_resolvedGrammars", new Map()), f_e(this, "_langMap", new Map()), f_e(this, "_langGraph", new Map()), f_e(this, "_textmateThemeCache", new WeakMap()), f_e(this, "_loadedThemesCache", null), f_e(this, "_loadedLanguagesCache", null), this._resolver = t, this._themes = e, this._langs = n, this._alias = i, this._themes.map(r => this.loadTheme(r)), this.loadLanguages(this._langs);
        }
        getTheme(t) {
          return typeof t == "string" ? this._resolvedThemes.get(t) : this.loadTheme(t);
        }
        loadTheme(t) {
          const e = Fva(t);
          return e.name && (this._resolvedThemes.set(e.name, e), this._loadedThemesCache = null), e;
        }
        getLoadedThemes() {
          return this._loadedThemesCache || (this._loadedThemesCache = [...this._resolvedThemes.keys()]), this._loadedThemesCache;
        }
        setTheme(t) {
          let e = this._textmateThemeCache.get(t);
          e || (e = Jmi.createFromRawTheme(t), this._textmateThemeCache.set(t, e)), this._syncRegistry.setTheme(e);
        }
        getGrammar(t) {
          return t = xjh(t, this._alias), this._resolvedGrammars.get(t);
        }
        loadLanguage(t) {
          if (this.getGrammar(t.name)) return;
          const e = new Set([...this._langMap.values()].filter(r => r.embeddedLangsLazy?.includes(t.name)));
          this._resolver.addLanguage(t);
          const n = {
            balancedBracketSelectors: t.balancedBracketSelectors || ["*"],
            unbalancedBracketSelectors: t.unbalancedBracketSelectors || []
          };
          this._syncRegistry._rawGrammars.set(t.scopeName, t);
          const i = this.loadGrammarWithConfiguration(t.scopeName, 1, n);
          if (i.name = t.name, this._resolvedGrammars.set(t.name, i), t.aliases && t.aliases.forEach(r => {
            this._alias[r] = t.name;
          }), this._loadedLanguagesCache = null, e.size) for (const r of e) this._resolvedGrammars.delete(r.name), this._loadedLanguagesCache = null, this._syncRegistry?._injectionGrammars?.delete(r.scopeName), this._syncRegistry?._grammars?.delete(r.scopeName), this.loadLanguage(this._langMap.get(r.name));
        }
        dispose() {
          super.dispose(), this._resolvedThemes.clear(), this._resolvedGrammars.clear(), this._langMap.clear(), this._langGraph.clear(), this._loadedThemesCache = null;
        }
        loadLanguages(t) {
          for (const i of t) this.resolveEmbeddedLanguages(i);
          const e = Array.from(this._langGraph.entries()),
            n = e.filter(([i, r]) => !r);
          if (n.length) {
            const i = e.filter(([r, s]) => s ? (s.embeddedLanguages || s.embeddedLangs)?.some(o => n.map(([a]) => a).includes(o)) : !1).filter(r => !n.includes(r));
            throw new x4(`Missing languages ${n.map(([r]) => `\`${r}\``).join(", ")}, required by ${i.map(([r]) => `\`${r}\``).join(", ")}`);
          }
          for (const [i, r] of e) this._resolver.addLanguage(r);
          for (const [i, r] of e) this.loadLanguage(r);
        }
        getLoadedLanguages() {
          return this._loadedLanguagesCache || (this._loadedLanguagesCache = [...new Set([...this._resolvedGrammars.keys(), ...Object.keys(this._alias)])]), this._loadedLanguagesCache;
        }
        resolveEmbeddedLanguages(t) {
          this._langMap.set(t.name, t), this._langGraph.set(t.name, t);
          const e = t.embeddedLanguages ?? t.embeddedLangs;
          if (e) for (const n of e) this._langGraph.set(n, this._langMap.get(n));
        }
      }, Ljh = class {
        constructor(t, e) {
          f_e(this, "_langs", new Map()), f_e(this, "_scopeToLang", new Map()), f_e(this, "_injections", new Map()), f_e(this, "_onigLib"), this._onigLib = {
            createOnigScanner: n => t.createScanner(n),
            createOnigString: n => t.createString(n)
          }, e.forEach(n => this.addLanguage(n));
        }
        get onigLib() {
          return this._onigLib;
        }
        getLangRegistration(t) {
          return this._langs.get(t);
        }
        loadGrammar(t) {
          return this._scopeToLang.get(t);
        }
        addLanguage(t) {
          this._langs.set(t.name, t), t.aliases && t.aliases.forEach(e => {
            this._langs.set(e, t);
          }), this._scopeToLang.set(t.scopeName, t), t.injectTo && t.injectTo.forEach(e => {
            this._injections.get(e) || this._injections.set(e, []), this._injections.get(e).push(t.scopeName);
          });
        }
        getInjections(t) {
          const e = t.split(".");
          let n = [];
          for (let i = 1; i <= e.length; i++) {
            const r = e.slice(0, i).join(".");
            n = [...n, ...(this._injections.get(r) || [])];
          }
          return n;
        }
      }, VSn = 0, Hva = new WeakMap(), nfi = class Wuy {
        constructor(...e) {
          if (f_e(this, "_stacks", {}), f_e(this, "lang"), e.length === 2) {
            const [n, i] = e;
            this.lang = i, this._stacks = n;
          } else {
            const [n, i, r] = e;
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
        static initial(e, n) {
          return new Wuy(Object.fromEntries(X71(n).map(i => [i, hFr])), e);
        }
        getInternalStack(e = this.theme) {
          return this._stacks[e];
        }
        getScopes(e = this.theme) {
          return n81(this._stacks[e]);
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
function h81(t, e) {
  if (t = t.replace(e.subset ? p81(e.subset) : Ojh, i), e.subset || e.escapeOnly) return t;
  return t.replace(Fjh, n).replace(Bjh, i);
  function n(r, s, o) {
    return e.format((r.charCodeAt(0) - 55296) * 1024 + r.charCodeAt(1) - 56320 + 65536, o.charCodeAt(s + 2), e);
  }
  function i(r, s, o) {
    return e.format(r.charCodeAt(0), o.charCodeAt(s + 1), e);
  }
}
function p81(t) {
  let e = Wva.get(t);
  return e || (e = m81(t), Wva.set(t, e)), e;
}
function m81(t) {
  const e = [];
  let n = -1;
  for (; ++n < t.length;) e.push(t[n].replace(Ujh, "\\$&"));
  return new RegExp("(?:" + e.join("|") + ")", "g");
}
var Ojh,
  Fjh,
  Bjh,
  Ujh,
  Wva,
  f81 = L({
    "core.js"() {
      E(), Ojh = /["&'<>`]/g, Fjh = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, Bjh = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, Ujh = /[|\\{}()[\]^$+*?.]/g, Wva = new WeakMap();
    }
  });
function g81(t, e, n) {
  const i = "&#x" + t.toString(16).toUpperCase();
  return n && e && !jjh.test(String.fromCharCode(e)) ? i : i + ";";
}
var jjh,
  v81 = L({
    "to-hexadecimal.js"() {
      E(), jjh = /[\dA-Fa-f]/;
    }
  });
function _81(t, e, n) {
  const i = "&#" + String(t);
  return n && e && !$jh.test(String.fromCharCode(e)) ? i : i + ";";
}
var $jh,
  b81 = L({
    "to-decimal.js"() {
      E(), $jh = /\d/;
    }
  }),
  Hjh,
  y81 = L({
    "index.js"() {
      E(), Hjh = ["AElig", "AMP", "Aacute", "Acirc", "Agrave", "Aring", "Atilde", "Auml", "COPY", "Ccedil", "ETH", "Eacute", "Ecirc", "Egrave", "Euml", "GT", "Iacute", "Icirc", "Igrave", "Iuml", "LT", "Ntilde", "Oacute", "Ocirc", "Ograve", "Oslash", "Otilde", "Ouml", "QUOT", "REG", "THORN", "Uacute", "Ucirc", "Ugrave", "Uuml", "Yacute", "aacute", "acirc", "acute", "aelig", "agrave", "amp", "aring", "atilde", "auml", "brvbar", "ccedil", "cedil", "cent", "copy", "curren", "deg", "divide", "eacute", "ecirc", "egrave", "eth", "euml", "frac12", "frac14", "frac34", "gt", "iacute", "icirc", "iexcl", "igrave", "iquest", "iuml", "laquo", "lt", "macr", "micro", "middot", "nbsp", "not", "ntilde", "oacute", "ocirc", "ograve", "ordf", "ordm", "oslash", "otilde", "ouml", "para", "plusmn", "pound", "quot", "raquo", "reg", "sect", "shy", "sup1", "sup2", "sup3", "szlig", "thorn", "times", "uacute", "ucirc", "ugrave", "uml", "uuml", "yacute", "yen", "yuml"];
    }
  }),
  _Fr,
  S81 = L({
    "index.js"() {
      E(), _Fr = {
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
  Wjh,
  k81 = L({
    "dangerous.js"() {
      E(), Wjh = ["cent", "copy", "divide", "gt", "lt", "not", "para", "times"];
    }
  });
function w81(t, e, n, i) {
  const r = String.fromCharCode(t);
  if (Gva.call(bFr, r)) {
    const s = bFr[r],
      o = "&" + s;
    return n && Hjh.includes(s) && !Wjh.includes(s) && (!i || e && e !== 61 && Gjh.test(String.fromCharCode(e))) ? o : o + ";";
  }
  return "";
}
var Gva,
  bFr,
  yFr,
  Gjh,
  C81 = L({
    "to-named.js"() {
      E(), y81(), S81(), k81(), Gva = {}.hasOwnProperty, bFr = {};
      for (yFr in _Fr) Gva.call(_Fr, yFr) && (bFr[_Fr[yFr]] = yFr);
      Gjh = /[^\dA-Za-z]/;
    }
  });
function T81(t, e, n) {
  let i = g81(t, e, n.omitOptionalSemicolons),
    r;
  if ((n.useNamedReferences || n.useShortestReferences) && (r = w81(t, e, n.omitOptionalSemicolons, n.attribute)), (n.useShortestReferences || !r) && n.useShortestReferences) {
    const s = _81(t, e, n.omitOptionalSemicolons);
    s.length < i.length && (i = s);
  }
  return r && (!n.useShortestReferences || r.length < i.length) ? r : i;
}
var E81 = L({
  "format-smart.js"() {
    E(), v81(), b81(), C81();
  }
});
function KSn(t, e) {
  return h81(t, Object.assign({
    format: T81
  }, e));
}
var qva = L({
  "index.js"() {
    E(), f81(), E81();
  }
});
function I81(t, e, n, i) {
  return i.settings.bogusComments ? "<?" + KSn(t.value, Object.assign({}, i.settings.characterReferences, {
    subset: zjh
  })) + ">" : "<!--" + t.value.replace(qjh, r) + "-->";
  function r(s) {
    return KSn(s, Object.assign({}, i.settings.characterReferences, {
      subset: Vjh
    }));
  }
}
var qjh,
  zjh,
  Vjh,
  x81 = L({
    "comment.js"() {
      E(), qva(), qjh = /^>|^->|<!--|-->|--!>|<!-$/g, zjh = [">"], Vjh = ["<", ">"];
    }
  });
function A81(t, e, n, i) {
  return "<!" + (i.settings.upperDoctype ? "DOCTYPE" : "doctype") + (i.settings.tightDoctype ? "" : " ") + "html>";
}
var R81 = L({
  "doctype.js"() {
    E();
  }
});
function Kjh(t) {
  return e;
  function e(n, i, r) {
    const s = n ? n.children : Yjh;
    let o = (i || 0) + t,
      a = s[o];
    if (!r) for (; a && V6r(a);) o += t, a = s[o];
    return a;
  }
}
var Hz,
  zva,
  Yjh,
  Xjh = L({
    "siblings.js"() {
      E(), K6r(), Hz = Kjh(1), zva = Kjh(-1), Yjh = [];
    }
  });
function Qjh(t) {
  return e;
  function e(n, i, r) {
    return Zjh.call(t, n.tagName) && t[n.tagName](n, i, r);
  }
}
var Zjh,
  Jjh = L({
    "omission.js"() {
      E(), Zjh = {}.hasOwnProperty;
    }
  });
function Vva(t, e, n) {
  const i = Hz(n, e, !0);
  return !i || i.type !== "comment" && !(i.type === "text" && V6r(i.value.charAt(0)));
}
function P81(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type !== "comment";
}
function M81(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type !== "comment";
}
function D81(t, e, n) {
  const i = Hz(n, e);
  return i ? i.type === "element" && (i.tagName === "address" || i.tagName === "article" || i.tagName === "aside" || i.tagName === "blockquote" || i.tagName === "details" || i.tagName === "div" || i.tagName === "dl" || i.tagName === "fieldset" || i.tagName === "figcaption" || i.tagName === "figure" || i.tagName === "footer" || i.tagName === "form" || i.tagName === "h1" || i.tagName === "h2" || i.tagName === "h3" || i.tagName === "h4" || i.tagName === "h5" || i.tagName === "h6" || i.tagName === "header" || i.tagName === "hgroup" || i.tagName === "hr" || i.tagName === "main" || i.tagName === "menu" || i.tagName === "nav" || i.tagName === "ol" || i.tagName === "p" || i.tagName === "pre" || i.tagName === "section" || i.tagName === "table" || i.tagName === "ul") : !n || !(n.type === "element" && (n.tagName === "a" || n.tagName === "audio" || n.tagName === "del" || n.tagName === "ins" || n.tagName === "map" || n.tagName === "noscript" || n.tagName === "video"));
}
function N81(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type === "element" && i.tagName === "li";
}
function L81(t, e, n) {
  const i = Hz(n, e);
  return !!(i && i.type === "element" && (i.tagName === "dt" || i.tagName === "dd"));
}
function O81(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type === "element" && (i.tagName === "dt" || i.tagName === "dd");
}
function e$h(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type === "element" && (i.tagName === "rp" || i.tagName === "rt");
}
function F81(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type === "element" && i.tagName === "optgroup";
}
function B81(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type === "element" && (i.tagName === "option" || i.tagName === "optgroup");
}
function U81(t, e, n) {
  const i = Hz(n, e);
  return !!(i && i.type === "element" && (i.tagName === "tbody" || i.tagName === "tfoot"));
}
function j81(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type === "element" && (i.tagName === "tbody" || i.tagName === "tfoot");
}
function $81(t, e, n) {
  return !Hz(n, e);
}
function H81(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type === "element" && i.tagName === "tr";
}
function t$h(t, e, n) {
  const i = Hz(n, e);
  return !i || i.type === "element" && (i.tagName === "td" || i.tagName === "th");
}
var SFr,
  n$h = L({
    "closing.js"() {
      E(), Xjh(), Jjh(), K6r(), SFr = Qjh({
        body: M81,
        caption: Vva,
        colgroup: Vva,
        dd: O81,
        dt: L81,
        head: Vva,
        html: P81,
        li: N81,
        optgroup: F81,
        option: B81,
        p: D81,
        rp: e$h,
        rt: e$h,
        tbody: j81,
        td: t$h,
        tfoot: $81,
        th: t$h,
        thead: U81,
        tr: H81
      });
    }
  });
function W81(t) {
  const e = Hz(t, -1);
  return !e || e.type !== "comment";
}
function G81(t) {
  const e = new Set();
  for (const i of t.children) if (i.type === "element" && (i.tagName === "base" || i.tagName === "title")) {
    if (e.has(i.tagName)) return !1;
    e.add(i.tagName);
  }
  const n = t.children[0];
  return !n || n.type === "element";
}
function q81(t) {
  const e = Hz(t, -1, !0);
  return !e || e.type !== "comment" && !(e.type === "text" && V6r(e.value.charAt(0))) && !(e.type === "element" && (e.tagName === "meta" || e.tagName === "link" || e.tagName === "script" || e.tagName === "style" || e.tagName === "template"));
}
function z81(t, e, n) {
  const i = zva(n, e),
    r = Hz(t, -1, !0);
  return n && i && i.type === "element" && i.tagName === "colgroup" && SFr(i, n.children.indexOf(i), n) ? !1 : !!(r && r.type === "element" && r.tagName === "col");
}
function V81(t, e, n) {
  const i = zva(n, e),
    r = Hz(t, -1);
  return n && i && i.type === "element" && (i.tagName === "thead" || i.tagName === "tbody") && SFr(i, n.children.indexOf(i), n) ? !1 : !!(r && r.type === "element" && r.tagName === "tr");
}
var i$h,
  K81 = L({
    "opening.js"() {
      E(), Xjh(), n$h(), Jjh(), K6r(), i$h = Qjh({
        body: q81,
        colgroup: z81,
        head: G81,
        html: W81,
        tbody: V81
      });
    }
  });
function Y81(t, e, n, i) {
  const r = i.schema,
    s = r.space === "svg" ? !1 : i.settings.omitOptionalTags;
  let o = r.space === "svg" ? i.settings.closeEmptyElements : i.settings.voids.includes(t.tagName.toLowerCase());
  const a = [];
  let l;
  r.space === "html" && t.tagName === "svg" && (i.schema = u5e);
  const c = X81(i, t.properties),
    u = i.all(r.space === "html" && t.tagName === "template" ? t.content : t);
  return i.schema = r, u && (o = !1), (c || !s || !i$h(t, e, n)) && (a.push("<", t.tagName, c ? " " + c : ""), o && (r.space === "svg" || i.settings.closeSelfClosing) && (l = c.charAt(c.length - 1), (!i.settings.tightSelfClosing || l === "/" || l && l !== '"' && l !== "'") && a.push(" "), a.push("/")), a.push(">")), a.push(u), !o && (!s || !SFr(t, e, n)) && a.push("</" + t.tagName + ">"), a.join("");
}
function X81(t, e) {
  const n = [];
  let i = -1,
    r;
  if (e) {
    for (r in e) if (e[r] !== null && e[r] !== void 0) {
      const s = Q81(t, r, e[r]);
      s && n.push(s);
    }
  }
  for (; ++i < n.length;) {
    const s = t.settings.tightAttributes ? n[i].charAt(n[i].length - 1) : void 0;
    i !== n.length - 1 && s !== '"' && s !== "'" && (n[i] += " ");
  }
  return n.join("");
}
function Q81(t, e, n) {
  const i = Xpi(t.schema, e),
    r = t.settings.allowParseErrors && t.schema.space === "html" ? 0 : 1,
    s = t.settings.allowDangerousCharacters ? 0 : 1;
  let o = t.quote,
    a;
  if (i.overloadedBoolean && (n === i.attribute || n === "") ? n = !0 : (i.boolean || i.overloadedBoolean) && (typeof n != "string" || n === i.attribute || n === "") && (n = !!n), n == null || n === !1 || typeof n == "number" && Number.isNaN(n)) return "";
  const l = KSn(i.attribute, Object.assign({}, t.settings.characterReferences, {
    subset: ifi.name[r][s]
  }));
  return n === !0 || (n = Array.isArray(n) ? (i.commaSeparated ? Lha : Fha)(n, {
    padLeft: !t.settings.tightCommaSeparatedLists
  }) : String(n), t.settings.collapseEmptyAttributes && !n) ? l : (t.settings.preferUnquoted && (a = KSn(n, Object.assign({}, t.settings.characterReferences, {
    attribute: !0,
    subset: ifi.unquoted[r][s]
  }))), a !== n && (t.settings.quoteSmart && E6r(n, o) > E6r(n, t.alternative) && (o = t.alternative), a = o + KSn(n, Object.assign({}, t.settings.characterReferences, {
    subset: (o === "'" ? ifi.single : ifi.double)[r][s],
    attribute: !0
  })) + o), l + (a && "=" + a));
}