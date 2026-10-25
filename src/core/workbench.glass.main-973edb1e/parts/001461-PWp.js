function PWp(t, e, n) {
  const {
      render: i,
      className: r,
      disabled: s = !1,
      nativeButton: o = !0,
      style: a,
      ...l
    } = t,
    {
      allowInputSyncRef: c,
      formatOptionsRef: u,
      getStepAmount: d,
      id: h,
      incrementValue: p,
      inputRef: f,
      focusInput: g,
      maxWithDefault: _,
      minWithDefault: b,
      setValue: y,
      state: S,
      valueRef: k,
      locale: w,
      lastChangedValueRef: T,
      onValueCommitted: I
    } = A9a(),
    {
      disabled: A,
      readOnly: P,
      value: M,
      inputValue: N
    } = S,
    O = M != null && (n ? M >= _ : M <= b),
    U = s || A || O,
    j = n ? Qwh : Zwh;
  function $(Q) {
    const X = !c.current;
    if (c.current = !0, !X) {
      T.current = k.current;
      return;
    }
    const ee = OTn(N, w, u.current);
    if (ee !== null) {
      const te = fp(j, Q);
      y(ee, te), te.isCanceled || (k.current = ee);
    }
  }
  const {
      pointerHandlers: H,
      shouldSkipClick: W
    } = Pak({
      disabled: U || P,
      elementRef: f,
      tick(Q) {
        const X = d(Q);
        return p(X, {
          direction: n ? 1 : -1,
          event: Q,
          reason: j
        });
      },
      onStop(Q) {
        const X = T.current ?? k.current;
        I(X, Pit(j, Q));
      }
    }),
    z = {
      disabled: U,
      "aria-label": n ? "Increase" : "Decrease",
      "aria-controls": h,
      tabIndex: -1,
      style: MWp,
      ...H,
      onClick(Q) {
        const X = U || P;
        if (Q.defaultPrevented || X || W(Q)) return;
        $(Q.nativeEvent);
        const ee = d(Q),
          te = k.current;
        p(ee, {
          direction: n ? 1 : -1,
          event: Q.nativeEvent,
          reason: j
        });
        const ie = T.current ?? k.current;
        ie !== te && I(ie, Pit(j, Q.nativeEvent));
      },
      onPointerDown(Q) {
        Q.defaultPrevented || P || Q.button || U || ($(Q.nativeEvent), T.current = null, BTn(Q.pointerType) || g(), H.onPointerDown(Q));
      }
    },
    {
      getButtonProps: K,
      buttonRef: G
    } = Nz({
      disabled: U || P,
      native: o,
      focusableWhenDisabled: !0
    }),
    Y = {
      ...S,
      disabled: U
    };
  return Dm("button", t, {
    ref: [e, G],
    state: Y,
    props: [z, l, K],
    stateAttributesMapping: BSi
  });
}
var MWp,
  DWp = L({
    "useNumberFieldStepperButton.js"() {
      E(), Nm(), Mak(), xKr(), WS(), TKr(), EKr(), Kb(), Lz(), MWp = {
        WebkitUserSelect: "none",
        userSelect: "none"
      };
    }
  });
import * as Dak from "./react-runtime/react/esm-index-production.js";
var B9a,
  Nak = L({
    "NumberFieldIncrement.js"() {
      E(), DWp(), B9a = Dak.forwardRef(function (e, n) {
        return PWp(e, n, !0);
      }), process.env.NODE_ENV !== "production" && (B9a.displayName = "NumberFieldIncrement");
    }
  });
import * as Lak from "./react-runtime/react/esm-index-production.js";
var U9a,
  Oak = L({
    "NumberFieldDecrement.js"() {
      E(), DWp(), U9a = Lak.forwardRef(function (e, n) {
        return PWp(e, n, !1);
      }), process.env.NODE_ENV !== "production" && (U9a.displayName = "NumberFieldDecrement");
    }
  });
