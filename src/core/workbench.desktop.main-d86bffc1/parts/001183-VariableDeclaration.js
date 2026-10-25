var bYl,
  APs,
  a4f = W({
    "MenuSubmenuTrigger.js"() {
      I(), Ey(), Ays(), tCn(), c6t(), e0(), ay(), of(), Vse(), TR(), F6(), l4e(), XIn(), mp(), uyt(), TPs(), W5(), e1n(), i1n(), L_t(), i_(), dyl(), bYl = {
        "aria-expanded": void 0
      }, APs = txn.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            label: o,
            id: a,
            nativeButton: c = !1,
            openOnHover: l = !0,
            delay: u = 100,
            closeDelay: h = 0,
            disabled: p = !1,
            ...g
          } = t,
          f = uYl();
        if (!f?.parentMenu) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Menu.SubmenuTrigger> must be placed in <Menu.SubmenuRoot>." : G_(37));
        const v = c4e({
            guess: !0,
            label: o
          }),
          b = E8t(),
          {
            store: y
          } = _de(),
          w = CR(a),
          E = y.useState("open"),
          x = y.useState("floatingRootContext"),
          A = y.useState("floatingTreeRoot"),
          M = y.useState("triggerPopupId", w),
          D = Lkl(w, y),
          L = Dl(fe => {
            D(fe), fe !== null && y.select("open") && y.select("activeTriggerId") == null && y.update({
              activeTriggerId: w ?? null,
              activeTriggerElement: fe,
              closeDelay: h
            });
          }),
          O = txn.useRef(null),
          F = txn.useCallback(fe => {
            O.current = fe, y.set("activeTriggerElement", fe);
          }, [y]);
        Bl(() => (L(O.current), () => L(null)), [L, w, y]), y.useSyncedValue("closeDelay", h);
        const H = f.parentMenu,
          B = y.useState("disabled"),
          G = H.useState("disabled"),
          j = p || B || G;
        process.env.NODE_ENV !== "production" && txn.useEffect(() => {
          const fe = O.current;
          if (fe && xys(fe) && !j) {
            const me = hDe.captureOwnerStack?.() || "";
            n6t(`A disabled element was detected on <Menu.SubmenuTrigger>. To properly disable the trigger, use the \`disabled\` prop on the component instead of setting it on the rendered element.${me}`);
          }
        });
        const q = H.useState("itemProps"),
          z = H.useState("isActive", v.index),
          Y = txn.useMemo(() => ({
            type: "submenu-trigger",
            setActive() {
              H.select("highlightItemOnHover") && H.set("activeIndex", v.index);
            }
          }), [H, v.index]),
          {
            getItemProps: Z,
            itemRef: X
          } = TOi({
            closeOnClick: !1,
            disabled: j,
            highlighted: z,
            id: w,
            store: y,
            typingRef: H.context.typingRef,
            nativeButton: c,
            itemMetadata: Y,
            nodeId: b?.context.nodeId
          }),
          K = y.useState("hoverEnabled"),
          Q = J0n(x, {
            enabled: K && l && !j,
            handleClose: n1n({
              blockPointerEvents: !0
            }),
            mouseOnly: !0,
            move: !0,
            restMs: u,
            delay: {
              open: u,
              close: h
            },
            shouldOpen: u > 0 ? () => H.select("allowMouseEnter") : void 0,
            triggerElementRef: O,
            externalTree: A,
            isClosing: () => y.select("transitionStatus") === "ending",
            guardStaleOpen: !0
          }),
          ee = P_t(x, {
            enabled: !j,
            event: "mousedown",
            toggle: !l,
            ignoreMouse: l,
            stickIfOpen: !1
          }).reference ?? BE,
          ne = y.useState("triggerProps", !0);
        delete ne.id;
        const oe = {
            disabled: j,
            highlighted: z,
            open: E
          },
          ce = y.useState("openMethod"),
          ue = y.useState("lastOpenChangeReason") === o4t || ce === "keyboard";
        return pp("div", t, {
          state: oe,
          stateAttributesMapping: Z6t,
          props: [ee, Q, ne, q, E && ue && oys ? bYl : void 0, {
            "aria-controls": M,
            tabIndex: E || z ? 0 : -1,
            onBlur() {
              z && H.set("activeIndex", null);
            }
          }, g, Z],
          ref: [n, v.ref, X, L, F]
        });
      }), process.env.NODE_ENV !== "production" && (APs.displayName = "MenuSubmenuTrigger");
    }
  });
