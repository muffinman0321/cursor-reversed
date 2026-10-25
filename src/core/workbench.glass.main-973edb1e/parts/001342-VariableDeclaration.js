var Zep,
  y0a,
  Jep,
  etp,
  ttp,
  ntp,
  itp = L({
    "menu-input-header.js"() {
      "use strict";

      E(), W6(), Za(), h_e(), Uhe(), VBr(), Zgi(), Zep = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, y0a = {
        inputGroup: {
          kOIVth: "ui-xhr3t",
          $$css: !0
        },
        inputRow: {
          kkrTdU: "ui-1ed109x",
          $$css: !0
        }
      }, Jep = new Set(["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown", "Tab", "Escape"]), etp = new Set(["ArrowLeft", "ArrowRight", "Home", "End"]), ttp = ['[role="menuitem"]:not([data-disabled])', '[role="menuitemcheckbox"]:not([data-disabled])', '[role="menuitemradio"]:not([data-disabled])'].join(","), ntp = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';
    }
  });
import * as rtp from "./react-runtime/react/esm-index-production.js";
function XtS() {
  const t = rtp.useContext(KBr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SwitchRootContext is missing. Switch parts must be placed within <Switch.Root>." : N1(63));
  return t;
}
var KBr,
  stp = L({
    "SwitchRootContext.js"() {
      E(), Mk(), KBr = rtp.createContext(void 0), process.env.NODE_ENV !== "production" && (KBr.displayName = "SwitchRootContext");
    }
  }),
  otp,
  atp,
  QtS = L({
    "SwitchRootDataAttributes.js"() {
      E(), otp = "data-checked", atp = "data-unchecked";
    }
  }),
  S0a,
  ltp = L({
    "stateAttributesMapping.js"() {
      E(), BZ(), QtS(), S0a = {
        ...Uoe,
        checked(t) {
          return t ? {
            [otp]: ""
          } : {
            [atp]: ""
          };
        }
      };
    }
  });
import * as YBr from "./react-runtime/react/esm-index-production.js";
import { jsxs as ZtS, jsx as ctp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var k0a,
  JtS = L({
    "SwitchRoot.js"() {
      E(), r_e(), e_e(), Kv(), QHe(), kE(), Nm(), b2(), stp(), ltp(), jui(), W8(), Uit(), u_e(), Bz(), haa(), Z6e(), WS(), lWe(), Lz(), Kb(), k0a = YBr.forwardRef(function (e, n) {
        const {
            checked: i,
            className: r,
            defaultChecked: s,
            "aria-labelledby": o,
            form: a,
            id: l,
            inputRef: c,
            name: u,
            nativeButton: d = !1,
            onCheckedChange: h,
            readOnly: p = !1,
            required: f = !1,
            disabled: g = !1,
            render: _,
            uncheckedValue: b,
            value: y,
            style: S,
            ...k
          } = e,
          {
            clearErrors: w
          } = c_e(),
          {
            state: T,
            setTouched: I,
            setDirty: A,
            validityData: P,
            setFilled: M,
            setFocused: N,
            validationMode: O,
            disabled: U,
            name: j,
            validation: $
          } = Qj(),
          {
            labelId: H
          } = Fz(),
          W = U || g,
          z = j ?? u,
          K = YBr.useRef(null),
          G = Ioe(K, c, $.inputRef),
          Y = YBr.useRef(null),
          Q = pR(),
          X = Q6e({
            id: l
          }),
          ee = d ? void 0 : X,
          [te, ie] = fne({
            controlled: i,
            default: !!s,
            name: "Switch",
            state: "checked"
          });
        Bit(Y, Q, te, void 0, !W, u), Ru(() => {
          M(te);
        }, [te, M]), The(te, () => {
          w(z), A(te !== P.initialValue), $.change(te);
        });
        const {
            getButtonProps: re,
            buttonRef: se
          } = Nz({
            disabled: W,
            native: d
          }),
          oe = daa(o, H, K, !d, ee),
          le = {
            id: d ? X : Q,
            role: "switch",
            "aria-checked": te,
            "aria-readonly": p || void 0,
            "aria-required": f || void 0,
            "aria-labelledby": oe,
            onFocus() {
              W || N(!0);
            },
            onBlur() {
              const ue = K.current;
              !ue || W || (I(!0), N(!1), O === "onBlur" && $.commit(ue.checked));
            },
            onClick(ue) {
              if (p || W) return;
              ue.preventDefault();
              const pe = K.current;
              pe && tUt(pe, ue);
            }
          },
          ce = {
            ...$.getValidationProps(W),
            checked: te,
            disabled: W,
            form: a,
            id: ee,
            name: z,
            required: f,
            style: z ? zSt : J6e,
            tabIndex: -1,
            type: "checkbox",
            "aria-hidden": !0,
            ref: G,
            onChange(ue) {
              if (ue.nativeEvent.defaultPrevented) return;
              if (p) {
                ue.preventDefault();
                return;
              }
              const pe = ue.currentTarget.checked,
                me = fp(ZN, ue.nativeEvent);
              h?.(pe, me), !me.isCanceled && ie(pe);
            },
            onClick(ue) {
              ue.stopPropagation();
            },
            onFocus() {
              Y.current?.focus();
            },
            ...(y !== void 0 ? {
              value: y
            } : SA)
          },
          ae = YBr.useMemo(() => ({
            ...T,
            checked: te,
            disabled: W,
            readOnly: p,
            required: f
          }), [T, te, W, p, f]),
          de = Dm("span", e, {
            state: ae,
            ref: [n, Y, se],
            props: [le, k, re, ue => $.getValidationProps(W, ue)],
            stateAttributesMapping: S0a
          });
        return ZtS(KBr.Provider, {
          value: ae,
          children: [de, !te && z && b !== void 0 && ctp("input", {
            type: "hidden",
            form: a,
            name: z,
            value: b,
            disabled: W
          }), ctp("input", {
            ...ce,
            suppressHydrationWarning: !0
          })]
        });
      }), process.env.NODE_ENV !== "production" && (k0a.displayName = "SwitchRoot");
    }
  });
import * as enS from "./react-runtime/react/esm-index-production.js";
var w0a,
  tnS = L({
    "SwitchThumb.js"() {
      E(), stp(), Nm(), ltp(), w0a = enS.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          a = XtS();
        return Dm("span", e, {
          state: a,
          ref: n,
          stateAttributesMapping: S0a,
          props: o
        });
      }), process.env.NODE_ENV !== "production" && (w0a.displayName = "SwitchThumb");
    }
  }),
  C0a,
  nnS = L({
    "Switch.types.js"() {
      "use strict";

      E(), C0a = "md";
    }
  });
