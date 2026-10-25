var KGt,
  XGt,
  tIr,
  nIr,
  rIr,
  iIr,
  PSi = Te({
    "DiffWrapMeasure.tsx"() {
      "use strict";

      zo(), Ume(), td(), D$r(), VGt(), KGt = 64, XGt = 32, tIr = "x".repeat(KGt), nIr = "\u4E00".repeat(XGt), rIr = 8, iIr = Xfi(i(function (e) {
        const a = RVn(46),
          {
            viewMode: s,
            showLineNumbers: l,
            showPlusMinus: u,
            showAccentStrip: p,
            interactionEnabled: m,
            onMetrics: b
          } = e,
          g = MVn(null),
          _ = MVn(null),
          k = i3(b);
        let x;
        a[0] !== k ? (x = i(W => {
          if (!W) return;
          const oe = i(Q => {
              const ce = g.current?.getBoundingClientRect().width,
                de = _.current?.getBoundingClientRect().width;
              if (!ce || Q <= 0) return;
              const pe = ce / KGt,
                ye = de ? de / XGt : pe * 2;
              k.current({
                contentWidthPx: Q,
                charWidthPx: pe,
                columnsForFullWidthChar: ye / pe
              });
            }, "report"),
            le = new ResizeObserver(Q => {
              const ce = Q[0]?.contentRect.width;
              ce !== void 0 && oe(ce);
            });
          return le.observe(W), () => le.disconnect();
        }, "t1"), a[0] = k, a[1] = x) : x = a[1];
        const C = x;
        let E;
        if (a[2] !== p || a[3] !== l || a[4] !== u || a[5] !== s) {
          const W = _n(cbe({
              dataType: void 0
            })),
            oe = i(ce => aC("span", {
              className: Wr("ui-default-diff__line-number", W.className),
              style: W.style
            }, ce), "renderLineNumber"),
            le = _n(sbe({
              type: void 0,
              rangeSelected: !1,
              withIndicatorStrip: p
            })),
            Q = _n(WGt({
              type: "unchanged"
            }));
          E = l !== !1 ? kTe("div", {
            className: Wr("ui-default-diff__gutter", le.className),
            style: le.style,
            children: [l === "partial" || s === "split" ? oe("partial") : [oe("orig"), oe("mod")], u && s === "unified" && aC("span", {
              className: Wr("ui-default-diff__line-indicator", Q.className),
              style: Q.style,
              children: "\xA0"
            })]
          }) : null, a[2] = p, a[3] = l, a[4] = u, a[5] = s, a[6] = E;
        } else E = a[6];
        const A = E;
        let $;
        a[7] === Symbol.for("react.memo_cache_sentinel") ? ($ = _n(obe({
          type: "unchanged",
          rangeSelected: !1
        })), a[7] = $) : $ = a[7];
        const I = $;
        let R;
        a[8] !== p ? (R = p ? aC("div", {
          className: I.className,
          style: I.style
        }) : null, a[8] = p, a[9] = R) : R = a[9];
        const M = R;
        let P, j;
        a[10] !== m ? (P = _n(NQ(), m && abe(), G$r()), j = Wr("ui-default-diff__line-content", m && "ui-default-diff__line-content--interaction", P.className), a[10] = m, a[11] = P, a[12] = j) : (P = a[11], j = a[12]);
        let L, z;
        a[13] === Symbol.for("react.memo_cache_sentinel") ? (L = aC("span", {
          ref: g,
          children: tIr
        }), z = aC("span", {
          ref: _,
          children: nIr
        }), a[13] = L, a[14] = z) : (L = a[13], z = a[14]);
        let B;
        a[15] !== C || a[16] !== P.style || a[17] !== j ? (B = kTe("div", {
          className: j,
          ref: C,
          style: P.style,
          children: [L, z]
        }), a[15] = C, a[16] = P.style, a[17] = j, a[18] = B) : B = a[18];
        const F = B;
        let q;
        a[19] === Symbol.for("react.memo_cache_sentinel") ? (q = _n(U$r()), a[19] = q) : q = a[19];
        const H = q;
        if (s === "split") {
          let W;
          a[20] === Symbol.for("react.memo_cache_sentinel") ? (W = _n(hLe({
            type: "unchanged",
            rangeSelected: !1
          })), a[20] = W) : W = a[20];
          const oe = W;
          let le;
          a[21] === Symbol.for("react.memo_cache_sentinel") ? (le = _n(qGt()), a[21] = le) : le = a[21];
          const Q = le;
          let ce;
          a[22] !== Q.className || a[23] !== Q.style || a[24] !== F ? (ce = aC("div", {
            className: Q.className,
            style: Q.style,
            children: F
          }), a[22] = Q.className, a[23] = Q.style, a[24] = F, a[25] = ce) : ce = a[25];
          let de;
          return a[26] !== M || a[27] !== oe.className || a[28] !== oe.style || a[29] !== A || a[30] !== ce ? (de = aC("div", {
            "aria-hidden": !0,
            className: H.className,
            style: H.style,
            children: kTe("div", {
              className: oe.className,
              style: oe.style,
              children: [M, A, ce]
            })
          }), a[26] = M, a[27] = oe.className, a[28] = oe.style, a[29] = A, a[30] = ce, a[31] = de) : de = a[31], de;
        }
        let Z;
        a[32] === Symbol.for("react.memo_cache_sentinel") ? (Z = _n(GGt({
          type: "unchanged",
          rangeSelected: !1
        })), a[32] = Z) : Z = a[32];
        const V = Z;
        let K;
        a[33] === Symbol.for("react.memo_cache_sentinel") ? (K = _n(BGt()), a[33] = K) : K = a[33];
        const X = K;
        let J;
        a[34] === Symbol.for("react.memo_cache_sentinel") ? (J = _n(zGt()), a[34] = J) : J = a[34];
        const te = J;
        let ne;
        a[35] !== F || a[36] !== m || a[37] !== te || a[38] !== X ? (ne = m ? aC("div", {
          className: X.className,
          style: X.style,
          children: aC("div", {
            className: te.className,
            style: te.style,
            children: F
          })
        }) : F, a[35] = F, a[36] = m, a[37] = te, a[38] = X, a[39] = ne) : ne = a[39];
        let ie;
        return a[40] !== M || a[41] !== A || a[42] !== V.className || a[43] !== V.style || a[44] !== ne ? (ie = aC("div", {
          "aria-hidden": !0,
          className: H.className,
          style: H.style,
          children: kTe("div", {
            className: V.className,
            style: V.style,
            children: [M, A, ne]
          })
        }), a[40] = M, a[41] = A, a[42] = V.className, a[43] = V.style, a[44] = ne, a[45] = ie) : ie = a[45], ie;
      }, "DiffWrapMeasureRow")), i(eIr, "resolveWrapMetrics"), i(ZGt, "useDiffWordWrapLayout");
    }
  });
