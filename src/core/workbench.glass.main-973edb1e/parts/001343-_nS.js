function _nS(t) {
  const {
      loopFocus: e = !0,
      orientation: n = "both",
      grid: i,
      onLoop: r,
      direction: s,
      highlightedIndex: o,
      onHighlightedIndexChange: a,
      rootRef: l,
      enableHomeAndEndKeys: c = !1,
      stopEventPropagation: u,
      disabledIndices: d,
      modifierKeys: h = Dz
    } = t,
    [p, f] = avi.useState(0),
    g = i != null,
    _ = avi.useRef(null),
    b = Ioe(_, l),
    y = avi.useRef([]),
    S = avi.useRef(!1),
    k = avi.useRef(null),
    w = o ?? p,
    T = Uc((N, O = !1) => {
      if (k.current = y.current[N] ?? null, (a ?? f)(N), O) {
        const U = y.current[N];
        DEh(_.current, U, s, n);
      }
    }),
    I = Uc(N => {
      if (N.size === 0) return;
      if (S.current) {
        const $ = y.current,
          H = $.indexOf(k.current);
        if (H === -1) {
          const W = $[w];
          !W || qSt($, w, d) ? T(bnS($, d)) : k.current = W;
        } else H !== w && T(H);
        return;
      }
      S.current = !0;
      const O = Array.from(N.keys()),
        U = O.find($ => $?.hasAttribute(svi)) ?? null,
        j = U ? N.get(U)?.index ?? -1 : -1;
      if (j !== -1) T(j);else if (qSt(O, w, d)) {
        const $ = LZ(O, {
          disabledIndices: d
        });
        GSt(O, $) || T($);
      }
      DEh(_.current, U, s, n);
    });
  Ru(() => {
    if (d == null || o != null || !S.current) return;
    const N = y.current;
    if (qSt(N, w, d)) {
      const O = LZ(N, {
        disabledIndices: d
      });
      GSt(N, O) || T(O);
    }
  }, [d, o, w, y, T]);
  const A = Uc((N, O, U) => r ? r(N, O, U, y) : U),
    P = Uc(N => {
      const O = N.key === Vhi || N.key === Khi;
      if (!QSt.has(N.key) || !c && O || ynS(N, h) || !_.current) return;
      const j = s === "rtl",
        $ = j ? qhi : zhi,
        H = j ? zhi : qhi,
        W = n === "vertical" ? Ghi : $,
        z = n === "vertical" ? Whi : H,
        K = U6(N.nativeEvent);
      if (K != null && MEh(K) && !Baa(K)) {
        const te = K.selectionStart,
          ie = K.selectionEnd,
          re = K.value;
        if (te == null || N.shiftKey || te !== ie || N.key !== z && te < re.length || N.key !== W && te > 0) return;
      }
      let G = w;
      const Y = hNr(y, d),
        Q = Paa(y, d);
      i != null && (G = i({
        disabledIndices: d,
        elementsRef: y,
        event: N,
        highlightedIndex: w,
        loopFocus: e,
        maxIndex: Q,
        minIndex: Y,
        onLoop: A,
        orientation: n,
        rtl: j
      }));
      const X = n !== "vertical" && N.key === $ || n !== "horizontal" && N.key === Ghi,
        ee = n !== "vertical" && N.key === H || n !== "horizontal" && N.key === Whi;
      c && (N.key === Vhi ? G = Y : N.key === Khi && (G = Q)), G === w && (X || ee) && (e && G === Q && X ? (G = Y, r && (G = r(N, w, G, y))) : e && G === Y && ee ? (G = Q, r && (G = r(N, w, G, y))) : G = LZ(y.current, {
        startingIndex: G,
        decrement: ee,
        disabledIndices: d
      })), G !== w && !GSt(y.current, G) && (u && N.stopPropagation(), (g || O || X || ee) && N.preventDefault(), T(G, !0), queueMicrotask(() => {
        y.current[G]?.focus();
      }));
    });
  return {
    props: {
      ref: b,
      onFocus(N) {
        const O = _.current,
          U = U6(N.nativeEvent);
        !O || U == null || !MEh(U) || U.setSelectionRange(0, U.value.length);
      },
      onKeyDown: P
    },
    highlightedIndex: w,
    onHighlightedIndexChange: T,
    elementsRef: y,
    onMapChange: I,
    relayKeyboardEvent: P
  };
}
function bnS(t, e) {
  let n = -1;
  for (let i = 0; i < t.length; i += 1) {
    const r = t[i];
    if (!(!r || qSt(t, i, e))) {
      if (r.hasAttribute(svi)) return i;
      n === -1 && (n = i);
    }
  }
  return Math.max(n, 0);
}
function ynS(t, e) {
  for (const n of LEh) if (!e.includes(n) && t.getModifierState(n)) return !0;
  return !1;
}
var SnS = L({
  "useCompositeRoot.js"() {
    E(), Uaa(), L1(), e_e(), Kv(), kE(), ajt(), D0a(), u1n(), fM();
  }
});
import * as knS from "./react-runtime/react/esm-index-production.js";
import { jsx as Ltp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Otp(t) {
  const {
      render: e,
      className: n,
      style: i,
      refs: r = Dz,
      props: s = Dz,
      state: o = SA,
      stateAttributesMapping: a,
      highlightedIndex: l,
      onHighlightedIndexChange: c,
      orientation: u,
      grid: d,
      loopFocus: h,
      onLoop: p,
      enableHomeAndEndKeys: f,
      onMapChange: g,
      stopEventPropagation: _ = !0,
      rootRef: b,
      disabledIndices: y,
      modifierKeys: S,
      highlightItemOnHover: k = !1,
      tag: w = "div",
      ...T
    } = t,
    I = xD(),
    {
      props: A,
      highlightedIndex: P,
      onHighlightedIndexChange: M,
      elementsRef: N,
      onMapChange: O,
      relayKeyboardEvent: U
    } = _nS({
      grid: d,
      loopFocus: h,
      onLoop: p,
      orientation: u,
      highlightedIndex: l,
      onHighlightedIndexChange: c,
      rootRef: b,
      stopEventPropagation: _,
      enableHomeAndEndKeys: f,
      direction: I,
      disabledIndices: y,
      modifierKeys: S
    }),
    j = Dm(w, t, {
      state: o,
      ref: r,
      props: [A, ...s, T],
      stateAttributesMapping: a
    }),
    $ = knS.useMemo(() => ({
      highlightedIndex: P,
      onHighlightedIndexChange: M,
      highlightItemOnHover: k,
      relayKeyboardEvent: U
    }), [P, M, k, U]);
  return Ltp(jMr.Provider, {
    value: $,
    children: Ltp(P1n, {
      elementsRef: N,
      onMapChange: H => {
        g?.(H), O(H);
      },
      children: j
    })
  });
}
var Ftp = L({
  "CompositeRoot.js"() {
    E(), kE(), M1n(), SnS(), Uui(), Nm(), Vj();
  }
});
import * as Wkn from "./react-runtime/react/esm-index-production.js";
import { jsx as Btp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Utp,
  O0a,
  wnS = L({
    "RadioGroup.js"() {
      E(), r_e(), L1(), b2(), ajt(), Ftp(), W8(), Uit(), BZ(), n0a(), UBr(), u_e(), Bz(), lWe(), Rtp(), fM(), Utp = [hca], O0a = Wkn.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            disabled: s,
            readOnly: o,
            required: a,
            onValueChange: l,
            value: c,
            defaultValue: u,
            form: d,
            name: h,
            inputRef: p,
            id: f,
            style: g,
            ..._
          } = e,
          {
            setTouched: b,
            setFocused: y,
            validationMode: S,
            name: k,
            disabled: w,
            state: T,
            validation: I,
            setDirty: A,
            setFilled: P,
            validityData: M
          } = Qj(),
          {
            labelId: N
          } = Fz(),
          {
            clearErrors: O,
            elementRef: U
          } = c_e(),
          j = FBr(!0),
          $ = w || s,
          H = k ?? h,
          W = pR(f),
          [z, K] = fne({
            controlled: c,
            default: u,
            name: "RadioGroup",
            state: "value"
          }),
          [G, Y] = Wkn.useState(!1),
          Q = Uc((ue, pe) => {
            l?.(ue, pe), !pe.isCanceled && K(ue);
          }),
          X = I.getInputControl,
          ee = Wkn.useMemo(() => ({
            get current() {
              return X();
            }
          }), [X]),
          te = Wkn.useRef(null),
          ie = Wkn.useRef(null);
        function re(ue) {
          let pe;
          return p && (typeof p == "function" ? pe = p(ue) : p.current = ue), te.current = ue, pe;
        }
        const se = Uc(ue => {
            if (!ue || ue.disabled) return;
            ie.current || (ie.current = ue);
            const pe = te.current,
              me = ue.checked || pe == null || pe.disabled ? re(ue) : void 0;
            return () => {
              ie.current === ue && (ie.current = null), te.current === ue ? me ? (me(), te.current = null) : re(null) : me?.();
            };
          }),
          oe = Uc(() => {
            const ue = U.current;
            if (!ue) return z ?? null;
            for (const pe of I.registeredInputs.keys()) if (pe.checked && e0a(pe, ue)) return z ?? null;
            return null;
          });
        Bit(ee, W, z ?? null, oe, !$, h), The(z, () => {
          O(H), A(z !== M.initialValue), P(z != null), I.change(z);
          const ue = ie.current;
          z == null && ue && !ue.disabled && re(ue);
        });
        const le = N ?? j?.legendId,
          ce = {
            ...T,
            disabled: $ ?? !1,
            required: a ?? !1,
            readOnly: o ?? !1
          },
          ae = Wkn.useMemo(() => ({
            checkedValue: z,
            disabled: $,
            form: d,
            validation: I,
            name: H,
            readOnly: o,
            registerInputRef: se,
            required: a,
            setCheckedValue: Q,
            setTouched: Y,
            touched: G
          }), [z, $, d, I, H, o, se, a, Q, Y, G]),
          de = {
            id: f,
            role: "radiogroup",
            "aria-required": a || void 0,
            "aria-disabled": $ || void 0,
            "aria-readonly": o || void 0,
            "aria-labelledby": le,
            onFocus() {
              y(!0);
            },
            onBlur(ue) {
              lg(ue.currentTarget, ue.relatedTarget) || (b(!0), y(!1), S === "onBlur" && I.commit(z));
            },
            onKeyDownCapture(ue) {
              ue.key.startsWith("Arrow") && (Y(!0), y(!0));
            }
          };
        return Btp(JBr.Provider, {
          value: ae,
          children: Btp(Otp, {
            render: i,
            className: r,
            style: g,
            state: ce,
            props: [de, _, ue => I.getValidationProps($ ?? !1, ue)],
            refs: [n],
            stateAttributesMapping: Uoe,
            enableHomeAndEndKeys: !1,
            modifierKeys: Utp
          })
        });
      }), process.env.NODE_ENV !== "production" && (O0a.displayName = "RadioGroup");
    }
  }),
  F0a,
  CnS = L({
    "RadioGroup.types.js"() {
      "use strict";

      E(), F0a = "md";
    }
  });
