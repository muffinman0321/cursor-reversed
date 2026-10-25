(e => {
  e.iconNameSegment = "[A-Za-z0-9]+", e.iconNameExpression = "[A-Za-z0-9-]+", e.iconModifierExpression = "~[A-Za-z]+", e.iconNameCharacter = "[A-Za-z0-9~-]";
  const n = new RegExp(`^(${e.iconNameExpression})(${e.iconModifierExpression})?$`);
  function a(_) {
    if (!_) return a(Ne.error);
    const g = n.exec(_.id);
    if (!g) return a(Ne.error);
    const [, v, R] = g,
      E = ["codicon", "codicon-" + v];
    return R && E.push("codicon-modifier-" + R.substring(1)), E;
  }
  e.asClassNameArray = a;
  function r(_) {
    if (!_) return r(Ne.error);
    const g = n.exec(_.id);
    if (!g) return r(Ne.error);
    const [, v, R] = g;
    let E = `codicon codicon-${v}`;
    return R && (E += ` codicon-modifier-${R.substring(1)}`), E;
  }
  e.asClassName = r;
  function s(_) {
    if (!_) return s(Ne.error);
    const g = n.exec(_.id);
    if (!g) return s(Ne.error);
    const [, v, R] = g;
    let E = `.codicon.codicon-${v}`;
    return R && (E += `.codicon-modifier-${R.substring(1)}`), E;
  }
  e.asCSSSelector = s;
  function o(_) {
    return _ && typeof _ == "object" && typeof _.id == "string" && (typeof _.color > "u" || nd.isThemeColor(_.color));
  }
  e.isThemeIcon = o;
  const i = new RegExp(`^\\$\\((${e.iconNameExpression}(?:${e.iconModifierExpression})?)\\)$`);
  function l(_) {
    const g = i.exec(_);
    if (!g) return;
    const [, v] = g;
    return {
      id: v
    };
  }
  e.fromString = l;
  function m(_) {
    return {
      id: _
    };
  }
  e.fromId = m;
  function d(_, g) {
    let v = _.id;
    const R = v.lastIndexOf("~");
    return R !== -1 && (v = v.substring(0, R)), g && (v = `${v}~${g}`), {
      id: v
    };
  }
  e.modify = d;
  function u(_) {
    const g = _.id.lastIndexOf("~");
    if (g !== -1) return _.id.substring(g + 1);
  }
  e.getModifier = u;
  function p(_, g) {
    return _.id === g.id && _.color?.id === g.color?.id;
  }
  e.isEqual = p;
})(dt || (dt = {}));
var wM = new RegExp(`\\$\\(${dt.iconNameExpression}(?:${dt.iconModifierExpression})?\\)`, "g"),
  YCe = new RegExp(`(\\\\)?${wM.source}`, "g");
function jCe(e) {
  return e.replace(YCe, (n, a) => a ? n : `\\${n}`);
}
var Fgt = new RegExp(`\\\\${wM.source}`, "g"),
  qgt = new RegExp(`(\\s)?(\\\\)?${wM.source}(\\s)?`, "g"),
  Hgt = new RegExp(`\\$\\(${dt.iconNameCharacter}+\\)`, "g"),
  C8 = class E_e {
    static lift(n) {
      const a = new E_e(n.value, n);
      return a.uris = n.uris, a.baseUri = n.baseUri ? A.revive(n.baseUri) : void 0, a;
    }
    constructor(n = "", a = !1) {
      if (this.value = n, typeof this.value != "string") throw Ze("value");
      typeof a == "boolean" ? (this.isTrusted = a, this.supportThemeIcons = !1, this.supportHtml = !1) : (this.isTrusted = a.isTrusted ?? void 0, this.supportThemeIcons = a.supportThemeIcons ?? !1, this.supportHtml = a.supportHtml ?? !1);
    }
    appendText(n, a = 0) {
      return this.value += XCe(this.supportThemeIcons ? jCe(n) : n).replace(/([ \t]+)/g, (r, s) => "&nbsp;".repeat(s.length)).replace(/\>/gm, "\\>").replace(/\n/g, a === 1 ? `\\
` : `

`), this;
    }
    appendMarkdown(n) {
      return this.value += n, this;
    }
    appendCodeblock(n, a) {
      return this.value += `
${JCe(a, n)}
`, this;
    }
    appendLink(n, a, r) {
      return this.value += "[", this.value += this._escape(a, "]"), this.value += "](", this.value += this._escape(String(n), ")"), r && (this.value += ` "${this._escape(this._escape(r, '"'), ")")}"`), this.value += ")", this;
    }
    _escape(n, a) {
      const r = new RegExp(Ei(a), "g");
      return n.replace(r, (s, o) => n.charAt(o - 1) !== "\\" ? `\\${s}` : s);
    }
  };
