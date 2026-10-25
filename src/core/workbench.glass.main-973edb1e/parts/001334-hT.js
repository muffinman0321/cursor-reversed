function hT({
  children: t,
  size: e,
  normalized: n = !1,
  normalizedHeadingSpacing: i = "default",
  singleLine: r = !1,
  gfm: s = !0,
  plugins: o,
  allowHtml: a = !1,
  sanitizeSchema: l,
  allowIcons: c = !1,
  dangerouslySkipSanitization: u = !1,
  codeBlockWordWrap: d = !1,
  lineTokenizer: h,
  allowMermaid: p = !1,
  onRichContentRenderStateChange: f,
  allowMath: g = !1,
  isStreaming: _ = !1,
  onCodeBlockClick: b,
  onFinish: y,
  shouldFade: S,
  onInlineCodeClick: k,
  onInlineCodeClickResolved: w,
  decorateInlineCode: T,
  resolveInlineCodeTarget: I,
  getInlineCodeLanguage: A,
  onLinkClick: P,
  onLinkIntent: M,
  onLinkContextMenu: N,
  onTableContextMenu: O,
  onInlineCodeContextMenu: U,
  onCodeBlockHeaderContextMenu: j,
  onCitationContextMenu: $,
  renderLinkContent: H,
  onCitationClick: W,
  renderCodeBlock: z,
  copyText: K,
  customComponents: G,
  generatedChildStyles: Y,
  allowColorTokens: Q = !1,
  stylexStyles: X,
  className: ee,
  ref: te,
  ...ie
}) {
  const re = jWh(),
    {
      size: se,
      plugins: oe,
      renderLinkContent: le,
      onLinkContextMenu: ce,
      generatedChildStyles: ae,
      taskMarkerIconColor: de
    } = hba(),
    ue = e ?? se ?? "md",
    pe = Prt(() => re ? (He, Ne) => re(He, e4r(Ne)) : void 0, [re]),
    me = P ?? pe,
    fe = H ?? le,
    be = N ?? ce,
    ge = Y ?? ae,
    _e = Prt(() => uZ1(o ?? [], oe ?? [], uW1()), [oe, o]),
    Ee = Prt(() => {
      const He = G ? Object.keys(G) : [];
      return a && !He.includes("div") && He.push("div"), He;
    }, [G, a]),
    ye = Prt(() => ({
      gfm: s,
      plugins: _e,
      allowHtml: a,
      allowIcons: c,
      allowMath: g,
      allowColorTokens: Q,
      dangerouslySkipSanitization: u,
      allowedHtmlElements: Ee,
      sanitizeSchema: l
    }), [s, _e, a, c, g, Q, u, Ee, l]),
    Te = aZ1(t),
    Ce = (_ ? NZ1(Te) : t) ?? "",
    De = Prt(() => SG1(Ce, {
      isStreaming: _,
      plugins: _e
    }), [Ce, _, _e]),
    Re = Mgi(De);
  VSa(() => {
    Re.current = De;
  }, [De]);
  const Me = lZ1(() => Re.current, []),
    Fe = Prt(() => hq1(), []);
  Fe.setFadeTail(_ && S === !0);
  const we = _ ? Fe.parseIncompleteMarkdownIntoBlocks : Fe.parseMarkdownIntoBlocks,
    $e = Mgi(_);
  _ && ($e.current = !0);
  const Le = $e.current ? "streaming" : "static",
    qe = Prt(() => ({
      allowMath: g,
      allowMermaid: p,
      isStreaming: _,
      normalized: n,
      normalizedHeadingSpacing: i,
      singleLine: r,
      size: ue,
      taskMarkerIconColor: de,
      generatedChildStyles: ge,
      onRichContentRenderStateChange: f,
      codeBlockWordWrap: d,
      lineTokenizer: h,
      onCodeBlockClick: b,
      onInlineCodeClick: k,
      onInlineCodeClickResolved: w,
      decorateInlineCode: T,
      resolveInlineCodeTarget: I,
      getInlineCodeLanguage: A,
      onLinkClick: me,
      onLinkIntent: M,
      onLinkContextMenu: be,
      onTableContextMenu: O,
      onInlineCodeContextMenu: U,
      onCodeBlockHeaderContextMenu: j,
      onCitationContextMenu: $,
      renderLinkContent: fe,
      onCitationClick: W,
      renderCodeBlock: z,
      copyText: K,
      getSourceText: Me
    }), [g, p, _, n, i, r, ue, de, ge, f, d, h, b, k, w, T, I, A, me, M, be, O, U, j, $, fe, W, z, K, Me]),
    Ue = Prt(() => G ? {
      ...XSa,
      ...G
    } : XSa, [G]),
    Pe = Prt(() => g && rq1(De), [g, De]),
    Oe = Mgi(_);
  Pgi(() => {
    Oe.current && !_ && y?.(), Oe.current = _;
  }, [_, y]);
  const Je = nVh({
      allowHtml: a,
      allowIcons: c,
      plugins: _e
    }),
    it = TZh(Je),
    [rt] = aBr(Je && it),
    Ke = Yb(jZh, {
      components: Ue,
      isStreaming: _,
      mode: Le,
      needsMathRehype: Pe,
      parseMarkdownIntoBlocks: we,
      pluginOptions: ye,
      renderedChildren: De,
      streamingBlocks: Fe
    }),
    nt = yr({
      rootClass: "ui-markdown",
      stylexStyles: [EH1(ue, r), X],
      className: pi("markdown-root", n && "markdown-normalized", ee),
      style: ie.style
    }),
    {
      style: ze,
      onCopy: ct,
      ...ht
    } = ie,
    xe = fW1(),
    lt = H6([te, xe]);
  return Yb(g_e.Provider, {
    value: qe,
    children: Yb(MWh, {
      value: "markdown-flow",
      children: Yb("div", {
        ref: lt,
        className: nt.className,
        style: nt.style,
        "data-size": ue,
        ...ht,
        onCopy: Wjt(ct, WGh),
        children: rt ? Yb(zSa, {
          fallback: null,
          children: Ke
        }) : Ke
      })
    })
  });
}
var RZh,
  PZh,
  MZh,
  KSa,
  DZh,
  NZh,
  YSa,
  LZh,
  OZh,
  FZh,
  BZh,
  UZh,
  XSa,
  jZh,
  zz = L({
    "Markdown.js"() {
      "use strict";

      E(), W6(), Za(), _ga(), rv(), bga(), DFh(), P41(), _fi(), J_a(), n4r(), qjt(), HWh(), TH1(), skn(), Sfi(), cW1(), FGh(), vba(), gW1(), JGh(), YGh(), kG1(), TVh(), Cba(), Mkt(), pq1(), Zu(), y2(), xd(), ASn(), RZh = {
        enabled: !1
      }, PZh = () => () => {}, MZh = () => !0, KSa = () => !1, DZh = wZh(async () => ({
        default: (await Promise.resolve().then(() => (GX1(), tQh))).MermaidCodeBlock
      })), NZh = wZh(async () => ({
        default: (await Promise.resolve().then(() => (Rgi(), OSa))).DefaultDiff
      })), YSa = {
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
      }, LZh = {
        1: "h1",
        2: "h2",
        3: "h3",
        4: "h4",
        5: "h5",
        6: "h6"
      }, OZh = "Image unavailable", FZh = 60, BZh = 15, UZh = 80, XSa = {
        blockquote: vZ1,
        code: hZ1,
        strong: RZ1,
        tbody: PZ1,
        section: MZ1,
        del: bZ1,
        sub: SZ1,
        sup: yZ1,
        h1: t => Yb(Pkn, {
          ...t,
          level: 1
        }),
        h2: t => Yb(Pkn, {
          ...t,
          level: 2
        }),
        h3: t => Yb(Pkn, {
          ...t,
          level: 3
        }),
        h4: t => Yb(Pkn, {
          ...t,
          level: 4
        }),
        h5: t => Yb(Pkn, {
          ...t,
          level: 5
        }),
        h6: t => Yb(Pkn, {
          ...t,
          level: 6
        }),
        hr: _Z1,
        a: oW1,
        input: kZ1,
        img: CZ1,
        li: wZ1,
        ol: t => Yb(xZh, {
          ...t,
          ordered: !0
        }),
        p: lBr,
        table: TZ1,
        thead: EZ1,
        th: xZ1,
        tr: IZ1,
        td: AZ1,
        ul: t => Yb(xZh, {
          ...t,
          ordered: !1
        }),
        cite: lW1
      }, jZh = oZ1(function (e) {
        const n = kB(13),
          {
            components: i,
            isStreaming: r,
            mode: s,
            needsMathRehype: o,
            parseMarkdownIntoBlocks: a,
            pluginOptions: l,
            renderedChildren: c,
            streamingBlocks: u
          } = e,
          d = DZ1(o);
        let h;
        n[0] !== d || n[1] !== l ? (h = yG1({
          ...l,
          mathRehypePlugins: d
        }), n[0] = d, n[1] = l, n[2] = h) : h = n[2];
        const {
            remarkPlugins: p,
            rehypePlugins: f
          } = h,
          _ = o && d === void 0 ? "ui-markdown__body--math-unexpanded" : void 0;
        let b;
        return n[3] !== i || n[4] !== r || n[5] !== s || n[6] !== a || n[7] !== f || n[8] !== p || n[9] !== c || n[10] !== u.BlockComponent || n[11] !== _ ? (b = Yb(gga, {
          className: _,
          mode: s,
          isAnimating: r,
          BlockComponent: u.BlockComponent,
          parseIncompleteMarkdown: !1,
          parseMarkdownIntoBlocksFn: a,
          remarkPlugins: p,
          rehypePlugins: f,
          urlTransform: cZ1,
          components: i,
          controls: !1,
          linkSafety: RZh,
          children: c
        }), n[3] = i, n[4] = r, n[5] = s, n[6] = a, n[7] = f, n[8] = p, n[9] = c, n[10] = u.BlockComponent, n[11] = _, n[12] = b) : b = n[12], b;
      });
    }
  }),
  $Zh,
  QSa,
  Dgi,
  ZSa,
  JSa = L({
    "media-scrim.stylex.js"() {
      "use strict";

      E(), $Zh = {
        softBackdrop: "rgba(0, 0, 0, 0.6)",
        deepSurface: "rgba(0, 0, 0, 0.96)"
      }, QSa = {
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
      }, Dgi = QSa.softBackdrop, ZSa = QSa.deepSurface;
    }
  });