function aIr() {
  return Qfi(oIr);
}
var oIr,
  jSi = Te({
    "default-diff-presentation.tsx"() {
      "use strict";

      oIr = Jfi("default"), i(aIr, "useDefaultDiffPresentation");
    }
  });
function sIr(r) {
  const e = ehi(3),
    {
      children: a,
      state: s
    } = r;
  let l;
  return e[0] !== a || e[1] !== s ? (l = rhi(YGt.Provider, {
    value: s,
    children: a
  }), e[0] = a, e[1] = s, e[2] = l) : l = e[2], l;
}
function cIr() {
  return nhi(YGt);
}
var YGt,
  LSi = Te({
    "default-diff-unloaded-state.tsx"() {
      "use strict";

      YGt = thi("idle"), i(sIr, "UnloadedUnchangedFetchStateProvider"), i(cIr, "useUnloadedUnchangedFetchState");
    }
  });
function JGt(r) {
  let e = 0;
  return r.map(a => {
    if (ad(a.item)) return {
      ...a,
      rowIndex: -1
    };
    const s = {
      ...a,
      rowIndex: e
    };
    return e++, s;
  });
}
function lIr(r) {
  let e = 0;
  return r.map(a => {
    if (ad(a.item)) return {
      ...a,
      rowIndex: -1
    };
    const s = {
      ...a,
      rowIndex: e
    };
    return e++, s;
  });
}
var QGt,
  DSi = Te({
    "diff-dom-selection.ts"() {
      "use strict";

      pLe(), QGt = "data-ui-default-diff-row-index", i(JGt, "assignRowIndicesToUnifiedEntries"), i(lIr, "assignRowIndicesToSplitEntries");
    }
  });
