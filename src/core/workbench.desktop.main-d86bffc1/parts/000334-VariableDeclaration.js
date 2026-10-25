var QMi,
  zhf = W({
    "TooltipRoot.js"() {
      I(), P0e(), e0(), of(), J1n(), Zy(), fEl(), W5(), i_(), O_t(), Xaf(), Ase(), QMi = t4t(function (t) {
        const {
            disabled: n = !1,
            defaultOpen: i = !1,
            open: r,
            disableHoverablePopup: s = !1,
            trackCursorAxis: o = "none",
            actionsRef: a,
            onOpenChange: c,
            onOpenChangeComplete: l,
            handle: u,
            triggerId: h,
            defaultTriggerId: p = null,
            children: g
          } = t,
          f = hRi((H, B) => new gEl({
            open: i,
            openProp: r,
            activeTriggerId: p,
            triggerIdProp: h
          }, H, B));
        f.useControlledProp("openProp", r), f.useControlledProp("triggerIdProp", h), f.useContextCallback("onOpenChange", c), f.useContextCallback("onOpenChangeComplete", l);
        const v = f.useState("open"),
          b = !n && v,
          y = f.useState("activeTriggerId"),
          w = f.useState("mounted"),
          E = f.useState("payload");
        f.useSyncedValues({
          trackCursorAxis: o,
          disableHoverablePopup: s,
          disabled: n
        }), G0n(f, {
          closeOnActiveTriggerUnmount: !0
        });
        const {
            forceUnmount: x,
            transitionStatus: A
          } = j0n(b, f),
          M = f.useState("isInstantPhase"),
          D = f.useState("instantType"),
          L = f.useState("lastOpenChangeReason"),
          O = uCs.useRef(null);
        Bl(() => {
          v && n && f.setOpen(!1, ih(Nys));
        }, [v, n, f]), Bl(() => {
          A === "ending" && L === nL || A !== "ending" && M ? (D !== "delay" && (O.current = D), f.set("instantType", "delay")) : O.current !== null && (f.set("instantType", O.current), O.current = null);
        }, [A, M, L, D, f]), Bl(() => {
          b && y == null && f.set("payload", void 0);
        }, [f, y, b]), uCs.useImperativeHandle(a, () => ({
          unmount: x,
          close: () => f.setOpen(!1, ih(e4e))
        }), [x, f]);
        const F = b || w || !n && o !== "none";
        return Vhf(ZMi.Provider, {
          value: f,
          children: [u && vEl(H0n, {
            handle: u,
            store: f
          }), F && vEl(qhf, {
            store: f,
            disabled: n,
            trackCursorAxis: o
          }), typeof g == "function" ? g({
            payload: E
          }) : g]
        });
      }), process.env.NODE_ENV !== "production" && (QMi.displayName = "TooltipRoot");
    }
  });
import * as _El from "./react-runtime/react/esm-index-production.js";
function Khf() {
  return _El.useContext(JMi);
}
var JMi,
  bEl = W({
    "TooltipProviderContext.js"() {
      I(), JMi = _El.createContext(void 0), process.env.NODE_ENV !== "production" && (JMi.displayName = "TooltipProviderContext");
    }
  }),
  yEl,
  Yhf = W({
    "constants.js"() {
      I(), yEl = 600;
    }
  });
