var M9s,
  fyv = W({
    "ComboboxTrigger.js"() {
      I(), ay(), lF(), O6(), mp(), nte(), pfu(), mG(), QY(), DSs(), Zy(), Y6e(), pwl(), C9s(), lRn(), ySs(), i_(), L_t(), P$(), eX(), fN(), M9s = yfu.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            nativeButton: s = !0,
            disabled: o = !1,
            id: a,
            style: c,
            ...l
          } = t,
          {
            state: u,
            disabled: h,
            setTouched: p,
            setFocused: g,
            validationMode: f,
            validation: v
          } = nq(),
          {
            labelId: b
          } = ZY(),
          y = Gde(),
          w = y.useState("selectionMode"),
          E = y.useState("disabled"),
          x = y.useState("readOnly"),
          A = y.useState("required"),
          M = y.useState("positionerElement"),
          D = y.useState("listElement"),
          L = y.useState("popupId"),
          O = y.useState("triggerProps"),
          F = y.useState("inputInsidePopup"),
          H = y.useState("id"),
          B = y.useState("labelId"),
          G = y.useState("open"),
          j = y.useState("selectedValue"),
          q = y.useState("activeIndex"),
          z = y.useState("selectedIndex"),
          Y = y.useState("hasSelectedValue"),
          Z = f9i(),
          X = ofu(),
          K = tL(),
          Q = h || E || o,
          te = E9i(),
          ee = vfu(y);
        K6e({
          id: F ? a : void 0
        });
        const ne = F ? a ?? H : a,
          oe = hwl(b, B);
        let ce;
        G && F ? ce = L ?? cfu(H) : G && (ce = D?.id);
        const le = yfu.useRef("");
        function ue(Re) {
          le.current = Re.pointerType;
        }
        const {
            reference: de
          } = bSs(Z, {
            enabled: !G && !x && !E && w === "single",
            listRef: y.context.labelsRef,
            activeIndex: q,
            selectedIndex: z,
            onMatch(Re) {
              const Ne = y.context.valuesRef.current[Re];
              Ne !== void 0 && y.context.setSelectedValue(Ne, ih(nL));
            }
          }),
          {
            reference: pe
          } = P_t(Z, {
            enabled: !E,
            event: "mousedown"
          }),
          {
            buttonRef: fe,
            getButtonProps: me
          } = D$({
            native: s,
            disabled: Q
          }),
          Ce = {
            ...u,
            readOnly: x,
            open: G,
            disabled: Q,
            popupSide: ee,
            listEmpty: te,
            placeholder: w === "none" ? !1 : !Y
          },
          ye = Dl(Re => {
            y.set("triggerElement", Re);
          });
        return pp("button", t, {
          ref: [n, fe, ye],
          state: Ce,
          props: [O, pe, de, {
            id: ne,
            tabIndex: F ? 0 : -1,
            role: F ? "combobox" : void 0,
            "aria-expanded": G,
            "aria-haspopup": F ? "dialog" : "listbox",
            "aria-controls": ce,
            "aria-required": F && A || void 0,
            "aria-readonly": F && x || void 0,
            "aria-labelledby": oe,
            onPointerDown: ue,
            onPointerEnter: ue,
            onFocus() {
              g(!0), !Q && K.start(0, y.context.forceMount);
            },
            onBlur(Re) {
              if (!Gm(M, Re.relatedTarget) && (p(!0), g(!1), f === "onBlur")) {
                const Ne = w === "none" ? X : j;
                v.commit(Ne);
              }
            },
            onMouseDown(Re) {
              if (Q || (F || Z.set("domReferenceElement", Re.currentTarget), y.context.forceMount(), le.current !== "touch" && (y.context.inputRef.current?.focus(), F || Re.preventDefault()), G)) return;
              const Ne = $k(Re.currentTarget);
              function Ke(qe) {
                const je = y.state.triggerElement;
                if (!je) return;
                const it = cF(qe),
                  Ge = y.state.positionerElement,
                  Xe = y.state.listElement;
                Gm(je, it) || Gm(Ge, it) || Gm(Xe, it) || MSs(qe, je) || y.context.setOpen(!1, ih(I0n, qe));
              }
              F && Ne.addEventListener("mouseup", Ke, {
                once: !0
              });
            },
            onKeyDown(Re) {
              (Re.key === "ArrowDown" || Re.key === "ArrowUp") && (t8(Re), y.context.setOpen(!0, ih(o4t, Re.nativeEvent)), y.context.inputRef.current?.focus());
            }
          }, v.getValidationProps(Q, l), me],
          stateAttributesMapping: I9s
        });
      }), process.env.NODE_ENV !== "production" && (M9s.displayName = "ComboboxTrigger");
    }
  });
