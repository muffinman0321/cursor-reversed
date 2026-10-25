var TSa,
  ESa,
  NQh,
  LQh,
  OQh,
  FQh,
  BQh = L({
    "DiffWrapMeasure.js"() {
      "use strict";

      E(), Za(), Goe(), rv(), bQh(), V9r(), TSa = 64, ESa = 32, NQh = "x".repeat(TSa), LQh = "\u4E00".repeat(ESa), OQh = 8, FQh = uQ1(function (e) {
        const n = MQh(46),
          {
            viewMode: i,
            showLineNumbers: r,
            showPlusMinus: s,
            showAccentStrip: o,
            interactionEnabled: a,
            onMetrics: l
          } = e,
          c = DQh(null),
          u = DQh(null),
          d = jo(l);
        let h;
        n[0] !== d ? (h = G => {
          if (!G) return;
          const Y = X => {
              const ee = c.current?.getBoundingClientRect().width,
                te = u.current?.getBoundingClientRect().width;
              if (!ee || X <= 0) return;
              const ie = ee / TSa,
                re = te ? te / ESa : ie * 2;
              d.current({
                contentWidthPx: X,
                charWidthPx: ie,
                columnsForFullWidthChar: re / ie
              });
            },
            Q = new ResizeObserver(X => {
              const ee = X[0]?.contentRect.width;
              ee !== void 0 && Y(ee);
            });
          return Q.observe(G), () => Q.disconnect();
        }, n[0] = d, n[1] = h) : h = n[1];
        const p = h;
        let f;
        if (n[2] !== o || n[3] !== r || n[4] !== s || n[5] !== i) {
          const G = yn(q9r({
              dataType: void 0
            })),
            Y = ee => N5e("span", {
              className: pi("ui-default-diff__line-number", G.className),
              style: G.style
            }, ee),
            Q = yn(G9r({
              type: void 0,
              rangeSelected: !1,
              withIndicatorStrip: o
            })),
            X = yn(xQh({
              type: "unchanged"
            }));
          f = r !== !1 ? K9r("div", {
            className: pi("ui-default-diff__gutter", Q.className),
            style: Q.style,
            children: [r === "partial" || i === "split" ? Y("partial") : [Y("orig"), Y("mod")], s && i === "unified" && N5e("span", {
              className: pi("ui-default-diff__line-indicator", X.className),
              style: X.style,
              children: "\xA0"
            })]
          }) : null, n[2] = o, n[3] = r, n[4] = s, n[5] = i, n[6] = f;
        } else f = n[6];
        const g = f;
        let _;
        n[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = yn(W9r({
          type: "unchanged",
          rangeSelected: !1
        })), n[7] = _) : _ = n[7];
        const b = _;
        let y;
        n[8] !== o ? (y = o ? N5e("div", {
          className: b.className,
          style: b.style
        }) : null, n[8] = o, n[9] = y) : y = n[9];
        const S = y;
        let k, w;
        n[10] !== a ? (k = yn(wgi(), a && H9r(), nQ1()), w = pi("ui-default-diff__line-content", a && "ui-default-diff__line-content--interaction", k.className), n[10] = a, n[11] = k, n[12] = w) : (k = n[11], w = n[12]);
        let T, I;
        n[13] === Symbol.for("react.memo_cache_sentinel") ? (T = N5e("span", {
          ref: c,
          children: NQh
        }), I = N5e("span", {
          ref: u,
          children: LQh
        }), n[13] = T, n[14] = I) : (T = n[13], I = n[14]);
        let A;
        n[15] !== p || n[16] !== k.style || n[17] !== w ? (A = K9r("div", {
          className: w,
          ref: p,
          style: k.style,
          children: [T, I]
        }), n[15] = p, n[16] = k.style, n[17] = w, n[18] = A) : A = n[18];
        const P = A;
        let M;
        n[19] === Symbol.for("react.memo_cache_sentinel") ? (M = yn(tQ1()), n[19] = M) : M = n[19];
        const N = M;
        if (i === "split") {
          let G;
          n[20] === Symbol.for("react.memo_cache_sentinel") ? (G = yn(wSa({
            type: "unchanged",
            rangeSelected: !1
          })), n[20] = G) : G = n[20];
          const Y = G;
          let Q;
          n[21] === Symbol.for("react.memo_cache_sentinel") ? (Q = yn(TQh()), n[21] = Q) : Q = n[21];
          const X = Q;
          let ee;
          n[22] !== X.className || n[23] !== X.style || n[24] !== P ? (ee = N5e("div", {
            className: X.className,
            style: X.style,
            children: P
          }), n[22] = X.className, n[23] = X.style, n[24] = P, n[25] = ee) : ee = n[25];
          let te;
          return n[26] !== S || n[27] !== Y.className || n[28] !== Y.style || n[29] !== g || n[30] !== ee ? (te = N5e("div", {
            "aria-hidden": !0,
            className: N.className,
            style: N.style,
            children: K9r("div", {
              className: Y.className,
              style: Y.style,
              children: [S, g, ee]
            })
          }), n[26] = S, n[27] = Y.className, n[28] = Y.style, n[29] = g, n[30] = ee, n[31] = te) : te = n[31], te;
        }
        let O;
        n[32] === Symbol.for("react.memo_cache_sentinel") ? (O = yn(IQh({
          type: "unchanged",
          rangeSelected: !1
        })), n[32] = O) : O = n[32];
        const U = O;
        let j;
        n[33] === Symbol.for("react.memo_cache_sentinel") ? (j = yn(CQh()), n[33] = j) : j = n[33];
        const $ = j;
        let H;
        n[34] === Symbol.for("react.memo_cache_sentinel") ? (H = yn(wQh()), n[34] = H) : H = n[34];
        const W = H;
        let z;
        n[35] !== P || n[36] !== a || n[37] !== W || n[38] !== $ ? (z = a ? N5e("div", {
          className: $.className,
          style: $.style,
          children: N5e("div", {
            className: W.className,
            style: W.style,
            children: P
          })
        }) : P, n[35] = P, n[36] = a, n[37] = W, n[38] = $, n[39] = z) : z = n[39];
        let K;
        return n[40] !== S || n[41] !== g || n[42] !== U.className || n[43] !== U.style || n[44] !== z ? (K = N5e("div", {
          "aria-hidden": !0,
          className: N.className,
          style: N.style,
          children: K9r("div", {
            className: U.className,
            style: U.style,
            children: [S, g, z]
          })
        }), n[40] = S, n[41] = g, n[42] = U.className, n[43] = U.style, n[44] = z, n[45] = K) : K = n[45], K;
      });
    }
  });
