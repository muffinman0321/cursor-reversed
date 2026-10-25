function ne(e, t) {
  return yi.parse(e, t);
}
ne.options = ne.setOptions = function (e) {
  return yi.setOptions(e), ne.defaults = yi.defaults, rd(ne.defaults), ne;
}, ne.getDefaults = Jo, ne.defaults = jt, ne.use = function (...e) {
  return yi.use(...e), ne.defaults = yi.defaults, rd(ne.defaults), ne;
}, ne.walkTokens = function (e, t) {
  return yi.walkTokens(e, t);
}, ne.parseInline = yi.parseInline, ne.Parser = bi, ne.parser = bi.parse, ne.Renderer = es, ne.TextRenderer = oa, ne.Lexer = vi, ne.lexer = vi.lex, ne.Tokenizer = Qn, ne.Hooks = ir, ne.parse = ne;
var ab = ne.options,
  lb = ne.setOptions,
  cb = ne.use,
  hb = ne.walkTokens,
  db = ne.parseInline,
  mm = ne,
  vm = bi.parse,
  Hs = vi.lex;
function sr(e) {
  const t = new es();
  return t.code = ({
    text: i
  }) => Wi(i), t.blockquote = ({
    text: i
  }) => i + `
`, t.html = e ? ({
    text: i
  }) => i : i => "", t.heading = function ({
    tokens: i
  }) {
    return this.parser.parseInline(i) + `
`;
  }, t.hr = () => "", t.list = function ({
    items: i
  }) {
    return i.map(s => this.listitem(s)).join(`
`) + `
`;
  }, t.listitem = ({
    text: i
  }) => i + `
`, t.paragraph = function ({
    tokens: i
  }) {
    return this.parser.parseInline(i) + `
`;
  }, t.table = function ({
    header: i,
    rows: s
  }) {
    return i.map(n => this.tablecell(n)).join(" ") + `
` + s.map(n => n.map(r => this.tablecell(r)).join(" ")).join(`
`) + `
`;
  }, t.tablerow = ({
    text: i
  }) => i, t.tablecell = function ({
    tokens: i
  }) {
    return this.parser.parseInline(i);
  }, t.strong = ({
    text: i
  }) => i, t.em = ({
    text: i
  }) => i, t.codespan = ({
    text: i
  }) => Wi(i), t.br = i => `
`, t.del = ({
    text: i
  }) => i, t.image = i => "", t.text = ({
    text: i
  }) => i, t.link = ({
    text: i
  }) => i, t;
}
function wd(e) {
  return e.code = ({
    text: t
  }) => `
\`\`\`
${Wi(t)}
\`\`\`
`, e;
}
var ub = new rt(() => sr(!1)),
  fb = new rt(() => wd(sr(!1))),
  pb = new rt(() => sr(!0)),
  gb = new rt(() => wd(sr(!0)));
