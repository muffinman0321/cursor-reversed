var xOi,
  KKl = W({
    "MenuPositioner.js"() {
      I(), _4t(), of(), lF(), uyt(), Vse(), S4t(), d1n(), h1n(), VKl(), Lse(), T8t(), Zy(), $0n(), w4t(), FRi(), i_(), Oee(), xOi = dyt.forwardRef(function (t, n) {
        const {
            anchor: i,
            positionMethod: r = "absolute",
            className: s,
            render: o,
            side: a,
            align: c,
            sideOffset: l = 0,
            alignOffset: u = 0,
            collisionBoundary: h = "clipping-ancestors",
            collisionPadding: p = 5,
            arrowPadding: g = 5,
            sticky: f = !1,
            disableAnchorTracking: v = !1,
            collisionAvoidance: b = jAi,
            style: y,
            ...w
          } = t,
          {
            store: E
          } = _de(),
          x = B6f(),
          A = zIn(!0),
          M = E.useState("parent"),
          D = E.useState("floatingRootContext"),
          L = E.useState("floatingTreeRoot"),
          O = E.useState("mounted"),
          F = E.useState("open"),
          H = E.useState("modal"),
          B = E.useState("openMethod"),
          G = E.useState("activeTriggerElement"),
          j = E.useState("transitionStatus"),
          q = E.useState("positionerElement"),
          z = E.useState("instantType"),
          Y = E.useState("adaptiveOrigin"),
          Z = E.useState("lastOpenChangeReason"),
          X = E.useState("floatingNodeId"),
          K = E.useState("floatingParentNodeId"),
          Q = D.useState("domReferenceElement"),
          te = dyt.useRef(null),
          ee = B0n(q);
        let ne = i,
          oe = l,
          ce = u,
          le = c,
          ue = b;
        M.type === "context-menu" && (ne = i ?? M.context?.anchor, le = le ?? "start", !a && le !== "center" && (ce = t.alignOffset ?? 2, oe = t.sideOffset ?? -5));
        let de = a,
          pe = le;
        M.type === "menu" ? (de = de ?? "inline-end", pe = pe ?? "start", ue = t.collisionAvoidance ?? R0n) : M.type === "menubar" && (de = de ?? (M.context.orientation === "vertical" ? "inline-end" : "bottom"), pe = pe ?? "start");
        const fe = M.type === "context-menu",
          me = y4t({
            anchor: ne,
            floatingRootContext: D,
            positionMethod: A ? "fixed" : r,
            mounted: O,
            side: de,
            sideOffset: oe,
            align: pe,
            alignOffset: ce,
            arrowPadding: fe ? 0 : g,
            collisionBoundary: h,
            collisionPadding: p,
            sticky: f,
            nodeId: X,
            keepMounted: x,
            disableAnchorTracking: v,
            collisionAvoidance: ue,
            shift: fe ? {
              crossAxis: !("side" in ue && ue.side === "flip"),
              rootBoundary: "layoutViewport"
            } : void 0,
            externalTree: L,
            adaptiveOrigin: Y
          });
        dyt.useEffect(() => {
          function je(it) {
            it.open && (it.parentNodeId === X && E.set("hoverEnabled", !1), it.nodeId !== X && it.parentNodeId === E.select("floatingParentNodeId") && E.setOpen(!1, ih(c4t)));
          }
          return L.events.on("menuopenchange", je), () => {
            L.events.off("menuopenchange", je);
          };
        }, [E, L.events, X]), dyt.useEffect(() => {
          if (E.select("floatingParentNodeId") == null) return;
          function je(it) {
            if (it.open || it.nodeId !== E.select("floatingParentNodeId")) return;
            const Ge = it.reason ?? c4t;
            E.setOpen(!1, ih(Ge));
          }
          return L.events.on("menuopenchange", je), () => {
            L.events.off("menuopenchange", je);
          };
        }, [L.events, E]);
        const Ce = tL();
        dyt.useEffect(() => {
          F || Ce.clear();
        }, [F, Ce]), dyt.useEffect(() => {
          function je(it) {
            if (!(!F || it.nodeId !== E.select("floatingParentNodeId"))) if (it.target && G && G !== it.target) {
              const Ge = E.select("closeDelay");
              Ge > 0 ? Ce.isStarted() || Ce.start(Ge, () => {
                E.setOpen(!1, ih(c4t));
              }) : E.setOpen(!1, ih(c4t));
            } else Ce.clear();
          }
          return L.events.on("itemhover", je), () => {
            L.events.off("itemhover", je);
          };
        }, [L.events, F, G, E, Ce]), dyt.useEffect(() => {
          const je = {
            open: F,
            nodeId: X,
            parentNodeId: K,
            reason: E.select("lastOpenChangeReason")
          };
          L.events.emit("menuopenchange", je);
        }, [L.events, F, E, X, K]), Bl(() => {
          const je = Q,
            it = te.current;
          if (je && (te.current = je), it && je && je !== it) {
            E.set("instantType", void 0);
            const Ge = new AbortController();
            return ee(() => {
              E.set("instantType", "trigger-change");
            }, Ge.signal), () => {
              Ge.abort();
            };
          }
        }, [Q, ee, E]);
        const ye = {
            open: F,
            side: me.side,
            align: me.align,
            anchorHidden: me.anchorHidden,
            nested: M.type === "menu",
            instant: z
          },
          ke = M.type === "menubar" && M.context.modal;
        ORi(F && (ke || H && Z !== w2), B === "touch", q, G);
        const Ne = k4t(t, ye, {
            styles: me.positionerStyles,
            transitionStatus: j,
            props: w,
            refs: [n, E.useStateSetter("positionerElement")],
            hidden: !O,
            inert: !F
          }),
          Ke = O && M.type !== "menu" && (M.type !== "menubar" && H && Z !== w2 || M.type === "menubar" && M.context.modal);
        let qe = null;
        return M.type === "menubar" ? qe = M.context.contentElement : M.type === void 0 && (qe = G), $6f(COi.Provider, {
          value: me,
          children: [Ke && bPs(H_t, {
            ref: M.type === "context-menu" || M.type === "nested-context-menu" ? M.context.internalBackdropRef : null,
            inert: v4t(!F),
            cutout: qe
          }), bPs(zys, {
            id: X,
            children: bPs(u1n, {
              elementsRef: E.context.itemDomElements,
              labelsRef: E.context.itemLabels,
              children: Ne
            })
          })]
        });
      }), process.env.NODE_ENV !== "production" && (xOi.displayName = "MenuPositioner");
    }
  });
