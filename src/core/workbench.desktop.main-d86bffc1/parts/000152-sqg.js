function sqg(e) {
  const {
    upperPercent: t,
    lowerPercent: n,
    alphaPercent: i,
    numericPercent: r
  } = e;
  return n > .2 && t < .8 && i > .6 && r < .2;
}
function oqg(e) {
  let t = 0,
    n = 0,
    i = 0,
    r = 0;
  for (let s = 0; s < e.length; s++) i = e.charCodeAt(s), gSn(i) && t++, Eus(i) && n++, XQc(i) && r++;
  return (t === 0 || n === 0) && r === 0 ? e.length <= 30 : t <= 5;
}
function m0i(e, t) {
  if (!t || (t = t.trim(), t.length === 0) || !oqg(e)) return null;
  t.length > 60 && (t = t.substring(0, 60));
  const n = iqg(t);
  if (!sqg(n)) {
    if (!rqg(n)) return null;
    t = t.toLowerCase();
  }
  let i = null,
    r = 0;
  for (e = e.toLowerCase(); r < t.length && (i = Aus(e, t, 0, r)) === null;) r = eJc(t, r + 1);
  return i;
}
function HMe(e, t, n = !1) {
  if (!t || t.length === 0) return null;
  let i = null,
    r = 0;
  e = e.toLowerCase(), t = t.toLowerCase();
  const s = new Map();
  for (; r < t.length && (i = Rus(e, t, 0, r, n, s), i === null);) r = nJc(t, r + 1);
  return i;
}
function tJc(e) {
  if (e === null) return null;
  const t = [];
  for (const n of e) t.push({
    start: n.start,
    end: n.end
  });
  return t;
}
function Rus(e, t, n, i, r, s) {
  if (n === e.length) return [];
  if (i === t.length) return null;
  const o = n * (t.length + 1) + i,
    a = s.get(o);
  if (a !== void 0) return tJc(a);
  const c = aqg(e, t, n, i, r, s);
  return s.set(o, tJc(c)), c;
}
function aqg(e, t, n, i, r, s) {
  let o = 0;
  if (!ZQc(e.charCodeAt(n), t.charCodeAt(i))) {
    const l = QQc(e.charCodeAt(n));
    if (!l) return null;
    for (let u = 0; u < l.length; u++) if (!ZQc(l[u], t.charCodeAt(i + u))) return null;
    o += l.length - 1;
  }
  let a = null,
    c = i + o + 1;
  if (a = Rus(e, t, n + 1, c, r, s), !r) for (; !a && (c = nJc(t, c)) < t.length;) a = Rus(e, t, n + 1, c, r, s), c++;
  if (!a) return null;
  if (e.charCodeAt(n) !== t.charCodeAt(i)) {
    const l = QQc(e.charCodeAt(n));
    if (!l) return a;
    for (let u = 0; u < l.length; u++) if (l[u] !== t.charCodeAt(i + u)) return a;
  }
  return xus({
    start: i,
    end: i + o + 1
  }, a);
}
function nJc(e, t) {
  for (let n = t; n < e.length; n++) if (p0i(e.charCodeAt(n)) || n > 0 && p0i(e.charCodeAt(n - 1))) return n;
  return e.length;
}
function kee(e, t, n = !1) {
  if (typeof e != "string" || typeof t != "string") return null;
  let i = Nus.get(e);
  i || (i = new RegExp(U4g(e), "i"), Nus.set(e, i));
  const r = i.exec(t);
  return r ? [{
    start: r.index,
    end: r.index + r[0].length
  }] : n ? cJc(e, t) : aJc(e, t);
}
function Mus(e, t) {
  const n = l6e(e, e.toLowerCase(), 0, t, t.toLowerCase(), 0, {
    firstMatchCanBeWeak: !0,
    boostFullMatch: !0
  });
  return n ? LE(n) : null;
}
function cqg(e, t, n, i, r, s) {
  const o = Math.min(13, e.length);
  for (; n < o; n++) {
    const a = l6e(e, t, n, i, r, s, {
      firstMatchCanBeWeak: !0,
      boostFullMatch: !0
    });
    if (a) return a;
  }
  return [0, s];
}
function LE(e) {
  if (typeof e > "u") return [];
  const t = [],
    n = e[1];
  for (let i = e.length - 1; i > 1; i--) {
    const r = e[i] + n,
      s = t[t.length - 1];
    s && s.end === r ? s.end = r + 1 : t.push({
      start: r,
      end: r + 1
    });
  }
  return t;
}
function Dus() {
  const e = [],
    t = [];
  for (let n = 0; n <= u6e; n++) t[n] = 0;
  for (let n = 0; n <= u6e; n++) e.push(t.slice(0));
  return e;
}
function iJc(e) {
  const t = [];
  for (let n = 0; n <= e; n++) t[n] = 0;
  return t;
}
function Pus(e, t, n, i, r) {
  function s(a, c, l = " ") {
    for (; a.length < c;) a = l + a;
    return a;
  }
  let o = ` |   |${i.split("").map(a => s(a, 3)).join("|")}
`;
  for (let a = 0; a <= n; a++) a === 0 ? o += " |" : o += `${t[a - 1]}|`, o += e[a].slice(0, r + 1).map(c => s(c.toString(), 3)).join("|") + `
`;
  return o;
}
function lqg(e, t, n, i) {
  e = e.substr(t), n = n.substr(i), console.log(Pus(d6e, e, e.length, n, n.length)), console.log(Pus(k5t, e, e.length, n, n.length)), console.log(Pus(o0e, e, e.length, n, n.length));
}
function g0i(e, t) {
  if (t < 0 || t >= e.length) return !1;
  const n = e.codePointAt(t);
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
      return !!Lts(n);
  }
}
function rJc(e, t) {
  if (t < 0 || t >= e.length) return !1;
  switch (e.charCodeAt(t)) {
    case 32:
    case 9:
      return !0;
    default:
      return !1;
  }
}
function f0i(e, t, n) {
  return t[e] !== n[e];
}
function sJc(e, t, n, i, r, s, o = !1) {
  for (; t < n && r < s;) e[t] === i[r] && (o && (Ous[t] = r), t += 1), r += 1;
  return t === n;
}
function l6e(e, t, n, i, r, s, o = w5t.default) {
  const a = e.length > u6e ? u6e : e.length,
    c = i.length > u6e ? u6e : i.length;
  if (n >= a || s >= c || a - n > c - s || !sJc(t, n, a, r, s, c, !0)) return;
  uqg(a, c, n, s, t, r);
  let l = 1,
    u = 1,
    h = n,
    p = s;
  const g = [!1];
  for (l = 1, h = n; h < a; l++, h++) {
    const w = Ous[h],
      E = _0i[h],
      x = h + 1 < a ? _0i[h + 1] : c;
    for (u = w - s + 1, p = w; p < x; u++, p++) {
      let A = Number.MIN_SAFE_INTEGER,
        M = !1;
      p <= E && (A = dqg(e, t, h, n, i, r, p, c, s, o0e[l - 1][u - 1] === 0, g));
      let D = 0;
      A !== Number.MIN_SAFE_INTEGER && (M = !0, D = A + d6e[l - 1][u - 1]);
      const L = p > w,
        O = L ? d6e[l][u - 1] + (o0e[l][u - 1] > 0 ? -5 : 0) : 0,
        F = p > w + 1 && o0e[l][u - 1] > 0,
        H = F ? d6e[l][u - 2] + (o0e[l][u - 2] > 0 ? -5 : 0) : 0;
      if (F && (!L || H >= O) && (!M || H >= D)) d6e[l][u] = H, k5t[l][u] = 3, o0e[l][u] = 0;else if (L && (!M || O >= D)) d6e[l][u] = O, k5t[l][u] = 2, o0e[l][u] = 0;else if (M) d6e[l][u] = D, k5t[l][u] = 1, o0e[l][u] = o0e[l - 1][u - 1] + 1;else throw new Error("not possible");
    }
  }
  if (lJc && lqg(e, n, i, s), !g[0] && !o.firstMatchCanBeWeak) return;
  l--, u--;
  const f = [d6e[l][u], s];
  let v = 0,
    b = 0;
  for (; l >= 1;) {
    let w = u;
    do {
      const E = k5t[l][w];
      if (E === 3) w = w - 2;else if (E === 2) w = w - 1;else break;
    } while (w >= 1);
    v > 1 && t[n + l - 1] === r[s + u - 1] && !f0i(w + s - 1, i, r) && v + 1 > o0e[l][w] && (w = u), w === u ? v++ : v = 1, b || (b = w), l--, u = w - 1, f.push(u);
  }
  c - s === a && o.boostFullMatch && (f[0] += 2);
  const y = b - a;
  return f[0] -= y, f;
}
function uqg(e, t, n, i, r, s) {
  let o = e - 1,
    a = t - 1;
  for (; o >= n && a >= i;) r[o] === s[a] && (_0i[o] = a, o--), a--;
}
function dqg(e, t, n, i, r, s, o, a, c, l, u) {
  if (t[n] !== s[o]) return Number.MIN_SAFE_INTEGER;
  let h = 1,
    p = !1;
  return o === n - i ? h = e[n] === r[o] ? 7 : 5 : f0i(o, r, s) && (o === 0 || !f0i(o - 1, r, s)) ? (h = e[n] === r[o] ? 7 : 5, p = !0) : g0i(s, o) && (o === 0 || !g0i(s, o - 1)) ? h = 5 : (g0i(s, o - 1) || rJc(s, o - 1)) && (h = 5, p = !0), h > 1 && n === i && (u[0] = !0), p || (p = f0i(o, r, s) || g0i(s, o - 1) || rJc(s, o - 1)), n === i ? o > c && (h -= p ? 3 : 5) : l ? h += p ? 2 : 0 : h += p ? 0 : 1, o + 1 === a && (h -= p ? 3 : 5), h;
}
function oJc(e, t, n, i, r, s, o) {
  return hqg(e, t, n, i, r, s, o);
}
function hqg(e, t, n, i, r, s, o) {
  let a = l6e(e, t, n, i, r, s, o);
  if (e.length >= 3) {
    const c = Math.min(7, e.length - 1);
    for (let l = n + 1; l < c; l++) {
      const u = pqg(e, l);
      if (u) {
        const h = l6e(u, u.toLowerCase(), n, i, r, s, o);
        h && (h[0] -= 3, (!a || h[0] > a[0]) && (a = h));
      }
    }
  }
  return a;
}
function pqg(e, t) {
  if (t + 1 >= e.length) return;
  const n = e[t],
    i = e[t + 1];
  if (n !== i) return e.slice(0, t) + i + n + e.slice(t + 2);
}
var mqg,
  lXe,
  Lus,
  v0i,
  aJc,
  cJc,
  Nus,
  u6e,
  Ous,
  _0i,
  o0e,
  d6e,
  k5t,
  lJc,
  LV,
  w5t,
  Ky = W({
    "filters.js"() {
      "use strict";

      I(), lc(), nqg(), Ls(), mqg = YQc.bind(void 0, !1), lXe = YQc.bind(void 0, !0), Lus = new Set(), "()[]{}<>`'\"-/;:,.?!".split("").forEach(e => Lus.add(e.charCodeAt(0))), v0i = new Map(), aJc = S5t(lXe, m0i, cXe), cJc = S5t(lXe, m0i, Cus), Nus = new ug(1e4), u6e = 128, Ous = iJc(2 * u6e), _0i = iJc(2 * u6e), o0e = Dus(), d6e = Dus(), k5t = Dus(), lJc = !1, (e => {
        e.Default = [-100, 0];
        function t(n) {
          return !n || n.length === 2 && n[0] === -100 && n[1] === 0;
        }
        e.isDefault = t;
      })(LV || (LV = {})), w5t = class {
        constructor(e, t) {
          this.firstMatchCanBeWeak = e, this.boostFullMatch = t;
        }
      }, w5t.default = {
        boostFullMatch: !0,
        firstMatchCanBeWeak: !1
      };
    }
  });
