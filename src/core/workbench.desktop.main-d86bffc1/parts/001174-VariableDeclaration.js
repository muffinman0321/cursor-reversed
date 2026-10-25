var EDs,
  IDs,
  ezl,
  tzl,
  nzl,
  izl,
  rzl = W({
    "DiffWrapMeasure.js"() {
      "use strict";

      I(), Ac(), lX(), Tf(), Uql(), sOi(), EDs = 64, IDs = 32, ezl = "x".repeat(EDs), tzl = "\u4E00".repeat(IDs), nzl = 8, izl = ZBf(function (t) {
        const n = Qql(46),
          {
            viewMode: i,
            showLineNumbers: r,
            showPlusMinus: s,
            showAccentStrip: o,
            interactionEnabled: a,
            onMetrics: c
          } = t,
          l = Jql(null),
          u = Jql(null),
          h = pu(c);
        let p;
        n[0] !== h ? (p = K => {
          if (!K) return;
          const Q = ee => {
              const ne = l.current?.getBoundingClientRect().width,
                oe = u.current?.getBoundingClientRect().width;
              if (!ne || ee <= 0) return;
              const ce = ne / EDs,
                le = oe ? oe / IDs : ce * 2;
              h.current({
                contentWidthPx: ee,
                charWidthPx: ce,
                columnsForFullWidthChar: le / ce
              });
            },
            te = new ResizeObserver(ee => {
              const ne = ee[0]?.contentRect.width;
              ne !== void 0 && Q(ne);
            });
          return te.observe(K), () => te.disconnect();
        }, n[0] = h, n[1] = p) : p = n[1];
        const g = p;
        let f;
        if (n[2] !== o || n[3] !== r || n[4] !== s || n[5] !== i) {
          const K = Pn(iOi({
              dataType: void 0
            })),
            Q = ne => d1e("span", {
              className: ri("ui-default-diff__line-number", K.className),
              style: K.style
            }, ne),
            te = Pn(nOi({
              type: void 0,
              rangeSelected: !1,
              withIndicatorStrip: o
            })),
            ee = Pn(Kql({
              type: "unchanged"
            }));
          f = r !== !1 ? oOi("div", {
            className: ri("ui-default-diff__gutter", te.className),
            style: te.style,
            children: [r === "partial" || i === "split" ? Q("partial") : [Q("orig"), Q("mod")], s && i === "unified" && d1e("span", {
              className: ri("ui-default-diff__line-indicator", ee.className),
              style: ee.style,
              children: "\xA0"
            })]
          }) : null, n[2] = o, n[3] = r, n[4] = s, n[5] = i, n[6] = f;
        } else f = n[6];
        const v = f;
        let b;
        n[7] === Symbol.for("react.memo_cache_sentinel") ? (b = Pn(tOi({
          type: "unchanged",
          rangeSelected: !1
        })), n[7] = b) : b = n[7];
        const y = b;
        let w;
        n[8] !== o ? (w = o ? d1e("div", {
          className: y.className,
          style: y.style
        }) : null, n[8] = o, n[9] = w) : w = n[9];
        const E = w;
        let x, A;
        n[10] !== a ? (x = Pn(OIn(), a && eOi(), GBf()), A = ri("ui-default-diff__line-content", a && "ui-default-diff__line-content--interaction", x.className), n[10] = a, n[11] = x, n[12] = A) : (x = n[11], A = n[12]);
        let M, D;
        n[13] === Symbol.for("react.memo_cache_sentinel") ? (M = d1e("span", {
          ref: l,
          children: ezl
        }), D = d1e("span", {
          ref: u,
          children: tzl
        }), n[13] = M, n[14] = D) : (M = n[13], D = n[14]);
        let L;
        n[15] !== g || n[16] !== x.style || n[17] !== A ? (L = oOi("div", {
          className: A,
          ref: g,
          style: x.style,
          children: [M, D]
        }), n[15] = g, n[16] = x.style, n[17] = A, n[18] = L) : L = n[18];
        const O = L;
        let F;
        n[19] === Symbol.for("react.memo_cache_sentinel") ? (F = Pn(WBf()), n[19] = F) : F = n[19];
        const H = F;
        if (i === "split") {
          let K;
          n[20] === Symbol.for("react.memo_cache_sentinel") ? (K = Pn(CDs({
            type: "unchanged",
            rangeSelected: !1
          })), n[20] = K) : K = n[20];
          const Q = K;
          let te;
          n[21] === Symbol.for("react.memo_cache_sentinel") ? (te = Pn(Vql()), n[21] = te) : te = n[21];
          const ee = te;
          let ne;
          n[22] !== ee.className || n[23] !== ee.style || n[24] !== O ? (ne = d1e("div", {
            className: ee.className,
            style: ee.style,
            children: O
          }), n[22] = ee.className, n[23] = ee.style, n[24] = O, n[25] = ne) : ne = n[25];
          let oe;
          return n[26] !== E || n[27] !== Q.className || n[28] !== Q.style || n[29] !== v || n[30] !== ne ? (oe = d1e("div", {
            "aria-hidden": !0,
            className: H.className,
            style: H.style,
            children: oOi("div", {
              className: Q.className,
              style: Q.style,
              children: [E, v, ne]
            })
          }), n[26] = E, n[27] = Q.className, n[28] = Q.style, n[29] = v, n[30] = ne, n[31] = oe) : oe = n[31], oe;
        }
        let B;
        n[32] === Symbol.for("react.memo_cache_sentinel") ? (B = Pn(zql({
          type: "unchanged",
          rangeSelected: !1
        })), n[32] = B) : B = n[32];
        const G = B;
        let j;
        n[33] === Symbol.for("react.memo_cache_sentinel") ? (j = Pn(jql()), n[33] = j) : j = n[33];
        const q = j;
        let z;
        n[34] === Symbol.for("react.memo_cache_sentinel") ? (z = Pn(Gql()), n[34] = z) : z = n[34];
        const Y = z;
        let Z;
        n[35] !== O || n[36] !== a || n[37] !== Y || n[38] !== q ? (Z = a ? d1e("div", {
          className: q.className,
          style: q.style,
          children: d1e("div", {
            className: Y.className,
            style: Y.style,
            children: O
          })
        }) : O, n[35] = O, n[36] = a, n[37] = Y, n[38] = q, n[39] = Z) : Z = n[39];
        let X;
        return n[40] !== E || n[41] !== v || n[42] !== G.className || n[43] !== G.style || n[44] !== Z ? (X = d1e("div", {
          "aria-hidden": !0,
          className: H.className,
          style: H.style,
          children: oOi("div", {
            className: G.className,
            style: G.style,
            children: [E, v, Z]
          })
        }), n[40] = E, n[41] = v, n[42] = G.className, n[43] = G.style, n[44] = Z, n[45] = X) : X = n[45], X;
      });
    }
  });