import * as YKl from "./react-runtime/react/esm-index-production.js";
function H6f() {
  const e = YKl.useContext(AOi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenuRadioGroupContext is missing. MenuRadioGroup parts must be placed within <Menu.RadioGroup>." : G_(34));
  return e;
}
var AOi,
  XKl = W({
    "MenuRadioGroupContext.js"() {
      I(), Ey(), AOi = YKl.createContext(void 0), process.env.NODE_ENV !== "production" && (AOi.displayName = "MenuRadioGroupContext");
    }
  });
import * as ROi from "./react-runtime/react/esm-index-production.js";
import { jsx as ZKl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yPs,
  W6f = W({
    "MenuRadioGroup.js"() {
      I(), n_e(), ay(), XKl(), mPs(), mp(), yPs = ROi.memo(ROi.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            value: s,
            defaultValue: o,
            onValueChange: a,
            disabled: c = !1,
            style: l,
            "aria-labelledby": u,
            ...h
          } = t,
          [p, g] = ROi.useState(void 0),
          [f, v] = Nee({
            controlled: s,
            default: o,
            name: "MenuRadioGroup"
          }),
          b = Dl((x, A) => {
            a?.(x, A), !A.isCanceled && v(x);
          }),
          w = pp("div", t, {
            state: {
              disabled: c
            },
            ref: n,
            props: {
              role: "group",
              "aria-labelledby": u ?? p,
              "aria-disabled": c || void 0,
              ...h
            }
          }),
          E = ROi.useMemo(() => ({
            value: f,
            setValue: b,
            disabled: c
          }), [f, b, c]);
        return ZKl(ZIn.Provider, {
          value: g,
          children: ZKl(AOi.Provider, {
            value: E,
            children: w
          })
        });
      })), process.env.NODE_ENV !== "production" && (yPs.displayName = "MenuRadioGroup");
    }
  });
import * as G6f from "./react-runtime/react/esm-index-production.js";
var SPs,
  j6f = W({
    "MenuRadioItemContext.js"() {
      I(), SPs = G6f.createContext(void 0), process.env.NODE_ENV !== "production" && (SPs.displayName = "MenuRadioItemContext");
    }
  });
