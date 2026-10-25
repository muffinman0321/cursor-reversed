function olv(t = {}) {
  const {
      disabled: e = !1,
      focusableWhenDisabled: n,
      tabIndex: i = 0,
      native: r = !0,
      composite: s
    } = t,
    o = Sxs.useRef(null),
    a = Maw(!0),
    l = s ?? a !== void 0,
    {
      props: c
    } = Law({
      focusableWhenDisabled: n,
      disabled: e,
      composite: l,
      tabIndex: i,
      isNativeButton: r
    });
  process.env.NODE_ENV !== "production" && Sxs.useEffect(() => {
    if (!o.current) return;
    const p = kxs(o.current);
    if (r) {
      if (!p) {
        const f = nOn.captureOwnerStack?.() || "";
        yql(`A component that acts as a button expected a native <button> because the \`nativeButton\` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the \`render\` prop, or set \`nativeButton\` to \`false\`.${f}`);
      }
    } else if (p) {
      const f = nOn.captureOwnerStack?.() || "";
      yql(`A component that acts as a button expected a non-<button> because the \`nativeButton\` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as \`role\` or \`aria-disabled\`). Use a non-<button> in the \`render\` prop, or set \`nativeButton\` to \`true\`.${f}`);
    }
  }, [r]);
  const u = Sxs.useCallback(() => {
    const p = o.current;
    kxs(p) && l && e && c.disabled === void 0 && p.disabled && (p.disabled = !1);
  }, [e, c.disabled, l]);
  sw(u, [u]);
  const d = Sxs.useCallback((p = {}) => {
      const {
        onClick: f,
        onMouseDown: g,
        onKeyUp: _,
        onKeyDown: b,
        onPointerDown: y,
        ...S
      } = p;
      return zGl({
        onClick(k) {
          if (e) {
            k.preventDefault();
            return;
          }
          f?.(k);
        },
        onMouseDown(k) {
          e || g?.(k);
        },
        onKeyDown(k) {
          if (e || (exs(k), b?.(k), k.baseUIHandlerPrevented)) return;
          const w = k.target === k.currentTarget,
            T = k.currentTarget,
            I = kxs(T),
            A = !r && Baw(T),
            P = w && (r ? I : !A),
            M = k.key === "Enter",
            N = k.key === " ",
            O = T.getAttribute("role"),
            U = O?.startsWith("menuitem") || O === "option" || O === "gridcell";
          if (w && l && N) {
            if (k.defaultPrevented && U) return;
            k.preventDefault(), (!r || I) && (k.preventBaseUIHandler(), kql(T, k));
            return;
          }
          if (!P || r || !N && !M) {
            w && A && N && k.preventDefault();
            return;
          }
          k.defaultPrevented || (k.preventDefault(), M && (k.preventBaseUIHandler(), kql(T, k)));
        },
        onKeyUp(k) {
          if (!e) {
            if (exs(k), _?.(k), k.target === k.currentTarget && r && l && kxs(k.currentTarget) && k.key === " ") {
              k.preventDefault();
              return;
            }
            k.baseUIHandlerPrevented || k.target === k.currentTarget && !r && !l && !k.defaultPrevented && k.key === " " && (k.preventBaseUIHandler(), kql(k.currentTarget, k));
          }
        },
        onPointerDown(k) {
          if (e) {
            k.preventDefault();
            return;
          }
          y?.(k);
        }
      }, r ? {
        type: "button"
      } : {
        role: "button"
      }, c, S);
    }, [e, c, l, r]),
    h = lx(p => {
      o.current = p, u();
    });
  return {
    getButtonProps: d,
    buttonRef: h
  };
}
function kxs(t) {
  return f7(t) && t.tagName === "BUTTON";
}
function Baw(t) {
  return f7(t) && t.tagName === "A" && !!t.href;
}
var alv = L({
    "useButton.mjs"() {
      "use client";

      E(), bU(), oce(), Paw(), _Gl(), QV(), iov(), Daw(), Oaw(), Faw();
    }
  }),
  llv,
  Uaw = L({
    "constants.mjs"() {
      E(), llv = 300;
    }
  });
