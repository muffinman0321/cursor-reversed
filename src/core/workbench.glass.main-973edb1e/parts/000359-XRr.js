function XRr(t) {
  const e = new f8t();
  return e.code = ({
    text: n
  }) => oW(n), e.blockquote = ({
    text: n
  }) => n + `
`, e.html = t ? ({
    text: n
  }) => n : n => "", e.heading = function ({
    tokens: n
  }) {
    return this.parser.parseInline(n) + `
`;
  }, e.hr = () => "", e.list = function ({
    items: n
  }) {
    return n.map(i => this.listitem(i)).join(`
`) + `
`;
  }, e.listitem = ({
    text: n
  }) => n + `
`, e.paragraph = function ({
    tokens: n
  }) {
    return this.parser.parseInline(n) + `
`;
  }, e.table = function ({
    header: n,
    rows: i
  }) {
    return n.map(r => this.tablecell(r)).join(" ") + `
` + i.map(r => r.map(s => this.tablecell(s)).join(" ")).join(`
`) + `
`;
  }, e.tablerow = ({
    text: n
  }) => n, e.tablecell = function ({
    tokens: n
  }) {
    return this.parser.parseInline(n);
  }, e.strong = ({
    text: n
  }) => n, e.em = ({
    text: n
  }) => n, e.codespan = ({
    text: n
  }) => oW(n), e.br = n => `
`, e.del = ({
    text: n
  }) => n, e.image = n => "", e.text = ({
    text: n
  }) => n, e.link = ({
    text: n
  }) => n, e;
}
function ech(t) {
  return t.code = ({
    text: e
  }) => `
\`\`\`
${oW(e)}
\`\`\`
`, t;
}
function Df1(t, e) {
  return e ? t ? ach.value : och.value : t ? sch.value : rch.value;
}
function tch(t, e, n) {
  let i = t.value ?? "";
  return i.length > 1e5 && (i = `${i.substr(0, 1e5)}\u2026`), bJo(i, {
    async: !1,
    renderer: Df1(e, n)
  }).toString().replace(/&(#\d+|[a-zA-Z]+);/g, s => ich.get(s) ?? s).trim();
}
function dci(t, e) {
  return tch(t, e ?? !1, !1);
}
function nch(t, e) {
  return tch(t, e ?? !1, !0);
}
var ich,
  rch,
  sch,
  och,
  ach,
  hci = L({
    "markdownPlaintext.js"() {
      "use strict";

      E(), cP(), yJo(), Da(), ich = new Map([["&quot;", '"'], ["&nbsp;", " "], ["&amp;", "&"], ["&#39;", "'"], ["&lt;", "<"], ["&gt;", ">"]]), rch = new A1(() => XRr(!1)), sch = new A1(() => ech(XRr(!1))), och = new A1(() => XRr(!0)), ach = new A1(() => ech(XRr(!0)));
    }
  });
function Nf1(t, e = {}) {
  const n = kJo(e);
  return n.textContent = t, n;
}
function SJo(t, e = {}) {
  const n = kJo(e);
  return lch(n, Lf1(t, !!e.renderCodeSegments), e.actionHandler, e.renderCodeSegments), n;
}
function kJo(t) {
  const e = t.inline ? "span" : "div",
    n = document.createElement(e);
  return t.className && (n.className = t.className), n;
}
function lch(t, e, n, i) {
  let r;
  if (e.type === 2) r = document.createTextNode(e.content || "");else if (e.type === 3) r = document.createElement("b");else if (e.type === 4) r = document.createElement("i");else if (e.type === 7 && i) r = document.createElement("code");else if (e.type === 5 && n) {
    const s = document.createElement("a");
    n.disposables.add(X0(s, "click", o => {
      n.callback(String(e.index), o);
    })), r = s;
  } else e.type === 8 ? r = document.createElement("br") : e.type === 1 && (r = t);
  r && t !== r && t.appendChild(r), r && Array.isArray(e.children) && e.children.forEach(s => {
    lch(r, s, n, i);
  });
}
function Lf1(t, e) {
  const n = {
    type: 1,
    children: []
  };
  let i = 0,
    r = n;
  const s = [],
    o = new cch(t);
  for (; !o.eos();) {
    let a = o.next();
    const l = a === "\\" && wJo(o.peek(), e) !== 0;
    if (l && (a = o.next()), !l && Of1(a, e) && a === o.peek()) {
      o.advance(), r.type === 2 && (r = s.pop());
      const c = wJo(a, e);
      if (r.type === c || r.type === 5 && c === 6) r = s.pop();else {
        const u = {
          type: c,
          children: []
        };
        c === 5 && (u.index = i, i++), r.children.push(u), s.push(r), r = u;
      }
    } else if (a === `
`) r.type === 2 && (r = s.pop()), r.children.push({
      type: 8
    });else if (r.type !== 2) {
      const c = {
        type: 2,
        content: a
      };
      r.children.push(c), s.push(r), r = c;
    } else r.content += a;
  }
  return r.type === 2 && (r = s.pop()), s.length, n;
}
function Of1(t, e) {
  return wJo(t, e) !== 0;
}
function wJo(t, e) {
  switch (t) {
    case "*":
      return 3;
    case "_":
      return 4;
    case "[":
      return 5;
    case "]":
      return 6;
    case "`":
      return e ? 7 : 0;
    default:
      return 0;
  }
}
var cch,
  QRr = L({
    "formattedTextRenderer.js"() {
      "use strict";

      E(), qn(), cch = class {
        constructor(t) {
          this.source = t, this.index = 0;
        }
        eos() {
          return this.index >= this.source.length;
        }
        next() {
          const t = this.peek();
          return this.advance(), t;
        }
        peek() {
          return this.source[this.index];
        }
        advance() {
          this.index++;
        }
      };
    }
  });
function O6(t) {
  const e = new Array();
  let n,
    i = 0,
    r = 0;
  for (; (n = uch.exec(t)) !== null;) {
    r = n.index || 0, i < r && e.push(t.substring(i, r)), i = (n.index || 0) + n[0].length;
    const [, s, o, a] = n;
    e.push(s ? `$(${o}${a ? `#${a}` : ""})` : Hve({
      id: o
    }, a));
  }
  return i < t.length && e.push(t.substring(i)), e;
}
function Hve(t, e) {
  const n = wi("span");
  return n.classList.add(...ni.asClassNameArray(t)), e && n.classList.add(e), n;
}
var uch,
  AW = L({
    "iconLabels.js"() {
      "use strict";

      E(), qn(), na(), uch = new RegExp(`(\\\\)?\\$\\((${ni.iconNameExpression}(?:${ni.iconModifierExpression})?)(?:#([\\w-]+))?\\)`, "g");
    }
  });