import { jsx as s0t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as T0a } from "./react-runtime/react/esm-compiler-runtime-production.js";
function utp(t) {
  const e = T0a(9),
    {
      interactive: n,
      size: i,
      variant: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = s0t("span", {
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d ui-1i4c3av ui-hwtojv ui-10mbuw1 ui-10z6xd1 ui-19ule2h ui-1g0ag68 ui-3oybdh ui-27jcm2 ui-11xpdln ui-622pbu ui-99dd5c ui-sagj69 ui-6tor67"
  }), e[0] = s) : s = e[0];
  const o = s;
  let a;
  e[1] !== n ? (a = n ? s0t(w0a, {
    className: "ui-10l6tqk ui-np7j22 ui-it89om ui-121ilyj ui-1plog1 ui-bryuvx ui-kkvxwt ui-11xpdln ui-1bqoo3p ui-sagj69 ui-1tkypeg",
    children: o
  }) : s0t("span", {
    className: "ui-10l6tqk ui-np7j22 ui-it89om ui-121ilyj ui-1plog1 ui-bryuvx ui-kkvxwt ui-11xpdln ui-1bqoo3p ui-sagj69 ui-1tkypeg",
    children: o
  }), e[1] = n, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== i || e[4] !== r ? (c = yn(E0a.root, E0a[i], dtp[r]), e[3] = i, e[4] = r, e[5] = c) : c = e[5];
  let u;
  return e[6] !== c || e[7] !== l ? (u = s0t("span", {
    "aria-hidden": "true",
    ...c,
    children: l
  }), e[6] = c, e[7] = l, e[8] = u) : u = e[8], u;
}
function Tv(t) {
  const e = T0a(18);
  let n, i, r, s, o;
  e[0] !== t ? ({
    size: s,
    variant: o,
    disabled: n,
    readOnly: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = s === void 0 ? C0a : s,
    l = o === void 0 ? "green" : o;
  let c;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-1ypdohk ui--default-marker"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-t0e3qv ui--default-marker"
    }
  }, e[6] = c) : c = e[6];
  const u = c[!!(n || i) << 0];
  let d;
  e[7] !== a || e[8] !== l ? (d = s0t(utp, {
    interactive: !0,
    size: a,
    variant: l
  }), e[7] = a, e[8] = l, e[9] = d) : d = e[9];
  let h;
  return e[10] !== n || e[11] !== i || e[12] !== r || e[13] !== a || e[14] !== u || e[15] !== d || e[16] !== l ? (h = s0t(k0a, {
    ...r,
    disabled: n,
    readOnly: i,
    "data-component": "switch",
    "data-size": a,
    "data-variant": l,
    ...u,
    children: d
  }), e[10] = n, e[11] = i, e[12] = r, e[13] = a, e[14] = u, e[15] = d, e[16] = l, e[17] = h) : h = e[17], h;
}
function rvi(t) {
  const e = T0a(10),
    {
      checked: n,
      disabled: i,
      size: r,
      variant: s
    } = t,
    o = r === void 0 ? C0a : r,
    a = s === void 0 ? "green" : s,
    l = n || void 0,
    c = i || void 0;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-47corl ui--default-marker"
  }, e[0] = u) : u = e[0];
  let d;
  e[1] !== o || e[2] !== a ? (d = s0t(utp, {
    interactive: !1,
    size: o,
    variant: a
  }), e[1] = o, e[2] = a, e[3] = d) : d = e[3];
  let h;
  return e[4] !== o || e[5] !== l || e[6] !== c || e[7] !== d || e[8] !== a ? (h = s0t("span", {
    "aria-hidden": "true",
    "data-component": "switch",
    "data-size": o,
    "data-variant": a,
    "data-checked": l,
    "data-disabled": c,
    ...u,
    children: d
  }), e[4] = o, e[5] = l, e[6] = c, e[7] = d, e[8] = a, e[9] = h) : h = e[9], h;
}
var E0a,
  dtp,
  $kn = L({
    "Switch.js"() {
      "use strict";

      E(), Za(), nnS(), tnS(), JtS(), E0a = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kB7OPa: "ui-9f619",
          kmuXW: "ui-2lah0s",
          kaIpWk: "ui-1i4c3av",
          kMeerF: "ui-1k57tk5 ui-x510wv",
          k3XXqK: "ui-1t137rt ui-15veape",
          kjBf7l: "ui-1uczgqu ui-1whe2fk",
          kInvED: "ui-1wfwxd8 ui-1edn9mt",
          kWkggS: "ui-59yu97 ui-fewc5l ui-dc3jbj",
          k1ekBW: "ui-15406qy",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        sm: {
          kzqmXN: "ui-23j0i4",
          kZKoxP: "ui-1vatr1o",
          "--ui-switch-thumb-travel": "ui-sc32xf",
          $$css: !0
        },
        regular: {
          kzqmXN: "ui-1849jeq",
          kZKoxP: "ui-mix8c7",
          "--ui-switch-thumb-travel": "ui-9pb0k7",
          kWkggS: "ui-3dhcaw ui-fewc5l ui-dc3jbj",
          kGVxlE: "ui-1gnnqk1 ui-10yfhlr",
          $$css: !0
        },
        md: {
          kzqmXN: "ui-1td3qas",
          kZKoxP: "ui-1a6rlst",
          "--ui-switch-thumb-travel": "ui-9pb0k7",
          $$css: !0
        },
        lg: {
          kzqmXN: "ui-1guw455",
          kZKoxP: "ui-1e94bgo",
          "--ui-switch-thumb-travel": "ui-1c3f5sz",
          $$css: !0
        }
      }, dtp = {
        primary: {
          "--ui-switch-active-bg": "ui-i0s8m6",
          $$css: !0
        },
        green: {
          "--ui-switch-active-bg": "ui-1g3p0vo",
          $$css: !0
        },
        neutral: {
          "--ui-switch-active-bg": "ui-742exl",
          $$css: !0
        },
        monochrome: {
          "--ui-switch-active-bg": "ui-1iuey4n",
          "--ui-switch-thumb-bg": "ui-1bbrhsv",
          $$css: !0
        }
      };
    }
  });
