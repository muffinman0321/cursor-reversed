var kXl,
  pLs,
  wXl,
  CXl,
  TXl,
  EXl,
  IXl = W({
    "menu-input-header.js"() {
      "use strict";

      I(), G5(), Ac(), ide(), Sde(), QOi(), oxn(), kXl = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, pLs = {
        inputGroup: {
          kOIVth: "ui-xhr3t",
          $$css: !0
        },
        inputRow: {
          kkrTdU: "ui-1ed109x",
          $$css: !0
        }
      }, wXl = new Set(["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown", "Tab", "Escape"]), CXl = new Set(["ArrowLeft", "ArrowRight", "Home", "End"]), TXl = ['[role="menuitem"]:not([data-disabled])', '[role="menuitemcheckbox"]:not([data-disabled])', '[role="menuitemradio"]:not([data-disabled])'].join(","), EXl = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';
    }
  });
import * as xXl from "./react-runtime/react/esm-index-production.js";
function VUf() {
  const e = xXl.useContext(JOi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: SwitchRootContext is missing. Switch parts must be placed within <Switch.Root>." : G_(63));
  return e;
}
var JOi,
  AXl = W({
    "SwitchRootContext.js"() {
      I(), Ey(), JOi = xXl.createContext(void 0), process.env.NODE_ENV !== "production" && (JOi.displayName = "SwitchRootContext");
    }
  }),
  RXl,
  MXl,
  qUf = W({
    "SwitchRootDataAttributes.js"() {
      I(), RXl = "data-checked", MXl = "data-unchecked";
    }
  }),
  mLs,
  DXl = W({
    "stateAttributesMapping.js"() {
      I(), rX(), qUf(), mLs = {
        ...Nse,
        checked(e) {
          return e ? {
            [RXl]: ""
          } : {
            [MXl]: ""
          };
        }
      };
    }
  });
import * as eFi from "./react-runtime/react/esm-index-production.js";
import { jsxs as zUf, jsx as PXl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var gLs,
  KUf = W({
    "SwitchRoot.js"() {
      I(), n_e(), Hve(), of(), AZe(), e0(), mp(), TR(), AXl(), DXl(), aIi(), mG(), $_t(), d_e(), QY(), syl(), Y6e(), Zy(), NZe(), P$(), i_(), gLs = eFi.forwardRef(function (t, n) {
        const {
            checked: i,
            className: r,
            defaultChecked: s,
            "aria-labelledby": o,
            form: a,
            id: c,
            inputRef: l,
            name: u,
            nativeButton: h = !1,
            onCheckedChange: p,
            readOnly: g = !1,
            required: f = !1,
            disabled: v = !1,
            render: b,
            uncheckedValue: y,
            value: w,
            style: E,
            ...x
          } = t,
          {
            clearErrors: A
          } = u_e(),
          {
            state: M,
            setTouched: D,
            setDirty: L,
            validityData: O,
            setFilled: F,
            setFocused: H,
            validationMode: B,
            disabled: G,
            name: j,
            validation: q
          } = nq(),
          {
            labelId: z
          } = ZY(),
          Y = G || v,
          Z = j ?? u,
          X = eFi.useRef(null),
          K = xse(X, l, q.inputRef),
          Q = eFi.useRef(null),
          te = CR(),
          ee = K6e({
            id: c
          }),
          ne = h ? void 0 : ee,
          [oe, ce] = Nee({
            controlled: i,
            default: !!s,
            name: "Switch",
            state: "checked"
          });
        U_t(Q, te, oe, void 0, !Y, u), Bl(() => {
          F(oe);
        }, [oe, F]), nde(oe, () => {
          A(Z), L(oe !== O.initialValue), q.change(oe);
        });
        const {
            getButtonProps: le,
            buttonRef: ue
          } = D$({
            disabled: Y,
            native: h
          }),
          de = ryl(o, z, X, !h, ne),
          pe = {
            id: h ? ee : te,
            role: "switch",
            "aria-checked": oe,
            "aria-readonly": g || void 0,
            "aria-required": f || void 0,
            "aria-labelledby": de,
            onFocus() {
              Y || H(!0);
            },
            onBlur() {
              const ye = X.current;
              !ye || Y || (D(!0), H(!1), B === "onBlur" && q.commit(ye.checked));
            },
            onClick(ye) {
              if (g || Y) return;
              ye.preventDefault();
              const ke = X.current;
              ke && l6t(ke, ye);
            }
          },
          fe = {
            ...q.getValidationProps(Y),
            checked: oe,
            disabled: Y,
            form: a,
            id: ne,
            name: Z,
            required: f,
            style: Z ? T_t : xZe,
            tabIndex: -1,
            type: "checkbox",
            "aria-hidden": !0,
            ref: K,
            onChange(ye) {
              if (ye.nativeEvent.defaultPrevented) return;
              if (g) {
                ye.preventDefault();
                return;
              }
              const ke = ye.currentTarget.checked,
                Re = ih(nL, ye.nativeEvent);
              p?.(ke, Re), !Re.isCanceled && ce(ke);
            },
            onClick(ye) {
              ye.stopPropagation();
            },
            onFocus() {
              Q.current?.focus();
            },
            ...(w !== void 0 ? {
              value: w
            } : BE)
          },
          me = eFi.useMemo(() => ({
            ...M,
            checked: oe,
            disabled: Y,
            readOnly: g,
            required: f
          }), [M, oe, Y, g, f]),
          Ce = pp("span", t, {
            state: me,
            ref: [n, Q, ue],
            props: [pe, x, le, ye => q.getValidationProps(Y, ye)],
            stateAttributesMapping: mLs
          });
        return zUf(JOi.Provider, {
          value: me,
          children: [Ce, !oe && Z && y !== void 0 && PXl("input", {
            type: "hidden",
            form: a,
            name: Z,
            value: y,
            disabled: Y
          }), PXl("input", {
            ...fe,
            suppressHydrationWarning: !0
          })]
        });
      }), process.env.NODE_ENV !== "production" && (gLs.displayName = "SwitchRoot");
    }
  });
import * as YUf from "./react-runtime/react/esm-index-production.js";
var fLs,
  XUf = W({
    "SwitchThumb.js"() {
      I(), AXl(), mp(), DXl(), fLs = YUf.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          a = VUf();
        return pp("span", t, {
          state: a,
          ref: n,
          stateAttributesMapping: mLs,
          props: o
        });
      }), process.env.NODE_ENV !== "production" && (fLs.displayName = "SwitchThumb");
    }
  }),
  vLs,
  ZUf = W({
    "Switch.types.js"() {
      "use strict";

      I(), vLs = "md";
    }
  });