import * as QKl from "./react-runtime/react/esm-index-production.js";
import { jsx as V6f } from "./react-runtime/react/esm-jsx-runtime-production.js";
var kPs,
  q6f = W({
    "MenuRadioItem.js"() {
      I(), e0(), Vse(), mp(), TR(), XKl(), j6f(), FKl(), l4e(), XIn(), uyt(), Zy(), i_(), kPs = QKl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            id: s,
            label: o,
            nativeButton: a = !1,
            disabled: c = !1,
            closeOnClick: l = !1,
            value: u,
            style: h,
            ...p
          } = t,
          g = c4e({
            guess: !0,
            label: o
          }),
          f = E8t(!0),
          v = CR(s),
          {
            store: b
          } = _de(),
          y = b.useState("isActive", g.index),
          w = b.useState("itemProps"),
          {
            value: E,
            setValue: x,
            disabled: A
          } = H6f(),
          M = b.useState("disabled"),
          D = c || A || M,
          L = E === u,
          {
            getItemProps: O,
            itemRef: F
          } = TOi({
            closeOnClick: l,
            disabled: D,
            highlighted: y,
            id: v,
            store: b,
            nativeButton: a,
            nodeId: f?.context.nodeId,
            itemMetadata: YIn
          }),
          H = QKl.useMemo(() => ({
            disabled: D,
            highlighted: y,
            checked: L
          }), [D, y, L]);
        function B(j) {
          const q = ih(TDe, j.nativeEvent, void 0, {
            preventUnmountOnClose: Bw
          });
          x(u, q);
        }
        const G = pp("div", t, {
          state: H,
          stateAttributesMapping: hPs,
          props: [w, {
            role: "menuitemradio",
            "aria-checked": L,
            onClick: B
          }, p, O],
          ref: [F, n, g.ref]
        });
        return V6f(SPs.Provider, {
          value: H,
          children: G
        });
      }), process.env.NODE_ENV !== "production" && (kPs.displayName = "MenuRadioItem");
    }
  });
