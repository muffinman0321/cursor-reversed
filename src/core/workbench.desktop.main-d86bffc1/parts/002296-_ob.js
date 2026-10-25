function _ob(e, t) {
  const {
      maskAllText: n,
      maskTextClass: i,
      unmaskTextClass: r,
      maskTextSelector: s,
      unmaskTextSelector: o,
      maskTextFn: a,
      maskInputOptions: c,
      maskInputFn: l,
      rootId: u
    } = t,
    h = e.parentNode && e.parentNode.tagName;
  let p = e.textContent;
  const g = h === "STYLE" ? !0 : void 0,
    f = h === "SCRIPT" ? !0 : void 0,
    v = h === "TEXTAREA" ? !0 : void 0;
  if (g && p) {
    try {
      e.nextSibling || e.previousSibling || e.parentNode.sheet?.cssRules && (p = Vpr(e.parentNode.sheet));
    } catch (y) {
      console.warn(`Cannot get CSS styles from text's parentNode. Error: ${y}`, e);
    }
    p = Kpr(p, Ypr(t.doc));
  }
  f && (p = "SCRIPT_PLACEHOLDER");
  const b = YZt(e, i, s, r, o, n);
  if (!g && !f && !v && p && b && (p = a ? a(p, e.parentElement) : p.replace(/[\S]/g, "*")), v && p && (c.textarea || b) && (p = l ? l(p, e.parentNode) : p.replace(/[\S]/g, "*")), h === "OPTION" && p) {
    const y = qpr({
      type: null,
      tagName: h,
      maskInputOptions: c
    });
    p = m$n({
      isMasked: YZt(e, i, s, r, o, y),
      element: e,
      value: p,
      maskInputFn: l
    });
  }
  return {
    type: R4.Text,
    textContent: p || "",
    isStyle: g,
    rootId: u
  };
}
function bob(e, t) {
  const {
      doc: n,
      blockClass: i,
      blockSelector: r,
      unblockSelector: s,
      inlineStylesheet: o,
      maskInputOptions: a = {},
      maskAttributeFn: c,
      maskInputFn: l,
      dataURLOptions: u = {},
      inlineImages: h,
      recordCanvas: p,
      keepIframeSrcFn: g,
      newlyAddedElement: f = !1,
      rootId: v,
      maskTextClass: b,
      unmaskTextClass: y,
      maskTextSelector: w,
      unmaskTextSelector: E,
      ignoreCSSAttributes: x
    } = t,
    A = hob(e, i, r, s),
    M = aob(e);
  let D = {};
  const L = e.attributes.length;
  for (let F = 0; F < L; F++) {
    const H = e.attributes[F];
    H.name && !vCp(M, H.name, H.value) && (D[H.name] = fCp(n, M, qZt(H.name), H.value, e, c, x));
  }
  if (M === "link" && o) {
    const F = Array.from(n.styleSheets).find(B => B.href === e.href);
    let H = null;
    F && (H = Vpr(F)), H && (D.rel = null, D.href = null, D.crossorigin = null, D._cssText = Kpr(H, F.href));
  }
  if (M === "style" && e.sheet && !(e.innerText || e.textContent || "").trim().length) {
    const F = Vpr(e.sheet);
    F && (D._cssText = Kpr(F, Ypr(n)));
  }
  if (M === "input" || M === "textarea" || M === "select" || M === "option") {
    const F = e,
      H = ZWo(F),
      B = zpr(F, XWo(M), H),
      G = F.checked;
    if (H !== "submit" && H !== "button" && B) {
      const j = YZt(F, b, w, y, E, qpr({
        type: H,
        tagName: XWo(M),
        maskInputOptions: a
      }));
      D.value = m$n({
        isMasked: j,
        element: F,
        value: B,
        maskInputFn: l
      });
    }
    G && (D.checked = G);
  }
  if (M === "option" && (e.selected && !a.select ? D.selected = !0 : delete D.selected), M === "canvas" && p) {
    if (e.__context === "2d") oob(e) || (D.rr_dataURL = e.toDataURL(u.type, u.quality));else if (!("__context" in e)) {
      const F = e.toDataURL(u.type, u.quality),
        H = n.createElement("canvas");
      H.width = e.width, H.height = e.height;
      const B = H.toDataURL(u.type, u.quality);
      F !== B && (D.rr_dataURL = F);
    }
  }
  if (M === "img" && h) {
    JZt || (JZt = n.createElement("canvas"), b0p = JZt.getContext("2d"));
    const F = e,
      H = F.currentSrc || F.getAttribute("src") || "<unknown-src>",
      B = F.crossOrigin,
      G = () => {
        F.removeEventListener("load", G);
        try {
          JZt.width = F.naturalWidth, JZt.height = F.naturalHeight, b0p.drawImage(F, 0, 0), D.rr_dataURL = JZt.toDataURL(u.type, u.quality);
        } catch (j) {
          if (F.crossOrigin !== "anonymous") {
            F.crossOrigin = "anonymous", F.complete && F.naturalWidth !== 0 ? G() : F.addEventListener("load", G);
            return;
          } else console.warn(`Cannot inline img src=${H}! Error: ${j}`);
        }
        F.crossOrigin === "anonymous" && (B ? D.crossOrigin = B : F.removeAttribute("crossorigin"));
      };
    F.complete && F.naturalWidth !== 0 ? G() : F.addEventListener("load", G);
  }
  if ((M === "audio" || M === "video") && (D.rr_mediaState = e.paused ? "paused" : "played", D.rr_mediaCurrentTime = e.currentTime), f || (e.scrollLeft && (D.rr_scrollLeft = e.scrollLeft), e.scrollTop && (D.rr_scrollTop = e.scrollTop)), A) {
    const {
      width: F,
      height: H
    } = e.getBoundingClientRect();
    D = {
      class: D.class,
      rr_width: `${F}px`,
      rr_height: `${H}px`
    };
  }
  M === "iframe" && !g(D.src) && (!A && !gCp(e) && (D.rr_src = D.src), delete D.src);
  let O;
  try {
    customElements.get(M) && (O = !0);
  } catch {}
  return {
    type: R4.Element,
    tagName: M,
    attributes: D,
    childNodes: [],
    isSVG: dob(e) || void 0,
    needBlock: A,
    rootId: v,
    isCustom: O
  };
}
function GN(e) {
  return e == null ? "" : e.toLowerCase();
}
function yob(e, t) {
  if (t.comment && e.type === R4.Comment) return !0;
  if (e.type === R4.Element) {
    if (t.script && (e.tagName === "script" || e.tagName === "link" && (e.attributes.rel === "preload" || e.attributes.rel === "modulepreload") || e.tagName === "link" && e.attributes.rel === "prefetch" && typeof e.attributes.href == "string" && hCp(e.attributes.href) === "js")) return !0;
    if (t.headFavicon && (e.tagName === "link" && e.attributes.rel === "shortcut icon" || e.tagName === "meta" && (GN(e.attributes.name).match(/^msapplication-tile(image|color)$/) || GN(e.attributes.name) === "application-name" || GN(e.attributes.rel) === "icon" || GN(e.attributes.rel) === "apple-touch-icon" || GN(e.attributes.rel) === "shortcut icon"))) return !0;
    if (e.tagName === "meta") {
      if (t.headMetaDescKeywords && GN(e.attributes.name).match(/^description|keywords$/)) return !0;
      if (t.headMetaSocial && (GN(e.attributes.property).match(/^(og|twitter|fb):/) || GN(e.attributes.name).match(/^(og|twitter):/) || GN(e.attributes.name) === "pinterest")) return !0;
      if (t.headMetaRobots && (GN(e.attributes.name) === "robots" || GN(e.attributes.name) === "googlebot" || GN(e.attributes.name) === "bingbot")) return !0;
      if (t.headMetaHttpEquiv && e.attributes["http-equiv"] !== void 0) return !0;
      if (t.headMetaAuthorship && (GN(e.attributes.name) === "author" || GN(e.attributes.name) === "generator" || GN(e.attributes.name) === "framework" || GN(e.attributes.name) === "publisher" || GN(e.attributes.name) === "progid" || GN(e.attributes.property).match(/^article:/) || GN(e.attributes.property).match(/^product:/))) return !0;
      if (t.headMetaVerification && (GN(e.attributes.name) === "google-site-verification" || GN(e.attributes.name) === "yandex-verification" || GN(e.attributes.name) === "csrf-token" || GN(e.attributes.name) === "p:domain_verify" || GN(e.attributes.name) === "verify-v1" || GN(e.attributes.name) === "verification" || GN(e.attributes.name) === "shopify-checkout-api-token")) return !0;
    }
  }
  return !1;
}
function XZt(e, t) {
  const {
    doc: n,
    mirror: i,
    blockClass: r,
    blockSelector: s,
    unblockSelector: o,
    maskAllText: a,
    maskTextClass: c,
    unmaskTextClass: l,
    maskTextSelector: u,
    unmaskTextSelector: h,
    skipChild: p = !1,
    inlineStylesheet: g = !0,
    maskInputOptions: f = {},
    maskAttributeFn: v,
    maskTextFn: b,
    maskInputFn: y,
    slimDOMOptions: w,
    dataURLOptions: E = {},
    inlineImages: x = !1,
    recordCanvas: A = !1,
    onSerialize: M,
    onIframeLoad: D,
    iframeLoadTimeout: L = 5e3,
    onBlockedImageLoad: O,
    onStylesheetLoad: F,
    stylesheetLoadTimeout: H = 5e3,
    keepIframeSrcFn: B = () => !1,
    newlyAddedElement: G = !1,
    ignoreCSSAttributes: j
  } = t;
  let {
    preserveWhiteSpace: q = !0
  } = t;
  const z = fob(e, {
    doc: n,
    mirror: i,
    blockClass: r,
    blockSelector: s,
    maskAllText: a,
    unblockSelector: o,
    maskTextClass: c,
    unmaskTextClass: l,
    maskTextSelector: u,
    unmaskTextSelector: h,
    inlineStylesheet: g,
    maskInputOptions: f,
    maskAttributeFn: v,
    maskTextFn: b,
    maskInputFn: y,
    dataURLOptions: E,
    inlineImages: x,
    recordCanvas: A,
    keepIframeSrcFn: B,
    newlyAddedElement: G,
    ignoreCSSAttributes: j
  });
  if (!z) return console.warn(e, "not serialized"), null;
  let Y;
  i.hasNode(e) ? Y = i.getId(e) : yob(z, w) || !q && z.type === R4.Text && !z.isStyle && !z.textContent.replace(/^\s+|\s+$/gm, "").length ? Y = QZt : Y = JWo();
  const Z = Object.assign(z, {
    id: Y
  });
  if (i.add(e, Z), Y === QZt) return null;
  M && M(e);
  let X = !p;
  if (Z.type === R4.Element) {
    X = X && !Z.needBlock;
    const K = e.shadowRoot;
    K && p$n(K) && (Z.isShadowHost = !0);
  }
  if ((Z.type === R4.Document || Z.type === R4.Element) && X) {
    w.headWhitespace && Z.type === R4.Element && Z.tagName === "head" && (q = !1);
    const K = {
        doc: n,
        mirror: i,
        blockClass: r,
        blockSelector: s,
        maskAllText: a,
        unblockSelector: o,
        maskTextClass: c,
        unmaskTextClass: l,
        maskTextSelector: u,
        unmaskTextSelector: h,
        skipChild: p,
        inlineStylesheet: g,
        maskInputOptions: f,
        maskAttributeFn: v,
        maskTextFn: b,
        maskInputFn: y,
        slimDOMOptions: w,
        dataURLOptions: E,
        inlineImages: x,
        recordCanvas: A,
        preserveWhiteSpace: q,
        onSerialize: M,
        onIframeLoad: D,
        iframeLoadTimeout: L,
        onBlockedImageLoad: O,
        onStylesheetLoad: F,
        stylesheetLoadTimeout: H,
        keepIframeSrcFn: B,
        ignoreCSSAttributes: j
      },
      Q = e.childNodes ? Array.from(e.childNodes) : [];
    for (const te of Q) {
      const ee = XZt(te, K);
      ee && Z.childNodes.push(ee);
    }
    if (Qsb(e) && e.shadowRoot) for (const te of Array.from(e.shadowRoot.childNodes)) {
      const ee = XZt(te, K);
      ee && (p$n(e.shadowRoot) && (ee.isShadow = !0), Z.childNodes.push(ee));
    }
  }
  if (e.parentNode && h$n(e.parentNode) && p$n(e.parentNode) && (Z.isShadow = !0), Z.type === R4.Element && Z.tagName === "iframe" && !Z.needBlock && mob(e, () => {
    const K = gCp(e);
    if (K && D) {
      const Q = XZt(K, {
        doc: K,
        mirror: i,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        maskAllText: a,
        maskTextClass: c,
        unmaskTextClass: l,
        maskTextSelector: u,
        unmaskTextSelector: h,
        skipChild: !1,
        inlineStylesheet: g,
        maskInputOptions: f,
        maskAttributeFn: v,
        maskTextFn: b,
        maskInputFn: y,
        slimDOMOptions: w,
        dataURLOptions: E,
        inlineImages: x,
        recordCanvas: A,
        preserveWhiteSpace: q,
        onSerialize: M,
        onIframeLoad: D,
        iframeLoadTimeout: L,
        onStylesheetLoad: F,
        stylesheetLoadTimeout: H,
        keepIframeSrcFn: B,
        ignoreCSSAttributes: j
      });
      Q && D(e, Q);
    }
  }, L), Z.type === R4.Element && Z.tagName === "img" && !e.complete && Z.needBlock) {
    const K = e,
      Q = () => {
        if (K.isConnected && !K.complete && O) try {
          const te = K.getBoundingClientRect();
          te.width > 0 && te.height > 0 && O(K, Z, te);
        } catch {}
        K.removeEventListener("load", Q);
      };
    K.isConnected && K.addEventListener("load", Q);
  }
  return Z.type === R4.Element && Z.tagName === "link" && typeof Z.attributes.rel == "string" && (Z.attributes.rel === "stylesheet" || Z.attributes.rel === "preload" && typeof Z.attributes.href == "string" && hCp(Z.attributes.href) === "css") && gob(e, () => {
    if (F) {
      const K = XZt(e, {
        doc: n,
        mirror: i,
        blockClass: r,
        blockSelector: s,
        unblockSelector: o,
        maskAllText: a,
        maskTextClass: c,
        unmaskTextClass: l,
        maskTextSelector: u,
        unmaskTextSelector: h,
        skipChild: !1,
        inlineStylesheet: g,
        maskInputOptions: f,
        maskAttributeFn: v,
        maskTextFn: b,
        maskInputFn: y,
        slimDOMOptions: w,
        dataURLOptions: E,
        inlineImages: x,
        recordCanvas: A,
        preserveWhiteSpace: q,
        onSerialize: M,
        onIframeLoad: D,
        iframeLoadTimeout: L,
        onStylesheetLoad: F,
        stylesheetLoadTimeout: H,
        keepIframeSrcFn: B,
        ignoreCSSAttributes: j
      });
      K && F(e, K);
    }
  }, H), Z.type === R4.Element && delete Z.needBlock, Z;
}
function Sob(e, t) {
  const {
    mirror: n = new kGo(),
    blockClass: i = "rr-block",
    blockSelector: r = null,
    unblockSelector: s = null,
    maskAllText: o = !1,
    maskTextClass: a = "rr-mask",
    unmaskTextClass: c = null,
    maskTextSelector: l = null,
    unmaskTextSelector: u = null,
    inlineStylesheet: h = !0,
    inlineImages: p = !1,
    recordCanvas: g = !1,
    maskAllInputs: f = !1,
    maskAttributeFn: v,
    maskTextFn: b,
    maskInputFn: y,
    slimDOM: w = !1,
    dataURLOptions: E,
    preserveWhiteSpace: x,
    onSerialize: A,
    onIframeLoad: M,
    iframeLoadTimeout: D,
    onBlockedImageLoad: L,
    onStylesheetLoad: O,
    stylesheetLoadTimeout: F,
    keepIframeSrcFn: H = () => !1,
    ignoreCSSAttributes: B = new Set([])
  } = t || {};
  return XZt(e, {
    doc: e,
    mirror: n,
    blockClass: i,
    blockSelector: r,
    unblockSelector: s,
    maskAllText: o,
    maskTextClass: a,
    unmaskTextClass: c,
    maskTextSelector: l,
    unmaskTextSelector: u,
    skipChild: !1,
    inlineStylesheet: h,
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
    maskAttributeFn: v,
    maskTextFn: b,
    maskInputFn: y,
    slimDOMOptions: w === !0 || w === "all" ? {
      script: !0,
      comment: !0,
      headFavicon: !0,
      headWhitespace: !0,
      headMetaDescKeywords: w === "all",
      headMetaSocial: !0,
      headMetaRobots: !0,
      headMetaHttpEquiv: !0,
      headMetaAuthorship: !0,
      headMetaVerification: !0
    } : w === !1 ? {} : w,
    dataURLOptions: E,
    inlineImages: p,
    recordCanvas: g,
    preserveWhiteSpace: x,
    onSerialize: A,
    onIframeLoad: M,
    iframeLoadTimeout: D,
    onBlockedImageLoad: L,
    onStylesheetLoad: O,
    stylesheetLoadTimeout: F,
    keepIframeSrcFn: H,
    newlyAddedElement: !1,
    ignoreCSSAttributes: B
  });
}
function vne(e, t, n = document) {
  const i = {
    capture: !0,
    passive: !0
  };
  return n.addEventListener(e, t, i), () => n.removeEventListener(e, t, i);
}
function g$n(e, t, n = {}) {
  let i = null,
    r = 0;
  return function (...s) {
    const o = Date.now();
    !r && n.leading === !1 && (r = o);
    const a = t - (o - r),
      c = this;
    a <= 0 || a > t ? (i && (Iob(i), i = null), r = o, e.apply(c, s)) : !i && n.trailing !== !1 && (i = Xpr(() => {
      r = n.leading === !1 ? 0 : Date.now(), i = null, e.apply(c, s);
    }, a));
  };
}
function _Cp(e, t, n, i, r = window) {
  const s = r.Object.getOwnPropertyDescriptor(e, t);
  return r.Object.defineProperty(e, t, i ? n : {
    set(o) {
      Xpr(() => {
        n.set.call(this, o);
      }, 0), s && s.set && s.set.call(this, o);
    }
  }), () => _Cp(e, t, s || {}, !0);
}
function eGo(e, t, n) {
  try {
    if (!(t in e)) return () => {};
    const i = e[t],
      r = n(i);
    return typeof r == "function" && (r.prototype = r.prototype || {}, Object.defineProperties(r, {
      __rrweb_original__: {
        enumerable: !1,
        value: i
      }
    })), e[t] = r, () => {
      e[t] = i;
    };
  } catch {
    return () => {};
  }
}
function bCp(e) {
  const t = e.document;
  return {
    left: t.scrollingElement ? t.scrollingElement.scrollLeft : e.pageXOffset !== void 0 ? e.pageXOffset : t?.documentElement.scrollLeft || t?.body?.parentElement?.scrollLeft || t?.body?.scrollLeft || 0,
    top: t.scrollingElement ? t.scrollingElement.scrollTop : e.pageYOffset !== void 0 ? e.pageYOffset : t?.documentElement.scrollTop || t?.body?.parentElement?.scrollTop || t?.body?.scrollTop || 0
  };
}
function yCp() {
  return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight;
}
function SCp() {
  return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth;
}
function kCp(e) {
  if (!e) return null;
  try {
    return e.nodeType === e.ELEMENT_NODE ? e : e.parentElement;
  } catch {
    return null;
  }
}
function Bpe(e, t, n, i, r) {
  if (!e) return !1;
  const s = kCp(e);
  if (!s) return !1;
  const o = KZt(t, n);
  if (!r) {
    const l = i && s.matches(i);
    return o(s) && !l;
  }
  const a = uIt(s, o);
  let c = -1;
  return a < 0 ? !1 : (i && (c = uIt(s, KZt(null, i))), a > -1 && c < 0 ? !0 : a < c);
}
function kob(e, t) {
  return t.getId(e) !== -1;
}
function tGo(e, t) {
  return t.getId(e) === QZt;
}
function wCp(e, t) {
  if (h$n(e)) return !1;
  const n = t.getId(e);
  return t.has(n) ? e.parentNode && e.parentNode.nodeType === e.DOCUMENT_NODE ? !1 : e.parentNode ? wCp(e.parentNode, t) : !0 : !0;
}
function nGo(e) {
  return !!e.changedTouches;
}
function wob(e = window) {
  "NodeList" in e && !e.NodeList.prototype.forEach && (e.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in e && !e.DOMTokenList.prototype.forEach && (e.DOMTokenList.prototype.forEach = Array.prototype.forEach), Node.prototype.contains || (Node.prototype.contains = (...t) => {
    let n = t[0];
    if (!(0 in t)) throw new TypeError("1 argument is required");
    do if (this === n) return !0; while (n = n && n.parentNode);
    return !1;
  });
}
function CCp(e, t) {
  return !!(e.nodeName === "IFRAME" && t.getMeta(e));
}
function TCp(e, t) {
  return !!(e.nodeName === "LINK" && e.nodeType === e.ELEMENT_NODE && e.getAttribute && e.getAttribute("rel") === "stylesheet" && t.getMeta(e));
}
function iGo(e) {
  return !!e?.shadowRoot;
}
function ECp(e) {
  let t = null;
  return e.getRootNode?.()?.nodeType === Node.DOCUMENT_FRAGMENT_NODE && e.getRootNode().host && (t = e.getRootNode().host), t;
}
function Cob(e) {
  let t = e,
    n;
  for (; n = ECp(t);) t = n;
  return t;
}
function Tob(e) {
  const t = e.ownerDocument;
  if (!t) return !1;
  const n = Cob(e);
  return t.contains(n);
}
function ICp(e) {
  const t = e.ownerDocument;
  return t ? t.contains(e) || Tob(e) : !1;
}
function rGo(e) {
  const t = IGo[e];
  if (t) return t;
  const n = window.document;
  let i = window[e];
  if (n && typeof n.createElement == "function") try {
    const r = n.createElement("iframe");
    r.hidden = !0, n.head.appendChild(r);
    const s = r.contentWindow;
    s && s[e] && (i = s[e]), n.head.removeChild(r);
  } catch {}
  return IGo[e] = i.bind(window);
}
function Eob(...e) {
  return rGo("requestAnimationFrame")(...e);
}
function Xpr(...e) {
  return rGo("setTimeout")(...e);
}
function Iob(...e) {
  return rGo("clearTimeout")(...e);
}
function sGo(e) {
  try {
    return e.contentDocument;
  } catch {}
}
function xob(e) {
  try {
    return e.contentWindow;
  } catch {}
}
function xCp(e) {
  return "__ln" in e;
}
function oGo(e, t) {
  e.delete(t), t.childNodes?.forEach(n => oGo(e, n));
}
function ACp(e, t, n) {
  return e.length === 0 ? !1 : Aob(e, t, n);
}
function Aob(e, t, n) {
  let i = t.parentNode;
  for (; i;) {
    const r = n.getId(i);
    if (e.some(s => s.id === r)) return !0;
    i = i.parentNode;
  }
  return !1;
}
function RCp(e, t) {
  return e.size === 0 ? !1 : MCp(e, t);
}
function MCp(e, t) {
  const {
    parentNode: n
  } = t;
  return n ? e.has(n) ? !0 : MCp(e, n) : !1;
}
function Rob(e) {
  k$n = e;
}
function Mob() {
  k$n = void 0;
}
function f$n(e) {
  try {
    if ("composedPath" in e) {
      const t = e.composedPath();
      if (t.length) return t[0];
    } else if ("path" in e && e.path.length) return e.path[0];
  } catch {}
  return e && e.target;
}
function DCp(e, t) {
  const n = new x0p();
  Rst.push(n), n.init(e);
  let i = window.MutationObserver || window.__rrMutationObserver;
  const r = window?.Zone?.__symbol__?.("MutationObserver");
  r && window[r] && (i = window[r]);
  const s = new i(hE(o => {
    e.onMutation && e.onMutation(o) === !1 || n.processMutations.bind(n)(o);
  }));
  return s.observe(t, {
    attributes: !0,
    attributeOldValue: !0,
    characterData: !0,
    characterDataOldValue: !0,
    childList: !0,
    subtree: !0
  }), s;
}
function Dob({
  mousemoveCb: e,
  sampling: t,
  doc: n,
  mirror: i
}) {
  if (t.mousemove === !1) return () => {};
  const r = typeof t.mousemove == "number" ? t.mousemove : 50,
    s = typeof t.mousemoveCallback == "number" ? t.mousemoveCallback : 500;
  let o = [],
    a;
  const c = g$n(hE(h => {
      const p = Date.now() - a;
      e(o.map(g => (g.timeOffset -= p, g)), h), o = [], a = null;
    }), s),
    l = hE(g$n(hE(h => {
      const p = f$n(h),
        {
          clientX: g,
          clientY: f
        } = nGo(h) ? h.changedTouches[0] : h;
      a || (a = S$n()), o.push({
        x: g,
        y: f,
        id: i.getId(p),
        timeOffset: S$n() - a
      }), c(typeof DragEvent < "u" && h instanceof DragEvent ? AS.Drag : h instanceof MouseEvent ? AS.MouseMove : AS.TouchMove);
    }), r, {
      trailing: !1
    })),
    u = [vne("mousemove", l, n), vne("touchmove", l, n), vne("drag", l, n)];
  return hE(() => {
    u.forEach(h => h());
  });
}
function Pob({
  mouseInteractionCb: e,
  doc: t,
  mirror: n,
  blockClass: i,
  blockSelector: r,
  unblockSelector: s,
  sampling: o
}) {
  if (o.mouseInteraction === !1) return () => {};
  const a = o.mouseInteraction === !0 || o.mouseInteraction === void 0 ? {} : o.mouseInteraction,
    c = [];
  let l = null;
  const u = h => p => {
    const g = f$n(p);
    if (Bpe(g, i, r, s, !0)) return;
    let f = null,
      v = h;
    if ("pointerType" in p) {
      switch (p.pointerType) {
        case "mouse":
          f = $2e.Mouse;
          break;
        case "touch":
          f = $2e.Touch;
          break;
        case "pen":
          f = $2e.Pen;
          break;
      }
      f === $2e.Touch ? dQ[h] === dQ.MouseDown ? v = "TouchStart" : dQ[h] === dQ.MouseUp && (v = "TouchEnd") : $2e.Pen;
    } else nGo(p) && (f = $2e.Touch);
    f !== null ? (l = f, (v.startsWith("Touch") && f === $2e.Touch || v.startsWith("Mouse") && f === $2e.Mouse) && (f = null)) : dQ[h] === dQ.Click && (f = l, l = null);
    const b = nGo(p) ? p.changedTouches[0] : p;
    if (!b) return;
    const y = n.getId(g),
      {
        clientX: w,
        clientY: E
      } = b;
    hE(e)({
      type: dQ[v],
      id: y,
      x: w,
      y: E,
      ...(f !== null && {
        pointerType: f
      })
    });
  };
  return Object.keys(dQ).filter(h => Number.isNaN(Number(h)) && !h.endsWith("_Departed") && a[h] !== !1).forEach(h => {
    let p = qZt(h);
    const g = u(h);
    if (window.PointerEvent) switch (dQ[h]) {
      case dQ.MouseDown:
      case dQ.MouseUp:
        p = p.replace("mouse", "pointer");
        break;
      case dQ.TouchStart:
      case dQ.TouchEnd:
        return;
    }
    c.push(vne(p, g, t));
  }), hE(() => {
    c.forEach(h => h());
  });
}
function PCp({
  scrollCb: e,
  doc: t,
  mirror: n,
  blockClass: i,
  blockSelector: r,
  unblockSelector: s,
  sampling: o
}) {
  const a = hE(g$n(hE(c => {
    const l = f$n(c);
    if (!l || Bpe(l, i, r, s, !0)) return;
    const u = n.getId(l);
    if (l === t && t.defaultView) {
      const h = bCp(t.defaultView);
      e({
        id: u,
        x: h.left,
        y: h.top
      });
    } else e({
      id: u,
      x: l.scrollLeft,
      y: l.scrollTop
    });
  }), o.scroll || 100));
  return vne("scroll", a, t);
}
function Lob({
  viewportResizeCb: e
}, {
  win: t
}) {
  let n = -1,
    i = -1;
  const r = hE(g$n(hE(() => {
    const s = yCp(),
      o = SCp();
    (n !== s || i !== o) && (e({
      width: Number(o),
      height: Number(s)
    }), n = s, i = o);
  }), 200));
  return vne("resize", r, t);
}
function Nob({
  inputCb: e,
  doc: t,
  mirror: n,
  blockClass: i,
  blockSelector: r,
  unblockSelector: s,
  ignoreClass: o,
  ignoreSelector: a,
  maskInputOptions: c,
  maskInputFn: l,
  sampling: u,
  userTriggeredOnInput: h,
  maskTextClass: p,
  unmaskTextClass: g,
  maskTextSelector: f,
  unmaskTextSelector: v
}) {
  function b(D) {
    let L = f$n(D);
    const O = D.isTrusted,
      F = L && XWo(L.tagName);
    if (F === "OPTION" && (L = L.parentElement), !L || !F || A0p.indexOf(F) < 0 || Bpe(L, i, r, s, !0)) return;
    const H = L;
    if (H.classList.contains(o) || a && H.matches(a)) return;
    const B = ZWo(L);
    let G = zpr(H, F, B),
      j = !1;
    const q = qpr({
        maskInputOptions: c,
        tagName: F,
        type: B
      }),
      z = YZt(L, p, f, g, v, q);
    (B === "radio" || B === "checkbox") && (j = L.checked), G = m$n({
      isMasked: z,
      element: L,
      value: G,
      maskInputFn: l
    }), y(L, h ? {
      text: G,
      isChecked: j,
      userTriggered: O
    } : {
      text: G,
      isChecked: j
    });
    const Y = L.name;
    B === "radio" && Y && j && t.querySelectorAll(`input[type="radio"][name="${Y}"]`).forEach(Z => {
      if (Z !== L) {
        const X = m$n({
          isMasked: z,
          element: Z,
          value: zpr(Z, F, B),
          maskInputFn: l
        });
        y(Z, h ? {
          text: X,
          isChecked: !j,
          userTriggered: !1
        } : {
          text: X,
          isChecked: !j
        });
      }
    });
  }
  function y(D, L) {
    const O = AGo.get(D);
    if (!O || O.text !== L.text || O.isChecked !== L.isChecked) {
      AGo.set(D, L);
      const F = n.getId(D);
      hE(e)({
        ...L,
        id: F
      });
    }
  }
  const E = (u.input === "last" ? ["change"] : ["input", "change"]).map(D => vne(D, hE(b), t)),
    x = t.defaultView;
  if (!x) return () => {
    E.forEach(D => D());
  };
  const A = x.Object.getOwnPropertyDescriptor(x.HTMLInputElement.prototype, "value"),
    M = [[x.HTMLInputElement.prototype, "value"], [x.HTMLInputElement.prototype, "checked"], [x.HTMLSelectElement.prototype, "value"], [x.HTMLTextAreaElement.prototype, "value"], [x.HTMLSelectElement.prototype, "selectedIndex"], [x.HTMLOptionElement.prototype, "selected"]];
  return A && A.set && E.push(...M.map(D => _Cp(D[0], D[1], {
    set() {
      hE(b)({
        target: this,
        isTrusted: !1
      });
    }
  }, !1, x))), hE(() => {
    E.forEach(D => D());
  });
}
function Zpr(e) {
  const t = [];
  function n(i, r) {
    if (Qpr("CSSGroupingRule") && i.parentRule instanceof CSSGroupingRule || Qpr("CSSMediaRule") && i.parentRule instanceof CSSMediaRule || Qpr("CSSSupportsRule") && i.parentRule instanceof CSSSupportsRule || Qpr("CSSConditionRule") && i.parentRule instanceof CSSConditionRule) {
      const o = Array.from(i.parentRule.cssRules).indexOf(i);
      r.unshift(o);
    } else if (i.parentStyleSheet) {
      const o = Array.from(i.parentStyleSheet.cssRules).indexOf(i);
      r.unshift(o);
    }
    return r;
  }
  return n(e, t);
}
function xst(e, t, n) {
  let i, r;
  return e ? (e.ownerNode ? i = t.getId(e.ownerNode) : r = n.getId(e), {
    styleId: r,
    id: i
  }) : {};
}
function Oob({
  styleSheetRuleCb: e,
  mirror: t,
  stylesheetManager: n
}, {
  win: i
}) {
  if (!i.CSSStyleSheet || !i.CSSStyleSheet.prototype) return () => {};
  const r = i.CSSStyleSheet.prototype.insertRule;
  i.CSSStyleSheet.prototype.insertRule = new Proxy(r, {
    apply: hE((u, h, p) => {
      const [g, f] = p,
        {
          id: v,
          styleId: b
        } = xst(h, t, n.styleMirror);
      return (v && v !== -1 || b && b !== -1) && e({
        id: v,
        styleId: b,
        adds: [{
          rule: g,
          index: f
        }]
      }), u.apply(h, p);
    })
  });
  const s = i.CSSStyleSheet.prototype.deleteRule;
  i.CSSStyleSheet.prototype.deleteRule = new Proxy(s, {
    apply: hE((u, h, p) => {
      const [g] = p,
        {
          id: f,
          styleId: v
        } = xst(h, t, n.styleMirror);
      return (f && f !== -1 || v && v !== -1) && e({
        id: f,
        styleId: v,
        removes: [{
          index: g
        }]
      }), u.apply(h, p);
    })
  });
  let o;
  i.CSSStyleSheet.prototype.replace && (o = i.CSSStyleSheet.prototype.replace, i.CSSStyleSheet.prototype.replace = new Proxy(o, {
    apply: hE((u, h, p) => {
      const [g] = p,
        {
          id: f,
          styleId: v
        } = xst(h, t, n.styleMirror);
      return (f && f !== -1 || v && v !== -1) && e({
        id: f,
        styleId: v,
        replace: g
      }), u.apply(h, p);
    })
  }));
  let a;
  i.CSSStyleSheet.prototype.replaceSync && (a = i.CSSStyleSheet.prototype.replaceSync, i.CSSStyleSheet.prototype.replaceSync = new Proxy(a, {
    apply: hE((u, h, p) => {
      const [g] = p,
        {
          id: f,
          styleId: v
        } = xst(h, t, n.styleMirror);
      return (f && f !== -1 || v && v !== -1) && e({
        id: f,
        styleId: v,
        replaceSync: g
      }), u.apply(h, p);
    })
  }));
  const c = {};
  Jpr("CSSGroupingRule") ? c.CSSGroupingRule = i.CSSGroupingRule : (Jpr("CSSMediaRule") && (c.CSSMediaRule = i.CSSMediaRule), Jpr("CSSConditionRule") && (c.CSSConditionRule = i.CSSConditionRule), Jpr("CSSSupportsRule") && (c.CSSSupportsRule = i.CSSSupportsRule));
  const l = {};
  return Object.entries(c).forEach(([u, h]) => {
    l[u] = {
      insertRule: h.prototype.insertRule,
      deleteRule: h.prototype.deleteRule
    }, h.prototype.insertRule = new Proxy(l[u].insertRule, {
      apply: hE((p, g, f) => {
        const [v, b] = f,
          {
            id: y,
            styleId: w
          } = xst(g.parentStyleSheet, t, n.styleMirror);
        return (y && y !== -1 || w && w !== -1) && e({
          id: y,
          styleId: w,
          adds: [{
            rule: v,
            index: [...Zpr(g), b || 0]
          }]
        }), p.apply(g, f);
      })
    }), h.prototype.deleteRule = new Proxy(l[u].deleteRule, {
      apply: hE((p, g, f) => {
        const [v] = f,
          {
            id: b,
            styleId: y
          } = xst(g.parentStyleSheet, t, n.styleMirror);
        return (b && b !== -1 || y && y !== -1) && e({
          id: b,
          styleId: y,
          removes: [{
            index: [...Zpr(g), v]
          }]
        }), p.apply(g, f);
      })
    });
  }), hE(() => {
    i.CSSStyleSheet.prototype.insertRule = r, i.CSSStyleSheet.prototype.deleteRule = s, o && (i.CSSStyleSheet.prototype.replace = o), a && (i.CSSStyleSheet.prototype.replaceSync = a), Object.entries(c).forEach(([u, h]) => {
      h.prototype.insertRule = l[u].insertRule, h.prototype.deleteRule = l[u].deleteRule;
    });
  });
}
function LCp({
  mirror: e,
  stylesheetManager: t
}, n) {
  let i = null;
  n.nodeName === "#document" ? i = e.getId(n) : i = e.getId(n.host);
  const r = n.nodeName === "#document" ? n.defaultView?.Document : n.ownerDocument?.defaultView?.ShadowRoot,
    s = r?.prototype ? Object.getOwnPropertyDescriptor(r?.prototype, "adoptedStyleSheets") : void 0;
  return i === null || i === -1 || !r || !s ? () => {} : (Object.defineProperty(n, "adoptedStyleSheets", {
    configurable: s.configurable,
    enumerable: s.enumerable,
    get() {
      return s.get?.call(this);
    },
    set(o) {
      const a = s.set?.call(this, o);
      if (i !== null && i !== -1) try {
        t.adoptStyleSheets(o, i);
      } catch {}
      return a;
    }
  }), hE(() => {
    Object.defineProperty(n, "adoptedStyleSheets", {
      configurable: s.configurable,
      enumerable: s.enumerable,
      get: s.get,
      set: s.set
    });
  }));
}
function Fob({
  styleDeclarationCb: e,
  mirror: t,
  ignoreCSSAttributes: n,
  stylesheetManager: i
}, {
  win: r
}) {
  const s = r.CSSStyleDeclaration.prototype.setProperty;
  r.CSSStyleDeclaration.prototype.setProperty = new Proxy(s, {
    apply: hE((a, c, l) => {
      const [u, h, p] = l;
      if (n.has(u)) return s.apply(c, [u, h, p]);
      const {
        id: g,
        styleId: f
      } = xst(c.parentRule?.parentStyleSheet, t, i.styleMirror);
      return (g && g !== -1 || f && f !== -1) && e({
        id: g,
        styleId: f,
        set: {
          property: u,
          value: h,
          priority: p
        },
        index: Zpr(c.parentRule)
      }), a.apply(c, l);
    })
  });
  const o = r.CSSStyleDeclaration.prototype.removeProperty;
  return r.CSSStyleDeclaration.prototype.removeProperty = new Proxy(o, {
    apply: hE((a, c, l) => {
      const [u] = l;
      if (n.has(u)) return o.apply(c, [u]);
      const {
        id: h,
        styleId: p
      } = xst(c.parentRule?.parentStyleSheet, t, i.styleMirror);
      return (h && h !== -1 || p && p !== -1) && e({
        id: h,
        styleId: p,
        remove: {
          property: u
        },
        index: Zpr(c.parentRule)
      }), a.apply(c, l);
    })
  }), hE(() => {
    r.CSSStyleDeclaration.prototype.setProperty = s, r.CSSStyleDeclaration.prototype.removeProperty = o;
  });
}
function Bob({
  mediaInteractionCb: e,
  blockClass: t,
  blockSelector: n,
  unblockSelector: i,
  mirror: r,
  sampling: s,
  doc: o
}) {
  const a = hE(l => g$n(hE(u => {
      const h = f$n(u);
      if (!h || Bpe(h, t, n, i, !0)) return;
      const {
        currentTime: p,
        volume: g,
        muted: f,
        playbackRate: v
      } = h;
      e({
        type: l,
        id: r.getId(h),
        currentTime: p,
        volume: g,
        muted: f,
        playbackRate: v
      });
    }), s.media || 500)),
    c = [vne("play", a(hIt.Play), o), vne("pause", a(hIt.Pause), o), vne("seeked", a(hIt.Seeked), o), vne("volumechange", a(hIt.VolumeChange), o), vne("ratechange", a(hIt.RateChange), o)];
  return hE(() => {
    c.forEach(l => l());
  });
}
function Uob({
  fontCb: e,
  doc: t
}) {
  const n = t.defaultView;
  if (!n) return () => {};
  const i = [],
    r = new WeakMap(),
    s = n.FontFace;
  n.FontFace = function (c, l, u) {
    const h = new s(c, l, u);
    return r.set(h, {
      family: c,
      buffer: typeof l != "string",
      descriptors: u,
      fontSource: typeof l == "string" ? l : JSON.stringify(Array.from(new Uint8Array(l)))
    }), h;
  };
  const o = eGo(t.fonts, "add", function (a) {
    return function (c) {
      return Xpr(hE(() => {
        const l = r.get(c);
        l && (e(l), r.delete(c));
      }), 0), a.apply(this, [c]);
    };
  });
  return i.push(() => {
    n.FontFace = s;
  }), i.push(o), hE(() => {
    i.forEach(a => a());
  });
}
function $ob(e) {
  const {
    doc: t,
    mirror: n,
    blockClass: i,
    blockSelector: r,
    unblockSelector: s,
    selectionCb: o
  } = e;
  let a = !0;
  const c = hE(() => {
    const l = t.getSelection();
    if (!l || a && l?.isCollapsed) return;
    a = l.isCollapsed || !1;
    const u = [],
      h = l.rangeCount || 0;
    for (let p = 0; p < h; p++) {
      const g = l.getRangeAt(p),
        {
          startContainer: f,
          startOffset: v,
          endContainer: b,
          endOffset: y
        } = g;
      Bpe(f, i, r, s, !0) || Bpe(b, i, r, s, !0) || u.push({
        start: n.getId(f),
        startOffset: v,
        end: n.getId(b),
        endOffset: y
      });
    }
    o({
      ranges: u
    });
  });
  return c(), vne("selectionchange", c);
}
function Hob({
  doc: e,
  customElementCb: t
}) {
  const n = e.defaultView;
  return !n || !n.customElements ? () => {} : eGo(n.customElements, "define", function (r) {
    return function (s, o, a) {
      try {
        t({
          define: {
            name: s
          }
        });
      } catch {}
      return r.apply(this, [s, o, a]);
    };
  });
}