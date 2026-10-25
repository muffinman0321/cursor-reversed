function ysv(e) {
  const t = Ocu(12),
    {
      index: n,
      style: i,
      icons: r,
      selectedIcon: s
    } = e,
    o = n * bAn;
  let a;
  if (t[0] !== r || t[1] !== s || t[2] !== o || t[3] !== i) {
    const c = r.slice(o, o + bAn);
    let l;
    t[5] === Symbol.for("react.memo_cache_sentinel") ? (l = {
      className: "ui-9f619 ui-rvj5dj ui-1is1m60 ui-elks2q ui-1mmyrcj"
    }, t[5] = l) : l = t[5];
    const u = l;
    let h;
    t[6] !== i ? (h = {
      ...i,
      ...u.style
    }, t[6] = i, t[7] = h) : h = t[7];
    let p;
    t[8] !== r.length || t[9] !== s || t[10] !== o ? (p = (g, f) => {
      const v = g === DBi,
        b = v ? s === void 0 : s !== void 0 && Ccu(g, s);
      return MBi("button", {
        type: "button",
        ...{
          0: {
            className: "ui-1n2onr6 ui-78zum5 ui-h8yej3 ui-170hpbr ui-euugli ui-2lah0s ui-1ypdohk ui-6s0dn4 ui-l56j7k ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1m7fhj7 ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-g3p6pi ui-sagj69 ui-6ekqhr ui-1gnnqk1 ui-23750h ui-jbqb8w ui-qjnua1 ui-1heor9g ui-13b0p5u"
          },
          2: {
            className: "ui-1n2onr6 ui-78zum5 ui-h8yej3 ui-170hpbr ui-euugli ui-2lah0s ui-1ypdohk ui-6s0dn4 ui-l56j7k ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1m7fhj7 ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-g3p6pi ui-sagj69 ui-6ekqhr ui-1gnnqk1 ui-23750h ui-jbqb8w ui-qjnua1 ui-1qh17o ui-13b0p5u"
          },
          1: {
            className: "ui-1n2onr6 ui-78zum5 ui-h8yej3 ui-170hpbr ui-euugli ui-2lah0s ui-1ypdohk ui-6s0dn4 ui-l56j7k ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1m7fhj7 ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-g3p6pi ui-sagj69 ui-6ekqhr ui-1gnnqk1 ui-23750h ui-1heor9g ui-13b0p5u ui-flfp0o ui-qjnua1"
          },
          3: {
            className: "ui-1n2onr6 ui-78zum5 ui-h8yej3 ui-170hpbr ui-euugli ui-2lah0s ui-1ypdohk ui-6s0dn4 ui-l56j7k ui-972fbf ui-1ejq31n ui-gfja2r ui-11pwa6s ui-1qhh985 ui-1sy0etr ui-yj58a3 ui-1b16gh4 ui-1m7fhj7 ui-1k57tk5 ui-1t137rt ui-1wfwxd8 ui-1uczgqu ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-g3p6pi ui-sagj69 ui-6ekqhr ui-1gnnqk1 ui-23750h ui-1qh17o ui-13b0p5u ui-flfp0o ui-qjnua1"
          }
        }[!!v << 1 | !!b << 0],
        "aria-label": v ? "No icon" : g,
        "aria-posinset": o + f + 1,
        "aria-selected": b,
        "aria-setsize": r.length,
        "data-icon-color-picker-option": g,
        "data-icon-color-picker-none": v || void 0,
        "data-selected": b || void 0,
        role: "option",
        children: MBi(ki, {
          color: v ? "quaternary" : void 0,
          name: v ? PBi : g,
          size: "base"
        })
      }, g);
    }, t[8] = r.length, t[9] = s, t[10] = o, t[11] = p) : p = t[11], a = MBi("div", {
      className: u.className,
      style: h,
      children: c.map(p)
    }), t[0] = r, t[1] = s, t[2] = o, t[3] = i, t[4] = a;
  } else a = t[4];
  return a;
}
function Ssv(e, t) {
  const n = Math.ceil(e / bAn);
  return Math.min(n * LBi, t);
}
var DBi,
  PBi,
  bAn,
  LBi,
  Fcu,
  Bcu,
  ksv = W({
    "IconColorPickerGrid.js"() {
      "use strict";

      I(), Ncu(), Tcu(), ip(), DBi = "none", PBi = "slash-circle", bAn = 10, LBi = 29, Fcu = {
        cell: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-170hpbr",
          k7Eaqz: "ui-euugli",
          kmuXW: "ui-2lah0s",
          kkrTdU: "ui-1ypdohk",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kaIpWk: "ui-1m7fhj7",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kInvED: "ui-1wfwxd8",
          kjBf7l: "ui-1uczgqu",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          k1ekBW: "ui-1gbuem2",
          kIyJzY: "ui-g3p6pi ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          kGVxlE: "ui-1gnnqk1 ui-23750h",
          $$css: !0
        }
      }, Bcu = bsv(function (t) {
        const n = Ocu(13),
          {
            icons: i,
            height: r,
            listRef: s,
            selectedIcon: o
          } = t,
          a = Math.ceil(i.length / bAn);
        let c;
        n[0] !== i || n[1] !== o ? (c = {
          icons: i,
          selectedIcon: o
        }, n[0] = i, n[1] = o, n[2] = c) : c = n[2];
        const l = c;
        let u;
        n[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {
          className: "ui-h8yej3 ui-6ikm8r ui-1odjw0f ui-1rohswg ui-fk6m8"
        }, n[3] = u) : u = n[3];
        const h = u,
          p = Math.ceil(r / LBi);
        let g;
        n[4] !== r ? (g = {
          ...h.style,
          height: r
        }, n[4] = r, n[5] = g) : g = n[5];
        let f;
        return n[6] !== r || n[7] !== s || n[8] !== p || n[9] !== a || n[10] !== l || n[11] !== g ? (f = MBi(Pcu, {
          listRef: s,
          className: h.className,
          defaultHeight: r,
          rowComponent: ysv,
          rowCount: a,
          rowHeight: LBi,
          rowProps: l,
          overscanCount: p,
          style: g
        }), n[6] = r, n[7] = s, n[8] = p, n[9] = a, n[10] = l, n[11] = g, n[12] = f) : f = n[12], f;
      });
    }
  });
