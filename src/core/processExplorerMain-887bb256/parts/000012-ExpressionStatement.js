(e => {
  e.iconNameSegment = "[A-Za-z0-9]+", e.iconNameExpression = "[A-Za-z0-9-]+", e.iconModifierExpression = "~[A-Za-z]+", e.iconNameCharacter = "[A-Za-z0-9~-]";
  const t = new RegExp(`^(${e.iconNameExpression})(${e.iconModifierExpression})?$`);
  function i(f) {
    if (!f) return i(be.error);
    const p = t.exec(f.id);
    if (!p) return i(be.error);
    const [, m, _] = p,
      v = ["codicon", "codicon-" + m];
    return _ && v.push("codicon-modifier-" + _.substring(1)), v;
  }
  e.asClassNameArray = i;
  function s(f) {
    if (!f) return s(be.error);
    const p = t.exec(f.id);
    if (!p) return s(be.error);
    const [, m, _] = p;
    let v = `codicon codicon-${m}`;
    return _ && (v += ` codicon-modifier-${_.substring(1)}`), v;
  }
  e.asClassName = s;
  function n(f) {
    if (!f) return n(be.error);
    const p = t.exec(f.id);
    if (!p) return n(be.error);
    const [, m, _] = p;
    let v = `.codicon.codicon-${m}`;
    return _ && (v += `.codicon-modifier-${_.substring(1)}`), v;
  }
  e.asCSSSelector = n;
  function r(f) {
    return f && typeof f == "object" && typeof f.id == "string" && (typeof f.color > "u" || Xo.isThemeColor(f.color));
  }
  e.isThemeIcon = r;
  const o = new RegExp(`^\\$\\((${e.iconNameExpression}(?:${e.iconModifierExpression})?)\\)$`);
  function a(f) {
    const p = o.exec(f);
    if (!p) return;
    const [, m] = p;
    return {
      id: m
    };
  }
  e.fromString = a;
  function c(f) {
    return {
      id: f
    };
  }
  e.fromId = c;
  function h(f, p) {
    let m = f.id;
    const _ = m.lastIndexOf("~");
    return _ !== -1 && (m = m.substring(0, _)), p && (m = `${m}~${p}`), {
      id: m
    };
  }
  e.modify = h;
  function d(f) {
    const p = f.id.lastIndexOf("~");
    if (p !== -1) return f.id.substring(p + 1);
  }
  e.getModifier = d;
  function u(f, p) {
    return f.id === p.id && f.color?.id === p.color?.id;
  }
  e.isEqual = u;
})(we || (we = {}));
var Zo = new RegExp(`\\$\\(${we.iconNameExpression}(?:${we.iconModifierExpression})?\\)`, "g"),
  nb = new RegExp(`(\\\\)?${Zo.source}`, "g"),
  Rg = new RegExp(`\\\\${Zo.source}`, "g");
function Mg(e) {
  return e.replace(Rg, t => `\\${t}`);
}
var rb = new RegExp(`(\\s)?(\\\\)?${Zo.source}(\\s)?`, "g"),
  ob = new RegExp(`\\$\\(${we.iconNameCharacter}+\\)`, "g");
function Zn(e) {
  return e.replace(/"/g, "&quot;");
}
function Qo(e) {
  return e && e.replace(/\\([\\`*_{}[\]()#+\-.!~])/g, "$1");
}
function Pg(e) {
  const t = [],
    i = e.split("|").map(n => n.trim());
  e = i[0];
  const s = i[1];
  if (s) {
    const n = /height=(\d+)/.exec(s),
      r = /width=(\d+)/.exec(s),
      o = n ? n[1] : "",
      a = r ? r[1] : "",
      c = isFinite(parseInt(a)),
      h = isFinite(parseInt(o));
    c && t.push(`width="${a}"`), h && t.push(`height="${o}"`);
  }
  return {
    href: e,
    dimensions: t
  };
}
var Og = class {
    constructor(e) {
      this._prefix = e, this._lastId = 0;
    }
    nextId() {
      return this._prefix + ++this._lastId;
    }
  },
  nd = new Og("id#");
function Jo() {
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
var jt = Jo();
function rd(e) {
  jt = e;
}
var od = /[&<>"']/,
  Fg = new RegExp(od.source, "g"),
  ad = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  Bg = new RegExp(ad.source, "g"),
  Hg = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  },
  ld = e => Hg[e];
function tt(e, t) {
  if (t) {
    if (od.test(e)) return e.replace(Fg, ld);
  } else if (ad.test(e)) return e.replace(Bg, ld);
  return e;
}
var Ug = /(^|[^\[])\^/g;
function ae(e, t) {
  let i = typeof e == "string" ? e : e.source;
  t = t || "";
  const s = {
    replace: (n, r) => {
      let o = typeof r == "string" ? r : r.source;
      return o = o.replace(Ug, "$1"), i = i.replace(n, o), s;
    },
    getRegex: () => new RegExp(i, t)
  };
  return s;
}
function cd(e) {
  try {
    e = encodeURI(e).replace(/%25/g, "%");
  } catch {
    return null;
  }
  return e;
}
var Ms = {
  exec: () => null
};
function hd(e, t) {
  const i = e.replace(/\|/g, (r, o, a) => {
      let c = !1,
        h = o;
      for (; --h >= 0 && a[h] === "\\";) c = !c;
      return c ? "|" : " |";
    }),
    s = i.split(/ \|/);
  let n = 0;
  if (s[0].trim() || s.shift(), s.length > 0 && !s[s.length - 1].trim() && s.pop(), t) if (s.length > t) s.splice(t);else for (; s.length < t;) s.push("");
  for (; n < s.length; n++) s[n] = s[n].trim().replace(/\\\|/g, "|");
  return s;
}
function Ps(e, t, i) {
  const s = e.length;
  if (s === 0) return "";
  let n = 0;
  for (; n < s;) {
    const r = e.charAt(s - n - 1);
    if (r === t && !i) n++;else if (r !== t && i) n++;else break;
  }
  return e.slice(0, s - n);
}
function $g(e, t) {
  if (e.indexOf(t[1]) === -1) return -1;
  let i = 0;
  for (let s = 0; s < e.length; s++) if (e[s] === "\\") s++;else if (e[s] === t[0]) i++;else if (e[s] === t[1] && (i--, i < 0)) return s;
  return -1;
}
function dd(e, t, i, s) {
  const n = t.href,
    r = t.title ? tt(t.title) : null,
    o = e[1].replace(/\\([\[\]])/g, "$1");
  if (e[0].charAt(0) !== "!") {
    s.state.inLink = !0;
    const a = {
      type: "link",
      raw: i,
      href: n,
      title: r,
      text: o,
      tokens: s.inlineTokens(o)
    };
    return s.state.inLink = !1, a;
  }
  return {
    type: "image",
    raw: i,
    href: n,
    title: r,
    text: tt(o)
  };
}
function zg(e, t) {
  const i = e.match(/^(\s+)(?:```)/);
  if (i === null) return t;
  const s = i[1];
  return t.split(`
`).map(n => {
    const r = n.match(/^\s+/);
    if (r === null) return n;
    const [o] = r;
    return o.length >= s.length ? n.slice(s.length) : n;
  }).join(`
`);
}