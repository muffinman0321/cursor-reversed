var rGr,
  WIp = L({
    "ComboboxInput.js"() {
      E(), L1(), b2(), Nm(), Cae(), M3a(), W8(), BZ(), Bz(), h5S(), nGr(), WS(), Vj(), jIp(), lCn(), Kb(), Loe(), FSt(), Iit(), rGr = cCn.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            disabled: s = !1,
            id: o,
            style: a,
            ...l
          } = e,
          {
            state: c,
            disabled: u,
            setTouched: d,
            setFocused: h,
            validationMode: p,
            validation: f
          } = Qj(),
          {
            labelId: g
          } = Fz(),
          _ = d5S(),
          y = !!N3a(!0),
          S = F_e(),
          k = IIp(),
          w = xD(),
          T = S.useState("required"),
          I = S.useState("disabled"),
          A = S.useState("readOnly"),
          P = S.useState("name"),
          M = S.useState("form"),
          N = S.useState("selectionMode"),
          O = S.useState("autoHighlight"),
          U = S.useState("inputProps"),
          j = S.useState("triggerProps"),
          $ = S.useState("open"),
          H = S.useState("mounted"),
          W = S.useState("selectedValue"),
          z = S.useState("id"),
          K = S.useState("inline"),
          G = S.useState("modal"),
          Y = !!O,
          Q = L3a(S),
          X = u || I || s,
          ee = syi(),
          te = y || K,
          ie = !te || G,
          re = pR(o ?? (te ? void 0 : z)),
          se = y ? Nla : c,
          [oe, le] = cCn.useState(null),
          ce = cCn.useRef(!1),
          ae = cCn.useRef(null),
          de = cCn.useRef(!1),
          ue = N === "none" && !y,
          pe = Uc(Te => {
            const Ce = y || S.state.inline;
            Ce && !S.state.hasInputValue && S.context.setInputValue("", fp(ZN)), S.update({
              inputElement: Te,
              inputInsidePopup: Ce,
              inputOwnsFormValue: ue
            });
          }),
          me = y ? l : f.getValidationProps(X, l);
        function fe() {
          S.context.setIndices({
            activeIndex: null,
            selectedIndex: null,
            type: S.context.keyboardActiveRef.current ? zUt : qaa
          });
        }
        function be() {
          S.context.keyboardActiveRef.current = !1;
        }
        const ge = {
          ...se,
          open: $,
          disabled: X,
          readOnly: A,
          popupSide: Q,
          listEmpty: ee
        };
        function _e(Te) {
          if (!_) return;
          let Ce;
          const {
              highlightedChipIndex: De
            } = _,
            Re = _.chipsRef.current.length,
            [Me, Fe] = f5S(w);
          return De !== void 0 ? (Te.key === Me ? (Te.preventDefault(), De > 0 ? Ce = De - 1 : Ce = void 0) : Te.key === Fe ? (Te.preventDefault(), De < Re - 1 ? Ce = De + 1 : Ce = void 0) : (Te.key === "Backspace" || Te.key === "Delete") && (Te.preventDefault(), Ce = g5S(De, W.length), fe()), Ce) : (Te.key === Me && (Te.currentTarget.selectionStart ?? 0) === 0 && W.length > 0 && (Te.preventDefault(), Ce = Re > 0 ? Re - 1 : void 0), Ce);
        }
        const Ee = Dm("input", e, {
            state: ge,
            ref: [n, S.context.inputRef, pe],
            props: [U, j, {
              value: oe ?? k,
              "aria-readonly": A || void 0,
              "aria-required": T || void 0,
              "aria-labelledby": g,
              disabled: X,
              readOnly: A,
              required: N === "none" ? T : void 0,
              form: M,
              ...(ue && P && {
                name: P
              }),
              id: re,
              onFocus() {
                if (h(!0), !K || !de.current) return;
                de.current = !1;
                const Te = ae.current;
                Te == null || !Object.hasOwn(S.context.valuesRef.current, Te) || S.context.setIndices({
                  activeIndex: Te
                });
              },
              onBlur() {
                d(!0), h(!1);
                const Te = S.state.activeIndex;
                if (K && Te !== null && O !== "always" && (ae.current = Te, de.current = !0, S.context.setIndices({
                  activeIndex: null
                })), p === "onBlur") {
                  const Ce = N === "none" ? k : W;
                  f.commit(Ce);
                }
              },
              onCompositionStart(Te) {
                l1n || (ce.current = !0, le(Te.currentTarget.value));
              },
              onCompositionEnd(Te) {
                ce.current = !1;
                const Ce = Te.currentTarget.value;
                le(null), S.context.setInputValue(Ce, fp(VSt, Te.nativeEvent));
              },
              onChange(Te) {
                const Ce = Te.nativeEvent,
                  De = Ce.inputType,
                  Re = !De || De === "insertReplacementText",
                  Me = ce.current || !Re;
                function Fe(qe) {
                  A || X || !qe || !Me || (S.context.setOpen(!0, fp(VSt, Ce)), Y || fe());
                }
                if (ce.current) {
                  const qe = Te.currentTarget.value;
                  le(qe), qe === "" && !S.state.openOnInputClick && !S.state.inputInsidePopup && S.context.setOpen(!1, fp(a_e, Ce));
                  const Ue = qe.trim(),
                    Pe = Y && Ue !== "";
                  Fe(Ue), $ && S.state.activeIndex !== null && !Pe && fe();
                  return;
                }
                const we = fp(VSt, Ce);
                if (S.context.setInputValue(Te.currentTarget.value, we), we.isCanceled) return;
                const $e = Te.currentTarget.value === "",
                  Le = fp(a_e, Ce);
                $e && !S.state.inputInsidePopup && (N === "single" && S.context.setSelectedValue(null, Le), S.state.openOnInputClick || S.context.setOpen(!1, Le)), Fe(Te.currentTarget.value.trim()), $ && S.state.activeIndex !== null && !Y && fe();
              },
              onKeyDown(Te) {
                if (Te.ctrlKey || Te.shiftKey || Te.altKey || Te.metaKey) return;
                if (S.context.keyboardActiveRef.current = !0, X || A) {
                  A && Te.key === "Enter" && $ && S.state.activeIndex !== null && Uz(Te);
                  return;
                }
                const Ce = Te.currentTarget,
                  De = Ce.scrollWidth - Ce.clientWidth,
                  Re = w === "rtl";
                if (Te.key === "Home") {
                  Uz(Te);
                  const we = faa && Re ? Ce.value.length : 0;
                  Ce.setSelectionRange(we, we), Ce.scrollLeft = 0;
                  return;
                }
                if (Te.key === "End") {
                  Uz(Te);
                  const we = faa && Re ? 0 : Ce.value.length;
                  Ce.setSelectionRange(we, we), Ce.scrollLeft = Re ? -De : De;
                  return;
                }
                if (!H && Te.key === "Escape") {
                  const we = N === "multiple" && Array.isArray(W) ? W.length === 0 : W === null,
                    $e = fp(KSt, Te.nativeEvent),
                    Le = N === "multiple" ? [] : null;
                  S.context.setInputValue("", $e), S.context.setSelectedValue(Le, $e), !we && !S.state.inline && !$e.isPropagationAllowed && Te.stopPropagation();
                  return;
                }
                if (_ && Te.key === "Backspace" && Ce.value === "" && _.highlightedChipIndex === void 0 && Array.isArray(W) && W.length > 0) {
                  const we = _.chipsRef.current.length,
                    $e = we > 0 ? we - 1 : W.length - 1,
                    Le = W.filter((qe, Ue) => Ue !== $e);
                  fe(), S.context.setSelectedValue(Le, fp(ZN, Te.nativeEvent));
                  return;
                }
                const Me = _?.highlightedChipIndex !== void 0,
                  Fe = _e(Te);
                if (_?.setHighlightedChipIndex(Fe), Fe !== void 0 ? _?.chipsRef.current[Fe]?.focus() : Me && S.context.inputRef.current?.focus(), Te.which !== 229 && Te.key === "Enter" && $) {
                  const we = S.state.activeIndex,
                    $e = Te.nativeEvent;
                  if (we === null) {
                    if (K) return;
                    S.context.setOpen(!1, fp(ZN, $e));
                    return;
                  }
                  Uz(Te), $Ip(S, we, $e);
                }
              },
              onPointerMove: be,
              onPointerDown: be
            }, me],
            stateAttributesMapping: eGr
          }),
          ye = y ? HIp(Lhi.Provider, {
            value: Lla,
            children: Ee
          }) : Ee;
        return v5S(cCn.Fragment, {
          children: [$ && ie && HIp(iGr, {
            ref: S.context.startDismissRef
          }), ye]
        });
      }), process.env.NODE_ENV !== "production" && (rGr.displayName = "ComboboxInput");
    }
  });
