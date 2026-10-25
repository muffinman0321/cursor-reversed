var dJl,
  xNs,
  ANs,
  hJl,
  pJl,
  mJl,
  gJl,
  fJl,
  vJl,
  _Jl,
  bJl,
  yJl,
  SJl,
  RNs,
  kJl,
  jHf,
  VHf = W({
    "Sidebar.js"() {
      "use strict";

      I(), G5(), Ac(), yNs(), pF(), mw(), ifs(), Tf(), Tyt(), WQl(), VQl(), QQl(), cHf(), gHf(), xHf(), JU(), yh(), xM(), aMi(), RM(), ip(), PHf(), dJl = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, xNs = LHf(null), ANs = Ede(function (t, n) {
        const i = NX(55);
        let r, s, o, a, c, l, u, h, p, g, f, v;
        i[0] !== t ? ({
          children: r,
          className: s,
          surface: h,
          side: p,
          width: g,
          collapsedWidth: f,
          resizable: v,
          minWidth: a,
          maxWidth: o,
          onWidthChange: c,
          style: u,
          ...l
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = c, i[6] = l, i[7] = u, i[8] = h, i[9] = p, i[10] = g, i[11] = f, i[12] = v) : (r = i[1], s = i[2], o = i[3], a = i[4], c = i[5], l = i[6], u = i[7], h = i[8], p = i[9], g = i[10], f = i[11], v = i[12]);
        const b = h === void 0 ? "default" : h,
          y = p === void 0 ? "left" : p,
          w = g === void 0 ? 180 : g,
          E = f === void 0 ? 48 : f,
          x = v === void 0 ? !1 : v,
          {
            state: A
          } = JQl("Sidebar.Root"),
          M = IM(),
          [D, L] = MFi(null),
          [O, F] = MFi(!1),
          H = DFi(null),
          B = DFi(null);
        let G;
        i[13] !== D || i[14] !== w ? (G = D ?? INs(w, 180), i[13] = D, i[14] = w, i[15] = G) : G = i[15];
        const j = G;
        let q, z;
        i[16] === Symbol.for("react.memo_cache_sentinel") ? (q = () => () => {
          B.current?.();
        }, z = [], i[16] = q, i[17] = z) : (q = i[16], z = i[17]), OHf(q, z);
        let Y;
        i[18] !== j || i[19] !== M || i[20] !== o || i[21] !== a || i[22] !== c || i[23] !== x || i[24] !== y || i[25] !== A ? (Y = pe => {
          if (!x || A === "collapsed") return;
          pe.preventDefault(), F(!0);
          const fe = pe.clientX,
            me = j,
            Ce = INs(a, 100),
            ye = INs(o, 600),
            ke = Ke => {
              const qe = G$f(Ke.clientX - fe, M),
                je = y === "left" ? qe : -qe;
              let it = me + je;
              it = Math.max(Ce, Math.min(ye, it)), L(it), c?.(it);
            },
            Re = () => {
              F(!1), document.removeEventListener("mousemove", ke), document.removeEventListener("mouseup", Ne), document.body.style.cursor = "", document.body.style.userSelect = "", B.current = null;
            },
            Ne = () => {
              Re();
            };
          document.addEventListener("mousemove", ke), document.addEventListener("mouseup", Ne), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", B.current = Re;
        }, i[18] = j, i[19] = M, i[20] = o, i[21] = a, i[22] = c, i[23] = x, i[24] = y, i[25] = A, i[26] = Y) : Y = i[26];
        const Z = Y;
        let X;
        i[27] !== n ? (X = [H, n], i[27] = n, i[28] = X) : X = i[28];
        const K = sq(X),
          Q = `${j}px`,
          te = typeof E == "number" ? `${E}px` : E;
        let ee;
        if (i[29] !== s || i[30] !== o || i[31] !== a || i[32] !== u || i[33] !== b || i[34] !== Q || i[35] !== te) {
          const pe = {
            "--sidebar-width": Q,
            "--sidebar-width-collapsed": te,
            ...(a !== void 0 && {
              "--sidebar-min-width": typeof a == "number" ? `${a}px` : a
            }),
            ...(o !== void 0 && {
              "--sidebar-max-width": typeof o == "number" ? `${o}px` : o
            })
          };
          ee = qr({
            rootClass: "ui-sidebar",
            stylexStyles: j$f({
              surface: b
            }),
            className: s,
            style: {
              ...pe,
              ...u
            }
          }), i[29] = s, i[30] = o, i[31] = a, i[32] = u, i[33] = b, i[34] = Q, i[35] = te, i[36] = ee;
        } else ee = i[36];
        const ne = ee,
          oe = b === "default" ? void 0 : b,
          ce = x || void 0,
          le = O || void 0;
        let ue;
        i[37] !== j || i[38] !== Z || i[39] !== x || i[40] !== y || i[41] !== A ? (ue = x && A !== "collapsed" && yk(FHf, {
          side: y,
          currentWidth: j,
          onMouseDown: Z
        }), i[37] = j, i[38] = Z, i[39] = x, i[40] = y, i[41] = A, i[42] = ue) : ue = i[42];
        let de;
        return i[43] !== r || i[44] !== K || i[45] !== l || i[46] !== y || i[47] !== ne.className || i[48] !== ne.style || i[49] !== A || i[50] !== oe || i[51] !== ce || i[52] !== le || i[53] !== ue ? (de = R_e("nav", {
          ref: K,
          className: ne.className,
          "data-sidebar-root": "",
          "data-surface": oe,
          "data-state": A,
          "data-side": y,
          "data-resizable": ce,
          "data-resizing": le,
          style: ne.style,
          ...l,
          children: [r, ue]
        }), i[43] = r, i[44] = K, i[45] = l, i[46] = y, i[47] = ne.className, i[48] = ne.style, i[49] = A, i[50] = oe, i[51] = ce, i[52] = le, i[53] = ue, i[54] = de) : de = i[54], de;
      }), hJl = Ede(function (t, n) {
        const i = NX(36);
        let r, s, o, a, c, l;
        i[0] !== t ? ({
          children: r,
          className: s,
          layout: a,
          hasTrafficLights: c,
          iconButtonsPosition: l,
          ...o
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = c, i[6] = l) : (r = i[1], s = i[2], o = i[3], a = i[4], c = i[5], l = i[6]);
        const u = a === void 0 ? "default" : a,
          h = c === void 0 ? !1 : c,
          p = l === void 0 ? "left" : l;
        let g;
        i[7] !== s ? (g = qr({
          rootClass: "ui-sidebar-top-bar",
          stylexStyles: VQe.root,
          className: s
        }), i[7] = s, i[8] = g) : g = i[8];
        const f = g;
        let v, b, y, w, E, x, A, M, D;
        if (i[9] !== r || i[10] !== h || i[11] !== p || i[12] !== u || i[13] !== o || i[14] !== n || i[15] !== f.className || i[16] !== f.style) {
          const O = Pn(VQe.trafficLightsSpacer),
            F = Pn(VQe.icons, u === "fill" ? VQe.iconsFill : null, h && p === "left" ? VQe.iconsLeftWithTrafficLights : null, p === "right" ? VQe.iconsRight : null);
          E = n, x = f.className, A = f.style, M = u === "default" ? void 0 : u, D = h || void 0, v = p, b = o, y = h && yk("div", {
            className: ri("ui-sidebar-traffic-lights-spacer", O.className),
            style: O.style,
            "aria-hidden": "true"
          }), w = r && yk("div", {
            className: ri("ui-sidebar-top-bar-icons", F.className),
            style: F.style,
            children: r
          }), i[9] = r, i[10] = h, i[11] = p, i[12] = u, i[13] = o, i[14] = n, i[15] = f.className, i[16] = f.style, i[17] = v, i[18] = b, i[19] = y, i[20] = w, i[21] = E, i[22] = x, i[23] = A, i[24] = M, i[25] = D;
        } else v = i[17], b = i[18], y = i[19], w = i[20], E = i[21], x = i[22], A = i[23], M = i[24], D = i[25];
        let L;
        return i[26] !== v || i[27] !== b || i[28] !== y || i[29] !== w || i[30] !== E || i[31] !== x || i[32] !== A || i[33] !== M || i[34] !== D ? (L = R_e("div", {
          ref: E,
          className: x,
          style: A,
          "data-layout": M,
          "data-traffic-lights": D,
          "data-icons-position": v,
          ...b,
          children: [y, w]
        }), i[26] = v, i[27] = b, i[28] = y, i[29] = w, i[30] = E, i[31] = x, i[32] = A, i[33] = M, i[34] = D, i[35] = L) : L = i[35], L;
      }), pJl = Ede(function (t, n) {
        const i = NX(31);
        let r, s, o, a, c, l, u, h;
        i[0] !== t ? ({
          children: r,
          className: s,
          region: c,
          showScrolledDivider: l,
          hasTrafficLights: u,
          iconButtons: o,
          iconButtonsPosition: h,
          ...a
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = c, i[6] = l, i[7] = u, i[8] = h) : (r = i[1], s = i[2], o = i[3], a = i[4], c = i[5], l = i[6], u = i[7], h = i[8]);
        const p = c === void 0 ? "default" : c,
          g = l === void 0 ? !0 : l,
          f = u === void 0 ? !1 : u,
          v = h === void 0 ? "right" : h,
          b = p === "actions",
          y = f ? xyt.trafficLights : null,
          w = b ? xyt.regionActions : null,
          E = b && !g ? xyt.regionActionsNoScrolledDivider : null;
        let x;
        i[9] !== s || i[10] !== y || i[11] !== w || i[12] !== E ? (x = qr({
          rootClass: "ui-sidebar-header",
          stylexStyles: [xyt.root, y, w, E],
          className: s
        }), i[9] = s, i[10] = y, i[11] = w, i[12] = E, i[13] = x) : x = i[13];
        const A = x;
        let M;
        if (i[14] !== r || i[15] !== f || i[16] !== o || i[17] !== v || i[18] !== b || i[19] !== a || i[20] !== n || i[21] !== p || i[22] !== A.className || i[23] !== A.style || i[24] !== g) {
          const D = Pn(VQe.trafficLightsSpacer),
            L = Pn(xyt.icons),
            O = Pn(xyt.content);
          let F;
          i[26] !== r || i[27] !== b ? (F = b ? yk(LI, {
            buttonFullWidth: !0,
            children: r
          }) : r, i[26] = r, i[27] = b, i[28] = F) : F = i[28];
          let H;
          i[29] !== F ? (H = yk("div", {
            className: ri("ui-sidebar-header-content", O.className),
            style: O.style,
            children: F
          }), i[29] = F, i[30] = H) : H = i[30], M = R_e("div", {
            ref: n,
            className: A.className,
            style: A.style,
            "data-region": p,
            "data-show-scrolled-divider": g || void 0,
            "data-traffic-lights": f || void 0,
            "data-icons-position": v,
            ...a,
            children: [f && yk("div", {
              className: ri("ui-sidebar-traffic-lights-spacer", D.className),
              style: D.style,
              "aria-hidden": "true"
            }), o && v === "left" && yk("div", {
              className: ri("ui-sidebar-header-icons", L.className),
              style: L.style,
              children: o
            }), H, o && v === "right" && yk("div", {
              className: ri("ui-sidebar-header-icons", L.className),
              style: L.style,
              children: o
            })]
          }), i[14] = r, i[15] = f, i[16] = o, i[17] = v, i[18] = b, i[19] = a, i[20] = n, i[21] = p, i[22] = A.className, i[23] = A.style, i[24] = g, i[25] = M;
        } else M = i[25];
        return M;
      }), mJl = Ede(function (t, n) {
        const i = NX(12);
        let r, s, o;
        i[0] !== t ? ({
          children: r,
          className: s,
          ...o
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        let a;
        i[4] !== s ? (a = qr({
          rootClass: "ui-sidebar-footer",
          stylexStyles: Y$f(),
          className: s
        }), i[4] = s, i[5] = a) : a = i[5];
        const c = a;
        let l;
        return i[6] !== r || i[7] !== o || i[8] !== n || i[9] !== c.className || i[10] !== c.style ? (l = yk("div", {
          ref: n,
          className: c.className,
          style: c.style,
          ...o,
          children: r
        }), i[6] = r, i[7] = o, i[8] = n, i[9] = c.className, i[10] = c.style, i[11] = l) : l = i[11], l;
      }), gJl = Ede(function (t, n) {
        const i = NX(14);
        let r, s, o;
        i[0] !== t ? ({
          children: r,
          className: s,
          ...o
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        let a;
        i[4] !== s ? (a = qr({
          rootClass: "ui-sidebar-actions",
          stylexStyles: V$f(),
          className: s
        }), i[4] = s, i[5] = a) : a = i[5];
        const c = a;
        let l;
        i[6] !== r ? (l = yk(LI, {
          buttonFullWidth: !0,
          children: r
        }), i[6] = r, i[7] = l) : l = i[7];
        let u;
        return i[8] !== o || i[9] !== n || i[10] !== c.className || i[11] !== c.style || i[12] !== l ? (u = yk("div", {
          ref: n,
          className: c.className,
          style: c.style,
          ...o,
          children: l
        }), i[8] = o, i[9] = n, i[10] = c.className, i[11] = c.style, i[12] = l, i[13] = u) : u = i[13], u;
      }), fJl = Ede(function (t, n) {
        const i = NX(36),
          {
            children: r,
            className: s,
            onKeyDown: o,
            onScrollStateChange: a,
            topFadeSize: c,
            bottomFadeSize: l,
            topFadeStartOpacity: u,
            bottomFadeStartOpacity: h
          } = t,
          p = hHf(),
          g = DFi(null);
        let f;
        i[0] !== p || i[1] !== o ? (f = j => {
          o?.(j), j.defaultPrevented || p?.handleNavigationKeyDown(j);
        }, i[0] = p, i[1] = o, i[2] = f) : f = i[2];
        const v = f;
        let b;
        i[3] !== n ? (b = j => {
          g.current = j, typeof n == "function" ? n(j) : n && (n.current = j);
        }, i[3] = n, i[4] = b) : b = i[4];
        const y = b;
        let w;
        i[5] !== a ? (w = j => {
          const q = (g.current?.getScrollPosition().scrollTop ?? 0) > 0,
            z = g.current?.rootElement?.closest(".ui-sidebar");
          if (z) {
            const Y = z.hasAttribute("data-content-scrolled");
            !q && Y ? z.removeAttribute("data-content-scrolled") : q && !Y && (z.dataset.contentScrolled = "true");
          }
          a?.(j);
        }, i[5] = a, i[6] = w) : w = i[6];
        const E = w;
        let x;
        i[7] !== s ? (x = qr({
          rootClass: "ui-sidebar-content",
          stylexStyles: q$f(),
          className: s
        }), i[7] = s, i[8] = x) : x = i[8];
        const A = x;
        let M, D, L, O, F, H, B;
        if (i[9] !== l || i[10] !== h || i[11] !== A.className || i[12] !== y || i[13] !== c) {
          const j = c === void 0 && l === void 0 ? null : {
            topPx: c ?? u4e,
            bottomPx: l ?? u4e
          };
          M = n0, L = y, O = l, F = h, H = A.className, i[21] === Symbol.for("react.memo_cache_sentinel") ? (B = K$f(), i[21] = B) : B = i[21], D = z$f(j), i[9] = l, i[10] = h, i[11] = A.className, i[12] = y, i[13] = c, i[14] = M, i[15] = D, i[16] = L, i[17] = O, i[18] = F, i[19] = H, i[20] = B;
        } else M = i[14], D = i[15], L = i[16], O = i[17], F = i[18], H = i[19], B = i[20];
        let G;
        return i[22] !== M || i[23] !== r || i[24] !== v || i[25] !== E || i[26] !== A.style || i[27] !== D || i[28] !== L || i[29] !== O || i[30] !== F || i[31] !== H || i[32] !== B || i[33] !== c || i[34] !== u ? (G = yk(M, {
          ref: L,
          bottomFadeSize: O,
          bottomFadeStartOpacity: F,
          className: H,
          contentStyle: B,
          viewportStyle: D,
          style: A.style,
          topFadeSize: c,
          topFadeStartOpacity: u,
          onKeyDown: v,
          onScrollStateChange: E,
          children: r
        }), i[22] = M, i[23] = r, i[24] = v, i[25] = E, i[26] = A.style, i[27] = D, i[28] = L, i[29] = O, i[30] = F, i[31] = H, i[32] = B, i[33] = c, i[34] = u, i[35] = G) : G = i[35], G;
      }), vJl = Ede(function (t, n) {
        const i = NX(32);
        let r, s, o, a, c, l, u, h;
        i[0] !== t ? ({
          children: r,
          className: s,
          headerVisibility: l,
          collapsible: u,
          collapsed: o,
          defaultCollapsed: h,
          onCollapsedChange: a,
          ...c
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = c, i[6] = l, i[7] = u, i[8] = h) : (r = i[1], s = i[2], o = i[3], a = i[4], c = i[5], l = i[6], u = i[7], h = i[8]);
        const p = l === void 0 ? "visible" : l,
          g = u === void 0 ? !1 : u,
          f = h === void 0 ? !1 : h,
          [v, b] = MFi(f),
          y = o !== void 0,
          w = y ? o : v;
        let E;
        i[9] !== w || i[10] !== g || i[11] !== y || i[12] !== a ? (E = () => {
          if (!g) return;
          const G = !w;
          y || b(G), a?.(G);
        }, i[9] = w, i[10] = g, i[11] = y, i[12] = a, i[13] = E) : E = i[13];
        const x = E;
        let A;
        i[14] !== w || i[15] !== g || i[16] !== x ? (A = {
          collapsible: g,
          collapsed: w,
          toggleCollapsed: x
        }, i[14] = w, i[15] = g, i[16] = x, i[17] = A) : A = i[17];
        const M = A;
        let D;
        i[18] !== s ? (D = qr({
          rootClass: "ui-sidebar-group",
          stylexStyles: [kNs.marker, kNs.root],
          className: s
        }), i[18] = s, i[19] = D) : D = i[19];
        const L = D,
          O = g || void 0,
          F = w || void 0;
        let H;
        i[20] !== r || i[21] !== p || i[22] !== c || i[23] !== n || i[24] !== L.className || i[25] !== L.style || i[26] !== O || i[27] !== F ? (H = yk("div", {
          ref: n,
          className: L.className,
          style: L.style,
          "data-sidebar-group": "",
          "data-header-visibility": p,
          "data-collapsible": O,
          "data-collapsed": F,
          ...c,
          children: r
        }), i[20] = r, i[21] = p, i[22] = c, i[23] = n, i[24] = L.className, i[25] = L.style, i[26] = O, i[27] = F, i[28] = H) : H = i[28];
        let B;
        return i[29] !== M || i[30] !== H ? (B = yk(xNs.Provider, {
          value: M,
          children: H
        }), i[29] = M, i[30] = H, i[31] = B) : B = i[31], B;
      }), _Jl = Ede(function (t, n) {
        const i = NX(50),
          {
            children: r,
            className: s,
            actions: o,
            trailingBand: a,
            subline: c,
            subtitle: l,
            onClick: u,
            onMouseDown: h,
            onKeyDown: p,
            ...g
          } = t,
          f = a === void 0 ? "default" : a;
        let v;
        i[0] !== c ? (v = c?.trim(), i[0] = c, i[1] = v) : v = i[1];
        const b = v,
          y = b !== void 0 && b.length > 0;
        let w;
        i[2] !== l ? (w = l?.trim(), i[2] = l, i[3] = w) : w = i[3];
        const E = w,
          x = E !== void 0 && E.length > 0,
          A = uJl(),
          M = A?.collapsible ?? !1,
          D = A?.collapsed ?? !1,
          L = IM(),
          O = Pyt(),
          H = g["aria-label"] !== void 0 || g["aria-labelledby"] !== void 0 ? void 0 : O,
          B = wNs(g);
        let G;
        i[4] !== A ? (G = () => {
          A?.toggleCollapsed();
        }, i[4] = A, i[5] = G) : G = i[5];
        const j = G;
        let q;
        i[6] !== A ? (q = ne => {
          (ne.key === "Enter" || ne.key === " ") && (ne.preventDefault(), A?.toggleCollapsed());
        }, i[6] = A, i[7] = q) : q = i[7];
        const z = q;
        let Y;
        i[8] !== h ? (Y = ne => {
          h?.(ne), !ne.defaultPrevented && ne.button === 0 && ne.preventDefault();
        }, i[8] = h, i[9] = Y) : Y = i[9];
        const Z = Y;
        let X;
        i[10] !== H || i[11] !== B.control || i[12] !== n ? (X = {
          ref: n,
          "aria-labelledby": H,
          ...B.control
        }, i[10] = H, i[11] = B.control, i[12] = n, i[13] = X) : X = i[13];
        const K = X;
        let Q;
        i[14] !== s ? (Q = qr({
          rootClass: "ui-sidebar-group-label",
          stylexStyles: [Cde.marker, Cde.root],
          className: s
        }), i[14] = s, i[15] = Q) : Q = i[15];
        const te = Q;
        let ee;
        if (i[16] !== o || i[17] !== r || i[18] !== K || i[19] !== L || i[20] !== j || i[21] !== z || i[22] !== Z || i[23] !== y || i[24] !== x || i[25] !== D || i[26] !== M || i[27] !== u || i[28] !== p || i[29] !== B.row || i[30] !== te.className || i[31] !== te.style || i[32] !== O || i[33] !== f || i[34] !== b || i[35] !== E) {
          const ne = Pn(Cde.trigger),
            oe = Pn(Cde.main, f === "collection" ? Cde.mainCollection : null),
            ce = Pn(Dyt.text, Cde.text),
            le = Pn(Dyt.title),
            ue = Pn(Dyt.inlineSubtitle),
            de = Pn(Cde.chevron, L === "rtl" && zEi.root),
            pe = Pn(Cde.subline),
            fe = Pn(Cde.actions, f === "collection" ? Cde.actionsCollection : null),
            me = te.className,
            Ce = te.style,
            ye = B.row,
            ke = ri("ui-sidebar-group-label-main", oe.className),
            Re = M || void 0;
          let Ne;
          i[37] !== r || i[38] !== O ? (Ne = yk("span", {
            id: O,
            className: ri("ui-sidebar-label-row-title ui-sidebar-group-label-title", le.className),
            style: le.style,
            children: r
          }), i[37] = r, i[38] = O, i[39] = Ne) : Ne = i[39];
          const Ke = x ? yk("span", {
              className: ri("ui-sidebar-label-row-inline-subtitle ui-sidebar-group-label-inline-subtitle", ue.className),
              style: ue.style,
              children: E
            }) : null,
            qe = M && yk(ki, {
              name: "chevron-down",
              color: "tertiary",
              className: ri("ui-sidebar-group-label-chevron", de.className),
              style: de.style,
              "aria-hidden": "true"
            });
          let je;
          i[40] !== Re || i[41] !== Ne || i[42] !== Ke || i[43] !== qe ? (je = R_e($s, {
            size: "sm",
            weight: "regular",
            color: "tertiary",
            rootStyle: Cde.textSize,
            className: ri("ui-sidebar-label-row-text ui-sidebar-group-label-text", ce.className),
            style: ce.style,
            "aria-hidden": Re,
            children: [Ne, Ke, qe]
          }), i[40] = Re, i[41] = Ne, i[42] = Ke, i[43] = qe, i[44] = je) : je = i[44];
          const it = o && yk("div", {
            className: ri("ui-sidebar-group-label-actions", fe.className),
            style: fe.style,
            role: "presentation",
            onClick: $Hf,
            onKeyDown: HHf,
            children: yk(LI, {
              iconButtonIconSize: CFi,
              iconButtonRootStyle: Cde.actionButton,
              iconButtonSize: "sm",
              children: o
            })
          });
          let Ge;
          i[45] !== oe || i[46] !== ke || i[47] !== je || i[48] !== it ? (Ge = R_e("div", {
            className: ke,
            style: oe.style,
            children: [je, it]
          }), i[45] = oe, i[46] = ke, i[47] = je, i[48] = it, i[49] = Ge) : Ge = i[49], ee = R_e("div", {
            className: me,
            style: Ce,
            role: M ? void 0 : "group",
            onClick: u,
            onKeyDown: p,
            onMouseDown: Z,
            "data-sidebar-group-label": "",
            "data-trailing-band": f === "default" ? void 0 : f,
            "data-collapsible": M || void 0,
            "data-has-subline": y ? !0 : void 0,
            ...ye,
            ...(M ? null : K),
            children: [M ? yk("div", {
              className: ri("ui-sidebar-group-label-trigger", ne.className),
              style: ne.style,
              role: "button",
              tabIndex: 0,
              "aria-expanded": !D,
              onClick: j,
              onKeyDown: z,
              ...K
            }) : null, Ge, y ? yk("div", {
              className: ri("ui-sidebar-group-label-subline", pe.className),
              style: pe.style,
              "aria-hidden": M || void 0,
              children: b
            }) : null]
          }), i[16] = o, i[17] = r, i[18] = K, i[19] = L, i[20] = j, i[21] = z, i[22] = Z, i[23] = y, i[24] = x, i[25] = D, i[26] = M, i[27] = u, i[28] = p, i[29] = B.row, i[30] = te.className, i[31] = te.style, i[32] = O, i[33] = f, i[34] = b, i[35] = E, i[36] = ee;
        } else ee = i[36];
        return ee;
      }), bJl = Ede(function (t, n) {
        const i = NX(27);
        let r, s, o, a;
        i[0] !== t ? ({
          children: r,
          className: s,
          style: a,
          ...o
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o, i[4] = a) : (r = i[1], s = i[2], o = i[3], a = i[4]);
        const c = uJl();
        if (!c?.collapsible) {
          let f;
          i[5] !== s || i[6] !== a ? (f = qr({
            rootClass: "ui-sidebar-group-content",
            stylexStyles: TQl(),
            className: s,
            style: a
          }), i[5] = s, i[6] = a, i[7] = f) : f = i[7];
          const v = f;
          let b;
          return i[8] !== r || i[9] !== o || i[10] !== n || i[11] !== v.className || i[12] !== v.style ? (b = yk("div", {
            ref: n,
            className: v.className,
            style: v.style,
            ...o,
            children: r
          }), i[8] = r, i[9] = o, i[10] = n, i[11] = v.className, i[12] = v.style, i[13] = b) : b = i[13], b;
        }
        let l;
        i[14] !== s ? (l = ri("ui-sidebar-group-content", s), i[14] = s, i[15] = l) : l = i[15];
        const u = !c.collapsed;
        let h;
        i[16] === Symbol.for("react.memo_cache_sentinel") ? (h = Pn(TQl()), i[16] = h) : h = i[16];
        let p;
        i[17] !== r || i[18] !== h ? (p = yk("div", {
          ...h,
          children: r
        }), i[17] = r, i[18] = h, i[19] = p) : p = i[19];
        let g;
        return i[20] !== o || i[21] !== n || i[22] !== a || i[23] !== l || i[24] !== u || i[25] !== p ? (g = yk(GQl, {
          ...o,
          ref: n,
          className: l,
          expanded: u,
          style: a,
          children: p
        }), i[20] = o, i[21] = n, i[22] = a, i[23] = l, i[24] = u, i[25] = p, i[26] = g) : g = i[26], g;
      }), yJl = Ede(function (t, n) {
        const i = NX(14);
        let r, s, o, a;
        i[0] !== t ? ({
          children: r,
          className: s,
          rootStyle: a,
          ...o
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o, i[4] = a) : (r = i[1], s = i[2], o = i[3], a = i[4]);
        let c;
        i[5] !== s || i[6] !== a ? (c = qr({
          rootClass: "ui-sidebar-menu",
          stylexStyles: [Q$f(), a],
          className: s
        }), i[5] = s, i[6] = a, i[7] = c) : c = i[7];
        const l = c;
        let u;
        return i[8] !== r || i[9] !== o || i[10] !== n || i[11] !== l.className || i[12] !== l.style ? (u = yk("ul", {
          ref: n,
          className: l.className,
          style: l.style,
          ...o,
          children: r
        }), i[8] = r, i[9] = o, i[10] = n, i[11] = l.className, i[12] = l.style, i[13] = u) : u = i[13], u;
      }), SJl = Ede(function (t, n) {
        const i = NX(12);
        let r, s, o;
        i[0] !== t ? ({
          children: r,
          className: s,
          ...o
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        let a;
        i[4] !== s ? (a = qr({
          rootClass: "ui-sidebar-menu-item",
          stylexStyles: HQl.root,
          className: s
        }), i[4] = s, i[5] = a) : a = i[5];
        const c = a;
        let l;
        return i[6] !== r || i[7] !== o || i[8] !== n || i[9] !== c.className || i[10] !== c.style ? (l = yk("li", {
          ref: n,
          className: c.className,
          style: c.style,
          ...o,
          children: r
        }), i[6] = r, i[7] = o, i[8] = n, i[9] = c.className, i[10] = c.style, i[11] = l) : l = i[11], l;
      }), RNs = Ede(function (t, n) {
        const i = NX(114),
          {
            "aria-busy": r,
            children: s,
            className: o,
            stylexStyles: a,
            interaction: c,
            trailingBand: l,
            tilesetState: u,
            tone: h,
            icon: p,
            statusIcon: g,
            isActive: f,
            isCurrent: v,
            isUnread: b,
            isLoading: y,
            isHighlighted: w,
            description: E,
            descriptionAdornment: x,
            beforeEndIcon: A,
            endIcon: M,
            endIconColor: D,
            actions: L,
            overflowFadeText: O,
            compact: F,
            hideIcon: H,
            reserveIconSpace: B,
            disabled: G,
            itemId: j,
            isEditing: q,
            isRenaming: z,
            onClick: Y,
            onKeyDown: Z,
            onMouseDown: X,
            ...K
          } = t,
          Q = c === void 0 ? "default" : c,
          te = l === void 0 ? "default" : l,
          ee = u === void 0 ? "default" : u,
          ne = h === void 0 ? "default" : h,
          oe = b === void 0 ? !1 : b,
          ce = y === void 0 ? !1 : y,
          le = F === void 0 ? !1 : F,
          ue = H === void 0 ? !1 : H,
          de = B === void 0 ? !1 : B,
          pe = G === void 0 ? !1 : G,
          fe = DFi(null),
          me = Pyt(),
          Ce = Pyt(),
          ye = Pyt(),
          ke = Pyt(),
          Re = Pyt(),
          Ne = wNs(K),
          Ke = !!E && !le,
          qe = Ke && !ce && !!x,
          je = K["aria-label"] !== void 0 || K["aria-labelledby"] !== void 0;
        let it;
        i[0] !== ye || i[1] !== Ce || i[2] !== je || i[3] !== Ke || i[4] !== qe || i[5] !== me ? (it = je ? void 0 : [me, Ke ? Ce : null, qe ? ye : null].filter(Boolean).join(" "), i[0] = ye, i[1] = Ce, i[2] = je, i[3] = Ke, i[4] = qe, i[5] = me, i[6] = it) : it = i[6];
        const Ge = it,
          Xe = g ? ke : null,
          Be = A ? Re : null;
        let dt;
        i[7] !== Xe || i[8] !== Be ? (dt = [Xe, Be].filter(Boolean), i[7] = Xe, i[8] = Be, i[9] = dt) : dt = i[9];
        const Qe = dt.join(" ") || void 0,
          lt = Pyt();
        let xe;
        i[10] !== lt || i[11] !== j ? (xe = () => j ?? lt, i[10] = lt, i[11] = j, i[12] = xe) : xe = i[12];
        const [rt] = MFi(xe),
          Ue = w !== void 0;
        let mt;
        i[13] !== pe || i[14] !== rt || i[15] !== Ue ? (mt = {
          disabled: pe,
          id: rt,
          isHighlightControlled: Ue,
          ref: fe
        }, i[13] = pe, i[14] = rt, i[15] = Ue, i[16] = mt) : mt = i[16];
        const at = mHf(mt),
          Je = w ?? at,
          ht = !!L,
          Ot = !ue && (g || p || de),
          Tt = q ?? z ?? !1,
          Wt = O !== void 0 && !ce,
          Ht = cJl(O?.label ?? ""),
          Pt = cJl(O?.description ?? ""),
          Kt = Ne.control["aria-haspopup"] !== void 0,
          gt = Kt ? null : n;
        let st;
        i[17] !== gt ? (st = [fe, gt], i[17] = gt, i[18] = st) : st = i[18];
        const tt = sq(st);
        let St;
        i[19] !== pe || i[20] !== Y || i[21] !== Z ? (St = Ln => {
          Z?.(Ln), !Ln.defaultPrevented && (pe || !CNs(Ln, fe) && (Ln.key === "Enter" || Ln.key === " ") && (Ln.preventDefault(), Y?.(Ln)));
        }, i[19] = pe, i[20] = Y, i[21] = Z, i[22] = St) : St = i[22];
        const kt = St,
          bt = !pe && !Tt;
        let Bt;
        i[23] !== bt || i[24] !== X ? (Bt = Ln => {
          X?.(Ln), bt && ZQl(Ln, fe);
        }, i[23] = bt, i[24] = X, i[25] = Bt) : Bt = i[25];
        const Xt = Bt,
          tn = Q === "static" ? RR.interactionStatic : null,
          ln = ee === "default" ? null : RR.tilesetHighlight,
          an = a?.root;
        let pn;
        i[26] !== o || i[27] !== tn || i[28] !== ln || i[29] !== an ? (pn = qr({
          rootClass: "ui-button ui-sidebar-menu-button",
          stylexStyles: [RR.marker, RR.root, tn, ln, an],
          className: o
        }), i[26] = o, i[27] = tn, i[28] = ln, i[29] = an, i[30] = pn) : pn = i[30];
        const In = pn;
        let Nn;
        if (i[31] !== L || i[32] !== r || i[33] !== A || i[34] !== s || i[35] !== le || i[36] !== Qe || i[37] !== E || i[38] !== x || i[39] !== ye || i[40] !== Pt || i[41] !== Ce || i[42] !== pe || i[43] !== M || i[44] !== D || i[45] !== Re || i[46] !== kt || i[47] !== Xt || i[48] !== ht || i[49] !== Ke || i[50] !== qe || i[51] !== p || i[52] !== ke || i[53] !== Q || i[54] !== f || i[55] !== bt || i[56] !== v || i[57] !== Tt || i[58] !== Je || i[59] !== ce || i[60] !== Kt || i[61] !== oe || i[62] !== Ht || i[63] !== me || i[64] !== Ge || i[65] !== tt || i[66] !== Y || i[67] !== Ne.control || i[68] !== Ne.row || i[69] !== n || i[70] !== de || i[71] !== In.className || i[72] !== In.style || i[73] !== Wt || i[74] !== Ot || i[75] !== g || i[76] !== a?.actions || i[77] !== a?.content || i[78] !== a?.end || i[79] !== a?.iconWrapper || i[80] !== a?.label || i[81] !== ee || i[82] !== ne || i[83] !== te) {
          const Ln = Pn(dJl, RR.trigger),
            Ni = Pn(RR.iconWrapper, a?.iconWrapper),
            Hi = Pn(RR.icon),
            Qn = Pn(RR.iconElement),
            Bn = Pn(RR.iconPlaceholder),
            Ti = Pn(RR.statusIcon),
            cr = Pn(RR.content, Q === "static" && le ? RR.contentStaticCompact : null, a?.content),
            _r = Pn(RR.label, ce && RR.loadingText, ce && RR.loadingLabel, a?.label, Wt && aJl()),
            Qr = Pn(RR.description, qe && RR.descriptionWithAdornment, ce && RR.loadingText, ce && RR.loadingDescription, Wt && aJl());
          let Dr;
          i[85] === Symbol.for("react.memo_cache_sentinel") ? (Dr = Pn(RR.descriptionRow), i[85] = Dr) : Dr = i[85];
          const si = Dr;
          let Pr;
          i[86] === Symbol.for("react.memo_cache_sentinel") ? (Pr = Pn(RR.descriptionAdornment), i[86] = Pr) : Pr = i[86];
          const Tr = Pr,
            wr = Pn(RR.end, a?.end),
            gs = Pn(RR.endIcon),
            Er = Pn(RR.endRest),
            so = Pn(RR.actions, te === "collection" ? RR.actionsCollection : null, a?.actions),
            ss = Ke ? yk($s, {
              id: Ce,
              size: "sm",
              color: ce ? void 0 : "tertiary",
              className: ri("ui-sidebar-menu-button-description", Qr.className),
              ref: Wt ? Pt : void 0,
              style: Qr.style,
              children: E
            }) : null,
            ra = In.className,
            Vo = In.style,
            li = Ne.row,
            gr = pe ? "presentation" : bt ? "button" : void 0,
            es = bt ? 0 : void 0,
            Ra = pe || void 0,
            _c = ce ? !0 : r,
            ji = bt ? Ge : void 0,
            hr = bt ? Qe : void 0,
            Gi = ri("ui-sidebar-menu-button-trigger", Ln.className),
            bs = Ln.style,
            qo = Ne.control,
            Fa = bt && (v ?? f) ? "page" : void 0,
            ta = ri("ui-sidebar-menu-button-content", cr.className),
            Ss = cr.style,
            la = ri("ui-sidebar-menu-button-label", _r.className),
            xn = Wt ? Ht : void 0;
          let An;
          i[87] !== s || i[88] !== _r || i[89] !== me || i[90] !== la || i[91] !== xn ? (An = yk($s, {
            id: me,
            size: "md",
            rootStyle: RR.labelText,
            className: la,
            ref: xn,
            style: _r.style,
            children: s
          }), i[87] = s, i[88] = _r, i[89] = me, i[90] = la, i[91] = xn, i[92] = An) : An = i[92];
          let Jn;
          i[93] !== x || i[94] !== ye || i[95] !== ss || i[96] !== qe ? (Jn = qe ? R_e("div", {
            className: si.className,
            "data-sidebar-menu-button-description-row": "",
            style: si.style,
            children: [ss, yk("span", {
              id: ye,
              className: Tr.className,
              "data-sidebar-menu-button-description-adornment": "",
              style: Tr.style,
              children: x
            })]
          }) : ss, i[93] = x, i[94] = ye, i[95] = ss, i[96] = qe, i[97] = Jn) : Jn = i[97];
          let or;
          i[98] !== cr || i[99] !== ta || i[100] !== An || i[101] !== Jn ? (or = R_e("div", {
            className: ta,
            style: Ss,
            children: [An, Jn]
          }), i[98] = cr, i[99] = ta, i[100] = An, i[101] = Jn, i[102] = or) : or = i[102];
          let $n;
          i[103] !== tt || i[104] !== Ne.control || i[105] !== gr || i[106] !== es || i[107] !== Ra || i[108] !== _c || i[109] !== ji || i[110] !== hr || i[111] !== Fa || i[112] !== or ? ($n = yk("div", {
            ref: tt,
            role: gr,
            tabIndex: es,
            "aria-disabled": Ra,
            "aria-busy": _c,
            "aria-labelledby": ji,
            "aria-describedby": hr,
            className: Gi,
            style: bs,
            "data-sidebar-row-trigger": "",
            ...qo,
            "aria-current": Fa,
            children: or
          }), i[103] = tt, i[104] = Ne.control, i[105] = gr, i[106] = es, i[107] = Ra, i[108] = _c, i[109] = ji, i[110] = hr, i[111] = Fa, i[112] = or, i[113] = $n) : $n = i[113], Nn = R_e("div", {
            ref: Kt ? n : void 0,
            className: ra,
            style: Vo,
            "data-sidebar-menu-button": "",
            "data-variant": "ghost",
            "data-interaction": Q === "default" ? void 0 : Q,
            "data-trailing-band": te === "default" ? void 0 : te,
            "data-tileset-state": ee === "default" ? void 0 : ee,
            "data-tone": ne === "default" ? void 0 : ne,
            "data-active": f || void 0,
            "data-unread": oe || void 0,
            "data-loading": ce || void 0,
            "data-highlighted": Je || void 0,
            "data-has-description": Ke || void 0,
            "data-has-actions": ht || void 0,
            "data-compact": le || void 0,
            "data-disabled": pe || void 0,
            "data-editing": Tt || void 0,
            onClick: pe ? void 0 : Y,
            onKeyDown: kt,
            onMouseDown: Xt,
            ...li,
            children: [Ot && yk("div", {
              id: ke,
              className: ri("ui-sidebar-menu-button-icon-wrapper", Ni.className),
              style: Ni.style,
              children: g ? yk("span", {
                className: ri("ui-sidebar-menu-button-status-icon", Ti.className),
                style: Ti.style,
                children: g
              }) : typeof p == "string" ? yk(ki, {
                name: p,
                "aria-hidden": "true",
                className: ri("ui-sidebar-menu-button-icon", Hi.className),
                style: Hi.style
              }) : p ? yk("span", {
                "aria-hidden": !0,
                className: ri("ui-sidebar-menu-button-icon", Hi.className, Qn.className),
                style: {
                  ...Hi.style,
                  ...Qn.style
                },
                children: p
              }) : de ? yk("span", {
                "aria-hidden": !0,
                className: ri("ui-sidebar-menu-button-icon-placeholder", Bn.className),
                style: Bn.style
              }) : null
            }), $n, (A || M || L) && R_e("div", {
              className: ri("ui-sidebar-menu-button-end", wr.className),
              style: wr.style,
              children: [(A || M) && R_e("span", {
                id: Re,
                className: ri("ui-sidebar-menu-button-end-rest", Er.className),
                style: Er.style,
                children: [A, M && yk(ki, {
                  name: M,
                  color: D,
                  "aria-hidden": "true",
                  className: ri("ui-sidebar-menu-button-end-icon", gs.className),
                  style: gs.style
                })]
              }), L && yk("div", {
                className: ri("ui-sidebar-menu-button-actions", so.className),
                style: so.style,
                role: "presentation",
                onClick: WHf,
                onKeyDown: GHf,
                children: yk(LI, {
                  buttonRootStyle: RR.actionsControl,
                  iconButtonIconSize: CFi,
                  iconButtonRootStyle: RR.actionsControl,
                  iconButtonSize: "sm",
                  iconButtonVariant: "text",
                  children: L
                })
              })]
            })]
          }), i[31] = L, i[32] = r, i[33] = A, i[34] = s, i[35] = le, i[36] = Qe, i[37] = E, i[38] = x, i[39] = ye, i[40] = Pt, i[41] = Ce, i[42] = pe, i[43] = M, i[44] = D, i[45] = Re, i[46] = kt, i[47] = Xt, i[48] = ht, i[49] = Ke, i[50] = qe, i[51] = p, i[52] = ke, i[53] = Q, i[54] = f, i[55] = bt, i[56] = v, i[57] = Tt, i[58] = Je, i[59] = ce, i[60] = Kt, i[61] = oe, i[62] = Ht, i[63] = me, i[64] = Ge, i[65] = tt, i[66] = Y, i[67] = Ne.control, i[68] = Ne.row, i[69] = n, i[70] = de, i[71] = In.className, i[72] = In.style, i[73] = Wt, i[74] = Ot, i[75] = g, i[76] = a?.actions, i[77] = a?.content, i[78] = a?.end, i[79] = a?.iconWrapper, i[80] = a?.label, i[81] = ee, i[82] = ne, i[83] = te, i[84] = Nn;
        } else Nn = i[84];
        return Nn;
      }), kJl = Ede(function (t, n) {
        const i = NX(12);
        let r, s, o;
        i[0] !== t ? ({
          className: r,
          icon: o,
          ...s
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o) : (r = i[1], s = i[2], o = i[3]);
        const a = o === void 0 ? "layout-sidebar-left" : o,
          {
            toggleSidebar: c
          } = JQl("Sidebar.Trigger");
        let l;
        i[4] !== r ? (l = ri("ui-sidebar-trigger", r), i[4] = r, i[5] = l) : l = i[5];
        let u;
        return i[6] !== a || i[7] !== s || i[8] !== n || i[9] !== l || i[10] !== c ? (u = yk(rp, {
          size: "sm",
          ref: n,
          icon: a,
          className: l,
          onClick: c,
          "aria-label": "Toggle sidebar",
          ...s
        }), i[6] = a, i[7] = s, i[8] = n, i[9] = l, i[10] = c, i[11] = u) : u = i[11], u;
      }), jHf = Object.assign(ANs, {
        Root: ANs,
        TopBar: hJl,
        Header: pJl,
        Footer: mJl,
        Actions: gJl,
        Content: fJl,
        Group: vJl,
        GroupLabel: _Jl,
        GroupContent: bJl,
        Section: kHf,
        SectionHead: wHf,
        SectionContent: EHf,
        NestedRows: IHf,
        Menu: yJl,
        MenuItem: SJl,
        MenuButton: RNs,
        Separator: UHf,
        Trigger: kJl,
        EnvironmentIndicator: BHf
      });
    }
  });