function DWr(t) {
  const e = DLS(wst);
  if (!e) throw new Error(`${t} must be used within LegacyMenu.SubMenu`);
  return e;
}
function kEp() {
  return DWr("LegacyMenu.SubMenu.useContext");
}
var wst,
  Xwn = L({
    "menu-submenu-context.js"() {
      "use strict";

      E(), wst = MLS(null);
    }
  });
import { c as NLS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as LLS } from "./react-runtime/react/esm-index-production.js";
function wEp() {
  const t = NLS(4),
    e = LLS(wst) != null,
    {
      setIsOpen: n,
      dismissCauseRef: i
    } = Ywn();
  let r;
  return t[0] !== i || t[1] !== e || t[2] !== n ? (r = s => {
    i.current = "selection", s(!1), e && n(!1);
  }, t[0] = i, t[1] = e, t[2] = n, t[3] = r) : r = t[3], r;
}
var CEp = L({
  "use-close-menu-layers-on-select.js"() {
    "use strict";

    E(), IGe(), Xwn();
  }
});
import { jsxs as NWr, jsx as QZ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as OLS, useSyncExternalStore as FLS, useRef as qDa, useLayoutEffect as zDa, useCallback as VDa } from "./react-runtime/react/esm-index-production.js";
function BLS({
  children: t,
  header: e,
  footer: n,
  attachment: i,
  "aria-label": r,
  popupRole: s = "menu",
  "data-testid": o,
  className: a,
  surfaceStyle: l,
  contentStyle: c,
  layoutStyle: u,
  listStyle: d,
  scrollAreaStyles: h,
  style: p,
  dropIndicatorTop: f,
  maxHeight: g,
  width: _,
  minWidth: b,
  maxWidth: y,
  tooltipPlacement: S,
  size: k,
  backdrop: w,
  adaptiveHeight: T = !0,
  returnFocus: I,
  onKeyDownCapture: A,
  onBodyPointerEnter: P,
  droppable: M,
  ref: N
}) {
  const O = $6e(),
    {
      isOpen: U,
      isMounted: j,
      activeIndex: $,
      setActiveIndex: H,
      setIsOpen: W,
      markKeyboardNavigation: z,
      markPointerNavigation: K,
      virtualFocus: G,
      searchValue: Y,
      setSearchValue: Q,
      hasSearchInput: X,
      searchInputRef: ee,
      enableHover: te,
      closeOnSelect: ie,
      nodeId: re,
      activeDescendantIdPrefix: se,
      listRef: oe,
      labelsRef: le,
      refs: ce,
      floatingStyles: ae,
      middlewareData: de,
      transitionStyles: ue,
      context: pe,
      getFloatingProps: me,
      getItemProps: fe,
      dismissCauseRef: be,
      returnFocusOnSelect: ge,
      returnFocus: _e,
      shouldAllowPointerInteraction: Ee
    } = MWt("LegacyMenu.Content"),
    ye = wEp(),
    Te = w ?? !te,
    [Ce, De] = OLS(null),
    Re = G && !X,
    Me = RWr(),
    Fe = FLS(Q3.subscribe, Q3.isDragActive, Q3.isDragActive),
    we = pe.placement.startsWith("top"),
    $e = we && j ? de.bottomAnchor?.bottom ?? null : null,
    Le = qDa(null),
    qe = qDa($),
    Ue = qDa(!1);
  zDa(() => {
    qe.current = $;
  }, [$]), zDa(() => {
    if (!U) {
      Ue.current = !1;
      return;
    }
    const Wt = Tn => {
        FTp(Tn) && (Ue.current = !0, z());
      },
      nn = Tn => {
        const In = $Tp(Tn, oe);
        In == null || In === qe.current || H(In);
      },
      tn = Tn => {
        const In = Ue.current;
        Ue.current = !1, K(), In && nn(Tn.target);
      };
    document.addEventListener("keydown", Wt, !0);
    const gn = DNS(Ce, tn);
    return () => {
      document.removeEventListener("keydown", Wt, !0), gn();
    };
  }, [U, oe, z, K, Ce, H]), zDa(() => {
    if (!U) {
      Le.current = null;
      return;
    }
    if (!G || $ == null || Le.current === $ || (Le.current = $, !Ue.current)) return;
    const Wt = oe.current[$] ?? null;
    if (!Wt) return;
    const nn = requestAnimationFrame(() => {
      Wt.scrollIntoView({
        block: "nearest",
        inline: "nearest"
      });
    });
    return () => cancelAnimationFrame(nn);
  }, [U, G, $, oe]);
  const Pe = VDa(Wt => {
      if (Wt.key === "Escape") {
        be.current = "escape";
        return;
      }
      if (Wt.ctrlKey && !Wt.metaKey) {
        const tn = Wt.key.toLowerCase(),
          gn = tn === "n" || tn === "j";
        if (gn || tn === "p" || tn === "k") {
          Wt.preventDefault();
          const In = oe.current,
            en = In.length;
          if (en === 0) return;
          const wn = qe.current,
            fn = gn ? 1 : -1;
          let xn = wn == null ? gn ? 0 : en - 1 : wn + fn;
          for (; xn >= 0 && xn < en;) {
            if (In[xn] != null) {
              H(xn);
              return;
            }
            xn += fn;
          }
          return;
        }
      }
      if (!X) return;
      if (Wt.key.length === 1 && !Wt.ctrlKey && !Wt.metaKey && !Wt.altKey) {
        if (document.activeElement === ee.current) return;
        Wt.preventDefault(), Wt.stopPropagation(), ee.current?.focus(), Q(Y + Wt.key), jTp(oe, "body", H);
      }
    }, [be, X, oe, ee, Y, H, Q]),
    Oe = VDa(Wt => {
      Me(Wt.nativeEvent) && (be.current = "backdrop", W(!1));
    }, [be, W, Me]),
    Je = VDa(Wt => {
      if (Wt.stopPropagation(), !Me(Wt.nativeEvent)) return;
      Wt.preventDefault(), be.current = "backdrop", W(!1);
      const gn = document.elementsFromPoint(Wt.clientX, Wt.clientY).find(Tn => !Tn.classList.contains(lOr));
      gn && gn.dispatchEvent(new MouseEvent("contextmenu", {
        bubbles: !0,
        cancelable: !0,
        view: window,
        clientX: Wt.clientX,
        clientY: Wt.clientY,
        screenX: Wt.screenX,
        screenY: Wt.screenY,
        button: Wt.button,
        buttons: Wt.buttons,
        ctrlKey: Wt.ctrlKey,
        shiftKey: Wt.shiftKey,
        altKey: Wt.altKey,
        metaKey: Wt.metaKey
      }));
    }, [be, W, Me]),
    it = M != null,
    {
      ref: rt,
      isOver: Ke,
      isDropBlocked: nt
    } = _2e({
      accept: M?.accept ?? TEp,
      disabled: !it || (M?.disabled ?? !1),
      onDragEnter: M?.onDragEnter,
      onDragOver: M?.onDragOver,
      onDragLeave: M?.onDragLeave,
      onDrop: M?.onDrop
    }),
    ze = H6([ce.setFloating, De, N, it ? rt : null]),
    ct = eL(),
    {
      zIndex: ht,
      portalLayerStyles: xe
    } = Zj("popover", j);
  if (!j) return null;
  const lt = k ?? O?.menuSize ?? "sm",
    He = {
      ...ae,
      ...ue,
      ...xe,
      ...(ht !== null ? {
        zIndex: ht
      } : {}),
      ...p,
      ...(f !== void 0 ? {
        "--ui-menu-drop-indicator-top": `${f}px`
      } : {}),
      ...UDa({
        width: _,
        minWidth: b,
        maxWidth: y
      }),
      ...(we && $e !== null ? {
        top: "auto",
        bottom: $e
      } : {}),
      ...HDa({
        isOpen: U,
        isPositioned: pe.isPositioned
      })
    },
    Ne = {
      ...xe,
      ...(ht !== null ? {
        zIndex: ht - 1
      } : {}),
      pointerEvents: it && Fe ? "none" : void 0
    },
    tt = T ? mEp(g) : g,
    ot = i != null,
    gt = s === "dialog",
    pt = vAh(Ne),
    mt = rOr({
      className: a,
      hasDropIndicator: f !== void 0,
      size: lt,
      surfaceStyle: l,
      style: ot && tt !== void 0 ? {
        ...He,
        maxHeight: tt
      } : He,
      hasAttachment: ot
    }),
    bt = cda(ot || tt === void 0 ? void 0 : {
      maxHeight: tt
    }, ot, u),
    It = uda(),
    Et = oOr(c),
    Tt = sOr(!1, d),
    Gt = dda(),
    jt = oA1(),
    Ft = sA1();
  return NWr(Spi, {
    ...(ct ? {
      root: ct
    } : {}),
    children: [Te && QZ("div", {
      className: pt.className,
      style: pt.style,
      "data-component": "menu-backdrop",
      onClick: Oe,
      onContextMenu: Je,
      role: "none"
    }), QZ(JLr, {
      context: pe,
      initialFocus: Re ? -1 : ee,
      returnFocus: I ?? _e ?? (be.current !== "backdrop" && (be.current !== "selection" || ge)),
      modal: !Re,
      children: NWr("div", {
        ref: ze,
        className: mt.className,
        style: mt.style,
        tabIndex: -1,
        "data-component": "menu-popup",
        "data-size": lt,
        "data-drop-active": it && Ke && !nt ? "" : void 0,
        "data-drop-blocked": it && nt ? "" : void 0,
        ...(o ? {
          "data-testid": o
        } : {}),
        ...(ot ? {
          "aria-label": r ?? "Menu"
        } : {}),
        ...me({
          ...(gt ? {
            role: "dialog",
            "aria-label": r ?? "Menu",
            "aria-labelledby": void 0,
            "aria-orientation": void 0
          } : {}),
          onKeyDown: Pe,
          onKeyDownCapture: A,
          onMouseDown: G ? Wt => {
            Wt.stopPropagation();
          } : void 0
        }),
        children: [it && M?.indicator != null ? QZ("div", {
          "aria-hidden": "true",
          className: Ft.className,
          style: Ft.style,
          children: M.indicator
        }) : null, QZ(yw, {
          menuSize: lt,
          children: QZ(Lpi, {
            dismiss: !U,
            children: QZ(Fda, {
              layerNodeId: re,
              placement: S,
              children: QZ(LTp, {
                activeIndex: $,
                setIsOpen: W,
                getItemProps: fe,
                searchValue: Y,
                closeOnSelect: ie,
                virtualFocus: G,
                activeDescendantIdPrefix: se,
                shouldAllowPointerInteraction: Ee,
                closeMenuLayersOnSelect: ye,
                children: QZ(kWr, {
                  children: NWr(Oxh, {
                    elementsRef: oe,
                    labelsRef: le,
                    children: [NWr("div", {
                      className: bt.className,
                      style: bt.style,
                      "data-component": "menu-layout",
                      ...(ot || gt ? {} : {
                        role: "menu",
                        "aria-label": r ?? "Menu"
                      }),
                      children: [e != null ? QZ("div", {
                        className: It.className,
                        style: It.style,
                        "data-component": "menu-header",
                        children: QZ(bst, {
                          value: "header",
                          children: e
                        })
                      }) : null, QZ(Uf, {
                        className: bda,
                        rootStyle: [KIh(), h?.root],
                        viewportStyle: h?.viewport,
                        contentStyle: h?.content,
                        maxHeight: "none",
                        "data-component": "menu-body-scroll",
                        children: QZ("div", {
                          className: Et.className,
                          style: Et.style,
                          "data-component": "menu-content",
                          onPointerEnter: P,
                          children: QZ("ul", {
                            role: "presentation",
                            className: Tt.className,
                            style: Tt.style,
                            "data-component": "menu-list",
                            children: t
                          })
                        })
                      }), n != null ? QZ("div", {
                        className: Gt.className,
                        style: Gt.style,
                        "data-component": "menu-footer",
                        children: QZ(bst, {
                          value: "footer",
                          children: n
                        })
                      }) : null]
                    }), i != null ? QZ("div", {
                      className: jt.className,
                      style: jt.style,
                      "data-component": "menu-attachment",
                      children: QZ("div", {
                        className: Et.className,
                        style: Et.style,
                        "data-component": "menu-content",
                        children: QZ(bst, {
                          value: "footer",
                          children: i
                        })
                      })
                    }) : null]
                  })
                })
              })
            })
          })
        })]
      })
    })]
  });
}
var TEp,
  ULS = L({
    "menu-content.js"() {
      "use strict";

      E(), W6(), okt(), c0t(), h0t(), ikt(), fjt(), NDa(), IGe(), Hwn(), Y1n(), yst(), awt(), _ne(), Qbi(), PWr(), CEp(), uR(), gB(), joe(), y2(), TEp = kWe("@@menu-content-noop");
    }
  });
