var Bpi,
  MRh = L({
    "TooltipRoot.js"() {
      E(), t5e(), kE(), Kv(), Fpi(), WS(), RRh(), Xj(), Kb(), ZUt(), kT1(), xoe(), Bpi = p1n(function (e) {
        const {
            disabled: n = !1,
            defaultOpen: i = !1,
            open: r,
            disableHoverablePopup: s = !1,
            trackCursorAxis: o = "none",
            actionsRef: a,
            onOpenChange: l,
            onOpenChangeComplete: c,
            handle: u,
            triggerId: d,
            defaultTriggerId: h = null,
            children: p
          } = e,
          f = VNr((N, O) => new ARh({
            open: i,
            openProp: r,
            activeTriggerId: h,
            triggerIdProp: d
          }, N, O));
        f.useControlledProp("openProp", r), f.useControlledProp("triggerIdProp", d), f.useContextCallback("onOpenChange", l), f.useContextCallback("onOpenChangeComplete", c);
        const g = f.useState("open"),
          _ = !n && g,
          b = f.useState("activeTriggerId"),
          y = f.useState("mounted"),
          S = f.useState("payload");
        f.useSyncedValues({
          trackCursorAxis: o,
          disableHoverablePopup: s,
          disabled: n
        }), bhi(f, {
          closeOnActiveTriggerUnmount: !0
        });
        const {
            forceUnmount: k,
            transitionStatus: w
          } = yhi(_, f),
          T = f.useState("isInstantPhase"),
          I = f.useState("instantType"),
          A = f.useState("lastOpenChangeReason"),
          P = $da.useRef(null);
        Ru(() => {
          g && n && f.setOpen(!1, fp(Vaa));
        }, [g, n, f]), Ru(() => {
          w === "ending" && A === ZN || w !== "ending" && T ? (I !== "delay" && (P.current = I), f.set("instantType", "delay")) : P.current !== null && (f.set("instantType", P.current), P.current = null);
        }, [w, T, A, I, f]), Ru(() => {
          _ && b == null && f.set("payload", void 0);
        }, [f, b, _]), $da.useImperativeHandle(a, () => ({
          unmount: k,
          close: () => f.setOpen(!1, fp(Rit))
        }), [k, f]);
        const M = _ || y || !n && o !== "none";
        return pR1(IOr.Provider, {
          value: f,
          children: [u && PRh(vhi, {
            handle: u,
            store: f
          }), M && PRh(mR1, {
            store: f,
            disabled: n,
            trackCursorAxis: o
          }), typeof p == "function" ? p({
            payload: S
          }) : p]
        });
      }), process.env.NODE_ENV !== "production" && (Bpi.displayName = "TooltipRoot");
    }
  });
import * as DRh from "./react-runtime/react/esm-index-production.js";
function fR1() {
  return DRh.useContext(xOr);
}
var xOr,
  NRh = L({
    "TooltipProviderContext.js"() {
      E(), xOr = DRh.createContext(void 0), process.env.NODE_ENV !== "production" && (xOr.displayName = "TooltipProviderContext");
    }
  }),
  LRh,
  gR1 = L({
    "constants.js"() {
      E(), LRh = 600;
    }
  });
