var Hql,
  Elw = L({
    "PopoverPopup.mjs"() {
      "use client";

      E(), bU(), lOn(), MBe(), Txs(), tOn(), Uav(), NKe(), sce(), ylw(), klw(), Dlv(), Klv(), mxs(), Hql = Tlw.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            initialFocus: o,
            finalFocus: a,
            ...l
          } = e,
          c = PBe(),
          u = Rql(),
          d = Slw(!0) != null,
          {
            context: h,
            hasClosePart: p
          } = wlw(),
          f = c.useState("open"),
          g = c.useState("openMethod"),
          _ = c.useState("instantType"),
          b = c.useState("transitionStatus"),
          y = c.useState("popupProps"),
          S = c.useState("titleElementId"),
          k = c.useState("descriptionElementId"),
          w = c.useState("modal"),
          T = c.useState("mounted"),
          I = c.useState("openChangeReason"),
          A = c.useState("activeTriggerElement"),
          P = c.useState("floatingRootContext"),
          M = P.useState("floatingId"),
          N = c.useState("disabled"),
          O = c.useState("openOnHover"),
          U = c.useState("closeDelay");
        Bav({
          open: f,
          ref: c.context.popupRef,
          onComplete() {
            f && c.context.onOpenChangeComplete?.(!0);
          }
        }), faw(P, {
          enabled: O && !N,
          closeDelay: U
        });
        const j = o === void 0 ? Vow(c.context.popupRef) : o,
          $ = w !== !1 && p;
        c.useSyncedValue("focusManagerModal", $);
        const H = c.useStateSetter("popupElement"),
          W = {
            open: f,
            side: u.side,
            align: u.align,
            instant: _,
            transitionStatus: b
          },
          z = DKe("div", e, {
            state: W,
            ref: [n, c.context.popupRef, H],
            props: [y, {
              id: M,
              role: "dialog",
              ...Hav,
              "aria-labelledby": S,
              "aria-describedby": k,
              onKeyDown(K) {
                d && zlv.has(K.key) && K.stopPropagation();
              }
            }, Mlv(b), l],
            stateAttributesMapping: hGl
          });
        return Ylv(Wsw, {
          context: P,
          openInteractionType: g,
          modal: $,
          disabled: !T || I === PR.triggerHover,
          initialFocus: j,
          returnFocus: a,
          restoreFocus: "popup",
          previousFocusableElement: f7(A) ? A : void 0,
          nextFocusableElement: c.context.triggerFocusTargetRef,
          beforeContentFocusGuardRef: c.context.beforeContentFocusGuardRef,
          children: Ylv(xxs.Provider, {
            value: h,
            children: z
          })
        });
      }), process.env.NODE_ENV !== "production" && (Hql.displayName = "PopoverPopup");
    }
  });
import * as Ilw from "./react-runtime/react/esm-index-production.js";
var Wql,
  xlw = L({
    "PopoverArrow.mjs"() {
      "use client";

      E(), Txs(), MBe(), tOn(), NKe(), Wql = Ilw.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          l = PBe().useState("open"),
          {
            arrowRef: c,
            side: u,
            align: d,
            arrowUncentered: h,
            arrowStyles: p
          } = Rql();
        return DKe("div", e, {
          state: {
            open: l,
            side: u,
            align: d,
            uncentered: h
          },
          ref: [n, c],
          props: [{
            style: p,
            "aria-hidden": !0
          }, o],
          stateAttributesMapping: HIs
        });
      }), process.env.NODE_ENV !== "production" && (Wql.displayName = "PopoverArrow");
    }
  });
import * as Alw from "./react-runtime/react/esm-index-production.js";
var Gql,
  Rlw = L({
    "PopoverBackdrop.mjs"() {
      "use client";

      E(), MBe(), tOn(), NKe(), sce(), Gql = Alw.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = PBe(),
          l = a.useState("open"),
          c = a.useState("mounted"),
          u = a.useState("transitionStatus"),
          d = a.useState("openChangeReason");
        return DKe("div", e, {
          state: {
            open: l,
            transitionStatus: u
          },
          ref: n,
          props: [{
            role: "presentation",
            hidden: !c,
            style: {
              pointerEvents: d === PR.triggerHover ? "none" : void 0,
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, o],
          stateAttributesMapping: hGl
        });
      }), process.env.NODE_ENV !== "production" && (Gql.displayName = "PopoverBackdrop");
    }
  });
