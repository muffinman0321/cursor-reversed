function nB({
  children: e,
  size: t,
  normalized: n = !1,
  normalizedHeadingSpacing: i = "default",
  singleLine: r = !1,
  gfm: s = !0,
  plugins: o,
  allowHtml: a = !1,
  sanitizeSchema: c,
  allowIcons: l = !1,
  dangerouslySkipSanitization: u = !1,
  codeBlockWordWrap: h = !1,
  lineTokenizer: p,
  allowMermaid: g = !1,
  onRichContentRenderStateChange: f,
  allowMath: v = !1,
  isStreaming: b = !1,
  onCodeBlockClick: y,
  onFinish: w,
  shouldFade: E,
  onInlineCodeClick: x,
  onInlineCodeClickResolved: A,
  decorateInlineCode: M,
  resolveInlineCodeTarget: D,
  getInlineCodeLanguage: L,
  onLinkClick: O,
  onLinkIntent: F,
  onLinkContextMenu: H,
  onTableContextMenu: B,
  onInlineCodeContextMenu: G,
  onCodeBlockHeaderContextMenu: j,
  onCitationContextMenu: q,
  renderLinkContent: z,
  onCitationClick: Y,
  renderCodeBlock: Z,
  copyText: X,
  customComponents: K,
  generatedChildStyles: Q,
  allowColorTokens: te = !1,
  stylexStyles: ee,
  className: ne,
  ref: oe,
  ...ce
}) {
  const le = S7l(),
    {
      size: ue,
      plugins: de,
      renderLinkContent: pe,
      onLinkContextMenu: fe,
      generatedChildStyles: me,
      taskMarkerIconColor: Ce
    } = e$l(),
    ye = t ?? ue ?? "md",
    ke = z4e(() => le ? (kt, bt) => le(kt, mNi(bt)) : void 0, [le]),
    Re = O ?? ke,
    Ne = z ?? pe,
    Ke = H ?? fe,
    qe = Q ?? me,
    je = z4e(() => e9f(o ?? [], de ?? [], CDf()), [de, o]),
    it = z4e(() => {
      const kt = K ? Object.keys(K) : [];
      return a && !kt.includes("div") && kt.push("div"), kt;
    }, [K, a]),
    Ge = z4e(() => ({
      gfm: s,
      plugins: je,
      allowHtml: a,
      allowIcons: l,
      allowMath: v,
      allowColorTokens: te,
      dangerouslySkipSanitization: u,
      allowedHtmlElements: it,
      sanitizeSchema: c
    }), [s, je, a, l, v, te, u, it, c]),
    Xe = Z5f(e),
    Be = (b ? C9f(Xe) : e) ?? "",
    dt = z4e(() => BPf(Be, {
      isStreaming: b,
      plugins: je
    }), [Be, b, je]),
    et = $In(dt);
  jDs(() => {
    et.current = dt;
  }, [dt]);
  const Qe = Q5f(() => et.current, []),
    lt = z4e(() => ALf(), []);
  lt.setFadeTail(b && E === !0);
  const xe = b ? lt.parseIncompleteMarkdownIntoBlocks : lt.parseMarkdownIntoBlocks,
    rt = $In(b);
  b && (rt.current = !0);
  const Ue = rt.current ? "streaming" : "static",
    mt = z4e(() => ({
      allowMath: v,
      allowMermaid: g,
      isStreaming: b,
      normalized: n,
      normalizedHeadingSpacing: i,
      singleLine: r,
      size: ye,
      taskMarkerIconColor: Ce,
      generatedChildStyles: qe,
      onRichContentRenderStateChange: f,
      codeBlockWordWrap: h,
      lineTokenizer: p,
      onCodeBlockClick: y,
      onInlineCodeClick: x,
      onInlineCodeClickResolved: A,
      decorateInlineCode: M,
      resolveInlineCodeTarget: D,
      getInlineCodeLanguage: L,
      onLinkClick: Re,
      onLinkIntent: F,
      onLinkContextMenu: Ke,
      onTableContextMenu: B,
      onInlineCodeContextMenu: G,
      onCodeBlockHeaderContextMenu: j,
      onCitationContextMenu: q,
      renderLinkContent: Ne,
      onCitationClick: Y,
      renderCodeBlock: Z,
      copyText: X,
      getSourceText: Qe
    }), [v, g, b, n, i, r, ye, Ce, qe, f, h, p, y, x, A, M, D, L, Re, F, Ke, B, G, j, q, Ne, Y, Z, X, Qe]),
    at = z4e(() => K ? {
      ...KDs,
      ...K
    } : KDs, [K]),
    Je = z4e(() => v && SLf(dt), [v, dt]),
    ht = $In(b);
  UIn(() => {
    ht.current && !b && w?.(), ht.current = b;
  }, [b, w]);
  const Ot = BWl({
      allowHtml: a,
      allowIcons: l,
      plugins: je
    }),
    Tt = Wzl(Ot),
    [Wt] = _Oi(Ot && Tt),
    Ht = ov(iKl, {
      components: at,
      isStreaming: b,
      mode: Ue,
      needsMathRehype: Je,
      parseMarkdownIntoBlocks: xe,
      pluginOptions: Ge,
      renderedChildren: dt,
      streamingBlocks: lt
    }),
    Pt = qr({
      rootClass: "ui-markdown",
      stylexStyles: [BMf(ye, r), ee],
      className: ri("markdown-root", n && "markdown-normalized", ne),
      style: ce.style
    }),
    {
      style: Kt,
      onCopy: gt,
      ...st
    } = ce,
    tt = ADf(),
    St = sq([oe, tt]);
  return ov(Use.Provider, {
    value: mt,
    children: ov(d7l, {
      value: "markdown-flow",
      children: ov("div", {
        ref: St,
        className: Pt.className,
        style: Pt.style,
        "data-size": ye,
        ...st,
        onCopy: yUt(gt, GDf),
        children: Wt ? ov(GDs, {
          fallback: null,
          children: Ht
        }) : Ht
      })
    })
  });
}
var zzl,
  Kzl,
  Yzl,
  qDs,
  Xzl,
  Zzl,
  zDs,
  Qzl,
  Jzl,
  eKl,
  tKl,
  nKl,
  KDs,
  iKl,
  xX = W({
    "Markdown.js"() {
      "use strict";

      I(), G5(), Ac(), $Es(), Tf(), nOl(), R0f(), L0f(), NEn(), b7l(), fNi(), kUt(), w7l(), FMf(), BEn(), $En(), wDf(), b$l(), n$l(), RDf(), N$l(), M$l(), UPf(), aGl(), T$l(), Bbt(), RLf(), yh(), RM(), ip(), bUt(), zzl = {
        enabled: !1
      }, Kzl = () => () => {}, Yzl = () => !0, qDs = () => !1, Xzl = $zl(async () => ({
        default: (await Promise.resolve().then(() => (xBf(), yql))).MermaidCodeBlock
      })), Zzl = $zl(async () => ({
        default: (await Promise.resolve().then(() => (WDs(), PDs))).DefaultDiff
      })), zDs = {
        base: {
          kSiTet: "ui-197sbye",
          khDVqt: "ui-126k92a",
          kQ0QjF: "ui-4ej8vm",
          $$css: !0
        },
        display: {
          k1xSpc: "ui-1lliihq",
          k9WMMc: "ui-2b8uid",
          kqGvvJ: "ui-man319",
          kAzted: "ui-18s2yiw",
          $$css: !0
        }
      }, Qzl = {
        1: "h1",
        2: "h2",
        3: "h3",
        4: "h4",
        5: "h5",
        6: "h6"
      }, Jzl = "Image unavailable", eKl = 60, tKl = 15, nKl = 80, KDs = {
        blockquote: a9f,
        code: n9f,
        strong: y9f,
        tbody: S9f,
        section: k9f,
        del: l9f,
        sub: d9f,
        sup: u9f,
        h1: e => ov(k8t, {
          ...e,
          level: 1
        }),
        h2: e => ov(k8t, {
          ...e,
          level: 2
        }),
        h3: e => ov(k8t, {
          ...e,
          level: 3
        }),
        h4: e => ov(k8t, {
          ...e,
          level: 4
        }),
        h5: e => ov(k8t, {
          ...e,
          level: 5
        }),
        h6: e => ov(k8t, {
          ...e,
          level: 6
        }),
        hr: c9f,
        a: yDf,
        input: h9f,
        img: m9f,
        li: p9f,
        ol: e => ov(Vzl, {
          ...e,
          ordered: !0
        }),
        p: VDs,
        table: g9f,
        thead: f9f,
        th: _9f,
        tr: v9f,
        td: b9f,
        ul: e => ov(Vzl, {
          ...e,
          ordered: !1
        }),
        cite: kDf
      }, iKl = X5f(function (t) {
        const n = gF(13),
          {
            components: i,
            isStreaming: r,
            mode: s,
            needsMathRehype: o,
            parseMarkdownIntoBlocks: a,
            pluginOptions: c,
            renderedChildren: l,
            streamingBlocks: u
          } = t,
          h = w9f(o);
        let p;
        n[0] !== h || n[1] !== c ? (p = FPf({
          ...c,
          mathRehypePlugins: h
        }), n[0] = h, n[1] = c, n[2] = p) : p = n[2];
        const {
            remarkPlugins: g,
            rehypePlugins: f
          } = p,
          b = o && h === void 0 ? "ui-markdown__body--math-unexpanded" : void 0;
        let y;
        return n[3] !== i || n[4] !== r || n[5] !== s || n[6] !== a || n[7] !== f || n[8] !== g || n[9] !== l || n[10] !== u.BlockComponent || n[11] !== b ? (y = ov(BEs, {
          className: b,
          mode: s,
          isAnimating: r,
          BlockComponent: u.BlockComponent,
          parseIncompleteMarkdown: !1,
          parseMarkdownIntoBlocksFn: a,
          remarkPlugins: g,
          rehypePlugins: f,
          urlTransform: J5f,
          components: i,
          controls: !1,
          linkSafety: zzl,
          children: l
        }), n[3] = i, n[4] = r, n[5] = s, n[6] = a, n[7] = f, n[8] = g, n[9] = l, n[10] = u.BlockComponent, n[11] = b, n[12] = y) : y = n[12], y;
      });
    }
  }),
  YDs,
  XDs,
  rKl,
  sKl = W({
    "media-scrim.stylex.js"() {
      "use strict";

      I(), YDs = {
        softBackdrop: {
          kWkggS: "ui-68m4m9",
          kKwaWg: "ui-18o3ruo",
          k6WDB: "ui-1t853zo",
          $$css: !0
        },
        deepSurface: {
          kWkggS: "ui-1sywnt3",
          $$css: !0
        }
      }, XDs = YDs.softBackdrop, rKl = YDs.deepSurface;
    }
  });
