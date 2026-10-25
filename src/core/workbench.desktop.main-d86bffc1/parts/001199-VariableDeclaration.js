var rtu,
  _2s,
  b2s,
  z8t,
  Lxn = W({
    "ToolCallCard.js"() {
      "use strict";

      I(), Ac(), M_e(), yh(), Ade(), ip(), rtu = 80, _2s = 2, b2s = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, z8t = {
        body: {
          kWkggS: "ui-jbqb8w",
          $$css: !0
        },
        streamingFade: {
          kVAEAm: "ui-10l6tqk",
          krVfgx: "ui-1ey2m1c",
          kbCHJM: "ui-u96u03",
          kCIrl2: "ui-3m8u43",
          kZKoxP: "ui-1vatr1o",
          kKwaWg: "ui-u5sbjj",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        expandButton: {
          kVAEAm: "ui-10l6tqk",
          kbCHJM: "ui-u96u03",
          kCIrl2: "ui-3m8u43",
          krVfgx: "ui-1ey2m1c",
          kZKoxP: "ui-1a6rlst",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-1mmyrcj",
          kE3dHu: "ui-1uhho1l",
          kGNEyG: "ui-uk3077",
          kWkggS: "ui-jbqb8w",
          kKwaWg: "ui-u5sbjj",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kkrTdU: "ui-1ypdohk",
          k1xSpc: "ui-78zum5",
          kjj79g: "ui-l56j7k",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          $$css: !0
        },
        expandIcon: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          kMwMTN: "ui-19aaqeu ui-1xd8g3f",
          kSiTet: "ui-g01cxk ui-15aqy90",
          k1ekBW: "ui-1mz1wvm",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        expandIconVisible: {
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        }
      };
    }
  });
import { jsx as i3i, jsxs as HVf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as WVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GVf(e) {
  return [ZQe.root, e ? ZQe.clickable : null, e ? otu : null];
}
function stu(e = "default") {
  return [ZQe.action, e === "dimmed" ? ZQe.actionDimmed : null];
}
function jVf(e = "default") {
  return [ZQe.details, e === "dimmed" ? ZQe.detailsDimmed : null];
}
function r0(e) {
  const t = WVf(35),
    {
      action: n,
      details: i,
      icon: r,
      tone: s,
      onClick: o,
      onContextMenu: a,
      rootStyle: c,
      detailsStyle: l
    } = e,
    u = s === void 0 ? "default" : s,
    h = e.loading === !0;
  let p;
  t[0] !== o || t[1] !== c ? (p = qr({
    rootClass: "ui-tool-call-line",
    stylexStyles: [GVf(o != null), c],
    className: ri(o && "ui-tool-call-line--clickable")
  }), t[0] = o, t[1] = c, t[2] = p) : p = t[2];
  const g = p;
  let f;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (f = qr({
    rootClass: "ui-tool-call-line-icon",
    stylexStyles: ZQe.icon
  }), t[3] = f) : f = t[3];
  const v = f;
  let b;
  t[4] !== h || t[5] !== u ? (b = qr({
    rootClass: "ui-tool-call-line-action",
    stylexStyles: stu(u),
    className: h ? "ui-tool-call-line-shimmer" : void 0
  }), t[4] = h, t[5] = u, t[6] = b) : b = t[6];
  const y = b;
  let w;
  t[7] !== l || t[8] !== u ? (w = qr({
    rootClass: "ui-tool-call-line-details",
    stylexStyles: [jVf(u), l]
  }), t[7] = l, t[8] = u, t[9] = w) : w = t[9];
  const E = w,
    x = o ? "button" : void 0,
    A = o ? 0 : void 0,
    M = o ? "" : void 0;
  let D;
  t[10] !== o ? (D = o ? B => {
    (B.key === "Enter" || B.key === " ") && (B.preventDefault(), o());
  } : void 0, t[10] = o, t[11] = D) : D = t[11];
  let L;
  t[12] !== r ? (L = r && i3i("span", {
    className: v.className,
    style: v.style,
    children: r
  }), t[12] = r, t[13] = L) : L = t[13];
  let O;
  t[14] !== n || t[15] !== y || t[16] !== e.action || t[17] !== e.loading || t[18] !== u ? (O = n != null && i3i("span", {
    className: y.className,
    style: y.style,
    children: e.loading === !0 && e.action !== void 0 ? i3i(Oyt, {
      color: u === "dimmed" ? "tertiary" : "secondary",
      children: e.action
    }) : n
  }), t[14] = n, t[15] = y, t[16] = e.action, t[17] = e.loading, t[18] = u, t[19] = O) : O = t[19];
  let F;
  t[20] !== i || t[21] !== E ? (F = i && i3i("span", {
    className: E.className,
    style: E.style,
    children: i
  }), t[20] = i, t[21] = E, t[22] = F) : F = t[22];
  let H;
  return t[23] !== o || t[24] !== a || t[25] !== g.className || t[26] !== g.style || t[27] !== O || t[28] !== F || t[29] !== x || t[30] !== A || t[31] !== M || t[32] !== D || t[33] !== L ? (H = HVf("div", {
    role: x,
    tabIndex: A,
    className: g.className,
    style: g.style,
    "data-tool-call-line-clickable": M,
    onClick: o,
    onContextMenu: a,
    onKeyDown: D,
    children: [L, O, F]
  }), t[23] = o, t[24] = a, t[25] = g.className, t[26] = g.style, t[27] = O, t[28] = F, t[29] = x, t[30] = A, t[31] = M, t[32] = D, t[33] = L, t[34] = H) : H = t[34], H;
}
var otu,
  ZQe,
  Yse = W({
    "ToolCallLine.js"() {
      "use strict";

      I(), zQe(), Tf(), yh(), otu = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, ZQe = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          khDVqt: "ui-uxw1ft",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          kfSwDN: "ui-87ps6o",
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        },
        clickable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        icon: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kLWn49: "ui-14ju556",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        action: {
          kMwMTN: "ui-19aaqeu ui-dezrh0",
          k63SB2: "ui-20ajya",
          kmuXW: "ui-2lah0s",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        details: {
          kMwMTN: "ui-4b2ntj ui-7wfkjj",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        },
        actionDimmed: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        detailsDimmed: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      };
    }
  }),
  atu = {};
rc(atu, {
  VirtualizedDiff: () => XVf
});
import { jsx as nUe, jsxs as ctu, Fragment as VVf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as ltu, useState as y2s, useEffect as S2s, memo as zVf, useMemo as QQe, useCallback as K8t } from "./react-runtime/react/esm-index-production.js";
function utu(e, t, n) {
  const i = [];
  for (let r = 0; r < e.length; r += t) {
    const s = e.slice(r, r + t);
    i.push({
      key: n ? `group-${r}` : `group-${r}-${s.length}`,
      startLineIndex: r,
      items: s
    });
  }
  return i;
}
function KVf(e, t) {
  const n = e.item;
  if ($E(n)) return 1;
  if ("left" in n) {
    const i = n;
    return t.rowCountForPair(i.left?.content, i.right?.content);
  }
  return t.rowCountFor(n.content);
}
function YVf(e) {
  const t = qVf(33),
    {
      group: n,
      intersectionObserver: i,
      initialVirtualizedLineCount: r,
      lineHeightPx: s,
      showExpandButtons: o,
      onRootWidthChange: a,
      onVisibilityChange: c,
      renderItem: l,
      trackRootWidth: u,
      wrapLayout: h
    } = e,
    p = ltu(null),
    g = azl(),
    [f, v] = y2s(n.startLineIndex < r);
  let b, y;
  t[0] !== i || t[1] !== a || t[2] !== u ? (b = () => {
    const B = p.current;
    if (B) return i.observe(B, G => {
      const j = u ? G.rootBounds?.width ?? null : null;
      j && j > 0 && a(j);
      const q = G.isIntersecting;
      v(z => z === q ? z : q);
    });
  }, y = [i, a, u], t[0] = i, t[1] = a, t[2] = u, t[3] = b, t[4] = y) : (b = t[3], y = t[4]), S2s(b, y);
  let w, E;
  t[5] !== n.key || t[6] !== f || t[7] !== c ? (w = () => {
    c(n.key, f);
  }, E = [n.key, f, c], t[5] = n.key, t[6] = f, t[7] = c, t[8] = w, t[9] = E) : (w = t[8], E = t[9]), S2s(w, E);
  let x, A, M;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (M = Pn(FBf()), x = p, A = ri("ui-default-diff__virtual-group-wrapper", M.className), t[10] = x, t[11] = A, t[12] = M) : (x = t[10], A = t[11], M = t[12]);
  const D = M.style;
  let L;
  if (t[13] !== n.items || t[14] !== s || t[15] !== o || t[16] !== g || t[17] !== h) {
    let B;
    t[19] !== s || t[20] !== o || t[21] !== g || t[22] !== h ? (B = (G, j) => G + ($E(j.item) ? bzl(s, o && (j.item.unloadedEdge === void 0 || g !== "unavailable"), j.item.lineCount) : s * (h ? KVf(j, h) : 1)), t[19] = s, t[20] = o, t[21] = g, t[22] = h, t[23] = B) : B = t[23], L = n.items.reduce(B, 0), t[13] = n.items, t[14] = s, t[15] = o, t[16] = g, t[17] = h, t[18] = L;
  } else L = t[18];
  let O;
  t[24] !== L ? (O = {
    ...D,
    minHeight: L
  }, t[24] = L, t[25] = O) : O = t[25];
  let F;
  t[26] !== n.items || t[27] !== f || t[28] !== l ? (F = f ? n.items.map(l) : null, t[26] = n.items, t[27] = f, t[28] = l, t[29] = F) : F = t[29];
  let H;
  return t[30] !== F || t[31] !== O ? (H = nUe("div", {
    ref: x,
    className: A,
    style: O,
    children: F
  }), t[30] = F, t[31] = O, t[32] = H) : H = t[32], H;
}
function XVf({
  intersectionObserver: e,
  initialVirtualizedLineCount: t = dtu,
  virtualizationGroupSize: n = htu,
  trackRootWidth: i = !0,
  stableGroupKeys: r = !1,
  fontSizePx: s = hOi,
  gutterFontSizePx: o = pOi,
  lineHeightPx: a = NIn,
  initialRevealedRanges: c,
  stylexStyles: l,
  ...u
}) {
  const {
      renderItems: h,
      diffLines: p,
      visibleLineTokens: g,
      asyncLineTokens: f,
      precomputedLineTokens: v,
      showLineNumbers: b,
      showPlusMinus: y,
      coloredLineNumbers: w,
      showAccentStrip: E,
      tabSize: x,
      className: A,
      style: M,
      showScrollbar: D,
      wordWrap: L,
      viewMode: O,
      minSplitViewWidth: F,
      unloadedUnchangedFetchState: H
    } = dOi(u),
    B = ht => nUe(ozl, {
      state: H,
      children: ht
    }),
    G = QQe(() => Math.max(1, Math.floor(n)), [n]),
    j = QQe(() => Math.max(0, Math.floor(t)), [t]),
    q = u.expandableUnchanged ?? !1,
    z = q || u.onRequestExpandUnchanged !== void 0,
    [Y, Z] = NDs(O, F),
    {
      expandedRenderItems: X,
      revealedRanges: K,
      handleExpandUp: Q,
      handleExpandDown: te,
      handleExpandAll: ee
    } = HDs(h, p, q, c, u.onRequestExpandUnchanged),
    ne = pu(u.onRevealedRangesChange);
  S2s(() => {
    ne.current?.(K);
  }, [K, ne]);
  const oe = QQe(() => ADs(X), [X]),
    ce = pzl(oe, u, Y),
    {
      wrapLayout: le,
      measureRow: ue
    } = TDs({
      enabled: L,
      tabSize: x,
      viewMode: Y,
      showLineNumbers: b,
      showPlusMinus: y,
      showAccentStrip: E,
      interactionEnabled: ce.enabled
    }),
    de = ce.selectionBounds != null ? `${ce.selectionBounds.a}-${ce.selectionBounds.b}` : null,
    {
      scrollRootRef: pe,
      overlayDockContentClass: fe,
      renderOverlayDock: me
    } = vzl({
      overlaySelectionActionsVisible: ce.overlaySelectionActionsVisible,
      selectionRangeKey: de,
      rowCount: ce.rowCount,
      viewMode: Y,
      selectionOverlaySplitPane: ce.selectionOverlaySplitPane
    }),
    Ce = pu(u.scrollableRef),
    ye = K8t(ht => {
      pe.current = ht, Z(ht), Ce.current?.(ht);
    }, [pe, Z, Ce]),
    ke = Y === "split" && ce.overlaySelectionActionsVisible ? ce.selectionOverlaySplitPane ?? "right" : null,
    Re = Y === "split",
    Ne = QQe(() => Re ? lzl(mDs(oe)) : [], [Re, oe]),
    Ke = QQe(() => Re ? utu(Ne, G, r) : [], [Re, Ne, G, r]),
    qe = QQe(() => Re ? [] : utu(oe, G, r), [Re, oe, G, r]),
    je = Re ? Ne.length : oe.length,
    [it, Ge] = y2s(() => new Set()),
    Xe = ltu(r);
  Xe.current !== r && (Xe.current = r, Ge(new Set()));
  const Be = K8t((ht, Ot) => {
      Ge(Tt => {
        if (Tt.has(ht) === Ot) return Tt;
        const Wt = new Set(Tt);
        return Ot ? Wt.add(ht) : Wt.delete(ht), Wt;
      });
    }, []),
    dt = QQe(() => {
      const ht = Re ? Ke : qe,
        Ot = [];
      for (const Tt of ht) (Tt.startLineIndex < j || it.has(Tt.key)) && Ot.push(...Tt.items);
      return Ot;
    }, [Re, j, Ke, qe, it]),
    Qe = uOi({
      lineTokenizer: u.lineTokenizer,
      entries: dt,
      original: u.original,
      modified: u.modified,
      language: u.language,
      existingLineTokens: u.precomputedLineTokens,
      enabled: !u.sync
    }) ?? f,
    [lt, xe] = y2s(void 0),
    rt = QQe(() => {
      if (!(!i || lt === void 0 || L)) return {
        minWidth: `max(100%, ${lt}px)`
      };
    }, [i, lt, L]),
    Ue = K8t(ht => {
      xe(Ot => Ot === ht ? Ot : ht);
    }, []),
    mt = K8t(ht => nUe(FIn, {
      entry: ht,
      side: "left",
      visibleLineTokens: g,
      asyncLineTokens: Qe,
      precomputedLineTokens: v,
      showLineNumbers: b,
      coloredLineNumbers: w,
      showAccentStrip: E,
      onExpandUp: Q,
      onExpandDown: te,
      onExpandAll: ee,
      splitPaneInteraction: ce.enabled ? ce.splitPaneInteraction : void 0,
      wrapLayout: le
    }, ht.key), [Qe, w, v, E, b, g, Q, te, ee, ce.enabled, ce.splitPaneInteraction, le]),
    at = K8t(ht => nUe(FIn, {
      entry: ht,
      side: "right",
      visibleLineTokens: g,
      asyncLineTokens: Qe,
      precomputedLineTokens: v,
      showLineNumbers: b,
      coloredLineNumbers: w,
      showAccentStrip: E,
      onExpandUp: Q,
      onExpandDown: te,
      onExpandAll: ee,
      splitPaneInteraction: ce.enabled ? ce.splitPaneInteraction : void 0,
      wrapLayout: le
    }, ht.key), [Qe, w, v, E, b, g, Q, te, ee, ce.enabled, ce.splitPaneInteraction, le]),
    Je = K8t(ht => nUe(BIn, {
      entry: ht,
      visibleLineTokens: g,
      asyncLineTokens: Qe,
      precomputedLineTokens: v,
      showLineNumbers: b,
      showPlusMinus: y,
      coloredLineNumbers: w,
      showAccentStrip: E,
      onExpandUp: Q,
      onExpandDown: te,
      onExpandAll: ee,
      lineInteraction: ce.enabled ? ce.lineInteractionForEntry : void 0,
      wrapLayout: le
    }, ht.key), [Qe, w, v, E, b, y, g, Q, te, ee, ce.enabled, ce.lineInteractionForEntry, le]);
  return B(Re ? nUe(ODs, {
    className: ri(A, ce.enabled && "ui-default-diff--interaction"),
    style: M,
    fontSizePx: s,
    gutterFontSizePx: o,
    lineHeightPx: a,
    showScrollbar: D,
    tabSize: x,
    minHeight: je * a,
    wordWrap: L,
    stylexStyles: l,
    scrollableRef: ye,
    splitOverlayPane: ke,
    splitOverlayContentClassName: fe,
    splitOverlayChildren: me(ce.overlaySelectionActions),
    leftChildren: ctu(VVf, {
      children: [ue, Ke.map(ht => nUe(r3i, {
        group: ht,
        intersectionObserver: e,
        initialVirtualizedLineCount: j,
        lineHeightPx: a,
        showExpandButtons: z,
        onRootWidthChange: Ue,
        onVisibilityChange: Be,
        renderItem: mt,
        trackRootWidth: i,
        wrapLayout: le
      }, ht.key))]
    }),
    rightChildren: Ke.map(ht => nUe(r3i, {
      group: ht,
      intersectionObserver: e,
      initialVirtualizedLineCount: j,
      lineHeightPx: a,
      showExpandButtons: z,
      onRootWidthChange: Ue,
      onVisibilityChange: Be,
      renderItem: at,
      trackRootWidth: i,
      wrapLayout: le
    }, ht.key))
  }) : ctu(lOi, {
    className: ri(A, ce.enabled && "ui-default-diff--interaction"),
    style: M,
    fontSizePx: s,
    gutterFontSizePx: o,
    lineHeightPx: a,
    showScrollbar: D,
    tabSize: x,
    minHeight: je * a,
    contentStyle: rt,
    contentClassName: fe,
    wordWrap: L,
    stylexStyles: l,
    scrollableRef: ye,
    children: [ue, qe.map(ht => nUe(r3i, {
      group: ht,
      intersectionObserver: e,
      initialVirtualizedLineCount: j,
      lineHeightPx: a,
      showExpandButtons: z,
      onRootWidthChange: Ue,
      onVisibilityChange: Be,
      renderItem: Je,
      trackRootWidth: i,
      wrapLayout: le
    }, ht.key)), me(ce.overlaySelectionActions)]
  }));
}
var dtu,
  htu,
  r3i,
  ZVf = W({
    "VirtualizedDiff.js"() {
      "use strict";

      I(), Ac(), lX(), Tf(), j4e(), sOi(), WDs(), rzl(), czl(), uzl(), gzl(), _zl(), wDs(), dtu = 200, htu = 64, r3i = zVf(YVf);
    }
  });
import { jsx as MM, jsxs as Wyt, Fragment as k2s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as QVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as w2s, memo as JVf, useMemo as iUe, useRef as eqf, useCallback as JQe, useLayoutEffect as tqf, Suspense as C2s } from "./react-runtime/react/esm-index-production.js";
function ptu(e) {
  return [TA.root, e.minimal ? TA.minimal : null, e.minimal && e.deleteKind ? TA.deleteMinimal : null];
}
function nqf() {
  return [_tu, TA.minimalHeader];
}
function iqf() {
  return TA.planIcon;
}
function T2s(e) {
  return [TA.filename, e.minimal ? TA.filenameMinimal : null, e.minimal && !e.deleteKind ? TA.filenameMinimalHoverHighlight : null, e.deleteKind ? TA.filenameDelete : null];
}
function rqf() {
  return TA.filenameButton;
}
function sqf(e) {
  return [TA.stats, e.minimal ? TA.statsMinimal : null];
}
function oqf() {
  return TA.additions;
}
function aqf() {
  return TA.deletions;
}
function cqf(e) {
  return [TA.minimalExpandButton, e.expanded ? TA.minimalExpandButtonExpanded : null];
}
function lqf(e) {
  return [TA.minimalExpandIcon, e.expanded ? TA.minimalExpandIconExpanded : null];
}
function uqf() {
  return TA.minimalContent;
}
function dqf() {
  return TA.content;
}
function hqf() {
  return TA.preview;
}
function pqf(e) {
  return [TA.scrollArea, e.expanded ? TA.expandedScrollArea : null];
}
function E2s(e) {
  const t = QVf(3),
    {
      content: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-uve7l6 ui-16b7oty ui-1rgtt3y ui-o7x2bt ui-1heor9g ui-13r5tfd ui-1sdyfia"
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = MM("pre", {
    className: r.className,
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
function mqf(e) {
  const t = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
  return t === -1 ? e : e.slice(t + 1);
}
function gqf(e) {
  const t = mtu(e);
  if (t === 0) return 0;
  let n = 0;
  for (let i = 0; i < t; i++) {
    const r = e.charCodeAt(i);
    (r === 10 || r === 13 && e.charCodeAt(i + 1) !== 10) && n++;
  }
  return n + 1;
}
function fqf(e) {
  return e.toLowerCase().endsWith(".plan.md");
}
function vqf(e) {
  return s3i || (s3i = document.createElement("canvas"), Nxn = s3i.getContext("2d")), Nxn ? (Nxn.font = getComputedStyle(e).font, Nxn.measureText("x").width) : 0;
}
function _qf(e, t) {
  let n = 0;
  for (const i of e) if (i === " ") n++;else if (i === "	") n += t;else break;
  return n;
}
function bqf(e, t) {
  if (t <= 0 || e.length === 0) return "";
  let n = e.length;
  for (; n > 0;) {
    const r = e.charCodeAt(n - 1);
    if (r !== 10 && r !== 13) break;
    n--;
  }
  if (n === 0) return "";
  let i = 0;
  for (let r = n - 1; r >= 0; r--) {
    const s = e.charCodeAt(r),
      o = s === 10,
      a = s === 13 && e.charCodeAt(r + 1) !== 10;
    if ((o || a) && (i++, i === t)) return e.slice(r + 1, n);
  }
  return e.slice(0, n);
}
function mtu(e) {
  let t = e.length;
  for (; t > 0;) {
    const n = e.charCodeAt(t - 1);
    if (n !== 10 && n !== 13) break;
    t--;
  }
  return t;
}
function yqf(e, t) {
  const n = gDs(e, t);
  let i = 0;
  for (let r = 0; r < n.length; r++) {
    const s = n[r];
    if ($E(s)) {
      r === 0 || r === n.length - 1 || i++;
      continue;
    }
    i++;
  }
  return i;
}