function bm(e) {
  let t = JSON.parse(e);
  return t = Us(t), t;
}
var ym = Object.prototype.hasOwnProperty;
function Us(e, t = 0) {
  if (typeof e != "object" || e === null || t > 200) return e;
  switch (e.$mid) {
    case 1:
      return me.revive(e);
    case 2:
      return new RegExp(e.source, e.flags);
    case 17:
      return new Date(e.source);
  }
  if (Array.isArray(e)) for (let i = 0; i < e.length; ++i) {
    const s = e[i];
    if (s !== null && typeof s == "object") {
      const n = Us(s, t + 1);
      n !== s && (e[i] = n);
    }
  } else {
    if (e instanceof Je || e instanceof Uint8Array) return e;
    for (const i in e) if (ym.call(e, i)) {
      const s = e[i];
      if (s !== null && typeof s == "object") {
        const n = Us(s, t + 1);
        n !== s && (e[i] = n);
      }
    }
  }
  return e;
}
var wm = Object.prototype.hasOwnProperty;
function _m(e, t) {
  return aa(e, t, new Set());
}
function aa(e, t, i) {
  if (mn(e)) return e;
  const s = t(e);
  if (typeof s < "u") return s;
  if (Array.isArray(e)) {
    const n = [];
    for (const r of e) n.push(aa(r, t, i));
    return n;
  }
  if (zl(e)) {
    if (i.has(e)) throw new Error("Cannot clone recursive data-structure");
    i.add(e);
    const n = {};
    for (const r in e) wm.call(e, r) && (n[r] = aa(e[r], t, i));
    return i.delete(e), n;
  }
  return e;
}
function nr(e, t) {
  if (e === t) return !0;
  if (e == null || t === null || t === void 0 || typeof e != typeof t || typeof e != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
  let i, s;
  if (Array.isArray(e)) {
    if (e.length !== t.length) return !1;
    for (i = 0; i < e.length; i++) if (!nr(e[i], t[i])) return !1;
  } else {
    const n = [];
    for (s in e) n.push(s);
    n.sort();
    const r = [];
    for (s in t) r.push(s);
    if (r.sort(), !nr(n, r)) return !1;
    for (i = 0; i < n.length; i++) if (!nr(e[n[i]], t[n[i]])) return !1;
  }
  return !0;
}
function Sm(e, t = {}) {
  const i = la(t);
  return i.textContent = e, i;
}
function Cm(e, t = {}) {
  const i = la(t);
  return _d(i, Em(e, !!t.renderCodeSegments), t.actionHandler, t.renderCodeSegments), i;
}
function la(e) {
  const t = e.inline ? "span" : "div",
    i = document.createElement(t);
  return e.className && (i.className = e.className), i;
}
var Dm = class {
  constructor(e) {
    this.source = e, this.index = 0;
  }
  eos() {
    return this.index >= this.source.length;
  }
  next() {
    const e = this.peek();
    return this.advance(), e;
  }
  peek() {
    return this.source[this.index];
  }
  advance() {
    this.index++;
  }
};
function _d(e, t, i, s) {
  let n;
  if (t.type === 2) n = document.createTextNode(t.content || "");else if (t.type === 3) n = document.createElement("b");else if (t.type === 4) n = document.createElement("i");else if (t.type === 7 && s) n = document.createElement("code");else if (t.type === 5 && i) {
    const r = document.createElement("a");
    i.disposables.add(Vn(r, "click", o => {
      i.callback(String(t.index), o);
    })), n = r;
  } else t.type === 8 ? n = document.createElement("br") : t.type === 1 && (n = e);
  n && e !== n && e.appendChild(n), n && Array.isArray(t.children) && t.children.forEach(r => {
    _d(n, r, i, s);
  });
}
function Em(e, t) {
  const i = {
    type: 1,
    children: []
  };
  let s = 0,
    n = i;
  const r = [],
    o = new Dm(e);
  for (; !o.eos();) {
    let a = o.next();
    const c = a === "\\" && ca(o.peek(), t) !== 0;
    if (c && (a = o.next()), !c && km(a, t) && a === o.peek()) {
      o.advance(), n.type === 2 && (n = r.pop());
      const h = ca(a, t);
      if (n.type === h || n.type === 5 && h === 6) n = r.pop();else {
        const d = {
          type: h,
          children: []
        };
        h === 5 && (d.index = s, s++), n.children.push(d), r.push(n), n = d;
      }
    } else if (a === `
`) n.type === 2 && (n = r.pop()), n.children.push({
      type: 8
    });else if (n.type !== 2) {
      const h = {
        type: 2,
        content: a
      };
      n.children.push(h), r.push(n), n = h;
    } else n.content += a;
  }
  return n.type === 2 && (n = r.pop()), r.length, i;
}
function km(e, t) {
  return ca(e, t) !== 0;
}
function ca(e, t) {
  switch (e) {
    case "*":
      return 3;
    case "_":
      return 4;
    case "[":
      return 5;
    case "]":
      return 6;
    case "`":
      return t ? 7 : 0;
    default:
      return 0;
  }
}
var Tm = new RegExp(`(\\\\)?\\$\\((${we.iconNameExpression}(?:${we.iconModifierExpression})?)(?:#([\\w-]+))?\\)`, "g");
function Am(e) {
  const t = new Array();
  let i,
    s = 0,
    n = 0;
  for (; (i = Tm.exec(e)) !== null;) {
    n = i.index || 0, s < n && t.push(e.substring(s, n)), s = (i.index || 0) + i[0].length;
    const [, r, o, a] = i;
    t.push(r ? `$(${o}${a ? `#${a}` : ""})` : xm({
      id: o
    }, a));
  }
  return s < e.length && t.push(e.substring(s)), t;
}
function xm(e, t) {
  const i = ie("span");
  return i.classList.add(...we.asClassNameArray(e)), t && i.classList.add(t), i;
}
var ha = Object.freeze({
  image: ({
    href: e,
    title: t,
    text: i
  }) => {
    let s = [],
      n = [];
    return e && ({
      href: e,
      dimensions: s
    } = Pg(e), n.push(`src="${Zn(e)}"`)), i && n.push(`alt="${Zn(i)}"`), t && n.push(`title="${Zn(t)}"`), s.length && (n = n.concat(s)), "<img " + n.join(" ") + ">";
  },
  paragraph({
    tokens: e
  }) {
    return `<p>${this.parser.parseInline(e)}</p>`;
  },
  link({
    href: e,
    title: t,
    tokens: i
  }) {
    let s = this.parser.parseInline(i);
    return typeof e != "string" ? "" : (e === s && (s = Qo(s)), t = typeof t == "string" ? Zn(Qo(t)) : "", e = Qo(e), e = e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"), `<a href="${e}" title="${t || e}" draggable="false">${s}</a>`);
  }
});
function Nm(e, t = {}, i = {}) {
  const s = new q();
  let n = !1;
  const r = la(t),
    {
      renderer: o,
      codeBlocks: a,
      syncCodeBlocks: c
    } = Mm(t, e),
    h = Pm(e);
  let d;
  if (t.fillInIncompleteTokens) {
    const m = {
        ...jt,
        ...i,
        renderer: o
      },
      _ = Hs(h, m),
      v = Vm(_);
    d = vm(v, m);
  } else d = mm(h, {
    ...i,
    renderer: o,
    async: !1
  });
  e.supportThemeIcons && (d = Am(d).map(_ => typeof _ == "string" ? _ : _.outerHTML).join(""));
  const u = new DOMParser(),
    f = {
      isTrusted: e.isTrusted,
      baseUri: e.baseUri,
      ...t.sanitizerOptions,
      remoteImageIsAllowed: t.remoteImageIsAllowed
    },
    p = u.parseFromString(kd(f, d), "text/html");
  if (Rm(e, t, p.body), r.innerHTML = kd(f, p.body.innerHTML), Im(r, t.generatedElementClassName), a.length > 0) Promise.all(a).then(m => {
    if (n) return;
    const _ = new Map(m),
      v = r.querySelectorAll("div[data-code]");
    for (const y of v) {
      const C = _.get(y.dataset.code ?? "");
      C && zh(y, C);
    }
    t.asyncRenderCallback?.();
  });else if (c.length > 0) {
    const m = new Map(c),
      _ = r.querySelectorAll("div[data-code]");
    for (const v of _) {
      const y = m.get(v.dataset.code ?? "");
      y && zh(v, y);
    }
  }
  if (t.asyncRenderCallback) for (const m of r.getElementsByTagName("img")) {
    const _ = s.add(O(m, "load", () => {
      _.dispose(), t.asyncRenderCallback();
    }));
  }
  if (t.actionHandler) {
    const m = t.actionHandler.disposables.add(new ce(r, "click")),
      _ = t.actionHandler.disposables.add(new ce(r, "auxclick"));
    t.actionHandler.disposables.add(x.any(m.event, _.event)(v => {
      const y = new ri(oe(r), v);
      !y.leftButton && !y.middleButton || Cd(e, t, y);
    })), t.actionHandler.disposables.add(O(r, "keydown", v => {
      const y = new Oe(v);
      !y.equals(10) && !y.equals(3) || Cd(e, t, y);
    }));
  }
  return {
    element: r,
    dispose: () => {
      n = !0, s.dispose();
    }
  };
}
function Im(e, t) {
  if (t) for (const i of e.querySelectorAll("*")) {
    const s = t(i);
    if (s) for (const n of s.split(/\s+/)) n && i.classList.add(n);
  }
}
function da(e) {
  return e.scheme !== J.file || e.authority || Yf(e.fsPath) ? !1 : !e.path.startsWith("//");
}
function Lm(e) {
  if (e.scheme !== J.vscodeFileResource || e.authority !== xc || e.path.startsWith("//")) return !1;
  try {
    return da(oo.uriToFileUri(e));
  } catch {
    return !1;
  }
}
function rr(e, t, i) {
  let s;
  try {
    const n = e.baseUri ? me.from(e.baseUri) : void 0;
    if (!/^\w[\w\d+.-]*:/.test(t) && n?.scheme === J.file && !da(n)) return !1;
    const o = n ? $s(n, t) : t;
    s = me.parse(o);
  } catch {
    return !1;
  }
  return da(s) || Lm(s) || s.scheme === J.data || i(s);
}
function Sd(e) {
  const t = e.parentNode;
  if (!t) {
    e.removeAttribute("src"), e.removeAttribute("poster");
    return;
  }
  const i = e.ownerDocument.createElement("div");
  i.appendChild(e.ownerDocument.createTextNode(e.outerHTML ?? "")), t.replaceChild(i, e);
}
function Rm(e, t, i) {
  for (const s of i.querySelectorAll("img, audio, video, source")) {
    const n = s.getAttribute("src");
    if (n) {
      let o = n;
      try {
        e.baseUri && (o = $s(me.from(e.baseUri), o));
      } catch {}
      s.setAttribute("src", Dd(e, o, !0)), t.remoteImageIsAllowed && !rr({
        isTrusted: e.isTrusted,
        baseUri: e.baseUri
      }, o, t.remoteImageIsAllowed) && Sd(s);
    }
    const r = s.getAttribute("poster");
    if (r && t.remoteImageIsAllowed) {
      let o = r;
      try {
        e.baseUri && (o = $s(me.from(e.baseUri), o));
      } catch {}
      rr({
        isTrusted: e.isTrusted,
        baseUri: e.baseUri
      }, o, t.remoteImageIsAllowed) || s.removeAttribute("poster");
    }
  }
  for (const s of i.querySelectorAll("a")) {
    const n = s.getAttribute("href");
    if (s.setAttribute("href", ""), !n || /^data:|javascript:/i.test(n) || /^command:/i.test(n) && !e.isTrusted || /^command:(\/\/\/)?_workbench\.downloadResource/i.test(n)) s.replaceWith(...s.childNodes);else {
      let r = Dd(e, n, !1);
      e.baseUri && (r = $s(me.from(e.baseUri), n)), s.dataset.href = r;
    }
  }
}
function Mm(e, t) {
  const i = new es();
  i.image = ha.image, i.link = ha.link, i.paragraph = ha.paragraph;
  const s = [],
    n = [];
  return e.codeBlockRendererSync ? i.code = ({
    text: r,
    lang: o,
    raw: a
  }) => {
    const c = nd.nextId(),
      h = e.codeBlockRendererSync(Ed(o), r, a);
    return n.push([c, h]), `<div class="code" data-code="${c}">${Wi(r)}</div>`;
  } : e.codeBlockRenderer && (i.code = ({
    text: r,
    lang: o
  }) => {
    const a = nd.nextId(),
      c = e.codeBlockRenderer(Ed(o), r);
    return s.push(c.then(h => [a, h])), `<div class="code" data-code="${a}">${Wi(r)}</div>`;
  }), t.supportHtml || (i.html = ({
    text: r
  }) => e.sanitizerOptions?.replaceWithPlaintext ? Wi(r) : (t.isTrusted ? r.match(/^(<span[^>]+>)|(<\/\s*span>)$/) : void 0) ? r : ""), {
    renderer: i,
    codeBlocks: s,
    syncCodeBlocks: n
  };
}
function Pm(e) {
  let t = e.value;
  return t.length > 1e5 && (t = `${t.substr(0, 1e5)}\u2026`), e.supportThemeIcons && (t = Mg(t)), t;
}
function Cd(e, t, i) {
  const s = i.target.closest("a[data-href]");
  if (Mt(s)) try {
    let n = s.dataset.href;
    n && (e.baseUri && (n = $s(me.from(e.baseUri), n)), t.actionHandler.callback(n, i));
  } catch (n) {
    vt(n);
  } finally {
    i.preventDefault();
  }
}
function Om(e, t) {
  let i;
  try {
    i = bm(decodeURIComponent(t));
  } catch {}
  return i ? (i = _m(i, s => {
    if (e.uris && e.uris[s]) return me.revive(e.uris[s]);
  }), encodeURIComponent(JSON.stringify(i))) : t;
}
function Dd(e, t, i) {
  const s = e.uris && e.uris[t];
  let n = me.revive(s);
  return i ? t.startsWith(J.data + ":") ? t : (n || (n = me.parse(t)), oo.uriToBrowserUri(n).toString(!0)) : !n || me.parse(t).toString() === n.toString() ? t : (n.query && (n = n.with({
    query: Om(e, n.query)
  })), n.toString());
}
function Ed(e) {
  if (!e) return "";
  const t = e.split(/[\s+|:|,|\{|\?]/, 1);
  return t.length ? t[0] : e;
}
function $s(e, t) {
  return /^\w[\w\d+.-]*:/.test(t) ? t : e.path.endsWith("/") ? Lc(e, t).toString() : Lc(Sp(e), t).toString();
}
var Fm = ["area", "base", "br", "col", "command", "embed", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"];
function kd(e, t) {
  const {
      config: i,
      allowedSchemes: s
    } = Hm(e),
    n = new q();
  n.add(Ad("uponSanitizeAttribute", (o, a) => {
    if (a.attrName === "style" || a.attrName === "class") {
      if (o.tagName === "SPAN") {
        if (a.attrName === "style") {
          a.keepAttr = /^(color\:(#[0-9a-fA-F]+|var\(--vscode(-[a-zA-Z0-9]+)+\));)?(background-color\:(#[0-9a-fA-F]+|var\(--vscode(-[a-zA-Z0-9]+)+\));)?(border-radius:[0-9]+px;)?$/.test(a.attrValue);
          return;
        } else if (a.attrName === "class") {
          a.keepAttr = /^codicon codicon-[a-z\-]+( codicon-modifier-[a-z\-]+)?$/.test(a.attrValue);
          return;
        }
      }
      a.keepAttr = !1;
      return;
    } else if (o.tagName === "INPUT" && o.attributes.getNamedItem("type")?.value === "checkbox") {
      if (a.attrName === "type" && a.attrValue === "checkbox" || a.attrName === "disabled" || a.attrName === "checked") {
        a.keepAttr = !0;
        return;
      }
      a.keepAttr = !1;
    }
  })), n.add(Ad("uponSanitizeElement", (o, a) => {
    if (a.tagName === "input" && (o.attributes.getNamedItem("type")?.value === "checkbox" ? o.setAttribute("disabled", "") : e.replaceWithPlaintext || o.remove()), e.replaceWithPlaintext && !a.allowedTags[a.tagName] && a.tagName !== "body" && o.parentElement) {
      let c, h;
      if (a.tagName === "#comment") c = `<!--${o.textContent}-->`;else {
        const p = Fm.includes(a.tagName),
          m = o.attributes.length ? " " + Array.from(o.attributes).map(_ => `${_.name}="${_.value}"`).join(" ") : "";
        c = `<${a.tagName}${m}>`, p || (h = `</${a.tagName}>`);
      }
      const d = document.createDocumentFragment(),
        u = o.parentElement.ownerDocument.createTextNode(c);
      d.appendChild(u);
      const f = h ? o.parentElement.ownerDocument.createTextNode(h) : void 0;
      for (; o.firstChild;) d.appendChild(o.firstChild);
      f && d.appendChild(f), o.nodeType === Node.COMMENT_NODE ? o.parentElement.insertBefore(d, o) : o.parentElement.replaceChild(d, o);
    }
  })), n.add(ag(s));
  const r = e.remoteImageIsAllowed;
  if (r) {
    const o = {
        isTrusted: e.isTrusted,
        baseUri: e.baseUri
      },
      a = c => {
        const h = c.hasAttribute("src") ? c.getAttribute("src") : void 0;
        if (h && !rr(o, h, r)) {
          Sd(c);
          return;
        }
        const d = c.hasAttribute("poster") ? c.getAttribute("poster") : void 0;
        d && !rr(o, d, r) && c.removeAttribute("poster");
      };
    hi.addHook("afterSanitizeAttributes", a), n.add(re(() => {
      hi.removeHook("afterSanitizeAttributes");
    }));
  }
  try {
    return hi.sanitize(t, {
      ...i,
      RETURN_TRUSTED_TYPE: !0
    });
  } finally {
    n.dispose();
  }
}
var Bm = ["align", "autoplay", "alt", "checked", "class", "colspan", "controls", "data-code", "data-href", "disabled", "draggable", "height", "href", "loop", "muted", "playsinline", "poster", "rowspan", "src", "style", "target", "title", "type", "width", "start"];
function Hm(e) {
  const t = [J.http, J.https, J.mailto, J.data, J.file, J.vscodeFileResource, J.vscodeRemote, J.vscodeRemoteResource];
  return e.isTrusted && t.push(J.command), {
    config: {
      ALLOWED_TAGS: e.allowedTags ?? [...lg],
      ALLOWED_ATTR: Bm,
      ALLOW_UNKNOWN_PROTOCOLS: !0
    },
    allowedSchemes: t
  };
}
function or(e) {
  let t = "";
  return e.forEach(i => {
    t += i.raw;
  }), t;
}
function Td(e) {
  if (e.tokens) for (let t = e.tokens.length - 1; t >= 0; t--) {
    const i = e.tokens[t];
    if (i.type === "text") {
      const s = i.raw.split(`
`),
        n = s[s.length - 1];
      if (n.includes("`")) return qm(e);
      if (n.includes("**")) return Qm(e);
      if (n.match(/\*\w/)) return Km(e);
      if (n.match(/(^|\s)__\w/)) return Jm(e);
      if (n.match(/(^|\s)_\w/)) return Ym(e);
      if (Um(n) || $m(n) && e.tokens.slice(0, t).some(r => r.type === "text" && r.raw.match(/\[[^\]]*$/))) {
        const r = e.tokens.slice(t + 1);
        return r[0]?.type === "link" && r[1]?.type === "text" && r[1].raw.match(/^ *"[^"]*$/) || n.match(/^[^"]* +"[^"]*$/) ? Xm(e) : jm(e);
      } else if (n.match(/(^|\s)\[\w*/)) return Zm(e);
    }
  }
}
function Um(e) {
  return !!e.match(/(^|\s)\[.*\]\(\w*/);
}
function $m(e) {
  return !!e.match(/^[^\[]*\]\([^\)]*$/);
}
function zm(e) {
  const t = e.items[e.items.length - 1],
    i = t.tokens ? t.tokens[t.tokens.length - 1] : void 0,
    s = h => {
      const u = h.items.at(-1)?.tokens.at(-1);
      return u?.type === "heading" || u?.type === "list" && s(u);
    };
  let n;
  if (i?.type === "text" && !("inRawBlock" in t)) n = Td(i);else if (s(e)) {
    const h = Hs(e.raw.trim() + " &nbsp;")[0];
    return h.type !== "list" ? void 0 : h;
  }
  if (!n || n.type !== "paragraph") return;
  const r = or(e.items.slice(0, -1)),
    o = t.raw.match(/^(\s*(-|\d+\.|\*) +)/)?.[0];
  if (!o) return;
  const a = o + or(t.tokens.slice(0, -1)) + n.raw,
    c = Hs(r + a)[0];
  if (c.type === "list") return c;
}
var Wm = 3;
function Vm(e) {
  for (let t = 0; t < Wm; t++) {
    const i = Gm(e);
    if (i) e = i;else break;
  }
  return e;
}
function Gm(e) {
  let t, i;
  for (t = 0; t < e.length; t++) {
    const s = e[t];
    if (s.type === "paragraph" && s.raw.match(/(\n|^)\|/)) {
      i = e2(e.slice(t));
      break;
    }
    if (t === e.length - 1 && s.type === "list") {
      const n = zm(s);
      if (n) {
        i = [n];
        break;
      }
    }
    if (t === e.length - 1 && s.type === "paragraph") {
      const n = Td(s);
      if (n) {
        i = [n];
        break;
      }
    }
  }
  if (i) {
    const s = [...e.slice(0, t), ...i];
    return s.links = e.links, s;
  }
  return null;
}
function qm(e) {
  return Xt(e, "`");
}
function Km(e) {
  return Xt(e, "*");
}
function Ym(e) {
  return Xt(e, "_");
}
function jm(e) {
  return Xt(e, ")");
}
function Xm(e) {
  return Xt(e, '")');
}
function Zm(e) {
  return Xt(e, "](https://microsoft.com)");
}
function Qm(e) {
  return Xt(e, "**");
}
function Jm(e) {
  return Xt(e, "__");
}
function Xt(e, t) {
  const i = or(Array.isArray(e) ? e : [e]);
  return Hs(i + t)[0];
}
function e2(e) {
  const t = or(e),
    i = t.split(`
`);
  let s,
    n = !1;
  for (let r = 0; r < i.length; r++) {
    const o = i[r].trim();
    if (typeof s > "u" && o.match(/^\s*\|/)) {
      const a = o.match(/(\|[^\|]+)(?=\||$)/g);
      a && (s = a.length);
    } else if (typeof s == "number") if (o.match(/^\s*\|/)) {
      if (r !== i.length - 1) return;
      n = !0;
    } else return;
  }
  if (typeof s == "number" && s > 0) {
    const r = n ? i.slice(0, -1).join(`
`) : t,
      o = !!r.match(/\|\s*$/),
      a = r + (o ? "" : "|") + `
|${" --- |".repeat(s)}`;
    return Hs(a);
  }
}
function Ad(e, t) {
  return hi.addHook(e, t), re(() => hi.removeHook(e));
}
var t2 = {
  showInstantHover: () => {},
  showDelayedHover: () => {},
  setupDelayedHover: () => ee.None,
  setupDelayedHoverAtMouse: () => ee.None,
  hideHover: () => {},
  showAndFocusLastHover: () => {},
  setupManagedHover: () => null,
  showManagedHover: () => {}
};
function ar() {
  return t2;
}
var xd = 2e4,
  Nd,
  ua,
  Id,
  fa,
  Ld;
function zs(e) {
  Nd && (ua.textContent !== e ? (pi(Id), lr(ua, e)) : (pi(ua), lr(Id, e)));
}
function Rd(e) {
  Nd && (fa.textContent !== e ? (pi(Ld), lr(fa, e)) : (pi(fa), lr(Ld, e)));
}
function lr(e, t) {
  pi(e), t.length > xd && (t = t.substr(0, xd)), e.textContent = t, e.style.visibility = "hidden", e.style.visibility = "visible";
}
var i2 = class {
  constructor(e) {
    this.spliceables = e;
  }
  splice(e, t, i) {
    this.spliceables.forEach(s => s.splice(e, t, i));
  }
};
function Zt(e, t) {
  const i = Math.pow(10, t);
  return Math.round(e * i) / i;
}
var b = class {
    constructor(e, t, i, s = 1) {
      this._rgbaBrand = void 0, this.r = Math.min(255, Math.max(0, e)) | 0, this.g = Math.min(255, Math.max(0, t)) | 0, this.b = Math.min(255, Math.max(0, i)) | 0, this.a = Zt(Math.max(Math.min(1, s), 0), 3);
    }
    static equals(e, t) {
      return e.r === t.r && e.g === t.g && e.b === t.b && e.a === t.a;
    }
  },
  ts = class on {
    constructor(t, i, s, n) {
      this._hslaBrand = void 0, this.h = Math.max(Math.min(360, t), 0) | 0, this.s = Zt(Math.max(Math.min(1, i), 0), 3), this.l = Zt(Math.max(Math.min(1, s), 0), 3), this.a = Zt(Math.max(Math.min(1, n), 0), 3);
    }
    static equals(t, i) {
      return t.h === i.h && t.s === i.s && t.l === i.l && t.a === i.a;
    }
    static fromRGBA(t) {
      const i = t.r / 255,
        s = t.g / 255,
        n = t.b / 255,
        r = t.a,
        o = Math.max(i, s, n),
        a = Math.min(i, s, n);
      let c = 0,
        h = 0;
      const d = (a + o) / 2,
        u = o - a;
      if (u > 0) {
        switch (h = Math.min(d <= .5 ? u / (2 * d) : u / (2 - 2 * d), 1), o) {
          case i:
            c = (s - n) / u + (s < n ? 6 : 0);
            break;
          case s:
            c = (n - i) / u + 2;
            break;
          case n:
            c = (i - s) / u + 4;
            break;
        }
        c *= 60, c = Math.round(c);
      }
      return new on(c, h, d, r);
    }
    static _hue2rgb(t, i, s) {
      return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? t + (i - t) * 6 * s : s < 1 / 2 ? i : s < 2 / 3 ? t + (i - t) * (2 / 3 - s) * 6 : t;
    }
    static toRGBA(t) {
      const i = t.h / 360,
        {
          s,
          l: n,
          a: r
        } = t;
      let o, a, c;
      if (s === 0) o = a = c = n;else {
        const h = n < .5 ? n * (1 + s) : n + s - n * s,
          d = 2 * n - h;
        o = on._hue2rgb(d, h, i + 1 / 3), a = on._hue2rgb(d, h, i), c = on._hue2rgb(d, h, i - 1 / 3);
      }
      return new b(Math.round(o * 255), Math.round(a * 255), Math.round(c * 255), r);
    }
  },
  cr = class Fu {
    constructor(t, i, s, n) {
      this._hsvaBrand = void 0, this.h = Math.max(Math.min(360, t), 0) | 0, this.s = Zt(Math.max(Math.min(1, i), 0), 3), this.v = Zt(Math.max(Math.min(1, s), 0), 3), this.a = Zt(Math.max(Math.min(1, n), 0), 3);
    }
    static equals(t, i) {
      return t.h === i.h && t.s === i.s && t.v === i.v && t.a === i.a;
    }
    static fromRGBA(t) {
      const i = t.r / 255,
        s = t.g / 255,
        n = t.b / 255,
        r = Math.max(i, s, n),
        o = Math.min(i, s, n),
        a = r - o,
        c = r === 0 ? 0 : a / r;
      let h;
      return a === 0 ? h = 0 : r === i ? h = ((s - n) / a % 6 + 6) % 6 : r === s ? h = (n - i) / a + 2 : h = (i - s) / a + 4, new Fu(Math.round(h * 60), c, r, t.a);
    }
    static toRGBA(t) {
      const {
          h: i,
          s,
          v: n,
          a: r
        } = t,
        o = n * s,
        a = o * (1 - Math.abs(i / 60 % 2 - 1)),
        c = n - o;
      let [h, d, u] = [0, 0, 0];
      return i < 60 ? (h = o, d = a) : i < 120 ? (h = a, d = o) : i < 180 ? (d = o, u = a) : i < 240 ? (d = a, u = o) : i < 300 ? (h = a, u = o) : i <= 360 && (h = o, u = a), h = Math.round((h + c) * 255), d = Math.round((d + c) * 255), u = Math.round((u + c) * 255), new b(h, d, u, r);
    }
  },
  xe = class Ce {
    static fromHex(t) {
      return Ce.Format.CSS.parseHex(t) || Ce.red;
    }
    static equals(t, i) {
      return !t && !i ? !0 : !t || !i ? !1 : t.equals(i);
    }
    get hsla() {
      return this._hsla ? this._hsla : ts.fromRGBA(this.rgba);
    }
    get hsva() {
      return this._hsva ? this._hsva : cr.fromRGBA(this.rgba);
    }
    constructor(t) {
      if (t) {
        if (t instanceof b) this.rgba = t;else if (t instanceof ts) this._hsla = t, this.rgba = ts.toRGBA(t);else if (t instanceof cr) this._hsva = t, this.rgba = cr.toRGBA(t);else throw new Error("Invalid color ctor argument");
      } else throw new Error("Color needs a value");
    }
    equals(t) {
      return !!t && b.equals(this.rgba, t.rgba) && ts.equals(this.hsla, t.hsla) && cr.equals(this.hsva, t.hsva);
    }
    getRelativeLuminance() {
      const t = Ce._relativeLuminanceForComponent(this.rgba.r),
        i = Ce._relativeLuminanceForComponent(this.rgba.g),
        s = Ce._relativeLuminanceForComponent(this.rgba.b),
        n = .2126 * t + .7152 * i + .0722 * s;
      return Zt(n, 4);
    }
    reduceRelativeLuminace(t, i) {
      let {
          r: s,
          g: n,
          b: r
        } = t.rgba,
        o = this.getContrastRatio(t);
      for (; o < i && (s > 0 || n > 0 || r > 0);) s -= Math.max(0, Math.ceil(s * .1)), n -= Math.max(0, Math.ceil(n * .1)), r -= Math.max(0, Math.ceil(r * .1)), o = this.getContrastRatio(new Ce(new b(s, n, r)));
      return new Ce(new b(s, n, r));
    }
    increaseRelativeLuminace(t, i) {
      let {
          r: s,
          g: n,
          b: r
        } = t.rgba,
        o = this.getContrastRatio(t);
      for (; o < i && (s < 255 || n < 255 || r < 255);) s = Math.min(255, s + Math.ceil((255 - s) * .1)), n = Math.min(255, n + Math.ceil((255 - n) * .1)), r = Math.min(255, r + Math.ceil((255 - r) * .1)), o = this.getContrastRatio(new Ce(new b(s, n, r)));
      return new Ce(new b(s, n, r));
    }
    static _relativeLuminanceForComponent(t) {
      const i = t / 255;
      return i <= .03928 ? i / 12.92 : Math.pow((i + .055) / 1.055, 2.4);
    }
    getContrastRatio(t) {
      const i = this.getRelativeLuminance(),
        s = t.getRelativeLuminance();
      return i > s ? (i + .05) / (s + .05) : (s + .05) / (i + .05);
    }
    isDarker() {
      return (this.rgba.r * 299 + this.rgba.g * 587 + this.rgba.b * 114) / 1e3 < 128;
    }
    isLighter() {
      return (this.rgba.r * 299 + this.rgba.g * 587 + this.rgba.b * 114) / 1e3 >= 128;
    }
    isLighterThan(t) {
      const i = this.getRelativeLuminance(),
        s = t.getRelativeLuminance();
      return i > s;
    }
    isDarkerThan(t) {
      const i = this.getRelativeLuminance(),
        s = t.getRelativeLuminance();
      return i < s;
    }
    ensureConstrast(t, i) {
      const s = this.getRelativeLuminance(),
        n = t.getRelativeLuminance();
      if (this.getContrastRatio(t) < i) {
        if (n < s) {
          const c = this.reduceRelativeLuminace(t, i),
            h = this.getContrastRatio(c);
          if (h < i) {
            const d = this.increaseRelativeLuminace(t, i),
              u = this.getContrastRatio(d);
            return h > u ? c : d;
          }
          return c;
        }
        const o = this.increaseRelativeLuminace(t, i),
          a = this.getContrastRatio(o);
        if (a < i) {
          const c = this.reduceRelativeLuminace(t, i),
            h = this.getContrastRatio(c);
          return a > h ? o : c;
        }
        return o;
      }
      return t;
    }
    lighten(t) {
      return new Ce(new ts(this.hsla.h, this.hsla.s, this.hsla.l + this.hsla.l * t, this.hsla.a));
    }
    darken(t) {
      return new Ce(new ts(this.hsla.h, this.hsla.s, this.hsla.l - this.hsla.l * t, this.hsla.a));
    }
    transparent(t) {
      const {
        r: i,
        g: s,
        b: n,
        a: r
      } = this.rgba;
      return new Ce(new b(i, s, n, r * t));
    }
    isTransparent() {
      return this.rgba.a === 0;
    }
    isOpaque() {
      return this.rgba.a === 1;
    }
    opposite() {
      return new Ce(new b(255 - this.rgba.r, 255 - this.rgba.g, 255 - this.rgba.b, this.rgba.a));
    }
    blend(t) {
      const i = t.rgba,
        s = this.rgba.a,
        n = i.a,
        r = s + n * (1 - s);
      if (r < 1e-6) return Ce.transparent;
      const o = this.rgba.r * s / r + i.r * n * (1 - s) / r,
        a = this.rgba.g * s / r + i.g * n * (1 - s) / r,
        c = this.rgba.b * s / r + i.b * n * (1 - s) / r;
      return new Ce(new b(o, a, c, r));
    }
    makeOpaque(t) {
      if (this.isOpaque() || t.rgba.a !== 1) return this;
      const {
        r: i,
        g: s,
        b: n,
        a: r
      } = this.rgba;
      return new Ce(new b(t.rgba.r - r * (t.rgba.r - i), t.rgba.g - r * (t.rgba.g - s), t.rgba.b - r * (t.rgba.b - n), 1));
    }
    flatten(...t) {
      const i = t.reduceRight((s, n) => Ce._flatten(n, s));
      return Ce._flatten(this, i);
    }
    static _flatten(t, i) {
      const s = 1 - t.rgba.a;
      return new Ce(new b(s * i.rgba.r + t.rgba.a * t.rgba.r, s * i.rgba.g + t.rgba.a * t.rgba.g, s * i.rgba.b + t.rgba.a * t.rgba.b));
    }
    toString() {
      return this._toString || (this._toString = Ce.Format.CSS.format(this)), this._toString;
    }
    toNumber32Bit() {
      return this._toNumber32Bit || (this._toNumber32Bit = (this.rgba.r << 24 | this.rgba.g << 16 | this.rgba.b << 8 | this.rgba.a * 255 << 0) >>> 0), this._toNumber32Bit;
    }
    static getLighterColor(t, i, s) {
      if (t.isLighterThan(i)) return t;
      s = s || .5;
      const n = t.getRelativeLuminance(),
        r = i.getRelativeLuminance();
      return s = s * (r - n) / r, t.lighten(s);
    }
    static getDarkerColor(t, i, s) {
      if (t.isDarkerThan(i)) return t;
      s = s || .5;
      const n = t.getRelativeLuminance(),
        r = i.getRelativeLuminance();
      return s = s * (n - r) / n, t.darken(s);
    }
  };
xe.white = new xe(new b(255, 255, 255, 1)), xe.black = new xe(new b(0, 0, 0, 1)), xe.red = new xe(new b(255, 0, 0, 1)), xe.blue = new xe(new b(0, 0, 255, 1)), xe.green = new xe(new b(0, 255, 0, 1)), xe.cyan = new xe(new b(0, 255, 255, 1)), xe.lightgrey = new xe(new b(211, 211, 211, 1)), xe.transparent = new xe(new b(0, 0, 0, 0));
var Ws = xe;