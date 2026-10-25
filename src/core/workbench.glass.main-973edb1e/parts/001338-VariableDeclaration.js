var SBr,
  EJh = L({
    "MenuPositioner.js"() {
      E(), A1n(), Kv(), fB(), O$t(), k_e(), N1n(), M1n(), jhi(), wJh(), l_e(), Lkn(), WS(), ghi(), O1n(), bLr(), Kb(), whe(), SBr = F$t.forwardRef(function (e, n) {
        const {
            anchor: i,
            positionMethod: r = "absolute",
            className: s,
            render: o,
            side: a,
            align: l,
            sideOffset: c = 0,
            alignOffset: u = 0,
            collisionBoundary: d = "clipping-ancestors",
            collisionPadding: h = 5,
            arrowPadding: p = 5,
            sticky: f = !1,
            disableAnchorTracking: g = !1,
            collisionAvoidance: _ = xNr,
            style: b,
            ...y
          } = e,
          {
            store: S
          } = nwe(),
          k = WJ1(),
          w = Ugi(!0),
          T = S.useState("parent"),
          I = S.useState("floatingRootContext"),
          A = S.useState("floatingTreeRoot"),
          P = S.useState("mounted"),
          M = S.useState("open"),
          N = S.useState("modal"),
          O = S.useState("openMethod"),
          U = S.useState("activeTriggerElement"),
          j = S.useState("transitionStatus"),
          $ = S.useState("positionerElement"),
          H = S.useState("instantType"),
          W = S.useState("adaptiveOrigin"),
          z = S.useState("lastOpenChangeReason"),
          K = S.useState("floatingNodeId"),
          G = S.useState("floatingParentNodeId"),
          Y = I.useState("domReferenceElement"),
          Q = F$t.useRef(null),
          X = mhi($);
        let ee = i,
          te = c,
          ie = u,
          re = l,
          se = _;
        T.type === "context-menu" && (ee = i ?? T.context?.anchor, re = re ?? "start", !a && re !== "center" && (ie = e.alignOffset ?? 2, te = e.sideOffset ?? -5));
        let oe = a,
          le = re;
        T.type === "menu" ? (oe = oe ?? "inline-end", le = le ?? "start", se = e.collisionAvoidance ?? shi) : T.type === "menubar" && (oe = oe ?? (T.context.orientation === "vertical" ? "inline-end" : "bottom"), le = le ?? "start");
        const ce = T.type === "context-menu",
          ae = D1n({
            anchor: ee,
            floatingRootContext: I,
            positionMethod: w ? "fixed" : r,
            mounted: P,
            side: oe,
            sideOffset: te,
            align: le,
            alignOffset: ie,
            arrowPadding: ce ? 0 : p,
            collisionBoundary: d,
            collisionPadding: h,
            sticky: f,
            nodeId: K,
            keepMounted: k,
            disableAnchorTracking: g,
            collisionAvoidance: se,
            shift: ce ? {
              crossAxis: !("side" in se && se.side === "flip"),
              rootBoundary: "layoutViewport"
            } : void 0,
            externalTree: A,
            adaptiveOrigin: W
          });
        F$t.useEffect(() => {
          function _e(Ee) {
            Ee.open && (Ee.parentNodeId === K && S.set("hoverEnabled", !1), Ee.nodeId !== K && Ee.parentNodeId === S.select("floatingParentNodeId") && S.setOpen(!1, fp(_1n)));
          }
          return A.events.on("menuopenchange", _e), () => {
            A.events.off("menuopenchange", _e);
          };
        }, [S, A.events, K]), F$t.useEffect(() => {
          if (S.select("floatingParentNodeId") == null) return;
          function _e(Ee) {
            if (Ee.open || Ee.nodeId !== S.select("floatingParentNodeId")) return;
            const ye = Ee.reason ?? _1n;
            S.setOpen(!1, fp(ye));
          }
          return A.events.on("menuopenchange", _e), () => {
            A.events.off("menuopenchange", _e);
          };
        }, [A.events, S]);
        const de = $6();
        F$t.useEffect(() => {
          M || de.clear();
        }, [M, de]), F$t.useEffect(() => {
          function _e(Ee) {
            if (!(!M || Ee.nodeId !== S.select("floatingParentNodeId"))) if (Ee.target && U && U !== Ee.target) {
              const ye = S.select("closeDelay");
              ye > 0 ? de.isStarted() || de.start(ye, () => {
                S.setOpen(!1, fp(_1n));
              }) : S.setOpen(!1, fp(_1n));
            } else de.clear();
          }
          return A.events.on("itemhover", _e), () => {
            A.events.off("itemhover", _e);
          };
        }, [A.events, M, U, S, de]), F$t.useEffect(() => {
          const _e = {
            open: M,
            nodeId: K,
            parentNodeId: G,
            reason: S.select("lastOpenChangeReason")
          };
          A.events.emit("menuopenchange", _e);
        }, [A.events, M, S, K, G]), Ru(() => {
          const _e = Y,
            Ee = Q.current;
          if (_e && (Q.current = _e), Ee && _e && _e !== Ee) {
            S.set("instantType", void 0);
            const ye = new AbortController();
            return X(() => {
              S.set("instantType", "trigger-change");
            }, ye.signal), () => {
              ye.abort();
            };
          }
        }, [Y, X, S]);
        const ue = {
            open: M,
            side: ae.side,
            align: ae.align,
            anchorHidden: ae.anchorHidden,
            nested: T.type === "menu",
            instant: H
          },
          pe = T.type === "menubar" && T.context.modal;
        _Lr(M && (pe || N && z !== C4), O === "touch", $, U);
        const fe = L1n(e, ue, {
            styles: ae.positionerStyles,
            transitionStatus: j,
            props: y,
            refs: [n, S.useStateSetter("positionerElement")],
            hidden: !P,
            inert: !M
          }),
          be = P && T.type !== "menu" && (T.type !== "menubar" && N && z !== C4 || T.type === "menubar" && T.context.modal);
        let ge = null;
        return T.type === "menubar" ? ge = T.context.contentElement : T.type === void 0 && (ge = U), qJ1(vBr.Provider, {
          value: ae,
          children: [be && Ika(njt, {
            ref: T.type === "context-menu" || T.type === "nested-context-menu" ? T.context.internalBackdropRef : null,
            inert: x1n(!M),
            cutout: ge
          }), Ika(sla, {
            id: K,
            children: Ika(P1n, {
              elementsRef: S.context.itemDomElements,
              labelsRef: S.context.itemLabels,
              children: fe
            })
          })]
        });
      }), process.env.NODE_ENV !== "production" && (SBr.displayName = "MenuPositioner");
    }
  });
