function df1(t) {
  const {
    upperPercent: e,
    lowerPercent: n,
    alphaPercent: i,
    numericPercent: r
  } = t;
  return n > .2 && e < .8 && i > .6 && r < .2;
}
function hf1(t) {
  let e = 0,
    n = 0,
    i = 0,
    r = 0;
  for (let s = 0; s < t.length; s++) i = t.charCodeAt(s), rci(i) && e++, YZo(i) && n++, Zah(i) && r++;
  return (e === 0 || n === 0) && r === 0 ? t.length <= 30 : e <= 5;
}
function MRr(t, e) {
  if (!e || (e = e.trim(), e.length === 0) || !hf1(t)) return null;
  e.length > 60 && (e = e.substring(0, 60));
  const n = cf1(e);
  if (!df1(n)) {
    if (!uf1(n)) return null;
    e = e.toLowerCase();
  }
  let i = null,
    r = 0;
  for (t = t.toLowerCase(); r < e.length && (i = ZZo(t, e, 0, r)) === null;) r = nlh(e, r + 1);
  return i;
}
function N1t(t, e, n = !1) {
  if (!e || e.length === 0) return null;
  let i = null,
    r = 0;
  t = t.toLowerCase(), e = e.toLowerCase();
  const s = new Map();
  for (; r < e.length && (i = JZo(t, e, 0, r, n, s), i === null);) r = rlh(e, r + 1);
  return i;
}
function ilh(t) {
  if (t === null) return null;
  const e = [];
  for (const n of t) e.push({
    start: n.start,
    end: n.end
  });
  return e;
}
function JZo(t, e, n, i, r, s) {
  if (n === t.length) return [];
  if (i === e.length) return null;
  const o = n * (e.length + 1) + i,
    a = s.get(o);
  if (a !== void 0) return ilh(a);
  const l = pf1(t, e, n, i, r, s);
  return s.set(o, ilh(l)), l;
}
function pf1(t, e, n, i, r, s) {
  let o = 0;
  if (!Jah(t.charCodeAt(n), e.charCodeAt(i))) {
    const c = elh(t.charCodeAt(n));
    if (!c) return null;
    for (let u = 0; u < c.length; u++) if (!Jah(c[u], e.charCodeAt(i + u))) return null;
    o += c.length - 1;
  }
  let a = null,
    l = i + o + 1;
  if (a = JZo(t, e, n + 1, l, r, s), !r) for (; !a && (l = rlh(e, l)) < e.length;) a = JZo(t, e, n + 1, l, r, s), l++;
  if (!a) return null;
  if (t.charCodeAt(n) !== e.charCodeAt(i)) {
    const c = elh(t.charCodeAt(n));
    if (!c) return a;
    for (let u = 0; u < c.length; u++) if (c[u] !== e.charCodeAt(i + u)) return a;
  }
  return QZo({
    start: i,
    end: i + o + 1
  }, a);
}
function rlh(t, e) {
  for (let n = e; n < t.length; n++) if (PRr(t.charCodeAt(n)) || n > 0 && PRr(t.charCodeAt(n - 1))) return n;
  return t.length;
}
function DRr(t, e, n = !1) {
  if (typeof t != "string" || typeof e != "string") return null;
  let i = iJo.get(t);
  i || (i = new RegExp(pXy(t), "i"), iJo.set(t, i));
  const r = i.exec(e);
  return r ? [{
    start: r.index,
    end: r.index + r[0].length
  }] : n ? ulh(t, e) : clh(t, e);
}
function mf1(t, e) {
  const n = jnt(t, t.toLowerCase(), 0, e, e.toLowerCase(), 0, {
    firstMatchCanBeWeak: !0,
    boostFullMatch: !0
  });
  return n ? _0e(n) : null;
}
function ff1(t, e, n, i, r, s) {
  const o = Math.min(13, t.length);
  for (; n < o; n++) {
    const a = jnt(t, e, n, i, r, s, {
      firstMatchCanBeWeak: !0,
      boostFullMatch: !0
    });
    if (a) return a;
  }
  return [0, s];
}
function _0e(t) {
  if (typeof t > "u") return [];
  const e = [],
    n = t[1];
  for (let i = t.length - 1; i > 1; i--) {
    const r = t[i] + n,
      s = e[e.length - 1];
    s && s.end === r ? s.end = r + 1 : e.push({
      start: r,
      end: r + 1
    });
  }
  return e;
}
function eJo() {
  const t = [],
    e = [];
  for (let n = 0; n <= $nt; n++) e[n] = 0;
  for (let n = 0; n <= $nt; n++) t.push(e.slice(0));
  return t;
}
function slh(t) {
  const e = [];
  for (let n = 0; n <= t; n++) e[n] = 0;
  return e;
}
function tJo(t, e, n, i, r) {
  function s(a, l, c = " ") {
    for (; a.length < l;) a = c + a;
    return a;
  }
  let o = ` |   |${i.split("").map(a => s(a, 3)).join("|")}
`;
  for (let a = 0; a <= n; a++) a === 0 ? o += " |" : o += `${e[a - 1]}|`, o += t[a].slice(0, r + 1).map(l => s(l.toString(), 3)).join("|") + `
`;
  return o;
}
function gf1(t, e, n, i) {
  t = t.substr(e), n = n.substr(i), console.log(tJo(Hnt, t, t.length, n, n.length)), console.log(tJo(lbn, t, t.length, n, n.length)), console.log(tJo(E6e, t, t.length, n, n.length));
}
function NRr(t, e) {
  if (e < 0 || e >= t.length) return !1;
  const n = t.codePointAt(e);
  switch (n) {
    case 95:
    case 45:
    case 46:
    case 32:
    case 47:
    case 92:
    case 39:
    case 34:
    case 58:
    case 36:
    case 60:
    case 62:
    case 40:
    case 41:
    case 91:
    case 93:
    case 123:
    case 125:
      return !0;
    case void 0:
      return !1;
    default:
      return !!EMo(n);
  }
}
function olh(t, e) {
  if (e < 0 || e >= t.length) return !1;
  switch (t.charCodeAt(e)) {
    case 32:
    case 9:
      return !0;
    default:
      return !1;
  }
}
function LRr(t, e, n) {
  return e[t] !== n[t];
}
function alh(t, e, n, i, r, s, o = !1) {
  for (; e < n && r < s;) t[e] === i[r] && (o && (rJo[e] = r), e += 1), r += 1;
  return e === n;
}
function jnt(t, e, n, i, r, s, o = cbn.default) {
  const a = t.length > $nt ? $nt : t.length,
    l = i.length > $nt ? $nt : i.length;
  if (n >= a || s >= l || a - n > l - s || !alh(e, n, a, r, s, l, !0)) return;
  vf1(a, l, n, s, e, r);
  let c = 1,
    u = 1,
    d = n,
    h = s;
  const p = [!1];
  for (c = 1, d = n; d < a; c++, d++) {
    const y = rJo[d],
      S = FRr[d],
      k = d + 1 < a ? FRr[d + 1] : l;
    for (u = y - s + 1, h = y; h < k; u++, h++) {
      let w = Number.MIN_SAFE_INTEGER,
        T = !1;
      h <= S && (w = _f1(t, e, d, n, i, r, h, l, s, E6e[c - 1][u - 1] === 0, p));
      let I = 0;
      w !== Number.MIN_SAFE_INTEGER && (T = !0, I = w + Hnt[c - 1][u - 1]);
      const A = h > y,
        P = A ? Hnt[c][u - 1] + (E6e[c][u - 1] > 0 ? -5 : 0) : 0,
        M = h > y + 1 && E6e[c][u - 1] > 0,
        N = M ? Hnt[c][u - 2] + (E6e[c][u - 2] > 0 ? -5 : 0) : 0;
      if (M && (!A || N >= P) && (!T || N >= I)) Hnt[c][u] = N, lbn[c][u] = 3, E6e[c][u] = 0;else if (A && (!T || P >= I)) Hnt[c][u] = P, lbn[c][u] = 2, E6e[c][u] = 0;else if (T) Hnt[c][u] = I, lbn[c][u] = 1, E6e[c][u] = E6e[c - 1][u - 1] + 1;else throw new Error("not possible");
    }
  }
  if (dlh && gf1(t, n, i, s), !p[0] && !o.firstMatchCanBeWeak) return;
  c--, u--;
  const f = [Hnt[c][u], s];
  let g = 0,
    _ = 0;
  for (; c >= 1;) {
    let y = u;
    do {
      const S = lbn[c][y];
      if (S === 3) y = y - 2;else if (S === 2) y = y - 1;else break;
    } while (y >= 1);
    g > 1 && e[n + c - 1] === r[s + u - 1] && !LRr(y + s - 1, i, r) && g + 1 > E6e[c][y] && (y = u), y === u ? g++ : g = 1, _ || (_ = y), c--, u = y - 1, f.push(u);
  }
  l - s === a && o.boostFullMatch && (f[0] += 2);
  const b = _ - a;
  return f[0] -= b, f;
}
function vf1(t, e, n, i, r, s) {
  let o = t - 1,
    a = e - 1;
  for (; o >= n && a >= i;) r[o] === s[a] && (FRr[o] = a, o--), a--;
}
function _f1(t, e, n, i, r, s, o, a, l, c, u) {
  if (e[n] !== s[o]) return Number.MIN_SAFE_INTEGER;
  let d = 1,
    h = !1;
  return o === n - i ? d = t[n] === r[o] ? 7 : 5 : LRr(o, r, s) && (o === 0 || !LRr(o - 1, r, s)) ? (d = t[n] === r[o] ? 7 : 5, h = !0) : NRr(s, o) && (o === 0 || !NRr(s, o - 1)) ? d = 5 : (NRr(s, o - 1) || olh(s, o - 1)) && (d = 5, h = !0), d > 1 && n === i && (u[0] = !0), h || (h = LRr(o, r, s) || NRr(s, o - 1) || olh(s, o - 1)), n === i ? o > l && (d -= h ? 3 : 5) : c ? d += h ? 2 : 0 : d += h ? 0 : 1, o + 1 === a && (d -= h ? 3 : 5), d;
}
function llh(t, e, n, i, r, s, o) {
  return bf1(t, e, n, i, r, s, o);
}
function bf1(t, e, n, i, r, s, o) {
  let a = jnt(t, e, n, i, r, s, o);
  if (t.length >= 3) {
    const l = Math.min(7, t.length - 1);
    for (let c = n + 1; c < l; c++) {
      const u = yf1(t, c);
      if (u) {
        const d = jnt(u, u.toLowerCase(), n, i, r, s, o);
        d && (d[0] -= 3, (!a || d[0] > a[0]) && (a = d));
      }
    }
  }
  return a;
}
function yf1(t, e) {
  if (e + 1 >= t.length) return;
  const n = t[e],
    i = t[e + 1];
  if (n !== i) return t.slice(0, e) + i + n + t.slice(e + 2);
}
var Sf1,
  L1t,
  nJo,
  ORr,
  clh,
  ulh,
  iJo,
  $nt,
  rJo,
  FRr,
  E6e,
  Hnt,
  lbn,
  dlh,
  ene,
  cbn,
  hF = L({
    "filters.js"() {
      "use strict";

      E(), hu(), lf1(), Da(), Sf1 = Xah.bind(void 0, !1), L1t = Xah.bind(void 0, !0), nJo = new Set(), "()[]{}<>`'\"-/;:,.?!".split("").forEach(t => nJo.add(t.charCodeAt(0))), ORr = new Map(), clh = abn(L1t, MRr, RRr), ulh = abn(L1t, MRr, Qah), iJo = new Mv(1e4), $nt = 128, rJo = slh(2 * $nt), FRr = slh(2 * $nt), E6e = eJo(), Hnt = eJo(), lbn = eJo(), dlh = !1, (t => {
        t.Default = [-100, 0];
        function e(n) {
          return !n || n.length === 2 && n[0] === -100 && n[1] === 0;
        }
        t.isDefault = e;
      })(ene || (ene = {})), cbn = class {
        constructor(t, e) {
          this.firstMatchCanBeWeak = t, this.boostFullMatch = e;
        }
      }, cbn.default = {
        boostFullMatch: !0,
        firstMatchCanBeWeak: !1
      };
    }
  });