import * as j9a from "./react-runtime/react/esm-index-production.js";
var NWp,
  $9a,
  Fak = L({
    "NumberFieldInput.js"() {
      E(), fyn(), hyn(), Kv(), Gkn(), TKr(), W8(), Uit(), u_e(), Bz(), xKr(), EKr(), Nm(), WS(), lWe(), SWp(), Kb(), NWp = new Set(["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter", "Escape"]), $9a = j9a.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          {
            allowInputSyncRef: a,
            formatOptionsRef: l,
            getAllowedNonNumericKeys: c,
            getStepAmount: u,
            id: d,
            incrementValue: h,
            inputMode: p,
            max: f,
            min: g,
            name: _,
            nameProp: b,
            setValue: y,
            state: S,
            setInputValue: k,
            locale: w,
            inputRef: T,
            onValueCommitted: I,
            lastChangedValueRef: A,
            hasPendingCommitRef: P,
            valueRef: M
          } = A9a(),
          {
            disabled: N,
            readOnly: O,
            required: U,
            value: j,
            inputValue: $
          } = S,
          {
            clearErrors: H
          } = c_e(),
          {
            validationMode: W,
            setTouched: z,
            setFocused: K,
            invalid: G,
            shouldValidateOnChange: Y,
            validation: Q
          } = Qj(),
          {
            labelId: X
          } = Fz(),
          ee = j9a.useRef(!1),
          te = j9a.useRef(null);
        return Bit(T, d, j, void 0, !N, b), Ru(() => {
          if (te.current != null) {
            const se = te.current;
            te.current = null, T.current?.setSelectionRange(se, se);
          }
        }), The(j, () => {
          if (H(_), ee.current && !Y()) {
            ee.current = !1;
            return;
          }
          Q.change(j);
        }), Dm("input", e, {
          ref: [n, T],
          state: S,
          props: [{
            id: d,
            required: U,
            disabled: N,
            readOnly: O,
            inputMode: p,
            value: $,
            type: "text",
            autoComplete: "off",
            autoCorrect: "off",
            spellCheck: "false",
            "aria-roledescription": "Number field",
            "aria-invalid": !N && G ? !0 : void 0,
            "aria-labelledby": X,
            suppressHydrationWarning: !0,
            onFocus(se) {
              se.defaultPrevented || N || K(!0);
            },
            onBlur(se) {
              if (se.defaultPrevented || N || (z(!0), K(!1), O)) return;
              const oe = !a.current,
                le = P.current;
              if (a.current = !0, $.trim() === "") {
                const _e = fp(a_e, se.nativeEvent);
                if (y(null, _e), _e.isCanceled) return;
                W === "onBlur" && Q.commit(null), (oe || le || j !== null) && I(null, Pit(a_e, se.nativeEvent));
                return;
              }
              const ce = l.current,
                ae = OTn($, w, ce);
              if (ae === null) return;
              const de = N9a(ce);
              let ue;
              !oe && !de ? ue = j : de ? ue = _Wp(ae, ce) : ue = ae;
              const pe = Pit(Waa, se.nativeEvent),
                me = j !== ue,
                fe = oe || me || le;
              let be = ue;
              if (me) {
                const _e = fp(Waa, se.nativeEvent);
                if (ee.current = !0, y(ue, _e), _e.isCanceled) {
                  ee.current = !1;
                  return;
                }
                be = A.current, be === j && (ee.current = !1);
              }
              W === "onBlur" && Q.commit(be), fe && I(be, pe);
              const ge = Ort(be, w, ce);
              $ !== ge && k(ge);
            },
            onChange(se) {
              if (se.nativeEvent.defaultPrevented) return;
              a.current = !1;
              const oe = se.currentTarget.value;
              if (oe.trim() === "") {
                k(oe), y(null, fp(a_e, se.nativeEvent));
                return;
              }
              const le = c();
              if (!Array.from(oe).every(de => KHp(de) || IKr.test(de) || le.has(de) || pWp.test(de))) return;
              const ae = OTn(oe, w, l.current);
              k(oe), ae !== null && y(ae, fp(VSt, se.nativeEvent));
            },
            onKeyDown(se) {
              if (se.defaultPrevented || O || N) return;
              const oe = se.nativeEvent,
                le = !a.current,
                ce = c();
              let ae = ce.has(se.key);
              const {
                  decimal: de,
                  currency: ue,
                  percentSign: pe
                } = R9a(w, l.current),
                me = se.currentTarget.selectionStart,
                fe = se.currentTarget.selectionEnd,
                be = me === 0 && fe === $.length,
                ge = Fe => me != null && fe != null && Fe >= me && Fe < fe;
              [[IKr, P9a], [D9a, M9a]].forEach(([Fe, we]) => {
                if (Fe.test(se.key) && Array.from(ce).some($e => Fe.test($e))) {
                  const $e = $.search(we),
                    Le = $e !== -1 && ge($e);
                  ae = !(IKr.test($) || D9a.test($)) || be || Le;
                }
              }), [de, ue, pe].forEach(Fe => {
                if (se.key === Fe) {
                  const we = $.indexOf(Fe),
                    $e = ge(we);
                  ae = we === -1 || be || $e;
                }
              });
              const Ee = NWp.has(se.key),
                ye = se.key === "ArrowUp" || se.key === "ArrowDown";
              if (se.which === 229 || se.altKey && !ye || se.ctrlKey || se.metaKey || ae || KHp(se.key) || Ee) return;
              let Te = null;
              if (se.key === "Home" && g != null ? Te = g : se.key === "End" && f != null && (Te = f), se.key.length > 1 && !ye && Te === null) return;
              const Ce = le ? OTn($, w, l.current) : null,
                De = u(se);
              se.preventDefault(), se.stopPropagation();
              const Re = Pit(zUt, oe);
              let Me = !1;
              (ye || Te !== null) && (a.current = !0), ye ? (le || (A.current = M.current), Me = h(De, {
                direction: se.key === "ArrowUp" ? 1 : -1,
                currentValue: Ce,
                event: oe,
                reason: zUt
              })) : Te !== null && (Me = y(Te, fp(zUt, oe))), Me && I(A.current, Re);
            },
            onPaste(se) {
              if (se.defaultPrevented || O || N) return;
              let oe = "";
              try {
                oe = se.clipboardData?.getData("text/plain") ?? "";
              } catch {
                if (process.env.NODE_ENV !== "production") {
                  const pe = HHe.captureOwnerStack?.() || "";
                  Q8t("<NumberField.Input> could not read clipboard text during paste handling.", pe);
                }
                return;
              }
              se.preventDefault();
              const le = se.currentTarget,
                ce = le.selectionStart,
                ae = le.selectionEnd,
                de = $.slice(0, ce) + oe + $.slice(ae),
                ue = OTn(de, w, l.current);
              ue !== null && (a.current = !1, te.current = ce + oe.length, y(ue, fp(Jwh, se.nativeEvent)), k(de));
            }
          }, o, se => Q.getValidationProps(N, se)],
          stateAttributesMapping: BSi
        });
      }), process.env.NODE_ENV !== "production" && ($9a.displayName = "NumberFieldInput");
    }
  });