import * as IJh from "./react-runtime/react/esm-index-production.js";
function zJ1() {
  const t = IJh.useContext(kBr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenuRadioGroupContext is missing. MenuRadioGroup parts must be placed within <Menu.RadioGroup>." : N1(34));
  return t;
}
var kBr,
  xJh = L({
    "MenuRadioGroupContext.js"() {
      E(), Mk(), kBr = IJh.createContext(void 0), process.env.NODE_ENV !== "production" && (kBr.displayName = "MenuRadioGroupContext");
    }
  });
import * as wBr from "./react-runtime/react/esm-index-production.js";
import { jsx as AJh } from "./react-runtime/react/esm-jsx-runtime-production.js";
var xka,
  VJ1 = L({
    "MenuRadioGroup.js"() {
      E(), r_e(), L1(), xJh(), kka(), Nm(), xka = wBr.memo(wBr.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            value: s,
            defaultValue: o,
            onValueChange: a,
            disabled: l = !1,
            style: c,
            "aria-labelledby": u,
            ...d
          } = e,
          [h, p] = wBr.useState(void 0),
          [f, g] = fne({
            controlled: s,
            default: o,
            name: "MenuRadioGroup"
          }),
          _ = Uc((k, w) => {
            a?.(k, w), !w.isCanceled && g(k);
          }),
          y = Dm("div", e, {
            state: {
              disabled: l
            },
            ref: n,
            props: {
              role: "group",
              "aria-labelledby": u ?? h,
              "aria-disabled": l || void 0,
              ...d
            }
          }),
          S = wBr.useMemo(() => ({
            value: f,
            setValue: _,
            disabled: l
          }), [f, _, l]);
        return AJh(Wgi.Provider, {
          value: p,
          children: AJh(kBr.Provider, {
            value: S,
            children: y
          })
        });
      })), process.env.NODE_ENV !== "production" && (xka.displayName = "MenuRadioGroup");
    }
  });
import * as KJ1 from "./react-runtime/react/esm-index-production.js";
var Aka,
  YJ1 = L({
    "MenuRadioItemContext.js"() {
      E(), Aka = KJ1.createContext(void 0), process.env.NODE_ENV !== "production" && (Aka.displayName = "MenuRadioItemContext");
    }
  });