import { createContext as LZ1, useContext as OZ1 } from "./react-runtime/react/esm-index-production.js";
function Ngi(t) {
  const e = OZ1(eka);
  if (!e) throw new Error(`${t} must be used within Lightbox.Root`);
  return e;
}
function Mrt() {
  return Ngi("useLightboxContext");
}
var eka,
  tka = L({
    "LightboxContext.js"() {
      "use strict";

      E(), eka = LZ1(null);
    }
  });
import { jsx as YWe, Fragment as FZ1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as XWe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as BZ1, useState as Ykt, useRef as D$t, forwardRef as HZh, useEffect as cBr } from "./react-runtime/react/esm-index-production.js";
function UZ1(t) {
  if (typeof window > "u" || typeof window.matchMedia != "function") return () => {};
  const e = window.matchMedia(ika);
  return e.addEventListener("change", t), () => {
    e.removeEventListener("change", t);
  };
}
function jZ1() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia(ika).matches;
}
function $Z1() {
  return !1;
}
function HZ1() {
  return BZ1(UZ1, jZ1, $Z1);
}
function N$t() {
  return {
    trigger: Xkt.trigger,
    grid: Xkt.grid,
    gridItem: Xkt.gridItem,
    popup: Xkt.popup,
    title: Xkt.title,
    description: Xkt.description,
    close: Xkt.close
  };
}
function WZ1(t, e) {
  return e.durationMs <= 0 ? "none" : t.map(n => `${n} ${e.durationMs}ms ${e.easing}`).join(", ");
}
function GZ1(t) {
  return t ? typeof t == "boolean" ? t ? {
    threshold: 100,
    velocity: 500
  } : null : {
    threshold: 100,
    velocity: 500,
    ...t
  } : null;
}
function nka(t) {
  if (!t) return null;
  const e = t.getBoundingClientRect(),
    n = window.getComputedStyle(t),
    i = parseFloat(n.borderRadius) || 0;
  return {
    top: e.top,
    left: e.left,
    width: e.width,
    height: e.height,
    borderRadius: i
  };
}
function WZh(t) {
  if (!t) return;
  if (t instanceof HTMLImageElement && t.naturalWidth > 0 && t.naturalHeight > 0) return t.naturalWidth / t.naturalHeight;
  const e = t.getBoundingClientRect();
  if (e.width > 0 && e.height > 0) return e.width / e.height;
}
function qZ1(t) {
  return t.button === 0 && !t.ctrlKey;
}
function zZ1(t) {
  const e = XWe(51),
    {
      children: n,
      open: i,
      defaultOpen: r,
      onOpenChange: s,
      motion: o,
      reduceMotion: a,
      dismissible: l,
      itemCount: c,
      loopNavigation: u
    } = t,
    d = r === void 0 ? !1 : r,
    h = u === void 0 ? !0 : u,
    [p, f] = Ykt(d),
    [g, _] = Ykt(null),
    [b, y] = Ykt(void 0),
    [S, k] = Ykt(null),
    [w, T] = Ykt(0),
    [I, A] = Ykt(void 0),
    P = HZ1(),
    M = D$t(null);
  let N;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (N = new Map(), e[0] = N) : N = e[0];
  const O = D$t(N);
  let U;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (U = new Map(), e[1] = U) : U = e[1];
  const j = D$t(U),
    $ = i ?? p,
    H = i !== void 0;
  let W;
  e[2] !== l ? (W = GZ1(l), e[2] = l, e[3] = W) : W = e[3];
  const z = W,
    K = a ?? P,
    G = c ?? w;
  let Y;
  e: {
    if (K) {
      Y = "reduced";
      break e;
    }
    if (!o || typeof o == "object") {
      Y = "smooth";
      break e;
    }
    Y = o;
  }
  const Q = Y,
    X = typeof o == "object" ? o : void 0;
  let ee;
  e[4] !== H || e[5] !== s ? (ee = Le => {
    H || f(Le), s?.(Le);
  }, e[4] = H, e[5] = s, e[6] = ee) : ee = e[6];
  const te = ee;
  let ie;
  e[7] !== h || e[8] !== G ? (ie = Le => G <= 0 ? null : h ? (Le % G + G) % G : Le < 0 || Le >= G ? null : Le, e[7] = h, e[8] = G, e[9] = ie) : ie = e[9];
  const re = ie;
  let se;
  e[10] !== re ? (se = Le => {
    const qe = re(Le);
    if (qe === null) return;
    k(qe);
    const Ue = O.current.get(qe) ?? null;
    M.current = Ue ? new WeakRef(Ue) : null, _(nka(Ue));
    const Pe = j.current.get(qe) ?? WZh(Ue);
    y(Pe);
  }, e[10] = re, e[11] = se) : se = e[11];
  const oe = se;
  let le;
  e[12] !== te ? (le = (Le, qe) => {
    if (!Le) return;
    k(qe?.itemIndex ?? null), M.current = new WeakRef(Le), _(nka(Le));
    const Ue = qe?.aspectRatio ?? (qe?.itemIndex !== void 0 ? j.current.get(qe.itemIndex) : void 0) ?? WZh(Le);
    y(Ue), te(!0);
  }, e[12] = te, e[13] = le) : le = e[13];
  const ce = le;
  let ae;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (ae = (Le, qe) => {
    const Ue = O.current;
    if (qe) {
      Ue.set(Le, qe), T(Ue.size);
      return;
    }
    const Pe = Ue.get(Le);
    Ue.delete(Le), M.current?.deref() === Pe && (M.current = null), T(Ue.size);
  }, e[14] = ae) : ae = e[14];
  const de = ae;
  let ue;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (ue = (Le, qe) => {
    if (qe === void 0) {
      j.current.delete(Le);
      return;
    }
    j.current.set(Le, qe);
  }, e[15] = ue) : ue = e[15];
  const pe = ue,
    me = S !== null,
    fe = G > 1 && (h || me && S > 0),
    be = G > 1 && (h || !me || S < G - 1);
  let ge;
  e[16] !== S || e[17] !== fe || e[18] !== oe ? (ge = () => {
    if (!fe) return;
    oe((S ?? 0) - 1);
  }, e[16] = S, e[17] = fe, e[18] = oe, e[19] = ge) : ge = e[19];
  const _e = ge;
  let Ee;
  e[20] !== S || e[21] !== be || e[22] !== oe ? (Ee = () => {
    if (!be) return;
    oe((S ?? -1) + 1);
  }, e[20] = S, e[21] = be, e[22] = oe, e[23] = Ee) : Ee = e[23];
  const ye = Ee;
  let Te;
  e[24] !== te ? (Te = () => {
    const Le = M.current?.deref();
    _(Le?.isConnected === !0 ? nka(Le) : null), M.current = null, te(!1);
  }, e[24] = te, e[25] = Te) : Te = e[25];
  const Ce = Te;
  let De;
  e[26] !== Ce ? (De = Le => {
    Le || Ce();
  }, e[26] = Ce, e[27] = De) : De = e[27];
  const Re = De;
  let Me;
  e[28] !== I || e[29] !== X || e[30] !== K || e[31] !== Q ? (Me = (Le, qe) => {
    if (K) return "reduced";
    if (qe) return qe;
    if (Le === "backdrop" && I) return I;
    const Ue = X?.[Le];
    return Ue || Q;
  }, e[28] = I, e[29] = X, e[30] = K, e[31] = Q, e[32] = Me) : Me = e[32];
  let Fe;
  e[33] !== S || e[34] !== g || e[35] !== b || e[36] !== I || e[37] !== be || e[38] !== fe || e[39] !== Ce || e[40] !== z || e[41] !== ye || e[42] !== _e || e[43] !== Re || e[44] !== $ || e[45] !== ce || e[46] !== Me ? (Fe = {
    open: $,
    animationSource: g,
    aspectRatio: b,
    backdropMotionOverride: I,
    setBackdropMotionOverride: A,
    dismissibleConfig: z,
    resolveMotionPreset: Me,
    openFromElement: ce,
    registerItemElement: de,
    registerItemAspectRatio: pe,
    activeIndex: S,
    canNavigatePrevious: fe,
    canNavigateNext: be,
    goToPrevious: _e,
    goToNext: ye,
    close: Ce,
    onDialogOpenChange: Re
  }, e[33] = S, e[34] = g, e[35] = b, e[36] = I, e[37] = be, e[38] = fe, e[39] = Ce, e[40] = z, e[41] = ye, e[42] = _e, e[43] = Re, e[44] = $, e[45] = ce, e[46] = Me, e[47] = Fe) : Fe = e[47];
  const we = Fe;
  let $e;
  return e[48] !== n || e[49] !== we ? ($e = YWe(eka.Provider, {
    value: we,
    children: n
  }), e[48] = n, e[49] = we, e[50] = $e) : $e = e[50], $e;
}
function VZ1(t) {
  const e = XWe(13);
  let n, i, r, s;
  e[0] !== t ? ({
    children: n,
    className: i,
    style: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  let o;
  if (e[5] !== i || e[6] !== s) {
    const c = N$t();
    o = yr({
      rootClass: "ui-lightbox-grid",
      stylexStyles: c.grid,
      className: i,
      style: s
    }), e[5] = i, e[6] = s, e[7] = o;
  } else o = e[7];
  const a = o;
  let l;
  return e[8] !== n || e[9] !== a.className || e[10] !== a.style || e[11] !== r ? (l = YWe("div", {
    className: a.className,
    style: a.style,
    ...r,
    children: n
  }), e[8] = n, e[9] = a.className, e[10] = a.style, e[11] = r, e[12] = l) : l = e[12], l;
}
function KZ1(t) {
  const e = XWe(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = YWe(FZ1, {
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function YZ1(t) {
  const e = XWe(4),
    {
      motion: n
    } = t,
    {
      setBackdropMotionOverride: i
    } = Ngi("Lightbox.Backdrop");
  let r, s;
  return e[0] !== n || e[1] !== i ? (r = () => (i(n), () => {
    i(void 0);
  }), s = [n, i], e[0] = n, e[1] = i, e[2] = r, e[3] = s) : (r = e[2], s = e[3]), cBr(r, s), null;
}
function XZ1(t) {
  const e = XWe(66),
    {
      children: n,
      className: i,
      "aria-label": r,
      onKeyDown: s,
      closeOnBackdropClick: o,
      closeOnEscape: a,
      aspectRatio: l,
      onAnimationComplete: c,
      motion: u,
      fullscreenViewportPadding: d,
      fullscreenMaxWidth: h
    } = t,
    p = o === void 0 ? !0 : o,
    f = a === void 0 ? !0 : a,
    {
      open: g,
      animationSource: _,
      aspectRatio: b,
      dismissibleConfig: y,
      close: S,
      resolveMotionPreset: k,
      onDialogOpenChange: w,
      activeIndex: T,
      canNavigatePrevious: I,
      canNavigateNext: A,
      goToPrevious: P,
      goToNext: M
    } = Ngi("Lightbox.Popup"),
    N = k("popup", u),
    O = k("backdrop"),
    U = rka[N],
    j = rka[O];
  let $;
  e[0] !== U ? ($ = WZ1(["transform", "opacity"], U), e[0] = U, e[1] = $) : $ = e[1];
  const H = $;
  let W;
  if (e[2] !== i) {
    const Ue = N$t();
    W = yr({
      rootClass: "ui-lightbox-popup",
      stylexStyles: Ue.popup,
      className: i
    }), e[2] = i, e[3] = W;
  } else W = e[3];
  const z = W;
  let K;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    x: 0,
    y: 0
  }, e[4] = K) : K = e[4];
  const [G, Y] = Ykt(K),
    [Q, X] = Ykt(!1);
  let ee;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (ee = {
    x: 0,
    y: 0
  }, e[5] = ee) : ee = e[5];
  const te = D$t(ee);
  let ie;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (ie = {
    x: 0,
    y: 0,
    t: 0
  }, e[6] = ie) : ie = e[6];
  const re = D$t(ie);
  let se;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (se = {
    vx: 0,
    vy: 0
  }, e[7] = se) : se = e[7];
  const oe = D$t(se);
  let le;
  e[8] !== y ? (le = Ue => {
    y && qZ1(Ue) && (Ue.currentTarget.setPointerCapture(Ue.pointerId), X(!0), te.current = {
      x: Ue.clientX,
      y: Ue.clientY
    }, re.current = {
      x: Ue.clientX,
      y: Ue.clientY,
      t: performance.now()
    }, oe.current = {
      vx: 0,
      vy: 0
    });
  }, e[8] = y, e[9] = le) : le = e[9];
  const ce = le;
  let ae;
  e[10] !== y || e[11] !== Q ? (ae = Ue => {
    if (!Q || !y) return;
    const Pe = Ue.clientX - te.current.x,
      Oe = Ue.clientY - te.current.y,
      Je = performance.now(),
      it = Math.max(1, Je - re.current.t);
    oe.current = {
      vx: (Ue.clientX - re.current.x) / it * 1e3,
      vy: (Ue.clientY - re.current.y) / it * 1e3
    }, re.current = {
      x: Ue.clientX,
      y: Ue.clientY,
      t: Je
    }, Y({
      x: Pe,
      y: Oe
    });
  }, e[10] = y, e[11] = Q, e[12] = ae) : ae = e[12];
  const de = ae;
  let ue;
  e[13] !== S || e[14] !== y || e[15] !== G.x || e[16] !== G.y || e[17] !== Q ? (ue = () => {
    if (!Q || !y) return;
    const Ue = Math.hypot(G.x, G.y),
      Pe = Math.hypot(oe.current.vx, oe.current.vy),
      Oe = y.threshold ?? 100,
      Je = y.velocity ?? 500,
      it = Ue > Oe || Pe > Je;
    if (X(!1), it) {
      S(), Y({
        x: 0,
        y: 0
      });
      return;
    }
    Y({
      x: 0,
      y: 0
    });
  }, e[13] = S, e[14] = y, e[15] = G.x, e[16] = G.y, e[17] = Q, e[18] = ue) : ue = e[18];
  const pe = ue,
    me = Math.hypot(G.x, G.y),
    fe = Math.max(.95, 1 - me / 2e3),
    be = Math.max(.92, 1 - me / 1500);
  let ge;
  e[19] !== T || e[20] !== A || e[21] !== I || e[22] !== M || e[23] !== P ? (ge = {
    activeIndex: T,
    canGoPrevious: I,
    canGoNext: A,
    goPrevious: P,
    goNext: M
  }, e[19] = T, e[20] = A, e[21] = I, e[22] = M, e[23] = P, e[24] = ge) : ge = e[24];
  const _e = ge;
  let Ee;
  e[25] !== A || e[26] !== I || e[27] !== M || e[28] !== P ? (Ee = Ue => {
    Ue.defaultPrevented || (Ue.key === "ArrowLeft" && I ? (Ue.preventDefault(), P()) : Ue.key === "ArrowRight" && A && (Ue.preventDefault(), M()));
  }, e[25] = A, e[26] = I, e[27] = M, e[28] = P, e[29] = Ee) : Ee = e[29];
  const ye = Ee;
  let Te, Ce;
  e[30] !== A || e[31] !== I || e[32] !== ye || e[33] !== g ? (Te = () => {
    if (!(!g || !I && !A)) return window.addEventListener("keydown", ye), () => {
      window.removeEventListener("keydown", ye);
    };
  }, Ce = [g, I, A, ye], e[30] = A, e[31] = I, e[32] = ye, e[33] = g, e[34] = Te, e[35] = Ce) : (Te = e[34], Ce = e[35]), cBr(Te, Ce);
  let De;
  e[36] !== n || e[37] !== _e ? (De = typeof n == "function" ? n(_e) : n, e[36] = n, e[37] = _e, e[38] = De) : De = e[38];
  const Re = De,
    Me = l ?? b,
    Fe = `translate3d(${G.x}px, ${G.y}px, 0) scale(${fe})`,
    we = Q ? "none" : H;
  let $e;
  e[39] !== be || e[40] !== z.style || e[41] !== Fe || e[42] !== we ? ($e = {
    ...z.style,
    transform: Fe,
    opacity: be,
    transition: we
  }, e[39] = be, e[40] = z.style, e[41] = Fe, e[42] = we, e[43] = $e) : $e = e[43];
  let Le;
  e[44] !== ce || e[45] !== pe || e[46] !== de || e[47] !== z.className || e[48] !== Re || e[49] !== $e ? (Le = YWe("div", {
    className: z.className,
    style: $e,
    onPointerDown: ce,
    onPointerMove: de,
    onPointerUp: pe,
    onPointerCancel: pe,
    children: Re
  }), e[44] = ce, e[45] = pe, e[46] = de, e[47] = z.className, e[48] = Re, e[49] = $e, e[50] = Le) : Le = e[50];
  let qe;
  return e[51] !== _ || e[52] !== r || e[53] !== j || e[54] !== p || e[55] !== f || e[56] !== h || e[57] !== d || e[58] !== c || e[59] !== w || e[60] !== s || e[61] !== g || e[62] !== U || e[63] !== Me || e[64] !== Le ? (qe = YWe(xr, {
    open: g,
    onOpenChange: w,
    size: "fullscreen",
    animationSource: _,
    aspectRatio: Me,
    closeOnBackdropClick: p,
    closeOnEscape: f,
    onAnimationComplete: c,
    "aria-label": r,
    onKeyDown: s,
    className: "ui-lightbox-popup-dialog",
    backdropClassName: "ui-lightbox-backdrop",
    backdropStylexStyles: Dgi,
    fullscreenTransition: U,
    fullscreenBackdropTransition: j,
    fullscreenViewportPadding: d,
    fullscreenMaxWidth: h,
    children: Le
  }), e[51] = _, e[52] = r, e[53] = j, e[54] = p, e[55] = f, e[56] = h, e[57] = d, e[58] = c, e[59] = w, e[60] = s, e[61] = g, e[62] = U, e[63] = Me, e[64] = Le, e[65] = qe) : qe = e[65], qe;
}
function QZ1(t) {
  const e = XWe(9);
  let n, i, r;
  e[0] !== t ? ({
    children: n,
    style: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (s = N$t(), e[4] = s) : s = e[4];
  const o = s;
  let a;
  return e[5] !== n || e[6] !== i || e[7] !== r ? (a = YWe(xr.Title, {
    rootStyle: o.title,
    style: r,
    ...i,
    children: n
  }), e[5] = n, e[6] = i, e[7] = r, e[8] = a) : a = e[8], a;
}
function ZZ1(t) {
  const e = XWe(9);
  let n, i, r;
  e[0] !== t ? ({
    children: n,
    style: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (s = N$t(), e[4] = s) : s = e[4];
  const o = s;
  let a;
  return e[5] !== n || e[6] !== i || e[7] !== r ? (a = YWe(xr.Description, {
    rootStyle: o.description,
    style: r,
    ...i,
    children: n
  }), e[5] = n, e[6] = i, e[7] = r, e[8] = a) : a = e[8], a;
}
function JZ1(t) {
  const e = XWe(18);
  let n, i, r, s, o;
  e[0] !== t ? ({
    children: o,
    className: n,
    onClick: i,
    style: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = o === void 0 ? "Close" : o,
    {
      close: l
    } = Ngi("Lightbox.Close");
  let c;
  e[6] !== l || e[7] !== i ? (c = f => {
    i?.(f), !f.defaultPrevented && l();
  }, e[6] = l, e[7] = i, e[8] = c) : c = e[8];
  const u = c;
  let d;
  if (e[9] !== n || e[10] !== s) {
    const f = N$t();
    d = yr({
      rootClass: "ui-lightbox-close",
      stylexStyles: f.close,
      className: n,
      style: s
    }), e[9] = n, e[10] = s, e[11] = d;
  } else d = e[11];
  const h = d;
  let p;
  return e[12] !== a || e[13] !== h.className || e[14] !== h.style || e[15] !== u || e[16] !== r ? (p = YWe("button", {
    type: "button",
    className: h.className,
    style: h.style,
    onClick: u,
    ...r,
    children: a
  }), e[12] = a, e[13] = h.className, e[14] = h.style, e[15] = u, e[16] = r, e[17] = p) : p = e[17], p;
}
var ika,
  Xkt,
  rka,
  ska,
  GZh,
  qZh,
  yM,
  oka = L({
    "Lightbox.js"() {
      "use strict";

      E(), JSa(), tka(), Zu(), HZ(), ika = "(prefers-reduced-motion: reduce)", Xkt = {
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
      }, rka = {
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
      }, ska = HZh(function (e, n) {
        const i = XWe(44);
        let r, s, o, a, l, c, u, d, h, p;
        i[0] !== e ? ({
          children: s,
          className: o,
          contextPart: p,
          sourceRef: d,
          onClick: c,
          motion: l,
          itemIndex: a,
          aspectRatio: r,
          style: h,
          ...u
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = l, i[6] = c, i[7] = u, i[8] = d, i[9] = h, i[10] = p) : (r = i[1], s = i[2], o = i[3], a = i[4], l = i[5], c = i[6], u = i[7], d = i[8], h = i[9], p = i[10]);
        const f = p === void 0 ? "Lightbox.Trigger" : p,
          {
            openFromElement: g,
            registerItemElement: _,
            registerItemAspectRatio: b
          } = Ngi(f),
          y = D$t(null);
        let S;
        i[11] !== a || i[12] !== n || i[13] !== _ || i[14] !== d ? (S = j => {
          y.current = j, typeof n == "function" ? n(j) : n && (n.current = j), a !== void 0 && _(a, d?.current ?? j);
        }, i[11] = a, i[12] = n, i[13] = _, i[14] = d, i[15] = S) : S = i[15];
        const k = S;
        let w;
        i[16] !== r || i[17] !== a || i[18] !== c || i[19] !== g || i[20] !== _ || i[21] !== d ? (w = j => {
          if (c?.(j), j.defaultPrevented) return;
          const $ = d?.current ?? y.current;
          a !== void 0 && _(a, $), g($, {
            itemIndex: a,
            aspectRatio: r
          });
        }, i[16] = r, i[17] = a, i[18] = c, i[19] = g, i[20] = _, i[21] = d, i[22] = w) : w = i[22];
        const T = w;
        let I, A;
        i[23] !== r || i[24] !== a || i[25] !== b ? (I = () => {
          if (a !== void 0) return b(a, r), () => {
            b(a, void 0);
          };
        }, A = [a, r, b], i[23] = r, i[24] = a, i[25] = b, i[26] = I, i[27] = A) : (I = i[26], A = i[27]), cBr(I, A);
        let P, M;
        i[28] !== a || i[29] !== _ || i[30] !== d ? (P = () => {
          a !== void 0 && _(a, d?.current ?? y.current ?? null);
        }, M = [a, _, d], i[28] = a, i[29] = _, i[30] = d, i[31] = P, i[32] = M) : (P = i[31], M = i[32]), cBr(P, M);
        let N;
        if (i[33] !== o || i[34] !== h) {
          const j = N$t();
          N = yr({
            rootClass: "ui-lightbox-trigger",
            stylexStyles: j.trigger,
            className: o,
            style: h
          }), i[33] = o, i[34] = h, i[35] = N;
        } else N = i[35];
        const O = N;
        let U;
        return i[36] !== s || i[37] !== T || i[38] !== l || i[39] !== u || i[40] !== k || i[41] !== O.className || i[42] !== O.style ? (U = YWe("button", {
          type: "button",
          ref: k,
          className: O.className,
          style: O.style,
          "data-motion": l,
          onClick: T,
          ...u,
          children: s
        }), i[36] = s, i[37] = T, i[38] = l, i[39] = u, i[40] = k, i[41] = O.className, i[42] = O.style, i[43] = U) : U = i[43], U;
      }), GZh = ska, qZh = HZh(function (e, n) {
        const i = XWe(12);
        let r, s, o;
        i[0] !== e ? ({
          className: r,
          style: o,
          ...s
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        let a;
        if (i[4] !== r || i[5] !== o) {
          const u = N$t();
          a = yr({
            rootClass: "ui-lightbox-grid-item",
            stylexStyles: u.gridItem,
            className: r,
            style: o
          }), i[4] = r, i[5] = o, i[6] = a;
        } else a = i[6];
        const l = a;
        let c;
        return i[7] !== l.className || i[8] !== l.style || i[9] !== s || i[10] !== n ? (c = YWe(ska, {
          ref: n,
          className: l.className,
          contextPart: "Lightbox.GridItem",
          style: l.style,
          ...s
        }), i[7] = l.className, i[8] = l.style, i[9] = s, i[10] = n, i[11] = c) : c = i[11], c;
      }), yM = {
        Root: zZ1,
        Grid: VZ1,
        GridItem: qZh,
        Trigger: GZh,
        Portal: KZ1,
        Backdrop: YZ1,
        Popup: XZ1,
        Title: QZ1,
        Description: ZZ1,
        Close: JZ1
      };
    }
  });
function eJ1() {
  return zZh;
}