function wql(t) {
  return QIs(t, "base-ui");
}
var Cql = L({
  "useBaseUiId.mjs"() {
    "use client";

    E(), ZIs();
  }
});
import * as jaw from "./react-runtime/react/esm-index-production.js";
import * as clv from "./react-runtime/react-dom/esm-index-production.js";
function $aw(t, e) {
  const n = jaw.useRef(null);
  function i(s) {
    clv.flushSync(() => {
      t.setOpen(!1, QG(PR.focusOut, s.nativeEvent, s.currentTarget));
    }), rsw(n.current)?.focus();
  }
  function r(s) {
    const o = t.select("positionerElement");
    if (o && iOn(s, o)) t.context.beforeContentFocusGuardRef.current?.focus();else {
      clv.flushSync(() => {
        t.setOpen(!1, QG(PR.focusOut, s.nativeEvent, s.currentTarget));
      });
      let a = isw(t.context.triggerFocusTargetRef.current || e.current);
      for (; a !== null && XT(o, a);) {
        const l = a;
        if (a = MGl(a), a === l) break;
      }
      a?.focus();
    }
  }
  return {
    preFocusGuardRef: n,
    handlePreFocusGuardFocus: i,
    handleFocusTargetFocus: r
  };
}
var Haw = L({
  "useTriggerFocusGuards.mjs"() {
    "use client";

    E(), hql(), RBe(), sce();
  }
});
import * as Tql from "./react-runtime/react/esm-index-production.js";
function Waw(t) {
  const e = Tql.useRef(""),
    n = Tql.useCallback(r => {
      r.defaultPrevented || (e.current = r.pointerType, t(r, r.pointerType));
    }, [t]);
  return {
    onClick: Tql.useCallback(r => {
      if (r.detail === 0) {
        t(r, "keyboard");
        return;
      }
      "pointerType" in r ? t(r, r.pointerType) : t(r, e.current), e.current = "";
    }, [t]),
    onPointerDown: n
  };
}
var Gaw = L({
  "useEnhancedClickHandler.mjs"() {
    "use client";

    E();
  }
});
import * as qaw from "./react-runtime/react/esm-index-production.js";
function zaw(t, e) {
  const n = lx((s, o) => {
      (typeof t == "function" ? t() : t) || e(o || (TDe.os.ios ? "touch" : ""));
    }),
    {
      onClick: i,
      onPointerDown: r
    } = Waw(n);
  return qaw.useMemo(() => ({
    onClick: i,
    onPointerDown: r
  }), [i, r]);
}
var Vaw = L({
  "useOpenInteractionType.mjs"() {
    "use client";

    E(), oce(), Gaw(), nJt();
  }
});
import * as Eql from "./react-runtime/react/esm-index-production.js";
import { jsx as Iql, jsxs as Kaw } from "./react-runtime/react/esm-jsx-runtime-production.js";
var xql,
  Yaw = L({
    "PopoverTrigger.mjs"() {
      "use client";

      E(), MKe(), XWl(), MBe(), alv(), tOn(), NKe(), sOn(), lOn(), Uaw(), Cql(), SGl(), sce(), mxs(), Haw(), Vaw(), xql = drw(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            handle: l,
            payload: c,
            openOnHover: u = !1,
            delay: d = llv,
            closeDelay: h = 0,
            id: p,
            ...f
          } = e,
          g = PBe(!0),
          b = uaw(l) ?? g;
        if (!b) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Popover.Trigger> must be either used within a <Popover.Root> component or provided with a handle." : PKe(74));
        const y = wql(p),
          S = b.useState("isTriggerActive", y),
          k = b.useState("floatingRootContext"),
          w = b.useState("isOpenedByTrigger", y),
          T = b.useState("triggerPopupId", y),
          I = Eql.useRef(null),
          {
            registerTrigger: A,
            isMountedByThisTrigger: P
          } = Jow(y, I, b, {
            payload: c,
            disabled: o,
            openOnHover: u,
            closeDelay: h
          }),
          M = b.useState("openChangeReason"),
          N = b.useState("stickIfOpen"),
          O = b.useState("openMethod"),
          U = b.useState("focusManagerModal"),
          j = _aw(k, {
            enabled: !o && u && (O !== "touch" || M !== PR.triggerPress),
            mouseOnly: !0,
            move: !1,
            handleClose: Saw(),
            restMs: d,
            delay: {
              close: h
            },
            triggerElementRef: I,
            isActiveTrigger: S,
            isClosing: () => b.select("transitionStatus") === "ending"
          }),
          $ = qsw(k, {
            stickIfOpen: N
          }),
          H = zaw(() => b.select("open"), re => {
            b.set("openMethod", re);
          }),
          W = b.useState("triggerProps", P),
          {
            getButtonProps: z,
            buttonRef: K
          } = olv({
            disabled: o,
            native: a
          }),
          G = {
            open(re) {
              return re && M === PR.triggerPress ? xrv.open(re) : Irv.open(re);
            }
          },
          {
            preFocusGuardRef: Y,
            handlePreFocusGuardFocus: Q,
            handleFocusTargetFocus: X
          } = $aw(b, I),
          te = DKe("button", e, {
            state: {
              disabled: o,
              open: w
            },
            ref: [K, n, A, I],
            props: [$.reference, j, W, H, {
              [KGl]: "",
              id: y,
              "aria-haspopup": "dialog",
              "aria-expanded": w,
              "aria-controls": T
            }, f, z],
            stateAttributesMapping: G
          }),
          ie = Iql(Eql.Fragment, {
            children: te
          }, y);
        return P && !U ? Kaw(Eql.Fragment, {
          children: [Iql(gRt, {
            ref: Y,
            onFocus: Q
          }), ie, Iql(gRt, {
            ref: b.context.triggerFocusTargetRef,
            onFocus: X
          })]
        }) : ie;
      }), process.env.NODE_ENV !== "production" && (xql.displayName = "PopoverTrigger");
    }
  });