import { jsx as o0t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as t7r } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as TnS } from "./react-runtime/react/esm-index-production.js";
function jtp(t) {
  const e = t7r(11),
    {
      interactive: n,
      size: i,
      variant: r
    } = t;
  let s;
  e[0] !== i ? (s = yn(U0a.root, U0a[i]), e[0] = i, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== i || e[3] !== r ? (a = yn(B0a.root, B0a[i], $tp[r]), e[2] = i, e[3] = r, e[4] = a) : a = e[4];
  let l;
  e[5] !== o || e[6] !== n ? (l = n ? o0t(L0a, {
    keepMounted: !0,
    ...o
  }) : o0t("span", {
    ...o
  }), e[5] = o, e[6] = n, e[7] = l) : l = e[7];
  let c;
  return e[8] !== a || e[9] !== l ? (c = o0t("span", {
    "aria-hidden": "true",
    ...a,
    children: l
  }), e[8] = a, e[9] = l, e[10] = c) : c = e[10], c;
}
function EnS(t) {
  const e = t7r(10);
  let n, i, r;
  e[0] !== t ? ({
    name: n,
    orientation: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = r === void 0 ? "vertical" : r,
    o = TnS(),
    a = n ?? o;
  let l;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-78zum5 ui-ehausa ui-dt5ytf"
    },
    1: {
      className: "ui-78zum5 ui-ehausa ui-1q0g3np ui-6s0dn4"
    }
  }, e[4] = l) : l = e[4];
  const c = l[(s === "horizontal") << 0];
  let u;
  return e[5] !== s || e[6] !== i || e[7] !== a || e[8] !== c ? (u = o0t(O0a, {
    ...i,
    name: a,
    "data-component": "radio-group",
    "data-orientation": s,
    ...c
  }), e[5] = s, e[6] = i, e[7] = a, e[8] = c, e[9] = u) : u = e[9], u;
}
function InS(t) {
  const e = t7r(13);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    variant: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? F0a : i,
    o = r === void 0 ? "primary" : r;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-1n2onr6 ui-1k57tk5 ui-1t137rt ui-ggy1nq ui-1ypdohk ui-n4s58k ui-1cpjm7i ui-1hmns74 ui-1lc8iih ui-2hztxu ui--default-marker"
  }, e[4] = a) : a = e[4];
  let l;
  e[5] !== s || e[6] !== o ? (l = o0t(jtp, {
    interactive: !0,
    size: s,
    variant: o
  }), e[5] = s, e[6] = o, e[7] = l) : l = e[7];
  let c;
  return e[8] !== n || e[9] !== s || e[10] !== l || e[11] !== o ? (c = o0t(N0a, {
    ...n,
    "data-component": "radio",
    "data-size": s,
    "data-variant": o,
    ...a,
    children: l
  }), e[8] = n, e[9] = s, e[10] = l, e[11] = o, e[12] = c) : c = e[12], c;
}
function lvi(t) {
  const e = t7r(10),
    {
      checked: n,
      disabled: i,
      size: r,
      variant: s
    } = t,
    o = r === void 0 ? F0a : r,
    a = s === void 0 ? "primary" : s,
    l = n || void 0,
    c = i || void 0;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-47corl ui--default-marker"
  }, e[0] = u) : u = e[0];
  let d;
  e[1] !== o || e[2] !== a ? (d = o0t(jtp, {
    interactive: !1,
    size: o,
    variant: a
  }), e[1] = o, e[2] = a, e[3] = d) : d = e[3];
  let h;
  return e[4] !== o || e[5] !== l || e[6] !== c || e[7] !== d || e[8] !== a ? (h = o0t("span", {
    "aria-hidden": "true",
    "data-component": "radio",
    "data-size": o,
    "data-variant": a,
    "data-checked": l,
    "data-disabled": c,
    ...u,
    children: d
  }), e[4] = o, e[5] = l, e[6] = c, e[7] = d, e[8] = a, e[9] = h) : h = e[9], h;
}
var B0a,
  $tp,
  U0a,
  n7r = L({
    "RadioGroup.js"() {
      "use strict";

      E(), Za(), CnS(), vnS(), wnS(), gnS(), B0a = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-1y0btm7",
          kaIpWk: "ui-1i4c3av",
          k3aq6I: "ui-3oybdh ui-11zig7n",
          k3nNDw: "ui-1g0ag68",
          kMwMTN: "ui-fwc2to ui-14tn52h",
          kWkggS: "ui-i07v4r ui-x6ypal ui-1mizfm3",
          kVAM5u: "ui-1tjqsyf ui-z2j15m ui-vs86tt",
          kMeerF: "ui-1k57tk5 ui-1n5d35r",
          k3XXqK: "ui-1t137rt ui-efm31z",
          kjBf7l: "ui-1uczgqu ui-pnmdb5",
          kInvED: "ui-1wfwxd8 ui-2q59yr",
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
      }, $tp = {
        primary: {
          "--ui-radio-bg": "ui-v2vq6c",
          "--ui-radio-border": "ui-e8dqoc",
          "--ui-radio-glyph": "ui-1oxf3b0",
          $$css: !0
        },
        green: {
          "--ui-radio-bg": "ui-11d4trf",
          "--ui-radio-border": "ui-m2uqpi",
          "--ui-radio-glyph": "ui-1oxf3b0",
          $$css: !0
        },
        neutral: {
          "--ui-radio-bg": "ui-c0r646",
          "--ui-radio-border": "ui-pbpdc",
          "--ui-radio-glyph": "ui-1p2oalb",
          $$css: !0
        }
      }, U0a = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kaIpWk: "ui-1i4c3av",
          kWkggS: "ui-twfq29",
          kSiTet: "ui-g01cxk ui-1bzr6jr",
          ku685b: "ui-nyzrob ui-ddwmk9",
          k3aq6I: "ui-1nrvvgt ui-1lga8l",
          k3nNDw: "ui-1g0ag68",
          k1ekBW: "ui-n9if97",
          kIyJzY: "ui-7pq1vu ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        sm: {
          kzqmXN: "ui-nythym",
          kZKoxP: "ui-1gc0yls",
          $$css: !0
        },
        md: {
          kzqmXN: "ui-19j8p08",
          kZKoxP: "ui-1feg4er",
          $$css: !0
        },
        lg: {
          kzqmXN: "ui-17vdgzb",
          kZKoxP: "ui-1e4kded",
          $$css: !0
        }
      };
    }
  });