import * as D9s from "./react-runtime/react/esm-index-production.js";
import { jsx as vyv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _yv() {
  return D9s.useContext(I9i);
}
function byv(e) {
  const {
      children: t,
      items: n
    } = e,
    i = D9s.useMemo(() => ({
      items: n
    }), [n]);
  return vyv(I9i.Provider, {
    value: i,
    children: t
  });
}
var I9i,
  Sfu = W({
    "GroupCollectionContext.js"() {
      I(), I9i = D9s.createContext(null), process.env.NODE_ENV !== "production" && (I9i.displayName = "GroupCollectionContext");
    }
  });
import * as yyv from "./react-runtime/react/esm-index-production.js";
import { jsx as Syv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uRn(e) {
  const {
      children: t
    } = e,
    {
      filteredItems: n
    } = o$t(),
    i = _yv(),
    r = i ? i.items : n;
  return Syv(yyv.Fragment, {
    children: r.map(t)
  });
}
var kfu = W({
  "ComboboxCollection.js"() {
    I(), nte(), Sfu();
  }
});
import * as wfu from "./react-runtime/react/esm-index-production.js";
import { jsx as Cfu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var P9s,
  kyv = W({
    "ComboboxList.js"() {
      I(), ay(), mp(), nte(), C9i(), kfu(), d1n(), lRn(), eX(), P9s = wfu.forwardRef(function (t, n) {
        var i;
        const {
            render: r,
            className: s,
            style: o,
            children: a,
            ...c
          } = t,
          l = Gde(),
          u = f9i(),
          h = !!A9s(!0),
          {
            filteredItems: p,
            hasItems: g
          } = o$t(),
          f = l.useState("selectionMode"),
          v = l.useState("grid"),
          b = l.useState("readOnly"),
          y = l.useState("listProps"),
          w = l.useState("virtualized"),
          E = l.useState("forceMounted"),
          x = f === "multiple",
          A = p.length === 0,
          M = Dl(G => {
            l.set("positionerElement", G);
          }),
          D = Dl(G => {
            l.set("listElement", G);
          }),
          L = wfu.useMemo(() => typeof a == "function" ? i || (i = Cfu(uRn, {
            children: a
          })) : a, [a]),
          O = {
            empty: A
          },
          F = u.useState("floatingId"),
          H = pp("div", t, {
            state: O,
            ref: [n, D, h ? null : M],
            props: [y, {
              children: L,
              tabIndex: -1,
              id: F,
              role: v ? "grid" : "listbox",
              "aria-multiselectable": x ? "true" : void 0,
              "aria-readonly": !v && b ? !0 : void 0,
              onKeyDown(G) {
                if (!(l.state.disabled || l.state.readOnly) && G.key === "Enter") {
                  const j = l.state.activeIndex;
                  if (j == null) return;
                  t8(G), _fu(l, j, G.nativeEvent);
                }
              },
              onKeyDownCapture() {
                l.context.keyboardActiveRef.current = !0;
              },
              onPointerMoveCapture() {
                l.context.keyboardActiveRef.current = !1;
              }
            }, c]
          });
        if (w) return H;
        const B = g && !E ? void 0 : l.context.labelsRef;
        return Cfu(u1n, {
          elementsRef: l.context.listRef,
          labelsRef: B,
          children: H
        });
      }), process.env.NODE_ENV !== "production" && (P9s.displayName = "ComboboxList");
    }
  });
import * as Tfu from "./react-runtime/react/esm-index-production.js";
function wyv(e) {
  const t = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  let n = null;
  for (; t.nextNode();) {
    const i = t.currentNode;
    i.nodeValue !== "" && (n = i);
  }
  return n;
}
function Efu() {
  const e = tL(),
    t = Tfu.useRef(null);
  return Tfu.useEffect(() => {
    if (S_t) return;
    const n = t.current;
    if (n == null) return;
    const i = wyv(n);
    if (i == null) return;
    const r = i.data,
      s = `${r}${Ifu}`;
    return i.nodeValue = s, e.start(xfu, () => {
      i.nodeValue === s && (i.nodeValue = r);
    }), () => {
      e.clear(), i.nodeValue === s && (i.nodeValue = r);
    };
  }, [t, e]), t;
}
var Ifu,
  xfu,
  Afu = W({
    "useInitialLiveRegionTextMutation.js"() {
      I(), lF(), X6e(), Ifu = "\u2060", xfu = 200;
    }
  });
import * as Cyv from "./react-runtime/react/esm-index-production.js";
var L9s,
  Tyv = W({
    "ComboboxStatus.js"() {
      I(), mp(), Afu(), L9s = Cyv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            ...a
          } = t,
          c = Efu();
        return pp("div", t, {
          ref: [n, c],
          props: [{
            children: o,
            role: "status",
            "aria-live": "polite",
            "aria-atomic": !0
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (L9s.displayName = "ComboboxStatus");
    }
  });
import * as Rfu from "./react-runtime/react/esm-index-production.js";
function Eyv() {
  const e = Rfu.useContext(x9i);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Combobox.Portal> is missing." : G_(20));
  return e;
}
var x9i,
  Mfu = W({
    "ComboboxPortalContext.js"() {
      I(), Ey(), x9i = Rfu.createContext(void 0), process.env.NODE_ENV !== "production" && (x9i.displayName = "ComboboxPortalContext");
    }
  });
import * as Iyv from "./react-runtime/react/esm-index-production.js";
import { jsx as Dfu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var N9s,
  xyv = W({
    "ComboboxPortal.js"() {
      I(), nte(), Mfu(), D_t(), N9s = Iyv.forwardRef(function (t, n) {
        const {
            keepMounted: i = !1,
            ...r
          } = t,
          s = Gde(),
          o = s.useState("mounted"),
          a = s.useState("forceMounted");
        return o || i || a ? Dfu(x9i.Provider, {
          value: i,
          children: Dfu(M_t, {
            ref: n,
            ...r
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (N9s.displayName = "ComboboxPortal");
    }
  });
import * as Ayv from "./react-runtime/react/esm-index-production.js";
var Pfu,
  O9s,
  Ryv = W({
    "ComboboxBackdrop.js"() {
      I(), nte(), F6(), JY(), mp(), Pfu = {
        ...SZe,
        ...tq
      }, O9s = Ayv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          a = Gde(),
          c = a.useState("open"),
          l = a.useState("mounted"),
          u = a.useState("transitionStatus");
        return pp("div", t, {
          state: {
            open: c,
            transitionStatus: u
          },
          ref: n,
          stateAttributesMapping: Pfu,
          props: [{
            role: "presentation",
            hidden: !l,
            style: {
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (O9s.displayName = "ComboboxBackdrop");
    }
  });
import * as Myv from "./react-runtime/react/esm-index-production.js";
import { jsxs as Dyv, jsx as Pyv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var F9s,
  Lyv = W({
    "ComboboxPositioner.js"() {
      I(), of(), ay(), _4t(), nte(), C9i(), lRn(), S4t(), Mfu(), Lse(), h1n(), w4t(), FRi(), F9s = Myv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            anchor: s,
            positionMethod: o,
            side: a,
            align: c,
            sideOffset: l,
            alignOffset: u,
            collisionBoundary: h = "clipping-ancestors",
            collisionPadding: p,
            arrowPadding: g,
            sticky: f,
            disableAnchorTracking: v = !1,
            collisionAvoidance: b = jAi,
            style: y,
            ...w
          } = t,
          E = Gde(),
          x = f9i(),
          A = Eyv(),
          M = E.useState("modal"),
          D = E.useState("open"),
          L = E.useState("mounted"),
          O = E.useState("openMethod"),
          F = E.useState("positionerElement"),
          H = E.useState("triggerElement"),
          B = E.useState("inputElement"),
          G = E.useState("inputGroupElement"),
          j = E.useState("inputInsidePopup"),
          q = E.useState("transitionStatus"),
          z = E9i(),
          Z = y4t({
            anchor: s ?? (j ? H : G ?? B),
            floatingRootContext: x,
            positionMethod: o,
            mounted: L,
            side: a,
            sideOffset: l,
            align: c,
            alignOffset: u,
            arrowPadding: g,
            collisionBoundary: h,
            collisionPadding: p,
            sticky: f,
            disableAnchorTracking: v,
            keepMounted: A,
            collisionAvoidance: b,
            lazyFlip: !0
          });
        ORi(D && M, O === "touch", F, H);
        const X = {
          open: D,
          side: Z.side,
          align: Z.align,
          anchorHidden: Z.anchorHidden,
          empty: z
        };
        Bl(() => {
          E.set("popupSide", Z.side);
        }, [E, Z.side]);
        const K = Dl(te => {
            E.set("positionerElement", te);
          }),
          Q = k4t(t, X, {
            styles: Z.positionerStyles,
            transitionStatus: q,
            props: w,
            refs: [n, K],
            hidden: !L,
            inert: !D
          });
        return Dyv(w9i.Provider, {
          value: Z,
          children: [L && M && Pyv(H_t, {
            inert: v4t(!D),
            cutout: G ?? B ?? H
          }), Q]
        });
      }), process.env.NODE_ENV !== "production" && (F9s.displayName = "ComboboxPositioner");
    }
  });
import * as Lfu from "./react-runtime/react/esm-index-production.js";
import { jsx as Nfu, jsxs as Nyv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ofu,
  A9i,
  Ffu = W({
    "ComboboxPopup.js"() {
      I(), of(), mp(), nte(), F6(), C9i(), pG(), JY(), G_t(), ffu(), C9s(), lRn(), fN(), P0n(), Ofu = {
        ...SZe,
        ...tq
      }, A9i = Lfu.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            initialFocus: o,
            finalFocus: a,
            ...c
          } = t,
          l = Gde(),
          u = A9s(),
          h = f9i(),
          p = l.useState("mounted"),
          g = l.useState("open"),
          f = l.useState("openMethod"),
          v = l.useState("popupProps"),
          b = l.useState("transitionStatus"),
          y = l.useState("inputInsidePopup"),
          w = l.useState("inputElement"),
          E = l.useState("modal"),
          x = l.useState("id"),
          A = E9i(),
          M = c.id ?? (y ? cfu(x) : void 0);
        Bl(() => (l.set("popupId", l.context.popupRef.current?.id || M), () => {
          l.set("popupId", void 0);
        }), [l, M]), hG({
          open: g,
          ref: l.context.popupRef,
          onComplete() {
            g && l.context.onOpenChangeComplete(!0);
          }
        });
        const D = {
            open: g,
            side: u.side,
            align: u.align,
            anchorHidden: u.anchorHidden,
            transitionStatus: b,
            empty: A
          },
          L = pp("div", t, {
            state: D,
            ref: [n, l.context.popupRef],
            props: [v, {
              id: M,
              role: y ? "dialog" : "presentation",
              onFocus(G) {
                const j = cF(G.nativeEvent);
                f !== "touch" && (Gm(l.state.listElement, j) || j === G.currentTarget) && l.context.inputRef.current?.focus();
              }
            }, W_t(b), c],
            stateAttributesMapping: Ofu
          }),
          F = o === void 0 ? y ? G => G === "touch" ? l.context.popupRef.current : w : !1 : o;
        let H;
        a != null ? H = a : H = y ? void 0 : !1;
        const B = !y || E;
        return Nfu(D0n, {
          context: h,
          disabled: !p,
          modal: B,
          openInteractionType: f,
          initialFocus: F,
          returnFocus: H,
          getInsideElements: () => [l.context.startDismissRef.current, l.context.endDismissRef.current],
          children: Nyv(Lfu.Fragment, {
            children: [L, B && Nfu(T9i, {
              ref: l.context.endDismissRef
            })]
          })
        });
      }), process.env.NODE_ENV !== "production" && (A9i.displayName = "ComboboxPopup");
    }
  });
import * as Bfu from "./react-runtime/react/esm-index-production.js";
function Oyv() {
  const e = Bfu.useContext(R9i);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxGroupContext is missing. ComboboxGroup parts must be placed within <Combobox.Group>." : G_(18));
  return e;
}
var R9i,
  Ufu = W({
    "ComboboxGroupContext.js"() {
      I(), Ey(), R9i = Bfu.createContext(void 0), process.env.NODE_ENV !== "production" && (R9i.displayName = "ComboboxGroupContext");
    }
  });
import * as B9s from "./react-runtime/react/esm-index-production.js";
import { jsx as $fu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var c$t,
  Hfu = W({
    "ComboboxGroup.js"() {
      I(), mp(), Ufu(), Sfu(), nte(), c$t = B9s.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            items: o,
            ...a
          } = t,
          l = Gde().useState("grid"),
          [u, h] = B9s.useState(),
          p = B9s.useMemo(() => ({
            labelId: u,
            setLabelId: h,
            items: o
          }), [u, h, o]),
          g = pp("div", t, {
            ref: n,
            props: [{
              role: l ? "rowgroup" : "group",
              "aria-labelledby": u
            }, a]
          }),
          f = $fu(R9i.Provider, {
            value: p,
            children: g
          });
        return o ? $fu(byv, {
          items: o,
          children: f
        }) : f;
      }), process.env.NODE_ENV !== "production" && (c$t.displayName = "ComboboxGroup");
    }
  });
import * as Fyv from "./react-runtime/react/esm-index-production.js";
var M9i,
  Wfu = W({
    "ComboboxGroupLabel.js"() {
      I(), of(), TR(), Ufu(), mp(), M9i = Fyv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = t,
          {
            setLabelId: c
          } = Oyv(),
          l = CR(o);
        return Bl(() => (c(l), () => {
          c(h => h === l ? void 0 : h);
        }), [l, c]), pp("div", t, {
          ref: n,
          props: [{
            id: l,
            "aria-hidden": !0
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (M9i.displayName = "ComboboxGroupLabel");
    }
  });
import * as Gfu from "./react-runtime/react/esm-index-production.js";
function jfu() {
  const e = Gfu.useContext(D9i);
  if (!e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxItemContext is missing. ComboboxItem parts must be placed within <Combobox.Item>." : G_(19));
  return e;
}
var D9i,
  Vfu = W({
    "ComboboxItemContext.js"() {
      I(), Ey(), D9i = Gfu.createContext(void 0), process.env.NODE_ENV !== "production" && (D9i.displayName = "ComboboxItemContext");
    }
  });
import * as qfu from "./react-runtime/react/esm-index-production.js";
function Byv() {
  return qfu.useContext(U9s);
}
var U9s,
  Uyv = W({
    "ComboboxRowContext.js"() {
      I(), U9s = qfu.createContext(!1), process.env.NODE_ENV !== "production" && (U9s.displayName = "ComboboxRowContext");
    }
  });
import * as dRn from "./react-runtime/react/esm-index-production.js";
import * as $yv from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as P9i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zfu(e) {
  const {
      componentProps: t,
      forwardedRef: n,
      virtualized: i,
      indexFromFilter: r
    } = e,
    {
      render: s,
      className: o,
      style: a,
      value: c = null,
      index: l,
      disabled: u = !1,
      nativeButton: h = !1,
      ...p
    } = t,
    g = dRn.useRef(null),
    f = c4e({
      guess: !0,
      index: l,
      textRef: g
    }),
    v = Gde(),
    b = Byv(),
    y = Vbv(),
    w = v.useState("selectionMode"),
    E = v.useState("disabled"),
    x = v.useState("readOnly"),
    A = v.useState("isItemEqualToValue"),
    M = E || u,
    D = w !== "none",
    L = l ?? r ?? f.index,
    O = L !== -1,
    F = v.useState("id"),
    H = v.useState("isActive", L),
    B = v.useState("isSelected", c),
    G = v.useState("itemProps"),
    j = dRn.useRef(null),
    q = F != null && O ? `${F}-${L}` : void 0,
    z = B && D;
  Bl(() => {
    if (!(O && (i || l != null))) return;
    const oe = v.context.listRef.current;
    return oe[L] = j.current, () => {
      delete oe[L];
    };
  }, [O, i, L, l, v]), Bl(() => {
    if (!O || y) return;
    const ne = v.context.valuesRef.current;
    return ne[L] = c, () => {
      delete ne[L];
    };
  }, [O, y, L, c, v]), Bl(() => {
    if (!O || y) return;
    const ne = v.state.selectedValue;
    let oe = v.state.selectedIndex;
    v.state.selectionMode === "multiple" && Array.isArray(ne) ? oe = rwl(L, c, v.context.valuesRef.current, ne, A, oe) : l_e(c, ne, A) && (oe = L), v.set("selectedIndex", oe);
  }, [O, y, v, L, c, A]);
  const {
      getButtonProps: Y,
      buttonRef: Z
    } = D$({
      disabled: M,
      focusableWhenDisabled: !0,
      native: h,
      composite: !0
    }),
    X = {
      disabled: M,
      selected: z,
      highlighted: H
    };
  function K(ne) {
    function oe() {
      v.context.handleSelection(ne, c);
    }
    v.state.submitOnItemClick ? ($yv.flushSync(oe), v.context.requestSubmit()) : oe();
  }
  const Q = {
      id: q,
      role: b ? "gridcell" : "option",
      "aria-selected": D ? z : void 0,
      tabIndex: void 0,
      onPointerDownCapture(ne) {
        ne.isPrimary && (v.context.pointerDownItemRef.current = ne.currentTarget), ne.preventDefault();
      },
      onMouseDown(ne) {
        ne.preventDefault();
      },
      onClick(ne) {
        M || x || K(ne.nativeEvent);
      },
      onMouseUp(ne) {
        const oe = v.context.pointerDownItemRef.current === ne.currentTarget;
        v.context.pointerDownItemRef.current = null, !(M || x || ne.button !== 0 || oe || !H) && K(ne.nativeEvent);
      }
    },
    te = pp("div", t, {
      ref: [Z, n, f.ref, j],
      state: X,
      props: [G, Q, p, Y]
    }),
    ee = dRn.useMemo(() => ({
      selected: z,
      textRef: g
    }), [z, g]);
  return P9i(D9i.Provider, {
    value: ee,
    children: te
  });
}
function Hyv(e) {
  const {
      componentProps: t,
      forwardedRef: n
    } = e,
    r = Gde().useState("isItemEqualToValue"),
    {
      flatFilteredValues: s
    } = o$t(),
    o = t.value ?? null,
    a = g4t(s, o, r);
  return P9i(zfu, {
    componentProps: t,
    forwardedRef: n,
    virtualized: !0,
    indexFromFilter: a
  });
}
var $9s,
  Wyv = W({
    "ComboboxItem.js"() {
      I(), of(), nte(), l4e(), mp(), Vfu(), Uyv(), PZe(), P$(), $9s = dRn.memo(dRn.forwardRef(function (t, n) {
        const r = Gde().useState("virtualized");
        return r && t.index == null ? P9i(Hyv, {
          componentProps: t,
          forwardedRef: n
        }) : P9i(zfu, {
          componentProps: t,
          forwardedRef: n,
          virtualized: r,
          indexFromFilter: void 0
        });
      })), process.env.NODE_ENV !== "production" && ($9s.displayName = "ComboboxItem");
    }
  });
import * as L9i from "./react-runtime/react/esm-index-production.js";
import { jsx as Gyv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var N9i,
  H9s,
  jyv = W({
    "ComboboxItemIndicator.js"() {
      I(), Vfu(), a_e(), pG(), mp(), JY(), N9i = L9i.forwardRef(function (t, n) {
        const {
          selected: i
        } = jfu();
        return t.keepMounted || i ? Gyv(H9s, {
          ...t,
          ref: n
        }) : null;
      }), process.env.NODE_ENV !== "production" && (N9i.displayName = "ComboboxItemIndicator"), H9s = L9i.memo(L9i.forwardRef((e, t) => {
        const {
            render: n,
            className: i,
            style: r,
            keepMounted: s,
            ...o
          } = e,
          {
            selected: a
          } = jfu(),
          c = L9i.useRef(null),
          {
            transitionStatus: l,
            setMounted: u
          } = o_e(a),
          p = pp("span", e, {
            ref: [t, c],
            state: {
              selected: a,
              transitionStatus: l
            },
            props: [{
              "aria-hidden": !0,
              children: "\u2714\uFE0F"
            }, o],
            stateAttributesMapping: tq
          });
        return hG({
          batch: !0,
          enabled: !a,
          open: a,
          ref: c,
          onComplete() {
            a || u(!1);
          }
        }), p;
      })), process.env.NODE_ENV !== "production" && (H9s.displayName = "Inner");
    }
  });
import * as Vyv from "./react-runtime/react/esm-index-production.js";
var W9s,
  qyv = W({
    "ComboboxEmpty.js"() {
      I(), mp(), nte(), Afu(), W9s = Vyv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            ...a
          } = t,
          {
            filteredItems: c
          } = o$t(),
          l = Gde(),
          u = Efu(),
          h = c.length === 0 ? o : null;
        return pp("div", t, {
          ref: [n, l.context.emptyRef, u],
          props: [{
            children: h,
            role: "status",
            "aria-live": "polite",
            "aria-atomic": !0
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (W9s.displayName = "ComboboxEmpty");
    }
  });
function O9i() {
  return o$t().filteredItems;
}
var zyv = W({
  "useFilteredItems.js"() {
    I(), nte();
  }
});
function l$t(e, t, n) {
  let i = n.initialDeps ?? [],
    r,
    s = !0;
  function o() {
    var a, c, l;
    let u;
    n.key && (a = n.debug) != null && a.call(n) && (u = Date.now());
    const h = e();
    if (!(h.length !== i.length || h.some((f, v) => i[v] !== f))) return r;
    i = h;
    let g;
    if (n.key && (c = n.debug) != null && c.call(n) && (g = Date.now()), r = t(...h), n.key && (l = n.debug) != null && l.call(n)) {
      const f = Math.round((Date.now() - u) * 100) / 100,
        v = Math.round((Date.now() - g) * 100) / 100,
        b = v / 16,
        y = (w, E) => {
          for (w = String(w); w.length < E;) w = " " + w;
          return w;
        };
      console.info(`%c\u23F1 ${y(v, 5)} /${y(f, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * b, 120))}deg 100% 31%);`, n?.key);
    }
    return n?.onChange && !(s && n.skipInitialOnChange) && n.onChange(r), s = !1, r;
  }
  return o.updateDeps = a => {
    i = a;
  }, o;
}
function Kfu(e, t) {
  if (e === void 0) throw new Error(`Unexpected undefined${t ? `: ${t}` : ""}`);
  return e;
}
var Yfu,
  Xfu,
  Kyv = W({
    "utils.js"() {
      I(), Yfu = (e, t) => Math.abs(e - t) < 1.01, Xfu = (e, t, n) => {
        let i;
        return function (...r) {
          e.clearTimeout(i), i = e.setTimeout(() => t.apply(this, r), n);
        };
      };
    }
  });
function Yyv({
  measurements: e,
  outerSize: t,
  scrollOffset: n,
  lanes: i
}) {
  const r = e.length - 1,
    s = c => e[c].start;
  if (e.length <= i) return {
    startIndex: 0,
    endIndex: r
  };
  let o = q9s(0, r, s, n),
    a = o;
  if (i === 1) for (; a < r && e[a].end < n + t;) a++;else if (i > 1) {
    const c = Array(i).fill(0);
    for (; a < r && c.some(u => u < n + t);) {
      const u = e[a];
      c[u.lane] = u.end, a++;
    }
    const l = Array(i).fill(n + t);
    for (; o >= 0 && l.some(u => u >= n);) {
      const u = e[o];
      l[u.lane] = u.start, o--;
    }
    o = Math.max(0, o - o % i), a = Math.min(r, a + (i - 1 - a % i));
  }
  return {
    startIndex: o,
    endIndex: a
  };
}