import * as ulv from "./react-runtime/react/esm-index-production.js";
function Xaw() {
  const t = ulv.useContext(wxs);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Popover.Portal> is missing." : PKe(45));
  return t;
}
var wxs,
  dlv = L({
    "PopoverPortalContext.mjs"() {
      "use client";

      E(), MKe(), wxs = ulv.createContext(void 0), process.env.NODE_ENV !== "production" && (wxs.displayName = "PopoverPortalContext");
    }
  });
import * as Qaw from "./react-runtime/react/esm-index-production.js";
import { jsx as hlv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Aql,
  Zaw = L({
    "PopoverPortal.mjs"() {
      "use client";

      E(), lOn(), MBe(), dlv(), Aql = Qaw.forwardRef(function (e, n) {
        const {
          keepMounted: i = !1,
          ...r
        } = e;
        return PBe().useState("mounted") || i ? hlv(wxs.Provider, {
          value: i,
          children: hlv(QGl, {
            ref: n,
            ...r
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (Aql.displayName = "PopoverPortal");
    }
  });
function plv(t) {
  return HGl(19) ? t : t ? "true" : void 0;
}
var mlv = L({
  "inertValue.mjs"() {
    E(), WGl();
  }
});
import * as flv from "./react-runtime/react/esm-index-production.js";
function Rql() {
  const t = flv.useContext(Cxs);
  if (!t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>." : PKe(46));
  return t;
}
var Cxs,
  Txs = L({
    "PopoverPositionerContext.mjs"() {
      "use client";

      E(), MKe(), Cxs = flv.createContext(void 0), process.env.NODE_ENV !== "production" && (Cxs.displayName = "PopoverPositionerContext");
    }
  });
import * as glv from "./react-runtime/react/esm-index-production.js";
function vlv() {
  return glv.useContext(Pql)?.direction ?? "ltr";
}
var Pql,
  _lv = L({
    "DirectionContext.mjs"() {
      "use client";

      E(), Pql = glv.createContext(void 0), process.env.NODE_ENV !== "production" && (Pql.displayName = "DirectionContext");
    }
  }),
  blv,
  ylv,
  Jaw = L({
    "arrow.mjs"() {
      E(), _Rt(), blv = t => ({
        name: "arrow",
        options: t,
        async fn(e) {
          const {
              x: n,
              y: i,
              placement: r,
              rects: s,
              platform: o,
              elements: a,
              middlewareData: l
            } = e,
            {
              element: c,
              padding: u = 0,
              offsetParent: d = "real"
            } = vRt(t, e) || {};
          if (c == null) return {};
          const h = Csv(u),
            p = {
              x: n,
              y: i
            },
            f = CGl(r),
            g = wGl(f),
            _ = await o.getDimensions(c),
            b = f === "y",
            y = b ? "top" : "left",
            S = b ? "bottom" : "right",
            k = b ? "clientHeight" : "clientWidth",
            w = s.reference[g] + s.reference[f] - p[f] - s.floating[g],
            T = p[f] - s.reference[f],
            I = d === "real" ? await o.getOffsetParent?.(c) : a.floating;
          let A = a.floating[k] || s.floating[g];
          (!A || !(await o.isElement?.(I))) && (A = a.floating[k] || s.floating[g]);
          const P = w / 2 - T / 2,
            M = A / 2 - _[g] / 2 - 1,
            N = Math.min(h[y], M),
            O = Math.min(h[S], M),
            U = N,
            j = A - _[g] - O,
            $ = A / 2 - _[g] / 2 + P,
            H = wsv(U, $, j),
            W = !l.arrow && Fut(r) != null && $ !== H && s.reference[g] / 2 - ($ < U ? N : O) - _[g] / 2 < 0,
            z = W ? $ < U ? $ - U : $ - j : 0;
          return {
            [f]: p[f] + z,
            data: {
              [f]: H,
              centerOffset: $ - H - z,
              ...(W && {
                alignmentOffset: z
              })
            },
            reset: W
          };
        }
      }), ylv = (t, e) => {
        const {
          name: n,
          fn: i
        } = blv(t);
        return {
          name: n,
          fn: i,
          options: [t, e]
        };
      };
    }
  }),
  Slv,
  elw = L({
    "hideMiddleware.mjs"() {
      E(), Slv = {
        name: "hide",
        async fn(t) {
          const {
              width: e,
              height: n,
              x: i,
              y: r
            } = t.rects.reference,
            s = e === 0 && n === 0 && i === 0 && r === 0,
            o = await t.platform.detectOverflow(t, {
              elementContext: "reference"
            });
          return {
            data: {
              referenceHidden: o.top - n >= 0 || o.right - e >= 0 || o.bottom - n >= 0 || o.left - e >= 0 || s
            }
          };
        }
      };
    }
  }),
  F5i,
  klv = L({
    "adaptiveOriginConstants.mjs"() {
      E(), F5i = {
        sideX: "left",
        sideY: "top"
      };
    }
  }),
  Mql,
  Dql,
  wlv,
  Clv,
  Tlv,
  Elv,
  Ilv,
  xlv = L({
    "CommonPositionerCssVars.mjs"() {
      E(), Mql = "--available-width", Dql = "--available-height", wlv = "--anchor-width", Clv = "--anchor-height", Tlv = "--transform-origin", Elv = "--positioner-width", Ilv = "--positioner-height";
    }
  });
import * as jut from "./react-runtime/react/esm-index-production.js";
function Alv(t, e, n) {
  const i = t === "inline-start" || t === "inline-end";
  return {
    top: "top",
    right: i ? n ? "inline-start" : "inline-end" : "right",
    bottom: "bottom",
    left: i ? n ? "inline-end" : "inline-start" : "left"
  }[e];
}
function Rlv(t, e, n) {
  const {
    rects: i,
    placement: r
  } = t;
  return {
    side: Alv(e, ZTe(r), n),
    align: Fut(r) || "center",
    anchor: {
      width: i.reference.width,
      height: i.reference.height
    },
    positioner: {
      width: i.floating.width,
      height: i.floating.height
    }
  };
}
function tlw(t) {
  return nlw(t, haw);
}
function nlw(t, e) {
  const {
      anchor: n,
      positionMethod: i = "absolute",
      side: r = "bottom",
      sideOffset: s = 0,
      align: o = "center",
      alignOffset: a = 0,
      collisionBoundary: l,
      collisionPadding: c = 5,
      sticky: u = !1,
      arrowPadding: d = 5,
      disableAnchorTracking: h = !1,
      inline: p,
      keepMounted: f = !1,
      floatingRootContext: g,
      mounted: _,
      collisionAvoidance: b,
      shift: y,
      nodeId: S,
      adaptiveOrigin: k,
      lazyFlip: w = !1,
      externalTree: T
    } = t,
    [I, A] = jut.useState(null);
  !_ && I !== null && A(null);
  const P = b.side || "flip",
    M = b.align || "flip",
    N = b.fallbackAxisSide || "end",
    O = y?.crossAxis ?? !1,
    U = y?.rootBoundary,
    j = typeof n == "function" ? n : void 0,
    $ = lx(j),
    H = j ? $ : n,
    W = Oye(n),
    z = Oye(_),
    G = vlv() === "rtl",
    Y = I || {
      top: "top",
      right: "right",
      bottom: "bottom",
      left: "left",
      "inline-end": G ? "left" : "right",
      "inline-start": G ? "right" : "left"
    }[r],
    Q = o === "center" ? Y : `${Y}-${o}`;
  let X = c;
  typeof X == "number" ? X = {
    top: X,
    right: X,
    bottom: X,
    left: X
  } : X && (X = {
    top: X.top || 0,
    right: X.right || 0,
    bottom: X.bottom || 0,
    left: X.left || 0
  });
  const ee = 1,
    te = r === "bottom" ? ee : 0,
    ie = r === "top" ? ee : 0,
    re = r === "right" ? ee : 0,
    se = r === "left" ? ee : 0,
    oe = {
      boundary: l === "clipping-ancestors" ? "clippingAncestors" : l,
      padding: X
    },
    le = jut.useRef(null),
    ce = Oye(s),
    ae = Oye(a),
    de = typeof s != "function" ? s : 0,
    ue = typeof a != "function" ? a : 0,
    pe = [];
  p && pe.push(p), pe.push(rav(ct => {
    const ht = Rlv(ct, r, G),
      xe = typeof ce.current == "function" ? ce.current(ht) : ce.current,
      lt = typeof ae.current == "function" ? ae.current(ht) : ae.current;
    return {
      mainAxis: xe,
      crossAxis: lt,
      alignmentAxis: lt
    };
  }, [de, ue, G, r]));
  const me = M === "none" && P !== "shift",
    fe = !me && (u || O || P === "shift"),
    be = P === "none" ? null : aav({
      ...oe,
      padding: {
        top: X.top + ee + te,
        right: X.right + ee + se,
        bottom: X.bottom + ee + ie,
        left: X.left + ee + re
      },
      mainAxis: !O && P === "flip",
      crossAxis: M === "flip" ? "alignment" : !1,
      fallbackAxisSideDirection: N
    }),
    ge = me ? null : sav({
      ...oe,
      rootBoundary: U,
      mainAxis: M !== "none",
      crossAxis: fe,
      limiter: u || O ? void 0 : oav(ct => {
        if (!le.current) return {};
        const {
            width: ht,
            height: xe
          } = le.current.getBoundingClientRect(),
          lt = EDe(ZTe(ct.placement)),
          He = lt === "y" ? ht : xe,
          Ne = lt === "y" ? X.left + X.right : X.top + X.bottom;
        return {
          offset: He / 2 + Ne / 2
        };
      })
    }, [oe, u, O, U, X, M]);
  P === "shift" || M === "shift" || o === "center" ? pe.push(ge, be) : pe.push(be, ge), pe.push(lav({
    ...oe,
    apply({
      elements: {
        floating: ct
      },
      availableWidth: ht,
      availableHeight: xe,
      rects: lt
    }) {
      if (!z.current) return;
      const He = ct.style;
      He.setProperty(Nql, `${ht}px`), He.setProperty(Lql, `${xe}px`);
      const Ne = XG(ct).devicePixelRatio || 1,
        {
          x: tt,
          y: ot,
          width: gt,
          height: pt
        } = lt.reference,
        mt = (Math.round((tt + gt) * Ne) - Math.round(tt * Ne)) / Ne,
        bt = (Math.round((ot + pt) * Ne) - Math.round(ot * Ne)) / Ne;
      He.setProperty(wlv, `${mt}px`), He.setProperty(Clv, `${bt}px`);
    }
  }), ylv(ct => ({
    element: le.current || f5(ct.elements.floating).createElement("div"),
    padding: le.current ? d : 0,
    offsetParent: "floating"
  }), [d]), {
    name: "transformOrigin",
    fn(ct) {
      const {
          elements: {
            floating: ht
          },
          middlewareData: xe,
          placement: lt,
          platform: He,
          rects: Ne,
          y: tt
        } = ct,
        ot = ZTe(lt),
        gt = Fut(lt),
        pt = EDe(ot) === "y",
        mt = le.current,
        bt = typeof s == "function" ? s(Rlv(ct, r, G)) : s;
      let It;
      if (!mt && gt && Math.abs(pt ? xe.shift?.x || 0 : xe.shift?.y || 0) <= 1) It = gt === "start" === (pt && He.isRTL?.(ht) === !0) ? "100%" : "0%";else {
        const Tt = pt ? xe.arrow?.x || 0 : xe.arrow?.y || 0,
          Gt = pt ? mt?.clientWidth || 0 : mt?.clientHeight || 0;
        It = `${Tt + Gt / 2}px`;
      }
      let Et = ot === "top" || ot === "left" ? `calc(100% + ${bt}px)` : `${-bt}px`;
      return fe && pt && Math.abs(xe.shift?.y || 0) > bt && (Et = `${Ne.reference.y + Ne.reference.height / 2 - tt}px`), ht.style.setProperty(Tlv, pt ? `${It} ${Et}` : `${Et} ${It}`), {};
    }
  }, Slv, k), sw(() => {
    !_ && g && g.update({
      referenceElement: null,
      floatingElement: null,
      domReferenceElement: null,
      positionReference: null
    });
  }, [_, g]);
  const _e = jut.useMemo(() => ({
      ancestorScroll: !h,
      elementResize: !h && typeof ResizeObserver < "u",
      layoutShift: !h && typeof IntersectionObserver < "u"
    }), [h]),
    {
      refs: Ee,
      elements: ye,
      x: Te,
      y: Ce,
      middlewareData: De,
      update: Re,
      placement: Me,
      context: Fe,
      isPositioned: we,
      floatingStyles: $e
    } = e({
      rootContext: g,
      open: f ? _ : void 0,
      placement: Q,
      middleware: pe,
      strategy: i,
      whileElementsMounted: f ? void 0 : (...ct) => Hov(...ct, _e),
      nodeId: S,
      externalTree: T
    }),
    {
      sideX: Le,
      sideY: qe
    } = De.adaptiveOrigin || F5i,
    Ue = we ? i : "fixed",
    Pe = jut.useMemo(() => {
      let ct;
      return we ? k ? ct = {
        position: Ue,
        [Le]: Te,
        [qe]: Ce
      } : ct = {
        ...$e,
        position: Ue
      } : ct = {
        position: Ue,
        top: 0,
        left: 0
      }, ct[Nql] = "100vw", ct[Lql] = "100vh", we || (ct.opacity = 0), ct;
    }, [k, Ue, Le, Te, qe, Ce, $e, we]),
    Oe = jut.useRef(null);
  sw(() => {
    if (!_) return;
    const ct = W.current,
      ht = typeof ct == "function" ? ct() : ct,
      lt = (Plv(ht) ? ht.current : ht) || null || null;
    lt !== Oe.current && (Ee.setPositionReference(lt), Oe.current = lt);
  }, [_, Ee, H, W]), jut.useEffect(() => {
    if (!_) return;
    const ct = W.current;
    typeof ct != "function" && Plv(ct) && ct.current !== Oe.current && (Ee.setPositionReference(ct.current), Oe.current = ct.current);
  }, [_, Ee, H, W]), jut.useEffect(() => {
    if (f && _ && ye.reference && ye.floating) return Hov(ye.reference, ye.floating, Re, _e);
  }, [f, _, ye, Re, _e]);
  const Je = ZTe(Me),
    it = Alv(r, Je, G),
    rt = Fut(Me) || "center",
    Ke = !!De.hide?.referenceHidden;
  sw(() => {
    w && _ && we && Je !== Y && A(Je);
  }, [w, _, we, Je, Y]);
  const nt = jut.useMemo(() => ({
      position: "absolute",
      top: De.arrow?.y,
      left: De.arrow?.x
    }), [De.arrow]),
    ze = De.arrow?.centerOffset !== 0;
  return jut.useMemo(() => ({
    positionerStyles: Pe,
    arrowStyles: nt,
    arrowRef: le,
    arrowUncentered: ze,
    side: it,
    align: rt,
    physicalSide: Je,
    anchorHidden: Ke,
    refs: Ee,
    context: Fe,
    isPositioned: we,
    update: Re
  }), [Pe, nt, le, ze, it, rt, Je, Ke, Ee, Fe, we, Re]);
}
function Plv(t) {
  return t != null && "current" in t;
}
var Nql,
  Lql,
  ilw = L({
    "useAnchorPositioning.mjs"() {
      "use client";

      E(), _Rt(), QTe(), QV(), vGl(), oce(), lOn(), maw(), _lv(), Jaw(), elw(), klv(), xlv(), Nql = Mql, Lql = Dql;
    }
  });
import * as rlw from "./react-runtime/react/esm-index-production.js";
import { jsx as slw } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Oql,
  olw = L({
    "InternalBackdrop.mjs"() {
      E(), Oql = rlw.forwardRef(function (e, n) {
        const {
          cutout: i,
          ...r
        } = e;
        let s;
        if (i) {
          const o = i.getBoundingClientRect();
          s = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${o.left}px ${o.top}px,${o.left}px ${o.bottom}px,${o.right}px ${o.bottom}px,${o.right}px ${o.top}px,${o.left}px ${o.top}px)`;
        }
        return slw("div", {
          ref: n,
          role: "presentation",
          "data-base-ui-inert": "",
          ...r,
          style: {
            position: "fixed",
            inset: 0,
            userSelect: "none",
            WebkitUserSelect: "none",
            clipPath: s
          }
        });
      }), process.env.NODE_ENV !== "production" && (Oql.displayName = "InternalBackdrop");
    }
  });
function Mlv(t) {
  return t === "starting" ? cov : Jie;
}
var Dlv = L({
  "getDisabledMountTransitionStyles.mjs"() {
    E(), Nye(), sOn();
  }
});
function alw(t, e, {
  styles: n,
  transitionStatus: i,
  props: r,
  refs: s,
  hidden: o,
  inert: a = !1
}) {
  const l = {
    ...n
  };
  return a && (l.pointerEvents = "none"), DKe("div", t, {
    state: e,
    ref: s,
    props: [{
      role: "presentation",
      hidden: o,
      style: l
    }, Mlv(i), r],
    stateAttributesMapping: HIs
  });
}
var llw = L({
  "usePositioner.mjs"() {
    "use client";

    E(), tOn(), NKe(), Dlv();
  }
});
function Exs(t, e) {
  return g5i(t) ? t : e;
}
function Nlv(t, e, n) {
  return /hidden|clip/.test(t.getComputedStyle(Exs(e, n)).overflowY);
}
function clw(t) {
  if (typeof document > "u") return !1;
  const e = f5(t);
  return XG(e).innerWidth - e.documentElement.clientWidth > 0;
}
function ulw(t) {
  if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
  const n = f5(t),
    i = n.documentElement,
    r = n.body,
    s = Exs(i, r),
    o = s.style.overflowY,
    a = i.style.scrollbarGutter;
  i.style.scrollbarGutter = "stable", s.style.overflowY = "scroll";
  const l = s.offsetWidth;
  s.style.overflowY = "hidden";
  const c = s.offsetWidth;
  return s.style.overflowY = o, i.style.scrollbarGutter = a, l === c;
}
function dlw(t) {
  const e = f5(t),
    n = e.documentElement,
    i = e.body,
    r = Exs(n, i),
    s = {
      overflowY: r.style.overflowY,
      overflowX: r.style.overflowX
    };
  return Object.assign(r.style, {
    overflowY: "hidden",
    overflowX: "hidden"
  }), () => {
    Object.assign(r.style, s);
  };
}
function hlw(t) {
  const e = f5(t),
    n = e.documentElement,
    i = e.body,
    r = XG(n);
  let s = 0,
    o = 0,
    a = !1;
  const l = xKe.create();
  if (TDe.engine.webkit && (r.visualViewport?.scale ?? 1) !== 1) return () => {};
  function c() {
    const p = r.getComputedStyle(n),
      f = r.getComputedStyle(i),
      b = (p.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
    s = n.scrollTop, o = n.scrollLeft, Fql = {
      scrollbarGutter: n.style.scrollbarGutter,
      overflowY: n.style.overflowY,
      overflowX: n.style.overflowX
    }, Uql = n.style.scrollBehavior, Bql = {
      position: i.style.position,
      height: i.style.height,
      width: i.style.width,
      boxSizing: i.style.boxSizing,
      overflowY: i.style.overflowY,
      overflowX: i.style.overflowX,
      scrollBehavior: i.style.scrollBehavior
    };
    const y = n.scrollHeight > n.clientHeight,
      S = n.scrollWidth > n.clientWidth,
      k = p.overflowY === "scroll" || f.overflowY === "scroll",
      w = p.overflowX === "scroll" || f.overflowX === "scroll",
      T = Math.max(0, r.innerWidth - i.clientWidth),
      I = Math.max(0, r.innerHeight - i.clientHeight),
      A = parseFloat(f.marginTop) + parseFloat(f.marginBottom),
      P = parseFloat(f.marginLeft) + parseFloat(f.marginRight),
      M = Exs(n, i);
    if (a = ulw(t), a) {
      n.style.scrollbarGutter = b, M.style.overflowY = "hidden", M.style.overflowX = "hidden";
      return;
    }
    Object.assign(n.style, {
      scrollbarGutter: b,
      overflowY: "hidden",
      overflowX: "hidden"
    }), (y || k) && (n.style.overflowY = "scroll"), (S || w) && (n.style.overflowX = "scroll"), Object.assign(i.style, {
      position: "relative",
      height: A || I ? `calc(100dvh - ${A + I}px)` : "100dvh",
      width: P || T ? `calc(100vw - ${P + T}px)` : "100vw",
      boxSizing: "border-box",
      overflowY: "hidden",
      overflowX: "hidden",
      scrollBehavior: "unset"
    }), i.scrollTop = s, i.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset";
  }
  function u() {
    Object.assign(n.style, Fql), Object.assign(i.style, Bql), a || (n.scrollTop = s, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = Uql);
  }
  function d() {
    u(), l.request(c);
  }
  c();
  const h = MR(r, "resize", d);
  return () => {
    l.cancel(), u(), typeof r.removeEventListener == "function" && h();
  };
}
function plw(t = !0, e = null) {
  sw(() => {
    if (t) return Olv.acquire(e);
  }, [t, e]);
}
var Fql,
  Bql,
  Uql,
  Llv,
  Olv,
  mlw = L({
    "useScrollLock.mjs"() {
      "use client";

      E(), bU(), iJt(), nJt(), QTe(), QV(), Put(), Out(), Fql = {}, Bql = {}, Uql = "", Llv = class {
        lockCount = 0;
        restore = null;
        timeoutLock = IKe.create();
        timeoutUnlock = IKe.create();
        acquire(t) {
          return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(t)), this.release;
        }
        release = () => {
          this.lockCount -= 1, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
        };
        unlock = () => {
          this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
        };
        lock(t) {
          if (this.lockCount === 0 || this.restore !== null) return;
          const e = f5(t),
            n = e.documentElement,
            i = e.body,
            r = XG(n);
          if (Nlv(r, n, i)) {
            const o = new r.MutationObserver(() => {
                Nlv(r, n, i) || (o.disconnect(), this.restore = null, this.lock(t));
              }),
              a = {
                attributes: !0
              };
            o.observe(n, a), o.observe(i, a), this.restore = () => o.disconnect();
            return;
          }
          const s = TDe.os.ios || !clw(t);
          this.restore = s ? dlw(t) : hlw(t);
        }
      }, Olv = new Llv();
    }
  });
import * as flw from "./react-runtime/react/esm-index-production.js";
function glw(t, e, n, i) {
  const [r, s] = flw.useState(!1);
  sw(() => {
    if (!t || !e || n == null) {
      s(!1);
      return;
    }
    const o = f5(n).documentElement.clientWidth,
      a = n.offsetWidth;
    s(o > 0 && a > 0 && a >= o - Flv);
  }, [t, e, n]), plw(t && (!e || r), i);
}
var Flv,
  vlw = L({
    "useAnchoredPopupScrollLock.mjs"() {
      "use client";

      E(), QTe(), mlw(), QV(), Flv = 20;
    }
  });
import * as Blv from "./react-runtime/react/esm-index-production.js";
import { jsx as Ulv, jsxs as _lw } from "./react-runtime/react/esm-jsx-runtime-production.js";
var jql,
  blw = L({
    "PopoverPositioner.mjs"() {
      "use client";

      E(), mlv(), QV(), lOn(), MBe(), Txs(), ilw(), dlv(), olw(), sce(), sOn(), dxs(), llw(), vlw(), jql = Blv.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            anchor: o,
            positionMethod: a,
            side: l,
            align: c,
            sideOffset: u,
            alignOffset: d,
            collisionBoundary: h = "clipping-ancestors",
            collisionPadding: p,
            arrowPadding: f,
            sticky: g,
            disableAnchorTracking: _ = !1,
            collisionAvoidance: b = hov,
            ...y
          } = e,
          S = PBe(),
          k = Xaw(),
          w = Fsw(),
          T = S.useState("floatingRootContext"),
          I = S.useState("mounted"),
          A = S.useState("open"),
          P = S.useState("openChangeReason"),
          M = S.useState("activeTriggerElement"),
          N = S.useState("modal"),
          O = S.useState("openMethod"),
          U = S.useState("positionerElement"),
          j = S.useState("instantType"),
          $ = S.useState("transitionStatus"),
          H = S.useState("adaptiveOrigin"),
          W = Blv.useRef(null),
          z = uxs(U),
          K = tlw({
            anchor: o,
            floatingRootContext: T,
            positionMethod: a,
            mounted: I,
            side: l,
            sideOffset: u,
            align: c,
            alignOffset: d,
            arrowPadding: f,
            collisionBoundary: h,
            collisionPadding: p,
            sticky: g,
            disableAnchorTracking: _,
            keepMounted: k,
            nodeId: w,
            collisionAvoidance: b,
            adaptiveOrigin: H
          }),
          G = T.useState("domReferenceElement");
        sw(() => {
          const te = G,
            ie = W.current;
          if (te && (W.current = te), ie && te && te !== ie) {
            S.set("instantType", void 0);
            const re = new AbortController();
            return z(() => {
              S.set("instantType", "trigger-change");
            }, re.signal), () => {
              re.abort();
            };
          }
        }, [G, z, S]);
        const Y = N === !0 && P !== PR.triggerHover;
        glw(A && Y, O === "touch", U, M);
        const Q = S.useStateSetter("positionerElement"),
          X = {
            open: A,
            side: K.side,
            align: K.align,
            anchorHidden: K.anchorHidden,
            instant: j
          },
          ee = alw(e, X, {
            styles: K.positionerStyles,
            transitionStatus: $,
            props: y,
            refs: [n, Q],
            hidden: !I,
            inert: !A
          });
        return _lw(Cxs.Provider, {
          value: K,
          children: [I && Y && Ulv(Oql, {
            inert: plv(!A),
            cutout: M
          }), Ulv(Bsw, {
            id: w,
            children: ee
          })]
        });
      }), process.env.NODE_ENV !== "production" && (jql.displayName = "PopoverPositioner");
    }
  }),
  jlv,
  $lv,
  Hlv,
  Wlv,
  Glv,
  qlv,
  zlv,
  ylw = L({
    "composite.mjs"() {
      E(), bU(), jlv = "ArrowUp", $lv = "ArrowDown", Hlv = "ArrowLeft", Wlv = "ArrowRight", Glv = "Home", qlv = "End", zlv = new Set([jlv, $lv, Hlv, Wlv, Glv, qlv]);
    }
  });
import * as Vlv from "./react-runtime/react/esm-index-production.js";
function Slw(t) {
  const e = Vlv.useContext($ql);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>." : PKe(69));
  return e;
}
var $ql,
  klw = L({
    "ToolbarRootContext.mjs"() {
      "use client";

      E(), MKe(), $ql = Vlv.createContext(void 0), process.env.NODE_ENV !== "production" && ($ql.displayName = "ToolbarRootContext");
    }
  });
import * as Ixs from "./react-runtime/react/esm-index-production.js";
function wlw() {
  const [t, e] = Ixs.useState(0),
    n = lx(() => (e(r => r + 1), () => {
      e(r => Math.max(0, r - 1));
    }));
  return {
    context: Ixs.useMemo(() => ({
      register: n
    }), [n]),
    hasClosePart: t > 0
  };
}
function Clw() {
  const t = Ixs.useContext(xxs);
  sw(() => t?.register(), [t]);
}
var xxs,
  Klv = L({
    "closePart.mjs"() {
      "use client";

      E(), QV(), oce(), xxs = Ixs.createContext(void 0), process.env.NODE_ENV !== "production" && (xxs.displayName = "ClosePartContext");
    }
  });
import * as Tlw from "./react-runtime/react/esm-index-production.js";
import { jsx as Ylv } from "./react-runtime/react/esm-jsx-runtime-production.js";