import * as RJh from "./react-runtime/react/esm-index-production.js";
import { jsx as XJ1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Rka,
  QJ1 = L({
    "MenuRadioItem.js"() {
      E(), kE(), k_e(), Nm(), b2(), xJh(), YJ1(), fJh(), hWe(), Hgi(), O$t(), WS(), Kb(), Rka = RJh.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            id: s,
            label: o,
            nativeButton: a = !1,
            disabled: l = !1,
            closeOnClick: c = !1,
            value: u,
            style: d,
            ...h
          } = e,
          p = dWe({
            guess: !0,
            label: o
          }),
          f = Okn(!0),
          g = pR(s),
          {
            store: _
          } = nwe(),
          b = _.useState("isActive", p.index),
          y = _.useState("itemProps"),
          {
            value: S,
            setValue: k,
            disabled: w
          } = zJ1(),
          T = _.useState("disabled"),
          I = l || w || T,
          A = S === u,
          {
            getItemProps: P,
            itemRef: M
          } = _Br({
            closeOnClick: c,
            disabled: I,
            highlighted: b,
            id: g,
            store: _,
            nativeButton: a,
            nodeId: f?.context.nodeId,
            itemMetadata: $gi
          }),
          N = RJh.useMemo(() => ({
            disabled: I,
            highlighted: b,
            checked: A
          }), [I, b, A]);
        function O(j) {
          const $ = fp(nWe, j.nativeEvent, void 0, {
            preventUnmountOnClose: eC
          });
          k(u, $);
        }
        const U = Dm("div", e, {
          state: N,
          stateAttributesMapping: yka,
          props: [y, {
            role: "menuitemradio",
            "aria-checked": A,
            onClick: O
          }, h, P],
          ref: [M, n, p.ref]
        });
        return XJ1(Aka.Provider, {
          value: N,
          children: U
        });
      }), process.env.NODE_ENV !== "production" && (Rka.displayName = "MenuRadioItem");
    }
  });
