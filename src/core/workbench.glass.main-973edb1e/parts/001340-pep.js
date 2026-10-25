function pep(t) {
  const e = Qgi(44),
    {
      children: n,
      "aria-label": i,
      width: r,
      minWidth: s,
      maxWidth: o,
      maxHeight: a,
      surfaceStyle: l,
      finalFocus: c,
      onKeyDown: u,
      dir: d,
      "data-submenu": h,
      "data-component": p,
      id: f,
      role: g,
      ref: _
    } = t,
    b = p === void 0 ? "menu-popup" : p,
    {
      isOpen: y
    } = n0t("Popup"),
    S = zeS(null),
    k = r !== void 0,
    w = !k && (s !== void 0 || o !== void 0);
  let T;
  e[0] !== i ? (T = i === void 0 ? {} : {
    "aria-label": i,
    "aria-labelledby": void 0
  }, e[0] = i, e[1] = T) : T = e[1];
  const I = T,
    [A, P] = VeS(0);
  let M;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (M = () => (P(ZeS), () => P(QeS)), e[2] = M) : M = e[2];
  const N = M,
    O = A > 0 && (g === void 0 || g === "menu");
  let U;
  e[3] !== O || e[4] !== g ? (U = O ? {
    role: "dialog"
  } : g === void 0 ? {} : {
    role: g
  }, e[3] = O, e[4] = g, e[5] = U) : U = e[5];
  const j = U;
  let $;
  e[6] !== i || e[7] !== O ? ($ = O ? {
    role: "menu",
    ...(i === void 0 ? {} : {
      "aria-label": i
    })
  } : null, e[6] = i, e[7] = O, e[8] = $) : $ = e[8];
  let H;
  e[9] !== $ ? (H = {
    registerHeaderField: N,
    rowsMenuProps: $
  }, e[9] = $, e[10] = H) : H = e[10];
  const W = H;
  let z;
  e[11] !== f ? (z = f === void 0 ? {} : {
    id: f
  }, e[11] = f, e[12] = z) : z = e[12];
  const K = z;
  let G;
  e[13] !== u ? (G = oe => {
    u?.(oe), oe.defaultPrevented || WeS(oe);
  }, e[13] = u, e[14] = G) : G = e[14];
  const Y = G;
  let Q;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (Q = B5e("div", {
    ref: S
  }), e[15] = Q) : Q = e[15];
  const X = y ? "Escape" : void 0;
  let ee;
  e[16] !== h || e[17] !== k || e[18] !== w || e[19] !== a || e[20] !== o || e[21] !== s || e[22] !== l || e[23] !== r ? (ee = yn(Qhi, ILr, Nca, h === void 0 ? zka.popup : zka.submenuPopup, h === void 0 && pWe, r !== void 0 && Oca(r), w && jca, !k && !w && Fca, s !== void 0 && Bca(s), o !== void 0 && Uca(o), a !== void 0 && $ca(a), l), e[16] = h, e[17] = k, e[18] = w, e[19] = a, e[20] = o, e[21] = s, e[22] = l, e[23] = r, e[24] = ee) : ee = e[24];
  let te;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (te = yn(Lca), e[25] = te) : te = e[25];
  let ie;
  e[26] !== n ? (ie = B5e(LBr, {
    value: null,
    children: n
  }), e[26] = n, e[27] = ie) : ie = e[27];
  let re;
  e[28] !== W || e[29] !== ie ? (re = B5e("div", {
    "data-component": "menu-popup-content",
    ...te,
    children: B5e(DBr, {
      value: S,
      children: B5e(NBr, {
        value: W,
        children: ie
      })
    })
  }), e[28] = W, e[29] = ie, e[30] = re) : re = e[30];
  let se;
  return e[31] !== I || e[32] !== b || e[33] !== h || e[34] !== d || e[35] !== c || e[36] !== Y || e[37] !== K || e[38] !== _ || e[39] !== j || e[40] !== X || e[41] !== ee || e[42] !== re ? (se = B5e(Eka, {
    ref: _,
    render: Q,
    ...I,
    ...j,
    ...K,
    "data-block-global-shortcuts": X,
    "data-component": b,
    "data-submenu": h,
    dir: d,
    finalFocus: c,
    onContextMenu: YeS,
    onKeyDown: Y,
    ...ee,
    children: re
  }), e[31] = I, e[32] = b, e[33] = h, e[34] = d, e[35] = c, e[36] = Y, e[37] = K, e[38] = _, e[39] = j, e[40] = X, e[41] = ee, e[42] = re, e[43] = se) : se = e[43], se;
}
function QeS(t) {
  return t - 1;
}
function ZeS(t) {
  return t + 1;
}
function mep(t) {
  const e = Qgi(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yn(djt), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = B5e(lpi, {
    children: B5e("div", {
      "data-component": "menu-list",
      ...i,
      children: n
    })
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
var zka,
  DBr,
  NBr,
  LBr,
  Zgi = L({
    "menu-popup.js"() {
      "use strict";

      E(), Za(), mWe(), d_e(), h_e(), cpi(), GeS(), QWe(), HJ1(), zka = {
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
      }, DBr = Gka(null), NBr = Gka(null), LBr = Gka(null);
    }
  });
import { jsx as U5e, jsxs as Vka, Fragment as JeS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fep } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as gep, useLayoutEffect as etS, useCallback as Kka } from "./react-runtime/react/esm-index-production.js";
import { flushSync as vep } from "./react-runtime/react-dom/esm-index-production.js";
function _ep(t) {
  const e = fep(19);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    backdropPassthroughTargetFilter: n,
    onBackdropDismiss: r,
    pointAnchor: s,
    popupId: o,
    popupRole: a,
    "data-component": i,
    ...l
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  const u = eL() ?? void 0;
  let d;
  e[8] !== n || e[9] !== i || e[10] !== r || e[11] !== s || e[12] !== o || e[13] !== a || e[14] !== l ? (d = U5e(ttS, {
    backdropPassthroughTargetFilter: n,
    onBackdropDismiss: r,
    pointAnchor: s,
    popupId: o,
    popupRole: a,
    "data-component": i,
    ...l
  }), e[8] = n, e[9] = i, e[10] = r, e[11] = s, e[12] = o, e[13] = a, e[14] = l, e[15] = d) : d = e[15];
  let h;
  return e[16] !== u || e[17] !== d ? (h = U5e(yBr, {
    container: u,
    children: d
  }), e[16] = u, e[17] = d, e[18] = h) : h = e[18], h;
}
function Yka(t) {
  const e = fep(8);
  let n, i;
  e[0] !== t ? ({
    children: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  e[3] !== n ? (r = U5e(mep, {
    children: n
  }), e[3] = n, e[4] = r) : r = e[4];
  let s;
  return e[5] !== i || e[6] !== r ? (s = U5e(_ep, {
    ...i,
    children: r
  }), e[5] = i, e[6] = r, e[7] = s) : s = e[7], s;
}
function ttS({
  children: t,
  header: e,
  footer: n,
  "aria-label": i,
  placement: r = "bottom-start",
  offset: s = 4,
  tooltipPlacement: o,
  width: a,
  minWidth: l,
  maxWidth: c,
  maxHeight: u,
  surfaceStyle: d,
  backdrop: h,
  returnFocus: p,
  onKeyDown: f,
  backdropPassthroughTargetFilter: g,
  onBackdropDismiss: _,
  pointAnchor: b,
  popupId: y,
  popupRole: S,
  viewKey: k,
  "data-component": w,
  submenu: T,
  ref: I
}) {
  const {
      isOpen: A,
      lastCloseReasonRef: P,
      lastOpenReasonRef: M,
      allowOutsidePress: N,
      close: O,
      clearHighlight: U,
      returnFocusOnSelect: j,
      selectionFocusRef: $,
      selectionPopupRef: H
    } = n0t("Content"),
    W = gep(k);
  etS(() => {
    W.current !== k && (W.current = k, U());
  }, [U, k]);
  const z = h ?? M.current !== "trigger-hover",
    K = xD(),
    G = o ?? (K === "rtl" ? "left-start" : "right-start"),
    {
      zIndex: Y,
      portalLayerStyles: Q
    } = Zj("popover", !0),
    X = fWe(r, s, !1),
    ee = T === void 0 ? Hit(ZSt, Jhi, JSt) : yn(ZSt, Jhi, JSt),
    te = Kka(oe => {
      oe.stopPropagation();
      const ce = document.elementsFromPoint(oe.clientX, oe.clientY).find(me => me.getAttribute("data-component") !== "menu-backdrop" && (g?.(me) ?? !0));
      if (_ !== void 0) {
        let me = !1;
        if (vep(() => {
          me = _(oe);
        }), !me) return;
        oe.preventDefault();
      } else {
        if (!N(oe.nativeEvent)) return;
        oe.preventDefault(), vep(() => {
          O(), P.current = "outside-press";
        });
      }
      if (!ce) return;
      const ae = {
          bubbles: !0,
          cancelable: !0,
          view: window,
          clientX: oe.clientX,
          clientY: oe.clientY,
          screenX: oe.screenX,
          screenY: oe.screenY,
          button: oe.button,
          buttons: 0,
          ctrlKey: oe.ctrlKey,
          shiftKey: oe.shiftKey,
          altKey: oe.altKey,
          metaKey: oe.metaKey
        },
        de = () => {
          ce.isConnected && ce.dispatchEvent(new MouseEvent("contextmenu", ae));
        },
        ue = () => {
          window.removeEventListener("mouseup", pe), window.removeEventListener("blur", ue), window.removeEventListener("pointercancel", ue);
        },
        pe = me => {
          me.button === 2 && (ue(), de());
        };
      if ((oe.buttons & 2) !== 0) {
        window.addEventListener("mouseup", pe), window.addEventListener("blur", ue), window.addEventListener("pointercancel", ue);
        return;
      }
      de();
    }, [N, g, O, P, _]),
    ie = gep(null),
    re = Kka(oe => {
      ie.current = oe, typeof I == "function" ? I(oe) : I != null && (I.current = oe);
    }, [I]),
    se = Kka(() => {
      if (T !== void 0) return T.returnFocus();
      const oe = $.current,
        le = H.current;
      if ($.current = null, H.current = null, P.current === "item-press" && (p === !1 || j === !1) && oe?.isConnected) return oe;
      if (p !== void 0) return p;
      const ce = P.current;
      if (ce === "outside-press" || ce === "focus-out") return !1;
      if (ce === "item-press" && j !== void 0) return j;
      if (ce === "item-press") {
        const ae = ie.current,
          de = [ae, le];
        if (oe?.isConnected && !eep(oe, de)) return oe;
        if (ae !== null && _eS(ae.ownerDocument, de)) return !1;
      }
      return !0;
    }, [P, p, j, $, H, T]);
  return Vka(JeS, {
    children: [z ? U5e(vka, {
      "data-component": "menu-backdrop",
      onClick: _,
      onContextMenu: te,
      ...yn(epi, Y !== null && tpi(Y - 1))
    }) : null, U5e(SBr, {
      align: X.align,
      alignOffset: X.alignOffset,
      anchor: b,
      collisionAvoidance: X.collisionAvoidance,
      collisionPadding: 12,
      className: ee.className,
      "data-component": "menu-positioner",
      positionMethod: X.positionMethod,
      side: X.side,
      sideOffset: X.sideOffset,
      style: {
        ...ee.style,
        ...Q
      },
      children: U5e(pep, {
        ref: re,
        "aria-label": i,
        "data-component": w,
        "data-submenu": T === void 0 ? void 0 : "",
        dir: K,
        finalFocus: se,
        id: y,
        onKeyDown: f,
        role: S,
        width: a,
        minWidth: l,
        maxWidth: c,
        maxHeight: u,
        surfaceStyle: d,
        children: U5e(Lpi, {
          dismiss: !A,
          children: U5e(jka, {
            placement: G,
            children: Vka(yw, {
              children: [e != null && e !== !1 ? U5e(dep, {
                children: e
              }) : null, Vka(hep, {
                children: [t, n != null && n !== !1 ? U5e("div", {
                  "data-component": "menu-footer",
                  ...yn(Gca),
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
var Xka = L({
  "menu-content.js"() {
    "use strict";

    E(), Za(), mWe(), d_e(), h_e(), xhe(), ikt(), Fkn(), e0t(), Zgi(), QWe(), gB(), TJh(), Vj(), joe(), IJ1(), EJh(), uR();
  }
});
import { jsx as ntS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as itS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bep(t) {
  const e = itS(8),
    {
      children: n,
      render: i,
      disabled: r,
      openOnHover: s,
      delay: o,
      closeDelay: a,
      nativeButton: l
    } = t,
    {
      defaultTriggerId: c
    } = n0t("DetachedTrigger"),
    u = l ?? (n === void 0 || typeof n.type != "string" ? !0 : n.type === "button"),
    d = i ?? n;
  let h;
  return e[0] !== a || e[1] !== c || e[2] !== o || e[3] !== r || e[4] !== s || e[5] !== u || e[6] !== d ? (h = ntS(Oka, {
    closeDelay: a,
    delay: o,
    disabled: r,
    id: c,
    nativeButton: u,
    openOnHover: s,
    render: d
  }), e[0] = a, e[1] = c, e[2] = o, e[3] = r, e[4] = s, e[5] = u, e[6] = d, e[7] = h) : h = e[7], h;
}
var yep = L({
  "menu-detached-trigger.js"() {
    "use strict";

    E(), QWe(), ueS();
  }
});
import { jsx as Sep, jsxs as rtS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as kep } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Qka(t) {
  const e = kep(6),
    {
      hideWhenFirst: n,
      scope: i
    } = t,
    r = n === void 0 ? !0 : n,
    s = r ? "suppress-when-first" : "always",
    o = i === "search-menu" || void 0;
  let a;
  e[0] !== r ? (a = yn(Dca, r && Jgi.dividerVisibility), e[0] = r, e[1] = a) : a = e[1];
  let l;
  return e[2] !== s || e[3] !== o || e[4] !== a ? (l = Sep("div", {
    "aria-hidden": "true",
    "data-divider-visibility": s,
    "data-search-menu-section-divider": o,
    role: "presentation",
    ...a
  }), e[2] = s, e[3] = o, e[4] = a, e[5] = l) : l = e[5], l;
}
function OBr(t) {
  const e = kep(8),
    {
      label: n,
      scope: i,
      trailing: r
    } = t,
    s = `${i}-section-title`;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = yn(Jgi.titleRow, j8.root), e[0] = o) : o = e[0];
  let a;
  e[1] !== i || e[2] !== r ? (a = r != null ? Sep("span", {
    "data-component": `${i}-section-trailing`,
    ...yn(xLr, Jgi.trailing),
    children: r
  }) : null, e[1] = i, e[2] = r, e[3] = a) : a = e[3];
  let l;
  return e[4] !== n || e[5] !== s || e[6] !== a ? (l = rtS("div", {
    "data-component": s,
    ...o,
    children: [n, a]
  }), e[4] = n, e[5] = s, e[6] = a, e[7] = l) : l = e[7], l;
}
var Jgi,
  wep,
  Cep = L({
    "popup-list-section.js"() {
      "use strict";

      E(), Za(), h_e(), $8(), Jgi = {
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
      }, wep = Jgi.dividerVisibility;
    }
  });
import { jsx as Ukn, jsxs as Tep, Fragment as stS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Zka } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Eep(t) {
  const e = Zka(6),
    {
      ref: n,
      section: i
    } = t,
    r = i === void 0 ? !1 : i,
    s = r || void 0;
  let o;
  e[0] !== r ? (o = yn(Dca, r ? wep : rIh), e[0] = r, e[1] = o) : o = e[1];
  let a;
  return e[2] !== n || e[3] !== s || e[4] !== o ? (a = Ukn(EBr, {
    ref: n,
    "data-component": "menu-separator",
    "data-menu-section-divider": s,
    orientation: "horizontal",
    ...o
  }), e[2] = n, e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
function otS(t) {
  const e = Zka(2);
  let n;
  return e[0] !== t ? (n = Ukn(Eep, {
    ...t
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function atS(t) {
  const e = Zka(8),
    {
      children: n,
      title: i,
      trailing: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ukn(Eep, {
    section: !0
  }), e[0] = s) : s = e[0];
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = yn(RLr), e[1] = o) : o = e[1];
  let a;
  e[2] !== i || e[3] !== r ? (a = i != null && i !== !1 ? Ukn(OBr, {
    label: Ukn(Cka, {
      ...yn(Zhi),
      children: Ukn("span", {
        children: i
      })
    }),
    scope: "menu",
    trailing: r
  }) : null, e[2] = i, e[3] = r, e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== a ? (l = Tep(stS, {
    children: [s, Tep(wka, {
      "data-menu-section": !0,
      ...o,
      children: [a, n]
    })]
  }), e[5] = n, e[6] = a, e[7] = l) : l = e[7], l;
}
var ltS = L({
  "menu-grouping.js"() {
    "use strict";

    E(), Za(), h_e(), Cep(), XJh(), BJ1(), OJ1();
  }
});
import * as Iep from "./react-runtime/react/esm-index-production.js";
function FBr(t = !1) {
  const e = Iep.useContext(BBr);
  if (!e && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: FieldsetRootContext is missing. Fieldset parts must be placed within <Fieldset.Root>." : N1(86));
  return e;
}
var BBr,
  UBr = L({
    "FieldsetRootContext.js"() {
      E(), Mk(), BBr = Iep.createContext(void 0), process.env.NODE_ENV !== "production" && (BBr.displayName = "FieldsetRootContext");
    }
  });
function jBr(t, e) {
  return {
    ...t,
    state: {
      ...t.state,
      valid: !e && t.state.valid
    }
  };
}
var Jka = L({
  "getCombinedFieldValidityData.js"() {
    E();
  }
});
import * as jkn from "./react-runtime/react/esm-index-production.js";
function e0a(t, e) {
  return t.matches(":disabled") ? !1 : !e || t.form === e ? !0 : t.form === null && !t.hasAttribute("form");
}
function xep(t, e) {
  let n = null;
  for (const i of t.keys()) if (e0a(i, e)) {
    if (!i.validity.valid) return i;
    n ?? (n = i);
  }
  return n;
}
function Aep(t) {
  return {
    ...Nhi,
    valid: !t,
    customError: t
  };
}
function t0a(t) {
  return t && t.validationMessage ? [t.validationMessage] : [];
}
function ctS(t) {
  const {
      elementRef: e,
      formRef: n
    } = c_e(),
    {
      setValidityData: i,
      validate: r,
      validityData: s,
      validationDebounceTime: o,
      invalid: a,
      markedDirtyRef: l,
      state: c,
      shouldValidateOnChange: u,
      validationMode: d,
      registeredFieldIdRef: h
    } = t,
    {
      controlId: p,
      getDescriptionProps: f
    } = Fz(),
    g = $6(),
    _ = jkn.useRef(null),
    b = pB(() => new Map()).current,
    y = jkn.useRef(0),
    S = jkn.useRef(null),
    k = jkn.useCallback((P, M) => (b.set(P, M), () => {
      b.delete(P);
    }), [b]),
    w = Uc(() => {
      const P = xep(b, e.current);
      return P && b.get(P)?.controlRef.current || null;
    }),
    T = Uc(async (P, M = !1) => {
      y.current += 1;
      const N = y.current;
      function O(ee, te = a) {
        const ie = h.current ?? p;
        if (ie == null) return;
        const re = n.current.fields.get(ie);
        if (!re) return;
        const se = jBr(ee, te);
        n.current.fields.set(ie, {
          ...re,
          validityData: se
        });
      }
      function U(ee, te) {
        const ie = ee.valid === !1 ? te : [];
        return {
          value: P,
          state: ee,
          error: ie[0] ?? "",
          errors: ie,
          initialValue: s.initialValue
        };
      }
      function j(ee, te) {
        const ie = ee.validity.customError ? ee.validationMessage : "",
          re = te.replace(/\r\n?/g, `
`);
        ee.setCustomValidity(re), S.current = [ee, re, ie];
      }
      function $() {
        const ee = S.current;
        S.current = null, ee && (!ee[0].willValidate || ee[0].validationMessage === ee[1]) && ee[0].setCustomValidity(ee[2]);
      }
      function H(ee, te, ie) {
        const re = U(ee, te);
        O(re, ie), i(re);
      }
      function W(ee) {
        const te = $Br.reduce((re, se) => (re[se] = ee.validity[se], re), {});
        let ie = !1;
        for (const re of $Br) if (re !== "valid") {
          if (re === "valueMissing" && te[re]) ie = !0;else if (te[re]) return te;
        }
        return ie && !l.current && (te.valid = !0, te.valueMissing = !1), te;
      }
      function z() {
        return b.size > 0 ? xep(b, e.current) : _.current;
      }
      let K = z();
      function G() {
        return K = z(), K?.willValidate ? W(K) : Aep(!1);
      }
      if (M) {
        if (c.valid !== !1 || !K) return;
        if (!K.validity.valueMissing) {
          $();
          const ee = z(),
            te = ee?.validity.customError ? t0a(ee) : [];
          H(Aep(te.length > 0), te, !1);
          return;
        }
        for (const ee of $Br) if (ee !== "valid" && ee !== "valueMissing" && ee !== "customError" && K.validity[ee]) return;
      }
      g.clear(), $();
      let Y = G(),
        Q = t0a(K);
      const X = u();
      if (Q.length === 0 || X) {
        const ee = Array.from(n.current.fields.values()).reduce((re, se) => (se.name && (re[se.name] = se.getValue()), re), {}),
          te = r(P, ee);
        let ie;
        if (typeof te == "object" && te !== null && "then" in te) {
          if (Y.valid === !1 ? H(Y, Q) : (d === "onSubmit" || !s.state.customError) && (Y.valid = null, H(Y, Q)), ie = await te, N !== y.current) return;
          Y = G();
        } else ie = te;
        Q = ie ? [].concat(ie).filter(Boolean) : [], Q.length > 0 ? (Y.valid = !1, Y.customError = !0, K?.willValidate && j(K, Q.join(`
`))) : Q = t0a(K);
      }
      H(Y, Q);
    }),
    I = Uc((P, M = !1) => {
      if (g.clear(), y.current += 1, M) return;
      const N = u();
      N && P !== "" && o ? g.start(o, () => {
        T(P);
      }) : T(P, !N);
    }),
    A = jkn.useCallback((P, M = {}) => zj(f(M), c.valid === !1 && !c.disabled && !P ? {
      "aria-invalid": !0
    } : SA), [f, c.disabled, c.valid]);
  return jkn.useMemo(() => ({
    getValidationProps: A,
    inputRef: _,
    registeredInputs: b,
    registerInput: k,
    getInputControl: w,
    commit: T,
    change: I
  }), [A, b, k, w, T, I]);
}
var $Br,
  n0a = L({
    "useFieldValidation.js"() {
      E(), kE(), fB(), L1(), $Y(), Bz(), BZ(), u_e(), Jka(), xoe(), $Br = Object.keys(Nhi);
    }
  });
import * as i0a from "./react-runtime/react/esm-index-production.js";
function utS(t) {
  const {
      change: e,
      commit: n,
      invalid: i,
      markedDirtyRef: r,
      name: s,
      setRegisteredFieldName: o,
      registeredFieldIdRef: a,
      setValidityData: l,
      validityData: c
    } = t,
    {
      formRef: u
    } = c_e(),
    d = i0a.useRef(null),
    h = i0a.useRef(null),
    p = i0a.useRef(!1),
    f = Uc(() => {
      const w = h.current;
      if (w) return w.getValue ? w.getValue() : w.value;
    });
  function g(w) {
    return w.value === void 0 ? f() : w.value;
  }
  const _ = Uc(() => {
    const w = h.current;
    if (r.current = !0, !w) {
      n(c.value);
      return;
    }
    n(g(w));
  });
  function b() {
    const w = h.current;
    !w || !w.id || u.current.fields.set(w.id, {
      getValue: f,
      name: s ?? w.name,
      controlRef: w.controlRef,
      validityData: jBr(c, i),
      validate: _
    });
  }
  function y(w = h.current?.id) {
    w && u.current.fields.delete(w);
  }
  function S(w) {
    if (p.current) return;
    p.current = !0;
    const T = g(w);
    l(I => I.initialValue === T ? I : {
      ...I,
      initialValue: T
    });
  }
  Ru(() => {
    const w = h.current;
    !w || !w.id || (o(s ? void 0 : w.name), u.current.fields.set(w.id, {
      getValue: f,
      name: s ?? w.name,
      controlRef: w.controlRef,
      validityData: jBr(c, i),
      validate: _
    }));
  }, [u, f, i, s, o, _, c]), Ru(() => {
    const w = u.current.fields;
    return () => {
      const T = h.current?.id;
      T && w.delete(T);
    };
  }, [u]);
  const k = Uc((w, T) => {
    if (!T) {
      d.current === w && (d.current = null, e(void 0, !0), y(), h.current = null, o(void 0), a.current = void 0);
      return;
    }
    const I = h.current?.id,
      A = d.current;
    A && A !== w && e(void 0, !0), d.current = w, h.current = T, s || o(T.name), a.current = T.id, I && I !== T.id && y(I), S(T), b();
  });
  return [_, k];
}
var dtS = L({
  "useFieldControlRegistration.js"() {
    E(), Kv(), L1(), Jka(), u_e();
  }
});
import * as iwe from "./react-runtime/react/esm-index-production.js";
import { jsx as r0a } from "./react-runtime/react/esm-jsx-runtime-production.js";
var s0a,
  o0a,
  htS = L({
    "FieldRoot.js"() {
      E(), Kv(), L1(), W8(), BZ(), UBr(), u_e(), Nm(), n0a(), dtS(), G0h(), s0a = iwe.forwardRef(function (e, n) {
        const {
            errors: i,
            validationMode: r,
            submitCountRef: s
          } = c_e(),
          {
            render: o,
            className: a,
            validate: l,
            validationDebounceTime: c = 0,
            validationMode: u = r,
            name: d,
            disabled: h = !1,
            invalid: p,
            dirty: f,
            touched: g,
            actionsRef: _,
            style: b,
            ...y
          } = e,
          S = FBr(!0)?.disabled,
          k = Uc(l || (() => null)),
          w = S || h,
          [T, I] = iwe.useState(!1),
          [A, P] = iwe.useState(!1),
          [M, N] = iwe.useState(!1),
          [O, U] = iwe.useState(!1),
          j = f ?? A,
          $ = g ?? T,
          H = iwe.useRef(j),
          W = iwe.useRef(void 0),
          [z, K] = iwe.useState(),
          G = d ?? z;
        Ru(() => {
          f !== void 0 && (H.current = f);
        }, [f]);
        const Y = Uc(me => {
            f === void 0 && (me && (H.current = !0), P(me));
          }),
          Q = Uc(me => {
            g === void 0 && I(me);
          }),
          X = Uc(() => u === "onChange" || u === "onSubmit" && s.current > 0),
          ee = G && Object.hasOwn(i, G) ? i[G] : null,
          te = !!(Array.isArray(ee) ? ee.length : ee),
          ie = p === !0 || te,
          [re, se] = iwe.useState({
            state: Nhi,
            error: "",
            errors: [],
            value: null,
            initialValue: null
          }),
          oe = !ie && (w ? null : re.state.valid),
          le = iwe.useMemo(() => ({
            disabled: w,
            touched: $,
            dirty: j,
            valid: oe,
            filled: M,
            focused: O
          }), [w, $, j, oe, M, O]),
          ce = ctS({
            setValidityData: se,
            validate: k,
            validityData: re,
            validationDebounceTime: c,
            invalid: ie,
            markedDirtyRef: H,
            state: le,
            shouldValidateOnChange: X,
            validationMode: u,
            registeredFieldIdRef: W
          }),
          [ae, de] = utS({
            change: ce.change,
            commit: ce.commit,
            invalid: ie,
            markedDirtyRef: H,
            name: d,
            setRegisteredFieldName: K,
            registeredFieldIdRef: W,
            setValidityData: se,
            validityData: re
          });
        iwe.useImperativeHandle(_, () => ({
          validate: ae
        }), [ae]);
        const ue = iwe.useMemo(() => ({
            invalid: ie,
            name: G,
            validityData: re,
            setValidityData: se,
            disabled: w,
            setTouched: Q,
            setDirty: Y,
            setFilled: N,
            setFocused: U,
            validationMode: u,
            shouldValidateOnChange: X,
            state: le,
            registerFieldControl: de,
            validation: ce
          }), [ie, G, re, w, Q, Y, N, U, u, X, le, de, ce]),
          pe = Dm("div", e, {
            ref: n,
            state: le,
            props: y,
            stateAttributesMapping: Uoe
          });
        return r0a(Lhi.Provider, {
          value: ue,
          children: pe
        });
      }), process.env.NODE_ENV !== "production" && (s0a.displayName = "FieldRootInner"), o0a = iwe.forwardRef(function (e, n) {
        return r0a(V3r, {
          children: r0a(s0a, {
            ...e,
            ref: n
          })
        });
      }), process.env.NODE_ENV !== "production" && (o0a.displayName = "FieldRoot");
    }
  });
import * as Rep from "./react-runtime/react/esm-index-production.js";
function HBr() {
  return Rep.useContext(WBr);
}
var WBr,
  evi = L({
    "FieldItemContext.js"() {
      E(), WBr = Rep.createContext({
        disabled: !1
      }), process.env.NODE_ENV !== "production" && (WBr.displayName = "FieldItemContext");
    }
  });
import * as a0a from "./react-runtime/react/esm-index-production.js";
var l0a,
  ptS = L({
    "FieldLabel.js"() {
      E(), BMr(), fyn(), W8(), BZ(), Nm(), Bz(), WC1(), evi(), l0a = a0a.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            nativeLabel: a = !0,
            ...l
          } = e,
          c = Qj(!1),
          u = HBr(),
          {
            labelId: d
          } = Fz(),
          h = {
            ...c.state,
            disabled: c.disabled || u.disabled
          },
          p = a0a.useRef(null),
          f = $C1({
            id: d ?? o,
            native: a
          });
        return process.env.NODE_ENV !== "production" && a0a.useEffect(() => {
          if (!p.current) return;
          const _ = p.current.tagName === "LABEL";
          if (a) {
            if (!_) {
              const b = HHe.captureOwnerStack?.() || "";
              gSt(`<Field.Label> expected a <label> element because the \`nativeLabel\` prop is true. Rendering a non-<label> disables native label association, so \`htmlFor\` will not work. Use a real <label> in the \`render\` prop, or set \`nativeLabel\` to \`false\`.${b}`);
            }
          } else if (_) {
            const b = HHe.captureOwnerStack?.() || "";
            gSt(`<Field.Label> expected a non-<label> element because the \`nativeLabel\` prop is false. Rendering a <label> assumes native label behavior while Base UI treats it as non-native, which can cause unexpected pointer behavior. Use a non-<label> in the \`render\` prop, or set \`nativeLabel\` to \`true\`.${b}`);
          }
        }, [a]), Dm("label", e, {
          ref: [n, p],
          state: h,
          props: [f, l],
          stateAttributesMapping: Uoe
        });
      }), process.env.NODE_ENV !== "production" && (l0a.displayName = "FieldLabel");
    }
  });
import * as GBr from "./react-runtime/react/esm-index-production.js";
import { jsx as Pep } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Mep,
  c0a,
  mtS = L({
    "FieldError.js"() {
      E(), Kv(), W8(), Bz(), BZ(), u_e(), Nm(), b2(), FZ(), Noe(), KRe(), Mep = {
        ...Uoe,
        ...mne
      }, c0a = GBr.forwardRef(function (e, n) {
        const {
            render: i,
            id: r,
            className: s,
            match: o,
            style: a,
            ...l
          } = e,
          c = pR(r),
          {
            validityData: u,
            state: d,
            name: h
          } = Qj(!1),
          {
            setMessageIds: p
          } = Fz(),
          {
            errors: f
          } = c_e(),
          g = h && Object.hasOwn(f, h) ? f[h] : null,
          _ = !!(Array.isArray(g) ? g.length : g),
          b = typeof o == "string";
        let y = !1;
        o === !0 ? y = !0 : d.disabled ? y = !1 : b ? y = !!u.state[o] : y = _ || u.state.valid === !1;
        const {
          mounted: S,
          transitionStatus: k,
          setMounted: w
        } = VRe(y);
        Ru(() => {
          if (!(!y || !c)) return p(H => H.concat(c)), () => {
            p(H => H.filter(W => W !== c));
          };
        }, [y, c, p]);
        const T = GBr.useRef(null),
          [I, A] = GBr.useState(null),
          [P, M] = GBr.useState(null);
        let N = u.error;
        !b && _ ? N = g : u.errors.length > 1 && (N = u.errors);
        let O = N;
        Array.isArray(N) && (O = N.length > 1 ? Pep("ul", {
          children: N.map(H => Pep("li", {
            children: H
          }, H))
        }) : N[0]);
        const U = Array.isArray(N) ? JSON.stringify(N) : N;
        y && U !== P && (M(U), A(O)), OZ({
          open: y,
          ref: T,
          onComplete() {
            y || w(!1);
          }
        });
        const j = {
            ...d,
            transitionStatus: k
          },
          $ = Dm("div", e, {
            ref: [n, T],
            state: j,
            props: [{
              id: c,
              children: y ? O : I
            }, l],
            stateAttributesMapping: Mep,
            enabled: S
          });
        return S ? $ : null;
      }), process.env.NODE_ENV !== "production" && (c0a.displayName = "FieldError");
    }
  });
import * as ftS from "./react-runtime/react/esm-index-production.js";
var u0a,
  gtS = L({
    "FieldDescription.js"() {
      E(), Kv(), W8(), Bz(), BZ(), b2(), Nm(), evi(), u0a = ftS.forwardRef(function (e, n) {
        const {
            render: i,
            id: r,
            className: s,
            style: o,
            ...a
          } = e,
          l = pR(r),
          c = Qj(!1),
          u = HBr(),
          {
            setMessageIds: d
          } = Fz(),
          h = {
            ...c.state,
            disabled: c.disabled || u.disabled
          };
        return Ru(() => {
          if (l) return d(f => f.concat(l)), () => {
            d(f => f.filter(g => g !== l));
          };
        }, [l, d]), Dm("p", e, {
          ref: n,
          state: h,
          props: [{
            id: l
          }, a],
          stateAttributesMapping: Uoe
        });
      }), process.env.NODE_ENV !== "production" && (u0a.displayName = "FieldDescription");
    }
  });
import * as Dep from "./react-runtime/react/esm-index-production.js";