import { jsx as BQe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _Ls } from "./react-runtime/react/esm-compiler-runtime-production.js";
function LXl(e) {
  const t = _Ls(9),
    {
      interactive: n,
      size: i,
      variant: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = BQe("span", {
    className: "ui-1lliihq ui-h8yej3 ui-5yr21d ui-1i4c3av ui-hwtojv ui-10mbuw1 ui-10z6xd1 ui-19ule2h ui-1g0ag68 ui-3oybdh ui-27jcm2 ui-11xpdln ui-622pbu ui-99dd5c ui-sagj69 ui-6tor67"
  }), t[0] = s) : s = t[0];
  const o = s;
  let a;
  t[1] !== n ? (a = n ? BQe(fLs, {
    className: "ui-10l6tqk ui-np7j22 ui-it89om ui-121ilyj ui-1plog1 ui-bryuvx ui-kkvxwt ui-11xpdln ui-1bqoo3p ui-sagj69 ui-1tkypeg",
    children: o
  }) : BQe("span", {
    className: "ui-10l6tqk ui-np7j22 ui-it89om ui-121ilyj ui-1plog1 ui-bryuvx ui-kkvxwt ui-11xpdln ui-1bqoo3p ui-sagj69 ui-1tkypeg",
    children: o
  }), t[1] = n, t[2] = a) : a = t[2];
  const c = a;
  let l;
  t[3] !== i || t[4] !== r ? (l = Pn(bLs.root, bLs[i], NXl[r]), t[3] = i, t[4] = r, t[5] = l) : l = t[5];
  let u;
  return t[6] !== l || t[7] !== c ? (u = BQe("span", {
    "aria-hidden": "true",
    ...l,
    children: c
  }), t[6] = l, t[7] = c, t[8] = u) : u = t[8], u;
}
function hb(e) {
  const t = _Ls(18);
  let n, i, r, s, o;
  t[0] !== e ? ({
    size: s,
    variant: o,
    disabled: n,
    readOnly: i,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = s === void 0 ? vLs : s,
    c = o === void 0 ? "green" : o;
  let l;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-1ypdohk ui--default-marker"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-t0e3qv ui--default-marker"
    }
  }, t[6] = l) : l = t[6];
  const u = l[!!(n || i) << 0];
  let h;
  t[7] !== a || t[8] !== c ? (h = BQe(LXl, {
    interactive: !0,
    size: a,
    variant: c
  }), t[7] = a, t[8] = c, t[9] = h) : h = t[9];
  let p;
  return t[10] !== n || t[11] !== i || t[12] !== r || t[13] !== a || t[14] !== u || t[15] !== h || t[16] !== c ? (p = BQe(gLs, {
    ...r,
    disabled: n,
    readOnly: i,
    "data-component": "switch",
    "data-size": a,
    "data-variant": c,
    ...u,
    children: h
  }), t[10] = n, t[11] = i, t[12] = r, t[13] = a, t[14] = u, t[15] = h, t[16] = c, t[17] = p) : p = t[17], p;
}
function tFi(e) {
  const t = _Ls(10),
    {
      checked: n,
      disabled: i,
      size: r,
      variant: s
    } = e,
    o = r === void 0 ? vLs : r,
    a = s === void 0 ? "green" : s,
    c = n || void 0,
    l = i || void 0;
  let u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-47corl ui--default-marker"
  }, t[0] = u) : u = t[0];
  let h;
  t[1] !== o || t[2] !== a ? (h = BQe(LXl, {
    interactive: !1,
    size: o,
    variant: a
  }), t[1] = o, t[2] = a, t[3] = h) : h = t[3];
  let p;
  return t[4] !== o || t[5] !== c || t[6] !== l || t[7] !== h || t[8] !== a ? (p = BQe("span", {
    "aria-hidden": "true",
    "data-component": "switch",
    "data-size": o,
    "data-variant": a,
    "data-checked": c,
    "data-disabled": l,
    ...u,
    children: h
  }), t[4] = o, t[5] = c, t[6] = l, t[7] = h, t[8] = a, t[9] = p) : p = t[9], p;
}
var bLs,
  NXl,
  dxn = W({
    "Switch.js"() {
      "use strict";

      I(), Ac(), ZUf(), XUf(), KUf(), bLs = {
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
      }, NXl = {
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
function QUf(e) {
  if (!e) return null;
  for (const t of e.elements) {
    const n = t.tagName;
    if (n === "BUTTON" || n === "INPUT") {
      const i = t;
      if (i.type === "submit") return i;
    }
  }
  return null;
}
var JUf = W({
    "getDefaultFormSubmitter.js"() {
      I();
    }
  }),
  OXl,
  FXl,
  e8f = W({
    "CheckboxRootDataAttributes.js"() {
      I(), OXl = "data-checked", FXl = "data-unchecked";
    }
  });
function BXl(e) {
  return {
    checked(t) {
      return e.indeterminate ? {} : t ? {
        [OXl]: ""
      } : {
        [FXl]: ""
      };
    },
    ...Nse
  };
}
var UXl = W({
  "getCheckboxStateAttributesMapping.js"() {
    I(), rX(), e8f();
  }
});
import * as $Xl from "./react-runtime/react/esm-index-production.js";
function t8f() {
  return $Xl.useContext(nFi);
}
var nFi,
  HXl = W({
    "CheckboxGroupContext.js"() {
      I(), nFi = $Xl.createContext(void 0), process.env.NODE_ENV !== "production" && (nFi.displayName = "CheckboxGroupContext");
    }
  });
import * as WXl from "./react-runtime/react/esm-index-production.js";
function n8f() {
  const e = WXl.useContext(iFi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: CheckboxRootContext is missing. Checkbox parts must be placed within <Checkbox.Root>." : G_(14));
  return e;
}
var iFi,
  GXl = W({
    "CheckboxRootContext.js"() {
      I(), Ey(), iFi = WXl.createContext(void 0), process.env.NODE_ENV !== "production" && (iFi.displayName = "CheckboxRootContext");
    }
  });
import * as M8t from "./react-runtime/react/esm-index-production.js";
import { jsxs as i8f, jsx as jXl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var VXl,
  yLs,
  r8f = W({
    "CheckboxRoot.js"() {
      I(), e0(), n_e(), of(), Hve(), AZe(), JUf(), UXl(), aIi(), mp(), TR(), P$(), mG(), $_t(), KOi(), d_e(), QY(), syl(), Y6e(), HXl(), GXl(), Zy(), NZe(), Ase(), i_(), Uw(), VXl = "data-parent", yLs = M8t.forwardRef(function (t, n) {
        const {
            checked: i,
            className: r,
            defaultChecked: s = !1,
            "aria-labelledby": o,
            disabled: a = !1,
            form: c,
            id: l,
            indeterminate: u = !1,
            inputRef: h,
            name: p,
            onCheckedChange: g,
            parent: f = !1,
            readOnly: v = !1,
            render: b,
            required: y = !1,
            uncheckedValue: w,
            value: E,
            nativeButton: x = !1,
            style: A,
            ...M
          } = t,
          {
            clearErrors: D
          } = u_e(),
          {
            disabled: L,
            name: O,
            setDirty: F,
            setFilled: H,
            setFocused: B,
            setTouched: G,
            state: j,
            validationMode: q,
            validityData: z,
            validation: Y
          } = nq(),
          Z = JPs(),
          {
            labelId: X,
            registerControlId: K,
            getDescriptionProps: Q
          } = ZY(),
          te = t8f(),
          ee = te?.allValues === void 0 ? void 0 : te.parent,
          ne = ee !== void 0,
          oe = L || Z.disabled || te?.disabled || a,
          ce = O ?? p,
          le = E ?? ce,
          ue = CR(),
          de = te?.registerControlId !== K,
          pe = K6e({
            id: l || void 0,
            enabled: de
          }),
          fe = x ? pe : ue;
        let me = {};
        ne && (f ? me = ee.getParentProps() : le !== void 0 && (me = ee.getChildProps(le)));
        const {
            checked: Ce = i,
            indeterminate: ye = u,
            onCheckedChange: ke,
            ...Re
          } = me,
          Ne = te?.value,
          Ke = M8t.useRef(null),
          {
            getButtonProps: qe,
            buttonRef: je
          } = D$({
            disabled: oe,
            native: x
          }),
          it = te?.validation ?? Y,
          [Ge, Xe] = Nee({
            controlled: le !== void 0 && Ne !== void 0 && !f ? Ne.includes(le) : Ce,
            default: s,
            name: "Checkbox",
            state: "checked"
          }),
          Be = ne ? !!Ce : Ge,
          dt = ne && ye || u;
        U_t(Ke, ue, Ge, void 0, !te && !oe, p);
        const et = ee?.registerChildId,
          Qe = M8t.useRef(null),
          lt = it.registerInput,
          xe = te ? le : void 0,
          rt = M8t.useCallback(Wt => lt(Wt, {
            controlRef: Ke,
            value: xe
          }), [lt, xe]),
          Ue = xse(h, Qe, f ? void 0 : rt),
          mt = ryl(o, X, Qe, !x, pe);
        Bl(() => {
          Qe.current && (Qe.current.indeterminate = dt), te || H(Ge);
        }, [Ge, dt, te, H]), nde(Ge, () => {
          te || (D(ce), F(Ge !== z.initialValue), it.change(Ge));
        });
        const at = QU({
          checked: Ge,
          disabled: oe,
          form: c,
          name: f ? void 0 : ce,
          id: x ? void 0 : pe,
          required: y,
          ref: Ue,
          style: ce ? T_t : xZe,
          tabIndex: -1,
          type: "checkbox",
          "aria-hidden": !0,
          onChange(Wt) {
            if (Wt.nativeEvent.defaultPrevented) return;
            if (v) {
              Wt.preventDefault();
              return;
            }
            const Ht = Wt.currentTarget.checked,
              Pt = ih(nL, Wt.nativeEvent);
            if (g?.(Ht, Pt), !Pt.isCanceled && (ke?.(Ht, Pt), !Pt.isCanceled && (Xe(Ht), le !== void 0 && te !== void 0 && !f && !ne))) {
              const Kt = Ht ? [...te.value, le] : te.value.filter(gt => gt !== le);
              te.setValue(Kt, Pt);
            }
          },
          onClick(Wt) {
            Wt.stopPropagation();
          },
          onFocus() {
            Ke.current?.focus();
          }
        }, E !== void 0 ? {
          value: (te ? Ge && E : E) || ""
        } : BE, Q, Wt => it.getValidationProps(oe, Wt));
        M8t.useEffect(() => {
          if (!ee || le === void 0) return;
          const Wt = ee.disabledStatesRef.current;
          return Wt.set(le, oe), () => {
            Wt.delete(le);
          };
        }, [ee, oe, le]);
        const Je = M8t.useMemo(() => ({
            ...j,
            checked: Be,
            disabled: oe,
            readOnly: v,
            required: y,
            indeterminate: dt
          }), [j, Be, oe, v, y, dt]),
          ht = BXl(Je),
          Ot = pp("span", t, {
            state: Je,
            ref: [je, Ke, n],
            props: [{
              id: fe,
              role: "checkbox",
              "aria-checked": dt ? "mixed" : Be,
              "aria-readonly": v || void 0,
              "aria-required": y || void 0,
              "aria-labelledby": mt,
              [VXl]: f ? "" : void 0,
              onFocus() {
                oe || B(!0);
              },
              onBlur() {
                const Wt = Qe.current;
                Wt && (G(!0), B(!1), q === "onBlur" && it.commit(te ? Ne : Wt.checked));
              },
              onKeyDown(Wt) {
                if (Wt.key !== "Enter" || (Wt.preventBaseUIHandler(), Wt.defaultPrevented)) return;
                const Ht = Qe.current?.form ?? null,
                  Pt = Wt.currentTarget,
                  Kt = Wt.nativeEvent,
                  gt = Wt.preventDefault,
                  st = Kt.preventDefault;
                let tt = !1;
                Wt.preventDefault = () => {
                  tt = !0, gt.call(Wt);
                }, Kt.preventDefault = () => {
                  tt = !0, st.call(Kt);
                }, st.call(Kt), kA(Pt).queueMicrotask(() => {
                  Wt.preventDefault = gt, Kt.preventDefault = st, tt || QUf(Ht)?.click();
                });
              },
              onClick(Wt) {
                if (v || oe) return;
                Wt.preventDefault();
                const Ht = Qe.current;
                Ht && l6t(Ht, Wt);
              }
            }, M, Re, qe, Q, Wt => it.getValidationProps(oe, Wt)],
            stateAttributesMapping: ht
          }),
          Tt = Ot.props.id;
        return Bl(() => {
          if (!(!et || f || le === void 0 || Tt === void 0)) return et(le, Tt);
        }, [et, f, le, Tt]), i8f(iFi.Provider, {
          value: Je,
          children: [Ot, !Ge && !te && ce && !f && w !== void 0 && jXl("input", {
            type: "hidden",
            form: c,
            name: ce,
            value: w,
            disabled: oe
          }), jXl("input", {
            ...at,
            suppressHydrationWarning: !0
          })]
        });
      }), process.env.NODE_ENV !== "production" && (yLs.displayName = "CheckboxRoot");
    }
  });
import * as qXl from "./react-runtime/react/esm-index-production.js";
var SLs,
  s8f = W({
    "CheckboxIndicator.js"() {
      I(), GXl(), mp(), UXl(), pG(), a_e(), JY(), SLs = qXl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            keepMounted: o = !1,
            ...a
          } = t,
          c = n8f(),
          l = c.checked || c.indeterminate,
          {
            mounted: u,
            transitionStatus: h,
            setMounted: p
          } = o_e(l),
          g = qXl.useRef(null),
          f = {
            ...c,
            transitionStatus: h
          };
        hG({
          batch: !0,
          enabled: !l,
          open: l,
          ref: g,
          onComplete() {
            l || p(!1);
          }
        });
        const b = {
            ...BXl(c),
            ...tq
          },
          y = o || u,
          w = pp("span", t, {
            ref: [n, g],
            state: f,
            stateAttributesMapping: b,
            props: a
          });
        return y ? w : null;
      }), process.env.NODE_ENV !== "production" && (SLs.displayName = "CheckboxIndicator");
    }
  }),
  kLs,
  o8f = W({
    "Checkbox.types.js"() {
      "use strict";

      I(), kLs = "md";
    }
  });
import { jsx as pPe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wLs } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zXl(e) {
  const t = wLs(5),
    {
      indeterminate: n,
      interactive: i,
      size: r,
      variant: s
    } = e;
  let o;
  if (t[0] !== n || t[1] !== i || t[2] !== r || t[3] !== s) {
    const a = Pn(CLs.root, CLs[r], KXl[s]),
      c = {
        className: "ui-10l6tqk ui-10a8y8t ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1g0ag68 ui-n9if97 ui-7pq1vu ui-sagj69 ui-6ekqhr ui-g01cxk ui-hhdk15 ui-nyzrob ui-h98lc ui-1nrvvgt ui-cntms"
      },
      l = YXl[r];
    o = pPe("span", {
      "aria-hidden": "true",
      className: ri("ui-checkbox__box", a.className),
      style: a.style,
      children: i ? pPe(SLs, {
        className: ri("ui-checkbox__icon", c.className),
        keepMounted: !0,
        render: (u, h) => pPe("span", {
          ...u,
          children: pPe(ki, {
            capTrim: !0,
            name: h.indeterminate ? "minus" : "check",
            size: l,
            style: TLs
          })
        }),
        style: c.style
      }) : pPe("span", {
        className: ri("ui-checkbox__icon", c.className),
        style: c.style,
        children: pPe(ki, {
          capTrim: !0,
          name: n ? "minus" : "check",
          size: l,
          style: TLs
        })
      })
    }), t[0] = n, t[1] = i, t[2] = r, t[3] = s, t[4] = o;
  } else o = t[4];
  return o;
}
function _yt(e) {
  const t = wLs(39);
  let n, i, r, s, o, a;
  t[0] !== e ? ({
    size: s,
    variant: o,
    indeterminate: a,
    disabled: n,
    readOnly: i,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6]);
  const c = s === void 0 ? kLs : s,
    l = o === void 0 ? "primary" : o,
    u = a === void 0 ? !1 : a;
  let h, p, g, f, v, b, y, w, E, x;
  t[7] !== n || t[8] !== u || t[9] !== i || t[10] !== r || t[11] !== c || t[12] !== l ? (p = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-1ypdohk ui--default-marker"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui-t0e3qv ui--default-marker"
    }
  }[!!(n || i) << 0], h = yLs, v = r, b = u, y = n, w = i, E = "checkbox", x = c, g = l, f = ri("ui-checkbox", p.className), t[7] = n, t[8] = u, t[9] = i, t[10] = r, t[11] = c, t[12] = l, t[13] = h, t[14] = p, t[15] = g, t[16] = f, t[17] = v, t[18] = b, t[19] = y, t[20] = w, t[21] = E, t[22] = x) : (h = t[13], p = t[14], g = t[15], f = t[16], v = t[17], b = t[18], y = t[19], w = t[20], E = t[21], x = t[22]);
  let A;
  t[23] !== u || t[24] !== c || t[25] !== l ? (A = pPe(zXl, {
    indeterminate: u,
    interactive: !0,
    size: c,
    variant: l
  }), t[23] = u, t[24] = c, t[25] = l, t[26] = A) : A = t[26];
  let M;
  return t[27] !== h || t[28] !== p.style || t[29] !== g || t[30] !== f || t[31] !== A || t[32] !== v || t[33] !== b || t[34] !== y || t[35] !== w || t[36] !== E || t[37] !== x ? (M = pPe(h, {
    ...v,
    indeterminate: b,
    disabled: y,
    readOnly: w,
    "data-component": E,
    "data-size": x,
    "data-variant": g,
    className: f,
    style: p.style,
    children: A
  }), t[27] = h, t[28] = p.style, t[29] = g, t[30] = f, t[31] = A, t[32] = v, t[33] = b, t[34] = y, t[35] = w, t[36] = E, t[37] = x, t[38] = M) : M = t[38], M;
}
function _1e(e) {
  const t = wLs(14),
    {
      checked: n,
      disabled: i,
      indeterminate: r,
      size: s,
      variant: o
    } = e,
    a = r === void 0 ? !1 : r,
    c = s === void 0 ? kLs : s,
    l = o === void 0 ? "primary" : o;
  let u, h, p;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-47corl ui--default-marker"
  }, h = "true", p = ri("ui-checkbox", u.className), t[0] = u, t[1] = h, t[2] = p) : (u = t[0], h = t[1], p = t[2]);
  const g = n || void 0,
    f = i || void 0,
    v = a || void 0;
  let b;
  t[3] !== a || t[4] !== c || t[5] !== l ? (b = pPe(zXl, {
    indeterminate: a,
    interactive: !1,
    size: c,
    variant: l
  }), t[3] = a, t[4] = c, t[5] = l, t[6] = b) : b = t[6];
  let y;
  return t[7] !== c || t[8] !== g || t[9] !== f || t[10] !== v || t[11] !== b || t[12] !== l ? (y = pPe("span", {
    "aria-hidden": h,
    className: p,
    style: u.style,
    "data-component": "checkbox",
    "data-size": c,
    "data-variant": l,
    "data-checked": g,
    "data-disabled": f,
    "data-indeterminate": v,
    children: b
  }), t[7] = c, t[8] = g, t[9] = f, t[10] = v, t[11] = b, t[12] = l, t[13] = y) : y = t[13], y;
}
var CLs,
  KXl,
  YXl,
  TLs,
  qse = W({
    "Checkbox.js"() {
      "use strict";

      I(), Ac(), Tf(), o8f(), s8f(), ip(), r8f(), CLs = {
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
      }, KXl = {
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
      }, YXl = {
        sm: 9,
        md: 10,
        lg: 11
      }, TLs = {
        "--icon-weight": "700"
      };
    }
  }),
  XXl,
  ZXl,
  a8f = W({
    "RadioRootDataAttributes.js"() {
      I(), XXl = "data-checked", ZXl = "data-unchecked";
    }
  }),
  QXl,
  c8f = W({
    "stateAttributesMapping.js"() {
      I(), JY(), rX(), a8f(), QXl = {
        checked(e) {
          return e ? {
            [XXl]: ""
          } : {
            [ZXl]: ""
          };
        },
        ...tq,
        ...Nse
      };
    }
  }),
  rFi,
  JXl = W({
    "constants.js"() {
      I(), rFi = "data-composite-item-active";
    }
  });
