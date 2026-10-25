function eK(t, e) {
  let n = c2s[t];
  n || (c2s[t] = n = []), n.push(e);
}
function GSv(t, e) {
  for (const n of t) if (e.textMateRules.push(n), !n.scope) {
    const i = n.settings;
    if (!i) n.settings = {};else for (const r in i) {
      const s = r,
        o = c2s[s];
      if (o) {
        const a = i[s];
        if (typeof a == "string") {
          const l = hs.fromHex(a);
          for (const c of o) e.colors[c] = l;
        }
      }
      s !== "foreground" && s !== "background" && s !== "fontStyle" && delete i[s];
    }
  }
}
var c2s,
  qSv,
  pEw = L({
    "themeCompatibility.js"() {
      "use strict";

      E(), pb(), Ip(), doe(), c2s = {}, eK("background", Jk), eK("foreground", bD), eK("selection", y6e), eK("inactiveSelection", UZd), eK("selectionHighlightColor", BKo), eK("findMatchHighlight", u0e), eK("currentFindMatchHighlight", Exr), eK("hoverHighlight", UKo), eK("wordHighlight", "editor.wordHighlightBackground"), eK("wordHighlightStrong", "editor.wordHighlightStrongBackground"), eK("findRangeHighlight", HZd), eK("findMatchHighlight", "peekViewResult.matchHighlightBackground"), eK("referenceHighlight", "peekViewEditor.matchHighlightBackground"), eK("lineHighlight", Xxr), eK("rangeHighlight", nth), eK("caret", __n), eK("invisibles", Qai), eK("guide", EYo), eK("activeGuide", IYo), qSv = ["ansiBlack", "ansiRed", "ansiGreen", "ansiYellow", "ansiBlue", "ansiMagenta", "ansiCyan", "ansiWhite", "ansiBrightBlack", "ansiBrightRed", "ansiBrightGreen", "ansiBrightYellow", "ansiBrightBlue", "ansiBrightMagenta", "ansiBrightCyan", "ansiBrightWhite"];
      for (const t of qSv) eK(t, "terminal." + t);
    }
  });
