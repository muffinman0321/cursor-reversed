function v8f(e) {
  const {
      render: t,
      className: n,
      style: i,
      refs: r = ZU,
      props: s = ZU,
      state: o = BE,
      stateAttributesMapping: a,
      highlightedIndex: c,
      onHighlightedIndexChange: l,
      orientation: u,
      grid: h,
      loopFocus: p,
      onLoop: g,
      enableHomeAndEndKeys: f,
      onMapChange: v,
      stopEventPropagation: b = !0,
      rootRef: y,
      disabledIndices: w,
      modifierKeys: E,
      highlightItemOnHover: x = !1,
      tag: A = "div",
      ...M
    } = e,
    D = IM(),
    {
      props: L,
      highlightedIndex: O,
      onHighlightedIndexChange: F,
      elementsRef: H,
      onMapChange: B,
      relayKeyboardEvent: G
    } = h8f({
      grid: h,
      loopFocus: p,
      onLoop: g,
      orientation: u,
      highlightedIndex: c,
      onHighlightedIndexChange: l,
      rootRef: y,
      stopEventPropagation: b,
      enableHomeAndEndKeys: f,
      direction: D,
      disabledIndices: w,
      modifierKeys: E
    }),
    j = pp(A, e, {
      state: o,
      ref: r,
      props: [L, ...s, M],
      stateAttributesMapping: a
    }),
    q = f8f.useMemo(() => ({
      highlightedIndex: O,
      onHighlightedIndexChange: F,
      highlightItemOnHover: x,
      relayKeyboardEvent: G
    }), [O, F, x, G]);
  return nZl(oIi.Provider, {
    value: q,
    children: nZl(u1n, {
      elementsRef: H,
      onMapChange: z => {
        v?.(z), B(z);
      },
      children: j
    })
  });
}
var _8f = W({
    "CompositeRoot.js"() {
      I(), e0(), d1n(), g8f(), oCn(), mp(), JU();
    }
  }),
  iZl,
  b8f = W({
    "RadioGroup.types.js"() {
      "use strict";

      I(), iZl = "md";
    }
  });