function inS(t) {
  if (!t) return null;
  for (const e of t.elements) {
    const n = e.tagName;
    if (n === "BUTTON" || n === "INPUT") {
      const i = e;
      if (i.type === "submit") return i;
    }
  }
  return null;
}
var rnS = L({
    "getDefaultFormSubmitter.js"() {
      E();
    }
  }),
  htp,
  ptp,
  snS = L({
    "CheckboxRootDataAttributes.js"() {
      E(), htp = "data-checked", ptp = "data-unchecked";
    }
  });
function mtp(t) {
  return {
    checked(e) {
      return t.indeterminate ? {} : e ? {
        [htp]: ""
      } : {
        [ptp]: ""
      };
    },
    ...Uoe
  };
}
var ftp = L({
  "getCheckboxStateAttributesMapping.js"() {
    E(), BZ(), snS();
  }
});
import * as gtp from "./react-runtime/react/esm-index-production.js";
function onS() {
  return gtp.useContext(XBr);
}
var XBr,
  vtp = L({
    "CheckboxGroupContext.js"() {
      E(), XBr = gtp.createContext(void 0), process.env.NODE_ENV !== "production" && (XBr.displayName = "CheckboxGroupContext");
    }
  });
import * as _tp from "./react-runtime/react/esm-index-production.js";
function anS() {
  const t = _tp.useContext(QBr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: CheckboxRootContext is missing. Checkbox parts must be placed within <Checkbox.Root>." : N1(14));
  return t;
}
var QBr,
  btp = L({
    "CheckboxRootContext.js"() {
      E(), Mk(), QBr = _tp.createContext(void 0), process.env.NODE_ENV !== "production" && (QBr.displayName = "CheckboxRootContext");
    }
  });
import * as Hkn from "./react-runtime/react/esm-index-production.js";
import { jsxs as lnS, jsx as ytp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Stp,
  I0a,
  cnS = L({
    "CheckboxRoot.js"() {
      E(), kE(), r_e(), Kv(), e_e(), QHe(), rnS(), ftp(), jui(), Nm(), b2(), Lz(), W8(), Uit(), evi(), u_e(), Bz(), haa(), Z6e(), vtp(), btp(), WS(), lWe(), xoe(), Kb(), tC(), Stp = "data-parent", I0a = Hkn.forwardRef(function (e, n) {
        const {
            checked: i,
            className: r,
            defaultChecked: s = !1,
            "aria-labelledby": o,
            disabled: a = !1,
            form: l,
            id: c,
            indeterminate: u = !1,
            inputRef: d,
            name: h,
            onCheckedChange: p,
            parent: f = !1,
            readOnly: g = !1,
            render: _,
            required: b = !1,
            uncheckedValue: y,
            value: S,
            nativeButton: k = !1,
            style: w,
            ...T
          } = e,
          {
            clearErrors: I
          } = c_e(),
          {
            disabled: A,
            name: P,
            setDirty: M,
            setFilled: N,
            setFocused: O,
            setTouched: U,
            state: j,
            validationMode: $,
            validityData: H,
            validation: W
          } = Qj(),
          z = HBr(),
          {
            labelId: K,
            registerControlId: G,
            getDescriptionProps: Y
          } = Fz(),
          Q = onS(),
          X = Q?.allValues === void 0 ? void 0 : Q.parent,
          ee = X !== void 0,
          te = A || z.disabled || Q?.disabled || a,
          ie = P ?? h,
          re = S ?? ie,
          se = pR(),
          oe = Q?.registerControlId !== G,
          le = Q6e({
            id: c || void 0,
            enabled: oe
          }),
          ce = k ? le : se;
        let ae = {};
        ee && (f ? ae = X.getParentProps() : re !== void 0 && (ae = X.getChildProps(re)));
        const {
            checked: de = i,
            indeterminate: ue = u,
            onCheckedChange: pe,
            ...me
          } = ae,
          fe = Q?.value,
          be = Hkn.useRef(null),
          {
            getButtonProps: ge,
            buttonRef: _e
          } = Nz({
            disabled: te,
            native: k
          }),
          Ee = Q?.validation ?? W,
          [ye, Te] = fne({
            controlled: re !== void 0 && fe !== void 0 && !f ? fe.includes(re) : de,
            default: s,
            name: "Checkbox",
            state: "checked"
          }),
          Ce = ee ? !!de : ye,
          De = ee && ue || u;
        Bit(be, se, ye, void 0, !Q && !te, h);
        const Re = X?.registerChildId,
          Me = Hkn.useRef(null),
          Fe = Ee.registerInput,
          we = Q ? re : void 0,
          $e = Hkn.useCallback(rt => Fe(rt, {
            controlRef: be,
            value: we
          }), [Fe, we]),
          Le = Ioe(d, Me, f ? void 0 : $e),
          qe = daa(o, K, Me, !k, le);
        Ru(() => {
          Me.current && (Me.current.indeterminate = De), Q || N(ye);
        }, [ye, De, Q, N]), The(ye, () => {
          Q || (I(ie), M(ye !== H.initialValue), Ee.change(ye));
        });
        const Ue = zj({
          checked: ye,
          disabled: te,
          form: l,
          name: f ? void 0 : ie,
          id: k ? void 0 : le,
          required: b,
          ref: Le,
          style: ie ? zSt : J6e,
          tabIndex: -1,
          type: "checkbox",
          "aria-hidden": !0,
          onChange(rt) {
            if (rt.nativeEvent.defaultPrevented) return;
            if (g) {
              rt.preventDefault();
              return;
            }
            const Ke = rt.currentTarget.checked,
              nt = fp(ZN, rt.nativeEvent);
            if (p?.(Ke, nt), !nt.isCanceled && (pe?.(Ke, nt), !nt.isCanceled && (Te(Ke), re !== void 0 && Q !== void 0 && !f && !ee))) {
              const ze = Ke ? [...Q.value, re] : Q.value.filter(ct => ct !== re);
              Q.setValue(ze, nt);
            }
          },
          onClick(rt) {
            rt.stopPropagation();
          },
          onFocus() {
            be.current?.focus();
          }
        }, S !== void 0 ? {
          value: (Q ? ye && S : S) || ""
        } : SA, Y, rt => Ee.getValidationProps(te, rt));
        Hkn.useEffect(() => {
          if (!X || re === void 0) return;
          const rt = X.disabledStatesRef.current;
          return rt.set(re, te), () => {
            rt.delete(re);
          };
        }, [X, te, re]);
        const Pe = Hkn.useMemo(() => ({
            ...j,
            checked: Ce,
            disabled: te,
            readOnly: g,
            required: b,
            indeterminate: De
          }), [j, Ce, te, g, b, De]),
          Oe = mtp(Pe),
          Je = Dm("span", e, {
            state: Pe,
            ref: [_e, be, n],
            props: [{
              id: ce,
              role: "checkbox",
              "aria-checked": De ? "mixed" : Ce,
              "aria-readonly": g || void 0,
              "aria-required": b || void 0,
              "aria-labelledby": qe,
              [Stp]: f ? "" : void 0,
              onFocus() {
                te || O(!0);
              },
              onBlur() {
                const rt = Me.current;
                rt && (U(!0), O(!1), $ === "onBlur" && Ee.commit(Q ? fe : rt.checked));
              },
              onKeyDown(rt) {
                if (rt.key !== "Enter" || (rt.preventBaseUIHandler(), rt.defaultPrevented)) return;
                const Ke = Me.current?.form ?? null,
                  nt = rt.currentTarget,
                  ze = rt.nativeEvent,
                  ct = rt.preventDefault,
                  ht = ze.preventDefault;
                let xe = !1;
                rt.preventDefault = () => {
                  xe = !0, ct.call(rt);
                }, ze.preventDefault = () => {
                  xe = !0, ht.call(ze);
                }, ht.call(ze), _P(nt).queueMicrotask(() => {
                  rt.preventDefault = ct, ze.preventDefault = ht, xe || inS(Ke)?.click();
                });
              },
              onClick(rt) {
                if (g || te) return;
                rt.preventDefault();
                const Ke = Me.current;
                Ke && tUt(Ke, rt);
              }
            }, T, me, ge, Y, rt => Ee.getValidationProps(te, rt)],
            stateAttributesMapping: Oe
          }),
          it = Je.props.id;
        return Ru(() => {
          if (!(!Re || f || re === void 0 || it === void 0)) return Re(re, it);
        }, [Re, f, re, it]), lnS(QBr.Provider, {
          value: Pe,
          children: [Je, !ye && !Q && ie && !f && y !== void 0 && ytp("input", {
            type: "hidden",
            form: l,
            name: ie,
            value: y,
            disabled: te
          }), ytp("input", {
            ...Ue,
            suppressHydrationWarning: !0
          })]
        });
      }), process.env.NODE_ENV !== "production" && (I0a.displayName = "CheckboxRoot");
    }
  });
import * as ktp from "./react-runtime/react/esm-index-production.js";
var x0a,
  unS = L({
    "CheckboxIndicator.js"() {
      E(), btp(), Nm(), ftp(), FZ(), KRe(), Noe(), x0a = ktp.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            keepMounted: o = !1,
            ...a
          } = e,
          l = anS(),
          c = l.checked || l.indeterminate,
          {
            mounted: u,
            transitionStatus: d,
            setMounted: h
          } = VRe(c),
          p = ktp.useRef(null),
          f = {
            ...l,
            transitionStatus: d
          };
        OZ({
          batch: !0,
          enabled: !c,
          open: c,
          ref: p,
          onComplete() {
            c || h(!1);
          }
        });
        const _ = {
            ...mtp(l),
            ...mne
          },
          b = o || u,
          y = Dm("span", e, {
            ref: [n, p],
            state: f,
            stateAttributesMapping: _,
            props: a
          });
        return b ? y : null;
      }), process.env.NODE_ENV !== "production" && (x0a.displayName = "CheckboxIndicator");
    }
  }),
  A0a,
  dnS = L({
    "Checkbox.types.js"() {
      "use strict";

      E(), A0a = "md";
    }
  });