import { jsx as Vwt, jsxs as LWp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Bak } from "./react-runtime/react/esm-compiler-runtime-production.js";
function AKr(t) {
  const e = Bak(33);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    onResetValue: s,
    disabled: r,
    readOnly: o,
    "aria-label": n,
    "aria-labelledby": i,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const c = Bep()?.disabled === !0 ? !0 : r;
  let u;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-1m75nr5 ui-14wmo93"
  }, e[7] = u) : u = e[7];
  const d = u;
  let h;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui-2b8uid ui-ss6m8b"
  }, e[8] = h) : h = e[8];
  const p = h;
  let f;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-11twubx ui--default-marker"
  }, e[9] = f) : f = e[9];
  let g;
  e[10] !== c || e[11] !== s || e[12] !== o ? (g = s ? Vwt(co, {
    size: "sm",
    "aria-label": "Reset to default",
    tone: "tertiary",
    disabled: c || o,
    icon: "arrow-ccw",
    onClick: s,
    variant: "ghost"
  }) : null, e[10] = c, e[11] = s, e[12] = o, e[13] = g) : g = e[13];
  let _;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (_ = Vwt(U9a, {
    render: Vwt(co, {
      "aria-label": "Decrease",
      icon: "minus",
      size: "md",
      iconSize: "base",
      variant: "text"
    })
  }), e[14] = _) : _ = e[14];
  let b;
  e[15] !== n ? (b = n == null ? {} : {
    "aria-label": n
  }, e[15] = n, e[16] = b) : b = e[16];
  let y;
  e[17] !== i ? (y = i == null ? {} : {
    "aria-labelledby": i
  }, e[17] = i, e[18] = y) : y = e[18];
  let S;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (S = Vwt(Uep, {}), e[19] = S) : S = e[19];
  let k;
  e[20] !== b || e[21] !== y ? (k = Vwt($9a, {
    ...b,
    ...y,
    className: p.className,
    render: S,
    style: p.style
  }), e[20] = b, e[21] = y, e[22] = k) : k = e[22];
  let w;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (w = Vwt(B9a, {
    render: Vwt(co, {
      "aria-label": "Increase",
      icon: "plus",
      size: "md",
      iconSize: "base",
      variant: "text"
    })
  }), e[23] = w) : w = e[23];
  let T;
  e[24] !== c || e[25] !== k ? (T = Vwt(O9a, {
    children: LWp(Fu.Root, {
      className: d.className,
      disabled: c,
      size: "md",
      children: [_, k, w]
    })
  }), e[24] = c, e[25] = k, e[26] = T) : T = e[26];
  let I;
  return e[27] !== c || e[28] !== o || e[29] !== a || e[30] !== T || e[31] !== g ? (I = LWp(L9a, {
    ...a,
    disabled: c,
    readOnly: o,
    "data-component": "number-field",
    ...f,
    children: [g, T]
  }), e[27] = c, e[28] = o, e[29] = a, e[30] = T, e[31] = g, e[32] = I) : I = e[32], I;
}
var Uak = L({
  "NumberField.js"() {
    "use strict";

    E(), tvi(), nL(), jep(), Uhe(), Oak(), Fak(), Nak(), xak(), Eak();
  }
});
import { jsx as Kwt, jsxs as RKr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as OWp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function jak() {
  return yFe.root;
}
function $ak() {
  return yFe.titleRow;
}
function Hak() {
  return yFe.titleGroup;
}
function Wak() {
  return [yFe.title, PMr.root];
}
function Gak() {
  return yFe.helpLink;
}
function qak() {
  return yFe.helpIcon;
}
function zak() {
  return yFe.trailing;
}
function Vak() {
  return yFe.contentRow;
}
function Kak() {
  return [yFe.description, LW.root];
}
function Yak() {
  return yFe.descriptionTrailing;
}
function Xak(t) {
  const e = OWp(10),
    {
      href: n,
      tooltipLabel: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(Gak()), e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = yn(qak()), e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== i ? (l = Kwt($t, {
    "aria-label": i,
    className: a.className,
    name: "question",
    size: "base",
    style: a.style
  }), e[2] = i, e[3] = l) : l = e[3];
  let c;
  e[4] !== n || e[5] !== l ? (c = Kwt("a", {
    className: s.className,
    href: n,
    rel: "noopener noreferrer",
    style: s.style,
    target: "_blank",
    children: l
  }), e[4] = n, e[5] = l, e[6] = c) : c = e[6];
  let u;
  return e[7] !== c || e[8] !== i ? (u = Kwt(Cs, {
    content: i,
    placement: "top",
    children: c
  }), e[7] = c, e[8] = i, e[9] = u) : u = e[9], u;
}
function UTn(t) {
  const e = OWp(24),
    {
      title: n,
      description: i,
      trailing: r,
      descriptionTrailing: s,
      helpLink: o,
      helpTooltipLabel: a,
      className: l
    } = t,
    c = a === void 0 ? "Learn more" : a,
    u = n != null || o != null || r != null,
    d = i != null || s != null;
  let h;
  e[0] !== l ? (h = yr({
    rootClass: "ui-page-header",
    stylexStyles: jak(),
    className: l
  }), e[0] = l, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (f = yn($ak()), e[2] = f) : f = e[2];
  const g = f;
  let _;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = yn(Hak()), e[3] = _) : _ = e[3];
  const b = _;
  let y;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (y = yn(Wak()), e[4] = y) : y = e[4];
  const S = y;
  let k;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (k = yn(zak()), e[5] = k) : k = e[5];
  const w = k;
  let T;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (T = yn(Vak()), e[6] = T) : T = e[6];
  const I = T;
  let A;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (A = yn(Kak()), e[7] = A) : A = e[7];
  const P = A;
  let M;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (M = yn(Yak()), e[8] = M) : M = e[8];
  const N = M;
  if (!u && !d) return null;
  let O;
  e[9] !== u || e[10] !== o || e[11] !== c || e[12] !== n || e[13] !== r ? (O = u && RKr("div", {
    className: g.className,
    style: g.style,
    children: [RKr("div", {
      className: b.className,
      style: b.style,
      children: [n != null && Kwt("h1", {
        className: S.className,
        style: S.style,
        children: n
      }), o != null && Kwt(Xak, {
        href: o,
        tooltipLabel: c
      })]
    }), r != null && Kwt("div", {
      className: w.className,
      style: w.style,
      children: r
    })]
  }), e[9] = u, e[10] = o, e[11] = c, e[12] = n, e[13] = r, e[14] = O) : O = e[14];
  let U;
  e[15] !== i || e[16] !== s || e[17] !== d ? (U = d && RKr("div", {
    className: I.className,
    style: I.style,
    children: [i != null && Kwt("p", {
      className: P.className,
      style: P.style,
      children: i
    }), s != null && Kwt("div", {
      className: N.className,
      style: N.style,
      children: s
    })]
  }), e[15] = i, e[16] = s, e[17] = d, e[18] = U) : U = e[18];
  let j;
  return e[19] !== p.className || e[20] !== p.style || e[21] !== O || e[22] !== U ? (j = RKr("header", {
    className: p.className,
    style: p.style,
    children: [O, U]
  }), e[19] = p.className, e[20] = p.style, e[21] = O, e[22] = U, e[23] = j) : j = e[23], j;
}
var yFe,
  Qak = L({
    "page-header.js"() {
      "use strict";

      E(), Za(), $8(), xd(), tL(), Zu(), yFe = {
        root: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-11twubx",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-yab65l",
          $$css: !0
        },
        titleRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1oot3zn",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        titleGroup: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        title: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMwMTN: "ui-1wd3ewq",
          k63SB2: "ui-20ajya",
          kTgw9: "ui-13faqbe",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        },
        helpLink: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-4b2ntj ui-xs50az",
          kMnn75: "ui-krqix3",
          $$css: !0
        },
        helpIcon: {
          k1xSpc: "ui-1lliihq",
          $$css: !0
        },
        trailing: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kmuXW: "ui-2lah0s",
          koQZXg: "ui-8x9d4c",
          $$css: !0
        },
        contentRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-1oot3zn",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        description: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMwMTN: "ui-19aaqeu",
          kTgw9: "ui-13faqbe",
          kHjlTd: "ui-1mzt3pk",
          $$css: !0
        },
        descriptionTrailing: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kmuXW: "ui-2lah0s",
          koQZXg: "ui-8x9d4c",
          $$css: !0
        }
      };
    }
  });
