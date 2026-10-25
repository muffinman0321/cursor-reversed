function Rip(t) {
  const e = isS(12),
    {
      children: n,
      defaultOpen: i,
      open: r,
      onOpenChange: s
    } = t,
    o = i === void 0 ? !0 : i,
    [a, l] = UW(r, o, s, "Sidebar.Provider");
  let c;
  e[0] !== l ? (c = b => {
    l(b);
  }, e[0] = l, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] !== l ? (d = () => {
    l(asS);
  }, e[2] = l, e[3] = d) : d = e[3];
  const h = d,
    p = a ? "expanded" : "collapsed";
  let f;
  e[4] !== a || e[5] !== u || e[6] !== p || e[7] !== h ? (f = {
    state: p,
    open: a,
    setOpen: u,
    toggleSidebar: h
  }, e[4] = a, e[5] = u, e[6] = p, e[7] = h, e[8] = f) : f = e[8];
  const g = f;
  let _;
  return e[9] !== n || e[10] !== g ? (_ = nsS(Bwa.Provider, {
    value: g,
    children: n
  }), e[9] = n, e[10] = g, e[11] = _) : _ = e[11], _;
}
function asS(t) {
  return !t;
}
var Bwa,
  Pip = L({
    "SidebarContext.js"() {
      "use strict";

      E(), Ihe(), Bwa = rsS(null);
    }
  });
