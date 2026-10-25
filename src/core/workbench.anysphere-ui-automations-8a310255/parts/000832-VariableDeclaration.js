var gWt,
  bWt,
  wq,
  GIr,
  WIr,
  HIr,
  VIr,
  ZIr,
  SLe,
  ELe,
  KIr,
  ALe,
  XIr,
  yWt,
  TLe,
  USi = Te({
    "DefaultDiff.tsx"() {
      "use strict";

      zo(), Ume(), Li(), td(), eCr(), VB(), pLe(), MSi(), D$r(), P$r(), Aa(), F$r(), VGt(), PSi(), jSi(), LSi(), DSi(), OSi(), qSi(), F$r(), gWt = 12, bWt = 11, wq = 20, GIr = 33, i(RIr, "collapsedSeparatorHeightPx"), WIr = 500, i(nWt, "useSplitViewFitsContainer"), i(rWt, "sliceLines"), HIr = 4, i(MIr, "maxLineNumberWidthCh"), i(iWt, "buildDefaultDiffRootStyle"), i(yLe, "DefaultDiffFrame"), i(aWt, "SplitDiffPanesFrame"), i(oWt, "splitTokensWithHighlights"), i(wLe, "markHighlightRunBoundaries"), i(sWt, "getInlineHighlightClass"), i(cWt, "getInlineHighlightSxSet"), i(PIr, "selectInlineHighlightSx"), i(lWt, "renderTokenSpan"), i(_Le, "renderLineContentTokens"), VIr = {
        icon: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, i(uWt, "AddLineButton"), ZIr = Mz(i(function (e) {
        const a = Ay(22),
          {
            tokens: s,
            type: l,
            originalLineNumber: u,
            modifiedLineNumber: p,
            inlineChanges: m,
            contentLength: b,
            showLineNumbers: g,
            showPlusMinus: _,
            coloredLineNumbers: k,
            showAccentStrip: x,
            interaction: C,
            rowIndex: E,
            wrapInfo: A
          } = e,
          [$, I] = Pz(!1),
          R = m && m.length > 0 && !(m.length === 1 && m[0].startColumn === 1 && m[0].endColumn >= b + 1);
        let M;
        if (a[0] !== k || a[1] !== $ || a[2] !== m || a[3] !== C || a[4] !== p || a[5] !== u || a[6] !== E || a[7] !== R || a[8] !== x || a[9] !== g || a[10] !== _ || a[11] !== s || a[12] !== l || a[13] !== A) {
          const P = sWt(l),
            j = R && P ? oWt(s, m) : s.map(qIr),
            L = g !== !1,
            z = g === "partial",
            B = p ?? u,
            F = k ? l : void 0,
            q = C,
            H = !!q && q.interactionGutter.rail != null && q.interactionGutter.rail !== "single";
          let Z;
          a[15] !== $ || a[16] !== q || a[17] !== L ? (Z = q && ($ || q.interactionGutter.showPlus) ? vs(uWt, {
            plusDragActive: q.interactionGutter.plusDragActive,
            onMouseDown: q.interactionGutter.onPlusMouseDown,
            placement: L ? "gutter" : "lineContentInteraction"
          }) : null, a[15] = $, a[16] = q, a[17] = L, a[18] = Z) : Z = a[18];
          const V = Z,
            K = !!q?.rangeSelected,
            X = _n(GGt({
              type: l,
              rangeSelected: K
            })),
            J = _n(obe({
              type: l,
              rangeSelected: K
            })),
            te = _n(sbe({
              type: l,
              rangeSelected: K,
              withIndicatorStrip: x
            })),
            ne = _n(cbe({
              dataType: F
            })),
            ie = _n(WGt({
              type: l
            })),
            W = _n(BGt()),
            oe = _n(zGt()),
            le = _n(NQ()),
            Q = _n(NQ(), abe()),
            ce = _n(UGt()),
            de = _n(OGt()),
            pe = R && P ? cWt(l) : null;
          let ye;
          a[19] !== q || a[20] !== E ? (ye = q ? {
            "data-ui-default-diff-interactive-row": !0,
            ...(E !== void 0 && E >= 0 ? {
              [QGt]: String(E)
            } : {}),
            onMouseEnter: i(() => {
              I(!0), q.onLineMouseEnter();
            }, "onMouseEnter"),
            onMouseLeave: i(ue => {
              I(!1), q.onLineMouseLeave(ue);
            }, "onMouseLeave")
          } : {}, a[19] = q, a[20] = E, a[21] = ye) : ye = a[21], M = Af("div", {
            className: Wr("ui-default-diff__line", K && "ui-default-diff__line--range-selected", X.className),
            "data-type": l,
            style: X.style,
            ...ye,
            children: [x && vs("div", {
              className: Wr("ui-default-diff__indicator-strip", J.className),
              style: J.style
            }), L && Af("div", {
              className: Wr("ui-default-diff__gutter", te.className),
              "data-type": l,
              style: te.style,
              children: [z ? vs("span", {
                className: Wr("ui-default-diff__line-number", ne.className),
                "data-type": F,
                style: ne.style,
                children: B ?? ""
              }) : Af(F8t, {
                children: [vs("span", {
                  className: Wr("ui-default-diff__line-number", ne.className),
                  "data-type": F,
                  style: ne.style,
                  children: u ?? ""
                }), vs("span", {
                  className: Wr("ui-default-diff__line-number", ne.className),
                  "data-type": F,
                  style: ne.style,
                  children: p ?? ""
                })]
              }), _ && Af("span", {
                className: Wr("ui-default-diff__line-indicator", ie.className),
                style: ie.style,
                children: [l === "added" && "+", l === "removed" && "-", l === "unchanged" && "\xA0"]
              }), V]
            }), q ? vs("div", {
              className: Wr("ui-default-diff__line-code-column", W.className),
              style: W.style,
              children: Af("div", {
                className: Wr("ui-default-diff__line-code-area", oe.className),
                style: oe.style,
                children: [Af("div", {
                  className: Wr("ui-default-diff__line-content", "ui-default-diff__line-content--interaction", Q.className),
                  style: Q.style,
                  children: [L ? null : V, _Le(j, P, pe, A), q.selectionEndMarker ? vs("span", {
                    "aria-hidden": !0,
                    className: Wr("ui-default-diff__selection-end-sentinel", de.className),
                    "data-ui-default-diff-selection-end": !0,
                    style: de.style
                  }) : null]
                }), H ? vs("div", {
                  "aria-hidden": !0,
                  className: Wr("ui-default-diff__selection-rail", ce.className),
                  style: ce.style
                }) : null]
              })
            }) : vs("div", {
              className: Wr("ui-default-diff__line-content", le.className),
              style: le.style,
              children: _Le(j, P, pe, A)
            })]
          }), a[0] = k, a[1] = $, a[2] = m, a[3] = C, a[4] = p, a[5] = u, a[6] = E, a[7] = R, a[8] = x, a[9] = g, a[10] = _, a[11] = s, a[12] = l, a[13] = A, a[14] = M;
        } else M = a[14];
        return M;
      }, "DiffLineRow")), i(dWt, "formatCollapsedRegionCopyText"), i(jIr, "unloadedSeparatorLabel"), SLe = Mz(i(function (e) {
        const a = Ay(54),
          {
            lineCount: s,
            unloaded: l,
            onExpandUp: u,
            onExpandDown: p,
            onExpandAll: m
          } = e,
          b = l === void 0 ? !1 : l,
          g = aIr(),
          _ = cIr(),
          k = b && _ === "unavailable",
          x = !!u && !k,
          C = !!p && !k,
          E = !b && x && C && s <= wq,
          A = x || C,
          $ = E ? 1 : (x ? 1 : 0) + (C ? 1 : 0),
          I = $ === 0;
        let R;
        a[0] !== m || a[1] !== p || a[2] !== u ? (R = i(() => {
          if (m) {
            m();
            return;
          }
          u?.(), p?.();
        }, "t2"), a[0] = m, a[1] = p, a[2] = u, a[3] = R) : R = a[3];
        const M = R;
        let P;
        a[4] !== s || a[5] !== b || a[6] !== _ ? (P = b ? jIr(_) : `${s} unmodified ${s === 1 ? "line" : "lines"}`, a[4] = s, a[5] = b, a[6] = _, a[7] = P) : P = a[7];
        const j = P,
          L = b && _ === "failed" ? "Retry loading unmodified lines" : `Expand ${j}`;
        let z, B, F, q, H, Z, V, K;
        if (a[8] !== $ || a[9] !== M || a[10] !== A || a[11] !== s || a[12] !== I || a[13] !== p || a[14] !== u || a[15] !== g || a[16] !== C || a[17] !== E || a[18] !== x || a[19] !== b) {
          const te = _n(W$r({
              noButtons: I,
              presentation: g
            })),
            ne = _n(H$r()),
            ie = _n(V$r(g));
          let W;
          a[28] === Symbol.for("react.memo_cache_sentinel") ? (W = _n(Z$r()), a[28] = W) : W = a[28];
          const oe = W;
          let le, Q;
          a[29] !== A || a[30] !== I || a[31] !== g ? (le = _n(K$r({
            noButtons: I,
            presentation: g,
            clickable: A
          })), Q = Wr("ui-default-diff__separator-text", le.className), a[29] = A, a[30] = I, a[31] = g, a[32] = le, a[33] = Q) : (le = a[32], Q = a[33]), z = Q, B = le.style;
          const ce = _n(X$r());
          F = Wr("ui-default-diff__separator", te.className), q = g === "unified-diff" ? "" : void 0, H = $ === 0 ? "none" : $ === 1 ? "single" : "dual", Z = te.style;
          let de;
          a[34] !== s || a[35] !== b ? (de = b ? `
[unmodified lines not loaded]

` : dWt(s), a[34] = s, a[35] = b, a[36] = de) : de = a[36], a[37] !== de ? (V = vs("span", {
            "aria-hidden": !0,
            className: Wr("ui-default-diff__separator-copy-text", ce.className),
            style: ce.style,
            children: de
          }), a[37] = de, a[38] = V) : V = a[38], K = A && vs("div", {
            className: Wr("ui-default-diff__separator-buttons", ne.className),
            style: ne.style,
            children: E ? Af("button", {
              "aria-label": "Expand all",
              className: Wr("ui-default-diff__expand-btn", ie.className),
              onClick: M,
              style: ie.style,
              type: "button",
              children: [vs(Mn, {
                "aria-hidden": !0,
                name: "chevron-down",
                size: "sm"
              }), vs(Mn, {
                "aria-hidden": !0,
                name: "chevron-up",
                size: "sm",
                className: oe.className,
                style: oe.style
              })]
            }) : Af(F8t, {
              children: [x && vs("button", {
                "aria-label": "Expand up",
                className: Wr("ui-default-diff__expand-btn", ie.className),
                onClick: u,
                style: ie.style,
                type: "button",
                children: vs(Mn, {
                  "aria-hidden": !0,
                  name: "chevron-down",
                  size: "sm"
                })
              }), C && vs("button", {
                "aria-label": "Expand down",
                className: Wr("ui-default-diff__expand-btn", ie.className),
                onClick: p,
                style: ie.style,
                type: "button",
                children: vs(Mn, {
                  "aria-hidden": !0,
                  name: "chevron-up",
                  size: "sm"
                })
              })]
            })
          }), a[8] = $, a[9] = M, a[10] = A, a[11] = s, a[12] = I, a[13] = p, a[14] = u, a[15] = g, a[16] = C, a[17] = E, a[18] = x, a[19] = b, a[20] = z, a[21] = B, a[22] = F, a[23] = q, a[24] = H, a[25] = Z, a[26] = V, a[27] = K;
        } else z = a[20], B = a[21], F = a[22], q = a[23], H = a[24], Z = a[25], V = a[26], K = a[27];
        let X;
        a[39] !== L || a[40] !== M || a[41] !== A || a[42] !== z || a[43] !== B || a[44] !== j ? (X = A ? vs("button", {
          "aria-label": L,
          className: z,
          onClick: M,
          style: B,
          type: "button",
          children: j
        }) : vs("span", {
          className: z,
          style: B,
          children: j
        }), a[39] = L, a[40] = M, a[41] = A, a[42] = z, a[43] = B, a[44] = j, a[45] = X) : X = a[45];
        let J;
        return a[46] !== X || a[47] !== F || a[48] !== q || a[49] !== H || a[50] !== Z || a[51] !== V || a[52] !== K ? (J = Af("div", {
          className: F,
          "data-default-diff-separator": q,
          "data-buttons": H,
          style: Z,
          children: [V, K, X]
        }), a[46] = X, a[47] = F, a[48] = q, a[49] = H, a[50] = Z, a[51] = V, a[52] = K, a[53] = J) : J = a[53], J;
      }, "CollapsedRegionRow")), i(pWt, "splitCellWrapMinHeight"), ELe = Mz(i(function (e) {
        const a = Ay(65),
          {
            line: s,
            tokens: l,
            side: u,
            showLineNumbers: p,
            coloredLineNumbers: m,
            showAccentStrip: b,
            rangeSelected: g,
            interactionGutter: _,
            hovered: k,
            selectionEndMarker: x,
            wrapInfo: C,
            pairWrapRowCount: E
          } = e,
          A = _,
          $ = !!A && A.rail != null && A.rail !== "single";
        let I;
        a[0] !== k || a[1] !== A || a[2] !== p ? (I = A && (k || A.showPlus) ? vs(uWt, {
          plusDragActive: A.plusDragActive,
          onMouseDown: A.onPlusMouseDown,
          placement: p !== !1 ? "gutter" : "lineContentInteraction"
        }) : null, a[0] = k, a[1] = A, a[2] = p, a[3] = I) : I = a[3];
        const R = I;
        let M, P, j, L, z, B, F, q, H, Z, V;
        if (a[4] !== R || a[5] !== m || a[6] !== A || a[7] !== s || a[8] !== E || a[9] !== g || a[10] !== x || a[11] !== b || a[12] !== p || a[13] !== $ || a[14] !== u || a[15] !== l || a[16] !== C) {
          j = Symbol.for("react.early_return_sentinel");
          e: {
            const J = _n(qGt()),
              te = _n(UGt()),
              ne = _n(OGt());
            if (!s) {
              const ut = _n(hLe({
                  type: "empty",
                  rangeSelected: !!g
                })),
                nt = _n(sbe({
                  type: void 0,
                  rangeSelected: !!g,
                  withIndicatorStrip: b
                })),
                Ve = _n(obe({
                  type: "unchanged",
                  rangeSelected: !!g
                })),
                Ie = _n(cbe({
                  dataType: void 0
                })),
                De = _n(NQ(), A && abe()),
                Ze = Wr("ui-default-diff__split-cell", g && "ui-default-diff__split-cell--range-selected", ut.className),
                Ge = ut.style;
              let at;
              a[28] !== E ? (at = pWt(E), a[28] = E, a[29] = at) : at = a[29];
              let Me;
              a[30] !== ut || a[31] !== at ? (Me = {
                ...Ge,
                ...at
              }, a[30] = ut, a[31] = at, a[32] = Me) : Me = a[32];
              let We;
              a[33] !== x ? (We = x ? {
                "data-ui-default-diff-selection-end": !0
              } : {}, a[33] = x, a[34] = We) : We = a[34];
              const re = Wr("ui-default-diff__split-cell-code-area", J.className),
                Je = J.style,
                rt = Wr("ui-default-diff__line-content", A && "ui-default-diff__line-content--interaction", De.className),
                lt = p === !1 ? R : null;
              let Fe;
              a[35] !== De || a[36] !== rt || a[37] !== lt ? (Fe = vs("div", {
                className: rt,
                style: De.style,
                children: lt
              }), a[35] = De, a[36] = rt, a[37] = lt, a[38] = Fe) : Fe = a[38], j = Af("div", {
                className: Ze,
                "data-type": "empty",
                style: Me,
                ...We,
                children: [b && vs("div", {
                  className: Wr("ui-default-diff__indicator-strip", Ve.className),
                  style: Ve.style
                }), p !== !1 && Af("div", {
                  className: Wr("ui-default-diff__gutter", nt.className),
                  style: nt.style,
                  children: [vs("span", {
                    className: Wr("ui-default-diff__line-number", Ie.className),
                    style: Ie.style
                  }), R]
                }), Af("div", {
                  className: re,
                  style: Je,
                  children: [Fe, $ ? vs("div", {
                    "aria-hidden": !0,
                    className: Wr("ui-default-diff__selection-rail", te.className),
                    style: te.style
                  }) : null]
                })]
              });
              break e;
            }
            const ie = s.type === "unchanged" ? "unchanged" : s.type,
              W = u === "left" ? s.originalLineNumber : s.modifiedLineNumber,
              oe = s.inlineChanges && s.inlineChanges.length > 0 && !(s.inlineChanges.length === 1 && s.inlineChanges[0].startColumn === 1 && s.inlineChanges[0].endColumn >= s.content.length + 1),
              le = sWt(ie),
              Q = oe && le ? oWt(l, s.inlineChanges) : l.map(UIr),
              ce = m ? ie : void 0,
              de = _n(hLe({
                type: ie,
                rangeSelected: !!g
              })),
              pe = _n(obe({
                type: ie,
                rangeSelected: !!g
              })),
              ye = _n(sbe({
                type: ie,
                rangeSelected: !!g,
                withIndicatorStrip: b
              })),
              ue = _n(cbe({
                dataType: ce
              })),
              ge = _n(NQ(), A && abe()),
              we = oe && le ? cWt(ie) : null;
            q = Wr("ui-default-diff__split-cell", g && "ui-default-diff__split-cell--range-selected", de.className), H = ie;
            const Ce = de.style;
            let Ae;
            a[39] !== E ? (Ae = pWt(E), a[39] = E, a[40] = Ae) : Ae = a[40], a[41] !== de || a[42] !== Ae ? (Z = {
              ...Ce,
              ...Ae
            }, a[41] = de, a[42] = Ae, a[43] = Z) : Z = a[43], a[44] !== x ? (V = x ? {
              "data-ui-default-diff-selection-end": !0
            } : {}, a[44] = x, a[45] = V) : V = a[45], M = b && vs("div", {
              className: Wr("ui-default-diff__indicator-strip", pe.className),
              style: pe.style
            }), P = p !== !1 && Af("div", {
              className: Wr("ui-default-diff__gutter", ye.className),
              "data-type": ie,
              style: ye.style,
              children: [vs("span", {
                className: Wr("ui-default-diff__line-number", ue.className),
                "data-type": ce,
                style: ue.style,
                children: W ?? ""
              }), R]
            }), L = Wr("ui-default-diff__split-cell-code-area", J.className), z = J.style;
            const Se = Wr("ui-default-diff__line-content", A && "ui-default-diff__line-content--interaction", ge.className),
              je = ge.style,
              He = p === !1 ? R : null,
              Ue = _Le(Q, le, we, C),
              et = x ? vs("span", {
                "aria-hidden": !0,
                className: Wr("ui-default-diff__selection-end-sentinel", ne.className),
                "data-ui-default-diff-selection-end": !0,
                style: ne.style
              }) : null;
            a[46] !== ge || a[47] !== Se || a[48] !== He || a[49] !== Ue || a[50] !== et ? (B = Af("div", {
              className: Se,
              style: je,
              children: [He, Ue, et]
            }), a[46] = ge, a[47] = Se, a[48] = He, a[49] = Ue, a[50] = et, a[51] = B) : B = a[51], F = $ ? vs("div", {
              "aria-hidden": !0,
              className: Wr("ui-default-diff__selection-rail", te.className),
              style: te.style
            }) : null;
          }
          a[4] = R, a[5] = m, a[6] = A, a[7] = s, a[8] = E, a[9] = g, a[10] = x, a[11] = b, a[12] = p, a[13] = $, a[14] = u, a[15] = l, a[16] = C, a[17] = M, a[18] = P, a[19] = j, a[20] = L, a[21] = z, a[22] = B, a[23] = F, a[24] = q, a[25] = H, a[26] = Z, a[27] = V;
        } else M = a[17], P = a[18], j = a[19], L = a[20], z = a[21], B = a[22], F = a[23], q = a[24], H = a[25], Z = a[26], V = a[27];
        if (j !== Symbol.for("react.early_return_sentinel")) return j;
        let K;
        a[52] !== L || a[53] !== z || a[54] !== B || a[55] !== F ? (K = Af("div", {
          className: L,
          style: z,
          children: [B, F]
        }), a[52] = L, a[53] = z, a[54] = B, a[55] = F, a[56] = K) : K = a[56];
        let X;
        return a[57] !== M || a[58] !== P || a[59] !== K || a[60] !== q || a[61] !== H || a[62] !== Z || a[63] !== V ? (X = Af("div", {
          className: q,
          "data-type": H,
          style: Z,
          ...V,
          children: [M, P, K]
        }), a[57] = M, a[58] = P, a[59] = K, a[60] = q, a[61] = H, a[62] = Z, a[63] = V, a[64] = X) : X = a[64], X;
      }, "SplitDiffCell")), KIr = Mz(i(function (e) {
        const a = Ay(29),
          {
            pair: s,
            leftTokens: l,
            rightTokens: u,
            showLineNumbers: p,
            coloredLineNumbers: m,
            showAccentStrip: b,
            wrapLayout: g
          } = e;
        let _;
        a[0] !== s.left?.content || a[1] !== s.right?.content || a[2] !== g ? (_ = g ? g.rowCountForPair(s.left?.content, s.right?.content) : void 0, a[0] = s.left?.content, a[1] = s.right?.content, a[2] = g, a[3] = _) : _ = a[3];
        const k = _;
        let x;
        a[4] !== s.left || a[5] !== g ? (x = s.left ? g?.infoFor(s.left.content) : null, a[4] = s.left, a[5] = g, a[6] = x) : x = a[6];
        let C;
        a[7] !== m || a[8] !== l || a[9] !== s.left || a[10] !== k || a[11] !== b || a[12] !== p || a[13] !== x ? (C = vs(ELe, {
          line: s.left,
          tokens: l,
          side: "left",
          showLineNumbers: p,
          coloredLineNumbers: m,
          showAccentStrip: b,
          wrapInfo: x,
          pairWrapRowCount: k
        }), a[7] = m, a[8] = l, a[9] = s.left, a[10] = k, a[11] = b, a[12] = p, a[13] = x, a[14] = C) : C = a[14];
        let E;
        a[15] !== s.right || a[16] !== g ? (E = s.right ? g?.infoFor(s.right.content) : null, a[15] = s.right, a[16] = g, a[17] = E) : E = a[17];
        let A;
        a[18] !== m || a[19] !== s.right || a[20] !== k || a[21] !== u || a[22] !== b || a[23] !== p || a[24] !== E ? (A = vs(ELe, {
          line: s.right,
          tokens: u,
          side: "right",
          showLineNumbers: p,
          coloredLineNumbers: m,
          showAccentStrip: b,
          wrapInfo: E,
          pairWrapRowCount: k
        }), a[18] = m, a[19] = s.right, a[20] = k, a[21] = u, a[22] = b, a[23] = p, a[24] = E, a[25] = A) : A = a[25];
        let $;
        return a[26] !== C || a[27] !== A ? ($ = Af("div", {
          className: "ui-default-diff__split-row",
          children: [C, A]
        }), a[26] = C, a[27] = A, a[28] = $) : $ = a[28], $;
      }, "SplitDiffLineRow")), i(vLe, "resolveTokensForLine"), ALe = [{
        content: "",
        col: 0
      }], XIr = Mz(i(function (e) {
        const a = Ay(35),
          {
            entry: s,
            visibleLineTokens: l,
            precomputedLineTokens: u,
            asyncLineTokens: p,
            showLineNumbers: m,
            coloredLineNumbers: b,
            showAccentStrip: g,
            onExpandUp: _,
            onExpandDown: k,
            onExpandAll: x,
            wrapLayout: C
          } = e,
          E = s.item;
        if (ad(E)) {
          let j;
          a[0] !== s.key || a[1] !== x ? (j = x ? () => x(s.key) : void 0, a[0] = s.key, a[1] = x, a[2] = j) : j = a[2];
          const L = E.unloadedEdge !== void 0;
          let z;
          a[3] !== s.key || a[4] !== E.unloadedEdge || a[5] !== k ? (z = k && E.unloadedEdge !== "after" ? () => k(s.key) : void 0, a[3] = s.key, a[4] = E.unloadedEdge, a[5] = k, a[6] = z) : z = a[6];
          let B;
          a[7] !== s.key || a[8] !== E.unloadedEdge || a[9] !== _ ? (B = _ && E.unloadedEdge !== "before" ? () => _(s.key) : void 0, a[7] = s.key, a[8] = E.unloadedEdge, a[9] = _, a[10] = B) : B = a[10];
          let F;
          return a[11] !== E.lineCount || a[12] !== j || a[13] !== L || a[14] !== z || a[15] !== B ? (F = vs(SLe, {
            lineCount: E.lineCount,
            onExpandAll: j,
            unloaded: L,
            onExpandDown: z,
            onExpandUp: B
          }), a[11] = E.lineCount, a[12] = j, a[13] = L, a[14] = z, a[15] = B, a[16] = F) : F = a[16], F;
        }
        const A = E;
        let $;
        a[17] !== p || a[18] !== A.left || a[19] !== u || a[20] !== l ? ($ = A.left ? vLe(A.left, "left", l, p, u) : ALe, a[17] = p, a[18] = A.left, a[19] = u, a[20] = l, a[21] = $) : $ = a[21];
        const I = $;
        let R;
        a[22] !== p || a[23] !== A.right || a[24] !== u || a[25] !== l ? (R = A.right ? vLe(A.right, "right", l, p, u) : ALe, a[22] = p, a[23] = A.right, a[24] = u, a[25] = l, a[26] = R) : R = a[26];
        const M = R;
        let P;
        return a[27] !== b || a[28] !== I || a[29] !== A || a[30] !== M || a[31] !== g || a[32] !== m || a[33] !== C ? (P = vs(KIr, {
          pair: A,
          leftTokens: I,
          rightTokens: M,
          showLineNumbers: m,
          coloredLineNumbers: b,
          showAccentStrip: g,
          wrapLayout: C
        }), a[27] = b, a[28] = I, a[29] = A, a[30] = M, a[31] = g, a[32] = m, a[33] = C, a[34] = P) : P = a[34], P;
      }, "SplitDefaultDiffRenderItem")), yWt = Mz(i(function (e) {
        const a = Ay(61),
          {
            entry: s,
            side: l,
            visibleLineTokens: u,
            precomputedLineTokens: p,
            asyncLineTokens: m,
            showLineNumbers: b,
            coloredLineNumbers: g,
            showAccentStrip: _,
            onExpandUp: k,
            onExpandDown: x,
            onExpandAll: C,
            splitPaneInteraction: E,
            wrapLayout: A
          } = e,
          [$, I] = Pz(!1),
          R = s.item;
        if (ad(R)) {
          let Q;
          a[0] !== s.key || a[1] !== C ? (Q = C ? () => C(s.key) : void 0, a[0] = s.key, a[1] = C, a[2] = Q) : Q = a[2];
          const ce = R.unloadedEdge !== void 0;
          let de;
          a[3] !== s.key || a[4] !== R.unloadedEdge || a[5] !== x ? (de = x && R.unloadedEdge !== "after" ? () => x(s.key) : void 0, a[3] = s.key, a[4] = R.unloadedEdge, a[5] = x, a[6] = de) : de = a[6];
          let pe;
          a[7] !== s.key || a[8] !== R.unloadedEdge || a[9] !== k ? (pe = k && R.unloadedEdge !== "before" ? () => k(s.key) : void 0, a[7] = s.key, a[8] = R.unloadedEdge, a[9] = k, a[10] = pe) : pe = a[10];
          let ye;
          return a[11] !== R.lineCount || a[12] !== Q || a[13] !== ce || a[14] !== de || a[15] !== pe ? (ye = vs(SLe, {
            lineCount: R.lineCount,
            onExpandAll: Q,
            unloaded: ce,
            onExpandDown: de,
            onExpandUp: pe
          }), a[11] = R.lineCount, a[12] = Q, a[13] = ce, a[14] = de, a[15] = pe, a[16] = ye) : ye = a[16], ye;
        }
        const M = R,
          P = l === "left" ? M.left : M.right;
        let j;
        a[17] !== m || a[18] !== P || a[19] !== p || a[20] !== l || a[21] !== u ? (j = P ? vLe(P, l, u, m, p) : ALe, a[17] = m, a[18] = P, a[19] = p, a[20] = l, a[21] = u, a[22] = j) : j = a[22];
        const L = j;
        let z;
        a[23] !== s || a[24] !== l || a[25] !== E ? (z = E?.(s, l), a[23] = s, a[24] = l, a[25] = E, a[26] = z) : z = a[26];
        const B = z,
          F = s.rowIndex,
          q = B?.rangeSelected,
          H = B?.interactionGutter,
          Z = B?.selectionEndMarker;
        let V;
        a[27] !== P || a[28] !== A ? (V = P ? A?.infoFor(P.content) : null, a[27] = P, a[28] = A, a[29] = V) : V = a[29];
        let K;
        a[30] !== M.left?.content || a[31] !== M.right?.content || a[32] !== A ? (K = A ? A.rowCountForPair(M.left?.content, M.right?.content) : void 0, a[30] = M.left?.content, a[31] = M.right?.content, a[32] = A, a[33] = K) : K = a[33];
        let X;
        a[34] !== g || a[35] !== $ || a[36] !== P || a[37] !== _ || a[38] !== b || a[39] !== l || a[40] !== q || a[41] !== H || a[42] !== Z || a[43] !== V || a[44] !== K || a[45] !== L ? (X = vs(ELe, {
          line: P,
          tokens: L,
          side: l,
          showLineNumbers: b,
          coloredLineNumbers: g,
          showAccentStrip: _,
          rangeSelected: q,
          interactionGutter: H,
          hovered: $,
          selectionEndMarker: Z,
          wrapInfo: V,
          pairWrapRowCount: K
        }), a[34] = g, a[35] = $, a[36] = P, a[37] = _, a[38] = b, a[39] = l, a[40] = q, a[41] = H, a[42] = Z, a[43] = V, a[44] = K, a[45] = L, a[46] = X) : X = a[46];
        const J = X;
        if (!B) return J;
        let te, ne;
        a[47] === Symbol.for("react.memo_cache_sentinel") ? (te = _n(O$r()), ne = Wr("ui-default-diff__interactive-row", te.className), a[47] = te, a[48] = ne) : (te = a[47], ne = a[48]);
        let ie;
        a[49] !== F ? (ie = F !== void 0 && F >= 0 ? {
          [QGt]: String(F)
        } : {}, a[49] = F, a[50] = ie) : ie = a[50];
        let W, oe;
        a[51] !== B ? (W = i(() => {
          I(!0), B.onLineMouseEnter();
        }, "t11"), oe = i(Q => {
          I(!1), B.onLineMouseLeave(Q);
        }, "t12"), a[51] = B, a[52] = W, a[53] = oe) : (W = a[52], oe = a[53]);
        let le;
        return a[54] !== J || a[55] !== te.style || a[56] !== ie || a[57] !== W || a[58] !== oe || a[59] !== ne ? (le = vs("fieldset", {
          className: ne,
          "data-ui-default-diff-interactive-row": !0,
          ...ie,
          onMouseEnter: W,
          onMouseLeave: oe,
          style: te.style,
          children: J
        }), a[54] = J, a[55] = te.style, a[56] = ie, a[57] = W, a[58] = oe, a[59] = ne, a[60] = le) : le = a[60], le;
      }, "SplitPaneRenderItem")), TLe = Mz(i(function (e) {
        const a = Ay(48),
          {
            entry: s,
            visibleLineTokens: l,
            precomputedLineTokens: u,
            asyncLineTokens: p,
            showLineNumbers: m,
            showPlusMinus: b,
            coloredLineNumbers: g,
            showAccentStrip: _,
            onExpandUp: k,
            onExpandDown: x,
            onExpandAll: C,
            lineInteraction: E,
            wrapLayout: A
          } = e,
          $ = s.item;
        if (ad($)) {
          let F;
          a[0] !== s.key || a[1] !== C ? (F = C ? () => C(s.key) : void 0, a[0] = s.key, a[1] = C, a[2] = F) : F = a[2];
          const q = $.unloadedEdge !== void 0;
          let H;
          a[3] !== s.key || a[4] !== $.unloadedEdge || a[5] !== x ? (H = x && $.unloadedEdge !== "after" ? () => x(s.key) : void 0, a[3] = s.key, a[4] = $.unloadedEdge, a[5] = x, a[6] = H) : H = a[6];
          let Z;
          a[7] !== s.key || a[8] !== $.unloadedEdge || a[9] !== k ? (Z = k && $.unloadedEdge !== "before" ? () => k(s.key) : void 0, a[7] = s.key, a[8] = $.unloadedEdge, a[9] = k, a[10] = Z) : Z = a[10];
          let V;
          return a[11] !== $.lineCount || a[12] !== F || a[13] !== q || a[14] !== H || a[15] !== Z ? (V = vs(SLe, {
            lineCount: $.lineCount,
            onExpandAll: F,
            unloaded: q,
            onExpandDown: H,
            onExpandUp: Z
          }), a[11] = $.lineCount, a[12] = F, a[13] = q, a[14] = H, a[15] = Z, a[16] = V) : V = a[16], V;
        }
        const I = $,
          R = I.originalTokenLineNumber ?? I.originalLineNumber,
          M = I.modifiedTokenLineNumber ?? I.modifiedLineNumber,
          P = I.type === "removed" ? `orig:${R}` : `mod:${M}`;
        let j;
        if (l?.has(P)) {
          let F;
          a[17] !== P || a[18] !== l ? (F = l.get(P), a[17] = P, a[18] = l, a[19] = F) : F = a[19], j = F;
        } else if (u?.has(P)) {
          let F;
          a[20] !== u || a[21] !== P ? (F = u.get(P), a[20] = u, a[21] = P, a[22] = F) : F = a[22], j = F;
        } else if (p?.has(P)) {
          let F;
          a[23] !== p || a[24] !== P ? (F = p.get(P), a[23] = p, a[24] = P, a[25] = F) : F = a[25], j = F;
        } else {
          let F;
          a[26] !== I.content ? (F = [{
            content: I.content,
            col: 0
          }], a[26] = I.content, a[27] = F) : F = a[27], j = F;
        }
        let L;
        a[28] !== s || a[29] !== E ? (L = E?.(s), a[28] = s, a[29] = E, a[30] = L) : L = a[30];
        let z;
        a[31] !== I.content || a[32] !== A ? (z = A?.infoFor(I.content), a[31] = I.content, a[32] = A, a[33] = z) : z = a[33];
        let B;
        return a[34] !== g || a[35] !== s.rowIndex || a[36] !== I.content.length || a[37] !== I.inlineChanges || a[38] !== I.modifiedLineNumber || a[39] !== I.originalLineNumber || a[40] !== I.type || a[41] !== j || a[42] !== _ || a[43] !== m || a[44] !== b || a[45] !== L || a[46] !== z ? (B = vs(ZIr, {
          tokens: j,
          type: I.type,
          originalLineNumber: I.originalLineNumber,
          modifiedLineNumber: I.modifiedLineNumber,
          inlineChanges: I.inlineChanges,
          contentLength: I.content.length,
          showLineNumbers: m,
          showPlusMinus: b,
          coloredLineNumbers: g,
          showAccentStrip: _,
          interaction: L,
          rowIndex: s.rowIndex,
          wrapInfo: z
        }), a[34] = g, a[35] = s.rowIndex, a[36] = I.content.length, a[37] = I.inlineChanges, a[38] = I.modifiedLineNumber, a[39] = I.originalLineNumber, a[40] = I.type, a[41] = j, a[42] = _, a[43] = m, a[44] = b, a[45] = L, a[46] = z, a[47] = B) : B = a[47], B;
      }, "DefaultDiffRenderItem")), i(kLe, "addTokenLineNumberForDiffLine"), i(LIr, "collectTokenLineNumbers"), i(mWt, "useResolvedLineTokenizer"), i(xLe, "useCodeLineTokenizerTokens"), i(DIr, "_temp3"), i(CLe, "useDefaultDiffRenderState"), i(fWt, "expandRegionItems"), i(FIr, "loadedCollapsedRegionAtEdge"), i(hWt, "useExpandableRegions"), i(OIr, "DefaultDiffPreview"), i(zIr, "_temp4"), i(BIr, "DefaultDiff"), i(qIr, "_temp"), i(UIr, "_temp2");
    }
  });
gB(), Aa(), Li(), zo(), Li();
var YIr = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1oot3zn",
    $$css: !0
  }
};
function wWt() {
  return YIr.base;
}
i(wWt, "automationsSectionStyleForProps");
var JIr = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-137clkk",
    $$css: !0
  }
};
function _Wt() {
  return JIr.base;
}
i(_Wt, "automationsSectionHeaderStyleForProps");
var QIr = {
  base: {
    keoZOQ: "ui-dj266r",
    km5ZXQ: "ui-1yf7rl7",
    k1K539: "ui-at24cr",
    koQZXg: "ui-j3b58b",
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-1yxiud8",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-yab65l",
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-fifm61",
    kLWn49: "ui-1d3mw78",
    k63SB2: "ui-20ajya",
    $$css: !0
  }
};
function vWt() {
  return QIr.base;
}
i(vWt, "automationsSectionTitleStyleForProps");
var GSi = {
    base: {
      keoZOQ: "ui-dj266r",
      km5ZXQ: "ui-1yf7rl7",
      k1K539: "ui-at24cr",
      koQZXg: "ui-j3b58b",
      kMwMTN: "ui-4b2ntj",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  },
  eNr = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-11twubx",
      $$css: !0
    }
  };
function tNr() {
  return eNr.base;
}
i(tNr, "automationsSectionBodyStyleForProps");
var WSi = {
  base: {
    kDCIIy: "ui-1e2jjag",
    kLF1yn: "ui-177lmp6",
    kWxm6U: "ui-1l8te3o",
    kSiWvW: "ui-1padcyd",
    $$css: !0
  }
};
function qC() {
  return WSi.base;
}
i(qC, "automationsRowButtonStyleForProps");