import { jsxs as USi, jsx as FWp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Zak } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Jak() {
  return PKr.root;
}
function elk() {
  return PKr.controls;
}
function tlk() {
  return PKr.status;
}
function nlk(t) {
  const e = Zak(53),
    {
      currentPage: n,
      totalPages: i,
      totalItems: r,
      pageSize: s,
      onPageChange: o,
      isLoading: a,
      leading: l,
      rootStyle: c,
      className: u
    } = t,
    d = a === void 0 ? !1 : a,
    h = Math.min(Math.max(1, n), i),
    p = r === 0 ? 0 : Math.min(r, (h - 1) * s + 1),
    f = Math.min(r, h * s);
  let g;
  e[0] !== d || e[1] !== o || e[2] !== h || e[3] !== i ? (g = ce => {
    ce < 1 || ce > i || ce === h || d || o(ce);
  }, e[0] = d, e[1] = o, e[2] = h, e[3] = i, e[4] = g) : g = e[4];
  const _ = g;
  let b;
  if (e[5] !== u || e[6] !== c) {
    let ce;
    e[8] !== u ? (ce = ["pagination-footer", u].filter(Boolean), e[8] = u, e[9] = ce) : ce = e[9], b = yr({
      rootClass: "ui-pagination-footer",
      stylexStyles: [Jak(), c],
      className: ce.join(" ")
    }), e[5] = u, e[6] = c, e[7] = b;
  } else b = e[7];
  const y = b;
  let S;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (S = yr({
    rootClass: "ui-pagination-footer__controls",
    stylexStyles: elk(),
    className: "pagination-footer__controls"
  }), e[10] = S) : S = e[10];
  const k = S;
  let w;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (w = yr({
    rootClass: "ui-pagination-footer__status",
    stylexStyles: tlk(),
    className: "pagination-footer__status"
  }), e[11] = w) : w = e[11];
  const T = w,
    I = y.className,
    A = y.style,
    P = T.className,
    M = T.style;
  let N;
  e[12] !== p ? (N = p.toLocaleString(), e[12] = p, e[13] = N) : N = e[13];
  let O;
  e[14] !== f ? (O = f.toLocaleString(), e[14] = f, e[15] = O) : O = e[15];
  let U;
  e[16] !== r ? (U = r.toLocaleString(), e[16] = r, e[17] = U) : U = e[17];
  let j;
  e[18] !== N || e[19] !== O || e[20] !== U ? (j = USi("span", {
    className: P,
    style: M,
    children: [N, "\u2013", O, " of ", U]
  }), e[18] = N, e[19] = O, e[20] = U, e[21] = j) : j = e[21];
  let $;
  e[22] !== l || e[23] !== j ? ($ = USi("div", {
    className: "pagination-footer__summary",
    children: [l, j]
  }), e[22] = l, e[23] = j, e[24] = $) : $ = e[24];
  const H = k.className,
    W = k.style,
    z = h <= 1 || d;
  let K;
  e[25] !== _ || e[26] !== h ? (K = () => _(h - 1), e[25] = _, e[26] = h, e[27] = K) : K = e[27];
  let G;
  e[28] !== z || e[29] !== K ? (G = FWp(co, {
    "aria-label": "Previous page",
    disabled: z,
    icon: "chevron-left",
    onClick: K,
    size: "sm",
    variant: "ghost"
  }), e[28] = z, e[29] = K, e[30] = G) : G = e[30];
  const Y = T.className,
    Q = T.style;
  let X;
  e[31] !== h ? (X = h.toLocaleString(), e[31] = h, e[32] = X) : X = e[32];
  let ee;
  e[33] !== i ? (ee = i.toLocaleString(), e[33] = i, e[34] = ee) : ee = e[34];
  let te;
  e[35] !== X || e[36] !== ee ? (te = USi("span", {
    className: Y,
    style: Q,
    children: [X, " / ", ee]
  }), e[35] = X, e[36] = ee, e[37] = te) : te = e[37];
  const ie = h >= i || d;
  let re;
  e[38] !== _ || e[39] !== h ? (re = () => _(h + 1), e[38] = _, e[39] = h, e[40] = re) : re = e[40];
  let se;
  e[41] !== ie || e[42] !== re ? (se = FWp(co, {
    "aria-label": "Next page",
    disabled: ie,
    icon: "chevron-right",
    onClick: re,
    size: "sm",
    variant: "ghost"
  }), e[41] = ie, e[42] = re, e[43] = se) : se = e[43];
  let oe;
  e[44] !== G || e[45] !== te || e[46] !== se ? (oe = USi("div", {
    className: H,
    style: W,
    children: [G, te, se]
  }), e[44] = G, e[45] = te, e[46] = se, e[47] = oe) : oe = e[47];
  let le;
  return e[48] !== y.className || e[49] !== y.style || e[50] !== $ || e[51] !== oe ? (le = USi("div", {
    className: I,
    style: A,
    children: [$, oe]
  }), e[48] = y.className, e[49] = y.style, e[50] = $, e[51] = oe, e[52] = le) : le = e[52], le;
}
var PKr,
  ilk = L({
    "PaginationFooter.js"() {
      "use strict";

      E(), Zu(), nL(), PKr = {
        root: {
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-h8yej3",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-ehausa",
          kMwMTN: "ui-4b2ntj",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        },
        controls: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        status: {
          kMwMTN: "ui-4b2ntj",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        }
      };
    }
  });