import { jsx as pQ1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as mQ1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as fQ1, useContext as gQ1 } from "./react-runtime/react/esm-index-production.js";
function vQ1(t) {
  const e = mQ1(3),
    {
      children: n,
      presentation: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = pQ1(ISa.Provider, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function _Q1() {
  return gQ1(ISa);
}
var ISa,
  UQh = L({
    "default-diff-presentation.js"() {
      "use strict";

      E(), ISa = fQ1("default");
    }
  });
import { jsx as bQ1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yQ1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as SQ1, useContext as kQ1 } from "./react-runtime/react/esm-index-production.js";
function jQh({
  unavailable: t,
  loading: e,
  failed: n
}) {
  return t ? "unavailable" : e ? "loading" : n ? "failed" : "idle";
}
function $Qh(t) {
  const e = yQ1(3),
    {
      children: n,
      state: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = bQ1(xSa.Provider, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function HQh() {
  return kQ1(xSa);
}
var xSa,
  ASa = L({
    "default-diff-unloaded-state.js"() {
      "use strict";

      E(), xSa = SQ1("idle");
    }
  });
function WQh(t) {
  return t instanceof Element ? t : t.parentElement;
}
function GQh(t) {
  if (!t) return;
  const e = t.getAttribute(Y9r);
  if (e === null) return;
  const n = Number.parseInt(e, 10);
  return Number.isFinite(n) ? n : void 0;
}
function qQh(t) {
  const {
    selection: e,
    diffScrollRoot: n,
    containmentRoot: i
  } = t;
  if (e.rangeCount === 0 || e.isCollapsed) return null;
  const r = e.getRangeAt(0),
    s = r.startContainer,
    o = r.endContainer;
  if (!i.contains(s) || !i.contains(o) || !n.contains(s) || !n.contains(o)) return null;
  const a = WQh(s)?.closest(RSa) ?? null,
    l = WQh(o)?.closest(RSa) ?? null;
  if (!a || !l || !n.contains(a) || !n.contains(l)) return null;
  const c = GQh(a),
    u = GQh(l);
  return c === void 0 || u === void 0 ? null : {
    startRow: Math.min(c, u),
    endRow: Math.max(c, u)
  };
}
function Ikn(t) {
  let e = 0;
  return t.map(n => {
    if (kw(n.item)) return {
      ...n,
      rowIndex: -1
    };
    const i = {
      ...n,
      rowIndex: e
    };
    return e++, i;
  });
}
function Cgi(t) {
  let e = 0;
  return t.map(n => {
    if (kw(n.item)) return {
      ...n,
      rowIndex: -1
    };
    const i = {
      ...n,
      rowIndex: e
    };
    return e++, i;
  });
}
var RSa,
  Y9r,
  X9r = L({
    "diff-dom-selection.js"() {
      "use strict";

      E(), M5e(), RSa = "[data-ui-default-diff-interactive-row]", Y9r = "data-ui-default-diff-row-index";
    }
  });
function PSa(t) {
  return (t.endSide ?? t.side) === "deletions" ? "left" : "right";
}
function MSa(t) {
  return t.start <= t.end ? t : {
    start: t.end,
    end: t.start,
    side: t.endSide ?? t.side,
    endSide: t.side
  };
}
function wQ1(t) {
  if (t.left && t.right && t.left === t.right) return [t.left];
  const e = [];
  return t.left && e.push(t.left), t.right && t.right !== t.left && e.push(t.right), e;
}
function CQ1(t, e) {
  const n = MSa(e),
    i = n.start,
    r = n.end,
    s = t.originalLineNumber !== void 0 && t.originalLineNumber >= i && t.originalLineNumber <= r,
    o = t.modifiedLineNumber !== void 0 && t.modifiedLineNumber >= i && t.modifiedLineNumber <= r;
  return s || o;
}
function TQ1(t) {
  switch (t.type) {
    case "added":
      return `+${t.content}`;
    case "removed":
      return `-${t.content}`;
    case "unchanged":
      return ` ${t.content}`;
    default:
      {
        const e = t.type;
        return t.content;
      }
  }
}
function EQ1(t, e, n) {
  const i = Math.max(0, Math.min(e, n)),
    r = Math.min(t.length - 1, Math.max(e, n)),
    s = [];
  for (let o = i; o <= r; o++) {
    const a = t[o];
    a && s.push(...a);
  }
  return s;
}
function zQh(t) {
  return t.map(e => ({
    type: e.type,
    content: e.content,
    originalLineNumber: e.originalLineNumber,
    modifiedLineNumber: e.modifiedLineNumber
  }));
}
function IQ1(t) {
  let e = 1 / 0,
    n = 0,
    i = 1 / 0,
    r = 0;
  for (const s of t) (s.type === "removed" || s.type === "unchanged") && (s.originalLineNumber !== void 0 && (e = Math.min(e, s.originalLineNumber)), n++), (s.type === "added" || s.type === "unchanged") && (s.modifiedLineNumber !== void 0 && (i = Math.min(i, s.modifiedLineNumber)), r++);
  return e === 1 / 0 && (e = i === 1 / 0 ? 1 : i), i === 1 / 0 && (i = e), `@@ -${e},${n} +${i},${r} @@`;
}
function VQh(t) {
  const e = IQ1(t),
    n = t.map(TQ1).join(`
`);
  return `${e}
${n}`;
}
function xQ1(t, e) {
  return `--- a/${e}
+++ b/${e}
${t.unifiedPatchText}`;
}
function AQ1(t, e) {
  const n = e.filter(r => CQ1(r, t)),
    i = zQh(n);
  return {
    range: MSa(t),
    lines: i,
    unifiedPatchText: VQh(n)
  };
}
function RQ1(t, e) {
  const n = zQh(e);
  return {
    range: MSa(t),
    lines: n,
    unifiedPatchText: VQh(e)
  };
}
function PQ1(t) {
  if (t.length === 0) return null;
  let e = 1 / 0,
    n = 0,
    i = 1 / 0,
    r = 0,
    s = !1,
    o = !1;
  for (const a of t) a.originalLineNumber !== void 0 && (s = !0, e = Math.min(e, a.originalLineNumber), n = Math.max(n, a.originalLineNumber)), a.modifiedLineNumber !== void 0 && (o = !0, i = Math.min(i, a.modifiedLineNumber), r = Math.max(r, a.modifiedLineNumber));
  if (o) {
    if (s && (e !== i || n !== r)) {
      const a = Math.min(e, i),
        l = Math.max(n, r),
        c = e <= i ? "deletions" : "additions",
        u = r >= n ? "additions" : "deletions";
      return {
        start: a,
        end: l,
        side: c,
        endSide: u
      };
    }
    return {
      start: i,
      end: r,
      side: "additions"
    };
  }
  return s ? {
    start: e,
    end: n,
    side: "deletions"
  } : null;
}
function MQ1(t) {
  const e = t.type === "removed" ? "deletions" : t.type === "added" ? "additions" : t.originalLineNumber !== void 0 && t.modifiedLineNumber === void 0 ? "deletions" : "additions",
    n = t.modifiedLineNumber ?? t.originalLineNumber ?? 0;
  return {
    lineType: t.type,
    content: t.content,
    originalLineNumber: t.originalLineNumber,
    modifiedLineNumber: t.modifiedLineNumber,
    side: e,
    displayLineNumber: n
  };
}
function Q9r(t) {
  const {
      anchorRow: e,
      focusRow: n,
      lineRows: i
    } = t,
    r = EQ1(i, e, n);
  if (r.length === 0) return null;
  const s = PQ1(r);
  if (!s) return null;
  const o = RQ1(s, r);
  return {
    anchor: {
      rowIndex: e
    },
    focus: {
      rowIndex: n
    },
    rows: o.lines,
    patch: o
  };
}
function DQ1(t) {
  return `${t.type}${t.originalLineNumber ?? ""}${t.modifiedLineNumber ?? ""}${t.content}`;
}
function DSa(t) {
  return !t || t.length === 0 ? null : t.map(DQ1).join("");
}
function KQh(t, e) {
  for (let n = 0; n < t.length; n++) if (DSa(t[n]) === e) return n;
  return null;
}
function NQ1(t) {
  const {
    selection: e,
    previousLineRows: n,
    nextLineRows: i
  } = t;
  if (n.length === 0 || i.length === 0) return null;
  const r = n[e.anchor.rowIndex],
    s = n[e.focus.rowIndex],
    o = DSa(r),
    a = DSa(s);
  if (!o || !a) return null;
  const l = KQh(i, o),
    c = KQh(i, a);
  return l === null || c === null ? null : Q9r({
    anchorRow: l,
    focusRow: c,
    lineRows: i
  });
}
var YQh = L({
  "diffPatchSelection.js"() {
    "use strict";

    E();
  }
});
import { useMemo as A$t, useEffect as xkn, useRef as KWe, useState as Akn, useCallback as Rkn } from "./react-runtime/react/esm-index-production.js";
function Z9r(t) {
  const {
    rowIdx: e,
    rangeStart: n,
    rangeEnd: i
  } = t;
  return e < n || e > i ? null : n === i ? "single" : e === n ? "start" : e === i ? "end" : "mid";
}
function XQh(t, e, n = "unified") {
  const i = A$t(() => ygi(t), [t]),
    r = A$t(() => t.filter(se => !kw(se.item)).map(se => se.item), [t]),
    s = A$t(() => i.filter(se => !kw(se.item)).map(se => wQ1(se.item)), [i]),
    o = A$t(() => n === "split" ? s : r.map(se => [se]), [n, s, r]),
    a = A$t(() => ({
      separators: n === "split" ? i.filter(se => kw(se.item)).length : t.filter(se => kw(se.item)).length
    }), [t, i, n]),
    l = jo(e.onLineRows);
  xkn(() => {
    l.current?.(o, a);
  }, [o, a, l]);
  const c = A$t(() => {
      const se = new Map();
      let oe = 0;
      for (const le of t) kw(le.item) || se.set(le.key, oe++);
      return se;
    }, [t]),
    u = A$t(() => {
      const se = new Map();
      let oe = 0;
      for (const le of i) kw(le.item) || se.set(le.key, oe++);
      return se;
    }, [i]),
    d = n === "split" ? u : c,
    h = !!(e.onSelectionChange || e.onSelectionEnd || e.renderSelectionActions || e.renderHoverActions),
    p = KWe(null),
    f = KWe(null),
    g = KWe(!1),
    [_, b] = Akn(null),
    [y, S] = Akn(null),
    [k, w] = Akn(null),
    [T, I] = Akn(null),
    [A, P] = Akn(null),
    M = KWe(null),
    [N, O] = Akn(null),
    U = KWe(null),
    j = KWe(n),
    $ = KWe(o),
    H = KWe(e.onSelectionChange);
  H.current = e.onSelectionChange;
  const W = KWe(e.onSelectionEnd);
  W.current = e.onSelectionEnd;
  const z = Rkn(se => {
      const oe = se.relatedTarget;
      if (oe instanceof Element) {
        const le = oe.closest(QQh);
        if (le && le !== se.currentTarget) return;
      }
      M.current = null, P(null);
    }, []),
    K = Rkn(se => {
      if (!g.current || p.current === null) return;
      f.current = se;
      const oe = Math.min(p.current, se),
        le = Math.max(p.current, se);
      b(ce => ce && ce.a === oe && ce.b === le ? ce : {
        a: oe,
        b: le
      });
    }, []),
    G = Rkn((se, oe) => {
      if (!e.renderHoverActions || M.current === se) return;
      M.current = se;
      const le = MQ1(oe);
      P({
        rowIndex: se,
        line: le
      });
    }, [e.renderHoverActions]),
    Y = o.length;
  xkn(() => {
    if (!h || e.selection === void 0) return;
    if (e.selection === null || Y === 0) {
      S(null), w(null), I(null);
      return;
    }
    const se = e.selection,
      oe = Math.min(se.anchor.rowIndex, se.focus.rowIndex),
      le = Math.max(se.anchor.rowIndex, se.focus.rowIndex);
    S({
      a: oe,
      b: le
    }), w(se), I(n === "split" ? PSa(se.patch.range) : null);
  }, [h, e.selection, Y, n]), xkn(() => {
    const se = $.current;
    if ($.current = o, se === o || !h || g.current) return;
    const oe = e.selection ?? k;
    if (!oe) return;
    const le = NQ1({
      selection: oe,
      previousLineRows: se,
      nextLineRows: o
    });
    if (!le) {
      S(null), w(null), I(null), H.current?.(null);
      return;
    }
    if (!(le.anchor.rowIndex !== oe.anchor.rowIndex || le.focus.rowIndex !== oe.focus.rowIndex)) return;
    const ae = Math.min(le.anchor.rowIndex, le.focus.rowIndex),
      de = Math.max(le.anchor.rowIndex, le.focus.rowIndex);
    S({
      a: ae,
      b: de
    }), w(le), I(n === "split" ? PSa(le.patch.range) : null), e.selection === void 0 && H.current?.(le);
  }, [h, o, e.selection, k, n]), xkn(() => {
    j.current !== n && (j.current = n, g.current = !1, p.current = null, f.current = null, U.current = null, M.current = null, b(null), O(null), S(null), w(null), I(null), P(null), H.current?.(null));
  }, [n]);
  const Q = Rkn(() => {
      g.current = !1, p.current = null, f.current = null, U.current = null, M.current = null, S(null), b(null), O(null), w(null), I(null), P(null), H.current?.(null);
    }, []),
    X = KWe(Q);
  X.current = Q, xkn(() => {
    if (!h) return;
    const se = () => {
      if (!g.current) return;
      g.current = !1, b(null), O(null), U.current = null;
      const oe = p.current,
        le = f.current;
      if (p.current = null, f.current = null, oe === null || le === null || Y === 0) return;
      const ce = Q9r({
        anchorRow: oe,
        focusRow: le,
        lineRows: o
      });
      if (!ce) {
        H.current?.(null), S(null), w(null), I(null);
        return;
      }
      const ae = Math.min(oe, le),
        de = Math.max(oe, le);
      S({
        a: ae,
        b: de
      }), w(ce), I(n === "split" ? PSa(ce.patch.range) : null), H.current?.(ce), W.current?.({
        selection: ce,
        clearSelection: X.current
      });
    };
    return document.addEventListener("mouseup", se), () => document.removeEventListener("mouseup", se);
  }, [h, Y, o, n]), xkn(() => {
    if (!h || k === null) return;
    const se = le => {
        le.key === "Escape" && (le.preventDefault(), Q());
      },
      oe = le => {
        const ce = le.target;
        ce instanceof Element && ce.closest(".ui-default-diff__selection-overlay-dock") || Q();
      };
    return document.addEventListener("keydown", se, !0), document.addEventListener("mousedown", oe, !0), () => {
      document.removeEventListener("keydown", se, !0), document.removeEventListener("mousedown", oe, !0);
    };
  }, [Q, h, k]);
  const ee = e.renderSelectionActions && k ? e.renderSelectionActions({
      selection: k,
      clearSelection: Q
    }) : null,
    te = ee != null,
    ie = Rkn(se => {
      if (!h || n !== "unified" || kw(se.item)) return;
      const oe = d.get(se.key);
      if (oe === void 0) return;
      const le = se.item,
        ce = _ !== null,
        ae = ce && N === oe,
        de = be => {
          be.preventDefault(), be.stopPropagation(), U.current = null, S(null), w(null), H.current?.(null), g.current = !0, p.current = oe, f.current = oe, O(oe), b({
            a: oe,
            b: oe
          });
        },
        ue = () => {
          G(oe, le), K(oe);
        };
      let pe = null;
      _ ? pe = Z9r({
        rowIdx: oe,
        rangeStart: _.a,
        rangeEnd: _.b
      }) : y && (pe = Z9r({
        rowIdx: oe,
        rangeStart: y.a,
        rangeEnd: y.b
      }));
      const me = _ !== null && oe >= _.a && oe <= _.b || y !== null && oe >= y.a && oe <= y.b,
        fe = !!k && !!y && oe === y.b;
      return {
        rangeSelected: me,
        onLineMouseEnter: ue,
        onLineMouseLeave: z,
        selectionEndMarker: fe,
        interactionGutter: {
          showPlus: ae,
          plusDragActive: ce && N === oe,
          onPlusMouseDown: de,
          rail: pe
        }
      };
    }, [h, n, d, y, _, N, k, z, G, K]),
    re = Rkn((se, oe) => {
      if (!h || n !== "split" || kw(se.item)) return;
      const le = d.get(se.key);
      if (le === void 0) return;
      const ce = se.item,
        ae = oe === "left" ? ce.left ?? ce.right : ce.right ?? ce.left,
        de = _ !== null,
        ue = U.current,
        pe = Me => {
          S(null), w(null), H.current?.(null), g.current = !0, U.current = Me, p.current = le, f.current = le, O(le), b({
            a: le,
            b: le
          });
        },
        me = Me => {
          Me.preventDefault(), Me.stopPropagation(), pe("left");
        },
        fe = Me => {
          Me.preventDefault(), Me.stopPropagation(), pe("right");
        },
        be = () => {
          G(le, ae), K(le);
        };
      let ge = null;
      _ ? ge = Z9r({
        rowIdx: le,
        rangeStart: _.a,
        rangeEnd: _.b
      }) : y && (ge = Z9r({
        rowIdx: le,
        rangeStart: y.a,
        rangeEnd: y.b
      }));
      const _e = !!ce.left && de && N === le && ue === "left",
        Ee = !!ce.right && de && N === le && ue === "right",
        ye = _ !== null && le >= _.a && le <= _.b || y !== null && le >= y.a && le <= y.b,
        Te = Me => {
          Me.preventDefault(), Me.stopPropagation();
        },
        Ce = T ?? "right",
        De = !!k && !!y && le === y.b && oe === Ce,
        Re = oe === "left" ? {
          showPlus: _e,
          plusDragActive: de && N === le && ue === "left",
          rail: ge,
          onPlusMouseDown: ce.left ? me : Te
        } : {
          showPlus: Ee,
          plusDragActive: de && N === le && ue === "right",
          rail: ge,
          onPlusMouseDown: ce.right ? fe : Te
        };
      return {
        rangeSelected: ye,
        onLineMouseEnter: be,
        onLineMouseLeave: z,
        selectionEndMarker: De,
        interactionGutter: Re
      };
    }, [h, n, d, y, _, N, k, T, z, G, K]);
  return {
    enabled: h,
    lineInteractionForEntry: ie,
    splitPaneInteraction: re,
    selection: k,
    hoverState: A,
    clearSelection: Q,
    overlaySelectionActions: ee,
    overlaySelectionActionsVisible: te,
    selectionOverlaySplitPane: T,
    selectionBounds: y,
    rowCount: Y,
    renderHoverActions: e.renderHoverActions
  };
}
var QQh,
  ZQh = L({
    "useDefaultDiffInteraction.js"() {
      "use strict";

      E(), Goe(), M5e(), YQh(), QQh = "[data-ui-default-diff-interactive-row]";
    }
  });
function NSa(t) {
  let e;
  return {
    schedule: () => {
      e === void 0 && (e = requestAnimationFrame(() => {
        e = void 0, t();
      }));
    },
    cancel: () => {
      e !== void 0 && (cancelAnimationFrame(e), e = void 0);
    }
  };
}
var LSa = L({
  "rafCoalescer.js"() {
    "use strict";

    E();
  }
});
import { c as LQ1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as OQ1, useLayoutEffect as FQ1, useEffect as BQ1 } from "./react-runtime/react/esm-index-production.js";
function UQ1(t) {
  if (t.matches(".ui-default-diff__line-content")) return t;
  const e = t.closest(".ui-default-diff__line-content");
  if (e instanceof HTMLElement) return e;
  const n = t.closest(".ui-default-diff__split-cell");
  if (n) {
    for (const i of Array.from(n.children)) if (i instanceof HTMLElement && i.matches(".ui-default-diff__line-content")) return i;
  }
  for (const i of Array.from(t.children)) if (i instanceof HTMLElement && i.matches(".ui-default-diff__line-content")) return i;
  return null;
}
function jQ1(t, e, n, i, r, s) {
  const o = LQ1(12);
  let a;
  o[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    top: null,
    left: null
  }, o[0] = a) : a = o[0];
  const [l, c] = OQ1(a);
  let u;
  o[1] !== t || o[2] !== e ? (u = () => {
    if (!t) {
      c(WQ1);
      return;
    }
    const _ = e.current;
    if (!_) {
      c(HQ1);
      return;
    }
    const b = _.querySelector("[data-ui-default-diff-selection-end]"),
      y = b instanceof HTMLElement ? b : null,
      S = y?.closest(".ui-default-diff__content") ?? _.querySelector(".ui-default-diff__content");
    if (!y || !S || !(S instanceof HTMLElement)) {
      c($Q1);
      return;
    }
    const k = y.getBoundingClientRect(),
      w = Math.round(k.bottom + 8),
      T = UQ1(y);
    let I = null;
    T instanceof HTMLElement ? I = Math.round(T.getBoundingClientRect().left) : I = Math.round(k.left), c(A => A.top === w && A.left === I ? A : {
      top: w,
      left: I
    });
  }, o[1] = t, o[2] = e, o[3] = u) : u = o[3];
  const d = u;
  let h, p;
  o[4] !== d ? (h = () => {
    d();
  }, p = [d], o[4] = d, o[5] = h, o[6] = p) : (h = o[5], p = o[6]), FQ1(h, p);
  let f, g;
  return o[7] !== d || o[8] !== t || o[9] !== e ? (f = () => {
    if (!t) return;
    const _ = e.current;
    if (!_) return;
    const {
        schedule: b,
        cancel: y
      } = NSa(d),
      S = new ResizeObserver(() => {
        b();
      });
    S.observe(_);
    const k = _.querySelector(".ui-default-diff__content");
    return k && S.observe(k), document.addEventListener("scroll", b, {
      passive: !0,
      capture: !0
    }), window.addEventListener("resize", b), () => {
      y(), S.disconnect(), document.removeEventListener("scroll", b, !0), window.removeEventListener("resize", b);
    };
  }, g = [t, d, e], o[7] = d, o[8] = t, o[9] = e, o[10] = f, o[11] = g) : (f = o[10], g = o[11]), BQ1(f, g), l;
}
function $Q1(t) {
  return t.top === null && t.left === null ? t : {
    top: null,
    left: null
  };
}
function HQ1(t) {
  return t.top === null && t.left === null ? t : {
    top: null,
    left: null
  };
}
function WQ1(t) {
  return t.top === null && t.left === null ? t : {
    top: null,
    left: null
  };
}
var GQ1 = L({
  "useSelectionOverlayDockLayout.js"() {
    "use strict";

    E(), LSa();
  }
});
import { jsx as JQh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qQ1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as zQ1 } from "./react-runtime/react/esm-index-production.js";
function eZh(t) {
  const e = qQ1(4),
    {
      overlaySelectionActionsVisible: n,
      selectionRangeKey: i,
      rowCount: r,
      viewMode: s,
      selectionOverlaySplitPane: o
    } = t,
    a = zQ1(null),
    l = jQ1(n, a, i, r, s === "split" ? "split" : "unified", s === "split" ? o ?? "right" : null),
    c = n && l.top != null,
    {
      portalLayerStyles: u
    } = Zj("tooltip", c);
  let d;
  return e[0] !== l || e[1] !== u || e[2] !== c ? (d = {
    scrollRootRef: a,
    overlayDockContentClass: void 0,
    renderOverlayDock(h) {
      if (!c) return null;
      const p = yn(JX1());
      return JQh(Spi, {
        children: JQh("div", {
          className: pi("ui-default-diff__selection-overlay-dock", p.className),
          style: {
            top: l.top ?? void 0,
            left: l.left ?? void 0,
            ...p.style,
            ...u
          },
          children: h
        })
      });
    }
  }, e[0] = l, e[1] = u, e[2] = c, e[3] = d) : d = e[3], d;
}
var tZh = L({
    "useDefaultDiffOverlayDock.js"() {
      "use strict";

      E(), W6(), Za(), rv(), V9r(), GQ1(), joe();
    }
  }),
  OSa = {};
fa(OSa, {
  DEFAULT_DIFF_FONT_SIZE_PX: () => Egi,
  DEFAULT_DIFF_GUTTER_FONT_SIZE_PX: () => Igi,
  DEFAULT_DIFF_LINE_HEIGHT_PX: () => Ekn,
  DefaultDiff: () => Tgi,
  DefaultDiffFrame: () => eBr,
  DefaultDiffPreview: () => pZh,
  DefaultDiffRenderItem: () => Agi,
  EXPAND_CHUNK_SIZE: () => M$t,
  SplitDefaultDiffRenderItem: () => yZh,
  SplitDiffPanesFrame: () => USa,
  SplitPaneRenderItem: () => xgi,
  collapsedSeparatorHeightPx: () => nZh,
  expandRegionItems: () => GSa,
  formatCollapsedRegionCopyText: () => uZh,
  markHighlightRunBoundaries: () => jSa,
  useCodeLineTokenizerTokens: () => tBr,
  useDefaultDiffRenderState: () => nBr,
  useExpandableRegions: () => qSa,
  useSplitViewFitsContainer: () => BSa
});
import { jsx as qS, jsxs as X8, Fragment as FSa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as sae } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as R$t, useState as P$t, useRef as Rrt, useLayoutEffect as VQ1, useEffect as J9r } from "./react-runtime/react/esm-index-production.js";
function nZh(t, e, n) {
  const i = t + 8;
  return e ? (n > M$t ? Math.max(i, mZh) : i) + 16 : i + 8;
}
function BSa(t, e) {
  const n = sae(6),
    i = e === void 0 ? fZh : e,
    [r, s] = P$t(!0),
    o = Rrt(null),
    a = Rrt(i);
  let l, c;
  n[0] !== i ? (l = () => {
    a.current = i;
  }, c = [i], n[0] = i, n[1] = l, n[2] = c) : (l = n[1], c = n[2]), VQ1(l, c);
  let u;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (u = f => {
    if (o.current && (o.current.disconnect(), o.current = null), !f) return;
    const g = new ResizeObserver(_ => {
      const b = _[0]?.contentRect.width;
      b !== void 0 && s(b >= a.current);
    });
    g.observe(f), o.current = g;
  }, n[3] = u) : u = n[3];
  const d = u,
    h = t === "split" && !r ? "unified" : t;
  let p;
  return n[4] !== h ? (p = [h, d], n[4] = h, n[5] = p) : p = n[5], p;
}
function iZh(t, e, n) {
  let i = 0;
  for (let s = 1; s < e; s++) {
    const o = t.indexOf(`
`, i);
    if (o === -1) return "";
    i = o + 1;
  }
  const r = i;
  for (let s = e; s <= n; s++) {
    const o = t.indexOf(`
`, i);
    if (o === -1) return t.slice(r);
    i = o + 1;
  }
  return t.slice(r, i - 1);
}
function KQ1(t) {
  let e = 0;
  for (const n of t) n.originalLineNumber !== void 0 && n.originalLineNumber > e && (e = n.originalLineNumber), n.modifiedLineNumber !== void 0 && n.modifiedLineNumber > e && (e = n.modifiedLineNumber);
  return Math.max(gZh, String(e).length);
}
function rZh({
  tabSize: t,
  minHeight: e,
  style: n,
  fontSizePx: i = Egi,
  gutterFontSizePx: r = Igi,
  lineHeightPx: s = Ekn
}) {
  return {
    ...{
      "--ui-default-diff-tab-size": String(t),
      "--ui-default-diff-font-size": `${i}px`,
      "--diff-gutter-font-size": `${r}px`,
      "--ui-default-diff-line-height": `${s}px`
    },
    ...(e === void 0 ? {} : {
      minHeight: e
    }),
    overscrollBehavior: "auto",
    ...n
  };
}
function eBr(t) {
  const e = sae(38),
    {
      children: n,
      className: i,
      style: r,
      fontSizePx: s,
      gutterFontSizePx: o,
      lineHeightPx: a,
      showScrollbar: l,
      tabSize: c,
      minHeight: u,
      contentStyle: d,
      contentClassName: h,
      scrollableRef: p,
      wordWrap: f,
      stylexStyles: g
    } = t;
  let _;
  e[0] !== i || e[1] !== s || e[2] !== o || e[3] !== a || e[4] !== u || e[5] !== l || e[6] !== r || e[7] !== g?.root || e[8] !== c ? (_ = yr({
    rootClass: "ui-default-diff",
    stylexStyles: [yQh({
      split: !1,
      hideScrollbar: !l
    }), g?.root],
    className: i,
    style: rZh({
      tabSize: c,
      minHeight: u,
      style: r,
      fontSizePx: s,
      gutterFontSizePx: o,
      lineHeightPx: a
    })
  }), e[0] = i, e[1] = s, e[2] = o, e[3] = a, e[4] = u, e[5] = l, e[6] = r, e[7] = g?.root, e[8] = c, e[9] = _) : _ = e[9];
  const b = _;
  let y, S, k, w, T, I, A;
  e[10] !== h || e[11] !== b.className || e[12] !== b.style || e[13] !== p || e[14] !== l || e[15] !== g?.content || e[16] !== f ? (y = yn(SQh({
    wordWrap: !!f,
    inSplitPane: !1
  }), g?.content), k = p, w = b.className, T = l ? void 0 : "", I = l ? void 0 : "none", A = b.style, S = pi("ui-default-diff__content", y.className, h), e[10] = h, e[11] = b.className, e[12] = b.style, e[13] = p, e[14] = l, e[15] = g?.content, e[16] = f, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I, e[23] = A) : (y = e[17], S = e[18], k = e[19], w = e[20], T = e[21], I = e[22], A = e[23]);
  let P;
  e[24] !== d || e[25] !== y.style ? (P = {
    ...y.style,
    ...d
  }, e[24] = d, e[25] = y.style, e[26] = P) : P = e[26];
  let M;
  e[27] !== n || e[28] !== S || e[29] !== P ? (M = qS("div", {
    className: S,
    style: P,
    children: n
  }), e[27] = n, e[28] = S, e[29] = P, e[30] = M) : M = e[30];
  let N;
  return e[31] !== k || e[32] !== w || e[33] !== T || e[34] !== I || e[35] !== A || e[36] !== M ? (N = qS("div", {
    ref: k,
    className: w,
    "data-hide-scrollbar": T,
    "data-native-scrollbar": I,
    style: A,
    children: M
  }), e[31] = k, e[32] = w, e[33] = T, e[34] = I, e[35] = A, e[36] = M, e[37] = N) : N = e[37], N;
}