function Oi(e) {
  return e instanceof C8 ? !0 : e && typeof e == "object" ? typeof e.value == "string" && (typeof e.isTrusted == "boolean" || typeof e.isTrusted == "object" || e.isTrusted === void 0) && (typeof e.supportThemeIcons == "boolean" || e.supportThemeIcons === void 0) : !1;
}
function XCe(e) {
  return e.replace(/[\\`*_{}[\]()#+\-!~]/g, "\\$&");
}
function JCe(e, n) {
  const a = e.match(/^`+/gm)?.reduce((s, o) => s.length > o.length ? s : o).length ?? 0,
    r = a >= 3 ? a + 1 : 3;
  return [`${"`".repeat(r)}${n}`, e, `${"`".repeat(r)}`].join(`
`);
}
function QCe(e) {
  const n = [],
    a = e.split("|").map(s => s.trim());
  e = a[0];
  const r = a[1];
  if (r) {
    const s = /height=(\d+)/.exec(r),
      o = /width=(\d+)/.exec(r),
      i = s ? s[1] : "",
      l = o ? o[1] : "",
      m = isFinite(parseInt(l)),
      d = isFinite(parseInt(i));
    m && n.push(`width="${l}"`), d && n.push(`height="${i}"`);
  }
  return {
    href: e,
    dimensions: n
  };
}
T();
function LM() {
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
var Yl = LM();
function I8(e) {
  Yl = e;
}
var A8 = /[&<>"']/,
  ZCe = new RegExp(A8.source, "g"),
  N8 = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  eIe = new RegExp(N8.source, "g"),
  nIe = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  },
  M8 = e => nIe[e];
function lr(e, n) {
  if (n) {
    if (A8.test(e)) return e.replace(ZCe, M8);
  } else if (N8.test(e)) return e.replace(eIe, M8);
  return e;
}
var aIe = /(^|[^\[])\^/g;
function Kn(e, n) {
  let a = typeof e == "string" ? e : e.source;
  n = n || "";
  const r = {
    replace: (s, o) => {
      let i = typeof o == "string" ? o : o.source;
      return i = i.replace(aIe, "$1"), a = a.replace(s, i), r;
    },
    getRegex: () => new RegExp(a, n)
  };
  return r;
}
function O8(e) {
  try {
    e = encodeURI(e).replace(/%25/g, "%");
  } catch {
    return null;
  }
  return e;
}
var e_ = {
  exec: () => null
};
function P8(e, n) {
  const a = e.replace(/\|/g, (o, i, l) => {
      let m = !1,
        d = i;
      for (; --d >= 0 && l[d] === "\\";) m = !m;
      return m ? "|" : " |";
    }),
    r = a.split(/ \|/);
  let s = 0;
  if (r[0].trim() || r.shift(), r.length > 0 && !r[r.length - 1].trim() && r.pop(), n) if (r.length > n) r.splice(n);else for (; r.length < n;) r.push("");
  for (; s < r.length; s++) r[s] = r[s].trim().replace(/\\\|/g, "|");
  return r;
}
function n_(e, n, a) {
  const r = e.length;
  if (r === 0) return "";
  let s = 0;
  for (; s < r;) {
    const o = e.charAt(r - s - 1);
    if (o === n && !a) s++;else if (o !== n && a) s++;else break;
  }
  return e.slice(0, r - s);
}
function tIe(e, n) {
  if (e.indexOf(n[1]) === -1) return -1;
  let a = 0;
  for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;else if (e[r] === n[0]) a++;else if (e[r] === n[1] && (a--, a < 0)) return r;
  return -1;
}
function b8(e, n, a, r) {
  const s = n.href,
    o = n.title ? lr(n.title) : null,
    i = e[1].replace(/\\([\[\]])/g, "$1");
  if (e[0].charAt(0) !== "!") {
    r.state.inLink = !0;
    const l = {
      type: "link",
      raw: a,
      href: s,
      title: o,
      text: i,
      tokens: r.inlineTokens(i)
    };
    return r.state.inLink = !1, l;
  }
  return {
    type: "image",
    raw: a,
    href: s,
    title: o,
    text: lr(i)
  };
}
function rIe(e, n) {
  const a = e.match(/^(\s+)(?:```)/);
  if (a === null) return n;
  const r = a[1];
  return n.split(`
`).map(s => {
    const o = s.match(/^\s+/);
    if (o === null) return s;
    const [i] = o;
    return i.length >= r.length ? s.slice(r.length) : s;
  }).join(`
`);
}