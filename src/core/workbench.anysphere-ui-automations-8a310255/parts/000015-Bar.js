function Bar(r) {
  const e = ofi(33),
    {
      icon: a,
      label: s,
      trailing: l,
      selected: u,
      multiline: p,
      onClick: m,
      disabled: b
    } = r,
    g = u === void 0 ? !1 : u,
    _ = p === void 0 ? !1 : p,
    {
      selectable: k
    } = Dar(),
    x = k && m !== void 0;
  let C;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (C = _n(par()), e[0] = C) : C = e[0];
  const E = C;
  let A;
  e[1] !== b || e[2] !== _ || e[3] !== m || e[4] !== g ? (A = Ne({
    rootClass: "ui-dialog-list-row",
    stylexStyles: mar({
      disabled: b === !0,
      interactive: m !== void 0,
      multiline: _,
      selected: g
    })
  }), e[1] = b, e[2] = _, e[3] = m, e[4] = g, e[5] = A) : A = e[5];
  const $ = A;
  let I;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (I = _n(far()), e[6] = I) : I = e[6];
  const R = I;
  let M;
  e[7] !== _ ? (M = _n(har({
    multiline: _
  })), e[7] = _, e[8] = M) : M = e[8];
  const P = M;
  let j;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (j = _n(gar()), e[9] = j) : j = e[9];
  const L = j;
  let z;
  e[10] !== a ? (z = a ? xz("div", {
    className: R.className,
    style: R.style,
    children: a
  }) : null, e[10] = a, e[11] = z) : z = e[11];
  let B;
  e[12] !== s || e[13] !== P.className || e[14] !== P.style ? (B = xz("div", {
    className: P.className,
    style: P.style,
    children: s
  }), e[12] = s, e[13] = P.className, e[14] = P.style, e[15] = B) : B = e[15];
  let F;
  e[16] !== l ? (F = l ? xz("div", {
    className: L.className,
    style: L.style,
    children: l
  }) : null, e[16] = l, e[17] = F) : F = e[17];
  let q;
  e[18] !== F || e[19] !== z || e[20] !== B ? (q = cfi(sfi, {
    children: [z, B, F]
  }), e[18] = F, e[19] = z, e[20] = B, e[21] = q) : q = e[21];
  const H = q;
  let Z;
  e[22] !== b || e[23] !== x || e[24] !== m || e[25] !== $.className || e[26] !== $.style || e[27] !== H || e[28] !== g ? (Z = m !== void 0 ? x ? xz("button", {
    "aria-selected": g,
    className: $.className,
    disabled: b,
    onClick: m,
    role: "option",
    style: $.style,
    type: "button",
    children: H
  }) : xz("button", {
    className: $.className,
    disabled: b,
    onClick: m,
    style: $.style,
    type: "button",
    children: H
  }) : xz("div", {
    className: $.className,
    style: $.style,
    children: H
  }), e[22] = b, e[23] = x, e[24] = m, e[25] = $.className, e[26] = $.style, e[27] = H, e[28] = g, e[29] = Z) : Z = e[29];
  const V = Z,
    K = x ? "presentation" : void 0;
  let X;
  return e[30] !== V || e[31] !== K ? (X = xz("li", {
    className: E.className,
    role: K,
    style: E.style,
    children: V
  }), e[30] = V, e[31] = K, e[32] = X) : X = e[32], X;
}
var Zxi = Te({
  "DialogListRow.tsx"() {
    "use strict";

    zo(), Li(), xC(), Far(), i(Bar, "DialogListRow");
  }
});
function qar(r) {
  const e = lfi(16);
  let a, s, l, u, p;
  e[0] !== r ? ({
    children: a,
    color: p,
    rootStyle: l,
    style: u,
    ...s
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = p === void 0 ? "primary" : p,
    {
      titleId: b
    } = Efe("Dialog.Title");
  let g;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (g = aNt(), e[6] = g) : g = e[6];
  let _;
  e[7] !== l ? (_ = [g, l], e[7] = l, e[8] = _) : _ = e[8];
  let k;
  return e[9] !== a || e[10] !== m || e[11] !== s || e[12] !== u || e[13] !== _ || e[14] !== b ? (k = ufi(xo, {
    as: "h2",
    id: b,
    size: "lg",
    color: m,
    ...s,
    rootStyle: _,
    className: "ui-dialog-title",
    style: u,
    children: a
  }), e[9] = a, e[10] = m, e[11] = s, e[12] = u, e[13] = _, e[14] = b, e[15] = k) : k = e[15], k;
}
var Kxi = Te({
  "DialogTitle.tsx"() {
    "use strict";

    DY(), xC(), QY(), i(qar, "DialogTitle");
  }
});
function Uar() {
  if (typeof document > "u" || document.body === null) return !0;
  const r = getComputedStyle(document.documentElement),
    e = r.overflowX === "visible" && r.overflowY === "visible" ? getComputedStyle(document.body) : r;
  return !fNt(e.overflowX) || !fNt(e.overflowY);
}
function Gar(r) {
  const e = dfi.toArray(r).filter(pfi);
  let a = !1,
    s = !1;
  for (let l = 0; l < e.length; l += 1) e[l].type === l3 && (l === 0 && (s = !0), l > 0 && e[l - 1]?.type === u3 && (a = !0, s = !0));
  return {
    headerBeforeContent: a,
    contentHasCompactTopPadding: s
  };
}
function War(r) {
  return r === void 0 ? {
    top: 40,
    right: 40,
    bottom: 40,
    left: 40
  } : typeof r == "number" ? {
    top: r,
    right: r,
    bottom: r,
    left: r
  } : {
    top: r.top ?? 0,
    right: r.right ?? 0,
    bottom: r.bottom ?? 0,
    left: r.left ?? 0
  };
}
function dNt(r, e, a = 1024, s = window) {
  const l = s.innerWidth - e.left - e.right,
    u = a !== null ? Math.min(l, a) : l,
    p = s.innerHeight - e.top - e.bottom;
  let m = u,
    b = u / r;
  b > p && (b = p, m = p * r);
  const g = e.left + (l - m) / 2,
    _ = e.top + (p - b) / 2;
  return {
    width: m,
    height: b,
    top: _,
    left: g
  };
}
function pNt(r, e, a) {
  return e <= 0 ? "none" : r.map(s => `${s} ${e}ms ${a}`).join(", ");
}
function Har(r) {
  return r.button === 0 && !r.ctrlKey;
}
function mNt(r) {
  return r.querySelector(Zar) !== null;
}
function xNe(r, e) {
  return r?.ownerDocument ?? e?.ownerDocument ?? (typeof document > "u" ? null : document);
}
function Var({
  children: r,
  size: e = "md",
  width: a,
  open: s,
  defaultOpen: l = !1,
  onOpenChange: u,
  role: p = "dialog",
  "aria-label": m,
  "aria-labelledby": b,
  "aria-describedby": g,
  "data-presentation": _,
  "data-block-global-shortcuts": k,
  className: x,
  backdropClassName: C,
  rootStylexStyles: E,
  backdropStylexStyles: A,
  fullscreenTransition: $,
  fullscreenBackdropTransition: I,
  style: R,
  closeOnBackdropClick: M = !0,
  closeOnOutsidePress: P = !0,
  closeOnEscape: j = !0,
  disableFocusTrap: L = !1,
  modal: z = !0,
  lockScroll: B = !0,
  ref: F,
  animationSource: q,
  aspectRatio: H,
  fullscreenViewportPadding: Z,
  fullscreenMaxWidth: V,
  onAnimationComplete: K,
  onTransitionStatusChange: X,
  transitionDuration: J,
  initialFocus: te,
  returnFocus: ne,
  onKeyDown: ie,
  dialogRootTabIndex: W = -1
}) {
  const [oe, le] = FM(l),
    Q = s !== void 0,
    ce = Q ? s : oe,
    de = a3(),
    [pe, ye] = FM(null),
    [ue, ge] = FM(!0),
    [we, Ce] = FM(!1);
  if (ce !== we && (Ce(ce), ce)) {
    ge(Uar());
    const Vn = de?.ownerDocument ?? (typeof document > "u" ? null : document),
      mr = Vn?.activeElement ?? null,
      Ji = mr?.ownerDocument.defaultView ?? null;
    ye(mr !== null && Ji !== null && mr instanceof Ji.HTMLElement && mr !== Vn?.body && mr.closest('[role="menu"],[role="listbox"]') === null ? mr : null);
  }
  const Ae = Sz(null);
  T8t(() => {
    Ae.current = pe;
  }, [pe]);
  const Se = e === "fullscreen",
    je = $?.durationMs ?? Aar,
    He = $?.easing ?? Tar,
    Ue = I?.durationMs ?? je,
    et = I?.easing ?? He,
    [ut, nt] = FM("idle"),
    [Ve, Ie] = FM(!1),
    De = Sz(null),
    Ze = Sz(null),
    Ge = Sz(K);
  Cz(() => {
    Ge.current = K;
  }, [K]);
  const at = Sz(X);
  Cz(() => {
    at.current = X;
  }, [X]);
  const Me = A8t(Vn => {
      Q || le(Vn), u?.(Vn);
    }, [Q, u]),
    We = Sz(null),
    re = A8t(() => {
      const Vn = xNe(de, We.current);
      if (Vn === null) return !0;
      const Ji = (de ?? Vn.body).querySelectorAll("[data-ui-dialog-root]");
      return Ji.item(Ji.length - 1) === We.current;
    }, [de]);
  Cz(() => {
    if (!Se || !ce || !q) return;
    Ze.current && (clearTimeout(Ze.current), Ze.current = null), nt("expanding");
    let Vn = null,
      mr = null;
    return Vn = requestAnimationFrame(() => {
      mr = requestAnimationFrame(() => {
        Ie(!0);
      });
    }), De.current = setTimeout(() => {
      nt("expanded"), Ge.current?.();
    }, je), () => {
      Vn !== null && cancelAnimationFrame(Vn), mr !== null && cancelAnimationFrame(mr), De.current && clearTimeout(De.current);
    };
  }, [Se, ce, q, je]);
  const Je = A8t(() => {
    !Se || ut === "collapsing" || (De.current && (clearTimeout(De.current), De.current = null), nt("collapsing"), Ie(!1), Ze.current = setTimeout(() => {
      Me(!1), nt("idle"), Ze.current = null, Ge.current?.();
    }, je));
  }, [Se, ut, Me, je]);
  Cz(() => () => {
    De.current && clearTimeout(De.current), Ze.current && clearTimeout(Ze.current);
  }, []);
  const {
      refs: rt,
      context: lt
    } = pfe({
      open: ce,
      onOpenChange: Se ? Vn => {
        Vn ? Me(!0) : Je();
      } : Me
    }),
    Fe = ev([rt.setFloating, We, F]),
    ze = cNe(lt),
    Re = lNe(lt, {
      outsidePressEvent: "mousedown",
      outsidePress: M && P ? Vn => Har(Vn) && re() : !1,
      escapeKey: !1
    }),
    vt = mNe(lt, {
      role: p
    }),
    {
      getFloatingProps: Rt
    } = dNe([ze, Re, vt]),
    ht = Rt(),
    wt = J ?? 300,
    {
      isMounted: dn,
      status: Vt
    } = vIt(lt, {
      duration: Se ? je : wt
    }),
    bn = Sz(Vt);
  T8t(() => {
    at.current?.(Vt);
  }, [Vt]);
  const {
      titleId: St,
      descriptionId: qt
    } = $ar(),
    [fn, Rn] = FM(!1),
    [Hn, Gt] = FM(!1);
  T8t(() => {
    const Vn = We.current;
    Rn(Vn !== null && Vn.querySelector(`[id="${St}"]`) !== null), Gt(Vn !== null && Vn.querySelector(`[id="${qt}"]`) !== null);
  });
  const vn = wTe(() => Gar(r), [r]),
    On = wTe(() => ({
      titleId: St,
      descriptionId: qt,
      onOpenChange: Se ? Vn => {
        Vn || Je();
      } : Me,
      headerBeforeContent: vn.headerBeforeContent,
      contentHasCompactTopPadding: vn.contentHasCompactTopPadding
    }), [St, qt, Me, Se, Je, vn.headerBeforeContent, vn.contentHasCompactTopPadding]),
    Bn = War(Z),
    pr = wTe(() => ({
      top: Bn.top,
      right: Bn.right,
      bottom: Bn.bottom,
      left: Bn.left
    }), [Bn.top, Bn.right, Bn.bottom, Bn.left]),
    on = wTe(() => {
      if (!Se || !q) return;
      const Vn = H ?? q.width / q.height,
        mr = dNt(Vn, pr, V, xNe(de, We.current)?.defaultView ?? window),
        Ji = q.width / mr.width,
        Ca = q.height / mr.height,
        fa = q.left + q.width / 2,
        po = q.top + q.height / 2,
        fs = mr.left + mr.width / 2,
        to = mr.top + mr.height / 2,
        Dc = fa - fs,
        Zo = po - to,
        bo = !Ve,
        yo = 8,
        xn = q.borderRadius ?? yo,
        ca = Math.max(Ji, Ca, .001),
        pi = xn / ca,
        Pr = bo ? pi : yo;
      return {
        position: "fixed",
        top: mr.top,
        left: mr.left,
        width: mr.width,
        height: mr.height,
        transform: bo ? `translate(${Dc}px, ${Zo}px) scale(${Ji}, ${Ca})` : "translate(0, 0) scale(1, 1)",
        transformOrigin: "center center",
        borderRadius: `${Pr}px`,
        overflow: "hidden",
        transition: pNt(["transform", "border-radius", "opacity"], je, He),
        willChange: bo ? "transform, border-radius" : "auto",
        contain: "layout"
      };
    }, [Se, q, H, pr, V, Ve, je, He, de]);
  Cz(() => {
    if (!Se || ut !== "expanded" || !q) return;
    const Vn = We.current;
    if (!Vn) return;
    const mr = H ?? q.width / q.height;
    let Ji = null;
    const Ca = Vn.ownerDocument.defaultView ?? window,
      fa = i(() => {
        Ji = null;
        const fs = dNt(mr, pr, V, Ca);
        Vn.style.top = `${fs.top}px`, Vn.style.left = `${fs.left}px`, Vn.style.width = `${fs.width}px`, Vn.style.height = `${fs.height}px`;
      }, "applySize"),
      po = i(() => {
        Ji === null && (Ji = Ca.requestAnimationFrame(fa));
      }, "onResize");
    return Ca.addEventListener("resize", po), () => {
      Ca.removeEventListener("resize", po), Ji !== null && Ca.cancelAnimationFrame(Ji);
    };
  }, [Se, ut, q, H, pr, V]);
  const zn = Se ? dn || ut === "collapsing" : dn,
    {
      portalLayerStyles: gn
    } = o3("modal", zn);
  if (Cz(() => {
    if (Se) {
      bn.current = Vt;
      return;
    }
    const Vn = bn.current;
    (Vt === "open" && Vn !== "open" || Vt === "unmounted" && Vn === "close") && Ge.current?.(), bn.current = Vt;
  }, [Se, Vt]), Cz(() => {
    if (!zn || !j) return;
    const Vn = xNe(de, We.current);
    if (Vn === null) return;
    const mr = new WeakSet(),
      Ji = i(fa => {
        fa.key === "Escape" && mNt(Vn) && mr.add(fa);
      }, "onKeyDownCapture"),
      Ca = i(fa => {
        fa.key === "Escape" && (fa.defaultPrevented || fa.isComposing || !re() || mr.has(fa) || mNt(Vn) || (fa.preventDefault(), fa.stopPropagation(), fa.stopImmediatePropagation(), Se ? Je() : Me(!1)));
      }, "onKeyDown_0");
    return Vn.addEventListener("keydown", Ji, !0), Vn.addEventListener("keydown", Ca), () => {
      Vn.removeEventListener("keydown", Ji, !0), Vn.removeEventListener("keydown", Ca);
    };
  }, [zn, j, re, Se, Je, de, Me]), !zn) return null;
  const Ke = b ?? (!m && fn ? St : void 0),
    $r = Vt,
    Dr = Ne({
      rootClass: "ui-dialog-backdrop",
      stylexStyles: [iar({
        fullscreen: Se,
        status: $r
      }), A],
      className: Wr(Se && "ui-dialog-backdrop--fullscreen", C),
      style: Se ? {
        opacity: Ve ? 1 : 0,
        transition: pNt(["opacity"], Ue, et),
        willChange: Ve ? "auto" : "opacity",
        ...gn
      } : gn
    }),
    Hi = Ne({
      rootClass: "ui-dialog",
      stylexStyles: [aar({
        fullscreen: Se,
        size: e,
        status: $r,
        width: a
      }), E],
      className: Wr(`ui-dialog--${e}`, x),
      style: Se ? {
        ...on,
        ...gn,
        ...R
      } : {
        ...gn,
        ...R
      }
    });
  return _Te(kNe.Provider, {
    value: On,
    children: mfi(KY, {
      ...(de ? {
        root: de
      } : {}),
      children: [z && _Te(iir, {
        className: Dr.className,
        lockScroll: B && ue,
        "data-status": Vt,
        "data-expanded": Se ? Ve : void 0,
        style: Dr.style,
        onClick: M ? Vn => {
          Vn.ctrlKey || re() && Vn.target === Vn.currentTarget && (Se ? Je() : Me(!1));
        } : void 0
      }), _Te(dfe, {
        context: lt,
        disabled: L,
        modal: z,
        ...(te !== void 0 ? {
          initialFocus: te
        } : {}),
        ...(ne !== void 0 ? {
          returnFocus: ne
        } : pe !== null ? {
          returnFocus: Ae
        } : {}),
        children: _Te("div", {
          ref: Fe,
          role: "dialog",
          tabIndex: W,
          "data-ui-dialog-root": "",
          className: Hi.className,
          style: Hi.style,
          "aria-label": m,
          "aria-labelledby": Ke,
          "aria-describedby": g ?? (Hn ? qt : void 0),
          "aria-modal": z ? "true" : void 0,
          "data-presentation": _,
          "data-block-global-shortcuts": k,
          "data-status": Vt,
          "data-animation-phase": Se ? ut : void 0,
          "data-expanded": Se ? Ve : void 0,
          ...ht,
          onKeyDown: Vn => {
            const mr = ht.onKeyDown;
            typeof mr == "function" && mr(Vn), Vn.defaultPrevented || ie?.(Vn);
          },
          children: r
        })
      })]
    })
  });
}
var fNt,
  Zar,
  rd,
  Kar = Te({
    "Dialog.tsx"() {
      "use strict";

      w1(), Li(), td(), s3(), xC(), qxi(), Uxi(), Nar(), QY(), Gxi(), Mar(), Par(), Wxi(), Hxi(), Vxi(), Zxi(), Kxi(), fNt = i(r => r === "hidden" || r === "clip", "isClippedOverflow"), i(Uar, "globalViewportCanScroll"), i(Gar, "getDialogLayoutHints"), i(War, "resolveInset"), i(dNt, "calculateFullscreenTarget"), i(pNt, "getTransitionStyle"), i(Har, "isPlainPrimaryMouseEvent"), Zar = ["[data-popup-open]", '[data-component="select-positioner"][data-open]', '[data-component="select-popup"][data-open]', '[data-component="menu-popup"][data-open]', '[role="listbox"][data-open]', '[role="menu"][data-open]'].join(", "), i(mNt, "hasOpenLayeredPopup"), i(xNe, "dialogOwnerDocument"), i(Var, "DialogRoot"), rd = Object.assign(Var, {
        Header: u3,
        HeaderLead: jar,
        Title: qar,
        Description: Rar,
        List: Oar,
        ListHeader: zar,
        ListRow: Bar,
        Content: l3,
        Footer: q4,
        Close: Iar
      });
    }
  });
function Xar(r) {
  const e = [];
  let a = -1;
  for (; ++a < r.length;) e[a] = eJ(r[a]);
  return Afe(s);
  function s(...l) {
    let u = -1;
    for (; ++u < e.length;) if (e[u].apply(this, l)) return !0;
    return !1;
  }
}
function Yar(r) {
  const e = r;
  return Afe(a);
  function a(s) {
    const l = s;
    let u;
    for (u in r) if (l[u] !== e[u]) return !1;
    return !0;
  }
}
function Jar(r) {
  return Afe(e);
  function e(a) {
    return a && a.type === r;
  }
}
function Afe(r) {
  return e;
  function e(a, s, l) {
    return !!(eor(a) && r.call(this, a, typeof s == "number" ? s : void 0, l || void 0));
  }
}
function Qar() {
  return !0;
}
function eor(r) {
  return r !== null && typeof r == "object" && "type" in r;
}
var eJ,
  Xxi = Te({
    "index.js"() {
      eJ = i((function (r) {
        if (r == null) return Qar;
        if (typeof r == "function") return Afe(r);
        if (typeof r == "object") return Array.isArray(r) ? Xar(r) : Yar(r);
        if (typeof r == "string") return Jar(r);
        throw new Error("Expected function, string, or object as test");
      }), "convert"), i(Xar, "anyFactory"), i(Yar, "propsFactory"), i(Jar, "typeFactory"), i(Afe, "castFactory"), i(Qar, "ok"), i(eor, "looksLikeANode");
    }
  }),
  CNe = Te({
    "index.js"() {
      Xxi();
    }
  });
function Yxi(r) {
  return r;
}
var Jxi = Te({
  "color.js"() {
    i(Yxi, "color");
  }
});
function tJ(r, e, a, s) {
  let l;
  typeof e == "function" && typeof a != "function" ? (s = a, a = e) : l = e;
  const u = eJ(l),
    p = s ? -1 : 1;
  m(r, void 0, [])();
  function m(b, g, _) {
    const k = b && typeof b == "object" ? b : {};
    if (typeof k.type == "string") {
      const C = typeof k.tagName == "string" ? k.tagName : typeof k.name == "string" ? k.name : void 0;
      Object.defineProperty(x, "name", {
        value: "node (" + (b.type + (C ? "<" + C + ">" : "")) + ")"
      });
    }
    return x;
    function x() {
      let C = hNt,
        E,
        A,
        $;
      if ((!e || u(b, g, _[_.length - 1] || void 0)) && (C = tor(a(b, _)), C[0] === SNe)) return C;
      if ("children" in b && b.children) {
        const I = b;
        if (I.children && C[0] !== ZT) for (A = (s ? I.children.length : -1) + p, $ = _.concat(I); A > -1 && A < I.children.length;) {
          const R = I.children[A];
          if (E = m(R, A, $)(), E[0] === SNe) return E;
          A = typeof E[1] == "number" ? E[1] : A + p;
        }
      }
      return C;
    }
  }
  i(m, "factory");
}
function tor(r) {
  return Array.isArray(r) ? r : typeof r == "number" ? [nJ, r] : r == null ? hNt : [r];
}
var hNt,
  nJ,
  SNe,
  ZT,
  Qxi = Te({
    "index.js"() {
      CNe(), Jxi(), hNt = [], nJ = !0, SNe = !1, ZT = "skip", i(tJ, "visitParents"), i(tor, "toResult");
    }
  }),
  Tfe = Te({
    "index.js"() {
      Qxi();
    }
  });
function U4(r, e, a, s) {
  let l, u, p;
  typeof e == "function" && typeof a != "function" ? (u = void 0, p = e, l = a) : (u = e, p = a, l = s), tJ(r, u, m, l);
  function m(b, g) {
    const _ = g[g.length - 1],
      k = _ ? _.children.indexOf(b) : void 0;
    return p(b, k, _);
  }
  i(m, "overload");
}
var e4i = Te({
    "index.js"() {
      Tfe(), Tfe(), i(U4, "visit");
    }
  }),
  $fe = Te({
    "index.js"() {
      e4i();
    }
  });
function nor({
  defaultOrigin: r = "",
  allowedLinkPrefixes: e = [],
  allowedImagePrefixes: a = [],
  allowDataImages: s = !1,
  allowedProtocols: l = [],
  blockedImageClass: u = "inline-block bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-3 py-1 rounded text-sm",
  blockedLinkClass: p = "text-gray-500",
  linkBlockPolicy: m = NB.indicator,
  imageBlockPolicy: b = NB.indicator
}) {
  const g = e.length && !e.every(k => k === "*"),
    _ = a.length && !a.every(k => k === "*");
  if (!r && (g || _)) throw new Error("defaultOrigin is required when allowedLinkPrefixes or allowedImagePrefixes are provided");
  return k => {
    const x = cor(r, e, a, s, l, u, p, m, b);
    yNt(k), U4(k, x);
  };
}
function gNt(r, e) {
  if (typeof r != "string") return null;
  try {
    return new URL(r);
  } catch {
    if (e) try {
      return new URL(r, e);
    } catch {
      return null;
    }
    if (r.startsWith("/") || r.startsWith("./") || r.startsWith("../")) try {
      return new URL(r, "http://example.com");
    } catch {
      return null;
    }
    return null;
  }
}
function ror(r) {
  return typeof r != "string" ? !1 : r.startsWith("/") || r.startsWith("./") || r.startsWith("../");
}
function bNt(r, e, a, s = !1, l = !1, u = []) {
  if (!r) return null;
  if (typeof r == "string" && r.startsWith("#") && !l) try {
    if (new URL(r, "http://example.com").hash === r) return r;
  } catch {}
  if (typeof r == "string" && r.startsWith("data:")) return l && s && r.startsWith("data:image/") ? r : null;
  if (typeof r == "string" && r.startsWith("blob:")) {
    try {
      if (new URL(r).protocol === "blob:" && r.length > 5) {
        const _ = r.substring(5);
        if (_ && _.length > 0 && _ !== "invalid") return r;
      }
    } catch {
      return null;
    }
    return null;
  }
  const p = gNt(r, a);
  if (!p || sor.has(p.protocol) || !(oor.has(p.protocol) || u.includes(p.protocol) || u.includes("*"))) return null;
  if (p.protocol === "mailto:" || !p.protocol.match(/^https?:$/)) return p.href;
  const b = ror(r);
  return p && e.some(g => {
    const _ = gNt(g, a);
    return !_ || _.origin !== p.origin ? !1 : p.href.startsWith(_.href);
  }) ? b ? p.pathname + p.search + p.hash : p.href : e.includes("*") ? p.protocol !== "https:" && p.protocol !== "http:" ? null : b ? p.pathname + p.search + p.hash : p.href : null;
}
function yNt(r) {
  if ("children" in r && Array.isArray(r.children)) {
    r.children = r.children.filter(e => e != null);
    for (const e of r.children) yNt(e);
  }
}
function ior(r, e, a) {
  return e === NB.remove ? {
    type: "remove"
  } : e === NB.textOnly ? {
    type: "replace",
    element: {
      type: "element",
      tagName: "span",
      properties: {},
      children: [...r.children]
    }
  } : {
    type: "replace",
    element: {
      type: "element",
      tagName: "span",
      properties: {
        title: "Blocked URL: " + String(r.properties.href),
        class: a
      },
      children: [...r.children, {
        type: "text",
        value: " [blocked]"
      }]
    }
  };
}
function aor(r, e, a) {
  if (e === NB.remove) return {
    type: "remove"
  };
  if (e === NB.textOnly) {
    const s = String(r.properties.alt || "");
    return s ? {
      type: "replace",
      element: {
        type: "element",
        tagName: "span",
        properties: {},
        children: [{
          type: "text",
          value: s
        }]
      }
    } : {
      type: "remove"
    };
  }
  return {
    type: "replace",
    element: {
      type: "element",
      tagName: "span",
      properties: {
        class: a
      },
      children: [{
        type: "text",
        value: "[Image blocked: " + String(r.properties.alt || "No description") + "]"
      }]
    }
  };
}
var NB,
  oor,
  sor,
  ENe,
  cor,
  t4i = Te({
    "index.js"() {
      $fe(), NB = {
        indicator: "indicator",
        textOnly: "text-only",
        remove: "remove"
      }, i(nor, "harden"), i(gNt, "parseUrl"), i(ror, "isPathRelativeUrl"), oor = new Set(["https:", "http:", "irc:", "ircs:", "mailto:", "xmpp:", "blob:"]), sor = new Set(["javascript:", "data:", "file:", "vbscript:"]), i(bNt, "transformUrl"), i(yNt, "stripNullChildren"), ENe = Symbol("node-seen"), i(ior, "resolveLinkBlockPolicy"), i(aor, "resolveImageBlockPolicy"), cor = i((r, e, a, s, l, u, p, m, b) => {
        const g = i((_, k, x) => {
          if (_.type !== "element" || _[ENe]) return nJ;
          if (_.tagName === "a") {
            const C = bNt(_.properties.href, e, r, !1, !1, l);
            if (C === null) {
              if (_[ENe] = !0, U4(_, g), x && typeof k == "number") {
                const E = ior(_, m, p);
                if (E.type === "remove") return x.children.splice(k, 1), [ZT, k];
                x.children[k] = E.element;
              }
              return ZT;
            } else return _.properties.href = C, _.properties.target = "_blank", _.properties.rel = "noopener noreferrer", nJ;
          }
          if (_.tagName === "img") {
            const C = bNt(_.properties.src, a, r, s, !0, l);
            if (C === null) {
              if (_[ENe] = !0, U4(_, g), x && typeof k == "number") {
                const E = aor(_, b, u);
                if (E.type === "remove") return x.children.splice(k, 1), [ZT, k];
                x.children[k] = E.element;
              }
              return ZT;
            } else return _.properties.src = C, nJ;
          }
          return nJ;
        }, "visitor");
        return g;
      }, "createVisitor");
    }
  }),
  wNt,
  Ife,
  rJ,
  Nfe,
  ANe,
  TNe,
  $Ne,
  INe,
  _Nt,
  vNt,
  lor = Te({
    "types.js"() {
      wNt = -1, Ife = 0, rJ = 1, Nfe = 2, ANe = 3, TNe = 4, $Ne = 5, INe = 6, _Nt = 7, vNt = 8;
    }
  }),
  kNt,
  uor,
  xNt,
  n4i = Te({
    "deserialize.js"() {
      lor(), kNt = typeof self == "object" ? self : globalThis, uor = i((r, e) => {
        const a = i((l, u) => (r.set(u, l), l), "as"),
          s = i(l => {
            if (r.has(l)) return r.get(l);
            const [u, p] = e[l];
            switch (u) {
              case Ife:
              case wNt:
                return a(p, l);
              case rJ:
                {
                  const m = a([], l);
                  for (const b of p) m.push(s(b));
                  return m;
                }
              case Nfe:
                {
                  const m = a({}, l);
                  for (const [b, g] of p) m[s(b)] = s(g);
                  return m;
                }
              case ANe:
                return a(new Date(p), l);
              case TNe:
                {
                  const {
                    source: m,
                    flags: b
                  } = p;
                  return a(new RegExp(m, b), l);
                }
              case $Ne:
                {
                  const m = a(new Map(), l);
                  for (const [b, g] of p) m.set(s(b), s(g));
                  return m;
                }
              case INe:
                {
                  const m = a(new Set(), l);
                  for (const b of p) m.add(s(b));
                  return m;
                }
              case _Nt:
                {
                  const {
                    name: m,
                    message: b
                  } = p;
                  return a(new kNt[m](b), l);
                }
              case vNt:
                return a(BigInt(p), l);
              case "BigInt":
                return a(Object(BigInt(p)), l);
              case "ArrayBuffer":
                return a(new Uint8Array(p).buffer, p);
              case "DataView":
                {
                  const {
                    buffer: m
                  } = new Uint8Array(p);
                  return a(new DataView(m), p);
                }
            }
            return a(new kNt[u](p), l);
          }, "unpair");
        return s;
      }, "deserializer"), xNt = i(r => uor(new Map(), r)(0), "deserialize");
    }
  }),
  RB,
  dor,
  por,
  iJ,
  Rfe,
  mor,
  CNt,
  r4i = Te({
    "serialize.js"() {
      lor(), RB = "", {
        toString: dor
      } = {}, {
        keys: por
      } = Object, iJ = i(r => {
        const e = typeof r;
        if (e !== "object" || !r) return [Ife, e];
        const a = dor.call(r).slice(8, -1);
        switch (a) {
          case "Array":
            return [rJ, RB];
          case "Object":
            return [Nfe, RB];
          case "Date":
            return [ANe, RB];
          case "RegExp":
            return [TNe, RB];
          case "Map":
            return [$Ne, RB];
          case "Set":
            return [INe, RB];
          case "DataView":
            return [rJ, a];
        }
        return a.includes("Array") ? [rJ, a] : a.includes("Error") ? [_Nt, a] : [Nfe, a];
      }, "typeOf"), Rfe = i(([r, e]) => r === Ife && (e === "function" || e === "symbol"), "shouldSkip"), mor = i((r, e, a, s) => {
        const l = i((p, m) => {
            const b = s.push(p) - 1;
            return a.set(m, b), b;
          }, "as"),
          u = i(p => {
            if (a.has(p)) return a.get(p);
            let [m, b] = iJ(p);
            switch (m) {
              case Ife:
                {
                  let _ = p;
                  switch (b) {
                    case "bigint":
                      m = vNt, _ = p.toString();
                      break;
                    case "function":
                    case "symbol":
                      if (r) throw new TypeError("unable to serialize " + b);
                      _ = null;
                      break;
                    case "undefined":
                      return l([wNt], p);
                  }
                  return l([m, _], p);
                }
              case rJ:
                {
                  if (b) {
                    let x = p;
                    return b === "DataView" ? x = new Uint8Array(p.buffer) : b === "ArrayBuffer" && (x = new Uint8Array(p)), l([b, [...x]], p);
                  }
                  const _ = [],
                    k = l([m, _], p);
                  for (const x of p) _.push(u(x));
                  return k;
                }
              case Nfe:
                {
                  if (b) switch (b) {
                    case "BigInt":
                      return l([b, p.toString()], p);
                    case "Boolean":
                    case "Number":
                    case "String":
                      return l([b, p.valueOf()], p);
                  }
                  if (e && "toJSON" in p) return u(p.toJSON());
                  const _ = [],
                    k = l([m, _], p);
                  for (const x of por(p)) (r || !Rfe(iJ(p[x]))) && _.push([u(x), u(p[x])]);
                  return k;
                }
              case ANe:
                return l([m, p.toISOString()], p);
              case TNe:
                {
                  const {
                    source: _,
                    flags: k
                  } = p;
                  return l([m, {
                    source: _,
                    flags: k
                  }], p);
                }
              case $Ne:
                {
                  const _ = [],
                    k = l([m, _], p);
                  for (const [x, C] of p) (r || !(Rfe(iJ(x)) || Rfe(iJ(C)))) && _.push([u(x), u(C)]);
                  return k;
                }
              case INe:
                {
                  const _ = [],
                    k = l([m, _], p);
                  for (const x of p) (r || !Rfe(iJ(x))) && _.push(u(x));
                  return k;
                }
            }
            const {
              message: g
            } = p;
            return l([m, {
              name: b,
              message: g
            }], p);
          }, "pair");
        return u;
      }, "serializer"), CNt = i((r, {
        json: e,
        lossy: a
      } = {}) => {
        const s = [];
        return mor(!(e || a), !!e, new Map(), s)(r), s;
      }, "serialize");
    }
  }),
  uP,
  NNe = Te({
    "index.js"() {
      n4i(), r4i(), uP = typeof structuredClone == "function" ? (r, e) => e && ("json" in e || "lossy" in e) ? xNt(CNt(r, e)) : structuredClone(r) : (r, e) => xNt(CNt(r, e));
    }
  });
function i4i() {}
var qS = Te({
    "default.js"() {
      i(i4i, "ok");
    }
  }),
  SNt,
  aJ,
  hor = Te({
    "schema.js"() {
      SNt = class {
        constructor(e, a, s) {
          this.normal = a, this.property = e, s && (this.space = s);
        }
      }, i(SNt, "Schema"), aJ = SNt, aJ.prototype.normal = {}, aJ.prototype.property = {}, aJ.prototype.space = void 0;
    }
  });
function ENt(r, e) {
  const a = {},
    s = {};
  for (const l of r) Object.assign(a, l.property), Object.assign(s, l.normal);
  return new aJ(a, s, e);
}
var a4i = Te({
  "merge.js"() {
    hor(), i(ENt, "merge");
  }
});
function oJ(r) {
  return r.toLowerCase();
}
var ANt = Te({
    "normalize.js"() {
      i(oJ, "normalize");
    }
  }),
  TNt,
  gw,
  gor = Te({
    "info.js"() {
      TNt = class {
        constructor(e, a) {
          this.attribute = a, this.property = e;
        }
      }, i(TNt, "Info"), gw = TNt, gw.prototype.attribute = "", gw.prototype.booleanish = !1, gw.prototype.boolean = !1, gw.prototype.commaOrSpaceSeparated = !1, gw.prototype.commaSeparated = !1, gw.prototype.defined = !1, gw.prototype.mustUseProperty = !1, gw.prototype.number = !1, gw.prototype.overloadedBoolean = !1, gw.prototype.property = "", gw.prototype.spaceSeparated = !1, gw.prototype.space = void 0;
    }
  }),
  RNe = {};
Qr(RNe, {
  boolean: () => Mc,
  booleanish: () => Yh,
  commaOrSpaceSeparated: () => nv,
  commaSeparated: () => MB,
  number: () => Di,
  overloadedBoolean: () => MNe,
  spaceSeparated: () => Ap
});
function dP() {
  return 2 ** ++bor;
}
var bor,
  Mc,
  Yh,
  MNe,
  Di,
  Ap,
  MB,
  nv,
  PNe = Te({
    "types.js"() {
      bor = 0, Mc = dP(), Yh = dP(), MNe = dP(), Di = dP(), Ap = dP(), MB = dP(), nv = dP(), i(dP, "increment");
    }
  });
function $Nt(r, e, a) {
  a && (r[e] = a);
}
var jNe,
  INt,
  LNe,
  yor = Te({
    "defined-info.js"() {
      gor(), PNe(), jNe = Object.keys(RNe), INt = class extends gw {
        constructor(e, a, s, l) {
          let u = -1;
          if (super(e, a), $Nt(this, "space", l), typeof s == "number") for (; ++u < jNe.length;) {
            const p = jNe[u];
            $Nt(this, jNe[u], (s & RNe[p]) === RNe[p]);
          }
        }
      }, i(INt, "DefinedInfo"), LNe = INt, LNe.prototype.defined = !0, i($Nt, "mark");
    }
  });
function PB(r) {
  const e = {},
    a = {};
  for (const [s, l] of Object.entries(r.properties)) {
    const u = new LNe(s, r.transform(r.attributes || {}, s), l, r.space);
    r.mustUseProperty && r.mustUseProperty.includes(s) && (u.mustUseProperty = !0), e[s] = u, a[oJ(s)] = s, a[oJ(u.attribute)] = s;
  }
  return new aJ(e, a, r.space);
}
var sJ = Te({
    "create.js"() {
      ANt(), yor(), hor(), i(PB, "create");
    }
  }),
  NNt,
  o4i = Te({
    "aria.js"() {
      sJ(), PNe(), NNt = PB({
        properties: {
          ariaActiveDescendant: null,
          ariaAtomic: Yh,
          ariaAutoComplete: null,
          ariaBusy: Yh,
          ariaChecked: Yh,
          ariaColCount: Di,
          ariaColIndex: Di,
          ariaColSpan: Di,
          ariaControls: Ap,
          ariaCurrent: null,
          ariaDescribedBy: Ap,
          ariaDetails: null,
          ariaDisabled: Yh,
          ariaDropEffect: Ap,
          ariaErrorMessage: null,
          ariaExpanded: Yh,
          ariaFlowTo: Ap,
          ariaGrabbed: Yh,
          ariaHasPopup: null,
          ariaHidden: Yh,
          ariaInvalid: null,
          ariaKeyShortcuts: null,
          ariaLabel: null,
          ariaLabelledBy: Ap,
          ariaLevel: Di,
          ariaLive: null,
          ariaModal: Yh,
          ariaMultiLine: Yh,
          ariaMultiSelectable: Yh,
          ariaOrientation: null,
          ariaOwns: Ap,
          ariaPlaceholder: null,
          ariaPosInSet: Di,
          ariaPressed: Yh,
          ariaReadOnly: Yh,
          ariaRelevant: null,
          ariaRequired: Yh,
          ariaRoleDescription: Ap,
          ariaRowCount: Di,
          ariaRowIndex: Di,
          ariaRowSpan: Di,
          ariaSelected: Yh,
          ariaSetSize: Di,
          ariaSort: null,
          ariaValueMax: Di,
          ariaValueMin: Di,
          ariaValueNow: Di,
          ariaValueText: null,
          role: null
        },
        transform(r, e) {
          return e === "role" ? e : "aria-" + e.slice(4).toLowerCase();
        }
      });
    }
  });
function RNt(r, e) {
  return e in r ? r[e] : e;
}
var wor = Te({
  "case-sensitive-transform.js"() {
    i(RNt, "caseSensitiveTransform");
  }
});
function MNt(r, e) {
  return RNt(r, e.toLowerCase());
}