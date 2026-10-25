function rTv(t, e, n, i, r, s, o) {
  if (!i) return i;
  if (n === "src" || n === "href" && !(e === "use" && i[0] === "#")) return e6n(t, i);
  if (n === "xlink:href" && i[0] !== "#") return e6n(t, i);
  if (n === "background" && (e === "table" || e === "td" || e === "th")) return e6n(t, i);
  if (n === "srcset") return oRw(t, i);
  if (n === "style") {
    let a = tPs(i, nPs(t));
    return o && o.size > 0 && (a = sRw(a, o)), a;
  } else if (e === "object" && n === "data") return e6n(t, i);
  return typeof s == "function" ? s(n, i, r) : i;
}
function sTv(t, e, n) {
  return (t === "video" || t === "audio") && e === "autoplay";
}
function lRw(t, e, n, i) {
  try {
    if (i && t.matches(i)) return !1;
    if (typeof e == "string") {
      if (t.classList.contains(e)) return !0;
    } else for (let r = t.classList.length; r--;) {
      const s = t.classList[r];
      if (e.test(s)) return !0;
    }
    if (n) return t.matches(n);
  } catch {}
  return !1;
}
function cRw(t, e) {
  for (let n = t.classList.length; n--;) {
    const i = t.classList[n];
    if (e.test(i)) return !0;
  }
  return !1;
}
function WJt(t, e, n = 1 / 0, i = 0) {
  return !t || t.nodeType !== t.ELEMENT_NODE || i > n ? -1 : e(t) ? i : WJt(t.parentNode, e, n, i + 1);
}
function t6n(t, e) {
  return n => {
    const i = n;
    if (i === null) return !1;
    try {
      if (t) {
        if (typeof t == "string") {
          if (i.matches(`.${t}`)) return !0;
        } else if (cRw(i, t)) return !0;
      }
      return !!(e && i.matches(e));
    } catch {
      return !1;
    }
  };
}
function n6n(t, e, n, i, r, s) {
  try {
    const o = t.nodeType === t.ELEMENT_NODE ? t : t.parentElement;
    if (o === null) return !1;
    if (o.tagName === "INPUT") {
      const c = o.getAttribute("autocomplete");
      if (["current-password", "new-password", "cc-number", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-csc"].includes(c)) return !0;
    }
    let a = -1,
      l = -1;
    if (s) {
      if (l = WJt(o, t6n(i, r)), l < 0) return !0;
      a = WJt(o, t6n(e, n), l >= 0 ? l : 1 / 0);
    } else {
      if (a = WJt(o, t6n(e, n)), a < 0) return !1;
      l = WJt(o, t6n(i, r), a >= 0 ? a : 1 / 0);
    }
    return a >= 0 ? l >= 0 ? a <= l : !0 : l >= 0 ? !1 : !!s;
  } catch {}
  return !!s;
}
function uRw(t, e, n) {
  const i = t.contentWindow;
  if (!i) return;
  let r = !1,
    s;
  try {
    s = i.document.readyState;
  } catch {
    return;
  }
  if (s !== "complete") {
    const a = RJl(() => {
      r || (e(), r = !0);
    }, n);
    t.addEventListener("load", () => {
      nTv(a), r = !0, e();
    }, {
      once: !0
    });
    return;
  }
  const o = "about:blank";
  if (i.location.href !== o || t.src === o || t.src === "") return RJl(e, 0), t.addEventListener("load", e, {
    once: !0
  });
  t.addEventListener("load", e, {
    once: !0
  });
}
function dRw(t, e, n) {
  let i = !1,
    r;
  try {
    r = t.sheet;
  } catch {
    return;
  }
  if (r) return;
  const s = RJl(() => {
    i || (e(), i = !0);
  }, n);
  t.addEventListener("load", () => {
    nTv(s), i = !0, e();
  });
}
function hRw(t, e) {
  const {
      doc: n,
      mirror: i,
      blockClass: r,
      blockSelector: s,
      unblockSelector: o,
      maskAllText: a,
      maskAttributeFn: l,
      maskTextClass: c,
      unmaskTextClass: u,
      maskTextSelector: d,
      unmaskTextSelector: h,
      inlineStylesheet: p,
      maskInputOptions: f = {},
      maskTextFn: g,
      maskInputFn: _,
      dataURLOptions: b = {},
      inlineImages: y,
      recordCanvas: S,
      keepIframeSrcFn: k,
      newlyAddedElement: w = !1,
      ignoreCSSAttributes: T
    } = e,
    I = pRw(n, i);
  switch (t.nodeType) {
    case t.DOCUMENT_NODE:
      return t.compatMode !== "CSS1Compat" ? {
        type: ZG.Document,
        childNodes: [],
        compatMode: t.compatMode
      } : {
        type: ZG.Document,
        childNodes: []
      };
    case t.DOCUMENT_TYPE_NODE:
      return {
        type: ZG.DocumentType,
        name: t.name,
        publicId: t.publicId,
        systemId: t.systemId,
        rootId: I
      };
    case t.ELEMENT_NODE:
      return fRw(t, {
        doc: n,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        inlineStylesheet: p,
        maskAttributeFn: l,
        maskInputOptions: f,
        maskInputFn: _,
        dataURLOptions: b,
        inlineImages: y,
        recordCanvas: S,
        keepIframeSrcFn: k,
        newlyAddedElement: w,
        rootId: I,
        maskTextClass: c,
        unmaskTextClass: u,
        maskTextSelector: d,
        unmaskTextSelector: h,
        ignoreCSSAttributes: T
      });
    case t.TEXT_NODE:
      return mRw(t, {
        doc: n,
        maskAllText: a,
        maskTextClass: c,
        unmaskTextClass: u,
        maskTextSelector: d,
        unmaskTextSelector: h,
        maskTextFn: g,
        maskInputOptions: f,
        maskInputFn: _,
        rootId: I
      });
    case t.CDATA_SECTION_NODE:
      return {
        type: ZG.CDATA,
        textContent: "",
        rootId: I
      };
    case t.COMMENT_NODE:
      return {
        type: ZG.Comment,
        textContent: t.textContent || "",
        rootId: I
      };
    default:
      return !1;
  }
}
function pRw(t, e) {
  if (!e.hasNode(t)) return;
  const n = e.getId(t);
  return n === 1 ? void 0 : n;
}
function mRw(t, e) {
  const {
      maskAllText: n,
      maskTextClass: i,
      unmaskTextClass: r,
      maskTextSelector: s,
      unmaskTextSelector: o,
      maskTextFn: a,
      maskInputOptions: l,
      maskInputFn: c,
      rootId: u
    } = e,
    d = t.parentNode && t.parentNode.tagName;
  let h = t.textContent;
  const p = d === "STYLE" ? !0 : void 0,
    f = d === "SCRIPT" ? !0 : void 0,
    g = d === "TEXTAREA" ? !0 : void 0;
  if (p && h) {
    try {
      t.nextSibling || t.previousSibling || t.parentNode.sheet?.cssRules && (h = Z2s(t.parentNode.sheet));
    } catch (b) {
      console.warn(`Cannot get CSS styles from text's parentNode. Error: ${b}`, t);
    }
    h = tPs(h, nPs(e.doc));
  }
  f && (h = "SCRIPT_PLACEHOLDER");
  const _ = n6n(t, i, s, r, o, n);
  if (!p && !f && !g && h && _ && (h = a ? a(h, t.parentElement) : h.replace(/[\S]/g, "*")), g && h && (l.textarea || _) && (h = c ? c(h, t.parentNode) : h.replace(/[\S]/g, "*")), d === "OPTION" && h) {
    const b = J2s({
      type: null,
      tagName: d,
      maskInputOptions: l
    });
    h = d4i({
      isMasked: n6n(t, i, s, r, o, b),
      element: t,
      value: h,
      maskInputFn: c
    });
  }
  return {
    type: ZG.Text,
    textContent: h || "",
    isStyle: p,
    rootId: u
  };
}
function fRw(t, e) {
  const {
      doc: n,
      blockClass: i,
      blockSelector: r,
      unblockSelector: s,
      inlineStylesheet: o,
      maskInputOptions: a = {},
      maskAttributeFn: l,
      maskInputFn: c,
      dataURLOptions: u = {},
      inlineImages: d,
      recordCanvas: h,
      keepIframeSrcFn: p,
      newlyAddedElement: f = !1,
      rootId: g,
      maskTextClass: _,
      unmaskTextClass: b,
      maskTextSelector: y,
      unmaskTextSelector: S,
      ignoreCSSAttributes: k
    } = e,
    w = lRw(t, i, r, s),
    T = iRw(t);
  let I = {};
  const A = t.attributes.length;
  for (let M = 0; M < A; M++) {
    const N = t.attributes[M];
    N.name && !sTv(T, N.name, N.value) && (I[N.name] = rTv(n, T, JOn(N.name), N.value, t, l, k));
  }
  if (T === "link" && o) {
    const M = Array.from(n.styleSheets).find(O => O.href === t.href);
    let N = null;
    M && (N = Z2s(M)), N && (I.rel = null, I.href = null, I.crossorigin = null, I._cssText = tPs(N, M.href));
  }
  if (T === "style" && t.sheet && !(t.innerText || t.textContent || "").trim().length) {
    const M = Z2s(t.sheet);
    M && (I._cssText = tPs(M, nPs(n)));
  }
  if (T === "input" || T === "textarea" || T === "select" || T === "option") {
    const M = t,
      N = AJl(M),
      O = ePs(M, xJl(T), N),
      U = M.checked;
    if (N !== "submit" && N !== "button" && O) {
      const j = n6n(M, _, y, b, S, J2s({
        type: N,
        tagName: xJl(T),
        maskInputOptions: a
      }));
      I.value = d4i({
        isMasked: j,
        element: M,
        value: O,
        maskInputFn: c
      });
    }
    U && (I.checked = U);
  }
  if (T === "option" && (t.selected && !a.select ? I.selected = !0 : delete I.selected), T === "canvas" && h) {
    if (t.__context === "2d") nRw(t) || (I.rr_dataURL = t.toDataURL(u.type, u.quality));else if (!("__context" in t)) {
      const M = t.toDataURL(u.type, u.quality),
        N = n.createElement("canvas");
      N.width = t.width, N.height = t.height;
      const O = N.toDataURL(u.type, u.quality);
      M !== O && (I.rr_dataURL = M);
    }
  }
  if (T === "img" && d) {
    o6n || (o6n = n.createElement("canvas"), aEv = o6n.getContext("2d"));
    const M = t,
      N = M.currentSrc || M.getAttribute("src") || "<unknown-src>",
      O = M.crossOrigin,
      U = () => {
        M.removeEventListener("load", U);
        try {
          o6n.width = M.naturalWidth, o6n.height = M.naturalHeight, aEv.drawImage(M, 0, 0), I.rr_dataURL = o6n.toDataURL(u.type, u.quality);
        } catch (j) {
          if (M.crossOrigin !== "anonymous") {
            M.crossOrigin = "anonymous", M.complete && M.naturalWidth !== 0 ? U() : M.addEventListener("load", U);
            return;
          } else console.warn(`Cannot inline img src=${N}! Error: ${j}`);
        }
        M.crossOrigin === "anonymous" && (O ? I.crossOrigin = O : M.removeAttribute("crossorigin"));
      };
    M.complete && M.naturalWidth !== 0 ? U() : M.addEventListener("load", U);
  }
  if ((T === "audio" || T === "video") && (I.rr_mediaState = t.paused ? "paused" : "played", I.rr_mediaCurrentTime = t.currentTime), f || (t.scrollLeft && (I.rr_scrollLeft = t.scrollLeft), t.scrollTop && (I.rr_scrollTop = t.scrollTop)), w) {
    const {
      width: M,
      height: N
    } = t.getBoundingClientRect();
    I = {
      class: I.class,
      rr_width: `${M}px`,
      rr_height: `${N}px`
    };
  }
  T === "iframe" && !p(I.src) && (!w && !iTv(t) && (I.rr_src = I.src), delete I.src);
  let P;
  try {
    customElements.get(T) && (P = !0);
  } catch {}
  return {
    type: ZG.Element,
    tagName: T,
    attributes: I,
    childNodes: [],
    isSVG: aRw(t) || void 0,
    needBlock: w,
    rootId: g,
    isCustom: P
  };
}
function $F(t) {
  return t == null ? "" : t.toLowerCase();
}
function gRw(t, e) {
  if (e.comment && t.type === ZG.Comment) return !0;
  if (t.type === ZG.Element) {
    if (e.script && (t.tagName === "script" || t.tagName === "link" && (t.attributes.rel === "preload" || t.attributes.rel === "modulepreload") || t.tagName === "link" && t.attributes.rel === "prefetch" && typeof t.attributes.href == "string" && eTv(t.attributes.href) === "js")) return !0;
    if (e.headFavicon && (t.tagName === "link" && t.attributes.rel === "shortcut icon" || t.tagName === "meta" && ($F(t.attributes.name).match(/^msapplication-tile(image|color)$/) || $F(t.attributes.name) === "application-name" || $F(t.attributes.rel) === "icon" || $F(t.attributes.rel) === "apple-touch-icon" || $F(t.attributes.rel) === "shortcut icon"))) return !0;
    if (t.tagName === "meta") {
      if (e.headMetaDescKeywords && $F(t.attributes.name).match(/^description|keywords$/)) return !0;
      if (e.headMetaSocial && ($F(t.attributes.property).match(/^(og|twitter|fb):/) || $F(t.attributes.name).match(/^(og|twitter):/) || $F(t.attributes.name) === "pinterest")) return !0;
      if (e.headMetaRobots && ($F(t.attributes.name) === "robots" || $F(t.attributes.name) === "googlebot" || $F(t.attributes.name) === "bingbot")) return !0;
      if (e.headMetaHttpEquiv && t.attributes["http-equiv"] !== void 0) return !0;
      if (e.headMetaAuthorship && ($F(t.attributes.name) === "author" || $F(t.attributes.name) === "generator" || $F(t.attributes.name) === "framework" || $F(t.attributes.name) === "publisher" || $F(t.attributes.name) === "progid" || $F(t.attributes.property).match(/^article:/) || $F(t.attributes.property).match(/^product:/))) return !0;
      if (e.headMetaVerification && ($F(t.attributes.name) === "google-site-verification" || $F(t.attributes.name) === "yandex-verification" || $F(t.attributes.name) === "csrf-token" || $F(t.attributes.name) === "p:domain_verify" || $F(t.attributes.name) === "verify-v1" || $F(t.attributes.name) === "verification" || $F(t.attributes.name) === "shopify-checkout-api-token")) return !0;
    }
  }
  return !1;
}
function i6n(t, e) {
  const {
    doc: n,
    mirror: i,
    blockClass: r,
    blockSelector: s,
    unblockSelector: o,
    maskAllText: a,
    maskTextClass: l,
    unmaskTextClass: c,
    maskTextSelector: u,
    unmaskTextSelector: d,
    skipChild: h = !1,
    inlineStylesheet: p = !0,
    maskInputOptions: f = {},
    maskAttributeFn: g,
    maskTextFn: _,
    maskInputFn: b,
    slimDOMOptions: y,
    dataURLOptions: S = {},
    inlineImages: k = !1,
    recordCanvas: w = !1,
    onSerialize: T,
    onIframeLoad: I,
    iframeLoadTimeout: A = 5e3,
    onBlockedImageLoad: P,
    onStylesheetLoad: M,
    stylesheetLoadTimeout: N = 5e3,
    keepIframeSrcFn: O = () => !1,
    newlyAddedElement: U = !1,
    ignoreCSSAttributes: j
  } = e;
  let {
    preserveWhiteSpace: $ = !0
  } = e;
  const H = hRw(t, {
    doc: n,
    mirror: i,
    blockClass: r,
    blockSelector: s,
    maskAllText: a,
    unblockSelector: o,
    maskTextClass: l,
    unmaskTextClass: c,
    maskTextSelector: u,
    unmaskTextSelector: d,
    inlineStylesheet: p,
    maskInputOptions: f,
    maskAttributeFn: g,
    maskTextFn: _,
    maskInputFn: b,
    dataURLOptions: S,
    inlineImages: k,
    recordCanvas: w,
    keepIframeSrcFn: O,
    newlyAddedElement: U,
    ignoreCSSAttributes: j
  });
  if (!H) return console.warn(t, "not serialized"), null;
  let W;
  i.hasNode(t) ? W = i.getId(t) : gRw(H, y) || !$ && H.type === ZG.Text && !H.isStyle && !H.textContent.replace(/^\s+|\s+$/gm, "").length ? W = s6n : W = PJl();
  const z = Object.assign(H, {
    id: W
  });
  if (i.add(t, z), W === s6n) return null;
  T && T(t);
  let K = !h;
  if (z.type === ZG.Element) {
    K = K && !z.needBlock;
    const G = t.shadowRoot;
    G && u4i(G) && (z.isShadowHost = !0);
  }
  if ((z.type === ZG.Document || z.type === ZG.Element) && K) {
    y.headWhitespace && z.type === ZG.Element && z.tagName === "head" && ($ = !1);
    const G = {
        doc: n,
        mirror: i,
        blockClass: r,
        blockSelector: s,
        maskAllText: a,
        unblockSelector: o,
        maskTextClass: l,
        unmaskTextClass: c,
        maskTextSelector: u,
        unmaskTextSelector: d,
        skipChild: h,
        inlineStylesheet: p,
        maskInputOptions: f,
        maskAttributeFn: g,
        maskTextFn: _,
        maskInputFn: b,
        slimDOMOptions: y,
        dataURLOptions: S,
        inlineImages: k,
        recordCanvas: w,
        preserveWhiteSpace: $,
        onSerialize: T,
        onIframeLoad: I,
        iframeLoadTimeout: A,
        onBlockedImageLoad: P,
        onStylesheetLoad: M,
        stylesheetLoadTimeout: N,
        keepIframeSrcFn: O,
        ignoreCSSAttributes: j
      },
      Y = t.childNodes ? Array.from(t.childNodes) : [];
    for (const Q of Y) {
      const X = i6n(Q, G);
      X && z.childNodes.push(X);
    }
    if (KAw(t) && t.shadowRoot) for (const Q of Array.from(t.shadowRoot.childNodes)) {
      const X = i6n(Q, G);
      X && (u4i(t.shadowRoot) && (X.isShadow = !0), z.childNodes.push(X));
    }
  }
  if (t.parentNode && c4i(t.parentNode) && u4i(t.parentNode) && (z.isShadow = !0), z.type === ZG.Element && z.tagName === "iframe" && !z.needBlock && uRw(t, () => {
    const G = iTv(t);
    if (G && I) {
      const Y = i6n(G, {
        doc: G,
        mirror: i,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        maskAllText: a,
        maskTextClass: l,
        unmaskTextClass: c,
        maskTextSelector: u,
        unmaskTextSelector: d,
        skipChild: !1,
        inlineStylesheet: p,
        maskInputOptions: f,
        maskAttributeFn: g,
        maskTextFn: _,
        maskInputFn: b,
        slimDOMOptions: y,
        dataURLOptions: S,
        inlineImages: k,
        recordCanvas: w,
        preserveWhiteSpace: $,
        onSerialize: T,
        onIframeLoad: I,
        iframeLoadTimeout: A,
        onStylesheetLoad: M,
        stylesheetLoadTimeout: N,
        keepIframeSrcFn: O,
        ignoreCSSAttributes: j
      });
      Y && I(t, Y);
    }
  }, A), z.type === ZG.Element && z.tagName === "img" && !t.complete && z.needBlock) {
    const G = t,
      Y = () => {
        if (G.isConnected && !G.complete && P) try {
          const Q = G.getBoundingClientRect();
          Q.width > 0 && Q.height > 0 && P(G, z, Q);
        } catch {}
        G.removeEventListener("load", Y);
      };
    G.isConnected && G.addEventListener("load", Y);
  }
  return z.type === ZG.Element && z.tagName === "link" && typeof z.attributes.rel == "string" && (z.attributes.rel === "stylesheet" || z.attributes.rel === "preload" && typeof z.attributes.href == "string" && eTv(z.attributes.href) === "css") && dRw(t, () => {
    if (M) {
      const G = i6n(t, {
        doc: n,
        mirror: i,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        maskAllText: a,
        maskTextClass: l,
        unmaskTextClass: c,
        maskTextSelector: u,
        unmaskTextSelector: d,
        skipChild: !1,
        inlineStylesheet: p,
        maskInputOptions: f,
        maskAttributeFn: g,
        maskTextFn: _,
        maskInputFn: b,
        slimDOMOptions: y,
        dataURLOptions: S,
        inlineImages: k,
        recordCanvas: w,
        preserveWhiteSpace: $,
        onSerialize: T,
        onIframeLoad: I,
        iframeLoadTimeout: A,
        onStylesheetLoad: M,
        stylesheetLoadTimeout: N,
        keepIframeSrcFn: O,
        ignoreCSSAttributes: j
      });
      G && M(t, G);
    }
  }, N), z.type === ZG.Element && delete z.needBlock, z;
}
function vRw(t, e) {
  const {
    mirror: n = new eec(),
    blockClass: i = "rr-block",
    blockSelector: r = null,
    unblockSelector: s = null,
    maskAllText: o = !1,
    maskTextClass: a = "rr-mask",
    unmaskTextClass: l = null,
    maskTextSelector: c = null,
    unmaskTextSelector: u = null,
    inlineStylesheet: d = !0,
    inlineImages: h = !1,
    recordCanvas: p = !1,
    maskAllInputs: f = !1,
    maskAttributeFn: g,
    maskTextFn: _,
    maskInputFn: b,
    slimDOM: y = !1,
    dataURLOptions: S,
    preserveWhiteSpace: k,
    onSerialize: w,
    onIframeLoad: T,
    iframeLoadTimeout: I,
    onBlockedImageLoad: A,
    onStylesheetLoad: P,
    stylesheetLoadTimeout: M,
    keepIframeSrcFn: N = () => !1,
    ignoreCSSAttributes: O = new Set([])
  } = e || {};
  return i6n(t, {
    doc: t,
    mirror: n,
    blockClass: i,
    blockSelector: r,
    unblockSelector: s,
    maskAllText: o,
    maskTextClass: a,
    unmaskTextClass: l,
    maskTextSelector: c,
    unmaskTextSelector: u,
    skipChild: !1,
    inlineStylesheet: d,
    maskInputOptions: f === !0 ? {
      color: !0,
      date: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
      textarea: !0,
      select: !0
    } : f === !1 ? {} : f,
    maskAttributeFn: g,
    maskTextFn: _,
    maskInputFn: b,
    slimDOMOptions: y === !0 || y === "all" ? {
      script: !0,
      comment: !0,
      headFavicon: !0,
      headWhitespace: !0,
      headMetaDescKeywords: y === "all",
      headMetaSocial: !0,
      headMetaRobots: !0,
      headMetaHttpEquiv: !0,
      headMetaAuthorship: !0,
      headMetaVerification: !0
    } : y === !1 ? {} : y,
    dataURLOptions: S,
    inlineImages: h,
    recordCanvas: p,
    preserveWhiteSpace: k,
    onSerialize: w,
    onIframeLoad: T,
    iframeLoadTimeout: I,
    onBlockedImageLoad: A,
    onStylesheetLoad: P,
    stylesheetLoadTimeout: M,
    keepIframeSrcFn: N,
    newlyAddedElement: !1,
    ignoreCSSAttributes: O
  });
}
function Nme(t, e, n = document) {
  const i = {
    capture: !0,
    passive: !0
  };
  return n.addEventListener(t, e, i), () => n.removeEventListener(t, e, i);
}
function h4i(t, e, n = {}) {
  let i = null,
    r = 0;
  return function (...s) {
    const o = Date.now();
    !r && n.leading === !1 && (r = o);
    const a = e - (o - r),
      l = this;
    a <= 0 || a > e ? (i && (wRw(i), i = null), r = o, t.apply(l, s)) : !i && n.trailing !== !1 && (i = iPs(() => {
      r = n.leading === !1 ? 0 : Date.now(), i = null, t.apply(l, s);
    }, a));
  };
}
function oTv(t, e, n, i, r = window) {
  const s = r.Object.getOwnPropertyDescriptor(t, e);
  return r.Object.defineProperty(t, e, i ? n : {
    set(o) {
      iPs(() => {
        n.set.call(this, o);
      }, 0), s && s.set && s.set.call(this, o);
    }
  }), () => oTv(t, e, s || {}, !0);
}
function MJl(t, e, n) {
  try {
    if (!(e in t)) return () => {};
    const i = t[e],
      r = n(i);
    return typeof r == "function" && (r.prototype = r.prototype || {}, Object.defineProperties(r, {
      __rrweb_original__: {
        enumerable: !1,
        value: i
      }
    })), t[e] = r, () => {
      t[e] = i;
    };
  } catch {
    return () => {};
  }
}
function aTv(t) {
  const e = t.document;
  return {
    left: e.scrollingElement ? e.scrollingElement.scrollLeft : t.pageXOffset !== void 0 ? t.pageXOffset : e?.documentElement.scrollLeft || e?.body?.parentElement?.scrollLeft || e?.body?.scrollLeft || 0,
    top: e.scrollingElement ? e.scrollingElement.scrollTop : t.pageYOffset !== void 0 ? t.pageYOffset : e?.documentElement.scrollTop || e?.body?.parentElement?.scrollTop || e?.body?.scrollTop || 0
  };
}
function lTv() {
  return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight;
}
function cTv() {
  return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth;
}
function uTv(t) {
  if (!t) return null;
  try {
    return t.nodeType === t.ELEMENT_NODE ? t : t.parentElement;
  } catch {
    return null;
  }
}
function sEe(t, e, n, i, r) {
  if (!t) return !1;
  const s = uTv(t);
  if (!s) return !1;
  const o = t6n(e, n);
  if (!r) {
    const c = i && s.matches(i);
    return o(s) && !c;
  }
  const a = WJt(s, o);
  let l = -1;
  return a < 0 ? !1 : (i && (l = WJt(s, t6n(null, i))), a > -1 && l < 0 ? !0 : a < l);
}
function _Rw(t, e) {
  return e.getId(t) !== -1;
}
function DJl(t, e) {
  return e.getId(t) === s6n;
}
function dTv(t, e) {
  if (c4i(t)) return !1;
  const n = e.getId(t);
  return e.has(n) ? t.parentNode && t.parentNode.nodeType === t.DOCUMENT_NODE ? !1 : t.parentNode ? dTv(t.parentNode, e) : !0 : !0;
}
function NJl(t) {
  return !!t.changedTouches;
}
function bRw(t = window) {
  "NodeList" in t && !t.NodeList.prototype.forEach && (t.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in t && !t.DOMTokenList.prototype.forEach && (t.DOMTokenList.prototype.forEach = Array.prototype.forEach), Node.prototype.contains || (Node.prototype.contains = (...e) => {
    let n = e[0];
    if (!(0 in e)) throw new TypeError("1 argument is required");
    do if (this === n) return !0; while (n = n && n.parentNode);
    return !1;
  });
}
function hTv(t, e) {
  return !!(t.nodeName === "IFRAME" && e.getMeta(t));
}
function pTv(t, e) {
  return !!(t.nodeName === "LINK" && t.nodeType === t.ELEMENT_NODE && t.getAttribute && t.getAttribute("rel") === "stylesheet" && e.getMeta(t));
}
function LJl(t) {
  return !!t?.shadowRoot;
}
function mTv(t) {
  let e = null;
  return t.getRootNode?.()?.nodeType === Node.DOCUMENT_FRAGMENT_NODE && t.getRootNode().host && (e = t.getRootNode().host), e;
}
function yRw(t) {
  let e = t,
    n;
  for (; n = mTv(e);) e = n;
  return e;
}
function SRw(t) {
  const e = t.ownerDocument;
  if (!e) return !1;
  const n = yRw(t);
  return e.contains(n);
}
function fTv(t) {
  const e = t.ownerDocument;
  return e ? e.contains(t) || SRw(t) : !1;
}
function OJl(t) {
  const e = sec[t];
  if (e) return e;
  const n = window.document;
  let i = window[t];
  if (n && typeof n.createElement == "function") try {
    const r = n.createElement("iframe");
    r.hidden = !0, n.head.appendChild(r);
    const s = r.contentWindow;
    s && s[t] && (i = s[t]), n.head.removeChild(r);
  } catch {}
  return sec[t] = i.bind(window);
}
function kRw(...t) {
  return OJl("requestAnimationFrame")(...t);
}
function iPs(...t) {
  return OJl("setTimeout")(...t);
}
function wRw(...t) {
  return OJl("clearTimeout")(...t);
}
function FJl(t) {
  try {
    return t.contentDocument;
  } catch {}
}
function CRw(t) {
  try {
    return t.contentWindow;
  } catch {}
}
function gTv(t) {
  return "__ln" in t;
}
function BJl(t, e) {
  t.delete(e), e.childNodes?.forEach(n => BJl(t, n));
}
function vTv(t, e, n) {
  return t.length === 0 ? !1 : TRw(t, e, n);
}
function TRw(t, e, n) {
  let i = e.parentNode;
  for (; i;) {
    const r = n.getId(i);
    if (t.some(s => s.id === r)) return !0;
    i = i.parentNode;
  }
  return !1;
}
function _Tv(t, e) {
  return t.size === 0 ? !1 : bTv(t, e);
}
function bTv(t, e) {
  const {
    parentNode: n
  } = e;
  return n ? t.has(n) ? !0 : bTv(t, n) : !1;
}
function ERw(t) {
  b4i = t;
}
function IRw() {
  b4i = void 0;
}
function p4i(t) {
  try {
    if ("composedPath" in t) {
      const e = t.composedPath();
      if (e.length) return e[0];
    } else if ("path" in t && t.path.length) return t.path[0];
  } catch {}
  return t && t.target;
}
function yTv(t, e) {
  const n = new gEv();
  BRt.push(n), n.init(t);
  let i = window.MutationObserver || window.__rrMutationObserver;
  const r = window?.Zone?.__symbol__?.("MutationObserver");
  r && window[r] && (i = window[r]);
  const s = new i(NR(o => {
    t.onMutation && t.onMutation(o) === !1 || n.processMutations.bind(n)(o);
  }));
  return s.observe(e, {
    attributes: !0,
    attributeOldValue: !0,
    characterData: !0,
    characterDataOldValue: !0,
    childList: !0,
    subtree: !0
  }), s;
}
function xRw({
  mousemoveCb: t,
  sampling: e,
  doc: n,
  mirror: i
}) {
  if (e.mousemove === !1) return () => {};
  const r = typeof e.mousemove == "number" ? e.mousemove : 50,
    s = typeof e.mousemoveCallback == "number" ? e.mousemoveCallback : 500;
  let o = [],
    a;
  const l = h4i(NR(d => {
      const h = Date.now() - a;
      t(o.map(p => (p.timeOffset -= h, p)), d), o = [], a = null;
    }), s),
    c = NR(h4i(NR(d => {
      const h = p4i(d),
        {
          clientX: p,
          clientY: f
        } = NJl(d) ? d.changedTouches[0] : d;
      a || (a = _4i()), o.push({
        x: p,
        y: f,
        id: i.getId(h),
        timeOffset: _4i() - a
      }), l(typeof DragEvent < "u" && d instanceof DragEvent ? ow.Drag : d instanceof MouseEvent ? ow.MouseMove : ow.TouchMove);
    }), r, {
      trailing: !1
    })),
    u = [Nme("mousemove", c, n), Nme("touchmove", c, n), Nme("drag", c, n)];
  return NR(() => {
    u.forEach(d => d());
  });
}
function ARw({
  mouseInteractionCb: t,
  doc: e,
  mirror: n,
  blockClass: i,
  blockSelector: r,
  unblockSelector: s,
  sampling: o
}) {
  if (o.mouseInteraction === !1) return () => {};
  const a = o.mouseInteraction === !0 || o.mouseInteraction === void 0 ? {} : o.mouseInteraction,
    l = [];
  let c = null;
  const u = d => h => {
    const p = p4i(h);
    if (sEe(p, i, r, s, !0)) return;
    let f = null,
      g = d;
    if ("pointerType" in h) {
      switch (h.pointerType) {
        case "mouse":
          f = qKe.Mouse;
          break;
        case "touch":
          f = qKe.Touch;
          break;
        case "pen":
          f = qKe.Pen;
          break;
      }
      f === qKe.Touch ? pce[d] === pce.MouseDown ? g = "TouchStart" : pce[d] === pce.MouseUp && (g = "TouchEnd") : qKe.Pen;
    } else NJl(h) && (f = qKe.Touch);
    f !== null ? (c = f, (g.startsWith("Touch") && f === qKe.Touch || g.startsWith("Mouse") && f === qKe.Mouse) && (f = null)) : pce[d] === pce.Click && (f = c, c = null);
    const _ = NJl(h) ? h.changedTouches[0] : h;
    if (!_) return;
    const b = n.getId(p),
      {
        clientX: y,
        clientY: S
      } = _;
    NR(t)({
      type: pce[g],
      id: b,
      x: y,
      y: S,
      ...(f !== null && {
        pointerType: f
      })
    });
  };
  return Object.keys(pce).filter(d => Number.isNaN(Number(d)) && !d.endsWith("_Departed") && a[d] !== !1).forEach(d => {
    let h = JOn(d);
    const p = u(d);
    if (window.PointerEvent) switch (pce[d]) {
      case pce.MouseDown:
      case pce.MouseUp:
        h = h.replace("mouse", "pointer");
        break;
      case pce.TouchStart:
      case pce.TouchEnd:
        return;
    }
    l.push(Nme(h, p, e));
  }), NR(() => {
    l.forEach(d => d());
  });
}
function STv({
  scrollCb: t,
  doc: e,
  mirror: n,
  blockClass: i,
  blockSelector: r,
  unblockSelector: s,
  sampling: o
}) {
  const a = NR(h4i(NR(l => {
    const c = p4i(l);
    if (!c || sEe(c, i, r, s, !0)) return;
    const u = n.getId(c);
    if (c === e && e.defaultView) {
      const d = aTv(e.defaultView);
      t({
        id: u,
        x: d.left,
        y: d.top
      });
    } else t({
      id: u,
      x: c.scrollLeft,
      y: c.scrollTop
    });
  }), o.scroll || 100));
  return Nme("scroll", a, e);
}
function RRw({
  viewportResizeCb: t
}, {
  win: e
}) {
  let n = -1,
    i = -1;
  const r = NR(h4i(NR(() => {
    const s = lTv(),
      o = cTv();
    (n !== s || i !== o) && (t({
      width: Number(o),
      height: Number(s)
    }), n = s, i = o);
  }), 200));
  return Nme("resize", r, e);
}
function PRw({
  inputCb: t,
  doc: e,
  mirror: n,
  blockClass: i,
  blockSelector: r,
  unblockSelector: s,
  ignoreClass: o,
  ignoreSelector: a,
  maskInputOptions: l,
  maskInputFn: c,
  sampling: u,
  userTriggeredOnInput: d,
  maskTextClass: h,
  unmaskTextClass: p,
  maskTextSelector: f,
  unmaskTextSelector: g
}) {
  function _(I) {
    let A = p4i(I);
    const P = I.isTrusted,
      M = A && xJl(A.tagName);
    if (M === "OPTION" && (A = A.parentElement), !A || !M || vEv.indexOf(M) < 0 || sEe(A, i, r, s, !0)) return;
    const N = A;
    if (N.classList.contains(o) || a && N.matches(a)) return;
    const O = AJl(A);
    let U = ePs(N, M, O),
      j = !1;
    const $ = J2s({
        maskInputOptions: l,
        tagName: M,
        type: O
      }),
      H = n6n(A, h, f, p, g, $);
    (O === "radio" || O === "checkbox") && (j = A.checked), U = d4i({
      isMasked: H,
      element: A,
      value: U,
      maskInputFn: c
    }), b(A, d ? {
      text: U,
      isChecked: j,
      userTriggered: P
    } : {
      text: U,
      isChecked: j
    });
    const W = A.name;
    O === "radio" && W && j && e.querySelectorAll(`input[type="radio"][name="${W}"]`).forEach(z => {
      if (z !== A) {
        const K = d4i({
          isMasked: H,
          element: z,
          value: ePs(z, M, O),
          maskInputFn: c
        });
        b(z, d ? {
          text: K,
          isChecked: !j,
          userTriggered: !1
        } : {
          text: K,
          isChecked: !j
        });
      }
    });
  }
  function b(I, A) {
    const P = aec.get(I);
    if (!P || P.text !== A.text || P.isChecked !== A.isChecked) {
      aec.set(I, A);
      const M = n.getId(I);
      NR(t)({
        ...A,
        id: M
      });
    }
  }
  const S = (u.input === "last" ? ["change"] : ["input", "change"]).map(I => Nme(I, NR(_), e)),
    k = e.defaultView;
  if (!k) return () => {
    S.forEach(I => I());
  };
  const w = k.Object.getOwnPropertyDescriptor(k.HTMLInputElement.prototype, "value"),
    T = [[k.HTMLInputElement.prototype, "value"], [k.HTMLInputElement.prototype, "checked"], [k.HTMLSelectElement.prototype, "value"], [k.HTMLTextAreaElement.prototype, "value"], [k.HTMLSelectElement.prototype, "selectedIndex"], [k.HTMLOptionElement.prototype, "selected"]];
  return w && w.set && S.push(...T.map(I => oTv(I[0], I[1], {
    set() {
      NR(_)({
        target: this,
        isTrusted: !1
      });
    }
  }, !1, k))), NR(() => {
    S.forEach(I => I());
  });
}
function rPs(t) {
  const e = [];
  function n(i, r) {
    if (sPs("CSSGroupingRule") && i.parentRule instanceof CSSGroupingRule || sPs("CSSMediaRule") && i.parentRule instanceof CSSMediaRule || sPs("CSSSupportsRule") && i.parentRule instanceof CSSSupportsRule || sPs("CSSConditionRule") && i.parentRule instanceof CSSConditionRule) {
      const o = Array.from(i.parentRule.cssRules).indexOf(i);
      r.unshift(o);
    } else if (i.parentStyleSheet) {
      const o = Array.from(i.parentStyleSheet.cssRules).indexOf(i);
      r.unshift(o);
    }
    return r;
  }
  return n(t, e);
}
function ORt(t, e, n) {
  let i, r;
  return t ? (t.ownerNode ? i = e.getId(t.ownerNode) : r = n.getId(t), {
    styleId: r,
    id: i
  }) : {};
}
function MRw({
  styleSheetRuleCb: t,
  mirror: e,
  stylesheetManager: n
}, {
  win: i
}) {
  if (!i.CSSStyleSheet || !i.CSSStyleSheet.prototype) return () => {};
  const r = i.CSSStyleSheet.prototype.insertRule;
  i.CSSStyleSheet.prototype.insertRule = new Proxy(r, {
    apply: NR((u, d, h) => {
      const [p, f] = h,
        {
          id: g,
          styleId: _
        } = ORt(d, e, n.styleMirror);
      return (g && g !== -1 || _ && _ !== -1) && t({
        id: g,
        styleId: _,
        adds: [{
          rule: p,
          index: f
        }]
      }), u.apply(d, h);
    })
  });
  const s = i.CSSStyleSheet.prototype.deleteRule;
  i.CSSStyleSheet.prototype.deleteRule = new Proxy(s, {
    apply: NR((u, d, h) => {
      const [p] = h,
        {
          id: f,
          styleId: g
        } = ORt(d, e, n.styleMirror);
      return (f && f !== -1 || g && g !== -1) && t({
        id: f,
        styleId: g,
        removes: [{
          index: p
        }]
      }), u.apply(d, h);
    })
  });
  let o;
  i.CSSStyleSheet.prototype.replace && (o = i.CSSStyleSheet.prototype.replace, i.CSSStyleSheet.prototype.replace = new Proxy(o, {
    apply: NR((u, d, h) => {
      const [p] = h,
        {
          id: f,
          styleId: g
        } = ORt(d, e, n.styleMirror);
      return (f && f !== -1 || g && g !== -1) && t({
        id: f,
        styleId: g,
        replace: p
      }), u.apply(d, h);
    })
  }));
  let a;
  i.CSSStyleSheet.prototype.replaceSync && (a = i.CSSStyleSheet.prototype.replaceSync, i.CSSStyleSheet.prototype.replaceSync = new Proxy(a, {
    apply: NR((u, d, h) => {
      const [p] = h,
        {
          id: f,
          styleId: g
        } = ORt(d, e, n.styleMirror);
      return (f && f !== -1 || g && g !== -1) && t({
        id: f,
        styleId: g,
        replaceSync: p
      }), u.apply(d, h);
    })
  }));
  const l = {};
  oPs("CSSGroupingRule") ? l.CSSGroupingRule = i.CSSGroupingRule : (oPs("CSSMediaRule") && (l.CSSMediaRule = i.CSSMediaRule), oPs("CSSConditionRule") && (l.CSSConditionRule = i.CSSConditionRule), oPs("CSSSupportsRule") && (l.CSSSupportsRule = i.CSSSupportsRule));
  const c = {};
  return Object.entries(l).forEach(([u, d]) => {
    c[u] = {
      insertRule: d.prototype.insertRule,
      deleteRule: d.prototype.deleteRule
    }, d.prototype.insertRule = new Proxy(c[u].insertRule, {
      apply: NR((h, p, f) => {
        const [g, _] = f,
          {
            id: b,
            styleId: y
          } = ORt(p.parentStyleSheet, e, n.styleMirror);
        return (b && b !== -1 || y && y !== -1) && t({
          id: b,
          styleId: y,
          adds: [{
            rule: g,
            index: [...rPs(p), _ || 0]
          }]
        }), h.apply(p, f);
      })
    }), d.prototype.deleteRule = new Proxy(c[u].deleteRule, {
      apply: NR((h, p, f) => {
        const [g] = f,
          {
            id: _,
            styleId: b
          } = ORt(p.parentStyleSheet, e, n.styleMirror);
        return (_ && _ !== -1 || b && b !== -1) && t({
          id: _,
          styleId: b,
          removes: [{
            index: [...rPs(p), g]
          }]
        }), h.apply(p, f);
      })
    });
  }), NR(() => {
    i.CSSStyleSheet.prototype.insertRule = r, i.CSSStyleSheet.prototype.deleteRule = s, o && (i.CSSStyleSheet.prototype.replace = o), a && (i.CSSStyleSheet.prototype.replaceSync = a), Object.entries(l).forEach(([u, d]) => {
      d.prototype.insertRule = c[u].insertRule, d.prototype.deleteRule = c[u].deleteRule;
    });
  });
}