import * as eZl from "./react-runtime/react/esm-index-production.js";
function l8f() {
  const e = eZl.useContext(ELs);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>." : G_(52));
  return e;
}
var ELs,
  u8f = W({
    "RadioRootContext.js"() {
      I(), Ey(), ELs = eZl.createContext(void 0), process.env.NODE_ENV !== "production" && (ELs.displayName = "RadioRootContext");
    }
  });
import * as tZl from "./react-runtime/react/esm-index-production.js";
var ILs,
  d8f = W({
    "RadioIndicator.js"() {
      I(), mp(), u8f(), c8f(), pG(), a_e(), ILs = tZl.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            keepMounted: o = !1,
            ...a
          } = t,
          c = l8f(),
          l = c.checked,
          {
            mounted: u,
            transitionStatus: h,
            setMounted: p
          } = o_e(l),
          g = {
            ...c,
            transitionStatus: h
          },
          f = tZl.useRef(null),
          v = o || u,
          b = pp("span", t, {
            ref: [n, f],
            state: g,
            props: a,
            stateAttributesMapping: QXl
          });
        return hG({
          batch: !0,
          enabled: !l,
          open: l,
          ref: f,
          onComplete() {
            l || p(!1);
          }
        }), v ? b : null;
      }), process.env.NODE_ENV !== "production" && (ILs.displayName = "RadioIndicator");
    }
  });