import * as Ucu from "./react-runtime/react/esm-index-production.js";
function gJe(e) {
  const t = Ucu.useContext(NBi);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PopoverRootContext is missing. Popover parts must be placed within <Popover.Root>." : G_(47));
  return t;
}
var NBi,
  fJe = W({
    "PopoverRootContext.js"() {
      I(), Ey(), NBi = Ucu.createContext(void 0), process.env.NODE_ENV !== "production" && (NBi.displayName = "PopoverRootContext");
    }
  });
import * as XFs from "./react-runtime/react/esm-index-production.js";
import * as wsv from "./react-runtime/react-dom/esm-index-production.js";
function Csv(e, t, n, i = !1) {
  const r = {
    ...z0n(t, n, i),
    disabled: !1,
    modal: !1,
    focusManagerModal: !1,
    instantType: void 0,
    openMethod: null,
    openChangeReason: null,
    titleElementId: void 0,
    descriptionElementId: void 0,
    stickIfOpen: !0,
    openOnHover: !1,
    closeDelay: 0,
    adaptiveOrigin: void 0,
    ...e
  };
  return r.open && e?.mounted === void 0 && (r.mounted = !0), r;
}
function Tsv(e) {
  return {
    popupRef: XFs.createRef(),
    onOpenChange: void 0,
    onOpenChangeComplete: void 0,
    triggerFocusTargetRef: XFs.createRef(),
    beforeContentFocusGuardRef: XFs.createRef(),
    stickIfOpenTimeout: new i_e(),
    triggerElements: e
  };
}
var $cu,
  Hcu,
  Wcu,
  Gcu,
  jcu,
  Esv = W({
    "PopoverStore.js"() {
      I(), lF(), Lse(), K0n(), Q6e(), d4t(), i_(), W5(), $cu = Object.defineProperty, Hcu = (e, t, n) => t in e ? $cu(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, Wcu = (e, t, n) => Hcu(e, typeof t != "symbol" ? t + "" : t, n), Gcu = {
        ...p4t,
        disabled: e => e.disabled,
        instantType: e => e.instantType,
        openMethod: e => e.openMethod,
        openChangeReason: e => e.openChangeReason,
        modal: e => e.modal,
        focusManagerModal: e => e.focusManagerModal,
        stickIfOpen: e => e.stickIfOpen,
        titleElementId: e => e.titleElementId,
        descriptionElementId: e => e.descriptionElementId,
        openOnHover: e => e.openOnHover,
        closeDelay: e => e.closeDelay,
        adaptiveOrigin: e => e.adaptiveOrigin
      }, jcu = class extends kDe {
        constructor(e, t, n) {
          const i = new L0e();
          super(Csv(e, i, t, n), Tsv(i), Gcu), Wcu(this, "setOpen", (r, s) => {
            const o = s.reason === w2,
              a = s.reason === r_e && s.event.detail === 0,
              c = !r && (s.reason === RZe || s.reason == null),
              l = lSs(s),
              u = this.select("activeTriggerId");
            if (!r && s.reason === E0n && s.trigger == null && u != null && (s.trigger = this.context.triggerElements.getById(u) ?? this.select("activeTriggerElement") ?? void 0), this.context.onOpenChange?.(r, s), s.isCanceled) return;
            this.state.floatingRootContext.dispatchOpenChange(r, s);
            const h = () => {
              const g = pRi(this.state, r, s.trigger, l());
              g.openChangeReason = s.reason, this.update(g);
            };
            o ? (this.set("stickIfOpen", !0), this.context.stickIfOpenTimeout.start(Wys, () => {
              this.set("stickIfOpen", !1);
            }), wsv.flushSync(h)) : h();
            let p;
            a ? p = "click" : c ? p = "dismiss" : s.reason === EDe && (p = "focus"), this.set("instantType", p);
          });
        }
      };
    }
  });
import * as ZFs from "./react-runtime/react/esm-index-production.js";
import { jsxs as Isv, jsx as yAn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xsv(e) {
  return gJe(!0) ? yAn(OBi, {
    props: e
  }) : yAn(Kys, {
    children: yAn(OBi, {
      props: e
    })
  });
}
function Asv(e, t) {
  const n = hRi((i, r) => new jcu(t, i, r));
  return ZFs.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]), n;
}
function Rsv({
  store: e,
  modal: t
}) {
  const n = e.useState("floatingRootContext"),
    i = N_t(n, {
      outsidePressEvent: {
        mouse: t === "trap-focus" ? "sloppy" : "intentional",
        touch: "sloppy"
      }
    }),
    r = i.reference,
    s = i.floating;
  return V0n(e, {
    activeTriggerProps: r,
    inactiveTriggerProps: r,
    popupProps: s
  }), null;
}
var OBi,
  Msv = W({
    "PopoverRoot.js"() {
      I(), P0e(), fJe(), Esv(), Zy(), W5(), i_(), Oee(), O_t(), OBi = t4t(function ({
        props: t
      }) {
        const {
            children: n,
            open: i,
            defaultOpen: r = !1,
            onOpenChange: s,
            onOpenChangeComplete: o,
            modal: a = !1,
            handle: c,
            triggerId: l,
            defaultTriggerId: u = null
          } = t,
          h = Asv(c, {
            modal: a,
            open: r,
            openProp: i,
            activeTriggerId: u,
            triggerIdProp: l
          });
        h.useControlledProp("openProp", i), h.useControlledProp("triggerIdProp", l);
        const p = h.useState("open"),
          g = h.useState("mounted"),
          f = h.useState("payload");
        h.useContextCallback("onOpenChange", s), h.useContextCallback("onOpenChangeComplete", o), Okl(h, p), G0n(h);
        const {
          forceUnmount: v
        } = j0n(p, h, () => {
          h.update({
            stickIfOpen: !0,
            openChangeReason: null
          });
        });
        h.useSyncedValues({
          modal: a
        }), ZFs.useEffect(() => {
          p || h.context.stickIfOpenTimeout.clear();
        }, [h, p]), ZFs.useImperativeHandle(t.actionsRef, () => ({
          unmount: v,
          close: () => h.setOpen(!1, ih(e4e))
        }), [v, h]);
        const b = p || g;
        return Isv(NBi.Provider, {
          value: h,
          children: [c && yAn(H0n, {
            handle: c,
            store: h
          }), b && yAn(Rsv, {
            store: h,
            modal: a
          }), typeof n == "function" ? n({
            payload: f
          }) : n]
        });
      }), process.env.NODE_ENV !== "production" && (OBi.displayName = "PopoverRootComponent");
    }
  }),
  Vcu,
  Dsv = W({
    "constants.js"() {
      I(), Vcu = 300;
    }
  });
