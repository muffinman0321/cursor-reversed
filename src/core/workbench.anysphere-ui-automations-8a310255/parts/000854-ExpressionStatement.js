i(gqr, "markdownFileIconStyle");
function bqr(r) {
  return [iqr.base, r ? nqr.base : null, r ? iqr.clickable : null];
}
i(bqr, "markdownInlineCodeStyleForProps");
function yqr(r) {
  return [aqr.base, r ? aqr.normalized : null];
}
i(yqr, "markdownBlockquoteStyleForProps");
function wqr() {
  return PIi.root;
}
i(wqr, "markdownHorizontalRuleStyleForProps");
function _qr() {
  return jIi.root;
}
i(_qr, "markdownTableScrollAreaStyle");
function vqr() {
  return LIi.root;
}
i(vqr, "markdownTableStyleForProps");
function kqr() {
  return FIi.root;
}
i(kqr, "markdownTableHeadStyleForProps");
function xqr() {
  return DIi.root;
}
i(xqr, "markdownTableRowStyleForProps");
function vXt(r) {
  return [oqr.base, r ? oqr.header : null];
}
i(vXt, "markdownTableCellStyleForProps");
function Cqr() {
  return OIi.root;
}
i(Cqr, "markdownTableCellContentStyle");
function Sqr() {
  return zIi.root;
}
i(Sqr, "markdownDeletedStyleForProps");
function Eqr() {
  return [CFe.base, CFe.superscript];
}
i(Eqr, "markdownSuperscriptStyleForProps");
function Aqr() {
  return [CFe.base, CFe.subscript];
}
i(Aqr, "markdownSubscriptStyleForProps");
function Tqr(r) {
  const e = r?.split(/\s+/).includes("md-local-image") ?? !1,
    a = r?.split(/\s+/).includes("md-local-image-placeholder") ?? !1;
  return [wXt.base, e ? wXt.local : null, a ? wXt.localPlaceholder : null];
}
i(Tqr, "markdownImageStyleForProps");
function $qr() {
  return sqr.root;
}
i($qr, "markdownBrokenImageStyleForProps");
function Iqr() {
  return sqr.label;
}
i(Iqr, "markdownBrokenImageLabelStyleForProps");
function Nqr() {
  return BIi.root;
}
i(Nqr, "markdownPathPrefixStyleForProps");
function Rqr() {
  return qIi.root;
}
i(Rqr, "markdownPathFilenameStyleForProps");
function Mqr() {
  return UIi.cite;
}
i(Mqr, "markdownCiteStyleForProps");
function Pqr(r) {
  switch (r) {
    case 1:
      return _8.level1;
    case 2:
      return _8.level2;
    case 3:
      return _8.level3;
    case 4:
      return _8.level4;
    case 5:
      return _8.level5;
    case 6:
      return _8.level6;
  }
}
i(Pqr, "headingLevelStyle");
var GIi = W1i({});
function jqr() {
  return H1i(GIi);
}
i(jqr, "useMarkdownDefaults"), zo(), Li(), P2r(), T2r();
var E3 = Hpe({
    allowMath: !1,
    allowMermaid: !1,
    isStreaming: !1,
    normalized: !1,
    normalizedHeadingSpacing: "default",
    singleLine: !1,
    size: "md",
    codeBlockWordWrap: !1,
    getSourceText: i(() => "", "getSourceText")
  }),
  Lqr = Hpe(!1),
  Dqr = Hpe(0),
  Fqr = Hpe(void 0),
  WIi = Hpe(!1),
  HIi = 14,
  y1e = i(r => `${r / HIi}em`, "chipEm"),
  tAa = y1e(-1),
  nAa = y1e(4),
  rAa = {
    "--icon-size": "1em",
    fontSize: y1e(13)
  },
  VIi = {
    "--icon-size": "1em",
    color: "currentColor",
    fontSize: y1e(20)
  },
  ZIi = {
    fontSize: y1e(12),
    "--icon-size": "1em",
    color: "currentColor"
  };
B4();
var KIi = new Set(["javascript:", "vbscript:"]),
  XIi = "https://safe-href.invalid/",
  YIi = /^data:image\//i;