function gLe(r) {
  return (r.endSide ?? r.side) === "deletions" ? "left" : "right";
}
function uIr(r) {
  return r.start <= r.end ? r : {
    start: r.end,
    end: r.start,
    side: r.endSide ?? r.side,
    endSide: r.side
  };
}
function dIr(r) {
  if (r.left && r.right && r.left === r.right) return [r.left];
  const e = [];
  return r.left && e.push(r.left), r.right && r.right !== r.left && e.push(r.right), e;
}
function pIr(r) {
  switch (r.type) {
    case "added":
      return `+${r.content}`;
    case "removed":
      return `-${r.content}`;
    case "unchanged":
      return ` ${r.content}`;
    default:
      {
        const e = r.type;
        return r.content;
      }
  }
}
function mIr(r, e, a) {
  const s = Math.max(0, Math.min(e, a)),
    l = Math.min(r.length - 1, Math.max(e, a)),
    u = [];
  for (let p = s; p <= l; p++) {
    const m = r[p];
    m && u.push(...m);
  }
  return u;
}
function fIr(r) {
  return r.map(e => ({
    type: e.type,
    content: e.content,
    originalLineNumber: e.originalLineNumber,
    modifiedLineNumber: e.modifiedLineNumber
  }));
}
function hIr(r) {
  let e = 1 / 0,
    a = 0,
    s = 1 / 0,
    l = 0;
  for (const u of r) (u.type === "removed" || u.type === "unchanged") && (u.originalLineNumber !== void 0 && (e = Math.min(e, u.originalLineNumber)), a++), (u.type === "added" || u.type === "unchanged") && (u.modifiedLineNumber !== void 0 && (s = Math.min(s, u.modifiedLineNumber)), l++);
  return e === 1 / 0 && (e = s === 1 / 0 ? 1 : s), s === 1 / 0 && (s = e), `@@ -${e},${a} +${s},${l} @@`;
}
function gIr(r) {
  const e = hIr(r),
    a = r.map(pIr).join(`
`);
  return `${e}
${a}`;
}
function bIr(r, e) {
  const a = fIr(e);
  return {
    range: uIr(r),
    lines: a,
    unifiedPatchText: gIr(e)
  };
}
function yIr(r) {
  if (r.length === 0) return null;
  let e = 1 / 0,
    a = 0,
    s = 1 / 0,
    l = 0,
    u = !1,
    p = !1;
  for (const m of r) m.originalLineNumber !== void 0 && (u = !0, e = Math.min(e, m.originalLineNumber), a = Math.max(a, m.originalLineNumber)), m.modifiedLineNumber !== void 0 && (p = !0, s = Math.min(s, m.modifiedLineNumber), l = Math.max(l, m.modifiedLineNumber));
  if (p) {
    if (u && (e !== s || a !== l)) {
      const m = Math.min(e, s),
        b = Math.max(a, l),
        g = e <= s ? "deletions" : "additions",
        _ = l >= a ? "additions" : "deletions";
      return {
        start: m,
        end: b,
        side: g,
        endSide: _
      };
    }
    return {
      start: s,
      end: l,
      side: "additions"
    };
  }
  return u ? {
    start: e,
    end: a,
    side: "deletions"
  } : null;
}
function wIr(r) {
  const e = r.type === "removed" ? "deletions" : r.type === "added" ? "additions" : r.originalLineNumber !== void 0 && r.modifiedLineNumber === void 0 ? "deletions" : "additions",
    a = r.modifiedLineNumber ?? r.originalLineNumber ?? 0;
  return {
    lineType: r.type,
    content: r.content,
    originalLineNumber: r.originalLineNumber,
    modifiedLineNumber: r.modifiedLineNumber,
    side: e,
    displayLineNumber: a
  };
}
function eWt(r) {
  const {
      anchorRow: e,
      focusRow: a,
      lineRows: s
    } = r,
    l = mIr(s, e, a);
  if (l.length === 0) return null;
  const u = yIr(l);
  if (!u) return null;
  const p = bIr(u, l);
  return {
    anchor: {
      rowIndex: e
    },
    focus: {
      rowIndex: a
    },
    rows: p.lines,
    patch: p
  };
}
function _Ir(r) {
  return `${r.type}${r.originalLineNumber ?? ""}${r.modifiedLineNumber ?? ""}${r.content}`;
}
function bLe(r) {
  return !r || r.length === 0 ? null : r.map(_Ir).join("");
}
function tWt(r, e) {
  for (let a = 0; a < r.length; a++) if (bLe(r[a]) === e) return a;
  return null;
}
function vIr(r) {
  const {
    selection: e,
    previousLineRows: a,
    nextLineRows: s
  } = r;
  if (a.length === 0 || s.length === 0) return null;
  const l = a[e.anchor.rowIndex],
    u = a[e.focus.rowIndex],
    p = bLe(l),
    m = bLe(u);
  if (!p || !m) return null;
  const b = tWt(s, p),
    g = tWt(s, m);
  return b === null || g === null ? null : eWt({
    anchorRow: b,
    focusRow: g,
    lineRows: s
  });
}
var FSi = Te({
  "diffPatchSelection.ts"() {
    "use strict";

    i(gLe, "splitOverlayPaneFromRange"), i(uIr, "normalizeRange"), i(dIr, "diffLinesFromSplitPair"), i(pIr, "formatPatchLine"), i(mIr, "flattenRowRange"), i(fIr, "diffLinesToPatchLines"), i(hIr, "computeHunkHeader"), i(gIr, "unifiedPatchTextFromLines"), i(bIr, "buildDiffPatchSelectionFromLines"), i(yIr, "rangeFromDiffLineSlice"), i(wIr, "diffLineToInteractiveLine"), i(eWt, "buildSelectionFromEndpoints"), i(_Ir, "diffLineFingerprint"), i(bLe, "diffRowFingerprint"), i(tWt, "findRowIndexByFingerprint"), i(vIr, "rebaseSelectionToLineRows");
  }
});
function ube(r) {
  const {
    rowIdx: e,
    rangeStart: a,
    rangeEnd: s
  } = r;
  return e < a || e > s ? null : a === s ? "single" : e === a ? "start" : e === s ? "end" : "mid";
}
function kIr(r, e, a = "unified") {
  const s = Rz(() => AGt(r), [r]),
    l = Rz(() => r.filter(ue => !ad(ue.item)).map(ue => ue.item), [r]),
    u = Rz(() => s.filter(ue => !ad(ue.item)).map(ue => dIr(ue.item)), [s]),
    p = Rz(() => a === "split" ? u : l.map(ue => [ue]), [a, u, l]),
    m = Rz(() => ({
      separators: a === "split" ? s.filter(ue => ad(ue.item)).length : r.filter(ue => ad(ue.item)).length
    }), [r, s, a]),
    b = i3(e.onLineRows);
  MX(() => {
    b.current?.(p, m);
  }, [p, m, b]);
  const g = Rz(() => {
      const ue = new Map();
      let ge = 0;
      for (const we of r) ad(we.item) || ue.set(we.key, ge++);
      return ue;
    }, [r]),
    _ = Rz(() => {
      const ue = new Map();
      let ge = 0;
      for (const we of s) ad(we.item) || ue.set(we.key, ge++);
      return ue;
    }, [s]),
    k = a === "split" ? _ : g,
    x = !!(e.onSelectionChange || e.onSelectionEnd || e.renderSelectionActions || e.renderHoverActions),
    C = fS(null),
    E = fS(null),
    A = fS(!1),
    [$, I] = PX(null),
    [R, M] = PX(null),
    [P, j] = PX(null),
    [L, z] = PX(null),
    [B, F] = PX(null),
    q = fS(null),
    [H, Z] = PX(null),
    V = fS(null),
    K = fS(a),
    X = fS(p),
    J = fS(e.onSelectionChange);
  J.current = e.onSelectionChange;
  const te = fS(e.onSelectionEnd);
  te.current = e.onSelectionEnd;
  const ne = RX(ue => {
      const ge = ue.relatedTarget;
      if (ge instanceof Element) {
        const we = ge.closest(xIr);
        if (we && we !== ue.currentTarget) return;
      }
      q.current = null, F(null);
    }, []),
    ie = RX(ue => {
      if (!A.current || C.current === null) return;
      E.current = ue;
      const ge = Math.min(C.current, ue),
        we = Math.max(C.current, ue);
      I(Ce => Ce && Ce.a === ge && Ce.b === we ? Ce : {
        a: ge,
        b: we
      });
    }, []),
    W = RX((ue, ge) => {
      if (!e.renderHoverActions || q.current === ue) return;
      q.current = ue;
      const we = wIr(ge);
      F({
        rowIndex: ue,
        line: we
      });
    }, [e.renderHoverActions]),
    oe = p.length;
  MX(() => {
    if (!x || e.selection === void 0) return;
    if (e.selection === null || oe === 0) {
      M(null), j(null), z(null);
      return;
    }
    const ue = e.selection,
      ge = Math.min(ue.anchor.rowIndex, ue.focus.rowIndex),
      we = Math.max(ue.anchor.rowIndex, ue.focus.rowIndex);
    M({
      a: ge,
      b: we
    }), j(ue), z(a === "split" ? gLe(ue.patch.range) : null);
  }, [x, e.selection, oe, a]), MX(() => {
    const ue = X.current;
    if (X.current = p, ue === p || !x || A.current) return;
    const ge = e.selection ?? P;
    if (!ge) return;
    const we = vIr({
      selection: ge,
      previousLineRows: ue,
      nextLineRows: p
    });
    if (!we) {
      M(null), j(null), z(null), J.current?.(null);
      return;
    }
    if (!(we.anchor.rowIndex !== ge.anchor.rowIndex || we.focus.rowIndex !== ge.focus.rowIndex)) return;
    const Ae = Math.min(we.anchor.rowIndex, we.focus.rowIndex),
      Se = Math.max(we.anchor.rowIndex, we.focus.rowIndex);
    M({
      a: Ae,
      b: Se
    }), j(we), z(a === "split" ? gLe(we.patch.range) : null), e.selection === void 0 && J.current?.(we);
  }, [x, p, e.selection, P, a]), MX(() => {
    K.current !== a && (K.current = a, A.current = !1, C.current = null, E.current = null, V.current = null, q.current = null, I(null), Z(null), M(null), j(null), z(null), F(null), J.current?.(null));
  }, [a]);
  const le = RX(() => {
      A.current = !1, C.current = null, E.current = null, V.current = null, q.current = null, M(null), I(null), Z(null), j(null), z(null), F(null), J.current?.(null);
    }, []),
    Q = fS(le);
  Q.current = le, MX(() => {
    if (!x) return;
    const ue = i(() => {
      if (!A.current) return;
      A.current = !1, I(null), Z(null), V.current = null;
      const ge = C.current,
        we = E.current;
      if (C.current = null, E.current = null, ge === null || we === null || oe === 0) return;
      const Ce = eWt({
        anchorRow: ge,
        focusRow: we,
        lineRows: p
      });
      if (!Ce) {
        J.current?.(null), M(null), j(null), z(null);
        return;
      }
      const Ae = Math.min(ge, we),
        Se = Math.max(ge, we);
      M({
        a: Ae,
        b: Se
      }), j(Ce), z(a === "split" ? gLe(Ce.patch.range) : null), J.current?.(Ce), te.current?.({
        selection: Ce,
        clearSelection: Q.current
      });
    }, "onUp");
    return document.addEventListener("mouseup", ue), () => document.removeEventListener("mouseup", ue);
  }, [x, oe, p, a]), MX(() => {
    if (!x || P === null) return;
    const ue = i(we => {
        we.key === "Escape" && (we.preventDefault(), le());
      }, "onKeyDown"),
      ge = i(we => {
        const Ce = we.target;
        Ce instanceof Element && Ce.closest(".ui-default-diff__selection-overlay-dock") || le();
      }, "onMouseDown");
    return document.addEventListener("keydown", ue, !0), document.addEventListener("mousedown", ge, !0), () => {
      document.removeEventListener("keydown", ue, !0), document.removeEventListener("mousedown", ge, !0);
    };
  }, [le, x, P]);
  const ce = e.renderSelectionActions && P ? e.renderSelectionActions({
      selection: P,
      clearSelection: le
    }) : null,
    de = ce != null,
    pe = RX(ue => {
      if (!x || a !== "unified" || ad(ue.item)) return;
      const ge = k.get(ue.key);
      if (ge === void 0) return;
      const we = ue.item,
        Ce = $ !== null,
        Ae = Ce && H === ge,
        Se = i(ut => {
          ut.preventDefault(), ut.stopPropagation(), V.current = null, M(null), j(null), J.current?.(null), A.current = !0, C.current = ge, E.current = ge, Z(ge), I({
            a: ge,
            b: ge
          });
        }, "onPlusMouseDown"),
        je = i(() => {
          W(ge, we), ie(ge);
        }, "onLineMouseEnter");
      let He = null;
      $ ? He = ube({
        rowIdx: ge,
        rangeStart: $.a,
        rangeEnd: $.b
      }) : R && (He = ube({
        rowIdx: ge,
        rangeStart: R.a,
        rangeEnd: R.b
      }));
      const Ue = $ !== null && ge >= $.a && ge <= $.b || R !== null && ge >= R.a && ge <= R.b,
        et = !!P && !!R && ge === R.b;
      return {
        rangeSelected: Ue,
        onLineMouseEnter: je,
        onLineMouseLeave: ne,
        selectionEndMarker: et,
        interactionGutter: {
          showPlus: Ae,
          plusDragActive: Ce && H === ge,
          onPlusMouseDown: Se,
          rail: He
        }
      };
    }, [x, a, k, R, $, H, P, ne, W, ie]),
    ye = RX((ue, ge) => {
      if (!x || a !== "split" || ad(ue.item)) return;
      const we = k.get(ue.key);
      if (we === void 0) return;
      const Ce = ue.item,
        Ae = ge === "left" ? Ce.left ?? Ce.right : Ce.right ?? Ce.left,
        Se = $ !== null,
        je = V.current,
        He = i(We => {
          M(null), j(null), J.current?.(null), A.current = !0, V.current = We, C.current = we, E.current = we, Z(we), I({
            a: we,
            b: we
          });
        }, "startDrag"),
        Ue = i(We => {
          We.preventDefault(), We.stopPropagation(), He("left");
        }, "onLeftDown"),
        et = i(We => {
          We.preventDefault(), We.stopPropagation(), He("right");
        }, "onRightDown"),
        ut = i(() => {
          W(we, Ae), ie(we);
        }, "onLineMouseEnter_0");
      let nt = null;
      $ ? nt = ube({
        rowIdx: we,
        rangeStart: $.a,
        rangeEnd: $.b
      }) : R && (nt = ube({
        rowIdx: we,
        rangeStart: R.a,
        rangeEnd: R.b
      }));
      const Ve = !!Ce.left && Se && H === we && je === "left",
        Ie = !!Ce.right && Se && H === we && je === "right",
        De = $ !== null && we >= $.a && we <= $.b || R !== null && we >= R.a && we <= R.b,
        Ze = i(We => {
          We.preventDefault(), We.stopPropagation();
        }, "noopDown"),
        Ge = L ?? "right",
        at = !!P && !!R && we === R.b && ge === Ge,
        Me = ge === "left" ? {
          showPlus: Ve,
          plusDragActive: Se && H === we && je === "left",
          rail: nt,
          onPlusMouseDown: Ce.left ? Ue : Ze
        } : {
          showPlus: Ie,
          plusDragActive: Se && H === we && je === "right",
          rail: nt,
          onPlusMouseDown: Ce.right ? et : Ze
        };
      return {
        rangeSelected: De,
        onLineMouseEnter: ut,
        onLineMouseLeave: ne,
        selectionEndMarker: at,
        interactionGutter: Me
      };
    }, [x, a, k, R, $, H, P, L, ne, W, ie]);
  return {
    enabled: x,
    lineInteractionForEntry: pe,
    splitPaneInteraction: ye,
    selection: P,
    hoverState: B,
    clearSelection: le,
    overlaySelectionActions: ce,
    overlaySelectionActionsVisible: de,
    selectionOverlaySplitPane: L,
    selectionBounds: R,
    rowCount: oe,
    renderHoverActions: e.renderHoverActions
  };
}
var xIr,
  OSi = Te({
    "useDefaultDiffInteraction.ts"() {
      "use strict";

      Ume(), pLe(), FSi(), xIr = "[data-ui-default-diff-interactive-row]", i(ube, "railForRow"), i(kIr, "useDefaultDiffInteraction");
    }
  });