import { jsx as W$t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xnS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Htp(t) {
  const e = xnS(6),
    {
      checked: n,
      disabled: i
    } = t,
    r = n || void 0,
    s = i || void 0;
  let o;
  e[0] !== n ? (o = n ? W$t($t, {
    color: "primary",
    name: "check"
  }) : null, e[0] = n, e[1] = o) : o = e[1];
  let a;
  return e[2] !== r || e[3] !== s || e[4] !== o ? (a = W$t("span", {
    "aria-hidden": "true",
    "data-checked": r,
    "data-component": "menu-check-indicator",
    "data-disabled": s,
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k",
    children: o
  }), e[2] = r, e[3] = s, e[4] = o, e[5] = a) : a = e[5], a;
}
function AnS(t, e, n) {
  switch (t) {
    case "checkbox":
      return W$t(w_e, {
        checked: e,
        disabled: n
      });
    case "check":
      return W$t(Htp, {
        checked: e,
        disabled: n
      });
    case "switch":
      return W$t(rvi, {
        checked: e,
        disabled: n,
        size: "sm"
      });
    default:
      return t;
  }
}
function RnS(t, e, n) {
  switch (t) {
    case "radio":
      return W$t(lvi, {
        checked: e,
        disabled: n
      });
    case "check":
      return W$t(Htp, {
        checked: e,
        disabled: n
      });
    default:
      return t;
  }
}
function Wtp({
  indicatorPosition: t,
  indicator: e,
  leading: n,
  trailing: i
}) {
  return t === "trailing" ? {
    leading: n,
    trailing: e
  } : {
    leading: e,
    trailing: i
  };
}
var Gtp = L({
  "menu-selection-indicator.js"() {
    "use strict";

    E(), xd(), $kn(), C_e(), n7r();
  }
});
import { jsx as G$t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qtp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as PnS, use as MnS } from "./react-runtime/react/esm-index-production.js";
function DnS(t) {
  const e = qtp(12),
    {
      children: n,
      value: i,
      defaultValue: r,
      disabled: s,
      indicator: o,
      "aria-label": a,
      "aria-labelledby": l,
      onValueChange: c,
      ref: u
    } = t,
    d = o === void 0 ? "check" : o;
  let h;
  e[0] !== a || e[1] !== l || e[2] !== n || e[3] !== r || e[4] !== s || e[5] !== c || e[6] !== u || e[7] !== i ? (h = G$t(xka, {
    ref: u,
    "aria-label": a,
    "aria-labelledby": l,
    defaultValue: r,
    disabled: s,
    onValueChange: c,
    value: i,
    children: n
  }), e[0] = a, e[1] = l, e[2] = n, e[3] = r, e[4] = s, e[5] = c, e[6] = u, e[7] = i, e[8] = h) : h = e[8];
  let p;
  return e[9] !== d || e[10] !== h ? (p = G$t(j0a, {
    value: d,
    children: h
  }), e[9] = d, e[10] = h, e[11] = p) : p = e[11], p;
}
function NnS(t) {
  return t.indicatorPosition === "leading" ? {
    indicatorPosition: "leading",
    trailing: t.trailing
  } : {
    indicatorPosition: "trailing",
    leading: t.leading
  };
}
function LnS(t) {
  const e = qtp(51);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b;
  if (e[0] !== t) {
    const {
      children: X,
      value: ee,
      disabled: te,
      closeOnSelect: ie,
      description: re,
      priority: se,
      label: oe,
      tooltip: le,
      tooltipDisabled: ce,
      tooltipOpenDelay: ae,
      tooltipSurface: de,
      ref: ue,
      onAuxClick: pe,
      onAuxClickCapture: me,
      onMouseDown: fe,
      leading: be,
      trailing: ge,
      indicatorPosition: _e,
      ...Ee
    } = t;
    n = X, b = ee, u = te, d = ie, i = re, h = se, r = oe, f = le, p = ce, g = ae, _ = de, c = ue, o = pe, a = me, l = fe, s = Ee, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _, e[16] = b;
  } else n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15], b = e[16];
  const y = u === void 0 ? !1 : u,
    S = d === void 0 ? !1 : d,
    k = h === void 0 ? "primary" : h,
    w = p === void 0 ? !1 : p,
    T = MnS(j0a);
  let I;
  e[17] !== t ? (I = NnS(t), e[17] = t, e[18] = I) : I = e[18];
  const {
    indicatorPosition: A,
    leading: P,
    trailing: M
  } = I;
  let N;
  e[19] !== o || e[20] !== a || e[21] !== l ? (N = {
    onAuxClick: o,
    onAuxClickCapture: a,
    onMouseDown: l
  }, e[19] = o, e[20] = a, e[21] = l, e[22] = N) : N = e[22];
  const {
    allowActivation: O,
    handleAuxClick: U,
    handleAuxClickCapture: j,
    handleMouseDown: $
  } = MBr("RadioItem", N);
  let H;
  e[23] !== O ? (H = X => {
    O(X.currentTarget.ownerDocument) || X.preventBaseUIHandler();
  }, e[23] = O, e[24] = H) : H = e[24];
  const W = H,
    z = i != null || void 0,
    K = k === "tertiary" ? k : void 0;
  let G;
  e[25] !== n || e[26] !== i || e[27] !== T || e[28] !== A || e[29] !== P || e[30] !== f || e[31] !== w || e[32] !== g || e[33] !== _ || e[34] !== M ? (G = (X, ee) => {
    const te = Wtp({
        indicatorPosition: A,
        indicator: RnS(T, ee.checked, ee.disabled),
        leading: P,
        trailing: M
      }),
      ie = G$t(f2e, {
        leading: te.leading,
        trailing: te.trailing,
        description: i,
        children: n
      });
    return f == null ? G$t("div", {
      ...X,
      children: ie
    }) : G$t(Xgi, {
      ...X,
      content: f,
      disabled: w,
      openDelay: g,
      surface: _ ?? "default",
      children: G$t("div", {
        children: ie
      })
    });
  }, e[25] = n, e[26] = i, e[27] = T, e[28] = A, e[29] = P, e[30] = f, e[31] = w, e[32] = g, e[33] = _, e[34] = M, e[35] = G) : G = e[35];
  let Y;
  e[36] === Symbol.for("react.memo_cache_sentinel") ? (Y = yn(Nrt), e[36] = Y) : Y = e[36];
  let Q;
  return e[37] !== S || e[38] !== y || e[39] !== U || e[40] !== j || e[41] !== W || e[42] !== $ || e[43] !== r || e[44] !== s || e[45] !== c || e[46] !== z || e[47] !== K || e[48] !== G || e[49] !== b ? (Q = G$t(Rka, {
    ...s,
    ref: c,
    closeOnClick: S,
    "data-component": "menu-row",
    "data-has-description": z,
    "data-priority": K,
    disabled: y,
    label: r,
    onAuxClick: U,
    onAuxClickCapture: j,
    onClick: W,
    onMouseDown: $,
    render: G,
    value: b,
    ...Y
  }), e[37] = S, e[38] = y, e[39] = U, e[40] = j, e[41] = W, e[42] = $, e[43] = r, e[44] = s, e[45] = c, e[46] = z, e[47] = K, e[48] = G, e[49] = b, e[50] = Q) : Q = e[50], Q;
}
var j0a,
  OnS = L({
    "menu-radio-items.js"() {
      "use strict";

      E(), Za(), e0t(), Lrt(), Gtp(), VJ1(), QJ1(), j0a = PnS("check");
    }
  });