import * as Hda from "./react-runtime/react/esm-index-production.js";
function ORh(t) {
  if ("composedPath" in t) {
    const n = t.composedPath();
    for (let i = 0; i < n.length; i += 1) {
      const r = n[i];
      if (Vb(r)) return r;
    }
  }
  const e = t.target;
  return Vb(e) ? e : null;
}
function vR1(t) {
  let e = t;
  for (; e;) {
    const n = e.closest(`[${Wda}]`);
    if (n) return n;
    const i = e.getRootNode();
    e = "host" in i && Vb(i.host) ? i.host : null;
  }
  return null;
}
var Wda,
  AOr,
  FRh = L({
    "TooltipTrigger.js"() {
      E(), Mk(), tC(), t5e(), fB(), e5e(), Fpi(), OW(), Nm(), b2(), NRh(), Loe(), WS(), Ila(), bNr(), cwh(), gR1(), Ehi(), Xj(), nCh(), fM(), Rhi(), Dhi(), Cla(), Kb(), Wda = "data-base-ui-tooltip-trigger", AOr = Zdi(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            handle: o,
            payload: a,
            disabled: l,
            delay: c,
            closeOnClick: u = !0,
            closeDelay: d,
            id: h,
            ...p
          } = e,
          f = EOr(!0),
          _ = Thi(o) ?? f;
        if (!_) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Tooltip.Trigger> must be either used within a <Tooltip.Root> component or provided with a handle." : N1(82));
        const b = pR(h),
          y = _.useState("isTriggerActive", b),
          S = _.useState("isOpenedByTrigger", b),
          k = _.useState("floatingRootContext"),
          w = Hda.useRef(null),
          T = d ?? 0,
          {
            registerTrigger: I,
            isMountedByThisTrigger: A
          } = _hi(b, w, _, {
            payload: a,
            closeOnClick: u,
            closeDelay: T
          }),
          P = fR1(),
          {
            activeIdRef: M,
            delayRef: N,
            isInstantPhase: O,
            hasProvider: U
          } = uT1(k, {
            open: S
          }),
          j = Tla(k);
        _.useSyncedValue("isInstantPhase", O);
        const $ = _.useState("disabled"),
          H = l ?? $,
          W = j6(H),
          z = _.useState("trackCursorAxis"),
          K = _.useState("disableHoverablePopup"),
          G = Hda.useRef(!1),
          Y = $6(),
          Q = Hda.useRef(void 0);
        function X() {
          return U && M.current != null ? 0 : c ?? P ?? LRh;
        }
        function ee(de) {
          const ue = w.current;
          if (!ue || !de) return !1;
          const pe = vR1(de);
          return pe !== null && pe !== ue && lg(ue, pe);
        }
        function te(de) {
          const ue = ee(de);
          return G.current = ue, ue && (j.openChangeTimeout.clear(), j.restTimeout.clear(), j.restTimeoutPending = !1, Y.clear()), ue;
        }
        const ie = Ahi(k, {
            enabled: !H,
            mouseOnly: !0,
            move: !1,
            handleClose: !K && z !== "both" ? Mhi() : null,
            restMs: X,
            delay() {
              return d == null && U ? {
                close: GUt(N.current, "close")
              } : {
                close: T
              };
            },
            triggerElementRef: w,
            isActiveTrigger: y,
            isClosing: () => _.select("transitionStatus") === "ending",
            shouldOpen() {
              return !G.current;
            }
          }),
          re = wla(k, {
            enabled: !H
          }).reference,
          se = de => {
            const ue = G.current,
              pe = ORh(de),
              me = te(pe),
              fe = w.current,
              be = fe && pe && lg(fe, pe);
            if (me && _.select("open") && _.select("lastOpenChangeReason") === C4) {
              _.setOpen(!1, fp(C4, de));
              return;
            }
            if (ue && !me && be && !W.current && !_.select("open") && fe && HSt(Q.current)) {
              const ge = () => {
                  !G.current && !W.current && !_.select("open") && _.setOpen(!0, fp(C4, de, fe));
                },
                _e = X();
              _e === 0 ? (Y.clear(), ge()) : Y.start(_e, ge);
            }
          },
          oe = _.useState("triggerProps", A);
        return Dm("button", e, {
          state: {
            open: S
          },
          ref: [n, I, w],
          props: [ie, re, A || z !== "none" ? oe : void 0, {
            onMouseOver(de) {
              se(de.nativeEvent);
            },
            onFocus(de) {
              ee(ORh(de.nativeEvent)) && de.preventBaseUIHandler();
            },
            onMouseLeave() {
              G.current = !1, Y.clear(), Q.current = void 0;
            },
            onPointerEnter(de) {
              Q.current = de.pointerType;
            },
            onPointerDown(de) {
              Q.current = de.pointerType, _.set("closeOnClick", u), u && !_.select("open") && _.cancelPendingOpen(de.nativeEvent);
            },
            onClick(de) {
              u && !_.select("open") && _.cancelPendingOpen(de.nativeEvent);
            },
            id: b,
            [eNr]: H ? "" : void 0,
            [Wda]: H ? void 0 : ""
          }, p],
          stateAttributesMapping: c1n
        });
      }), process.env.NODE_ENV !== "production" && (AOr.displayName = "TooltipTrigger");
    }
  });