function CIr(r) {
  let e;
  return {
    schedule: i(() => {
      e === void 0 && (e = requestAnimationFrame(() => {
        e = void 0, r();
      }));
    }, "schedule"),
    cancel: i(() => {
      e !== void 0 && (cancelAnimationFrame(e), e = void 0);
    }, "cancel")
  };
}
var zSi = Te({
  "rafCoalescer.ts"() {
    "use strict";

    i(CIr, "createRafCoalescer");
  }
});
function SIr(r) {
  if (r.matches(".ui-default-diff__line-content")) return r;
  const e = r.closest(".ui-default-diff__line-content");
  if (e instanceof HTMLElement) return e;
  const a = r.closest(".ui-default-diff__split-cell");
  if (a) {
    for (const s of Array.from(a.children)) if (s instanceof HTMLElement && s.matches(".ui-default-diff__line-content")) return s;
  }
  for (const s of Array.from(r.children)) if (s instanceof HTMLElement && s.matches(".ui-default-diff__line-content")) return s;
  return null;
}
function EIr(r, e, a, s, l, u) {
  const p = ihi(12);
  let m;
  p[0] === Symbol.for("react.memo_cache_sentinel") ? (m = {
    top: null,
    left: null
  }, p[0] = m) : m = p[0];
  const [b, g] = shi(m);
  let _;
  p[1] !== r || p[2] !== e ? (_ = i(() => {
    if (!r) {
      g($Ir);
      return;
    }
    const $ = e.current;
    if (!$) {
      g(TIr);
      return;
    }
    const I = $.querySelector("[data-ui-default-diff-selection-end]"),
      R = I instanceof HTMLElement ? I : null,
      M = R?.closest(".ui-default-diff__content") ?? $.querySelector(".ui-default-diff__content");
    if (!R || !M || !(M instanceof HTMLElement)) {
      g(AIr);
      return;
    }
    const P = R.getBoundingClientRect(),
      j = Math.round(P.bottom + 8),
      L = SIr(R);
    let z = null;
    L instanceof HTMLElement ? z = Math.round(L.getBoundingClientRect().left) : z = Math.round(P.left), g(B => B.top === j && B.left === z ? B : {
      top: j,
      left: z
    });
  }, "t1"), p[1] = r, p[2] = e, p[3] = _) : _ = p[3];
  const k = _;
  let x, C;
  p[4] !== k ? (x = i(() => {
    k();
  }, "t2"), C = [k], p[4] = k, p[5] = x, p[6] = C) : (x = p[5], C = p[6]), ohi(x, C);
  let E, A;
  return p[7] !== k || p[8] !== r || p[9] !== e ? (E = i(() => {
    if (!r) return;
    const $ = e.current;
    if (!$) return;
    const {
        schedule: I,
        cancel: R
      } = CIr(k),
      M = new ResizeObserver(() => {
        I();
      });
    M.observe($);
    const P = $.querySelector(".ui-default-diff__content");
    return P && M.observe(P), document.addEventListener("scroll", I, {
      passive: !0,
      capture: !0
    }), window.addEventListener("resize", I), () => {
      R(), M.disconnect(), document.removeEventListener("scroll", I, !0), window.removeEventListener("resize", I);
    };
  }, "t4"), A = [r, k, e], p[7] = k, p[8] = r, p[9] = e, p[10] = E, p[11] = A) : (E = p[10], A = p[11]), ahi(E, A), b;
}
function AIr(r) {
  return r.top === null && r.left === null ? r : {
    top: null,
    left: null
  };
}
function TIr(r) {
  return r.top === null && r.left === null ? r : {
    top: null,
    left: null
  };
}
function $Ir(r) {
  return r.top === null && r.left === null ? r : {
    top: null,
    left: null
  };
}
var BSi = Te({
  "useSelectionOverlayDockLayout.ts"() {
    "use strict";

    zSi(), i(SIr, "resolveLineContentAnchor"), i(EIr, "useSelectionOverlayDockLayout"), i(AIr, "_temp3"), i(TIr, "_temp2"), i($Ir, "_temp");
  }
});
function IIr(r) {
  const e = chi(4),
    {
      overlaySelectionActionsVisible: a,
      selectionRangeKey: s,
      rowCount: l,
      viewMode: u,
      selectionOverlaySplitPane: p
    } = r,
    m = lhi(null),
    b = EIr(a, m, s, l, u === "split" ? "split" : "unified", u === "split" ? p ?? "right" : null),
    g = a && b.top != null,
    {
      portalLayerStyles: _
    } = o3("tooltip", g);
  let k;
  return e[0] !== b || e[1] !== _ || e[2] !== g ? (k = {
    scrollRootRef: m,
    overlayDockContentClass: void 0,
    renderOverlayDock(x) {
      if (!g) return null;
      const C = _n(B$r());
      return PVn(KY, {
        children: PVn("div", {
          className: Wr("ui-default-diff__selection-overlay-dock", C.className),
          style: {
            top: b.top ?? void 0,
            left: b.left ?? void 0,
            ...C.style,
            ..._
          },
          children: x
        })
      });
    }
  }, e[0] = b, e[1] = _, e[2] = g, e[3] = k) : k = e[3], k;
}
var qSi = Te({
    "useDefaultDiffOverlayDock.tsx"() {
      "use strict";

      w1(), zo(), td(), s3(), VGt(), BSi(), i(IIr, "useDefaultDiffOverlayDock");
    }
  }),
  NIr = {};
