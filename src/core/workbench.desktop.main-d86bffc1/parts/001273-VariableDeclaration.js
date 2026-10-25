var $Eu,
  HEu,
  WEu,
  f7s,
  GEu,
  jEu = W({
    "DialogStore.js"() {
      I(), OMi(), K0n(), Q6e(), d4t(), W5(), $Eu = Object.defineProperty, HEu = (e, t, n) => t in e ? $Eu(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, WEu = (e, t, n) => HEu(e, typeof t != "symbol" ? t + "" : t, n), f7s = {
        ...p4t,
        modal: e => e.modal,
        nested: e => e.nested,
        nestedOpenDialogCount: e => e.nestedOpenDialogCount,
        nestedOpenDrawerCount: e => e.nestedOpenDrawerCount,
        disablePointerDismissal: e => e.disablePointerDismissal,
        openMethod: e => e.openMethod,
        descriptionElementId: e => e.descriptionElementId,
        titleElementId: e => e.titleElementId,
        viewportElement: e => e.viewportElement,
        role: e => e.role
      }, GEu = class extends kDe {
        constructor(e, t, n) {
          const i = new L0e(),
            r = BEu(e, i, t, n);
          super(r, UEu(i), f7s), WEu(this, "setOpen", (s, o) => {
            o.preventUnmountOnClose = () => {
              this.set("preventUnmountingOnClose", !0);
            }, !s && o.trigger == null && this.state.activeTriggerId != null && (o.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(s, o), !o.isCanceled && (this.state.floatingRootContext.dispatchOpenChange(s, o), this.update(pRi(this.state, s, o.trigger)));
          });
        }
      };
    }
  });
import * as MOv from "./react-runtime/react/esm-index-production.js";
import { jsxs as DOv, jsx as VEu } from "./react-runtime/react/esm-jsx-runtime-production.js";
function POv(e, t) {
  const {
      children: n,
      open: i,
      defaultOpen: r = !1,
      onOpenChange: s,
      onOpenChangeComplete: o,
      disablePointerDismissal: a = !1,
      modal: c = !0,
      actionsRef: l,
      handle: u,
      triggerId: h,
      defaultTriggerId: p = null
    } = t,
    g = e === "drawer",
    f = e === "alert-dialog",
    v = f ? !0 : c,
    b = f || a,
    y = f ? "alertdialog" : "dialog",
    w = FUe(!0),
    E = w != null,
    x = {
      modal: v,
      disablePointerDismissal: b,
      nested: E,
      role: y
    },
    A = hRi((H, B) => new GEu({
      open: r,
      openProp: i,
      activeTriggerId: p,
      triggerIdProp: h,
      ...x
    }, H, B), !0);
  A.useControlledProp("openProp", i), A.useControlledProp("triggerIdProp", h), A.useSyncedValues(x), A.useContextCallback("onOpenChange", s), A.useContextCallback("onOpenChangeComplete", o);
  const M = A.useState("open"),
    D = A.useState("mounted"),
    L = A.useState("payload");
  Okl(A, M), G0n(A);
  const {
    forceUnmount: O
  } = j0n(M, A);
  MOv.useImperativeHandle(l, () => ({
    unmount: O,
    close: () => A.setOpen(!1, ih(e4e))
  }), [O, A]);
  const F = M || D;
  return DOv(Q4i.Provider, {
    value: A,
    children: [u && VEu(H0n, {
      handle: u,
      store: A
    }), F && VEu(xOv, {
      store: A,
      parentContext: w?.context,
      isDrawer: g
    }), typeof n == "function" ? n({
      payload: L
    }) : n]
  });
}
var LOv = W({
    "useRenderDialogRoot.js"() {
      I(), AOv(), BUe(), jEu(), Zy(), W5(), i_();
    }
  }),
  v7s,
  NOv = W({
    "DialogRoot.js"() {
      I(), P0e(), LOv(), v7s = t4t(function (t) {
        return POv("dialog", t);
      }), process.env.NODE_ENV !== "production" && (v7s.displayName = "DialogRoot");
    }
  });
import * as OOv from "./react-runtime/react/esm-index-production.js";
var _7s,
  FOv = W({
    "DialogViewport.js"() {
      I(), mp(), BUe(), d7s(), NEu(), _7s = OOv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            ...a
          } = t,
          c = DEu(),
          l = FUe(),
          u = l.useState("open"),
          h = l.useState("nested"),
          p = l.useState("transitionStatus"),
          g = l.useState("nestedOpenDialogCount"),
          f = l.useState("mounted"),
          v = l.useStateSetter("viewportElement"),
          b = g > 0;
        return pp("div", t, {
          enabled: c || f,
          state: {
            open: u,
            nested: h,
            transitionStatus: p,
            nestedDialogOpen: b
          },
          ref: [n, v],
          stateAttributesMapping: h7s,
          props: [{
            role: "presentation",
            hidden: !f,
            style: {
              pointerEvents: u ? void 0 : "none"
            },
            children: o
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (_7s.displayName = "DialogViewport");
    }
  });
import * as BOv from "./react-runtime/react/esm-index-production.js";
var b7s,
  UOv = W({
    "DialogTitle.js"() {
      I(), BUe(), mp(), TR(), b7s = BOv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = t,
          c = FUe(),
          l = CR(o);
        return c.useSyncedValueWithCleanup("titleElementId", l), pp("h2", t, {
          ref: n,
          props: [{
            id: l
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (b7s.displayName = "DialogTitle");
    }
  });
import * as $Ov from "./react-runtime/react/esm-index-production.js";
var y7s,
  HOv = W({
    "DialogTrigger.js"() {
      I(), Ey(), P0e(), BUe(), P$(), mp(), F6(), Lse(), TR(), c1n(), X0n(), W5(), L_t(), y7s = w0n(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            id: c,
            payload: l,
            handle: u,
            ...h
          } = t,
          p = FUe(!0),
          f = Y0n(u) ?? p;
        if (!f) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Dialog.Trigger> must be used within <Dialog.Root> or provided with a handle." : G_(79));
        const v = CR(c),
          b = f.useState("floatingRootContext"),
          y = f.useState("isOpenedByTrigger", v),
          w = f.useState("triggerPopupId", v),
          E = $Ov.useRef(null),
          {
            registerTrigger: x,
            isMountedByThisTrigger: A
          } = W0n(v, E, f, {
            payload: l
          }),
          {
            getButtonProps: M,
            buttonRef: D
          } = D$({
            disabled: o,
            native: a
          }),
          L = P_t(b),
          O = ASs(() => f.select("open"), B => {
            f.set("openMethod", B);
          }),
          F = {
            disabled: o,
            open: y
          },
          H = f.useState("triggerProps", A);
        return pp("button", t, {
          state: F,
          ref: [D, n, x, E],
          props: [L.reference, H, O, {
            [GAi]: "",
            id: v,
            "aria-haspopup": "dialog",
            "aria-expanded": y,
            "aria-controls": w
          }, h, M],
          stateAttributesMapping: Z6t
        });
      }), process.env.NODE_ENV !== "production" && (y7s.displayName = "DialogTrigger");
    }
  });
function WOv() {
  return new S7s();
}
var S7s,
  GOv = W({
    "DialogHandle.js"() {
      I(), jEu(), Zy(), lRi(), i_(), S7s = class extends F0n {
        constructor() {
          super(ROv(), "Dialog", !1);
        }
        open(e) {
          this.openByTrigger(e);
        }
        openWithPayload(e) {
          const t = this.attachedStore;
          if (t === null) {
            process.env.NODE_ENV !== "production" && console.warn("Base UI: DialogHandle.openWithPayload() was called while no root using this handle is mounted. The call and its payload were ignored; mount a root with this handle before opening it imperatively.");
            return;
          }
          t.set("payload", e), t.setOpen(!0, ih(e4e));
        }
        close() {
          this.closePopup();
        }
        get isOpen() {
          return this.attachedStore?.select("open") ?? !1;
        }
      };
    }
  });
import { jsx as XX, jsxs as qEu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as the } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as jOv, useContext as VOv, useState as zEu, useLayoutEffect as qOv } from "./react-runtime/react/esm-index-production.js";
function zOv(e) {
  const t = VOv(w7s);
  if (t === null) throw new Error(`${e} must be used within DialogNew.Root`);
  return t;
}
function KOv(e) {
  const t = the(27);
  let n, i, r, s, o, a;
  t[0] !== e ? ({
    open: s,
    defaultOpen: a,
    onOpenChange: i,
    onOpenChangeComplete: r,
    children: n,
    ...o
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6]);
  const c = a === void 0 ? !1 : a,
    [l, u] = zEu(c),
    h = s ?? l,
    [p, g] = zEu(h);
  let f, v;
  t[7] !== h ? (f = () => {
    h && g(!0);
  }, v = [h], t[7] = h, t[8] = f, t[9] = v) : (f = t[8], v = t[9]), qOv(f, v);
  let b;
  t[10] !== i || t[11] !== s ? (b = (L, O) => {
    i?.(L, O), s === void 0 && !O.isCanceled && u(L);
  }, t[10] = i, t[11] = s, t[12] = b) : b = t[12];
  const y = b;
  let w;
  t[13] !== r ? (w = L => {
    g(L), r?.(L);
  }, t[13] = r, t[14] = w) : w = t[14];
  const E = w;
  let x;
  t[15] !== p ? (x = {
    layerActive: p
  }, t[15] = p, t[16] = x) : x = t[16];
  const A = x;
  let M;
  t[17] !== n || t[18] !== c || t[19] !== y || t[20] !== E || t[21] !== s || t[22] !== o ? (M = XX(v7s, {
    ...o,
    open: s,
    defaultOpen: c,
    onOpenChange: y,
    onOpenChangeComplete: E,
    children: n
  }), t[17] = n, t[18] = c, t[19] = y, t[20] = E, t[21] = s, t[22] = o, t[23] = M) : M = t[23];
  let D;
  return t[24] !== A || t[25] !== M ? (D = XX(w7s.Provider, {
    value: A,
    children: M
  }), t[24] = A, t[25] = M, t[26] = D) : D = t[26], D;
}
function YOv(e) {
  const t = the(6);
  let n, i;
  t[0] !== e ? ({
    ref: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  return t[3] !== n || t[4] !== i ? (r = XX(y7s, {
    ...i,
    ref: n,
    "data-component": "base-dialog-trigger"
  }), t[3] = n, t[4] = i, t[5] = r) : r = t[5], r;
}
function XOv(e) {
  const t = the(9);
  let n, i, r;
  t[0] !== e ? ({
    container: n,
    ref: i,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = U6(),
    {
      layerActive: o
    } = zOv("DialogNew.Portal"),
    {
      portalLayerStyles: a
    } = Uee("modal", o),
    c = n === void 0 ? s ?? void 0 : n;
  let l;
  return t[4] !== a || t[5] !== i || t[6] !== r || t[7] !== c ? (l = XX(m7s, {
    ...r,
    ref: i,
    container: c,
    "data-component": "base-dialog-portal",
    style: a
  }), t[4] = a, t[5] = i, t[6] = r, t[7] = c, t[8] = l) : l = t[8], l;
}
function ZOv(e) {
  const t = the(10);
  let n, i, r;
  t[0] !== e ? ({
    ref: n,
    stylexStyles: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  let s;
  t[4] !== r ? (s = Pn(UUe.backdrop, r), t[4] = r, t[5] = s) : s = t[5];
  let o;
  return t[6] !== n || t[7] !== i || t[8] !== s ? (o = XX(c7s, {
    ...i,
    ref: n,
    "data-component": "base-dialog-backdrop",
    ...s
  }), t[6] = n, t[7] = i, t[8] = s, t[9] = o) : o = t[9], o;
}
function QOv(e) {
  const t = the(10);
  let n, i, r;
  t[0] !== e ? ({
    ref: n,
    stylexStyles: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  let s;
  t[4] !== r ? (s = Pn(UUe.viewport, r), t[4] = r, t[5] = s) : s = t[5];
  let o;
  return t[6] !== n || t[7] !== i || t[8] !== s ? (o = XX(_7s, {
    ...i,
    ref: n,
    "data-component": "base-dialog-viewport",
    ...s
  }), t[6] = n, t[7] = i, t[8] = s, t[9] = o) : o = t[9], o;
}
function JOv(e) {
  const t = the(13);
  let n, i, r, s;
  t[0] !== e ? ({
    ref: n,
    size: s,
    stylexStyles: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = s === void 0 ? "md" : s;
  let a;
  t[5] !== o || t[6] !== r ? (a = Pn(UUe.popup, XEu[o], r), t[5] = o, t[6] = r, t[7] = a) : a = t[7];
  let c;
  return t[8] !== n || t[9] !== i || t[10] !== o || t[11] !== a ? (c = XX(p7s, {
    ...i,
    ref: n,
    "data-component": "base-dialog-popup",
    "data-size": o,
    ...a
  }), t[8] = n, t[9] = i, t[10] = o, t[11] = a, t[12] = c) : c = t[12], c;
}
function eFv(e) {
  const t = the(15);
  let n, i, r, s, o;
  t[0] !== e ? ({
    ref: r,
    title: o,
    description: i,
    children: n,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = o !== void 0 || i !== void 0;
  let c;
  t[6] !== i || t[7] !== a || t[8] !== o ? (c = a ? qEu(k7s, {
    children: [o !== void 0 ? XX(KEu, {
      children: o
    }) : null, i !== void 0 ? XX(YEu, {
      children: i
    }) : null]
  }) : null, t[6] = i, t[7] = a, t[8] = o, t[9] = c) : c = t[9];
  let l;
  return t[10] !== n || t[11] !== r || t[12] !== s || t[13] !== c ? (l = qEu("div", {
    ...s,
    ref: r,
    "data-component": "base-dialog-header",
    className: "ui-1n2onr6 ui-78zum5 ui-1cy8zhl ui-1qughib ui-ehausa ui-1t8xvyj ui-10cfkro ui-usxwy5 ui-193t4r6",
    children: [c, n]
  }), t[10] = n, t[11] = r, t[12] = s, t[13] = c, t[14] = l) : l = t[14], l;
}
function k7s(e) {
  const t = the(6);
  let n, i;
  t[0] !== e ? ({
    ref: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  return t[3] !== n || t[4] !== i ? (r = XX("div", {
    ...i,
    ref: n,
    "data-component": "base-dialog-header-lead",
    className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-euugli ui-11twubx"
  }), t[3] = n, t[4] = i, t[5] = r) : r = t[5], r;
}
function tFv(e) {
  const t = the(11);
  let n, i, r, s;
  t[0] !== e ? ({
    ref: n,
    scrollable: r,
    topInset: s,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = r === void 0 ? !1 : r,
    a = s === void 0 ? "compact" : s,
    c = o || void 0;
  let l;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-euugli ui-2lwn1j ui-10cfkro ui-20eq2h ui-193t4r6 ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-t9g0qb"
    },
    2: {
      className: "ui-euugli ui-2lwn1j ui-10cfkro ui-20eq2h ui-193t4r6 ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-exx8yu"
    },
    1: {
      className: "ui-euugli ui-2lwn1j ui-10cfkro ui-20eq2h ui-193t4r6 ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-t9g0qb ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1odjw0f"
    },
    3: {
      className: "ui-euugli ui-2lwn1j ui-10cfkro ui-20eq2h ui-193t4r6 ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-exx8yu ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1odjw0f"
    }
  }, t[5] = l) : l = t[5];
  const u = l[(a === "compact") << 1 | !!o << 0];
  let h;
  return t[6] !== n || t[7] !== i || t[8] !== c || t[9] !== u ? (h = XX("div", {
    ...i,
    ref: n,
    "data-component": "base-dialog-content",
    "data-scrollable": c,
    ...u
  }), t[6] = n, t[7] = i, t[8] = c, t[9] = u, t[10] = h) : h = t[10], h;
}
function nFv(e) {
  const t = the(10);
  let n, i, r;
  t[0] !== e ? ({
    ref: n,
    justify: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = r === void 0 ? "end" : r;
  let o;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j"
    },
    4: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1nhvcw1"
    },
    2: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-13a6bvl"
    },
    6: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-13a6bvl"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1qughib"
    },
    5: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1qughib"
    },
    3: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1qughib"
    },
    7: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1qughib"
    }
  }, t[4] = o) : o = t[4];
  const a = o[(s === "start") << 2 | (s === "end") << 1 | (s === "between") << 0];
  let c;
  return t[5] !== s || t[6] !== n || t[7] !== i || t[8] !== a ? (c = XX("div", {
    ...i,
    ref: n,
    "data-component": "base-dialog-footer",
    "data-justify": s,
    ...a
  }), t[5] = s, t[6] = n, t[7] = i, t[8] = a, t[9] = c) : c = t[9], c;
}
function KEu(e) {
  const t = the(6);
  let n, i;
  t[0] !== e ? ({
    ref: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  return t[3] !== n || t[4] !== i ? (r = XX(b7s, {
    ...i,
    ref: n,
    "data-component": "base-dialog-title",
    className: "ui-1ghz6dp ui-1wd3ewq ui-fc7y3v ui-1kjrdcj ui-1yxxptd ui-1mzt3pk"
  }), t[3] = n, t[4] = i, t[5] = r) : r = t[5], r;
}
function YEu(e) {
  const t = the(6);
  let n, i;
  t[0] !== e ? ({
    ref: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r;
  return t[3] !== n || t[4] !== i ? (r = XX(u7s, {
    ...i,
    ref: n,
    "data-component": "base-dialog-description",
    className: "ui-1ghz6dp ui-4b2ntj ui-11wthnw ui-20ajya ui-1ja60sm ui-1mzt3pk"
  }), t[3] = n, t[4] = i, t[5] = r) : r = t[5], r;
}
function iFv(e) {
  const t = the(19);
  let n, i, r, s, o;
  t[0] !== e ? ({
    ref: r,
    render: s,
    children: i,
    "aria-label": n,
    ...o
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = s === void 0 && i === void 0;
  let c;
  t[6] !== a ? (c = a ? {
    className: "ui-jyslct ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-16bvwqk ui-1a6rlst ui-1717udv ui-19aaqeu ui-7gh5u8 ui-jbqb8w ui-1iuyybk ui-c342km ui-ng3xce ui-1i4c3av ui-1ypdohk ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1uczgqu ui-1725o6r ui-1y3gkto"
  } : {}, t[6] = a, t[7] = c) : c = t[7];
  const l = c,
    u = n ?? (a ? "Close" : void 0),
    h = a ? "icon" : "custom";
  let p;
  t[8] !== i || t[9] !== a ? (p = a ? XX(ki, {
    "aria-hidden": "true",
    name: "close",
    size: "sm",
    variant: "outline"
  }) : i, t[8] = i, t[9] = a, t[10] = p) : p = t[10];
  let g;
  return t[11] !== l || t[12] !== r || t[13] !== s || t[14] !== o || t[15] !== u || t[16] !== h || t[17] !== p ? (g = XX(l7s, {
    ...o,
    ref: r,
    render: s,
    "aria-label": u,
    "data-component": "base-dialog-close",
    "data-appearance": h,
    ...l,
    children: p
  }), t[11] = l, t[12] = r, t[13] = s, t[14] = o, t[15] = u, t[16] = h, t[17] = p, t[18] = g) : g = t[18], g;
}
var UUe,
  XEu,
  w7s,
  ZEu,
  dkt,
  rFv = W({
    "DialogNew.js"() {
      "use strict";

      I(), Ac(), NOv(), HOv(), $6(), $ee(), IOv(), gOv(), FOv(), COv(), UOv(), bOv(), ip(), vOv(), GOv(), UUe = {
        backdrop: {
          kVAEAm: "ui-ixxii4",
          kpwlN0: "ui-10a8y8t",
          kY2c9j: "ui-1q7zipb",
          kWkggS: "ui-1c8ul09",
          kSiTet: "ui-1hc1fzr ui-1hw7zpd ui-iyypsa",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-g3p6pi ui-12w9bfk",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        viewport: {
          kVAEAm: "ui-ixxii4",
          kpwlN0: "ui-10a8y8t",
          kY2c9j: "ui-3vbryh",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kmVPX3: "ui-1n6jgo6",
          kXHlph: "ui-w2csxc",
          kORKVm: "ui-1odjw0f",
          $$css: !0
        },
        popup: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-1l2rt3b",
          ks0D6T: "ui-193iq5w",
          kskxy: "ui-mz0i5r",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMwMTN: "ui-1wd3ewq",
          kWkggS: "ui-f1vpex",
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-1y0btm7",
          kVAM5u: "ui-13747pv",
          kaIpWk: "ui-1pkpdue",
          kGVxlE: "ui-189dmb1",
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          k3XXqK: "ui-1t137rt",
          kSiTet: "ui-1hc1fzr ui-1hw7zpd ui-iyypsa",
          k3aq6I: "ui-3oybdh ui-1oigtas ui-1mpul5v",
          k3nNDw: "ui-1g0ag68",
          k1ekBW: "ui-6o7n8i",
          kIyJzY: "ui-g3p6pi ui-12w9bfk",
          kAMwcw: "ui-6ekqhr",
          kKVMdj: "ui-1a5igra ui-134gm4b",
          k44tkh: "ui-6pf86u ui-1u6grsq",
          $$css: !0
        },
        popupSm: {
          kzqmXN: "ui-1m258z3",
          $$css: !0
        },
        popupMd: {
          kzqmXN: "ui-1l2rt3b",
          $$css: !0
        },
        popupLg: {
          kzqmXN: "ui-ht4xr3",
          $$css: !0
        },
        popupXl: {
          kzqmXN: "ui-ewp6mh",
          $$css: !0
        },
        popupXxl: {
          kzqmXN: "ui-11i3ho8",
          $$css: !0
        }
      }, XEu = {
        sm: UUe.popupSm,
        md: UUe.popupMd,
        lg: UUe.popupLg,
        xl: UUe.popupXl,
        xxl: UUe.popupXxl
      }, w7s = jOv(null), ZEu = Object.assign(eFv, {
        Lead: k7s
      }), dkt = {
        Root: KOv,
        Trigger: YOv,
        Portal: XOv,
        Backdrop: ZOv,
        Viewport: QOv,
        Popup: JOv,
        Header: ZEu,
        HeaderLead: k7s,
        Content: tFv,
        Footer: nFv,
        Title: KEu,
        Description: YEu,
        Close: iFv,
        createHandle: WOv,
        Handle: S7s
      };
    }
  });
import * as C7s from "./react-runtime/react/esm-index-production.js";
import { jsx as sFv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var T7s,
  oFv = W({
    "FieldsetRoot.js"() {
      I(), qPs(), mp(), T7s = C7s.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            ...a
          } = t,
          [c, l] = C7s.useState(void 0),
          h = VPs(!0)?.disabled || o,
          g = pp("fieldset", t, {
            ref: n,
            state: {
              disabled: h
            },
            props: [{
              "aria-labelledby": c,
              disabled: h
            }, a]
          }),
          f = C7s.useMemo(() => ({
            legendId: c,
            setLegendId: l,
            disabled: h
          }), [c, l, h]);
        return sFv(jOi.Provider, {
          value: f,
          children: g
        });
      }), process.env.NODE_ENV !== "production" && (T7s.displayName = "FieldsetRoot");
    }
  });
import * as aFv from "./react-runtime/react/esm-index-production.js";
var E7s,
  cFv = W({
    "FieldsetLegend.js"() {
      I(), mp(), qPs(), Gyl(), E7s = aFv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = t,
          {
            disabled: c,
            setLegendId: l
          } = VPs(),
          u = Wyl(o, l);
        return pp("div", t, {
          state: {
            disabled: c
          },
          ref: n,
          props: [{
            id: u
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (E7s.displayName = "FieldsetLegend");
    }
  });
function lFv() {
  return I7s.sectionTitle;
}
function uFv() {
  return I7s.fieldLabel;
}
var I7s,
  QEu = W({
    "search-highlight.stylex.js"() {
      "use strict";

      I(), I7s = {
        sectionTitle: {
          kznITH: "ui-22etoq",
          kr3Jv7: "ui-10ueqvk",
          k3H9Oo: "ui-1o76240",
          kwvCeT: "ui-1v7ayvf",
          knthIx: "ui-r6uipq",
          kogDWg: "ui-1dmxcwy",
          kWJr0j: "ui-1jux5a1",
          k2nHy4: "ui-1ne2am5",
          kB5KxR: "ui-7dy7a6",
          $$css: !0
        },
        fieldLabel: {
          kznITH: "ui-22etoq",
          kr3Jv7: "ui-10ueqvk",
          k3H9Oo: "ui-1o76240",
          kwvCeT: "ui-1g7ydqe",
          knthIx: "ui-g0ea43",
          kogDWg: "ui-1mnqwsj",
          kWJr0j: "ui-y8zw93",
          k2nHy4: "ui-1ne2am5",
          kB5KxR: "ui-7dy7a6",
          $$css: !0
        }
      };
    }
  });
import { jsx as hkt, jsxs as eUi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as x7s } from "./react-runtime/react/esm-compiler-runtime-production.js";
function dFv(e) {
  const t = x7s(22);
  let n, i, r;
  t[0] !== e ? ({
    accessibleLabel: n,
    children: i,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  let s, o, a, c, l;
  if (t[4] !== r) {
    a = {
      className: "ui-78zum5 ui-dt5ytf ui-kh2ocl ui-c342km ui-ng3xce ui-dj266r ui-at24cr ui-1lziwak ui-14z9mp ui-exx8yu ui-18d9i69 ui-1c1uobl ui-yri2b ui-euugli"
    };
    let p;
    t[10] === Symbol.for("react.memo_cache_sentinel") ? (p = {
      className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1y332i5 ui-1y7amh ui-1jyxor1 ui-h9i6ac ui-6ikm8r ui-10wlt62 ui-zpqnlu ui-kyw5k8 ui-jlip5 ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3"
    }, t[10] = p) : p = t[10], o = p, s = T7s, c = r, l = ri("ui-field-group", a.className), t[4] = r, t[5] = s, t[6] = o, t[7] = a, t[8] = c, t[9] = l;
  } else s = t[5], o = t[6], a = t[7], c = t[8], l = t[9];
  let u;
  t[11] !== n || t[12] !== o.className || t[13] !== o.style ? (u = hkt(E7s, {
    className: o.className,
    style: o.style,
    children: n
  }), t[11] = n, t[12] = o.className, t[13] = o.style, t[14] = u) : u = t[14];
  let h;
  return t[15] !== s || t[16] !== i || t[17] !== a.style || t[18] !== c || t[19] !== l || t[20] !== u ? (h = eUi(s, {
    ...c,
    className: l,
    style: a.style,
    children: [i, u]
  }), t[15] = s, t[16] = i, t[17] = a.style, t[18] = c, t[19] = l, t[20] = u, t[21] = h) : h = t[21], h;
}
function hFv(e) {
  const t = x7s(40);
  let n, i, r, s, o, a, c, l, u, h, p, g;
  t[0] !== e ? ({
    label: s,
    labelAccessory: o,
    description: r,
    children: n,
    supplemental: u,
    align: h,
    layout: p,
    rootStyle: c,
    trailingStyle: g,
    className: i,
    searchAliases: l,
    ...a
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12]);
  const f = h === void 0 ? "center" : h,
    v = p === void 0 ? "responsive" : p;
  let b;
  if (t[13] !== f || t[14] !== n || t[15] !== i || t[16] !== r || t[17] !== s || t[18] !== o || t[19] !== v || t[20] !== a || t[21] !== c || t[22] !== l || t[23] !== u || t[24] !== g) {
    const y = Pn(NMn.base, f === "center" ? NMn.alignCenter : NMn.alignTop, v === "row" && NMn.row, R7s.inset, R7s.entryAfterPreview, c);
    let w;
    t[26] === Symbol.for("react.memo_cache_sentinel") ? (w = {
      0: {
        className: "ui-78zum5 ui-1cqoux5 ui-18i7x6g ui-sqxlxn ui-dt5ytf ui-5cdhqx ui-euugli ui-193iq5w ui-14atkfc ui-1ifrov1 ui-15934ca ui-b3r6kr"
      },
      1: {
        className: "ui-78zum5 ui-dt5ytf ui-5cdhqx ui-euugli ui-193iq5w ui-b3r6kr ui-1cqoux5 ui-apst4a ui-4pgi8l ui-14atkfc ui-zhp38u ui-16wfzk1"
      }
    }, t[26] = w) : w = t[26];
    const E = w[(v === "row") << 0],
      x = Pn(JEu.base, uFv()),
      A = {
        className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-11wthnw ui-1ja60sm ui-19aaqeu ui-1vvkbs ui-1mzt3pk"
      },
      M = Pn(A7s.base, v === "row" && A7s.row, g),
      D = {
        className: "ui-78zum5 ui-h8yej3 ui-1l7klhg ui-euugli"
      };
    let L;
    t[27] !== l ? (L = l?.join(`
`), t[27] = l, t[28] = L) : L = t[28];
    let O;
    t[29] === Symbol.for("react.memo_cache_sentinel") ? (O = hkt("span", {}), t[29] = O) : O = t[29];
    let F;
    t[30] !== s ? (F = hkt(v1e.Label, {
      nativeLabel: !1,
      render: O,
      children: s
    }), t[30] = s, t[31] = F) : F = t[31];
    let H;
    t[32] !== o || t[33] !== F ? (H = eUi("div", {
      className: ri("ui-field-group__entry-label", x.className),
      style: x.style,
      children: [F, o]
    }), t[32] = o, t[33] = F, t[34] = H) : H = t[34];
    const B = r != null && hkt(v1e.Description, {
      className: ri("ui-field-group__entry-description", A.className),
      style: A.style,
      children: r
    });
    let G;
    t[35] !== E.className || t[36] !== E.style || t[37] !== H || t[38] !== B ? (G = eUi("div", {
      className: E.className,
      style: E.style,
      children: [H, B]
    }), t[35] = E.className, t[36] = E.style, t[37] = H, t[38] = B, t[39] = G) : G = t[39], b = eUi(v1e.Root, {
      ...a,
      "data-align": f,
      "data-layout": v,
      "data-search-aliases": L,
      className: ri("ui-field-group__entry", y.className, i),
      style: y.style,
      children: [G, n != null && hkt("div", {
        className: ri("ui-field-group__entry-trailing", M.className),
        style: M.style,
        children: n
      }), u != null && hkt("div", {
        className: ri("ui-field-group__entry-supplemental", D.className),
        style: D.style,
        children: u
      })]
    }), t[13] = f, t[14] = n, t[15] = i, t[16] = r, t[17] = s, t[18] = o, t[19] = v, t[20] = a, t[21] = c, t[22] = l, t[23] = u, t[24] = g, t[25] = b;
  } else b = t[25];
  return b;
}
function pFv(e) {
  const t = x7s(8),
    {
      children: n,
      divider: i
    } = e,
    r = i === void 0 ? "inset" : i;
  let s, o;
  t[0] !== r ? (s = {
    0: {
      className: "ui-1n2onr6 ui-kh2ocl ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l"
    },
    2: {
      className: "ui-1n2onr6 ui-kh2ocl ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-fwd2i3 ui-mha93p ui-y80zi5 ui-rbyuox ui-1oo1iut"
    },
    1: {
      className: "ui-1n2onr6 ui-kh2ocl ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-9oxnq ui-14mlv9v"
    },
    3: {
      className: "ui-1n2onr6 ui-kh2ocl ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-fwd2i3 ui-mha93p ui-y80zi5 ui-rbyuox ui-1oo1iut ui-9oxnq ui-14mlv9v"
    }
  }[(r === "inset") << 1 | (r === "inset") << 0], o = ri("ui-field-group__preview", s.className), t[0] = r, t[1] = s, t[2] = o) : (s = t[1], o = t[2]);
  let a;
  return t[3] !== n || t[4] !== r || t[5] !== s.style || t[6] !== o ? (a = hkt("div", {
    className: o,
    "data-divider": r,
    style: s.style,
    children: n
  }), t[3] = n, t[4] = r, t[5] = s.style, t[6] = o, t[7] = a) : a = t[7], a;
}
var NMn,
  JEu,
  A7s,
  R7s,
  to,
  mFv = W({
    "Fieldset.js"() {
      "use strict";

      I(), Ac(), QEu(), Tf(), cxn(), oFv(), cFv(), NMn = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np ui-q9anqm ui-1a992vl",
          kwnvtZ: "ui-1a02dak",
          kOIVth: "ui-1qqbgdy ui-1c4yd7b ui-1b4wul2",
          kmVPX3: "ui-15wvsb0",
          kSGwAc: "ui-kh2ocl",
          $$css: !0
        },
        alignCenter: {
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        alignTop: {
          kGNEyG: "ui-1cy8zhl",
          $$css: !0
        },
        row: {
          kXwgrk: "ui-1q0g3np ui-izasmx ui-uva3ol",
          kOIVth: "ui-1qqbgdy ui-rwgm8p ui-74nuyq",
          $$css: !0
        }
      }, JEu = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kwnvtZ: "ui-1a02dak",
          kOIVth: "ui-11twubx",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          k63SB2: "ui-20ajya",
          kMwMTN: "ui-1wd3ewq",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        }
      }, A7s = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kXwgrk: "ui-1q0g3np",
          kjj79g: "ui-13a6bvl ui-1khlpw ui-nijaqt",
          kUk6DE: "ui-3psx0u ui-yo0tda ui-1x0gr53",
          kzqmXN: "ui-1ifrov1 ui-15934ca",
          ks0D6T: "ui-1s8ub08 ui-zhcxso ui-szer9x",
          kSGwAc: "ui-kh2ocl",
          kKzgqk: "ui-7x7zpb",
          $$css: !0
        },
        row: {
          kjj79g: "ui-13a6bvl ui-iehvah ui-1mc8uqw",
          kUk6DE: "ui-3psx0u ui-18i7x6g ui-sqxlxn",
          kzqmXN: "ui-14atkfc ui-zhp38u ui-16wfzk1",
          ks0D6T: "ui-1s8ub08 ui-13cilym ui-1cft9am",
          $$css: !0
        }
      }, R7s = {
        inset: {
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          k96MEf: "ui-1y3wzot",
          k75S9Q: "ui-fwd2i3",
          kLBHJ3: "ui-mha93p",
          kgzTxl: "ui-y80zi5",
          kLkRvE: "ui-rbyuox",
          k8OcCd: "ui-1oo1iut",
          $$css: !0
        },
        entryAfterPreview: {
          kxvNuh: "ui-wnzw61",
          kD6WQy: "ui-12l0p4g",
          $$css: !0
        }
      }, to = {
        Root: dFv,
        Entry: hFv,
        Preview: pFv
      };
    }
  }),
  eIu,
  gFv = W({
    "disable-browser-autofill-props.js"() {
      "use strict";

      I(), eIu = {
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "none",
        spellCheck: !1,
        "data-1p-ignore": !0,
        "data-lpignore": "true",
        "data-form-type": "other"
      };
    }
  });
import { jsx as tUi, jsxs as fFv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as M7s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as vFv } from "./react-runtime/react/esm-index-production.js";
function _Fv(e) {
  const t = e.target;
  return !(t instanceof Element && t.getAttribute("data-component") === "menu-backdrop");
}
function bFv(e) {
  const t = M7s(4),
    {
      point: n
    } = e,
    {
      refs: i
    } = t9i();
  let r, s;
  return t[0] !== n || t[1] !== i ? (r = () => {
    n !== null && i.setPositionReference(WCl(n));
  }, s = [n, i], t[0] = n, t[1] = i, t[2] = r, t[3] = s) : (r = t[2], s = t[3]), vFv(r, s), null;
}
function tIu(e) {
  const t = M7s(9),
    {
      children: n,
      closeOnSelect: i,
      onOpenChange: r,
      open: s,
      virtualFocus: o
    } = e,
    a = s !== null;
  let c;
  t[0] !== s ? (c = tUi(bFv, {
    point: s
  }), t[0] = s, t[1] = c) : c = t[1];
  let l;
  return t[2] !== n || t[3] !== i || t[4] !== r || t[5] !== a || t[6] !== c || t[7] !== o ? (l = fFv(egu, {
    closeOnSelect: i,
    enableClick: !1,
    focusItemOnOpen: !0,
    instantClose: !0,
    onOpenChange: r,
    open: a,
    returnFocusOnSelect: !1,
    shouldDismissOutsidePress: _Fv,
    strategy: "fixed",
    virtualFocus: o,
    children: [c, n]
  }), t[2] = n, t[3] = i, t[4] = r, t[5] = a, t[6] = c, t[7] = o, t[8] = l) : l = t[8], l;
}
function nIu(e) {
  const t = M7s(4);
  if (DDe() === null) {
    let r;
    return t[0] !== e ? (r = tUi(u1l, {
      children: tUi(tIu, {
        ...e
      })
    }), t[0] = e, t[1] = r) : r = t[1], r;
  }
  let i;
  return t[2] !== e ? (i = tUi(tIu, {
    ...e
  }), t[2] = e, t[3] = i) : i = t[3], i;
}
var yFv = W({
  "legacy-point-menu.js"() {
    "use strict";

    I(), G5(), sde(), bUe();
  }
});
import { jsx as OMn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as SFv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function kFv({
  variant: e
}) {
  return {
    root: [pkt.root, BZe.border, e === "glass" && pkt.glass],
    submenuLi: pkt.submenuLi,
    pan: pkt.pan,
    panInner: pkt.panInner,
    body: pkt.body
  };
}