function kXt(r, e, a) {
  const s = e.toLowerCase();
  return KIi.has(s) ? !0 : s !== "data:" ? !1 : r === "href" ? !0 : !YIi.test(a.trim());
}
i(kXt, "isDangerousProtocol");
function xXt(r, e = "href", a) {
  if (r == null || r.trim().length === 0) return;
  const s = a?.decode === !1 ? r : tar(r);
  try {
    const l = new URL(s);
    return kXt(e, l.protocol, s) ? void 0 : l.href;
  } catch {
    try {
      const l = new URL(s, XIi);
      if (kXt(e, l.protocol, s)) return;
    } catch {
      return;
    }
    return s;
  }
}
i(xXt, "getSafeHref");
var JIi = typeof document < "u",
  QIi = /(?::\d+(?::\d+|-\d+)?|#L\d+(?:-L?\d+)?|&L=\d+(?:-\d+)?)$/i;
function CXt(r) {
  return r.replace(QIi, "");
}
i(CXt, "stripLineReferenceSuffix");
var eNi = /^https?:\/\//i;
function Oqr(r) {
  return eNi.test(r.trim());
}
i(Oqr, "isWebUrl");
function zqr(r, e) {
  const a = [r, typeof e == "string" ? e : void 0];
  for (const s of a) {
    if (s == null || Oqr(s)) continue;
    const l = CXt(s);
    if (iDt(l) !== k2r) return l;
  }
}
i(zqr, "fileReferenceIconName");
function Bqr(r) {
  const e = Wpe(9),
    {
      name: a
    } = r,
    s = bMe();
  let l;
  e[0] !== a || e[1] !== s ? (l = c2r(a, s), e[0] = a, e[1] = s, e[2] = l) : l = e[2];
  const u = l,
    p = u !== "seti";
  let m;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (m = _n(gqr()), e[3] = m) : m = e[3];
  const b = m,
    g = p ? 12 : 20,
    _ = p ? ZIi : VIi;
  let k;
  return e[4] !== a || e[5] !== g || e[6] !== _ || e[7] !== u ? (k = A4("span", {
    "aria-hidden": !0,
    className: b.className,
    style: b.style,
    children: A4(vMe, {
      "aria-hidden": !0,
      name: a,
      size: g,
      style: _,
      variant: u
    })
  }), e[4] = a, e[5] = g, e[6] = _, e[7] = u, e[8] = k) : k = e[8], k;
}
i(Bqr, "FileReferenceIcon");
function SXt(r, e) {
  const a = typeof r == "string" ? r.trim() : void 0,
    s = e?.trim();
  return s && s !== a ? s : void 0;
}
i(SXt, "chipTooltip");
function qqr(r) {
  const e = Wpe(3),
    {
      children: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = _n(hqr()), e[0] = s) : s = e[0];
  const l = s;
  let u;
  return e[1] !== a ? (u = A4("span", {
    className: l.className,
    style: l.style,
    children: a
  }), e[1] = a, e[2] = u) : u = e[2], u;
}
i(qqr, "IconSlot");
function EXt(r) {
  const e = Wpe(8),
    {
      fileIconName: a,
      icon: s,
      children: l
    } = r;
  let u;
  e[0] !== a ? (u = a ? A4(Bqr, {
    name: a
  }) : null, e[0] = a, e[1] = u) : u = e[1];
  let p;
  e[2] !== s ? (p = s ? A4(qqr, {
    children: s
  }) : null, e[2] = s, e[3] = p) : p = e[3];
  let m;
  return e[4] !== l || e[5] !== u || e[6] !== p ? (m = Z1i(HKn, {
    children: [u, p, l]
  }), e[4] = l, e[5] = u, e[6] = p, e[7] = m) : m = e[7], m;
}
i(EXt, "Chip");
function AXt(r, e) {
  return e && JIi && V1i(r) ? A4(hm, {
    content: e,
    children: r
  }) : r;
}
i(AXt, "withChipTooltip");
function Uqr(r) {
  const e = Wpe(28),
    {
      children: a,
      href: s,
      style: l
    } = r,
    {
      generatedChildStyles: u,
      onLinkClick: p,
      onLinkIntent: m,
      onLinkContextMenu: b,
      renderLinkContent: g,
      singleLine: _
    } = WKn(E3);
  let k;
  e[0] !== s ? (k = xXt(s, "href", {
    decode: !1
  }), e[0] = s, e[1] = k) : k = e[1];
  const x = k;
  if (x === void 0) {
    let E;
    return e[2] !== a ? (E = A4(HKn, {
      children: a
    }), e[2] = a, e[3] = E) : E = e[3], E;
  }
  let C;
  if (e[4] !== a || e[5] !== u?.a || e[6] !== s || e[7] !== p || e[8] !== b || e[9] !== m || e[10] !== g || e[11] !== x || e[12] !== _ || e[13] !== l) {
    const E = s != null ? g?.(s, a) : void 0,
      A = E ? void 0 : zqr(s, a),
      $ = E?.variant ?? "link",
      I = A !== void 0 || E?.icon !== void 0;
    let R;
    e[15] !== p || e[16] !== x ? (R = i(V => {
      const K = V.currentTarget.ownerDocument.getSelection();
      if (K && !K.isCollapsed && (V.currentTarget.contains(K.anchorNode) || V.currentTarget.contains(K.focusNode))) {
        V.preventDefault();
        return;
      }
      p?.(x, V) && V.preventDefault();
    }, "t3"), e[15] = p, e[16] = x, e[17] = R) : R = e[17];
    const M = R;
    let P;
    e[18] !== p || e[19] !== x ? (P = i(V => {
      V.button === 1 && p?.(x, V) && V.preventDefault();
    }, "t4"), e[18] = p, e[19] = x, e[20] = P) : P = e[20];
    const j = P;
    let L;
    e[21] !== b || e[22] !== x ? (L = i(V => {
      b?.(V, x);
    }, "t5"), e[21] = b, e[22] = x, e[23] = L) : L = e[23];
    const z = L,
      B = Ne({
        rootClass: "ui-markdown__link",
        stylexStyles: [_Xt($, _), u?.a],
        style: l
      });
    let F, q;
    e[24] !== m || e[25] !== x ? (F = i(() => m?.(x), "t6"), q = i(() => m?.(x), "t7"), e[24] = m, e[25] = x, e[26] = F, e[27] = q) : (F = e[26], q = e[27]);
    const H = A4("a", {
        className: B.className,
        style: B.style,
        "data-chip-variant": $,
        draggable: I ? !1 : void 0,
        href: x,
        target: "_blank",
        rel: "noopener noreferrer",
        onClick: M,
        onAuxClick: j,
        onMouseEnter: F,
        onFocus: q,
        onContextMenu: z,
        children: A4(EXt, {
          fileIconName: A,
          icon: E?.icon,
          children: E ? E.content : a
        })
      }),
      Z = E?.wrapAnchor?.(H) ?? H;
    C = AXt(Z, SXt(a, !E && A != null ? x : void 0)), e[4] = a, e[5] = u?.a, e[6] = s, e[7] = p, e[8] = b, e[9] = m, e[10] = g, e[11] = x, e[12] = _, e[13] = l, e[14] = C;
  } else C = e[14];
  return C;
}
i(Uqr, "LinkComponent");
function Gqr(r, e, a) {
  for (const s of r) for (const l of [e, a]) {
    const u = s?.[l];
    if (typeof u == "string" && u.length > 0) return u;
  }
}
i(Gqr, "citeDataProp");
function Wqr(r) {
  const e = Wpe(31),
    a = [r.node?.properties, r],
    s = i((X, J) => Gqr(a, X, J), "read"),
    l = s("data-citation-href", "dataCitationHref"),
    u = s("data-citation-type", "dataCitationType"),
    p = s("data-citation-start", "dataCitationStart"),
    m = s("data-citation-end", "dataCitationEnd"),
    b = s("data-citation-index", "dataCitationIndex"),
    {
      children: g
    } = r,
    {
      generatedChildStyles: _,
      onCitationClick: k,
      onCitationContextMenu: x,
      singleLine: C
    } = WKn(E3),
    E = u === "file" || u === "terminal" ? u : void 0,
    A = {
      href: l ?? b ?? "",
      startLine: p ? parseInt(p, 10) : void 0,
      endLine: m ? parseInt(m, 10) : void 0,
      type: E
    },
    $ = x && E !== void 0 ? X => x(X, A) : void 0;
  if (!k && !$) {
    let X;
    e[0] !== _?.cite ? (X = _n(Mqr(), _?.cite), e[0] = _?.cite, e[1] = X) : X = e[1];
    const J = X;
    let te;
    return e[2] !== J.className || e[3] !== J.style || e[4] !== g ? (te = A4("cite", {
      className: J.className,
      style: J.style,
      children: g
    }), e[2] = J.className, e[3] = J.style, e[4] = g, e[5] = te) : te = e[5], te;
  }
  const I = i(() => {
      k?.(A);
    }, "activateCitation"),
    R = i(X => {
      X.preventDefault(), I();
    }, "handleClick"),
    M = i(X => {
      X.key !== "Enter" && X.key !== " " || (X.preventDefault(), I());
    }, "handleKeyDown");
  let P;
  e[6] !== _?.cite || e[7] !== C ? (P = Ne({
    rootClass: "ui-markdown__link ui-markdown__citation-btn md-citation-btn",
    stylexStyles: [_Xt("link", C), _?.cite]
  }), e[6] = _?.cite, e[7] = C, e[8] = P) : P = e[8];
  const j = P,
    L = AXt,
    z = "link",
    B = "button",
    F = 0,
    q = EXt,
    H = u === "file" && l ? CXt(l) : void 0;
  let Z;
  e[9] !== q || e[10] !== g || e[11] !== H ? (Z = A4(q, {
    fileIconName: H,
    children: g
  }), e[9] = q, e[10] = g, e[11] = H, e[12] = Z) : Z = e[12];
  let V;
  e[13] !== j.className || e[14] !== j.style || e[15] !== m || e[16] !== R || e[17] !== $ || e[18] !== M || e[19] !== l || e[20] !== b || e[21] !== p || e[22] !== Z || e[23] !== u ? (V = A4("a", {
    className: j.className,
    style: j.style,
    "data-chip-variant": z,
    role: B,
    tabIndex: F,
    "data-citation-href": l,
    "data-citation-type": u,
    "data-citation-start": p,
    "data-citation-end": m,
    "data-citation-index": b,
    onClick: R,
    onKeyDown: M,
    onContextMenu: $,
    children: Z
  }), e[13] = j.className, e[14] = j.style, e[15] = m, e[16] = R, e[17] = $, e[18] = M, e[19] = l, e[20] = b, e[21] = p, e[22] = Z, e[23] = u, e[24] = V) : V = e[24];
  let K;
  return e[25] !== g || e[26] !== l || e[27] !== L || e[28] !== V || e[29] !== u ? (K = L(V, SXt(g, u === "file" ? l : void 0)), e[25] = g, e[26] = l, e[27] = L, e[28] = V, e[29] = u, e[30] = K) : K = e[30], K;
}
i(Wqr, "CiteComponent");
var tNi = new Map();
function Hqr() {
  return Array.from(tNi.values());
}
i(Hqr, "getRegisteredMarkdownPlugins");
var nNi = "p.ui-markdown__paragraph",
  rNi = ".composer-message-codeblock, .ui-markdown__table";
function Vqr(r) {
  const e = r.nextElementSibling;
  return e === null ? null : e.localName === "ul" || e.localName === "ol" ? "list" : e.classList.contains("composer-message-codeblock") || e.localName === "div" && e.querySelector(rNi) !== null ? "embedded" : null;
}
i(Vqr, "markdownNextBlock");
function TXt(r) {
  for (const e of r.querySelectorAll(nNi)) {
    const a = Vqr(e);
    a === null ? e.removeAttribute("data-md-next") : e.getAttribute("data-md-next") !== a && e.setAttribute("data-md-next", a);
  }
}
i(TXt, "stamp");
function Zqr() {
  const r = K1i(2),
    e = Y1i(null);
  let a, s;
  return r[0] === Symbol.for("react.memo_cache_sentinel") ? (a = i(() => {
    const l = e.current;
    if (l === null) return;
    TXt(l);
    const u = new MutationObserver(() => TXt(l));
    return u.observe(l, {
      childList: !0,
      subtree: !0
    }), () => u.disconnect();
  }, "t0"), s = [], r[0] = a, r[1] = s) : (a = r[0], s = r[1]), X1i(a, s), e;
}
i(Zqr, "useMarkdownParagraphAdjacency");
var $Xt = "pre, .ui-code-block",
  Kqr = ".ui-default-code__line-content";
function iee(r) {
  return r !== null && r.nodeType === Node.ELEMENT_NODE ? r : null;
}
i(iee, "asElement");
function IXt(r) {
  if (r.isConnected) return () => {};
  const e = r.ownerDocument,
    a = e.createElement("div");
  return a.style.cssText = "position:fixed;left:-10000px;top:0;pointer-events:none;", e.documentElement.appendChild(a), a.appendChild(r), () => {
    a.remove();
  };
}
i(IXt, "connectForComputedStyle");
function SFe(r) {
  return r.ownerDocument.defaultView?.getComputedStyle(r);
}
i(SFe, "computedStyle");
function NXt(r) {
  const e = iee(r);
  if (e === null) return !1;
  const a = SFe(e)?.display ?? "";
  return a === "inline" || a.startsWith("inline-");
}
i(NXt, "isInlineBoundaryElement");
function EFe(r) {
  return iee(r.commonAncestorContainer) ?? r.commonAncestorContainer.parentElement;
}
i(EFe, "rangeElementAncestor");
function Xqr(r) {
  return r === "pre" || r === "pre-wrap" || r === "pre-line" || r === "break-spaces";
}
i(Xqr, "isPreformattedWhiteSpace");
function Yqr(r) {
  let e = r.parentElement;
  for (; e !== null;) {
    if (Xqr(SFe(e)?.whiteSpace ?? "")) return !0;
    e = e.parentElement;
  }
  return !1;
}
i(Yqr, "isInsidePreformatted");
function AFe(r) {
  const e = SFe(r);
  return e?.userSelect === "none" || e?.display === "none" || e?.visibility === "hidden";
}
i(AFe, "isOmittedFromNativeCopy");
function Jqr(r, e) {
  let a = iee(r) ?? r.parentElement;
  for (; a !== null && e.contains(a);) {
    if (AFe(a)) return !0;
    a = a.parentElement;
  }
  return !1;
}
i(Jqr, "isInsideOmittedCopyChrome");
function Qqr(r, e) {
  const a = EFe(e);
  if (a === null || a.tagName !== "UL" && a.tagName !== "OL") return;
  const s = iee(a.cloneNode(!1));
  if (s !== null) {
    if (a.tagName === "OL") {
      const l = iee(e.startContainer)?.closest("li") ?? e.startContainer.parentElement?.closest("li");
      if (l != null && a.contains(l)) {
        const u = [...a.children].filter(p => p.tagName === "LI").indexOf(l);
        if (u > 0) {
          const p = Number.parseInt(a.getAttribute("start") ?? "1", 10);
          s.setAttribute("start", String((Number.isFinite(p) ? p : 1) + u));
        }
      }
    }
    for (; r.firstChild;) s.appendChild(r.firstChild);
    r.appendChild(s);
  }
}
i(Qqr, "wrapOmittedListAncestor");
function eUr(r) {
  const e = [],
    a = r.ownerDocument.createTreeWalker(r, NodeFilter.SHOW_TEXT);
  for (let s = a.nextNode(); s !== null; s = a.nextNode()) Jqr(s, r) || e.push(s.data);
  return e.join("");
}
i(eUr, "visibleText");
function tUr(r) {
  const e = r.querySelectorAll(Kqr);
  if (e.length > 0) return [...e].map(s => s.textContent ?? "").join(`
`);
  const a = r.tagName === "PRE" ? r : r.querySelector("pre");
  return eUr(a ?? r);
}
i(tUr, "preformattedIslandText");
function nUr(r) {
  for (const e of [...r.querySelectorAll("*")]) AFe(e) && e.remove();
}
i(nUr, "stripOmittedCopyChrome");
function rUr(r) {
  const e = IXt(r);
  try {
    const a = [...r.querySelectorAll($Xt)].filter(s => s.parentElement?.closest($Xt) == null);
    for (const s of a) {
      if (s.tagName === "PRE" && s.querySelector(Kqr) === null) {
        nUr(s);
        continue;
      }
      const l = r.ownerDocument.createElement("pre"),
        u = r.ownerDocument.createElement("code");
      u.textContent = tUr(s), l.appendChild(u), s.replaceWith(l);
    }
  } finally {
    e();
  }
}
i(rUr, "replacePreformattedIslands");
function iUr(r, e) {
  const s = EFe(r)?.closest("td, th") ?? null;
  for (const l of e.querySelectorAll("table")) if (r.intersectsNode(l) && (s === null || !l.contains(s))) return !0;
  return !1;
}
i(iUr, "intersectsUncontainedTable");
function aUr(r, e) {
  return EFe(r)?.closest($Xt) != null ? !0 : iUr(r, e);
}
i(aUr, "needsNativeCopySerialization");
function oUr(r) {
  const e = IXt(r);
  try {
    const a = r.ownerDocument.createTreeWalker(r, NodeFilter.SHOW_TEXT),
      s = [];
    for (let l = a.nextNode(); l !== null; l = a.nextNode()) l.nodeType === Node.TEXT_NODE && s.push(l);
    for (const l of s) {
      if (l.data.length === 0 || Yqr(l)) continue;
      let u = l.data;
      NXt(l.previousSibling) && /^\s/.test(u) && (u = u.replace(/^\s/, "\xA0")), NXt(l.nextSibling) && /\s$/.test(u) && (u = u.replace(/\s$/, "\xA0")), u !== l.data && (l.data = u);
    }
  } finally {
    e();
  }
}
i(oUr, "pinBoundaryWhitespace");
function sUr(r, e) {
  if (!e.contains(r.commonAncestorContainer) || aUr(r, e)) return null;
  const a = e.ownerDocument.createElement("div");
  a.appendChild(r.cloneContents()), Qqr(a, r), rUr(a), oUr(a);
  const s = a.innerHTML;
  return s.length > 0 ? s : null;
}
i(sUr, "buildRichCopyHtml");
function cUr(r) {
  const e = r.currentTarget.ownerDocument.defaultView?.getSelection() ?? null;
  if (e === null || e.rangeCount !== 1 || e.isCollapsed) return;
  const a = r.clipboardData;
  if (a == null) return;
  const s = sUr(e.getRangeAt(0), r.currentTarget);
  s !== null && (a.setData("text/html", s), a.setData("text/plain", e.toString()), r.preventDefault());
}
i(cUr, "handleRichTextCopy");
function lUr(r, e) {
  const a = r?.position?.start.offset,
    s = r?.position?.end.offset;
  if (!(a === void 0 || s === void 0 || a >= s)) return e.slice(a, s).trim() || void 0;
}
i(lUr, "getMarkdownNodeSource");
function uUr(r) {
  const e = r.split(/\r?\n/u);
  return e.length >= 2 && e.every(a => a.startsWith("|") && a.trimEnd().endsWith("|"));
}
i(uUr, "isGfmTableSource");
function w1e(r) {
  return r.replaceAll("\\", "\\\\").replaceAll("|", "\\|");
}
i(w1e, "escapeMarkdownTableText");
function RXt(r) {
  return r.replace(/\s+/gu, " ").trim();
}
i(RXt, "normalizeMarkdownTableWhitespace");
function dUr(r) {
  const e = RXt(r);
  let a = "`";
  for (; e.includes(a);) a += "`";
  const s = e.startsWith("`") || e.endsWith("`") ? " " : "";
  return `${a}${s}${w1e(e)}${s}${a}`;
}
i(dUr, "markdownCodeSpan");
function MXt(r) {
  return r.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)").replaceAll(" ", "%20");
}
i(MXt, "markdownLinkTarget");
function PXt(r) {
  const e = r.ownerDocument?.defaultView;
  if (e && r instanceof e.Text) return w1e(r.textContent ?? "");
  if (!e || !(r instanceof e.Element)) return "";
  const a = r;
  if (a.getAttribute("aria-hidden") === "true" || AFe(a)) return "";
  const s = Array.from(a.childNodes).map(PXt).join("");
  switch (a.getAttribute("data-streamdown") ?? a.tagName.toLowerCase()) {
    case "br":
      return "<br>";
    case "code":
      return dUr(a.textContent ?? "");
    case "strong":
    case "b":
      return `**${s}**`;
    case "em":
    case "i":
      return `*${s}*`;
    case "del":
    case "s":
      return `~~${s}~~`;
    case "a":
      {
        const u = a.getAttribute("href");
        return u ? `[${s || w1e(u)}](${MXt(u)})` : s;
      }
    case "img":
      {
        const u = a.getAttribute("src");
        return u ? `![${w1e(a.getAttribute("alt") ?? "")}](${MXt(u)})` : "";
      }
    default:
      return s;
  }
}
i(PXt, "serializeTableCellNode");
function pUr(r) {
  return RXt(Array.from(r.childNodes).map(PXt).join(""));
}
i(pUr, "serializeTableCell");
function mUr(r) {
  const e = r.style.textAlign || r.getAttribute("align");
  return e === "left" || e === "center" || e === "right" ? e : void 0;
}
i(mUr, "tableCellAlignment");
function fUr(r) {
  switch (r) {
    case "left":
      return ":---";
    case "center":
      return ":---:";
    case "right":
      return "---:";
    default:
      return "---";
  }
}
i(fUr, "markdownTableSeparator");
function jXt(r, e) {
  const a = [];
  for (const s of Array.from(r.cells)) {
    a.push(pUr(s));
    for (let l = 1; l < s.colSpan; l += 1) a.push("");
  }
  for (; a.length < e;) a.push("");
  return `| ${a.slice(0, e).join(" | ")} |`;
}
i(jXt, "serializeTableRow");
function LXt(r) {
  const e = Array.from(r.rows).filter(u => u.closest("table") === r && u.cells.length > 0);
  let a = 0;
  for (const u of e) {
    let p = 0;
    for (const m of Array.from(u.cells)) p += m.colSpan;
    a = Math.max(a, p);
  }
  if (e.length === 0 || a === 0) return;
  const s = e.find(u => u.parentElement?.tagName.toLowerCase() === "thead") ?? e[0],
    l = [];
  for (const u of Array.from(s.cells)) {
    l.push(mUr(u));
    for (let p = 1; p < u.colSpan; p += 1) l.push(void 0);
  }
  for (; l.length < a;) l.push(void 0);
  return [jXt(s, a), `| ${l.slice(0, a).map(fUr).join(" | ")} |`, ...e.filter(u => u !== s).map(u => jXt(u, a))].join(`
`);
}
i(LXt, "serializeTableAsMarkdown");
function hUr({
  table: r,
  node: e,
  sourceText: a,
  isStreaming: s
}) {
  const l = s ? void 0 : lUr(e, a);
  return l && uUr(l) ? l : LXt(r);
}
i(hUr, "getMarkdownTableCopyText");
function gUr(r) {
  const e = r.currentTarget.ownerDocument.defaultView;
  if ((e && r.target instanceof e.Element ? r.target : e && r.target instanceof e.Node ? r.target.parentElement : null)?.closest("img, video")) return !0;
  const s = e?.getSelection();
  return !s || s.isCollapsed || s.rangeCount === 0 ? !1 : s.getRangeAt(0).intersectsNode(r.currentTarget);
}
i(gUr, "shouldDeferTableContextMenu");
var TFe = new WeakMap();
function bUr(r, e) {
  return TFe.set(r, e), () => {
    TFe.get(r) === e && TFe.delete(r);
  };
}
i(bUr, "registerMarkdownTableSource");
var iNi = new Set(["href", "src", "alt", "colspan", "rowspan", "align"]),
  aNi = new Set(["colspan", "rowspan"]),
  oNi = new Set(["left", "center", "right"]);