import "./react-runtime/react/esm-jsx-runtime-production.js";
import "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as e5f, useContext as t5f } from "./react-runtime/react/esm-index-production.js";
function n5f() {
  return t5f(szl);
}
var szl,
  i5f = W({
    "default-diff-presentation.js"() {
      "use strict";

      I(), szl = e5f("default");
    }
  });
import { jsx as r5f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as s5f } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as o5f, useContext as a5f } from "./react-runtime/react/esm-index-production.js";
function ozl(e) {
  const t = s5f(3),
    {
      children: n,
      state: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = r5f(xDs.Provider, {
    value: i,
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function azl() {
  return a5f(xDs);
}
var xDs,
  czl = W({
    "default-diff-unloaded-state.js"() {
      "use strict";

      I(), xDs = o5f("idle");
    }
  });
function ADs(e) {
  let t = 0;
  return e.map(n => {
    if ($E(n.item)) return {
      ...n,
      rowIndex: -1
    };
    const i = {
      ...n,
      rowIndex: t
    };
    return t++, i;
  });
}
function lzl(e) {
  let t = 0;
  return e.map(n => {
    if ($E(n.item)) return {
      ...n,
      rowIndex: -1
    };
    const i = {
      ...n,
      rowIndex: t
    };
    return t++, i;
  });
}
var RDs,
  uzl = W({
    "diff-dom-selection.js"() {
      "use strict";

      I(), j4e(), RDs = "data-ui-default-diff-row-index";
    }
  });
function MDs(e) {
  return (e.endSide ?? e.side) === "deletions" ? "left" : "right";
}
function c5f(e) {
  return e.start <= e.end ? e : {
    start: e.end,
    end: e.start,
    side: e.endSide ?? e.side,
    endSide: e.side
  };
}
function l5f(e) {
  if (e.left && e.right && e.left === e.right) return [e.left];
  const t = [];
  return e.left && t.push(e.left), e.right && e.right !== e.left && t.push(e.right), t;
}
function u5f(e) {
  switch (e.type) {
    case "added":
      return `+${e.content}`;
    case "removed":
      return `-${e.content}`;
    case "unchanged":
      return ` ${e.content}`;
    default:
      {
        const t = e.type;
        return e.content;
      }
  }
}
function d5f(e, t, n) {
  const i = Math.max(0, Math.min(t, n)),
    r = Math.min(e.length - 1, Math.max(t, n)),
    s = [];
  for (let o = i; o <= r; o++) {
    const a = e[o];
    a && s.push(...a);
  }
  return s;
}
function h5f(e) {
  return e.map(t => ({
    type: t.type,
    content: t.content,
    originalLineNumber: t.originalLineNumber,
    modifiedLineNumber: t.modifiedLineNumber
  }));
}
function p5f(e) {
  let t = 1 / 0,
    n = 0,
    i = 1 / 0,
    r = 0;
  for (const s of e) (s.type === "removed" || s.type === "unchanged") && (s.originalLineNumber !== void 0 && (t = Math.min(t, s.originalLineNumber)), n++), (s.type === "added" || s.type === "unchanged") && (s.modifiedLineNumber !== void 0 && (i = Math.min(i, s.modifiedLineNumber)), r++);
  return t === 1 / 0 && (t = i === 1 / 0 ? 1 : i), i === 1 / 0 && (i = t), `@@ -${t},${n} +${i},${r} @@`;
}
function m5f(e) {
  const t = p5f(e),
    n = e.map(u5f).join(`
`);
  return `${t}
${n}`;
}
function g5f(e, t) {
  const n = h5f(t);
  return {
    range: c5f(e),
    lines: n,
    unifiedPatchText: m5f(t)
  };
}
function f5f(e) {
  if (e.length === 0) return null;
  let t = 1 / 0,
    n = 0,
    i = 1 / 0,
    r = 0,
    s = !1,
    o = !1;
  for (const a of e) a.originalLineNumber !== void 0 && (s = !0, t = Math.min(t, a.originalLineNumber), n = Math.max(n, a.originalLineNumber)), a.modifiedLineNumber !== void 0 && (o = !0, i = Math.min(i, a.modifiedLineNumber), r = Math.max(r, a.modifiedLineNumber));
  if (o) {
    if (s && (t !== i || n !== r)) {
      const a = Math.min(t, i),
        c = Math.max(n, r),
        l = t <= i ? "deletions" : "additions",
        u = r >= n ? "additions" : "deletions";
      return {
        start: a,
        end: c,
        side: l,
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
    start: t,
    end: n,
    side: "deletions"
  } : null;
}
function v5f(e) {
  const t = e.type === "removed" ? "deletions" : e.type === "added" ? "additions" : e.originalLineNumber !== void 0 && e.modifiedLineNumber === void 0 ? "deletions" : "additions",
    n = e.modifiedLineNumber ?? e.originalLineNumber ?? 0;
  return {
    lineType: e.type,
    content: e.content,
    originalLineNumber: e.originalLineNumber,
    modifiedLineNumber: e.modifiedLineNumber,
    side: t,
    displayLineNumber: n
  };
}
function dzl(e) {
  const {
      anchorRow: t,
      focusRow: n,
      lineRows: i
    } = e,
    r = d5f(i, t, n);
  if (r.length === 0) return null;
  const s = f5f(r);
  if (!s) return null;
  const o = g5f(s, r);
  return {
    anchor: {
      rowIndex: t
    },
    focus: {
      rowIndex: n
    },
    rows: o.lines,
    patch: o
  };
}
function _5f(e) {
  return `${e.type}${e.originalLineNumber ?? ""}${e.modifiedLineNumber ?? ""}${e.content}`;
}
function DDs(e) {
  return !e || e.length === 0 ? null : e.map(_5f).join("");
}
function hzl(e, t) {
  for (let n = 0; n < e.length; n++) if (DDs(e[n]) === t) return n;
  return null;
}
function b5f(e) {
  const {
    selection: t,
    previousLineRows: n,
    nextLineRows: i
  } = e;
  if (n.length === 0 || i.length === 0) return null;
  const r = n[t.anchor.rowIndex],
    s = n[t.focus.rowIndex],
    o = DDs(r),
    a = DDs(s);
  if (!o || !a) return null;
  const c = hzl(i, o),
    l = hzl(i, a);
  return c === null || l === null ? null : dzl({
    anchorRow: c,
    focusRow: l,
    lineRows: i
  });
}
var y5f = W({
  "diffPatchSelection.js"() {
    "use strict";

    I();
  }
});
import { useMemo as nyt, useEffect as b8t, useRef as aPe, useState as y8t, useCallback as S8t } from "./react-runtime/react/esm-index-production.js";
function aOi(e) {
  const {
    rowIdx: t,
    rangeStart: n,
    rangeEnd: i
  } = e;
  return t < n || t > i ? null : n === i ? "single" : t === n ? "start" : t === i ? "end" : "mid";
}
function pzl(e, t, n = "unified") {
  const i = nyt(() => mDs(e), [e]),
    r = nyt(() => e.filter(ue => !$E(ue.item)).map(ue => ue.item), [e]),
    s = nyt(() => i.filter(ue => !$E(ue.item)).map(ue => l5f(ue.item)), [i]),
    o = nyt(() => n === "split" ? s : r.map(ue => [ue]), [n, s, r]),
    a = nyt(() => ({
      separators: n === "split" ? i.filter(ue => $E(ue.item)).length : e.filter(ue => $E(ue.item)).length
    }), [e, i, n]),
    c = pu(t.onLineRows);
  b8t(() => {
    c.current?.(o, a);
  }, [o, a, c]);
  const l = nyt(() => {
      const ue = new Map();
      let de = 0;
      for (const pe of e) $E(pe.item) || ue.set(pe.key, de++);
      return ue;
    }, [e]),
    u = nyt(() => {
      const ue = new Map();
      let de = 0;
      for (const pe of i) $E(pe.item) || ue.set(pe.key, de++);
      return ue;
    }, [i]),
    h = n === "split" ? u : l,
    p = !!(t.onSelectionChange || t.onSelectionEnd || t.renderSelectionActions || t.renderHoverActions),
    g = aPe(null),
    f = aPe(null),
    v = aPe(!1),
    [b, y] = y8t(null),
    [w, E] = y8t(null),
    [x, A] = y8t(null),
    [M, D] = y8t(null),
    [L, O] = y8t(null),
    F = aPe(null),
    [H, B] = y8t(null),
    G = aPe(null),
    j = aPe(n),
    q = aPe(o),
    z = aPe(t.onSelectionChange);
  z.current = t.onSelectionChange;
  const Y = aPe(t.onSelectionEnd);
  Y.current = t.onSelectionEnd;
  const Z = S8t(ue => {
      const de = ue.relatedTarget;
      if (de instanceof Element) {
        const pe = de.closest(mzl);
        if (pe && pe !== ue.currentTarget) return;
      }
      F.current = null, O(null);
    }, []),
    X = S8t(ue => {
      if (!v.current || g.current === null) return;
      f.current = ue;
      const de = Math.min(g.current, ue),
        pe = Math.max(g.current, ue);
      y(fe => fe && fe.a === de && fe.b === pe ? fe : {
        a: de,
        b: pe
      });
    }, []),
    K = S8t((ue, de) => {
      if (!t.renderHoverActions || F.current === ue) return;
      F.current = ue;
      const pe = v5f(de);
      O({
        rowIndex: ue,
        line: pe
      });
    }, [t.renderHoverActions]),
    Q = o.length;
  b8t(() => {
    if (!p || t.selection === void 0) return;
    if (t.selection === null || Q === 0) {
      E(null), A(null), D(null);
      return;
    }
    const ue = t.selection,
      de = Math.min(ue.anchor.rowIndex, ue.focus.rowIndex),
      pe = Math.max(ue.anchor.rowIndex, ue.focus.rowIndex);
    E({
      a: de,
      b: pe
    }), A(ue), D(n === "split" ? MDs(ue.patch.range) : null);
  }, [p, t.selection, Q, n]), b8t(() => {
    const ue = q.current;
    if (q.current = o, ue === o || !p || v.current) return;
    const de = t.selection ?? x;
    if (!de) return;
    const pe = b5f({
      selection: de,
      previousLineRows: ue,
      nextLineRows: o
    });
    if (!pe) {
      E(null), A(null), D(null), z.current?.(null);
      return;
    }
    if (!(pe.anchor.rowIndex !== de.anchor.rowIndex || pe.focus.rowIndex !== de.focus.rowIndex)) return;
    const me = Math.min(pe.anchor.rowIndex, pe.focus.rowIndex),
      Ce = Math.max(pe.anchor.rowIndex, pe.focus.rowIndex);
    E({
      a: me,
      b: Ce
    }), A(pe), D(n === "split" ? MDs(pe.patch.range) : null), t.selection === void 0 && z.current?.(pe);
  }, [p, o, t.selection, x, n]), b8t(() => {
    j.current !== n && (j.current = n, v.current = !1, g.current = null, f.current = null, G.current = null, F.current = null, y(null), B(null), E(null), A(null), D(null), O(null), z.current?.(null));
  }, [n]);
  const te = S8t(() => {
      v.current = !1, g.current = null, f.current = null, G.current = null, F.current = null, E(null), y(null), B(null), A(null), D(null), O(null), z.current?.(null);
    }, []),
    ee = aPe(te);
  ee.current = te, b8t(() => {
    if (!p) return;
    const ue = () => {
      if (!v.current) return;
      v.current = !1, y(null), B(null), G.current = null;
      const de = g.current,
        pe = f.current;
      if (g.current = null, f.current = null, de === null || pe === null || Q === 0) return;
      const fe = dzl({
        anchorRow: de,
        focusRow: pe,
        lineRows: o
      });
      if (!fe) {
        z.current?.(null), E(null), A(null), D(null);
        return;
      }
      const me = Math.min(de, pe),
        Ce = Math.max(de, pe);
      E({
        a: me,
        b: Ce
      }), A(fe), D(n === "split" ? MDs(fe.patch.range) : null), z.current?.(fe), Y.current?.({
        selection: fe,
        clearSelection: ee.current
      });
    };
    return document.addEventListener("mouseup", ue), () => document.removeEventListener("mouseup", ue);
  }, [p, Q, o, n]), b8t(() => {
    if (!p || x === null) return;
    const ue = pe => {
        pe.key === "Escape" && (pe.preventDefault(), te());
      },
      de = pe => {
        const fe = pe.target;
        fe instanceof Element && fe.closest(".ui-default-diff__selection-overlay-dock") || te();
      };
    return document.addEventListener("keydown", ue, !0), document.addEventListener("mousedown", de, !0), () => {
      document.removeEventListener("keydown", ue, !0), document.removeEventListener("mousedown", de, !0);
    };
  }, [te, p, x]);
  const ne = t.renderSelectionActions && x ? t.renderSelectionActions({
      selection: x,
      clearSelection: te
    }) : null,
    oe = ne != null,
    ce = S8t(ue => {
      if (!p || n !== "unified" || $E(ue.item)) return;
      const de = h.get(ue.key);
      if (de === void 0) return;
      const pe = ue.item,
        fe = b !== null,
        me = fe && H === de,
        Ce = Ke => {
          Ke.preventDefault(), Ke.stopPropagation(), G.current = null, E(null), A(null), z.current?.(null), v.current = !0, g.current = de, f.current = de, B(de), y({
            a: de,
            b: de
          });
        },
        ye = () => {
          K(de, pe), X(de);
        };
      let ke = null;
      b ? ke = aOi({
        rowIdx: de,
        rangeStart: b.a,
        rangeEnd: b.b
      }) : w && (ke = aOi({
        rowIdx: de,
        rangeStart: w.a,
        rangeEnd: w.b
      }));
      const Re = b !== null && de >= b.a && de <= b.b || w !== null && de >= w.a && de <= w.b,
        Ne = !!x && !!w && de === w.b;
      return {
        rangeSelected: Re,
        onLineMouseEnter: ye,
        onLineMouseLeave: Z,
        selectionEndMarker: Ne,
        interactionGutter: {
          showPlus: me,
          plusDragActive: fe && H === de,
          onPlusMouseDown: Ce,
          rail: ke
        }
      };
    }, [p, n, h, w, b, H, x, Z, K, X]),
    le = S8t((ue, de) => {
      if (!p || n !== "split" || $E(ue.item)) return;
      const pe = h.get(ue.key);
      if (pe === void 0) return;
      const fe = ue.item,
        me = de === "left" ? fe.left ?? fe.right : fe.right ?? fe.left,
        Ce = b !== null,
        ye = G.current,
        ke = Qe => {
          E(null), A(null), z.current?.(null), v.current = !0, G.current = Qe, g.current = pe, f.current = pe, B(pe), y({
            a: pe,
            b: pe
          });
        },
        Re = Qe => {
          Qe.preventDefault(), Qe.stopPropagation(), ke("left");
        },
        Ne = Qe => {
          Qe.preventDefault(), Qe.stopPropagation(), ke("right");
        },
        Ke = () => {
          K(pe, me), X(pe);
        };
      let qe = null;
      b ? qe = aOi({
        rowIdx: pe,
        rangeStart: b.a,
        rangeEnd: b.b
      }) : w && (qe = aOi({
        rowIdx: pe,
        rangeStart: w.a,
        rangeEnd: w.b
      }));
      const je = !!fe.left && Ce && H === pe && ye === "left",
        it = !!fe.right && Ce && H === pe && ye === "right",
        Ge = b !== null && pe >= b.a && pe <= b.b || w !== null && pe >= w.a && pe <= w.b,
        Xe = Qe => {
          Qe.preventDefault(), Qe.stopPropagation();
        },
        Be = M ?? "right",
        dt = !!x && !!w && pe === w.b && de === Be,
        et = de === "left" ? {
          showPlus: je,
          plusDragActive: Ce && H === pe && ye === "left",
          rail: qe,
          onPlusMouseDown: fe.left ? Re : Xe
        } : {
          showPlus: it,
          plusDragActive: Ce && H === pe && ye === "right",
          rail: qe,
          onPlusMouseDown: fe.right ? Ne : Xe
        };
      return {
        rangeSelected: Ge,
        onLineMouseEnter: Ke,
        onLineMouseLeave: Z,
        selectionEndMarker: dt,
        interactionGutter: et
      };
    }, [p, n, h, w, b, H, x, M, Z, K, X]);
  return {
    enabled: p,
    lineInteractionForEntry: ce,
    splitPaneInteraction: le,
    selection: x,
    hoverState: L,
    clearSelection: te,
    overlaySelectionActions: ne,
    overlaySelectionActionsVisible: oe,
    selectionOverlaySplitPane: M,
    selectionBounds: w,
    rowCount: Q,
    renderHoverActions: t.renderHoverActions
  };
}
var mzl,
  gzl = W({
    "useDefaultDiffInteraction.js"() {
      "use strict";

      I(), lX(), j4e(), y5f(), mzl = "[data-ui-default-diff-interactive-row]";
    }
  });
function S5f(e) {
  let t;
  return {
    schedule: () => {
      t === void 0 && (t = requestAnimationFrame(() => {
        t = void 0, e();
      }));
    },
    cancel: () => {
      t !== void 0 && (cancelAnimationFrame(t), t = void 0);
    }
  };
}
var k5f = W({
  "rafCoalescer.js"() {
    "use strict";

    I();
  }
});
import { c as w5f } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as C5f, useLayoutEffect as T5f, useEffect as E5f } from "./react-runtime/react/esm-index-production.js";
function I5f(e) {
  if (e.matches(".ui-default-diff__line-content")) return e;
  const t = e.closest(".ui-default-diff__line-content");
  if (t instanceof HTMLElement) return t;
  const n = e.closest(".ui-default-diff__split-cell");
  if (n) {
    for (const i of Array.from(n.children)) if (i instanceof HTMLElement && i.matches(".ui-default-diff__line-content")) return i;
  }
  for (const i of Array.from(e.children)) if (i instanceof HTMLElement && i.matches(".ui-default-diff__line-content")) return i;
  return null;
}
function x5f(e, t, n, i, r, s) {
  const o = w5f(12);
  let a;
  o[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    top: null,
    left: null
  }, o[0] = a) : a = o[0];
  const [c, l] = C5f(a);
  let u;
  o[1] !== e || o[2] !== t ? (u = () => {
    if (!e) {
      l(M5f);
      return;
    }
    const b = t.current;
    if (!b) {
      l(R5f);
      return;
    }
    const y = b.querySelector("[data-ui-default-diff-selection-end]"),
      w = y instanceof HTMLElement ? y : null,
      E = w?.closest(".ui-default-diff__content") ?? b.querySelector(".ui-default-diff__content");
    if (!w || !E || !(E instanceof HTMLElement)) {
      l(A5f);
      return;
    }
    const x = w.getBoundingClientRect(),
      A = Math.round(x.bottom + 8),
      M = I5f(w);
    let D = null;
    M instanceof HTMLElement ? D = Math.round(M.getBoundingClientRect().left) : D = Math.round(x.left), l(L => L.top === A && L.left === D ? L : {
      top: A,
      left: D
    });
  }, o[1] = e, o[2] = t, o[3] = u) : u = o[3];
  const h = u;
  let p, g;
  o[4] !== h ? (p = () => {
    h();
  }, g = [h], o[4] = h, o[5] = p, o[6] = g) : (p = o[5], g = o[6]), T5f(p, g);
  let f, v;
  return o[7] !== h || o[8] !== e || o[9] !== t ? (f = () => {
    if (!e) return;
    const b = t.current;
    if (!b) return;
    const {
        schedule: y,
        cancel: w
      } = S5f(h),
      E = new ResizeObserver(() => {
        y();
      });
    E.observe(b);
    const x = b.querySelector(".ui-default-diff__content");
    return x && E.observe(x), document.addEventListener("scroll", y, {
      passive: !0,
      capture: !0
    }), window.addEventListener("resize", y), () => {
      w(), E.disconnect(), document.removeEventListener("scroll", y, !0), window.removeEventListener("resize", y);
    };
  }, v = [e, h, t], o[7] = h, o[8] = e, o[9] = t, o[10] = f, o[11] = v) : (f = o[10], v = o[11]), E5f(f, v), c;
}
function A5f(e) {
  return e.top === null && e.left === null ? e : {
    top: null,
    left: null
  };
}
function R5f(e) {
  return e.top === null && e.left === null ? e : {
    top: null,
    left: null
  };
}
function M5f(e) {
  return e.top === null && e.left === null ? e : {
    top: null,
    left: null
  };
}
var D5f = W({
  "useSelectionOverlayDockLayout.js"() {
    "use strict";

    I(), k5f();
  }
});
import { jsx as fzl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as P5f } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as L5f } from "./react-runtime/react/esm-index-production.js";
function vzl(e) {
  const t = P5f(4),
    {
      overlaySelectionActionsVisible: n,
      selectionRangeKey: i,
      rowCount: r,
      viewMode: s,
      selectionOverlaySplitPane: o
    } = e,
    a = L5f(null),
    c = x5f(n, a, i, r, s === "split" ? "split" : "unified", s === "split" ? o ?? "right" : null),
    l = n && c.top != null,
    {
      portalLayerStyles: u
    } = Uee("tooltip", l);
  let h;
  return t[0] !== c || t[1] !== u || t[2] !== l ? (h = {
    scrollRootRef: a,
    overlayDockContentClass: void 0,
    renderOverlayDock(p) {
      if (!l) return null;
      const g = Pn($Bf());
      return fzl(B1n, {
        children: fzl("div", {
          className: ri("ui-default-diff__selection-overlay-dock", g.className),
          style: {
            top: c.top ?? void 0,
            left: c.left ?? void 0,
            ...g.style,
            ...u
          },
          children: p
        })
      });
    }
  }, t[0] = c, t[1] = u, t[2] = l, t[3] = h) : h = t[3], h;
}
var _zl = W({
    "useDefaultDiffOverlayDock.js"() {
      "use strict";

      I(), G5(), Ac(), Tf(), sOi(), D5f(), $ee();
    }
  }),
  PDs = {};
rc(PDs, {
  DEFAULT_DIFF_FONT_SIZE_PX: () => hOi,
  DEFAULT_DIFF_GUTTER_FONT_SIZE_PX: () => pOi,
  DEFAULT_DIFF_LINE_HEIGHT_PX: () => NIn,
  DefaultDiff: () => j5f,
  DefaultDiffFrame: () => lOi,
  DefaultDiffPreview: () => W5f,
  DefaultDiffRenderItem: () => BIn,
  EXPAND_CHUNK_SIZE: () => syt,
  SplitDefaultDiffRenderItem: () => Fzl,
  SplitDiffPanesFrame: () => ODs,
  SplitPaneRenderItem: () => FIn,
  collapsedSeparatorHeightPx: () => bzl,
  expandRegionItems: () => Rzl,
  formatCollapsedRegionCopyText: () => Izl,
  markHighlightRunBoundaries: () => FDs,
  useCodeLineTokenizerTokens: () => uOi,
  useDefaultDiffRenderState: () => dOi,
  useExpandableRegions: () => HDs,
  useSplitViewFitsContainer: () => NDs
});
import { jsx as Lb, jsxs as tB, Fragment as LDs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as EX } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as iyt, useState as ryt, useRef as q4e, useLayoutEffect as N5f, useEffect as cOi } from "./react-runtime/react/esm-index-production.js";
function bzl(e, t, n) {
  const i = e + 8;
  return t ? (n > syt ? Math.max(i, Mzl) : i) + 16 : i + 8;
}
function NDs(e, t) {
  const n = EX(6),
    i = t === void 0 ? Dzl : t,
    [r, s] = ryt(!0),
    o = q4e(null),
    a = q4e(i);
  let c, l;
  n[0] !== i ? (c = () => {
    a.current = i;
  }, l = [i], n[0] = i, n[1] = c, n[2] = l) : (c = n[1], l = n[2]), N5f(c, l);
  let u;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (u = f => {
    if (o.current && (o.current.disconnect(), o.current = null), !f) return;
    const v = new ResizeObserver(b => {
      const y = b[0]?.contentRect.width;
      y !== void 0 && s(y >= a.current);
    });
    v.observe(f), o.current = v;
  }, n[3] = u) : u = n[3];
  const h = u,
    p = e === "split" && !r ? "unified" : e;
  let g;
  return n[4] !== p ? (g = [p, h], n[4] = p, n[5] = g) : g = n[5], g;
}
function yzl(e, t, n) {
  let i = 0;
  for (let s = 1; s < t; s++) {
    const o = e.indexOf(`
`, i);
    if (o === -1) return "";
    i = o + 1;
  }
  const r = i;
  for (let s = t; s <= n; s++) {
    const o = e.indexOf(`
`, i);
    if (o === -1) return e.slice(r);
    i = o + 1;
  }
  return e.slice(r, i - 1);
}
function O5f(e) {
  let t = 0;
  for (const n of e) n.originalLineNumber !== void 0 && n.originalLineNumber > t && (t = n.originalLineNumber), n.modifiedLineNumber !== void 0 && n.modifiedLineNumber > t && (t = n.modifiedLineNumber);
  return Math.max(Pzl, String(t).length);
}
function Szl({
  tabSize: e,
  minHeight: t,
  style: n,
  fontSizePx: i = hOi,
  gutterFontSizePx: r = pOi,
  lineHeightPx: s = NIn
}) {
  return {
    ...{
      "--ui-default-diff-tab-size": String(e),
      "--ui-default-diff-font-size": `${i}px`,
      "--diff-gutter-font-size": `${r}px`,
      "--ui-default-diff-line-height": `${s}px`
    },
    ...(t === void 0 ? {} : {
      minHeight: t
    }),
    overscrollBehavior: "auto",
    ...n
  };
}
function lOi(e) {
  const t = EX(38),
    {
      children: n,
      className: i,
      style: r,
      fontSizePx: s,
      gutterFontSizePx: o,
      lineHeightPx: a,
      showScrollbar: c,
      tabSize: l,
      minHeight: u,
      contentStyle: h,
      contentClassName: p,
      scrollableRef: g,
      wordWrap: f,
      stylexStyles: v
    } = e;
  let b;
  t[0] !== i || t[1] !== s || t[2] !== o || t[3] !== a || t[4] !== u || t[5] !== c || t[6] !== r || t[7] !== v?.root || t[8] !== l ? (b = qr({
    rootClass: "ui-default-diff",
    stylexStyles: [$ql({
      split: !1,
      hideScrollbar: !c
    }), v?.root],
    className: i,
    style: Szl({
      tabSize: l,
      minHeight: u,
      style: r,
      fontSizePx: s,
      gutterFontSizePx: o,
      lineHeightPx: a
    })
  }), t[0] = i, t[1] = s, t[2] = o, t[3] = a, t[4] = u, t[5] = c, t[6] = r, t[7] = v?.root, t[8] = l, t[9] = b) : b = t[9];
  const y = b;
  let w, E, x, A, M, D, L;
  t[10] !== p || t[11] !== y.className || t[12] !== y.style || t[13] !== g || t[14] !== c || t[15] !== v?.content || t[16] !== f ? (w = Pn(Hql({
    wordWrap: !!f,
    inSplitPane: !1
  }), v?.content), x = g, A = y.className, M = c ? void 0 : "", D = c ? void 0 : "none", L = y.style, E = ri("ui-default-diff__content", w.className, p), t[10] = p, t[11] = y.className, t[12] = y.style, t[13] = g, t[14] = c, t[15] = v?.content, t[16] = f, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = M, t[22] = D, t[23] = L) : (w = t[17], E = t[18], x = t[19], A = t[20], M = t[21], D = t[22], L = t[23]);
  let O;
  t[24] !== h || t[25] !== w.style ? (O = {
    ...w.style,
    ...h
  }, t[24] = h, t[25] = w.style, t[26] = O) : O = t[26];
  let F;
  t[27] !== n || t[28] !== E || t[29] !== O ? (F = Lb("div", {
    className: E,
    style: O,
    children: n
  }), t[27] = n, t[28] = E, t[29] = O, t[30] = F) : F = t[30];
  let H;
  return t[31] !== x || t[32] !== A || t[33] !== M || t[34] !== D || t[35] !== L || t[36] !== F ? (H = Lb("div", {
    ref: x,
    className: A,
    "data-hide-scrollbar": M,
    "data-native-scrollbar": D,
    style: L,
    children: F
  }), t[31] = x, t[32] = A, t[33] = M, t[34] = D, t[35] = L, t[36] = F, t[37] = H) : H = t[37], H;
}
function ODs(e) {
  const t = EX(67),
    {
      leftChildren: n,
      rightChildren: i,
      className: r,
      style: s,
      fontSizePx: o,
      gutterFontSizePx: a,
      lineHeightPx: c,
      showScrollbar: l,
      tabSize: u,
      minHeight: h,
      scrollableRef: p,
      wordWrap: g,
      splitOverlayPane: f,
      splitOverlayContentClassName: v,
      splitOverlayChildren: b,
      stylexStyles: y
    } = e,
    w = q4e(null),
    E = q4e(null);
  let x;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (x = () => {
    w.current && E.current && (E.current.scrollLeft = w.current.scrollLeft);
  }, t[0] = x) : x = t[0];
  const A = x;
  let M;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (M = () => {
    w.current && E.current && (w.current.scrollLeft = E.current.scrollLeft);
  }, t[1] = M) : M = t[1];
  const D = M;
  let L;
  t[2] !== r || t[3] !== o || t[4] !== a || t[5] !== c || t[6] !== h || t[7] !== l || t[8] !== s || t[9] !== y?.root || t[10] !== u ? (L = qr({
    rootClass: "ui-default-diff",
    stylexStyles: [$ql({
      split: !0,
      hideScrollbar: !l
    }), y?.root],
    className: r,
    style: Szl({
      tabSize: u,
      minHeight: h,
      style: s,
      fontSizePx: o,
      gutterFontSizePx: a,
      lineHeightPx: c
    })
  }), t[2] = r, t[3] = o, t[4] = a, t[5] = c, t[6] = h, t[7] = l, t[8] = s, t[9] = y?.root, t[10] = u, t[11] = L) : L = t[11];
  const O = L;
  let F, H, B, G, j, q, z, Y, Z, X, K, Q;
  if (t[12] !== n || t[13] !== O.className || t[14] !== O.style || t[15] !== p || t[16] !== l || t[17] !== b || t[18] !== v || t[19] !== f || t[20] !== y?.content || t[21] !== g) {
    const le = Pn(XBf()),
      ue = Pn(Yql({
        second: !1
      }));
    B = Pn(Yql({
      second: !0
    }));
    let de, pe;
    t[34] !== v || t[35] !== f || t[36] !== y?.content || t[37] !== g ? (F = Pn(Hql({
      wordWrap: !!g,
      inSplitPane: !0
    }), y?.content), de = ri("ui-default-diff__content", F.className, f === "left" ? v : void 0), pe = ri("ui-default-diff__content", F.className, f === "right" ? v : void 0), t[34] = v, t[35] = f, t[36] = y?.content, t[37] = g, t[38] = F, t[39] = de, t[40] = pe) : (F = t[38], de = t[39], pe = t[40]), H = pe, K = p, Q = O.className, G = l ? void 0 : "", j = l ? void 0 : "none", q = O.style, Y = ri("ui-default-diff__split-panes", le.className), Z = le.style;
    const fe = f === "left" ? b : null;
    t[41] !== F.style || t[42] !== n || t[43] !== de || t[44] !== fe ? (X = Lb("div", {
      className: ri("ui-default-diff__split-pane", ue.className),
      ref: w,
      onScroll: A,
      style: ue.style,
      children: tB("div", {
        className: de,
        style: F.style,
        children: [n, fe]
      })
    }), t[41] = F.style, t[42] = n, t[43] = de, t[44] = fe, t[45] = X) : X = t[45], z = ri("ui-default-diff__split-pane", B.className), t[12] = n, t[13] = O.className, t[14] = O.style, t[15] = p, t[16] = l, t[17] = b, t[18] = v, t[19] = f, t[20] = y?.content, t[21] = g, t[22] = F, t[23] = H, t[24] = B, t[25] = G, t[26] = j, t[27] = q, t[28] = z, t[29] = Y, t[30] = Z, t[31] = X, t[32] = K, t[33] = Q;
  } else F = t[22], H = t[23], B = t[24], G = t[25], j = t[26], q = t[27], z = t[28], Y = t[29], Z = t[30], X = t[31], K = t[32], Q = t[33];
  const te = f === "right" ? b : null;
  let ee;
  t[46] !== F.style || t[47] !== i || t[48] !== H || t[49] !== te ? (ee = tB("div", {
    className: H,
    style: F.style,
    children: [i, te]
  }), t[46] = F.style, t[47] = i, t[48] = H, t[49] = te, t[50] = ee) : ee = t[50];
  let ne;
  t[51] !== B.style || t[52] !== ee || t[53] !== z ? (ne = Lb("div", {
    className: z,
    ref: E,
    onScroll: D,
    style: B.style,
    children: ee
  }), t[51] = B.style, t[52] = ee, t[53] = z, t[54] = ne) : ne = t[54];
  let oe;
  t[55] !== ne || t[56] !== Y || t[57] !== Z || t[58] !== X ? (oe = tB("div", {
    className: Y,
    style: Z,
    children: [X, ne]
  }), t[55] = ne, t[56] = Y, t[57] = Z, t[58] = X, t[59] = oe) : oe = t[59];
  let ce;
  return t[60] !== G || t[61] !== j || t[62] !== q || t[63] !== oe || t[64] !== K || t[65] !== Q ? (ce = Lb("div", {
    ref: K,
    className: Q,
    "data-hide-scrollbar": G,
    "data-native-scrollbar": j,
    style: q,
    children: oe
  }), t[60] = G, t[61] = j, t[62] = q, t[63] = oe, t[64] = K, t[65] = Q, t[66] = ce) : ce = t[66], ce;
}