function pci(t, e = {}, n = {}) {
  const i = new Pt();
  let r = !1;
  const s = kJo(e),
    {
      renderer: o,
      codeBlocks: a,
      syncCodeBlocks: l
    } = jf1(e, t),
    c = $f1(t);
  let u;
  if (e.fillInIncompleteTokens) {
    const f = {
        ...Wnt,
        ...n,
        renderer: o
      },
      g = _bn(c, f),
      _ = Vf1(g);
    u = Jlh(_, f);
  } else u = bJo(c, {
    ...n,
    renderer: o,
    async: !1
  });
  t.supportThemeIcons && (u = O6(u).map(g => typeof g == "string" ? g : g.outerHTML).join(""));
  const d = new DOMParser(),
    h = {
      isTrusted: t.isTrusted,
      baseUri: t.baseUri,
      ...e.sanitizerOptions,
      remoteImageIsAllowed: e.remoteImageIsAllowed
    },
    p = d.parseFromString(fch(h, u), "text/html");
  if (Uf1(t, e, p.body), s.innerHTML = fch(h, p.body.innerHTML), Ff1(s, e.generatedElementClassName), a.length > 0) Promise.all(a).then(f => {
    if (r) return;
    const g = new Map(f),
      _ = s.querySelectorAll("div[data-code]");
    for (const b of _) {
      const y = g.get(b.dataset.code ?? "");
      y && yE(b, y);
    }
    e.asyncRenderCallback?.();
  });else if (l.length > 0) {
    const f = new Map(l),
      g = s.querySelectorAll("div[data-code]");
    for (const _ of g) {
      const b = f.get(_.dataset.code ?? "");
      b && yE(_, b);
    }
  }
  if (e.asyncRenderCallback) for (const f of s.getElementsByTagName("img")) {
    const g = i.add(si(f, "load", () => {
      g.dispose(), e.asyncRenderCallback();
    }));
  }
  if (e.actionHandler) {
    const f = e.actionHandler.disposables.add(new Yf(s, "click")),
      g = e.actionHandler.disposables.add(new Yf(s, "auxclick"));
    e.actionHandler.disposables.add(sn.any(f.event, g.event)(_ => {
      const b = new rT(Qr(s), _);
      !b.leftButton && !b.middleButton || hch(t, e, b);
    })), e.actionHandler.disposables.add(si(s, "keydown", _ => {
      const b = new tv(_);
      !b.equals(10) && !b.equals(3) || hch(t, e, b);
    }));
  }
  return {
    element: s,
    dispose: () => {
      r = !0, i.dispose();
    }
  };
}
function Ff1(t, e) {
  if (e) for (const n of t.querySelectorAll("*")) {
    const i = e(n);
    if (i) for (const r of i.split(/\s+/)) r && n.classList.add(r);
  }
}
function CJo(t) {
  return t.scheme !== Mt.file || t.authority || e9t(t.fsPath) ? !1 : !t.path.startsWith("//");
}
function Bf1(t) {
  if (t.scheme !== Mt.vscodeFileResource || t.authority !== vyr || t.path.startsWith("//")) return !1;
  try {
    return CJo(Gp.uriToFileUri(t));
  } catch {
    return !1;
  }
}
function ZRr(t, e, n) {
  let i;
  try {
    const r = t.baseUri ? st.from(t.baseUri) : void 0;
    if (!/^\w[\w\d+.-]*:/.test(e) && r?.scheme === Mt.file && !CJo(r)) return !1;
    const o = r ? mci(r, e) : e;
    i = st.parse(o);
  } catch {
    return !1;
  }
  return CJo(i) || Bf1(i) || i.scheme === Mt.data || n(i);
}
function dch(t) {
  const e = t.parentNode;
  if (!e) {
    t.removeAttribute("src"), t.removeAttribute("poster");
    return;
  }
  const n = t.ownerDocument.createElement("div");
  n.appendChild(t.ownerDocument.createTextNode(t.outerHTML ?? "")), e.replaceChild(n, t);
}
function Uf1(t, e, n) {
  for (const i of n.querySelectorAll("img, audio, video, source")) {
    const r = i.getAttribute("src");
    if (r) {
      let o = r;
      try {
        t.baseUri && (o = mci(st.from(t.baseUri), o));
      } catch {}
      i.setAttribute("src", pch(t, o, !0)), e.remoteImageIsAllowed && !ZRr({
        isTrusted: t.isTrusted,
        baseUri: t.baseUri
      }, o, e.remoteImageIsAllowed) && dch(i);
    }
    const s = i.getAttribute("poster");
    if (s && e.remoteImageIsAllowed) {
      let o = s;
      try {
        t.baseUri && (o = mci(st.from(t.baseUri), o));
      } catch {}
      ZRr({
        isTrusted: t.isTrusted,
        baseUri: t.baseUri
      }, o, e.remoteImageIsAllowed) || i.removeAttribute("poster");
    }
  }
  for (const i of n.querySelectorAll("a")) {
    const r = i.getAttribute("href");
    if (i.setAttribute("href", ""), !r || /^data:|javascript:/i.test(r) || /^command:/i.test(r) && !t.isTrusted || /^command:(\/\/\/)?_workbench\.downloadResource/i.test(r)) i.replaceWith(...i.childNodes);else {
      let s = pch(t, r, !1);
      t.baseUri && (s = mci(st.from(t.baseUri), r)), i.dataset.href = s;
    }
  }
}
function jf1(t, e) {
  const n = new f8t();
  n.image = e2r.image, n.link = e2r.link, n.paragraph = e2r.paragraph;
  const i = [],
    r = [];
  return t.codeBlockRendererSync ? n.code = ({
    text: s,
    lang: o,
    raw: a
  }) => {
    const l = hbn.nextId(),
      c = t.codeBlockRendererSync(mch(o), s, a);
    return r.push([l, c]), `<div class="code" data-code="${l}">${oW(s)}</div>`;
  } : t.codeBlockRenderer && (n.code = ({
    text: s,
    lang: o
  }) => {
    const a = hbn.nextId(),
      l = t.codeBlockRenderer(mch(o), s);
    return i.push(l.then(c => [a, c])), `<div class="code" data-code="${a}">${oW(s)}</div>`;
  }), e.supportHtml || (n.html = ({
    text: s
  }) => t.sanitizerOptions?.replaceWithPlaintext ? oW(s) : (e.isTrusted ? s.match(/^(<span[^>]+>)|(<\/\s*span>)$/) : void 0) ? s : ""), {
    renderer: n,
    codeBlocks: i,
    syncCodeBlocks: r
  };
}
function $f1(t) {
  let e = t.value;
  return e.length > 1e5 && (e = `${e.substr(0, 1e5)}\u2026`), t.supportThemeIcons && (e = wf1(e)), e;
}
function hch(t, e, n) {
  const i = n.target.closest("a[data-href]");
  if (Vc(i)) try {
    let r = i.dataset.href;
    r && (t.baseUri && (r = mci(st.from(t.baseUri), r)), e.actionHandler.callback(r, n));
  } catch (r) {
    Sr(r);
  } finally {
    n.preventDefault();
  }
}
function Hf1(t, e) {
  let n;
  try {
    n = _bt(decodeURIComponent(e));
  } catch {}
  return n ? (n = Wxr(n, i => {
    if (t.uris && t.uris[i]) return st.revive(t.uris[i]);
  }), encodeURIComponent(JSON.stringify(n))) : e;
}
function pch(t, e, n) {
  const i = t.uris && t.uris[e];
  let r = st.revive(i);
  return n ? e.startsWith(Mt.data + ":") ? e : (r || (r = st.parse(e)), Gp.uriToBrowserUri(r).toString(!0)) : !r || st.parse(e).toString() === r.toString() ? e : (r.query && (r = r.with({
    query: Hf1(t, r.query)
  })), r.toString());
}
function mch(t) {
  if (!t) return "";
  const e = t.split(/[\s+|:|,|\{|\?]/, 1);
  return e.length ? e[0] : t;
}
function mci(t, e) {
  return /^\w[\w\d+.-]*:/.test(e) ? e : t.path.endsWith("/") ? byr(t, e).toString() : byr(Dc(t), e).toString();
}
function fch(t, e) {
  const {
      config: n,
      allowedSchemes: i
    } = Wf1(t),
    r = new Pt();
  r.add(_ch("uponSanitizeAttribute", (o, a) => {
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
  })), r.add(_ch("uponSanitizeElement", (o, a) => {
    if (a.tagName === "input" && (o.attributes.getNamedItem("type")?.value === "checkbox" ? o.setAttribute("disabled", "") : t.replaceWithPlaintext || o.remove()), t.replaceWithPlaintext && !a.allowedTags[a.tagName] && a.tagName !== "body" && o.parentElement) {
      let l, c;
      if (a.tagName === "#comment") l = `<!--${o.textContent}-->`;else {
        const p = bch.includes(a.tagName),
          f = o.attributes.length ? " " + Array.from(o.attributes).map(g => `${g.name}="${g.value}"`).join(" ") : "";
        l = `<${a.tagName}${f}>`, p || (c = `</${a.tagName}>`);
      }
      const u = document.createDocumentFragment(),
        d = o.parentElement.ownerDocument.createTextNode(l);
      u.appendChild(d);
      const h = c ? o.parentElement.ownerDocument.createTextNode(c) : void 0;
      for (; o.firstChild;) u.appendChild(o.firstChild);
      h && u.appendChild(h), o.nodeType === Node.COMMENT_NODE ? o.parentElement.insertBefore(u, o) : o.parentElement.replaceChild(u, o);
    }
  })), r.add(Zl1(i));
  const s = t.remoteImageIsAllowed;
  if (s) {
    const o = {
        isTrusted: t.isTrusted,
        baseUri: t.baseUri
      },
      a = l => {
        const c = l.hasAttribute("src") ? l.getAttribute("src") : void 0;
        if (c && !ZRr(o, c, s)) {
          dch(l);
          return;
        }
        const u = l.hasAttribute("poster") ? l.getAttribute("poster") : void 0;
        u && !ZRr(o, u, s) && l.removeAttribute("poster");
      };
    ioe.addHook("afterSanitizeAttributes", a), r.add(On(() => {
      ioe.removeHook("afterSanitizeAttributes");
    }));
  }
  try {
    return ioe.sanitize(e, {
      ...n,
      RETURN_TRUSTED_TYPE: !0
    });
  } finally {
    r.dispose();
  }
}
function Wf1(t) {
  const e = [Mt.http, Mt.https, Mt.mailto, Mt.data, Mt.file, Mt.vscodeFileResource, Mt.vscodeRemote, Mt.vscodeRemoteResource];
  return t.isTrusted && e.push(Mt.command), {
    config: {
      ALLOWED_TAGS: t.allowedTags ?? [...XXd],
      ALLOWED_ATTR: ych,
      ALLOW_UNKNOWN_PROTOCOLS: !0
    },
    allowedSchemes: e
  };
}
function gch(t) {
  return cO(t) ? dci(t) : t;
}
function JRr(t) {
  let e = "";
  return t.forEach(n => {
    e += n.raw;
  }), e;
}
function vch(t) {
  if (t.tokens) for (let e = t.tokens.length - 1; e >= 0; e--) {
    const n = t.tokens[e];
    if (n.type === "text") {
      const i = n.raw.split(`
`),
        r = i[i.length - 1];
      if (r.includes("`")) return Yf1(t);
      if (r.includes("**")) return tg1(t);
      if (r.match(/\*\w/)) return Xf1(t);
      if (r.match(/(^|\s)__\w/)) return ng1(t);
      if (r.match(/(^|\s)_\w/)) return Qf1(t);
      if (Gf1(r) || qf1(r) && t.tokens.slice(0, e).some(s => s.type === "text" && s.raw.match(/\[[^\]]*$/))) {
        const s = t.tokens.slice(e + 1);
        return s[0]?.type === "link" && s[1]?.type === "text" && s[1].raw.match(/^ *"[^"]*$/) || r.match(/^[^"]* +"[^"]*$/) ? Jf1(t) : Zf1(t);
      } else if (r.match(/(^|\s)\[\w*/)) return eg1(t);
    }
  }
}
function Gf1(t) {
  return !!t.match(/(^|\s)\[.*\]\(\w*/);
}
function qf1(t) {
  return !!t.match(/^[^\[]*\]\([^\)]*$/);
}
function zf1(t) {
  const e = t.items[t.items.length - 1],
    n = e.tokens ? e.tokens[e.tokens.length - 1] : void 0,
    i = c => {
      const d = c.items.at(-1)?.tokens.at(-1);
      return d?.type === "heading" || d?.type === "list" && i(d);
    };
  let r;
  if (n?.type === "text" && !("inRawBlock" in e)) r = vch(n);else if (i(t)) {
    const c = _bn(t.raw.trim() + " &nbsp;")[0];
    return c.type !== "list" ? void 0 : c;
  }
  if (!r || r.type !== "paragraph") return;
  const s = JRr(t.items.slice(0, -1)),
    o = e.raw.match(/^(\s*(-|\d+\.|\*) +)/)?.[0];
  if (!o) return;
  const a = o + JRr(e.tokens.slice(0, -1)) + r.raw,
    l = _bn(s + a)[0];
  if (l.type === "list") return l;
}
function Vf1(t) {
  for (let e = 0; e < Sch; e++) {
    const n = Kf1(t);
    if (n) t = n;else break;
  }
  return t;
}
function Kf1(t) {
  let e, n;
  for (e = 0; e < t.length; e++) {
    const i = t[e];
    if (i.type === "paragraph" && i.raw.match(/(\n|^)\|/)) {
      n = ig1(t.slice(e));
      break;
    }
    if (e === t.length - 1 && i.type === "list") {
      const r = zf1(i);
      if (r) {
        n = [r];
        break;
      }
    }
    if (e === t.length - 1 && i.type === "paragraph") {
      const r = vch(i);
      if (r) {
        n = [r];
        break;
      }
    }
  }
  if (n) {
    const i = [...t.slice(0, e), ...n];
    return i.links = t.links, i;
  }
  return null;
}
function Yf1(t) {
  return U1t(t, "`");
}
function Xf1(t) {
  return U1t(t, "*");
}
function Qf1(t) {
  return U1t(t, "_");
}
function Zf1(t) {
  return U1t(t, ")");
}
function Jf1(t) {
  return U1t(t, '")');
}
function eg1(t) {
  return U1t(t, "](https://microsoft.com)");
}
function tg1(t) {
  return U1t(t, "**");
}
function ng1(t) {
  return U1t(t, "__");
}
function U1t(t, e) {
  const n = JRr(Array.isArray(t) ? t : [t]);
  return _bn(n + e)[0];
}
function ig1(t) {
  const e = JRr(t),
    n = e.split(`
`);
  let i,
    r = !1;
  for (let s = 0; s < n.length; s++) {
    const o = n[s].trim();
    if (typeof i > "u" && o.match(/^\s*\|/)) {
      const a = o.match(/(\|[^\|]+)(?=\||$)/g);
      a && (i = a.length);
    } else if (typeof i == "number") if (o.match(/^\s*\|/)) {
      if (s !== n.length - 1) return;
      r = !0;
    } else return;
  }
  if (typeof i == "number" && i > 0) {
    const s = r ? n.slice(0, -1).join(`
`) : e,
      o = !!s.match(/\|\s*$/),
      a = s + (o ? "" : "|") + `
|${" --- |".repeat(i)}`;
    return _bn(a);
  }
}
function _ch(t, e) {
  return ioe.addHook(t, e), On(() => ioe.removeHook(t));
}
var e2r,
  bch,
  ych,
  Sch,
  g8t = L({
    "markdownRenderer.js"() {
      "use strict";

      E(), bi(), qt(), JR(), Rk(), pRe(), pbn(), Ve(), hci(), yJo(), uz(), Yi(), sp(), Rr(), Da(), Sn(), qn(), Iyt(), voe(), QRr(), iT(), l2(), AW(), hci(), e2r = Object.freeze({
        image: ({
          href: t,
          title: e,
          text: n
        }) => {
          let i = [],
            r = [];
          return t && ({
            href: t,
            dimensions: i
          } = vlh(t), r.push(`src="${$Rr(t)}"`)), n && r.push(`alt="${$Rr(n)}"`), e && r.push(`title="${$Rr(e)}"`), i.length && (r = r.concat(i)), "<img " + r.join(" ") + ">";
        },
        paragraph({
          tokens: t
        }) {
          return `<p>${this.parser.parseInline(t)}</p>`;
        },
        link({
          href: t,
          title: e,
          tokens: n
        }) {
          let i = this.parser.parseInline(n);
          return typeof t != "string" ? "" : (t === i && (i = oJo(i)), e = typeof e == "string" ? $Rr(oJo(e)) : "", t = oJo(t), t = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"), `<a href="${t}" title="${e || t}" draggable="false">${i}</a>`);
        }
      }), bch = ["area", "base", "br", "col", "command", "embed", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"], ych = ["align", "autoplay", "alt", "checked", "class", "colspan", "controls", "data-code", "data-href", "disabled", "draggable", "height", "href", "loop", "muted", "playsinline", "poster", "rowspan", "src", "style", "target", "title", "type", "width", "start"], Sch = 3;
    }
  });
function kch(t) {
  TJo = t;
}
function lB() {
  return TJo;
}
var TJo,
  RW = L({
    "hoverDelegate2.js"() {
      "use strict";

      E(), Ve(), TJo = {
        showInstantHover: () => {},
        showDelayedHover: () => {},
        setupDelayedHover: () => at.None,
        setupDelayedHoverAtMouse: () => at.None,
        hideHover: () => {},
        showAndFocusLastHover: () => {},
        setupManagedHover: () => null,
        showManagedHover: () => {}
      };
    }
  }),
  wch,
  rg1 = L({
    "splice.js"() {
      "use strict";

      E(), wch = class {
        constructor(t) {
          this.spliceables = t;
        }
        splice(t, e, n) {
          this.spliceables.forEach(i => i.splice(t, e, n));
        }
      };
    }
  }),
  Cch = L({
    "list.css"() {}
  }),
  EJo,
  IJo,
  j1t,
  Tch = L({
    "list.js"() {
      "use strict";

      E(), EJo = (t => (t[t.Copy = 0] = "Copy", t[t.Move = 1] = "Move", t))(EJo || {}), IJo = (t => (t.Over = "drop-target", t.Before = "drop-target-before", t.After = "drop-target-after", t))(IJo || {}), j1t = class extends Error {
        constructor(t, e) {
          super(`ListError [${t}] ${e}`);
        }
      };
    }
  }),
  LY,
  t2r = L({
    "range.js"() {
      "use strict";

      E(), (t => {
        function e(s, o) {
          if (s.start >= o.end || o.start >= s.end) return {
            start: 0,
            end: 0
          };
          const a = Math.max(s.start, o.start),
            l = Math.min(s.end, o.end);
          return l - a <= 0 ? {
            start: 0,
            end: 0
          } : {
            start: a,
            end: l
          };
        }
        t.intersect = e;
        function n(s) {
          return s.end - s.start <= 0;
        }
        t.isEmpty = n;
        function i(s, o) {
          return !n(e(s, o));
        }
        t.intersects = i;
        function r(s, o) {
          const a = [],
            l = {
              start: s.start,
              end: Math.min(o.start, s.end)
            },
            c = {
              start: Math.max(o.end, s.start),
              end: s.end
            };
          return n(l) || a.push(l), n(c) || a.push(c), a;
        }
        t.relativeComplement = r;
      })(LY || (LY = {}));
    }
  });
function Ech(t, e) {
  const n = [];
  for (const i of e) {
    if (t.start >= i.range.end) continue;
    if (t.end < i.range.start) break;
    const r = LY.intersect(t, i.range);
    LY.isEmpty(r) || n.push({
      range: r,
      size: i.size
    });
  }
  return n;
}
function xJo({
  start: t,
  end: e
}, n) {
  return {
    start: t + n,
    end: e + n
  };
}
function sg1(t) {
  const e = [];
  let n = null;
  for (const i of t) {
    const r = i.range.start,
      s = i.range.end,
      o = i.size;
    if (n && o === n.size) {
      n.range.end = s;
      continue;
    }
    n = {
      range: {
        start: r,
        end: s
      },
      size: o
    }, e.push(n);
  }
  return e;
}
function og1(...t) {
  return sg1(t.reduce((e, n) => e.concat(n), []));
}
var Ich,
  ag1 = L({
    "rangeMap.js"() {
      "use strict";

      E(), t2r(), Ich = class {
        constructor(t) {
          this.groups = [], this._size = 0, this._paddingTop = 0, this._paddingTop = t ?? 0, this._size = this._paddingTop;
        }
        get paddingTop() {
          return this._paddingTop;
        }
        set paddingTop(t) {
          this._size = this._size + t - this._paddingTop, this._paddingTop = t;
        }
        splice(t, e, n = []) {
          const i = n.length - e,
            r = Ech({
              start: 0,
              end: t
            }, this.groups),
            s = Ech({
              start: t + e,
              end: Number.POSITIVE_INFINITY
            }, this.groups).map(a => ({
              range: xJo(a.range, i),
              size: a.size
            })),
            o = n.map((a, l) => ({
              range: {
                start: t + l,
                end: t + l + 1
              },
              size: a.size
            }));
          this.groups = og1(r, o, s), this._size = this._paddingTop + this.groups.reduce((a, l) => a + l.size * (l.range.end - l.range.start), 0);
        }
        get count() {
          const t = this.groups.length;
          return t ? this.groups[t - 1].range.end : 0;
        }
        get size() {
          return this._size;
        }
        indexAt(t) {
          if (t < 0) return -1;
          if (t < this._paddingTop) return 0;
          let e = 0,
            n = this._paddingTop;
          for (const i of this.groups) {
            const r = i.range.end - i.range.start,
              s = n + r * i.size;
            if (t < s) return e + Math.floor((t - n) / i.size);
            e += r, n = s;
          }
          return e;
        }
        indexAfter(t) {
          return Math.min(this.indexAt(t) + 1, this.count);
        }
        positionAt(t) {
          if (t < 0) return -1;
          let e = 0,
            n = 0;
          for (const i of this.groups) {
            const r = i.range.end - i.range.start,
              s = n + r;
            if (t < s) return this._paddingTop + e + (t - n) * i.size;
            e += r * i.size, n = s;
          }
          return -1;
        }
      };
    }
  }),
  xch,
  lg1 = L({
    "rowCache.js"() {
      "use strict";

      E(), qn(), xch = class {
        constructor(t) {
          this.renderers = t, this.cache = new Map(), this.transactionNodesPendingRemoval = new Set(), this.inTransaction = !1;
        }
        alloc(t) {
          let e = this.getTemplateCache(t).pop(),
            n = !1;
          if (e) n = this.transactionNodesPendingRemoval.has(e.domNode), n && this.transactionNodesPendingRemoval.delete(e.domNode);else {
            const i = wi(".monaco-list-row"),
              s = this.getRenderer(t).renderTemplate(i);
            e = {
              domNode: i,
              templateId: t,
              templateData: s
            };
          }
          return {
            row: e,
            isReusingConnectedDomNode: n
          };
        }
        release(t) {
          t && this.releaseRow(t);
        }
        transact(t) {
          if (this.inTransaction) throw new Error("Already in transaction");
          this.inTransaction = !0;
          try {
            t();
          } finally {
            for (const e of this.transactionNodesPendingRemoval) this.doRemoveNode(e);
            this.transactionNodesPendingRemoval.clear(), this.inTransaction = !1;
          }
        }
        releaseRow(t) {
          const {
            domNode: e,
            templateId: n
          } = t;
          e && (this.inTransaction ? this.transactionNodesPendingRemoval.add(e) : this.doRemoveNode(e)), this.getTemplateCache(n).push(t);
        }
        doRemoveNode(t) {
          t.classList.remove("scrolling"), t.remove();
        }
        getTemplateCache(t) {
          let e = this.cache.get(t);
          return e || (e = [], this.cache.set(t, e)), e;
        }
        dispose() {
          this.cache.forEach((t, e) => {
            for (const n of t) this.getRenderer(e).disposeTemplate(n.templateData), n.templateData = null;
          }), this.cache.clear(), this.transactionNodesPendingRemoval.clear();
        }
        getRenderer(t) {
          const e = this.renderers.get(t);
          if (!e) throw new Error(`No renderer found for ${t}`);
          return e;
        }
      };
    }
  }),
  cg1 = L({
    "dnd.css"() {}
  });
function bbn(t, e, n, i = []) {
  if (!t.dataTransfer) return;
  const r = wi(".monaco-drag-image");
  r.textContent = n, r.classList.add(...i), (a => {
    for (; a && !a.classList.contains("monaco-workbench");) a = a.parentElement;
    return a || e.ownerDocument.body;
  })(e).appendChild(r), t.dataTransfer.setDragImage(r, -10, -10), setTimeout(() => r.remove(), 0);
}
var ybn = L({
  "dnd.js"() {
    "use strict";

    E(), qn(), cg1();
  }
});
function ug1(t, e) {
  return Array.isArray(t) && Array.isArray(e) ? dm(t, e) : t === e;
}