function _5S(t, e, n, i) {
  if (t.baseUIHandlerPrevented) return;
  const r = U6(t.nativeEvent),
    s = Vb(r) ? r : null;
  s !== t.currentTarget && (i?.(s) || uwh(s)) || (t.preventDefault(), !n && (e.context.inputRef.current?.focus(), e.state.openOnInputClick && e.context.setOpen(!0, fp(Gaa, t.nativeEvent))));
}
var b5S = L({
  "handleInputPress.js"() {
    E(), tC(), WS(), KHe(), fM(), Kb();
  }
});
import * as y5S from "./react-runtime/react/esm-index-production.js";
var O3a,
  S5S = L({
    "ComboboxInputGroup.js"() {
      E(), L1(), Nm(), W8(), Cae(), M3a(), b5S(), lCn(), fM(), O3a = y5S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          {
            state: a
          } = Qj(),
          l = F_e(),
          c = l.useState("open"),
          u = l.useState("disabled"),
          d = l.useState("readOnly"),
          h = l.useState("hasSelectedValue"),
          p = l.useState("selectionMode"),
          f = L3a(l),
          g = u,
          _ = syi(),
          y = {
            ...a,
            open: c,
            disabled: g,
            readOnly: d,
            popupSide: f,
            listEmpty: _,
            placeholder: p === "none" ? !1 : !h
          },
          S = Uc(k => {
            l.set("inputGroupElement", k);
          });
        return Dm("div", e, {
          ref: [n, S],
          props: [{
            role: "group",
            onMouseDown(k) {
              _5S(k, l, g, w => lg(l.context.chipsContainerRef.current, w));
            }
          }, o],
          state: y,
          stateAttributesMapping: eGr
        });
      }), process.env.NODE_ENV !== "production" && (O3a.displayName = "ComboboxInputGroup");
    }
  });
