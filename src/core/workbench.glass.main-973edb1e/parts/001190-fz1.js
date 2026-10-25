function fz1({
  children: t,
  size: e = "md",
  width: n,
  open: i,
  defaultOpen: r = !1,
  onOpenChange: s,
  role: o = "dialog",
  "aria-label": a,
  "aria-labelledby": l,
  "aria-describedby": c,
  "data-presentation": u,
  "data-block-global-shortcuts": d,
  className: h,
  backdropClassName: p,
  rootStylexStyles: f,
  backdropStylexStyles: g,
  fullscreenTransition: _,
  fullscreenBackdropTransition: b,
  style: y,
  closeOnBackdropClick: S = !0,
  closeOnOutsidePress: k = !0,
  closeOnEscape: w = !0,
  disableFocusTrap: T = !1,
  modal: I = !0,
  lockScroll: A = !0,
  ref: P,
  animationSource: M,
  aspectRatio: N,
  fullscreenViewportPadding: O,
  fullscreenMaxWidth: U,
  onAnimationComplete: j,
  onTransitionStatusChange: $,
  transitionDuration: H,
  initialFocus: W,
  returnFocus: z,
  onKeyDown: K,
  dialogRootTabIndex: G = -1
}) {
  const [Y, Q] = Fkt(r),
    X = i !== void 0,
    ee = X ? i : Y,
    te = eL(),
    [ie, re] = Fkt(null),
    [se, oe] = Fkt(!0),
    [le, ce] = Fkt(!1);
  if (ee !== le && (ce(ee), ee)) {
    oe(dz1());
    const Ft = te?.ownerDocument ?? (typeof document > "u" ? null : document),
      Wt = Ft?.activeElement ?? null,
      nn = Wt?.ownerDocument.defaultView ?? null;
    re(Wt !== null && nn !== null && Wt instanceof nn.HTMLElement && Wt !== Ft?.body && Wt.closest('[role="menu"],[role="listbox"]') === null ? Wt : null);
  }
  const ae = w$t(null);
  y1a(() => {
    ae.current = ie;
  }, [ie]);
  const de = e === "fullscreen",
    ue = _?.durationMs ?? l9r,
    pe = _?.easing ?? m1a,
    me = b?.durationMs ?? ue,
    fe = b?.easing ?? pe,
    [be, ge] = Fkt("idle"),
    [_e, Ee] = Fkt(!1),
    ye = w$t(null),
    Te = w$t(null),
    Ce = w$t(j);
  C$t(() => {
    Ce.current = j;
  }, [j]);
  const De = w$t($);
  C$t(() => {
    De.current = $;
  }, [$]);
  const Re = S1a(Ft => {
      X || Q(Ft), s?.(Ft);
    }, [X, s]),
    Me = w$t(null),
    Fe = S1a(() => {
      const Ft = k1a(te, Me.current);
      if (Ft === null) return !0;
      const nn = (te ?? Ft.body).querySelectorAll("[data-ui-dialog-root]");
      return nn.item(nn.length - 1) === Me.current;
    }, [te]);
  C$t(() => {
    if (!de || !ee || !M) return;
    Te.current && (clearTimeout(Te.current), Te.current = null), ge("expanding");
    let Ft = null,
      Wt = null;
    return Ft = requestAnimationFrame(() => {
      Wt = requestAnimationFrame(() => {
        Ee(!0);
      });
    }), ye.current = setTimeout(() => {
      ge("expanded"), Ce.current?.();
    }, ue), () => {
      Ft !== null && cancelAnimationFrame(Ft), Wt !== null && cancelAnimationFrame(Wt), ye.current && clearTimeout(ye.current);
    };
  }, [de, ee, M, ue]);
  const we = S1a(() => {
    !de || be === "collapsing" || (ye.current && (clearTimeout(ye.current), ye.current = null), ge("collapsing"), Ee(!1), Te.current = setTimeout(() => {
      Re(!1), ge("idle"), Te.current = null, Ce.current?.();
    }, ue));
  }, [de, be, Re, ue]);
  C$t(() => () => {
    ye.current && clearTimeout(ye.current), Te.current && clearTimeout(Te.current);
  }, []);
  const {
      refs: $e,
      context: Le
    } = kpi({
      open: ee,
      onOpenChange: de ? Ft => {
        Ft ? Re(!0) : we();
      } : Re
    }),
    qe = H6([$e.setFloating, Me, P]),
    Ue = jua(Le),
    Pe = $ua(Le, {
      outsidePressEvent: "mousedown",
      outsidePress: S && k ? Ft => mz1(Ft) && Fe() : !1,
      escapeKey: !1
    }),
    Oe = qua(Le, {
      role: o
    }),
    {
      getFloatingProps: Je
    } = Wua([Ue, Pe, Oe]),
    it = Je(),
    rt = H ?? 300,
    {
      isMounted: Ke,
      status: nt
    } = Xxh(Le, {
      duration: de ? ue : rt
    }),
    ze = w$t(nt);
  y1a(() => {
    De.current?.(nt);
  }, [nt]);
  const {
      titleId: ct,
      descriptionId: ht
    } = Lq1(),
    [xe, lt] = Fkt(!1),
    [He, Ne] = Fkt(!1);
  y1a(() => {
    const Ft = Me.current;
    lt(Ft !== null && Ft.querySelector(`[id="${ct}"]`) !== null), Ne(Ft !== null && Ft.querySelector(`[id="${ht}"]`) !== null);
  });
  const tt = p9r(() => hz1(t), [t]),
    ot = p9r(() => ({
      titleId: ct,
      descriptionId: ht,
      onOpenChange: de ? Ft => {
        Ft || we();
      } : Re,
      headerBeforeContent: tt.headerBeforeContent,
      contentHasCompactTopPadding: tt.contentHasCompactTopPadding
    }), [ct, ht, Re, de, we, tt.headerBeforeContent, tt.contentHasCompactTopPadding]),
    gt = pz1(O),
    pt = p9r(() => ({
      top: gt.top,
      right: gt.right,
      bottom: gt.bottom,
      left: gt.left
    }), [gt.top, gt.right, gt.bottom, gt.left]),
    mt = p9r(() => {
      if (!de || !M) return;
      const Ft = N ?? M.width / M.height,
        Wt = _Kh(Ft, pt, U, k1a(te, Me.current)?.defaultView ?? window),
        nn = M.width / Wt.width,
        tn = M.height / Wt.height,
        gn = M.left + M.width / 2,
        Tn = M.top + M.height / 2,
        In = Wt.left + Wt.width / 2,
        en = Wt.top + Wt.height / 2,
        wn = gn - In,
        fn = Tn - en,
        xn = !_e,
        di = 8,
        Vn = M.borderRadius ?? di,
        Ti = Math.max(nn, tn, .001),
        hi = Vn / Ti,
        Ai = xn ? hi : di;
      return {
        position: "fixed",
        top: Wt.top,
        left: Wt.left,
        width: Wt.width,
        height: Wt.height,
        transform: xn ? `translate(${wn}px, ${fn}px) scale(${nn}, ${tn})` : "translate(0, 0) scale(1, 1)",
        transformOrigin: "center center",
        borderRadius: `${Ai}px`,
        overflow: "hidden",
        transition: bKh(["transform", "border-radius", "opacity"], ue, pe),
        willChange: xn ? "transform, border-radius" : "auto",
        contain: "layout"
      };
    }, [de, M, N, pt, U, _e, ue, pe, te]);
  C$t(() => {
    if (!de || be !== "expanded" || !M) return;
    const Ft = Me.current;
    if (!Ft) return;
    const Wt = N ?? M.width / M.height;
    let nn = null;
    const tn = Ft.ownerDocument.defaultView ?? window,
      gn = () => {
        nn = null;
        const In = _Kh(Wt, pt, U, tn);
        Ft.style.top = `${In.top}px`, Ft.style.left = `${In.left}px`, Ft.style.width = `${In.width}px`, Ft.style.height = `${In.height}px`;
      },
      Tn = () => {
        nn === null && (nn = tn.requestAnimationFrame(gn));
      };
    return tn.addEventListener("resize", Tn), () => {
      tn.removeEventListener("resize", Tn), nn !== null && tn.cancelAnimationFrame(nn);
    };
  }, [de, be, M, N, pt, U]);
  const bt = de ? Ke || be === "collapsing" : Ke,
    {
      portalLayerStyles: It
    } = Zj("modal", bt);
  if (C$t(() => {
    if (de) {
      ze.current = nt;
      return;
    }
    const Ft = ze.current;
    (nt === "open" && Ft !== "open" || nt === "unmounted" && Ft === "close") && Ce.current?.(), ze.current = nt;
  }, [de, nt]), C$t(() => {
    if (!bt || !w) return;
    const Ft = k1a(te, Me.current);
    if (Ft === null) return;
    const Wt = new WeakSet(),
      nn = gn => {
        gn.key === "Escape" && yKh(Ft) && Wt.add(gn);
      },
      tn = gn => {
        gn.key === "Escape" && (gn.defaultPrevented || gn.isComposing || !Fe() || Wt.has(gn) || yKh(Ft) || (gn.preventDefault(), gn.stopPropagation(), gn.stopImmediatePropagation(), de ? we() : Re(!1)));
      };
    return Ft.addEventListener("keydown", nn, !0), Ft.addEventListener("keydown", tn), () => {
      Ft.removeEventListener("keydown", nn, !0), Ft.removeEventListener("keydown", tn);
    };
  }, [bt, w, Fe, de, we, te, Re]), !bt) return null;
  const Et = l ?? (!a && xe ? ct : void 0),
    Tt = nt,
    Gt = yr({
      rootClass: "ui-dialog-backdrop",
      stylexStyles: [mq1({
        fullscreen: de,
        status: Tt
      }), g],
      className: pi(de && "ui-dialog-backdrop--fullscreen", p),
      style: de ? {
        opacity: _e ? 1 : 0,
        transition: bKh(["opacity"], me, fe),
        willChange: _e ? "auto" : "opacity",
        ...It
      } : It
    }),
    jt = yr({
      rootClass: "ui-dialog",
      stylexStyles: [fq1({
        fullscreen: de,
        size: e,
        status: Tt,
        width: n
      }), f],
      className: pi(`ui-dialog--${e}`, h),
      style: de ? {
        ...mt,
        ...It,
        ...y
      } : {
        ...It,
        ...y
      }
    });
  return h9r(egi.Provider, {
    value: ot,
    children: lz1(Spi, {
      ...(te ? {
        root: te
      } : {}),
      children: [I && h9r(hAh, {
        className: Gt.className,
        lockScroll: A && se,
        "data-status": nt,
        "data-expanded": de ? _e : void 0,
        style: Gt.style,
        onClick: S ? Ft => {
          Ft.ctrlKey || Fe() && Ft.target === Ft.currentTarget && (de ? we() : Re(!1));
        } : void 0
      }), h9r(JLr, {
        context: Le,
        disabled: T,
        modal: I,
        ...(W !== void 0 ? {
          initialFocus: W
        } : {}),
        ...(z !== void 0 ? {
          returnFocus: z
        } : ie !== null ? {
          returnFocus: ae
        } : {}),
        children: h9r("div", {
          ref: qe,
          role: "dialog",
          tabIndex: G,
          "data-ui-dialog-root": "",
          className: jt.className,
          style: jt.style,
          "aria-label": a,
          "aria-labelledby": Et,
          "aria-describedby": c ?? (He ? ht : void 0),
          "aria-modal": I ? "true" : void 0,
          "data-presentation": u,
          "data-block-global-shortcuts": d,
          "data-status": nt,
          "data-animation-phase": de ? be : void 0,
          "data-expanded": de ? _e : void 0,
          ...it,
          onKeyDown: Ft => {
            const Wt = it.onKeyDown;
            typeof Wt == "function" && Wt(Ft), Ft.defaultPrevented || K?.(Ft);
          },
          children: t
        })
      })]
    })
  });
}
var w1a,
  SKh,
  xr,
  HZ = L({
    "Dialog.js"() {
      "use strict";

      E(), W6(), rv(), x5e(), f1a(), tKh(), nKh(), S$t(), rKh(), sKh(), oKh(), lKh(), dKh(), pKh(), fKh(), vKh(), gB(), joe(), Zu(), w1a = t => t === "hidden" || t === "clip", SKh = ["[data-popup-open]", '[data-component="select-positioner"][data-open]', '[data-component="select-popup"][data-open]', '[data-component="menu-popup"][data-open]', '[role="listbox"][data-open]', '[role="menu"][data-open]'].join(", "), xr = Object.assign(fz1, {
        Header: tgi,
        HeaderLead: aKh,
        Title: gKh,
        Description: iKh,
        List: uKh,
        ListHeader: hKh,
        ListRow: mKh,
        Content: c9r,
        Footer: u9r,
        Close: g1a
      });
    }
  });