import * as PJh from "./react-runtime/react/esm-index-production.js";
function MJh(t) {
  const e = PJh.useContext(Pka);
  if (e === null && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenubarContext is missing. Menubar parts must be placed within <Menubar>." : N1(5));
  return e;
}
var Pka,
  DJh = L({
    "MenubarContext.js"() {
      E(), Mk(), Pka = PJh.createContext(null), process.env.NODE_ENV !== "production" && (Pka.displayName = "MenubarContext");
    }
  });
import * as CBr from "./react-runtime/react/esm-index-production.js";
function ZJ1() {
  const t = new n5e(),
    e = new Dpi(Object.freeze(LJh(t)), Object.freeze(NJh(t)), Mka);
  return Object.assign(e, {
    setOpen: eC
  });
}
function NJh(t) {
  return {
    positionerRef: CBr.createRef(),
    popupRef: CBr.createRef(),
    typingRef: {
      current: !1
    },
    itemDomElements: {
      current: []
    },
    itemLabels: {
      current: []
    },
    allowMouseUpTriggerRef: {
      current: !1
    },
    triggerFocusTargetRef: CBr.createRef(),
    beforeContentFocusGuardRef: CBr.createRef(),
    onOpenChangeComplete: void 0,
    triggerElements: t
  };
}
function LJh(t, e, n = !1, i) {
  return {
    ...whi(t, e, n),
    disabled: !1,
    modal: !0,
    openMethod: null,
    allowMouseEnter: !1,
    highlightItemOnHover: !0,
    parent: {
      type: void 0
    },
    rootId: void 0,
    activeIndex: null,
    hoverEnabled: !0,
    instantType: void 0,
    openChangeReason: null,
    floatingTreeRoot: new RNr(),
    floatingNodeId: void 0,
    floatingParentNodeId: null,
    itemProps: SA,
    keyboardEventRelay: void 0,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...i
  };
}
var OJh,
  FJh,
  BJh,
  Mka,
  UJh,
  jJh = L({
    "MenuStore.js"() {
      E(), kE(), rla(), uOr(), Chi(), Ait(), w1n(), OJh = Object.defineProperty, FJh = (t, e, n) => e in t ? OJh(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, BJh = (t, e, n) => FJh(t, typeof e != "symbol" ? e + "" : e, n), Mka = {
        ...T1n,
        disabled: t => t.parent.type === "menubar" && t.parent.context.disabled || t.disabled,
        modal: t => (t.parent.type === void 0 || t.parent.type === "context-menu") && (t.modal ?? !0),
        openMethod: t => t.openMethod,
        allowMouseEnter: t => t.allowMouseEnter,
        highlightItemOnHover: t => t.highlightItemOnHover,
        parent: t => t.parent,
        rootId: t => t.parent.type === "menu" ? t.parent.store.select("rootId") : t.parent.type !== void 0 ? t.parent.context.rootId : t.rootId,
        activeIndex: t => t.activeIndex,
        isActive: (t, e) => t.activeIndex === e,
        hoverEnabled: t => t.hoverEnabled,
        instantType: t => t.instantType,
        lastOpenChangeReason: t => t.openChangeReason,
        floatingTreeRoot: t => t.parent.type === "menu" ? t.parent.store.select("floatingTreeRoot") : t.floatingTreeRoot,
        floatingNodeId: t => t.floatingNodeId,
        floatingParentNodeId: t => t.floatingParentNodeId,
        itemProps: t => t.itemProps,
        closeDelay: t => t.closeDelay,
        adaptiveOrigin: t => t.adaptiveOrigin,
        keyboardEventRelay: t => {
          if (t.keyboardEventRelay) return t.keyboardEventRelay;
          if (t.parent.type === "menu") return t.parent.store.select("keyboardEventRelay");
        }
      }, UJh = class extends ZHe {
        constructor(t, e, n = !1) {
          const i = new n5e(),
            r = LJh(i, e, n, t);
          super(r, NJh(i), Mka), BJh(this, "unsubscribeParentListener", null), this.unsubscribeParentListener = this.observe("parent", s => {
            if (this.unsubscribeParentListener?.(), s.type === "menu") {
              let o = s.store.select("rootId"),
                a = s.store.select("floatingTreeRoot"),
                l = s.store.select("keyboardEventRelay");
              this.unsubscribeParentListener = s.store.subscribe(() => {
                const c = s.store.select("rootId"),
                  u = s.store.select("floatingTreeRoot"),
                  d = s.store.select("keyboardEventRelay");
                o === c && a === u && l === d || (o = c, a = u, l = d, this.notifyAll());
              }), this.context.allowMouseUpTriggerRef = s.store.context.allowMouseUpTriggerRef;
              return;
            }
            s.type !== void 0 && (this.context.allowMouseUpTriggerRef = s.context.allowMouseUpTriggerRef), this.unsubscribeParentListener = null;
          });
        }
        setOpen(t, e) {
          this.state.floatingRootContext.context.events.emit("setOpen", {
            open: t,
            eventDetails: e
          });
        }
      };
    }
  });
import * as $Jh from "./react-runtime/react/esm-index-production.js";
function HJh() {
  return $Jh.useContext(TBr);
}
var TBr,
  Dka = L({
    "MenuSubmenuRootContext.js"() {
      E(), TBr = $Jh.createContext(void 0), process.env.NODE_ENV !== "production" && (TBr.displayName = "MenuSubmenuRootContext");
    }
  });
import * as aae from "./react-runtime/react/esm-index-production.js";
import { jsxs as JJ1, jsx as WJh } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eeS(t, e, n) {
  return pB(() => new UJh(t, e, n)).current;
}
var qgi,
  Nka = L({
    "MenuRoot.js"() {
      E(), fB(), L1(), OUt(), Kv(), $Y(), kE(), t5e(), k_e(), DJh(), l_e(), Vj(), Bhi(), WS(), Lkn(), ghi(), jJh(), Dka(), whe(), Xj(), Kb(), fTh(), ZUt(), Rla(), Mla(), xoe(), qgi = p1n(function (e) {
        const {
            children: n,
            open: i,
            onOpenChange: r,
            onOpenChangeComplete: s,
            defaultOpen: o = !1,
            disabled: a = !1,
            modal: l,
            loopFocus: c = !0,
            orientation: u = "vertical",
            actionsRef: d,
            closeParentOnEsc: h = !1,
            handle: p,
            triggerId: f,
            defaultTriggerId: g = null,
            highlightItemOnHover: _ = !0
          } = e,
          b = Ugi(!0),
          y = nwe(!0),
          S = MJh(!0),
          k = HJh(),
          w = aae.useMemo(() => k && y ? {
            type: "menu",
            store: y.store
          } : S ? {
            type: "menubar",
            context: S
          } : b && !y ? {
            type: "context-menu",
            context: b
          } : {
            type: void 0
          }, [b, y, S, k]),
          T = OSt(),
          I = OSt(),
          A = Mit(),
          P = w.type === "menu" ? w.store : void 0,
          M = (i ?? o) && P?.state.transitionStatus === "starting",
          N = pB(() => M ? P?.state.instantType : void 0).current,
          O = eeS({
            open: o,
            openProp: i,
            activeTriggerId: g,
            triggerIdProp: f,
            parent: w,
            disabled: a,
            highlightItemOnHover: _,
            modal: w.type === void 0 ? l : void 0,
            rootId: T,
            instantType: N
          }, I, A != null);
        O.useControlledProp("openProp", i), O.useControlledProp("triggerIdProp", f), O.useContextCallback("onOpenChangeComplete", s);
        const U = O.useState("floatingTreeRoot"),
          j = PNr(U),
          $ = O.useState("open"),
          H = O.useState("activeTriggerElement"),
          W = O.useState("positionerElement"),
          z = O.useState("hoverEnabled"),
          K = O.useState("disabled"),
          G = O.useState("lastOpenChangeReason"),
          Y = O.useState("parent"),
          Q = O.useState("activeIndex"),
          X = O.useState("payload"),
          ee = O.useState("floatingParentNodeId"),
          te = aae.useRef(null),
          ie = aae.useRef(Y.type !== "context-menu"),
          re = $6(),
          se = aae.useRef(!0),
          oe = $6(),
          le = ee != null;
        process.env.NODE_ENV !== "production" && Y.type !== void 0 && l !== void 0 && console.warn("Base UI: The `modal` prop is not supported on nested menus. It will be ignored.");
        const {
          openMethod: ce,
          triggerProps: ae
        } = Hla($);
        O.useSyncedValues({
          disabled: a,
          highlightItemOnHover: _,
          modal: Y.type === void 0 ? l : void 0,
          openMethod: ce,
          rootId: T
        }), bhi(O);
        const {
            forceUnmount: de,
            transitionStatus: ue
          } = yhi($, O, () => {
            O.set("allowMouseEnter", !1);
          }, M),
          pe = mhi(O.context.popupRef);
        aae.useEffect(() => {
          if (N === void 0) return;
          const Ue = () => {
            O.state.instantType === N && O.set("instantType", void 0);
          };
          if (!$) {
            Ue();
            return;
          }
          if (ue !== void 0) return;
          if (O.context.popupRef.current == null) {
            Ue();
            return;
          }
          const Pe = new AbortController();
          return pe(Ue, Pe.signal), () => {
            Pe.abort();
          };
        }, [N, $, ue, pe, O]), Ru(() => {
          b && !y ? O.update({
            parent: {
              type: "context-menu",
              context: b
            },
            floatingNodeId: j,
            floatingParentNodeId: A
          }) : y && O.update({
            floatingNodeId: j,
            floatingParentNodeId: A
          });
        }, [b, y, j, A, O]), aae.useEffect(() => {
          if ($ || (te.current = null), Y.type === "context-menu") {
            if (!$) {
              re.clear(), ie.current = !1;
              return;
            }
            re.start(500, () => {
              ie.current = !0;
            });
          }
        }, [re, $, Y.type]), Ru(() => {
          !$ && !z && O.set("hoverEnabled", !0);
        }, [$, z, O]);
        const me = Uc((Ue, Pe) => {
            const Oe = Pe.reason;
            if (!Ue && !O.select("open") || $ === Ue && Pe.trigger === H && G === Oe) return;
            const Je = Sla(Pe);
            if (!Ue && Pe.trigger == null && (Pe.trigger = H ?? void 0), r?.(Ue, Pe), Pe.isCanceled) return;
            O.state.floatingRootContext.dispatchOpenChange(Ue, Pe);
            const it = Pe.event;
            if (Ue === !1 && it?.type === "click" && it.pointerType === "touch" && !se.current) return;
            Ue && Oe === qUt ? (se.current = !1, oe.start(300, () => {
              se.current = !0;
            })) : (se.current = !0, oe.clear());
            const rt = (Oe === qRe || Oe === nWe) && it.detail === 0,
              Ke = !Ue && (Oe === KSt || Oe == null);
            te.current = Pe.event;
            const nt = KNr(O.state, Ue, Pe.trigger, Je());
            nt.openChangeReason = Oe, Y.type === "menubar" && (Oe === qUt || Oe === iWe || Oe === C4 || Oe === v1n || Oe === _1n) ? nt.instantType = "group" : rt || Ke ? nt.instantType = rt ? "click" : "dismiss" : nt.instantType = void 0, O.update(nt);
          }),
          fe = mTh({
            popupStore: O,
            floatingRootContext: O.state.floatingRootContext,
            floatingId: I,
            nested: A != null,
            onOpenChange: me
          }),
          be = fe.context.events;
        Ru(() => {
          const Ue = ({
            open: Pe,
            eventDetails: Oe
          }) => me(Pe, Oe);
          return be.on("setOpen", Ue), () => {
            be?.off("setOpen", Ue);
          };
        }, [be, me]);
        const ge = aae.useCallback(() => {
          O.setOpen(!1, fp(Rit));
        }, [O]);
        aae.useImperativeHandle(d, () => ({
          unmount: de,
          close: ge
        }), [de, ge]);
        let _e;
        Y.type === "context-menu" && (_e = Y.context), aae.useImperativeHandle(_e?.positionerRef, () => W, [W]), aae.useImperativeHandle(_e?.actionsRef, () => ({
          setOpen: me
        }), [me]);
        const Ee = QUt(fe, {
            enabled: !K,
            bubbles: {
              escapeKey: h && Y.type === "menu"
            },
            outsidePress() {
              return Y.type !== "context-menu" || te.current?.type === "contextmenu" ? !0 : ie.current;
            },
            externalTree: le ? U : void 0
          }),
          ye = xD(),
          Te = aae.useCallback(Ue => {
            O.select("activeIndex") !== Ue && O.set("activeIndex", Ue);
          }, [O]),
          Ce = Ala(fe, {
            enabled: !K,
            listRef: O.context.itemDomElements,
            activeIndex: Q,
            nested: Y.type !== void 0,
            loopFocus: c,
            orientation: u,
            parentOrientation: Y.type === "menubar" ? Y.context.orientation : void 0,
            rtl: ye === "rtl",
            disabledIndices: Dz,
            onNavigate: Te,
            openOnArrowKeyDown: Y.type !== "context-menu",
            externalTree: le ? U : void 0,
            focusItemOnHover: _
          }),
          De = aae.useCallback(Ue => {
            O.context.typingRef.current = Ue;
          }, [O]),
          Re = Pla(fe, {
            enabled: !K,
            listRef: O.context.itemLabels,
            elementsRef: O.context.itemDomElements,
            activeIndex: Q,
            resetMs: aCh,
            onMatch: Ue => {
              $ && Ue !== Q && O.set("activeIndex", Ue);
            },
            onTyping: De
          }),
          Me = aae.useMemo(() => {
            const Ue = zj(Re.reference, Ce.reference, Ee.reference, {
              onMouseMove() {
                O.set("allowMouseEnter", !0);
              }
            }, ae);
            return Ue["aria-haspopup"] = "menu", Ue["aria-expanded"] = $, Ue;
          }, [O, Re.reference, Ce.reference, Ee.reference, ae, $]),
          Fe = aae.useMemo(() => {
            const Ue = zj(Ce.trigger, Ee.trigger, ae);
            return Ue["aria-haspopup"] = "menu", Ue["aria-expanded"] = !1, Ue;
          }, [Ce.trigger, Ee.trigger, ae]);
        pB(() => (O.update({
          inactiveTriggerProps: Fe
        }), null));
        const we = aae.useMemo(() => zj(YSt, {
            id: I,
            role: "menu",
            "aria-orientation": u === "horizontal" ? "horizontal" : void 0,
            "aria-labelledby": H?.id,
            onMouseMove() {
              O.set("allowMouseEnter", !0), Y.type === "menu" && O.set("hoverEnabled", !1);
            },
            onClick() {
              O.select("hoverEnabled") && O.set("hoverEnabled", !1);
            },
            onKeyDown(Ue) {
              const Pe = O.select("keyboardEventRelay");
              Pe && !Ue.isPropagationStopped() && Pe(Ue);
            }
          }, Re.floating, Ce.floating, Ee.floating), [H, I, u, Y.type, O, Re.floating, Ce.floating, Ee.floating]),
          $e = Ce.item ?? SA;
        Shi(O, {
          floatingRootContext: fe,
          activeTriggerProps: Me,
          inactiveTriggerProps: Fe,
          popupProps: we,
          itemProps: $e
        });
        const Le = aae.useMemo(() => ({
            store: O,
            parent: w
          }), [O, w]),
          qe = JJ1(jgi.Provider, {
            value: Le,
            children: [p && WJh(vhi, {
              handle: p,
              store: O
            }), typeof n == "function" ? n({
              payload: X
            }) : n]
          });
        return Y.type === void 0 || Y.type === "context-menu" ? WJh(ola, {
          externalTree: U,
          children: qe
        }) : qe;
      }), process.env.NODE_ENV !== "production" && (qgi.displayName = "MenuRoot");
    }
  });
import * as teS from "./react-runtime/react/esm-index-production.js";
import { jsx as GJh } from "./react-runtime/react/esm-jsx-runtime-production.js";
function neS(t) {
  const e = nwe().store,
    n = teS.useMemo(() => ({
      parentMenu: e
    }), [e]);
  return GJh(TBr.Provider, {
    value: n,
    children: GJh(qgi, {
      ...t
    })
  });
}
var ieS = L({
  "MenuSubmenuRoot.js"() {
    E(), Nka(), k_e(), Dka();
  }
});
function Lka(t) {
  if (MC(t) && t.hasAttribute("data-rootownerid")) return t.getAttribute("data-rootownerid");
  if (!D0e(t)) return Lka(PRe(t));
}
var qJh = L({
  "findRootOwnerId.js"() {
    E(), tC();
  }
});
import * as reS from "./react-runtime/react/esm-index-production.js";
import * as zJh from "./react-runtime/react-dom/esm-index-production.js";
function VJh(t, e) {
  const n = reS.useRef(null);
  function i(s) {
    zJh.flushSync(() => {
      t.setOpen(!1, fp(iWe, s.nativeEvent, s.currentTarget));
    }), UC1(n.current)?.focus();
  }
  function r(s) {
    const o = t.select("positionerElement");
    if (o && d1n(s, o)) t.context.beforeContentFocusGuardRef.current?.focus();else {
      zJh.flushSync(() => {
        t.setOpen(!1, fp(iWe, s.nativeEvent, s.currentTarget));
      });
      let a = BC1(t.context.triggerFocusTargetRef.current || e.current);
      for (; a !== null && lg(o, a);) {
        const l = a;
        if (a = Laa(a), a === l) break;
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
var KJh = L({
  "useTriggerFocusGuards.js"() {
    E(), WS(), Kb(), Oaa(), fM();
  }
});
import * as YJh from "./react-runtime/react/esm-index-production.js";
function seS(t) {
  const {
      enabled: e = !0,
      mouseDownAction: n,
      open: i
    } = t,
    r = YJh.useRef(!1);
  return YJh.useMemo(() => e ? {
    onMouseDown: s => {
      (n === "open" && !i || n === "close" && i) && (r.current = !0, e0(s.currentTarget).addEventListener("click", () => {
        r.current = !1;
      }, {
        once: !0
      }));
    },
    onClick: s => {
      r.current && (r.current = !1, s.preventBaseUIHandler());
    }
  } : SA, [e, n, i]);
}
var oeS = L({
  "useMixedToggleClickHandler.js"() {
    E(), H8(), kE();
  }
});
import * as F5e from "./react-runtime/react/esm-index-production.js";
import { jsx as zgi, jsxs as aeS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function leS(t, e) {
  const n = $6(),
    [i, r] = F5e.useState(!1);
  return Ru(() => {
    t && e === C4 ? (r(!0), n.start(ela, () => {
      r(!1);
    })) : t || (n.clear(), r(!1));
  }, [t, e, n]), i;
}
function ceS() {
  const t = MJh(!0);
  return F5e.useMemo(() => t ? {
    type: "menubar",
    context: t
  } : {
    type: void 0
  }, [t]);
}
var Oka,
  ueS = L({
    "MenuTrigger.js"() {
      E(), Mk(), fB(), H8(), t5e(), L1(), Kv(), kE(), rla(), k_e(), OW(), Nm(), Lz(), zla(), Tga(), Uui(), qJh(), KJh(), b2(), oeS(), DJh(), l_e(), SNr(), Ehi(), whe(), Xj(), fM(), Kb(), Rhi(), Dhi(), XUt(), Cla(), xoe(), Oka = Zdi(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            id: l,
            openOnHover: c,
            delay: u = 100,
            closeDelay: d = 0,
            handle: h,
            payload: p,
            ...f
          } = e,
          g = nwe(!0),
          b = Thi(h) ?? g?.store;
        if (!b) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Menu.Trigger> must be either used within a <Menu.Root> component or provided with a handle." : N1(85));
        const y = pR(l),
          S = b.useState("isTriggerActive", y),
          k = b.useState("floatingRootContext"),
          w = b.useState("isOpenedByTrigger", y),
          T = b.useState("triggerPopupId", y),
          I = F5e.useRef(null),
          A = ceS(),
          P = UMr(!0),
          M = Dit(),
          N = F5e.useMemo(() => M ?? new RNr(), [M]),
          O = PNr(N),
          U = Mit(),
          {
            registerTrigger: j,
            isMountedByThisTrigger: $
          } = _hi(y, I, b, {
            payload: p,
            closeDelay: d,
            parent: A,
            floatingTreeRoot: N,
            floatingNodeId: O,
            floatingParentNodeId: U,
            keyboardEventRelay: P?.relayKeyboardEvent
          }),
          H = A.type === "menubar",
          W = b.useState("disabled"),
          z = o || W || H && A.context.disabled,
          {
            getButtonProps: K,
            buttonRef: G
          } = Nz({
            disabled: z,
            native: a
          });
        F5e.useEffect(() => {
          !w && A.type === void 0 && (b.context.allowMouseUpTriggerRef.current = !1);
        }, [b, w, A.type]);
        const Y = F5e.useRef(null),
          Q = $6(),
          X = Uc(_e => {
            if (!Y.current) return;
            Q.clear(), b.context.allowMouseUpTriggerRef.current = !1;
            const Ee = _e.target;
            lg(Y.current, Ee) || lg(b.select("positionerElement"), Ee) || Ee === Y.current || Ee != null && Lka(Ee) === b.select("rootId") || qla(_e, Y.current) || N.events.emit("close", {
              domEvent: _e,
              reason: nhi
            });
          });
        F5e.useEffect(() => {
          w && b.select("lastOpenChangeReason") === C4 && e0(Y.current).addEventListener("mouseup", X, {
            once: !0
          });
        }, [w, X, b]);
        const ee = H && A.context.hasSubmenuOpen,
          ie = Ahi(k, {
            enabled: (c ?? ee) && !z && (!H || ee && !$),
            handleClose: Mhi({
              blockPointerEvents: !H
            }),
            mouseOnly: !0,
            move: !1,
            restMs: A.type === void 0 ? u : void 0,
            delay: {
              close: d
            },
            triggerElementRef: I,
            externalTree: N,
            isActiveTrigger: S,
            isClosing: () => b.select("transitionStatus") === "ending"
          }),
          re = leS(w, b.select("lastOpenChangeReason")),
          se = YUt(k, {
            enabled: !z,
            event: w && H ? "click" : "mousedown",
            toggle: !0,
            ignoreMouse: !1,
            stickIfOpen: A.type === void 0 ? re : !1
          }),
          oe = wla(k, {
            enabled: !z && ee
          }),
          le = seS({
            open: w,
            enabled: H,
            mouseDownAction: "open"
          }),
          ce = F5e.useMemo(() => zj(oe.reference, se.reference), [oe.reference, se.reference]),
          ae = b.useState("triggerProps", $),
          {
            preFocusGuardRef: de,
            handlePreFocusGuardFocus: ue,
            handleFocusTargetFocus: pe
          } = VJh(b, I),
          me = {
            disabled: z,
            open: w
          },
          fe = [Y, n, G, j, I],
          be = [ce, ie ?? SA, ae, {
            "aria-haspopup": "menu",
            "aria-controls": T,
            id: y,
            onMouseDown: _e => {
              if (b.select("open")) return;
              Q.start(200, () => {
                b.context.allowMouseUpTriggerRef.current = !0;
              }), e0(_e.currentTarget).addEventListener("mouseup", X, {
                once: !0
              });
            }
          }, H ? {
            role: "menuitem"
          } : {}, le, f, K],
          ge = Dm("button", e, {
            enabled: !H,
            stateAttributesMapping: UUt,
            state: me,
            ref: fe,
            props: be
          });
        return H ? zgi(Cga, {
          tag: "button",
          render: i,
          className: r,
          style: s,
          state: me,
          refs: fe,
          props: be,
          stateAttributesMapping: UUt
        }) : w ? aeS(F5e.Fragment, {
          children: [zgi(sWe, {
            ref: de,
            onFocus: ue
          }, `${y}-pre-focus-guard`), zgi(F5e.Fragment, {
            children: ge
          }, y), zgi(sWe, {
            ref: b.context.triggerFocusTargetRef,
            onFocus: pe
          }, `${y}-post-focus-guard`)]
        }) : zgi(F5e.Fragment, {
          children: ge
        }, y);
      }), process.env.NODE_ENV !== "production" && (Oka.displayName = "MenuTrigger");
    }
  });
import * as deS from "./react-runtime/react/esm-index-production.js";
var EBr,
  XJh = L({
    "Separator.js"() {
      E(), Nm(), EBr = deS.forwardRef(function (e, n) {
        const {
          className: i,
          render: r,
          orientation: s = "horizontal",
          style: o,
          ...a
        } = e;
        return Dm("div", e, {
          state: {
            orientation: s
          },
          ref: n,
          props: [{
            role: "separator",
            "aria-orientation": s
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (EBr.displayName = "Separator");
    }
  });
import * as Vgi from "./react-runtime/react/esm-index-production.js";