import * as GIp from "./react-runtime/react/esm-index-production.js";
var sGr,
  qIp = L({
    "ComboboxTrigger.js"() {
      E(), L1(), fB(), H8(), Nm(), Cae(), M3a(), W8(), Bz(), zla(), WS(), Z6e(), Gla(), ZWr(), lCn(), Mla(), Kb(), XUt(), Lz(), Loe(), fM(), sGr = GIp.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            nativeButton: s = !0,
            disabled: o = !1,
            id: a,
            style: l,
            ...c
          } = e,
          {
            state: u,
            disabled: d,
            setTouched: h,
            setFocused: p,
            validationMode: f,
            validation: g
          } = Qj(),
          {
            labelId: _
          } = Fz(),
          b = F_e(),
          y = b.useState("selectionMode"),
          S = b.useState("disabled"),
          k = b.useState("readOnly"),
          w = b.useState("required"),
          T = b.useState("positionerElement"),
          I = b.useState("listElement"),
          A = b.useState("popupId"),
          P = b.useState("triggerProps"),
          M = b.useState("inputInsidePopup"),
          N = b.useState("id"),
          O = b.useState("labelId"),
          U = b.useState("open"),
          j = b.useState("selectedValue"),
          $ = b.useState("activeIndex"),
          H = b.useState("selectedIndex"),
          W = b.useState("hasSelectedValue"),
          z = zWr(),
          K = IIp(),
          G = $6(),
          Y = d || S || o,
          Q = syi(),
          X = L3a(b);
        Q6e({
          id: M ? a : void 0
        });
        const ee = M ? a ?? N : a,
          te = Wla(_, O);
        let ie;
        U && M ? ie = A ?? AIp(N) : U && (ie = I?.id);
        const re = GIp.useRef("");
        function se(me) {
          re.current = me.pointerType;
        }
        const {
            reference: oe
          } = Pla(z, {
            enabled: !U && !k && !S && y === "single",
            listRef: b.context.labelsRef,
            activeIndex: $,
            selectedIndex: H,
            onMatch(me) {
              const fe = b.context.valuesRef.current[me];
              fe !== void 0 && b.context.setSelectedValue(fe, fp(ZN));
            }
          }),
          {
            reference: le
          } = YUt(z, {
            enabled: !S,
            event: "mousedown"
          }),
          {
            buttonRef: ce,
            getButtonProps: ae
          } = Nz({
            native: s,
            disabled: Y
          }),
          de = {
            ...u,
            readOnly: k,
            open: U,
            disabled: Y,
            popupSide: X,
            listEmpty: Q,
            placeholder: y === "none" ? !1 : !W
          },
          ue = Uc(me => {
            b.set("triggerElement", me);
          });
        return Dm("button", e, {
          ref: [n, ce, ue],
          state: de,
          props: [P, le, oe, {
            id: ee,
            tabIndex: M ? 0 : -1,
            role: M ? "combobox" : void 0,
            "aria-expanded": U,
            "aria-haspopup": M ? "dialog" : "listbox",
            "aria-controls": ie,
            "aria-required": M && w || void 0,
            "aria-readonly": M && k || void 0,
            "aria-labelledby": te,
            onPointerDown: se,
            onPointerEnter: se,
            onFocus() {
              p(!0), !Y && G.start(0, b.context.forceMount);
            },
            onBlur(me) {
              if (!lg(T, me.relatedTarget) && (h(!0), p(!1), f === "onBlur")) {
                const fe = y === "none" ? K : j;
                g.commit(fe);
              }
            },
            onMouseDown(me) {
              if (Y || (M || z.set("domReferenceElement", me.currentTarget), b.context.forceMount(), re.current !== "touch" && (b.context.inputRef.current?.focus(), M || me.preventDefault()), U)) return;
              const fe = e0(me.currentTarget);
              function be(ge) {
                const _e = b.state.triggerElement;
                if (!_e) return;
                const Ee = U6(ge),
                  ye = b.state.positionerElement,
                  Te = b.state.listElement;
                lg(_e, Ee) || lg(ye, Ee) || lg(Te, Ee) || qla(ge, _e) || b.context.setOpen(!1, fp(nhi, ge));
              }
              M && fe.addEventListener("mouseup", be, {
                once: !0
              });
            },
            onKeyDown(me) {
              (me.key === "ArrowDown" || me.key === "ArrowUp") && (Uz(me), b.context.setOpen(!0, fp(v1n, me.nativeEvent)), b.context.inputRef.current?.focus());
            }
          }, g.getValidationProps(Y, c), ae],
          stateAttributesMapping: eGr
        });
      }), process.env.NODE_ENV !== "production" && (sGr.displayName = "ComboboxTrigger");
    }
  });
