var QJh,
  Fka,
  heS = L({
    "MenuSubmenuTrigger.js"() {
      E(), Mk(), Uaa(), hyn(), fyn(), kE(), L1(), Kv(), k_e(), b2(), OW(), hWe(), Hgi(), Nm(), O$t(), Dka(), Xj(), Rhi(), Dhi(), XUt(), Kb(), X0h(), QJh = {
        "aria-expanded": void 0
      }, Fka = Vgi.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            label: o,
            id: a,
            nativeButton: l = !1,
            openOnHover: c = !0,
            delay: u = 100,
            closeDelay: d = 0,
            disabled: h = !1,
            ...p
          } = e,
          f = HJh();
        if (!f?.parentMenu) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Menu.SubmenuTrigger> must be placed in <Menu.SubmenuRoot>." : N1(37));
        const g = dWe({
            guess: !0,
            label: o
          }),
          _ = Okn(),
          {
            store: b
          } = nwe(),
          y = pR(a),
          S = b.useState("open"),
          k = b.useState("floatingRootContext"),
          w = b.useState("floatingTreeRoot"),
          T = b.useState("triggerPopupId", y),
          I = STh(y, b),
          A = Uc(ce => {
            I(ce), ce !== null && b.select("open") && b.select("activeTriggerId") == null && b.update({
              activeTriggerId: y ?? null,
              activeTriggerElement: ce,
              closeDelay: d
            });
          }),
          P = Vgi.useRef(null),
          M = Vgi.useCallback(ce => {
            P.current = ce, b.set("activeTriggerElement", ce);
          }, [b]);
        Ru(() => (A(P.current), () => A(null)), [A, y, b]), b.useSyncedValue("closeDelay", d);
        const N = f.parentMenu,
          O = b.useState("disabled"),
          U = N.useState("disabled"),
          j = h || O || U;
        process.env.NODE_ENV !== "production" && Vgi.useEffect(() => {
          const ce = P.current;
          if (ce && Baa(ce) && !j) {
            const ae = HHe.captureOwnerStack?.() || "";
            Q8t(`A disabled element was detected on <Menu.SubmenuTrigger>. To properly disable the trigger, use the \`disabled\` prop on the component instead of setting it on the rendered element.${ae}`);
          }
        });
        const $ = N.useState("itemProps"),
          H = N.useState("isActive", g.index),
          W = Vgi.useMemo(() => ({
            type: "submenu-trigger",
            setActive() {
              N.select("highlightItemOnHover") && N.set("activeIndex", g.index);
            }
          }), [N, g.index]),
          {
            getItemProps: z,
            itemRef: K
          } = _Br({
            closeOnClick: !1,
            disabled: j,
            highlighted: H,
            id: y,
            store: b,
            typingRef: N.context.typingRef,
            nativeButton: l,
            itemMetadata: W,
            nodeId: _?.context.nodeId
          }),
          G = b.useState("hoverEnabled"),
          Y = Ahi(k, {
            enabled: G && c && !j,
            handleClose: Mhi({
              blockPointerEvents: !0
            }),
            mouseOnly: !0,
            move: !0,
            restMs: u,
            delay: {
              open: u,
              close: d
            },
            shouldOpen: u > 0 ? () => N.select("allowMouseEnter") : void 0,
            triggerElementRef: P,
            externalTree: w,
            isClosing: () => b.select("transitionStatus") === "ending",
            guardStaleOpen: !0
          }),
          X = YUt(k, {
            enabled: !j,
            event: "mousedown",
            toggle: !c,
            ignoreMouse: c,
            stickIfOpen: !1
          }).reference ?? SA,
          ee = b.useState("triggerProps", !0);
        delete ee.id;
        const te = {
            disabled: j,
            highlighted: H,
            open: S
          },
          ie = b.useState("openMethod"),
          se = b.useState("lastOpenChangeReason") === v1n || ie === "keyboard";
        return Dm("div", e, {
          state: te,
          stateAttributesMapping: c1n,
          props: [X, Y, ee, $, S && se && gaa ? QJh : void 0, {
            "aria-controls": T,
            tabIndex: S || H ? 0 : -1,
            onBlur() {
              H && N.set("activeIndex", null);
            }
          }, p, z],
          ref: [n, g.ref, K, A, M]
        });
      }), process.env.NODE_ENV !== "production" && (Fka.displayName = "MenuSubmenuTrigger");
    }
  });