function mEw(t) {
  return fEw(t, null, null);
}
function fEw(t, e, n) {
  const i = t.length;
  let r = 0,
    s = 1,
    o = 0;
  i > 0 && t.charCodeAt(0) === 65279 && (r = 1);
  function a(Y) {
    if (n === null) r = r + Y;else for (; Y > 0;) t.charCodeAt(r) === 10 ? (r++, s++, o = 0) : (r++, o++), Y--;
  }
  function l(Y) {
    n === null ? r = Y : a(Y - r);
  }
  function c() {
    for (; r < i;) {
      const Y = t.charCodeAt(r);
      if (Y !== 32 && Y !== 9 && Y !== 13 && Y !== 10) break;
      a(1);
    }
  }
  function u(Y) {
    return t.substr(r, Y.length) === Y ? (a(Y.length), !0) : !1;
  }
  function d(Y) {
    const Q = t.indexOf(Y, r);
    l(Q !== -1 ? Q + Y.length : i);
  }
  function h(Y) {
    const Q = t.indexOf(Y, r);
    if (Q !== -1) {
      const X = t.substring(r, Q);
      return l(Q + Y.length), X;
    } else {
      const X = t.substr(r);
      return l(i), X;
    }
  }
  let p = 0,
    f = null;
  const g = [],
    _ = [];
  let b = null;
  function y(Y, Q) {
    g.push(p), _.push(f), p = Y, f = Q;
  }
  function S() {
    if (g.length === 0) return k("illegal state stack");
    p = g.pop(), f = _.pop();
  }
  function k(Y) {
    throw new Error("Near offset " + r + ": " + Y + " ~~~" + t.substr(r, 50) + "~~~");
  }
  const w = {
      enterDict: function () {
        if (b === null) return k("missing <key>");
        const Y = {};
        n !== null && (Y[n] = {
          filename: e,
          line: s,
          char: o
        }), f[b] = Y, b = null, y(1, Y);
      },
      enterArray: function () {
        if (b === null) return k("missing <key>");
        const Y = [];
        f[b] = Y, b = null, y(2, Y);
      }
    },
    T = {
      enterDict: function () {
        const Y = {};
        n !== null && (Y[n] = {
          filename: e,
          line: s,
          char: o
        }), f.push(Y), y(1, Y);
      },
      enterArray: function () {
        const Y = [];
        f.push(Y), y(2, Y);
      }
    };
  function I() {
    p === 1 ? w.enterDict() : p === 2 ? T.enterDict() : (f = {}, n !== null && (f[n] = {
      filename: e,
      line: s,
      char: o
    }), y(1, f));
  }
  function A() {
    if (p === 1) S();else return k("unexpected </dict>");
  }
  function P() {
    p === 1 ? w.enterArray() : p === 2 ? T.enterArray() : (f = [], y(2, f));
  }
  function M() {
    if (p === 1) return k("unexpected </array>");
    if (p === 2) S();else return k("unexpected </array>");
  }
  function N(Y) {
    if (p === 1) {
      if (b !== null) return k("too many <key>");
      b = Y;
    } else return k("unexpected <key>");
  }
  function O(Y) {
    if (p === 1) {
      if (b === null) return k("missing <key>");
      f[b] = Y, b = null;
    } else p === 2 ? f.push(Y) : f = Y;
  }
  function U(Y) {
    if (isNaN(Y)) return k("cannot parse float");
    if (p === 1) {
      if (b === null) return k("missing <key>");
      f[b] = Y, b = null;
    } else p === 2 ? f.push(Y) : f = Y;
  }
  function j(Y) {
    if (isNaN(Y)) return k("cannot parse integer");
    if (p === 1) {
      if (b === null) return k("missing <key>");
      f[b] = Y, b = null;
    } else p === 2 ? f.push(Y) : f = Y;
  }
  function $(Y) {
    if (p === 1) {
      if (b === null) return k("missing <key>");
      f[b] = Y, b = null;
    } else p === 2 ? f.push(Y) : f = Y;
  }
  function H(Y) {
    if (p === 1) {
      if (b === null) return k("missing <key>");
      f[b] = Y, b = null;
    } else p === 2 ? f.push(Y) : f = Y;
  }
  function W(Y) {
    if (p === 1) {
      if (b === null) return k("missing <key>");
      f[b] = Y, b = null;
    } else p === 2 ? f.push(Y) : f = Y;
  }
  function z(Y) {
    return Y.replace(/&#([0-9]+);/g, function (Q, X) {
      return String.fromCodePoint(parseInt(X, 10));
    }).replace(/&#x([0-9a-f]+);/g, function (Q, X) {
      return String.fromCodePoint(parseInt(X, 16));
    }).replace(/&amp;|&lt;|&gt;|&quot;|&apos;/g, function (Q) {
      switch (Q) {
        case "&amp;":
          return "&";
        case "&lt;":
          return "<";
        case "&gt;":
          return ">";
        case "&quot;":
          return '"';
        case "&apos;":
          return "'";
      }
      return Q;
    });
  }
  function K() {
    let Y = h(">"),
      Q = !1;
    return Y.charCodeAt(Y.length - 1) === 47 && (Q = !0, Y = Y.substring(0, Y.length - 1)), {
      name: Y.trim(),
      isClosed: Q
    };
  }
  function G(Y) {
    if (Y.isClosed) return "";
    const Q = h("</");
    return d(">"), z(Q);
  }
  for (; r < i && (c(), !(r >= i));) {
    const Y = t.charCodeAt(r);
    if (a(1), Y !== 60) return k("expected <");
    if (r >= i) return k("unexpected end of input");
    const Q = t.charCodeAt(r);
    if (Q === 63) {
      a(1), d("?>");
      continue;
    }
    if (Q === 33) {
      if (a(1), u("--")) {
        d("-->");
        continue;
      }
      d(">");
      continue;
    }
    if (Q === 47) {
      if (a(1), c(), u("plist")) {
        d(">");
        continue;
      }
      if (u("dict")) {
        d(">"), A();
        continue;
      }
      if (u("array")) {
        d(">"), M();
        continue;
      }
      return k("unexpected closed tag");
    }
    const X = K();
    switch (X.name) {
      case "dict":
        I(), X.isClosed && A();
        continue;
      case "array":
        P(), X.isClosed && M();
        continue;
      case "key":
        N(G(X));
        continue;
      case "string":
        O(G(X));
        continue;
      case "real":
        U(parseFloat(G(X)));
        continue;
      case "integer":
        j(parseInt(G(X), 10));
        continue;
      case "date":
        $(new Date(G(X)));
        continue;
      case "data":
        H(G(X));
        continue;
      case "true":
        G(X), W(!0);
        continue;
      case "false":
        G(X), W(!1);
        continue;
    }
    if (!/^plist/.test(X.name)) return k("unexpected opened tag " + X.name);
  }
  return f;
}
var gEw = L({
  "plistParser.js"() {
    "use strict";

    E();
  }
});
function zSv(t, e, n) {
  const i = vEw(t);
  let r = i.next();
  for (; r !== null;) {
    let l = 0;
    if (r.length === 2 && r.charAt(1) === ":") {
      switch (r.charAt(0)) {
        case "R":
          l = 1;
          break;
        case "L":
          l = -1;
          break;
        default:
          console.log(`Unknown priority ${r} in scope selector`);
      }
      r = i.next();
    }
    const c = o();
    if (c && n.push({
      matcher: c,
      priority: l
    }), r !== ",") break;
    r = i.next();
  }
  function s() {
    if (r === "-") {
      r = i.next();
      const l = s();
      return l ? c => l(c) < 0 ? 0 : -1 : null;
    }
    if (r === "(") {
      r = i.next();
      const l = a();
      return r === ")" && (r = i.next()), l;
    }
    if (VSv(r)) {
      const l = [];
      do l.push(r), r = i.next(); while (VSv(r));
      return c => e(l, c);
    }
    return null;
  }
  function o() {
    let l = s();
    if (!l) return null;
    const c = [];
    for (; l;) c.push(l), l = s();
    return u => {
      let d = c[0](u);
      for (let h = 1; d >= 0 && h < c.length; h++) d = Math.min(d, c[h](u));
      return d;
    };
  }
  function a() {
    let l = o();
    if (!l) return null;
    const c = [];
    for (; l && (c.push(l), r === "|" || r === ",");) {
      do r = i.next(); while (r === "|" || r === ",");
      l = o();
    }
    return u => {
      let d = c[0](u);
      for (let h = 1; h < c.length; h++) d = Math.max(d, c[h](u));
      return d;
    };
  }
}
function VSv(t) {
  return !!t && !!t.match(/[\w\.:]+/);
}
function vEw(t) {
  const e = /([LR]:|[\w\.:][\w\.:\-]*|[\,\|\-\(\)])/g;
  let n = e.exec(t);
  return {
    next: () => {
      if (!n) return null;
      const i = n[0];
      return n = e.exec(t), i;
    }
  };
}
var _Ew = L({
  "textMateScopeMatcher.js"() {
    "use strict";

    E();
  }
});
function bEw(t) {
  const e = t.match(KSv);
  if (!e) return 0;
  switch (e[1]) {
    case "comment":
      return 1;
    case "string":
      return 2;
    case "regex":
      return 3;
    case "regexp":
      return 3;
  }
  throw new Error("Unexpected match for standard token type!");
}
function yEw(t) {
  const e = [];
  for (let n = 1, i = t.length; n < i; n++) {
    const r = t[n];
    e[n] = `.mtk${n} { color: ${r}; }`;
  }
  return e.push(".mtki { font-style: italic; }"), e.push(".mtkb { font-weight: bold; }"), e.push(".mtku { text-decoration: underline; text-underline-position: under; }"), e.push(".mtks { text-decoration: line-through; }"), e.push(".mtks.mtku { text-decoration: underline line-through; text-underline-position: under; }"), e.join(`
`);
}
var KSv,
  YSv = L({
    "tokenization.js"() {
      "use strict";

      E(), pb(), KSv = /\b(comment|string|regex|regexp)\b/;
    }
  });