import { jsx as ZWe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as R0a } from "./react-runtime/react/esm-compiler-runtime-production.js";
function wtp(t) {
  const e = R0a(5),
    {
      indeterminate: n,
      interactive: i,
      size: r,
      variant: s
    } = t;
  let o;
  if (e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s) {
    const a = yn(P0a.root, P0a[r], Ctp[s]),
      l = {
        className: "ui-10l6tqk ui-10a8y8t ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1g0ag68 ui-n9if97 ui-7pq1vu ui-sagj69 ui-6ekqhr ui-g01cxk ui-hhdk15 ui-nyzrob ui-h98lc ui-1nrvvgt ui-cntms"
      },
      c = Ttp[r];
    o = ZWe("span", {
      "aria-hidden": "true",
      className: pi("ui-checkbox__box", a.className),
      style: a.style,
      children: i ? ZWe(x0a, {
        className: pi("ui-checkbox__icon", l.className),
        keepMounted: !0,
        render: (u, d) => ZWe("span", {
          ...u,
          children: ZWe($t, {
            capTrim: !0,
            name: d.indeterminate ? "minus" : "check",
            size: c,
            style: M0a
          })
        }),
        style: l.style
      }) : ZWe("span", {
        className: pi("ui-checkbox__icon", l.className),
        style: l.style,
        children: ZWe($t, {
          capTrim: !0,
          name: n ? "minus" : "check",
          size: c,
          style: M0a
        })
      })
    }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o;
  } else o = e[4];
  return o;
}
function X3(t) {
  const e = R0a(39);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    size: s,
    variant: o,
    indeterminate: a,
    disabled: n,
    readOnly: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = s === void 0 ? A0a : s,
    c = o === void 0 ? "primary" : o,
    u = a === void 0 ? !1 : a;
  let d, h, p, f, g, _, b, y, S, k;
  e[7] !== n || e[8] !== u || e[9] !== i || e[10] !== r || e[11] !== l || e[12] !== c ? (h = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-1ypdohk ui--default-marker"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-t0e3qv ui--default-marker"
    }
  }[!!(n || i) << 0], d = I0a, g = r, _ = u, b = n, y = i, S = "checkbox", k = l, p = c, f = pi("ui-checkbox", h.className), e[7] = n, e[8] = u, e[9] = i, e[10] = r, e[11] = l, e[12] = c, e[13] = d, e[14] = h, e[15] = p, e[16] = f, e[17] = g, e[18] = _, e[19] = b, e[20] = y, e[21] = S, e[22] = k) : (d = e[13], h = e[14], p = e[15], f = e[16], g = e[17], _ = e[18], b = e[19], y = e[20], S = e[21], k = e[22]);
  let w;
  e[23] !== u || e[24] !== l || e[25] !== c ? (w = ZWe(wtp, {
    indeterminate: u,
    interactive: !0,
    size: l,
    variant: c
  }), e[23] = u, e[24] = l, e[25] = c, e[26] = w) : w = e[26];
  let T;
  return e[27] !== d || e[28] !== h.style || e[29] !== p || e[30] !== f || e[31] !== w || e[32] !== g || e[33] !== _ || e[34] !== b || e[35] !== y || e[36] !== S || e[37] !== k ? (T = ZWe(d, {
    ...g,
    indeterminate: _,
    disabled: b,
    readOnly: y,
    "data-component": S,
    "data-size": k,
    "data-variant": p,
    className: f,
    style: h.style,
    children: w
  }), e[27] = d, e[28] = h.style, e[29] = p, e[30] = f, e[31] = w, e[32] = g, e[33] = _, e[34] = b, e[35] = y, e[36] = S, e[37] = k, e[38] = T) : T = e[38], T;
}
function w_e(t) {
  const e = R0a(14),
    {
      checked: n,
      disabled: i,
      indeterminate: r,
      size: s,
      variant: o
    } = t,
    a = r === void 0 ? !1 : r,
    l = s === void 0 ? A0a : s,
    c = o === void 0 ? "primary" : o;
  let u, d, h;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-47corl ui--default-marker"
  }, d = "true", h = pi("ui-checkbox", u.className), e[0] = u, e[1] = d, e[2] = h) : (u = e[0], d = e[1], h = e[2]);
  const p = n || void 0,
    f = i || void 0,
    g = a || void 0;
  let _;
  e[3] !== a || e[4] !== l || e[5] !== c ? (_ = ZWe(wtp, {
    indeterminate: a,
    interactive: !1,
    size: l,
    variant: c
  }), e[3] = a, e[4] = l, e[5] = c, e[6] = _) : _ = e[6];
  let b;
  return e[7] !== l || e[8] !== p || e[9] !== f || e[10] !== g || e[11] !== _ || e[12] !== c ? (b = ZWe("span", {
    "aria-hidden": d,
    className: h,
    style: u.style,
    "data-component": "checkbox",
    "data-size": l,
    "data-variant": c,
    "data-checked": p,
    "data-disabled": f,
    "data-indeterminate": g,
    children: _
  }), e[7] = l, e[8] = p, e[9] = f, e[10] = g, e[11] = _, e[12] = c, e[13] = b) : b = e[13], b;
}
var P0a,
  Ctp,
  Ttp,
  M0a,
  C_e = L({
    "Checkbox.js"() {
      "use strict";

      E(), Za(), rv(), dnS(), unS(), xd(), cnS(), P0a = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kMeerF: "ui-1k57tk5 ui-1gv1zob",
          k3XXqK: "ui-1t137rt ui-1rsevuf",
          kjBf7l: "ui-1uczgqu ui-14qs42y",
          kInvED: "ui-1wfwxd8 ui-1i57s2w",
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-1y0btm7",
          kaIpWk: "ui-1e1y6u3",
          kMwMTN: "ui-1lriclw ui-m9a9xk",
          kWkggS: "ui-i07v4r ui-1yow1yk ui-ff598k",
          kVAM5u: "ui-1tjqsyf ui-1b3ufqo ui-1ch3k2o",
          k3aq6I: "ui-3oybdh ui-78fr0e",
          k3nNDw: "ui-1g0ag68",
          k1ekBW: "ui-1lxufdw",
          kIyJzY: "ui-2krxs4 ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        sm: {
          kzqmXN: "ui-2s4hoy",
          kZKoxP: "ui-px1j5t",
          $$css: !0
        },
        md: {
          kzqmXN: "ui-ek66a6",
          kZKoxP: "ui-1q5geii",
          $$css: !0
        },
        lg: {
          kzqmXN: "ui-1xx3ewh",
          kZKoxP: "ui-14dyci",
          $$css: !0
        }
      }, Ctp = {
        primary: {
          "--ui-checkbox-bg": "ui-x0sf4j",
          "--ui-checkbox-border": "ui-14p436a",
          "--ui-checkbox-glyph": "ui-1d5945d",
          $$css: !0
        },
        green: {
          "--ui-checkbox-bg": "ui-1g72fie",
          "--ui-checkbox-border": "ui-165ap9x",
          "--ui-checkbox-glyph": "ui-1d5945d",
          $$css: !0
        },
        neutral: {
          "--ui-checkbox-bg": "ui-1rpsy8r",
          "--ui-checkbox-border": "ui-mtpsoh",
          "--ui-checkbox-glyph": "ui-qnctk6",
          $$css: !0
        }
      }, Ttp = {
        sm: 9,
        md: 10,
        lg: 11
      }, M0a = {
        "--icon-weight": "700"
      };
    }
  }),
  Etp,
  Itp,
  hnS = L({
    "RadioRootDataAttributes.js"() {
      E(), Etp = "data-checked", Itp = "data-unchecked";
    }
  }),
  ZBr,
  xtp = L({
    "stateAttributesMapping.js"() {
      E(), Noe(), BZ(), hnS(), ZBr = {
        checked(t) {
          return t ? {
            [Etp]: ""
          } : {
            [Itp]: ""
          };
        },
        ...mne,
        ...Uoe
      };
    }
  }),
  svi,
  D0a = L({
    "constants.js"() {
      E(), svi = "data-composite-item-active";
    }
  });