import * as QFs from "./react-runtime/react/esm-index-production.js";
import { jsx as JFs, jsxs as Psv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var e3s,
  Lsv = W({
    "PopoverTrigger.js"() {
      I(), Ey(), P0e(), fJe(), P$(), F6(), mp(), Lse(), Dsv(), TR(), FAi(), fYl(), c1n(), X0n(), W5(), e1n(), i1n(), i_(), L_t(), e3s = w0n(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            handle: c,
            payload: l,
            openOnHover: u = !1,
            delay: h = Vcu,
            closeDelay: p = 0,
            id: g,
            ...f
          } = t,
          v = gJe(!0),
          y = Y0n(c) ?? v;
        if (!y) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Popover.Trigger> must be either used within a <Popover.Root> component or provided with a handle." : G_(74));
        const w = CR(g),
          E = y.useState("isTriggerActive", w),
          x = y.useState("floatingRootContext"),
          A = y.useState("isOpenedByTrigger", w),
          M = y.useState("triggerPopupId", w),
          D = QFs.useRef(null),
          {
            registerTrigger: L,
            isMountedByThisTrigger: O
          } = W0n(w, D, y, {
            payload: l,
            disabled: o,
            openOnHover: u,
            closeDelay: p
          }),
          F = y.useState("openChangeReason"),
          H = y.useState("stickIfOpen"),
          B = y.useState("openMethod"),
          G = y.useState("focusManagerModal"),
          j = J0n(x, {
            enabled: !o && u && (B !== "touch" || F !== r_e),
            mouseOnly: !0,
            move: !1,
            handleClose: n1n(),
            restMs: h,
            delay: {
              close: p
            },
            triggerElementRef: D,
            isActiveTrigger: E,
            isClosing: () => y.select("transitionStatus") === "ending"
          }),
          q = P_t(x, {
            stickIfOpen: H
          }),
          z = ASs(() => y.select("open"), le => {
            y.set("openMethod", le);
          }),
          Y = y.useState("triggerProps", O),
          {
            getButtonProps: Z,
            buttonRef: X
          } = D$({
            disabled: o,
            native: a
          }),
          K = {
            open(le) {
              return le && F === r_e ? k_t.open(le) : Z6t.open(le);
            }
          },
          {
            preFocusGuardRef: Q,
            handlePreFocusGuardFocus: te,
            handleFocusTargetFocus: ee
          } = gYl(y, D),
          oe = pp("button", t, {
            state: {
              disabled: o,
              open: A
            },
            ref: [X, n, L, D],
            props: [q.reference, j, Y, z, {
              [GAi]: "",
              id: w,
              "aria-haspopup": "dialog",
              "aria-expanded": A,
              "aria-controls": M
            }, f, Z],
            stateAttributesMapping: K
          }),
          ce = JFs(QFs.Fragment, {
            children: oe
          }, w);
        return O && !G ? Psv(QFs.Fragment, {
          children: [JFs(xDe, {
            ref: Q,
            onFocus: te
          }), ce, JFs(xDe, {
            ref: y.context.triggerFocusTargetRef,
            onFocus: ee
          })]
        }) : ce;
      }), process.env.NODE_ENV !== "production" && (e3s.displayName = "PopoverTrigger");
    }
  });