function kf1(t) {
  return t.replace(plh, (e, n) => n ? e : `\\${e}`);
}
function wf1(t) {
  return t.replace(mlh, e => `\\${e}`);
}
function m8t(t) {
  return t.indexOf(hlh) === -1 ? t : t.replace(flh, (e, n, i, r) => i ? e : n || r || "");
}
function sJo(t) {
  return t ? t.replace(/\$\((.*?)\)/g, (e, n) => ` ${n} `).trim() : "";
}
function ubn(t) {
  jRr.lastIndex = 0;
  let e = "";
  const n = [];
  let i = 0;
  for (;;) {
    const r = jRr.lastIndex,
      s = jRr.exec(t),
      o = t.substring(r, s?.index);
    if (o.length > 0) {
      e += o;
      for (let a = 0; a < o.length; a++) n.push(i);
    }
    if (!s) break;
    i += s[0].length;
  }
  return {
    text: e,
    iconOffsets: n
  };
}
function BRr(t, e, n = !1) {
  const {
    text: i,
    iconOffsets: r
  } = e;
  if (!r || r.length === 0) return DRr(t, i, n);
  const s = Sei(i, " "),
    o = i.length - s.length,
    a = DRr(t, s, n);
  if (a) for (const l of a) {
    const c = r[l.start + o] + o;
    l.start += c, l.end += c;
  }
  return a;
}
var hlh,
  URr,
  plh,
  mlh,
  flh,
  jRr,
  pRe = L({
    "iconLabels.js"() {
      "use strict";

      E(), hF(), Da(), na(), hlh = "$(", URr = new RegExp(`\\$\\(${ni.iconNameExpression}(?:${ni.iconModifierExpression})?\\)`, "g"), plh = new RegExp(`(\\\\)?${URr.source}`, "g"), mlh = new RegExp(`\\\\${URr.source}`, "g"), flh = new RegExp(`(\\s)?(\\\\)?${URr.source}(\\s)?`, "g"), jRr = new RegExp(`\\$\\(${ni.iconNameCharacter}+\\)`, "g");
    }
  });
