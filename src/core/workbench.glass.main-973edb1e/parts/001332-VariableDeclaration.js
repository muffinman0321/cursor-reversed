var Egi,
  Igi,
  M$t,
  mZh,
  fZh,
  gZh,
  vZh,
  _Zh,
  iBr,
  rBr,
  bZh,
  sBr,
  yZh,
  xgi,
  Agi,
  Rgi = L({
    "DefaultDiff.js"() {
      "use strict";

      E(), Za(), Goe(), rv(), A_a(), srt(), M5e(), gSa(), bQh(), B9r(), $9r(), V9r(), BQh(), UQh(), ASa(), X9r(), ZQh(), tZh(), Zu(), xd(), Egi = 12, Igi = 11, M$t = 20, mZh = 33, fZh = 500, gZh = 4, vZh = {
        icon: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, _Zh = R$t(function (e) {
        const n = sae(22),
          {
            tokens: i,
            type: r,
            originalLineNumber: s,
            modifiedLineNumber: o,
            inlineChanges: a,
            contentLength: l,
            showLineNumbers: c,
            showPlusMinus: u,
            coloredLineNumbers: d,
            showAccentStrip: h,
            interaction: p,
            rowIndex: f,
            wrapInfo: g
          } = e,
          [_, b] = P$t(!1),
          y = a && a.length > 0 && !(a.length === 1 && a[0].startColumn === 1 && a[0].endColumn >= l + 1);
        let S;
        if (n[0] !== d || n[1] !== _ || n[2] !== a || n[3] !== p || n[4] !== o || n[5] !== s || n[6] !== f || n[7] !== y || n[8] !== h || n[9] !== c || n[10] !== u || n[11] !== i || n[12] !== r || n[13] !== g) {
          const k = oZh(r),
            w = y && k ? sZh(i, a) : i.map(tZ1),
            T = c !== !1,
            I = c === "partial",
            A = o ?? s,
            P = d ? r : void 0,
            M = p,
            N = !!M && M.interactionGutter.rail != null && M.interactionGutter.rail !== "single";
          let O;
          n[15] !== _ || n[16] !== M || n[17] !== T ? (O = M && (_ || M.interactionGutter.showPlus) ? qS(cZh, {
            plusDragActive: M.interactionGutter.plusDragActive,
            onMouseDown: M.interactionGutter.onPlusMouseDown,
            placement: T ? "gutter" : "lineContentInteraction"
          }) : null, n[15] = _, n[16] = M, n[17] = T, n[18] = O) : O = n[18];
          const U = O,
            j = !!M?.rangeSelected,
            $ = yn(IQh({
              type: r,
              rangeSelected: j
            })),
            H = yn(W9r({
              type: r,
              rangeSelected: j
            })),
            W = yn(G9r({
              type: r,
              rangeSelected: j,
              withIndicatorStrip: h
            })),
            z = yn(q9r({
              dataType: P
            })),
            K = yn(xQh({
              type: r
            })),
            G = yn(CQh()),
            Y = yn(wQh()),
            Q = yn(wgi()),
            X = yn(wgi(), H9r()),
            ee = yn(EQh()),
            te = yn(kQh()),
            ie = y && k ? aZh(r) : null;
          let re;
          n[19] !== M || n[20] !== f ? (re = M ? {
            "data-ui-default-diff-interactive-row": !0,
            ...(f !== void 0 && f >= 0 ? {
              [Y9r]: String(f)
            } : {}),
            onMouseEnter: () => {
              b(!0), M.onLineMouseEnter();
            },
            onMouseLeave: se => {
              b(!1), M.onLineMouseLeave(se);
            }
          } : {}, n[19] = M, n[20] = f, n[21] = re) : re = n[21], S = X8("div", {
            className: pi("ui-default-diff__line", j && "ui-default-diff__line--range-selected", $.className),
            "data-type": r,
            style: $.style,
            ...re,
            children: [h && qS("div", {
              className: pi("ui-default-diff__indicator-strip", H.className),
              style: H.style
            }), T && X8("div", {
              className: pi("ui-default-diff__gutter", W.className),
              "data-type": r,
              style: W.style,
              children: [I ? qS("span", {
                className: pi("ui-default-diff__line-number", z.className),
                "data-type": P,
                style: z.style,
                children: A ?? ""
              }) : X8(FSa, {
                children: [qS("span", {
                  className: pi("ui-default-diff__line-number", z.className),
                  "data-type": P,
                  style: z.style,
                  children: s ?? ""
                }), qS("span", {
                  className: pi("ui-default-diff__line-number", z.className),
                  "data-type": P,
                  style: z.style,
                  children: o ?? ""
                })]
              }), u && X8("span", {
                className: pi("ui-default-diff__line-indicator", K.className),
                style: K.style,
                children: [r === "added" && "+", r === "removed" && "-", r === "unchanged" && "\xA0"]
              }), U]
            }), M ? qS("div", {
              className: pi("ui-default-diff__line-code-column", G.className),
              style: G.style,
              children: X8("div", {
                className: pi("ui-default-diff__line-code-area", Y.className),
                style: Y.style,
                children: [X8("div", {
                  className: pi("ui-default-diff__line-content", "ui-default-diff__line-content--interaction", X.className),
                  style: X.style,
                  children: [T ? null : U, $Sa(w, k, ie, g), M.selectionEndMarker ? qS("span", {
                    "aria-hidden": !0,
                    className: pi("ui-default-diff__selection-end-sentinel", te.className),
                    "data-ui-default-diff-selection-end": !0,
                    style: te.style
                  }) : null]
                }), N ? qS("div", {
                  "aria-hidden": !0,
                  className: pi("ui-default-diff__selection-rail", ee.className),
                  style: ee.style
                }) : null]
              })
            }) : qS("div", {
              className: pi("ui-default-diff__line-content", Q.className),
              style: Q.style,
              children: $Sa(w, k, ie, g)
            })]
          }), n[0] = d, n[1] = _, n[2] = a, n[3] = p, n[4] = o, n[5] = s, n[6] = f, n[7] = y, n[8] = h, n[9] = c, n[10] = u, n[11] = i, n[12] = r, n[13] = g, n[14] = S;
        } else S = n[14];
        return S;
      }), iBr = R$t(function (e) {
        const n = sae(54),
          {
            lineCount: i,
            unloaded: r,
            onExpandUp: s,
            onExpandDown: o,
            onExpandAll: a
          } = e,
          l = r === void 0 ? !1 : r,
          c = _Q1(),
          u = HQh(),
          d = l && u === "unavailable",
          h = !!s && !d,
          p = !!o && !d,
          f = !l && h && p && i <= M$t,
          g = h || p,
          _ = f ? 1 : (h ? 1 : 0) + (p ? 1 : 0),
          b = _ === 0;
        let y;
        n[0] !== a || n[1] !== o || n[2] !== s ? (y = () => {
          if (a) {
            a();
            return;
          }
          s?.(), o?.();
        }, n[0] = a, n[1] = o, n[2] = s, n[3] = y) : y = n[3];
        const S = y;
        let k;
        n[4] !== i || n[5] !== l || n[6] !== u ? (k = l ? XQ1(u) : `${i} unmodified ${i === 1 ? "line" : "lines"}`, n[4] = i, n[5] = l, n[6] = u, n[7] = k) : k = n[7];
        const w = k,
          T = l && u === "failed" ? "Retry loading unmodified lines" : `Expand ${w}`;
        let I, A, P, M, N, O, U, j;
        if (n[8] !== _ || n[9] !== S || n[10] !== g || n[11] !== i || n[12] !== b || n[13] !== o || n[14] !== s || n[15] !== c || n[16] !== p || n[17] !== f || n[18] !== h || n[19] !== l) {
          const W = yn(iQ1({
              noButtons: b,
              presentation: c
            })),
            z = yn(rQ1()),
            K = yn(sQ1(c));
          let G;
          n[28] === Symbol.for("react.memo_cache_sentinel") ? (G = yn(oQ1()), n[28] = G) : G = n[28];
          const Y = G;
          let Q, X;
          n[29] !== g || n[30] !== b || n[31] !== c ? (Q = yn(aQ1({
            noButtons: b,
            presentation: c,
            clickable: g
          })), X = pi("ui-default-diff__separator-text", Q.className), n[29] = g, n[30] = b, n[31] = c, n[32] = Q, n[33] = X) : (Q = n[32], X = n[33]), I = X, A = Q.style;
          const ee = yn(lQ1());
          P = pi("ui-default-diff__separator", W.className), M = c === "unified-diff" ? "" : void 0, N = _ === 0 ? "none" : _ === 1 ? "single" : "dual", O = W.style;
          let te;
          n[34] !== i || n[35] !== l ? (te = l ? `
[unmodified lines not loaded]

` : uZh(i), n[34] = i, n[35] = l, n[36] = te) : te = n[36], n[37] !== te ? (U = qS("span", {
            "aria-hidden": !0,
            className: pi("ui-default-diff__separator-copy-text", ee.className),
            style: ee.style,
            children: te
          }), n[37] = te, n[38] = U) : U = n[38], j = g && qS("div", {
            className: pi("ui-default-diff__separator-buttons", z.className),
            style: z.style,
            children: f ? X8("button", {
              "aria-label": "Expand all",
              className: pi("ui-default-diff__expand-btn", K.className),
              onClick: S,
              style: K.style,
              type: "button",
              children: [qS($t, {
                "aria-hidden": !0,
                name: "chevron-down",
                size: "sm"
              }), qS($t, {
                "aria-hidden": !0,
                name: "chevron-up",
                size: "sm",
                className: Y.className,
                style: Y.style
              })]
            }) : X8(FSa, {
              children: [h && qS("button", {
                "aria-label": "Expand up",
                className: pi("ui-default-diff__expand-btn", K.className),
                onClick: s,
                style: K.style,
                type: "button",
                children: qS($t, {
                  "aria-hidden": !0,
                  name: "chevron-down",
                  size: "sm"
                })
              }), p && qS("button", {
                "aria-label": "Expand down",
                className: pi("ui-default-diff__expand-btn", K.className),
                onClick: o,
                style: K.style,
                type: "button",
                children: qS($t, {
                  "aria-hidden": !0,
                  name: "chevron-up",
                  size: "sm"
                })
              })]
            })
          }), n[8] = _, n[9] = S, n[10] = g, n[11] = i, n[12] = b, n[13] = o, n[14] = s, n[15] = c, n[16] = p, n[17] = f, n[18] = h, n[19] = l, n[20] = I, n[21] = A, n[22] = P, n[23] = M, n[24] = N, n[25] = O, n[26] = U, n[27] = j;
        } else I = n[20], A = n[21], P = n[22], M = n[23], N = n[24], O = n[25], U = n[26], j = n[27];
        let $;
        n[39] !== T || n[40] !== S || n[41] !== g || n[42] !== I || n[43] !== A || n[44] !== w ? ($ = g ? qS("button", {
          "aria-label": T,
          className: I,
          onClick: S,
          style: A,
          type: "button",
          children: w
        }) : qS("span", {
          className: I,
          style: A,
          children: w
        }), n[39] = T, n[40] = S, n[41] = g, n[42] = I, n[43] = A, n[44] = w, n[45] = $) : $ = n[45];
        let H;
        return n[46] !== $ || n[47] !== P || n[48] !== M || n[49] !== N || n[50] !== O || n[51] !== U || n[52] !== j ? (H = X8("div", {
          className: P,
          "data-default-diff-separator": M,
          "data-buttons": N,
          style: O,
          children: [U, j, $]
        }), n[46] = $, n[47] = P, n[48] = M, n[49] = N, n[50] = O, n[51] = U, n[52] = j, n[53] = H) : H = n[53], H;
      }), rBr = R$t(function (e) {
        const n = sae(65),
          {
            line: i,
            tokens: r,
            side: s,
            showLineNumbers: o,
            coloredLineNumbers: a,
            showAccentStrip: l,
            rangeSelected: c,
            interactionGutter: u,
            hovered: d,
            selectionEndMarker: h,
            wrapInfo: p,
            pairWrapRowCount: f
          } = e,
          g = u,
          _ = !!g && g.rail != null && g.rail !== "single";
        let b;
        n[0] !== d || n[1] !== g || n[2] !== o ? (b = g && (d || g.showPlus) ? qS(cZh, {
          plusDragActive: g.plusDragActive,
          onMouseDown: g.onPlusMouseDown,
          placement: o !== !1 ? "gutter" : "lineContentInteraction"
        }) : null, n[0] = d, n[1] = g, n[2] = o, n[3] = b) : b = n[3];
        const y = b;
        let S, k, w, T, I, A, P, M, N, O, U;
        if (n[4] !== y || n[5] !== a || n[6] !== g || n[7] !== i || n[8] !== f || n[9] !== c || n[10] !== h || n[11] !== l || n[12] !== o || n[13] !== _ || n[14] !== s || n[15] !== r || n[16] !== p) {
          w = Symbol.for("react.early_return_sentinel");
          e: {
            const H = yn(TQh()),
              W = yn(EQh()),
              z = yn(kQh());
            if (!i) {
              const be = yn(wSa({
                  type: "empty",
                  rangeSelected: !!c
                })),
                ge = yn(G9r({
                  type: void 0,
                  rangeSelected: !!c,
                  withIndicatorStrip: l
                })),
                _e = yn(W9r({
                  type: "unchanged",
                  rangeSelected: !!c
                })),
                Ee = yn(q9r({
                  dataType: void 0
                })),
                ye = yn(wgi(), g && H9r()),
                Te = pi("ui-default-diff__split-cell", c && "ui-default-diff__split-cell--range-selected", be.className),
                Ce = be.style;
              let De;
              n[28] !== f ? (De = dZh(f), n[28] = f, n[29] = De) : De = n[29];
              let Re;
              n[30] !== be || n[31] !== De ? (Re = {
                ...Ce,
                ...De
              }, n[30] = be, n[31] = De, n[32] = Re) : Re = n[32];
              let Me;
              n[33] !== h ? (Me = h ? {
                "data-ui-default-diff-selection-end": !0
              } : {}, n[33] = h, n[34] = Me) : Me = n[34];
              const Fe = pi("ui-default-diff__split-cell-code-area", H.className),
                we = H.style,
                $e = pi("ui-default-diff__line-content", g && "ui-default-diff__line-content--interaction", ye.className),
                Le = o === !1 ? y : null;
              let qe;
              n[35] !== ye || n[36] !== $e || n[37] !== Le ? (qe = qS("div", {
                className: $e,
                style: ye.style,
                children: Le
              }), n[35] = ye, n[36] = $e, n[37] = Le, n[38] = qe) : qe = n[38], w = X8("div", {
                className: Te,
                "data-type": "empty",
                style: Re,
                ...Me,
                children: [l && qS("div", {
                  className: pi("ui-default-diff__indicator-strip", _e.className),
                  style: _e.style
                }), o !== !1 && X8("div", {
                  className: pi("ui-default-diff__gutter", ge.className),
                  style: ge.style,
                  children: [qS("span", {
                    className: pi("ui-default-diff__line-number", Ee.className),
                    style: Ee.style
                  }), y]
                }), X8("div", {
                  className: Fe,
                  style: we,
                  children: [qe, _ ? qS("div", {
                    "aria-hidden": !0,
                    className: pi("ui-default-diff__selection-rail", W.className),
                    style: W.style
                  }) : null]
                })]
              });
              break e;
            }
            const K = i.type === "unchanged" ? "unchanged" : i.type,
              G = s === "left" ? i.originalLineNumber : i.modifiedLineNumber,
              Y = i.inlineChanges && i.inlineChanges.length > 0 && !(i.inlineChanges.length === 1 && i.inlineChanges[0].startColumn === 1 && i.inlineChanges[0].endColumn >= i.content.length + 1),
              Q = oZh(K),
              X = Y && Q ? sZh(r, i.inlineChanges) : r.map(nZ1),
              ee = a ? K : void 0,
              te = yn(wSa({
                type: K,
                rangeSelected: !!c
              })),
              ie = yn(W9r({
                type: K,
                rangeSelected: !!c
              })),
              re = yn(G9r({
                type: K,
                rangeSelected: !!c,
                withIndicatorStrip: l
              })),
              se = yn(q9r({
                dataType: ee
              })),
              oe = yn(wgi(), g && H9r()),
              le = Y && Q ? aZh(K) : null;
            M = pi("ui-default-diff__split-cell", c && "ui-default-diff__split-cell--range-selected", te.className), N = K;
            const ce = te.style;
            let ae;
            n[39] !== f ? (ae = dZh(f), n[39] = f, n[40] = ae) : ae = n[40], n[41] !== te || n[42] !== ae ? (O = {
              ...ce,
              ...ae
            }, n[41] = te, n[42] = ae, n[43] = O) : O = n[43], n[44] !== h ? (U = h ? {
              "data-ui-default-diff-selection-end": !0
            } : {}, n[44] = h, n[45] = U) : U = n[45], S = l && qS("div", {
              className: pi("ui-default-diff__indicator-strip", ie.className),
              style: ie.style
            }), k = o !== !1 && X8("div", {
              className: pi("ui-default-diff__gutter", re.className),
              "data-type": K,
              style: re.style,
              children: [qS("span", {
                className: pi("ui-default-diff__line-number", se.className),
                "data-type": ee,
                style: se.style,
                children: G ?? ""
              }), y]
            }), T = pi("ui-default-diff__split-cell-code-area", H.className), I = H.style;
            const de = pi("ui-default-diff__line-content", g && "ui-default-diff__line-content--interaction", oe.className),
              ue = oe.style,
              pe = o === !1 ? y : null,
              me = $Sa(X, Q, le, p),
              fe = h ? qS("span", {
                "aria-hidden": !0,
                className: pi("ui-default-diff__selection-end-sentinel", z.className),
                "data-ui-default-diff-selection-end": !0,
                style: z.style
              }) : null;
            n[46] !== oe || n[47] !== de || n[48] !== pe || n[49] !== me || n[50] !== fe ? (A = X8("div", {
              className: de,
              style: ue,
              children: [pe, me, fe]
            }), n[46] = oe, n[47] = de, n[48] = pe, n[49] = me, n[50] = fe, n[51] = A) : A = n[51], P = _ ? qS("div", {
              "aria-hidden": !0,
              className: pi("ui-default-diff__selection-rail", W.className),
              style: W.style
            }) : null;
          }
          n[4] = y, n[5] = a, n[6] = g, n[7] = i, n[8] = f, n[9] = c, n[10] = h, n[11] = l, n[12] = o, n[13] = _, n[14] = s, n[15] = r, n[16] = p, n[17] = S, n[18] = k, n[19] = w, n[20] = T, n[21] = I, n[22] = A, n[23] = P, n[24] = M, n[25] = N, n[26] = O, n[27] = U;
        } else S = n[17], k = n[18], w = n[19], T = n[20], I = n[21], A = n[22], P = n[23], M = n[24], N = n[25], O = n[26], U = n[27];
        if (w !== Symbol.for("react.early_return_sentinel")) return w;
        let j;
        n[52] !== T || n[53] !== I || n[54] !== A || n[55] !== P ? (j = X8("div", {
          className: T,
          style: I,
          children: [A, P]
        }), n[52] = T, n[53] = I, n[54] = A, n[55] = P, n[56] = j) : j = n[56];
        let $;
        return n[57] !== S || n[58] !== k || n[59] !== j || n[60] !== M || n[61] !== N || n[62] !== O || n[63] !== U ? ($ = X8("div", {
          className: M,
          "data-type": N,
          style: O,
          ...U,
          children: [S, k, j]
        }), n[57] = S, n[58] = k, n[59] = j, n[60] = M, n[61] = N, n[62] = O, n[63] = U, n[64] = $) : $ = n[64], $;
      }), bZh = R$t(function (e) {
        const n = sae(29),
          {
            pair: i,
            leftTokens: r,
            rightTokens: s,
            showLineNumbers: o,
            coloredLineNumbers: a,
            showAccentStrip: l,
            wrapLayout: c
          } = e;
        let u;
        n[0] !== i.left?.content || n[1] !== i.right?.content || n[2] !== c ? (u = c ? c.rowCountForPair(i.left?.content, i.right?.content) : void 0, n[0] = i.left?.content, n[1] = i.right?.content, n[2] = c, n[3] = u) : u = n[3];
        const d = u;
        let h;
        n[4] !== i.left || n[5] !== c ? (h = i.left ? c?.infoFor(i.left.content) : null, n[4] = i.left, n[5] = c, n[6] = h) : h = n[6];
        let p;
        n[7] !== a || n[8] !== r || n[9] !== i.left || n[10] !== d || n[11] !== l || n[12] !== o || n[13] !== h ? (p = qS(rBr, {
          line: i.left,
          tokens: r,
          side: "left",
          showLineNumbers: o,
          coloredLineNumbers: a,
          showAccentStrip: l,
          wrapInfo: h,
          pairWrapRowCount: d
        }), n[7] = a, n[8] = r, n[9] = i.left, n[10] = d, n[11] = l, n[12] = o, n[13] = h, n[14] = p) : p = n[14];
        let f;
        n[15] !== i.right || n[16] !== c ? (f = i.right ? c?.infoFor(i.right.content) : null, n[15] = i.right, n[16] = c, n[17] = f) : f = n[17];
        let g;
        n[18] !== a || n[19] !== i.right || n[20] !== d || n[21] !== s || n[22] !== l || n[23] !== o || n[24] !== f ? (g = qS(rBr, {
          line: i.right,
          tokens: s,
          side: "right",
          showLineNumbers: o,
          coloredLineNumbers: a,
          showAccentStrip: l,
          wrapInfo: f,
          pairWrapRowCount: d
        }), n[18] = a, n[19] = i.right, n[20] = d, n[21] = s, n[22] = l, n[23] = o, n[24] = f, n[25] = g) : g = n[25];
        let _;
        return n[26] !== p || n[27] !== g ? (_ = X8("div", {
          className: "ui-default-diff__split-row",
          children: [p, g]
        }), n[26] = p, n[27] = g, n[28] = _) : _ = n[28], _;
      }), sBr = [{
        content: "",
        col: 0
      }], yZh = R$t(function (e) {
        const n = sae(35),
          {
            entry: i,
            visibleLineTokens: r,
            precomputedLineTokens: s,
            asyncLineTokens: o,
            showLineNumbers: a,
            coloredLineNumbers: l,
            showAccentStrip: c,
            onExpandUp: u,
            onExpandDown: d,
            onExpandAll: h,
            wrapLayout: p
          } = e,
          f = i.item;
        if (kw(f)) {
          let w;
          n[0] !== i.key || n[1] !== h ? (w = h ? () => h(i.key) : void 0, n[0] = i.key, n[1] = h, n[2] = w) : w = n[2];
          const T = f.unloadedEdge !== void 0;
          let I;
          n[3] !== i.key || n[4] !== f.unloadedEdge || n[5] !== d ? (I = d && f.unloadedEdge !== "after" ? () => d(i.key) : void 0, n[3] = i.key, n[4] = f.unloadedEdge, n[5] = d, n[6] = I) : I = n[6];
          let A;
          n[7] !== i.key || n[8] !== f.unloadedEdge || n[9] !== u ? (A = u && f.unloadedEdge !== "before" ? () => u(i.key) : void 0, n[7] = i.key, n[8] = f.unloadedEdge, n[9] = u, n[10] = A) : A = n[10];
          let P;
          return n[11] !== f.lineCount || n[12] !== w || n[13] !== T || n[14] !== I || n[15] !== A ? (P = qS(iBr, {
            lineCount: f.lineCount,
            onExpandAll: w,
            unloaded: T,
            onExpandDown: I,
            onExpandUp: A
          }), n[11] = f.lineCount, n[12] = w, n[13] = T, n[14] = I, n[15] = A, n[16] = P) : P = n[16], P;
        }
        const g = f;
        let _;
        n[17] !== o || n[18] !== g.left || n[19] !== s || n[20] !== r ? (_ = g.left ? HSa(g.left, "left", r, o, s) : sBr, n[17] = o, n[18] = g.left, n[19] = s, n[20] = r, n[21] = _) : _ = n[21];
        const b = _;
        let y;
        n[22] !== o || n[23] !== g.right || n[24] !== s || n[25] !== r ? (y = g.right ? HSa(g.right, "right", r, o, s) : sBr, n[22] = o, n[23] = g.right, n[24] = s, n[25] = r, n[26] = y) : y = n[26];
        const S = y;
        let k;
        return n[27] !== l || n[28] !== b || n[29] !== g || n[30] !== S || n[31] !== c || n[32] !== a || n[33] !== p ? (k = qS(bZh, {
          pair: g,
          leftTokens: b,
          rightTokens: S,
          showLineNumbers: a,
          coloredLineNumbers: l,
          showAccentStrip: c,
          wrapLayout: p
        }), n[27] = l, n[28] = b, n[29] = g, n[30] = S, n[31] = c, n[32] = a, n[33] = p, n[34] = k) : k = n[34], k;
      }), xgi = R$t(function (e) {
        const n = sae(61),
          {
            entry: i,
            side: r,
            visibleLineTokens: s,
            precomputedLineTokens: o,
            asyncLineTokens: a,
            showLineNumbers: l,
            coloredLineNumbers: c,
            showAccentStrip: u,
            onExpandUp: d,
            onExpandDown: h,
            onExpandAll: p,
            splitPaneInteraction: f,
            wrapLayout: g
          } = e,
          [_, b] = P$t(!1),
          y = i.item;
        if (kw(y)) {
          let X;
          n[0] !== i.key || n[1] !== p ? (X = p ? () => p(i.key) : void 0, n[0] = i.key, n[1] = p, n[2] = X) : X = n[2];
          const ee = y.unloadedEdge !== void 0;
          let te;
          n[3] !== i.key || n[4] !== y.unloadedEdge || n[5] !== h ? (te = h && y.unloadedEdge !== "after" ? () => h(i.key) : void 0, n[3] = i.key, n[4] = y.unloadedEdge, n[5] = h, n[6] = te) : te = n[6];
          let ie;
          n[7] !== i.key || n[8] !== y.unloadedEdge || n[9] !== d ? (ie = d && y.unloadedEdge !== "before" ? () => d(i.key) : void 0, n[7] = i.key, n[8] = y.unloadedEdge, n[9] = d, n[10] = ie) : ie = n[10];
          let re;
          return n[11] !== y.lineCount || n[12] !== X || n[13] !== ee || n[14] !== te || n[15] !== ie ? (re = qS(iBr, {
            lineCount: y.lineCount,
            onExpandAll: X,
            unloaded: ee,
            onExpandDown: te,
            onExpandUp: ie
          }), n[11] = y.lineCount, n[12] = X, n[13] = ee, n[14] = te, n[15] = ie, n[16] = re) : re = n[16], re;
        }
        const S = y,
          k = r === "left" ? S.left : S.right;
        let w;
        n[17] !== a || n[18] !== k || n[19] !== o || n[20] !== r || n[21] !== s ? (w = k ? HSa(k, r, s, a, o) : sBr, n[17] = a, n[18] = k, n[19] = o, n[20] = r, n[21] = s, n[22] = w) : w = n[22];
        const T = w;
        let I;
        n[23] !== i || n[24] !== r || n[25] !== f ? (I = f?.(i, r), n[23] = i, n[24] = r, n[25] = f, n[26] = I) : I = n[26];
        const A = I,
          P = i.rowIndex,
          M = A?.rangeSelected,
          N = A?.interactionGutter,
          O = A?.selectionEndMarker;
        let U;
        n[27] !== k || n[28] !== g ? (U = k ? g?.infoFor(k.content) : null, n[27] = k, n[28] = g, n[29] = U) : U = n[29];
        let j;
        n[30] !== S.left?.content || n[31] !== S.right?.content || n[32] !== g ? (j = g ? g.rowCountForPair(S.left?.content, S.right?.content) : void 0, n[30] = S.left?.content, n[31] = S.right?.content, n[32] = g, n[33] = j) : j = n[33];
        let $;
        n[34] !== c || n[35] !== _ || n[36] !== k || n[37] !== u || n[38] !== l || n[39] !== r || n[40] !== M || n[41] !== N || n[42] !== O || n[43] !== U || n[44] !== j || n[45] !== T ? ($ = qS(rBr, {
          line: k,
          tokens: T,
          side: r,
          showLineNumbers: l,
          coloredLineNumbers: c,
          showAccentStrip: u,
          rangeSelected: M,
          interactionGutter: N,
          hovered: _,
          selectionEndMarker: O,
          wrapInfo: U,
          pairWrapRowCount: j
        }), n[34] = c, n[35] = _, n[36] = k, n[37] = u, n[38] = l, n[39] = r, n[40] = M, n[41] = N, n[42] = O, n[43] = U, n[44] = j, n[45] = T, n[46] = $) : $ = n[46];
        const H = $;
        if (!A) return H;
        let W, z;
        n[47] === Symbol.for("react.memo_cache_sentinel") ? (W = yn(QX1()), z = pi("ui-default-diff__interactive-row", W.className), n[47] = W, n[48] = z) : (W = n[47], z = n[48]);
        let K;
        n[49] !== P ? (K = P !== void 0 && P >= 0 ? {
          [Y9r]: String(P)
        } : {}, n[49] = P, n[50] = K) : K = n[50];
        let G, Y;
        n[51] !== A ? (G = () => {
          b(!0), A.onLineMouseEnter();
        }, Y = X => {
          b(!1), A.onLineMouseLeave(X);
        }, n[51] = A, n[52] = G, n[53] = Y) : (G = n[52], Y = n[53]);
        let Q;
        return n[54] !== H || n[55] !== W.style || n[56] !== K || n[57] !== G || n[58] !== Y || n[59] !== z ? (Q = qS("fieldset", {
          className: z,
          "data-ui-default-diff-interactive-row": !0,
          ...K,
          onMouseEnter: G,
          onMouseLeave: Y,
          style: W.style,
          children: H
        }), n[54] = H, n[55] = W.style, n[56] = K, n[57] = G, n[58] = Y, n[59] = z, n[60] = Q) : Q = n[60], Q;
      }), Agi = R$t(function (e) {
        const n = sae(48),
          {
            entry: i,
            visibleLineTokens: r,
            precomputedLineTokens: s,
            asyncLineTokens: o,
            showLineNumbers: a,
            showPlusMinus: l,
            coloredLineNumbers: c,
            showAccentStrip: u,
            onExpandUp: d,
            onExpandDown: h,
            onExpandAll: p,
            lineInteraction: f,
            wrapLayout: g
          } = e,
          _ = i.item;
        if (kw(_)) {
          let P;
          n[0] !== i.key || n[1] !== p ? (P = p ? () => p(i.key) : void 0, n[0] = i.key, n[1] = p, n[2] = P) : P = n[2];
          const M = _.unloadedEdge !== void 0;
          let N;
          n[3] !== i.key || n[4] !== _.unloadedEdge || n[5] !== h ? (N = h && _.unloadedEdge !== "after" ? () => h(i.key) : void 0, n[3] = i.key, n[4] = _.unloadedEdge, n[5] = h, n[6] = N) : N = n[6];
          let O;
          n[7] !== i.key || n[8] !== _.unloadedEdge || n[9] !== d ? (O = d && _.unloadedEdge !== "before" ? () => d(i.key) : void 0, n[7] = i.key, n[8] = _.unloadedEdge, n[9] = d, n[10] = O) : O = n[10];
          let U;
          return n[11] !== _.lineCount || n[12] !== P || n[13] !== M || n[14] !== N || n[15] !== O ? (U = qS(iBr, {
            lineCount: _.lineCount,
            onExpandAll: P,
            unloaded: M,
            onExpandDown: N,
            onExpandUp: O
          }), n[11] = _.lineCount, n[12] = P, n[13] = M, n[14] = N, n[15] = O, n[16] = U) : U = n[16], U;
        }
        const b = _,
          y = b.originalTokenLineNumber ?? b.originalLineNumber,
          S = b.modifiedTokenLineNumber ?? b.modifiedLineNumber,
          k = b.type === "removed" ? `orig:${y}` : `mod:${S}`;
        let w;
        if (r?.has(k)) {
          let P;
          n[17] !== k || n[18] !== r ? (P = r.get(k), n[17] = k, n[18] = r, n[19] = P) : P = n[19], w = P;
        } else if (s?.has(k)) {
          let P;
          n[20] !== s || n[21] !== k ? (P = s.get(k), n[20] = s, n[21] = k, n[22] = P) : P = n[22], w = P;
        } else if (o?.has(k)) {
          let P;
          n[23] !== o || n[24] !== k ? (P = o.get(k), n[23] = o, n[24] = k, n[25] = P) : P = n[25], w = P;
        } else {
          let P;
          n[26] !== b.content ? (P = [{
            content: b.content,
            col: 0
          }], n[26] = b.content, n[27] = P) : P = n[27], w = P;
        }
        let T;
        n[28] !== i || n[29] !== f ? (T = f?.(i), n[28] = i, n[29] = f, n[30] = T) : T = n[30];
        let I;
        n[31] !== b.content || n[32] !== g ? (I = g?.infoFor(b.content), n[31] = b.content, n[32] = g, n[33] = I) : I = n[33];
        let A;
        return n[34] !== c || n[35] !== i.rowIndex || n[36] !== b.content.length || n[37] !== b.inlineChanges || n[38] !== b.modifiedLineNumber || n[39] !== b.originalLineNumber || n[40] !== b.type || n[41] !== w || n[42] !== u || n[43] !== a || n[44] !== l || n[45] !== T || n[46] !== I ? (A = qS(_Zh, {
          tokens: w,
          type: b.type,
          originalLineNumber: b.originalLineNumber,
          modifiedLineNumber: b.modifiedLineNumber,
          inlineChanges: b.inlineChanges,
          contentLength: b.content.length,
          showLineNumbers: a,
          showPlusMinus: l,
          coloredLineNumbers: c,
          showAccentStrip: u,
          interaction: T,
          rowIndex: i.rowIndex,
          wrapInfo: I
        }), n[34] = c, n[35] = i.rowIndex, n[36] = b.content.length, n[37] = b.inlineChanges, n[38] = b.modifiedLineNumber, n[39] = b.originalLineNumber, n[40] = b.type, n[41] = w, n[42] = u, n[43] = a, n[44] = l, n[45] = T, n[46] = I, n[47] = A) : A = n[47], A;
      });
    }
  });
import { jsx as Yb, Fragment as SZh, jsxs as oBr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as kB } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as kZh, lazy as wZh, useContext as ewe, Suspense as zSa, useState as aBr, useEffect as Pgi, useRef as Mgi, createElement as CZh, Children as iZ1, isValidElement as rZ1, useLayoutEffect as VSa, use as sZ1, memo as oZ1, useMemo as Prt, useDeferredValue as aZ1, useCallback as lZ1 } from "./react-runtime/react/esm-index-production.js";
function cZ1(t, e) {
  return Qoe(t, e === "href" ? "href" : "resource") ?? "#";
}
function TZh(t) {
  return kZh(PZh, t ? MZh : KSa, KSa);
}
function uZ1(...t) {
  const e = new Map();
  for (const n of t) for (const i of n) e.has(i.id) || e.set(i.id, i);
  return Array.from(e.values());
}
function EZh(t, e) {
  const n = t?.position;
  if (!n) return !1;
  const i = e.replace(/\n+$/, "").split(`
`).length;
  return n.end.line - n.start.line > i;
}
function oae(t) {
  return ewe(g_e).generatedChildStyles?.[t];
}
function IZh(t) {
  return t === void 0 ? "" : typeof t.value == "string" ? t.value : (t.children ?? []).map(IZh).join("");
}
function dZ1(t) {
  const e = kB(9),
    {
      display: n,
      tex: i
    } = t,
    r = n && YSa.display;
  let s;
  e[0] !== n || e[1] !== r ? (s = yr({
    rootClass: "ui-markdown__math-placeholder",
    stylexStyles: [YSa.base, r],
    className: n ? "ui-markdown__math-placeholder--display" : void 0
  }), e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = s,
    a = o.className,
    l = o.style;
  let c;
  e[3] !== i ? (c = i.trim(), e[3] = i, e[4] = c) : c = e[4];
  let u;
  return e[5] !== o.className || e[6] !== o.style || e[7] !== c ? (u = Yb("span", {
    className: a,
    style: l,
    dir: "ltr",
    children: c
  }), e[5] = o.className, e[6] = o.style, e[7] = c, e[8] = u) : u = e[8], u;
}