import { c as BWp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as H9a, useContext as UWp, useSyncExternalStore as rlk, useId as jWp, useRef as Y2e, useLayoutEffect as slk, useMemo as olk } from "./react-runtime/react/esm-index-production.js";
function OGt(t) {
  const e = UWp(W9a);
  if (!e) throw new Error(`${t} must be used within Palette`);
  return e;
}
function alk() {
  return OGt("usePalette");
}
function Zst(t, e) {
  const n = BWp(3),
    {
      store: i
    } = OGt(e);
  let r;
  n[0] !== t || n[1] !== i ? (r = () => t(i.snapshot()), n[0] = t, n[1] = i, n[2] = r) : r = n[2];
  const s = r;
  return rlk(i.subscribe, s, s);
}
function llk(t) {
  return Zst(t, "usePaletteState");
}
function clk() {
  return UWp(G9a);
}
function $Wp() {
  const t = BWp(6),
    {
      store: e
    } = alk(),
    n = llk(ulk);
  let i;
  t[0] !== e ? (i = s => e.setState("isKeyboardNav", s), t[0] = e, t[1] = i) : i = t[1];
  let r;
  return t[2] !== n || t[3] !== e.navigateByDelta || t[4] !== i ? (r = {
    isKeyboardNav: n,
    setIsKeyboardNav: i,
    navigateByDelta: e.navigateByDelta
  }, t[2] = n, t[3] = e.navigateByDelta, t[4] = i, t[5] = r) : r = t[5], r;
}
function ulk(t) {
  return t.isKeyboardNav;
}
function dlk({
  itemIds: t,
  itemRefs: e
}) {
  const n = new Map();
  let i = null;
  for (const r of t) {
    const s = e.current.get(r);
    s && (n.set(s, r), i ?? (i = s.closest('[data-component="palette-list-content"]')));
  }
  if (i && n.size === t.length) {
    const r = [],
      s = i.querySelectorAll('[data-component="palette-item"]');
    for (let o = 0; o < s.length; o++) {
      const a = s.item(o),
        l = n.get(a);
      l !== void 0 && r.push(l);
    }
    if (r.length === t.length) return r;
  }
  return [...t].sort((r, s) => {
    const o = e.current.get(r),
      a = e.current.get(s);
    if (!o || !a) return 0;
    const l = o.compareDocumentPosition(a);
    return l & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : l & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
  });
}
function HWp(t) {
  const {
      allItems: e,
      disabledItems: n,
      scores: i,
      forceMountedItems: r,
      search: s,
      shouldFilterEnabled: o,
      itemRefs: a
    } = t,
    l = [];
  for (const c of e) {
    if (n.has(c)) continue;
    const u = r?.has(c);
    s && o && !u && (i.get(c) ?? 0) <= 0 || l.push(c);
  }
  return a?.current && a.current.size > 0 ? dlk({
    itemIds: l,
    itemRefs: a
  }) : l;
}
function WWp(t) {
  const {
    disabledItems: e,
    scores: n,
    forceMountedItems: i,
    search: r,
    shouldFilterEnabled: s
  } = t;
  if (e.size === 0) return !1;
  if (!r || !s) return !0;
  for (const o of e) if (i?.has(o) || (n.get(o) ?? 0) > 0) return !0;
  return !1;
}
function GWp({
  rawOrdered: t,
  loadingGroupIds: e,
  groupOrder: n
}) {
  if (e.size === 0 || t.length > 0) return !1;
  for (let i = 0; i < n.length; i++) if (e.has(n[i])) return !0;
  return !1;
}
function hlk(t, e) {
  if (t.length !== e.length) return !0;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !0;
  return !1;
}
function plk({
  search: t,
  loadingGroupCount: e,
  firstValue: n,
  previousSelectedValue: i,
  userHighlightChangedSinceSearch: r,
  orderedItemsChanged: s,
  selectedValueStillVisible: o,
  isControlled: a,
  orderedItemCount: l
}) {
  const c = !r && t.length > 0 && e > 0 && !!n && i !== n,
    u = !r && s && !!n && i !== n;
  return !a && l > 0 && (!i || s && !o || u || c);
}
function mlk(t) {
  const {
    selectedValue: e,
    orderedItemIds: n,
    ids: i
  } = t;
  if (!e) return !1;
  for (const r of n) if (i.current.get(r)?.value === e) return !0;
  return !1;
}
function flk(t, e) {
  if (t.length === 0 || e.length === 0) return !1;
  const n = new Set(e);
  for (const i of t) if (n.has(i)) return !0;
  return !1;
}
function glk(t) {
  if (!(t.isControlled || !t.userMovedOrActed) && !(!t.orderedItemsChanged || t.selectedValueStillVisible) && !(!t.previousSelectedValue || t.previousSelectedIndex < 0 || t.nextOrderedItemIds.length <= 0) && flk(t.previousOrderedItemIds, t.nextOrderedItemIds)) return Math.min(t.previousSelectedIndex, t.nextOrderedItemIds.length - 1);
}
function vlk(t) {
  const e = {
      current: {
        search: t.controlledSearch ?? "",
        value: t.initialValue ?? "",
        isKeyboardNav: !1,
        orderedItemIds: [],
        hasVisibleOption: !1,
        isSectionLoading: !1,
        deferAutoFocus: !1,
        filtered: {
          count: 0,
          items: new Map(),
          groups: new Set()
        }
      }
    },
    n = {
      current: new Set()
    },
    i = {
      current: new Set()
    },
    r = {
      current: new Map()
    },
    s = {
      current: new Set()
    },
    o = {
      current: new Set()
    },
    a = {
      current: new Map()
    },
    l = {
      current: t
    },
    c = {
      current: new Map()
    },
    u = {
      current: !1
    };
  function d(T, I) {
    const A = e.current.orderedItemIds,
      P = t.listViewportRef.current;
    if (!P || P.clientHeight <= 0) return Math.min(A.length - 1, Math.max(0, T + I * zWp));
    let M = T,
      N = 0;
    for (; N < P.clientHeight;) {
      const O = M + I;
      if (O < 0 || O >= A.length) break;
      const j = A[I === 1 ? M : O],
        H = t.itemRefs.current.get(j)?.getBoundingClientRect().height ?? 0;
      N += H > 0 ? H : VWp, M = O;
    }
    return M;
  }
  function h(T, I) {
    e.current = {
      ...e.current,
      value: T
    }, I || w(), p.emit();
  }
  const p = {
    subscribe: T => (n.current.add(T), () => n.current.delete(T)),
    snapshot: () => e.current,
    setState: (T, I, A) => {
      if (!Object.is(e.current[T], I)) {
        if (T === "value" && l.current.controlledValue !== void 0) {
          l.current.onValueChange?.(I), h(I, A);
          return;
        }
        e.current = {
          ...e.current,
          [T]: I
        }, T === "search" ? (u.current = !1, _(), y(), e.current.deferAutoFocus ? e.current.value = "" : k()) : T === "value" && (A || w()), p.emit();
      }
    },
    emit: () => {
      for (const T of n.current) T();
    },
    navigateByDelta: T => {
      const I = e.current.orderedItemIds;
      if (I.length === 0) return;
      let P = p.getSelectedIndex() + T;
      P < 0 ? P = I.length - 1 : P >= I.length && (P = 0), p.navigateToIndex(P);
    },
    navigateByPage: T => {
      if (e.current.orderedItemIds.length === 0) return !1;
      const A = Math.max(0, p.getSelectedIndex()),
        P = d(A, T);
      return p.navigateToIndex(P), !0;
    },
    navigateToIndex: T => {
      const I = e.current.orderedItemIds;
      if (T < 0 || T >= I.length) return;
      const A = I[T],
        P = a.current.get(A);
      P && e.current.value !== P.value && (u.current = !0, p.setState("value", P.value));
    },
    markUserHighlightChange: () => {
      u.current = !0;
    },
    selectCurrent: () => {
      const T = p.getSelectedIndex(),
        I = e.current.orderedItemIds;
      if (T >= 0 && T < I.length) {
        const A = I[T],
          P = t.itemRefs.current.get(A);
        P && (u.current = !0, P.click());
      }
    },
    getSelectedIndex: () => {
      const T = e.current.value;
      return c.current.get(T) ?? -1;
    }
  };
  function f() {
    return l.current.filter ?? rC.scoreSingle;
  }
  function g(T, I) {
    return T ? f()(T, e.current.search, I) : 0;
  }
  function _() {
    const T = l.current.shouldFilter !== !1;
    if (!e.current.search || !T) {
      e.current.filtered.count = i.current.size;
      return;
    }
    let I = 0;
    for (const A of i.current) {
      const P = a.current.get(A),
        M = P?.value ?? "",
        N = P?.keywords,
        O = g(M, N);
      e.current.filtered.items.set(A, O), O > 0 && I++;
    }
    b(), e.current.filtered.count = I;
  }
  function b() {
    e.current.filtered.groups = new Set();
    for (const [T, I] of r.current) for (const A of I) if ((e.current.filtered.items.get(A) ?? 0) > 0) {
      e.current.filtered.groups.add(T);
      break;
    }
  }
  function y() {
    const T = l.current.shouldFilter !== !1,
      I = HWp({
        allItems: i.current,
        disabledItems: o.current,
        scores: e.current.filtered.items,
        forceMountedItems: s.current,
        search: e.current.search,
        shouldFilterEnabled: T,
        itemRefs: t.itemRefs
      });
    e.current.orderedItemIds = I, e.current.hasVisibleOption = I.length > 0 || WWp({
      disabledItems: o.current,
      scores: e.current.filtered.items,
      forceMountedItems: s.current,
      search: e.current.search,
      shouldFilterEnabled: T
    }), e.current.isSectionLoading = t.loadingGroupIds.current.size > 0, e.current.deferAutoFocus = GWp({
      rawOrdered: I,
      loadingGroupIds: t.loadingGroupIds.current,
      groupOrder: t.groupOrder.current,
      itemToGroupId: t.itemToGroupId.current,
      forceMountGroupIds: t.forceMountGroupIds.current
    }), S();
  }
  function S() {
    c.current.clear();
    const T = e.current.orderedItemIds;
    for (let I = 0; I < T.length; I++) {
      const A = T[I],
        P = a.current.get(A);
      P && c.current.set(P.value, I);
    }
  }
  function k() {
    const T = e.current.orderedItemIds;
    let I = "";
    if (T.length > 0) {
      const A = T[0],
        P = a.current.get(A);
      P && (I = P.value);
    }
    e.current.value !== I && (e.current = {
      ...e.current,
      value: I
    });
  }
  function w() {
    const T = e.current.value,
      A = e.current.orderedItemIds.find(M => a.current.get(M)?.value === T);
    if (!A) return;
    const P = t.itemRefs.current.get(A);
    P && (P.parentElement?.firstChild === P && P.closest('[data-component="palette-section"]')?.querySelector('[data-component="palette-section-heading"]')?.scrollIntoView({
      block: "nearest"
    }), P.scrollIntoView({
      block: "nearest"
    }));
  }
  return {
    store: p,
    state: e,
    allItems: i,
    allGroups: r,
    forceMountedItems: s,
    disabledItems: o,
    ids: a,
    propsRef: l,
    valueToIndex: c,
    userHighlightChangedSinceSearch: u,
    setValueInternal: h
  };
}
function qWp(t) {
  let e = !1;
  return {
    schedule: () => {
      e || (e = !0, queueMicrotask(() => {
        e = !1, t();
      }));
    }
  };
}