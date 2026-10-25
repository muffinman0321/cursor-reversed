function NYl(e) {
  const t = sxn(44),
    {
      children: n,
      "aria-label": i,
      width: r,
      minWidth: s,
      maxWidth: o,
      maxHeight: a,
      surfaceStyle: c,
      finalFocus: l,
      onKeyDown: u,
      dir: h,
      "data-submenu": p,
      "data-component": g,
      id: f,
      role: v,
      ref: b
    } = e,
    y = g === void 0 ? "menu-popup" : g,
    {
      isOpen: w
    } = NQe("Popup"),
    E = H4f(null),
    x = r !== void 0,
    A = !x && (s !== void 0 || o !== void 0);
  let M;
  t[0] !== i ? (M = i === void 0 ? {} : {
    "aria-label": i,
    "aria-labelledby": void 0
  }, t[0] = i, t[1] = M) : M = t[1];
  const D = M,
    [L, O] = W4f(0);
  let F;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (F = () => (O(z4f), () => O(q4f)), t[2] = F) : F = t[2];
  const H = F,
    B = L > 0 && (v === void 0 || v === "menu");
  let G;
  t[3] !== B || t[4] !== v ? (G = B ? {
    role: "dialog"
  } : v === void 0 ? {} : {
    role: v
  }, t[3] = B, t[4] = v, t[5] = G) : G = t[5];
  const j = G;
  let q;
  t[6] !== i || t[7] !== B ? (q = B ? {
    role: "menu",
    ...(i === void 0 ? {} : {
      "aria-label": i
    })
  } : null, t[6] = i, t[7] = B, t[8] = q) : q = t[8];
  let z;
  t[9] !== q ? (z = {
    registerHeaderField: H,
    rowsMenuProps: q
  }, t[9] = q, t[10] = z) : z = t[10];
  const Y = z;
  let Z;
  t[11] !== f ? (Z = f === void 0 ? {} : {
    id: f
  }, t[11] = f, t[12] = Z) : Z = t[12];
  const X = Z;
  let K;
  t[13] !== u ? (K = de => {
    u?.(de), de.defaultPrevented || B4f(de);
  }, t[13] = u, t[14] = K) : K = t[14];
  const Q = K;
  let te;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (te = g1e("div", {
    ref: E
  }), t[15] = te) : te = t[15];
  const ee = w ? "Escape" : void 0;
  let ne;
  t[16] !== p || t[17] !== x || t[18] !== A || t[19] !== a || t[20] !== o || t[21] !== s || t[22] !== c || t[23] !== r ? (ne = Pn(_1n, QRi, mks, p === void 0 ? BPs.popup : BPs.submenuPopup, p === void 0 && OZe, r !== void 0 && fks(r), A && yks, !x && !A && vks, s !== void 0 && _ks(s), o !== void 0 && bks(o), a !== void 0 && Sks(a), c), t[16] = p, t[17] = x, t[18] = A, t[19] = a, t[20] = o, t[21] = s, t[22] = c, t[23] = r, t[24] = ne) : ne = t[24];
  let oe;
  t[25] === Symbol.for("react.memo_cache_sentinel") ? (oe = Pn(gks), t[25] = oe) : oe = t[25];
  let ce;
  t[26] !== n ? (ce = g1e(WOi, {
    value: null,
    children: n
  }), t[26] = n, t[27] = ce) : ce = t[27];
  let le;
  t[28] !== Y || t[29] !== ce ? (le = g1e("div", {
    "data-component": "menu-popup-content",
    ...oe,
    children: g1e($Oi, {
      value: E,
      children: g1e(HOi, {
        value: Y,
        children: ce
      })
    })
  }), t[28] = Y, t[29] = ce, t[30] = le) : le = t[30];
  let ue;
  return t[31] !== D || t[32] !== y || t[33] !== p || t[34] !== h || t[35] !== l || t[36] !== Q || t[37] !== X || t[38] !== b || t[39] !== j || t[40] !== ee || t[41] !== ne || t[42] !== le ? (ue = g1e(_Ps, {
    ref: b,
    render: te,
    ...D,
    ...j,
    ...X,
    "data-block-global-shortcuts": ee,
    "data-component": y,
    "data-submenu": p,
    dir: h,
    finalFocus: l,
    onContextMenu: j4f,
    onKeyDown: Q,
    ...ne,
    children: le
  }), t[31] = D, t[32] = y, t[33] = p, t[34] = h, t[35] = l, t[36] = Q, t[37] = X, t[38] = b, t[39] = j, t[40] = ee, t[41] = ne, t[42] = le, t[43] = ue) : ue = t[43], ue;
}
function q4f(e) {
  return e - 1;
}
function z4f(e) {
  return e + 1;
}
function OYl(e) {
  const t = sxn(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Pn(Z_t), t[0] = i) : i = t[0];
  let r;
  return t[1] !== n ? (r = g1e(hMi, {
    children: g1e("div", {
      "data-component": "menu-list",
      ...i,
      children: n
    })
  }), t[1] = n, t[2] = r) : r = t[2], r;
}
var BPs,
  $Oi,
  HOi,
  WOi,
  oxn = W({
    "menu-popup.js"() {
      "use strict";

      I(), Ac(), FZe(), h_e(), ide(), mMi(), U4f(), dPe(), F6f(), BPs = {
        popup: {
          kfzvcC: "ui-47corl ui-1o3s96y",
          $$css: !0
        },
        submenuPopup: {
          kfzvcC: "ui-67bb7w",
          kSiTet: "ui-1hc1fzr ui-1gqblgl",
          k1ekBW: "ui-19991ni",
          kAMwcw: "ui-6ekqhr ui-17o6js7",
          kIyJzY: "ui-1mq3mr6 ui-m5xfkk",
          $$css: !0
        }
      }, $Oi = OPs(null), HOi = OPs(null), WOi = OPs(null);
    }
  });