import * as BRh from "./react-runtime/react/esm-index-production.js";
function _R1() {
  const t = BRh.useContext(ROr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Tooltip.Portal> is missing." : N1(70));
  return t;
}
var ROr,
  URh = L({
    "TooltipPortalContext.js"() {
      E(), Mk(), ROr = BRh.createContext(void 0), process.env.NODE_ENV !== "production" && (ROr.displayName = "TooltipPortalContext");
    }
  });
import * as bR1 from "./react-runtime/react/esm-index-production.js";
import { jsx as jRh } from "./react-runtime/react/esm-jsx-runtime-production.js";
var POr,
  $Rh = L({
    "TooltipPortal.js"() {
      E(), Fpi(), URh(), sRh(), POr = bR1.forwardRef(function (e, n) {
        const {
          keepMounted: i = !1,
          ...r
        } = e;
        return EOr().useState("mounted") || i ? jRh(ROr.Provider, {
          value: i,
          children: jRh(pOr, {
            ref: n,
            ...r
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (POr.displayName = "TooltipPortal");
    }
  });
import * as HRh from "./react-runtime/react/esm-index-production.js";
function yR1() {
  const t = HRh.useContext(MOr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>." : N1(71));
  return t;
}
var MOr,
  WRh = L({
    "TooltipPositionerContext.js"() {
      E(), Mk(), MOr = HRh.createContext(void 0), process.env.NODE_ENV !== "production" && (MOr.displayName = "TooltipPositionerContext");
    }
  });
import * as GRh from "./react-runtime/react/esm-index-production.js";
import { jsx as SR1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var DOr,
  qRh = L({
    "TooltipPositioner.js"() {
      E(), Fpi(), WRh(), N1n(), URh(), l_e(), O1n(), DOr = GRh.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            anchor: s,
            positionMethod: o = "absolute",
            side: a = "top",
            align: l = "center",
            sideOffset: c = 0,
            alignOffset: u = 0,
            collisionBoundary: d = "clipping-ancestors",
            collisionPadding: h = 5,
            arrowPadding: p = 5,
            sticky: f = !1,
            disableAnchorTracking: g = !1,
            collisionAvoidance: _ = shi,
            style: b,
            ...y
          } = e,
          S = EOr(),
          k = _R1(),
          w = S.useState("open"),
          T = S.useState("mounted"),
          I = S.useState("trackCursorAxis"),
          A = S.useState("disableHoverablePopup"),
          P = S.useState("floatingRootContext"),
          M = S.useState("instantType"),
          N = S.useState("transitionStatus"),
          O = S.useState("adaptiveOrigin"),
          U = D1n({
            anchor: s,
            positionMethod: o,
            floatingRootContext: P,
            mounted: T,
            side: a,
            sideOffset: c,
            align: l,
            alignOffset: u,
            collisionBoundary: d,
            collisionPadding: h,
            sticky: f,
            arrowPadding: p,
            disableAnchorTracking: g,
            keepMounted: k,
            collisionAvoidance: _,
            adaptiveOrigin: O
          }),
          j = GRh.useMemo(() => ({
            open: w,
            side: U.side,
            align: U.align,
            anchorHidden: U.anchorHidden,
            instant: I !== "none" ? "tracking-cursor" : M
          }), [w, U.side, U.align, U.anchorHidden, I, M]),
          $ = L1n(e, j, {
            styles: U.positionerStyles,
            transitionStatus: N,
            props: y,
            refs: [n, S.useStateSetter("positionerElement")],
            hidden: !T,
            inert: !w || I === "both" || A
          });
        return SR1(MOr.Provider, {
          value: U,
          children: $
        });
      }), process.env.NODE_ENV !== "production" && (DOr.displayName = "TooltipPositioner");
    }
  });
import * as kR1 from "./react-runtime/react/esm-index-production.js";
var NOr,
  zRh = L({
    "TooltipPopup.js"() {
      E(), Fpi(), WRh(), OW(), FZ(), Nm(), rjt(), JNr(), Xj(), NOr = kR1.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = EOr(),
          {
            side: l,
            align: c
          } = yR1(),
          u = a.useState("open"),
          d = a.useState("instantType"),
          h = a.useState("transitionStatus"),
          p = a.useState("popupProps"),
          f = a.useState("floatingRootContext"),
          g = a.useState("disabled"),
          _ = a.useState("closeDelay");
        OZ({
          open: u,
          ref: a.context.popupRef,
          onComplete() {
            u && a.context.onOpenChangeComplete?.(!0);
          }
        }), ZNr(f, {
          enabled: !g,
          closeDelay: _
        });
        const b = a.useStateSetter("popupElement");
        return Dm("div", e, {
          state: {
            open: u,
            side: l,
            align: c,
            instant: d,
            transitionStatus: h
          },
          ref: [n, a.context.popupRef, b],
          props: [YSt, p, ijt(h), o],
          stateAttributesMapping: jUt
        });
      }), process.env.NODE_ENV !== "production" && (NOr.displayName = "TooltipPopup");
    }
  });
import * as wR1 from "./react-runtime/react/esm-index-production.js";
import { jsx as VRh } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Gda,
  CR1 = L({
    "TooltipProvider.js"() {
      E(), NRh(), nCh(), Gda = function (e) {
        const {
            delay: n,
            closeDelay: i,
            timeout: r = 400
          } = e,
          s = wR1.useMemo(() => ({
            open: n,
            close: i
          }), [n, i]);
        return VRh(xOr.Provider, {
          value: n,
          children: VRh(cT1, {
            delay: s,
            timeoutMs: r,
            children: e.children
          })
        });
      }, process.env.NODE_ENV !== "production" && (Gda.displayName = "TooltipProvider");
    }
  });
function KRh() {
  return new YRh();
}
var YRh,
  XRh = L({
    "TooltipHandle.js"() {
      E(), RRh(), GNr(), YRh = class extends phi {
        constructor() {
          super(hR1(), "Tooltip");
        }
        open(t) {
          this.openByTrigger(t);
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
import { jsx as QRh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as TR1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as ER1 } from "./react-runtime/react/esm-index-production.js";
function bne(t) {
  const e = TR1(10),
    {
      children: n,
      delay: i,
      timeoutMs: r
    } = t,
    s = i === void 0 ? ZRh : i,
    o = r === void 0 ? 200 : r;
  let a;
  e[0] !== s ? (a = typeof s == "number" ? {
    open: s,
    close: gWe
  } : s, e[0] = s, e[1] = a) : a = e[1];
  const l = a,
    c = l;
  let u;
  e[2] !== n || e[3] !== l.close || e[4] !== l.open || e[5] !== o ? (u = QRh(Gda, {
    closeDelay: l.close,
    delay: l.open,
    timeout: o,
    children: n
  }), e[2] = n, e[3] = l.close, e[4] = l.open, e[5] = o, e[6] = u) : u = e[6];
  let d;
  return e[7] !== c || e[8] !== u ? (d = QRh(LOr.Provider, {
    value: c,
    children: u
  }), e[7] = c, e[8] = u, e[9] = d) : d = e[9], d;
}
var ZRh,
  LOr,
  Cjt = L({
    "tooltip-delay-group.js"() {
      "use strict";

      E(), xhe(), CR1(), ZRh = {
        open: rpi,
        close: gWe
      }, LOr = ER1(null);
    }
  });
import { jsx as a5e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Tjt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as IR1, use as qda, useState as X1n, useRef as OOr, useLayoutEffect as JRh, cloneElement as xR1 } from "./react-runtime/react/esm-index-production.js";
import { flushSync as AR1 } from "./react-runtime/react-dom/esm-index-production.js";
function RR1() {
  return Vda += 1, `ui-tooltip-${Vda}`;
}
function FOr(t) {
  const e = qda(Kda);
  if (e === null) throw new Error(`${t} must be used within Tooltip.Root`);
  return e;
}
function PR1(t, e) {
  const n = Tjt(12);
  let i;
  n[0] !== t ? (i = () => t ? null : KRh(), n[0] = t, n[1] = i) : i = n[1];
  const [r] = X1n(i),
    [s, o] = X1n(!1);
  r !== null && e !== void 0 && !s && o(!0);
  const [a, l] = X1n(!1),
    c = OOr(!1),
    u = OOr(!1),
    d = OOr(null);
  let h;
  n[2] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    AR1(() => {
      o(!0);
    });
  }, n[2] = h) : h = n[2];
  const p = h;
  let f;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (f = w => {
    u.current || (d.current === null && !c.current && p(), u.current || (d.current = w));
  }, n[3] = f) : f = n[3];
  const g = f;
  let _;
  n[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => {
    c.current = !0, l(!0);
  }, n[4] = _) : _ = n[4];
  const b = _;
  let y, S;
  n[5] !== a ? (y = () => {
    if (!a) return;
    u.current = !0;
    const w = d.current;
    if (d.current = null, w?.target.matches(":focus")) {
      const T = new FocusEvent("focusin", {
        bubbles: !0,
        relatedTarget: w.relatedTarget
      });
      zda.set(T, w.trigger), w.target.dispatchEvent(T);
    }
  }, S = [a], n[5] = a, n[6] = y, n[7] = S) : (y = n[6], S = n[7]), JRh(y, S);
  let k;
  return n[8] !== r || n[9] !== a || n[10] !== s ? (k = r === null ? null : {
    handle: r,
    mountRoot: p,
    mountRootOnFocus: g,
    onRootCommit: b,
    rootCommitted: a,
    rootMounted: s
  }, n[8] = r, n[9] = a, n[10] = s, n[11] = k) : k = n[11], k;
}
function e2h(t) {
  const e = Tjt(28),
    {
      children: n,
      placement: i,
      offset: r,
      openDelay: s,
      closeDelay: o,
      disabled: a,
      defaultOpen: l,
      open: c,
      sameAxisOnly: u,
      onOpenChange: d,
      onOpenChangeComplete: h
    } = t,
    p = i === void 0 ? B1n : i,
    f = r === void 0 ? 8 : r,
    g = s === void 0 ? rpi : s,
    _ = o === void 0 ? gWe : o,
    b = a === void 0 ? !1 : a,
    y = u === void 0 ? !1 : u,
    S = qda(LOr),
    k = qda(V1n),
    w = b || k,
    T = S?.open ?? g,
    I = S?.close ?? _,
    [A] = X1n(c !== void 0 || l === !0),
    P = PR1(A, c),
    M = P !== null && !P.rootCommitted && c === !0 ? !1 : c,
    N = OOr(null);
  let O;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (O = {
    close: () => {
      N.current?.close();
    }
  }, e[0] = O) : O = e[0];
  const U = O,
    [j, $] = X1n(),
    [H] = X1n(RR1);
  let W;
  e[1] !== d ? (W = (X, ee) => {
    d?.(X, ee), ee.isCanceled || $(X ? ee.trigger?.id : void 0);
  }, e[1] = d, e[2] = W) : W = e[2];
  const z = W;
  let K;
  e[3] !== H || e[4] !== w || e[5] !== z || e[6] !== k || e[7] !== P || e[8] !== f || e[9] !== h || e[10] !== j || e[11] !== p || e[12] !== M || e[13] !== y || e[14] !== I || e[15] !== T ? (K = {
    actionsRef: N,
    descriptionId: H,
    disabled: w,
    instantDismiss: k,
    lazyRoot: P,
    offset: f,
    onOpenChange: z,
    onOpenChangeComplete: h,
    open: M,
    openTriggerId: j,
    placement: p,
    sameAxisOnly: y,
    scrollDismissHandle: U,
    triggerCloseDelay: I,
    triggerDelay: T
  }, e[3] = H, e[4] = w, e[5] = z, e[6] = k, e[7] = P, e[8] = f, e[9] = h, e[10] = j, e[11] = p, e[12] = M, e[13] = y, e[14] = I, e[15] = T, e[16] = K) : K = e[16];
  const G = K;
  let Y;
  e[17] !== n || e[18] !== l || e[19] !== w || e[20] !== z || e[21] !== P || e[22] !== h || e[23] !== c ? (Y = P === null ? a5e(Bpi, {
    actionsRef: N,
    defaultOpen: l,
    disabled: w,
    disableHoverablePopup: !0,
    onOpenChange: z,
    onOpenChangeComplete: h,
    open: c,
    children: n
  }) : n, e[17] = n, e[18] = l, e[19] = w, e[20] = z, e[21] = P, e[22] = h, e[23] = c, e[24] = Y) : Y = e[24];
  let Q;
  return e[25] !== G || e[26] !== Y ? (Q = a5e(Kda.Provider, {
    value: G,
    children: Y
  }), e[25] = G, e[26] = Y, e[27] = Q) : Q = e[27], Q;
}
function t2h(t) {
  const e = Tjt(28);
  let n, i, r, s, o;
  e[0] !== t ? ({
    children: n,
    ref: s,
    onFocus: i,
    onFocusCapture: r,
    ...o
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const {
      descriptionId: a,
      disabled: l,
      lazyRoot: c,
      triggerCloseDelay: u,
      triggerDelay: d
    } = FOr("Tooltip.Trigger"),
    h = c?.mountRoot,
    p = c?.mountRootOnFocus;
  let f;
  e[6] !== p || e[7] !== r ? (f = A => {
    if (p !== void 0) {
      const P = A.target.closest("[data-base-ui-tooltip-trigger]");
      !(P !== null && P !== A.currentTarget && A.currentTarget.contains(P)) && A.target.matches(":focus") && p({
        relatedTarget: A.relatedTarget,
        target: A.target,
        trigger: A.currentTarget
      });
    }
    r?.(A);
  }, e[6] = p, e[7] = r, e[8] = f) : f = e[8];
  const g = f;
  let _;
  e[9] !== i ? (_ = A => {
    const P = zda.get(A.nativeEvent);
    if (P === void 0) {
      i?.(A);
      return;
    }
    P === A.currentTarget && A.stopPropagation();
  }, e[9] = i, e[10] = _) : _ = e[10];
  const b = _,
    y = n.props.ref;
  let S;
  e[11] !== y || e[12] !== h || e[13] !== s ? (S = A => {
    if (A === null) return;
    const P = n2h(s, A),
      M = n2h(y, A);
    return h !== void 0 && A.addEventListener("mouseenter", h, {
      capture: !0,
      once: !0
    }), () => {
      h !== void 0 && A.removeEventListener("mouseenter", h, {
        capture: !0
      }), P(), M();
    };
  }, e[11] = y, e[12] = h, e[13] = s, e[14] = S) : S = e[14];
  const k = S,
    w = c?.handle;
  let T;
  e[15] !== n || e[16] !== a ? (T = (A, P) => {
    const M = zj(A, n.props);
    return M.ref = A.ref, P.open && (M["aria-describedby"] = [M["aria-describedby"], a].filter(Boolean).join(" ")), xR1(n, M);
  }, e[15] = n, e[16] = a, e[17] = T) : T = e[17];
  let I;
  return e[18] !== l || e[19] !== b || e[20] !== g || e[21] !== w || e[22] !== T || e[23] !== u || e[24] !== d || e[25] !== o || e[26] !== k ? (I = a5e(AOr, {
    ...o,
    closeDelay: u,
    delay: d,
    disabled: l,
    handle: w,
    onFocus: b,
    onFocusCapture: g,
    ref: k,
    render: T
  }), e[18] = l, e[19] = b, e[20] = g, e[21] = w, e[22] = T, e[23] = u, e[24] = d, e[25] = o, e[26] = k, e[27] = I) : I = e[27], I;
}
function n2h(t, e) {
  if (typeof t == "function") {
    const n = t(e);
    return typeof n == "function" ? n : () => t(null);
  }
  return t != null ? (t.current = e, () => {
    t.current = null;
  }) : () => {};
}
function i2h(t) {
  const e = Tjt(5),
    {
      lazyRoot: n
    } = FOr("Tooltip.Popup");
  if (n === null) {
    let r;
    return e[0] !== t ? (r = a5e(r2h, {
      ...t
    }), e[0] = t, e[1] = r) : r = e[1], r;
  }
  let i;
  return e[2] !== n || e[3] !== t ? (i = n.rootMounted ? a5e(MR1, {
    ...t,
    lazyRoot: n
  }) : null, e[2] = n, e[3] = t, e[4] = i) : i = e[4], i;
}
function MR1(t) {
  const e = Tjt(16);
  let n, i;
  e[0] !== t ? ({
    lazyRoot: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const {
      actionsRef: r,
      disabled: s,
      onOpenChange: o,
      onOpenChangeComplete: a,
      open: l
    } = FOr("Tooltip.Popup"),
    {
      handle: c,
      onRootCommit: u
    } = n;
  let d, h;
  e[3] !== u ? (d = () => {
    u();
  }, h = [u], e[3] = u, e[4] = d, e[5] = h) : (d = e[4], h = e[5]), JRh(d, h);
  let p;
  e[6] !== i ? (p = a5e(r2h, {
    ...i
  }), e[6] = i, e[7] = p) : p = e[7];
  let f;
  return e[8] !== r || e[9] !== s || e[10] !== c || e[11] !== o || e[12] !== a || e[13] !== l || e[14] !== p ? (f = a5e(Bpi, {
    actionsRef: r,
    disabled: s,
    disableHoverablePopup: !0,
    handle: c,
    onOpenChange: o,
    onOpenChangeComplete: a,
    open: l,
    children: p
  }), e[8] = r, e[9] = s, e[10] = c, e[11] = o, e[12] = a, e[13] = l, e[14] = p, e[15] = f) : f = e[15], f;
}
function r2h(t) {
  const e = Tjt(26),
    {
      content: n,
      anchor: i,
      ariaLabel: r,
      width: s,
      minWidth: o,
      maxWidth: a
    } = t,
    {
      descriptionId: l,
      instantDismiss: c,
      offset: u,
      openTriggerId: d,
      placement: h,
      sameAxisOnly: p,
      scrollDismissHandle: f
    } = FOr("Tooltip.Popup"),
    g = eL(),
    _ = Ida(f, d),
    {
      side: b,
      align: y,
      sideOffset: S,
      alignOffset: k,
      collisionAvoidance: w,
      positionMethod: T
    } = fWe(h, u, p);
  let I;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (I = Hit(Ica), e[0] = I) : I = e[0];
  const A = I;
  let P;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (P = yn(ujt, Xhi, xca, s2h.base, pWe), e[1] = P) : P = e[1];
  const M = P;
  if (c) return null;
  const N = g ?? void 0;
  let O;
  e[2] !== a || e[3] !== o || e[4] !== s ? (O = s === void 0 && o === void 0 && a === void 0 ? M.style : {
    ...M.style,
    width: s,
    minWidth: o,
    maxWidth: a
  }, e[2] = a, e[3] = o, e[4] = s, e[5] = O) : O = e[5];
  let U;
  e[6] !== n ? (U = typeof n == "function" ? n() : n, e[6] = n, e[7] = U) : U = e[7];
  let j;
  e[8] !== r || e[9] !== l || e[10] !== _ || e[11] !== O || e[12] !== U ? (j = a5e(NOr, {
    "aria-label": r,
    className: M.className,
    "data-component": "tooltip-popup",
    id: l,
    ref: _,
    role: "tooltip",
    style: O,
    children: U
  }), e[8] = r, e[9] = l, e[10] = _, e[11] = O, e[12] = U, e[13] = j) : j = e[13];
  let $;
  e[14] !== y || e[15] !== k || e[16] !== i || e[17] !== w || e[18] !== T || e[19] !== b || e[20] !== S || e[21] !== j ? ($ = a5e(DOr, {
    align: y,
    alignOffset: k,
    anchor: i,
    className: A.className,
    collisionAvoidance: w,
    collisionPadding: 8,
    positionMethod: T,
    side: b,
    sideOffset: S,
    style: A.style,
    children: j
  }), e[14] = y, e[15] = k, e[16] = i, e[17] = w, e[18] = T, e[19] = b, e[20] = S, e[21] = j, e[22] = $) : $ = e[22];
  let H;
  return e[23] !== N || e[24] !== $ ? (H = a5e(POr, {
    container: N,
    children: $
  }), e[23] = N, e[24] = $, e[25] = H) : H = e[25], H;
}
function DR1(t) {
  const e = Tjt(7),
    {
      children: n,
      anchor: i,
      "aria-label": r,
      width: s,
      minWidth: o,
      maxWidth: a
    } = t;
  let l;
  return e[0] !== i || e[1] !== r || e[2] !== n || e[3] !== a || e[4] !== o || e[5] !== s ? (l = a5e(i2h, {
    anchor: i,
    ariaLabel: r,
    content: n,
    maxWidth: a,
    minWidth: o,
    width: s
  }), e[0] = i, e[1] = r, e[2] = n, e[3] = a, e[4] = o, e[5] = s, e[6] = l) : l = e[6], l;
}
var s2h,
  zda,
  Vda,
  Kda,
  NR1 = L({
    "tooltip-compound.js"() {
      "use strict";

      E(), Za(), mWe(), d_e(), xhe(), xda(), Cjt(), ikt(), XRh(), MRh(), xoe(), FRh(), gB(), zRh(), qRh(), $Rh(), s2h = {
        base: {
          kfSwDN: "ui-87ps6o",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      }, zda = new WeakMap(), Vda = 0, Kda = IR1(null);
    }
  });
import { jsx as Upi, jsxs as LR1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as OR1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as FR1 } from "./react-runtime/react/esm-index-production.js";
function BR1(t, e) {
  return e === "default" ? SWe.base : [SWe.base, SWe.inline, HR1(t), WR1(e)];
}
function UR1() {
  return a2h.root;
}
function jR1() {
  return l2h.root;
}
function $R1({
  color: t,
  isText: e,
  size: n
}) {
  return [Q1n.base, t === "tertiary" ? Q1n.colorTertiary : null, GR1(n), e ? qR1(n) : null];
}
function HR1(t) {
  switch (t) {
    case "sm":
      return SWe.sizeSm;
    case "md":
      return SWe.sizeMd;
    case "lg":
      return SWe.sizeLg;
  }
}
function WR1(t) {
  switch (t) {
    case "secondary":
      return SWe.variantSecondary;
    case "tertiary":
      return SWe.variantTertiary;
    case "quaternary":
      return SWe.variantQuaternary;
  }
}
function GR1(t) {
  switch (t) {
    case "sm":
      return Q1n.sizeSm;
    case "md":
      return Q1n.sizeMd;
    case "lg":
      return Q1n.sizeLg;
  }
}
function qR1(t) {
  switch (t) {
    case "sm":
      return BOr.sizeSm;
    case "md":
      return BOr.sizeMd;
    case "lg":
      return BOr.sizeLg;
  }
}
function zR1(t) {
  return t !== "default";
}
function o2h(t) {
  return u2h.has(t);
}
function Yda(t) {
  if (/^esc(ape)?$/i.test(t)) return "Esc";
  if (/^windows$/i.test(t)) return "Win";
  const e = c2h[t.toLowerCase()];
  if (e !== void 0) return e;
  const n = Qda[t.toLowerCase()];
  return n !== void 0 ? n : t;
}
function VR1(t) {
  const e = [];
  let n = 0;
  for (; n < t.length;) {
    const r = t[n];
    if (!Xda.has(r)) break;
    e.push(r), n += 1;
  }
  const i = t.slice(n).trim();
  return i.length > 0 && e.push(i), e.length === 0 ? [Yda(t)] : e.map(Yda);
}
function KR1(t) {
  if (t.includes("+")) {
    const e = t.split("+").map(n => n.trim()).filter(n => n.length > 0);
    if (e.length > 0) return e.map(Yda);
  }
  return VR1(t);
}
function YR1(t) {
  return t.trim().split(/\s+/).map(n => n.trim()).filter(n => n.length > 0).map(KR1).filter(n => n.length > 0);
}
function XR1(t) {
  return t.length <= 1 ? t[0] ?? "" : t.slice(0, -1).every(o2h) ? t.join("") : t.join("+");
}
function QR1(t) {
  return t.map(XR1).join(" then ");
}
function ZR1(t) {
  const e = new Map(),
    n = [];
  let i;
  for (const r of t) {
    const s = r.join("-"),
      o = (e.get(s) ?? 0) + 1;
    e.set(s, o), i !== void 0 && (i.showThen = !0);
    const a = {
      chord: r,
      key: `${s}-${o}`,
      showThen: !1
    };
    n.push(a), i = a;
  }
  return n;
}
function yWe(t) {
  const e = OR1(28),
    {
      shortcut: n,
      size: i,
      variant: r,
      chipColor: s,
      className: o
    } = t,
    a = i === void 0 ? "md" : i,
    l = r === void 0 ? "default" : r,
    c = s === void 0 ? "secondary" : s;
  let u, d, h, p, f, g;
  if (e[0] !== c || e[1] !== o || e[2] !== n || e[3] !== a || e[4] !== l) {
    g = Symbol.for("react.early_return_sentinel");
    e: {
      const b = YR1(n);
      if (b.length === 0) {
        g = null;
        break e;
      }
      let y;
      e[11] !== o || e[12] !== a || e[13] !== l ? (y = yr({
        rootClass: "ui-kbd",
        stylexStyles: BR1(a, l),
        className: o
      }), e[11] = o, e[12] = a, e[13] = l, e[14] = y) : y = e[14];
      const S = y;
      if (zR1(l)) {
        g = Upi("span", {
          className: S.className,
          style: S.style,
          "data-size": a,
          "data-variant": l,
          children: QR1(b)
        });
        break e;
      }
      let k;
      e[15] === Symbol.for("react.memo_cache_sentinel") ? (k = yn(UR1()), e[15] = k) : k = e[15];
      const w = k;
      let T;
      e[16] === Symbol.for("react.memo_cache_sentinel") ? (T = yn(jR1()), e[16] = T) : T = e[16];
      const I = T,
        A = ZR1(b);
      u = S.className, d = S.style, h = a, p = l;
      let P;
      e[17] !== c || e[18] !== w || e[19] !== I || e[20] !== a ? (P = M => {
        const {
          chord: N,
          key: O,
          showThen: U
        } = M;
        return LR1(FR1, {
          children: [Upi("span", {
            className: w.className,
            style: w.style,
            children: N.map((j, $) => {
              const H = !o2h(j),
                W = yn($R1({
                  color: c,
                  isText: H,
                  size: a
                }));
              return Upi("span", {
                className: W.className,
                style: W.style,
                children: j
              }, `token-${O}-${N.slice(0, $).join("\0")}\0${j}`);
            })
          }), U && Upi("span", {
            className: I.className,
            style: I.style,
            children: "then"
          })]
        }, O);
      }, e[17] = c, e[18] = w, e[19] = I, e[20] = a, e[21] = P) : P = e[21], f = A.map(P);
    }
    e[0] = c, e[1] = o, e[2] = n, e[3] = a, e[4] = l, e[5] = u, e[6] = d, e[7] = h, e[8] = p, e[9] = f, e[10] = g;
  } else u = e[5], d = e[6], h = e[7], p = e[8], f = e[9], g = e[10];
  if (g !== Symbol.for("react.early_return_sentinel")) return g;
  let _;
  return e[22] !== u || e[23] !== d || e[24] !== h || e[25] !== p || e[26] !== f ? (_ = Upi("span", {
    className: u,
    style: d,
    "data-size": h,
    "data-variant": p,
    children: f
  }), e[22] = u, e[23] = d, e[24] = h, e[25] = p, e[26] = f, e[27] = _) : _ = e[27], _;
}