function $0a(t) {
  return Array.isArray(t) ? t.map(e => $0a(e)).join(",") : t == null ? "" : String(t);
}
var ztp = L({
  "stringifyLocale.js"() {
    E();
  }
});
function cvi(t, e) {
  const n = JSON.stringify({
      locale: $0a(t),
      options: e
    }),
    i = H0a.get(n);
  if (i) return i;
  const r = new Intl.NumberFormat(t, e);
  return H0a.set(n, r), r;
}
function Ort(t, e, n) {
  return t == null ? "" : cvi(e, n).format(t);
}
var H0a,
  Gkn = L({
    "formatNumber.js"() {
      E(), ztp(), H0a = new Map();
    }
  });
function Vtp(t, e, n) {
  return (t - e) * 100 / (n - e);
}
var Ktp = L({
  "valueToPercent.js"() {
    E();
  }
});
import * as Ytp from "./react-runtime/react/esm-index-production.js";
function FnS() {
  const t = Ytp.useContext(i7r);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ProgressRootContext is missing. Progress parts must be placed within <Progress.Root>." : N1(51));
  return t;
}
var i7r,
  Xtp = L({
    "ProgressRootContext.js"() {
      E(), Mk(), i7r = Ytp.createContext(void 0), process.env.NODE_ENV !== "production" && (i7r.displayName = "ProgressRootContext");
    }
  }),
  Qtp,
  Ztp,
  Jtp,
  BnS = L({
    "ProgressRootDataAttributes.js"() {
      E(), Qtp = "data-complete", Ztp = "data-indeterminate", Jtp = "data-progressing";
    }
  }),
  W0a,
  enp = L({
    "stateAttributesMapping.js"() {
      E(), BnS(), W0a = {
        status(t) {
          return t === "progressing" ? {
            [Jtp]: ""
          } : t === "complete" ? {
            [Qtp]: ""
          } : t === "indeterminate" ? {
            [Ztp]: ""
          } : null;
        }
      };
    }
  });
