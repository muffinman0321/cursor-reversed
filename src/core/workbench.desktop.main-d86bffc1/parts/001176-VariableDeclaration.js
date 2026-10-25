var hOi,
  pOi,
  syt,
  Mzl,
  Dzl,
  Pzl,
  Lzl,
  Nzl,
  mOi,
  gOi,
  Ozl,
  fOi,
  Fzl,
  FIn,
  BIn,
  WDs = W({
    "DefaultDiff.js"() {
      "use strict";

      I(), Ac(), lX(), Tf(), Uxs(), Cbt(), j4e(), OBf(), Uql(), Lql(), wDs(), sOi(), rzl(), i5f(), czl(), uzl(), gzl(), _zl(), yh(), ip(), hOi = 12, pOi = 11, syt = 20, Mzl = 33, Dzl = 500, Pzl = 4, Lzl = {
        icon: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, Nzl = iyt(function (t) {
        const n = EX(22),
          {
            tokens: i,
            type: r,
            originalLineNumber: s,
            modifiedLineNumber: o,
            inlineChanges: a,
            contentLength: c,
            showLineNumbers: l,
            showPlusMinus: u,
            coloredLineNumbers: h,
            showAccentStrip: p,
            interaction: g,
            rowIndex: f,
            wrapInfo: v
          } = t,
          [b, y] = ryt(!1),
          w = a && a.length > 0 && !(a.length === 1 && a[0].startColumn === 1 && a[0].endColumn >= c + 1);
        let E;
        if (n[0] !== h || n[1] !== b || n[2] !== a || n[3] !== g || n[4] !== o || n[5] !== s || n[6] !== f || n[7] !== w || n[8] !== p || n[9] !== l || n[10] !== u || n[11] !== i || n[12] !== r || n[13] !== v) {
          const x = wzl(r),
            A = w && x ? kzl(i, a) : i.map(V5f),
            M = l !== !1,
            D = l === "partial",
            L = o ?? s,
            O = h ? r : void 0,
            F = g,
            H = !!F && F.interactionGutter.rail != null && F.interactionGutter.rail !== "single";
          let B;
          n[15] !== b || n[16] !== F || n[17] !== M ? (B = F && (b || F.interactionGutter.showPlus) ? Lb(Ezl, {
            plusDragActive: F.interactionGutter.plusDragActive,
            onMouseDown: F.interactionGutter.onPlusMouseDown,
            placement: M ? "gutter" : "lineContentInteraction"
          }) : null, n[15] = b, n[16] = F, n[17] = M, n[18] = B) : B = n[18];
          const G = B,
            j = !!F?.rangeSelected,
            q = Pn(zql({
              type: r,
              rangeSelected: j
            })),
            z = Pn(tOi({
              type: r,
              rangeSelected: j
            })),
            Y = Pn(nOi({
              type: r,
              rangeSelected: j,
              withIndicatorStrip: p
            })),
            Z = Pn(iOi({
              dataType: O
            })),
            X = Pn(Kql({
              type: r
            })),
            K = Pn(jql()),
            Q = Pn(Gql()),
            te = Pn(OIn()),
            ee = Pn(OIn(), eOi()),
            ne = Pn(qql()),
            oe = Pn(Wql()),
            ce = w && x ? Czl(r) : null;
          let le;
          n[19] !== F || n[20] !== f ? (le = F ? {
            "data-ui-default-diff-interactive-row": !0,
            ...(f !== void 0 && f >= 0 ? {
              [RDs]: String(f)
            } : {}),
            onMouseEnter: () => {
              y(!0), F.onLineMouseEnter();
            },
            onMouseLeave: ue => {
              y(!1), F.onLineMouseLeave(ue);
            }
          } : {}, n[19] = F, n[20] = f, n[21] = le) : le = n[21], E = tB("div", {
            className: ri("ui-default-diff__line", j && "ui-default-diff__line--range-selected", q.className),
            "data-type": r,
            style: q.style,
            ...le,
            children: [p && Lb("div", {
              className: ri("ui-default-diff__indicator-strip", z.className),
              style: z.style
            }), M && tB("div", {
              className: ri("ui-default-diff__gutter", Y.className),
              "data-type": r,
              style: Y.style,
              children: [D ? Lb("span", {
                className: ri("ui-default-diff__line-number", Z.className),
                "data-type": O,
                style: Z.style,
                children: L ?? ""
              }) : tB(LDs, {
                children: [Lb("span", {
                  className: ri("ui-default-diff__line-number", Z.className),
                  "data-type": O,
                  style: Z.style,
                  children: s ?? ""
                }), Lb("span", {
                  className: ri("ui-default-diff__line-number", Z.className),
                  "data-type": O,
                  style: Z.style,
                  children: o ?? ""
                })]
              }), u && tB("span", {
                className: ri("ui-default-diff__line-indicator", X.className),
                style: X.style,
                children: [r === "added" && "+", r === "removed" && "-", r === "unchanged" && "\xA0"]
              }), G]
            }), F ? Lb("div", {
              className: ri("ui-default-diff__line-code-column", K.className),
              style: K.style,
              children: tB("div", {
                className: ri("ui-default-diff__line-code-area", Q.className),
                style: Q.style,
                children: [tB("div", {
                  className: ri("ui-default-diff__line-content", "ui-default-diff__line-content--interaction", ee.className),
                  style: ee.style,
                  children: [M ? null : G, BDs(A, x, ce, v), F.selectionEndMarker ? Lb("span", {
                    "aria-hidden": !0,
                    className: ri("ui-default-diff__selection-end-sentinel", oe.className),
                    "data-ui-default-diff-selection-end": !0,
                    style: oe.style
                  }) : null]
                }), H ? Lb("div", {
                  "aria-hidden": !0,
                  className: ri("ui-default-diff__selection-rail", ne.className),
                  style: ne.style
                }) : null]
              })
            }) : Lb("div", {
              className: ri("ui-default-diff__line-content", te.className),
              style: te.style,
              children: BDs(A, x, ce, v)
            })]
          }), n[0] = h, n[1] = b, n[2] = a, n[3] = g, n[4] = o, n[5] = s, n[6] = f, n[7] = w, n[8] = p, n[9] = l, n[10] = u, n[11] = i, n[12] = r, n[13] = v, n[14] = E;
        } else E = n[14];
        return E;
      }), mOi = iyt(function (t) {
        const n = EX(54),
          {
            lineCount: i,
            unloaded: r,
            onExpandUp: s,
            onExpandDown: o,
            onExpandAll: a
          } = t,
          c = r === void 0 ? !1 : r,
          l = n5f(),
          u = azl(),
          h = c && u === "unavailable",
          p = !!s && !h,
          g = !!o && !h,
          f = !c && p && g && i <= syt,
          v = p || g,
          b = f ? 1 : (p ? 1 : 0) + (g ? 1 : 0),
          y = b === 0;
        let w;
        n[0] !== a || n[1] !== o || n[2] !== s ? (w = () => {
          if (a) {
            a();
            return;
          }
          s?.(), o?.();
        }, n[0] = a, n[1] = o, n[2] = s, n[3] = w) : w = n[3];
        const E = w;
        let x;
        n[4] !== i || n[5] !== c || n[6] !== u ? (x = c ? B5f(u) : `${i} unmodified ${i === 1 ? "line" : "lines"}`, n[4] = i, n[5] = c, n[6] = u, n[7] = x) : x = n[7];
        const A = x,
          M = c && u === "failed" ? "Retry loading unmodified lines" : `Expand ${A}`;
        let D, L, O, F, H, B, G, j;
        if (n[8] !== b || n[9] !== E || n[10] !== v || n[11] !== i || n[12] !== y || n[13] !== o || n[14] !== s || n[15] !== l || n[16] !== g || n[17] !== f || n[18] !== p || n[19] !== c) {
          const Y = Pn(jBf({
              noButtons: y,
              presentation: l
            })),
            Z = Pn(VBf()),
            X = Pn(qBf(l));
          let K;
          n[28] === Symbol.for("react.memo_cache_sentinel") ? (K = Pn(zBf()), n[28] = K) : K = n[28];
          const Q = K;
          let te, ee;
          n[29] !== v || n[30] !== y || n[31] !== l ? (te = Pn(KBf({
            noButtons: y,
            presentation: l,
            clickable: v
          })), ee = ri("ui-default-diff__separator-text", te.className), n[29] = v, n[30] = y, n[31] = l, n[32] = te, n[33] = ee) : (te = n[32], ee = n[33]), D = ee, L = te.style;
          const ne = Pn(YBf());
          O = ri("ui-default-diff__separator", Y.className), F = l === "unified-diff" ? "" : void 0, H = b === 0 ? "none" : b === 1 ? "single" : "dual", B = Y.style;
          let oe;
          n[34] !== i || n[35] !== c ? (oe = c ? `
[unmodified lines not loaded]

` : Izl(i), n[34] = i, n[35] = c, n[36] = oe) : oe = n[36], n[37] !== oe ? (G = Lb("span", {
            "aria-hidden": !0,
            className: ri("ui-default-diff__separator-copy-text", ne.className),
            style: ne.style,
            children: oe
          }), n[37] = oe, n[38] = G) : G = n[38], j = v && Lb("div", {
            className: ri("ui-default-diff__separator-buttons", Z.className),
            style: Z.style,
            children: f ? tB("button", {
              "aria-label": "Expand all",
              className: ri("ui-default-diff__expand-btn", X.className),
              onClick: E,
              style: X.style,
              type: "button",
              children: [Lb(ki, {
                "aria-hidden": !0,
                name: "chevron-down",
                size: "sm"
              }), Lb(ki, {
                "aria-hidden": !0,
                name: "chevron-up",
                size: "sm",
                className: Q.className,
                style: Q.style
              })]
            }) : tB(LDs, {
              children: [p && Lb("button", {
                "aria-label": "Expand up",
                className: ri("ui-default-diff__expand-btn", X.className),
                onClick: s,
                style: X.style,
                type: "button",
                children: Lb(ki, {
                  "aria-hidden": !0,
                  name: "chevron-down",
                  size: "sm"
                })
              }), g && Lb("button", {
                "aria-label": "Expand down",
                className: ri("ui-default-diff__expand-btn", X.className),
                onClick: o,
                style: X.style,
                type: "button",
                children: Lb(ki, {
                  "aria-hidden": !0,
                  name: "chevron-up",
                  size: "sm"
                })
              })]
            })
          }), n[8] = b, n[9] = E, n[10] = v, n[11] = i, n[12] = y, n[13] = o, n[14] = s, n[15] = l, n[16] = g, n[17] = f, n[18] = p, n[19] = c, n[20] = D, n[21] = L, n[22] = O, n[23] = F, n[24] = H, n[25] = B, n[26] = G, n[27] = j;
        } else D = n[20], L = n[21], O = n[22], F = n[23], H = n[24], B = n[25], G = n[26], j = n[27];
        let q;
        n[39] !== M || n[40] !== E || n[41] !== v || n[42] !== D || n[43] !== L || n[44] !== A ? (q = v ? Lb("button", {
          "aria-label": M,
          className: D,
          onClick: E,
          style: L,
          type: "button",
          children: A
        }) : Lb("span", {
          className: D,
          style: L,
          children: A
        }), n[39] = M, n[40] = E, n[41] = v, n[42] = D, n[43] = L, n[44] = A, n[45] = q) : q = n[45];
        let z;
        return n[46] !== q || n[47] !== O || n[48] !== F || n[49] !== H || n[50] !== B || n[51] !== G || n[52] !== j ? (z = tB("div", {
          className: O,
          "data-default-diff-separator": F,
          "data-buttons": H,
          style: B,
          children: [G, j, q]
        }), n[46] = q, n[47] = O, n[48] = F, n[49] = H, n[50] = B, n[51] = G, n[52] = j, n[53] = z) : z = n[53], z;
      }), gOi = iyt(function (t) {
        const n = EX(65),
          {
            line: i,
            tokens: r,
            side: s,
            showLineNumbers: o,
            coloredLineNumbers: a,
            showAccentStrip: c,
            rangeSelected: l,
            interactionGutter: u,
            hovered: h,
            selectionEndMarker: p,
            wrapInfo: g,
            pairWrapRowCount: f
          } = t,
          v = u,
          b = !!v && v.rail != null && v.rail !== "single";
        let y;
        n[0] !== h || n[1] !== v || n[2] !== o ? (y = v && (h || v.showPlus) ? Lb(Ezl, {
          plusDragActive: v.plusDragActive,
          onMouseDown: v.onPlusMouseDown,
          placement: o !== !1 ? "gutter" : "lineContentInteraction"
        }) : null, n[0] = h, n[1] = v, n[2] = o, n[3] = y) : y = n[3];
        const w = y;
        let E, x, A, M, D, L, O, F, H, B, G;
        if (n[4] !== w || n[5] !== a || n[6] !== v || n[7] !== i || n[8] !== f || n[9] !== l || n[10] !== p || n[11] !== c || n[12] !== o || n[13] !== b || n[14] !== s || n[15] !== r || n[16] !== g) {
          A = Symbol.for("react.early_return_sentinel");
          e: {
            const z = Pn(Vql()),
              Y = Pn(qql()),
              Z = Pn(Wql());
            if (!i) {
              const Ke = Pn(CDs({
                  type: "empty",
                  rangeSelected: !!l
                })),
                qe = Pn(nOi({
                  type: void 0,
                  rangeSelected: !!l,
                  withIndicatorStrip: c
                })),
                je = Pn(tOi({
                  type: "unchanged",
                  rangeSelected: !!l
                })),
                it = Pn(iOi({
                  dataType: void 0
                })),
                Ge = Pn(OIn(), v && eOi()),
                Xe = ri("ui-default-diff__split-cell", l && "ui-default-diff__split-cell--range-selected", Ke.className),
                Be = Ke.style;
              let dt;
              n[28] !== f ? (dt = xzl(f), n[28] = f, n[29] = dt) : dt = n[29];
              let et;
              n[30] !== Ke || n[31] !== dt ? (et = {
                ...Be,
                ...dt
              }, n[30] = Ke, n[31] = dt, n[32] = et) : et = n[32];
              let Qe;
              n[33] !== p ? (Qe = p ? {
                "data-ui-default-diff-selection-end": !0
              } : {}, n[33] = p, n[34] = Qe) : Qe = n[34];
              const lt = ri("ui-default-diff__split-cell-code-area", z.className),
                xe = z.style,
                rt = ri("ui-default-diff__line-content", v && "ui-default-diff__line-content--interaction", Ge.className),
                Ue = o === !1 ? w : null;
              let mt;
              n[35] !== Ge || n[36] !== rt || n[37] !== Ue ? (mt = Lb("div", {
                className: rt,
                style: Ge.style,
                children: Ue
              }), n[35] = Ge, n[36] = rt, n[37] = Ue, n[38] = mt) : mt = n[38], A = tB("div", {
                className: Xe,
                "data-type": "empty",
                style: et,
                ...Qe,
                children: [c && Lb("div", {
                  className: ri("ui-default-diff__indicator-strip", je.className),
                  style: je.style
                }), o !== !1 && tB("div", {
                  className: ri("ui-default-diff__gutter", qe.className),
                  style: qe.style,
                  children: [Lb("span", {
                    className: ri("ui-default-diff__line-number", it.className),
                    style: it.style
                  }), w]
                }), tB("div", {
                  className: lt,
                  style: xe,
                  children: [mt, b ? Lb("div", {
                    "aria-hidden": !0,
                    className: ri("ui-default-diff__selection-rail", Y.className),
                    style: Y.style
                  }) : null]
                })]
              });
              break e;
            }
            const X = i.type === "unchanged" ? "unchanged" : i.type,
              K = s === "left" ? i.originalLineNumber : i.modifiedLineNumber,
              Q = i.inlineChanges && i.inlineChanges.length > 0 && !(i.inlineChanges.length === 1 && i.inlineChanges[0].startColumn === 1 && i.inlineChanges[0].endColumn >= i.content.length + 1),
              te = wzl(X),
              ee = Q && te ? kzl(r, i.inlineChanges) : r.map(q5f),
              ne = a ? X : void 0,
              oe = Pn(CDs({
                type: X,
                rangeSelected: !!l
              })),
              ce = Pn(tOi({
                type: X,
                rangeSelected: !!l
              })),
              le = Pn(nOi({
                type: X,
                rangeSelected: !!l,
                withIndicatorStrip: c
              })),
              ue = Pn(iOi({
                dataType: ne
              })),
              de = Pn(OIn(), v && eOi()),
              pe = Q && te ? Czl(X) : null;
            F = ri("ui-default-diff__split-cell", l && "ui-default-diff__split-cell--range-selected", oe.className), H = X;
            const fe = oe.style;
            let me;
            n[39] !== f ? (me = xzl(f), n[39] = f, n[40] = me) : me = n[40], n[41] !== oe || n[42] !== me ? (B = {
              ...fe,
              ...me
            }, n[41] = oe, n[42] = me, n[43] = B) : B = n[43], n[44] !== p ? (G = p ? {
              "data-ui-default-diff-selection-end": !0
            } : {}, n[44] = p, n[45] = G) : G = n[45], E = c && Lb("div", {
              className: ri("ui-default-diff__indicator-strip", ce.className),
              style: ce.style
            }), x = o !== !1 && tB("div", {
              className: ri("ui-default-diff__gutter", le.className),
              "data-type": X,
              style: le.style,
              children: [Lb("span", {
                className: ri("ui-default-diff__line-number", ue.className),
                "data-type": ne,
                style: ue.style,
                children: K ?? ""
              }), w]
            }), M = ri("ui-default-diff__split-cell-code-area", z.className), D = z.style;
            const Ce = ri("ui-default-diff__line-content", v && "ui-default-diff__line-content--interaction", de.className),
              ye = de.style,
              ke = o === !1 ? w : null,
              Re = BDs(ee, te, pe, g),
              Ne = p ? Lb("span", {
                "aria-hidden": !0,
                className: ri("ui-default-diff__selection-end-sentinel", Z.className),
                "data-ui-default-diff-selection-end": !0,
                style: Z.style
              }) : null;
            n[46] !== de || n[47] !== Ce || n[48] !== ke || n[49] !== Re || n[50] !== Ne ? (L = tB("div", {
              className: Ce,
              style: ye,
              children: [ke, Re, Ne]
            }), n[46] = de, n[47] = Ce, n[48] = ke, n[49] = Re, n[50] = Ne, n[51] = L) : L = n[51], O = b ? Lb("div", {
              "aria-hidden": !0,
              className: ri("ui-default-diff__selection-rail", Y.className),
              style: Y.style
            }) : null;
          }
          n[4] = w, n[5] = a, n[6] = v, n[7] = i, n[8] = f, n[9] = l, n[10] = p, n[11] = c, n[12] = o, n[13] = b, n[14] = s, n[15] = r, n[16] = g, n[17] = E, n[18] = x, n[19] = A, n[20] = M, n[21] = D, n[22] = L, n[23] = O, n[24] = F, n[25] = H, n[26] = B, n[27] = G;
        } else E = n[17], x = n[18], A = n[19], M = n[20], D = n[21], L = n[22], O = n[23], F = n[24], H = n[25], B = n[26], G = n[27];
        if (A !== Symbol.for("react.early_return_sentinel")) return A;
        let j;
        n[52] !== M || n[53] !== D || n[54] !== L || n[55] !== O ? (j = tB("div", {
          className: M,
          style: D,
          children: [L, O]
        }), n[52] = M, n[53] = D, n[54] = L, n[55] = O, n[56] = j) : j = n[56];
        let q;
        return n[57] !== E || n[58] !== x || n[59] !== j || n[60] !== F || n[61] !== H || n[62] !== B || n[63] !== G ? (q = tB("div", {
          className: F,
          "data-type": H,
          style: B,
          ...G,
          children: [E, x, j]
        }), n[57] = E, n[58] = x, n[59] = j, n[60] = F, n[61] = H, n[62] = B, n[63] = G, n[64] = q) : q = n[64], q;
      }), Ozl = iyt(function (t) {
        const n = EX(29),
          {
            pair: i,
            leftTokens: r,
            rightTokens: s,
            showLineNumbers: o,
            coloredLineNumbers: a,
            showAccentStrip: c,
            wrapLayout: l
          } = t;
        let u;
        n[0] !== i.left?.content || n[1] !== i.right?.content || n[2] !== l ? (u = l ? l.rowCountForPair(i.left?.content, i.right?.content) : void 0, n[0] = i.left?.content, n[1] = i.right?.content, n[2] = l, n[3] = u) : u = n[3];
        const h = u;
        let p;
        n[4] !== i.left || n[5] !== l ? (p = i.left ? l?.infoFor(i.left.content) : null, n[4] = i.left, n[5] = l, n[6] = p) : p = n[6];
        let g;
        n[7] !== a || n[8] !== r || n[9] !== i.left || n[10] !== h || n[11] !== c || n[12] !== o || n[13] !== p ? (g = Lb(gOi, {
          line: i.left,
          tokens: r,
          side: "left",
          showLineNumbers: o,
          coloredLineNumbers: a,
          showAccentStrip: c,
          wrapInfo: p,
          pairWrapRowCount: h
        }), n[7] = a, n[8] = r, n[9] = i.left, n[10] = h, n[11] = c, n[12] = o, n[13] = p, n[14] = g) : g = n[14];
        let f;
        n[15] !== i.right || n[16] !== l ? (f = i.right ? l?.infoFor(i.right.content) : null, n[15] = i.right, n[16] = l, n[17] = f) : f = n[17];
        let v;
        n[18] !== a || n[19] !== i.right || n[20] !== h || n[21] !== s || n[22] !== c || n[23] !== o || n[24] !== f ? (v = Lb(gOi, {
          line: i.right,
          tokens: s,
          side: "right",
          showLineNumbers: o,
          coloredLineNumbers: a,
          showAccentStrip: c,
          wrapInfo: f,
          pairWrapRowCount: h
        }), n[18] = a, n[19] = i.right, n[20] = h, n[21] = s, n[22] = c, n[23] = o, n[24] = f, n[25] = v) : v = n[25];
        let b;
        return n[26] !== g || n[27] !== v ? (b = tB("div", {
          className: "ui-default-diff__split-row",
          children: [g, v]
        }), n[26] = g, n[27] = v, n[28] = b) : b = n[28], b;
      }), fOi = [{
        content: "",
        col: 0
      }], Fzl = iyt(function (t) {
        const n = EX(35),
          {
            entry: i,
            visibleLineTokens: r,
            precomputedLineTokens: s,
            asyncLineTokens: o,
            showLineNumbers: a,
            coloredLineNumbers: c,
            showAccentStrip: l,
            onExpandUp: u,
            onExpandDown: h,
            onExpandAll: p,
            wrapLayout: g
          } = t,
          f = i.item;
        if ($E(f)) {
          let A;
          n[0] !== i.key || n[1] !== p ? (A = p ? () => p(i.key) : void 0, n[0] = i.key, n[1] = p, n[2] = A) : A = n[2];
          const M = f.unloadedEdge !== void 0;
          let D;
          n[3] !== i.key || n[4] !== f.unloadedEdge || n[5] !== h ? (D = h && f.unloadedEdge !== "after" ? () => h(i.key) : void 0, n[3] = i.key, n[4] = f.unloadedEdge, n[5] = h, n[6] = D) : D = n[6];
          let L;
          n[7] !== i.key || n[8] !== f.unloadedEdge || n[9] !== u ? (L = u && f.unloadedEdge !== "before" ? () => u(i.key) : void 0, n[7] = i.key, n[8] = f.unloadedEdge, n[9] = u, n[10] = L) : L = n[10];
          let O;
          return n[11] !== f.lineCount || n[12] !== A || n[13] !== M || n[14] !== D || n[15] !== L ? (O = Lb(mOi, {
            lineCount: f.lineCount,
            onExpandAll: A,
            unloaded: M,
            onExpandDown: D,
            onExpandUp: L
          }), n[11] = f.lineCount, n[12] = A, n[13] = M, n[14] = D, n[15] = L, n[16] = O) : O = n[16], O;
        }
        const v = f;
        let b;
        n[17] !== o || n[18] !== v.left || n[19] !== s || n[20] !== r ? (b = v.left ? UDs(v.left, "left", r, o, s) : fOi, n[17] = o, n[18] = v.left, n[19] = s, n[20] = r, n[21] = b) : b = n[21];
        const y = b;
        let w;
        n[22] !== o || n[23] !== v.right || n[24] !== s || n[25] !== r ? (w = v.right ? UDs(v.right, "right", r, o, s) : fOi, n[22] = o, n[23] = v.right, n[24] = s, n[25] = r, n[26] = w) : w = n[26];
        const E = w;
        let x;
        return n[27] !== c || n[28] !== y || n[29] !== v || n[30] !== E || n[31] !== l || n[32] !== a || n[33] !== g ? (x = Lb(Ozl, {
          pair: v,
          leftTokens: y,
          rightTokens: E,
          showLineNumbers: a,
          coloredLineNumbers: c,
          showAccentStrip: l,
          wrapLayout: g
        }), n[27] = c, n[28] = y, n[29] = v, n[30] = E, n[31] = l, n[32] = a, n[33] = g, n[34] = x) : x = n[34], x;
      }), FIn = iyt(function (t) {
        const n = EX(61),
          {
            entry: i,
            side: r,
            visibleLineTokens: s,
            precomputedLineTokens: o,
            asyncLineTokens: a,
            showLineNumbers: c,
            coloredLineNumbers: l,
            showAccentStrip: u,
            onExpandUp: h,
            onExpandDown: p,
            onExpandAll: g,
            splitPaneInteraction: f,
            wrapLayout: v
          } = t,
          [b, y] = ryt(!1),
          w = i.item;
        if ($E(w)) {
          let ee;
          n[0] !== i.key || n[1] !== g ? (ee = g ? () => g(i.key) : void 0, n[0] = i.key, n[1] = g, n[2] = ee) : ee = n[2];
          const ne = w.unloadedEdge !== void 0;
          let oe;
          n[3] !== i.key || n[4] !== w.unloadedEdge || n[5] !== p ? (oe = p && w.unloadedEdge !== "after" ? () => p(i.key) : void 0, n[3] = i.key, n[4] = w.unloadedEdge, n[5] = p, n[6] = oe) : oe = n[6];
          let ce;
          n[7] !== i.key || n[8] !== w.unloadedEdge || n[9] !== h ? (ce = h && w.unloadedEdge !== "before" ? () => h(i.key) : void 0, n[7] = i.key, n[8] = w.unloadedEdge, n[9] = h, n[10] = ce) : ce = n[10];
          let le;
          return n[11] !== w.lineCount || n[12] !== ee || n[13] !== ne || n[14] !== oe || n[15] !== ce ? (le = Lb(mOi, {
            lineCount: w.lineCount,
            onExpandAll: ee,
            unloaded: ne,
            onExpandDown: oe,
            onExpandUp: ce
          }), n[11] = w.lineCount, n[12] = ee, n[13] = ne, n[14] = oe, n[15] = ce, n[16] = le) : le = n[16], le;
        }
        const E = w,
          x = r === "left" ? E.left : E.right;
        let A;
        n[17] !== a || n[18] !== x || n[19] !== o || n[20] !== r || n[21] !== s ? (A = x ? UDs(x, r, s, a, o) : fOi, n[17] = a, n[18] = x, n[19] = o, n[20] = r, n[21] = s, n[22] = A) : A = n[22];
        const M = A;
        let D;
        n[23] !== i || n[24] !== r || n[25] !== f ? (D = f?.(i, r), n[23] = i, n[24] = r, n[25] = f, n[26] = D) : D = n[26];
        const L = D,
          O = i.rowIndex,
          F = L?.rangeSelected,
          H = L?.interactionGutter,
          B = L?.selectionEndMarker;
        let G;
        n[27] !== x || n[28] !== v ? (G = x ? v?.infoFor(x.content) : null, n[27] = x, n[28] = v, n[29] = G) : G = n[29];
        let j;
        n[30] !== E.left?.content || n[31] !== E.right?.content || n[32] !== v ? (j = v ? v.rowCountForPair(E.left?.content, E.right?.content) : void 0, n[30] = E.left?.content, n[31] = E.right?.content, n[32] = v, n[33] = j) : j = n[33];
        let q;
        n[34] !== l || n[35] !== b || n[36] !== x || n[37] !== u || n[38] !== c || n[39] !== r || n[40] !== F || n[41] !== H || n[42] !== B || n[43] !== G || n[44] !== j || n[45] !== M ? (q = Lb(gOi, {
          line: x,
          tokens: M,
          side: r,
          showLineNumbers: c,
          coloredLineNumbers: l,
          showAccentStrip: u,
          rangeSelected: F,
          interactionGutter: H,
          hovered: b,
          selectionEndMarker: B,
          wrapInfo: G,
          pairWrapRowCount: j
        }), n[34] = l, n[35] = b, n[36] = x, n[37] = u, n[38] = c, n[39] = r, n[40] = F, n[41] = H, n[42] = B, n[43] = G, n[44] = j, n[45] = M, n[46] = q) : q = n[46];
        const z = q;
        if (!L) return z;
        let Y, Z;
        n[47] === Symbol.for("react.memo_cache_sentinel") ? (Y = Pn(BBf()), Z = ri("ui-default-diff__interactive-row", Y.className), n[47] = Y, n[48] = Z) : (Y = n[47], Z = n[48]);
        let X;
        n[49] !== O ? (X = O !== void 0 && O >= 0 ? {
          [RDs]: String(O)
        } : {}, n[49] = O, n[50] = X) : X = n[50];
        let K, Q;
        n[51] !== L ? (K = () => {
          y(!0), L.onLineMouseEnter();
        }, Q = ee => {
          y(!1), L.onLineMouseLeave(ee);
        }, n[51] = L, n[52] = K, n[53] = Q) : (K = n[52], Q = n[53]);
        let te;
        return n[54] !== z || n[55] !== Y.style || n[56] !== X || n[57] !== K || n[58] !== Q || n[59] !== Z ? (te = Lb("fieldset", {
          className: Z,
          "data-ui-default-diff-interactive-row": !0,
          ...X,
          onMouseEnter: K,
          onMouseLeave: Q,
          style: Y.style,
          children: z
        }), n[54] = z, n[55] = Y.style, n[56] = X, n[57] = K, n[58] = Q, n[59] = Z, n[60] = te) : te = n[60], te;
      }), BIn = iyt(function (t) {
        const n = EX(48),
          {
            entry: i,
            visibleLineTokens: r,
            precomputedLineTokens: s,
            asyncLineTokens: o,
            showLineNumbers: a,
            showPlusMinus: c,
            coloredLineNumbers: l,
            showAccentStrip: u,
            onExpandUp: h,
            onExpandDown: p,
            onExpandAll: g,
            lineInteraction: f,
            wrapLayout: v
          } = t,
          b = i.item;
        if ($E(b)) {
          let O;
          n[0] !== i.key || n[1] !== g ? (O = g ? () => g(i.key) : void 0, n[0] = i.key, n[1] = g, n[2] = O) : O = n[2];
          const F = b.unloadedEdge !== void 0;
          let H;
          n[3] !== i.key || n[4] !== b.unloadedEdge || n[5] !== p ? (H = p && b.unloadedEdge !== "after" ? () => p(i.key) : void 0, n[3] = i.key, n[4] = b.unloadedEdge, n[5] = p, n[6] = H) : H = n[6];
          let B;
          n[7] !== i.key || n[8] !== b.unloadedEdge || n[9] !== h ? (B = h && b.unloadedEdge !== "before" ? () => h(i.key) : void 0, n[7] = i.key, n[8] = b.unloadedEdge, n[9] = h, n[10] = B) : B = n[10];
          let G;
          return n[11] !== b.lineCount || n[12] !== O || n[13] !== F || n[14] !== H || n[15] !== B ? (G = Lb(mOi, {
            lineCount: b.lineCount,
            onExpandAll: O,
            unloaded: F,
            onExpandDown: H,
            onExpandUp: B
          }), n[11] = b.lineCount, n[12] = O, n[13] = F, n[14] = H, n[15] = B, n[16] = G) : G = n[16], G;
        }
        const y = b,
          w = y.originalTokenLineNumber ?? y.originalLineNumber,
          E = y.modifiedTokenLineNumber ?? y.modifiedLineNumber,
          x = y.type === "removed" ? `orig:${w}` : `mod:${E}`;
        let A;
        if (r?.has(x)) {
          let O;
          n[17] !== x || n[18] !== r ? (O = r.get(x), n[17] = x, n[18] = r, n[19] = O) : O = n[19], A = O;
        } else if (s?.has(x)) {
          let O;
          n[20] !== s || n[21] !== x ? (O = s.get(x), n[20] = s, n[21] = x, n[22] = O) : O = n[22], A = O;
        } else if (o?.has(x)) {
          let O;
          n[23] !== o || n[24] !== x ? (O = o.get(x), n[23] = o, n[24] = x, n[25] = O) : O = n[25], A = O;
        } else {
          let O;
          n[26] !== y.content ? (O = [{
            content: y.content,
            col: 0
          }], n[26] = y.content, n[27] = O) : O = n[27], A = O;
        }
        let M;
        n[28] !== i || n[29] !== f ? (M = f?.(i), n[28] = i, n[29] = f, n[30] = M) : M = n[30];
        let D;
        n[31] !== y.content || n[32] !== v ? (D = v?.infoFor(y.content), n[31] = y.content, n[32] = v, n[33] = D) : D = n[33];
        let L;
        return n[34] !== l || n[35] !== i.rowIndex || n[36] !== y.content.length || n[37] !== y.inlineChanges || n[38] !== y.modifiedLineNumber || n[39] !== y.originalLineNumber || n[40] !== y.type || n[41] !== A || n[42] !== u || n[43] !== a || n[44] !== c || n[45] !== M || n[46] !== D ? (L = Lb(Nzl, {
          tokens: A,
          type: y.type,
          originalLineNumber: y.originalLineNumber,
          modifiedLineNumber: y.modifiedLineNumber,
          inlineChanges: y.inlineChanges,
          contentLength: y.content.length,
          showLineNumbers: a,
          showPlusMinus: c,
          coloredLineNumbers: l,
          showAccentStrip: u,
          interaction: M,
          rowIndex: i.rowIndex,
          wrapInfo: D
        }), n[34] = l, n[35] = i.rowIndex, n[36] = y.content.length, n[37] = y.inlineChanges, n[38] = y.modifiedLineNumber, n[39] = y.originalLineNumber, n[40] = y.type, n[41] = A, n[42] = u, n[43] = a, n[44] = c, n[45] = M, n[46] = D, n[47] = L) : L = n[47], L;
      });
    }
  });
import { jsx as ov, Fragment as Bzl, jsxs as vOi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gF } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as Uzl, lazy as $zl, useContext as fde, Suspense as GDs, useState as _Oi, useEffect as UIn, useRef as $In, createElement as Hzl, Children as z5f, isValidElement as K5f, useLayoutEffect as jDs, use as Y5f, memo as X5f, useMemo as z4e, useDeferredValue as Z5f, useCallback as Q5f } from "./react-runtime/react/esm-index-production.js";
function J5f(e, t) {
  return dde(e, t === "href" ? "href" : "resource") ?? "#";
}
function Wzl(e) {
  return Uzl(Kzl, e ? Yzl : qDs, qDs);
}
function e9f(...e) {
  const t = new Map();
  for (const n of e) for (const i of n) t.has(i.id) || t.set(i.id, i);
  return Array.from(t.values());
}
function Gzl(e, t) {
  const n = e?.position;
  if (!n) return !1;
  const i = t.replace(/\n+$/, "").split(`
`).length;
  return n.end.line - n.start.line > i;
}
function IX(e) {
  return fde(Use).generatedChildStyles?.[e];
}
function jzl(e) {
  return e === void 0 ? "" : typeof e.value == "string" ? e.value : (e.children ?? []).map(jzl).join("");
}
function t9f(e) {
  const t = gF(9),
    {
      display: n,
      tex: i
    } = e,
    r = n && zDs.display;
  let s;
  t[0] !== n || t[1] !== r ? (s = qr({
    rootClass: "ui-markdown__math-placeholder",
    stylexStyles: [zDs.base, r],
    className: n ? "ui-markdown__math-placeholder--display" : void 0
  }), t[0] = n, t[1] = r, t[2] = s) : s = t[2];
  const o = s,
    a = o.className,
    c = o.style;
  let l;
  t[3] !== i ? (l = i.trim(), t[3] = i, t[4] = l) : l = t[4];
  let u;
  return t[5] !== o.className || t[6] !== o.style || t[7] !== l ? (u = ov("span", {
    className: a,
    style: c,
    dir: "ltr",
    children: l
  }), t[5] = o.className, t[6] = o.style, t[7] = l, t[8] = u) : u = t[8], u;
}