import * as hxn from "./react-runtime/react/esm-index-production.js";
function h8f(e) {
  const {
      loopFocus: t = !0,
      orientation: n = "both",
      grid: i,
      onLoop: r,
      direction: s,
      highlightedIndex: o,
      onHighlightedIndexChange: a,
      rootRef: c,
      enableHomeAndEndKeys: l = !1,
      stopEventPropagation: u,
      disabledIndices: h,
      modifierKeys: p = ZU
    } = e,
    [g, f] = hxn.useState(0),
    v = i != null,
    b = hxn.useRef(null),
    y = xse(b, c),
    w = hxn.useRef([]),
    E = hxn.useRef(!1),
    x = hxn.useRef(null),
    A = o ?? g,
    M = Dl((H, B = !1) => {
      if (x.current = w.current[H] ?? null, (a ?? f)(H), B) {
        const G = w.current[H];
        Ywl(b.current, G, s, n);
      }
    }),
    D = Dl(H => {
      if (H.size === 0) return;
      if (E.current) {
        const q = w.current,
          z = q.indexOf(x.current);
        if (z === -1) {
          const Y = q[A];
          !Y || IZe(q, A, h) ? M(p8f(q, h)) : x.current = Y;
        } else z !== A && M(z);
        return;
      }
      E.current = !0;
      const B = Array.from(H.keys()),
        G = B.find(q => q?.hasAttribute(rFi)) ?? null,
        j = G ? H.get(G)?.index ?? -1 : -1;
      if (j !== -1) M(j);else if (IZe(B, A, h)) {
        const q = dG(B, {
          disabledIndices: h
        });
        EZe(B, q) || M(q);
      }
      Ywl(b.current, G, s, n);
    });
  Bl(() => {
    if (h == null || o != null || !E.current) return;
    const H = w.current;
    if (IZe(H, A, h)) {
      const B = dG(H, {
        disabledIndices: h
      });
      EZe(H, B) || M(B);
    }
  }, [h, o, A, w, M]);
  const L = Dl((H, B, G) => r ? r(H, B, G, w) : G),
    O = Dl(H => {
      const B = H.key === GRi || H.key === jRi;
      if (!C4t.has(H.key) || !l && B || m8f(H, p) || !b.current) return;
      const j = s === "rtl",
        q = j ? HRi : WRi,
        z = j ? WRi : HRi,
        Y = n === "vertical" ? $Ri : q,
        Z = n === "vertical" ? URi : z,
        X = cF(H.nativeEvent);
      if (X != null && Kwl(X) && !xys(X)) {
        const oe = X.selectionStart,
          ce = X.selectionEnd,
          le = X.value;
        if (oe == null || H.shiftKey || oe !== ce || H.key !== Z && oe < le.length || H.key !== Y && oe > 0) return;
      }
      let K = A;
      const Q = xAi(w, h),
        te = Sys(w, h);
      i != null && (K = i({
        disabledIndices: h,
        elementsRef: w,
        event: H,
        highlightedIndex: A,
        loopFocus: t,
        maxIndex: te,
        minIndex: Q,
        onLoop: L,
        orientation: n,
        rtl: j
      }));
      const ee = n !== "vertical" && H.key === q || n !== "horizontal" && H.key === $Ri,
        ne = n !== "vertical" && H.key === z || n !== "horizontal" && H.key === URi;
      l && (H.key === GRi ? K = Q : H.key === jRi && (K = te)), K === A && (ee || ne) && (t && K === te && ee ? (K = Q, r && (K = r(H, A, K, w))) : t && K === Q && ne ? (K = te, r && (K = r(H, A, K, w))) : K = dG(w.current, {
        startingIndex: K,
        decrement: ne,
        disabledIndices: h
      })), K !== A && !EZe(w.current, K) && (u && H.stopPropagation(), (v || B || ee || ne) && H.preventDefault(), M(K, !0), queueMicrotask(() => {
        w.current[K]?.focus();
      }));
    });
  return {
    props: {
      ref: y,
      onFocus(H) {
        const B = b.current,
          G = cF(H.nativeEvent);
        !B || G == null || !Kwl(G) || G.setSelectionRange(0, G.value.length);
      },
      onKeyDown: O
    },
    highlightedIndex: A,
    onHighlightedIndexChange: M,
    elementsRef: w,
    onMapChange: D,
    relayKeyboardEvent: O
  };
}
function p8f(e, t) {
  let n = -1;
  for (let i = 0; i < e.length; i += 1) {
    const r = e[i];
    if (!(!r || IZe(e, i, t))) {
      if (r.hasAttribute(rFi)) return i;
      n === -1 && (n = i);
    }
  }
  return Math.max(n, 0);
}
function m8f(e, t) {
  for (const n of Qwl) if (!t.includes(n) && e.getModifierState(n)) return !0;
  return !1;
}
var g8f = W({
  "useCompositeRoot.js"() {
    I(), Ays(), ay(), Hve(), of(), e0(), g1n(), JXl(), Q6t(), fN();
  }
});
import * as f8f from "./react-runtime/react/esm-index-production.js";
import { jsx as nZl } from "./react-runtime/react/esm-jsx-runtime-production.js";