function SEw(t, e) {
  e.startsWith("./") && (e = e.substr(2));
  let n = `${t}-${e}`;
  return n = n.replace(/[^_a-zA-Z0-9-]/g, "-"), n.charAt(0).match(/[0-9-]/) && (n = "_" + n), n;
}
async function XSv(t, e, n) {
  if (n2(e) === ".json") {
    const i = await t.readExtensionResource(e),
      r = [],
      s = VT(i, r);
    if (r.length > 0) return Promise.reject(new Error(D(13098, null, r.map(c => JXt(c.error)).join(", "))));
    if (o4e(s) !== "object") return Promise.reject(new Error(D(13099, null)));
    if (s.include && (await XSv(t, js(Dc(e), s.include), n)), Array.isArray(s.settings)) return GSv(s.settings, n), null;
    n.semanticHighlighting = n.semanticHighlighting || s.semanticHighlighting;
    const o = s.colors;
    if (o) {
      if (typeof o != "object") return Promise.reject(new Error(D(13100, null, e.toString())));
      for (const c in o) {
        const u = o[c];
        u === xai ? delete n.colors[c] : typeof u == "string" && (n.colors[c] = hs.fromHex(o[c]));
      }
    }
    const a = s.tokenColors;
    if (a) if (Array.isArray(a)) n.textMateRules.push(...a);else if (typeof a == "string") await QSv(t, js(Dc(e), a), n);else return Promise.reject(new Error(D(13101, null, e.toString())));
    const l = s.semanticTokenColors;
    if (l && typeof l == "object") for (const c in l) try {
      const u = ekv(c, l[c]);
      u && n.semanticTokenRules.push(u);
    } catch {
      return Promise.reject(new Error(D(13102, null, e.toString())));
    }
  } else return QSv(t, e, n);
}
function QSv(t, e, n) {
  return t.readExtensionResource(e).then(i => {
    try {
      const s = mEw(i).settings;
      return Array.isArray(s) ? (GSv(s, n), Promise.resolve(null)) : Promise.reject(new Error(D(13103, null)));
    } catch (r) {
      return Promise.reject(new Error(D(13104, null, r.message)));
    }
  }, i => Promise.reject(new Error(D(13105, null, e.toString(), i.message))));
}
function ZSv(t, e) {
  if (e.length < t.length) return -1;
  let n;
  return t.every(r => {
    for (let s = e.length - 1; s >= 0; s--) if (kEw(e[s], r)) return n = (s + 1) * 65536 + r.length, !0;
    return !1;
  }) && n !== void 0 ? n : -1;
}
function kEw(t, e) {
  if (!t) return !1;
  if (t === e) return !0;
  const n = e.length;
  return t.length > n && t.substr(0, n) === e && t[n] === ".";
}
function JSv(t) {
  const e = t.scope;
  if (!e || !t.settings) return HQl;
  const n = [];
  if (Array.isArray(e)) for (const i of e) zSv(i, ZSv, n);else zSv(e, ZSv, n);
  return n.length === 0 ? HQl : i => {
    let r = n[0].matcher(i);
    for (let s = 1; s < n.length; s++) r = Math.max(r, n[s].matcher(i));
    return r;
  };
}
function ekv(t, e) {
  const n = $Fi.parseTokenSelector(t);
  let i;
  if (typeof e == "string" ? i = O9e.fromSettings(e, void 0) : wEw(e) && (i = O9e.fromSettings(e.foreground, e.fontStyle, e.bold, e.underline, e.strikethrough, e.italic)), i) return {
    selector: n,
    style: i
  };
}
function wEw(t) {
  return t && (Zo(t.foreground) || Zo(t.fontStyle) || lP(t.italic) || lP(t.underline) || lP(t.strikethrough) || lP(t.bold));
}
function tkv(t, e, n, i) {
  let r = 0;
  r |= n << 0;
  const s = {},
    o = t.resolveScopes([e], s);
  if (e.length > 0) {
    const u = bEw(e[e.length - 1]);
    r |= u << 8;
  }
  const a = s.foreground?.settings.fontStyle || s.bold?.settings.fontStyle;
  a?.includes("italic") && (r |= 2049), a?.includes("bold") && (r |= 4098), a?.includes("underline") && (r |= 8196), a?.includes("strikethrough") && (r |= 16392);
  const l = o?.foreground,
    c = l !== void 0 ? t.getTokenColorIndex().get(l) : 1;
  return r |= c << 15, i && (r |= 1024), r;
}
function OOn(t) {
  if (!t) return;
  typeof t != "string" && (t = hs.Format.CSS.formatHexA(t, !0));
  const e = t.length;
  if (t.charCodeAt(0) !== li.Hash || e !== 4 && e !== 5 && e !== 7 && e !== 9) return;
  const n = [li.Hash];
  for (let i = 1; i < e; i++) {
    const r = CEw(t.charCodeAt(i));
    if (!r) return;
    n.push(r), (e === 4 || e === 5) && n.push(r);
  }
  return n.length === 9 && n[7] === li.F && n[8] === li.F && (n.length = 7), String.fromCharCode(...n);
}
function CEw(t) {
  return t >= li.Digit0 && t <= li.Digit9 || t >= li.A && t <= li.F ? t : t >= li.a && t <= li.f ? t - li.a + li.A : 0;
}
var nkv,
  $Fi,
  jQl,
  $Ql,
  iEe,
  ikv,
  HQl,
  rkv,
  HFi = L({
    "colorThemeData.js"() {
      "use strict";

      E(), Gl(), PM(), pb(), DF(), pEw(), Lt(), Eo(), Rr(), Ip(), jl(), To(), g3i(), gEw(), f3i(), _Ew(), T0(), SE(), YSv(), nkv = Ui.as(Iai.ColorContribution), $Fi = fag(), jQl = {
        comments: ["comment", "punctuation.definition.comment"],
        strings: ["string", "meta.embedded.assembly"],
        keywords: ["keyword - keyword.operator", "keyword.control", "storage", "storage.type"],
        numbers: ["constant.numeric"],
        types: ["entity.name.type", "entity.name.class", "support.type", "support.class"],
        functions: ["entity.name.function", "support.function"],
        variables: ["variable", "entity.name.variable"]
      }, $Ql = class Tft {
        constructor(e, n, i) {
          this.themeTokenColors = [], this.customTokenColors = [], this.colorMap = {}, this.customColorMap = {}, this.semanticTokenRules = [], this.customSemanticTokenRules = [], this.textMateThemingRules = void 0, this.tokenColorIndex = void 0, this.id = e, this.label = n, this.settingsId = i, this.isLoaded = !1;
        }
        get semanticHighlighting() {
          return this.customSemanticHighlighting !== void 0 ? this.customSemanticHighlighting : this.customSemanticHighlightingDeprecated !== void 0 ? this.customSemanticHighlightingDeprecated : !!this.themeSemanticHighlighting;
        }
        get tokenColors() {
          if (!this.textMateThemingRules) {
            let n = function (a) {
              a.scope && a.settings && (a.scope === "token.info-token" && (o = !0), i.push({
                scope: a.scope,
                settings: {
                  foreground: OOn(a.settings.foreground),
                  background: OOn(a.settings.background),
                  fontStyle: a.settings.fontStyle
                }
              }));
            };
            var e = n;
            const i = [],
              r = this.getColor(bD) || this.getDefault(bD),
              s = this.getColor(Jk) || this.getDefault(Jk);
            i.push({
              settings: {
                foreground: OOn(r),
                background: OOn(s)
              }
            });
            let o = !1;
            this.themeTokenColors.forEach(n), this.customTokenColors.forEach(n), o || ikv[this.type].forEach(n), this.textMateThemingRules = i;
          }
          return this.textMateThemingRules;
        }
        getColor(e, n) {
          const i = this.customColorMap[e];
          if (i instanceof hs) return i;
          if (i === void 0) {
            const r = this.colorMap[e];
            if (r !== void 0) return r;
          }
          if (n !== !1) return this.getDefault(e);
        }
        getTokenStyle(e, n, i, r = !0, s = {}) {
          const o = {
              foreground: void 0,
              bold: void 0,
              underline: void 0,
              strikethrough: void 0,
              italic: void 0
            },
            a = {
              foreground: -1,
              bold: -1,
              underline: -1,
              strikethrough: -1,
              italic: -1
            };
          function l(d, h, p) {
            h.foreground && a.foreground <= d && (a.foreground = d, o.foreground = h.foreground, s.foreground = p);
            for (const f of ["bold", "underline", "strikethrough", "italic"]) {
              const g = f,
                _ = h[g];
              _ !== void 0 && a[g] <= d && (a[g] = d, o[g] = _, s[g] = p);
            }
          }
          function c(d) {
            const h = d.selector.match(e, n, i);
            h >= 0 && l(h, d.style, d);
          }
          this.semanticTokenRules.forEach(c), this.customSemanticTokenRules.forEach(c);
          let u = !1;
          for (const d in a) {
            const h = d;
            a[h] === -1 ? u = !0 : a[h] = Number.MAX_VALUE;
          }
          if (u) for (const d of $Fi.getTokenStylingDefaultRules()) {
            const h = d.selector.match(e, n, i);
            if (h >= 0) {
              let p;
              if (d.defaults.scopesToProbe && (p = this.resolveScopes(d.defaults.scopesToProbe), p && l(h, p, d.defaults.scopesToProbe)), !p && r !== !1) {
                const f = d.defaults[this.type];
                p = this.resolveTokenStyleValue(f), p && l(h, p, f);
              }
            }
          }
          return O9e.fromData(o);
        }
        resolveTokenStyleValue(e) {
          if (e !== void 0) {
            if (typeof e == "string") {
              const {
                type: n,
                modifiers: i,
                language: r
              } = n2l(e, "");
              return this.getTokenStyle(n, i, r);
            } else if (typeof e == "object") return e;
          }
        }
        getTokenColorIndex() {
          if (!this.tokenColorIndex) {
            const e = new rkv();
            this.tokenColors.forEach(n => {
              e.add(n.settings.foreground), e.add(n.settings.background);
            }), this.semanticTokenRules.forEach(n => e.add(n.style.foreground)), $Fi.getTokenStylingDefaultRules().forEach(n => {
              const i = n.defaults[this.type];
              i && typeof i == "object" && e.add(i.foreground);
            }), this.customSemanticTokenRules.forEach(n => e.add(n.style.foreground)), this.tokenColorIndex = e;
          }
          return this.tokenColorIndex;
        }
        get tokenColorMap() {
          return this.getTokenColorIndex().asArray();
        }
        getTokenStyleMetadata(e, n, i, r = !0, s = {}) {
          const {
              type: o,
              language: a
            } = n2l(e, i),
            l = this.getTokenStyle(o, n, a, r, s);
          if (l) return {
            foreground: this.getTokenColorIndex().get(l.foreground),
            bold: l.bold,
            underline: l.underline,
            strikethrough: l.strikethrough,
            italic: l.italic
          };
        }
        getTokenStylingRuleScope(e) {
          if (this.customSemanticTokenRules.indexOf(e) !== -1) return "setting";
          if (this.semanticTokenRules.indexOf(e) !== -1) return "theme";
        }
        getDefault(e) {
          return nkv.resolveDefaultColor(e, this);
        }
        resolveScopes(e, n) {
          this.themeTokenScopeMatchers || (this.themeTokenScopeMatchers = this.themeTokenColors.map(JSv)), this.customTokenScopeMatchers || (this.customTokenScopeMatchers = this.customTokenColors.map(JSv));
          for (const r of e) {
            let s = function (h, p) {
              for (let f = 0; f < h.length; f++) {
                const g = h[f](r);
                if (g >= 0) {
                  const _ = p[f],
                    b = p[f].settings;
                  g >= l && b.foreground && (o = b.foreground, l = g, d = _), g >= c && Zo(b.fontStyle) && (a = b.fontStyle, c = g, u = _);
                }
              }
            };
            var i = s;
            let o,
              a,
              l = -1,
              c = -1,
              u,
              d;
            if (s(this.themeTokenScopeMatchers, this.themeTokenColors), s(this.customTokenScopeMatchers, this.customTokenColors), o !== void 0 || a !== void 0) return n && (n.foreground = d, n.bold = n.italic = n.underline = n.strikethrough = u, n.scope = r), O9e.fromSettings(o, a);
          }
        }
        defines(e) {
          const n = this.customColorMap[e];
          return n instanceof hs ? !0 : n === void 0 && this.colorMap.hasOwnProperty(e);
        }
        setCustomizations(e) {
          this.setCustomColors(e.colorCustomizations), this.setCustomTokenColors(e.tokenColorCustomizations), this.setCustomSemanticTokenColors(e.semanticTokenColorCustomizations);
        }
        setCustomColors(e) {
          this.customColorMap = {}, this.overwriteCustomColors(e);
          const n = this.getThemeSpecificColors(e);
          Sg(n) && this.overwriteCustomColors(n), this.tokenColorIndex = void 0, this.textMateThemingRules = void 0, this.customTokenScopeMatchers = void 0;
        }
        overwriteCustomColors(e) {
          for (const n in e) {
            const i = e[n];
            i === xai ? this.customColorMap[n] = xai : typeof i == "string" && (this.customColorMap[n] = hs.fromHex(i));
          }
        }
        mergeGlassColorOverrides(e) {
          for (const [n, i] of e) this.customColorMap[n] = i;
        }
        syncGlassColorScheme(e) {
          this._colorSchemeOverride !== e && (this._colorSchemeOverride = e, this.clearCaches());
        }
        setCustomTokenColors(e) {
          this.customTokenColors = [], this.customSemanticHighlightingDeprecated = void 0, this.addCustomTokenColors(e);
          const n = this.getThemeSpecificColors(e);
          Sg(n) && this.addCustomTokenColors(n), this.tokenColorIndex = void 0, this.textMateThemingRules = void 0, this.customTokenScopeMatchers = void 0;
        }
        setCustomSemanticTokenColors(e) {
          if (this.customSemanticTokenRules = [], this.customSemanticHighlighting = void 0, e) {
            this.customSemanticHighlighting = e.enabled, e.rules && this.readSemanticTokenRules(e.rules);
            const n = this.getThemeSpecificColors(e);
            Sg(n) && (n.enabled !== void 0 && (this.customSemanticHighlighting = n.enabled), n.rules && this.readSemanticTokenRules(n.rules));
          }
          this.tokenColorIndex = void 0, this.textMateThemingRules = void 0;
        }
        isThemeScope(e) {
          return e.charAt(0) === xqf && e.charAt(e.length - 1) === Aqf;
        }
        isThemeScopeMatch(e) {
          const n = e.charAt(0),
            i = e.charAt(e.length - 1),
            r = e.slice(0, -1),
            s = e.slice(1, -1),
            o = e.slice(1);
          return e === this.settingsId || this.settingsId.includes(s) && n === qPi && i === qPi || this.settingsId.startsWith(r) && i === qPi || this.settingsId.endsWith(o) && n === qPi;
        }
        getThemeSpecificColors(e) {
          let n;
          for (const i in e) {
            const r = e[i];
            if (this.isThemeScope(i) && r instanceof Object && !Array.isArray(r)) {
              const s = i.match(Rqf) || [];
              for (const o of s) {
                const a = o.substring(1, o.length - 1);
                if (this.isThemeScopeMatch(a)) {
                  n || (n = {});
                  const l = r;
                  for (const c in l) {
                    const u = n[c],
                      d = l[c];
                    Array.isArray(u) && Array.isArray(d) ? n[c] = u.concat(d) : d && (n[c] = d);
                  }
                }
              }
            }
          }
          return n;
        }
        readSemanticTokenRules(e) {
          for (const n in e) if (!this.isThemeScope(n)) try {
            const i = ekv(n, e[n]);
            i && this.customSemanticTokenRules.push(i);
          } catch {}
        }
        addCustomTokenColors(e) {
          for (const n in jQl) {
            const i = n,
              r = e[i];
            if (r) {
              const s = typeof r == "string" ? {
                  foreground: r
                } : r,
                o = jQl[i];
              for (const a of o) this.customTokenColors.push({
                scope: a,
                settings: s
              });
            }
          }
          if (Array.isArray(e.textMateRules)) for (const n of e.textMateRules) n.scope && n.settings && this.customTokenColors.push(n);
          e.semanticHighlighting !== void 0 && (this.customSemanticHighlightingDeprecated = e.semanticHighlighting);
        }
        ensureLoaded(e) {
          return this.isLoaded ? Promise.resolve(void 0) : this.load(e);
        }
        reload(e) {
          return this.load(e);
        }
        load(e) {
          if (!this.location) return Promise.resolve(void 0);
          this.themeTokenColors = [], this.clearCaches();
          const n = {
            colors: {},
            textMateRules: [],
            semanticTokenRules: [],
            semanticHighlighting: !1
          };
          return XSv(e, this.location, n).then(i => {
            this.isLoaded = !0, this.semanticTokenRules = n.semanticTokenRules, this.colorMap = n.colors, this.themeTokenColors = n.textMateRules, this.themeSemanticHighlighting = n.semanticHighlighting;
          });
        }
        clearCaches() {
          this.tokenColorIndex = void 0, this.textMateThemingRules = void 0, this.themeTokenScopeMatchers = void 0, this.customTokenScopeMatchers = void 0;
        }
        toStorage(e) {
          const n = {};
          for (const r in this.colorMap) n[r] = hs.Format.CSS.formatHexA(this.colorMap[r], !0);
          const i = JSON.stringify({
            id: this.id,
            label: this.label,
            settingsId: this.settingsId,
            themeTokenColors: this.themeTokenColors.map(r => ({
              settings: r.settings,
              scope: r.scope
            })),
            semanticTokenRules: this.semanticTokenRules.map(h3i.toJSONObject),
            extensionData: fTe.toJSONObject(this.extensionData),
            themeSemanticHighlighting: this.themeSemanticHighlighting,
            colorMap: n,
            watch: this.watch
          });
          e.store(Tft.STORAGE_KEY, i, 0, 0);
        }
        get themeTypeSelector() {
          return this.classNames[0];
        }
        get classNames() {
          return this.id.split(" ");
        }
        get type() {
          if (this._colorSchemeOverride !== void 0) return this._colorSchemeOverride;
          switch (this.themeTypeSelector) {
            case UI.VS:
              return Lg.LIGHT;
            case UI.HC_BLACK:
              return Lg.HIGH_CONTRAST_DARK;
            case UI.HC_LIGHT:
              return Lg.HIGH_CONTRAST_LIGHT;
            default:
              return Lg.DARK;
          }
        }
        static createUnloadedThemeForThemeType(e, n) {
          return Tft.createUnloadedTheme(qai(e), n);
        }
        static createUnloadedTheme(e, n) {
          const i = new Tft(e, "", "__" + e);
          if (i.isLoaded = !1, i.themeTokenColors = [], i.watch = !1, n) for (const r in n) i.colorMap[r] = hs.fromHex(n[r]);
          return i;
        }
        static createLoadedEmptyTheme(e, n) {
          const i = new Tft(e, "", n);
          return i.isLoaded = !0, i.themeTokenColors = [], i.watch = !1, i;
        }
        static createLoadedSyntaxComposite(e, n) {
          const i = n.id.replace(/\s+/g, "-"),
            r = new Tft(`${e.id} syntax-${i}`, e.label, e.settingsId);
          return r.description = e.description, r.isLoaded = !0, r.watch = !1, r.extensionData = e.extensionData, r.colorMap = {
            ...e.colorMap
          }, r.themeTokenColors = n.tokenColors.filter(s => s.scope !== void 0).map(s => ({
            ...s,
            settings: {
              ...s.settings
            }
          })), r.semanticTokenRules = [...n.semanticTokenRules], r.themeSemanticHighlighting = n.themeSemanticHighlighting, r._colorSchemeOverride = e._colorSchemeOverride, r.syntaxSourceSettingsId = n.settingsId, r;
        }
        static fromStorageData(e) {
          const n = e.get(Tft.STORAGE_KEY, 0);
          if (n) try {
            const i = JSON.parse(n),
              r = new Tft("", "", "");
            for (const s in i) switch (s) {
              case "colorMap":
                {
                  const o = i[s];
                  for (const a in o) r.colorMap[a] = hs.fromHex(o[a]);
                  break;
                }
              case "themeTokenColors":
              case "id":
              case "label":
              case "settingsId":
              case "watch":
              case "themeSemanticHighlighting":
                r[s] = i[s];
                break;
              case "semanticTokenRules":
                {
                  const o = i[s];
                  if (Array.isArray(o)) for (const a of o) {
                    const l = h3i.fromJSONObject($Fi, a);
                    l && r.semanticTokenRules.push(l);
                  }
                  break;
                }
              case "location":
                break;
              case "extensionData":
                r.extensionData = fTe.fromJSONObject(i.extensionData);
                break;
            }
            return !r.id || !r.settingsId ? void 0 : r;
          } catch {
            return;
          }
        }
        static fromExtensionTheme(e, n, i) {
          const r = e.uiTheme || "vs-dark",
            s = SEw(i.extensionId, e.path),
            o = `${r} ${s}`,
            a = e.label || Yu(e.path),
            l = e.id || a,
            c = new Tft(o, a, l);
          return c.description = e.description, c.watch = e._watch === !0, c.location = n, c.extensionData = i, c.isLoaded = !1, c;
        }
      }, $Ql.STORAGE_KEY = "colorThemeData", iEe = $Ql, ikv = {
        light: [{
          scope: "token.info-token",
          settings: {
            foreground: "#316bcd"
          }
        }, {
          scope: "token.warn-token",
          settings: {
            foreground: "#cd9731"
          }
        }, {
          scope: "token.error-token",
          settings: {
            foreground: "#cd3131"
          }
        }, {
          scope: "token.debug-token",
          settings: {
            foreground: "#800080"
          }
        }],
        dark: [{
          scope: "token.info-token",
          settings: {
            foreground: "#6796e6"
          }
        }, {
          scope: "token.warn-token",
          settings: {
            foreground: "#cd9731"
          }
        }, {
          scope: "token.error-token",
          settings: {
            foreground: "#f44747"
          }
        }, {
          scope: "token.debug-token",
          settings: {
            foreground: "#b267e6"
          }
        }],
        hcLight: [{
          scope: "token.info-token",
          settings: {
            foreground: "#316bcd"
          }
        }, {
          scope: "token.warn-token",
          settings: {
            foreground: "#cd9731"
          }
        }, {
          scope: "token.error-token",
          settings: {
            foreground: "#cd3131"
          }
        }, {
          scope: "token.debug-token",
          settings: {
            foreground: "#800080"
          }
        }],
        hcDark: [{
          scope: "token.info-token",
          settings: {
            foreground: "#6796e6"
          }
        }, {
          scope: "token.warn-token",
          settings: {
            foreground: "#008000"
          }
        }, {
          scope: "token.error-token",
          settings: {
            foreground: "#FF0000"
          }
        }, {
          scope: "token.debug-token",
          settings: {
            foreground: "#b267e6"
          }
        }]
      }, HQl = t => -1, rkv = class {
        constructor() {
          this._lastColorId = 0, this._id2color = [], this._color2id = Object.create(null);
        }
        add(t) {
          if (t = OOn(t), t === void 0) return 0;
          let e = this._color2id[t];
          return e || (e = ++this._lastColorId, this._color2id[t] = e, this._id2color[e] = t, e);
        }
        get(t) {
          if (t = OOn(t), t === void 0) return 0;
          const e = this._color2id[t];
          return e || (console.log(`Color ${t} not in index.`), 0);
        }
        asArray() {
          return this._id2color.slice(0);
        }
      };
    }
  }),
  u2s,
  skv,
  WQl = L({
    "windowThemePreferenceDefaults.js"() {
      "use strict";

      E(), u2s = !1, skv = !0;
    }
  }),
  d2s,
  GQl = L({
    "hostColorSchemeService.js"() {
      "use strict";

      E(), kt(), d2s = Qn("hostColorSchemeService");
    }
  });