function dbn(t) {
  return cO(t) ? !t.value : Array.isArray(t) ? t.every(dbn) : !0;
}
function cO(t) {
  return t instanceof zg ? !0 : t && typeof t == "object" ? typeof t.value == "string" && (typeof t.isTrusted == "boolean" || typeof t.isTrusted == "object" || t.isTrusted === void 0) && (typeof t.supportThemeIcons == "boolean" || t.supportThemeIcons === void 0) : !1;
}
function Cf1(t, e) {
  return t === e ? !0 : !t || !e ? !1 : t.value === e.value && t.isTrusted === e.isTrusted && t.supportThemeIcons === e.supportThemeIcons && t.supportHtml === e.supportHtml && (t.baseUri === e.baseUri || !!t.baseUri && !!e.baseUri && Xc(st.from(t.baseUri), st.from(e.baseUri)));
}
function glh(t) {
  return t.replace(/[\\`*_{}[\]()#+\-!~]/g, "\\$&");
}
function Tf1(t, e) {
  const n = t.match(/^`+/gm)?.reduce((r, s) => r.length > s.length ? r : s).length ?? 0,
    i = n >= 3 ? n + 1 : 3;
  return [`${"`".repeat(i)}${e}`, t, `${"`".repeat(i)}`].join(`
`);
}
function $Rr(t) {
  return t.replace(/"/g, "&quot;");
}
function oJo(t) {
  return t && t.replace(/\\([\\`*_{}[\]()#+\-.!~])/g, "$1");
}
function vlh(t) {
  const e = [],
    n = t.split("|").map(r => r.trim());
  t = n[0];
  const i = n[1];
  if (i) {
    const r = /height=(\d+)/.exec(i),
      s = /width=(\d+)/.exec(i),
      o = r ? r[1] : "",
      a = s ? s[1] : "",
      l = isFinite(parseInt(a)),
      c = isFinite(parseInt(o));
    l && e.push(`width="${a}"`), c && e.push(`height="${o}"`);
  }
  return {
    href: t,
    dimensions: e
  };
}
var zg,
  Rk = L({
    "htmlContent.js"() {
      "use strict";

      E(), bi(), pRe(), Rr(), Da(), Sn(), zg = class Ncy {
        static lift(e) {
          const n = new Ncy(e.value, e);
          return n.uris = e.uris, n.baseUri = e.baseUri ? st.revive(e.baseUri) : void 0, n;
        }
        constructor(e = "", n = !1) {
          if (this.value = e, typeof this.value != "string") throw _S("value");
          typeof n == "boolean" ? (this.isTrusted = n, this.supportThemeIcons = !1, this.supportHtml = !1) : (this.isTrusted = n.isTrusted ?? void 0, this.supportThemeIcons = n.supportThemeIcons ?? !1, this.supportHtml = n.supportHtml ?? !1);
        }
        appendText(e, n = 0) {
          return this.value += glh(this.supportThemeIcons ? kf1(e) : e).replace(/([ \t]+)/g, (i, r) => "&nbsp;".repeat(r.length)).replace(/\>/gm, "\\>").replace(/\n/g, n === 1 ? `\\
` : `

`), this;
        }
        appendMarkdown(e) {
          return this.value += e, this;
        }
        appendCodeblock(e, n) {
          return this.value += `
${Tf1(n, e)}
`, this;
        }
        appendLink(e, n, i) {
          return this.value += "[", this.value += this._escape(n, "]"), this.value += "](", this.value += this._escape(String(e), ")"), i && (this.value += ` "${this._escape(this._escape(i, '"'), ")")}"`), this.value += ")", this;
        }
        _escape(e, n) {
          const i = new RegExp(NI(n), "g");
          return e.replace(i, (r, s) => e.charAt(s - 1) !== "\\" ? `\\${r}` : r);
        }
      };
    }
  }),
  HRr,
  hbn,
  pbn = L({
    "idGenerator.js"() {
      "use strict";

      E(), HRr = class {
        constructor(t) {
          this._prefix = t, this._lastId = 0;
        }
        nextId() {
          return this._prefix + ++this._lastId;
        }
      }, hbn = new HRr("id#");
    }
  });
function aJo() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
function _lh(t) {
  Wnt = t;
}
function b0e(t, e) {
  if (e) {
    if (lJo.test(t)) return t.replace(klh, uJo);
  } else if (cJo.test(t)) return t.replace(wlh, uJo);
  return t;
}
function uO(t, e) {
  let n = typeof t == "string" ? t : t.source;
  e = e || "";
  const i = {
    replace: (r, s) => {
      let o = typeof s == "string" ? s : s.source;
      return o = o.replace(Tlh, "$1"), n = n.replace(r, o), i;
    },
    getRegex: () => new RegExp(n, e)
  };
  return i;
}
function blh(t) {
  try {
    t = encodeURI(t).replace(/%25/g, "%");
  } catch {
    return null;
  }
  return t;
}
function ylh(t, e) {
  const n = t.replace(/\|/g, (s, o, a) => {
      let l = !1,
        c = o;
      for (; --c >= 0 && a[c] === "\\";) l = !l;
      return l ? "|" : " |";
    }),
    i = n.split(/ \|/);
  let r = 0;
  if (i[0].trim() || i.shift(), i.length > 0 && !i[i.length - 1].trim() && i.pop(), e) if (i.length > e) i.splice(e);else for (; i.length < e;) i.push("");
  for (; r < i.length; r++) i[r] = i[r].trim().replace(/\\\|/g, "|");
  return i;
}
function sci(t, e, n) {
  const i = t.length;
  if (i === 0) return "";
  let r = 0;
  for (; r < i;) {
    const s = t.charAt(i - r - 1);
    if (s === e && !n) r++;else if (s !== e && n) r++;else break;
  }
  return t.slice(0, i - r);
}
function Ef1(t, e) {
  if (t.indexOf(e[1]) === -1) return -1;
  let n = 0;
  for (let i = 0; i < t.length; i++) if (t[i] === "\\") i++;else if (t[i] === e[0]) n++;else if (t[i] === e[1] && (n--, n < 0)) return i;
  return -1;
}
function Slh(t, e, n, i) {
  const r = e.href,
    s = e.title ? b0e(e.title) : null,
    o = t[1].replace(/\\([\[\]])/g, "$1");
  if (t[0].charAt(0) !== "!") {
    i.state.inLink = !0;
    const a = {
      type: "link",
      raw: n,
      href: r,
      title: s,
      text: o,
      tokens: i.inlineTokens(o)
    };
    return i.state.inLink = !1, a;
  }
  return {
    type: "image",
    raw: n,
    href: r,
    title: s,
    text: b0e(o)
  };
}
function If1(t, e) {
  const n = t.match(/^(\s+)(?:```)/);
  if (n === null) return e;
  const i = n[1];
  return e.split(`
`).map(r => {
    const s = r.match(/^\s+/);
    if (s === null) return r;
    const [o] = s;
    return o.length >= i.length ? r.slice(i.length) : r;
  }).join(`
`);
}
function wD(t, e) {
  return B1t.parse(t, e);
}