function c4f() {
  return new yYl();
}
var yYl,
  l4f = W({
    "MenuHandle.js"() {
      I(), cYl(), lRi(), yYl = class extends F0n {
        constructor() {
          super(z6f(), "Menu");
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
import * as DQe from "./react-runtime/react/esm-index-production.js";
import { jsx as RPs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function u4f(e) {
  const [t, n] = DQe.useState({
      getBoundingClientRect() {
        return DOMRect.fromRect({
          width: 0,
          height: 0,
          x: 0,
          y: 0
        });
      }
    }),
    i = DQe.useRef(null),
    r = DQe.useRef(null),
    s = DQe.useRef(null),
    o = DQe.useRef(null),
    a = DQe.useRef(!0),
    c = DQe.useRef(null),
    l = vZe(),
    u = DQe.useMemo(() => ({
      anchor: t,
      setAnchor: n,
      actionsRef: s,
      backdropRef: i,
      internalBackdropRef: r,
      positionerRef: o,
      allowMouseUpTriggerRef: a,
      initialCursorPointRef: c,
      rootId: l
    }), [t, l]);
  return RPs(wOi.Provider, {
    value: u,
    children: RPs(KIn.Provider, {
      value: void 0,
      children: RPs(JIn, {
        ...e
      })
    })
  });
}
var d4f = W({
  "ContextMenuRoot.js"() {
    I(), b_t(), T8t(), Vse(), EPs();
  }
});
import * as hyt from "./react-runtime/react/esm-index-production.js";
var MPs,
  LOi,
  h4f = W({
    "ContextMenuTrigger.js"() {
      I(), ede(), O6(), lF(), T8t(), Vse(), mp(), Zy(), F6(), pYl(), i_(), eX(), fN(), MPs = 500, LOi = hyt.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          {
            setAnchor: a,
            actionsRef: c,
            internalBackdropRef: l,
            backdropRef: u,
            positionerRef: h,
            allowMouseUpTriggerRef: p,
            initialCursorPointRef: g,
            rootId: f
          } = zIn(!1),
          {
            store: v
          } = _de(!1),
          b = v.useState("open"),
          y = v.useState("disabled"),
          w = hyt.useRef(null),
          E = hyt.useRef(null),
          x = tL(),
          A = tL(),
          M = hyt.useRef(!1),
          D = hyt.useRef(null);
        function L(q, z, Y) {
          const Z = Y.type.startsWith("touch");
          g.current = {
            x: q,
            y: z
          }, a({
            getBoundingClientRect() {
              return DOMRect.fromRect({
                width: Z ? 10 : 0,
                height: Z ? 10 : 0,
                x: q,
                y: z
              });
            }
          }), M.current = !1, c.current?.setOpen(!0, ih(r_e, Y)), A.start(MPs, () => {
            M.current = !0;
          });
        }
        function O(q) {
          if (y) return;
          p.current = !0, t8(q), L(q.clientX, q.clientY, q.nativeEvent);
          const z = $k(w.current);
          D.current?.abort();
          const Y = new AbortController();
          D.current = Y, z.addEventListener("mouseup", Z => {
            if (p.current = !1, !M.current) return;
            A.clear(), M.current = !1;
            const X = cF(Z);
            Gm(h.current, X) || f && X && IPs(X) === f || c.current?.setOpen(!1, ih(I0n, Z));
          }, {
            once: !0,
            signal: Y.signal
          });
        }
        function F() {
          x.clear(), E.current = null;
        }
        function H(q) {
          if (y) {
            F();
            return;
          }
          if (p.current = !1, q.touches.length !== 1) {
            F();
            return;
          }
          q.stopPropagation();
          const z = q.touches[0],
            Y = {
              x: z.clientX,
              y: z.clientY
            };
          E.current = Y, x.start(MPs, () => {
            L(Y.x, Y.y, q.nativeEvent);
          });
        }
        function B(q) {
          if (q.touches.length !== 1) {
            F();
            return;
          }
          if (x.isStarted() && E.current) {
            const z = q.touches[0],
              Y = 10,
              Z = Math.abs(z.clientX - E.current.x),
              X = Math.abs(z.clientY - E.current.y);
            (Z > Y || X > Y) && F();
          }
        }
        return hyt.useEffect(() => () => {
          D.current?.abort();
        }, []), hyt.useEffect(() => {
          function q(Y) {
            if (y) return;
            const X = cF(Y);
            (Gm(w.current, X) || Gm(l.current, X) || Gm(u.current, X)) && Y.preventDefault();
          }
          const z = $k(w.current);
          return VS(z, "contextmenu", q);
        }, [u, y, l]), pp("div", t, {
          state: {
            open: b
          },
          ref: [w, n],
          props: [{
            onContextMenu: O,
            onTouchStart: H,
            onTouchMove: B,
            onTouchEnd: F,
            onTouchCancel: F,
            style: {
              WebkitTouchCallout: "none"
            }
          }, o],
          stateAttributesMapping: k_t
        });
      }), process.env.NODE_ENV !== "production" && (LOi.displayName = "ContextMenuTrigger");
    }
  });
function SYl(e) {
  const t = e?.target;
  if (t == null || typeof t != "object" || !("ownerDocument" in t)) return null;
  const n = t.ownerDocument;
  return n != null && typeof n == "object" && "hasFocus" in n ? n : null;
}
function nxn(e, t) {
  if (e === null) return null;
  const {
    activeElement: n,
    body: i,
    defaultView: r
  } = e;
  return r === null || !(n instanceof r.HTMLElement) || n === i || n === t ? null : n;
}
function kYl(e, t) {
  return t.some(n => n?.contains(e) === !0);
}
function p4f(e, t) {
  const n = nxn(e);
  return n !== null && !kYl(n, t);
}
function m4f(e) {
  return e.closest('[data-component="menu-popup-content"]');
}
var I8t = W({
  "menu-focus.js"() {
    "use strict";

    I();
  }
});
import { jsx as ixn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NOi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as g4f, useState as f4f, use as wYl, useId as v4f, useEffect as _4f, Children as b4f, isValidElement as y4f } from "./react-runtime/react/esm-index-production.js";
function S4f(e) {
  switch (e) {
    case "default":
      return x8t.itemPreview;
    case "medium":
      return [x8t.itemPreview, x8t.itemPreviewMedium];
    case "wide":
      return [x8t.itemPreview, x8t.itemPreviewWide];
    default:
      return e;
  }
}
function DPs(e) {
  const t = NOi(10),
    {
      children: n,
      placement: i,
      controlledTargetId: r
    } = e,
    s = i === void 0 ? "right-start" : i,
    [o, a] = f4f(k4f);
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = (v, b) => {
    a(y => {
      if (y.has(v) === b) return y;
      const E = new Set(y);
      return b ? E.add(v) : E.delete(v), E;
    });
  }, t[0] = c) : c = t[0];
  const l = c,
    u = o.size > 0;
  let h;
  t[1] !== u ? (h = {
    hasOpenSubmenu: u,
    setSubmenuOpen: l
  }, t[1] = u, t[2] = h) : h = t[2];
  const p = h;
  let g;
  t[3] !== n || t[4] !== r || t[5] !== s ? (g = ixn(U0e, {
    controlledTargetId: r,
    offset: 6,
    placement: s,
    sameAxisOnly: !0,
    children: n
  }), t[3] = n, t[4] = r, t[5] = s, t[6] = g) : g = t[6];
  let f;
  return t[7] !== p || t[8] !== g ? (f = ixn(OOi.Provider, {
    value: p,
    children: g
  }), t[7] = p, t[8] = g, t[9] = f) : f = t[9], f;
}
function k4f() {
  return new Set();
}
function CYl(e) {
  const t = NOi(5),
    n = wYl(OOi)?.setSubmenuOpen,
    i = v4f();
  let r, s;
  t[0] !== e || t[1] !== n || t[2] !== i ? (r = () => {
    if (n !== void 0) return n(i, e), () => n(i, !1);
  }, s = [n, e, i], t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (r = t[3], s = t[4]), _4f(r, s);
}
function w4f(e) {
  const t = NOi(7),
    {
      content: n,
      surface: i
    } = e,
    r = i === void 0 ? "default" : i;
  let s;
  t[0] !== r ? (s = S4f(r), t[0] = r, t[1] = s) : s = t[1];
  let o;
  t[2] !== n ? (o = typeof n == "function" ? n() : n, t[2] = n, t[3] = o) : o = t[3];
  let a;
  return t[4] !== s || t[5] !== o ? (a = ixn(U0e.Popup, {
    surfaceStyle: s,
    children: o
  }), t[4] = s, t[5] = o, t[6] = a) : a = t[6], a;
}
function rxn(e) {
  const t = NOi(31);
  let n, i, r, s, o, a, c, l;
  t[0] !== e ? ({
    children: n,
    content: i,
    disabled: s,
    openDelay: o,
    surface: a,
    targetId: c,
    ref: r,
    ...l
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8]);
  const u = s === void 0 ? !1 : s,
    h = o === void 0 ? 0 : o,
    p = a === void 0 ? "default" : a,
    g = wYl(OOi);
  let f, v, b, y, w;
  if (t[9] !== n || t[10] !== r || t[11] !== l) {
    const L = b4f.only(n);
    w = i6t, f = "div", v = l, b = r, y = y4f(L) ? L : void 0, t[9] = n, t[10] = r, t[11] = l, t[12] = f, t[13] = v, t[14] = b, t[15] = y, t[16] = w;
  } else f = t[12], v = t[13], b = t[14], y = t[15], w = t[16];
  let E;
  t[17] !== f || t[18] !== v || t[19] !== b || t[20] !== y ? (E = {
    defaultTagName: f,
    props: v,
    ref: b,
    render: y
  }, t[17] = f, t[18] = v, t[19] = b, t[20] = y, t[21] = E) : E = t[21];
  const x = w(E);
  if (g === null) return x;
  let A;
  t[22] !== i || t[23] !== p ? (A = ixn(w4f, {
    content: i,
    surface: p
  }), t[22] = i, t[23] = p, t[24] = A) : A = t[24];
  const M = u || g.hasOpenSubmenu;
  let D;
  return t[25] !== h || t[26] !== A || t[27] !== M || t[28] !== c || t[29] !== x ? (D = ixn(U0e.Trigger, {
    closeDelay: $Ze,
    content: A,
    contentKey: "menu-item-preview",
    disabled: M,
    openDelay: h,
    targetId: c,
    children: x
  }), t[25] = h, t[26] = A, t[27] = M, t[28] = c, t[29] = x, t[30] = D) : D = t[30], D;
}
var x8t,
  OOi,
  PQe = W({
    "menu-item-preview.js"() {
      "use strict";

      I(), sde(), sCs(), r6t(), x8t = {
        itemPreview: {
          kzqmXN: "ui-1oysuqx",
          kskxy: "ui-uyqlj2",
          kORKVm: "ui-1odjw0f",
          kfzvcC: "ui-67bb7w",
          k5wCbM: "ui-1597r2g",
          k6w4Gs: "ui-xkn5u1",
          $$css: !0
        },
        itemPreviewMedium: {
          kzqmXN: "ui-ezivpi",
          ks0D6T: "ui-w39y5m",
          $$css: !0
        },
        itemPreviewWide: {
          kzqmXN: "ui-ezivpi",
          ks0D6T: "ui-19q3ofy",
          $$css: !0
        }
      }, OOi = g4f(null);
    }
  });
import { c as PPs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as C4f, useEffect as T4f } from "./react-runtime/react/esm-index-production.js";
function E4f(e) {
  const t = PPs(3),
    n = C4f(0);
  let i, r;
  return t[0] !== e ? (i = () => {
    const s = () => {
      n.current = Date.now() + e;
    };
    return window.addEventListener("focus", s), () => {
      window.removeEventListener("focus", s);
    };
  }, r = [e], t[0] = e, t[1] = i, t[2] = r) : (i = t[1], r = t[2]), T4f(i, r), n;
}
function TYl(e) {
  const t = PPs(7),
    i = E4f(e === void 0 ? 200 : e);
  let r;
  t[0] !== i ? (r = l => {
    const u = l.target;
    return ((u instanceof Node ? u.ownerDocument : document)?.hasFocus() ?? document.hasFocus()) && Date.now() >= i.current;
  }, t[0] = i, t[1] = r) : r = t[1];
  const s = r;
  let o;
  t[2] !== i ? (o = l => l.hasFocus() && Date.now() >= i.current, t[2] = i, t[3] = o) : o = t[3];
  const a = o;
  let c;
  return t[4] !== a || t[5] !== s ? (c = {
    allowOutsidePress: s,
    allowActivation: a
  }, t[4] = a, t[5] = s, t[6] = c) : c = t[6], c;
}
function I4f(e) {
  const t = PPs(2);
  let n;
  return t[0] !== e ? (n = i => {
    e(i.currentTarget.ownerDocument) || (i.preventDefault(), i.stopPropagation());
  }, t[0] = e, t[1] = n) : n = t[1], n;
}
var LPs = W({
  "use-outside-press-window-refocus-guard.js"() {
    "use strict";

    I();
  }
});
import { c as x4f } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as LQe, useId as A4f, createContext as R4f, useContext as M4f } from "./react-runtime/react/esm-index-production.js";
function D4f(e, t) {
  e.reason = "item-press", e.event = t;
}
function P4f(e, t) {
  const n = t?.isConnected === !1 ? t.ownerDocument.getElementById(t.id) : t;
  if (n === null || !("clientX" in e)) return !1;
  const {
      clientX: i,
      clientY: r
    } = e,
    s = n.getBoundingClientRect();
  return s.width > 0 && s.height > 0 && i >= s.left && i <= s.right && r >= s.top && r <= s.bottom;
}
function EYl(e) {
  const t = x4f(20),
    {
      componentName: n,
      controlledOpen: i,
      defaultOpen: r,
      closeOnSelect: s,
      returnFocusOnSelect: o,
      onOpenChange: a,
      clearHighlight: c
    } = e,
    l = c === void 0 ? IYl : c,
    [u, h] = iq(i, r, void 0, n),
    p = LQe(null),
    g = LQe(null),
    f = A4f(),
    v = LQe(null),
    b = LQe(null),
    y = LQe(null),
    w = LQe(null),
    E = LQe(null),
    {
      allowOutsidePress: x,
      allowActivation: A
    } = TYl(),
    M = LQe(null);
  let D;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (D = () => {
    M.current?.close();
  }, t[0] = D) : D = t[0];
  const L = D;
  let O;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (O = Z => {
    const X = M.current;
    if (X === null) return !1;
    y.current = Z;
    try {
      X.close();
    } catch (K) {
      const Q = K;
      throw y.current = null, Q;
    }
    return y.current = null, !0;
  }, t[1] = O) : O = t[1];
  const F = O;
  let H;
  t[2] !== x || t[3] !== a || t[4] !== h ? (H = (Z, X) => {
    const K = y.current;
    if (!Z && K !== null && X.reason === "imperative-action" && D4f(X, K), E.current = null, Z) p.current = null, g.current = X.reason, v.current = null, b.current = null, X.trigger instanceof HTMLElement && (w.current = X.trigger);else {
      if (X.reason === "outside-press" && X.event instanceof Event && !x(X.event)) {
        X.cancel();
        return;
      }
      p.current = X.reason === "outside-press" && P4f(X.event, w.current) ? "trigger-press" : X.reason, X.reason === "item-press" && v.current?.isConnected ? v.current.focus() : X.reason === "item-press" && (E.current = w.current);
    }
    a?.(Z, X), X.isCanceled ? E.current = null : h(Z);
  }, t[2] = x, t[3] = a, t[4] = h, t[5] = H) : H = t[5];
  const B = H;
  let G;
  t[6] !== o ? (G = Z => {
    const X = E.current;
    E.current = null, !(Z || o !== !0 || X === null || !X.isConnected) && X.ownerDocument.activeElement !== X && X.focus({
      preventScroll: !0
    });
  }, t[6] = o, t[7] = G) : G = t[7];
  const j = G;
  let q;
  t[8] !== A || t[9] !== x || t[10] !== l || t[11] !== s || t[12] !== f || t[13] !== u || t[14] !== o ? (q = {
    closeOnSelect: s,
    defaultTriggerId: f,
    returnFocusOnSelect: o,
    isOpen: u,
    lastCloseReasonRef: p,
    lastOpenReasonRef: g,
    selectionFocusRef: v,
    selectionPopupRef: b,
    allowOutsidePress: x,
    allowActivation: A,
    close: L,
    closeFromItemPress: F,
    clearHighlight: l
  }, t[8] = A, t[9] = x, t[10] = l, t[11] = s, t[12] = f, t[13] = u, t[14] = o, t[15] = q) : q = t[15];
  const z = q;
  let Y;
  return t[16] !== z || t[17] !== B || t[18] !== j ? (Y = {
    actionsRef: M,
    contextValue: z,
    handleOpenChange: B,
    handleOpenChangeComplete: j
  }, t[16] = z, t[17] = B, t[18] = j, t[19] = Y) : Y = t[19], Y;
}
function NQe(e, t) {
  const n = t === void 0 ? "Menu" : t,
    i = M4f(FOi);
  if (!i) throw new Error(`${n}.${e} must be used within ${n}`);
  return i;
}
var IYl,
  FOi,
  dPe = W({
    "menu-root-context.js"() {
      "use strict";

      I(), rde(), LPs(), IYl = () => {}, FOi = R4f(null);
    }
  });
import { jsx as BOi, jsxs as xYl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as AYl } from "./react-runtime/react/esm-compiler-runtime-production.js";
function RYl(e) {
  let t = !1;
  return {
    preventDefault: () => {
      t = !0;
    },
    get defaultPrevented() {
      return t;
    },
    nativeEvent: e
  };
}
function hPe(e) {
  const t = AYl(25),
    {
      children: n,
      leading: i,
      trailing: r,
      description: s,
      labelId: o,
      descriptionId: a,
      trailingKind: c
    } = e,
    l = s != null;
  let u;
  t[0] !== l || t[1] !== i ? (u = i != null ? BOi("span", {
    "data-component": "menu-item-left",
    ...Pn(Tks, l && eMi),
    children: i
  }) : null, t[0] = l, t[1] = i, t[2] = u) : u = t[2];
  let h;
  t[3] !== l || t[4] !== c ? (h = Pn(kCl, l && pyt.rowTextWithDescription, c === "value" && pyt.contentKeepsLabelWidth), t[3] = l, t[4] = c, t[5] = h) : h = t[5];
  let p;
  t[6] !== n || t[7] !== o ? (p = BOi("span", {
    "data-component": "menu-item-label",
    id: o,
    className: "ui-1lliihq ui-193iq5w ui-b3r6kr ui-lyipyv ui-uxw1ft ui-1n2onr6 ui-1vjfegm ui-1ja60sm",
    children: n
  }), t[6] = n, t[7] = o, t[8] = p) : p = t[8];
  let g;
  t[9] !== s || t[10] !== a || t[11] !== l ? (g = l ? BOi("span", {
    "data-component": "menu-item-description",
    id: a,
    ...Pn(pyt.rowDescription, zV.root),
    children: s
  }) : null, t[9] = s, t[10] = a, t[11] = l, t[12] = g) : g = t[12];
  let f;
  t[13] !== h || t[14] !== p || t[15] !== g ? (f = xYl("div", {
    "data-component": "menu-item-content",
    ...h,
    children: [p, g]
  }), t[13] = h, t[14] = p, t[15] = g, t[16] = f) : f = t[16];
  let v;
  t[17] !== l || t[18] !== r || t[19] !== c ? (v = r != null ? BOi("span", {
    "aria-hidden": c === void 0 && typeof r == "string" ? !0 : void 0,
    "data-component": "menu-item-right",
    ...Pn(wCl, JRi, pyt.itemRight, c === "switch" && pyt.itemRightSwitch, c === "value" && pyt.itemRightValue, l && eMi),
    children: r
  }) : null, t[17] = l, t[18] = r, t[19] = c, t[20] = v) : v = t[20];
  let b;
  return t[21] !== u || t[22] !== f || t[23] !== v ? (b = xYl(LI, {
    iconSize: "base",
    children: [u, f, v]
  }), t[21] = u, t[22] = f, t[23] = v, t[24] = b) : b = t[24], b;
}
function UOi(e, t) {
  const n = AYl(16);
  let i;
  n[0] !== t ? (i = t === void 0 ? {} : t, n[0] = t, n[1] = i) : i = n[1];
  const r = i,
    {
      onAuxClick: s,
      onAuxClickCapture: o,
      onMouseDown: a
    } = r,
    {
      allowActivation: c
    } = NQe(e);
  let l;
  n[2] !== c || n[3] !== a ? (l = b => {
    if (!c(b.currentTarget.ownerDocument)) {
      b.preventDefault(), b.stopPropagation();
      return;
    }
    a?.(b);
  }, n[2] = c, n[3] = a, n[4] = l) : l = n[4];
  const u = l;
  let h;
  n[5] !== c || n[6] !== s ? (h = b => {
    if (!c(b.currentTarget.ownerDocument)) {
      b.preventDefault(), b.stopPropagation();
      return;
    }
    s?.(b);
  }, n[5] = c, n[6] = s, n[7] = h) : h = n[7];
  const p = h;
  let g;
  n[8] !== c || n[9] !== o ? (g = b => {
    if (!c(b.currentTarget.ownerDocument)) {
      b.preventDefault(), b.stopPropagation();
      return;
    }
    o?.(b);
  }, n[8] = c, n[9] = o, n[10] = g) : g = n[10];
  const f = g;
  let v;
  return n[11] !== c || n[12] !== p || n[13] !== f || n[14] !== u ? (v = {
    allowActivation: c,
    handleAuxClick: p,
    handleAuxClickCapture: f,
    handleMouseDown: u
  }, n[11] = c, n[12] = p, n[13] = f, n[14] = u, n[15] = v) : v = n[15], v;
}
var pyt,
  Y4e,
  myt = W({
    "menu-row.js"() {
      "use strict";

      I(), Ac(), ide(), cG(), dPe(), xM(), pyt = {
        rowTextWithDescription: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-137clkk",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          $$css: !0
        },
        rowDescription: {
          k1xSpc: "ui-1lliihq",
          ks0D6T: "ui-193iq5w",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          kMwMTN: "ui-4b2ntj",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          $$css: !0
        },
        itemRight: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          k7Eaqz: "ui-knug6d",
          kAzted: "ui-1nz2qy3",
          kOIVth: "ui-pkkfsy",
          kMwMTN: "ui-1lbmi28 ui-qj52dh",
          $$css: !0
        },
        itemRightSwitch: {
          keTefX: "ui-15vl8fz",
          $$css: !0
        },
        itemRightValue: {
          kmuXW: "ui-1kjn19k",
          k7Eaqz: "ui-1nfios",
          $$css: !0
        },
        contentKeepsLabelWidth: {
          kCS8Yb: "ui-dl72j9",
          $$css: !0
        }
      }, Y4e = [{
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, S1n, hks, TCl];
    }
  });
import { jsx as OQe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NPs } from "./react-runtime/react/esm-compiler-runtime-production.js";
function L4f(e, t, n, i, r) {
  if (r) {
    n.current = null, i.current = null;
    return;
  }
  n.current = nxn(e, t), i.current = m4f(t);
}
function MYl(e, t, n, i, r) {
  const s = NPs(14),
    {
      closeFromItemPress: o,
      closeOnSelect: a,
      selectionFocusRef: c,
      selectionPopupRef: l
    } = NQe(e),
    u = t ?? a ?? !0,
    {
      allowActivation: h,
      handleAuxClick: p,
      handleAuxClickCapture: g,
      handleMouseDown: f
    } = UOi(e, i);
  let v;
  s[0] !== h || s[1] !== r || s[2] !== o || s[3] !== n || s[4] !== c || s[5] !== l || s[6] !== u ? (v = w => {
    if (!h(w.currentTarget.ownerDocument)) {
      r && w.preventDefault(), w.preventBaseUIHandler();
      return;
    }
    const E = RYl(w.nativeEvent);
    n?.(E), L4f(w.currentTarget.ownerDocument, w.currentTarget, c, l, E.defaultPrevented), (E.defaultPrevented || u && o(w.nativeEvent)) && w.preventBaseUIHandler();
  }, s[0] = h, s[1] = r, s[2] = o, s[3] = n, s[4] = c, s[5] = l, s[6] = u, s[7] = v) : v = s[7];
  const b = v;
  let y;
  return s[8] !== p || s[9] !== g || s[10] !== b || s[11] !== f || s[12] !== u ? (y = {
    shouldCloseOnSelect: u,
    handleClick: b,
    handleAuxClick: p,
    handleAuxClickCapture: g,
    handleMouseDown: f
  }, s[8] = p, s[9] = g, s[10] = b, s[11] = f, s[12] = u, s[13] = y) : y = s[13], y;
}
function N4f(e) {
  const t = NPs(53);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x;
  t[0] !== e ? ({
    children: n,
    onSelect: h,
    closeOnSelect: i,
    leading: o,
    trailing: x,
    description: r,
    priority: f,
    label: s,
    disabled: v,
    radioChecked: p,
    tooltip: y,
    tooltipDisabled: b,
    tooltipOpenDelay: w,
    tooltipSurface: E,
    ref: g,
    onAuxClick: c,
    onAuxClickCapture: l,
    onMouseDown: u,
    ...a
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19]);
  const A = f === void 0 ? "primary" : f,
    M = v === void 0 ? !1 : v,
    D = b === void 0 ? !1 : b;
  let L;
  t[20] !== c || t[21] !== l || t[22] !== u ? (L = {
    onAuxClick: c,
    onAuxClickCapture: l,
    onMouseDown: u
  }, t[20] = c, t[21] = l, t[22] = u, t[23] = L) : L = t[23];
  const O = MYl("Item", i, h, L, !1);
  let F;
  t[24] !== n || t[25] !== r || t[26] !== o || t[27] !== x ? (F = OQe(hPe, {
    leading: o,
    trailing: x,
    description: r,
    children: n
  }), t[24] = n, t[25] = r, t[26] = o, t[27] = x, t[28] = F) : F = t[28];
  const H = F;
  let B;
  t[29] !== p ? (B = p === void 0 ? {} : {
    role: "menuitemradio",
    "aria-checked": p
  }, t[29] = p, t[30] = B) : B = t[30];
  const G = O.shouldCloseOnSelect,
    j = r != null || void 0,
    q = A === "tertiary" ? A : void 0,
    z = O.handleAuxClick,
    Y = O.handleAuxClickCapture,
    Z = O.handleClick,
    X = O.handleMouseDown;
  let K;
  t[31] !== H || t[32] !== y || t[33] !== D || t[34] !== w || t[35] !== E ? (K = y == null ? void 0 : OQe(rxn, {
    content: y,
    disabled: D,
    openDelay: w,
    surface: E ?? "default",
    children: OQe("div", {
      children: H
    })
  }), t[31] = H, t[32] = y, t[33] = D, t[34] = w, t[35] = E, t[36] = K) : K = t[36];
  let Q;
  t[37] === Symbol.for("react.memo_cache_sentinel") ? (Q = Pn(Y4e), t[37] = Q) : Q = t[37];
  const te = y == null ? H : void 0;
  let ee;
  return t[38] !== O.handleAuxClick || t[39] !== O.handleAuxClickCapture || t[40] !== O.handleClick || t[41] !== O.handleMouseDown || t[42] !== O.shouldCloseOnSelect || t[43] !== M || t[44] !== s || t[45] !== a || t[46] !== g || t[47] !== K || t[48] !== te || t[49] !== B || t[50] !== j || t[51] !== q ? (ee = OQe(QIn, {
    ...a,
    ...B,
    ref: g,
    closeOnClick: G,
    "data-component": "menu-row",
    "data-has-description": j,
    "data-priority": q,
    disabled: M,
    label: s,
    onAuxClick: z,
    onAuxClickCapture: Y,
    onClick: Z,
    onMouseDown: X,
    render: K,
    ...Q,
    children: te
  }), t[38] = O.handleAuxClick, t[39] = O.handleAuxClickCapture, t[40] = O.handleClick, t[41] = O.handleMouseDown, t[42] = O.shouldCloseOnSelect, t[43] = M, t[44] = s, t[45] = a, t[46] = g, t[47] = K, t[48] = te, t[49] = B, t[50] = j, t[51] = q, t[52] = ee) : ee = t[52], ee;
}
function O4f(e) {
  const t = NPs(50);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E;
  t[0] !== e ? ({
    children: n,
    href: s,
    onSelect: p,
    closeOnSelect: i,
    leading: a,
    trailing: E,
    description: r,
    priority: f,
    label: o,
    tooltip: b,
    tooltipDisabled: v,
    tooltipOpenDelay: y,
    tooltipSurface: w,
    ref: g,
    onAuxClick: l,
    onAuxClickCapture: u,
    onMouseDown: h,
    ...c
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16], w = t[17], E = t[18]);
  const x = f === void 0 ? "primary" : f,
    A = v === void 0 ? !1 : v;
  let M;
  t[19] !== l || t[20] !== u || t[21] !== h ? (M = {
    onAuxClick: l,
    onAuxClickCapture: u,
    onMouseDown: h
  }, t[19] = l, t[20] = u, t[21] = h, t[22] = M) : M = t[22];
  const D = MYl("LinkItem", i, p, M, !0);
  let L;
  t[23] !== n || t[24] !== r || t[25] !== a || t[26] !== E ? (L = OQe(hPe, {
    leading: a,
    trailing: E,
    description: r,
    children: n
  }), t[23] = n, t[24] = r, t[25] = a, t[26] = E, t[27] = L) : L = t[27];
  const O = L,
    F = D.shouldCloseOnSelect,
    H = r != null || void 0,
    B = x === "tertiary" ? x : void 0,
    G = D.handleAuxClick,
    j = D.handleAuxClickCapture,
    q = D.handleClick,
    z = D.handleMouseDown;
  let Y;
  t[28] !== s || t[29] !== O || t[30] !== b || t[31] !== A || t[32] !== y || t[33] !== w ? (Y = b == null ? void 0 : OQe(rxn, {
    content: b,
    disabled: A,
    openDelay: y,
    surface: w ?? "default",
    children: OQe("a", {
      href: s,
      children: O
    })
  }), t[28] = s, t[29] = O, t[30] = b, t[31] = A, t[32] = y, t[33] = w, t[34] = Y) : Y = t[34];
  let Z;
  t[35] === Symbol.for("react.memo_cache_sentinel") ? (Z = Pn(Y4e, DYl.root), t[35] = Z) : Z = t[35];
  const X = b == null ? O : void 0;
  let K;
  return t[36] !== D.handleAuxClick || t[37] !== D.handleAuxClickCapture || t[38] !== D.handleClick || t[39] !== D.handleMouseDown || t[40] !== D.shouldCloseOnSelect || t[41] !== s || t[42] !== o || t[43] !== c || t[44] !== g || t[45] !== Y || t[46] !== X || t[47] !== H || t[48] !== B ? (K = OQe(vPs, {
    ...c,
    ref: g,
    closeOnClick: F,
    "data-component": "menu-row",
    "data-has-description": H,
    "data-priority": B,
    href: s,
    label: o,
    onAuxClick: G,
    onAuxClickCapture: j,
    onClick: q,
    onMouseDown: z,
    render: Y,
    ...Z,
    children: X
  }), t[36] = D.handleAuxClick, t[37] = D.handleAuxClickCapture, t[38] = D.handleClick, t[39] = D.handleMouseDown, t[40] = D.shouldCloseOnSelect, t[41] = s, t[42] = o, t[43] = c, t[44] = g, t[45] = Y, t[46] = X, t[47] = H, t[48] = B, t[49] = K) : K = t[49], K;
}
var DYl,
  F4f = W({
    "menu-action-items.js"() {
      "use strict";

      I(), Ac(), I8t(), PQe(), dPe(), myt(), HKl(), N6f(), DYl = {
        root: {
          kMnn75: "ui-krqix3",
          kMwMTN: "ui-17rsmyw ui-n325kz ui-h89e8u ui-g97roj ui-1a03zuk ui-3pe7ry",
          $$css: !0
        }
      };
    }
  });
function B4f(e) {
  if (!e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.key.toLowerCase(),
    n = t === "n" || t === "j";
  if (!n && !(t === "p" || t === "k")) return;
  const r = e.currentTarget.ownerDocument.defaultView,
    s = e.target;
  r === null || !(s instanceof r.HTMLElement) || (e.preventDefault(), e.stopPropagation(), s.dispatchEvent(new r.KeyboardEvent("keydown", {
    key: n ? "ArrowDown" : "ArrowUp",
    bubbles: !0,
    cancelable: !0
  })));
}
var U4f = W({
  "menu-keyboard.js"() {
    "use strict";

    I();
  }
});
import { jsx as g1e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as sxn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as OPs, useContext as FPs, useLayoutEffect as $4f, useRef as H4f, useState as W4f } from "./react-runtime/react/esm-index-production.js";
function G4f(e) {
  if (!("tagName" in e)) return !1;
  const t = e;
  return t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable;
}
function j4f(e) {
  G4f(e.target) || (e.preventDefault(), e.stopPropagation());
}
function PYl(e) {
  const t = sxn(4),
    {
      children: n
    } = e,
    i = FPs(HOi);
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Pn(wks), t[0] = r) : r = t[0];
  const s = i?.registerHeaderField ?? null;
  let o;
  return t[1] !== n || t[2] !== s ? (o = g1e("div", {
    "data-component": "menu-header",
    ...r,
    children: g1e(WOi, {
      value: s,
      children: n
    })
  }), t[1] = n, t[2] = s, t[3] = o) : o = t[3], o;
}
function LYl(e) {
  const t = sxn(3),
    {
      children: n
    } = e,
    i = FPs(HOi)?.rowsMenuProps;
  let r;
  return t[0] !== n || t[1] !== i ? (r = g1e("div", {
    "data-component": "menu-popup-rows",
    ...i,
    className: "ui-jp7ctv",
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function V4f() {
  const e = sxn(3),
    t = FPs(WOi);
  let n, i;
  e[0] !== t ? (n = () => t?.(), i = [t], e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]), $4f(n, i);
}