function TEw(t) {
  return t = t.trim(), t === "*" || VQl.test(t);
}
function qQl(t) {
  if (!TEw(t)) return null;
  if (t = t.trim(), t === "*") return {
    hasCaret: !1,
    hasGreaterEquals: !1,
    majorBase: 0,
    majorMustEqual: !1,
    minorBase: 0,
    minorMustEqual: !1,
    patchBase: 0,
    patchMustEqual: !1,
    preRelease: null
  };
  const e = t.match(VQl);
  return e ? {
    hasCaret: e[1] === "^",
    hasGreaterEquals: e[1] === ">=",
    majorBase: e[2] === "x" ? 0 : parseInt(e[2], 10),
    majorMustEqual: e[2] !== "x",
    minorBase: e[4] === "x" ? 0 : parseInt(e[4], 10),
    minorMustEqual: e[4] !== "x",
    patchBase: e[6] === "x" ? 0 : parseInt(e[6], 10),
    patchMustEqual: e[6] !== "x",
    preRelease: e[8] || null
  } : null;
}
function zQl(t) {
  if (!t) return null;
  const e = t.majorBase,
    n = t.majorMustEqual,
    i = t.minorBase;
  let r = t.minorMustEqual;
  const s = t.patchBase;
  let o = t.patchMustEqual;
  t.hasCaret && (e === 0 || (r = !1), o = !1);
  let a = 0;
  if (t.preRelease) {
    const l = lkv.exec(t.preRelease);
    if (l) {
      const [, c, u, d] = l;
      a = Date.UTC(Number(c), Number(u) - 1, Number(d));
    }
  }
  return {
    majorBase: e,
    majorMustEqual: n,
    minorBase: i,
    minorMustEqual: r,
    patchBase: s,
    patchMustEqual: o,
    isMinimum: t.hasGreaterEquals,
    notBefore: a
  };
}
function EEw(t, e, n) {
  let i;
  typeof t == "string" ? i = zQl(qQl(t)) : i = t;
  let r;
  e instanceof Date ? r = e.getTime() : typeof e == "string" && (r = new Date(e).getTime());
  let s;
  if (typeof n == "string" ? s = zQl(qQl(n)) : s = n, !i || !s) return !1;
  const o = i.majorBase,
    a = i.minorBase,
    l = i.patchBase;
  let c = s.majorBase,
    u = s.minorBase,
    d = s.patchBase;
  const h = s.notBefore;
  let p = s.majorMustEqual,
    f = s.minorMustEqual,
    g = s.patchMustEqual;
  return s.isMinimum ? o > c ? !0 : o < c ? !1 : a > u ? !0 : a < u || r && r < h ? !1 : l >= d : (o === 1 && c === 0 && (!p || !f || !g) && (c = 1, u = 0, d = 0, p = !0, f = !1, g = !1), o < c ? !1 : o > c ? !p : a < u ? !1 : a > u ? !f : l < d ? !1 : l > d ? !g : !(r && r < h));
}