import * as JKl from "./react-runtime/react/esm-index-production.js";
function eYl(e) {
  const t = JKl.useContext(wPs);
  if (t === null && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: MenubarContext is missing. Menubar parts must be placed within <Menubar>." : G_(5));
  return t;
}
var wPs,
  tYl = W({
    "MenubarContext.js"() {
      I(), Ey(), wPs = JKl.createContext(null), process.env.NODE_ENV !== "production" && (wPs.displayName = "MenubarContext");
    }
  });
import * as MOi from "./react-runtime/react/esm-index-production.js";
function z6f() {
  const e = new L0e(),
    t = new K1n(Object.freeze(iYl(e)), Object.freeze(nYl(e)), CPs);
  return Object.assign(t, {
    setOpen: Bw
  });
}
function nYl(e) {
  return {
    positionerRef: MOi.createRef(),
    popupRef: MOi.createRef(),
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
    triggerFocusTargetRef: MOi.createRef(),
    beforeContentFocusGuardRef: MOi.createRef(),
    onOpenChangeComplete: void 0,
    triggerElements: e
  };
}
function iYl(e, t, n = !1, i) {
  return {
    ...z0n(e, t, n),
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
    floatingTreeRoot: new qAi(),
    floatingNodeId: void 0,
    floatingParentNodeId: null,
    itemProps: BE,
    keyboardEventRelay: void 0,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...i
  };
}
var rYl,
  sYl,
  oYl,
  CPs,
  aYl,
  cYl = W({
    "MenuStore.js"() {
      I(), e0(), qys(), OMi(), K0n(), Q6e(), d4t(), rYl = Object.defineProperty, sYl = (e, t, n) => t in e ? rYl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, oYl = (e, t, n) => sYl(e, typeof t != "symbol" ? t + "" : t, n), CPs = {
        ...p4t,
        disabled: e => e.parent.type === "menubar" && e.parent.context.disabled || e.disabled,
        modal: e => (e.parent.type === void 0 || e.parent.type === "context-menu") && (e.modal ?? !0),
        openMethod: e => e.openMethod,
        allowMouseEnter: e => e.allowMouseEnter,
        highlightItemOnHover: e => e.highlightItemOnHover,
        parent: e => e.parent,
        rootId: e => e.parent.type === "menu" ? e.parent.store.select("rootId") : e.parent.type !== void 0 ? e.parent.context.rootId : e.rootId,
        activeIndex: e => e.activeIndex,
        isActive: (e, t) => e.activeIndex === t,
        hoverEnabled: e => e.hoverEnabled,
        instantType: e => e.instantType,
        lastOpenChangeReason: e => e.openChangeReason,
        floatingTreeRoot: e => e.parent.type === "menu" ? e.parent.store.select("floatingTreeRoot") : e.floatingTreeRoot,
        floatingNodeId: e => e.floatingNodeId,
        floatingParentNodeId: e => e.floatingParentNodeId,
        itemProps: e => e.itemProps,
        closeDelay: e => e.closeDelay,
        adaptiveOrigin: e => e.adaptiveOrigin,
        keyboardEventRelay: e => {
          if (e.keyboardEventRelay) return e.keyboardEventRelay;
          if (e.parent.type === "menu") return e.parent.store.select("keyboardEventRelay");
        }
      }, aYl = class extends kDe {
        constructor(e, t, n = !1) {
          const i = new L0e(),
            r = iYl(i, t, n, e);
          super(r, nYl(i), CPs), oYl(this, "unsubscribeParentListener", null), this.unsubscribeParentListener = this.observe("parent", s => {
            if (this.unsubscribeParentListener?.(), s.type === "menu") {
              let o = s.store.select("rootId"),
                a = s.store.select("floatingTreeRoot"),
                c = s.store.select("keyboardEventRelay");
              this.unsubscribeParentListener = s.store.subscribe(() => {
                const l = s.store.select("rootId"),
                  u = s.store.select("floatingTreeRoot"),
                  h = s.store.select("keyboardEventRelay");
                o === l && a === u && c === h || (o = l, a = u, c = h, this.notifyAll());
              }), this.context.allowMouseUpTriggerRef = s.store.context.allowMouseUpTriggerRef;
              return;
            }
            s.type !== void 0 && (this.context.allowMouseUpTriggerRef = s.context.allowMouseUpTriggerRef), this.unsubscribeParentListener = null;
          });
        }
        setOpen(e, t) {
          this.state.floatingRootContext.context.events.emit("setOpen", {
            open: e,
            eventDetails: t
          });
        }
      };
    }
  });
import * as lYl from "./react-runtime/react/esm-index-production.js";
function uYl() {
  return lYl.useContext(DOi);
}
var DOi,
  TPs = W({
    "MenuSubmenuRootContext.js"() {
      I(), DOi = lYl.createContext(void 0), process.env.NODE_ENV !== "production" && (DOi.displayName = "MenuSubmenuRootContext");
    }
  });
import * as MX from "./react-runtime/react/esm-index-production.js";
import { jsxs as K6f, jsx as dYl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Y6f(e, t, n) {
  return oF(() => new aYl(e, t, n)).current;
}
var JIn,
  EPs = W({
    "MenuRoot.js"() {
      I(), lF(), ay(), b_t(), of(), R$(), e0(), P0e(), Vse(), tYl(), Lse(), JU(), c1n(), Zy(), T8t(), $0n(), cYl(), TPs(), Oee(), W5(), i_(), xkl(), O_t(), _Ss(), ySs(), Ase(), JIn = t4t(function (t) {
        const {
            children: n,
            open: i,
            onOpenChange: r,
            onOpenChangeComplete: s,
            defaultOpen: o = !1,
            disabled: a = !1,
            modal: c,
            loopFocus: l = !0,
            orientation: u = "vertical",
            actionsRef: h,
            closeParentOnEsc: p = !1,
            handle: g,
            triggerId: f,
            defaultTriggerId: v = null,
            highlightItemOnHover: b = !0
          } = t,
          y = zIn(!0),
          w = _de(!0),
          E = eYl(!0),
          x = uYl(),
          A = MX.useMemo(() => x && w ? {
            type: "menu",
            store: w.store
          } : E ? {
            type: "menubar",
            context: E
          } : y && !w ? {
            type: "context-menu",
            context: y
          } : {
            type: void 0
          }, [y, w, E, x]),
          M = vZe(),
          D = vZe(),
          L = t4e(),
          O = A.type === "menu" ? A.store : void 0,
          F = (i ?? o) && O?.state.transitionStatus === "starting",
          H = oF(() => F ? O?.state.instantType : void 0).current,
          B = Y6f({
            open: o,
            openProp: i,
            activeTriggerId: v,
            triggerIdProp: f,
            parent: A,
            disabled: a,
            highlightItemOnHover: b,
            modal: A.type === void 0 ? c : void 0,
            rootId: M,
            instantType: H
          }, D, L != null);
        B.useControlledProp("openProp", i), B.useControlledProp("triggerIdProp", f), B.useContextCallback("onOpenChangeComplete", s);
        const G = B.useState("floatingTreeRoot"),
          j = zAi(G),
          q = B.useState("open"),
          z = B.useState("activeTriggerElement"),
          Y = B.useState("positionerElement"),
          Z = B.useState("hoverEnabled"),
          X = B.useState("disabled"),
          K = B.useState("lastOpenChangeReason"),
          Q = B.useState("parent"),
          te = B.useState("activeIndex"),
          ee = B.useState("payload"),
          ne = B.useState("floatingParentNodeId"),
          oe = MX.useRef(null),
          ce = MX.useRef(Q.type !== "context-menu"),
          le = tL(),
          ue = MX.useRef(!0),
          de = tL(),
          pe = ne != null;
        process.env.NODE_ENV !== "production" && Q.type !== void 0 && c !== void 0 && console.warn("Base UI: The `modal` prop is not supported on nested menus. It will be ignored.");
        const {
          openMethod: fe,
          triggerProps: me
        } = RSs(q);
        B.useSyncedValues({
          disabled: a,
          highlightItemOnHover: b,
          modal: Q.type === void 0 ? c : void 0,
          openMethod: fe,
          rootId: M
        }), G0n(B);
        const {
            forceUnmount: Ce,
            transitionStatus: ye
          } = j0n(q, B, () => {
            B.set("allowMouseEnter", !1);
          }, F),
          ke = B0n(B.context.popupRef);
        MX.useEffect(() => {
          if (H === void 0) return;
          const at = () => {
            B.state.instantType === H && B.set("instantType", void 0);
          };
          if (!q) {
            at();
            return;
          }
          if (ye !== void 0) return;
          if (B.context.popupRef.current == null) {
            at();
            return;
          }
          const Je = new AbortController();
          return ke(at, Je.signal), () => {
            Je.abort();
          };
        }, [H, q, ye, ke, B]), Bl(() => {
          y && !w ? B.update({
            parent: {
              type: "context-menu",
              context: y
            },
            floatingNodeId: j,
            floatingParentNodeId: L
          }) : w && B.update({
            floatingNodeId: j,
            floatingParentNodeId: L
          });
        }, [y, w, j, L, B]), MX.useEffect(() => {
          if (q || (oe.current = null), Q.type === "context-menu") {
            if (!q) {
              le.clear(), ce.current = !1;
              return;
            }
            le.start(500, () => {
              ce.current = !0;
            });
          }
        }, [le, q, Q.type]), Bl(() => {
          !q && !Z && B.set("hoverEnabled", !0);
        }, [q, Z, B]);
        const Re = Dl((at, Je) => {
            const ht = Je.reason;
            if (!at && !B.select("open") || q === at && Je.trigger === z && K === ht) return;
            const Ot = lSs(Je);
            if (!at && Je.trigger == null && (Je.trigger = z ?? void 0), r?.(at, Je), Je.isCanceled) return;
            B.state.floatingRootContext.dispatchOpenChange(at, Je);
            const Tt = Je.event;
            if (at === !1 && Tt?.type === "click" && Tt.pointerType === "touch" && !ue.current) return;
            at && ht === x_t ? (ue.current = !1, de.start(300, () => {
              ue.current = !0;
            })) : (ue.current = !0, de.clear());
            const Wt = (ht === r_e || ht === TDe) && Tt.detail === 0,
              Ht = !at && (ht === RZe || ht == null);
            oe.current = Je.event;
            const Pt = pRi(B.state, at, Je.trigger, Ot());
            Pt.openChangeReason = ht, Q.type === "menubar" && (ht === x_t || ht === EDe || ht === w2 || ht === o4t || ht === c4t) ? Pt.instantType = "group" : Wt || Ht ? Pt.instantType = Wt ? "click" : "dismiss" : Pt.instantType = void 0, B.update(Pt);
          }),
          Ne = Ikl({
            popupStore: B,
            floatingRootContext: B.state.floatingRootContext,
            floatingId: D,
            nested: L != null,
            onOpenChange: Re
          }),
          Ke = Ne.context.events;
        Bl(() => {
          const at = ({
            open: Je,
            eventDetails: ht
          }) => Re(Je, ht);
          return Ke.on("setOpen", at), () => {
            Ke?.off("setOpen", at);
          };
        }, [Ke, Re]);
        const qe = MX.useCallback(() => {
          B.setOpen(!1, ih(e4e));
        }, [B]);
        MX.useImperativeHandle(h, () => ({
          unmount: Ce,
          close: qe
        }), [Ce, qe]);
        let je;
        Q.type === "context-menu" && (je = Q.context), MX.useImperativeHandle(je?.positionerRef, () => Y, [Y]), MX.useImperativeHandle(je?.actionsRef, () => ({
          setOpen: Re
        }), [Re]);
        const it = N_t(Ne, {
            enabled: !X,
            bubbles: {
              escapeKey: p && Q.type === "menu"
            },
            outsidePress() {
              return Q.type !== "context-menu" || oe.current?.type === "contextmenu" ? !0 : ce.current;
            },
            externalTree: pe ? G : void 0
          }),
          Ge = IM(),
          Xe = MX.useCallback(at => {
            B.select("activeIndex") !== at && B.set("activeIndex", at);
          }, [B]),
          Be = vSs(Ne, {
            enabled: !X,
            listRef: B.context.itemDomElements,
            activeIndex: te,
            nested: Q.type !== void 0,
            loopFocus: l,
            orientation: u,
            parentOrientation: Q.type === "menubar" ? Q.context.orientation : void 0,
            rtl: Ge === "rtl",
            disabledIndices: ZU,
            onNavigate: Xe,
            openOnArrowKeyDown: Q.type !== "context-menu",
            externalTree: pe ? G : void 0,
            focusItemOnHover: b
          }),
          dt = MX.useCallback(at => {
            B.context.typingRef.current = at;
          }, [B]),
          et = bSs(Ne, {
            enabled: !X,
            listRef: B.context.itemLabels,
            elementsRef: B.context.itemDomElements,
            activeIndex: te,
            resetMs: ySl,
            onMatch: at => {
              q && at !== te && B.set("activeIndex", at);
            },
            onTyping: dt
          }),
          Qe = MX.useMemo(() => {
            const at = QU(et.reference, Be.reference, it.reference, {
              onMouseMove() {
                B.set("allowMouseEnter", !0);
              }
            }, me);
            return at["aria-haspopup"] = "menu", at["aria-expanded"] = q, at;
          }, [B, et.reference, Be.reference, it.reference, me, q]),
          lt = MX.useMemo(() => {
            const at = QU(Be.trigger, it.trigger, me);
            return at["aria-haspopup"] = "menu", at["aria-expanded"] = !1, at;
          }, [Be.trigger, it.trigger, me]);
        oF(() => (B.update({
          inactiveTriggerProps: lt
        }), null));
        const xe = MX.useMemo(() => QU(DZe, {
            id: D,
            role: "menu",
            "aria-orientation": u === "horizontal" ? "horizontal" : void 0,
            "aria-labelledby": z?.id,
            onMouseMove() {
              B.set("allowMouseEnter", !0), Q.type === "menu" && B.set("hoverEnabled", !1);
            },
            onClick() {
              B.select("hoverEnabled") && B.set("hoverEnabled", !1);
            },
            onKeyDown(at) {
              const Je = B.select("keyboardEventRelay");
              Je && !at.isPropagationStopped() && Je(at);
            }
          }, et.floating, Be.floating, it.floating), [z, D, u, Q.type, B, et.floating, Be.floating, it.floating]),
          rt = Be.item ?? BE;
        V0n(B, {
          floatingRootContext: Ne,
          activeTriggerProps: Qe,
          inactiveTriggerProps: lt,
          popupProps: xe,
          itemProps: rt
        });
        const Ue = MX.useMemo(() => ({
            store: B,
            parent: A
          }), [B, A]),
          mt = K6f(KIn.Provider, {
            value: Ue,
            children: [g && dYl(H0n, {
              handle: g,
              store: B
            }), typeof n == "function" ? n({
              payload: ee
            }) : n]
          });
        return Q.type === void 0 || Q.type === "context-menu" ? dYl(Kys, {
          externalTree: G,
          children: mt
        }) : mt;
      }), process.env.NODE_ENV !== "production" && (JIn.displayName = "MenuRoot");
    }
  });
import * as X6f from "./react-runtime/react/esm-index-production.js";
import { jsx as hYl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Z6f(e) {
  const t = _de().store,
    n = X6f.useMemo(() => ({
      parentMenu: t
    }), [t]);
  return hYl(DOi.Provider, {
    value: n,
    children: hYl(JIn, {
      ...e
    })
  });
}
var Q6f = W({
  "MenuSubmenuRoot.js"() {
    I(), EPs(), Vse(), TPs();
  }
});
function IPs(e) {
  if (Uk(e) && e.hasAttribute("data-rootownerid")) return e.getAttribute("data-rootownerid");
  if (!que(e)) return IPs(Gve(e));
}
var pYl = W({
  "findRootOwnerId.js"() {
    I(), Uw();
  }
});
import * as J6f from "./react-runtime/react/esm-index-production.js";
import * as mYl from "./react-runtime/react-dom/esm-index-production.js";
function gYl(e, t) {
  const n = J6f.useRef(null);
  function i(s) {
    mYl.flushSync(() => {
      e.setOpen(!1, ih(EDe, s.nativeEvent, s.currentTarget));
    }), paf(n.current)?.focus();
  }
  function r(s) {
    const o = e.select("positionerElement");
    if (o && J6t(s, o)) e.context.beforeContentFocusGuardRef.current?.focus();else {
      mYl.flushSync(() => {
        e.setOpen(!1, ih(EDe, s.nativeEvent, s.currentTarget));
      });
      let a = haf(e.context.triggerFocusTargetRef.current || t.current);
      for (; a !== null && Gm(o, a);) {
        const c = a;
        if (a = Tys(a), a === c) break;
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
var fYl = W({
  "useTriggerFocusGuards.js"() {
    I(), Zy(), i_(), Eys(), fN();
  }
});
import * as vYl from "./react-runtime/react/esm-index-production.js";
function e4f(e) {
  const {
      enabled: t = !0,
      mouseDownAction: n,
      open: i
    } = e,
    r = vYl.useRef(!1);
  return vYl.useMemo(() => t ? {
    onMouseDown: s => {
      (n === "open" && !i || n === "close" && i) && (r.current = !0, $k(s.currentTarget).addEventListener("click", () => {
        r.current = !1;
      }, {
        once: !0
      }));
    },
    onClick: s => {
      r.current && (r.current = !1, s.preventBaseUIHandler());
    }
  } : BE, [t, n, i]);
}
var t4f = W({
  "useMixedToggleClickHandler.js"() {
    I(), O6(), e0();
  }
});
import * as m1e from "./react-runtime/react/esm-index-production.js";
import { jsx as exn, jsxs as n4f } from "./react-runtime/react/esm-jsx-runtime-production.js";
function i4f(e, t) {
  const n = tL(),
    [i, r] = m1e.useState(!1);
  return Bl(() => {
    e && t === w2 ? (r(!0), n.start(Wys, () => {
      r(!1);
    })) : e || (n.clear(), r(!1));
  }, [e, t, n]), i;
}
function r4f() {
  const e = eYl(!0);
  return m1e.useMemo(() => e ? {
    type: "menubar",
    context: e
  } : {
    type: void 0
  }, [e]);
}
var xPs,
  s4f = W({
    "MenuTrigger.js"() {
      I(), Ey(), lF(), O6(), P0e(), ay(), of(), e0(), qys(), Vse(), F6(), mp(), P$(), DSs(), kOl(), oCn(), pYl(), fYl(), TR(), t4f(), tYl(), Lse(), FAi(), X0n(), Oee(), W5(), fN(), i_(), e1n(), i1n(), L_t(), hSs(), Ase(), xPs = w0n(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            id: c,
            openOnHover: l,
            delay: u = 100,
            closeDelay: h = 0,
            handle: p,
            payload: g,
            ...f
          } = t,
          v = _de(!0),
          y = Y0n(p) ?? v?.store;
        if (!y) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Menu.Trigger> must be either used within a <Menu.Root> component or provided with a handle." : G_(85));
        const w = CR(c),
          E = y.useState("isTriggerActive", w),
          x = y.useState("floatingRootContext"),
          A = y.useState("isOpenedByTrigger", w),
          M = y.useState("triggerPopupId", w),
          D = m1e.useRef(null),
          L = r4f(),
          O = sIi(!0),
          F = n4e(),
          H = m1e.useMemo(() => F ?? new qAi(), [F]),
          B = zAi(H),
          G = t4e(),
          {
            registerTrigger: j,
            isMountedByThisTrigger: q
          } = W0n(w, D, y, {
            payload: g,
            closeDelay: h,
            parent: L,
            floatingTreeRoot: H,
            floatingNodeId: B,
            floatingParentNodeId: G,
            keyboardEventRelay: O?.relayKeyboardEvent
          }),
          z = L.type === "menubar",
          Y = y.useState("disabled"),
          Z = o || Y || z && L.context.disabled,
          {
            getButtonProps: X,
            buttonRef: K
          } = D$({
            disabled: Z,
            native: a
          });
        m1e.useEffect(() => {
          !A && L.type === void 0 && (y.context.allowMouseUpTriggerRef.current = !1);
        }, [y, A, L.type]);
        const Q = m1e.useRef(null),
          te = tL(),
          ee = Dl(je => {
            if (!Q.current) return;
            te.clear(), y.context.allowMouseUpTriggerRef.current = !1;
            const it = je.target;
            Gm(Q.current, it) || Gm(y.select("positionerElement"), it) || it === Q.current || it != null && IPs(it) === y.select("rootId") || MSs(je, Q.current) || H.events.emit("close", {
              domEvent: je,
              reason: I0n
            });
          });
        m1e.useEffect(() => {
          A && y.select("lastOpenChangeReason") === w2 && $k(Q.current).addEventListener("mouseup", ee, {
            once: !0
          });
        }, [A, ee, y]);
        const ne = z && L.context.hasSubmenuOpen,
          ce = J0n(x, {
            enabled: (l ?? ne) && !Z && (!z || ne && !q),
            handleClose: n1n({
              blockPointerEvents: !z
            }),
            mouseOnly: !0,
            move: !1,
            restMs: L.type === void 0 ? u : void 0,
            delay: {
              close: h
            },
            triggerElementRef: D,
            externalTree: H,
            isActiveTrigger: E,
            isClosing: () => y.select("transitionStatus") === "ending"
          }),
          le = i4f(A, y.select("lastOpenChangeReason")),
          ue = P_t(x, {
            enabled: !Z,
            event: A && z ? "click" : "mousedown",
            toggle: !0,
            ignoreMouse: !1,
            stickIfOpen: L.type === void 0 ? le : !1
          }),
          de = dSs(x, {
            enabled: !Z && ne
          }),
          pe = e4f({
            open: A,
            enabled: z,
            mouseDownAction: "open"
          }),
          fe = m1e.useMemo(() => QU(de.reference, ue.reference), [de.reference, ue.reference]),
          me = y.useState("triggerProps", q),
          {
            preFocusGuardRef: Ce,
            handlePreFocusGuardFocus: ye,
            handleFocusTargetFocus: ke
          } = gYl(y, D),
          Re = {
            disabled: Z,
            open: A
          },
          Ne = [Q, n, K, j, D],
          Ke = [fe, ce ?? BE, me, {
            "aria-haspopup": "menu",
            "aria-controls": M,
            id: w,
            onMouseDown: je => {
              if (y.select("open")) return;
              te.start(200, () => {
                y.context.allowMouseUpTriggerRef.current = !0;
              }), $k(je.currentTarget).addEventListener("mouseup", ee, {
                once: !0
              });
            }
          }, z ? {
            role: "menuitem"
          } : {}, pe, f, X],
          qe = pp("button", t, {
            enabled: !z,
            stateAttributesMapping: k_t,
            state: Re,
            ref: Ne,
            props: Ke
          });
        return z ? exn(SOl, {
          tag: "button",
          render: i,
          className: r,
          style: s,
          state: Re,
          refs: Ne,
          props: Ke,
          stateAttributesMapping: k_t
        }) : A ? n4f(m1e.Fragment, {
          children: [exn(xDe, {
            ref: Ce,
            onFocus: ye
          }, `${w}-pre-focus-guard`), exn(m1e.Fragment, {
            children: qe
          }, w), exn(xDe, {
            ref: y.context.triggerFocusTargetRef,
            onFocus: ke
          }, `${w}-post-focus-guard`)]
        }) : exn(m1e.Fragment, {
          children: qe
        }, w);
      }), process.env.NODE_ENV !== "production" && (xPs.displayName = "MenuTrigger");
    }
  });
import * as o4f from "./react-runtime/react/esm-index-production.js";
var POi,
  _Yl = W({
    "Separator.js"() {
      I(), mp(), POi = o4f.forwardRef(function (t, n) {
        const {
          className: i,
          render: r,
          orientation: s = "horizontal",
          style: o,
          ...a
        } = t;
        return pp("div", t, {
          state: {
            orientation: s
          },
          ref: n,
          props: [{
            role: "separator",
            "aria-orientation": s
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (POi.displayName = "Separator");
    }
  });
import * as txn from "./react-runtime/react/esm-index-production.js";