import { jsx as Uwa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lsS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Mip, useContext as Dip, useEffect as jwa, useSyncExternalStore as csS, useState as Nip, useRef as R7r, useCallback as uae, useMemo as P7r, useLayoutEffect as Lip, useEffectEvent as usS } from "./react-runtime/react/esm-index-production.js";
function Oip() {
  return Dip(Hwa);
}
function dsS() {}
function hsS(t) {
  const e = lsS(16),
    {
      disabled: n,
      id: i,
      isHighlightControlled: r,
      ref: s
    } = t,
    o = Dip(Wwa);
  let a, l;
  e[0] !== n || e[1] !== i || e[2] !== o || e[3] !== s ? (a = () => {
    if (!(!o || n)) return o.registerItem(i, s), () => {
      o.unregisterItem(i);
    };
  }, l = [n, i, o, s], e[0] = n, e[1] = i, e[2] = o, e[3] = s, e[4] = a, e[5] = l) : (a = e[4], l = e[5]), jwa(a, l);
  let c;
  e[6] !== n || e[7] !== i || e[8] !== r || e[9] !== o ? (c = p => !o || n || r ? dsS : o.subscribeToItem(i, p), e[6] = n, e[7] = i, e[8] = r, e[9] = o, e[10] = c) : c = e[10];
  const u = c;
  let d;
  e[11] !== n || e[12] !== i || e[13] !== r || e[14] !== o ? (d = () => !o || n || r ? !1 : o.isItemHighlighted(i), e[11] = n, e[12] = i, e[13] = r, e[14] = o, e[15] = d) : d = e[15];
  const h = d;
  return csS(u, h, h);
}
function psS(t) {
  if (!t) return !1;
  let e = t;
  for (; e;) {
    if (e.dataset.collapsed === "true") return !0;
    e = e.parentElement;
  }
  return !1;
}
function msS(t, e) {
  const n = t.ref.current,
    i = e.ref.current;
  return !n || !i || n === i ? 0 : n.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
function Fip(t) {
  return t instanceof HTMLElement && (t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT");
}
function fsS(t, e) {
  return e == null || !(t instanceof Node) ? !1 : (e.closest("[data-sidebar-menu-button]") ?? e).contains(t);
}
function $wa({
  children: t,
  onHighlightChange: e,
  onItemSelect: n
}) {
  const [i, r] = Nip(null),
    s = R7r(new Map()),
    o = R7r(new Map()),
    a = R7r(null),
    l = uae(() => Array.from(s.current.values()).filter(H => H.ref.current && !psS(H.ref.current)).sort(msS), []),
    [c, u] = Nip(0),
    d = uae(() => {
      const H = l().length;
      u(H);
    }, [l]),
    h = R7r(!1),
    p = P7r(() => NSa(d), [d]),
    f = uae(() => {
      h.current || p.schedule();
    }, [p]);
  jwa(() => (h.current = !1, p.schedule(), () => {
    h.current = !0, p.cancel();
  }), [p]);
  const g = uae((H, W) => {
      s.current.set(H, {
        id: H,
        ref: W
      }), f();
    }, [f]),
    _ = uae(H => {
      s.current.delete(H), f();
    }, [f]),
    b = uae((H, W) => {
      const z = o.current.get(H),
        K = z ?? new Set();
      return z || o.current.set(H, K), K.add(W), () => {
        K.delete(W), K.size === 0 && o.current.delete(H);
      };
    }, []),
    y = uae(H => a.current === H, []),
    S = uae(H => {
      if (H === null) return;
      const W = o.current.get(H);
      if (W) for (const z of W) z();
    }, []),
    k = uae(H => {
      r(W => {
        const z = l(),
          K = z.findIndex(X => X.id === W),
          G = typeof H == "function" ? H(K) : H,
          Y = Math.max(-1, Math.min(z.length - 1, G)),
          Q = z[Y]?.id ?? null;
        return Q !== W && e && e(Y, Q), Q;
      });
    }, [l, e]),
    w = P7r(() => i === null ? -1 : l().findIndex(H => H.id === i), [i, l, c]);
  Lip(() => {
    const H = a.current;
    H !== i && (a.current = i, S(H), S(i));
  }, [i, S]);
  const T = uae(H => i === H, [i]),
    I = uae(() => {
      k(H => {
        const W = l();
        return W.length === 0 ? -1 : H < 0 ? 0 : Math.min(H + 1, W.length - 1);
      });
    }, [k, l]),
    A = uae(() => {
      k(H => {
        const W = l();
        return W.length === 0 ? -1 : H < 0 ? W.length - 1 : Math.max(H - 1, 0);
      });
    }, [k, l]),
    P = uae(() => {
      const H = i === null ? void 0 : s.current.get(i);
      H?.ref.current && (H.ref.current.click(), n?.(H.id), k(-1));
    }, [i, n, k]),
    M = uae(() => {
      k(-1);
    }, [k]),
    N = uae(H => {
      if (!Fip(H.target)) {
        if (H.defaultPrevented) {
          (H.key === "Enter" || H.key === " ") && w >= 0 && M();
          return;
        }
        switch (H.key) {
          case "ArrowDown":
            H.preventDefault(), I();
            break;
          case "ArrowUp":
            H.preventDefault(), A();
            break;
          case "Home":
            H.preventDefault(), k(0);
            break;
          case "End":
            H.preventDefault(), k(l().length - 1);
            break;
          case "Tab":
            w >= 0 && M();
            break;
          case "Escape":
            w >= 0 && (H.preventDefault(), M());
            break;
        }
      }
    }, [w, I, A, l, k, M]),
    O = uae(H => {
      w < 0 || H.key !== "Enter" && H.key !== " " || Fip(H.target) || (H.preventDefault(), H.stopPropagation(), P());
    }, [w, P]),
    U = usS(H => {
      if (w < 0) return;
      const W = i === null ? null : s.current.get(i)?.ref.current;
      fsS(H.target, W) || M();
    });
  jwa(() => {
    const H = W => {
      U(W);
    };
    return document.addEventListener("focusin", H), document.addEventListener("pointerdown", H), () => {
      document.removeEventListener("focusin", H), document.removeEventListener("pointerdown", H);
    };
  }, []), Lip(() => {
    i !== null && s.current.get(i)?.ref.current?.scrollIntoView({
      block: "nearest",
      inline: "nearest"
    });
  }, [i]);
  const j = P7r(() => ({
      highlightedIndex: w,
      setHighlightedIndex: k,
      highlightedId: i,
      registerItem: g,
      unregisterItem: _,
      isItemHighlighted: T,
      getVisibleItems: l,
      navigateNext: I,
      navigatePrevious: A,
      selectHighlighted: P,
      clearHighlight: M,
      visibleItemCount: c,
      handleNavigationKeyDown: N
    }), [w, k, i, g, _, T, l, I, A, P, M, c, N]),
    $ = P7r(() => ({
      registerItem: g,
      unregisterItem: _,
      subscribeToItem: b,
      isItemHighlighted: y
    }), [g, _, b, y]);
  return Uwa(Wwa.Provider, {
    value: $,
    children: Uwa(Hwa.Provider, {
      value: j,
      children: Uwa("div", {
        onKeyDown: N,
        onKeyDownCapture: O,
        role: "presentation",
        style: {
          display: "contents"
        },
        children: t
      })
    })
  });
}
var Hwa,
  Wwa,
  Bip = L({
    "SidebarNavigationContext.js"() {
      "use strict";

      E(), LSa(), Hwa = Mip(null), Wwa = Mip(null);
    }
  });
import { jsx as awe, jsxs as M7r } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as D7r } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as gsS, useContext as vsS, useRef as _sS, useId as bsS, cloneElement as ysS } from "./react-runtime/react/esm-index-production.js";
function Uip(t) {
  const e = vsS(Kwa);
  if (!e) throw new Error(`${t} must be used within Sidebar.Section`);
  return e;
}
function SsS(t) {
  return typeof t == "object" && "element" in t;
}
function Gwa(t) {
  const e = D7r(22);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    children: n,
    className: i,
    expanded: r,
    onExpandedChange: s,
    ref: o,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  let l;
  e[7] !== r || e[8] !== s ? (l = {
    expanded: r,
    onExpandedChange: s
  }, e[7] = r, e[8] = s, e[9] = l) : l = e[9];
  const c = l;
  let u;
  e[10] !== i ? (u = yr({
    rootClass: "ui-sidebar-section",
    stylexStyles: YrS(),
    className: i
  }), e[10] = i, e[11] = u) : u = e[11];
  const d = u,
    h = r || void 0;
  let p;
  e[12] !== n || e[13] !== c ? (p = awe(Kwa.Provider, {
    value: c,
    children: n
  }), e[12] = n, e[13] = c, e[14] = p) : p = e[14];
  let f;
  return e[15] !== o || e[16] !== d.className || e[17] !== d.style || e[18] !== a || e[19] !== h || e[20] !== p ? (f = awe("section", {
    ref: o,
    className: d.className,
    style: d.style,
    "data-expanded": h,
    ...a,
    children: p
  }), e[15] = o, e[16] = d.className, e[17] = d.style, e[18] = a, e[19] = h, e[20] = p, e[21] = f) : f = e[21], f;
}
function qwa(t) {
  const e = D7r(53),
    {
      actions: n,
      actionsClassName: i,
      className: r,
      icon: s,
      onClick: o,
      onKeyDown: a,
      onMouseDown: l,
      ref: c,
      subtitle: u,
      title: d,
      trailingBand: h,
      ...p
    } = t,
    f = h === void 0 ? "default" : h,
    {
      expanded: g,
      onExpandedChange: _
    } = Uip("Sidebar.SectionHead"),
    b = xD(),
    y = !!n;
  let S;
  e[0] !== u ? (S = u?.trim(), e[0] = u, e[1] = S) : S = e[1];
  const k = S,
    w = k !== void 0 && k.length > 0,
    T = _sS(null),
    I = bsS(),
    A = Lwa(p),
    M = p["aria-label"] !== void 0 || p["aria-labelledby"] !== void 0 ? void 0 : I;
  let N;
  e[2] !== g || e[3] !== o || e[4] !== _ ? (N = G => {
    _?.(!g), o?.(G);
  }, e[2] = g, e[3] = o, e[4] = _, e[5] = N) : N = e[5];
  const O = N;
  let U;
  e[6] !== g || e[7] !== _ || e[8] !== a ? (U = G => {
    !Owa(G, T) && (G.key === "Enter" || G.key === " ") && (G.preventDefault(), _?.(!g)), a?.(G);
  }, e[6] = g, e[7] = _, e[8] = a, e[9] = U) : U = e[9];
  const j = U;
  let $;
  e[10] !== l ? ($ = G => {
    l?.(G), xip(G, T);
  }, e[10] = l, e[11] = $) : $ = e[11];
  const H = $;
  let W;
  e[12] !== c ? (W = [T, c], e[12] = c, e[13] = W) : W = e[13];
  const z = H6(W);
  let K;
  if (e[14] !== n || e[15] !== i || e[16] !== r || e[17] !== b || e[18] !== g || e[19] !== O || e[20] !== j || e[21] !== H || e[22] !== y || e[23] !== w || e[24] !== s || e[25] !== I || e[26] !== M || e[27] !== z || e[28] !== A.control || e[29] !== A.row || e[30] !== d || e[31] !== f || e[32] !== k) {
    const G = yn(jhe.marker, jhe.root, v0t.marker),
      Y = yn(jip, jhe.trigger),
      Q = yn(jhe.iconWrapper, v0t.iconWrapper),
      X = yn(v0t.icon, v0t.iconSwapHidden),
      ee = yn(v0t.leadingFoldIcon, b === "rtl" && TMr.root),
      te = yn(jhe.content, v0t.content),
      ie = yn(jhe.label, nHt.text, v0t.label),
      re = yn(nHt.title),
      se = yn(nHt.inlineSubtitle),
      oe = yn(jhe.end, f === "collection" ? jhe.endCollection : null),
      le = yn(jhe.actions, f === "collection" ? jhe.actionsCollection : null),
      ce = A.row,
      ae = pi("ui-button ui-sidebar-menu-button ui-sidebar-section-head", G.className, r),
      de = G.style,
      ue = pi("ui-sidebar-menu-button-trigger", Y.className),
      pe = Y.style,
      me = A.control,
      fe = pi("ui-sidebar-menu-button-icon-wrapper", Q.className),
      be = Q.style,
      ge = SsS(s) ? ysS(s.element, {
        "aria-hidden": !0,
        className: pi("ui-sidebar-section-head-icon", X.className, s.element.props.className)
      }) : awe($t, {
        name: typeof s == "string" ? s : g ? s.expanded : s.folded,
        "aria-hidden": "true",
        className: pi("ui-sidebar-section-head-icon", X.className),
        style: X.style
      }),
      _e = pi("ui-sidebar-section-head-leading-fold-icon", ee.className);
    let Ee;
    e[34] !== ee || e[35] !== _e ? (Ee = awe($t, {
      name: "chevron-down",
      "aria-hidden": "true",
      className: _e,
      style: ee.style
    }), e[34] = ee, e[35] = _e, e[36] = Ee) : Ee = e[36];
    let ye;
    e[37] !== ge || e[38] !== Ee ? (ye = M7r("div", {
      className: fe,
      style: be,
      children: [ge, Ee]
    }), e[37] = ge, e[38] = Ee, e[39] = ye) : ye = e[39];
    let Te;
    e[40] !== d ? (Te = awe("span", {
      className: pi("ui-sidebar-label-row-title", re.className),
      style: re.style,
      children: d
    }), e[40] = d, e[41] = Te) : Te = e[41];
    const Ce = w ? awe("span", {
      className: pi("ui-sidebar-label-row-inline-subtitle", se.className),
      style: se.style,
      children: k
    }) : null;
    let De;
    e[42] !== I || e[43] !== Te || e[44] !== Ce ? (De = awe("div", {
      className: pi("ui-sidebar-menu-button-content", te.className),
      style: te.style,
      children: M7r(Jt, {
        id: I,
        size: "md",
        rootStyle: jhe.labelText,
        className: pi("ui-sidebar-menu-button-label", "ui-sidebar-label-row-text", ie.className),
        style: ie.style,
        children: [Te, Ce]
      })
    }), e[42] = I, e[43] = Te, e[44] = Ce, e[45] = De) : De = e[45];
    let Re;
    e[46] !== g || e[47] !== M || e[48] !== z || e[49] !== A.control || e[50] !== ye || e[51] !== De ? (Re = M7r("div", {
      ref: z,
      role: "button",
      tabIndex: 0,
      "aria-expanded": g,
      "aria-labelledby": M,
      className: ue,
      style: pe,
      "data-sidebar-row-trigger": "",
      ...me,
      children: [ye, De]
    }), e[46] = g, e[47] = M, e[48] = z, e[49] = A.control, e[50] = ye, e[51] = De, e[52] = Re) : Re = e[52], K = M7r("div", {
      ...ce,
      className: ae,
      style: de,
      "data-sidebar-menu-button": "",
      "data-variant": "ghost",
      "data-section-head": "",
      "data-section-expanded": g || void 0,
      "data-has-actions": y || void 0,
      "data-trailing-band": f === "default" ? void 0 : f,
      onClick: O,
      onKeyDown: j,
      onMouseDown: H,
      children: [Re, n ? awe("div", {
        className: pi("ui-sidebar-menu-button-end", oe.className),
        style: oe.style,
        children: awe("div", {
          className: pi("ui-sidebar-menu-button-actions", le.className, i),
          style: le.style,
          role: "presentation",
          onClick: wsS,
          onKeyDown: ksS,
          children: awe(yw, {
            buttonRootStyle: jhe.actionsControl,
            iconButtonIconSize: T7r,
            iconButtonRootStyle: jhe.actionsControl,
            iconButtonSize: "sm",
            iconButtonVariant: "text",
            children: n
          })
        })
      }) : null]
    }), e[14] = n, e[15] = i, e[16] = r, e[17] = b, e[18] = g, e[19] = O, e[20] = j, e[21] = H, e[22] = y, e[23] = w, e[24] = s, e[25] = I, e[26] = M, e[27] = z, e[28] = A.control, e[29] = A.row, e[30] = d, e[31] = f, e[32] = k, e[33] = K;
  } else K = e[33];
  return K;
}
function ksS(t) {
  return t.stopPropagation();
}
function wsS(t) {
  return t.stopPropagation();
}
function zwa(t) {
  const e = D7r(29);
  let n, i, r, s;
  e[0] !== t ? ({
    children: n,
    className: i,
    ref: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const {
    expanded: o
  } = Uip("Sidebar.SectionContent");
  let a, l, c, u, d, h, p;
  e[5] !== i || e[6] !== r || e[7] !== o || e[8] !== s ? (l = yn(XrS()), a = Qkn, u = r, d = s, e[16] !== i ? (h = pi("ui-sidebar-section-content-clip", i), e[16] = i, e[17] = h) : h = e[17], p = o, c = pi("ui-sidebar-section-content", l.className), e[5] = i, e[6] = r, e[7] = o, e[8] = s, e[9] = a, e[10] = l, e[11] = c, e[12] = u, e[13] = d, e[14] = h, e[15] = p) : (a = e[9], l = e[10], c = e[11], u = e[12], d = e[13], h = e[14], p = e[15]);
  let f;
  e[18] !== n || e[19] !== l.style || e[20] !== c ? (f = awe("div", {
    className: c,
    style: l.style,
    children: n
  }), e[18] = n, e[19] = l.style, e[20] = c, e[21] = f) : f = e[21];
  let g;
  return e[22] !== a || e[23] !== u || e[24] !== d || e[25] !== h || e[26] !== p || e[27] !== f ? (g = awe(a, {
    ...u,
    ref: d,
    className: h,
    expanded: p,
    children: f
  }), e[22] = a, e[23] = u, e[24] = d, e[25] = h, e[26] = p, e[27] = f, e[28] = g) : g = e[28], g;
}
function Vwa(t) {
  const e = D7r(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = awe("div", {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-rbi8q3",
    "data-sidebar-nested-rows": "",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var jip,
  Kwa,
  $ip = L({
    "SidebarSection.js"() {
      "use strict";

      E(), W6(), Za(), Ob(), hia(), rv(), Aip(), A7r(), Dwa(), Zu(), Vj(), xd(), uR(), jip = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Kwa = gsS(null);
    }
  });
import { c as CsS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function TsS(t) {
  const e = t.map(({
    target: n
  }) => n.scrollWidth > n.clientWidth);
  t.forEach(({
    target: n
  }, i) => {
    n.toggleAttribute("data-overflowing", e[i]);
  });
}
function EsS(t) {
  const e = t?.ownerDocument.defaultView?.ResizeObserver;
  if (!t || !e) return;
  let n = Ywa.get(e);
  return n || (n = new e(TsS), Ywa.set(e, n)), n.observe(t), () => n.unobserve(t);
}
function iHt() {
  return Hip.root;
}
function rHt(t) {
  const e = CsS(2);
  let n;
  return e[0] !== t ? (n = IsS(t), e[0] = t, e[1] = n) : n = e[1], n;
}
function IsS(t) {
  return e => EsS(e);
}
var Hip,
  Ywa,
  Xwa = L({
    "OverflowFade.js"() {
      "use strict";

      E(), Hip = {
        root: {
          "--overflow-fade-direction": "ui-1af040w ui-sltljf",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          khDVqt: "ui-uxw1ft",
          kg5iWk: "ui-brixnn",
          kX1K2I: "ui-1lfn0t3",
          $$css: !0
        }
      }, Ywa = new WeakMap();
    }
  });
import { jsx as oC, jsxs as k2e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dae } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as xsS, useContext as AsS, forwardRef as lwe, useState as N7r, useRef as L7r, useEffect as RsS, useId as sHt } from "./react-runtime/react/esm-index-production.js";
function Wip() {
  return AsS(Zwa);
}
function Qwa(t, e) {
  if (t === void 0) return e;
  if (typeof t == "number") return t;
  const n = parseFloat(t);
  return Number.isNaN(n) ? e : n;
}
function PsS(t) {
  const e = dae(8),
    {
      side: n,
      currentWidth: i,
      onMouseDown: r
    } = t;
  let s, o;
  e[0] !== n ? (s = yn(x7r.root, n === "left" ? x7r.sideLeft : x7r.sideRight), o = pi("ui-sidebar-resize-handle", s.className), e[0] = n, e[1] = s, e[2] = o) : (s = e[1], o = e[2]);
  let a;
  return e[3] !== i || e[4] !== s.style || e[5] !== r || e[6] !== o ? (a = oC("div", {
    className: o,
    style: s.style,
    onMouseDown: r,
    role: "separator",
    tabIndex: 0,
    "aria-orientation": "vertical",
    "aria-valuenow": i,
    "aria-label": "Resize sidebar"
  }), e[3] = i, e[4] = s.style, e[5] = r, e[6] = o, e[7] = a) : a = e[7], a;
}
function Gip(t) {
  const e = dae(26);
  let n, i, r, s, o, a;
  if (e[0] !== t) {
    const {
      envIcon: h,
      envLabel: p,
      isActive: f,
      variant: g,
      className: _,
      ref: b,
      ...y
    } = t;
    i = h, r = p, a = g, n = _, o = b, s = y, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a;
  } else n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6];
  if (!i) return null;
  const l = a === "inline" ? tHt.inlineInMenuButton : tHt.trailingInMenuButton;
  let c;
  e[7] !== n || e[8] !== l ? (c = yr({
    rootClass: "ui-sidebar-environment-indicator",
    stylexStyles: [tHt.root, l],
    className: n
  }), e[7] = n, e[8] = l, e[9] = c) : c = e[9];
  const u = c;
  let d;
  if (e[10] !== i || e[11] !== r || e[12] !== s || e[13] !== o || e[14] !== u.className || e[15] !== u.style || e[16] !== a) {
    const h = yn(tHt.iconWrap),
      p = yn(tHt.icon),
      f = yn(tHt.label),
      g = u.className,
      _ = u.style,
      b = pi("ui-sidebar-environment-indicator__icon-wrap", h.className),
      y = h.style,
      S = pi("ui-sidebar-environment-indicator__icon", p.className);
    let k;
    e[18] !== i || e[19] !== p || e[20] !== S ? (k = oC($t, {
      className: S,
      style: p.style,
      color: "tertiary",
      name: i
    }), e[18] = i, e[19] = p, e[20] = S, e[21] = k) : k = e[21];
    let w;
    e[22] !== h || e[23] !== b || e[24] !== k ? (w = oC("span", {
      className: b,
      style: y,
      children: k
    }), e[22] = h, e[23] = b, e[24] = k, e[25] = w) : w = e[25], d = k2e("span", {
      ref: o,
      className: g,
      style: _,
      "data-variant": a,
      ...s,
      children: [w, r ? oC("span", {
        className: pi("ui-sidebar-environment-indicator__label", f.className),
        style: f.style,
        children: r
      }) : null]
    }), e[10] = i, e[11] = r, e[12] = s, e[13] = o, e[14] = u.className, e[15] = u.style, e[16] = a, e[17] = d;
  } else d = e[17];
  return d;
}
function qip() {
  const t = dae(1);
  let e;
  if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
    const n = yn(QrS());
    e = oC(j5e, {
      className: pi("ui-sidebar-separator", n.className)
    }), t[0] = e;
  } else e = t[0];
  return e;
}
function MsS(t) {
  return t.stopPropagation();
}
function DsS(t) {
  return t.stopPropagation();
}
function NsS(t) {
  return t.stopPropagation();
}
function LsS(t) {
  return t.stopPropagation();
}