import * as dCs from "./react-runtime/react/esm-index-production.js";
function SEl(e) {
  if ("composedPath" in e) {
    const n = e.composedPath();
    for (let i = 0; i < n.length; i += 1) {
      const r = n[i];
      if (R_(r)) return r;
    }
  }
  const t = e.target;
  return R_(t) ? t : null;
}
function Xhf(e) {
  let t = e;
  for (; t;) {
    const n = t.closest(`[${hCs}]`);
    if (n) return n;
    const i = t.getRootNode();
    t = "host" in i && R_(i.host) ? i.host : null;
  }
  return null;
}
var hCs,
  pCs,
  Zhf = W({
    "TooltipTrigger.js"() {
      I(), Ey(), Uw(), P0e(), lF(), SDe(), J1n(), F6(), mp(), TR(), bEl(), eX(), Zy(), gSs(), NAi(), Cyl(), Yhf(), X0n(), W5(), gSl(), fN(), e1n(), i1n(), hSs(), i_(), hCs = "data-base-ui-tooltip-trigger", pCs = w0n(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            handle: o,
            payload: a,
            disabled: c,
            delay: l,
            closeOnClick: u = !0,
            closeDelay: h,
            id: p,
            ...g
          } = t,
          f = XMi(!0),
          b = Y0n(o) ?? f;
        if (!b) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Tooltip.Trigger> must be either used within a <Tooltip.Root> component or provided with a handle." : G_(82));
        const y = CR(p),
          w = b.useState("isTriggerActive", y),
          E = b.useState("isOpenedByTrigger", y),
          x = b.useState("floatingRootContext"),
          A = dCs.useRef(null),
          M = h ?? 0,
          {
            registerTrigger: D,
            isMountedByThisTrigger: L
          } = W0n(y, A, b, {
            payload: a,
            closeOnClick: u,
            closeDelay: M
          }),
          O = Khf(),
          {
            activeIdRef: F,
            delayRef: H,
            isInstantPhase: B,
            hasProvider: G
          } = Baf(x, {
            open: E
          }),
          j = pSs(x);
        b.useSyncedValue("isInstantPhase", B);
        const q = b.useState("disabled"),
          z = c ?? q,
          Y = vN(z),
          Z = b.useState("trackCursorAxis"),
          X = b.useState("disableHoverablePopup"),
          K = dCs.useRef(!1),
          Q = tL(),
          te = dCs.useRef(void 0);
        function ee() {
          return G && F.current != null ? 0 : l ?? O ?? yEl;
        }
        function ne(Ce) {
          const ye = A.current;
          if (!ye || !Ce) return !1;
          const ke = Xhf(Ce);
          return ke !== null && ke !== ye && Gm(ye, ke);
        }
        function oe(Ce) {
          const ye = ne(Ce);
          return K.current = ye, ye && (j.openChangeTimeout.clear(), j.restTimeout.clear(), j.restTimeoutPending = !1, Q.clear()), ye;
        }
        const ce = J0n(x, {
            enabled: !z,
            mouseOnly: !0,
            move: !1,
            handleClose: !X && Z !== "both" ? n1n() : null,
            restMs: ee,
            delay() {
              return h == null && G ? {
                close: I_t(H.current, "close")
              } : {
                close: M
              };
            },
            triggerElementRef: A,
            isActiveTrigger: w,
            isClosing: () => b.select("transitionStatus") === "ending",
            shouldOpen() {
              return !K.current;
            }
          }),
          le = dSs(x, {
            enabled: !z
          }).reference,
          ue = Ce => {
            const ye = K.current,
              ke = SEl(Ce),
              Re = oe(ke),
              Ne = A.current,
              Ke = Ne && ke && Gm(Ne, ke);
            if (Re && b.select("open") && b.select("lastOpenChangeReason") === w2) {
              b.setOpen(!1, ih(w2, Ce));
              return;
            }
            if (ye && !Re && Ke && !Y.current && !b.select("open") && Ne && CZe(te.current)) {
              const qe = () => {
                  !K.current && !Y.current && !b.select("open") && b.setOpen(!0, ih(w2, Ce, Ne));
                },
                je = ee();
              je === 0 ? (Q.clear(), qe()) : Q.start(je, qe);
            }
          },
          de = b.useState("triggerProps", L);
        return pp("button", t, {
          state: {
            open: E
          },
          ref: [n, D, A],
          props: [ce, le, L || Z !== "none" ? de : void 0, {
            onMouseOver(Ce) {
              ue(Ce.nativeEvent);
            },
            onFocus(Ce) {
              ne(SEl(Ce.nativeEvent)) && Ce.preventBaseUIHandler();
            },
            onMouseLeave() {
              K.current = !1, Q.clear(), te.current = void 0;
            },
            onPointerEnter(Ce) {
              te.current = Ce.pointerType;
            },
            onPointerDown(Ce) {
              te.current = Ce.pointerType, b.set("closeOnClick", u), u && !b.select("open") && b.cancelPendingOpen(Ce.nativeEvent);
            },
            onClick(Ce) {
              u && !b.select("open") && b.cancelPendingOpen(Ce.nativeEvent);
            },
            id: y,
            [fAi]: z ? "" : void 0,
            [hCs]: z ? void 0 : ""
          }, g],
          stateAttributesMapping: Z6t
        });
      }), process.env.NODE_ENV !== "production" && (pCs.displayName = "TooltipTrigger");
    }
  });
