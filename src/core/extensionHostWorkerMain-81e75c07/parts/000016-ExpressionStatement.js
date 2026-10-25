(e => {
  function a(n) {
    return n && typeof n == "object" && typeof n.id == "string";
  }
  e.isThemeColor = a;
})(ThemeColor || (ThemeColor = {}));
var ThemeIcon;
(e => {
  e.iconNameSegment = "[A-Za-z0-9]+", e.iconNameExpression = "[A-Za-z0-9-]+", e.iconModifierExpression = "~[A-Za-z]+", e.iconNameCharacter = "[A-Za-z0-9~-]";
  const a = new RegExp(`^(${e.iconNameExpression})(${e.iconModifierExpression})?$`);
  function n(u) {
    if (!u) return n(Codicon.error);
    const _ = a.exec(u.id);
    if (!_) return n(Codicon.error);
    const [, T, v] = _,
      g = ["codicon", "codicon-" + T];
    return v && g.push("codicon-modifier-" + v.substring(1)), g;
  }
  e.asClassNameArray = n;
  function t(u) {
    if (!u) return t(Codicon.error);
    const _ = a.exec(u.id);
    if (!_) return t(Codicon.error);
    const [, T, v] = _;
    let g = `codicon codicon-${T}`;
    return v && (g += ` codicon-modifier-${v.substring(1)}`), g;
  }
  e.asClassName = t;
  function s(u) {
    if (!u) return s(Codicon.error);
    const _ = a.exec(u.id);
    if (!_) return s(Codicon.error);
    const [, T, v] = _;
    let g = `.codicon.codicon-${T}`;
    return v && (g += `.codicon-modifier-${v.substring(1)}`), g;
  }
  e.asCSSSelector = s;
  function r(u) {
    return u && typeof u == "object" && typeof u.id == "string" && (typeof u.color > "u" || ThemeColor.isThemeColor(u.color));
  }
  e.isThemeIcon = r;
  const o = new RegExp(`^\\$\\((${e.iconNameExpression}(?:${e.iconModifierExpression})?)\\)$`);
  function i(u) {
    const _ = o.exec(u);
    if (!_) return;
    const [, T] = _;
    return {
      id: T
    };
  }
  e.fromString = i;
  function l(u) {
    return {
      id: u
    };
  }
  e.fromId = l;
  function m(u, _) {
    let T = u.id;
    const v = T.lastIndexOf("~");
    return v !== -1 && (T = T.substring(0, v)), _ && (T = `${T}~${_}`), {
      id: T
    };
  }
  e.modify = m;
  function d(u) {
    const _ = u.id.lastIndexOf("~");
    if (_ !== -1) return u.id.substring(_ + 1);
  }
  e.getModifier = d;
  function c(u, _) {
    return u.id === _.id && u.color?.id === _.color?.id;
  }
  e.isEqual = c;
})(ThemeIcon || (ThemeIcon = {}));
var iconsRegex = new RegExp(`\\$\\(${ThemeIcon.iconNameExpression}(?:${ThemeIcon.iconModifierExpression})?\\)`, "g"),
  escapeIconsRegex = new RegExp(`(\\\\)?${iconsRegex.source}`, "g");
function escapeIcons(e) {
  return e.replace(escapeIconsRegex, (a, n) => n ? a : `\\${a}`);
}
var markdownEscapedIconsRegex = new RegExp(`\\\\${iconsRegex.source}`, "g"),
  stripIconsRegex = new RegExp(`(\\s)?(\\\\)?${iconsRegex.source}(\\s)?`, "g"),
  _parseIconsRegex = new RegExp(`\\$\\(${ThemeIcon.iconNameCharacter}+\\)`, "g"),
  MarkdownString = class as {
    static lift(a) {
      const n = new as(a.value, a);
      return n.uris = a.uris, n.baseUri = a.baseUri ? URI.revive(a.baseUri) : void 0, n;
    }
    constructor(a = "", n = !1) {
      if (this.value = a, typeof this.value != "string") throw illegalArgument("value");
      typeof n == "boolean" ? (this.isTrusted = n, this.supportThemeIcons = !1, this.supportHtml = !1) : (this.isTrusted = n.isTrusted ?? void 0, this.supportThemeIcons = n.supportThemeIcons ?? !1, this.supportHtml = n.supportHtml ?? !1);
    }
    appendText(a, n = 0) {
      return this.value += escapeMarkdownSyntaxTokens(this.supportThemeIcons ? escapeIcons(a) : a).replace(/([ \t]+)/g, (t, s) => "&nbsp;".repeat(s.length)).replace(/\>/gm, "\\>").replace(/\n/g, n === 1 ? `\\
` : `

`), this;
    }
    appendMarkdown(a) {
      return this.value += a, this;
    }
    appendCodeblock(a, n) {
      return this.value += `
${appendEscapedMarkdownCodeBlockFence(n, a)}
`, this;
    }
    appendLink(a, n, t) {
      return this.value += "[", this.value += this._escape(n, "]"), this.value += "](", this.value += this._escape(String(a), ")"), t && (this.value += ` "${this._escape(this._escape(t, '"'), ")")}"`), this.value += ")", this;
    }
    _escape(a, n) {
      const t = new RegExp(escapeRegExpCharacters(n), "g");
      return a.replace(t, (s, r) => a.charAt(r - 1) !== "\\" ? `\\${s}` : s);
    }
  };