function yUr(r) {
  const e = TFe.get(r)?.() ?? LXt(r);
  if (!e) return;
  const a = r.cloneNode(!0),
    s = r.ownerDocument.defaultView?.HTMLTableElement;
  if (!(!s || !(a instanceof s))) {
    a.querySelectorAll("colgroup, .column-resize-handle, [aria-hidden='true']").forEach(l => l.remove());
    for (const l of [a, ...a.querySelectorAll("*")]) {
      const u = l.style.textAlign;
      for (const p of l.getAttributeNames()) {
        const m = aNi.has(p) && l.getAttribute(p) === "1";
        (!iNi.has(p) || m) && l.removeAttribute(p);
      }
      oNi.has(u) && !l.hasAttribute("align") && l.setAttribute("align", u);
    }
    return {
      markdown: e,
      html: a.outerHTML
    };
  }
}
i(yUr, "readMarkdownTableClipboardContent"), Wpr(), nur(), Zmr(), qS(), Zur();
function wUr() {
  return {
    enter: {
      mathFlow: r,
      mathFlowFenceMeta: e,
      mathText: u
    },
    exit: {
      mathFlow: l,
      mathFlowFence: s,
      mathFlowFenceMeta: a,
      mathFlowValue: m,
      mathText: p,
      mathTextData: m
    }
  };
  function r(b) {
    const g = {
      type: "element",
      tagName: "code",
      properties: {
        className: ["language-math", "math-display"]
      },
      children: []
    };
    this.enter({
      type: "math",
      meta: null,
      value: "",
      data: {
        hName: "pre",
        hChildren: [g]
      }
    }, b);
  }
  function e() {
    this.buffer();
  }
  function a() {
    const b = this.resume(),
      g = this.stack[this.stack.length - 1];
    g.type, g.meta = b;
  }
  function s() {
    this.data.mathFlowInside || (this.buffer(), this.data.mathFlowInside = !0);
  }
  function l(b) {
    const g = this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""),
      _ = this.stack[this.stack.length - 1];
    _.type, this.exit(b), _.value = g;
    const k = _.data.hChildren[0];
    k.type, k.tagName, k.children.push({
      type: "text",
      value: g
    }), this.data.mathFlowInside = void 0;
  }
  function u(b) {
    this.enter({
      type: "inlineMath",
      value: "",
      data: {
        hName: "code",
        hProperties: {
          className: ["language-math", "math-inline"]
        },
        hChildren: []
      }
    }, b), this.buffer();
  }
  function p(b) {
    const g = this.resume(),
      _ = this.stack[this.stack.length - 1];
    _.type, this.exit(b), _.value = g, _.data.hChildren.push({
      type: "text",
      value: g
    });
  }
  function m(b) {
    this.config.enter.data.call(this, b), this.config.exit.data.call(this, b);
  }
}
i(wUr, "mathFromMarkdown");
function _Ur(r) {
  let e = (r || {}).singleDollarTextMath;
  return e == null && (e = !0), s.peek = l, {
    unsafe: [{
      character: "\r",
      inConstruct: "mathFlowMeta"
    }, {
      character: `
`,
      inConstruct: "mathFlowMeta"
    }, {
      character: "$",
      after: e ? void 0 : "\\$",
      inConstruct: "phrasing"
    }, {
      character: "$",
      inConstruct: "mathFlowMeta"
    }, {
      atBreak: !0,
      character: "$",
      after: "\\$"
    }],
    handlers: {
      math: a,
      inlineMath: s
    }
  };
  function a(u, p, m, b) {
    const g = u.value || "",
      _ = m.createTracker(b),
      k = "$".repeat(Math.max(fMt(g, "$") + 1, 2)),
      x = m.enter("mathFlow");
    let C = _.move(k);
    if (u.meta) {
      const E = m.enter("mathFlowMeta");
      C += _.move(m.safe(u.meta, {
        after: `
`,
        before: C,
        encode: ["$"],
        ..._.current()
      })), E();
    }
    return C += _.move(`
`), g && (C += _.move(g + `
`)), C += _.move(k), x(), C;
  }
  i(a, "math");
  function s(u, p, m) {
    let b = u.value || "",
      g = 1;
    for (e || g++; new RegExp("(^|[^$])" + "\\$".repeat(g) + "([^$]|$)").test(b);) g++;
    const _ = "$".repeat(g);
    /[^ \r\n]/.test(b) && (/^[ \r\n]/.test(b) && /[ \r\n]$/.test(b) || /^\$|\$$/.test(b)) && (b = " " + b + " ");
    let k = -1;
    for (; ++k < m.unsafe.length;) {
      const x = m.unsafe[k];
      if (!x.atBreak) continue;
      const C = m.compilePattern(x);
      let E;
      for (; E = C.exec(b);) {
        let A = E.index;
        b.codePointAt(A) === 10 && b.codePointAt(A - 1) === 13 && A--, b = b.slice(0, A) + " " + b.slice(E.index + 1);
      }
    }
    return _ + b + _;
  }
  i(s, "inlineMath");
  function l() {
    return "$";
  }
  i(l, "inlineMathPeek");
}
i(_Ur, "mathToMarkdown"), Jh(), Zl();
var sNi = DXt("dollar"),
  cNi = DXt("backslash"),
  vUr = {
    tokenize: kUr,
    partial: !0
  };