import * as kEl from "./react-runtime/react/esm-index-production.js";
function Qhf() {
  const e = kEl.useContext(eDi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Tooltip.Portal> is missing." : G_(70));
  return e;
}
var eDi,
  wEl = W({
    "TooltipPortalContext.js"() {
      I(), Ey(), eDi = kEl.createContext(void 0), process.env.NODE_ENV !== "production" && (eDi.displayName = "TooltipPortalContext");
    }
  });
import * as Jhf from "./react-runtime/react/esm-index-production.js";
import { jsx as CEl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var mCs,
  epf = W({
    "TooltipPortal.js"() {
      I(), J1n(), wEl(), $Tl(), mCs = Jhf.forwardRef(function (t, n) {
        const {
          keepMounted: i = !1,
          ...r
        } = t;
        return XMi().useState("mounted") || i ? CEl(eDi.Provider, {
          value: i,
          children: CEl(UMi, {
            ref: n,
            ...r
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (mCs.displayName = "TooltipPortal");
    }
  });
import * as TEl from "./react-runtime/react/esm-index-production.js";
function tpf() {
  const e = TEl.useContext(tDi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: TooltipPositionerContext is missing. TooltipPositioner parts must be placed within <Tooltip.Positioner>." : G_(71));
  return e;
}
var tDi,
  EEl = W({
    "TooltipPositionerContext.js"() {
      I(), Ey(), tDi = TEl.createContext(void 0), process.env.NODE_ENV !== "production" && (tDi.displayName = "TooltipPositionerContext");
    }
  });
import * as IEl from "./react-runtime/react/esm-index-production.js";
import { jsx as npf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var gCs,
  ipf = W({
    "TooltipPositioner.js"() {
      I(), J1n(), EEl(), S4t(), wEl(), Lse(), w4t(), gCs = IEl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            anchor: s,
            positionMethod: o = "absolute",
            side: a = "top",
            align: c = "center",
            sideOffset: l = 0,
            alignOffset: u = 0,
            collisionBoundary: h = "clipping-ancestors",
            collisionPadding: p = 5,
            arrowPadding: g = 5,
            sticky: f = !1,
            disableAnchorTracking: v = !1,
            collisionAvoidance: b = R0n,
            style: y,
            ...w
          } = t,
          E = XMi(),
          x = Qhf(),
          A = E.useState("open"),
          M = E.useState("mounted"),
          D = E.useState("trackCursorAxis"),
          L = E.useState("disableHoverablePopup"),
          O = E.useState("floatingRootContext"),
          F = E.useState("instantType"),
          H = E.useState("transitionStatus"),
          B = E.useState("adaptiveOrigin"),
          G = y4t({
            anchor: s,
            positionMethod: o,
            floatingRootContext: O,
            mounted: M,
            side: a,
            sideOffset: l,
            align: c,
            alignOffset: u,
            collisionBoundary: h,
            collisionPadding: p,
            sticky: f,
            arrowPadding: g,
            disableAnchorTracking: v,
            keepMounted: x,
            collisionAvoidance: b,
            adaptiveOrigin: B
          }),
          j = IEl.useMemo(() => ({
            open: A,
            side: G.side,
            align: G.align,
            anchorHidden: G.anchorHidden,
            instant: D !== "none" ? "tracking-cursor" : F
          }), [A, G.side, G.align, G.anchorHidden, D, F]),
          q = k4t(t, j, {
            styles: G.positionerStyles,
            transitionStatus: H,
            props: w,
            refs: [n, E.useStateSetter("positionerElement")],
            hidden: !M,
            inert: !A || D === "both" || L
          });
        return npf(tDi.Provider, {
          value: G,
          children: q
        });
      }), process.env.NODE_ENV !== "production" && (gCs.displayName = "TooltipPositioner");
    }
  });
import * as rpf from "./react-runtime/react/esm-index-production.js";
var fCs,
  spf = W({
    "TooltipPopup.js"() {
      I(), J1n(), EEl(), F6(), pG(), mp(), G_t(), _Ri(), W5(), fCs = rpf.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          a = XMi(),
          {
            side: c,
            align: l
          } = tpf(),
          u = a.useState("open"),
          h = a.useState("instantType"),
          p = a.useState("transitionStatus"),
          g = a.useState("popupProps"),
          f = a.useState("floatingRootContext"),
          v = a.useState("disabled"),
          b = a.useState("closeDelay");
        hG({
          open: u,
          ref: a.context.popupRef,
          onComplete() {
            u && a.context.onOpenChangeComplete?.(!0);
          }
        }), vRi(f, {
          enabled: !v,
          closeDelay: b
        });
        const y = a.useStateSetter("popupElement");
        return pp("div", t, {
          state: {
            open: u,
            side: c,
            align: l,
            instant: h,
            transitionStatus: p
          },
          ref: [n, a.context.popupRef, y],
          props: [DZe, g, W_t(p), o],
          stateAttributesMapping: w_t
        });
      }), process.env.NODE_ENV !== "production" && (fCs.displayName = "TooltipPopup");
    }
  });
import * as opf from "./react-runtime/react/esm-index-production.js";
import { jsx as xEl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var vCs,
  apf = W({
    "TooltipProvider.js"() {
      I(), bEl(), gSl(), vCs = function (t) {
        const {
            delay: n,
            closeDelay: i,
            timeout: r = 400
          } = t,
          s = opf.useMemo(() => ({
            open: n,
            close: i
          }), [n, i]);
        return xEl(JMi.Provider, {
          value: n,
          children: xEl(Faf, {
            delay: s,
            timeoutMs: r,
            children: t.children
          })
        });
      }, process.env.NODE_ENV !== "production" && (vCs.displayName = "TooltipProvider");
    }
  });
function cpf() {
  return new AEl();
}
var AEl,
  lpf = W({
    "TooltipHandle.js"() {
      I(), fEl(), lRi(), AEl = class extends F0n {
        constructor() {
          super(jhf(), "Tooltip");
        }
        open(e) {
          this.openByTrigger(e);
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
import { jsx as REl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as upf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as dpf } from "./react-runtime/react/esm-index-production.js";
function N4t(e) {
  const t = upf(10),
    {
      children: n,
      delay: i,
      timeoutMs: r
    } = e,
    s = i === void 0 ? MEl : i,
    o = r === void 0 ? 200 : r;
  let a;
  t[0] !== s ? (a = typeof s == "number" ? {
    open: s,
    close: $Ze
  } : s, t[0] = s, t[1] = a) : a = t[1];
  const c = a,
    l = c;
  let u;
  t[2] !== n || t[3] !== c.close || t[4] !== c.open || t[5] !== o ? (u = REl(vCs, {
    closeDelay: c.close,
    delay: c.open,
    timeout: o,
    children: n
  }), t[2] = n, t[3] = c.close, t[4] = c.open, t[5] = o, t[6] = u) : u = t[6];
  let h;
  return t[7] !== l || t[8] !== u ? (h = REl(_Cs.Provider, {
    value: l,
    children: u
  }), t[7] = l, t[8] = u, t[9] = h) : h = t[9], h;
}
var MEl,
  _Cs,
  O4t = W({
    "tooltip-delay-group.js"() {
      "use strict";

      I(), sde(), apf(), MEl = {
        open: Aks,
        close: $Ze
      }, _Cs = dpf(null);
    }
  });
import { jsx as $0e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cbt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as hpf, use as bCs, useState as F4t, useRef as nDi, useLayoutEffect as DEl, cloneElement as ppf } from "./react-runtime/react/esm-index-production.js";
import { flushSync as mpf } from "./react-runtime/react-dom/esm-index-production.js";
function gpf() {
  return SCs += 1, `ui-tooltip-${SCs}`;
}
function iDi(e) {
  const t = bCs(kCs);
  if (t === null) throw new Error(`${e} must be used within Tooltip.Root`);
  return t;
}
function fpf(e, t) {
  const n = cbt(12);
  let i;
  n[0] !== e ? (i = () => e ? null : cpf(), n[0] = e, n[1] = i) : i = n[1];
  const [r] = F4t(i),
    [s, o] = F4t(!1);
  r !== null && t !== void 0 && !s && o(!0);
  const [a, c] = F4t(!1),
    l = nDi(!1),
    u = nDi(!1),
    h = nDi(null);
  let p;
  n[2] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
    mpf(() => {
      o(!0);
    });
  }, n[2] = p) : p = n[2];
  const g = p;
  let f;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (f = A => {
    u.current || (h.current === null && !l.current && g(), u.current || (h.current = A));
  }, n[3] = f) : f = n[3];
  const v = f;
  let b;
  n[4] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    l.current = !0, c(!0);
  }, n[4] = b) : b = n[4];
  const y = b;
  let w, E;
  n[5] !== a ? (w = () => {
    if (!a) return;
    u.current = !0;
    const A = h.current;
    if (h.current = null, A?.target.matches(":focus")) {
      const M = new FocusEvent("focusin", {
        bubbles: !0,
        relatedTarget: A.relatedTarget
      });
      yCs.set(M, A.trigger), A.target.dispatchEvent(M);
    }
  }, E = [a], n[5] = a, n[6] = w, n[7] = E) : (w = n[6], E = n[7]), DEl(w, E);
  let x;
  return n[8] !== r || n[9] !== a || n[10] !== s ? (x = r === null ? null : {
    handle: r,
    mountRoot: g,
    mountRootOnFocus: v,
    onRootCommit: y,
    rootCommitted: a,
    rootMounted: s
  }, n[8] = r, n[9] = a, n[10] = s, n[11] = x) : x = n[11], x;
}
function PEl(e) {
  const t = cbt(28),
    {
      children: n,
      placement: i,
      offset: r,
      openDelay: s,
      closeDelay: o,
      disabled: a,
      defaultOpen: c,
      open: l,
      sameAxisOnly: u,
      onOpenChange: h,
      onOpenChangeComplete: p
    } = e,
    g = i === void 0 ? k1n : i,
    f = r === void 0 ? 8 : r,
    v = s === void 0 ? Aks : s,
    b = o === void 0 ? $Ze : o,
    y = a === void 0 ? !1 : a,
    w = u === void 0 ? !1 : u,
    E = bCs(_Cs),
    x = bCs(Z1n),
    A = y || x,
    M = E?.open ?? v,
    D = E?.close ?? b,
    [L] = F4t(l !== void 0 || c === !0),
    O = fpf(L, l),
    F = O !== null && !O.rootCommitted && l === !0 ? !1 : l,
    H = nDi(null);
  let B;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (B = {
    close: () => {
      H.current?.close();
    }
  }, t[0] = B) : B = t[0];
  const G = B,
    [j, q] = F4t(),
    [z] = F4t(gpf);
  let Y;
  t[1] !== h ? (Y = (ee, ne) => {
    h?.(ee, ne), ne.isCanceled || q(ee ? ne.trigger?.id : void 0);
  }, t[1] = h, t[2] = Y) : Y = t[2];
  const Z = Y;
  let X;
  t[3] !== z || t[4] !== A || t[5] !== Z || t[6] !== x || t[7] !== O || t[8] !== f || t[9] !== p || t[10] !== j || t[11] !== g || t[12] !== F || t[13] !== w || t[14] !== D || t[15] !== M ? (X = {
    actionsRef: H,
    descriptionId: z,
    disabled: A,
    instantDismiss: x,
    lazyRoot: O,
    offset: f,
    onOpenChange: Z,
    onOpenChangeComplete: p,
    open: F,
    openTriggerId: j,
    placement: g,
    sameAxisOnly: w,
    scrollDismissHandle: G,
    triggerCloseDelay: D,
    triggerDelay: M
  }, t[3] = z, t[4] = A, t[5] = Z, t[6] = x, t[7] = O, t[8] = f, t[9] = p, t[10] = j, t[11] = g, t[12] = F, t[13] = w, t[14] = D, t[15] = M, t[16] = X) : X = t[16];
  const K = X;
  let Q;
  t[17] !== n || t[18] !== c || t[19] !== A || t[20] !== Z || t[21] !== O || t[22] !== p || t[23] !== l ? (Q = O === null ? $0e(QMi, {
    actionsRef: H,
    defaultOpen: c,
    disabled: A,
    disableHoverablePopup: !0,
    onOpenChange: Z,
    onOpenChangeComplete: p,
    open: l,
    children: n
  }) : n, t[17] = n, t[18] = c, t[19] = A, t[20] = Z, t[21] = O, t[22] = p, t[23] = l, t[24] = Q) : Q = t[24];
  let te;
  return t[25] !== K || t[26] !== Q ? (te = $0e(kCs.Provider, {
    value: K,
    children: Q
  }), t[25] = K, t[26] = Q, t[27] = te) : te = t[27], te;
}
function LEl(e) {
  const t = cbt(28);
  let n, i, r, s, o;
  t[0] !== e ? ({
    children: n,
    ref: s,
    onFocus: i,
    onFocusCapture: r,
    ...o
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const {
      descriptionId: a,
      disabled: c,
      lazyRoot: l,
      triggerCloseDelay: u,
      triggerDelay: h
    } = iDi("Tooltip.Trigger"),
    p = l?.mountRoot,
    g = l?.mountRootOnFocus;
  let f;
  t[6] !== g || t[7] !== r ? (f = L => {
    if (g !== void 0) {
      const O = L.target.closest("[data-base-ui-tooltip-trigger]");
      !(O !== null && O !== L.currentTarget && L.currentTarget.contains(O)) && L.target.matches(":focus") && g({
        relatedTarget: L.relatedTarget,
        target: L.target,
        trigger: L.currentTarget
      });
    }
    r?.(L);
  }, t[6] = g, t[7] = r, t[8] = f) : f = t[8];
  const v = f;
  let b;
  t[9] !== i ? (b = L => {
    const O = yCs.get(L.nativeEvent);
    if (O === void 0) {
      i?.(L);
      return;
    }
    O === L.currentTarget && L.stopPropagation();
  }, t[9] = i, t[10] = b) : b = t[10];
  const y = b,
    w = n.props.ref;
  let E;
  t[11] !== w || t[12] !== p || t[13] !== s ? (E = L => {
    if (L === null) return;
    const O = NEl(s, L),
      F = NEl(w, L);
    return p !== void 0 && L.addEventListener("mouseenter", p, {
      capture: !0,
      once: !0
    }), () => {
      p !== void 0 && L.removeEventListener("mouseenter", p, {
        capture: !0
      }), O(), F();
    };
  }, t[11] = w, t[12] = p, t[13] = s, t[14] = E) : E = t[14];
  const x = E,
    A = l?.handle;
  let M;
  t[15] !== n || t[16] !== a ? (M = (L, O) => {
    const F = QU(L, n.props);
    return F.ref = L.ref, O.open && (F["aria-describedby"] = [F["aria-describedby"], a].filter(Boolean).join(" ")), ppf(n, F);
  }, t[15] = n, t[16] = a, t[17] = M) : M = t[17];
  let D;
  return t[18] !== c || t[19] !== y || t[20] !== v || t[21] !== A || t[22] !== M || t[23] !== u || t[24] !== h || t[25] !== o || t[26] !== x ? (D = $0e(pCs, {
    ...o,
    closeDelay: u,
    delay: h,
    disabled: c,
    handle: A,
    onFocus: y,
    onFocusCapture: v,
    ref: x,
    render: M
  }), t[18] = c, t[19] = y, t[20] = v, t[21] = A, t[22] = M, t[23] = u, t[24] = h, t[25] = o, t[26] = x, t[27] = D) : D = t[27], D;
}
function NEl(e, t) {
  if (typeof e == "function") {
    const n = e(t);
    return typeof n == "function" ? n : () => e(null);
  }
  return e != null ? (e.current = t, () => {
    e.current = null;
  }) : () => {};
}
function OEl(e) {
  const t = cbt(5),
    {
      lazyRoot: n
    } = iDi("Tooltip.Popup");
  if (n === null) {
    let r;
    return t[0] !== e ? (r = $0e(FEl, {
      ...e
    }), t[0] = e, t[1] = r) : r = t[1], r;
  }
  let i;
  return t[2] !== n || t[3] !== e ? (i = n.rootMounted ? $0e(vpf, {
    ...e,
    lazyRoot: n
  }) : null, t[2] = n, t[3] = e, t[4] = i) : i = t[4], i;
}
function vpf(e) {
  const t = cbt(16);
  let n, i;
  t[0] !== e ? ({
    lazyRoot: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const {
      actionsRef: r,
      disabled: s,
      onOpenChange: o,
      onOpenChangeComplete: a,
      open: c
    } = iDi("Tooltip.Popup"),
    {
      handle: l,
      onRootCommit: u
    } = n;
  let h, p;
  t[3] !== u ? (h = () => {
    u();
  }, p = [u], t[3] = u, t[4] = h, t[5] = p) : (h = t[4], p = t[5]), DEl(h, p);
  let g;
  t[6] !== i ? (g = $0e(FEl, {
    ...i
  }), t[6] = i, t[7] = g) : g = t[7];
  let f;
  return t[8] !== r || t[9] !== s || t[10] !== l || t[11] !== o || t[12] !== a || t[13] !== c || t[14] !== g ? (f = $0e(QMi, {
    actionsRef: r,
    disabled: s,
    disableHoverablePopup: !0,
    handle: l,
    onOpenChange: o,
    onOpenChangeComplete: a,
    open: c,
    children: g
  }), t[8] = r, t[9] = s, t[10] = l, t[11] = o, t[12] = a, t[13] = c, t[14] = g, t[15] = f) : f = t[15], f;
}
function FEl(e) {
  const t = cbt(26),
    {
      content: n,
      anchor: i,
      ariaLabel: r,
      width: s,
      minWidth: o,
      maxWidth: a
    } = e,
    {
      descriptionId: c,
      instantDismiss: l,
      offset: u,
      openTriggerId: h,
      placement: p,
      sameAxisOnly: g,
      scrollDismissHandle: f
    } = iDi("Tooltip.Popup"),
    v = U6(),
    b = ZTl(f, h),
    {
      side: y,
      align: w,
      sideOffset: E,
      alignOffset: x,
      collisionAvoidance: A,
      positionMethod: M
    } = UZe(p, u, g);
  let D;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (D = K_t(lCl), t[0] = D) : D = t[0];
  const L = D;
  let O;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (O = Pn(T4t, ZRi, dCl, BEl.base, OZe), t[1] = O) : O = t[1];
  const F = O;
  if (l) return null;
  const H = v ?? void 0;
  let B;
  t[2] !== a || t[3] !== o || t[4] !== s ? (B = s === void 0 && o === void 0 && a === void 0 ? F.style : {
    ...F.style,
    width: s,
    minWidth: o,
    maxWidth: a
  }, t[2] = a, t[3] = o, t[4] = s, t[5] = B) : B = t[5];
  let G;
  t[6] !== n ? (G = typeof n == "function" ? n() : n, t[6] = n, t[7] = G) : G = t[7];
  let j;
  t[8] !== r || t[9] !== c || t[10] !== b || t[11] !== B || t[12] !== G ? (j = $0e(fCs, {
    "aria-label": r,
    className: F.className,
    "data-component": "tooltip-popup",
    id: c,
    ref: b,
    role: "tooltip",
    style: B,
    children: G
  }), t[8] = r, t[9] = c, t[10] = b, t[11] = B, t[12] = G, t[13] = j) : j = t[13];
  let q;
  t[14] !== w || t[15] !== x || t[16] !== i || t[17] !== A || t[18] !== M || t[19] !== y || t[20] !== E || t[21] !== j ? (q = $0e(gCs, {
    align: w,
    alignOffset: x,
    anchor: i,
    className: L.className,
    collisionAvoidance: A,
    collisionPadding: 8,
    positionMethod: M,
    side: y,
    sideOffset: E,
    style: L.style,
    children: j
  }), t[14] = w, t[15] = x, t[16] = i, t[17] = A, t[18] = M, t[19] = y, t[20] = E, t[21] = j, t[22] = q) : q = t[22];
  let z;
  return t[23] !== H || t[24] !== q ? (z = $0e(mCs, {
    container: H,
    children: q
  }), t[23] = H, t[24] = q, t[25] = z) : z = t[25], z;
}
function _pf(e) {
  const t = cbt(7),
    {
      children: n,
      anchor: i,
      "aria-label": r,
      width: s,
      minWidth: o,
      maxWidth: a
    } = e;
  let c;
  return t[0] !== i || t[1] !== r || t[2] !== n || t[3] !== a || t[4] !== o || t[5] !== s ? (c = $0e(OEl, {
    anchor: i,
    ariaLabel: r,
    content: n,
    maxWidth: a,
    minWidth: o,
    width: s
  }), t[0] = i, t[1] = r, t[2] = n, t[3] = a, t[4] = o, t[5] = s, t[6] = c) : c = t[6], c;
}
var BEl,
  yCs,
  SCs,
  kCs,
  bpf = W({
    "tooltip-compound.js"() {
      "use strict";

      I(), Ac(), FZe(), h_e(), sde(), QTl(), O4t(), obt(), lpf(), zhf(), Ase(), Zhf(), $6(), spf(), ipf(), epf(), BEl = {
        base: {
          kfSwDN: "ui-87ps6o",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      }, yCs = new WeakMap(), SCs = 0, kCs = hpf(null);
    }
  });
import { jsx as eTn, jsxs as ypf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Spf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as kpf } from "./react-runtime/react/esm-index-production.js";
function wpf(e, t) {
  return t === "default" ? LDe.base : [LDe.base, LDe.inline, Ipf(e), xpf(t)];
}
function Cpf() {
  return $El.root;
}
function Tpf() {
  return HEl.root;
}
function Epf({
  color: e,
  isText: t,
  size: n
}) {
  return [B4t.base, e === "tertiary" ? B4t.colorTertiary : null, Apf(n), t ? Rpf(n) : null];
}
function Ipf(e) {
  switch (e) {
    case "sm":
      return LDe.sizeSm;
    case "md":
      return LDe.sizeMd;
    case "lg":
      return LDe.sizeLg;
  }
}
function xpf(e) {
  switch (e) {
    case "secondary":
      return LDe.variantSecondary;
    case "tertiary":
      return LDe.variantTertiary;
    case "quaternary":
      return LDe.variantQuaternary;
  }
}
function Apf(e) {
  switch (e) {
    case "sm":
      return B4t.sizeSm;
    case "md":
      return B4t.sizeMd;
    case "lg":
      return B4t.sizeLg;
  }
}
function Rpf(e) {
  switch (e) {
    case "sm":
      return sDi.sizeSm;
    case "md":
      return sDi.sizeMd;
    case "lg":
      return sDi.sizeLg;
  }
}
function Mpf(e) {
  return e !== "default";
}
function UEl(e) {
  return GEl.has(e);
}
function wCs(e) {
  if (/^esc(ape)?$/i.test(e)) return "Esc";
  if (/^windows$/i.test(e)) return "Win";
  const t = WEl[e.toLowerCase()];
  if (t !== void 0) return t;
  const n = TCs[e.toLowerCase()];
  return n !== void 0 ? n : e;
}
function Dpf(e) {
  const t = [];
  let n = 0;
  for (; n < e.length;) {
    const r = e[n];
    if (!CCs.has(r)) break;
    t.push(r), n += 1;
  }
  const i = e.slice(n).trim();
  return i.length > 0 && t.push(i), t.length === 0 ? [wCs(e)] : t.map(wCs);
}
function Ppf(e) {
  if (e.includes("+")) {
    const t = e.split("+").map(n => n.trim()).filter(n => n.length > 0);
    if (t.length > 0) return t.map(wCs);
  }
  return Dpf(e);
}
function Lpf(e) {
  return e.trim().split(/\s+/).map(n => n.trim()).filter(n => n.length > 0).map(Ppf).filter(n => n.length > 0);
}
function Npf(e) {
  return e.length <= 1 ? e[0] ?? "" : e.slice(0, -1).every(UEl) ? e.join("") : e.join("+");
}
function Opf(e) {
  return e.map(Npf).join(" then ");
}
function Fpf(e) {
  const t = new Map(),
    n = [];
  let i;
  for (const r of e) {
    const s = r.join("-"),
      o = (t.get(s) ?? 0) + 1;
    t.set(s, o), i !== void 0 && (i.showThen = !0);
    const a = {
      chord: r,
      key: `${s}-${o}`,
      showThen: !1
    };
    n.push(a), i = a;
  }
  return n;
}
function rDi(e) {
  const t = Spf(28),
    {
      shortcut: n,
      size: i,
      variant: r,
      chipColor: s,
      className: o
    } = e,
    a = i === void 0 ? "md" : i,
    c = r === void 0 ? "default" : r,
    l = s === void 0 ? "secondary" : s;
  let u, h, p, g, f, v;
  if (t[0] !== l || t[1] !== o || t[2] !== n || t[3] !== a || t[4] !== c) {
    v = Symbol.for("react.early_return_sentinel");
    e: {
      const y = Lpf(n);
      if (y.length === 0) {
        v = null;
        break e;
      }
      let w;
      t[11] !== o || t[12] !== a || t[13] !== c ? (w = qr({
        rootClass: "ui-kbd",
        stylexStyles: wpf(a, c),
        className: o
      }), t[11] = o, t[12] = a, t[13] = c, t[14] = w) : w = t[14];
      const E = w;
      if (Mpf(c)) {
        v = eTn("span", {
          className: E.className,
          style: E.style,
          "data-size": a,
          "data-variant": c,
          children: Opf(y)
        });
        break e;
      }
      let x;
      t[15] === Symbol.for("react.memo_cache_sentinel") ? (x = Pn(Cpf()), t[15] = x) : x = t[15];
      const A = x;
      let M;
      t[16] === Symbol.for("react.memo_cache_sentinel") ? (M = Pn(Tpf()), t[16] = M) : M = t[16];
      const D = M,
        L = Fpf(y);
      u = E.className, h = E.style, p = a, g = c;
      let O;
      t[17] !== l || t[18] !== A || t[19] !== D || t[20] !== a ? (O = F => {
        const {
          chord: H,
          key: B,
          showThen: G
        } = F;
        return ypf(kpf, {
          children: [eTn("span", {
            className: A.className,
            style: A.style,
            children: H.map((j, q) => {
              const z = !UEl(j),
                Y = Pn(Epf({
                  color: l,
                  isText: z,
                  size: a
                }));
              return eTn("span", {
                className: Y.className,
                style: Y.style,
                children: j
              }, `token-${B}-${H.slice(0, q).join("\0")}\0${j}`);
            })
          }), G && eTn("span", {
            className: D.className,
            style: D.style,
            children: "then"
          })]
        }, B);
      }, t[17] = l, t[18] = A, t[19] = D, t[20] = a, t[21] = O) : O = t[21], f = L.map(O);
    }
    t[0] = l, t[1] = o, t[2] = n, t[3] = a, t[4] = c, t[5] = u, t[6] = h, t[7] = p, t[8] = g, t[9] = f, t[10] = v;
  } else u = t[5], h = t[6], p = t[7], g = t[8], f = t[9], v = t[10];
  if (v !== Symbol.for("react.early_return_sentinel")) return v;
  let b;
  return t[22] !== u || t[23] !== h || t[24] !== p || t[25] !== g || t[26] !== f ? (b = eTn("span", {
    className: u,
    style: h,
    "data-size": p,
    "data-variant": g,
    children: f
  }), t[22] = u, t[23] = h, t[24] = p, t[25] = g, t[26] = f, t[27] = b) : b = t[27], b;
}