Qr(NIr, {
  DEFAULT_DIFF_FONT_SIZE_PX: () => gWt,
  DEFAULT_DIFF_GUTTER_FONT_SIZE_PX: () => bWt,
  DEFAULT_DIFF_LINE_HEIGHT_PX: () => LGt,
  DefaultDiff: () => BIr,
  DefaultDiffFrame: () => yLe,
  DefaultDiffPreview: () => OIr,
  DefaultDiffRenderItem: () => TLe,
  EXPAND_CHUNK_SIZE: () => wq,
  SplitDefaultDiffRenderItem: () => XIr,
  SplitDiffPanesFrame: () => aWt,
  SplitPaneRenderItem: () => yWt,
  collapsedSeparatorHeightPx: () => RIr,
  expandRegionItems: () => fWt,
  formatCollapsedRegionCopyText: () => dWt,
  markHighlightRunBoundaries: () => wLe,
  useCodeLineTokenizerTokens: () => xLe,
  useDefaultDiffRenderState: () => CLe,
  useExpandableRegions: () => hWt,
  useSplitViewFitsContainer: () => nWt
});
function RIr(r, e, a) {
  const s = r + 8;
  return e ? (a > wq ? Math.max(s, GIr) : s) + 16 : s + 8;
}
function nWt(r, e) {
  const a = Ay(6),
    s = e === void 0 ? WIr : e,
    [l, u] = Pz(!0),
    p = vT(null),
    m = vT(s);
  let b, g;
  a[0] !== s ? (b = i(() => {
    m.current = s;
  }, "t1"), g = [s], a[0] = s, a[1] = b, a[2] = g) : (b = a[1], g = a[2]), uhi(b, g);
  let _;
  a[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = i(E => {
    if (p.current && (p.current.disconnect(), p.current = null), !E) return;
    const A = new ResizeObserver($ => {
      const I = $[0]?.contentRect.width;
      I !== void 0 && u(I >= m.current);
    });
    A.observe(E), p.current = A;
  }, "t3"), a[3] = _) : _ = a[3];
  const k = _,
    x = r === "split" && !l ? "unified" : r;
  let C;
  return a[4] !== x ? (C = [x, k], a[4] = x, a[5] = C) : C = a[5], C;
}
function rWt(r, e, a) {
  let s = 0;
  for (let u = 1; u < e; u++) {
    const p = r.indexOf(`
`, s);
    if (p === -1) return "";
    s = p + 1;
  }
  const l = s;
  for (let u = e; u <= a; u++) {
    const p = r.indexOf(`
`, s);
    if (p === -1) return r.slice(l);
    s = p + 1;
  }
  return r.slice(l, s - 1);
}
function MIr(r) {
  let e = 0;
  for (const a of r) a.originalLineNumber !== void 0 && a.originalLineNumber > e && (e = a.originalLineNumber), a.modifiedLineNumber !== void 0 && a.modifiedLineNumber > e && (e = a.modifiedLineNumber);
  return Math.max(HIr, String(e).length);
}
function iWt({
  tabSize: r,
  minHeight: e,
  style: a,
  fontSizePx: s = gWt,
  gutterFontSizePx: l = bWt,
  lineHeightPx: u = LGt
}) {
  return {
    ...{
      "--ui-default-diff-tab-size": String(r),
      "--ui-default-diff-font-size": `${s}px`,
      "--diff-gutter-font-size": `${l}px`,
      "--ui-default-diff-line-height": `${u}px`
    },
    ...(e === void 0 ? {} : {
      minHeight: e
    }),
    overscrollBehavior: "auto",
    ...a
  };
}
function yLe(r) {
  const e = Ay(38),
    {
      children: a,
      className: s,
      style: l,
      fontSizePx: u,
      gutterFontSizePx: p,
      lineHeightPx: m,
      showScrollbar: b,
      tabSize: g,
      minHeight: _,
      contentStyle: k,
      contentClassName: x,
      scrollableRef: C,
      wordWrap: E,
      stylexStyles: A
    } = r;
  let $;
  e[0] !== s || e[1] !== u || e[2] !== p || e[3] !== m || e[4] !== _ || e[5] !== b || e[6] !== l || e[7] !== A?.root || e[8] !== g ? ($ = Ne({
    rootClass: "ui-default-diff",
    stylexStyles: [DGt({
      split: !1,
      hideScrollbar: !b
    }), A?.root],
    className: s,
    style: iWt({
      tabSize: g,
      minHeight: _,
      style: l,
      fontSizePx: u,
      gutterFontSizePx: p,
      lineHeightPx: m
    })
  }), e[0] = s, e[1] = u, e[2] = p, e[3] = m, e[4] = _, e[5] = b, e[6] = l, e[7] = A?.root, e[8] = g, e[9] = $) : $ = e[9];
  const I = $;
  let R, M, P, j, L, z, B;
  e[10] !== x || e[11] !== I.className || e[12] !== I.style || e[13] !== C || e[14] !== b || e[15] !== A?.content || e[16] !== E ? (R = _n(FGt({
    wordWrap: !!E,
    inSplitPane: !1
  }), A?.content), P = C, j = I.className, L = b ? void 0 : "", z = b ? void 0 : "none", B = I.style, M = Wr("ui-default-diff__content", R.className, x), e[10] = x, e[11] = I.className, e[12] = I.style, e[13] = C, e[14] = b, e[15] = A?.content, e[16] = E, e[17] = R, e[18] = M, e[19] = P, e[20] = j, e[21] = L, e[22] = z, e[23] = B) : (R = e[17], M = e[18], P = e[19], j = e[20], L = e[21], z = e[22], B = e[23]);
  let F;
  e[24] !== k || e[25] !== R.style ? (F = {
    ...R.style,
    ...k
  }, e[24] = k, e[25] = R.style, e[26] = F) : F = e[26];
  let q;
  e[27] !== a || e[28] !== M || e[29] !== F ? (q = vs("div", {
    className: M,
    style: F,
    children: a
  }), e[27] = a, e[28] = M, e[29] = F, e[30] = q) : q = e[30];
  let H;
  return e[31] !== P || e[32] !== j || e[33] !== L || e[34] !== z || e[35] !== B || e[36] !== q ? (H = vs("div", {
    ref: P,
    className: j,
    "data-hide-scrollbar": L,
    "data-native-scrollbar": z,
    style: B,
    children: q
  }), e[31] = P, e[32] = j, e[33] = L, e[34] = z, e[35] = B, e[36] = q, e[37] = H) : H = e[37], H;
}
function aWt(r) {
  const e = Ay(67),
    {
      leftChildren: a,
      rightChildren: s,
      className: l,
      style: u,
      fontSizePx: p,
      gutterFontSizePx: m,
      lineHeightPx: b,
      showScrollbar: g,
      tabSize: _,
      minHeight: k,
      scrollableRef: x,
      wordWrap: C,
      splitOverlayPane: E,
      splitOverlayContentClassName: A,
      splitOverlayChildren: $,
      stylexStyles: I
    } = r,
    R = vT(null),
    M = vT(null);
  let P;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (P = i(() => {
    R.current && M.current && (M.current.scrollLeft = R.current.scrollLeft);
  }, "t1"), e[0] = P) : P = e[0];
  const j = P;
  let L;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (L = i(() => {
    R.current && M.current && (R.current.scrollLeft = M.current.scrollLeft);
  }, "t2"), e[1] = L) : L = e[1];
  const z = L;
  let B;
  e[2] !== l || e[3] !== p || e[4] !== m || e[5] !== b || e[6] !== k || e[7] !== g || e[8] !== u || e[9] !== I?.root || e[10] !== _ ? (B = Ne({
    rootClass: "ui-default-diff",
    stylexStyles: [DGt({
      split: !0,
      hideScrollbar: !g
    }), I?.root],
    className: l,
    style: iWt({
      tabSize: _,
      minHeight: k,
      style: u,
      fontSizePx: p,
      gutterFontSizePx: m,
      lineHeightPx: b
    })
  }), e[2] = l, e[3] = p, e[4] = m, e[5] = b, e[6] = k, e[7] = g, e[8] = u, e[9] = I?.root, e[10] = _, e[11] = B) : B = e[11];
  const F = B;
  let q, H, Z, V, K, X, J, te, ne, ie, W, oe;
  if (e[12] !== a || e[13] !== F.className || e[14] !== F.style || e[15] !== x || e[16] !== g || e[17] !== $ || e[18] !== A || e[19] !== E || e[20] !== I?.content || e[21] !== C) {
    const ye = _n(Y$r()),
      ue = _n(HGt({
        second: !1
      }));
    Z = _n(HGt({
      second: !0
    }));
    let ge, we;
    e[34] !== A || e[35] !== E || e[36] !== I?.content || e[37] !== C ? (q = _n(FGt({
      wordWrap: !!C,
      inSplitPane: !0
    }), I?.content), ge = Wr("ui-default-diff__content", q.className, E === "left" ? A : void 0), we = Wr("ui-default-diff__content", q.className, E === "right" ? A : void 0), e[34] = A, e[35] = E, e[36] = I?.content, e[37] = C, e[38] = q, e[39] = ge, e[40] = we) : (q = e[38], ge = e[39], we = e[40]), H = we, W = x, oe = F.className, V = g ? void 0 : "", K = g ? void 0 : "none", X = F.style, te = Wr("ui-default-diff__split-panes", ye.className), ne = ye.style;
    const Ce = E === "left" ? $ : null;
    e[41] !== q.style || e[42] !== a || e[43] !== ge || e[44] !== Ce ? (ie = vs("div", {
      className: Wr("ui-default-diff__split-pane", ue.className),
      ref: R,
      onScroll: j,
      style: ue.style,
      children: Af("div", {
        className: ge,
        style: q.style,
        children: [a, Ce]
      })
    }), e[41] = q.style, e[42] = a, e[43] = ge, e[44] = Ce, e[45] = ie) : ie = e[45], J = Wr("ui-default-diff__split-pane", Z.className), e[12] = a, e[13] = F.className, e[14] = F.style, e[15] = x, e[16] = g, e[17] = $, e[18] = A, e[19] = E, e[20] = I?.content, e[21] = C, e[22] = q, e[23] = H, e[24] = Z, e[25] = V, e[26] = K, e[27] = X, e[28] = J, e[29] = te, e[30] = ne, e[31] = ie, e[32] = W, e[33] = oe;
  } else q = e[22], H = e[23], Z = e[24], V = e[25], K = e[26], X = e[27], J = e[28], te = e[29], ne = e[30], ie = e[31], W = e[32], oe = e[33];
  const le = E === "right" ? $ : null;
  let Q;
  e[46] !== q.style || e[47] !== s || e[48] !== H || e[49] !== le ? (Q = Af("div", {
    className: H,
    style: q.style,
    children: [s, le]
  }), e[46] = q.style, e[47] = s, e[48] = H, e[49] = le, e[50] = Q) : Q = e[50];
  let ce;
  e[51] !== Z.style || e[52] !== Q || e[53] !== J ? (ce = vs("div", {
    className: J,
    ref: M,
    onScroll: z,
    style: Z.style,
    children: Q
  }), e[51] = Z.style, e[52] = Q, e[53] = J, e[54] = ce) : ce = e[54];
  let de;
  e[55] !== ce || e[56] !== te || e[57] !== ne || e[58] !== ie ? (de = Af("div", {
    className: te,
    style: ne,
    children: [ie, ce]
  }), e[55] = ce, e[56] = te, e[57] = ne, e[58] = ie, e[59] = de) : de = e[59];
  let pe;
  return e[60] !== V || e[61] !== K || e[62] !== X || e[63] !== de || e[64] !== W || e[65] !== oe ? (pe = vs("div", {
    ref: W,
    className: oe,
    "data-hide-scrollbar": V,
    "data-native-scrollbar": K,
    style: X,
    children: de
  }), e[60] = V, e[61] = K, e[62] = X, e[63] = de, e[64] = W, e[65] = oe, e[66] = pe) : pe = e[66], pe;
}