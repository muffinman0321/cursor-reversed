function YNf({
  children: e,
  size: t = "md",
  width: n,
  open: i,
  defaultOpen: r = !1,
  onOpenChange: s,
  role: o = "dialog",
  "aria-label": a,
  "aria-labelledby": c,
  "aria-describedby": l,
  "data-presentation": u,
  "data-block-global-shortcuts": h,
  className: p,
  backdropClassName: g,
  rootStylexStyles: f,
  backdropStylexStyles: v,
  fullscreenTransition: b,
  fullscreenBackdropTransition: y,
  style: w,
  closeOnBackdropClick: E = !0,
  closeOnOutsidePress: x = !0,
  closeOnEscape: A = !0,
  disableFocusTrap: M = !1,
  modal: D = !0,
  lockScroll: L = !0,
  ref: O,
  animationSource: F,
  aspectRatio: H,
  fullscreenViewportPadding: B,
  fullscreenMaxWidth: G,
  onAnimationComplete: j,
  onTransitionStatusChange: q,
  transitionDuration: z,
  initialFocus: Y,
  returnFocus: Z,
  onKeyDown: X,
  dialogRootTabIndex: K = -1
}) {
  const [Q, te] = bQe(r),
    ee = i !== void 0,
    ne = ee ? i : Q,
    oe = U6(),
    [ce, le] = bQe(null),
    [ue, de] = bQe(!0),
    [pe, fe] = bQe(!1);
  if (ne !== pe && (fe(ne), ne)) {
    de(VNf());
    const Qn = oe?.ownerDocument ?? (typeof document > "u" ? null : document),
      Bn = Qn?.activeElement ?? null,
      Ti = Bn?.ownerDocument.defaultView ?? null;
    le(Bn !== null && Ti !== null && Bn instanceof Ti.HTMLElement && Bn !== Qn?.body && Bn.closest('[role="menu"],[role="listbox"]') === null ? Bn : null);
  }
  const me = Xbt(null);
  _Ms(() => {
    me.current = ce;
  }, [ce]);
  const Ce = t === "fullscreen",
    ye = b?.durationMs ?? NGl,
    ke = b?.easing ?? OGl,
    Re = y?.durationMs ?? ye,
    Ne = y?.easing ?? ke,
    [Ke, qe] = bQe("idle"),
    [je, it] = bQe(!1),
    Ge = Xbt(null),
    Xe = Xbt(null),
    Be = Xbt(j);
  Zbt(() => {
    Be.current = j;
  }, [j]);
  const dt = Xbt(q);
  Zbt(() => {
    dt.current = q;
  }, [q]);
  const et = bMs(Qn => {
      ee || te(Qn), s?.(Qn);
    }, [ee, s]),
    Qe = Xbt(null),
    lt = bMs(() => {
      const Qn = yMs(oe, Qe.current);
      if (Qn === null) return !0;
      const Ti = (oe ?? Qn.body).querySelectorAll("[data-ui-dialog-root]");
      return Ti.item(Ti.length - 1) === Qe.current;
    }, [oe]);
  Zbt(() => {
    if (!Ce || !ne || !F) return;
    Xe.current && (clearTimeout(Xe.current), Xe.current = null), qe("expanding");
    let Qn = null,
      Bn = null;
    return Qn = requestAnimationFrame(() => {
      Bn = requestAnimationFrame(() => {
        it(!0);
      });
    }), Ge.current = setTimeout(() => {
      qe("expanded"), Be.current?.();
    }, ye), () => {
      Qn !== null && cancelAnimationFrame(Qn), Bn !== null && cancelAnimationFrame(Bn), Ge.current && clearTimeout(Ge.current);
    };
  }, [Ce, ne, F, ye]);
  const xe = bMs(() => {
    !Ce || Ke === "collapsing" || (Ge.current && (clearTimeout(Ge.current), Ge.current = null), qe("collapsing"), it(!1), Xe.current = setTimeout(() => {
      et(!1), qe("idle"), Xe.current = null, Be.current?.();
    }, ye));
  }, [Ce, Ke, et, ye]);
  Zbt(() => () => {
    Ge.current && clearTimeout(Ge.current), Xe.current && clearTimeout(Xe.current);
  }, []);
  const {
      refs: rt,
      context: Ue
    } = xMi({
      open: ne,
      onOpenChange: Ce ? Qn => {
        Qn ? et(!0) : xe();
      } : et
    }),
    mt = sq([rt.setFloating, Qe, O]),
    at = vws(Ue),
    Je = _ws(Ue, {
      outsidePressEvent: "mousedown",
      outsidePress: E && x ? Qn => KNf(Qn) && lt() : !1,
      escapeKey: !1
    }),
    ht = kws(Ue, {
      role: o
    }),
    {
      getFloatingProps: Ot
    } = yws([at, Je, ht]),
    Tt = Ot(),
    Wt = z ?? 300,
    {
      isMounted: Ht,
      status: Pt
    } = k1l(Ue, {
      duration: Ce ? ye : Wt
    }),
    Kt = Xbt(Pt);
  _Ms(() => {
    dt.current?.(Pt);
  }, [Pt]);
  const {
      titleId: gt,
      descriptionId: st
    } = JLf(),
    [tt, St] = bQe(!1),
    [kt, bt] = bQe(!1);
  _Ms(() => {
    const Qn = Qe.current;
    St(Qn !== null && Qn.querySelector(`[id="${gt}"]`) !== null), bt(Qn !== null && Qn.querySelector(`[id="${st}"]`) !== null);
  });
  const Bt = E2i(() => qNf(e), [e]),
    Xt = E2i(() => ({
      titleId: gt,
      descriptionId: st,
      onOpenChange: Ce ? Qn => {
        Qn || xe();
      } : et,
      headerBeforeContent: Bt.headerBeforeContent,
      contentHasCompactTopPadding: Bt.contentHasCompactTopPadding
    }), [gt, st, et, Ce, xe, Bt.headerBeforeContent, Bt.contentHasCompactTopPadding]),
    tn = zNf(B),
    ln = E2i(() => ({
      top: tn.top,
      right: tn.right,
      bottom: tn.bottom,
      left: tn.left
    }), [tn.top, tn.right, tn.bottom, tn.left]),
    an = E2i(() => {
      if (!Ce || !F) return;
      const Qn = H ?? F.width / F.height,
        Bn = HGl(Qn, ln, G, yMs(oe, Qe.current)?.defaultView ?? window),
        Ti = F.width / Bn.width,
        cr = F.height / Bn.height,
        _r = F.left + F.width / 2,
        Qr = F.top + F.height / 2,
        Dr = Bn.left + Bn.width / 2,
        si = Bn.top + Bn.height / 2,
        Pr = _r - Dr,
        Tr = Qr - si,
        wr = !je,
        gs = 8,
        Er = F.borderRadius ?? gs,
        so = Math.max(Ti, cr, .001),
        ss = Er / so,
        ra = wr ? ss : gs;
      return {
        position: "fixed",
        top: Bn.top,
        left: Bn.left,
        width: Bn.width,
        height: Bn.height,
        transform: wr ? `translate(${Pr}px, ${Tr}px) scale(${Ti}, ${cr})` : "translate(0, 0) scale(1, 1)",
        transformOrigin: "center center",
        borderRadius: `${ra}px`,
        overflow: "hidden",
        transition: WGl(["transform", "border-radius", "opacity"], ye, ke),
        willChange: wr ? "transform, border-radius" : "auto",
        contain: "layout"
      };
    }, [Ce, F, H, ln, G, je, ye, ke, oe]);
  Zbt(() => {
    if (!Ce || Ke !== "expanded" || !F) return;
    const Qn = Qe.current;
    if (!Qn) return;
    const Bn = H ?? F.width / F.height;
    let Ti = null;
    const cr = Qn.ownerDocument.defaultView ?? window,
      _r = () => {
        Ti = null;
        const Dr = HGl(Bn, ln, G, cr);
        Qn.style.top = `${Dr.top}px`, Qn.style.left = `${Dr.left}px`, Qn.style.width = `${Dr.width}px`, Qn.style.height = `${Dr.height}px`;
      },
      Qr = () => {
        Ti === null && (Ti = cr.requestAnimationFrame(_r));
      };
    return cr.addEventListener("resize", Qr), () => {
      cr.removeEventListener("resize", Qr), Ti !== null && cr.cancelAnimationFrame(Ti);
    };
  }, [Ce, Ke, F, H, ln, G]);
  const pn = Ce ? Ht || Ke === "collapsing" : Ht,
    {
      portalLayerStyles: In
    } = Uee("modal", pn);
  if (Zbt(() => {
    if (Ce) {
      Kt.current = Pt;
      return;
    }
    const Qn = Kt.current;
    (Pt === "open" && Qn !== "open" || Pt === "unmounted" && Qn === "close") && Be.current?.(), Kt.current = Pt;
  }, [Ce, Pt]), Zbt(() => {
    if (!pn || !A) return;
    const Qn = yMs(oe, Qe.current);
    if (Qn === null) return;
    const Bn = new WeakSet(),
      Ti = _r => {
        _r.key === "Escape" && GGl(Qn) && Bn.add(_r);
      },
      cr = _r => {
        _r.key === "Escape" && (_r.defaultPrevented || _r.isComposing || !lt() || Bn.has(_r) || GGl(Qn) || (_r.preventDefault(), _r.stopPropagation(), _r.stopImmediatePropagation(), Ce ? xe() : et(!1)));
      };
    return Qn.addEventListener("keydown", Ti, !0), Qn.addEventListener("keydown", cr), () => {
      Qn.removeEventListener("keydown", Ti, !0), Qn.removeEventListener("keydown", cr);
    };
  }, [pn, A, lt, Ce, xe, oe, et]), !pn) return null;
  const Nn = c ?? (!a && tt ? gt : void 0),
    Ln = Pt,
    Ni = qr({
      rootClass: "ui-dialog-backdrop",
      stylexStyles: [MLf({
        fullscreen: Ce,
        status: Ln
      }), v],
      className: ri(Ce && "ui-dialog-backdrop--fullscreen", g),
      style: Ce ? {
        opacity: je ? 1 : 0,
        transition: WGl(["opacity"], Re, Ne),
        willChange: je ? "auto" : "opacity",
        ...In
      } : In
    }),
    Hi = qr({
      rootClass: "ui-dialog",
      stylexStyles: [DLf({
        fullscreen: Ce,
        size: t,
        status: Ln,
        width: n
      }), f],
      className: ri(`ui-dialog--${t}`, p),
      style: Ce ? {
        ...an,
        ...In,
        ...w
      } : {
        ...In,
        ...w
      }
    });
  return T2i(w2i.Provider, {
    value: Xt,
    children: WNf(B1n, {
      ...(oe ? {
        root: oe
      } : {}),
      children: [D && T2i(B1l, {
        className: Ni.className,
        lockScroll: L && ue,
        "data-status": Pt,
        "data-expanded": Ce ? je : void 0,
        style: Ni.style,
        onClick: E ? Qn => {
          Qn.ctrlKey || lt() && Qn.target === Qn.currentTarget && (Ce ? xe() : et(!1));
        } : void 0
      }), T2i(IMi, {
        context: Ue,
        disabled: M,
        modal: D,
        ...(Y !== void 0 ? {
          initialFocus: Y
        } : {}),
        ...(Z !== void 0 ? {
          returnFocus: Z
        } : ce !== null ? {
          returnFocus: me
        } : {}),
        children: T2i("div", {
          ref: mt,
          role: "dialog",
          tabIndex: K,
          "data-ui-dialog-root": "",
          className: Hi.className,
          style: Hi.style,
          "aria-label": a,
          "aria-labelledby": Nn,
          "aria-describedby": l ?? (kt ? st : void 0),
          "aria-modal": D ? "true" : void 0,
          "data-presentation": u,
          "data-block-global-shortcuts": h,
          "data-status": Pt,
          "data-animation-phase": Ce ? Ke : void 0,
          "data-expanded": Ce ? je : void 0,
          ...Tt,
          onKeyDown: Qn => {
            const Bn = Tt.onKeyDown;
            typeof Bn == "function" && Bn(Qn), Qn.defaultPrevented || X?.(Qn);
          },
          children: e
        })
      })]
    })
  });
}
var SMs,
  jGl,
  Ql,
  kX = W({
    "Dialog.js"() {
      "use strict";

      I(), G5(), Tf(), o1e(), KLf(), nNf(), BGl(), a8t(), cNf(), hNf(), UGl(), bNf(), xNf(), DNf(), FNf(), HNf(), $6(), $ee(), yh(), SMs = e => e === "hidden" || e === "clip", jGl = ["[data-popup-open]", '[data-component="select-positioner"][data-open]', '[data-component="select-popup"][data-open]', '[data-component="menu-popup"][data-open]', '[role="listbox"][data-open]', '[role="menu"][data-open]'].join(", "), Ql = Object.assign(YNf, {
        Header: gMs,
        HeaderLead: _Nf,
        Title: $Nf,
        Description: aNf,
        List: INf,
        ListHeader: MNf,
        ListRow: ONf,
        Content: pMs,
        Footer: dNf,
        Close: tNf
      });
    }
  });