import { createContext as T9f, useContext as E9f } from "./react-runtime/react/esm-index-production.js";
function WIn(e) {
  const t = E9f(ZDs);
  if (!t) throw new Error(`${e} must be used within Lightbox.Root`);
  return t;
}
function oKl() {
  return WIn("useLightboxContext");
}
var ZDs,
  QDs = W({
    "LightboxContext.js"() {
      "use strict";

      I(), ZDs = T9f(null);
    }
  });
import { jsx as cPe, Fragment as I9f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lPe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as x9f, useState as AQe, useRef as oyt, forwardRef as aKl, useEffect as bOi } from "./react-runtime/react/esm-index-production.js";
function A9f(e) {
  if (typeof window > "u" || typeof window.matchMedia != "function") return () => {};
  const t = window.matchMedia(ePs);
  return t.addEventListener("change", e), () => {
    t.removeEventListener("change", e);
  };
}
function R9f() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia(ePs).matches;
}
function M9f() {
  return !1;
}
function D9f() {
  return x9f(A9f, R9f, M9f);
}
function ayt() {
  return {
    trigger: RQe.trigger,
    grid: RQe.grid,
    gridItem: RQe.gridItem,
    popup: RQe.popup,
    title: RQe.title,
    description: RQe.description,
    close: RQe.close
  };
}
function P9f(e, t) {
  return t.durationMs <= 0 ? "none" : e.map(n => `${n} ${t.durationMs}ms ${t.easing}`).join(", ");
}
function L9f(e) {
  return e ? typeof e == "boolean" ? e ? {
    threshold: 100,
    velocity: 500
  } : null : {
    threshold: 100,
    velocity: 500,
    ...e
  } : null;
}
function JDs(e) {
  if (!e) return null;
  const t = e.getBoundingClientRect(),
    n = window.getComputedStyle(e),
    i = parseFloat(n.borderRadius) || 0;
  return {
    top: t.top,
    left: t.left,
    width: t.width,
    height: t.height,
    borderRadius: i
  };
}
function cKl(e) {
  if (!e) return;
  if (e instanceof HTMLImageElement && e.naturalWidth > 0 && e.naturalHeight > 0) return e.naturalWidth / e.naturalHeight;
  const t = e.getBoundingClientRect();
  if (t.width > 0 && t.height > 0) return t.width / t.height;
}
function N9f(e) {
  return e.button === 0 && !e.ctrlKey;
}
function O9f(e) {
  const t = lPe(51),
    {
      children: n,
      open: i,
      defaultOpen: r,
      onOpenChange: s,
      motion: o,
      reduceMotion: a,
      dismissible: c,
      itemCount: l,
      loopNavigation: u
    } = e,
    h = r === void 0 ? !1 : r,
    p = u === void 0 ? !0 : u,
    [g, f] = AQe(h),
    [v, b] = AQe(null),
    [y, w] = AQe(void 0),
    [E, x] = AQe(null),
    [A, M] = AQe(0),
    [D, L] = AQe(void 0),
    O = D9f(),
    F = oyt(null);
  let H;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (H = new Map(), t[0] = H) : H = t[0];
  const B = oyt(H);
  let G;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (G = new Map(), t[1] = G) : G = t[1];
  const j = oyt(G),
    q = i ?? g,
    z = i !== void 0;
  let Y;
  t[2] !== c ? (Y = L9f(c), t[2] = c, t[3] = Y) : Y = t[3];
  const Z = Y,
    X = a ?? O,
    K = l ?? A;
  let Q;
  e: {
    if (X) {
      Q = "reduced";
      break e;
    }
    if (!o || typeof o == "object") {
      Q = "smooth";
      break e;
    }
    Q = o;
  }
  const te = Q,
    ee = typeof o == "object" ? o : void 0;
  let ne;
  t[4] !== z || t[5] !== s ? (ne = Ue => {
    z || f(Ue), s?.(Ue);
  }, t[4] = z, t[5] = s, t[6] = ne) : ne = t[6];
  const oe = ne;
  let ce;
  t[7] !== p || t[8] !== K ? (ce = Ue => K <= 0 ? null : p ? (Ue % K + K) % K : Ue < 0 || Ue >= K ? null : Ue, t[7] = p, t[8] = K, t[9] = ce) : ce = t[9];
  const le = ce;
  let ue;
  t[10] !== le ? (ue = Ue => {
    const mt = le(Ue);
    if (mt === null) return;
    x(mt);
    const at = B.current.get(mt) ?? null;
    F.current = at ? new WeakRef(at) : null, b(JDs(at));
    const Je = j.current.get(mt) ?? cKl(at);
    w(Je);
  }, t[10] = le, t[11] = ue) : ue = t[11];
  const de = ue;
  let pe;
  t[12] !== oe ? (pe = (Ue, mt) => {
    if (!Ue) return;
    x(mt?.itemIndex ?? null), F.current = new WeakRef(Ue), b(JDs(Ue));
    const at = mt?.aspectRatio ?? (mt?.itemIndex !== void 0 ? j.current.get(mt.itemIndex) : void 0) ?? cKl(Ue);
    w(at), oe(!0);
  }, t[12] = oe, t[13] = pe) : pe = t[13];
  const fe = pe;
  let me;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (me = (Ue, mt) => {
    const at = B.current;
    if (mt) {
      at.set(Ue, mt), M(at.size);
      return;
    }
    const Je = at.get(Ue);
    at.delete(Ue), F.current?.deref() === Je && (F.current = null), M(at.size);
  }, t[14] = me) : me = t[14];
  const Ce = me;
  let ye;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (ye = (Ue, mt) => {
    if (mt === void 0) {
      j.current.delete(Ue);
      return;
    }
    j.current.set(Ue, mt);
  }, t[15] = ye) : ye = t[15];
  const ke = ye,
    Re = E !== null,
    Ne = K > 1 && (p || Re && E > 0),
    Ke = K > 1 && (p || !Re || E < K - 1);
  let qe;
  t[16] !== E || t[17] !== Ne || t[18] !== de ? (qe = () => {
    if (!Ne) return;
    de((E ?? 0) - 1);
  }, t[16] = E, t[17] = Ne, t[18] = de, t[19] = qe) : qe = t[19];
  const je = qe;
  let it;
  t[20] !== E || t[21] !== Ke || t[22] !== de ? (it = () => {
    if (!Ke) return;
    de((E ?? -1) + 1);
  }, t[20] = E, t[21] = Ke, t[22] = de, t[23] = it) : it = t[23];
  const Ge = it;
  let Xe;
  t[24] !== oe ? (Xe = () => {
    const Ue = F.current?.deref();
    b(Ue?.isConnected === !0 ? JDs(Ue) : null), F.current = null, oe(!1);
  }, t[24] = oe, t[25] = Xe) : Xe = t[25];
  const Be = Xe;
  let dt;
  t[26] !== Be ? (dt = Ue => {
    Ue || Be();
  }, t[26] = Be, t[27] = dt) : dt = t[27];
  const et = dt;
  let Qe;
  t[28] !== D || t[29] !== ee || t[30] !== X || t[31] !== te ? (Qe = (Ue, mt) => {
    if (X) return "reduced";
    if (mt) return mt;
    if (Ue === "backdrop" && D) return D;
    const at = ee?.[Ue];
    return at || te;
  }, t[28] = D, t[29] = ee, t[30] = X, t[31] = te, t[32] = Qe) : Qe = t[32];
  let lt;
  t[33] !== E || t[34] !== v || t[35] !== y || t[36] !== D || t[37] !== Ke || t[38] !== Ne || t[39] !== Be || t[40] !== Z || t[41] !== Ge || t[42] !== je || t[43] !== et || t[44] !== q || t[45] !== fe || t[46] !== Qe ? (lt = {
    open: q,
    animationSource: v,
    aspectRatio: y,
    backdropMotionOverride: D,
    setBackdropMotionOverride: L,
    dismissibleConfig: Z,
    resolveMotionPreset: Qe,
    openFromElement: fe,
    registerItemElement: Ce,
    registerItemAspectRatio: ke,
    activeIndex: E,
    canNavigatePrevious: Ne,
    canNavigateNext: Ke,
    goToPrevious: je,
    goToNext: Ge,
    close: Be,
    onDialogOpenChange: et
  }, t[33] = E, t[34] = v, t[35] = y, t[36] = D, t[37] = Ke, t[38] = Ne, t[39] = Be, t[40] = Z, t[41] = Ge, t[42] = je, t[43] = et, t[44] = q, t[45] = fe, t[46] = Qe, t[47] = lt) : lt = t[47];
  const xe = lt;
  let rt;
  return t[48] !== n || t[49] !== xe ? (rt = cPe(ZDs.Provider, {
    value: xe,
    children: n
  }), t[48] = n, t[49] = xe, t[50] = rt) : rt = t[50], rt;
}
function F9f(e) {
  const t = lPe(13);
  let n, i, r, s;
  t[0] !== e ? ({
    children: n,
    className: i,
    style: s,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  let o;
  if (t[5] !== i || t[6] !== s) {
    const l = ayt();
    o = qr({
      rootClass: "ui-lightbox-grid",
      stylexStyles: l.grid,
      className: i,
      style: s
    }), t[5] = i, t[6] = s, t[7] = o;
  } else o = t[7];
  const a = o;
  let c;
  return t[8] !== n || t[9] !== a.className || t[10] !== a.style || t[11] !== r ? (c = cPe("div", {
    className: a.className,
    style: a.style,
    ...r,
    children: n
  }), t[8] = n, t[9] = a.className, t[10] = a.style, t[11] = r, t[12] = c) : c = t[12], c;
}
function B9f(e) {
  const t = lPe(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = cPe(I9f, {
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function U9f(e) {
  const t = lPe(4),
    {
      motion: n
    } = e,
    {
      setBackdropMotionOverride: i
    } = WIn("Lightbox.Backdrop");
  let r, s;
  return t[0] !== n || t[1] !== i ? (r = () => (i(n), () => {
    i(void 0);
  }), s = [n, i], t[0] = n, t[1] = i, t[2] = r, t[3] = s) : (r = t[2], s = t[3]), bOi(r, s), null;
}
function $9f(e) {
  const t = lPe(66),
    {
      children: n,
      className: i,
      "aria-label": r,
      onKeyDown: s,
      closeOnBackdropClick: o,
      closeOnEscape: a,
      aspectRatio: c,
      onAnimationComplete: l,
      motion: u,
      fullscreenViewportPadding: h,
      fullscreenMaxWidth: p
    } = e,
    g = o === void 0 ? !0 : o,
    f = a === void 0 ? !0 : a,
    {
      open: v,
      animationSource: b,
      aspectRatio: y,
      dismissibleConfig: w,
      close: E,
      resolveMotionPreset: x,
      onDialogOpenChange: A,
      activeIndex: M,
      canNavigatePrevious: D,
      canNavigateNext: L,
      goToPrevious: O,
      goToNext: F
    } = WIn("Lightbox.Popup"),
    H = x("popup", u),
    B = x("backdrop"),
    G = tPs[H],
    j = tPs[B];
  let q;
  t[0] !== G ? (q = P9f(["transform", "opacity"], G), t[0] = G, t[1] = q) : q = t[1];
  const z = q;
  let Y;
  if (t[2] !== i) {
    const at = ayt();
    Y = qr({
      rootClass: "ui-lightbox-popup",
      stylexStyles: at.popup,
      className: i
    }), t[2] = i, t[3] = Y;
  } else Y = t[3];
  const Z = Y;
  let X;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (X = {
    x: 0,
    y: 0
  }, t[4] = X) : X = t[4];
  const [K, Q] = AQe(X),
    [te, ee] = AQe(!1);
  let ne;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (ne = {
    x: 0,
    y: 0
  }, t[5] = ne) : ne = t[5];
  const oe = oyt(ne);
  let ce;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (ce = {
    x: 0,
    y: 0,
    t: 0
  }, t[6] = ce) : ce = t[6];
  const le = oyt(ce);
  let ue;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (ue = {
    vx: 0,
    vy: 0
  }, t[7] = ue) : ue = t[7];
  const de = oyt(ue);
  let pe;
  t[8] !== w ? (pe = at => {
    w && N9f(at) && (at.currentTarget.setPointerCapture(at.pointerId), ee(!0), oe.current = {
      x: at.clientX,
      y: at.clientY
    }, le.current = {
      x: at.clientX,
      y: at.clientY,
      t: performance.now()
    }, de.current = {
      vx: 0,
      vy: 0
    });
  }, t[8] = w, t[9] = pe) : pe = t[9];
  const fe = pe;
  let me;
  t[10] !== w || t[11] !== te ? (me = at => {
    if (!te || !w) return;
    const Je = at.clientX - oe.current.x,
      ht = at.clientY - oe.current.y,
      Ot = performance.now(),
      Tt = Math.max(1, Ot - le.current.t);
    de.current = {
      vx: (at.clientX - le.current.x) / Tt * 1e3,
      vy: (at.clientY - le.current.y) / Tt * 1e3
    }, le.current = {
      x: at.clientX,
      y: at.clientY,
      t: Ot
    }, Q({
      x: Je,
      y: ht
    });
  }, t[10] = w, t[11] = te, t[12] = me) : me = t[12];
  const Ce = me;
  let ye;
  t[13] !== E || t[14] !== w || t[15] !== K.x || t[16] !== K.y || t[17] !== te ? (ye = () => {
    if (!te || !w) return;
    const at = Math.hypot(K.x, K.y),
      Je = Math.hypot(de.current.vx, de.current.vy),
      ht = w.threshold ?? 100,
      Ot = w.velocity ?? 500,
      Tt = at > ht || Je > Ot;
    if (ee(!1), Tt) {
      E(), Q({
        x: 0,
        y: 0
      });
      return;
    }
    Q({
      x: 0,
      y: 0
    });
  }, t[13] = E, t[14] = w, t[15] = K.x, t[16] = K.y, t[17] = te, t[18] = ye) : ye = t[18];
  const ke = ye,
    Re = Math.hypot(K.x, K.y),
    Ne = Math.max(.95, 1 - Re / 2e3),
    Ke = Math.max(.92, 1 - Re / 1500);
  let qe;
  t[19] !== M || t[20] !== L || t[21] !== D || t[22] !== F || t[23] !== O ? (qe = {
    activeIndex: M,
    canGoPrevious: D,
    canGoNext: L,
    goPrevious: O,
    goNext: F
  }, t[19] = M, t[20] = L, t[21] = D, t[22] = F, t[23] = O, t[24] = qe) : qe = t[24];
  const je = qe;
  let it;
  t[25] !== L || t[26] !== D || t[27] !== F || t[28] !== O ? (it = at => {
    at.defaultPrevented || (at.key === "ArrowLeft" && D ? (at.preventDefault(), O()) : at.key === "ArrowRight" && L && (at.preventDefault(), F()));
  }, t[25] = L, t[26] = D, t[27] = F, t[28] = O, t[29] = it) : it = t[29];
  const Ge = it;
  let Xe, Be;
  t[30] !== L || t[31] !== D || t[32] !== Ge || t[33] !== v ? (Xe = () => {
    if (!(!v || !D && !L)) return window.addEventListener("keydown", Ge), () => {
      window.removeEventListener("keydown", Ge);
    };
  }, Be = [v, D, L, Ge], t[30] = L, t[31] = D, t[32] = Ge, t[33] = v, t[34] = Xe, t[35] = Be) : (Xe = t[34], Be = t[35]), bOi(Xe, Be);
  let dt;
  t[36] !== n || t[37] !== je ? (dt = typeof n == "function" ? n(je) : n, t[36] = n, t[37] = je, t[38] = dt) : dt = t[38];
  const et = dt,
    Qe = c ?? y,
    lt = `translate3d(${K.x}px, ${K.y}px, 0) scale(${Ne})`,
    xe = te ? "none" : z;
  let rt;
  t[39] !== Ke || t[40] !== Z.style || t[41] !== lt || t[42] !== xe ? (rt = {
    ...Z.style,
    transform: lt,
    opacity: Ke,
    transition: xe
  }, t[39] = Ke, t[40] = Z.style, t[41] = lt, t[42] = xe, t[43] = rt) : rt = t[43];
  let Ue;
  t[44] !== fe || t[45] !== ke || t[46] !== Ce || t[47] !== Z.className || t[48] !== et || t[49] !== rt ? (Ue = cPe("div", {
    className: Z.className,
    style: rt,
    onPointerDown: fe,
    onPointerMove: Ce,
    onPointerUp: ke,
    onPointerCancel: ke,
    children: et
  }), t[44] = fe, t[45] = ke, t[46] = Ce, t[47] = Z.className, t[48] = et, t[49] = rt, t[50] = Ue) : Ue = t[50];
  let mt;
  return t[51] !== b || t[52] !== r || t[53] !== j || t[54] !== g || t[55] !== f || t[56] !== p || t[57] !== h || t[58] !== l || t[59] !== A || t[60] !== s || t[61] !== v || t[62] !== G || t[63] !== Qe || t[64] !== Ue ? (mt = cPe(Ql, {
    open: v,
    onOpenChange: A,
    size: "fullscreen",
    animationSource: b,
    aspectRatio: Qe,
    closeOnBackdropClick: g,
    closeOnEscape: f,
    onAnimationComplete: l,
    "aria-label": r,
    onKeyDown: s,
    className: "ui-lightbox-popup-dialog",
    backdropClassName: "ui-lightbox-backdrop",
    backdropStylexStyles: XDs,
    fullscreenTransition: G,
    fullscreenBackdropTransition: j,
    fullscreenViewportPadding: h,
    fullscreenMaxWidth: p,
    children: Ue
  }), t[51] = b, t[52] = r, t[53] = j, t[54] = g, t[55] = f, t[56] = p, t[57] = h, t[58] = l, t[59] = A, t[60] = s, t[61] = v, t[62] = G, t[63] = Qe, t[64] = Ue, t[65] = mt) : mt = t[65], mt;
}
function H9f(e) {
  const t = lPe(9);
  let n, i, r;
  t[0] !== e ? ({
    children: n,
    style: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  let s;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (s = ayt(), t[4] = s) : s = t[4];
  const o = s;
  let a;
  return t[5] !== n || t[6] !== i || t[7] !== r ? (a = cPe(Ql.Title, {
    rootStyle: o.title,
    style: r,
    ...i,
    children: n
  }), t[5] = n, t[6] = i, t[7] = r, t[8] = a) : a = t[8], a;
}
function W9f(e) {
  const t = lPe(9);
  let n, i, r;
  t[0] !== e ? ({
    children: n,
    style: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  let s;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (s = ayt(), t[4] = s) : s = t[4];
  const o = s;
  let a;
  return t[5] !== n || t[6] !== i || t[7] !== r ? (a = cPe(Ql.Description, {
    rootStyle: o.description,
    style: r,
    ...i,
    children: n
  }), t[5] = n, t[6] = i, t[7] = r, t[8] = a) : a = t[8], a;
}
function G9f(e) {
  const t = lPe(18);
  let n, i, r, s, o;
  t[0] !== e ? ({
    children: o,
    className: n,
    onClick: i,
    style: s,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = o === void 0 ? "Close" : o,
    {
      close: c
    } = WIn("Lightbox.Close");
  let l;
  t[6] !== c || t[7] !== i ? (l = f => {
    i?.(f), !f.defaultPrevented && c();
  }, t[6] = c, t[7] = i, t[8] = l) : l = t[8];
  const u = l;
  let h;
  if (t[9] !== n || t[10] !== s) {
    const f = ayt();
    h = qr({
      rootClass: "ui-lightbox-close",
      stylexStyles: f.close,
      className: n,
      style: s
    }), t[9] = n, t[10] = s, t[11] = h;
  } else h = t[11];
  const p = h;
  let g;
  return t[12] !== a || t[13] !== p.className || t[14] !== p.style || t[15] !== u || t[16] !== r ? (g = cPe("button", {
    type: "button",
    className: p.className,
    style: p.style,
    onClick: u,
    ...r,
    children: a
  }), t[12] = a, t[13] = p.className, t[14] = p.style, t[15] = u, t[16] = r, t[17] = g) : g = t[17], g;
}
var ePs,
  RQe,
  tPs,
  nPs,
  lKl,
  uKl,
  AX,
  iPs = W({
    "Lightbox.js"() {
      "use strict";

      I(), sKl(), QDs(), yh(), kX(), ePs = "(prefers-reduced-motion: reduce)", RQe = {
        trigger: {
          kysU6D: "ui-jyslct",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-1heor9g",
          kkrTdU: "ui-1huxd7x",
          k1xSpc: "ui-3nfvp2",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kKX8nH: "ui-1t35e8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kjBf7l: "ui-1uczgqu",
          kInvED: "ui-1wfwxd8",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        },
        grid: {
          k1xSpc: "ui-78zum5",
          kwnvtZ: "ui-1a02dak",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        gridItem: {
          k1xSpc: "ui-1lliihq",
          kaIpWk: "ui-1m7fhj7",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        },
        popup: {
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          $$css: !0
        },
        title: {
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          $$css: !0
        },
        description: {
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          $$css: !0
        },
        close: {
          kysU6D: "ui-jyslct",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kkrTdU: "ui-1ypdohk",
          kMwMTN: "ui-1wd3ewq",
          k1xSpc: "ui-t0psk2",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kKX8nH: "ui-1t35e8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kjBf7l: "ui-1uczgqu",
          kInvED: "ui-1wfwxd8",
          kLKAdn: "ui-uve7l6",
          kpe85a: "ui-16b7oty",
          kGO01o: "ui-1rgtt3y",
          kE3dHu: "ui-o7x2bt",
          kaIpWk: "ui-1043rbw",
          kWkggS: "ui-1kkznz9 ui-1iuyybk",
          $$css: !0
        }
      }, tPs = {
        snappy: {
          durationMs: 240,
          easing: "cubic-bezier(0.19, 1, 0.22, 1)"
        },
        smooth: {
          durationMs: 280,
          easing: "cubic-bezier(0.165, 0.84, 0.44, 1)"
        },
        bouncy: {
          durationMs: 300,
          easing: "cubic-bezier(0.075, 0.82, 0.165, 1)"
        },
        reduced: {
          durationMs: 0,
          easing: "cubic-bezier(0.165, 0.84, 0.44, 1)"
        }
      }, nPs = aKl(function (t, n) {
        const i = lPe(44);
        let r, s, o, a, c, l, u, h, p, g;
        i[0] !== t ? ({
          children: s,
          className: o,
          contextPart: g,
          sourceRef: h,
          onClick: l,
          motion: c,
          itemIndex: a,
          aspectRatio: r,
          style: p,
          ...u
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = c, i[6] = l, i[7] = u, i[8] = h, i[9] = p, i[10] = g) : (r = i[1], s = i[2], o = i[3], a = i[4], c = i[5], l = i[6], u = i[7], h = i[8], p = i[9], g = i[10]);
        const f = g === void 0 ? "Lightbox.Trigger" : g,
          {
            openFromElement: v,
            registerItemElement: b,
            registerItemAspectRatio: y
          } = WIn(f),
          w = oyt(null);
        let E;
        i[11] !== a || i[12] !== n || i[13] !== b || i[14] !== h ? (E = j => {
          w.current = j, typeof n == "function" ? n(j) : n && (n.current = j), a !== void 0 && b(a, h?.current ?? j);
        }, i[11] = a, i[12] = n, i[13] = b, i[14] = h, i[15] = E) : E = i[15];
        const x = E;
        let A;
        i[16] !== r || i[17] !== a || i[18] !== l || i[19] !== v || i[20] !== b || i[21] !== h ? (A = j => {
          if (l?.(j), j.defaultPrevented) return;
          const q = h?.current ?? w.current;
          a !== void 0 && b(a, q), v(q, {
            itemIndex: a,
            aspectRatio: r
          });
        }, i[16] = r, i[17] = a, i[18] = l, i[19] = v, i[20] = b, i[21] = h, i[22] = A) : A = i[22];
        const M = A;
        let D, L;
        i[23] !== r || i[24] !== a || i[25] !== y ? (D = () => {
          if (a !== void 0) return y(a, r), () => {
            y(a, void 0);
          };
        }, L = [a, r, y], i[23] = r, i[24] = a, i[25] = y, i[26] = D, i[27] = L) : (D = i[26], L = i[27]), bOi(D, L);
        let O, F;
        i[28] !== a || i[29] !== b || i[30] !== h ? (O = () => {
          a !== void 0 && b(a, h?.current ?? w.current ?? null);
        }, F = [a, b, h], i[28] = a, i[29] = b, i[30] = h, i[31] = O, i[32] = F) : (O = i[31], F = i[32]), bOi(O, F);
        let H;
        if (i[33] !== o || i[34] !== p) {
          const j = ayt();
          H = qr({
            rootClass: "ui-lightbox-trigger",
            stylexStyles: j.trigger,
            className: o,
            style: p
          }), i[33] = o, i[34] = p, i[35] = H;
        } else H = i[35];
        const B = H;
        let G;
        return i[36] !== s || i[37] !== M || i[38] !== c || i[39] !== u || i[40] !== x || i[41] !== B.className || i[42] !== B.style ? (G = cPe("button", {
          type: "button",
          ref: x,
          className: B.className,
          style: B.style,
          "data-motion": c,
          onClick: M,
          ...u,
          children: s
        }), i[36] = s, i[37] = M, i[38] = c, i[39] = u, i[40] = x, i[41] = B.className, i[42] = B.style, i[43] = G) : G = i[43], G;
      }), lKl = nPs, uKl = aKl(function (t, n) {
        const i = lPe(12);
        let r, s, o;
        i[0] !== t ? ({
          className: r,
          style: o,
          ...s
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        let a;
        if (i[4] !== r || i[5] !== o) {
          const u = ayt();
          a = qr({
            rootClass: "ui-lightbox-grid-item",
            stylexStyles: u.gridItem,
            className: r,
            style: o
          }), i[4] = r, i[5] = o, i[6] = a;
        } else a = i[6];
        const c = a;
        let l;
        return i[7] !== c.className || i[8] !== c.style || i[9] !== s || i[10] !== n ? (l = cPe(nPs, {
          ref: n,
          className: c.className,
          contextPart: "Lightbox.GridItem",
          style: c.style,
          ...s
        }), i[7] = c.className, i[8] = c.style, i[9] = s, i[10] = n, i[11] = l) : l = i[11], l;
      }), AX = {
        Root: O9f,
        Grid: F9f,
        GridItem: uKl,
        Trigger: lKl,
        Portal: B9f,
        Backdrop: U9f,
        Popup: $9f,
        Title: H9f,
        Description: W9f,
        Close: G9f
      };
    }
  });
function j9f() {
  return dKl;
}