function gqg(e) {
  return e.replace(dJc, (t, n) => n ? t : `\\${t}`);
}
function fqg(e) {
  return e.replace(hJc, t => `\\${t}`);
}
function vse(e) {
  return e.indexOf(uJc) === -1 ? e : e.replace(pJc, (t, n, i, r) => i ? t : n || r || "");
}
function Fus(e) {
  return e ? e.replace(/\$\((.*?)\)/g, (t, n) => ` ${n} `).trim() : "";
}
function C5t(e) {
  S0i.lastIndex = 0;
  let t = "";
  const n = [];
  let i = 0;
  for (;;) {
    const r = S0i.lastIndex,
      s = S0i.exec(e),
      o = e.substring(r, s?.index);
    if (o.length > 0) {
      t += o;
      for (let a = 0; a < o.length; a++) n.push(i);
    }
    if (!s) break;
    i += s[0].length;
  }
  return {
    text: t,
    iconOffsets: n
  };
}
function b0i(e, t, n = !1) {
  const {
    text: i,
    iconOffsets: r
  } = t;
  if (!r || r.length === 0) return kee(e, i, n);
  const s = J5e(i, " "),
    o = i.length - s.length,
    a = kee(e, s, n);
  if (a) for (const c of a) {
    const l = r[c.start + o] + o;
    c.start += l, c.end += l;
  }
  return a;
}
var uJc,
  y0i,
  dJc,
  hJc,
  pJc,
  S0i,
  eG = W({
    "iconLabels.js"() {
      "use strict";

      I(), Ky(), Ls(), Ar(), uJc = "$(", y0i = new RegExp(`\\$\\(${Ft.iconNameExpression}(?:${Ft.iconModifierExpression})?\\)`, "g"), dJc = new RegExp(`(\\\\)?${y0i.source}`, "g"), hJc = new RegExp(`\\\\${y0i.source}`, "g"), pJc = new RegExp(`(\\s)?(\\\\)?${y0i.source}(\\s)?`, "g"), S0i = new RegExp(`\\$\\(${Ft.iconNameCharacter}+\\)`, "g");
    }
  });
