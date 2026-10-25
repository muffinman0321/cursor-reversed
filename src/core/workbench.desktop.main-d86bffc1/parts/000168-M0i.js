function M0i(e) {
  const t = new qft();
  return t.code = ({
    text: n
  }) => uY(n), t.blockquote = ({
    text: n
  }) => n + `
`, t.html = e ? ({
    text: n
  }) => n : n => "", t.heading = function ({
    tokens: n
  }) {
    return this.parser.parseInline(n) + `
`;
  }, t.hr = () => "", t.list = function ({
    items: n
  }) {
    return n.map(i => this.listitem(i)).join(`
`) + `
`;
  }, t.listitem = ({
    text: n
  }) => n + `
`, t.paragraph = function ({
    tokens: n
  }) {
    return this.parser.parseInline(n) + `
`;
  }, t.table = function ({
    header: n,
    rows: i
  }) {
    return n.map(r => this.tablecell(r)).join(" ") + `
` + i.map(r => r.map(s => this.tablecell(s)).join(" ")).join(`
`) + `
`;
  }, t.tablerow = ({
    text: n
  }) => n, t.tablecell = function ({
    tokens: n
  }) {
    return this.parser.parseInline(n);
  }, t.strong = ({
    text: n
  }) => n, t.em = ({
    text: n
  }) => n, t.codespan = ({
    text: n
  }) => uY(n), t.br = n => `
`, t.del = ({
    text: n
  }) => n, t.image = n => "", t.text = ({
    text: n
  }) => n, t.link = ({
    text: n
  }) => n, t;
}
function ZJc(e) {
  return e.code = ({
    text: t
  }) => `
\`\`\`
${uY(t)}
\`\`\`
`, e;
}
function Tqg(e, t) {
  return t ? e ? rel.value : iel.value : e ? nel.value : tel.value;
}
function QJc(e, t, n) {
  let i = e.value ?? "";
  return i.length > 1e5 && (i = `${i.substr(0, 1e5)}\u2026`), Qus(i, {
    async: !1,
    renderer: Tqg(t, n)
  }).toString().replace(/&(#\d+|[a-zA-Z]+);/g, s => eel.get(s) ?? s).trim();
}
function p6e(e, t) {
  return QJc(e, t ?? !1, !1);
}
function JJc(e, t) {
  return QJc(e, t ?? !1, !0);
}
var eel,
  tel,
  nel,
  iel,
  rel,
  wSn = W({
    "markdownPlaintext.js"() {
      "use strict";

      I(), zC(), P5t(), Ls(), eel = new Map([["&quot;", '"'], ["&nbsp;", " "], ["&amp;", "&"], ["&#39;", "'"], ["&lt;", "<"], ["&gt;", ">"]]), tel = new zf(() => M0i(!1)), nel = new zf(() => ZJc(M0i(!1))), iel = new zf(() => M0i(!0)), rel = new zf(() => ZJc(M0i(!0)));
    }
  });
function Eqg(e, t = {}) {
  const n = Jus(t);
  return n.textContent = e, n;
}
function D0i(e, t = {}) {
  const n = Jus(t);
  return sel(n, Iqg(e, !!t.renderCodeSegments), t.actionHandler, t.renderCodeSegments), n;
}
function Jus(e) {
  const t = e.inline ? "span" : "div",
    n = document.createElement(t);
  return e.className && (n.className = e.className), n;
}
function sel(e, t, n, i) {
  let r;
  if (t.type === 2) r = document.createTextNode(t.content || "");else if (t.type === 3) r = document.createElement("b");else if (t.type === 4) r = document.createElement("i");else if (t.type === 7 && i) r = document.createElement("code");else if (t.type === 5 && n) {
    const s = document.createElement("a");
    n.disposables.add(Xp(s, "click", o => {
      n.callback(String(t.index), o);
    })), r = s;
  } else t.type === 8 ? r = document.createElement("br") : t.type === 1 && (r = e);
  r && e !== r && e.appendChild(r), r && Array.isArray(t.children) && t.children.forEach(s => {
    sel(r, s, n, i);
  });
}
function Iqg(e, t) {
  const n = {
    type: 1,
    children: []
  };
  let i = 0,
    r = n;
  const s = [],
    o = new oel(e);
  for (; !o.eos();) {
    let a = o.next();
    const c = a === "\\" && eds(o.peek(), t) !== 0;
    if (c && (a = o.next()), !c && xqg(a, t) && a === o.peek()) {
      o.advance(), r.type === 2 && (r = s.pop());
      const l = eds(a, t);
      if (r.type === l || r.type === 5 && l === 6) r = s.pop();else {
        const u = {
          type: l,
          children: []
        };
        l === 5 && (u.index = i, i++), r.children.push(u), s.push(r), r = u;
      }
    } else if (a === `
`) r.type === 2 && (r = s.pop()), r.children.push({
      type: 8
    });else if (r.type !== 2) {
      const l = {
        type: 2,
        content: a
      };
      r.children.push(l), s.push(r), r = l;
    } else r.content += a;
  }
  return r.type === 2 && (r = s.pop()), s.length, n;
}
function xqg(e, t) {
  return eds(e, t) !== 0;
}
function eds(e, t) {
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
var oel,
  CSn = W({
    "formattedTextRenderer.js"() {
      "use strict";

      I(), Jt(), oel = class {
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
    }
  });
function bS(e) {
  const t = new Array();
  let n,
    i = 0,
    r = 0;
  for (; (n = ael.exec(e)) !== null;) {
    r = n.index || 0, i < r && t.push(e.substring(i, r)), i = (n.index || 0) + n[0].length;
    const [, s, o, a] = n;
    t.push(s ? `$(${o}${a ? `#${a}` : ""})` : D5({
      id: o
    }, a));
  }
  return i < e.length && t.push(e.substring(i)), t;
}
function D5(e, t) {
  const n = ze("span");
  return n.classList.add(...Ft.asClassNameArray(e)), t && n.classList.add(t), n;
}
var ael,
  NE = W({
    "iconLabels.js"() {
      "use strict";

      I(), Jt(), Ar(), ael = new RegExp(`(\\\\)?\\$\\((${Ft.iconNameExpression}(?:${Ft.iconModifierExpression})?)(?:#([\\w-]+))?\\)`, "g");
    }
  });
function a0e(e, t = {}, n = {}) {
  const i = new We();
  let r = !1;
  const s = Jus(t),
    {
      renderer: o,
      codeBlocks: a,
      syncCodeBlocks: c
    } = Dqg(t, e),
    l = Pqg(e);
  let u;
  if (t.fillInIncompleteTokens) {
    const f = {
        ...h6e,
        ...n,
        renderer: o
      },
      v = D5t(l, f),
      b = Uqg(v);
    u = XJc(b, f);
  } else u = Qus(l, {
    ...n,
    renderer: o,
    async: !1
  });
  e.supportThemeIcons && (u = bS(u).map(v => typeof v == "string" ? v : v.outerHTML).join(""));
  const h = new DOMParser(),
    p = {
      isTrusted: e.isTrusted,
      baseUri: e.baseUri,
      ...t.sanitizerOptions,
      remoteImageIsAllowed: t.remoteImageIsAllowed
    },
    g = h.parseFromString(hel(p, u), "text/html");
  if (Mqg(e, t, g.body), s.innerHTML = hel(p, g.body.innerHTML), Aqg(s, t.generatedElementClassName), a.length > 0) Promise.all(a).then(f => {
    if (r) return;
    const v = new Map(f),
      b = s.querySelectorAll("div[data-code]");
    for (const y of b) {
      const w = v.get(y.dataset.code ?? "");
      w && Cp(y, w);
    }
    t.asyncRenderCallback?.();
  });else if (c.length > 0) {
    const f = new Map(c),
      v = s.querySelectorAll("div[data-code]");
    for (const b of v) {
      const y = f.get(b.dataset.code ?? "");
      y && Cp(b, y);
    }
  }
  if (t.asyncRenderCallback) for (const f of s.getElementsByTagName("img")) {
    const v = i.add(Yt(f, "load", () => {
      v.dispose(), t.asyncRenderCallback();
    }));
  }
  if (t.actionHandler) {
    const f = t.actionHandler.disposables.add(new _p(s, "click")),
      v = t.actionHandler.disposables.add(new _p(s, "auxclick"));
    t.actionHandler.disposables.add(It.any(f.event, v.event)(b => {
      const y = new sb(Ii(s), b);
      !y.leftButton && !y.middleButton || lel(e, t, y);
    })), t.actionHandler.disposables.add(Yt(s, "keydown", b => {
      const y = new Cu(b);
      !y.equals(10) && !y.equals(3) || lel(e, t, y);
    }));
  }
  return {
    element: s,
    dispose: () => {
      r = !0, i.dispose();
    }
  };
}
function Aqg(e, t) {
  if (t) for (const n of e.querySelectorAll("*")) {
    const i = t(n);
    if (i) for (const r of i.split(/\s+/)) r && n.classList.add(r);
  }
}
function tds(e) {
  return e.scheme !== ft.file || e.authority || ngt(e.fsPath) ? !1 : !e.path.startsWith("//");
}
function Rqg(e) {
  if (e.scheme !== ft.vscodeFileResource || e.authority !== Ryi || e.path.startsWith("//")) return !1;
  try {
    return tds($d.uriToFileUri(e));
  } catch {
    return !1;
  }
}
function P0i(e, t, n) {
  let i;
  try {
    const r = e.baseUri ? Ae.from(e.baseUri) : void 0;
    if (!/^\w[\w\d+.-]*:/.test(t) && r?.scheme === ft.file && !tds(r)) return !1;
    const o = r ? TSn(r, t) : t;
    i = Ae.parse(o);
  } catch {
    return !1;
  }
  return tds(i) || Rqg(i) || i.scheme === ft.data || n(i);
}
function cel(e) {
  const t = e.parentNode;
  if (!t) {
    e.removeAttribute("src"), e.removeAttribute("poster");
    return;
  }
  const n = e.ownerDocument.createElement("div");
  n.appendChild(e.ownerDocument.createTextNode(e.outerHTML ?? "")), t.replaceChild(n, e);
}
function Mqg(e, t, n) {
  for (const i of n.querySelectorAll("img, audio, video, source")) {
    const r = i.getAttribute("src");
    if (r) {
      let o = r;
      try {
        e.baseUri && (o = TSn(Ae.from(e.baseUri), o));
      } catch {}
      i.setAttribute("src", uel(e, o, !0)), t.remoteImageIsAllowed && !P0i({
        isTrusted: e.isTrusted,
        baseUri: e.baseUri
      }, o, t.remoteImageIsAllowed) && cel(i);
    }
    const s = i.getAttribute("poster");
    if (s && t.remoteImageIsAllowed) {
      let o = s;
      try {
        e.baseUri && (o = TSn(Ae.from(e.baseUri), o));
      } catch {}
      P0i({
        isTrusted: e.isTrusted,
        baseUri: e.baseUri
      }, o, t.remoteImageIsAllowed) || i.removeAttribute("poster");
    }
  }
  for (const i of n.querySelectorAll("a")) {
    const r = i.getAttribute("href");
    if (i.setAttribute("href", ""), !r || /^data:|javascript:/i.test(r) || /^command:/i.test(r) && !e.isTrusted || /^command:(\/\/\/)?_workbench\.downloadResource/i.test(r)) i.replaceWith(...i.childNodes);else {
      let s = uel(e, r, !1);
      e.baseUri && (s = TSn(Ae.from(e.baseUri), r)), i.dataset.href = s;
    }
  }
}
function Dqg(e, t) {
  const n = new qft();
  n.image = O0i.image, n.link = O0i.link, n.paragraph = O0i.paragraph;
  const i = [],
    r = [];
  return e.codeBlockRendererSync ? n.code = ({
    text: s,
    lang: o,
    raw: a
  }) => {
    const c = E5t.nextId(),
      l = e.codeBlockRendererSync(del(o), s, a);
    return r.push([c, l]), `<div class="code" data-code="${c}">${uY(s)}</div>`;
  } : e.codeBlockRenderer && (n.code = ({
    text: s,
    lang: o
  }) => {
    const a = E5t.nextId(),
      c = e.codeBlockRenderer(del(o), s);
    return i.push(c.then(l => [a, l])), `<div class="code" data-code="${a}">${uY(s)}</div>`;
  }), t.supportHtml || (n.html = ({
    text: s
  }) => e.sanitizerOptions?.replaceWithPlaintext ? uY(s) : (t.isTrusted ? s.match(/^(<span[^>]+>)|(<\/\s*span>)$/) : void 0) ? s : ""), {
    renderer: n,
    codeBlocks: i,
    syncCodeBlocks: r
  };
}
function Pqg(e) {
  let t = e.value;
  return t.length > 1e5 && (t = `${t.substr(0, 1e5)}\u2026`), e.supportThemeIcons && (t = fqg(t)), t;
}
function lel(e, t, n) {
  const i = n.target.closest("a[data-href]");
  if (cu(i)) try {
    let r = i.dataset.href;
    r && (e.baseUri && (r = TSn(Ae.from(e.baseUri), r)), t.actionHandler.callback(r, n));
  } catch (r) {
    Vr(r);
  } finally {
    n.preventDefault();
  }
}
function Lqg(e, t) {
  let n;
  try {
    n = CY(decodeURIComponent(t));
  } catch {}
  return n ? (n = mwi(n, i => {
    if (e.uris && e.uris[i]) return Ae.revive(e.uris[i]);
  }), encodeURIComponent(JSON.stringify(n))) : t;
}
function uel(e, t, n) {
  const i = e.uris && e.uris[t];
  let r = Ae.revive(i);
  return n ? t.startsWith(ft.data + ":") ? t : (r || (r = Ae.parse(t)), $d.uriToBrowserUri(r).toString(!0)) : !r || Ae.parse(t).toString() === r.toString() ? t : (r.query && (r = r.with({
    query: Lqg(e, r.query)
  })), r.toString());
}
function del(e) {
  if (!e) return "";
  const t = e.split(/[\s+|:|,|\{|\?]/, 1);
  return t.length ? t[0] : e;
}
function TSn(e, t) {
  return /^\w[\w\d+.-]*:/.test(t) ? t : e.path.endsWith("/") ? Dyi(e, t).toString() : Dyi(fl(e), t).toString();
}
function hel(e, t) {
  const {
      config: n,
      allowedSchemes: i
    } = Nqg(e),
    r = new We();
  r.add(mel("uponSanitizeAttribute", (o, a) => {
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
  })), r.add(mel("uponSanitizeElement", (o, a) => {
    if (a.tagName === "input" && (o.attributes.getNamedItem("type")?.value === "checkbox" ? o.setAttribute("disabled", "") : e.replaceWithPlaintext || o.remove()), e.replaceWithPlaintext && !a.allowedTags[a.tagName] && a.tagName !== "body" && o.parentElement) {
      let c, l;
      if (a.tagName === "#comment") c = `<!--${o.textContent}-->`;else {
        const g = gel.includes(a.tagName),
          f = o.attributes.length ? " " + Array.from(o.attributes).map(v => `${v.name}="${v.value}"`).join(" ") : "";
        c = `<${a.tagName}${f}>`, g || (l = `</${a.tagName}>`);
      }
      const u = document.createDocumentFragment(),
        h = o.parentElement.ownerDocument.createTextNode(c);
      u.appendChild(h);
      const p = l ? o.parentElement.ownerDocument.createTextNode(l) : void 0;
      for (; o.firstChild;) u.appendChild(o.firstChild);
      p && u.appendChild(p), o.nodeType === Node.COMMENT_NODE ? o.parentElement.insertBefore(u, o) : o.parentElement.replaceChild(u, o);
    }
  })), r.add(grs(i));
  const s = e.remoteImageIsAllowed;
  if (s) {
    const o = {
        isTrusted: e.isTrusted,
        baseUri: e.baseUri
      },
      a = c => {
        const l = c.hasAttribute("src") ? c.getAttribute("src") : void 0;
        if (l && !P0i(o, l, s)) {
          cel(c);
          return;
        }
        const u = c.hasAttribute("poster") ? c.getAttribute("poster") : void 0;
        u && !P0i(o, u, s) && c.removeAttribute("poster");
      };
    aue.addHook("afterSanitizeAttributes", a), r.add(en(() => {
      aue.removeHook("afterSanitizeAttributes");
    }));
  }
  try {
    return aue.sanitize(t, {
      ...n,
      RETURN_TRUSTED_TYPE: !0
    });
  } finally {
    r.dispose();
  }
}
function Nqg(e) {
  const t = [ft.http, ft.https, ft.mailto, ft.data, ft.file, ft.vscodeFileResource, ft.vscodeRemote, ft.vscodeRemoteResource];
  return e.isTrusted && t.push(ft.command), {
    config: {
      ALLOWED_TAGS: e.allowedTags ?? [...Srs],
      ALLOWED_ATTR: nds,
      ALLOW_UNKNOWN_PROTOCOLS: !0
    },
    allowedSchemes: t
  };
}
function L0i(e) {
  return JT(e) ? p6e(e) : e;
}
function N0i(e) {
  let t = "";
  return e.forEach(n => {
    t += n.raw;
  }), t;
}
function pel(e) {
  if (e.tokens) for (let t = e.tokens.length - 1; t >= 0; t--) {
    const n = e.tokens[t];
    if (n.type === "text") {
      const i = n.raw.split(`
`),
        r = i[i.length - 1];
      if (r.includes("`")) return Hqg(e);
      if (r.includes("**")) return zqg(e);
      if (r.match(/\*\w/)) return Wqg(e);
      if (r.match(/(^|\s)__\w/)) return Kqg(e);
      if (r.match(/(^|\s)_\w/)) return Gqg(e);
      if (Oqg(r) || Fqg(r) && e.tokens.slice(0, t).some(s => s.type === "text" && s.raw.match(/\[[^\]]*$/))) {
        const s = e.tokens.slice(t + 1);
        return s[0]?.type === "link" && s[1]?.type === "text" && s[1].raw.match(/^ *"[^"]*$/) || r.match(/^[^"]* +"[^"]*$/) ? Vqg(e) : jqg(e);
      } else if (r.match(/(^|\s)\[\w*/)) return qqg(e);
    }
  }
}
function Oqg(e) {
  return !!e.match(/(^|\s)\[.*\]\(\w*/);
}
function Fqg(e) {
  return !!e.match(/^[^\[]*\]\([^\)]*$/);
}
function Bqg(e) {
  const t = e.items[e.items.length - 1],
    n = t.tokens ? t.tokens[t.tokens.length - 1] : void 0,
    i = l => {
      const h = l.items.at(-1)?.tokens.at(-1);
      return h?.type === "heading" || h?.type === "list" && i(h);
    };
  let r;
  if (n?.type === "text" && !("inRawBlock" in t)) r = pel(n);else if (i(e)) {
    const l = D5t(e.raw.trim() + " &nbsp;")[0];
    return l.type !== "list" ? void 0 : l;
  }
  if (!r || r.type !== "paragraph") return;
  const s = N0i(e.items.slice(0, -1)),
    o = t.raw.match(/^(\s*(-|\d+\.|\*) +)/)?.[0];
  if (!o) return;
  const a = o + N0i(t.tokens.slice(0, -1)) + r.raw,
    c = D5t(s + a)[0];
  if (c.type === "list") return c;
}
function Uqg(e) {
  for (let t = 0; t < fel; t++) {
    const n = $qg(e);
    if (n) e = n;else break;
  }
  return e;
}
function $qg(e) {
  let t, n;
  for (t = 0; t < e.length; t++) {
    const i = e[t];
    if (i.type === "paragraph" && i.raw.match(/(\n|^)\|/)) {
      n = Yqg(e.slice(t));
      break;
    }
    if (t === e.length - 1 && i.type === "list") {
      const r = Bqg(i);
      if (r) {
        n = [r];
        break;
      }
    }
    if (t === e.length - 1 && i.type === "paragraph") {
      const r = pel(i);
      if (r) {
        n = [r];
        break;
      }
    }
  }
  if (n) {
    const i = [...e.slice(0, t), ...n];
    return i.links = e.links, i;
  }
  return null;
}
function Hqg(e) {
  return pXe(e, "`");
}
function Wqg(e) {
  return pXe(e, "*");
}
function Gqg(e) {
  return pXe(e, "_");
}
function jqg(e) {
  return pXe(e, ")");
}
function Vqg(e) {
  return pXe(e, '")');
}
function qqg(e) {
  return pXe(e, "](https://microsoft.com)");
}
function zqg(e) {
  return pXe(e, "**");
}
function Kqg(e) {
  return pXe(e, "__");
}
function pXe(e, t) {
  const n = N0i(Array.isArray(e) ? e : [e]);
  return D5t(n + t)[0];
}
function Yqg(e) {
  const t = N0i(e),
    n = t.split(`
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
`) : t,
      o = !!s.match(/\|\s*$/),
      a = s + (o ? "" : "|") + `
|${" --- |".repeat(i)}`;
    return D5t(a);
  }
}
function mel(e, t) {
  return aue.addHook(e, t), en(() => aue.removeHook(e));
}
var O0i,
  gel,
  nds,
  fel,
  S$ = W({
    "markdownRenderer.js"() {
      "use strict";

      I(), ii(), Ct(), wI(), kg(), eG(), I5t(), we(), wSn(), P5t(), f2(), hi(), bu(), Ui(), Ls(), Qt(), Jt(), t3t(), f$(), CSn(), jg(), ow(), NE(), wSn(), O0i = Object.freeze({
        image: ({
          href: e,
          title: t,
          text: n
        }) => {
          let i = [],
            r = [];
          return e && ({
            href: e,
            dimensions: i
          } = gJc(e), r.push(`src="${k0i(e)}"`)), n && r.push(`alt="${k0i(n)}"`), t && r.push(`title="${k0i(t)}"`), i.length && (r = r.concat(i)), "<img " + r.join(" ") + ">";
        },
        paragraph({
          tokens: e
        }) {
          return `<p>${this.parser.parseInline(e)}</p>`;
        },
        link({
          href: e,
          title: t,
          tokens: n
        }) {
          let i = this.parser.parseInline(n);
          return typeof e != "string" ? "" : (e === i && (i = Bus(i)), t = typeof t == "string" ? k0i(Bus(t)) : "", e = Bus(e), e = e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"), `<a href="${e}" title="${t || e}" draggable="false">${i}</a>`);
        }
      }), gel = ["area", "base", "br", "col", "command", "embed", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"], nds = ["align", "autoplay", "alt", "checked", "class", "colspan", "controls", "data-code", "data-href", "disabled", "draggable", "height", "href", "loop", "muted", "playsinline", "poster", "rowspan", "src", "style", "target", "title", "type", "width", "start"], fel = 3;
    }
  });
function Xqg(e) {
  ids = e;
}
function tF() {
  return ids;
}
var ids,
  BU = W({
    "hoverDelegate2.js"() {
      "use strict";

      I(), we(), ids = {
        showInstantHover: () => {},
        showDelayedHover: () => {},
        setupDelayedHover: () => Ee.None,
        setupDelayedHoverAtMouse: () => Ee.None,
        hideHover: () => {},
        showAndFocusLastHover: () => {},
        setupManagedHover: () => null,
        showManagedHover: () => {}
      };
    }
  }),
  vel,
  Zqg = W({
    "splice.js"() {
      "use strict";

      I(), vel = class {
        constructor(e) {
          this.spliceables = e;
        }
        splice(e, t, n) {
          this.spliceables.forEach(i => i.splice(e, t, n));
        }
      };
    }
  }),
  _el = W({
    "list.css"() {}
  }),
  WMe,
  Aue,
  c0e,
  F0i,
  m6e = W({
    "list.js"() {
      "use strict";

      I(), WMe = (e => (e[e.Copy = 0] = "Copy", e[e.Move = 1] = "Move", e))(WMe || {}), Aue = (e => (e.Over = "drop-target", e.Before = "drop-target-before", e.After = "drop-target-after", e))(Aue || {}), c0e = class extends Error {
        constructor(e, t) {
          super(`ListError [${e}] ${t}`);
        }
      }, F0i = class {
        constructor() {
          this.cache = new WeakMap();
        }
        getHeight(e) {
          return this.cache.get(e) ?? this.estimateHeight(e);
        }
        setDynamicHeight(e, t) {
          t > 0 && this.cache.set(e, t);
        }
      };
    }
  }),
  k$,
  B0i = W({
    "range.js"() {
      "use strict";

      I(), (e => {
        function t(s, o) {
          if (s.start >= o.end || o.start >= s.end) return {
            start: 0,
            end: 0
          };
          const a = Math.max(s.start, o.start),
            c = Math.min(s.end, o.end);
          return c - a <= 0 ? {
            start: 0,
            end: 0
          } : {
            start: a,
            end: c
          };
        }
        e.intersect = t;
        function n(s) {
          return s.end - s.start <= 0;
        }
        e.isEmpty = n;
        function i(s, o) {
          return !n(t(s, o));
        }
        e.intersects = i;
        function r(s, o) {
          const a = [],
            c = {
              start: s.start,
              end: Math.min(o.start, s.end)
            },
            l = {
              start: Math.max(o.end, s.start),
              end: s.end
            };
          return n(c) || a.push(c), n(l) || a.push(l), a;
        }
        e.relativeComplement = r;
      })(k$ || (k$ = {}));
    }
  });
function bel(e, t) {
  const n = [];
  for (const i of t) {
    if (e.start >= i.range.end) continue;
    if (e.end < i.range.start) break;
    const r = k$.intersect(e, i.range);
    k$.isEmpty(r) || n.push({
      range: r,
      size: i.size
    });
  }
  return n;
}
function rds({
  start: e,
  end: t
}, n) {
  return {
    start: e + n,
    end: t + n
  };
}
function Qqg(e) {
  const t = [];
  let n = null;
  for (const i of e) {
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
    }, t.push(n);
  }
  return t;
}
function Jqg(...e) {
  return Qqg(e.reduce((t, n) => t.concat(n), []));
}
var yel,
  ezg = W({
    "rangeMap.js"() {
      "use strict";

      I(), B0i(), yel = class {
        constructor(e) {
          this.groups = [], this._size = 0, this._paddingTop = 0, this._paddingTop = e ?? 0, this._size = this._paddingTop;
        }
        get paddingTop() {
          return this._paddingTop;
        }
        set paddingTop(e) {
          this._size = this._size + e - this._paddingTop, this._paddingTop = e;
        }
        splice(e, t, n = []) {
          const i = n.length - t,
            r = bel({
              start: 0,
              end: e
            }, this.groups),
            s = bel({
              start: e + t,
              end: Number.POSITIVE_INFINITY
            }, this.groups).map(a => ({
              range: rds(a.range, i),
              size: a.size
            })),
            o = n.map((a, c) => ({
              range: {
                start: e + c,
                end: e + c + 1
              },
              size: a.size
            }));
          this.groups = Jqg(r, o, s), this._size = this._paddingTop + this.groups.reduce((a, c) => a + c.size * (c.range.end - c.range.start), 0);
        }
        get count() {
          const e = this.groups.length;
          return e ? this.groups[e - 1].range.end : 0;
        }
        get size() {
          return this._size;
        }
        indexAt(e) {
          if (e < 0) return -1;
          if (e < this._paddingTop) return 0;
          let t = 0,
            n = this._paddingTop;
          for (const i of this.groups) {
            const r = i.range.end - i.range.start,
              s = n + r * i.size;
            if (e < s) return t + Math.floor((e - n) / i.size);
            t += r, n = s;
          }
          return t;
        }
        indexAfter(e) {
          return Math.min(this.indexAt(e) + 1, this.count);
        }
        positionAt(e) {
          if (e < 0) return -1;
          let t = 0,
            n = 0;
          for (const i of this.groups) {
            const r = i.range.end - i.range.start,
              s = n + r;
            if (e < s) return this._paddingTop + t + (e - n) * i.size;
            t += r * i.size, n = s;
          }
          return -1;
        }
      };
    }
  }),
  Sel,
  tzg = W({
    "rowCache.js"() {
      "use strict";

      I(), Jt(), Sel = class {
        constructor(e) {
          this.renderers = e, this.cache = new Map(), this.transactionNodesPendingRemoval = new Set(), this.inTransaction = !1;
        }
        alloc(e) {
          let t = this.getTemplateCache(e).pop(),
            n = !1;
          if (t) n = this.transactionNodesPendingRemoval.has(t.domNode), n && this.transactionNodesPendingRemoval.delete(t.domNode);else {
            const i = ze(".monaco-list-row"),
              s = this.getRenderer(e).renderTemplate(i);
            t = {
              domNode: i,
              templateId: e,
              templateData: s
            };
          }
          return {
            row: t,
            isReusingConnectedDomNode: n
          };
        }
        release(e) {
          e && this.releaseRow(e);
        }
        transact(e) {
          if (this.inTransaction) throw new Error("Already in transaction");
          this.inTransaction = !0;
          try {
            e();
          } finally {
            for (const t of this.transactionNodesPendingRemoval) this.doRemoveNode(t);
            this.transactionNodesPendingRemoval.clear(), this.inTransaction = !1;
          }
        }
        releaseRow(e) {
          const {
            domNode: t,
            templateId: n
          } = e;
          t && (this.inTransaction ? this.transactionNodesPendingRemoval.add(t) : this.doRemoveNode(t)), this.getTemplateCache(n).push(e);
        }
        doRemoveNode(e) {
          e.classList.remove("scrolling"), e.remove();
        }
        getTemplateCache(e) {
          let t = this.cache.get(e);
          return t || (t = [], this.cache.set(e, t)), t;
        }
        dispose() {
          this.cache.forEach((e, t) => {
            for (const n of e) this.getRenderer(t).disposeTemplate(n.templateData), n.templateData = null;
          }), this.cache.clear(), this.transactionNodesPendingRemoval.clear();
        }
        getRenderer(e) {
          const t = this.renderers.get(e);
          if (!t) throw new Error(`No renderer found for ${e}`);
          return t;
        }
      };
    }
  }),
  nzg = W({
    "dnd.css"() {}
  });
function zft(e, t, n, i = []) {
  if (!e.dataTransfer) return;
  const r = ze(".monaco-drag-image");
  r.textContent = n, r.classList.add(...i), (a => {
    for (; a && !a.classList.contains("monaco-workbench");) a = a.parentElement;
    return a || t.ownerDocument.body;
  })(t).appendChild(r), e.dataTransfer.setDragImage(r, -10, -10), setTimeout(() => r.remove(), 0);
}
var Kft = W({
  "dnd.js"() {
    "use strict";

    I(), Jt(), nzg();
  }
});
function izg(e, t) {
  return Array.isArray(e) && Array.isArray(t) ? nh(e, t) : e === t;
}