import { jsx as pxn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rZl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import "./react-runtime/react/esm-index-production.js";
function y8f(e) {
  const t = rZl(11),
    {
      interactive: n,
      size: i,
      variant: r
    } = e;
  let s;
  t[0] !== i ? (s = Pn(ALs.root, ALs[i]), t[0] = i, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] !== i || t[3] !== r ? (a = Pn(xLs.root, xLs[i], sZl[r]), t[2] = i, t[3] = r, t[4] = a) : a = t[4];
  let c;
  t[5] !== o || t[6] !== n ? (c = n ? pxn(ILs, {
    keepMounted: !0,
    ...o
  }) : pxn("span", {
    ...o
  }), t[5] = o, t[6] = n, t[7] = c) : c = t[7];
  let l;
  return t[8] !== a || t[9] !== c ? (l = pxn("span", {
    "aria-hidden": "true",
    ...a,
    children: c
  }), t[8] = a, t[9] = c, t[10] = l) : l = t[10], l;
}
function sFi(e) {
  const t = rZl(10),
    {
      checked: n,
      disabled: i,
      size: r,
      variant: s
    } = e,
    o = r === void 0 ? iZl : r,
    a = s === void 0 ? "primary" : s,
    c = n || void 0,
    l = i || void 0;
  let u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-xymvpz ui-47corl ui--default-marker"
  }, t[0] = u) : u = t[0];
  let h;
  t[1] !== o || t[2] !== a ? (h = pxn(y8f, {
    interactive: !1,
    size: o,
    variant: a
  }), t[1] = o, t[2] = a, t[3] = h) : h = t[3];
  let p;
  return t[4] !== o || t[5] !== c || t[6] !== l || t[7] !== h || t[8] !== a ? (p = pxn("span", {
    "aria-hidden": "true",
    "data-component": "radio",
    "data-size": o,
    "data-variant": a,
    "data-checked": c,
    "data-disabled": l,
    ...u,
    children: h
  }), t[4] = o, t[5] = c, t[6] = l, t[7] = h, t[8] = a, t[9] = p) : p = t[9], p;
}
var xLs,
  sZl,
  ALs,
  oFi = W({
    "RadioGroup.js"() {
      "use strict";

      I(), Ac(), b8f(), d8f(), xLs = {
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
      }, sZl = {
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
      }, ALs = {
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
import { jsx as byt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as S8f } from "./react-runtime/react/esm-compiler-runtime-production.js";
function oZl(e) {
  const t = S8f(6),
    {
      checked: n,
      disabled: i
    } = e,
    r = n || void 0,
    s = i || void 0;
  let o;
  t[0] !== n ? (o = n ? byt(ki, {
    color: "primary",
    name: "check"
  }) : null, t[0] = n, t[1] = o) : o = t[1];
  let a;
  return t[2] !== r || t[3] !== s || t[4] !== o ? (a = byt("span", {
    "aria-hidden": "true",
    "data-checked": r,
    "data-component": "menu-check-indicator",
    "data-disabled": s,
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k",
    children: o
  }), t[2] = r, t[3] = s, t[4] = o, t[5] = a) : a = t[5], a;
}
function k8f(e, t, n) {
  switch (e) {
    case "checkbox":
      return byt(_1e, {
        checked: t,
        disabled: n
      });
    case "check":
      return byt(oZl, {
        checked: t,
        disabled: n
      });
    case "switch":
      return byt(tFi, {
        checked: t,
        disabled: n,
        size: "sm"
      });
    default:
      return e;
  }
}
function w8f(e, t, n) {
  switch (e) {
    case "radio":
      return byt(sFi, {
        checked: t,
        disabled: n
      });
    case "check":
      return byt(oZl, {
        checked: t,
        disabled: n
      });
    default:
      return e;
  }
}
function aZl({
  indicatorPosition: e,
  indicator: t,
  leading: n,
  trailing: i
}) {
  return e === "trailing" ? {
    leading: n,
    trailing: t
  } : {
    leading: t,
    trailing: i
  };
}
var cZl = W({
  "menu-selection-indicator.js"() {
    "use strict";

    I(), ip(), dxn(), qse(), oFi();
  }
});
import { jsx as yyt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lZl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as C8f, use as T8f } from "./react-runtime/react/esm-index-production.js";
function E8f(e) {
  const t = lZl(12),
    {
      children: n,
      value: i,
      defaultValue: r,
      disabled: s,
      indicator: o,
      "aria-label": a,
      "aria-labelledby": c,
      onValueChange: l,
      ref: u
    } = e,
    h = o === void 0 ? "check" : o;
  let p;
  t[0] !== a || t[1] !== c || t[2] !== n || t[3] !== r || t[4] !== s || t[5] !== l || t[6] !== u || t[7] !== i ? (p = yyt(yPs, {
    ref: u,
    "aria-label": a,
    "aria-labelledby": c,
    defaultValue: r,
    disabled: s,
    onValueChange: l,
    value: i,
    children: n
  }), t[0] = a, t[1] = c, t[2] = n, t[3] = r, t[4] = s, t[5] = l, t[6] = u, t[7] = i, t[8] = p) : p = t[8];
  let g;
  return t[9] !== h || t[10] !== p ? (g = yyt(RLs, {
    value: h,
    children: p
  }), t[9] = h, t[10] = p, t[11] = g) : g = t[11], g;
}
function I8f(e) {
  return e.indicatorPosition === "leading" ? {
    indicatorPosition: "leading",
    trailing: e.trailing
  } : {
    indicatorPosition: "trailing",
    leading: e.leading
  };
}
function x8f(e) {
  const t = lZl(51);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y;
  if (t[0] !== e) {
    const {
      children: ee,
      value: ne,
      disabled: oe,
      closeOnSelect: ce,
      description: le,
      priority: ue,
      label: de,
      tooltip: pe,
      tooltipDisabled: fe,
      tooltipOpenDelay: me,
      tooltipSurface: Ce,
      ref: ye,
      onAuxClick: ke,
      onAuxClickCapture: Re,
      onMouseDown: Ne,
      leading: Ke,
      trailing: qe,
      indicatorPosition: je,
      ...it
    } = e;
    n = ee, y = ne, u = oe, h = ce, i = le, p = ue, r = de, f = pe, g = fe, v = me, b = Ce, l = ye, o = ke, a = Re, c = Ne, s = it, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b, t[16] = y;
  } else n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15], y = t[16];
  const w = u === void 0 ? !1 : u,
    E = h === void 0 ? !1 : h,
    x = p === void 0 ? "primary" : p,
    A = g === void 0 ? !1 : g,
    M = T8f(RLs);
  let D;
  t[17] !== e ? (D = I8f(e), t[17] = e, t[18] = D) : D = t[18];
  const {
    indicatorPosition: L,
    leading: O,
    trailing: F
  } = D;
  let H;
  t[19] !== o || t[20] !== a || t[21] !== c ? (H = {
    onAuxClick: o,
    onAuxClickCapture: a,
    onMouseDown: c
  }, t[19] = o, t[20] = a, t[21] = c, t[22] = H) : H = t[22];
  const {
    allowActivation: B,
    handleAuxClick: G,
    handleAuxClickCapture: j,
    handleMouseDown: q
  } = UOi("RadioItem", H);
  let z;
  t[23] !== B ? (z = ee => {
    B(ee.currentTarget.ownerDocument) || ee.preventBaseUIHandler();
  }, t[23] = B, t[24] = z) : z = t[24];
  const Y = z,
    Z = i != null || void 0,
    X = x === "tertiary" ? x : void 0;
  let K;
  t[25] !== n || t[26] !== i || t[27] !== M || t[28] !== L || t[29] !== O || t[30] !== f || t[31] !== A || t[32] !== v || t[33] !== b || t[34] !== F ? (K = (ee, ne) => {
    const oe = aZl({
        indicatorPosition: L,
        indicator: w8f(M, ne.checked, ne.disabled),
        leading: O,
        trailing: F
      }),
      ce = yyt(hPe, {
        leading: oe.leading,
        trailing: oe.trailing,
        description: i,
        children: n
      });
    return f == null ? yyt("div", {
      ...ee,
      children: ce
    }) : yyt(rxn, {
      ...ee,
      content: f,
      disabled: A,
      openDelay: v,
      surface: b ?? "default",
      children: yyt("div", {
        children: ce
      })
    });
  }, t[25] = n, t[26] = i, t[27] = M, t[28] = L, t[29] = O, t[30] = f, t[31] = A, t[32] = v, t[33] = b, t[34] = F, t[35] = K) : K = t[35];
  let Q;
  t[36] === Symbol.for("react.memo_cache_sentinel") ? (Q = Pn(Y4e), t[36] = Q) : Q = t[36];
  let te;
  return t[37] !== E || t[38] !== w || t[39] !== G || t[40] !== j || t[41] !== Y || t[42] !== q || t[43] !== r || t[44] !== s || t[45] !== l || t[46] !== Z || t[47] !== X || t[48] !== K || t[49] !== y ? (te = yyt(kPs, {
    ...s,
    ref: l,
    closeOnClick: E,
    "data-component": "menu-row",
    "data-has-description": Z,
    "data-priority": X,
    disabled: w,
    label: r,
    onAuxClick: G,
    onAuxClickCapture: j,
    onClick: Y,
    onMouseDown: q,
    render: K,
    value: y,
    ...Q
  }), t[37] = E, t[38] = w, t[39] = G, t[40] = j, t[41] = Y, t[42] = q, t[43] = r, t[44] = s, t[45] = l, t[46] = Z, t[47] = X, t[48] = K, t[49] = y, t[50] = te) : te = t[50], te;
}
var RLs,
  A8f = W({
    "menu-radio-items.js"() {
      "use strict";

      I(), Ac(), PQe(), myt(), cZl(), W6f(), q6f(), RLs = C8f("check");
    }
  });
function MLs(e) {
  return Array.isArray(e) ? e.map(t => MLs(t)).join(",") : e == null ? "" : String(e);
}
var uZl = W({
  "stringifyLocale.js"() {
    I();
  }
});
function mxn(e, t) {
  const n = JSON.stringify({
      locale: MLs(e),
      options: t
    }),
    i = DLs.get(n);
  if (i) return i;
  const r = new Intl.NumberFormat(e, t);
  return DLs.set(n, r), r;
}
function D8t(e, t, n) {
  return e == null ? "" : mxn(t, n).format(e);
}
var DLs,
  gxn = W({
    "formatNumber.js"() {
      I(), uZl(), DLs = new Map();
    }
  });
function R8f(e, t, n) {
  return (e - t) * 100 / (n - t);
}
var M8f = W({
  "valueToPercent.js"() {
    I();
  }
});
import * as dZl from "./react-runtime/react/esm-index-production.js";
function D8f() {
  const e = dZl.useContext(aFi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: ProgressRootContext is missing. Progress parts must be placed within <Progress.Root>." : G_(51));
  return e;
}
var aFi,
  hZl = W({
    "ProgressRootContext.js"() {
      I(), Ey(), aFi = dZl.createContext(void 0), process.env.NODE_ENV !== "production" && (aFi.displayName = "ProgressRootContext");
    }
  }),
  pZl,
  mZl,
  gZl,
  P8f = W({
    "ProgressRootDataAttributes.js"() {
      I(), pZl = "data-complete", mZl = "data-indeterminate", gZl = "data-progressing";
    }
  }),
  PLs,
  fZl = W({
    "stateAttributesMapping.js"() {
      I(), P8f(), PLs = {
        status(e) {
          return e === "progressing" ? {
            [gZl]: ""
          } : e === "complete" ? {
            [pZl]: ""
          } : e === "indeterminate" ? {
            [mZl]: ""
          } : null;
        }
      };
    }
  });
import * as fxn from "./react-runtime/react/esm-index-production.js";
import { jsxs as L8f, jsx as vZl } from "./react-runtime/react/esm-jsx-runtime-production.js";
var P8t,
  LLs = W({
    "ProgressRoot.js"() {
      I(), AZe(), gxn(), RRi(), M8f(), mp(), hZl(), fZl(), P8t = fxn.forwardRef(function (t, n) {
        const {
            format: i,
            getAriaValueText: r,
            locale: s,
            max: o = 100,
            min: a = 0,
            value: c,
            render: l,
            className: u,
            children: h,
            style: p,
            ...g
          } = t,
          [f, v] = fxn.useState();
        let b = "indeterminate",
          y = null,
          w = null,
          E = "",
          x = "indeterminate progress";
        if (c != null && Number.isFinite(c)) {
          const O = R8f(c, a, o);
          y = o4e(Number.isNaN(O) ? 0 : O, 0, 100), w = o4e(c, a, o), b = w === o ? "complete" : "progressing", E = i ? D8t(w, s, i) : D8t(y / 100, s, {
            style: "percent"
          }), x = E;
        }
        const A = fxn.useMemo(() => ({
            status: b
          }), [b]),
          M = {
            "aria-labelledby": f,
            "aria-valuemax": o,
            "aria-valuemin": a,
            "aria-valuenow": w ?? void 0,
            "aria-valuetext": r ? r(E, c) : x,
            role: "progressbar",
            children: L8f(fxn.Fragment, {
              children: [h, vZl("span", {
                role: "presentation",
                style: xZe,
                children: "x"
              })]
            })
          },
          D = fxn.useMemo(() => ({
            formattedValue: E,
            percentageValue: y,
            setLabelId: v,
            state: A,
            value: c
          }), [E, y, v, A, c]),
          L = pp("div", t, {
            state: A,
            ref: n,
            props: [M, g],
            stateAttributesMapping: PLs
          });
        return vZl(aFi.Provider, {
          value: D,
          children: L
        });
      }), process.env.NODE_ENV !== "production" && (P8t.displayName = "ProgressRoot");
    }
  });
import * as N8f from "./react-runtime/react/esm-index-production.js";
var NLs,
  O8f = W({
    "ProgressIndicator.js"() {
      I(), mp(), hZl(), fZl(), NLs = N8f.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          {
            percentageValue: a,
            state: c
          } = D8f(),
          l = a == null ? {} : {
            insetInlineStart: 0,
            height: "inherit",
            width: `${a}%`
          };
        return pp("div", t, {
          state: c,
          ref: n,
          props: [{
            style: l
          }, o],
          stateAttributesMapping: PLs
        });
      }), process.env.NODE_ENV !== "production" && (NLs.displayName = "ProgressIndicator");
    }
  });
function _Zl(e) {
  let t = 5381;
  for (let n = 0; n < e.length; n++) t = Math.imul(t, 33) ^ e.charCodeAt(n);
  return (t >>> 0).toString(36);
}
var bZl = W({
  "hash-string.js"() {
    "use strict";

    I();
  }
});
import { useLayoutEffect as F8f, useEffect as B8f } from "./react-runtime/react/esm-index-production.js";
var cFi,
  yZl = W({
    "use-isomorphic-layout-effect.js"() {
      "use strict";

      I(), cFi = typeof window < "u" ? F8f : B8f;
    }
  });
import { c as U8f } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as $8f } from "./react-runtime/react/esm-index-production.js";
function H8f({
  enabled: e,
  durationMs: t,
  syncKey: n,
  timestampMs: i
}) {
  if (!e) return;
  const r = t > 0 && n !== void 0 ? parseInt(_Zl(n), 36) % t : 0;
  return `-${t > 0 ? (i + r) % t : 0}ms`;
}
function OLs(e) {
  const t = U8f(9),
    {
      enabled: n,
      durationMs: i,
      syncKey: r,
      resyncEpoch: s
    } = e,
    [o, a] = $8f(void 0);
  let c;
  t[0] !== i || t[1] !== n || t[2] !== r ? (c = () => {
    const u = h => {
      const p = H8f({
        enabled: n,
        durationMs: i,
        syncKey: r,
        timestampMs: h
      });
      a(g => g === p ? g : p);
    };
    if (!n) {
      a(void 0);
      return;
    }
    return CZl.subscribeAndSync(u);
  }, t[0] = i, t[1] = n, t[2] = r, t[3] = c) : c = t[3];
  let l;
  return t[4] !== i || t[5] !== n || t[6] !== s || t[7] !== r ? (l = [n, i, r, s], t[4] = i, t[5] = n, t[6] = s, t[7] = r, t[8] = l) : l = t[8], cFi(c, l), o;
}
var SZl,
  kZl,
  UQe,
  wZl,
  CZl,
  TZl = W({
    "use-animation-sync-delay.js"() {
      "use strict";

      I(), bZl(), yZl(), SZl = Object.defineProperty, kZl = (e, t, n) => t in e ? SZl(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, UQe = (e, t, n) => kZl(e, typeof t != "symbol" ? t + "" : t, n), wZl = class {
        constructor() {
          UQe(this, "subscribers", new Set()), UQe(this, "removeGlobalSyncListeners"), UQe(this, "sharedTimestampMs"), UQe(this, "pendingResyncFrame"), UQe(this, "emitCurrentSync", () => {
            this.emitSharedSync(this.getSharedTimestampMs());
          }), UQe(this, "scheduleResync", () => {
            if (this.pendingResyncFrame === void 0) {
              if (typeof requestAnimationFrame != "function") {
                this.emitCurrentSync();
                return;
              }
              this.pendingResyncFrame = requestAnimationFrame(() => {
                this.pendingResyncFrame = void 0, this.emitCurrentSync();
              });
            }
          }), UQe(this, "handleVisibilityChange", () => {
            document.visibilityState === "visible" && this.scheduleResync();
          });
        }
        getSharedTimestampMs() {
          return this.sharedTimestampMs !== void 0 ? this.sharedTimestampMs : (this.sharedTimestampMs = Date.now(), queueMicrotask(() => {
            this.sharedTimestampMs = void 0;
          }), this.sharedTimestampMs);
        }
        subscribeAndSync(e) {
          return this.ensureGlobalSyncListeners(), this.subscribers.add(e), e(this.getSharedTimestampMs()), () => {
            this.subscribers.delete(e), this.subscribers.size === 0 && this.removeGlobalSyncListeners?.();
          };
        }
        emitSharedSync(e) {
          this.subscribers.forEach(t => {
            t(e);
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
      }, CZl = new wZl();
    }
  });
import { useSyncExternalStore as W8f } from "./react-runtime/react/esm-index-production.js";
function G8f(e) {
  if (typeof document > "u") return () => {};
  const t = document;
  return t.addEventListener("visibilitychange", e), () => {
    t.removeEventListener("visibilitychange", e);
  };
}
function j8f() {
  return typeof document > "u" ? !1 : document.hidden;
}
function V8f() {
  return !1;
}
function FLs() {
  return W8f(G8f, j8f, V8f);
}
var EZl = W({
  "use-document-hidden.js"() {
    "use strict";

    I();
  }
});
function IZl({
  style: e,
  enabled: t,
  durationMs: n,
  syncDelay: i,
  durationVarName: r,
  delayVarName: s
}) {
  const o = {
    ...(e ?? {}),
    [r]: `${n}ms`
  };
  return !t || i === void 0 ? o : {
    ...o,
    [s]: i
  };
}
var q8f = W({
  "shared-animation-sync-style.js"() {
    "use strict";

    I();
  }
});
import { jsx as $Qe, jsxs as z8f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lFi } from "./react-runtime/react/esm-compiler-runtime-production.js";
function xZl(e) {
  const t = lFi(51),
    {
      fillStyle: n,
      indeterminate: i,
      paused: r,
      size: s,
      trackStyle: o,
      value: a
    } = e,
    l = ULs * (i ? AZl : a);
  let u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = {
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
  }, t[0] = u) : u = t[0];
  const h = u[!!i << 1 | !!r << 0];
  let p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G;
  if (t[1] !== l || t[2] !== n || t[3] !== s || t[4] !== o || t[5] !== h.className || t[6] !== h.style) {
    const Y = Pn(BLs.track, o);
    p = Pn(BLs.fill, n), E = "true", x = h.className, A = h.style, g = s + HLs, f = s + HLs, v = "0 0 16 16", b = "none", y = "true";
    const Z = ri("ui-progress-ring-track", Y.className);
    t[25] !== Z || t[26] !== Y ? (w = $Qe("circle", {
      cx: "8",
      cy: "8",
      r: uFi,
      stroke: "currentColor",
      strokeWidth: $Ls,
      className: Z,
      style: Y.style,
      fill: "none"
    }), t[25] = Z, t[26] = Y, t[27] = w) : w = t[27], M = "8", D = "8", L = uFi, O = "currentColor", F = $Ls, H = `${l} ${ULs - l}`, B = "round", G = ri("ui-progress-ring-fill", p.className), t[1] = l, t[2] = n, t[3] = s, t[4] = o, t[5] = h.className, t[6] = h.style, t[7] = p, t[8] = g, t[9] = f, t[10] = v, t[11] = b, t[12] = y, t[13] = w, t[14] = E, t[15] = x, t[16] = A, t[17] = M, t[18] = D, t[19] = L, t[20] = O, t[21] = F, t[22] = H, t[23] = B, t[24] = G;
  } else p = t[7], g = t[8], f = t[9], v = t[10], b = t[11], y = t[12], w = t[13], E = t[14], x = t[15], A = t[16], M = t[17], D = t[18], L = t[19], O = t[20], F = t[21], H = t[22], B = t[23], G = t[24];
  let j;
  t[28] !== p.style || t[29] !== M || t[30] !== D || t[31] !== L || t[32] !== O || t[33] !== F || t[34] !== H || t[35] !== B || t[36] !== G ? (j = $Qe("circle", {
    cx: M,
    cy: D,
    r: L,
    stroke: O,
    strokeWidth: F,
    strokeDasharray: H,
    strokeLinecap: B,
    className: G,
    fill: "none",
    style: p.style
  }), t[28] = p.style, t[29] = M, t[30] = D, t[31] = L, t[32] = O, t[33] = F, t[34] = H, t[35] = B, t[36] = G, t[37] = j) : j = t[37];
  let q;
  t[38] !== g || t[39] !== f || t[40] !== v || t[41] !== b || t[42] !== y || t[43] !== w || t[44] !== j ? (q = z8f("svg", {
    width: g,
    height: f,
    viewBox: v,
    fill: b,
    "aria-hidden": y,
    children: [w, j]
  }), t[38] = g, t[39] = f, t[40] = v, t[41] = b, t[42] = y, t[43] = w, t[44] = j, t[45] = q) : q = t[45];
  let z;
  return t[46] !== E || t[47] !== x || t[48] !== A || t[49] !== q ? (z = $Qe("span", {
    "aria-hidden": E,
    className: x,
    style: A,
    children: q
  }), t[46] = E, t[47] = x, t[48] = A, t[49] = q, t[50] = z) : z = t[50], z;
}
function K8f(e) {
  const t = lFi(42);
  let n, i, r, s, o, a, c;
  t[0] !== e ? ({
    value: o,
    size: a,
    indeterminate: c,
    style: s,
    className: n,
    ref: i,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7]);
  const l = o === void 0 ? 0 : o,
    u = a === void 0 ? 14 : a,
    h = c === void 0 ? !1 : c,
    p = Math.min(1, Math.max(0, l)),
    g = FLs(),
    f = h && g;
  let v, b, y, w, E, x, A;
  t[8] !== p || t[9] !== n || t[10] !== h || t[11] !== f || t[12] !== i || t[13] !== r ? (b = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, v = P8t, y = i, w = r, t[21] !== p || t[22] !== h ? (E = h ? null : Math.round(p * 100), t[21] = p, t[22] = h, t[23] = E) : E = t[23], x = h || void 0, A = ri("ui-progress", b.className, "ui-progress-ring", h && "ui-progress-indeterminate", f && "ui-progress-paused", n), t[8] = p, t[9] = n, t[10] = h, t[11] = f, t[12] = i, t[13] = r, t[14] = v, t[15] = b, t[16] = y, t[17] = w, t[18] = E, t[19] = x, t[20] = A) : (v = t[14], b = t[15], y = t[16], w = t[17], E = t[18], x = t[19], A = t[20]);
  let M;
  t[24] !== b.style || t[25] !== u || t[26] !== s ? (M = {
    ...b.style,
    ...s,
    width: u,
    height: u
  }, t[24] = b.style, t[25] = u, t[26] = s, t[27] = M) : M = t[27];
  let D;
  t[28] !== p || t[29] !== h || t[30] !== f || t[31] !== u ? (D = $Qe(xZl, {
    indeterminate: h,
    paused: f,
    size: u,
    value: p
  }), t[28] = p, t[29] = h, t[30] = f, t[31] = u, t[32] = D) : D = t[32];
  let L;
  return t[33] !== v || t[34] !== D || t[35] !== y || t[36] !== w || t[37] !== E || t[38] !== x || t[39] !== A || t[40] !== M ? (L = $Qe(v, {
    ref: y,
    ...w,
    value: E,
    "aria-busy": x,
    className: A,
    style: M,
    children: D
  }), t[33] = v, t[34] = D, t[35] = y, t[36] = w, t[37] = E, t[38] = x, t[39] = A, t[40] = M, t[41] = L) : L = t[41], L;
}
function kde(e) {
  const t = lFi(26),
    {
      value: n,
      size: i,
      indeterminate: r,
      trackStyle: s,
      fillStyle: o
    } = e,
    a = n === void 0 ? 0 : n,
    c = i === void 0 ? 14 : i,
    l = r === void 0 ? !1 : r,
    u = Math.min(1, Math.max(0, a)),
    h = typeof c == "number" ? c : WLs[c],
    p = FLs(),
    g = l && p;
  let f;
  t[0] !== l ? (f = {
    enabled: l,
    durationMs: vxn
  }, t[0] = l, t[1] = f) : f = t[1];
  const v = OLs(f);
  let b;
  t[2] !== l || t[3] !== v ? (b = IZl({
    enabled: l,
    durationMs: vxn,
    syncDelay: v,
    durationVarName: "--cursor-spinner-sync-duration",
    delayVarName: "--cursor-spinner-sync-delay"
  }), t[2] = l, t[3] = v, t[4] = b) : b = t[4];
  const y = b;
  let w, E, x;
  t[5] !== l || t[6] !== g ? (w = {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s"
  }, E = "true", x = ri("ui-progress", w.className, "ui-progress-ring", l && "ui-progress-indeterminate", g && "ui-progress-paused"), t[5] = l, t[6] = g, t[7] = w, t[8] = E, t[9] = x) : (w = t[7], E = t[8], x = t[9]);
  let A;
  t[10] !== w.style || t[11] !== h || t[12] !== y ? (A = {
    ...w.style,
    ...y,
    width: h,
    height: h
  }, t[10] = w.style, t[11] = h, t[12] = y, t[13] = A) : A = t[13];
  let M;
  t[14] !== u || t[15] !== o || t[16] !== l || t[17] !== g || t[18] !== h || t[19] !== s ? (M = $Qe(xZl, {
    fillStyle: o,
    indeterminate: l,
    paused: g,
    size: h,
    trackStyle: s,
    value: u
  }), t[14] = u, t[15] = o, t[16] = l, t[17] = g, t[18] = h, t[19] = s, t[20] = M) : M = t[20];
  let D;
  return t[21] !== E || t[22] !== x || t[23] !== A || t[24] !== M ? (D = $Qe("span", {
    "aria-hidden": E,
    className: x,
    style: A,
    children: M
  }), t[21] = E, t[22] = x, t[23] = A, t[24] = M, t[25] = D) : D = t[25], D;
}
function Y8f(e) {
  const t = lFi(22);
  let n, i, r, s, o, a, c;
  if (t[0] !== e) {
    const {
      value: w,
      size: E,
      indeterminate: x,
      className: A,
      style: M,
      ref: D,
      variant: L,
      color: O,
      ...F
    } = e;
    o = w, a = E, c = x, n = A, s = M, i = D, r = F, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c;
  } else n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7];
  const l = o === void 0 ? 0 : o,
    u = a === void 0 ? "sm" : a,
    h = c === void 0 ? !1 : c;
  let p;
  t[8] !== h ? (p = {
    enabled: h,
    durationMs: vxn
  }, t[8] = h, t[9] = p) : p = t[9];
  const g = OLs(p);
  let f;
  t[10] !== h || t[11] !== g || t[12] !== s ? (f = IZl({
    style: s,
    enabled: h,
    durationMs: vxn,
    syncDelay: g,
    durationVarName: "--cursor-spinner-sync-duration",
    delayVarName: "--cursor-spinner-sync-delay"
  }), t[10] = h, t[11] = g, t[12] = s, t[13] = f) : f = t[13];
  const v = f,
    b = WLs[u];
  let y;
  return t[14] !== n || t[15] !== h || t[16] !== i || t[17] !== r || t[18] !== v || t[19] !== b || t[20] !== l ? (y = $Qe(K8f, {
    ref: i,
    value: l,
    size: b,
    indeterminate: h,
    className: n,
    style: v,
    ...r
  }), t[14] = n, t[15] = h, t[16] = i, t[17] = r, t[18] = v, t[19] = b, t[20] = l, t[21] = y) : y = t[21], y;
}
var BLs,
  AZl,
  vxn,
  uFi,
  ULs,
  $Ls,
  HLs,
  WLs,
  dFi = W({
    "ProgressRing.js"() {
      "use strict";

      I(), Ac(), TZl(), EZl(), Tf(), q8f(), LLs(), BLs = {
        track: {
          kSiTet: "ui-z5rk10",
          $$css: !0
        },
        fill: {
          kSiTet: "ui-197sbye",
          k1ekBW: "ui-1ib35zr ui-4wkmsb",
          kIyJzY: "ui-1bqoo3p",
          kAMwcw: "ui-6tor67",
          k3aq6I: "ui-9tu13d",
          k3nNDw: "ui-1g0ag68",
          $$css: !0
        }
      }, AZl = .16, vxn = 1e3, uFi = 6, ULs = 2 * Math.PI * uFi, $Ls = 1.5, HLs = 2, WLs = {
        xs: 11,
        sm: 14,
        md: 18,
        lg: 24
      };
    }
  });
import { jsx as _xn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as GLs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as X8f, useRef as Z8f, useLayoutEffect as Q8f } from "./react-runtime/react/esm-index-production.js";
function RZl(e) {
  const t = GLs(6),
    {
      clearHighlight: n
    } = NQe("StatusRow"),
    i = X8f($Oi),
    r = Z8f(null);
  let s, o;
  t[0] !== n || t[1] !== i ? (s = () => {
    const c = r.current;
    return () => {
      c === null || c.ownerDocument.activeElement !== c || (n(), i?.current?.focus({
        preventScroll: !0
      }));
    };
  }, o = [n, i], t[0] = n, t[1] = i, t[2] = s, t[3] = o) : (s = t[2], o = t[3]), Q8f(s, o);
  let a;
  return t[4] !== e ? (a = c => {
    r.current = c, J8f(e, c);
  }, t[4] = e, t[5] = a) : a = t[5], a;
}
function J8f(e, t) {
  typeof e == "function" ? e(t) : e && (e.current = t);
}
function e7f(e) {
  const t = GLs(8),
    {
      children: n,
      description: i,
      ref: r
    } = e,
    s = RZl(r),
    o = i != null || void 0;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = Pn(Y4e, jLs.status), t[0] = a) : a = t[0];
  let c;
  t[1] !== n || t[2] !== i ? (c = _xn(hPe, {
    description: i,
    children: n
  }), t[1] = n, t[2] = i, t[3] = c) : c = t[3];
  let l;
  return t[4] !== s || t[5] !== o || t[6] !== c ? (l = _xn(QIn, {
    ref: s,
    closeOnClick: !1,
    "data-component": "menu-empty",
    "data-has-description": o,
    disabled: !0,
    ...a,
    children: c
  }), t[4] = s, t[5] = o, t[6] = c, t[7] = l) : l = t[7], l;
}
function t7f(e) {
  const t = GLs(7),
    {
      children: n,
      ref: i
    } = e,
    r = n === void 0 ? "Loading\u2026" : n,
    s = RZl(i);
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = Pn(Y4e, jLs.status), t[0] = o) : o = t[0];
  let a;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (a = _xn(kde, {
    indeterminate: !0,
    size: "sm"
  }), t[1] = a) : a = t[1];
  let c;
  t[2] !== r ? (c = _xn(hPe, {
    leading: a,
    children: r
  }), t[2] = r, t[3] = c) : c = t[3];
  let l;
  return t[4] !== s || t[5] !== c ? (l = _xn(QIn, {
    ref: s,
    "aria-busy": !0,
    closeOnClick: !1,
    "data-component": "menu-loading",
    disabled: !0,
    ...o,
    children: c
  }), t[4] = s, t[5] = c, t[6] = l) : l = t[6], l;
}
var jLs,
  n7f = W({
    "menu-status.js"() {
      "use strict";

      I(), Ac(), oxn(), dPe(), myt(), HKl(), dFi(), jLs = {
        status: {
          kkrTdU: "ui-t0e3qv",
          kMwMTN: "ui-4b2ntj",
          kSiTet: "ui-1hc1fzr",
          kfzvcC: "ui-47corl",
          $$css: !0
        }
      };
    }
  });
import { jsx as PX, jsxs as MZl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hFi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as DZl, useContext as PZl } from "./react-runtime/react/esm-index-production.js";
function LZl(e) {
  const t = hFi(19);
  let n, i, r, s, o;
  t[0] !== e ? ({
    children: n,
    defaultOpen: o,
    open: r,
    onOpenChange: i,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = o === void 0 ? !1 : o,
    {
      allowOutsidePress: c
    } = NQe("SubMenu"),
    [l, u] = iq(r, a, void 0, "Menu.SubMenu");
  CYl(l);
  let h;
  t[6] !== c || t[7] !== i || t[8] !== u ? (h = (v, b) => {
    if (!v && b.reason === "outside-press" && b.event instanceof Event && !c(b.event)) {
      b.cancel();
      return;
    }
    i?.(v, b), b.isCanceled || u(v);
  }, t[6] = c, t[7] = i, t[8] = u, t[9] = h) : h = t[9];
  const p = h;
  let g;
  t[10] !== n || t[11] !== l ? (g = PX(VLs.Provider, {
    value: l,
    children: n
  }), t[10] = n, t[11] = l, t[12] = g) : g = t[12];
  let f;
  return t[13] !== a || t[14] !== p || t[15] !== r || t[16] !== s || t[17] !== g ? (f = PX(Z6f, {
    ...s,
    defaultOpen: a,
    loopFocus: !1,
    onOpenChange: p,
    open: r,
    children: g
  }), t[13] = a, t[14] = p, t[15] = r, t[16] = s, t[17] = g, t[18] = f) : f = t[18], f;
}