import * as Plw from "./react-runtime/react/esm-index-production.js";
var qql,
  Mlw = L({
    "PopoverTitle.mjs"() {
      "use client";

      E(), MBe(), NKe(), Cql(), qql = Plw.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = PBe(),
          l = wql(o.id);
        return a.useSyncedValueWithCleanup("titleElementId", l), DKe("h2", e, {
          ref: n,
          props: [{
            id: l
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (qql.displayName = "PopoverTitle");
    }
  });
import * as Dlw from "./react-runtime/react/esm-index-production.js";
var zql,
  Nlw = L({
    "PopoverDescription.mjs"() {
      "use client";

      E(), MBe(), Cql(), NKe(), zql = Dlw.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = PBe(),
          l = wql(o.id);
        return a.useSyncedValueWithCleanup("descriptionElementId", l), DKe("p", e, {
          ref: n,
          props: [{
            id: l
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (zql.displayName = "PopoverDescription");
    }
  }),
  Llw = L({
    "index.mjs"() {
      E(), alv();
    }
  });
import * as Olw from "./react-runtime/react/esm-index-production.js";
var Vql,
  Flw = L({
    "PopoverClose.mjs"() {
      "use client";

      E(), MBe(), NKe(), Llw(), RBe(), sce(), Klv(), Vql = Olw.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            ...l
          } = e,
          {
            buttonRef: c,
            getButtonProps: u
          } = olv({
            disabled: o,
            focusableWhenDisabled: !1,
            native: a
          }),
          d = PBe();
        return Clw(), DKe("button", e, {
          ref: [n, c],
          props: [{
            onClick(p) {
              d.setOpen(!1, QG(PR.closePress, p.nativeEvent));
            }
          }, l, u]
        });
      }), process.env.NODE_ENV !== "production" && (Vql.displayName = "PopoverClose");
    }
  });
import * as Blw from "./react-runtime/react/esm-index-production.js";
function Ulw(t) {
  const [e, n] = Blw.useState({
    current: t,
    previous: null
  });
  return Object.is(t, e.current) || n({
    current: t,
    previous: e.current
  }), e.previous;
}
var jlw = L({
  "usePreviousValue.mjs"() {
    "use client";

    E();
  }
});
function Xlv(t) {
  const e = Lye(t);
  let n = parseFloat(e.width) || 0,
    i = parseFloat(e.height) || 0;
  const r = f7(t),
    s = r ? t.offsetWidth : n,
    o = r ? t.offsetHeight : i;
  return (sJt(n) !== s || sJt(i) !== o) && (n = s, i = o), {
    width: n,
    height: i
  };
}
var $lw = L({
    "getCssDimensions.mjs"() {
      E(), _Rt(), bU();
    }
  }),
  Axs,
  Rxs,
  Qlv = L({
    "CommonPopupCssVars.mjs"() {
      E(), Axs = "--popup-width", Rxs = "--popup-height";
    }
  });
import * as Pxs from "./react-runtime/react/esm-index-production.js";
function Hlw(t) {
  const {
      popupElement: e,
      positionerElement: n,
      content: i,
      mounted: r,
      onMeasureLayout: s,
      onMeasureLayoutComplete: o,
      side: a,
      direction: l
    } = t,
    c = uxs(e, !0),
    u = b5i(),
    d = Pxs.useRef(null),
    h = Pxs.useRef(!0),
    p = Pxs.useRef(Rut),
    f = lx(s),
    g = lx(o),
    _ = Pxs.useMemo(() => Wlw(a, l), [a, l]);
  sw(() => {
    if (!r) {
      p.current = Rut, h.current = !0, d.current = null;
      return;
    }
    if (!e || !n) return;
    p.current = Zlv(e, _), Kql(e, "auto");
    const b = Mxs(e, "position", "static"),
      y = Mxs(e, "transform", "none"),
      S = Mxs(e, "scale", "1"),
      k = Zlv(n, {
        [Mql]: "max-content",
        [Dql]: "max-content"
      });
    function w() {
      b(), y(), k();
    }
    function T() {
      w(), S();
    }
    if (f?.(), h.current || d.current === null) {
      Dxs(n, "max-content");
      const M = Xlv(e);
      return d.current = M, Dxs(n, M), T(), g?.(null, M), h.current = !1, () => {
        p.current(), p.current = Rut;
      };
    }
    Dxs(n, "max-content");
    const I = d.current,
      A = Xlv(e);
    d.current = A, Kql(e, I), T(), g?.(I, A), Dxs(n, A);
    const P = new AbortController();
    return u.request(() => {
      Kql(e, A), c(() => {
        e.style.setProperty(Axs, "auto"), e.style.setProperty(Rxs, "auto");
      }, P.signal);
    }), () => {
      P.abort(), u.cancel(), p.current(), p.current = Rut;
    };
  }, [i, e, n, c, u, r, f, g, _]);
}
function Wlw(t, e) {
  const n = t === "top",
    i = t === "left" || t === (e === "rtl" ? "inline-end" : "inline-start");
  return !n && !i ? Jie : {
    position: "absolute",
    [n ? "bottom" : "top"]: "0",
    [i ? "right" : "left"]: "0"
  };
}
function Mxs(t, e, n) {
  const i = t.style.getPropertyValue(e);
  return t.style.setProperty(e, n), () => {
    t.style.setProperty(e, i);
  };
}
function Zlv(t, e) {
  const n = [];
  for (const [i, r] of Object.entries(e)) n.push(Mxs(t, i, r));
  return n.length ? () => {
    n.forEach(i => i());
  } : Rut;
}
function Kql(t, e) {
  const n = e === "auto" ? "auto" : `${e.width}px`,
    i = e === "auto" ? "auto" : `${e.height}px`;
  t.style.setProperty(Axs, n), t.style.setProperty(Rxs, i);
}
function Dxs(t, e) {
  const n = e === "max-content" ? "max-content" : `${e.width}px`,
    i = e === "max-content" ? "max-content" : `${e.height}px`;
  t.style.setProperty(Elv, n), t.style.setProperty(Ilv, i);
}
var Glw = L({
    "usePopupAutoResize.mjs"() {
      "use client";

      E(), Out(), QV(), oce(), Nye(), dxs(), $lw(), Qlv(), xlv();
    }
  }),
  qlw = L({
    "index.parts.mjs"() {
      E(), _lv();
    }
  }),
  zlw = L({
    "index.mjs"() {
      E(), qlw();
    }
  }),
  Jlv,
  Vlw = L({
    "adaptiveOriginMiddleware.mjs"() {
      E(), QTe(), _Rt(), klv(), Jlv = {
        name: "adaptiveOrigin",
        async fn(t) {
          const {
              x: e,
              y: n,
              rects: {
                floating: i
              },
              elements: {
                floating: r
              },
              platform: s,
              strategy: o,
              placement: a
            } = t,
            l = XG(r),
            c = l.getComputedStyle(r);
          if (!(c.transitionDuration !== "0s" && c.transitionDuration !== "")) return {
            x: e,
            y: n,
            data: F5i
          };
          const d = await s.getOffsetParent?.(r);
          let h = {
            width: 0,
            height: 0
          };
          if (o === "fixed" && l?.visualViewport) h = {
            width: l.visualViewport.width,
            height: l.visualViewport.height
          };else if (d === l) {
            const y = f5(r);
            h = {
              width: y.documentElement.clientWidth,
              height: y.documentElement.clientHeight
            };
          } else (await s.isElement?.(d)) && (h = await s.getDimensions(d));
          const p = ZTe(a);
          let f = e,
            g = n;
          p === "left" && (f = h.width - (e + i.width)), p === "top" && (g = h.height - (n + i.height));
          const _ = p === "left" ? "right" : F5i.sideX,
            b = p === "top" ? "bottom" : F5i.sideY;
          return {
            x: f,
            y: g,
            data: {
              sideX: _,
              sideY: b
            }
          };
        }
      };
    }
  }),
  ecv,
  Klw = L({
    "CommonViewportDataAttributes.mjs"() {
      E(), ecv = "data-activation-direction";
    }
  });
import * as Fye from "./react-runtime/react/esm-index-production.js";
import * as Ylw from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as Yql, jsxs as Xlw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Qlw(t) {
  const {
      store: e,
      side: n,
      children: i
    } = t,
    r = vlv(),
    s = e.useState("activeTriggerElement"),
    o = e.useState("activeTriggerId"),
    a = e.useState("open"),
    l = e.useState("payload"),
    c = e.useState("mounted"),
    u = e.useState("popupElement"),
    d = e.useState("positionerElement"),
    h = Ulw(a ? s : null),
    p = ecw(o, l),
    f = Fye.useRef(null),
    [g, _] = Fye.useState(null),
    [b, y] = Fye.useState(null),
    S = Fye.useRef(null),
    k = Fye.useRef(null),
    w = uxs(S, !0),
    T = b5i(),
    I = Fye.useRef(null),
    [A, P] = Fye.useState(null),
    [M, N] = Fye.useState(!1);
  sw(() => (e.set("adaptiveOrigin", Jlv), () => {
    e.set("adaptiveOrigin", void 0);
  }), [e]);
  const O = lx(() => {
      S.current?.style.setProperty("animation", "none"), S.current?.style.setProperty("transition", "none"), k.current?.style.setProperty("display", "none");
    }),
    U = lx(K => {
      S.current?.style.removeProperty("animation"), S.current?.style.removeProperty("transition"), k.current?.style.removeProperty("display"), K && P(K);
    }),
    j = lx(() => {
      I.current?.abort();
      const K = new AbortController();
      I.current = K, w(() => {
        _(null), P(null), f.current = null;
      }, K.signal);
    }),
    $ = Fye.useRef(null);
  sw(() => {
    (!a || !c) && ($.current = null);
  }, [a, c]), sw(() => {
    if (s && h && s !== h && $.current !== s && f.current) {
      _(f.current), N(!0);
      const K = Jlw(h, s);
      y(K), $.current = s;
    }
  }, [s, h]), sw(() => {
    g != null && (I.current?.abort(), N(!0), T.request(() => {
      Ylw.flushSync(() => {
        N(!1);
      }), j();
    }));
  }, [p, g, j, T]), sw(() => {
    const K = S.current;
    if (!K) return;
    const G = f5(K).createElement("div");
    for (const Y of Array.from(K.childNodes)) G.appendChild(Y.cloneNode(!0));
    f.current = G;
  });
  const H = g != null;
  let W;
  H ? W = Xlw(Fye.Fragment, {
    children: [Yql("div", {
      "data-previous": !0,
      inert: plv(!0),
      ref: k,
      style: {
        ...(A ? {
          [Axs]: `${A.width}px`,
          [Rxs]: `${A.height}px`
        } : null),
        position: "absolute"
      },
      "data-ending-style": M ? void 0 : ""
    }, "previous"), Yql("div", {
      "data-current": !0,
      ref: S,
      "data-starting-style": M ? "" : void 0,
      children: i
    }, p)]
  }) : W = Yql("div", {
    "data-current": !0,
    ref: S,
    children: i
  }, p), sw(() => {
    const K = k.current;
    !K || !g || K.replaceChildren(...Array.from(g.childNodes));
  }, [g]), Hlw({
    popupElement: u,
    positionerElement: d,
    mounted: c,
    content: l,
    onMeasureLayout: O,
    onMeasureLayoutComplete: U,
    side: n,
    direction: r
  });
  const z = {
    activationDirection: Zlw(b),
    transitioning: H
  };
  return {
    children: W,
    state: z
  };
}
function Zlw(t) {
  if (t) return `${tcv(t.horizontal, 5, "right", "left")} ${tcv(t.vertical, 5, "down", "up")}`;
}
function tcv(t, e, n, i) {
  return t > e ? n : t < -e ? i : "";
}
function Jlw(t, e) {
  const n = t.getBoundingClientRect(),
    i = e.getBoundingClientRect(),
    r = {
      x: n.left + n.width / 2,
      y: n.top + n.height / 2
    },
    s = {
      x: i.left + i.width / 2,
      y: i.top + i.height / 2
    };
  return {
    horizontal: s.x - r.x,
    vertical: s.y - r.y
  };
}
function ecw(t, e) {
  const [n, i] = Fye.useState(0),
    r = Fye.useRef(t),
    s = Fye.useRef(e),
    o = Fye.useRef(!1);
  return sw(() => {
    const a = r.current,
      l = s.current,
      c = t !== a,
      u = e !== l;
    c ? (i(d => d + 1), o.current = !u) : o.current && u && (i(d => d + 1), o.current = !1), r.current = t, s.current = e;
  }, [t, e]), `${t ?? "current"}-${n}`;
}
var ncv,
  tcw = L({
    "usePopupViewport.mjs"() {
      "use client";

      E(), mlv(), Out(), jlw(), QV(), oce(), QTe(), dxs(), Glw(), zlw(), Vlw(), Qlv(), Klw(), ncv = {
        activationDirection: t => t ? {
          [ecv]: t
        } : null
      };
    }
  });
import * as ncw from "./react-runtime/react/esm-index-production.js";
var Xql,
  icw = L({
    "PopoverViewport.mjs"() {
      "use client";

      E(), MBe(), Txs(), NKe(), tcw(), Xql = ncw.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            ...a
          } = e,
          l = PBe(),
          {
            side: c
          } = Rql(),
          u = l.useState("instantType"),
          {
            children: d,
            state: h
          } = Qlw({
            store: l,
            side: c,
            children: o
          }),
          p = {
            activationDirection: h.activationDirection,
            transitioning: h.transitioning,
            instant: u
          };
        return DKe("div", e, {
          state: p,
          ref: n,
          props: [a, {
            children: d
          }],
          stateAttributesMapping: ncv
        });
      }), process.env.NODE_ENV !== "production" && (Xql.displayName = "PopoverViewport");
    }
  });
function rcw() {
  return new Qql();
}
var Qql,
  scw = L({
    "PopoverHandle.mjs"() {
      E(), rlv(), dav(), Qql = class extends uav {
        constructor() {
          super(Taw(), "Popover");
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
  }),
  B5i = {};
fa(B5i, {
  Arrow: () => Wql,
  Backdrop: () => Gql,
  Close: () => Vql,
  Description: () => zql,
  Handle: () => Qql,
  Popup: () => Hql,
  Portal: () => Aql,
  Positioner: () => jql,
  Root: () => Iaw,
  Title: () => qql,
  Trigger: () => xql,
  Viewport: () => Xql,
  createHandle: () => rcw
});
var ocw = L({
    "index.parts.mjs"() {
      E(), Raw(), Yaw(), Zaw(), blw(), Elw(), xlw(), Rlw(), Mlw(), Nlw(), Flw(), icw(), scw();
    }
  }),
  acw = L({
    "index.mjs"() {
      E(), ocw();
    }
  });
import { useCallback as icv, useRef as lcw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Nxs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rcv({
  hostRef: t,
  children: e,
  onDismiss: n,
  isProtectedDismissTarget: i,
  placement: r = "above",
  closeOnOutsideClick: s = !1
}) {
  const o = lcw(null),
    a = eL(),
    {
      portalLayerStyles: l
    } = Zj("popover", !0),
    c = icv(d => {
      const h = d.currentTarget,
        p = h.ownerDocument.defaultView?.HTMLElement ?? HTMLElement,
        f = d.target;
      if (f instanceof p) {
        const g = f;
        if (!h.contains(g) || g.isContentEditable || g.closest("input, textarea, select") !== null) return;
      }
      d.preventDefault();
    }, []),
    u = icv((d, h) => {
      if (d || (h.cancel(), h.reason !== "outside-press")) return;
      const f = (t.current?.ownerDocument ?? o.current?.ownerDocument ?? document).defaultView?.Element ?? Element,
        g = h.event.target;
      if (!(g instanceof f)) return;
      const _ = g;
      !s && t.current?.contains(_) || i?.(_) || n?.();
    }, [s, t, i, n]);
  return Nxs(B5i.Root, {
    modal: !1,
    onOpenChange: u,
    open: !0,
    children: Nxs(B5i.Portal, {
      container: a ?? void 0,
      style: l,
      children: Nxs(B5i.Positioner, {
        align: "start",
        anchor: t,
        collisionAvoidance: {
          side: "flip",
          align: "shift",
          fallbackAxisSide: "none"
        },
        collisionPadding: Zql,
        positionMethod: "fixed",
        side: r === "below" ? "bottom" : "top",
        sideOffset: Zql,
        className: "glass-fc2p8 glass-1hhjr3y glass-16bofuf glass-47corl",
        children: Nxs(B5i.Popup, {
          "data-composer-anchor-tray-overlay": !0,
          finalFocus: !1,
          initialFocus: !1,
          onMouseDown: c,
          ref: o,
          role: "presentation",
          className: "glass-78zum5 glass-h8yej3 glass-1ftd29b glass-2lwn1j glass-67bb7w glass-1t137rt",
          children: e
        })
      })
    })
  });
}
var Zql,
  scv = L({
    "ComposerAnchorTrayOverlay.react.js"() {
      "use strict";

      E(), acw(), Rt(), Zql = 8;
    }
  });
import { jsx as ccw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ocv({
  ref: t,
  children: e,
  padBottom: n,
  surfaceStyle: i
}) {
  return ccw("div", {
    ref: t,
    ...Ma(Lxs.root, biv.border, i == null && Lxs.defaultSurface, n === "search" && Lxs.padBottomSearch, i),
    children: e
  });
}
var Lxs,
  acv = L({
    "ComposerAnchorTraySurface.react.js"() {
      "use strict";

      E(), nf(), TIs(), Lxs = {
        root: {
          kVAEAm: "glass-1n2onr6",
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kAzted: "glass-2lwn1j",
          kskxy: "glass-mz0i5r",
          kOIVth: "glass-5cdhqx",
          kzqmXN: "glass-h8yej3",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          kB7OPa: "glass-9f619",
          kaIpWk: "glass-1pkpdue",
          kLKAdn: "glass-exx8yu",
          kGO01o: "glass-18d9i69",
          kE3dHu: "glass-1lfpczk",
          kpe85a: "glass-17v7654",
          $$css: !0
        },
        defaultSurface: {
          kWkggS: "glass-f1vpex",
          $$css: !0
        },
        padBottomSearch: {
          kGO01o: "glass-b6dno7",
          $$css: !0
        }
      };
    }
  });
function ucw(t) {
  const e = t.tooltipPath?.trim();
  if (e) return e;
  const n = Pos(t);
  if (n !== void 0) return n === "plugin" && t.pluginAttribution !== void 0 ? `${t.pluginAttribution.displayName} plugin skill` : `${lcv[n]} skill`;
}
var lcv,
  dcw = L({
    "anchoredTraySourceLabels.js"() {
      "use strict";

      E(), lp(), lcv = {
        "built-in": "Built-in Cursor",
        user: "User",
        team: "Team",
        repo: "Repository",
        plugin: "Plugin"
      };
    }
  });
import { jsx as U5i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hcw(t, e) {
  if (t.suppressTooltip === !0) return null;
  const n = t.slashSubject?.scope === "plugin" ? Uqm(t.slashSubject.scopeId) : void 0;
  return Eol({
    type: t.type,
    pluginAttribution: t.type === "skill" ? t.pluginAttribution : void 0,
    onPluginAttributionClick: t.type === "skill" && n !== void 0 && e !== void 0 ? () => e(n) : void 0,
    title: t.tooltipTitle ?? t.name,
    description: t.description,
    path: t.type === "skill" ? ucw(t) : t.tooltipPath,
    authorshipLabel: t.authorshipLabel,
    fromCursor: Mos(t)
  }) ?? t.tooltip ?? null;
}
function pcw({
  children: t,
  controlledTargetId: e
}) {
  return U5i(zY, {
    closeDelay: 100,
    controlledTargetId: e,
    offset: 6,
    openDelay: ccv,
    placement: "right-end",
    children: t
  });
}
function mcw({
  ariaLabel: t,
  content: e,
  wide: n
}) {
  return U5i(zY.Popup, {
    ariaLabel: t,
    surfaceStyle: [Jql.surface, n && Jql.fileTreeSurface],
    children: typeof e == "function" ? e() : e
  });
}
function fcw({
  children: t,
  item: e,
  onOpenPluginDetails: n
}) {
  const i = kiv(),
    r = hcw(e, n);
  return i === "accessible-only" ? t : U5i(zY.Trigger, {
    content: r == null ? null : U5i(mcw, {
      ariaLabel: D(5264, null, e.tooltipTitle ?? e.name),
      content: r,
      wide: e.tooltipWidth === "wide"
    }),
    contentKey: e.id,
    disabled: r == null,
    targetId: e.id,
    children: U5i("div", {
      "data-composer-tray-hovercard-trigger": !0,
      className: "glass-h8yej3 glass-5yr21d",
      children: t
    })
  });
}
var ccv,
  Jql,
  gcw = L({
    "PromptInputAnchoredTrayHovercard.react.js"() {
      "use strict";

      E(), zo(), Lt(), Rt(), h5i(), lp(), dcw(), ccv = 0, Jql = {
        surface: {
          kzqmXN: "glass-1dz1jew",
          kskxy: "glass-uyqlj2",
          kORKVm: "glass-1odjw0f",
          k5wCbM: "glass-1597r2g",
          k6w4Gs: "glass-xkn5u1",
          $$css: !0
        },
        fileTreeSurface: {
          kzqmXN: "glass-ezivpi",
          k7Eaqz: "glass-1u2d2a2",
          ks0D6T: "glass-35r3tr",
          kXHlph: "glass-6ikm8r",
          $$css: !0
        }
      };
    }
  });
import { jsx as $ut } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ezl() {
  return "glass-9mox06 glass-1pd3egz";
}
function vcw(t) {
  return t.labelMatch === void 0 || t.labelMatch.length === 0 ? t.name : tFe(t.name, t.labelMatch, ezl());
}
function _cw(t) {
  if (t.searchDescription !== void 0) {
    const n = jwn(t.searchDescription.text, t.searchDescription.matches);
    return tFe(n.text, n.matches, ezl());
  }
  if (t.description === void 0) return;
  if (t.descriptionMatch === void 0 || t.descriptionMatch.length === 0) return t.descriptionIsSearchExcerpt ? t.description : cBk(t.description);
  const e = jwn(t.description, t.descriptionMatch);
  return tFe(e.text, e.matches, ezl());
}
function bcw(t) {
  return t.trailingText !== void 0 && t.trailingText.length > 0 ? t.trailingText : void 0;
}
function ycw(t) {
  if (t.isPinned) return $ut($t, {
    "aria-label": "Pinned",
    color: "tertiary",
    name: "pin",
    size: "sm",
    variant: "filled"
  });
  if (t.isTeamTrending) return $ut(EB, {
    size: "sm",
    variant: "accent",
    children: "Trending"
  });
}
function Scw({
  item: t
}) {
  if (t.icon === null) return null;
  if (t.icon !== void 0) return t.icon;
  const e = fGe(t.iconAppearance);
  if (e) return $ut(Lne, {
    size: "sm",
    value: e
  });
  if (t.type === "command" && Mos(t)) return $ut($t, {
    color: "primary",
    name: "cursor-logo",
    size: "sm",
    variant: "filled"
  });
  if (t.leadingIcon != null && typeof t.leadingIcon != "string") return t.leadingIcon;
  if (typeof t.leadingIcon == "string" && t_e(t.leadingIcon)) return $ut($t, {
    color: "tertiary",
    name: t.leadingIcon,
    size: "sm"
  });
  const n = t.type === "subagent" ? $ut($t, {
      color: "tertiary",
      name: "agent",
      size: "sm"
    }) : Mos(t) ? $ut($t, {
      color: "primary",
      name: "cursor-logo",
      size: "sm",
      variant: "filled"
    }) : $ut($t, {
      color: "tertiary",
      name: "cube",
      size: "sm"
    }),
    i = t.pluginAttribution?.logoUrl;
  return i !== void 0 && i !== "" ? $ut(w_i, {
    fallback: n,
    src: i
  }) : n;
}
var ucv = L({
  "promptInputAnchoredTrayRowPresentation.react.js"() {
    "use strict";

    E(), Rt(), lp();
  }
});
import { useLayoutEffect as kcw, useMemo as wcw, useRef as dcv, useState as Ccw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Bye, Fragment as hcv, jsxs as tzl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Tcw(t) {
  return VY() ? t.metaKey : t.ctrlKey;
}
function Ecw(t) {
  return t.closest('[data-component="menu-backdrop"]') !== null || t.closest('[role="menu"]') !== null || t.closest('[role="tooltip"]') !== null;
}
function Icw() {
  return VY() ? "\u2325\u23CE" : "Alt+\u23CE";
}
function xcw() {
  return Bye("span", {
    className: "glass-uxw1ft glass-4b2ntj glass-y5h43f",
    children: `${Icw()} to Use as Mode`
  });
}
function pcv(t, e) {
  return t.rows.find(n => n.item.id === e)?.item;
}
function Acw(t) {
  if (t.trayTrailing === null) return null;
  const e = ycw(t),
    n = t.trayTrailing ?? bcw(t);
  return e === void 0 ? n : n === void 0 ? e : tzl(hcv, {
    children: [e, n]
  });
}
function Rcw({
  menu: t,
  model: e,
  onClose: n,
  onDismissTray: i
}) {
  const r = t === null ? void 0 : pcv(e, t.itemId);
  return Bye(T9a, {
    onOpenChange: s => {
      s || n();
    },
    open: r === void 0 ? null : t?.point ?? null,
    virtualFocus: !0,
    children: r !== void 0 ? Bye(Cl.Content, {
      "aria-label": `Actions for ${r.name}`,
      size: "md",
      width: 200,
      children: jWl(r).map(s => Bye(Cl.Section, {
        children: s.actions.map(o => Bye(Cl.Item, {
          disabled: o.disabled,
          leading: o.icon ? Bye($t, {
            name: o.icon,
            size: "sm"
          }) : void 0,
          onSelect: () => {
            o.onSelect(), o.dismissTrayOnSelect && i();
          },
          children: o.label
        }, o.id))
      }, s.id))
    }) : null
  });
}
function mcv({
  shell: t,
  model: e,
  selectedIndex: n,
  onSelectedIndexChange: i,
  onItemSelect: r,
  onDismiss: s,
  ariaLabel: o,
  header: a,
  statusText: l,
  statusFlush: c,
  listboxId: u,
  isKeyboardNav: d = !1,
  resetScrollKey: h,
  isProtectedDismissTarget: p,
  closeOnOutsideClick: f,
  onOpenPluginDetails: g
}) {
  const {
      hostRef: _,
      placement: b,
      surfaceStyle: y
    } = t,
    S = dcv(null),
    k = dcv(h),
    [w, T] = Ccw(null),
    I = wcw(() => {
      if (g !== void 0) return O => {
        s(), g(O);
      };
    }, [s, g]);
  kcw(() => {
    const O = k.current !== h;
    k.current = h, !O && d && n !== null && n >= 0 && S.current?.scrollToIndex(n);
  }, [d, h, n]);
  const A = w !== null && pcv(e, w.itemId) === void 0 ? null : w;
  A !== w && T(null);
  const P = d ? e.rows[n ?? -1]?.item.id ?? null : void 0,
    M = (O, U) => {
      if (O && Tcw(O)) {
        O.preventDefault(), O.stopPropagation(), $Wl(U)?.onSelect();
        return;
      }
      r(U);
    },
    N = (O, U) => {
      if (jWl(U).length === 0) {
        T(null);
        return;
      }
      O.preventDefault(), O.stopPropagation(), T({
        point: {
          x: O.clientX,
          y: O.clientY
        },
        itemId: U.id
      });
    };
  return tzl(hcv, {
    children: [Bye(rcv, {
      closeOnOutsideClick: f,
      hostRef: _,
      isProtectedDismissTarget: O => Ecw(O) || p?.(O) === !0,
      onDismiss: s,
      placement: b,
      children: tzl(ocv, {
        padBottom: e.itemCount !== 0 || l !== void 0 ? void 0 : a !== void 0 ? "search" : void 0,
        surfaceStyle: y,
        children: [a, Bye(pcw, {
          controlledTargetId: P,
          children: Bye(Biv, {
            "aria-label": o,
            handleRef: S,
            id: u,
            model: e,
            padTop: a == null,
            selectedIndex: n,
            renderRow: (O, U) => Bye(fcw, {
              item: O,
              onOpenPluginDetails: I,
              children: Bye(Oiv, {
                ariaChecked: O.trayAriaChecked,
                ariaDisabled: O.trayAriaDisabled,
                description: O.trayDescription !== void 0 ? O.trayDescription : _cw(O),
                element: O.trayRowElement ?? "button",
                hoverEnabled: !d,
                id: Siv(u, U),
                posInSet: U + 1,
                setSize: e.rows.length,
                leading: Bye(Scw, {
                  item: O
                }),
                onContextMenu: j => N(j, O),
                onHover: () => i(U),
                onSelect: j => M(j, O),
                selected: n === U,
                title: vcw(O),
                trailing: n === U && O.onStickySelect !== void 0 ? Bye(xcw, {}) : Acw(O)
              })
            }),
            statusFlush: c,
            statusText: l
          }, h)
        })]
      })
    }), Bye(Rcw, {
      menu: A,
      model: e,
      onClose: () => T(null),
      onDismissTray: s
    })]
  });
}
var fcv = L({
  "PromptInputAnchoredTray.react.js"() {
    "use strict";

    E(), Rt(), $iv(), scv(), GWl(), acv(), h5i(), xIs(), gcw(), ucv(), xIs(), ucv();
  }
});
import { useCallback as uJt, useMemo as eEe, useRef as Pcw, useState as gcv } from "./react-runtime/react/esm-index-production.js";
import { jsx as tre } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vcv(t, e) {
  const n = e.length === 0 ? [...t] : t.filter(i => oXk(i, e));
  return n.sort((i, r) => izl.indexOf(i.source ?? "user") - izl.indexOf(r.source ?? "user")), n;
}
function Mcw(t, e) {
  if (!(e.kind === "progress" || t.isEnabled === !1)) switch (t.status) {
    case "degraded":
      return {
        label: "Degraded",
        tone: "warning"
      };
    case "needsAuth":
      return t.attentionAction === "connect" || t.attentionAction === "connectUnavailable" ? {
        label: "Needs authentication",
        tone: "default"
      } : void 0;
    case "error":
      return t.attentionAction === "showOutput" || t.attentionAction === "retry" ? {
        label: "Error",
        tone: "error"
      } : void 0;
    case "connected":
    case "disconnected":
    case "initializing":
    case void 0:
      return;
    default:
      return t.status;
  }
}
function Dcw(t) {
  switch (t) {
    case "connect":
    case "connectUnavailable":
      return "Connect";
    case "showOutput":
      return "Show Output";
    case "retry":
      return "Retry";
    default:
      return t;
  }
}
function Ncw(t, {
  mcpConnectProgressByServerId: e,
  onMCPServerToggle: n,
  onMCPServerAction: i,
  onDismiss: r
}) {
  const s = e?.[t.id];
  if (s !== void 0) return {
    kind: "progress",
    label: Bpl(s, "compact")
  };
  if (t.attentionAction !== void 0) {
    const a = Dcw(t.attentionAction);
    if (t.attentionAction === "connectUnavailable" || i === void 0) return {
      kind: "button",
      label: a,
      disabled: !0
    };
    const l = {
      kind: t.attentionAction,
      serverId: t.id,
      authorizationUrl: t.authorizationUrl
    };
    return {
      kind: "button",
      label: a,
      disabled: !1,
      onActivate: () => {
        i(l), l.kind === "showOutput" && r();
      }
    };
  }
  const o = t.isEnabled ?? !1;
  return {
    kind: "toggle",
    checked: o,
    onActivate: () => n?.(t.id, !o)
  };
}
function _cv(t, e, n) {
  const i = Ncw(t, e),
    r = Mcw(t, i),
    s = oAi(t);
  return {
    id: `plus-mcp-${t.id}`,
    name: yCf(t, n),
    description: Fpl(t.description, s),
    trayDescription: r !== void 0 ? tre("span", {
      "data-mcp-status-tone": r.tone,
      ...Ma(bcv[r.tone]),
      children: r.label
    }) : null,
    tooltipPath: Ncs(t.source),
    type: "command",
    icon: tre(w_i, {
      fallback: tre($t, {
        name: "logo-mcp",
        size: "sm"
      }),
      src: t.iconSrc
    }),
    trayRowElement: "div",
    trayAriaChecked: i.kind === "toggle" ? i.checked : void 0,
    trayAriaDisabled: i.kind === "progress" || i.kind === "button" && i.disabled ? !0 : void 0,
    trayRowActions: t.trayRowActions,
    trayTrailing: i.kind === "toggle" ? tre(rvi, {
      checked: i.checked,
      size: "sm"
    }) : tre(Fn, {
      disabled: i.kind === "progress" || i.kind === "button" && i.disabled,
      onClick: o => {
        o.preventDefault(), o.stopPropagation(), i.kind === "button" && !i.disabled && i.onActivate();
      },
      rootStyle: d5i.root,
      size: "sm",
      tone: "accent",
      variant: "text",
      children: i.label
    }),
    closeOnSelect: !1,
    onSelect: () => {
      (i.kind === "toggle" || i.kind === "button" && !i.disabled) && i.onActivate();
    }
  };
}