function DXt(r) {
  return {
    tokenize: e,
    concrete: !0,
    name: "mathFlow"
  };
  function e(a, s, l) {
    const u = this,
      p = u.events[u.events.length - 1],
      m = p && p[1].type === "linePrefix" ? p[2].sliceSerialize(p[1], !0).length : 0;
    let b = 0;
    return g;
    function g(H) {
      return a.enter("mathFlow"), a.enter("mathFlowFence"), a.enter("mathFlowFenceSequence"), _(H);
    }
    function _(H) {
      if (r === "dollar") {
        if (H === 36) return a.consume(H), b++, _;
      } else {
        if (b === 0 && H === 92) return a.consume(H), b = 1, _;
        if (b === 1 && H === 91) return a.consume(H), b = 2, _;
      }
      return b < 2 ? l(H) : (a.exit("mathFlowFenceSequence"), r === "backslash" ? a.check({
        tokenize: F,
        partial: !0
      }, j, P)(H) : _c(a, k, "whitespace")(H));
    }
    function k(H) {
      return H === null || Ga(H) ? C(H) : (a.enter("mathFlowFenceMeta"), a.enter("chunkString", {
        contentType: "string"
      }), x(H));
    }
    function x(H) {
      return H === null || Ga(H) ? (a.exit("chunkString"), a.exit("mathFlowFenceMeta"), C(H)) : r === "dollar" && H === 36 ? l(H) : (a.consume(H), x);
    }
    function C(H) {
      return a.exit("mathFlowFence"), u.interrupt ? s(H) : a.attempt(vUr, E, M)(H);
    }
    function E(H) {
      return a.attempt({
        tokenize: R,
        partial: !0
      }, M, A)(H);
    }
    function A(H) {
      return (m ? _c(a, $, "linePrefix", m + 1) : $)(H);
    }
    function $(H) {
      return H === null ? M(H) : Ga(H) ? a.attempt(vUr, E, M)(H) : (a.enter("mathFlowValue"), I(H));
    }
    function I(H) {
      return H === null || Ga(H) ? (a.exit("mathFlowValue"), $(H)) : (a.consume(H), I);
    }
    function R(H, Z, V) {
      let K = 0;
      return _c(H, X, "linePrefix", u.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
      function X(ne) {
        return H.enter("mathFlowFence"), H.enter("mathFlowFenceSequence"), J(ne);
      }
      function J(ne) {
        if (r === "dollar") {
          if (ne === 36) return K++, H.consume(ne), J;
        } else {
          if (K === 0 && ne === 92) return K = 1, H.consume(ne), J;
          if (K === 1 && ne === 93) return K = 2, H.consume(ne), J;
        }
        return r === "dollar" && K < b || r === "backslash" && K !== b ? V(ne) : (H.exit("mathFlowFenceSequence"), _c(H, te, "whitespace")(ne));
      }
      function te(ne) {
        return ne === null || Ga(ne) ? (H.exit("mathFlowFence"), Z(ne)) : V(ne);
      }
    }
    function M(H) {
      return a.exit("mathFlow"), s(H);
    }
    function P(H) {
      return _c(a, k, "whitespace")(H);
    }
    function j(H) {
      return _c(a, L, "whitespace")(H);
    }
    function L(H) {
      return a.exit("mathFlowFence"), z(H);
    }
    function z(H) {
      return H === null || Ga(H) ? M(H) : a.attempt({
        tokenize: q,
        partial: !0
      }, M, B)(H);
    }
    function B(H) {
      return a.enter("mathFlowValue"), a.consume(H), a.exit("mathFlowValue"), z;
    }
    function F(H, Z, V) {
      return K;
      function K(te) {
        return te === null || Ga(te) ? V(te) : (H.enter("mathFlowValue"), X(te));
      }
      function X(te) {
        return te === null || Ga(te) ? (H.exit("mathFlowValue"), V(te)) : te === 92 ? (H.consume(te), J) : (H.consume(te), X);
      }
      function J(te) {
        return te === 93 ? (H.consume(te), H.exit("mathFlowValue"), Z(te)) : X(te);
      }
    }
    function q(H, Z, V) {
      return K;
      function K(ne) {
        return _c(H, X, "whitespace")(ne);
      }
      function X(ne) {
        return ne !== 92 ? V(ne) : (H.enter("mathFlowFence"), H.enter("mathFlowFenceSequence"), H.consume(ne), J);
      }
      function J(ne) {
        return ne !== 93 ? V(ne) : (H.consume(ne), H.exit("mathFlowFenceSequence"), _c(H, te, "whitespace"));
      }
      function te(ne) {
        return ne === null || Ga(ne) ? (H.exit("mathFlowFence"), Z(ne)) : V(ne);
      }
    }
  }
}
i(DXt, "createMathFlowConstruct");
function kUr(r, e, a) {
  const s = this;
  return l;
  function l(p) {
    return p === null ? e(p) : (r.enter("lineEnding"), r.consume(p), r.exit("lineEnding"), u);
  }
  function u(p) {
    return s.parser.lazy[s.now().line] ? a(p) : e(p);
  }
}
i(kUr, "tokenizeNonLazyContinuation"), Zl();
function xUr(r) {
  let a = (r || {}).singleDollarTextMath;
  return a == null && (a = !0), {
    dollar: CUr(a),
    backslash: [FXt(40, 41), FXt(91, 93)]
  };
}
i(xUr, "mathText");
function CUr(r) {
  return {
    tokenize: e,
    resolve: OXt,
    previous: EUr,
    name: "mathText"
  };
  function e(a, s, l) {
    const u = this;
    let p = 0,
      m,
      b;
    return g;
    function g(E) {
      return a.enter("mathText"), a.enter("mathTextSequence"), _(E);
    }
    function _(E) {
      return E === 36 ? (a.consume(E), p++, _) : p < 2 && !r ? l(E) : (a.exit("mathTextSequence"), k(E));
    }
    function k(E) {
      return E === null ? l(E) : E === 36 ? (b = a.enter("mathTextSequence"), m = 0, C(E)) : E === 32 ? (a.enter("space"), a.consume(E), a.exit("space"), k) : Ga(E) ? (a.enter("lineEnding"), a.consume(E), a.exit("lineEnding"), k) : (a.enter("mathTextData"), x(E));
    }
    function x(E) {
      return E === null || E === 32 || E === 36 || Ga(E) ? (a.exit("mathTextData"), k(E)) : (a.consume(E), x);
    }
    function C(E) {
      return E === 36 ? (a.consume(E), m++, C) : m === p ? (a.exit("mathTextSequence"), a.exit("mathText"), s(E)) : (b.type = "mathTextData", x(E));
    }
  }
}
i(CUr, "createDollarMathText");
function SUr(r) {
  let e = r.length;
  for (; e--;) {
    const a = r[e][1];
    if ((a.type === "labelLink" || a.type === "labelImage") && !a._balanced) return !0;
  }
  return !1;
}
i(SUr, "insideLabel");
function FXt(r, e) {
  return {
    tokenize: a,
    resolve: OXt,
    previous: AUr,
    name: "mathText"
  };
  function a(s, l, u) {
    const p = this;
    let m = 0,
      b,
      g;
    return _;
    function _(A) {
      return r === 91 && SUr(p.events) ? u(A) : (s.enter("mathText"), s.enter("mathTextSequence"), k(A));
    }
    function k(A) {
      return m === 0 && A === 92 ? (s.consume(A), m = 1, k) : m === 1 && A === r ? (s.consume(A), m = 2, k) : m < 2 ? u(A) : (s.exit("mathTextSequence"), x(A));
    }
    function x(A) {
      return A === null ? u(A) : A === 92 ? (g = s.enter("mathTextSequence"), b = 0, E(A)) : A === 32 ? (s.enter("space"), s.consume(A), s.exit("space"), x) : Ga(A) ? (s.enter("lineEnding"), s.consume(A), s.exit("lineEnding"), x) : (s.enter("mathTextData"), C(A));
    }
    function C(A) {
      return A === null || A === 32 || A === 92 || Ga(A) ? (s.exit("mathTextData"), x(A)) : (s.consume(A), C);
    }
    function E(A) {
      if (b === 2) return s.exit("mathTextSequence"), s.exit("mathText"), l(A);
      if (b === 0) {
        if (A === 92) return s.consume(A), b = 1, E;
      } else if (b === 1 && A === e) return s.consume(A), b = 2, E;
      return g.type = "mathTextData", C(A);
    }
  }
}
i(FXt, "createBackslashMathText");
function OXt(r) {
  let e = r.length - 4,
    a = 3,
    s,
    l;
  if ((r[a][1].type === "lineEnding" || r[a][1].type === "space") && (r[e][1].type === "lineEnding" || r[e][1].type === "space")) {
    for (s = a; ++s < e;) if (r[s][1].type === "mathTextData") {
      r[e][1].type = "mathTextPadding", r[a][1].type = "mathTextPadding", a += 2, e -= 2;
      break;
    }
  }
  for (s = a - 1, e++; ++s <= e;) l === void 0 ? s !== e && r[s][1].type !== "lineEnding" && (l = s) : (s === e || r[s][1].type === "lineEnding") && (r[l][1].type = "mathTextData", s !== l + 2 && (r[l][1].end = r[s - 1][1].end, r.splice(l + 2, s - l - 2), e -= s - l - 2, s = l + 2), l = void 0);
  return r;
}
i(OXt, "resolveMathText");
function EUr(r) {
  return r !== 36 || this.events[this.events.length - 1][1].type === "characterEscape";
}
i(EUr, "previousDollar");
function AUr(r) {
  return r !== 92 || this.events[this.events.length - 1][1].type === "characterEscape";
}
i(AUr, "previousBackslash");
function TUr(r) {
  const e = xUr(r);
  return {
    flow: {
      36: sNi,
      92: cNi
    },
    text: {
      36: e.dollar,
      92: e.backslash
    }
  };
}
i(TUr, "math");
var lNi = {};
function $Ur(r) {
  const e = this,
    a = r || lNi,
    s = e.data(),
    l = s.micromarkExtensions || (s.micromarkExtensions = []),
    u = s.fromMarkdownExtensions || (s.fromMarkdownExtensions = []),
    p = s.toMarkdownExtensions || (s.toMarkdownExtensions = []);
  l.push(TUr(a)), u.push(wUr()), p.push(_Ur(a));
}
i($Ur, "remarkMath"), CQn();
function zXt(r) {
  let e = 0;
  for (; e < r.length && e < 4 && r[e] === " ";) e += 1;
  if (e > 3) return;
  let a = e;
  for (; a < r.length && r[a] === "`";) a += 1;
  const s = a - e;
  if (s < 3) return;
  const l = r.slice(a).trim(),
    u = l.split(/\s+/, 1)[0]?.toLowerCase() || void 0;
  return {
    markerStart: e,
    markerLength: s,
    hasInfo: l.length > 0,
    infoLanguage: u
  };
}
i(zXt, "parseBacktickFence");
function IUr(r) {
  return r.infoLanguage === "md" || r.infoLanguage === "markdown" || r.infoLanguage === "mdx";
}
i(IUr, "isMarkdownFence");
function BXt(r, e, a) {
  const s = e.markerStart + e.markerLength;
  return `${r.slice(0, e.markerStart)}${"`".repeat(a)}${r.slice(s)}`;
}
i(BXt, "replaceFenceMarker");
function qXt(r) {
  let e, a, s;
  for (let l = 0; l < r.length; l += 1) {
    const u = r[l];
    u.trim().length > 0 && (a = l);
    const p = zXt(u);
    p && (e ? !p.hasInfo && p.markerLength >= e.fence.markerLength && (e = void 0) : (!s && IUr(p) && (s = {
      index: l,
      fence: p
    }), e = {
      index: l,
      fence: p
    }));
  }
  return {
    opening: e,
    lastNonBlankIndex: a,
    firstMarkdownFence: s
  };
}
i(qXt, "analyzeTopLevelBacktickFences");