import { jsx as XNf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ZNf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function QNf(e) {
  return [I2i.base, e === "green" ? I2i.colorGreen : I2i.colorBlue];
}
function JNf(e) {
  const t = ZNf(7),
    {
      color: n,
      className: i
    } = e,
    r = n === void 0 ? "blue" : n;
  let s;
  t[0] !== i || t[1] !== r ? (s = qr({
    rootClass: "ui-indicator-dot",
    stylexStyles: QNf(r),
    className: i
  }), t[0] = i, t[1] = r, t[2] = s) : s = t[2];
  const o = s;
  let a;
  return t[3] !== o.className || t[4] !== o.style || t[5] !== r ? (a = XNf("span", {
    "aria-hidden": !0,
    className: o.className,
    "data-color": r,
    style: o.style
  }), t[3] = o.className, t[4] = o.style, t[5] = r, t[6] = a) : a = t[6], a;
}
var I2i,
  e2f = W({
    "IndicatorDot.js"() {
      "use strict";

      I(), yh(), I2i = {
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
import { jsx as t2f, jsxs as n2f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as i2f } from "./react-runtime/react/esm-compiler-runtime-production.js";
function r2f(e) {
  switch (e) {
    case "accent":
      return U4e.colorAccent;
    case "blue":
      return U4e.colorBlue;
    default:
      return e;
  }
}
function s2f(e) {
  const t = i2f(12),
    {
      badge: n,
      color: i,
      children: r
    } = e,
    s = n === !0 ? void 0 : String(n);
  let o;
  t[0] !== s ? (o = Pn(U4e.glyph, s === void 0 ? U4e.dot : U4e.count, U4e.chars(s?.length ?? 1)), t[0] = s, t[1] = o) : o = t[1];
  let a;
  t[2] !== i ? (a = Pn(U4e.badge, r2f(i)), t[2] = i, t[3] = a) : a = t[3];
  const c = s === void 0 ? "dot" : "count";
  let l;
  t[4] !== s || t[5] !== a || t[6] !== c ? (l = t2f("span", {
    ...a,
    "aria-hidden": "true",
    "data-icon-button-badge": c,
    children: s
  }), t[4] = s, t[5] = a, t[6] = c, t[7] = l) : l = t[7];
  let u;
  return t[8] !== r || t[9] !== o || t[10] !== l ? (u = n2f("span", {
    ...o,
    children: [r, l]
  }), t[8] = r, t[9] = o, t[10] = l, t[11] = u) : u = t[11], u;
}
var U4e,
  VGl,
  o2f = W({
    "IconButtonBadge.js"() {
      "use strict";

      I(), Ac(), U4e = {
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
        chars: e => [{
          "--ui-icon-button-badge-chars": String(e) != null ? "ui-1naywus" : String(e),
          $$css: !0
        }, {
          "--x---ui-icon-button-badge-chars": String(e) != null ? String(e) : void 0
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
      }, VGl = U4e.notched;
    }
  });
import { jsx as x2i, jsxs as a2f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as c2f } from "./react-runtime/react/esm-compiler-runtime-production.js";
function rp(e) {
  const t = c2f(80);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D;
  t[0] !== e ? ({
    icon: l,
    iconVariant: w,
    variant: D,
    rounded: v,
    frame: c,
    size: b,
    iconSize: u,
    tone: M,
    className: o,
    style: y,
    rootStyle: f,
    iconStyle: h,
    disabled: a,
    indicatorDot: E,
    indicatorDotColor: x,
    badge: r,
    badgeColor: A,
    "aria-label": n,
    "aria-labelledby": i,
    onKeyDown: p,
    onKeyUp: g,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x, t[20] = A, t[21] = M, t[22] = D) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19], A = t[20], M = t[21], D = t[22]);
  const L = w === void 0 ? "outline" : w,
    O = E === void 0 ? !1 : E,
    F = x === void 0 ? "blue" : x,
    H = A === void 0 ? "accent" : A,
    B = uDe();
  let G, j, q, z, Y, Z, X, K, Q;
  if (t[23] !== n || t[24] !== i || t[25] !== r || t[26] !== s || t[27] !== o || t[28] !== a || t[29] !== B || t[30] !== c || t[31] !== l || t[32] !== u || t[33] !== h || t[34] !== L || t[35] !== O || t[36] !== p || t[37] !== g || t[38] !== f || t[39] !== v || t[40] !== b || t[41] !== M || t[42] !== D) {
    const {
      size: ce,
      innerIconSize: le,
      disabled: ue,
      variant: de,
      tone: pe,
      frame: fe
    } = MOl({
      disabled: a,
      enforced: B,
      frame: c,
      iconSize: u,
      size: b,
      tone: M,
      variant: D
    });
    j = ue, AOl("IconButton", l, de, n, i), Y = ROl({
      enforcedRootStyle: B?.iconButtonRootStyle,
      frame: fe,
      indicatorDot: O,
      rootStyle: f,
      rounded: v,
      size: ce,
      tone: pe,
      variant: de
    }), z = r !== void 0 && r !== !1;
    const me = z ? VGl : void 0;
    q = typeof l == "string" ? x2i(ki, {
      name: l,
      rootStyle: [B?.iconButtonIconStyle, h, me],
      variant: L,
      size: le,
      "aria-hidden": "true"
    }) : x2i("span", {
      ...xOl(le, me),
      "aria-hidden": "true",
      children: l
    }), G = u6t, Z = s, t[52] !== p ? (X = pIi(p), t[52] = p, t[53] = X) : X = t[53], t[54] !== g ? (K = pIi(g), t[54] = g, t[55] = K) : K = t[55], Q = ri("ui-icon-button", Y.rootAttrs.className, o), t[23] = n, t[24] = i, t[25] = r, t[26] = s, t[27] = o, t[28] = a, t[29] = B, t[30] = c, t[31] = l, t[32] = u, t[33] = h, t[34] = L, t[35] = O, t[36] = p, t[37] = g, t[38] = f, t[39] = v, t[40] = b, t[41] = M, t[42] = D, t[43] = G, t[44] = j, t[45] = q, t[46] = z, t[47] = Y, t[48] = Z, t[49] = X, t[50] = K, t[51] = Q;
  } else G = t[43], j = t[44], q = t[45], z = t[46], Y = t[47], Z = t[48], X = t[49], K = t[50], Q = t[51];
  let te;
  t[56] !== y || t[57] !== Y.rootAttrs.style ? (te = {
    ...Y.rootAttrs.style,
    ...y
  }, t[56] = y, t[57] = Y.rootAttrs.style, t[58] = te) : te = t[58];
  let ee;
  t[59] !== r || t[60] !== H || t[61] !== q || t[62] !== z ? (ee = z ? x2i(s2f, {
    badge: r,
    color: H,
    children: q
  }) : q, t[59] = r, t[60] = H, t[61] = q, t[62] = z, t[63] = ee) : ee = t[63];
  let ne;
  t[64] !== O || t[65] !== F ? (ne = O ? x2i(JNf, {
    color: F
  }) : null, t[64] = O, t[65] = F, t[66] = ne) : ne = t[66];
  let oe;
  return t[67] !== G || t[68] !== n || t[69] !== i || t[70] !== j || t[71] !== Y.dataAttrs || t[72] !== ee || t[73] !== ne || t[74] !== Z || t[75] !== X || t[76] !== K || t[77] !== Q || t[78] !== te ? (oe = a2f(G, {
    ...Z,
    onKeyDown: X,
    onKeyUp: K,
    className: Q,
    style: te,
    ...Y.dataAttrs,
    disabled: j,
    "aria-label": n,
    "aria-labelledby": i,
    children: [ee, ne]
  }), t[67] = G, t[68] = n, t[69] = i, t[70] = j, t[71] = Y.dataAttrs, t[72] = ee, t[73] = ne, t[74] = Z, t[75] = X, t[76] = K, t[77] = Q, t[78] = te, t[79] = oe) : oe = t[79], oe;
}
var pF = W({
  "IconButton.js"() {
    "use strict";

    I(), Tf(), e2f(), bhl(), DOl(), o2f(), xM(), ip(), uIi();
  }
});
import { useState as kMs, useRef as c8t, useCallback as l8t, useEffect as wMs } from "./react-runtime/react/esm-index-production.js";
function l2f(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function u2f(e, t) {
  e && (e.style.transform = `translate(${t.positionX}px, ${t.positionY}px) scale(${t.scale})`);
}
function d2f(e) {
  return e !== void 0 && Number.isFinite(e.scale) && Number.isFinite(e.positionX) && Number.isFinite(e.positionY) && e.scale > 0;
}
function h2f(e, t) {
  const n = e.getBoundingClientRect();
  if (n.width <= 0 || n.height <= 0) return 1;
  const i = t.getBoundingClientRect(),
    r = i.width * EMs,
    s = i.height * EMs;
  if (r <= 0 || s <= 0) return 1;
  const o = Math.min(r / n.width, s / n.height);
  return Math.min(o, zGl);
}
function qGl(e, t, n) {
  const i = e.getBoundingClientRect();
  return {
    scale: n,
    positionX: (i.width - t.width * n) / 2,
    positionY: (i.height - t.height * n) / 2
  };
}
function CMs(e, t, n, i, r, s) {
  const o = l2f(e.scale * i, r, s),
    a = o / e.scale;
  return {
    scale: o,
    positionX: t - (t - e.positionX) * a,
    positionY: n - (n - e.positionY) * a
  };
}
function p2f(e) {
  const [t, n] = kMs(!1),
    [i, r] = kMs(null),
    [s, o] = kMs(null),
    a = c8t(null),
    c = c8t({
      scale: 1,
      positionX: 0,
      positionY: 0
    }),
    l = c8t(1),
    u = c8t({
      width: 0,
      height: 0
    }),
    h = c8t(!1),
    p = c8t({
      x: 0,
      y: 0
    }),
    g = l8t(E => {
      r(E);
    }, []),
    f = l8t(E => {
      o(E);
    }, []),
    v = l8t((E = !0) => {
      if (u2f(a.current, c.current), E) {
        const {
          scale: x,
          positionX: A,
          positionY: M
        } = c.current;
        e.onTransformChange?.({
          scale: x,
          positionX: A,
          positionY: M
        });
      }
    }, [e.onTransformChange]);
  wMs(() => {
    if (!e.isActive) {
      n(!1);
      return;
    }
    if (!i || !s) return;
    n(!1), c.current = {
      scale: 1,
      positionX: 0,
      positionY: 0
    }, v(!1);
    const E = requestAnimationFrame(() => {
      const x = s.getBoundingClientRect();
      u.current = {
        width: x.width,
        height: x.height
      };
      const A = h2f(s, i);
      l.current = A, c.current = d2f(e.initialTransform) ? e.initialTransform : qGl(i, u.current, A), v(), n(!0);
    });
    return () => cancelAnimationFrame(E);
  }, [i, s, v, e.initialTransform, e.isActive]), wMs(() => {
    if (!i || !e.enableZoom) return;
    const E = x => {
      x.preventDefault();
      const A = i.getBoundingClientRect(),
        M = x.clientX - A.left,
        D = x.clientY - A.top,
        L = x.deltaY < 0 ? 1 : -1;
      c.current = CMs(c.current, M, D, 1 + L * KGl, l.current, A2i), v();
    };
    return i.addEventListener("wheel", E, {
      passive: !1
    }), () => i.removeEventListener("wheel", E);
  }, [v, i, e.enableZoom]), wMs(() => {
    if (!i || !e.enablePan) return;
    const E = M => {
        M.button === 0 && (M.target instanceof Element && M.target.closest("a[href]") || (M.preventDefault(), h.current = !0, p.current = {
          x: M.clientX,
          y: M.clientY
        }, i.setPointerCapture(M.pointerId), i.style.cursor = "grabbing"));
      },
      x = M => {
        if (!h.current) return;
        const D = M.clientX - p.current.x,
          L = M.clientY - p.current.y;
        p.current = {
          x: M.clientX,
          y: M.clientY
        }, c.current.positionX += D, c.current.positionY += L, v();
      },
      A = M => {
        h.current && (h.current = !1, i.releasePointerCapture(M.pointerId), i.style.cursor = "grab");
      };
    return i.addEventListener("pointerdown", E), i.addEventListener("pointermove", x), i.addEventListener("pointerup", A), i.addEventListener("pointercancel", A), () => {
      i.removeEventListener("pointerdown", E), i.removeEventListener("pointermove", x), i.removeEventListener("pointerup", A), i.removeEventListener("pointercancel", A);
    };
  }, [v, i, e.enablePan]);
  const b = l8t(() => {
      if (!i) return;
      const E = i.getBoundingClientRect();
      c.current = CMs(c.current, E.width / 2, E.height / 2, 1 + TMs, l.current, A2i), v();
    }, [v, i]),
    y = l8t(() => {
      if (!i) return;
      const E = i.getBoundingClientRect();
      c.current = CMs(c.current, E.width / 2, E.height / 2, 1 - TMs, l.current, A2i), v();
    }, [v, i]),
    w = l8t(() => {
      i && (c.current = qGl(i, u.current, l.current), v());
    }, [v, i]);
  return {
    isReady: t,
    zoomIn: b,
    zoomOut: y,
    reset: w,
    viewportRef: g,
    contentRef: f,
    transformElRef: a
  };
}
var zGl,
  A2i,
  KGl,
  TMs,
  EMs,
  m2f = W({
    "useZoomPan.js"() {
      "use strict";

      I(), zGl = 5, A2i = 10, KGl = .05, TMs = .2, EMs = .75;
    }
  });
import { jsxs as IMs, Fragment as YGl, jsx as Qbt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as g2f } from "./react-runtime/react/esm-compiler-runtime-production.js";
function f2f() {
  return [{
    "ui--default-marker": "ui--default-marker",
    $$css: !0
  }, Jbt.root];
}
function v2f() {
  return Jbt.toolbar;
}
function XGl() {
  return Jbt.modal;
}
function _2f() {
  return Jbt.modalControls;
}
function b2f() {
  return Jbt.viewport;
}
function y2f() {
  return Jbt.transformContent;
}
function xMs(e) {
  const t = g2f(41),
    {
      isActive: n,
      enableZoom: i,
      enablePan: r,
      onClose: s,
      initialTransform: o,
      onTransformChange: a,
      controlsClassName: c,
      className: l,
      children: u
    } = e,
    h = i === void 0 ? !0 : i,
    p = r === void 0 ? !0 : r;
  let g;
  t[0] !== p || t[1] !== h || t[2] !== o || t[3] !== n || t[4] !== a ? (g = {
    enableZoom: h,
    enablePan: p,
    initialTransform: o,
    isActive: n,
    onTransformChange: a
  }, t[0] = p, t[1] = h, t[2] = o, t[3] = n, t[4] = a, t[5] = g) : g = t[5];
  const {
    isReady: f,
    zoomIn: v,
    zoomOut: b,
    reset: y,
    viewportRef: w,
    contentRef: E,
    transformElRef: x
  } = p2f(g);
  let A;
  t[6] !== c ? (A = qr({
    rootClass: "ui-expandable-node__modal-controls",
    stylexStyles: _2f(),
    className: c
  }), t[6] = c, t[7] = A) : A = t[7];
  const M = A;
  let D;
  t[8] !== l || t[9] !== p ? (D = qr({
    rootClass: "ui-expandable-node__modal-viewport",
    stylexStyles: b2f(),
    className: l,
    style: {
      cursor: p ? "grab" : "default"
    }
  }), t[8] = l, t[9] = p, t[10] = D) : D = t[10];
  const L = D;
  let O;
  t[11] !== f ? (O = qr({
    rootClass: "ui-expandable-node__transform-content",
    stylexStyles: y2f(),
    style: {
      opacity: f ? 1 : 0,
      transition: f ? "none" : "opacity 0.15s ease-out"
    }
  }), t[11] = f, t[12] = O) : O = t[12];
  const F = O;
  let H;
  t[13] !== h || t[14] !== y || t[15] !== v || t[16] !== b ? (H = h && IMs(YGl, {
    children: [Qbt(rp, {
      icon: "zoom-in",
      size: "md",
      iconSize: "base",
      "aria-label": "Zoom in",
      onClick: v
    }), Qbt(rp, {
      icon: "zoom-out",
      size: "md",
      iconSize: "base",
      "aria-label": "Zoom out",
      onClick: b
    }), Qbt(rp, {
      icon: "arrow-ccw",
      size: "md",
      iconSize: "base",
      "aria-label": "Reset zoom",
      onClick: y
    })]
  }), t[13] = h, t[14] = y, t[15] = v, t[16] = b, t[17] = H) : H = t[17];
  let B;
  t[18] !== s ? (B = s && Qbt(rp, {
    icon: "close",
    size: "md",
    iconSize: "base",
    "aria-label": "Close",
    onClick: s
  }), t[18] = s, t[19] = B) : B = t[19];
  let G;
  t[20] !== M.className || t[21] !== M.style || t[22] !== H || t[23] !== B ? (G = IMs("div", {
    className: M.className,
    style: M.style,
    children: [H, B]
  }), t[20] = M.className, t[21] = M.style, t[22] = H, t[23] = B, t[24] = G) : G = t[24];
  let j;
  t[25] !== u || t[26] !== E ? (j = Qbt("div", {
    ref: E,
    children: u
  }), t[25] = u, t[26] = E, t[27] = j) : j = t[27];
  let q;
  t[28] !== j || t[29] !== F.className || t[30] !== F.style || t[31] !== x ? (q = Qbt("div", {
    ref: x,
    className: F.className,
    style: F.style,
    children: j
  }), t[28] = j, t[29] = F.className, t[30] = F.style, t[31] = x, t[32] = q) : q = t[32];
  let z;
  t[33] !== q || t[34] !== L.className || t[35] !== L.style || t[36] !== w ? (z = Qbt("div", {
    ref: w,
    className: L.className,
    style: L.style,
    children: q
  }), t[33] = q, t[34] = L.className, t[35] = L.style, t[36] = w, t[37] = z) : z = t[37];
  let Y;
  return t[38] !== z || t[39] !== G ? (Y = IMs(YGl, {
    children: [G, z]
  }), t[38] = z, t[39] = G, t[40] = Y) : Y = t[40], Y;
}
var Jbt,
  AMs = W({
    "ZoomPanViewport.js"() {
      "use strict";

      I(), pF(), m2f(), yh(), Jbt = {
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
function S2f(e) {
  var t;
  return e >= 55296 && e <= 57343 || e > 1114111 ? 65533 : (t = ZGl.get(e)) !== null && t !== void 0 ? t : e;
}
var RMs,
  ZGl,
  QGl,
  JGl = W({
    "decode-codepoint.js"() {
      I(), ZGl = new Map([[0, 65533], [128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]), QGl = (RMs = String.fromCodePoint) !== null && RMs !== void 0 ? RMs : e => {
        let t = "";
        return e > 65535 && (e -= 65536, t += String.fromCharCode(e >>> 10 & 1023 | 55296), e = 56320 | e & 1023), t += String.fromCharCode(e), t;
      };
    }
  });
function k2f(e) {
  const t = typeof atob == "function" ? atob(e) : typeof Buffer.from == "function" ? Buffer.from(e, "base64").toString("binary") : new Buffer(e, "base64").toString("binary"),
    n = t.length & -2,
    i = new Uint16Array(n / 2);
  for (let r = 0, s = 0; r < n; r += 2) {
    const o = t.charCodeAt(r),
      a = t.charCodeAt(r + 1);
    i[s++] = o | a << 8;
  }
  return i;
}
var ejl = W({
    "decode-shared.js"() {
      I();
    }
  }),
  w2f = W({
    "decode-data-html.js"() {
      I(), ejl();
    }
  }),
  tjl,
  C2f = W({
    "decode-data-xml.js"() {
      I(), ejl(), tjl = k2f("AAJhZ2xxBwARABMAFQBtAg0AAAAAAA8AcAAmYG8AcwAnYHQAPmB0ADxg9SFvdCJg");
    }
  }),
  Yee,
  T2f = W({
    "bin-trie-flags.js"() {
      I(), (function (e) {
        e[e.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e[e.FLAG13 = 8192] = "FLAG13", e[e.BRANCH_LENGTH = 8064] = "BRANCH_LENGTH", e[e.JUMP_TABLE = 127] = "JUMP_TABLE";
      })(Yee || (Yee = {}));
    }
  });
function MMs(e) {
  return e >= J3.ZERO && e <= J3.NINE;
}
function E2f(e) {
  return e >= J3.UPPER_A && e <= J3.UPPER_F || e >= J3.LOWER_A && e <= J3.LOWER_F;
}
function I2f(e) {
  return e >= J3.UPPER_A && e <= J3.UPPER_Z || e >= J3.LOWER_A && e <= J3.LOWER_Z || MMs(e);
}
function x2f(e) {
  return e === J3.EQUALS || I2f(e);
}
function A2f(e) {
  let t = "";
  const n = new njl(e, i => t += QGl(i));
  return function (r, s) {
    let o = 0,
      a = 0;
    for (; (a = r.indexOf("&", a)) >= 0;) {
      t += r.slice(o, a), n.startEntity(s);
      const l = n.write(r, a + 1);
      if (l < 0) {
        o = a + n.end();
        break;
      }
      o = a + l, a = l === 0 ? o + 1 : o;
    }
    const c = t + r.slice(o);
    return t = "", c;
  };
}
function R2f(e, t, n, i) {
  const r = (t & Yee.BRANCH_LENGTH) >> 7,
    s = t & Yee.JUMP_TABLE;
  if (r === 0) return s !== 0 && i === s ? n : -1;
  if (s) {
    const l = i - s;
    return l < 0 || l >= r ? -1 : e[n + l] - 1;
  }
  const o = r + 1 >> 1;
  let a = 0,
    c = r - 1;
  for (; a <= c;) {
    const l = a + c >>> 1,
      u = l >> 1,
      p = e[n + u] >> (l & 1) * 8 & 255;
    if (p < i) a = l + 1;else if (p > i) c = l - 1;else return e[n + o + l];
  }
  return -1;
}
function M2f(e) {
  return ijl(e, yQe.Strict);
}