function T5t(e) {
  return JT(e) ? !e.value : Array.isArray(e) ? e.every(T5t) : !0;
}
function JT(e) {
  return e instanceof Lc ? !0 : e && typeof e == "object" ? typeof e.value == "string" && (typeof e.isTrusted == "boolean" || typeof e.isTrusted == "object" || e.isTrusted === void 0) && (typeof e.supportThemeIcons == "boolean" || e.supportThemeIcons === void 0) : !1;
}
function mJc(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.value === t.value && e.isTrusted === t.isTrusted && e.supportThemeIcons === t.supportThemeIcons && e.supportHtml === t.supportHtml && (e.baseUri === t.baseUri || !!e.baseUri && !!t.baseUri && xc(Ae.from(e.baseUri), Ae.from(t.baseUri)));
}
function fSn(e) {
  return e.replace(/[\\`*_{}[\]()#+\-!~]/g, "\\$&");
}
function vqg(e, t) {
  const n = e.match(/^`+/gm)?.reduce((r, s) => r.length > s.length ? r : s).length ?? 0,
    i = n >= 3 ? n + 1 : 3;
  return [`${"`".repeat(i)}${t}`, e, `${"`".repeat(i)}`].join(`
`);
}
function k0i(e) {
  return e.replace(/"/g, "&quot;");
}
function Bus(e) {
  return e && e.replace(/\\([\\`*_{}[\]()#+\-.!~])/g, "$1");
}
function gJc(e) {
  const t = [],
    n = e.split("|").map(r => r.trim());
  e = n[0];
  const i = n[1];
  if (i) {
    const r = /height=(\d+)/.exec(i),
      s = /width=(\d+)/.exec(i),
      o = r ? r[1] : "",
      a = s ? s[1] : "",
      c = isFinite(parseInt(a)),
      l = isFinite(parseInt(o));
    c && t.push(`width="${a}"`), l && t.push(`height="${o}"`);
  }
  return {
    href: e,
    dimensions: t
  };
}
var Lc,
  kg = W({
    "htmlContent.js"() {
      "use strict";

      I(), ii(), eG(), Ui(), Ls(), Qt(), Lc = class bYm {
        static lift(t) {
          const n = new bYm(t.value, t);
          return n.uris = t.uris, n.baseUri = t.baseUri ? Ae.revive(t.baseUri) : void 0, n;
        }
        constructor(t = "", n = !1) {
          if (this.value = t, typeof this.value != "string") throw C_("value");
          typeof n == "boolean" ? (this.isTrusted = n, this.supportThemeIcons = !1, this.supportHtml = !1) : (this.isTrusted = n.isTrusted ?? void 0, this.supportThemeIcons = n.supportThemeIcons ?? !1, this.supportHtml = n.supportHtml ?? !1);
        }
        appendText(t, n = 0) {
          return this.value += fSn(this.supportThemeIcons ? gqg(t) : t).replace(/([ \t]+)/g, (i, r) => "&nbsp;".repeat(r.length)).replace(/\>/gm, "\\>").replace(/\n/g, n === 1 ? `\\
` : `

`), this;
        }
        appendMarkdown(t) {
          return this.value += t, this;
        }
        appendCodeblock(t, n) {
          return this.value += `
${vqg(n, t)}
`, this;
        }
        appendLink(t, n, i) {
          return this.value += "[", this.value += this._escape(n, "]"), this.value += "](", this.value += this._escape(String(t), ")"), i && (this.value += ` "${this._escape(this._escape(i, '"'), ")")}"`), this.value += ")", this;
        }
        _escape(t, n) {
          const i = new RegExp(KC(n), "g");
          return t.replace(i, (r, s) => t.charAt(s - 1) !== "\\" ? `\\${r}` : r);
        }
      };
    }
  }),
  w0i,
  E5t,
  I5t = W({
    "idGenerator.js"() {
      "use strict";

      I(), w0i = class {
        constructor(e) {
          this._prefix = e, this._lastId = 0;
        }
        nextId() {
          return this._prefix + ++this._lastId;
        }
      }, E5t = new w0i("id#");
    }
  });
function Uus() {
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
function fJc(e) {
  h6e = e;
}
function xue(e, t) {
  if (t) {
    if ($us.test(e)) return e.replace(yJc, Wus);
  } else if (Hus.test(e)) return e.replace(SJc, Wus);
  return e;
}
function CD(e, t) {
  let n = typeof e == "string" ? e : e.source;
  t = t || "";
  const i = {
    replace: (r, s) => {
      let o = typeof s == "string" ? s : s.source;
      return o = o.replace(wJc, "$1"), n = n.replace(r, o), i;
    },
    getRegex: () => new RegExp(n, t)
  };
  return i;
}
function vJc(e) {
  try {
    e = encodeURI(e).replace(/%25/g, "%");
  } catch {
    return null;
  }
  return e;
}
function _Jc(e, t) {
  const n = e.replace(/\|/g, (s, o, a) => {
      let c = !1,
        l = o;
      for (; --l >= 0 && a[l] === "\\";) c = !c;
      return c ? "|" : " |";
    }),
    i = n.split(/ \|/);
  let r = 0;
  if (i[0].trim() || i.shift(), i.length > 0 && !i[i.length - 1].trim() && i.pop(), t) if (i.length > t) i.splice(t);else for (; i.length < t;) i.push("");
  for (; r < i.length; r++) i[r] = i[r].trim().replace(/\\\|/g, "|");
  return i;
}
function vSn(e, t, n) {
  const i = e.length;
  if (i === 0) return "";
  let r = 0;
  for (; r < i;) {
    const s = e.charAt(i - r - 1);
    if (s === t && !n) r++;else if (s !== t && n) r++;else break;
  }
  return e.slice(0, i - r);
}
function _qg(e, t) {
  if (e.indexOf(t[1]) === -1) return -1;
  let n = 0;
  for (let i = 0; i < e.length; i++) if (e[i] === "\\") i++;else if (e[i] === t[0]) n++;else if (e[i] === t[1] && (n--, n < 0)) return i;
  return -1;
}
function bJc(e, t, n, i) {
  const r = t.href,
    s = t.title ? xue(t.title) : null,
    o = e[1].replace(/\\([\[\]])/g, "$1");
  if (e[0].charAt(0) !== "!") {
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
    text: xue(o)
  };
}
function bqg(e, t) {
  const n = e.match(/^(\s+)(?:```)/);
  if (n === null) return t;
  const i = n[1];
  return t.split(`
`).map(r => {
    const s = r.match(/^\s+/);
    if (s === null) return r;
    const [o] = s;
    return o.length >= i.length ? r.slice(i.length) : r;
  }).join(`
`);
}
function AI(e, t) {
  return hXe.parse(e, t);
}