import { jsx as jLS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $LS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function HLS(t) {
  const e = $LS(8),
    {
      children: n,
      indent: i,
      rootStyle: r
    } = t,
    s = i === void 0 ? !1 : i;
  let o;
  e[0] !== s || e[1] !== r ? (o = _A1(s, r), e[0] = s, e[1] = r, e[2] = o) : o = e[2];
  const a = o,
    l = s || void 0;
  let c;
  return e[3] !== a.className || e[4] !== a.style || e[5] !== n || e[6] !== l ? (c = jLS("div", {
    className: a.className,
    style: a.style,
    "data-component": "menu-empty",
    "data-indent": l,
    children: n
  }), e[3] = a.className, e[4] = a.style, e[5] = n, e[6] = l, e[7] = c) : c = e[7], c;
}
var WLS = L({
  "menu-empty-state.js"() {
    "use strict";

    E(), _ne();
  }
});
import { useContext as EEp } from "./react-runtime/react/esm-index-production.js";
function IEp(t) {
  const e = EEp(wst),
    n = EEp(MWr),
    i = e ?? n;
  if (!i) throw new Error(`${t} must be used within LegacyMenu or LegacyMenu.SubMenu`);
  return i;
}
function nFe() {
  return IEp("LegacyMenu.useLayerContext");
}
var uwt = L({
  "menu-layer-context.js"() {
    "use strict";

    E(), IGe(), Xwn();
  }
});
import { jsx as xEp, jsxs as GLS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qLS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zLS(t) {
  const e = qLS(4),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = bA1(), e[0] = i) : i = e[0];
  const r = i;
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = xEp($t, {
    name: "loading",
    size: "base",
    modifier: "spin",
    className: WAh
  }), e[1] = s) : s = e[1];
  const o = n ?? "Loading...";
  let a;
  return e[2] !== o ? (a = GLS("div", {
    className: r.className,
    style: r.style,
    role: "status",
    "aria-live": "polite",
    "aria-busy": "true",
    children: [s, xEp("span", {
      children: o
    })]
  }), e[2] = o, e[3] = a) : a = e[3], a;
}
var VLS = L({
  "menu-loading-state.js"() {
    "use strict";

    E(), _ne(), xd();
  }
});
import { jsx as KDa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as KLS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as YLS, useEffect as XLS, useLayoutEffect as QLS } from "./react-runtime/react/esm-index-production.js";
function ZLS(t) {
  const e = KLS(41),
    {
      placeholder: n,
      "aria-label": i,
      className: r,
      rootStyle: s,
      inputGroupRootStyle: o,
      value: a,
      onValueChange: l,
      autoFocus: c
    } = t,
    u = n === void 0 ? "Search..." : n,
    d = c === void 0 ? !1 : c,
    p = Kbi() === "body",
    f = Xbi(),
    g = xD(),
    {
      searchValue: _,
      setSearchValue: b,
      searchInputRef: y,
      activeIndex: S,
      setActiveIndex: k,
      listRef: w,
      setHasSearchInput: T,
      activeDescendantIdPrefix: I
    } = IEp("LegacyMenu.SearchInput"),
    A = YLS(null),
    P = a !== void 0 && l !== void 0,
    N = !P || d || f ? y : A,
    O = P ? a : _;
  let U, j;
  e[0] !== P || e[1] !== T ? (U = () => {
    if (!P) return T(!0), () => T(!1);
  }, j = [P, T], e[0] = P, e[1] = T, e[2] = U, e[3] = j) : (U = e[2], j = e[3]), XLS(U, j);
  let $, H;
  e[4] !== d || e[5] !== P || e[6] !== y ? ($ = () => {
    if (P && !d) return;
    const se = y.current;
    if (!se) return;
    se.focus({
      preventScroll: !0
    });
    const oe = requestAnimationFrame(() => {
      document.activeElement !== se && se.focus({
        preventScroll: !0
      });
    });
    return () => cancelAnimationFrame(oe);
  }, H = [P, d, y], e[4] = d, e[5] = P, e[6] = y, e[7] = $, e[8] = H) : ($ = e[7], H = e[8]), QLS($, H);
  let W;
  e[9] !== P || e[10] !== w || e[11] !== l || e[12] !== k || e[13] !== b ? (W = se => {
    P ? l(se.target.value) : (b(se.target.value), jTp(w, "body", k), l?.(se.target.value));
  }, e[9] = P, e[10] = w, e[11] = l, e[12] = k, e[13] = b, e[14] = W) : W = e[14];
  const z = W;
  let K;
  e[15] !== S || e[16] !== g || e[17] !== P || e[18] !== w || e[19] !== y ? (K = se => {
    if (zBr(se)) return;
    if (se.ctrlKey && !se.metaKey) {
      const de = se.key.toLowerCase();
      if (de === "n" || de === "p" || de === "j" || de === "k") {
        se.preventDefault();
        return;
      }
    }
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab", "Escape"].includes(se.key) && !se.metaKey && !se.ctrlKey && !se.altKey && se.stopPropagation(), P && se.key === "Enter") {
      se.preventDefault(), se.stopPropagation();
      return;
    }
    if (!P && se.key === "Enter" && S != null) {
      se.preventDefault();
      const de = w.current[S];
      de && (de.click(), y.current?.focus());
    }
    if (se.key !== "ArrowLeft" && se.key !== "ArrowRight") return;
    const le = se.currentTarget,
      ce = m0t(se.key, g) === "end" ? le.value.length : 0;
    if (!(le.selectionStart === ce && le.selectionEnd === ce)) {
      se.stopPropagation();
      return;
    }
    NNS({
      event: se,
      direction: se.key,
      activeIndex: S,
      listRef: w,
      restoreFocus: () => y.current?.focus()
    });
  }, e[15] = S, e[16] = g, e[17] = P, e[18] = w, e[19] = y, e[20] = K) : K = e[20];
  const G = K;
  let Y;
  e[21] !== r || e[22] !== s ? (Y = fA1(r, s), e[21] = r, e[22] = s, e[23] = Y) : Y = e[23];
  const Q = Y,
    X = i ?? "Search menu items";
  let ee;
  e[24] !== I || e[25] !== S ? (ee = BTp(I, S), e[24] = I, e[25] = S, e[26] = ee) : ee = e[26];
  let te;
  e[27] !== z || e[28] !== G || e[29] !== o || e[30] !== N || e[31] !== O || e[32] !== u || e[33] !== X || e[34] !== ee ? (te = KDa(ww, {
    ref: N,
    type: "text",
    variant: "unfilled",
    size: "md",
    inputGroupRootStyle: o,
    value: O,
    onChange: z,
    onKeyDown: G,
    placeholder: u,
    "aria-label": X,
    "aria-activedescendant": ee
  }), e[27] = z, e[28] = G, e[29] = o, e[30] = N, e[31] = O, e[32] = u, e[33] = X, e[34] = ee, e[35] = te) : te = e[35];
  const ie = te;
  let re;
  return e[36] !== ie || e[37] !== p || e[38] !== Q.className || e[39] !== Q.style ? (re = p ? KDa("li", {
    className: Q.className,
    style: Q.style,
    "data-component": "menu-search-row",
    role: "none",
    children: ie
  }) : KDa("div", {
    className: Q.className,
    style: Q.style,
    "data-component": "menu-search-row",
    role: "none",
    children: ie
  }), e[36] = ie, e[37] = p, e[38] = Q.className, e[39] = Q.style, e[40] = re) : re = e[40], re;
}
var JLS = L({
  "menu-search-input.js"() {
    "use strict";

    E(), Y$t(), VBr(), uwt(), yst(), awt(), _ne(), Wwn(), Vj(), est();
  }
});
import { jsxs as AEp, jsx as YDa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as REp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as eOS, useLayoutEffect as tOS, useRef as nOS } from "./react-runtime/react/esm-index-production.js";
function iOS(t) {
  const e = REp(3),
    [n, i] = eOS(!1);
  let r, s;
  return e[0] !== t ? (r = () => {
    const o = t.current;
    if (o === null || o.parentElement === null) return;
    const a = () => {
      i(o.nextElementSibling?.hasAttribute("data-menu-section") ?? !1);
    };
    a();
    const l = new MutationObserver(a);
    return l.observe(o.parentElement, {
      childList: !0
    }), () => l.disconnect();
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), tOS(r, s), n;
}
function rOS(t) {
  const e = REp(25),
    {
      children: n,
      title: i,
      dividerVisibility: r,
      trailingDividerVisibility: s,
      textAction: o,
      titleTrailing: a,
      tooltip: l,
      noDivider: c,
      rootStyle: u,
      titleStyle: d
    } = t,
    h = r === void 0 ? "default" : r,
    p = s === void 0 ? "default" : s,
    f = nOS(null),
    g = iOS(f);
  let _;
  e[0] !== u ? (_ = gA1(u), e[0] = u, e[1] = _) : _ = e[1];
  const b = _,
    y = o != null || a != null;
  let S;
  e[2] !== y || e[3] !== d ? (S = mda(y, d), e[2] = y, e[3] = d, e[4] = S) : S = e[4];
  const k = S;
  let w;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (w = _Ah(), e[5] = w) : w = e[5];
  const T = w;
  let I;
  e[6] !== y || e[7] !== o || e[8] !== i || e[9] !== k || e[10] !== a ? (I = i != null && i !== !1 ? AEp("div", {
    role: "presentation",
    className: k.className,
    style: k.style,
    "data-component": "menu-section-title",
    "data-has-action": y || void 0,
    children: [YDa("span", {
      children: i
    }), a, o != null ? YDa("button", {
      type: "button",
      className: T.className,
      style: T.style,
      onClick: o.onClick,
      children: o.label
    }) : null]
  }) : null, e[6] = y, e[7] = o, e[8] = i, e[9] = k, e[10] = a, e[11] = I) : I = e[11];
  const A = I;
  let P;
  e[12] !== A || e[13] !== l ? (P = A != null && l != null ? YDa(Ejt, {
    content: l,
    openDelay: 0,
    closeDelay: 0,
    children: A
  }) : A, e[12] = A, e[13] = l, e[14] = P) : P = e[14];
  const M = P,
    N = typeof i == "string" ? i : void 0,
    O = g || void 0,
    U = h !== "default" ? h : void 0,
    j = p !== "default" ? p : void 0,
    $ = c || void 0;
  let H;
  return e[15] !== n || e[16] !== M || e[17] !== b.className || e[18] !== b.style || e[19] !== U || e[20] !== j || e[21] !== $ || e[22] !== N || e[23] !== O ? (H = AEp("div", {
    ref: f,
    role: "group",
    "aria-label": N,
    className: b.className,
    style: b.style,
    "data-menu-section": !0,
    "data-next-is-section": O,
    "data-divider-visibility": U,
    "data-trailing-divider-visibility": j,
    "data-no-divider": $,
    children: [M, n]
  }), e[15] = n, e[16] = M, e[17] = b.className, e[18] = b.style, e[19] = U, e[20] = j, e[21] = $, e[22] = N, e[23] = O, e[24] = H) : H = e[24], H;
}
var sOS = L({
  "menu-section.js"() {
    "use strict";

    E(), Ijt(), _ne();
  }
});
import { jsx as ND, jsxs as oOS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as PEp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as XDa, useRef as Qwn, useId as aOS, useEffect as QDa, useCallback as dwt, useLayoutEffect as lOS, useMemo as cOS, useSyncExternalStore as uOS } from "./react-runtime/react/esm-index-production.js";
function MEp({
  children: t,
  trigger: e = "hover",
  placement: n,
  anchorRef: i,
  offset: r,
  keepHoverSubmenuInset: s = !1,
  closeOnSelect: o,
  open: a,
  defaultOpen: l = !1,
  onOpenChange: c,
  hoverOpenDelay: u,
  keepOpenOnHoverOut: d = !1,
  dismissOnReferenceScroll: h = !1,
  suppressSiblingPointerGuard: p = !1,
  virtualFocus: f = !1,
  focusItemOnOpen: g
}) {
  const _ = Nua(),
    b = xD(),
    [y, S] = UW(a, l, c, "LegacyMenu.SubMenu"),
    k = a !== void 0,
    w = e === "hover" && (!k || i == null),
    [T, I] = XDa(null),
    {
      focusItemOnHoverEnabled: A,
      markKeyboardNavigation: P,
      markPointerNavigation: M,
      resetFocusItemOnHover: N
    } = WTp(),
    [O, U] = XDa(""),
    [j, $] = XDa(!1),
    H = Qwn([]),
    W = Qwn([]),
    z = Qwn(null),
    K = aOS(),
    G = Qwn(null),
    Y = Qwn(new Set());
  oR1(_, y);
  const Q = KNS();
  QDa(() => {
    Q && Q.setSubMenuOpen(y);
  }, [y, Q]);
  const X = Qwn(y);
  QDa(() => {
    const it = X.current;
    X.current = y, it !== y && (U(""), y || I(null), N());
  }, [y, N]);
  const ee = dwt(it => {
    S(it);
  }, [S]);
  QDa(() => {
    if (Q) return Q.registerSubMenuOpener(() => ee(!0)), () => {
      Q.registerSubMenuOpener(null);
    };
  }, [Q, ee]);
  const te = dwt((it, rt, Ke) => {
      const nt = z.current;
      !it && e === "hover" && (Ke === "hover" || Ke === "safe-polygon") && (d || nt?.value && nt.ownerDocument.activeElement === nt) || ee(it);
    }, [d, ee, e]),
    ie = dwt(() => {
      ee(!1);
    }, [ee]),
    se = n ?? (e === "hover" ? b === "rtl" ? "left-start" : "right-start" : "bottom-start"),
    oe = {
      mainAxis: -2,
      alignmentAxis: -2
    },
    ae = r ?? (s ? oe : e === "hover" ? oe : 4),
    {
      refs: de,
      floatingStyles: ue,
      context: pe
    } = kpi({
      nodeId: _,
      open: y,
      onOpenChange: te,
      placement: se,
      middleware: [uhi(ae), hhi(), dhi({
        crossAxis: se.startsWith("left") || se.startsWith("right")
      }), $Nr({
        padding: 8,
        apply({
          availableWidth: it,
          availableHeight: rt,
          elements: Ke
        }) {
          Ke.floating.style.setProperty($Da, `${Math.max(0, Math.floor(it))}px`), Ke.floating.style.setProperty(AWr, `${Math.max(0, Math.floor(rt))}px`);
        }
      })],
      whileElementsMounted: S1n,
      transform: !1
    });
  lOS(() => {
    const it = i?.current;
    it && de.setReference(it);
  }), ELS(w && y && !p, de.domReference);
  const {
      activeId: me
    } = pLS(_, y),
    fe = me != null ? 0 : u ?? 75,
    be = Uxh(pe, {
      enabled: w,
      delay: {
        open: fe
      },
      handleClose: tAh({
        blockPointerEvents: !1,
        requireIntent: !1
      })
    }),
    ge = jua(pe, {
      enabled: e === "click" && !k
    }),
    _e = RWr(),
    Ee = $ua(pe, {
      ancestorScroll: h,
      bubbles: !0,
      outsidePressEvent: "click",
      outsidePress: _e
    }),
    ye = qua(pe, {
      role: "menu"
    }),
    Te = Yxh(pe, {
      listRef: H,
      activeIndex: T,
      onNavigate: I,
      nested: !0,
      rtl: b === "rtl",
      loop: !0,
      focusItemOnOpen: f ? !1 : g ?? !0,
      virtual: j || f,
      focusItemOnHover: A && !f
    }),
    Ce = Zxh(pe, {
      listRef: W,
      activeIndex: T,
      onMatch: j ? void 0 : I,
      enabled: !j && !f
    }),
    {
      getReferenceProps: De,
      getFloatingProps: Re,
      getItemProps: Me
    } = Wua([be, ge, Ee, ye, Te, Ce]),
    Fe = HTp(Me, y),
    we = dwt(it => {
      const {
        role: rt,
        ...Ke
      } = UTp(De(it));
      return Ke;
    }, [De]),
    $e = dwt(it => {
      const rt = Y.current;
      return rt.add(it), () => {
        rt.delete(it);
      };
    }, []),
    Le = dwt(() => G.current !== null, []),
    qe = dwt(it => {
      G.current = it;
      for (const rt of Y.current) rt();
      i || de.setReference(it);
    }, [i, de.setReference]),
    Ue = dwt(() => ({
      ...we(),
      id: K,
      ref: qe,
      "aria-haspopup": "menu",
      "aria-expanded": y
    }), [we, qe, K, y]),
    {
      isMounted: Pe,
      styles: Oe
    } = Qxh(pe, {
      duration: {
        open: 0,
        close: _Ep
      },
      initial: {
        opacity: 0,
        transform: "scale(1)"
      }
    }),
    Je = cOS(() => ({
      isOpen: y,
      isMounted: Pe,
      setIsOpen: ee,
      closeFromKeyboard: ie,
      activeIndex: T,
      setActiveIndex: I,
      markKeyboardNavigation: P,
      markPointerNavigation: M,
      trigger: e,
      closeOnSelect: o,
      nodeId: _,
      activeDescendantIdPrefix: j ? _ : void 0,
      listRef: H,
      labelsRef: W,
      searchInputRef: z,
      searchValue: O,
      setSearchValue: U,
      hasSearchInput: j,
      setHasSearchInput: $,
      triggerId: K,
      subscribeTriggerElement: $e,
      hasTriggerElement: Le,
      refs: de,
      floatingStyles: ue,
      transitionStyles: Oe,
      context: pe,
      getReferenceProps: we,
      getFloatingProps: Re,
      getItemProps: Fe,
      getTriggerProps: Ue,
      virtualFocus: f
    }), [y, Pe, ee, ie, T, e, P, M, o, _, O, j, K, $e, Le, f, de, ue, Oe, pe, we, Re, Fe, Ue]);
  return ND(Lua, {
    id: _,
    children: ND(wst.Provider, {
      value: Je,
      children: t
    })
  });
}
function dOS(t) {
  const e = PEp(45),
    {
      children: n,
      disabled: i,
      label: r,
      leading: s,
      leadingStyle: o,
      trailing: a,
      contentStyle: l,
      trailingStyle: c
    } = t,
    u = i === void 0 ? !1 : i,
    {
      activeIndexStore: d,
      getItemProps: h,
      activeDescendantIdPrefix: p,
      shouldAllowPointerInteraction: f
    } = Vbi("LegacyMenu.SubMenuTrigger"),
    g = DWr("LegacyMenu.SubMenuTrigger"),
    _ = Kbi(),
    b = xD(),
    y = _ === "body",
    k = (r ?? (typeof n == "string" ? n : "")) || null;
  let w;
  e[0] !== k ? (w = {
    label: k
  }, e[0] = k, e[1] = w) : w = e[1];
  const {
      ref: T,
      index: I
    } = ZLr(w),
    A = bWr(d, I);
  let P;
  e[2] !== T || e[3] !== g.refs.setReference ? (P = [T, g.refs.setReference], e[2] = T, e[3] = g.refs.setReference, e[4] = P) : P = e[4];
  const M = H6(P);
  let N;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (N = ND($t, {
    name: "chevron-right",
    color: "tertiary"
  }), e[5] = N) : N = e[5];
  const O = N;
  let U;
  e[6] !== u || e[7] !== A || e[8] !== g.isOpen ? (U = lA1({
    disabled: u,
    expanded: g.isOpen,
    focused: A
  }), e[6] = u, e[7] = A, e[8] = g.isOpen, e[9] = U) : U = e[9];
  const j = U,
    $ = g.isOpen,
    H = g.isOpen || void 0,
    W = A ? 0 : -1,
    z = u || void 0,
    K = u || void 0,
    G = A || void 0,
    Y = j.className,
    Q = j.style;
  let X;
  e[10] !== p || e[11] !== b || e[12] !== u || e[13] !== h || e[14] !== I || e[15] !== f || e[16] !== g ? (X = g.getReferenceProps(h({
    ...Ybi(p, I),
    onMouseDown(ae) {
      f(ae.nativeEvent) || (ae.preventDefault(), ae.stopPropagation());
    },
    onClick(ae) {
      if (!f(ae.nativeEvent)) {
        ae.preventDefault(), ae.stopPropagation();
        return;
      }
      !u && g.trigger === "hover" && g.setIsOpen(!0);
    },
    onKeyDown(ae) {
      (m0t(ae.key, b) === "end" || ae.key === "Enter" || ae.key === " ") && !u && (ae.preventDefault(), ae.stopPropagation(), g.setIsOpen(!0));
    }
  })), e[10] = p, e[11] = b, e[12] = u, e[13] = h, e[14] = I, e[15] = f, e[16] = g, e[17] = X) : X = e[17];
  let ee;
  e[18] !== _ || e[19] !== j.className || e[20] !== j.style || e[21] !== g.isOpen || e[22] !== z || e[23] !== K || e[24] !== G || e[25] !== X || e[26] !== H || e[27] !== W ? (ee = {
    role: "menuitem",
    "aria-haspopup": "menu",
    "aria-expanded": $,
    "data-component": "menu-submenu-trigger",
    "data-expanded": H,
    tabIndex: W,
    "aria-disabled": z,
    "data-disabled": K,
    "data-focused": G,
    [AWt]: _,
    className: Y,
    style: Q,
    ...X
  }, e[18] = _, e[19] = j.className, e[20] = j.style, e[21] = g.isOpen, e[22] = z, e[23] = K, e[24] = G, e[25] = X, e[26] = H, e[27] = W, e[28] = ee) : ee = e[28];
  const te = ee;
  let ie;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (ie = fda(), e[29] = ie) : ie = e[29];
  const re = ie;
  let se;
  e[30] !== a ? (se = a != null ? ND("div", {
    className: re.className,
    style: re.style,
    "data-component": "menu-submenu-right-section",
    children: a
  }) : void 0, e[30] = a, e[31] = se) : se = e[31];
  let oe;
  e[32] !== n || e[33] !== l || e[34] !== u || e[35] !== s || e[36] !== o || e[37] !== se || e[38] !== c ? (oe = ND(lwt, {
    disabled: u,
    leading: s,
    leadingStyle: o,
    contentStyle: l,
    trailing: se,
    rightFallback: O,
    trailingStyle: c,
    children: n
  }), e[32] = n, e[33] = l, e[34] = u, e[35] = s, e[36] = o, e[37] = se, e[38] = c, e[39] = oe) : oe = e[39];
  const le = oe;
  let ce;
  return e[40] !== y || e[41] !== M || e[42] !== le || e[43] !== te ? (ce = y ? ND("li", {
    ref: M,
    ...te,
    children: le
  }) : ND("div", {
    ref: M,
    ...te,
    children: le
  }), e[40] = y, e[41] = M, e[42] = le, e[43] = te, e[44] = ce) : ce = e[44], ce;
}
function hOS(t) {
  const e = PEp(24);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    children: n,
    label: s,
    showChevron: a,
    onKeyDown: o,
    closeOnSelect: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = a === void 0 ? !0 : a,
    c = DWr("LegacyMenu.SubMenuItem"),
    u = xD(),
    d = s ?? (typeof n == "string" ? n : "");
  let h;
  e[7] !== u || e[8] !== r.disabled || e[9] !== o || e[10] !== c ? (h = y => {
    r.disabled || (o?.(y), !y.defaultPrevented && m0t(y.key, u) === "end" && (y.preventDefault(), y.stopPropagation(), c.setIsOpen(!0)));
  }, e[7] = u, e[8] = r.disabled, e[9] = o, e[10] = c, e[11] = h) : h = e[11];
  const p = h;
  let f;
  e[12] !== l ? (f = l ? ND($t, {
    name: "chevron-right",
    color: "tertiary"
  }) : void 0, e[12] = l, e[13] = f) : f = e[13];
  const g = f,
    _ = i ?? c.closeOnSelect;
  let b;
  return e[14] !== g || e[15] !== n || e[16] !== p || e[17] !== d || e[18] !== r || e[19] !== c.getReferenceProps || e[20] !== c.isOpen || e[21] !== c.refs.setReference || e[22] !== _ ? (b = ND(YTp, {
    ...r,
    contextPart: "LegacyMenu.SubMenuItem",
    itemLabel: d,
    closeOnSelect: _,
    "aria-haspopup": "menu",
    "aria-expanded": c.isOpen,
    referenceRef: c.refs.setReference,
    itemPropsTransform: c.getReferenceProps,
    onKeyDown: p,
    trailingAccessory: g,
    children: n
  }), e[14] = g, e[15] = n, e[16] = p, e[17] = d, e[18] = r, e[19] = c.getReferenceProps, e[20] = c.isOpen, e[21] = c.refs.setReference, e[22] = _, e[23] = b) : b = e[23], b;
}