import { jsx as gz1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vz1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _z1(t) {
  return [m9r.base, t === "green" ? m9r.colorGreen : m9r.colorBlue];
}
function kKh(t) {
  const e = vz1(7),
    {
      color: n,
      className: i
    } = t,
    r = n === void 0 ? "blue" : n;
  let s;
  e[0] !== i || e[1] !== r ? (s = yr({
    rootClass: "ui-indicator-dot",
    stylexStyles: _z1(r),
    className: i
  }), e[0] = i, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  return e[3] !== o.className || e[4] !== o.style || e[5] !== r ? (a = gz1("span", {
    "aria-hidden": !0,
    className: o.className,
    "data-color": r,
    style: o.style
  }), e[3] = o.className, e[4] = o.style, e[5] = r, e[6] = a) : a = e[6], a;
}
var m9r,
  wKh = L({
    "IndicatorDot.js"() {
      "use strict";

      E(), Zu(), m9r = {
        base: {
          kVAEAm: "ui-10l6tqk",
          krVfgx: "ui-r0fw0u",
          kCIrl2: "ui-7zl9wm",
          kzqmXN: "ui-jwey39",
          kZKoxP: "ui-wbbb81",
          kaIpWk: "ui-16rqkct",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        colorBlue: {
          kWkggS: "ui-1b558e3",
          $$css: !0
        },
        colorGreen: {
          kWkggS: "ui-15xcjd2",
          $$css: !0
        }
      };
    }
  });
import { jsx as bz1, jsxs as yz1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Sz1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kz1(t) {
  switch (t) {
    case "accent":
      return Crt.colorAccent;
    case "blue":
      return Crt.colorBlue;
    default:
      return t;
  }
}
function wz1(t) {
  const e = Sz1(12),
    {
      badge: n,
      color: i,
      children: r
    } = t,
    s = n === !0 ? void 0 : String(n);
  let o;
  e[0] !== s ? (o = yn(Crt.glyph, s === void 0 ? Crt.dot : Crt.count, Crt.chars(s?.length ?? 1)), e[0] = s, e[1] = o) : o = e[1];
  let a;
  e[2] !== i ? (a = yn(Crt.badge, kz1(i)), e[2] = i, e[3] = a) : a = e[3];
  const l = s === void 0 ? "dot" : "count";
  let c;
  e[4] !== s || e[5] !== a || e[6] !== l ? (c = bz1("span", {
    ...a,
    "aria-hidden": "true",
    "data-icon-button-badge": l,
    children: s
  }), e[4] = s, e[5] = a, e[6] = l, e[7] = c) : c = e[7];
  let u;
  return e[8] !== r || e[9] !== o || e[10] !== c ? (u = yz1("span", {
    ...o,
    children: [r, c]
  }), e[8] = r, e[9] = o, e[10] = c, e[11] = u) : u = e[11], u;
}
var Crt,
  CKh,
  Cz1 = L({
    "IconButtonBadge.js"() {
      "use strict";

      E(), Za(), Crt = {
        glyph: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          $$css: !0
        },
        count: {
          "--ui-icon-button-badge-height": "ui-1kyyedk",
          "--ui-icon-button-badge-gap": "ui-1fyrpc2",
          "--ui-icon-button-badge-outset": "ui-b7p1k1",
          $$css: !0
        },
        dot: {
          "--ui-icon-button-badge-height": "ui-82jrga",
          "--ui-icon-button-badge-gap": "ui-ehowfr",
          "--ui-icon-button-badge-outset": "ui-13iyukj",
          $$css: !0
        },
        chars: t => [{
          "--ui-icon-button-badge-chars": String(t) != null ? "ui-1naywus" : String(t),
          $$css: !0
        }, {
          "--x---ui-icon-button-badge-chars": String(t) != null ? String(t) : void 0
        }],
        notched: {
          kX1K2I: "ui-1wq3i2t",
          kn1fP1: "ui-6b3u3w",
          k2A1W4: "ui-1ukwzbd",
          kJcbqH: "ui-16fucec",
          kQB4zb: "ui-1xf347a",
          $$css: !0
        },
        badge: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-1df8gz1",
          kCIrl2: "ui-14d9e37",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-1cs09ro",
          kZKoxP: "ui-1b77v56",
          kaIpWk: "ui-1i4c3av",
          kMwMTN: "ui-70xvah",
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-vwhms9",
          k63SB2: "ui-1yl5bsf",
          kLWn49: "ui-o5v014",
          kb6lSQ: "ui-o2cfqc",
          khDVqt: "ui-uxw1ft",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        colorAccent: {
          kWkggS: "ui-1nawb4t",
          $$css: !0
        },
        colorBlue: {
          kWkggS: "ui-1hnk832",
          $$css: !0
        }
      }, CKh = Crt.notched;
    }
  });
import { jsx as f9r, jsxs as Tz1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ez1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function co(t) {
  const e = Ez1(80);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I;
  e[0] !== t ? ({
    icon: c,
    iconVariant: y,
    variant: I,
    rounded: g,
    frame: l,
    size: _,
    iconSize: u,
    tone: T,
    className: o,
    style: b,
    rootStyle: f,
    iconStyle: d,
    disabled: a,
    indicatorDot: S,
    indicatorDotColor: k,
    badge: r,
    badgeColor: w,
    "aria-label": n,
    "aria-labelledby": i,
    onKeyDown: h,
    onKeyUp: p,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = T, e[22] = I) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19], w = e[20], T = e[21], I = e[22]);
  const A = y === void 0 ? "outline" : y,
    P = S === void 0 ? !1 : S,
    M = k === void 0 ? "blue" : k,
    N = w === void 0 ? "accent" : w,
    O = $6e();
  let U, j, $, H, W, z, K, G, Y;
  if (e[23] !== n || e[24] !== i || e[25] !== r || e[26] !== s || e[27] !== o || e[28] !== a || e[29] !== O || e[30] !== l || e[31] !== c || e[32] !== u || e[33] !== d || e[34] !== A || e[35] !== P || e[36] !== h || e[37] !== p || e[38] !== f || e[39] !== g || e[40] !== _ || e[41] !== T || e[42] !== I) {
    const {
      size: ie,
      innerIconSize: re,
      disabled: se,
      variant: oe,
      tone: le,
      frame: ce
    } = n4h({
      disabled: a,
      enforced: O,
      frame: l,
      iconSize: u,
      size: _,
      tone: T,
      variant: I
    });
    j = se, e4h("IconButton", c, oe, n, i), W = t4h({
      enforcedRootStyle: O?.iconButtonRootStyle,
      frame: ce,
      indicatorDot: P,
      rootStyle: f,
      rounded: g,
      size: ie,
      tone: le,
      variant: oe
    }), H = r !== void 0 && r !== !1;
    const ae = H ? CKh : void 0;
    $ = typeof c == "string" ? f9r($t, {
      name: c,
      rootStyle: [O?.iconButtonIconStyle, d, ae],
      variant: A,
      size: re,
      "aria-hidden": "true"
    }) : f9r("span", {
      ...JFh(re, ae),
      "aria-hidden": "true",
      children: c
    }), U = gyn, z = s, e[52] !== h ? (K = zMr(h), e[52] = h, e[53] = K) : K = e[53], e[54] !== p ? (G = zMr(p), e[54] = p, e[55] = G) : G = e[55], Y = pi("ui-icon-button", W.rootAttrs.className, o), e[23] = n, e[24] = i, e[25] = r, e[26] = s, e[27] = o, e[28] = a, e[29] = O, e[30] = l, e[31] = c, e[32] = u, e[33] = d, e[34] = A, e[35] = P, e[36] = h, e[37] = p, e[38] = f, e[39] = g, e[40] = _, e[41] = T, e[42] = I, e[43] = U, e[44] = j, e[45] = $, e[46] = H, e[47] = W, e[48] = z, e[49] = K, e[50] = G, e[51] = Y;
  } else U = e[43], j = e[44], $ = e[45], H = e[46], W = e[47], z = e[48], K = e[49], G = e[50], Y = e[51];
  let Q;
  e[56] !== b || e[57] !== W.rootAttrs.style ? (Q = {
    ...W.rootAttrs.style,
    ...b
  }, e[56] = b, e[57] = W.rootAttrs.style, e[58] = Q) : Q = e[58];
  let X;
  e[59] !== r || e[60] !== N || e[61] !== $ || e[62] !== H ? (X = H ? f9r(wz1, {
    badge: r,
    color: N,
    children: $
  }) : $, e[59] = r, e[60] = N, e[61] = $, e[62] = H, e[63] = X) : X = e[63];
  let ee;
  e[64] !== P || e[65] !== M ? (ee = P ? f9r(kKh, {
    color: M
  }) : null, e[64] = P, e[65] = M, e[66] = ee) : ee = e[66];
  let te;
  return e[67] !== U || e[68] !== n || e[69] !== i || e[70] !== j || e[71] !== W.dataAttrs || e[72] !== X || e[73] !== ee || e[74] !== z || e[75] !== K || e[76] !== G || e[77] !== Y || e[78] !== Q ? (te = Tz1(U, {
    ...z,
    onKeyDown: K,
    onKeyUp: G,
    className: Y,
    style: Q,
    ...W.dataAttrs,
    disabled: j,
    "aria-label": n,
    "aria-labelledby": i,
    children: [X, ee]
  }), e[67] = U, e[68] = n, e[69] = i, e[70] = j, e[71] = W.dataAttrs, e[72] = X, e[73] = ee, e[74] = z, e[75] = K, e[76] = G, e[77] = Y, e[78] = Q, e[79] = te) : te = e[79], te;
}
var nL = L({
  "IconButton.js"() {
    "use strict";

    E(), rv(), wKh(), Wgh(), i4h(), Cz1(), uR(), xd(), WMr();
  }
});
import { useState as C1a, useRef as mkn, useCallback as fkn, useEffect as T1a } from "./react-runtime/react/esm-index-production.js";
function Iz1(t, e, n) {
  return Math.min(Math.max(t, e), n);
}
function xz1(t, e) {
  t && (t.style.transform = `translate(${e.positionX}px, ${e.positionY}px) scale(${e.scale})`);
}
function Az1(t) {
  return t !== void 0 && Number.isFinite(t.scale) && Number.isFinite(t.positionX) && Number.isFinite(t.positionY) && t.scale > 0;
}
function Rz1(t, e) {
  const n = t.getBoundingClientRect();
  if (n.width <= 0 || n.height <= 0) return 1;
  const i = e.getBoundingClientRect(),
    r = i.width * x1a,
    s = i.height * x1a;
  if (r <= 0 || s <= 0) return 1;
  const o = Math.min(r / n.width, s / n.height);
  return Math.min(o, IKh);
}
function TKh(t, e, n) {
  const i = t.getBoundingClientRect();
  return {
    scale: n,
    positionX: (i.width - e.width * n) / 2,
    positionY: (i.height - e.height * n) / 2
  };
}
function E1a(t, e, n, i, r, s) {
  const o = Iz1(t.scale * i, r, s),
    a = o / t.scale;
  return {
    scale: o,
    positionX: e - (e - t.positionX) * a,
    positionY: n - (n - t.positionY) * a
  };
}
function EKh(t) {
  const [e, n] = C1a(!1),
    [i, r] = C1a(null),
    [s, o] = C1a(null),
    a = mkn(null),
    l = mkn({
      scale: 1,
      positionX: 0,
      positionY: 0
    }),
    c = mkn(1),
    u = mkn({
      width: 0,
      height: 0
    }),
    d = mkn(!1),
    h = mkn({
      x: 0,
      y: 0
    }),
    p = fkn(S => {
      r(S);
    }, []),
    f = fkn(S => {
      o(S);
    }, []),
    g = fkn((S = !0) => {
      if (xz1(a.current, l.current), S) {
        const {
          scale: k,
          positionX: w,
          positionY: T
        } = l.current;
        t.onTransformChange?.({
          scale: k,
          positionX: w,
          positionY: T
        });
      }
    }, [t.onTransformChange]);
  T1a(() => {
    if (!t.isActive) {
      n(!1);
      return;
    }
    if (!i || !s) return;
    n(!1), l.current = {
      scale: 1,
      positionX: 0,
      positionY: 0
    }, g(!1);
    const S = requestAnimationFrame(() => {
      const k = s.getBoundingClientRect();
      u.current = {
        width: k.width,
        height: k.height
      };
      const w = Rz1(s, i);
      c.current = w, l.current = Az1(t.initialTransform) ? t.initialTransform : TKh(i, u.current, w), g(), n(!0);
    });
    return () => cancelAnimationFrame(S);
  }, [i, s, g, t.initialTransform, t.isActive]), T1a(() => {
    if (!i || !t.enableZoom) return;
    const S = k => {
      k.preventDefault();
      const w = i.getBoundingClientRect(),
        T = k.clientX - w.left,
        I = k.clientY - w.top,
        A = k.deltaY < 0 ? 1 : -1;
      l.current = E1a(l.current, T, I, 1 + A * xKh, c.current, g9r), g();
    };
    return i.addEventListener("wheel", S, {
      passive: !1
    }), () => i.removeEventListener("wheel", S);
  }, [g, i, t.enableZoom]), T1a(() => {
    if (!i || !t.enablePan) return;
    const S = T => {
        T.button === 0 && (T.target instanceof Element && T.target.closest("a[href]") || (T.preventDefault(), d.current = !0, h.current = {
          x: T.clientX,
          y: T.clientY
        }, i.setPointerCapture(T.pointerId), i.style.cursor = "grabbing"));
      },
      k = T => {
        if (!d.current) return;
        const I = T.clientX - h.current.x,
          A = T.clientY - h.current.y;
        h.current = {
          x: T.clientX,
          y: T.clientY
        }, l.current.positionX += I, l.current.positionY += A, g();
      },
      w = T => {
        d.current && (d.current = !1, i.releasePointerCapture(T.pointerId), i.style.cursor = "grab");
      };
    return i.addEventListener("pointerdown", S), i.addEventListener("pointermove", k), i.addEventListener("pointerup", w), i.addEventListener("pointercancel", w), () => {
      i.removeEventListener("pointerdown", S), i.removeEventListener("pointermove", k), i.removeEventListener("pointerup", w), i.removeEventListener("pointercancel", w);
    };
  }, [g, i, t.enablePan]);
  const _ = fkn(() => {
      if (!i) return;
      const S = i.getBoundingClientRect();
      l.current = E1a(l.current, S.width / 2, S.height / 2, 1 + I1a, c.current, g9r), g();
    }, [g, i]),
    b = fkn(() => {
      if (!i) return;
      const S = i.getBoundingClientRect();
      l.current = E1a(l.current, S.width / 2, S.height / 2, 1 - I1a, c.current, g9r), g();
    }, [g, i]),
    y = fkn(() => {
      i && (l.current = TKh(i, u.current, c.current), g());
    }, [g, i]);
  return {
    isReady: e,
    zoomIn: _,
    zoomOut: b,
    reset: y,
    viewportRef: p,
    contentRef: f,
    transformElRef: a
  };
}
var IKh,
  g9r,
  xKh,
  I1a,
  x1a,
  AKh = L({
    "useZoomPan.js"() {
      "use strict";

      E(), IKh = 5, g9r = 10, xKh = .05, I1a = .2, x1a = .75;
    }
  });
import { jsxs as A1a, Fragment as RKh, jsx as T$t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Pz1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Mz1() {
  return [{
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  }, E$t.root];
}
function Dz1() {
  return E$t.toolbar;
}
function PKh() {
  return E$t.modal;
}
function Nz1() {
  return E$t.modalControls;
}
function Lz1() {
  return E$t.viewport;
}
function Oz1() {
  return E$t.transformContent;
}
function v9r(t) {
  const e = Pz1(41),
    {
      isActive: n,
      enableZoom: i,
      enablePan: r,
      onClose: s,
      initialTransform: o,
      onTransformChange: a,
      controlsClassName: l,
      className: c,
      children: u
    } = t,
    d = i === void 0 ? !0 : i,
    h = r === void 0 ? !0 : r;
  let p;
  e[0] !== h || e[1] !== d || e[2] !== o || e[3] !== n || e[4] !== a ? (p = {
    enableZoom: d,
    enablePan: h,
    initialTransform: o,
    isActive: n,
    onTransformChange: a
  }, e[0] = h, e[1] = d, e[2] = o, e[3] = n, e[4] = a, e[5] = p) : p = e[5];
  const {
    isReady: f,
    zoomIn: g,
    zoomOut: _,
    reset: b,
    viewportRef: y,
    contentRef: S,
    transformElRef: k
  } = EKh(p);
  let w;
  e[6] !== l ? (w = yr({
    rootClass: "ui-expandable-node__modal-controls",
    stylexStyles: Nz1(),
    className: l
  }), e[6] = l, e[7] = w) : w = e[7];
  const T = w;
  let I;
  e[8] !== c || e[9] !== h ? (I = yr({
    rootClass: "ui-expandable-node__modal-viewport",
    stylexStyles: Lz1(),
    className: c,
    style: {
      cursor: h ? "grab" : "default"
    }
  }), e[8] = c, e[9] = h, e[10] = I) : I = e[10];
  const A = I;
  let P;
  e[11] !== f ? (P = yr({
    rootClass: "ui-expandable-node__transform-content",
    stylexStyles: Oz1(),
    style: {
      opacity: f ? 1 : 0,
      transition: f ? "none" : "opacity 0.15s ease-out"
    }
  }), e[11] = f, e[12] = P) : P = e[12];
  const M = P;
  let N;
  e[13] !== d || e[14] !== b || e[15] !== g || e[16] !== _ ? (N = d && A1a(RKh, {
    children: [T$t(co, {
      icon: "zoom-in",
      size: "md",
      iconSize: "base",
      "aria-label": "Zoom in",
      onClick: g
    }), T$t(co, {
      icon: "zoom-out",
      size: "md",
      iconSize: "base",
      "aria-label": "Zoom out",
      onClick: _
    }), T$t(co, {
      icon: "arrow-ccw",
      size: "md",
      iconSize: "base",
      "aria-label": "Reset zoom",
      onClick: b
    })]
  }), e[13] = d, e[14] = b, e[15] = g, e[16] = _, e[17] = N) : N = e[17];
  let O;
  e[18] !== s ? (O = s && T$t(co, {
    icon: "close",
    size: "md",
    iconSize: "base",
    "aria-label": "Close",
    onClick: s
  }), e[18] = s, e[19] = O) : O = e[19];
  let U;
  e[20] !== T.className || e[21] !== T.style || e[22] !== N || e[23] !== O ? (U = A1a("div", {
    className: T.className,
    style: T.style,
    children: [N, O]
  }), e[20] = T.className, e[21] = T.style, e[22] = N, e[23] = O, e[24] = U) : U = e[24];
  let j;
  e[25] !== u || e[26] !== S ? (j = T$t("div", {
    ref: S,
    children: u
  }), e[25] = u, e[26] = S, e[27] = j) : j = e[27];
  let $;
  e[28] !== j || e[29] !== M.className || e[30] !== M.style || e[31] !== k ? ($ = T$t("div", {
    ref: k,
    className: M.className,
    style: M.style,
    children: j
  }), e[28] = j, e[29] = M.className, e[30] = M.style, e[31] = k, e[32] = $) : $ = e[32];
  let H;
  e[33] !== $ || e[34] !== A.className || e[35] !== A.style || e[36] !== y ? (H = T$t("div", {
    ref: y,
    className: A.className,
    style: A.style,
    children: $
  }), e[33] = $, e[34] = A.className, e[35] = A.style, e[36] = y, e[37] = H) : H = e[37];
  let W;
  return e[38] !== H || e[39] !== U ? (W = A1a(RKh, {
    children: [U, H]
  }), e[38] = H, e[39] = U, e[40] = W) : W = e[40], W;
}
var E$t,
  R1a = L({
    "ZoomPanViewport.js"() {
      "use strict";

      E(), nL(), AKh(), Zu(), E$t = {
        root: {
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        toolbar: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-1epp9v1",
          kCIrl2: "ui-1qo02jc",
          kY2c9j: "ui-1n327nk",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-g31tg3",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-43mhey",
          kWkggS: "ui-f1vpex",
          kaIpWk: "ui-1043rbw",
          kGVxlE: "ui-e8b6fs",
          kSiTet: "ui-g01cxk ui-1bji9gj ui-1euntei",
          k1ekBW: "ui-19991ni ui-4wkmsb",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6tor67",
          $$css: !0
        },
        modal: {
          kzqmXN: "ui-1au9b0a ui-if4kef",
          kZKoxP: "ui-1czut47 ui-ldvwz0",
          ks0D6T: "ui-1x1rfll",
          kskxy: "ui-7ab17h",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        modalControls: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-e6tamo ui-1vyubgq",
          kCIrl2: "ui-a6qrhg ui-dtdpf",
          kY2c9j: "ui-1355qak",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kLKAdn: "ui-uve7l6 ui-10vmmuc",
          kpe85a: "ui-17v7654 ui-r8ect0",
          kGO01o: "ui-1rgtt3y ui-tc9io",
          kE3dHu: "ui-1lfpczk ui-6vvfmg",
          kWkggS: "ui-f1vpex",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kaIpWk: "ui-1043rbw",
          kGVxlE: "ui-7pqlpz",
          kSiTet: "ui-1iy03kw ui-1o7uuvo",
          k1ekBW: "ui-19991ni ui-4wkmsb",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6tor67",
          $$css: !0
        },
        viewport: {
          kUk6DE: "ui-98rzlu",
          kAzted: "ui-2lwn1j",
          kVQacm: "ui-b3r6kr",
          kVAEAm: "ui-1n2onr6",
          kfSwDN: "ui-87ps6o",
          kWkggS: "ui-1ua6jya",
          knB6DW: "ui-15daa7l",
          $$css: !0
        },
        transformContent: {
          k1xSpc: "ui-1rg5ohu",
          k3nNDw: "ui-1hj3fc7",
          $$css: !0
        }
      };
    }
  });
function Fz1(t) {
  var e;
  return t >= 55296 && t <= 57343 || t > 1114111 ? 65533 : (e = MKh.get(t)) !== null && e !== void 0 ? e : t;
}
var P1a,
  MKh,
  DKh,
  NKh = L({
    "decode-codepoint.js"() {
      E(), MKh = new Map([[0, 65533], [128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]), DKh = (P1a = String.fromCodePoint) !== null && P1a !== void 0 ? P1a : t => {
        let e = "";
        return t > 65535 && (t -= 65536, e += String.fromCharCode(t >>> 10 & 1023 | 55296), t = 56320 | t & 1023), e += String.fromCharCode(t), e;
      };
    }
  });
function Bz1(t) {
  const e = typeof atob == "function" ? atob(t) : typeof Buffer.from == "function" ? Buffer.from(t, "base64").toString("binary") : new Buffer(t, "base64").toString("binary"),
    n = e.length & -2,
    i = new Uint16Array(n / 2);
  for (let r = 0, s = 0; r < n; r += 2) {
    const o = e.charCodeAt(r),
      a = e.charCodeAt(r + 1);
    i[s++] = o | a << 8;
  }
  return i;
}
var LKh = L({
    "decode-shared.js"() {
      E();
    }
  }),
  Uz1 = L({
    "decode-data-html.js"() {
      E(), LKh();
    }
  }),
  OKh,
  jz1 = L({
    "decode-data-xml.js"() {
      E(), LKh(), OKh = Bz1("AAJhZ2xxBwARABMAFQBtAg0AAAAAAA8AcAAmYG8AcwAnYHQAPmB0ADxg9SFvdCJg");
    }
  }),
  Fhe,
  $z1 = L({
    "bin-trie-flags.js"() {
      E(), (function (t) {
        t[t.VALUE_LENGTH = 49152] = "VALUE_LENGTH", t[t.FLAG13 = 8192] = "FLAG13", t[t.BRANCH_LENGTH = 8064] = "BRANCH_LENGTH", t[t.JUMP_TABLE = 127] = "JUMP_TABLE";
      })(Fhe || (Fhe = {}));
    }
  });
function M1a(t) {
  return t >= K8.ZERO && t <= K8.NINE;
}
function Hz1(t) {
  return t >= K8.UPPER_A && t <= K8.UPPER_F || t >= K8.LOWER_A && t <= K8.LOWER_F;
}
function Wz1(t) {
  return t >= K8.UPPER_A && t <= K8.UPPER_Z || t >= K8.LOWER_A && t <= K8.LOWER_Z || M1a(t);
}
function Gz1(t) {
  return t === K8.EQUALS || Wz1(t);
}
function qz1(t) {
  let e = "";
  const n = new FKh(t, i => e += DKh(i));
  return function (r, s) {
    let o = 0,
      a = 0;
    for (; (a = r.indexOf("&", a)) >= 0;) {
      e += r.slice(o, a), n.startEntity(s);
      const c = n.write(r, a + 1);
      if (c < 0) {
        o = a + n.end();
        break;
      }
      o = a + c, a = c === 0 ? o + 1 : o;
    }
    const l = e + r.slice(o);
    return e = "", l;
  };
}
function zz1(t, e, n, i) {
  const r = (e & Fhe.BRANCH_LENGTH) >> 7,
    s = e & Fhe.JUMP_TABLE;
  if (r === 0) return s !== 0 && i === s ? n : -1;
  if (s) {
    const c = i - s;
    return c < 0 || c >= r ? -1 : t[n + c] - 1;
  }
  const o = r + 1 >> 1;
  let a = 0,
    l = r - 1;
  for (; a <= l;) {
    const c = a + l >>> 1,
      u = c >> 1,
      h = t[n + u] >> (c & 1) * 8 & 255;
    if (h < i) a = c + 1;else if (h > i) l = c - 1;else return t[n + o + c];
  }
  return -1;
}
function Vz1(t) {
  return BKh(t, Bkt.Strict);
}