function isMarkdownString(e) {
  return e instanceof MarkdownString ? !0 : e && typeof e == "object" ? typeof e.value == "string" && (typeof e.isTrusted == "boolean" || typeof e.isTrusted == "object" || e.isTrusted === void 0) && (typeof e.supportThemeIcons == "boolean" || e.supportThemeIcons === void 0) : !1;
}
function escapeMarkdownSyntaxTokens(e) {
  return e.replace(/[\\`*_{}[\]()#+\-!~]/g, "\\$&");
}
function appendEscapedMarkdownCodeBlockFence(e, a) {
  const n = e.match(/^`+/gm)?.reduce((s, r) => s.length > r.length ? s : r).length ?? 0,
    t = n >= 3 ? n + 1 : 3;
  return [`${"`".repeat(t)}${a}`, e, `${"`".repeat(t)}`].join(`
`);
}
function parseHrefAndDimensions(e) {
  const a = [],
    n = e.split("|").map(s => s.trim());
  e = n[0];
  const t = n[1];
  if (t) {
    const s = /height=(\d+)/.exec(t),
      r = /width=(\d+)/.exec(t),
      o = s ? s[1] : "",
      i = r ? r[1] : "",
      l = isFinite(parseInt(i)),
      m = isFinite(parseInt(o));
    l && a.push(`width="${i}"`), m && a.push(`height="${o}"`);
  }
  return {
    href: e,
    dimensions: a
  };
}
function _getDefaults() {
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
var _defaults = _getDefaults();
function changeDefaults(e) {
  _defaults = e;
}
var escapeTest = /[&<>"']/,
  escapeReplace = new RegExp(escapeTest.source, "g"),
  escapeTestNoEncode = /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  escapeReplaceNoEncode = new RegExp(escapeTestNoEncode.source, "g"),
  escapeReplacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  },
  getEscapeReplacement = e => escapeReplacements[e];
function escape$1(e, a) {
  if (a) {
    if (escapeTest.test(e)) return e.replace(escapeReplace, getEscapeReplacement);
  } else if (escapeTestNoEncode.test(e)) return e.replace(escapeReplaceNoEncode, getEscapeReplacement);
  return e;
}
var caret = /(^|[^\[])\^/g;
function edit(e, a) {
  let n = typeof e == "string" ? e : e.source;
  a = a || "";
  const t = {
    replace: (s, r) => {
      let o = typeof r == "string" ? r : r.source;
      return o = o.replace(caret, "$1"), n = n.replace(s, o), t;
    },
    getRegex: () => new RegExp(n, a)
  };
  return t;
}
function cleanUrl(e) {
  try {
    e = encodeURI(e).replace(/%25/g, "%");
  } catch {
    return null;
  }
  return e;
}
var noopTest = {
  exec: () => null
};
function splitCells(e, a) {
  const n = e.replace(/\|/g, (r, o, i) => {
      let l = !1,
        m = o;
      for (; --m >= 0 && i[m] === "\\";) l = !l;
      return l ? "|" : " |";
    }),
    t = n.split(/ \|/);
  let s = 0;
  if (t[0].trim() || t.shift(), t.length > 0 && !t[t.length - 1].trim() && t.pop(), a) if (t.length > a) t.splice(a);else for (; t.length < a;) t.push("");
  for (; s < t.length; s++) t[s] = t[s].trim().replace(/\\\|/g, "|");
  return t;
}
function rtrim2(e, a, n) {
  const t = e.length;
  if (t === 0) return "";
  let s = 0;
  for (; s < t;) {
    const r = e.charAt(t - s - 1);
    if (r === a && !n) s++;else if (r !== a && n) s++;else break;
  }
  return e.slice(0, t - s);
}
function findClosingBracket(e, a) {
  if (e.indexOf(a[1]) === -1) return -1;
  let n = 0;
  for (let t = 0; t < e.length; t++) if (e[t] === "\\") t++;else if (e[t] === a[0]) n++;else if (e[t] === a[1] && (n--, n < 0)) return t;
  return -1;
}
function outputLink(e, a, n, t) {
  const s = a.href,
    r = a.title ? escape$1(a.title) : null,
    o = e[1].replace(/\\([\[\]])/g, "$1");
  if (e[0].charAt(0) !== "!") {
    t.state.inLink = !0;
    const i = {
      type: "link",
      raw: n,
      href: s,
      title: r,
      text: o,
      tokens: t.inlineTokens(o)
    };
    return t.state.inLink = !1, i;
  }
  return {
    type: "image",
    raw: n,
    href: s,
    title: r,
    text: escape$1(o)
  };
}
function indentCodeCompensation(e, a) {
  const n = e.match(/^(\s+)(?:```)/);
  if (n === null) return a;
  const t = n[1];
  return a.split(`
`).map(s => {
    const r = s.match(/^\s+/);
    if (r === null) return s;
    const [o] = r;
    return o.length >= t.length ? s.slice(t.length) : s;
  }).join(`
`);
}