var zip,
  Zwa,
  O7r,
  Jwa,
  eCa,
  tCa,
  nCa,
  iCa,
  wvi,
  F7r,
  Cvi,
  oHt,
  Brt,
  cwe,
  rCa,
  Vip,
  B7r = L({
    "Sidebar.js"() {
      "use strict";

      E(), W6(), Za(), Awa(), nL(), Ob(), hia(), rv(), Y$t(), A7r(), Dwa(), Aip(), Pip(), Bip(), $ip(), Vj(), Zu(), uR(), spi(), y2(), xd(), Xwa(), zip = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Zwa = xsS(null), O7r = lwe(function (e, n) {
        const i = dae(55);
        let r, s, o, a, l, c, u, d, h, p, f, g;
        i[0] !== e ? ({
          children: r,
          className: s,
          surface: d,
          side: h,
          width: p,
          collapsedWidth: f,
          resizable: g,
          minWidth: a,
          maxWidth: o,
          onWidthChange: l,
          style: u,
          ...c
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = l, i[6] = c, i[7] = u, i[8] = d, i[9] = h, i[10] = p, i[11] = f, i[12] = g) : (r = i[1], s = i[2], o = i[3], a = i[4], l = i[5], c = i[6], u = i[7], d = i[8], h = i[9], p = i[10], f = i[11], g = i[12]);
        const _ = d === void 0 ? "default" : d,
          b = h === void 0 ? "left" : h,
          y = p === void 0 ? 180 : p,
          S = f === void 0 ? 48 : f,
          k = g === void 0 ? !1 : g,
          {
            state: w
          } = Fwa("Sidebar.Root"),
          T = xD(),
          [I, A] = N7r(null),
          [P, M] = N7r(!1),
          N = L7r(null),
          O = L7r(null);
        let U;
        i[13] !== I || i[14] !== y ? (U = I ?? Qwa(y, 180), i[13] = I, i[14] = y, i[15] = U) : U = i[15];
        const j = U;
        let $, H;
        i[16] === Symbol.for("react.memo_cache_sentinel") ? ($ = () => () => {
          O.current?.();
        }, H = [], i[16] = $, i[17] = H) : ($ = i[16], H = i[17]), RsS($, H);
        let W;
        i[18] !== j || i[19] !== T || i[20] !== o || i[21] !== a || i[22] !== l || i[23] !== k || i[24] !== b || i[25] !== w ? (W = le => {
          if (!k || w === "collapsed") return;
          le.preventDefault(), M(!0);
          const ce = le.clientX,
            ae = j,
            de = Qwa(a, 100),
            ue = Qwa(o, 600),
            pe = be => {
              const ge = HrS(be.clientX - ce, T),
                _e = b === "left" ? ge : -ge;
              let Ee = ae + _e;
              Ee = Math.max(de, Math.min(ue, Ee)), A(Ee), l?.(Ee);
            },
            me = () => {
              M(!1), document.removeEventListener("mousemove", pe), document.removeEventListener("mouseup", fe), document.body.style.cursor = "", document.body.style.userSelect = "", O.current = null;
            },
            fe = () => {
              me();
            };
          document.addEventListener("mousemove", pe), document.addEventListener("mouseup", fe), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", O.current = me;
        }, i[18] = j, i[19] = T, i[20] = o, i[21] = a, i[22] = l, i[23] = k, i[24] = b, i[25] = w, i[26] = W) : W = i[26];
        const z = W;
        let K;
        i[27] !== n ? (K = [N, n], i[27] = n, i[28] = K) : K = i[28];
        const G = H6(K),
          Y = `${j}px`,
          Q = typeof S == "number" ? `${S}px` : S;
        let X;
        if (i[29] !== s || i[30] !== o || i[31] !== a || i[32] !== u || i[33] !== _ || i[34] !== Y || i[35] !== Q) {
          const le = {
            "--sidebar-width": Y,
            "--sidebar-width-collapsed": Q,
            ...(a !== void 0 && {
              "--sidebar-min-width": typeof a == "number" ? `${a}px` : a
            }),
            ...(o !== void 0 && {
              "--sidebar-max-width": typeof o == "number" ? `${o}px` : o
            })
          };
          X = yr({
            rootClass: "ui-sidebar",
            stylexStyles: WrS({
              surface: _
            }),
            className: s,
            style: {
              ...le,
              ...u
            }
          }), i[29] = s, i[30] = o, i[31] = a, i[32] = u, i[33] = _, i[34] = Y, i[35] = Q, i[36] = X;
        } else X = i[36];
        const ee = X,
          te = _ === "default" ? void 0 : _,
          ie = k || void 0,
          re = P || void 0;
        let se;
        i[37] !== j || i[38] !== z || i[39] !== k || i[40] !== b || i[41] !== w ? (se = k && w !== "collapsed" && oC(PsS, {
          side: b,
          currentWidth: j,
          onMouseDown: z
        }), i[37] = j, i[38] = z, i[39] = k, i[40] = b, i[41] = w, i[42] = se) : se = i[42];
        let oe;
        return i[43] !== r || i[44] !== G || i[45] !== c || i[46] !== b || i[47] !== ee.className || i[48] !== ee.style || i[49] !== w || i[50] !== te || i[51] !== ie || i[52] !== re || i[53] !== se ? (oe = k2e("nav", {
          ref: G,
          className: ee.className,
          "data-sidebar-root": "",
          "data-surface": te,
          "data-state": w,
          "data-side": b,
          "data-resizable": ie,
          "data-resizing": re,
          style: ee.style,
          ...c,
          children: [r, se]
        }), i[43] = r, i[44] = G, i[45] = c, i[46] = b, i[47] = ee.className, i[48] = ee.style, i[49] = w, i[50] = te, i[51] = ie, i[52] = re, i[53] = se, i[54] = oe) : oe = i[54], oe;
      }), Jwa = lwe(function (e, n) {
        const i = dae(36);
        let r, s, o, a, l, c;
        i[0] !== e ? ({
          children: r,
          className: s,
          layout: a,
          hasTrafficLights: l,
          iconButtonsPosition: c,
          ...o
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = l, i[6] = c) : (r = i[1], s = i[2], o = i[3], a = i[4], l = i[5], c = i[6]);
        const u = a === void 0 ? "default" : a,
          d = l === void 0 ? !1 : l,
          h = c === void 0 ? "left" : c;
        let p;
        i[7] !== s ? (p = yr({
          rootClass: "ui-sidebar-top-bar",
          stylexStyles: g0t.root,
          className: s
        }), i[7] = s, i[8] = p) : p = i[8];
        const f = p;
        let g, _, b, y, S, k, w, T, I;
        if (i[9] !== r || i[10] !== d || i[11] !== h || i[12] !== u || i[13] !== o || i[14] !== n || i[15] !== f.className || i[16] !== f.style) {
          const P = yn(g0t.trafficLightsSpacer),
            M = yn(g0t.icons, u === "fill" ? g0t.iconsFill : null, d && h === "left" ? g0t.iconsLeftWithTrafficLights : null, h === "right" ? g0t.iconsRight : null);
          S = n, k = f.className, w = f.style, T = u === "default" ? void 0 : u, I = d || void 0, g = h, _ = o, b = d && oC("div", {
            className: pi("ui-sidebar-traffic-lights-spacer", P.className),
            style: P.style,
            "aria-hidden": "true"
          }), y = r && oC("div", {
            className: pi("ui-sidebar-top-bar-icons", M.className),
            style: M.style,
            children: r
          }), i[9] = r, i[10] = d, i[11] = h, i[12] = u, i[13] = o, i[14] = n, i[15] = f.className, i[16] = f.style, i[17] = g, i[18] = _, i[19] = b, i[20] = y, i[21] = S, i[22] = k, i[23] = w, i[24] = T, i[25] = I;
        } else g = i[17], _ = i[18], b = i[19], y = i[20], S = i[21], k = i[22], w = i[23], T = i[24], I = i[25];
        let A;
        return i[26] !== g || i[27] !== _ || i[28] !== b || i[29] !== y || i[30] !== S || i[31] !== k || i[32] !== w || i[33] !== T || i[34] !== I ? (A = k2e("div", {
          ref: S,
          className: k,
          style: w,
          "data-layout": T,
          "data-traffic-lights": I,
          "data-icons-position": g,
          ..._,
          children: [b, y]
        }), i[26] = g, i[27] = _, i[28] = b, i[29] = y, i[30] = S, i[31] = k, i[32] = w, i[33] = T, i[34] = I, i[35] = A) : A = i[35], A;
      }), eCa = lwe(function (e, n) {
        const i = dae(31);
        let r, s, o, a, l, c, u, d;
        i[0] !== e ? ({
          children: r,
          className: s,
          region: l,
          showScrolledDivider: c,
          hasTrafficLights: u,
          iconButtons: o,
          iconButtonsPosition: d,
          ...a
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = l, i[6] = c, i[7] = u, i[8] = d) : (r = i[1], s = i[2], o = i[3], a = i[4], l = i[5], c = i[6], u = i[7], d = i[8]);
        const h = l === void 0 ? "default" : l,
          p = c === void 0 ? !0 : c,
          f = u === void 0 ? !1 : u,
          g = d === void 0 ? "right" : d,
          _ = h === "actions",
          b = f ? Z$t.trafficLights : null,
          y = _ ? Z$t.regionActions : null,
          S = _ && !p ? Z$t.regionActionsNoScrolledDivider : null;
        let k;
        i[9] !== s || i[10] !== b || i[11] !== y || i[12] !== S ? (k = yr({
          rootClass: "ui-sidebar-header",
          stylexStyles: [Z$t.root, b, y, S],
          className: s
        }), i[9] = s, i[10] = b, i[11] = y, i[12] = S, i[13] = k) : k = i[13];
        const w = k;
        let T;
        if (i[14] !== r || i[15] !== f || i[16] !== o || i[17] !== g || i[18] !== _ || i[19] !== a || i[20] !== n || i[21] !== h || i[22] !== w.className || i[23] !== w.style || i[24] !== p) {
          const I = yn(g0t.trafficLightsSpacer),
            A = yn(Z$t.icons),
            P = yn(Z$t.content);
          let M;
          i[26] !== r || i[27] !== _ ? (M = _ ? oC(yw, {
            buttonFullWidth: !0,
            children: r
          }) : r, i[26] = r, i[27] = _, i[28] = M) : M = i[28];
          let N;
          i[29] !== M ? (N = oC("div", {
            className: pi("ui-sidebar-header-content", P.className),
            style: P.style,
            children: M
          }), i[29] = M, i[30] = N) : N = i[30], T = k2e("div", {
            ref: n,
            className: w.className,
            style: w.style,
            "data-region": h,
            "data-show-scrolled-divider": p || void 0,
            "data-traffic-lights": f || void 0,
            "data-icons-position": g,
            ...a,
            children: [f && oC("div", {
              className: pi("ui-sidebar-traffic-lights-spacer", I.className),
              style: I.style,
              "aria-hidden": "true"
            }), o && g === "left" && oC("div", {
              className: pi("ui-sidebar-header-icons", A.className),
              style: A.style,
              children: o
            }), N, o && g === "right" && oC("div", {
              className: pi("ui-sidebar-header-icons", A.className),
              style: A.style,
              children: o
            })]
          }), i[14] = r, i[15] = f, i[16] = o, i[17] = g, i[18] = _, i[19] = a, i[20] = n, i[21] = h, i[22] = w.className, i[23] = w.style, i[24] = p, i[25] = T;
        } else T = i[25];
        return T;
      }), tCa = lwe(function (e, n) {
        const i = dae(12);
        let r, s, o;
        i[0] !== e ? ({
          children: r,
          className: s,
          ...o
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        let a;
        i[4] !== s ? (a = yr({
          rootClass: "ui-sidebar-footer",
          stylexStyles: KrS(),
          className: s
        }), i[4] = s, i[5] = a) : a = i[5];
        const l = a;
        let c;
        return i[6] !== r || i[7] !== o || i[8] !== n || i[9] !== l.className || i[10] !== l.style ? (c = oC("div", {
          ref: n,
          className: l.className,
          style: l.style,
          ...o,
          children: r
        }), i[6] = r, i[7] = o, i[8] = n, i[9] = l.className, i[10] = l.style, i[11] = c) : c = i[11], c;
      }), nCa = lwe(function (e, n) {
        const i = dae(14);
        let r, s, o;
        i[0] !== e ? ({
          children: r,
          className: s,
          ...o
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        let a;
        i[4] !== s ? (a = yr({
          rootClass: "ui-sidebar-actions",
          stylexStyles: GrS(),
          className: s
        }), i[4] = s, i[5] = a) : a = i[5];
        const l = a;
        let c;
        i[6] !== r ? (c = oC(yw, {
          buttonFullWidth: !0,
          children: r
        }), i[6] = r, i[7] = c) : c = i[7];
        let u;
        return i[8] !== o || i[9] !== n || i[10] !== l.className || i[11] !== l.style || i[12] !== c ? (u = oC("div", {
          ref: n,
          className: l.className,
          style: l.style,
          ...o,
          children: c
        }), i[8] = o, i[9] = n, i[10] = l.className, i[11] = l.style, i[12] = c, i[13] = u) : u = i[13], u;
      }), iCa = lwe(function (e, n) {
        const i = dae(36),
          {
            children: r,
            className: s,
            onKeyDown: o,
            onScrollStateChange: a,
            topFadeSize: l,
            bottomFadeSize: c,
            topFadeStartOpacity: u,
            bottomFadeStartOpacity: d
          } = e,
          h = Oip(),
          p = L7r(null);
        let f;
        i[0] !== h || i[1] !== o ? (f = j => {
          o?.(j), j.defaultPrevented || h?.handleNavigationKeyDown(j);
        }, i[0] = h, i[1] = o, i[2] = f) : f = i[2];
        const g = f;
        let _;
        i[3] !== n ? (_ = j => {
          p.current = j, typeof n == "function" ? n(j) : n && (n.current = j);
        }, i[3] = n, i[4] = _) : _ = i[4];
        const b = _;
        let y;
        i[5] !== a ? (y = j => {
          const $ = (p.current?.getScrollPosition().scrollTop ?? 0) > 0,
            H = p.current?.rootElement?.closest(".ui-sidebar");
          if (H) {
            const W = H.hasAttribute("data-content-scrolled");
            !$ && W ? H.removeAttribute("data-content-scrolled") : $ && !W && (H.dataset.contentScrolled = "true");
          }
          a?.(j);
        }, i[5] = a, i[6] = y) : y = i[6];
        const S = y;
        let k;
        i[7] !== s ? (k = yr({
          rootClass: "ui-sidebar-content",
          stylexStyles: qrS(),
          className: s
        }), i[7] = s, i[8] = k) : k = i[8];
        const w = k;
        let T, I, A, P, M, N, O;
        if (i[9] !== c || i[10] !== d || i[11] !== w.className || i[12] !== b || i[13] !== l) {
          const j = l === void 0 && c === void 0 ? null : {
            topPx: l ?? W0e,
            bottomPx: c ?? W0e
          };
          T = Uf, A = b, P = c, M = d, N = w.className, i[21] === Symbol.for("react.memo_cache_sentinel") ? (O = VrS(), i[21] = O) : O = i[21], I = zrS(j), i[9] = c, i[10] = d, i[11] = w.className, i[12] = b, i[13] = l, i[14] = T, i[15] = I, i[16] = A, i[17] = P, i[18] = M, i[19] = N, i[20] = O;
        } else T = i[14], I = i[15], A = i[16], P = i[17], M = i[18], N = i[19], O = i[20];
        let U;
        return i[22] !== T || i[23] !== r || i[24] !== g || i[25] !== S || i[26] !== w.style || i[27] !== I || i[28] !== A || i[29] !== P || i[30] !== M || i[31] !== N || i[32] !== O || i[33] !== l || i[34] !== u ? (U = oC(T, {
          ref: A,
          bottomFadeSize: P,
          bottomFadeStartOpacity: M,
          className: N,
          contentStyle: O,
          viewportStyle: I,
          style: w.style,
          topFadeSize: l,
          topFadeStartOpacity: u,
          onKeyDown: g,
          onScrollStateChange: S,
          children: r
        }), i[22] = T, i[23] = r, i[24] = g, i[25] = S, i[26] = w.style, i[27] = I, i[28] = A, i[29] = P, i[30] = M, i[31] = N, i[32] = O, i[33] = l, i[34] = u, i[35] = U) : U = i[35], U;
      }), wvi = lwe(function (e, n) {
        const i = dae(32);
        let r, s, o, a, l, c, u, d;
        i[0] !== e ? ({
          children: r,
          className: s,
          headerVisibility: c,
          collapsible: u,
          collapsed: o,
          defaultCollapsed: d,
          onCollapsedChange: a,
          ...l
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = l, i[6] = c, i[7] = u, i[8] = d) : (r = i[1], s = i[2], o = i[3], a = i[4], l = i[5], c = i[6], u = i[7], d = i[8]);
        const h = c === void 0 ? "visible" : c,
          p = u === void 0 ? !1 : u,
          f = d === void 0 ? !1 : d,
          [g, _] = N7r(f),
          b = o !== void 0,
          y = b ? o : g;
        let S;
        i[9] !== y || i[10] !== p || i[11] !== b || i[12] !== a ? (S = () => {
          if (!p) return;
          const U = !y;
          b || _(U), a?.(U);
        }, i[9] = y, i[10] = p, i[11] = b, i[12] = a, i[13] = S) : S = i[13];
        const k = S;
        let w;
        i[14] !== y || i[15] !== p || i[16] !== k ? (w = {
          collapsible: p,
          collapsed: y,
          toggleCollapsed: k
        }, i[14] = y, i[15] = p, i[16] = k, i[17] = w) : w = i[17];
        const T = w;
        let I;
        i[18] !== s ? (I = yr({
          rootClass: "ui-sidebar-group",
          stylexStyles: [Pwa.marker, Pwa.root],
          className: s
        }), i[18] = s, i[19] = I) : I = i[19];
        const A = I,
          P = p || void 0,
          M = y || void 0;
        let N;
        i[20] !== r || i[21] !== h || i[22] !== l || i[23] !== n || i[24] !== A.className || i[25] !== A.style || i[26] !== P || i[27] !== M ? (N = oC("div", {
          ref: n,
          className: A.className,
          style: A.style,
          "data-sidebar-group": "",
          "data-header-visibility": h,
          "data-collapsible": P,
          "data-collapsed": M,
          ...l,
          children: r
        }), i[20] = r, i[21] = h, i[22] = l, i[23] = n, i[24] = A.className, i[25] = A.style, i[26] = P, i[27] = M, i[28] = N) : N = i[28];
        let O;
        return i[29] !== T || i[30] !== N ? (O = oC(Zwa.Provider, {
          value: T,
          children: N
        }), i[29] = T, i[30] = N, i[31] = O) : O = i[31], O;
      }), F7r = lwe(function (e, n) {
        const i = dae(50),
          {
            children: r,
            className: s,
            actions: o,
            trailingBand: a,
            subline: l,
            subtitle: c,
            onClick: u,
            onMouseDown: d,
            onKeyDown: h,
            ...p
          } = e,
          f = a === void 0 ? "default" : a;
        let g;
        i[0] !== l ? (g = l?.trim(), i[0] = l, i[1] = g) : g = i[1];
        const _ = g,
          b = _ !== void 0 && _.length > 0;
        let y;
        i[2] !== c ? (y = c?.trim(), i[2] = c, i[3] = y) : y = i[3];
        const S = y,
          k = S !== void 0 && S.length > 0,
          w = Wip(),
          T = w?.collapsible ?? !1,
          I = w?.collapsed ?? !1,
          A = xD(),
          P = sHt(),
          N = p["aria-label"] !== void 0 || p["aria-labelledby"] !== void 0 ? void 0 : P,
          O = Lwa(p);
        let U;
        i[4] !== w ? (U = () => {
          w?.toggleCollapsed();
        }, i[4] = w, i[5] = U) : U = i[5];
        const j = U;
        let $;
        i[6] !== w ? ($ = ee => {
          (ee.key === "Enter" || ee.key === " ") && (ee.preventDefault(), w?.toggleCollapsed());
        }, i[6] = w, i[7] = $) : $ = i[7];
        const H = $;
        let W;
        i[8] !== d ? (W = ee => {
          d?.(ee), !ee.defaultPrevented && ee.button === 0 && ee.preventDefault();
        }, i[8] = d, i[9] = W) : W = i[9];
        const z = W;
        let K;
        i[10] !== N || i[11] !== O.control || i[12] !== n ? (K = {
          ref: n,
          "aria-labelledby": N,
          ...O.control
        }, i[10] = N, i[11] = O.control, i[12] = n, i[13] = K) : K = i[13];
        const G = K;
        let Y;
        i[14] !== s ? (Y = yr({
          rootClass: "ui-sidebar-group-label",
          stylexStyles: [owe.marker, owe.root],
          className: s
        }), i[14] = s, i[15] = Y) : Y = i[15];
        const Q = Y;
        let X;
        if (i[16] !== o || i[17] !== r || i[18] !== G || i[19] !== A || i[20] !== j || i[21] !== H || i[22] !== z || i[23] !== b || i[24] !== k || i[25] !== I || i[26] !== T || i[27] !== u || i[28] !== h || i[29] !== O.row || i[30] !== Q.className || i[31] !== Q.style || i[32] !== P || i[33] !== f || i[34] !== _ || i[35] !== S) {
          const ee = yn(owe.trigger),
            te = yn(owe.main, f === "collection" ? owe.mainCollection : null),
            ie = yn(nHt.text, owe.text),
            re = yn(nHt.title),
            se = yn(nHt.inlineSubtitle),
            oe = yn(owe.chevron, A === "rtl" && TMr.root),
            le = yn(owe.subline),
            ce = yn(owe.actions, f === "collection" ? owe.actionsCollection : null),
            ae = Q.className,
            de = Q.style,
            ue = O.row,
            pe = pi("ui-sidebar-group-label-main", te.className),
            me = T || void 0;
          let fe;
          i[37] !== r || i[38] !== P ? (fe = oC("span", {
            id: P,
            className: pi("ui-sidebar-label-row-title ui-sidebar-group-label-title", re.className),
            style: re.style,
            children: r
          }), i[37] = r, i[38] = P, i[39] = fe) : fe = i[39];
          const be = k ? oC("span", {
              className: pi("ui-sidebar-label-row-inline-subtitle ui-sidebar-group-label-inline-subtitle", se.className),
              style: se.style,
              children: S
            }) : null,
            ge = T && oC($t, {
              name: "chevron-down",
              color: "tertiary",
              className: pi("ui-sidebar-group-label-chevron", oe.className),
              style: oe.style,
              "aria-hidden": "true"
            });
          let _e;
          i[40] !== me || i[41] !== fe || i[42] !== be || i[43] !== ge ? (_e = k2e(Jt, {
            size: "sm",
            weight: "regular",
            color: "tertiary",
            rootStyle: owe.textSize,
            className: pi("ui-sidebar-label-row-text ui-sidebar-group-label-text", ie.className),
            style: ie.style,
            "aria-hidden": me,
            children: [fe, be, ge]
          }), i[40] = me, i[41] = fe, i[42] = be, i[43] = ge, i[44] = _e) : _e = i[44];
          const Ee = o && oC("div", {
            className: pi("ui-sidebar-group-label-actions", ce.className),
            style: ce.style,
            role: "presentation",
            onClick: MsS,
            onKeyDown: DsS,
            children: oC(yw, {
              iconButtonIconSize: T7r,
              iconButtonRootStyle: owe.actionButton,
              iconButtonSize: "sm",
              children: o
            })
          });
          let ye;
          i[45] !== te || i[46] !== pe || i[47] !== _e || i[48] !== Ee ? (ye = k2e("div", {
            className: pe,
            style: te.style,
            children: [_e, Ee]
          }), i[45] = te, i[46] = pe, i[47] = _e, i[48] = Ee, i[49] = ye) : ye = i[49], X = k2e("div", {
            className: ae,
            style: de,
            role: T ? void 0 : "group",
            onClick: u,
            onKeyDown: h,
            onMouseDown: z,
            "data-sidebar-group-label": "",
            "data-trailing-band": f === "default" ? void 0 : f,
            "data-collapsible": T || void 0,
            "data-has-subline": b ? !0 : void 0,
            ...ue,
            ...(T ? null : G),
            children: [T ? oC("div", {
              className: pi("ui-sidebar-group-label-trigger", ee.className),
              style: ee.style,
              role: "button",
              tabIndex: 0,
              "aria-expanded": !I,
              onClick: j,
              onKeyDown: H,
              ...G
            }) : null, ye, b ? oC("div", {
              className: pi("ui-sidebar-group-label-subline", le.className),
              style: le.style,
              "aria-hidden": T || void 0,
              children: _
            }) : null]
          }), i[16] = o, i[17] = r, i[18] = G, i[19] = A, i[20] = j, i[21] = H, i[22] = z, i[23] = b, i[24] = k, i[25] = I, i[26] = T, i[27] = u, i[28] = h, i[29] = O.row, i[30] = Q.className, i[31] = Q.style, i[32] = P, i[33] = f, i[34] = _, i[35] = S, i[36] = X;
        } else X = i[36];
        return X;
      }), Cvi = lwe(function (e, n) {
        const i = dae(27);
        let r, s, o, a;
        i[0] !== e ? ({
          children: r,
          className: s,
          style: a,
          ...o
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a) : (r = i[1], s = i[2], o = i[3], a = i[4]);
        const l = Wip();
        if (!l?.collapsible) {
          let f;
          i[5] !== s || i[6] !== a ? (f = yr({
            rootClass: "ui-sidebar-group-content",
            stylexStyles: sip(),
            className: s,
            style: a
          }), i[5] = s, i[6] = a, i[7] = f) : f = i[7];
          const g = f;
          let _;
          return i[8] !== r || i[9] !== o || i[10] !== n || i[11] !== g.className || i[12] !== g.style ? (_ = oC("div", {
            ref: n,
            className: g.className,
            style: g.style,
            ...o,
            children: r
          }), i[8] = r, i[9] = o, i[10] = n, i[11] = g.className, i[12] = g.style, i[13] = _) : _ = i[13], _;
        }
        let c;
        i[14] !== s ? (c = pi("ui-sidebar-group-content", s), i[14] = s, i[15] = c) : c = i[15];
        const u = !l.collapsed;
        let d;
        i[16] === Symbol.for("react.memo_cache_sentinel") ? (d = yn(sip()), i[16] = d) : d = i[16];
        let h;
        i[17] !== r || i[18] !== d ? (h = oC("div", {
          ...d,
          children: r
        }), i[17] = r, i[18] = d, i[19] = h) : h = i[19];
        let p;
        return i[20] !== o || i[21] !== n || i[22] !== a || i[23] !== c || i[24] !== u || i[25] !== h ? (p = oC(Qkn, {
          ...o,
          ref: n,
          className: c,
          expanded: u,
          style: a,
          children: h
        }), i[20] = o, i[21] = n, i[22] = a, i[23] = c, i[24] = u, i[25] = h, i[26] = p) : p = i[26], p;
      }), oHt = lwe(function (e, n) {
        const i = dae(14);
        let r, s, o, a;
        i[0] !== e ? ({
          children: r,
          className: s,
          rootStyle: a,
          ...o
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a) : (r = i[1], s = i[2], o = i[3], a = i[4]);
        let l;
        i[5] !== s || i[6] !== a ? (l = yr({
          rootClass: "ui-sidebar-menu",
          stylexStyles: [oip(), a],
          className: s
        }), i[5] = s, i[6] = a, i[7] = l) : l = i[7];
        const c = l;
        let u;
        return i[8] !== r || i[9] !== o || i[10] !== n || i[11] !== c.className || i[12] !== c.style ? (u = oC("ul", {
          ref: n,
          className: c.className,
          style: c.style,
          ...o,
          children: r
        }), i[8] = r, i[9] = o, i[10] = n, i[11] = c.className, i[12] = c.style, i[13] = u) : u = i[13], u;
      }), Brt = lwe(function (e, n) {
        const i = dae(12);
        let r, s, o;
        i[0] !== e ? ({
          children: r,
          className: s,
          ...o
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        let a;
        i[4] !== s ? (a = yr({
          rootClass: "ui-sidebar-menu-item",
          stylexStyles: Mwa.root,
          className: s
        }), i[4] = s, i[5] = a) : a = i[5];
        const l = a;
        let c;
        return i[6] !== r || i[7] !== o || i[8] !== n || i[9] !== l.className || i[10] !== l.style ? (c = oC("li", {
          ref: n,
          className: l.className,
          style: l.style,
          ...o,
          children: r
        }), i[6] = r, i[7] = o, i[8] = n, i[9] = l.className, i[10] = l.style, i[11] = c) : c = i[11], c;
      }), cwe = lwe(function (e, n) {
        const i = dae(114),
          {
            "aria-busy": r,
            children: s,
            className: o,
            stylexStyles: a,
            interaction: l,
            trailingBand: c,
            tilesetState: u,
            tone: d,
            icon: h,
            statusIcon: p,
            isActive: f,
            isCurrent: g,
            isUnread: _,
            isLoading: b,
            isHighlighted: y,
            description: S,
            descriptionAdornment: k,
            beforeEndIcon: w,
            endIcon: T,
            endIconColor: I,
            actions: A,
            overflowFadeText: P,
            compact: M,
            hideIcon: N,
            reserveIconSpace: O,
            disabled: U,
            itemId: j,
            isEditing: $,
            isRenaming: H,
            onClick: W,
            onKeyDown: z,
            onMouseDown: K,
            ...G
          } = e,
          Y = l === void 0 ? "default" : l,
          Q = c === void 0 ? "default" : c,
          X = u === void 0 ? "default" : u,
          ee = d === void 0 ? "default" : d,
          te = _ === void 0 ? !1 : _,
          ie = b === void 0 ? !1 : b,
          re = M === void 0 ? !1 : M,
          se = N === void 0 ? !1 : N,
          oe = O === void 0 ? !1 : O,
          le = U === void 0 ? !1 : U,
          ce = L7r(null),
          ae = sHt(),
          de = sHt(),
          ue = sHt(),
          pe = sHt(),
          me = sHt(),
          fe = Lwa(G),
          be = !!S && !re,
          ge = be && !ie && !!k,
          _e = G["aria-label"] !== void 0 || G["aria-labelledby"] !== void 0;
        let Ee;
        i[0] !== ue || i[1] !== de || i[2] !== _e || i[3] !== be || i[4] !== ge || i[5] !== ae ? (Ee = _e ? void 0 : [ae, be ? de : null, ge ? ue : null].filter(Boolean).join(" "), i[0] = ue, i[1] = de, i[2] = _e, i[3] = be, i[4] = ge, i[5] = ae, i[6] = Ee) : Ee = i[6];
        const ye = Ee,
          Te = p ? pe : null,
          Ce = w ? me : null;
        let De;
        i[7] !== Te || i[8] !== Ce ? (De = [Te, Ce].filter(Boolean), i[7] = Te, i[8] = Ce, i[9] = De) : De = i[9];
        const Me = De.join(" ") || void 0,
          Fe = sHt();
        let we;
        i[10] !== Fe || i[11] !== j ? (we = () => j ?? Fe, i[10] = Fe, i[11] = j, i[12] = we) : we = i[12];
        const [$e] = N7r(we),
          Le = y !== void 0;
        let qe;
        i[13] !== le || i[14] !== $e || i[15] !== Le ? (qe = {
          disabled: le,
          id: $e,
          isHighlightControlled: Le,
          ref: ce
        }, i[13] = le, i[14] = $e, i[15] = Le, i[16] = qe) : qe = i[16];
        const Ue = hsS(qe),
          Pe = y ?? Ue,
          Oe = !!A,
          Je = !se && (p || h || oe),
          it = $ ?? H ?? !1,
          rt = P !== void 0 && !ie,
          Ke = rHt(P?.label ?? ""),
          nt = rHt(P?.description ?? ""),
          ze = fe.control["aria-haspopup"] !== void 0,
          ct = ze ? null : n;
        let ht;
        i[17] !== ct ? (ht = [ce, ct], i[17] = ct, i[18] = ht) : ht = i[18];
        const xe = H6(ht);
        let lt;
        i[19] !== le || i[20] !== W || i[21] !== z ? (lt = Tt => {
          z?.(Tt), !Tt.defaultPrevented && (le || !Owa(Tt, ce) && (Tt.key === "Enter" || Tt.key === " ") && (Tt.preventDefault(), W?.(Tt)));
        }, i[19] = le, i[20] = W, i[21] = z, i[22] = lt) : lt = i[22];
        const He = lt,
          Ne = !le && !it;
        let tt;
        i[23] !== Ne || i[24] !== K ? (tt = Tt => {
          K?.(Tt), Ne && xip(Tt, ce);
        }, i[23] = Ne, i[24] = K, i[25] = tt) : tt = i[25];
        const ot = tt,
          gt = Y === "static" ? RD.interactionStatic : null,
          pt = X === "default" ? null : RD.tilesetHighlight,
          mt = a?.root;
        let bt;
        i[26] !== o || i[27] !== gt || i[28] !== pt || i[29] !== mt ? (bt = yr({
          rootClass: "ui-button ui-sidebar-menu-button",
          stylexStyles: [RD.marker, RD.root, gt, pt, mt],
          className: o
        }), i[26] = o, i[27] = gt, i[28] = pt, i[29] = mt, i[30] = bt) : bt = i[30];
        const It = bt;
        let Et;
        if (i[31] !== A || i[32] !== r || i[33] !== w || i[34] !== s || i[35] !== re || i[36] !== Me || i[37] !== S || i[38] !== k || i[39] !== ue || i[40] !== nt || i[41] !== de || i[42] !== le || i[43] !== T || i[44] !== I || i[45] !== me || i[46] !== He || i[47] !== ot || i[48] !== Oe || i[49] !== be || i[50] !== ge || i[51] !== h || i[52] !== pe || i[53] !== Y || i[54] !== f || i[55] !== Ne || i[56] !== g || i[57] !== it || i[58] !== Pe || i[59] !== ie || i[60] !== ze || i[61] !== te || i[62] !== Ke || i[63] !== ae || i[64] !== ye || i[65] !== xe || i[66] !== W || i[67] !== fe.control || i[68] !== fe.row || i[69] !== n || i[70] !== oe || i[71] !== It.className || i[72] !== It.style || i[73] !== rt || i[74] !== Je || i[75] !== p || i[76] !== a?.actions || i[77] !== a?.content || i[78] !== a?.end || i[79] !== a?.iconWrapper || i[80] !== a?.label || i[81] !== X || i[82] !== ee || i[83] !== Q) {
          const Tt = yn(zip, RD.trigger),
            Gt = yn(RD.iconWrapper, a?.iconWrapper),
            jt = yn(RD.icon),
            Ft = yn(RD.iconElement),
            Wt = yn(RD.iconPlaceholder),
            nn = yn(RD.statusIcon),
            tn = yn(RD.content, Y === "static" && re ? RD.contentStaticCompact : null, a?.content),
            gn = yn(RD.label, ie && RD.loadingText, ie && RD.loadingLabel, a?.label, rt && iHt()),
            Tn = yn(RD.description, ge && RD.descriptionWithAdornment, ie && RD.loadingText, ie && RD.loadingDescription, rt && iHt());
          let In;
          i[85] === Symbol.for("react.memo_cache_sentinel") ? (In = yn(RD.descriptionRow), i[85] = In) : In = i[85];
          const en = In;
          let wn;
          i[86] === Symbol.for("react.memo_cache_sentinel") ? (wn = yn(RD.descriptionAdornment), i[86] = wn) : wn = i[86];
          const fn = wn,
            xn = yn(RD.end, a?.end),
            di = yn(RD.endIcon),
            Vn = yn(RD.endRest),
            Ti = yn(RD.actions, Q === "collection" ? RD.actionsCollection : null, a?.actions),
            hi = be ? oC(Jt, {
              id: de,
              size: "sm",
              color: ie ? void 0 : "tertiary",
              className: pi("ui-sidebar-menu-button-description", Tn.className),
              ref: rt ? nt : void 0,
              style: Tn.style,
              children: S
            }) : null,
            Ai = It.className,
            Ci = It.style,
            un = fe.row,
            Ln = le ? "presentation" : Ne ? "button" : void 0,
            Jn = Ne ? 0 : void 0,
            Pi = le || void 0,
            Mi = ie ? !0 : r,
            $n = Ne ? ye : void 0,
            Nn = Ne ? Me : void 0,
            Gn = pi("ui-sidebar-menu-button-trigger", Tt.className),
            Ei = Tt.style,
            Pn = fe.control,
            An = Ne && (g ?? f) ? "page" : void 0,
            zn = pi("ui-sidebar-menu-button-content", tn.className),
            kn = tn.style,
            Di = pi("ui-sidebar-menu-button-label", gn.className),
            on = rt ? Ke : void 0;
          let Xt;
          i[87] !== s || i[88] !== gn || i[89] !== ae || i[90] !== Di || i[91] !== on ? (Xt = oC(Jt, {
            id: ae,
            size: "md",
            rootStyle: RD.labelText,
            className: Di,
            ref: on,
            style: gn.style,
            children: s
          }), i[87] = s, i[88] = gn, i[89] = ae, i[90] = Di, i[91] = on, i[92] = Xt) : Xt = i[92];
          let vn;
          i[93] !== k || i[94] !== ue || i[95] !== hi || i[96] !== ge ? (vn = ge ? k2e("div", {
            className: en.className,
            "data-sidebar-menu-button-description-row": "",
            style: en.style,
            children: [hi, oC("span", {
              id: ue,
              className: fn.className,
              "data-sidebar-menu-button-description-adornment": "",
              style: fn.style,
              children: k
            })]
          }) : hi, i[93] = k, i[94] = ue, i[95] = hi, i[96] = ge, i[97] = vn) : vn = i[97];
          let Hn;
          i[98] !== tn || i[99] !== zn || i[100] !== Xt || i[101] !== vn ? (Hn = k2e("div", {
            className: zn,
            style: kn,
            children: [Xt, vn]
          }), i[98] = tn, i[99] = zn, i[100] = Xt, i[101] = vn, i[102] = Hn) : Hn = i[102];
          let Rn;
          i[103] !== xe || i[104] !== fe.control || i[105] !== Ln || i[106] !== Jn || i[107] !== Pi || i[108] !== Mi || i[109] !== $n || i[110] !== Nn || i[111] !== An || i[112] !== Hn ? (Rn = oC("div", {
            ref: xe,
            role: Ln,
            tabIndex: Jn,
            "aria-disabled": Pi,
            "aria-busy": Mi,
            "aria-labelledby": $n,
            "aria-describedby": Nn,
            className: Gn,
            style: Ei,
            "data-sidebar-row-trigger": "",
            ...Pn,
            "aria-current": An,
            children: Hn
          }), i[103] = xe, i[104] = fe.control, i[105] = Ln, i[106] = Jn, i[107] = Pi, i[108] = Mi, i[109] = $n, i[110] = Nn, i[111] = An, i[112] = Hn, i[113] = Rn) : Rn = i[113], Et = k2e("div", {
            ref: ze ? n : void 0,
            className: Ai,
            style: Ci,
            "data-sidebar-menu-button": "",
            "data-variant": "ghost",
            "data-interaction": Y === "default" ? void 0 : Y,
            "data-trailing-band": Q === "default" ? void 0 : Q,
            "data-tileset-state": X === "default" ? void 0 : X,
            "data-tone": ee === "default" ? void 0 : ee,
            "data-active": f || void 0,
            "data-unread": te || void 0,
            "data-loading": ie || void 0,
            "data-highlighted": Pe || void 0,
            "data-has-description": be || void 0,
            "data-has-actions": Oe || void 0,
            "data-compact": re || void 0,
            "data-disabled": le || void 0,
            "data-editing": it || void 0,
            onClick: le ? void 0 : W,
            onKeyDown: He,
            onMouseDown: ot,
            ...un,
            children: [Je && oC("div", {
              id: pe,
              className: pi("ui-sidebar-menu-button-icon-wrapper", Gt.className),
              style: Gt.style,
              children: p ? oC("span", {
                className: pi("ui-sidebar-menu-button-status-icon", nn.className),
                style: nn.style,
                children: p
              }) : typeof h == "string" ? oC($t, {
                name: h,
                "aria-hidden": "true",
                className: pi("ui-sidebar-menu-button-icon", jt.className),
                style: jt.style
              }) : h ? oC("span", {
                "aria-hidden": !0,
                className: pi("ui-sidebar-menu-button-icon", jt.className, Ft.className),
                style: {
                  ...jt.style,
                  ...Ft.style
                },
                children: h
              }) : oe ? oC("span", {
                "aria-hidden": !0,
                className: pi("ui-sidebar-menu-button-icon-placeholder", Wt.className),
                style: Wt.style
              }) : null
            }), Rn, (w || T || A) && k2e("div", {
              className: pi("ui-sidebar-menu-button-end", xn.className),
              style: xn.style,
              children: [(w || T) && k2e("span", {
                id: me,
                className: pi("ui-sidebar-menu-button-end-rest", Vn.className),
                style: Vn.style,
                children: [w, T && oC($t, {
                  name: T,
                  color: I,
                  "aria-hidden": "true",
                  className: pi("ui-sidebar-menu-button-end-icon", di.className),
                  style: di.style
                })]
              }), A && oC("div", {
                className: pi("ui-sidebar-menu-button-actions", Ti.className),
                style: Ti.style,
                role: "presentation",
                onClick: NsS,
                onKeyDown: LsS,
                children: oC(yw, {
                  buttonRootStyle: RD.actionsControl,
                  iconButtonIconSize: T7r,
                  iconButtonRootStyle: RD.actionsControl,
                  iconButtonSize: "sm",
                  iconButtonVariant: "text",
                  children: A
                })
              })]
            })]
          }), i[31] = A, i[32] = r, i[33] = w, i[34] = s, i[35] = re, i[36] = Me, i[37] = S, i[38] = k, i[39] = ue, i[40] = nt, i[41] = de, i[42] = le, i[43] = T, i[44] = I, i[45] = me, i[46] = He, i[47] = ot, i[48] = Oe, i[49] = be, i[50] = ge, i[51] = h, i[52] = pe, i[53] = Y, i[54] = f, i[55] = Ne, i[56] = g, i[57] = it, i[58] = Pe, i[59] = ie, i[60] = ze, i[61] = te, i[62] = Ke, i[63] = ae, i[64] = ye, i[65] = xe, i[66] = W, i[67] = fe.control, i[68] = fe.row, i[69] = n, i[70] = oe, i[71] = It.className, i[72] = It.style, i[73] = rt, i[74] = Je, i[75] = p, i[76] = a?.actions, i[77] = a?.content, i[78] = a?.end, i[79] = a?.iconWrapper, i[80] = a?.label, i[81] = X, i[82] = ee, i[83] = Q, i[84] = Et;
        } else Et = i[84];
        return Et;
      }), rCa = lwe(function (e, n) {
        const i = dae(12);
        let r, s, o;
        i[0] !== e ? ({
          className: r,
          icon: o,
          ...s
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        const a = o === void 0 ? "layout-sidebar-left" : o,
          {
            toggleSidebar: l
          } = Fwa("Sidebar.Trigger");
        let c;
        i[4] !== r ? (c = pi("ui-sidebar-trigger", r), i[4] = r, i[5] = c) : c = i[5];
        let u;
        return i[6] !== a || i[7] !== s || i[8] !== n || i[9] !== c || i[10] !== l ? (u = oC(co, {
          size: "sm",
          ref: n,
          icon: a,
          className: c,
          onClick: l,
          "aria-label": "Toggle sidebar",
          ...s
        }), i[6] = a, i[7] = s, i[8] = n, i[9] = c, i[10] = l, i[11] = u) : u = i[11], u;
      }), Vip = Object.assign(O7r, {
        Root: O7r,
        TopBar: Jwa,
        Header: eCa,
        Footer: tCa,
        Actions: nCa,
        Content: iCa,
        Group: wvi,
        GroupLabel: F7r,
        GroupContent: Cvi,
        Section: Gwa,
        SectionHead: qwa,
        SectionContent: zwa,
        NestedRows: Vwa,
        Menu: oHt,
        MenuItem: Brt,
        MenuButton: cwe,
        Separator: qip,
        Trigger: rCa,
        EnvironmentIndicator: Gip
      });
    }
  });