function peS() {
  return new ZJh();
}
var ZJh,
  meS = L({
    "MenuHandle.js"() {
      E(), jJh(), GNr(), ZJh = class extends phi {
        constructor() {
          super(ZJ1(), "Menu");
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
import * as Jkt from "./react-runtime/react/esm-index-production.js";
import { jsx as Bka } from "./react-runtime/react/esm-jsx-runtime-production.js";
function feS(t) {
  const [e, n] = Jkt.useState({
      getBoundingClientRect() {
        return DOMRect.fromRect({
          width: 0,
          height: 0,
          x: 0,
          y: 0
        });
      }
    }),
    i = Jkt.useRef(null),
    r = Jkt.useRef(null),
    s = Jkt.useRef(null),
    o = Jkt.useRef(null),
    a = Jkt.useRef(!0),
    l = Jkt.useRef(null),
    c = OSt(),
    u = Jkt.useMemo(() => ({
      anchor: e,
      setAnchor: n,
      actionsRef: s,
      backdropRef: i,
      internalBackdropRef: r,
      positionerRef: o,
      allowMouseUpTriggerRef: a,
      initialCursorPointRef: l,
      rootId: c
    }), [e, c]);
  return Bka(gBr.Provider, {
    value: u,
    children: Bka(jgi.Provider, {
      value: void 0,
      children: Bka(qgi, {
        ...t
      })
    })
  });
}
var geS = L({
  "ContextMenuRoot.js"() {
    E(), OUt(), Lkn(), k_e(), Nka();
  }
});
import * as B$t from "./react-runtime/react/esm-index-production.js";
var Uka,
  IBr,
  veS = L({
    "ContextMenuTrigger.js"() {
      E(), s_e(), H8(), fB(), Lkn(), k_e(), Nm(), WS(), OW(), qJh(), Kb(), Loe(), fM(), Uka = 500, IBr = B$t.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          {
            setAnchor: a,
            actionsRef: l,
            internalBackdropRef: c,
            backdropRef: u,
            positionerRef: d,
            allowMouseUpTriggerRef: h,
            initialCursorPointRef: p,
            rootId: f
          } = Ugi(!1),
          {
            store: g
          } = nwe(!1),
          _ = g.useState("open"),
          b = g.useState("disabled"),
          y = B$t.useRef(null),
          S = B$t.useRef(null),
          k = $6(),
          w = $6(),
          T = B$t.useRef(!1),
          I = B$t.useRef(null);
        function A($, H, W) {
          const z = W.type.startsWith("touch");
          p.current = {
            x: $,
            y: H
          }, a({
            getBoundingClientRect() {
              return DOMRect.fromRect({
                width: z ? 10 : 0,
                height: z ? 10 : 0,
                x: $,
                y: H
              });
            }
          }), T.current = !1, l.current?.setOpen(!0, fp(qRe, W)), w.start(Uka, () => {
            T.current = !0;
          });
        }
        function P($) {
          if (b) return;
          h.current = !0, Uz($), A($.clientX, $.clientY, $.nativeEvent);
          const H = e0(y.current);
          I.current?.abort();
          const W = new AbortController();
          I.current = W, H.addEventListener("mouseup", z => {
            if (h.current = !1, !T.current) return;
            w.clear(), T.current = !1;
            const K = U6(z);
            lg(d.current, K) || f && K && Lka(K) === f || l.current?.setOpen(!1, fp(nhi, z));
          }, {
            once: !0,
            signal: W.signal
          });
        }
        function M() {
          k.clear(), S.current = null;
        }
        function N($) {
          if (b) {
            M();
            return;
          }
          if (h.current = !1, $.touches.length !== 1) {
            M();
            return;
          }
          $.stopPropagation();
          const H = $.touches[0],
            W = {
              x: H.clientX,
              y: H.clientY
            };
          S.current = W, k.start(Uka, () => {
            A(W.x, W.y, $.nativeEvent);
          });
        }
        function O($) {
          if ($.touches.length !== 1) {
            M();
            return;
          }
          if (k.isStarted() && S.current) {
            const H = $.touches[0],
              W = 10,
              z = Math.abs(H.clientX - S.current.x),
              K = Math.abs(H.clientY - S.current.y);
            (z > W || K > W) && M();
          }
        }
        return B$t.useEffect(() => () => {
          I.current?.abort();
        }, []), B$t.useEffect(() => {
          function $(W) {
            if (b) return;
            const K = U6(W);
            (lg(y.current, K) || lg(c.current, K) || lg(u.current, K)) && W.preventDefault();
          }
          const H = e0(y.current);
          return Z0(H, "contextmenu", $);
        }, [u, b, c]), Dm("div", e, {
          state: {
            open: _
          },
          ref: [y, n],
          props: [{
            onContextMenu: P,
            onTouchStart: N,
            onTouchMove: O,
            onTouchEnd: M,
            onTouchCancel: M,
            style: {
              WebkitTouchCallout: "none"
            }
          }, o],
          stateAttributesMapping: UUt
        });
      }), process.env.NODE_ENV !== "production" && (IBr.displayName = "ContextMenuTrigger");
    }
  });
function JJh(t) {
  const e = t?.target;
  if (e == null || typeof e != "object" || !("ownerDocument" in e)) return null;
  const n = e.ownerDocument;
  return n != null && typeof n == "object" && "hasFocus" in n ? n : null;
}
function Kgi(t, e) {
  if (t === null) return null;
  const {
    activeElement: n,
    body: i,
    defaultView: r
  } = t;
  return r === null || !(n instanceof r.HTMLElement) || n === i || n === e ? null : n;
}
function eep(t, e) {
  return e.some(n => n?.contains(t) === !0);
}
function _eS(t, e) {
  const n = Kgi(t);
  return n !== null && !eep(n, e);
}
function beS(t) {
  return t.closest('[data-component="menu-popup-content"]');
}
var Fkn = L({
  "menu-focus.js"() {
    "use strict";

    E();
  }
});
import { jsx as Ygi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xBr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as yeS, useState as SeS, use as tep, useId as keS, useEffect as weS, Children as CeS, isValidElement as TeS } from "./react-runtime/react/esm-index-production.js";
function EeS(t) {
  switch (t) {
    case "default":
      return Bkn.itemPreview;
    case "medium":
      return [Bkn.itemPreview, Bkn.itemPreviewMedium];
    case "wide":
      return [Bkn.itemPreview, Bkn.itemPreviewWide];
    default:
      return t;
  }
}
function jka(t) {
  const e = xBr(10),
    {
      children: n,
      placement: i,
      controlledTargetId: r
    } = t,
    s = i === void 0 ? "right-start" : i,
    [o, a] = SeS(IeS);
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = (g, _) => {
    a(b => {
      if (b.has(g) === _) return b;
      const S = new Set(b);
      return _ ? S.add(g) : S.delete(g), S;
    });
  }, e[0] = l) : l = e[0];
  const c = l,
    u = o.size > 0;
  let d;
  e[1] !== u ? (d = {
    hasOpenSubmenu: u,
    setSubmenuOpen: c
  }, e[1] = u, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] !== n || e[4] !== r || e[5] !== s ? (p = Ygi(zY, {
    controlledTargetId: r,
    offset: 6,
    placement: s,
    sameAxisOnly: !0,
    children: n
  }), e[3] = n, e[4] = r, e[5] = s, e[6] = p) : p = e[6];
  let f;
  return e[7] !== h || e[8] !== p ? (f = Ygi(ABr.Provider, {
    value: h,
    children: p
  }), e[7] = h, e[8] = p, e[9] = f) : f = e[9], f;
}
function IeS() {
  return new Set();
}
function nep(t) {
  const e = xBr(5),
    n = tep(ABr)?.setSubmenuOpen,
    i = keS();
  let r, s;
  e[0] !== t || e[1] !== n || e[2] !== i ? (r = () => {
    if (n !== void 0) return n(i, t), () => n(i, !1);
  }, s = [n, t, i], e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (r = e[3], s = e[4]), weS(r, s);
}
function xeS(t) {
  const e = xBr(7),
    {
      content: n,
      surface: i
    } = t,
    r = i === void 0 ? "default" : i;
  let s;
  e[0] !== r ? (s = EeS(r), e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] !== n ? (o = typeof n == "function" ? n() : n, e[2] = n, e[3] = o) : o = e[3];
  let a;
  return e[4] !== s || e[5] !== o ? (a = Ygi(zY.Popup, {
    surfaceStyle: s,
    children: o
  }), e[4] = s, e[5] = o, e[6] = a) : a = e[6], a;
}
function Xgi(t) {
  const e = xBr(31);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    children: n,
    content: i,
    disabled: s,
    openDelay: o,
    surface: a,
    targetId: l,
    ref: r,
    ...c
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  const u = s === void 0 ? !1 : s,
    d = o === void 0 ? 0 : o,
    h = a === void 0 ? "default" : a,
    p = tep(ABr);
  let f, g, _, b, y;
  if (e[9] !== n || e[10] !== r || e[11] !== c) {
    const A = CeS.only(n);
    y = Z8t, f = "div", g = c, _ = r, b = TeS(A) ? A : void 0, e[9] = n, e[10] = r, e[11] = c, e[12] = f, e[13] = g, e[14] = _, e[15] = b, e[16] = y;
  } else f = e[12], g = e[13], _ = e[14], b = e[15], y = e[16];
  let S;
  e[17] !== f || e[18] !== g || e[19] !== _ || e[20] !== b ? (S = {
    defaultTagName: f,
    props: g,
    ref: _,
    render: b
  }, e[17] = f, e[18] = g, e[19] = _, e[20] = b, e[21] = S) : S = e[21];
  const k = y(S);
  if (p === null) return k;
  let w;
  e[22] !== i || e[23] !== h ? (w = Ygi(xeS, {
    content: i,
    surface: h
  }), e[22] = i, e[23] = h, e[24] = w) : w = e[24];
  const T = u || p.hasOpenSubmenu;
  let I;
  return e[25] !== d || e[26] !== w || e[27] !== T || e[28] !== l || e[29] !== k ? (I = Ygi(zY.Trigger, {
    closeDelay: gWe,
    content: w,
    contentKey: "menu-item-preview",
    disabled: T,
    openDelay: d,
    targetId: l,
    children: k
  }), e[25] = d, e[26] = w, e[27] = T, e[28] = l, e[29] = k, e[30] = I) : I = e[30], I;
}
var Bkn,
  ABr,
  e0t = L({
    "menu-item-preview.js"() {
      "use strict";

      E(), xhe(), wOr(), J8t(), Bkn = {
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
      }, ABr = yeS(null);
    }
  });
import { c as $ka } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as AeS, useEffect as ReS } from "./react-runtime/react/esm-index-production.js";
function PeS(t) {
  const e = $ka(3),
    n = AeS(0);
  let i, r;
  return e[0] !== t ? (i = () => {
    const s = () => {
      n.current = Date.now() + t;
    };
    return window.addEventListener("focus", s), () => {
      window.removeEventListener("focus", s);
    };
  }, r = [t], e[0] = t, e[1] = i, e[2] = r) : (i = e[1], r = e[2]), ReS(i, r), n;
}
function iep(t) {
  const e = $ka(7),
    i = PeS(t === void 0 ? 200 : t);
  let r;
  e[0] !== i ? (r = c => {
    const u = c.target;
    return ((u instanceof Node ? u.ownerDocument : document)?.hasFocus() ?? document.hasFocus()) && Date.now() >= i.current;
  }, e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== i ? (o = c => c.hasFocus() && Date.now() >= i.current, e[2] = i, e[3] = o) : o = e[3];
  const a = o;
  let l;
  return e[4] !== a || e[5] !== s ? (l = {
    allowOutsidePress: s,
    allowActivation: a
  }, e[4] = a, e[5] = s, e[6] = l) : l = e[6], l;
}
function MeS(t) {
  const e = $ka(2);
  let n;
  return e[0] !== t ? (n = i => {
    t(i.currentTarget.ownerDocument) || (i.preventDefault(), i.stopPropagation());
  }, e[0] = t, e[1] = n) : n = e[1], n;
}
var Hka = L({
  "use-outside-press-window-refocus-guard.js"() {
    "use strict";

    E();
  }
});
import { c as DeS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as t0t, useId as NeS, createContext as LeS, useContext as OeS } from "./react-runtime/react/esm-index-production.js";
function FeS(t, e) {
  t.reason = "item-press", t.event = e;
}
function BeS(t, e) {
  const n = e?.isConnected === !1 ? e.ownerDocument.getElementById(e.id) : e;
  if (n === null || !("clientX" in t)) return !1;
  const {
      clientX: i,
      clientY: r
    } = t,
    s = n.getBoundingClientRect();
  return s.width > 0 && s.height > 0 && i >= s.left && i <= s.right && r >= s.top && r <= s.bottom;
}
function rep(t) {
  const e = DeS(20),
    {
      componentName: n,
      controlledOpen: i,
      defaultOpen: r,
      closeOnSelect: s,
      returnFocusOnSelect: o,
      onOpenChange: a,
      clearHighlight: l
    } = t,
    c = l === void 0 ? sep : l,
    [u, d] = UW(i, r, void 0, n),
    h = t0t(null),
    p = t0t(null),
    f = NeS(),
    g = t0t(null),
    _ = t0t(null),
    b = t0t(null),
    y = t0t(null),
    S = t0t(null),
    {
      allowOutsidePress: k,
      allowActivation: w
    } = iep(),
    T = t0t(null);
  let I;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (I = () => {
    T.current?.close();
  }, e[0] = I) : I = e[0];
  const A = I;
  let P;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (P = z => {
    const K = T.current;
    if (K === null) return !1;
    b.current = z;
    try {
      K.close();
    } catch (G) {
      const Y = G;
      throw b.current = null, Y;
    }
    return b.current = null, !0;
  }, e[1] = P) : P = e[1];
  const M = P;
  let N;
  e[2] !== k || e[3] !== a || e[4] !== d ? (N = (z, K) => {
    const G = b.current;
    if (!z && G !== null && K.reason === "imperative-action" && FeS(K, G), S.current = null, z) h.current = null, p.current = K.reason, g.current = null, _.current = null, K.trigger instanceof HTMLElement && (y.current = K.trigger);else {
      if (K.reason === "outside-press" && K.event instanceof Event && !k(K.event)) {
        K.cancel();
        return;
      }
      h.current = K.reason === "outside-press" && BeS(K.event, y.current) ? "trigger-press" : K.reason, K.reason === "item-press" && g.current?.isConnected ? g.current.focus() : K.reason === "item-press" && (S.current = y.current);
    }
    a?.(z, K), K.isCanceled ? S.current = null : d(z);
  }, e[2] = k, e[3] = a, e[4] = d, e[5] = N) : N = e[5];
  const O = N;
  let U;
  e[6] !== o ? (U = z => {
    const K = S.current;
    S.current = null, !(z || o !== !0 || K === null || !K.isConnected) && K.ownerDocument.activeElement !== K && K.focus({
      preventScroll: !0
    });
  }, e[6] = o, e[7] = U) : U = e[7];
  const j = U;
  let $;
  e[8] !== w || e[9] !== k || e[10] !== c || e[11] !== s || e[12] !== f || e[13] !== u || e[14] !== o ? ($ = {
    closeOnSelect: s,
    defaultTriggerId: f,
    returnFocusOnSelect: o,
    isOpen: u,
    lastCloseReasonRef: h,
    lastOpenReasonRef: p,
    selectionFocusRef: g,
    selectionPopupRef: _,
    allowOutsidePress: k,
    allowActivation: w,
    close: A,
    closeFromItemPress: M,
    clearHighlight: c
  }, e[8] = w, e[9] = k, e[10] = c, e[11] = s, e[12] = f, e[13] = u, e[14] = o, e[15] = $) : $ = e[15];
  const H = $;
  let W;
  return e[16] !== H || e[17] !== O || e[18] !== j ? (W = {
    actionsRef: T,
    contextValue: H,
    handleOpenChange: O,
    handleOpenChangeComplete: j
  }, e[16] = H, e[17] = O, e[18] = j, e[19] = W) : W = e[19], W;
}
function n0t(t, e) {
  const n = e === void 0 ? "Menu" : e,
    i = OeS(RBr);
  if (!i) throw new Error(`${n}.${t} must be used within ${n}`);
  return i;
}
var sep,
  RBr,
  QWe = L({
    "menu-root-context.js"() {
      "use strict";

      E(), Ihe(), Hka(), sep = () => {}, RBr = LeS(null);
    }
  });
import { jsx as PBr, jsxs as oep } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as aep } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lep(t) {
  let e = !1;
  return {
    preventDefault: () => {
      e = !0;
    },
    get defaultPrevented() {
      return e;
    },
    nativeEvent: t
  };
}
function f2e(t) {
  const e = aep(25),
    {
      children: n,
      leading: i,
      trailing: r,
      description: s,
      labelId: o,
      descriptionId: a,
      trailingKind: l
    } = t,
    c = s != null;
  let u;
  e[0] !== c || e[1] !== i ? (u = i != null ? PBr("span", {
    "data-component": "menu-item-left",
    ...yn(qca, c && ALr),
    children: i
  }) : null, e[0] = c, e[1] = i, e[2] = u) : u = e[2];
  let d;
  e[3] !== c || e[4] !== l ? (d = yn(nIh, c && U$t.rowTextWithDescription, l === "value" && U$t.contentKeepsLabelWidth), e[3] = c, e[4] = l, e[5] = d) : d = e[5];
  let h;
  e[6] !== n || e[7] !== o ? (h = PBr("span", {
    "data-component": "menu-item-label",
    id: o,
    className: "ui-1lliihq ui-193iq5w ui-b3r6kr ui-lyipyv ui-uxw1ft ui-1n2onr6 ui-1vjfegm ui-1ja60sm",
    children: n
  }), e[6] = n, e[7] = o, e[8] = h) : h = e[8];
  let p;
  e[9] !== s || e[10] !== a || e[11] !== c ? (p = c ? PBr("span", {
    "data-component": "menu-item-description",
    id: a,
    ...yn(U$t.rowDescription, j8.root),
    children: s
  }) : null, e[9] = s, e[10] = a, e[11] = c, e[12] = p) : p = e[12];
  let f;
  e[13] !== d || e[14] !== h || e[15] !== p ? (f = oep("div", {
    "data-component": "menu-item-content",
    ...d,
    children: [h, p]
  }), e[13] = d, e[14] = h, e[15] = p, e[16] = f) : f = e[16];
  let g;
  e[17] !== c || e[18] !== r || e[19] !== l ? (g = r != null ? PBr("span", {
    "aria-hidden": l === void 0 && typeof r == "string" ? !0 : void 0,
    "data-component": "menu-item-right",
    ...yn(iIh, xLr, U$t.itemRight, l === "switch" && U$t.itemRightSwitch, l === "value" && U$t.itemRightValue, c && ALr),
    children: r
  }) : null, e[17] = c, e[18] = r, e[19] = l, e[20] = g) : g = e[20];
  let _;
  return e[21] !== u || e[22] !== f || e[23] !== g ? (_ = oep(yw, {
    iconSize: "base",
    children: [u, f, g]
  }), e[21] = u, e[22] = f, e[23] = g, e[24] = _) : _ = e[24], _;
}
function MBr(t, e) {
  const n = aep(16);
  let i;
  n[0] !== e ? (i = e === void 0 ? {} : e, n[0] = e, n[1] = i) : i = n[1];
  const r = i,
    {
      onAuxClick: s,
      onAuxClickCapture: o,
      onMouseDown: a
    } = r,
    {
      allowActivation: l
    } = n0t(t);
  let c;
  n[2] !== l || n[3] !== a ? (c = _ => {
    if (!l(_.currentTarget.ownerDocument)) {
      _.preventDefault(), _.stopPropagation();
      return;
    }
    a?.(_);
  }, n[2] = l, n[3] = a, n[4] = c) : c = n[4];
  const u = c;
  let d;
  n[5] !== l || n[6] !== s ? (d = _ => {
    if (!l(_.currentTarget.ownerDocument)) {
      _.preventDefault(), _.stopPropagation();
      return;
    }
    s?.(_);
  }, n[5] = l, n[6] = s, n[7] = d) : d = n[7];
  const h = d;
  let p;
  n[8] !== l || n[9] !== o ? (p = _ => {
    if (!l(_.currentTarget.ownerDocument)) {
      _.preventDefault(), _.stopPropagation();
      return;
    }
    o?.(_);
  }, n[8] = l, n[9] = o, n[10] = p) : p = n[10];
  const f = p;
  let g;
  return n[11] !== l || n[12] !== h || n[13] !== f || n[14] !== u ? (g = {
    allowActivation: l,
    handleAuxClick: h,
    handleAuxClickCapture: f,
    handleMouseDown: u
  }, n[11] = l, n[12] = h, n[13] = f, n[14] = u, n[15] = g) : g = n[15], g;
}
var U$t,
  Nrt,
  Lrt = L({
    "menu-row.js"() {
      "use strict";

      E(), Za(), h_e(), $8(), QWe(), uR(), U$t = {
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
      }, Nrt = [{
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, npi, Mca, sIh];
    }
  });
import { jsx as i0t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Wka } from "./react-runtime/react/esm-compiler-runtime-production.js";
function UeS(t, e, n, i, r) {
  if (r) {
    n.current = null, i.current = null;
    return;
  }
  n.current = Kgi(t, e), i.current = beS(e);
}
function cep(t, e, n, i, r) {
  const s = Wka(14),
    {
      closeFromItemPress: o,
      closeOnSelect: a,
      selectionFocusRef: l,
      selectionPopupRef: c
    } = n0t(t),
    u = e ?? a ?? !0,
    {
      allowActivation: d,
      handleAuxClick: h,
      handleAuxClickCapture: p,
      handleMouseDown: f
    } = MBr(t, i);
  let g;
  s[0] !== d || s[1] !== r || s[2] !== o || s[3] !== n || s[4] !== l || s[5] !== c || s[6] !== u ? (g = y => {
    if (!d(y.currentTarget.ownerDocument)) {
      r && y.preventDefault(), y.preventBaseUIHandler();
      return;
    }
    const S = lep(y.nativeEvent);
    n?.(S), UeS(y.currentTarget.ownerDocument, y.currentTarget, l, c, S.defaultPrevented), (S.defaultPrevented || u && o(y.nativeEvent)) && y.preventBaseUIHandler();
  }, s[0] = d, s[1] = r, s[2] = o, s[3] = n, s[4] = l, s[5] = c, s[6] = u, s[7] = g) : g = s[7];
  const _ = g;
  let b;
  return s[8] !== h || s[9] !== p || s[10] !== _ || s[11] !== f || s[12] !== u ? (b = {
    shouldCloseOnSelect: u,
    handleClick: _,
    handleAuxClick: h,
    handleAuxClickCapture: p,
    handleMouseDown: f
  }, s[8] = h, s[9] = p, s[10] = _, s[11] = f, s[12] = u, s[13] = b) : b = s[13], b;
}
function jeS(t) {
  const e = Wka(53);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k;
  e[0] !== t ? ({
    children: n,
    onSelect: d,
    closeOnSelect: i,
    leading: o,
    trailing: k,
    description: r,
    priority: f,
    label: s,
    disabled: g,
    radioChecked: h,
    tooltip: b,
    tooltipDisabled: _,
    tooltipOpenDelay: y,
    tooltipSurface: S,
    ref: p,
    onAuxClick: l,
    onAuxClickCapture: c,
    onMouseDown: u,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S, e[19] = k) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18], k = e[19]);
  const w = f === void 0 ? "primary" : f,
    T = g === void 0 ? !1 : g,
    I = _ === void 0 ? !1 : _;
  let A;
  e[20] !== l || e[21] !== c || e[22] !== u ? (A = {
    onAuxClick: l,
    onAuxClickCapture: c,
    onMouseDown: u
  }, e[20] = l, e[21] = c, e[22] = u, e[23] = A) : A = e[23];
  const P = cep("Item", i, d, A, !1);
  let M;
  e[24] !== n || e[25] !== r || e[26] !== o || e[27] !== k ? (M = i0t(f2e, {
    leading: o,
    trailing: k,
    description: r,
    children: n
  }), e[24] = n, e[25] = r, e[26] = o, e[27] = k, e[28] = M) : M = e[28];
  const N = M;
  let O;
  e[29] !== h ? (O = h === void 0 ? {} : {
    role: "menuitemradio",
    "aria-checked": h
  }, e[29] = h, e[30] = O) : O = e[30];
  const U = P.shouldCloseOnSelect,
    j = r != null || void 0,
    $ = w === "tertiary" ? w : void 0,
    H = P.handleAuxClick,
    W = P.handleAuxClickCapture,
    z = P.handleClick,
    K = P.handleMouseDown;
  let G;
  e[31] !== N || e[32] !== b || e[33] !== I || e[34] !== y || e[35] !== S ? (G = b == null ? void 0 : i0t(Xgi, {
    content: b,
    disabled: I,
    openDelay: y,
    surface: S ?? "default",
    children: i0t("div", {
      children: N
    })
  }), e[31] = N, e[32] = b, e[33] = I, e[34] = y, e[35] = S, e[36] = G) : G = e[36];
  let Y;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (Y = yn(Nrt), e[37] = Y) : Y = e[37];
  const Q = b == null ? N : void 0;
  let X;
  return e[38] !== P.handleAuxClick || e[39] !== P.handleAuxClickCapture || e[40] !== P.handleClick || e[41] !== P.handleMouseDown || e[42] !== P.shouldCloseOnSelect || e[43] !== T || e[44] !== s || e[45] !== a || e[46] !== p || e[47] !== G || e[48] !== Q || e[49] !== O || e[50] !== j || e[51] !== $ ? (X = i0t(Ggi, {
    ...a,
    ...O,
    ref: p,
    closeOnClick: U,
    "data-component": "menu-row",
    "data-has-description": j,
    "data-priority": $,
    disabled: T,
    label: s,
    onAuxClick: H,
    onAuxClickCapture: W,
    onClick: z,
    onMouseDown: K,
    render: G,
    ...Y,
    children: Q
  }), e[38] = P.handleAuxClick, e[39] = P.handleAuxClickCapture, e[40] = P.handleClick, e[41] = P.handleMouseDown, e[42] = P.shouldCloseOnSelect, e[43] = T, e[44] = s, e[45] = a, e[46] = p, e[47] = G, e[48] = Q, e[49] = O, e[50] = j, e[51] = $, e[52] = X) : X = e[52], X;
}
function $eS(t) {
  const e = Wka(50);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S;
  e[0] !== t ? ({
    children: n,
    href: s,
    onSelect: h,
    closeOnSelect: i,
    leading: a,
    trailing: S,
    description: r,
    priority: f,
    label: o,
    tooltip: _,
    tooltipDisabled: g,
    tooltipOpenDelay: b,
    tooltipSurface: y,
    ref: p,
    onAuxClick: c,
    onAuxClickCapture: u,
    onMouseDown: d,
    ...l
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b, e[17] = y, e[18] = S) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16], y = e[17], S = e[18]);
  const k = f === void 0 ? "primary" : f,
    w = g === void 0 ? !1 : g;
  let T;
  e[19] !== c || e[20] !== u || e[21] !== d ? (T = {
    onAuxClick: c,
    onAuxClickCapture: u,
    onMouseDown: d
  }, e[19] = c, e[20] = u, e[21] = d, e[22] = T) : T = e[22];
  const I = cep("LinkItem", i, h, T, !0);
  let A;
  e[23] !== n || e[24] !== r || e[25] !== a || e[26] !== S ? (A = i0t(f2e, {
    leading: a,
    trailing: S,
    description: r,
    children: n
  }), e[23] = n, e[24] = r, e[25] = a, e[26] = S, e[27] = A) : A = e[27];
  const P = A,
    M = I.shouldCloseOnSelect,
    N = r != null || void 0,
    O = k === "tertiary" ? k : void 0,
    U = I.handleAuxClick,
    j = I.handleAuxClickCapture,
    $ = I.handleClick,
    H = I.handleMouseDown;
  let W;
  e[28] !== s || e[29] !== P || e[30] !== _ || e[31] !== w || e[32] !== b || e[33] !== y ? (W = _ == null ? void 0 : i0t(Xgi, {
    content: _,
    disabled: w,
    openDelay: b,
    surface: y ?? "default",
    children: i0t("a", {
      href: s,
      children: P
    })
  }), e[28] = s, e[29] = P, e[30] = _, e[31] = w, e[32] = b, e[33] = y, e[34] = W) : W = e[34];
  let z;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (z = yn(Nrt, uep.root), e[35] = z) : z = e[35];
  const K = _ == null ? P : void 0;
  let G;
  return e[36] !== I.handleAuxClick || e[37] !== I.handleAuxClickCapture || e[38] !== I.handleClick || e[39] !== I.handleMouseDown || e[40] !== I.shouldCloseOnSelect || e[41] !== s || e[42] !== o || e[43] !== l || e[44] !== p || e[45] !== W || e[46] !== K || e[47] !== N || e[48] !== O ? (G = i0t(Tka, {
    ...l,
    ref: p,
    closeOnClick: M,
    "data-component": "menu-row",
    "data-has-description": N,
    "data-priority": O,
    href: s,
    label: o,
    onAuxClick: U,
    onAuxClickCapture: j,
    onClick: $,
    onMouseDown: H,
    render: W,
    ...z,
    children: K
  }), e[36] = I.handleAuxClick, e[37] = I.handleAuxClickCapture, e[38] = I.handleClick, e[39] = I.handleMouseDown, e[40] = I.shouldCloseOnSelect, e[41] = s, e[42] = o, e[43] = l, e[44] = p, e[45] = W, e[46] = K, e[47] = N, e[48] = O, e[49] = G) : G = e[49], G;
}
var uep,
  HeS = L({
    "menu-action-items.js"() {
      "use strict";

      E(), Za(), Fkn(), e0t(), QWe(), Lrt(), bJh(), jJ1(), uep = {
        root: {
          kMnn75: "ui-krqix3",
          kMwMTN: "ui-17rsmyw ui-n325kz ui-h89e8u ui-g97roj ui-1a03zuk ui-3pe7ry",
          $$css: !0
        }
      };
    }
  });
function WeS(t) {
  if (!t.ctrlKey || t.metaKey || t.altKey) return;
  const e = t.key.toLowerCase(),
    n = e === "n" || e === "j";
  if (!n && !(e === "p" || e === "k")) return;
  const r = t.currentTarget.ownerDocument.defaultView,
    s = t.target;
  r === null || !(s instanceof r.HTMLElement) || (t.preventDefault(), t.stopPropagation(), s.dispatchEvent(new r.KeyboardEvent("keydown", {
    key: n ? "ArrowDown" : "ArrowUp",
    bubbles: !0,
    cancelable: !0
  })));
}
var GeS = L({
  "menu-keyboard.js"() {
    "use strict";

    E();
  }
});
import { jsx as B5e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Qgi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Gka, useContext as qka, useLayoutEffect as qeS, useRef as zeS, useState as VeS } from "./react-runtime/react/esm-index-production.js";
function KeS(t) {
  if (!("tagName" in t)) return !1;
  const e = t;
  return e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable;
}
function YeS(t) {
  KeS(t.target) || (t.preventDefault(), t.stopPropagation());
}
function dep(t) {
  const e = Qgi(4),
    {
      children: n
    } = t,
    i = qka(NBr);
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(Wca), e[0] = r) : r = e[0];
  const s = i?.registerHeaderField ?? null;
  let o;
  return e[1] !== n || e[2] !== s ? (o = B5e("div", {
    "data-component": "menu-header",
    ...r,
    children: B5e(LBr, {
      value: s,
      children: n
    })
  }), e[1] = n, e[2] = s, e[3] = o) : o = e[3], o;
}
function hep(t) {
  const e = Qgi(3),
    {
      children: n
    } = t,
    i = qka(NBr)?.rowsMenuProps;
  let r;
  return e[0] !== n || e[1] !== i ? (r = B5e("div", {
    "data-component": "menu-popup-rows",
    ...i,
    className: "ui-jp7ctv",
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function XeS() {
  const t = Qgi(3),
    e = qka(LBr);
  let n, i;
  t[0] !== e ? (n = () => e?.(), i = [e], t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]), qeS(n, i);
}