import { jsx as f1e, jsxs as UPs, Fragment as K4f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FYl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as BYl, useLayoutEffect as Y4f, useCallback as $Ps } from "./react-runtime/react/esm-index-production.js";
import { flushSync as UYl } from "./react-runtime/react-dom/esm-index-production.js";
function $Yl(e) {
  const t = FYl(19);
  let n, i, r, s, o, a, c;
  t[0] !== e ? ({
    backdropPassthroughTargetFilter: n,
    onBackdropDismiss: r,
    pointAnchor: s,
    popupId: o,
    popupRole: a,
    "data-component": i,
    ...c
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7]);
  const u = U6() ?? void 0;
  let h;
  t[8] !== n || t[9] !== i || t[10] !== r || t[11] !== s || t[12] !== o || t[13] !== a || t[14] !== c ? (h = f1e(X4f, {
    backdropPassthroughTargetFilter: n,
    onBackdropDismiss: r,
    pointAnchor: s,
    popupId: o,
    popupRole: a,
    "data-component": i,
    ...c
  }), t[8] = n, t[9] = i, t[10] = r, t[11] = s, t[12] = o, t[13] = a, t[14] = c, t[15] = h) : h = t[15];
  let p;
  return t[16] !== u || t[17] !== h ? (p = f1e(IOi, {
    container: u,
    children: h
  }), t[16] = u, t[17] = h, t[18] = p) : p = t[18], p;
}
function HPs(e) {
  const t = FYl(8);
  let n, i;
  t[0] !== e ? ({
    children: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  t[3] !== n ? (r = f1e(OYl, {
    children: n
  }), t[3] = n, t[4] = r) : r = t[4];
  let s;
  return t[5] !== i || t[6] !== r ? (s = f1e($Yl, {
    ...i,
    children: r
  }), t[5] = i, t[6] = r, t[7] = s) : s = t[7], s;
}
function X4f({
  children: e,
  header: t,
  footer: n,
  "aria-label": i,
  placement: r = "bottom-start",
  offset: s = 4,
  tooltipPlacement: o,
  width: a,
  minWidth: c,
  maxWidth: l,
  maxHeight: u,
  surfaceStyle: h,
  backdrop: p,
  returnFocus: g,
  onKeyDown: f,
  backdropPassthroughTargetFilter: v,
  onBackdropDismiss: b,
  pointAnchor: y,
  popupId: w,
  popupRole: E,
  viewKey: x,
  "data-component": A,
  submenu: M,
  ref: D
}) {
  const {
      isOpen: L,
      lastCloseReasonRef: O,
      lastOpenReasonRef: F,
      allowOutsidePress: H,
      close: B,
      clearHighlight: G,
      returnFocusOnSelect: j,
      selectionFocusRef: q,
      selectionPopupRef: z
    } = NQe("Content"),
    Y = BYl(x);
  Y4f(() => {
    Y.current !== x && (Y.current = x, G());
  }, [G, x]);
  const Z = p ?? F.current !== "trigger-hover",
    X = IM(),
    K = o ?? (X === "rtl" ? "left-start" : "right-start"),
    {
      zIndex: Q,
      portalLayerStyles: te
    } = Uee("popover", !0),
    ee = UZe(r, s, !1),
    ne = M === void 0 ? K_t(Y_t, y1n, X_t) : Pn(Y_t, y1n, X_t),
    oe = $Ps(de => {
      de.stopPropagation();
      const fe = document.elementsFromPoint(de.clientX, de.clientY).find(Re => Re.getAttribute("data-component") !== "menu-backdrop" && (v?.(Re) ?? !0));
      if (b !== void 0) {
        let Re = !1;
        if (UYl(() => {
          Re = b(de);
        }), !Re) return;
        de.preventDefault();
      } else {
        if (!H(de.nativeEvent)) return;
        de.preventDefault(), UYl(() => {
          B(), O.current = "outside-press";
        });
      }
      if (!fe) return;
      const me = {
          bubbles: !0,
          cancelable: !0,
          view: window,
          clientX: de.clientX,
          clientY: de.clientY,
          screenX: de.screenX,
          screenY: de.screenY,
          button: de.button,
          buttons: 0,
          ctrlKey: de.ctrlKey,
          shiftKey: de.shiftKey,
          altKey: de.altKey,
          metaKey: de.metaKey
        },
        Ce = () => {
          fe.isConnected && fe.dispatchEvent(new MouseEvent("contextmenu", me));
        },
        ye = () => {
          window.removeEventListener("mouseup", ke), window.removeEventListener("blur", ye), window.removeEventListener("pointercancel", ye);
        },
        ke = Re => {
          Re.button === 2 && (ye(), Ce());
        };
      if ((de.buttons & 2) !== 0) {
        window.addEventListener("mouseup", ke), window.addEventListener("blur", ye), window.addEventListener("pointercancel", ye);
        return;
      }
      Ce();
    }, [H, v, B, O, b]),
    ce = BYl(null),
    le = $Ps(de => {
      ce.current = de, typeof D == "function" ? D(de) : D != null && (D.current = de);
    }, [D]),
    ue = $Ps(() => {
      if (M !== void 0) return M.returnFocus();
      const de = q.current,
        pe = z.current;
      if (q.current = null, z.current = null, O.current === "item-press" && (g === !1 || j === !1) && de?.isConnected) return de;
      if (g !== void 0) return g;
      const fe = O.current;
      if (fe === "outside-press" || fe === "focus-out") return !1;
      if (fe === "item-press" && j !== void 0) return j;
      if (fe === "item-press") {
        const me = ce.current,
          Ce = [me, pe];
        if (de?.isConnected && !kYl(de, Ce)) return de;
        if (me !== null && p4f(me.ownerDocument, Ce)) return !1;
      }
      return !0;
    }, [O, g, j, q, z, M]);
  return UPs(K4f, {
    children: [Z ? f1e(lPs, {
      "data-component": "menu-backdrop",
      onClick: b,
      onContextMenu: oe,
      ...Pn(nMi, Q !== null && iMi(Q - 1))
    }) : null, f1e(xOi, {
      align: ee.align,
      alignOffset: ee.alignOffset,
      anchor: y,
      collisionAvoidance: ee.collisionAvoidance,
      collisionPadding: 12,
      className: ne.className,
      "data-component": "menu-positioner",
      positionMethod: ee.positionMethod,
      side: ee.side,
      sideOffset: ee.sideOffset,
      style: {
        ...ne.style,
        ...te
      },
      children: f1e(NYl, {
        ref: le,
        "aria-label": i,
        "data-component": A,
        "data-submenu": M === void 0 ? void 0 : "",
        dir: X,
        finalFocus: ue,
        id: w,
        onKeyDown: f,
        role: E,
        width: a,
        minWidth: c,
        maxWidth: l,
        maxHeight: u,
        surfaceStyle: h,
        children: f1e(X1n, {
          dismiss: !L,
          children: f1e(DPs, {
            placement: K,
            children: UPs(LI, {
              children: [t != null && t !== !1 ? f1e(PYl, {
                children: t
              }) : null, UPs(LYl, {
                children: [e, n != null && n !== !1 ? f1e("div", {
                  "data-component": "menu-footer",
                  ...Pn(Cks),
                  children: n
                }) : null]
              })]
            })
          })
        })
      })
    })]
  });
}
var WPs = W({
  "menu-content.js"() {
    "use strict";

    I(), Ac(), FZe(), h_e(), ide(), sde(), obt(), I8t(), PQe(), oxn(), dPe(), $6(), zKl(), JU(), $ee(), k6f(), KKl(), xM();
  }
});
import { jsx as Z4f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Q4f } from "./react-runtime/react/esm-compiler-runtime-production.js";
function HYl(e) {
  const t = Q4f(8),
    {
      children: n,
      render: i,
      disabled: r,
      openOnHover: s,
      delay: o,
      closeDelay: a,
      nativeButton: c
    } = e,
    {
      defaultTriggerId: l
    } = NQe("DetachedTrigger"),
    u = c ?? (n === void 0 || typeof n.type != "string" ? !0 : n.type === "button"),
    h = i ?? n;
  let p;
  return t[0] !== a || t[1] !== l || t[2] !== o || t[3] !== r || t[4] !== s || t[5] !== u || t[6] !== h ? (p = Z4f(xPs, {
    closeDelay: a,
    delay: o,
    disabled: r,
    id: l,
    nativeButton: u,
    openOnHover: s,
    render: h
  }), t[0] = a, t[1] = l, t[2] = o, t[3] = r, t[4] = s, t[5] = u, t[6] = h, t[7] = p) : p = t[7], p;
}
var WYl = W({
  "menu-detached-trigger.js"() {
    "use strict";

    I(), dPe(), s4f();
  }
});
import { jsx as GYl, jsxs as J4f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jYl } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GPs(e) {
  const t = jYl(6),
    {
      hideWhenFirst: n,
      scope: i
    } = e,
    r = n === void 0 ? !0 : n,
    s = r ? "suppress-when-first" : "always",
    o = i === "search-menu" || void 0;
  let a;
  t[0] !== r ? (a = Pn(pks, r && axn.dividerVisibility), t[0] = r, t[1] = a) : a = t[1];
  let c;
  return t[2] !== s || t[3] !== o || t[4] !== a ? (c = GYl("div", {
    "aria-hidden": "true",
    "data-divider-visibility": s,
    "data-search-menu-section-divider": o,
    role: "presentation",
    ...a
  }), t[2] = s, t[3] = o, t[4] = a, t[5] = c) : c = t[5], c;
}
function GOi(e) {
  const t = jYl(8),
    {
      label: n,
      scope: i,
      trailing: r
    } = e,
    s = `${i}-section-title`;
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = Pn(axn.titleRow, zV.root), t[0] = o) : o = t[0];
  let a;
  t[1] !== i || t[2] !== r ? (a = r != null ? GYl("span", {
    "data-component": `${i}-section-trailing`,
    ...Pn(JRi, axn.trailing),
    children: r
  }) : null, t[1] = i, t[2] = r, t[3] = a) : a = t[3];
  let c;
  return t[4] !== n || t[5] !== s || t[6] !== a ? (c = J4f("div", {
    "data-component": s,
    ...o,
    children: [n, a]
  }), t[4] = n, t[5] = s, t[6] = a, t[7] = c) : c = t[7], c;
}
var axn,
  VYl,
  qYl = W({
    "popup-list-section.js"() {
      "use strict";

      I(), Ac(), ide(), cG(), axn = {
        titleRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-xhr3t",
          kAzted: "ui-pwgvza",
          kLKAdn: "ui-1305i5w",
          kwRFfy: "ui-o6jljq",
          kGO01o: "ui-1ioonqm",
          kZCmMZ: "ui-1d8gtjo",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        trailing: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        dividerVisibility: {
          k1xSpc: "ui-1lliihq ui-h99ass",
          $$css: !0
        }
      }, VYl = axn.dividerVisibility;
    }
  });
import { jsx as A8t, jsxs as zYl, Fragment as eUf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jPs } from "./react-runtime/react/esm-compiler-runtime-production.js";
function KYl(e) {
  const t = jPs(6),
    {
      ref: n,
      section: i
    } = e,
    r = i === void 0 ? !1 : i,
    s = r || void 0;
  let o;
  t[0] !== r ? (o = Pn(pks, r ? VYl : CCl), t[0] = r, t[1] = o) : o = t[1];
  let a;
  return t[2] !== n || t[3] !== s || t[4] !== o ? (a = A8t(POi, {
    ref: n,
    "data-component": "menu-separator",
    "data-menu-section-divider": s,
    orientation: "horizontal",
    ...o
  }), t[2] = n, t[3] = s, t[4] = o, t[5] = a) : a = t[5], a;
}
function tUf(e) {
  const t = jPs(2);
  let n;
  return t[0] !== e ? (n = A8t(KYl, {
    ...e
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function nUf(e) {
  const t = jPs(8),
    {
      children: n,
      title: i,
      trailing: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = A8t(KYl, {
    section: !0
  }), t[0] = s) : s = t[0];
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = Pn(tMi), t[1] = o) : o = t[1];
  let a;
  t[2] !== i || t[3] !== r ? (a = i != null && i !== !1 ? A8t(GOi, {
    label: A8t(fPs, {
      ...Pn(b1n),
      children: A8t("span", {
        children: i
      })
    }),
    scope: "menu",
    trailing: r
  }) : null, t[2] = i, t[3] = r, t[4] = a) : a = t[4];
  let c;
  return t[5] !== n || t[6] !== a ? (c = zYl(eUf, {
    children: [s, zYl(gPs, {
      "data-menu-section": !0,
      ...o,
      children: [a, n]
    })]
  }), t[5] = n, t[6] = a, t[7] = c) : c = t[7], c;
}
var iUf = W({
  "menu-grouping.js"() {
    "use strict";

    I(), Ac(), ide(), qYl(), _Yl(), P6f(), M6f();
  }
});
import * as YYl from "./react-runtime/react/esm-index-production.js";
function VPs(e = !1) {
  const t = YYl.useContext(jOi);
  if (!t && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>." : G_(86));
  return t;
}
var jOi,
  qPs = W({
    "FieldsetRootContext.js"() {
      I(), Ey(), jOi = YYl.createContext(void 0), process.env.NODE_ENV !== "production" && (jOi.displayName = "FieldsetRootContext");
    }
  });
function VOi(e, t) {
  return {
    ...e,
    state: {
      ...e.state,
      valid: !t && e.state.valid
    }
  };
}
var zPs = W({
  "getCombinedFieldValidityData.js"() {
    I();
  }
});
import * as R8t from "./react-runtime/react/esm-index-production.js";
function XYl(e, t) {
  return e.matches(":disabled") ? !1 : !t || e.form === t ? !0 : e.form === null && !e.hasAttribute("form");
}
function ZYl(e, t) {
  let n = null;
  for (const i of e.keys()) if (XYl(i, t)) {
    if (!i.validity.valid) return i;
    n ?? (n = i);
  }
  return n;
}
function QYl(e) {
  return {
    ...r1n,
    valid: !e,
    customError: e
  };
}
function KPs(e) {
  return e && e.validationMessage ? [e.validationMessage] : [];
}
function rUf(e) {
  const {
      elementRef: t,
      formRef: n
    } = u_e(),
    {
      setValidityData: i,
      validate: r,
      validityData: s,
      validationDebounceTime: o,
      invalid: a,
      markedDirtyRef: c,
      state: l,
      shouldValidateOnChange: u,
      validationMode: h,
      registeredFieldIdRef: p
    } = e,
    {
      controlId: g,
      getDescriptionProps: f
    } = ZY(),
    v = tL(),
    b = R8t.useRef(null),
    y = oF(() => new Map()).current,
    w = R8t.useRef(0),
    E = R8t.useRef(null),
    x = R8t.useCallback((O, F) => (y.set(O, F), () => {
      y.delete(O);
    }), [y]),
    A = Dl(() => {
      const O = ZYl(y, t.current);
      return O && y.get(O)?.controlRef.current || null;
    }),
    M = Dl(async (O, F = !1) => {
      w.current += 1;
      const H = w.current;
      function B(ne, oe = a) {
        const ce = p.current ?? g;
        if (ce == null) return;
        const le = n.current.fields.get(ce);
        if (!le) return;
        const ue = VOi(ne, oe);
        n.current.fields.set(ce, {
          ...le,
          validityData: ue
        });
      }
      function G(ne, oe) {
        const ce = ne.valid === !1 ? oe : [];
        return {
          value: O,
          state: ne,
          error: ce[0] ?? "",
          errors: ce,
          initialValue: s.initialValue
        };
      }
      function j(ne, oe) {
        const ce = ne.validity.customError ? ne.validationMessage : "",
          le = oe.replace(/\r\n?/g, `
`);
        ne.setCustomValidity(le), E.current = [ne, le, ce];
      }
      function q() {
        const ne = E.current;
        E.current = null, ne && (!ne[0].willValidate || ne[0].validationMessage === ne[1]) && ne[0].setCustomValidity(ne[2]);
      }
      function z(ne, oe, ce) {
        const le = G(ne, oe);
        B(le, ce), i(le);
      }
      function Y(ne) {
        const oe = qOi.reduce((le, ue) => (le[ue] = ne.validity[ue], le), {});
        let ce = !1;
        for (const le of qOi) if (le !== "valid") {
          if (le === "valueMissing" && oe[le]) ce = !0;else if (oe[le]) return oe;
        }
        return ce && !c.current && (oe.valid = !0, oe.valueMissing = !1), oe;
      }
      function Z() {
        return y.size > 0 ? ZYl(y, t.current) : b.current;
      }
      let X = Z();
      function K() {
        return X = Z(), X?.willValidate ? Y(X) : QYl(!1);
      }
      if (F) {
        if (l.valid !== !1 || !X) return;
        if (!X.validity.valueMissing) {
          q();
          const ne = Z(),
            oe = ne?.validity.customError ? KPs(ne) : [];
          z(QYl(oe.length > 0), oe, !1);
          return;
        }
        for (const ne of qOi) if (ne !== "valid" && ne !== "valueMissing" && ne !== "customError" && X.validity[ne]) return;
      }
      v.clear(), q();
      let Q = K(),
        te = KPs(X);
      const ee = u();
      if (te.length === 0 || ee) {
        const ne = Array.from(n.current.fields.values()).reduce((le, ue) => (ue.name && (le[ue.name] = ue.getValue()), le), {}),
          oe = r(O, ne);
        let ce;
        if (typeof oe == "object" && oe !== null && "then" in oe) {
          if (Q.valid === !1 ? z(Q, te) : (h === "onSubmit" || !s.state.customError) && (Q.valid = null, z(Q, te)), ce = await oe, H !== w.current) return;
          Q = K();
        } else ce = oe;
        te = ce ? [].concat(ce).filter(Boolean) : [], te.length > 0 ? (Q.valid = !1, Q.customError = !0, X?.willValidate && j(X, te.join(`
`))) : te = KPs(X);
      }
      z(Q, te);
    }),
    D = Dl((O, F = !1) => {
      if (v.clear(), w.current += 1, F) return;
      const H = u();
      H && O !== "" && o ? v.start(o, () => {
        M(O);
      }) : M(O, !H);
    }),
    L = R8t.useCallback((O, F = {}) => QU(f(F), l.valid === !1 && !l.disabled && !O ? {
      "aria-invalid": !0
    } : BE), [f, l.disabled, l.valid]);
  return R8t.useMemo(() => ({
    getValidationProps: L,
    inputRef: b,
    registeredInputs: y,
    registerInput: x,
    getInputControl: A,
    commit: M,
    change: D
  }), [L, y, x, A, M, D]);
}
var qOi,
  JYl = W({
    "useFieldValidation.js"() {
      I(), e0(), lF(), ay(), R$(), QY(), rX(), d_e(), zPs(), Ase(), qOi = Object.keys(r1n);
    }
  });
import * as YPs from "./react-runtime/react/esm-index-production.js";
function sUf(e) {
  const {
      change: t,
      commit: n,
      invalid: i,
      markedDirtyRef: r,
      name: s,
      setRegisteredFieldName: o,
      registeredFieldIdRef: a,
      setValidityData: c,
      validityData: l
    } = e,
    {
      formRef: u
    } = u_e(),
    h = YPs.useRef(null),
    p = YPs.useRef(null),
    g = YPs.useRef(!1),
    f = Dl(() => {
      const A = p.current;
      if (A) return A.getValue ? A.getValue() : A.value;
    });
  function v(A) {
    return A.value === void 0 ? f() : A.value;
  }
  const b = Dl(() => {
    const A = p.current;
    if (r.current = !0, !A) {
      n(l.value);
      return;
    }
    n(v(A));
  });
  function y() {
    const A = p.current;
    !A || !A.id || u.current.fields.set(A.id, {
      getValue: f,
      name: s ?? A.name,
      controlRef: A.controlRef,
      validityData: VOi(l, i),
      validate: b
    });
  }
  function w(A = p.current?.id) {
    A && u.current.fields.delete(A);
  }
  function E(A) {
    if (g.current) return;
    g.current = !0;
    const M = v(A);
    c(D => D.initialValue === M ? D : {
      ...D,
      initialValue: M
    });
  }
  Bl(() => {
    const A = p.current;
    !A || !A.id || (o(s ? void 0 : A.name), u.current.fields.set(A.id, {
      getValue: f,
      name: s ?? A.name,
      controlRef: A.controlRef,
      validityData: VOi(l, i),
      validate: b
    }));
  }, [u, f, i, s, o, b, l]), Bl(() => {
    const A = u.current.fields;
    return () => {
      const M = p.current?.id;
      M && A.delete(M);
    };
  }, [u]);
  const x = Dl((A, M) => {
    if (!M) {
      h.current === A && (h.current = null, t(void 0, !0), w(), p.current = null, o(void 0), a.current = void 0);
      return;
    }
    const D = p.current?.id,
      L = h.current;
    L && L !== A && t(void 0, !0), h.current = A, p.current = M, s || o(M.name), a.current = M.id, D && D !== M.id && w(D), E(M), y();
  });
  return [b, x];
}
var oUf = W({
  "useFieldControlRegistration.js"() {
    I(), of(), ay(), zPs(), d_e();
  }
});
import * as bde from "./react-runtime/react/esm-index-production.js";
import { jsx as XPs } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ZPs,
  QPs,
  aUf = W({
    "FieldRoot.js"() {
      I(), of(), ay(), mG(), rX(), qPs(), d_e(), mp(), JYl(), oUf(), iyl(), ZPs = bde.forwardRef(function (t, n) {
        const {
            errors: i,
            validationMode: r,
            submitCountRef: s
          } = u_e(),
          {
            render: o,
            className: a,
            validate: c,
            validationDebounceTime: l = 0,
            validationMode: u = r,
            name: h,
            disabled: p = !1,
            invalid: g,
            dirty: f,
            touched: v,
            actionsRef: b,
            style: y,
            ...w
          } = t,
          E = VPs(!0)?.disabled,
          x = Dl(c || (() => null)),
          A = E || p,
          [M, D] = bde.useState(!1),
          [L, O] = bde.useState(!1),
          [F, H] = bde.useState(!1),
          [B, G] = bde.useState(!1),
          j = f ?? L,
          q = v ?? M,
          z = bde.useRef(j),
          Y = bde.useRef(void 0),
          [Z, X] = bde.useState(),
          K = h ?? Z;
        Bl(() => {
          f !== void 0 && (z.current = f);
        }, [f]);
        const Q = Dl(Re => {
            f === void 0 && (Re && (z.current = !0), O(Re));
          }),
          te = Dl(Re => {
            v === void 0 && D(Re);
          }),
          ee = Dl(() => u === "onChange" || u === "onSubmit" && s.current > 0),
          ne = K && Object.hasOwn(i, K) ? i[K] : null,
          oe = !!(Array.isArray(ne) ? ne.length : ne),
          ce = g === !0 || oe,
          [le, ue] = bde.useState({
            state: r1n,
            error: "",
            errors: [],
            value: null,
            initialValue: null
          }),
          de = !ce && (A ? null : le.state.valid),
          pe = bde.useMemo(() => ({
            disabled: A,
            touched: q,
            dirty: j,
            valid: de,
            filled: F,
            focused: B
          }), [A, q, j, de, F, B]),
          fe = rUf({
            setValidityData: ue,
            validate: x,
            validityData: le,
            validationDebounceTime: l,
            invalid: ce,
            markedDirtyRef: z,
            state: pe,
            shouldValidateOnChange: ee,
            validationMode: u,
            registeredFieldIdRef: Y
          }),
          [me, Ce] = sUf({
            change: fe.change,
            commit: fe.commit,
            invalid: ce,
            markedDirtyRef: z,
            name: h,
            setRegisteredFieldName: X,
            registeredFieldIdRef: Y,
            setValidityData: ue,
            validityData: le
          });
        bde.useImperativeHandle(b, () => ({
          validate: me
        }), [me]);
        const ye = bde.useMemo(() => ({
            invalid: ce,
            name: K,
            validityData: le,
            setValidityData: ue,
            disabled: A,
            setTouched: te,
            setDirty: Q,
            setFilled: H,
            setFocused: G,
            validationMode: u,
            shouldValidateOnChange: ee,
            state: pe,
            registerFieldControl: Ce,
            validation: fe
          }), [ce, K, le, A, te, Q, H, G, u, ee, pe, Ce, fe]),
          ke = pp("div", t, {
            ref: n,
            state: pe,
            props: w,
            stateAttributesMapping: Nse
          });
        return XPs(s1n.Provider, {
          value: ye,
          children: ke
        });
      }), process.env.NODE_ENV !== "production" && (ZPs.displayName = "FieldRootInner"), QPs = bde.forwardRef(function (t, n) {
        return XPs(lAi, {
          children: XPs(ZPs, {
            ...t,
            ref: n
          })
        });
      }), process.env.NODE_ENV !== "production" && (QPs.displayName = "FieldRoot");
    }
  });
import * as eXl from "./react-runtime/react/esm-index-production.js";
function JPs() {
  return eXl.useContext(zOi);
}
var zOi,
  KOi = W({
    "FieldItemContext.js"() {
      I(), zOi = eXl.createContext({
        disabled: !1
      }), process.env.NODE_ENV !== "production" && (zOi.displayName = "FieldItemContext");
    }
  });
import * as eLs from "./react-runtime/react/esm-index-production.js";
var tLs,
  cUf = W({
    "FieldLabel.js"() {
      I(), rIi(), c6t(), mG(), rX(), mp(), QY(), vaf(), KOi(), tLs = eLs.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            nativeLabel: a = !0,
            ...c
          } = t,
          l = nq(!1),
          u = JPs(),
          {
            labelId: h
          } = ZY(),
          p = {
            ...l.state,
            disabled: l.disabled || u.disabled
          },
          g = eLs.useRef(null),
          f = gaf({
            id: h ?? o,
            native: a
          });
        return process.env.NODE_ENV !== "production" && eLs.useEffect(() => {
          if (!g.current) return;
          const b = g.current.tagName === "LABEL";
          if (a) {
            if (!b) {
              const y = hDe.captureOwnerStack?.() || "";
              tZe(`<Field.Label> expected a <label> element because the \`nativeLabel\` prop is true. Rendering a non-<label> disables native label association, so \`htmlFor\` will not work. Use a real <label> in the \`render\` prop, or set \`nativeLabel\` to \`false\`.${y}`);
            }
          } else if (b) {
            const y = hDe.captureOwnerStack?.() || "";
            tZe(`<Field.Label> expected a non-<label> element because the \`nativeLabel\` prop is false. Rendering a <label> assumes native label behavior while Base UI treats it as non-native, which can cause unexpected pointer behavior. Use a non-<label> in the \`render\` prop, or set \`nativeLabel\` to \`true\`.${y}`);
          }
        }, [a]), pp("label", t, {
          ref: [n, g],
          state: p,
          props: [f, c],
          stateAttributesMapping: Nse
        });
      }), process.env.NODE_ENV !== "production" && (tLs.displayName = "FieldLabel");
    }
  });
import * as YOi from "./react-runtime/react/esm-index-production.js";
import { jsx as tXl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var nXl,
  nLs,
  lUf = W({
    "FieldError.js"() {
      I(), of(), mG(), QY(), rX(), d_e(), mp(), TR(), pG(), JY(), a_e(), nXl = {
        ...Nse,
        ...tq
      }, nLs = YOi.forwardRef(function (t, n) {
        const {
            render: i,
            id: r,
            className: s,
            match: o,
            style: a,
            ...c
          } = t,
          l = CR(r),
          {
            validityData: u,
            state: h,
            name: p
          } = nq(!1),
          {
            setMessageIds: g
          } = ZY(),
          {
            errors: f
          } = u_e(),
          v = p && Object.hasOwn(f, p) ? f[p] : null,
          b = !!(Array.isArray(v) ? v.length : v),
          y = typeof o == "string";
        let w = !1;
        o === !0 ? w = !0 : h.disabled ? w = !1 : y ? w = !!u.state[o] : w = b || u.state.valid === !1;
        const {
          mounted: E,
          transitionStatus: x,
          setMounted: A
        } = o_e(w);
        Bl(() => {
          if (!(!w || !l)) return g(z => z.concat(l)), () => {
            g(z => z.filter(Y => Y !== l));
          };
        }, [w, l, g]);
        const M = YOi.useRef(null),
          [D, L] = YOi.useState(null),
          [O, F] = YOi.useState(null);
        let H = u.error;
        !y && b ? H = v : u.errors.length > 1 && (H = u.errors);
        let B = H;
        Array.isArray(H) && (B = H.length > 1 ? tXl("ul", {
          children: H.map(z => tXl("li", {
            children: z
          }, z))
        }) : H[0]);
        const G = Array.isArray(H) ? JSON.stringify(H) : H;
        w && G !== O && (F(G), L(B)), hG({
          open: w,
          ref: M,
          onComplete() {
            w || A(!1);
          }
        });
        const j = {
            ...h,
            transitionStatus: x
          },
          q = pp("div", t, {
            ref: [n, M],
            state: j,
            props: [{
              id: l,
              children: w ? B : D
            }, c],
            stateAttributesMapping: nXl,
            enabled: E
          });
        return E ? q : null;
      }), process.env.NODE_ENV !== "production" && (nLs.displayName = "FieldError");
    }
  });
import * as uUf from "./react-runtime/react/esm-index-production.js";
var iLs,
  dUf = W({
    "FieldDescription.js"() {
      I(), of(), mG(), QY(), rX(), TR(), mp(), KOi(), iLs = uUf.forwardRef(function (t, n) {
        const {
            render: i,
            id: r,
            className: s,
            style: o,
            ...a
          } = t,
          c = CR(r),
          l = nq(!1),
          u = JPs(),
          {
            setMessageIds: h
          } = ZY(),
          p = {
            ...l.state,
            disabled: l.disabled || u.disabled
          };
        return Bl(() => {
          if (c) return h(f => f.concat(c)), () => {
            h(f => f.filter(v => v !== c));
          };
        }, [c, h]), pp("p", t, {
          ref: n,
          state: p,
          props: [{
            id: c
          }, a],
          stateAttributesMapping: Nse
        });
      }), process.env.NODE_ENV !== "production" && (iLs.displayName = "FieldDescription");
    }
  });
import * as iXl from "./react-runtime/react/esm-index-production.js";