import * as uvi from "./react-runtime/react/esm-index-production.js";
import { jsxs as UnS, jsx as tnp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var qkn,
  G0a = L({
    "ProgressRoot.js"() {
      E(), QHe(), Gkn(), cWe(), Ktp(), Nm(), Xtp(), enp(), qkn = uvi.forwardRef(function (e, n) {
        const {
            format: i,
            getAriaValueText: r,
            locale: s,
            max: o = 100,
            min: a = 0,
            value: l,
            render: c,
            className: u,
            children: d,
            style: h,
            ...p
          } = e,
          [f, g] = uvi.useState();
        let _ = "indeterminate",
          b = null,
          y = null,
          S = "",
          k = "indeterminate progress";
        if (l != null && Number.isFinite(l)) {
          const P = Vtp(l, a, o);
          b = FW(Number.isNaN(P) ? 0 : P, 0, 100), y = FW(l, a, o), _ = y === o ? "complete" : "progressing", S = i ? Ort(y, s, i) : Ort(b / 100, s, {
            style: "percent"
          }), k = S;
        }
        const w = uvi.useMemo(() => ({
            status: _
          }), [_]),
          T = {
            "aria-labelledby": f,
            "aria-valuemax": o,
            "aria-valuemin": a,
            "aria-valuenow": y ?? void 0,
            "aria-valuetext": r ? r(S, l) : k,
            role: "progressbar",
            children: UnS(uvi.Fragment, {
              children: [d, tnp("span", {
                role: "presentation",
                style: J6e,
                children: "x"
              })]
            })
          },
          I = uvi.useMemo(() => ({
            formattedValue: S,
            percentageValue: b,
            setLabelId: g,
            state: w,
            value: l
          }), [S, b, g, w, l]),
          A = Dm("div", e, {
            state: w,
            ref: n,
            props: [T, p],
            stateAttributesMapping: W0a
          });
        return tnp(i7r.Provider, {
          value: I,
          children: A
        });
      }), process.env.NODE_ENV !== "production" && (qkn.displayName = "ProgressRoot");
    }
  });
import * as jnS from "./react-runtime/react/esm-index-production.js";
var q0a,
  $nS = L({
    "ProgressIndicator.js"() {
      E(), Nm(), Xtp(), enp(), q0a = jnS.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = e,
          {
            percentageValue: a,
            state: l
          } = FnS(),
          c = a == null ? {} : {
            insetInlineStart: 0,
            height: "inherit",
            width: `${a}%`
          };
        return Dm("div", e, {
          state: l,
          ref: n,
          props: [{
            style: c
          }, o],
          stateAttributesMapping: W0a
        });
      }), process.env.NODE_ENV !== "production" && (q0a.displayName = "ProgressIndicator");
    }
  });