import * as F3a from "./react-runtime/react/esm-index-production.js";
import { jsx as k5S } from "./react-runtime/react/esm-jsx-runtime-production.js";
function w5S() {
  return F3a.useContext(oGr);
}
function C5S(t) {
  const {
      children: e,
      items: n
    } = t,
    i = F3a.useMemo(() => ({
      items: n
    }), [n]);
  return k5S(oGr.Provider, {
    value: i,
    children: e
  });
}
var oGr,
  zIp = L({
    "GroupCollectionContext.js"() {
      E(), oGr = F3a.createContext(null), process.env.NODE_ENV !== "production" && (oGr.displayName = "GroupCollectionContext");
    }
  });
import * as T5S from "./react-runtime/react/esm-index-production.js";
import { jsx as E5S } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uCn(t) {
  const {
      children: e
    } = t,
    {
      filteredItems: n
    } = aCn(),
    i = w5S(),
    r = i ? i.items : n;
  return E5S(T5S.Fragment, {
    children: r.map(e)
  });
}
var B3a = L({
  "ComboboxCollection.js"() {
    E(), Cae(), zIp();
  }
});
import * as VIp from "./react-runtime/react/esm-index-production.js";
import { jsx as KIp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var oyi,
  YIp = L({
    "ComboboxList.js"() {
      E(), L1(), Nm(), Cae(), nGr(), B3a(), M1n(), lCn(), Loe(), oyi = VIp.forwardRef(function (e, n) {
        var i;
        const {
            render: r,
            className: s,
            style: o,
            children: a,
            ...l
          } = e,
          c = F_e(),
          u = zWr(),
          d = !!N3a(!0),
          {
            filteredItems: h,
            hasItems: p
          } = aCn(),
          f = c.useState("selectionMode"),
          g = c.useState("grid"),
          _ = c.useState("readOnly"),
          b = c.useState("listProps"),
          y = c.useState("virtualized"),
          S = c.useState("forceMounted"),
          k = f === "multiple",
          w = h.length === 0,
          T = Uc(U => {
            c.set("positionerElement", U);
          }),
          I = Uc(U => {
            c.set("listElement", U);
          }),
          A = VIp.useMemo(() => typeof a == "function" ? i || (i = KIp(uCn, {
            children: a
          })) : a, [a]),
          P = {
            empty: w
          },
          M = u.useState("floatingId"),
          N = Dm("div", e, {
            state: P,
            ref: [n, I, d ? null : T],
            props: [b, {
              children: A,
              tabIndex: -1,
              id: M,
              role: g ? "grid" : "listbox",
              "aria-multiselectable": k ? "true" : void 0,
              "aria-readonly": !g && _ ? !0 : void 0,
              onKeyDown(U) {
                if (!(c.state.disabled || c.state.readOnly) && U.key === "Enter") {
                  const j = c.state.activeIndex;
                  if (j == null) return;
                  Uz(U), $Ip(c, j, U.nativeEvent);
                }
              },
              onKeyDownCapture() {
                c.context.keyboardActiveRef.current = !0;
              },
              onPointerMoveCapture() {
                c.context.keyboardActiveRef.current = !1;
              }
            }, l]
          });
        if (y) return N;
        const O = p && !S ? void 0 : c.context.labelsRef;
        return KIp(P1n, {
          elementsRef: c.context.listRef,
          labelsRef: O,
          children: N
        });
      }), process.env.NODE_ENV !== "production" && (oyi.displayName = "ComboboxList");
    }
  });
import * as XIp from "./react-runtime/react/esm-index-production.js";
function I5S(t) {
  const e = t.ownerDocument.createTreeWalker(t, NodeFilter.SHOW_TEXT);
  let n = null;
  for (; e.nextNode();) {
    const i = e.currentNode;
    i.nodeValue !== "" && (n = i);
  }
  return n;
}
function QIp() {
  const t = $6(),
    e = XIp.useRef(null);
  return XIp.useEffect(() => {
    if (BUt) return;
    const n = e.current;
    if (n == null) return;
    const i = I5S(n);
    if (i == null) return;
    const r = i.data,
      s = `${r}${ZIp}`;
    return i.nodeValue = s, t.start(JIp, () => {
      i.nodeValue === s && (i.nodeValue = r);
    }), () => {
      t.clear(), i.nodeValue === s && (i.nodeValue = r);
    };
  }, [e, t]), e;
}
var ZIp,
  JIp,
  exp = L({
    "useInitialLiveRegionTextMutation.js"() {
      E(), fB(), Iit(), ZIp = "\u2060", JIp = 200;
    }
  });
import * as x5S from "./react-runtime/react/esm-index-production.js";
var U3a,
  A5S = L({
    "ComboboxStatus.js"() {
      E(), Nm(), exp(), U3a = x5S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            ...a
          } = e,
          l = QIp();
        return Dm("div", e, {
          ref: [n, l],
          props: [{
            children: o,
            role: "status",
            "aria-live": "polite",
            "aria-atomic": !0
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (U3a.displayName = "ComboboxStatus");
    }
  });
import * as txp from "./react-runtime/react/esm-index-production.js";
function R5S() {
  const t = txp.useContext(aGr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Combobox.Portal> is missing." : N1(20));
  return t;
}
var aGr,
  nxp = L({
    "ComboboxPortalContext.js"() {
      E(), Mk(), aGr = txp.createContext(void 0), process.env.NODE_ENV !== "production" && (aGr.displayName = "ComboboxPortalContext");
    }
  });
import * as P5S from "./react-runtime/react/esm-index-production.js";
import { jsx as ixp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var lGr,
  rxp = L({
    "ComboboxPortal.js"() {
      E(), Cae(), nxp(), KUt(), lGr = P5S.forwardRef(function (e, n) {
        const {
            keepMounted: i = !1,
            ...r
          } = e,
          s = F_e(),
          o = s.useState("mounted"),
          a = s.useState("forceMounted");
        return o || i || a ? ixp(aGr.Provider, {
          value: i,
          children: ixp(VUt, {
            ref: n,
            ...r
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (lGr.displayName = "ComboboxPortal");
    }
  });
import * as M5S from "./react-runtime/react/esm-index-production.js";
var sxp,
  cGr,
  oxp = L({
    "ComboboxBackdrop.js"() {
      E(), Cae(), OW(), Noe(), Nm(), sxp = {
        ...jSt,
        ...mne
      }, cGr = M5S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = F_e(),
          l = a.useState("open"),
          c = a.useState("mounted"),
          u = a.useState("transitionStatus");
        return Dm("div", e, {
          state: {
            open: l,
            transitionStatus: u
          },
          ref: n,
          stateAttributesMapping: sxp,
          props: [{
            role: "presentation",
            hidden: !c,
            style: {
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, o]
        });
      }), process.env.NODE_ENV !== "production" && (cGr.displayName = "ComboboxBackdrop");
    }
  });
import * as D5S from "./react-runtime/react/esm-index-production.js";
import { jsxs as N5S, jsx as L5S } from "./react-runtime/react/esm-jsx-runtime-production.js";
var uGr,
  axp = L({
    "ComboboxPositioner.js"() {
      E(), Kv(), L1(), A1n(), Cae(), nGr(), lCn(), N1n(), nxp(), l_e(), jhi(), O1n(), bLr(), uGr = D5S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            anchor: s,
            positionMethod: o,
            side: a,
            align: l,
            sideOffset: c,
            alignOffset: u,
            collisionBoundary: d = "clipping-ancestors",
            collisionPadding: h,
            arrowPadding: p,
            sticky: f,
            disableAnchorTracking: g = !1,
            collisionAvoidance: _ = xNr,
            style: b,
            ...y
          } = e,
          S = F_e(),
          k = zWr(),
          w = R5S(),
          T = S.useState("modal"),
          I = S.useState("open"),
          A = S.useState("mounted"),
          P = S.useState("openMethod"),
          M = S.useState("positionerElement"),
          N = S.useState("triggerElement"),
          O = S.useState("inputElement"),
          U = S.useState("inputGroupElement"),
          j = S.useState("inputInsidePopup"),
          $ = S.useState("transitionStatus"),
          H = syi(),
          z = D1n({
            anchor: s ?? (j ? N : U ?? O),
            floatingRootContext: k,
            positionMethod: o,
            mounted: A,
            side: a,
            sideOffset: c,
            align: l,
            alignOffset: u,
            arrowPadding: p,
            collisionBoundary: d,
            collisionPadding: h,
            sticky: f,
            disableAnchorTracking: g,
            keepMounted: w,
            collisionAvoidance: _,
            lazyFlip: !0
          });
        _Lr(I && T, P === "touch", M, N);
        const K = {
          open: I,
          side: z.side,
          align: z.align,
          anchorHidden: z.anchorHidden,
          empty: H
        };
        Ru(() => {
          S.set("popupSide", z.side);
        }, [S, z.side]);
        const G = Uc(Q => {
            S.set("positionerElement", Q);
          }),
          Y = L1n(e, K, {
            styles: z.positionerStyles,
            transitionStatus: $,
            props: y,
            refs: [n, G],
            hidden: !A,
            inert: !I
          });
        return N5S(tGr.Provider, {
          value: z,
          children: [A && T && L5S(njt, {
            inert: x1n(!I),
            cutout: U ?? O ?? N
          }), Y]
        });
      }), process.env.NODE_ENV !== "production" && (uGr.displayName = "ComboboxPositioner");
    }
  });
import * as lxp from "./react-runtime/react/esm-index-production.js";
import { jsx as cxp, jsxs as O5S } from "./react-runtime/react/esm-jsx-runtime-production.js";
var uxp,
  ayi,
  j3a = L({
    "ComboboxPopup.js"() {
      E(), Kv(), Nm(), Cae(), OW(), nGr(), FZ(), Noe(), rjt(), jIp(), ZWr(), lCn(), fM(), lhi(), uxp = {
        ...jSt,
        ...mne
      }, ayi = lxp.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            initialFocus: o,
            finalFocus: a,
            ...l
          } = e,
          c = F_e(),
          u = N3a(),
          d = zWr(),
          h = c.useState("mounted"),
          p = c.useState("open"),
          f = c.useState("openMethod"),
          g = c.useState("popupProps"),
          _ = c.useState("transitionStatus"),
          b = c.useState("inputInsidePopup"),
          y = c.useState("inputElement"),
          S = c.useState("modal"),
          k = c.useState("id"),
          w = syi(),
          T = l.id ?? (b ? AIp(k) : void 0);
        Ru(() => (c.set("popupId", c.context.popupRef.current?.id || T), () => {
          c.set("popupId", void 0);
        }), [c, T]), OZ({
          open: p,
          ref: c.context.popupRef,
          onComplete() {
            p && c.context.onOpenChangeComplete(!0);
          }
        });
        const I = {
            open: p,
            side: u.side,
            align: u.align,
            anchorHidden: u.anchorHidden,
            transitionStatus: _,
            empty: w
          },
          A = Dm("div", e, {
            state: I,
            ref: [n, c.context.popupRef],
            props: [g, {
              id: T,
              role: b ? "dialog" : "presentation",
              onFocus(U) {
                const j = U6(U.nativeEvent);
                f !== "touch" && (lg(c.state.listElement, j) || j === U.currentTarget) && c.context.inputRef.current?.focus();
              }
            }, ijt(_), l],
            stateAttributesMapping: uxp
          }),
          M = o === void 0 ? b ? U => U === "touch" ? c.context.popupRef.current : y : !1 : o;
        let N;
        a != null ? N = a : N = b ? void 0 : !1;
        const O = !b || S;
        return cxp(ahi, {
          context: d,
          disabled: !h,
          modal: O,
          openInteractionType: f,
          initialFocus: M,
          returnFocus: N,
          getInsideElements: () => [c.context.startDismissRef.current, c.context.endDismissRef.current],
          children: O5S(lxp.Fragment, {
            children: [A, O && cxp(iGr, {
              ref: c.context.endDismissRef
            })]
          })
        });
      }), process.env.NODE_ENV !== "production" && (ayi.displayName = "ComboboxPopup");
    }
  });
import * as dxp from "./react-runtime/react/esm-index-production.js";
function F5S() {
  const t = dxp.useContext(dGr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxGroupContext is missing. ComboboxGroup parts must be placed within <Combobox.Group>." : N1(18));
  return t;
}
var dGr,
  hxp = L({
    "ComboboxGroupContext.js"() {
      E(), Mk(), dGr = dxp.createContext(void 0), process.env.NODE_ENV !== "production" && (dGr.displayName = "ComboboxGroupContext");
    }
  });
import * as $3a from "./react-runtime/react/esm-index-production.js";
import { jsx as pxp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var UWt,
  H3a = L({
    "ComboboxGroup.js"() {
      E(), Nm(), hxp(), zIp(), Cae(), UWt = $3a.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            items: o,
            ...a
          } = e,
          c = F_e().useState("grid"),
          [u, d] = $3a.useState(),
          h = $3a.useMemo(() => ({
            labelId: u,
            setLabelId: d,
            items: o
          }), [u, d, o]),
          p = Dm("div", e, {
            ref: n,
            props: [{
              role: c ? "rowgroup" : "group",
              "aria-labelledby": u
            }, a]
          }),
          f = pxp(dGr.Provider, {
            value: h,
            children: p
          });
        return o ? pxp(C5S, {
          items: o,
          children: f
        }) : f;
      }), process.env.NODE_ENV !== "production" && (UWt.displayName = "ComboboxGroup");
    }
  });
import * as B5S from "./react-runtime/react/esm-index-production.js";
var lyi,
  W3a = L({
    "ComboboxGroupLabel.js"() {
      E(), Kv(), b2(), hxp(), Nm(), lyi = B5S.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = e,
          {
            setLabelId: l
          } = F5S(),
          c = pR(o);
        return Ru(() => (l(c), () => {
          l(d => d === c ? void 0 : d);
        }), [c, l]), Dm("div", e, {
          ref: n,
          props: [{
            id: c,
            "aria-hidden": !0
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (lyi.displayName = "ComboboxGroupLabel");
    }
  });
import * as mxp from "./react-runtime/react/esm-index-production.js";
function fxp() {
  const t = mxp.useContext(hGr);
  if (!t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ComboboxItemContext is missing. ComboboxItem parts must be placed within <Combobox.Item>." : N1(19));
  return t;
}
var hGr,
  gxp = L({
    "ComboboxItemContext.js"() {
      E(), Mk(), hGr = mxp.createContext(void 0), process.env.NODE_ENV !== "production" && (hGr.displayName = "ComboboxItemContext");
    }
  });
import * as vxp from "./react-runtime/react/esm-index-production.js";
function U5S() {
  return vxp.useContext(G3a);
}
var G3a,
  j5S = L({
    "ComboboxRowContext.js"() {
      E(), G3a = vxp.createContext(!1), process.env.NODE_ENV !== "production" && (G3a.displayName = "ComboboxRowContext");
    }
  });
import * as cyi from "./react-runtime/react/esm-index-production.js";
import * as $5S from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as pGr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _xp(t) {
  const {
      componentProps: e,
      forwardedRef: n,
      virtualized: i,
      indexFromFilter: r
    } = t,
    {
      render: s,
      className: o,
      style: a,
      value: l = null,
      index: c,
      disabled: u = !1,
      nativeButton: d = !1,
      ...h
    } = e,
    p = cyi.useRef(null),
    f = dWe({
      guess: !0,
      index: c,
      textRef: p
    }),
    g = F_e(),
    _ = U5S(),
    b = X6S(),
    y = g.useState("selectionMode"),
    S = g.useState("disabled"),
    k = g.useState("readOnly"),
    w = g.useState("isItemEqualToValue"),
    T = S || u,
    I = y !== "none",
    A = c ?? r ?? f.index,
    P = A !== -1,
    M = g.useState("id"),
    N = g.useState("isActive", A),
    O = g.useState("isSelected", l),
    U = g.useState("itemProps"),
    j = cyi.useRef(null),
    $ = M != null && P ? `${M}-${A}` : void 0,
    H = O && I;
  Ru(() => {
    if (!(P && (i || c != null))) return;
    const te = g.context.listRef.current;
    return te[A] = j.current, () => {
      delete te[A];
    };
  }, [P, i, A, c, g]), Ru(() => {
    if (!P || b) return;
    const ee = g.context.valuesRef.current;
    return ee[A] = l, () => {
      delete ee[A];
    };
  }, [P, b, A, l, g]), Ru(() => {
    if (!P || b) return;
    const ee = g.state.selectedValue;
    let te = g.state.selectedIndex;
    g.state.selectionMode === "multiple" && Array.isArray(ee) ? te = WTh(A, l, g.context.valuesRef.current, ee, w, te) : XRe(l, ee, w) && (te = A), g.set("selectedIndex", te);
  }, [P, b, g, A, l, w]);
  const {
      getButtonProps: W,
      buttonRef: z
    } = Nz({
      disabled: T,
      focusableWhenDisabled: !0,
      native: d,
      composite: !0
    }),
    K = {
      disabled: T,
      selected: H,
      highlighted: N
    };
  function G(ee) {
    function te() {
      g.context.handleSelection(ee, l);
    }
    g.state.submitOnItemClick ? ($5S.flushSync(te), g.context.requestSubmit()) : te();
  }
  const Y = {
      id: $,
      role: _ ? "gridcell" : "option",
      "aria-selected": I ? H : void 0,
      tabIndex: void 0,
      onPointerDownCapture(ee) {
        ee.isPrimary && (g.context.pointerDownItemRef.current = ee.currentTarget), ee.preventDefault();
      },
      onMouseDown(ee) {
        ee.preventDefault();
      },
      onClick(ee) {
        T || k || G(ee.nativeEvent);
      },
      onMouseUp(ee) {
        const te = g.context.pointerDownItemRef.current === ee.currentTarget;
        g.context.pointerDownItemRef.current = null, !(T || k || ee.button !== 0 || te || !N) && G(ee.nativeEvent);
      }
    },
    Q = Dm("div", e, {
      ref: [z, n, f.ref, j],
      state: K,
      props: [U, Y, h, W]
    }),
    X = cyi.useMemo(() => ({
      selected: H,
      textRef: p
    }), [H, p]);
  return pGr(hGr.Provider, {
    value: X,
    children: Q
  });
}
function H5S(t) {
  const {
      componentProps: e,
      forwardedRef: n
    } = t,
    r = F_e().useState("isItemEqualToValue"),
    {
      flatFilteredValues: s
    } = aCn(),
    o = e.value ?? null,
    a = I1n(s, o, r);
  return pGr(_xp, {
    componentProps: e,
    forwardedRef: n,
    virtualized: !0,
    indexFromFilter: a
  });
}
var mGr,
  bxp = L({
    "ComboboxItem.js"() {
      E(), Kv(), Cae(), hWe(), Nm(), gxp(), j5S(), XSt(), Lz(), mGr = cyi.memo(cyi.forwardRef(function (e, n) {
        const r = F_e().useState("virtualized");
        return r && e.index == null ? pGr(H5S, {
          componentProps: e,
          forwardedRef: n
        }) : pGr(_xp, {
          componentProps: e,
          forwardedRef: n,
          virtualized: r,
          indexFromFilter: void 0
        });
      })), process.env.NODE_ENV !== "production" && (mGr.displayName = "ComboboxItem");
    }
  });
import * as fGr from "./react-runtime/react/esm-index-production.js";
import { jsx as W5S } from "./react-runtime/react/esm-jsx-runtime-production.js";