import * as qcu from "./react-runtime/react/esm-index-production.js";
function Nsv() {
  const e = qcu.useContext(FBi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Popover.Portal> is missing." : G_(45));
  return e;
}
var FBi,
  zcu = W({
    "PopoverPortalContext.js"() {
      I(), Ey(), FBi = qcu.createContext(void 0), process.env.NODE_ENV !== "production" && (FBi.displayName = "PopoverPortalContext");
    }
  });
import * as Osv from "./react-runtime/react/esm-index-production.js";
import { jsx as Kcu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var t3s,
  Fsv = W({
    "PopoverPortal.js"() {
      I(), fJe(), zcu(), D_t(), t3s = Osv.forwardRef(function (t, n) {
        const {
          keepMounted: i = !1,
          ...r
        } = t;
        return gJe().useState("mounted") || i ? Kcu(FBi.Provider, {
          value: i,
          children: Kcu(M_t, {
            ref: n,
            ...r
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (t3s.displayName = "PopoverPortal");
    }
  });
import * as Ycu from "./react-runtime/react/esm-index-production.js";
function Bsv() {
  const e = Ycu.useContext(BBi);
  if (!e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: PopoverPositionerContext is missing. PopoverPositioner parts must be placed within <Popover.Positioner>." : G_(46));
  return e;
}
var BBi,
  Xcu = W({
    "PopoverPositionerContext.js"() {
      I(), Ey(), BBi = Ycu.createContext(void 0), process.env.NODE_ENV !== "production" && (BBi.displayName = "PopoverPositionerContext");
    }
  });
import * as Zcu from "./react-runtime/react/esm-index-production.js";
import { jsxs as Usv, jsx as Qcu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var n3s,
  $sv = W({
    "PopoverPositioner.js"() {
      I(), _4t(), of(), fJe(), Xcu(), S4t(), zcu(), h1n(), Lse(), $0n(), w4t(), FRi(), Oee(), i_(), n3s = Zcu.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            anchor: o,
            positionMethod: a,
            side: c,
            align: l,
            sideOffset: u,
            alignOffset: h,
            collisionBoundary: p = "clipping-ancestors",
            collisionPadding: g,
            arrowPadding: f,
            sticky: v,
            disableAnchorTracking: b = !1,
            collisionAvoidance: y = R0n,
            ...w
          } = t,
          E = gJe(),
          x = Nsv(),
          A = zAi(),
          M = E.useState("floatingRootContext"),
          D = E.useState("mounted"),
          L = E.useState("open"),
          O = E.useState("openChangeReason"),
          F = E.useState("activeTriggerElement"),
          H = E.useState("modal"),
          B = E.useState("openMethod"),
          G = E.useState("positionerElement"),
          j = E.useState("instantType"),
          q = E.useState("transitionStatus"),
          z = E.useState("adaptiveOrigin"),
          Y = Zcu.useRef(null),
          Z = B0n(G),
          X = y4t({
            anchor: o,
            floatingRootContext: M,
            positionMethod: a,
            mounted: D,
            side: c,
            sideOffset: u,
            align: l,
            alignOffset: h,
            arrowPadding: f,
            collisionBoundary: p,
            collisionPadding: g,
            sticky: v,
            disableAnchorTracking: b,
            keepMounted: x,
            nodeId: A,
            collisionAvoidance: y,
            adaptiveOrigin: z
          }),
          K = M.useState("domReferenceElement");
        Bl(() => {
          const oe = K,
            ce = Y.current;
          if (oe && (Y.current = oe), ce && oe && oe !== ce) {
            E.set("instantType", void 0);
            const le = new AbortController();
            return Z(() => {
              E.set("instantType", "trigger-change");
            }, le.signal), () => {
              le.abort();
            };
          }
        }, [K, Z, E]);
        const Q = H === !0 && O !== w2;
        ORi(L && Q, B === "touch", G, F);
        const te = E.useStateSetter("positionerElement"),
          ee = {
            open: L,
            side: X.side,
            align: X.align,
            anchorHidden: X.anchorHidden,
            instant: j
          },
          ne = k4t(t, ee, {
            styles: X.positionerStyles,
            transitionStatus: q,
            props: w,
            refs: [n, te],
            hidden: !D,
            inert: !L
          });
        return Usv(BBi.Provider, {
          value: X,
          children: [D && Q && Qcu(H_t, {
            inert: v4t(!L),
            cutout: F
          }), Qcu(zys, {
            id: A,
            children: ne
          })]
        });
      }), process.env.NODE_ENV !== "production" && (n3s.displayName = "PopoverPositioner");
    }
  });
import * as UBi from "./react-runtime/react/esm-index-production.js";
function Hsv() {
  const [e, t] = UBi.useState(0),
    n = Dl(() => (t(r => r + 1), () => {
      t(r => Math.max(0, r - 1));
    }));
  return {
    context: UBi.useMemo(() => ({
      register: n
    }), [n]),
    hasClosePart: e > 0
  };
}
function Wsv() {
  const e = UBi.useContext($Bi);
  Bl(() => e?.register(), [e]);
}
var $Bi,
  Jcu = W({
    "closePart.js"() {
      I(), of(), ay(), $Bi = UBi.createContext(void 0), process.env.NODE_ENV !== "production" && ($Bi.displayName = "ClosePartContext");
    }
  });
import * as Gsv from "./react-runtime/react/esm-index-production.js";
import { jsx as elu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var i3s,
  jsv = W({
    "PopoverPopup.js"() {
      I(), Uw(), fJe(), Xcu(), F6(), pG(), mp(), g1n(), YSs(), G_t(), Jcu(), _Ri(), W5(), P0n(), i_(), i3s = Gsv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            initialFocus: o,
            finalFocus: a,
            ...c
          } = t,
          l = gJe(),
          u = Bsv(),
          h = zSs(!0) != null,
          {
            context: p,
            hasClosePart: g
          } = Hsv(),
          f = l.useState("open"),
          v = l.useState("openMethod"),
          b = l.useState("instantType"),
          y = l.useState("transitionStatus"),
          w = l.useState("popupProps"),
          E = l.useState("titleElementId"),
          x = l.useState("descriptionElementId"),
          A = l.useState("modal"),
          M = l.useState("mounted"),
          D = l.useState("openChangeReason"),
          L = l.useState("activeTriggerElement"),
          O = l.useState("floatingRootContext"),
          F = O.useState("floatingId"),
          H = l.useState("disabled"),
          B = l.useState("openOnHover"),
          G = l.useState("closeDelay");
        hG({
          open: f,
          ref: l.context.popupRef,
          onComplete() {
            f && l.context.onOpenChangeComplete?.(!0);
          }
        }), vRi(O, {
          enabled: B && !H,
          closeDelay: G
        });
        const j = o === void 0 ? Dkl(l.context.popupRef) : o,
          q = A !== !1 && g;
        l.useSyncedValue("focusManagerModal", q);
        const z = l.useStateSetter("popupElement"),
          Y = {
            open: f,
            side: u.side,
            align: u.align,
            instant: b,
            transitionStatus: y
          },
          Z = pp("div", t, {
            state: Y,
            ref: [n, l.context.popupRef, z],
            props: [w, {
              id: F,
              role: "dialog",
              ...DZe,
              "aria-labelledby": E,
              "aria-describedby": x,
              onKeyDown(X) {
                h && C4t.has(X.key) && X.stopPropagation();
              }
            }, W_t(y), c],
            stateAttributesMapping: w_t
          });
        return elu(D0n, {
          context: O,
          openInteractionType: v,
          modal: q,
          disabled: !M || D === w2,
          initialFocus: j,
          returnFocus: a,
          restoreFocus: "popup",
          previousFocusableElement: Uk(L) ? L : void 0,
          nextFocusableElement: l.context.triggerFocusTargetRef,
          beforeContentFocusGuardRef: l.context.beforeContentFocusGuardRef,
          children: elu($Bi.Provider, {
            value: p,
            children: Z
          })
        });
      }), process.env.NODE_ENV !== "production" && (i3s.displayName = "PopoverPopup");
    }
  });
import * as Vsv from "./react-runtime/react/esm-index-production.js";
var r3s,
  qsv = W({
    "PopoverTitle.js"() {
      I(), fJe(), mp(), TR(), r3s = Vsv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          a = gJe(),
          c = CR(o.id);
        return a.useSyncedValueWithCleanup("titleElementId", c), pp("h2", t, {
          ref: n,
          props: [{
            id: c
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (r3s.displayName = "PopoverTitle");
    }
  });
import * as zsv from "./react-runtime/react/esm-index-production.js";
var s3s,
  Ksv = W({
    "PopoverDescription.js"() {
      I(), fJe(), TR(), mp(), s3s = zsv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          a = gJe(),
          c = CR(o.id);
        return a.useSyncedValueWithCleanup("descriptionElementId", c), pp("p", t, {
          ref: n,
          props: [{
            id: c
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (s3s.displayName = "PopoverDescription");
    }
  });
import * as Ysv from "./react-runtime/react/esm-index-production.js";
var o3s,
  Xsv = W({
    "PopoverClose.js"() {
      I(), fJe(), mp(), Zy(), Jcu(), P$(), i_(), o3s = Ysv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            ...c
          } = t,
          {
            buttonRef: l,
            getButtonProps: u
          } = D$({
            disabled: o,
            focusableWhenDisabled: !1,
            native: a
          }),
          h = gJe();
        return Wsv(), pp("button", t, {
          ref: [n, l],
          props: [{
            onClick(g) {
              h.setOpen(!1, ih(E0n, g.nativeEvent));
            }
          }, c, u]
        });
      }), process.env.NODE_ENV !== "production" && (o3s.displayName = "PopoverClose");
    }
  });
import { jsx as IPe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fSt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Zsv, useContext as Qsv } from "./react-runtime/react/esm-index-production.js";
function Jsv(e) {
  const t = fSt(16);
  let n, i, r, s;
  t[0] !== e ? ({
    open: i,
    defaultOpen: s,
    onOpenChange: n,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const o = s === void 0 ? !1 : s,
    [a, c] = iq(i, o, void 0, "Popover.Root");
  let l;
  t[5] !== n || t[6] !== c ? (l = (g, f) => {
    n?.(g, f), f.isCanceled || c(g);
  }, t[5] = n, t[6] = c, t[7] = l) : l = t[7];
  const u = l;
  let h;
  t[8] !== o || t[9] !== u || t[10] !== i || t[11] !== r ? (h = IPe(xsv, {
    modal: !1,
    ...r,
    defaultOpen: o,
    onOpenChange: u,
    open: i
  }), t[8] = o, t[9] = u, t[10] = i, t[11] = r, t[12] = h) : h = t[12];
  let p;
  return t[13] !== a || t[14] !== h ? (p = IPe(a3s.Provider, {
    value: a,
    children: h
  }), t[13] = a, t[14] = h, t[15] = p) : p = t[15], p;
}
function eov(e) {
  const t = fSt(2);
  let n;
  return t[0] !== e ? (n = IPe(e3s, {
    "data-component": "popover-trigger",
    ...e
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function tov(e) {
  const t = fSt(14),
    {
      anchor: n,
      children: i,
      placement: r,
      offset: s,
      surfaceStyle: o,
      positionerStyle: a,
      surfaceName: c,
      finalFocus: l,
      initialFocus: u,
      "aria-label": h
    } = e,
    p = r === void 0 ? "bottom" : r,
    g = s === void 0 ? 8 : s,
    v = U6() ?? void 0;
  let b;
  t[0] !== n || t[1] !== h || t[2] !== i || t[3] !== l || t[4] !== u || t[5] !== g || t[6] !== p || t[7] !== a || t[8] !== c || t[9] !== o ? (b = IPe(nov, {
    anchor: n,
    ariaLabel: h,
    finalFocus: l,
    initialFocus: u,
    offset: g,
    placement: p,
    positionerStyle: a,
    surfaceName: c,
    surfaceStyle: o,
    children: i
  }), t[0] = n, t[1] = h, t[2] = i, t[3] = l, t[4] = u, t[5] = g, t[6] = p, t[7] = a, t[8] = c, t[9] = o, t[10] = b) : b = t[10];
  let y;
  return t[11] !== v || t[12] !== b ? (y = IPe(t3s, {
    container: v,
    children: b
  }), t[11] = v, t[12] = b, t[13] = y) : y = t[13], y;
}
function nov(e) {
  const t = fSt(64),
    {
      anchor: n,
      children: i,
      placement: r,
      offset: s,
      surfaceStyle: o,
      positionerStyle: a,
      surfaceName: c,
      ariaLabel: l,
      finalFocus: u,
      initialFocus: h
    } = e,
    p = Qsv(a3s),
    g = UZe(r, s, !1),
    {
      zIndex: f,
      portalLayerStyles: v
    } = Uee("popover", !0);
  let b;
  t[0] !== a ? (b = K_t(Y_t, X_t, a), t[0] = a, t[1] = b) : b = t[1];
  const y = b;
  let w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z;
  if (t[2] !== n || t[3] !== l || t[4] !== v || t[5] !== f || t[6] !== g.align || t[7] !== g.alignOffset || t[8] !== g.collisionAvoidance || t[9] !== g.positionMethod || t[10] !== g.side || t[11] !== g.sideOffset || t[12] !== y.className || t[13] !== y.style || t[14] !== c || t[15] !== o) {
    x = Pn(T4t, ZRi, OZe, dks, o), E = n3s, G = g.align, j = g.alignOffset, q = n, z = y.className, Y = g.collisionAvoidance, Z = 8, A = "popover-positioner", M = c, D = g.positionMethod, L = g.side, O = g.sideOffset;
    let te;
    t[33] !== f ? (te = f !== null ? {
      zIndex: f
    } : {}, t[33] = f, t[34] = te) : te = t[34], t[35] !== v || t[36] !== y.style || t[37] !== te ? (F = {
      ...y.style,
      ...v,
      ...te
    }, t[35] = v, t[36] = y.style, t[37] = te, t[38] = F) : F = t[38], w = i3s, H = l, B = ri("ui-popover", x.className), t[2] = n, t[3] = l, t[4] = v, t[5] = f, t[6] = g.align, t[7] = g.alignOffset, t[8] = g.collisionAvoidance, t[9] = g.positionMethod, t[10] = g.side, t[11] = g.sideOffset, t[12] = y.className, t[13] = y.style, t[14] = c, t[15] = o, t[16] = w, t[17] = E, t[18] = x, t[19] = A, t[20] = M, t[21] = D, t[22] = L, t[23] = O, t[24] = F, t[25] = H, t[26] = B, t[27] = G, t[28] = j, t[29] = q, t[30] = z, t[31] = Y, t[32] = Z;
  } else w = t[16], E = t[17], x = t[18], A = t[19], M = t[20], D = t[21], L = t[22], O = t[23], F = t[24], H = t[25], B = t[26], G = t[27], j = t[28], q = t[29], z = t[30], Y = t[31], Z = t[32];
  const X = p ? "Escape" : void 0;
  let K;
  t[39] !== w || t[40] !== i || t[41] !== u || t[42] !== h || t[43] !== x.style || t[44] !== c || t[45] !== X || t[46] !== H || t[47] !== B ? (K = IPe(w, {
    "aria-label": H,
    className: B,
    "data-block-global-shortcuts": X,
    "data-component": "popover-popup",
    "data-surface-name": c,
    finalFocus: u,
    initialFocus: h,
    style: x.style,
    children: i
  }), t[39] = w, t[40] = i, t[41] = u, t[42] = h, t[43] = x.style, t[44] = c, t[45] = X, t[46] = H, t[47] = B, t[48] = K) : K = t[48];
  let Q;
  return t[49] !== E || t[50] !== A || t[51] !== M || t[52] !== D || t[53] !== L || t[54] !== O || t[55] !== F || t[56] !== K || t[57] !== G || t[58] !== j || t[59] !== q || t[60] !== z || t[61] !== Y || t[62] !== Z ? (Q = IPe(E, {
    align: G,
    alignOffset: j,
    anchor: q,
    className: z,
    collisionAvoidance: Y,
    collisionPadding: Z,
    "data-component": A,
    "data-surface-name": M,
    positionMethod: D,
    side: L,
    sideOffset: O,
    style: F,
    children: K
  }), t[49] = E, t[50] = A, t[51] = M, t[52] = D, t[53] = L, t[54] = O, t[55] = F, t[56] = K, t[57] = G, t[58] = j, t[59] = q, t[60] = z, t[61] = Y, t[62] = Z, t[63] = Q) : Q = t[63], Q;
}
function iov(e) {
  const t = fSt(3);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    className: "ui-dj266r ui-14z9mp ui-fynt6u ui-1lziwak ui-1qlqyl8 ui-k50ysn"
  }, t[0] = n) : n = t[0];
  const i = n;
  let r;
  return t[1] !== e ? (r = IPe(r3s, {
    className: i.className,
    "data-component": "popover-title",
    style: i.style,
    ...e
  }), t[1] = e, t[2] = r) : r = t[2], r;
}
function rov(e) {
  const t = fSt(3);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {
    className: "ui-dj266r ui-14z9mp ui-at24cr ui-1lziwak ui-1wm8ruf ui-19aaqeu"
  }, t[0] = n) : n = t[0];
  const i = n;
  let r;
  return t[1] !== e ? (r = IPe(s3s, {
    className: i.className,
    "data-component": "popover-description",
    style: i.style,
    ...e
  }), t[1] = e, t[2] = r) : r = t[2], r;
}
function sov(e) {
  const t = fSt(2);
  let n;
  return t[0] !== e ? (n = IPe(o3s, {
    "data-component": "popover-close",
    ...e
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
var a3s,
  T1e,
  HBi = W({
    "Popover.js"() {
      "use strict";

      I(), Ac(), FZe(), h_e(), ide(), Tf(), rde(), sde(), Msv(), Lsv(), $6(), Fsv(), $ee(), $sv(), jsv(), qsv(), Ksv(), Xsv(), a3s = Zsv(!1), (function (e) {
        e.Root = Jsv, e.Trigger = eov, e.Popup = tov, e.Title = iov, e.Description = rov, e.Close = sov;
      })(T1e || (T1e = {}));
    }
  });
import { jsx as BD, jsxs as c3s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vSt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as l3s, useDeferredValue as oov, useRef as u3s, useEffect as tlu, forwardRef as aov } from "./react-runtime/react/esm-index-production.js";
function d3s(e) {
  return alu.includes(e);
}
function nlu(e) {
  return clu.includes(e);
}
function vJe(e) {
  if (typeof e != "object" || e === null) return;
  const t = "icon" in e ? e.icon : void 0,
    n = "colorId" in e ? e.colorId : void 0;
  if (!(typeof t != "string" || typeof n != "string")) return d3s(t) && nlu(n) ? {
    icon: t,
    colorId: n
  } : void 0;
}
function h3s(e) {
  const {
    icon: t,
    colorId: n
  } = e;
  if (t === void 0 && n === void 0) return;
  const i = typeof t == "string" && d3s(t) ? t : llu,
    r = typeof n == "string" && nlu(n) ? n : ulu;
  return {
    icon: i,
    colorId: r
  };
}
function WBi(e) {
  return Nvt[e];
}
function ilu(e) {
  return !e.toLowerCase().includes("legacy") && !e.includes("filled");
}
function cov(e) {
  if (m3s === void 0) {
    const t = new Map();
    for (const n of D6e) {
      if (!ilu(n)) continue;
      const i = WBi(n),
        r = t.get(i);
      r === void 0 ? t.set(i, [n.toLowerCase()]) : r.push(n.toLowerCase());
    }
    m3s = new Map(Array.from(t, ([n, i]) => [n, i.join(" ")]));
  }
  return m3s.get(WBi(e)) ?? e.toLowerCase();
}
function lov({
  candidate: e,
  incumbent: t
}) {
  const n = p3s.includes(e) ? 0 : 1,
    i = p3s.includes(t) ? 0 : 1;
  return n !== i ? n - i : e.length !== t.length ? e.length - t.length : e.localeCompare(t);
}
function rlu(e) {
  const t = new Map();
  for (const n of e) {
    const i = WBi(n),
      r = t.get(i);
    (r === void 0 || lov({
      candidate: n,
      incumbent: r
    }) < 0) && t.set(i, n);
  }
  return e.filter(n => t.get(WBi(n)) === n);
}
function uov(e, t) {
  const n = cov(e);
  return t.every(i => n.includes(i));
}
function dov(e) {
  return e !== null && "closest" in e && typeof e.closest == "function";
}
function SAn(e) {
  const t = vSt(6),
    {
      value: n,
      size: i,
      "aria-label": r,
      placeholder: s,
      muted: o
    } = e,
    a = i === void 0 ? "base" : i,
    c = s === void 0 ? !1 : s,
    l = o === void 0 ? !1 : o,
    u = c ? void 0 : n.colorId === "default" ? "secondary" : n.colorId,
    h = c || !l ? null : flu[n.colorId];
  let p;
  return t[0] !== r || t[1] !== a || t[2] !== u || t[3] !== h || t[4] !== n.icon ? (p = BD("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-xymvpz",
    children: BD(ki, {
      name: n.icon,
      size: a,
      color: u,
      rootStyle: h,
      "aria-label": r
    })
  }), t[0] = r, t[1] = a, t[2] = u, t[3] = h, t[4] = n.icon, t[5] = p) : p = t[5], p;
}