function nnp(t) {
  let e = 5381;
  for (let n = 0; n < t.length; n++) e = Math.imul(e, 33) ^ t.charCodeAt(n);
  return (e >>> 0).toString(36);
}
var inp = L({
  "hash-string.js"() {
    "use strict";

    E();
  }
});
import { useLayoutEffect as HnS, useEffect as WnS } from "./react-runtime/react/esm-index-production.js";
var zkn,
  r7r = L({
    "use-isomorphic-layout-effect.js"() {
      "use strict";

      E(), zkn = typeof window < "u" ? HnS : WnS;
    }
  });
import { c as GnS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as qnS } from "./react-runtime/react/esm-index-production.js";
function znS({
  enabled: t,
  durationMs: e,
  syncKey: n,
  timestampMs: i
}) {
  if (!t) return;
  const r = e > 0 && n !== void 0 ? parseInt(nnp(n), 36) % e : 0;
  return `-${e > 0 ? (i + r) % e : 0}ms`;
}
function s7r(t) {
  const e = GnS(9),
    {
      enabled: n,
      durationMs: i,
      syncKey: r,
      resyncEpoch: s
    } = t,
    [o, a] = qnS(void 0);
  let l;
  e[0] !== i || e[1] !== n || e[2] !== r ? (l = () => {
    const u = d => {
      const h = znS({
        enabled: n,
        durationMs: i,
        syncKey: r,
        timestampMs: d
      });
      a(p => p === h ? p : h);
    };
    if (!n) {
      a(void 0);
      return;
    }
    return anp.subscribeAndSync(u);
  }, e[0] = i, e[1] = n, e[2] = r, e[3] = l) : l = e[3];
  let c;
  return e[4] !== i || e[5] !== n || e[6] !== s || e[7] !== r ? (c = [n, i, r, s], e[4] = i, e[5] = n, e[6] = s, e[7] = r, e[8] = c) : c = e[8], zkn(l, c), o;
}
var rnp,
  snp,
  a0t,
  onp,
  anp,
  z0a = L({
    "use-animation-sync-delay.js"() {
      "use strict";

      E(), inp(), r7r(), rnp = Object.defineProperty, snp = (t, e, n) => e in t ? rnp(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, a0t = (t, e, n) => snp(t, typeof e != "symbol" ? e + "" : e, n), onp = class {
        constructor() {
          a0t(this, "subscribers", new Set()), a0t(this, "removeGlobalSyncListeners"), a0t(this, "sharedTimestampMs"), a0t(this, "pendingResyncFrame"), a0t(this, "emitCurrentSync", () => {
            this.emitSharedSync(this.getSharedTimestampMs());
          }), a0t(this, "scheduleResync", () => {
            if (this.pendingResyncFrame === void 0) {
              if (typeof requestAnimationFrame != "function") {
                this.emitCurrentSync();
                return;
              }
              this.pendingResyncFrame = requestAnimationFrame(() => {
                this.pendingResyncFrame = void 0, this.emitCurrentSync();
              });
            }
          }), a0t(this, "handleVisibilityChange", () => {
            document.visibilityState === "visible" && this.scheduleResync();
          });
        }
        getSharedTimestampMs() {
          return this.sharedTimestampMs !== void 0 ? this.sharedTimestampMs : (this.sharedTimestampMs = Date.now(), queueMicrotask(() => {
            this.sharedTimestampMs = void 0;
          }), this.sharedTimestampMs);
        }
        subscribeAndSync(t) {
          return this.ensureGlobalSyncListeners(), this.subscribers.add(t), t(this.getSharedTimestampMs()), () => {
            this.subscribers.delete(t), this.subscribers.size === 0 && this.removeGlobalSyncListeners?.();
          };
        }
        emitSharedSync(t) {
          this.subscribers.forEach(e => {
            e(t);
          });
        }
        cancelPendingResync() {
          this.pendingResyncFrame !== void 0 && (cancelAnimationFrame(this.pendingResyncFrame), this.pendingResyncFrame = void 0);
        }
        ensureGlobalSyncListeners() {
          this.removeGlobalSyncListeners !== void 0 || typeof window > "u" || typeof document > "u" || (window.addEventListener("pageshow", this.scheduleResync), document.addEventListener("visibilitychange", this.handleVisibilityChange), this.removeGlobalSyncListeners = () => {
            window.removeEventListener("pageshow", this.scheduleResync), document.removeEventListener("visibilitychange", this.handleVisibilityChange), this.cancelPendingResync(), this.removeGlobalSyncListeners = void 0;
          });
        }
      }, anp = new onp();
    }
  });
import { useSyncExternalStore as VnS } from "./react-runtime/react/esm-index-production.js";
function KnS(t) {
  if (typeof document > "u") return () => {};
  const e = document;
  return e.addEventListener("visibilitychange", t), () => {
    e.removeEventListener("visibilitychange", t);
  };
}
function YnS() {
  return typeof document > "u" ? !1 : document.hidden;
}
function XnS() {
  return !1;
}
function o7r() {
  return VnS(KnS, YnS, XnS);
}
var V0a = L({
  "use-document-hidden.js"() {
    "use strict";

    E();
  }
});
function lnp({
  style: t,
  enabled: e,
  durationMs: n,
  syncDelay: i,
  durationVarName: r,
  delayVarName: s
}) {
  const o = {
    ...(t ?? {}),
    [r]: `${n}ms`
  };
  return !e || i === void 0 ? o : {
    ...o,
    [s]: i
  };
}
var QnS = L({
  "shared-animation-sync-style.js"() {
    "use strict";

    E();
  }
});
import { jsx as l0t, jsxs as ZnS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as a7r } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cnp(t) {
  const e = a7r(51),
    {
      fillStyle: n,
      indeterminate: i,
      paused: r,
      size: s,
      trackStyle: o,
      value: a
    } = t,
    c = Y0a * (i ? dnp : a);
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "ui-3nfvp2 ui-2lah0s"
    },
    2: {
      className: "ui-3nfvp2 ui-2lah0s ui-138fvbv ui-1aquc0h ui-lmf4m6 ui-1esw782 ui-a4qsjk ui-pvocbt ui-1so62im ui-19w4fkz"
    },
    1: {
      className: "ui-3nfvp2 ui-2lah0s ui-orstpt"
    },
    3: {
      className: "ui-3nfvp2 ui-2lah0s ui-138fvbv ui-1aquc0h ui-lmf4m6 ui-1esw782 ui-a4qsjk ui-pvocbt ui-1so62im ui-19w4fkz ui-orstpt"
    }
  }, e[0] = u) : u = e[0];
  const d = u[!!i << 1 | !!r << 0];
  let h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U;
  if (e[1] !== c || e[2] !== n || e[3] !== s || e[4] !== o || e[5] !== d.className || e[6] !== d.style) {
    const W = yn(K0a.track, o);
    h = yn(K0a.fill, n), S = "true", k = d.className, w = d.style, p = s + Q0a, f = s + Q0a, g = "0 0 16 16", _ = "none", b = "true";
    const z = pi("ui-progress-ring-track", W.className);
    e[25] !== z || e[26] !== W ? (y = l0t("circle", {
      cx: "8",
      cy: "8",
      r: l7r,
      stroke: "currentColor",
      strokeWidth: X0a,
      className: z,
      style: W.style,
      fill: "none"
    }), e[25] = z, e[26] = W, e[27] = y) : y = e[27], T = "8", I = "8", A = l7r, P = "currentColor", M = X0a, N = `${c} ${Y0a - c}`, O = "round", U = pi("ui-progress-ring-fill", h.className), e[1] = c, e[2] = n, e[3] = s, e[4] = o, e[5] = d.className, e[6] = d.style, e[7] = h, e[8] = p, e[9] = f, e[10] = g, e[11] = _, e[12] = b, e[13] = y, e[14] = S, e[15] = k, e[16] = w, e[17] = T, e[18] = I, e[19] = A, e[20] = P, e[21] = M, e[22] = N, e[23] = O, e[24] = U;
  } else h = e[7], p = e[8], f = e[9], g = e[10], _ = e[11], b = e[12], y = e[13], S = e[14], k = e[15], w = e[16], T = e[17], I = e[18], A = e[19], P = e[20], M = e[21], N = e[22], O = e[23], U = e[24];
  let j;
  e[28] !== h.style || e[29] !== T || e[30] !== I || e[31] !== A || e[32] !== P || e[33] !== M || e[34] !== N || e[35] !== O || e[36] !== U ? (j = l0t("circle", {
    cx: T,
    cy: I,
    r: A,
    stroke: P,
    strokeWidth: M,
    strokeDasharray: N,
    strokeLinecap: O,
    className: U,
    fill: "none",
    style: h.style
  }), e[28] = h.style, e[29] = T, e[30] = I, e[31] = A, e[32] = P, e[33] = M, e[34] = N, e[35] = O, e[36] = U, e[37] = j) : j = e[37];
  let $;
  e[38] !== p || e[39] !== f || e[40] !== g || e[41] !== _ || e[42] !== b || e[43] !== y || e[44] !== j ? ($ = ZnS("svg", {
    width: p,
    height: f,
    viewBox: g,
    fill: _,
    "aria-hidden": b,
    children: [y, j]
  }), e[38] = p, e[39] = f, e[40] = g, e[41] = _, e[42] = b, e[43] = y, e[44] = j, e[45] = $) : $ = e[45];
  let H;
  return e[46] !== S || e[47] !== k || e[48] !== w || e[49] !== $ ? (H = l0t("span", {
    "aria-hidden": S,
    className: k,
    style: w,
    children: $
  }), e[46] = S, e[47] = k, e[48] = w, e[49] = $, e[50] = H) : H = e[50], H;
}