import * as Atp from "./react-runtime/react/esm-index-production.js";
function pnS() {
  return Atp.useContext(JBr);
}
var JBr,
  Rtp = L({
    "RadioGroupContext.js"() {
      E(), JBr = Atp.createContext(void 0), process.env.NODE_ENV !== "production" && (JBr.displayName = "RadioGroupContext");
    }
  });
import * as Ptp from "./react-runtime/react/esm-index-production.js";
function mnS() {
  const t = Ptp.useContext(e7r);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>." : N1(52));
  return t;
}
var e7r,
  Mtp = L({
    "RadioRootContext.js"() {
      E(), Mk(), e7r = Ptp.createContext(void 0), process.env.NODE_ENV !== "production" && (e7r.displayName = "RadioRootContext");
    }
  });
import * as ovi from "./react-runtime/react/esm-index-production.js";
import { jsxs as fnS, jsx as Dtp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var N0a,
  gnS = L({
    "RadioRoot.js"() {
      E(), e_e(), Kv(), QHe(), kE(), WS(), xtp(), jui(), b2(), Nm(), D0a(), Tga(), W8(), evi(), Bz(), haa(), Z6e(), Rtp(), qTh(), Mtp(), Lz(), Kb(), N0a = ovi.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            disabled: s = !1,
            readOnly: o = !1,
            required: a = !1,
            "aria-labelledby": l,
            value: c,
            inputRef: u,
            nativeButton: d = !1,
            id: h,
            style: p,
            ...f
          } = e,
          g = pnS(),
          {
            disabled: _,
            readOnly: b,
            required: y,
            form: S,
            checkedValue: k,
            touched: w = !1,
            validation: T,
            name: I,
            setCheckedValue: A = eC,
            setTouched: P = eC,
            registerInputRef: M = eC
          } = g ?? {},
          {
            setTouched: N,
            setFilled: O,
            state: U,
            disabled: j
          } = Qj(),
          $ = HBr(),
          {
            labelId: H,
            getDescriptionProps: W
          } = Fz(),
          z = j || $.disabled || _ || s,
          K = b || o,
          G = y || a,
          Y = S,
          Q = g ? k === c : c === "",
          X = ovi.useRef(null),
          ee = ovi.useRef(null),
          te = T?.registerInput,
          ie = ovi.useCallback(ye => te?.(ye, {
            controlRef: X,
            value: void 0
          }), [te]),
          re = Ioe(u, ee, M, ie);
        Ru(() => {
          ee.current?.checked && O(!0);
        }, [O]), Ru(() => {
          if (ee.current) {
            if (z && Q) {
              M(null);
              return;
            }
            M(ee.current);
          }
        }, [Q, z, M]);
        const se = pR(),
          oe = Q6e({
            id: h
          }),
          le = d ? void 0 : oe,
          ce = daa(l, H, ee, !d, le),
          ae = {
            role: "radio",
            "aria-checked": Q,
            "aria-labelledby": ce,
            [svi]: Q ? "" : void 0,
            id: d ? oe : se,
            onKeyDown(ye) {
              ye.key === "Enter" && ye.preventDefault();
            },
            onClick(ye) {
              if (ye.defaultPrevented || z || K) return;
              ye.preventDefault();
              const Te = ee.current;
              Te && tUt(Te, ye);
            },
            onFocus(ye) {
              ye.defaultPrevented || z || K || !w || (ee.current?.click(), P(!1));
            }
          },
          {
            getButtonProps: de,
            buttonRef: ue
          } = Nz({
            disabled: z,
            native: d,
            composite: !1
          }),
          pe = {
            type: "radio",
            ref: re,
            form: Y,
            id: le,
            name: I,
            tabIndex: -1,
            style: I ? zSt : J6e,
            "aria-hidden": !0,
            ...(c !== void 0 ? {
              value: dLr(c)
            } : SA),
            disabled: z,
            checked: Q,
            required: G,
            readOnly: K,
            onChange(ye) {
              if (ye.nativeEvent.defaultPrevented || z || K || c === void 0) return;
              const Te = fp(ZN, ye.nativeEvent);
              A(c, Te), !Te.isCanceled && N(!0);
            },
            onClick(ye) {
              ye.stopPropagation();
            },
            onFocus() {
              X.current?.focus();
            }
          },
          me = ovi.useMemo(() => ({
            ...U,
            required: G,
            disabled: z,
            readOnly: K,
            checked: Q
          }), [U, z, K, Q, G]),
          fe = me,
          be = g !== void 0,
          ge = [n, X, ue],
          _e = [ae, f, de, W, T ? ye => T.getValidationProps(z, ye) : SA],
          Ee = Dm("span", e, {
            enabled: !be,
            state: me,
            ref: ge,
            props: _e,
            stateAttributesMapping: ZBr
          });
        return fnS(e7r.Provider, {
          value: fe,
          children: [be ? Dtp(Cga, {
            tag: "span",
            render: i,
            className: r,
            style: p,
            state: me,
            refs: ge,
            props: _e,
            stateAttributesMapping: ZBr
          }) : Ee, Dtp("input", {
            ...pe,
            suppressHydrationWarning: !0
          })]
        });
      }), process.env.NODE_ENV !== "production" && (N0a.displayName = "RadioRoot");
    }
  });
import * as Ntp from "./react-runtime/react/esm-index-production.js";
var L0a,
  vnS = L({
    "RadioIndicator.js"() {
      E(), Nm(), Mtp(), xtp(), FZ(), KRe(), L0a = Ntp.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            keepMounted: o = !1,
            ...a
          } = e,
          l = mnS(),
          c = l.checked,
          {
            mounted: u,
            transitionStatus: d,
            setMounted: h
          } = VRe(c),
          p = {
            ...l,
            transitionStatus: d
          },
          f = Ntp.useRef(null),
          g = o || u,
          _ = Dm("span", e, {
            ref: [n, f],
            state: p,
            props: a,
            stateAttributesMapping: ZBr
          });
        return OZ({
          batch: !0,
          enabled: !c,
          open: c,
          ref: f,
          onComplete() {
            c || h(!1);
          }
        }), g ? _ : null;
      }), process.env.NODE_ENV !== "production" && (L0a.displayName = "RadioIndicator");
    }
  });
import * as avi from "./react-runtime/react/esm-index-production.js";