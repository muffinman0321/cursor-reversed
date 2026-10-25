function $wp(t) {
  const {
      script: e
    } = t,
    {
      nonce: n
    } = FEh();
  return Uwp() ? SDS("script", {
    nonce: n,
    dangerouslySetInnerHTML: {
      __html: e
    },
    suppressHydrationWarning: !0
  }) : null;
}
var Hwp = L({
  "PrehydrationScript.js"() {
    E(), jwp(), UEh();
  }
});
function kDS(t, e) {
  const n = (e ?? _P(t).getComputedStyle(t)).transform;
  let i = 0,
    r = 0,
    s = 1;
  if (n && n !== "none") {
    const o = n.match(/matrix(?:3d)?\(([^)]+)\)/);
    if (o) {
      const a = o[1].split(", ").map(parseFloat);
      a.length === 6 ? (i = a[4], r = a[5], s = Math.sqrt(a[0] * a[0] + a[1] * a[1])) : a.length === 16 && (i = a[12], r = a[13], s = a[0]);
    }
  }
  return {
    x: i,
    y: r,
    scale: s
  };
}
var wDS = L({
    "getElementTransform.js"() {
      E(), tC();
    }
  }),
  Wwp,
  Gwp,
  qwp,
  zwp,
  Vwp,
  Kwp,
  CDS = L({
    "TabsIndicatorCssVars.js"() {
      E(), Wwp = "--active-tab-left", Gwp = "--active-tab-right", qwp = "--active-tab-top", zwp = "--active-tab-bottom", Vwp = "--active-tab-width", Kwp = "--active-tab-height";
    }
  });
import * as OMa from "./react-runtime/react/esm-index-production.js";
import { jsxs as TDS, jsx as EDS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function IDS(t, e) {
  const n = Ywp(t),
    i = Ywp(e);
  let r = n.left - i.left - e.clientLeft,
    s = n.top - i.top - e.clientTop,
    o = PRe(t);
  for (; MC(o) && o !== e && !D0e(o);) r -= o.scrollLeft, s -= o.scrollTop, o = PRe(o);
  return {
    left: r,
    top: s
  };
}
function Ywp(t) {
  let e = 0,
    n = 0,
    i = t;
  for (; i != null;) {
    e += i.offsetLeft, n += i.offsetTop;
    const r = i.offsetParent;
    r != null && (e += r.clientLeft, n += r.clientTop), i = r;
  }
  return {
    left: e,
    top: n
  };
}
function xDS(t) {
  const e = _P(t).getComputedStyle(t),
    {
      x: n,
      y: i
    } = kDS(t, e);
  let r = n,
    s = i;
  const {
    translate: o
  } = e;
  if (o && o !== "none") {
    const a = o.split(" ");
    r += Xwp(a[0], t.offsetWidth), s += Xwp(a[1], t.offsetHeight);
  }
  return {
    x: r,
    y: s
  };
}
function Xwp(t, e) {
  if (!t) return 0;
  const n = parseFloat(t);
  return Number.isFinite(n) ? t.endsWith("%") ? n / 100 * e : n : 0;
}
var Qwp,
  Zwp,
  FMa,
  nWr,
  Jwp = L({
    "TabsIndicator.js"() {
      E(), tC(), Wwh(), Bwp(), Hwp(), Nm(), LA1(), wDS(), Nbi(), Lbi(), NMa(), CDS(), Zwp = {
        ...Mwn,
        activeTabPosition: () => null,
        activeTabSize: () => null
      }, FMa = 2, nWr = OMa.forwardRef(function (e, n) {
        const {
            className: i,
            render: r,
            renderBeforeHydration: s = !1,
            style: o,
            ...a
          } = e,
          {
            getTabElementBySelectedValue: l,
            orientation: c,
            tabActivationDirection: u,
            value: d
          } = QHr(),
          {
            tabsListElement: h,
            registerIndicatorUpdateListener: p
          } = Owp(),
          f = Hwh();
        OMa.useEffect(() => p(f), [p, f]);
        let g = 0,
          _ = 0,
          b = 0,
          y = 0,
          S = 0,
          k = 0,
          w = !1;
        if (d != null && h != null) {
          const O = l(d);
          if (O != null) {
            w = !0;
            const {
                width: U,
                height: j
              } = mRh(O),
              {
                width: $,
                height: H
              } = mRh(h),
              W = O.getBoundingClientRect(),
              z = h.getBoundingClientRect(),
              K = $ > 0 ? z.width / $ : 1,
              G = H > 0 ? z.height / H : 1,
              Y = IDS(O, h);
            g = Y.left, b = Y.top;
            const Q = (W.left - z.left) / K + h.scrollLeft - h.clientLeft,
              X = (W.top - z.top) / G + h.scrollTop - h.clientTop,
              ee = xDS(O);
            Math.abs(Q - ee.x - g) <= FMa && Math.abs(X - ee.y - b) <= FMa && (g = Q, b = X), S = U, k = j, _ = h.scrollWidth - g - S, y = h.scrollHeight - b - k;
          }
        }
        const T = w ? {
            left: g,
            right: _,
            top: b,
            bottom: y
          } : null,
          I = w ? {
            width: S,
            height: k
          } : null,
          A = w ? {
            [Wwp]: `${g}px`,
            [Gwp]: `${_}px`,
            [qwp]: `${b}px`,
            [zwp]: `${y}px`,
            [Vwp]: `${S}px`,
            [Kwp]: `${k}px`
          } : void 0,
          P = w && S > 0 && k > 0,
          N = Dm("span", e, {
            state: {
              orientation: c,
              activeTabPosition: T,
              activeTabSize: I,
              tabActivationDirection: u
            },
            ref: n,
            props: [{
              role: "presentation",
              style: A,
              hidden: !P
            }, a, {
              suppressHydrationWarning: !0
            }],
            stateAttributesMapping: Zwp
          });
        return d == null ? null : TDS(OMa.Fragment, {
          children: [N, s && (Qwp || (Qwp = EDS($wp, {
            script: LMa
          })))]
        });
      }), process.env.NODE_ENV !== "production" && (nWr.displayName = "TabsIndicator");
    }
  }),
  eCp,
  ADS = L({
    "TabsPanelDataAttributes.js"() {
      E(), eCp = "data-index";
    }
  });
import * as tCp from "./react-runtime/react/esm-index-production.js";
var nCp,
  BMa,
  RDS = L({
    "TabsPanel.js"() {
      E(), A1n(), Kv(), b2(), Noe(), FZ(), KRe(), Nm(), hWe(), Lbi(), Nbi(), ADS(), nCp = {
        ...Mwn,
        ...mne
      }, BMa = tCp.forwardRef(function (e, n) {
        const {
            className: i,
            value: r,
            render: s,
            keepMounted: o = !1,
            style: a,
            ...l
          } = e,
          {
            value: c,
            getTabIdByPanelValue: u,
            orientation: d,
            tabActivationDirection: h,
            registerMountedTabPanel: p
          } = QHr(),
          f = pR(),
          {
            ref: g,
            index: _
          } = dWe(),
          b = r === c,
          {
            mounted: y,
            transitionStatus: S,
            setMounted: k
          } = VRe(b),
          w = !y,
          T = u(r),
          I = {
            hidden: w,
            orientation: d,
            tabActivationDirection: h,
            transitionStatus: S
          },
          A = tCp.useRef(null),
          P = Dm("div", e, {
            state: I,
            ref: [n, g, A],
            props: [{
              "aria-labelledby": T,
              hidden: w,
              id: f,
              role: "tabpanel",
              tabIndex: b ? 0 : -1,
              inert: x1n(!b),
              [eCp]: _
            }, l],
            stateAttributesMapping: nCp
          });
        return OZ({
          open: b,
          ref: A,
          onComplete() {
            b || k(!1);
          }
        }), Ru(() => {
          if (!(f == null || w && !o)) return p(r, f);
        }, [w, o, r, f, p]), o || y ? P : null;
      }), process.env.NODE_ENV !== "production" && (BMa.displayName = "TabsPanel");
    }
  });
import * as CWt from "./react-runtime/react/esm-index-production.js";
import { jsx as iCp } from "./react-runtime/react/esm-jsx-runtime-production.js";
var iWr,
  rCp = L({
    "TabsList.js"() {
      E(), L1(), Kv(), kE(), Ftp(), Lbi(), Nbi(), NMa(), iWr = CWt.forwardRef(function (e, n) {
        const {
            activateOnFocus: i = !1,
            className: r,
            loopFocus: s = !0,
            render: o,
            style: a,
            ...l
          } = e,
          {
            orientation: c,
            setTabMap: u,
            tabActivationDirection: d
          } = QHr(),
          [h, p] = CWt.useState(0),
          [f, g] = CWt.useState(null),
          _ = CWt.useRef(new Set()),
          b = CWt.useRef(new Set()),
          y = CWt.useRef(null);
        Ru(() => {
          if (typeof ResizeObserver > "u") return;
          const A = new ResizeObserver(() => {
            _.current.forEach(P => {
              P();
            });
          });
          return y.current = A, f && A.observe(f), b.current.forEach(P => {
            A.observe(P);
          }), () => {
            A.disconnect(), y.current = null;
          };
        }, [f]);
        const S = Uc(A => (_.current.add(A), () => {
            _.current.delete(A);
          })),
          k = Uc(A => (b.current.add(A), y.current?.observe(A), () => {
            b.current.delete(A), y.current?.unobserve(A);
          })),
          w = {
            orientation: c,
            tabActivationDirection: d
          },
          T = {
            "aria-orientation": c === "vertical" ? "vertical" : void 0,
            role: "tablist"
          },
          I = CWt.useMemo(() => ({
            activateOnFocus: i,
            registerIndicatorUpdateListener: S,
            registerTabResizeObserverElement: k,
            tabsListElement: f
          }), [i, S, k, f]);
        return iCp(eWr.Provider, {
          value: I,
          children: iCp(Otp, {
            render: o,
            className: r,
            style: a,
            state: w,
            refs: [n, g],
            props: [T, l],
            stateAttributesMapping: Mwn,
            highlightedIndex: h,
            enableHomeAndEndKeys: !0,
            loopFocus: s,
            orientation: c,
            onHighlightedIndexChange: p,
            onMapChange: u,
            disabledIndices: Dz
          })
        });
      }), process.env.NODE_ENV !== "production" && (iWr.displayName = "TabsList");
    }
  });
import { jsx as Nwn, jsxs as sCp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rWr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as PDS, use as MDS } from "./react-runtime/react/esm-index-production.js";
function DDS(t, e) {
  return t === "filter" || t === "underline" && e === "lg" ? "md" : "sm";
}
function oCp(t) {
  const e = MDS(jMa);
  if (e === null) throw new Error(`${t} must be used within Tabs.Root`);
  return e;
}
function NDS(t) {
  const e = rWr(22);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    value: l,
    defaultValue: i,
    onValueChange: r,
    size: o,
    variant: a,
    children: n,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  const c = o === void 0 ? "md" : o,
    u = a === void 0 ? "default" : a;
  let d;
  e[8] !== c || e[9] !== u ? (d = {
    size: c,
    variant: u
  }, e[8] = c, e[9] = u, e[10] = d) : d = e[10];
  const h = d;
  let p;
  e[11] !== n || e[12] !== i || e[13] !== r || e[14] !== s || e[15] !== c || e[16] !== l || e[17] !== u ? (p = Nwn(JHr, {
    ...s,
    value: l,
    defaultValue: i,
    onValueChange: r,
    "data-component": "tabs-root",
    "data-size": c,
    "data-variant": u,
    className: "ui-jp7ctv",
    children: n
  }), e[11] = n, e[12] = i, e[13] = r, e[14] = s, e[15] = c, e[16] = l, e[17] = u, e[18] = p) : p = e[18];
  let f;
  return e[19] !== h || e[20] !== p ? (f = Nwn(jMa.Provider, {
    value: h,
    children: p
  }), e[19] = h, e[20] = p, e[21] = f) : f = e[21], f;
}
function LDS(t) {
  const e = rWr(30);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    activateOnFocus: n,
    spacing: a,
    wrap: l,
    overflow: r,
    rootStyle: o,
    children: i,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  const c = l === void 0 ? !1 : l,
    u = oCp("Tabs.List");
  let d;
  e[8] !== u.size || e[9] !== u.variant || e[10] !== a ? (d = a ?? DDS(u.variant, u.size), e[8] = u.size, e[9] = u.variant, e[10] = a, e[11] = d) : d = e[11];
  const h = d,
    p = r ?? (c ? "wrap" : void 0),
    f = p === "wrap" && u.variant !== "underline",
    g = p === "scroll",
    _ = u.variant,
    b = f ? "true" : void 0,
    y = g ? "scroll" : f ? "wrap" : void 0,
    S = g ? "none" : void 0;
  let k;
  e[12] !== u.variant || e[13] !== h || e[14] !== o || e[15] !== g || e[16] !== f ? (k = yn(Obi.base, u.variant === "underline" && Obi.underline, u.variant === "underline" ? lCp[h] : aCp[h], f && Obi.wrap, g && Obi.scroll, o), e[12] = u.variant, e[13] = h, e[14] = o, e[15] = g, e[16] = f, e[17] = k) : k = e[17];
  let w;
  e[18] !== u.variant ? (w = u.variant === "underline" ? Nwn(nWr, {
    "data-component": "tabs-underline-indicator",
    className: "ui-10l6tqk ui-1vjfegm ui-47corl ui-9f619 ui-vbikie ui-offw1 ui-jm9jq1 ui-qmqy1e ui-mak4db ui-1ym43eq ui-1bqoo3p ui-sagj69 ui-1tkypeg"
  }) : null, e[18] = u.variant, e[19] = w) : w = e[19];
  let T;
  return e[20] !== n || e[21] !== i || e[22] !== u.variant || e[23] !== s || e[24] !== b || e[25] !== y || e[26] !== S || e[27] !== k || e[28] !== w ? (T = sCp(iWr, {
    ...s,
    activateOnFocus: n,
    "data-component": "tabs-list",
    "data-variant": _,
    "data-wrap": b,
    "data-overflow": y,
    "data-native-scrollbar": S,
    ...k,
    children: [i, w]
  }), e[20] = n, e[21] = i, e[22] = u.variant, e[23] = s, e[24] = b, e[25] = y, e[26] = S, e[27] = k, e[28] = w, e[29] = T) : T = e[29], T;
}
function ODS(t) {
  const e = rWr(25);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    value: a,
    secondaryLabel: o,
    href: i,
    rootStyle: s,
    children: n,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = oCp("Tabs.Item");
  let c;
  e[7] !== i ? (c = i === void 0 ? void 0 : _ => Nwn("a", {
    ..._,
    href: i
  }), e[7] = i, e[8] = c) : c = e[8];
  const u = i === void 0,
    d = l.size,
    h = l.variant;
  let p;
  e[9] !== l.size || e[10] !== l.variant || e[11] !== s ? (p = yn(UMa.base, l.size === "sm" ? j8.root : LW.root, l.variant === "underline" ? uCp[l.size] : cCp[l.size], UMa[l.variant], l.variant === "filter" && gia.root, s), e[9] = l.size, e[10] = l.variant, e[11] = s, e[12] = p) : p = e[12];
  let f;
  e[13] !== o ? (f = o != null ? Nwn("span", {
    className: "ui-2lah0s ui-4b2ntj",
    children: o
  }) : null, e[13] = o, e[14] = f) : f = e[14];
  let g;
  return e[15] !== n || e[16] !== l.size || e[17] !== l.variant || e[18] !== r || e[19] !== c || e[20] !== u || e[21] !== p || e[22] !== f || e[23] !== a ? (g = sCp(tWr, {
    ...r,
    value: a,
    render: c,
    nativeButton: u,
    "data-component": "tabs-item",
    "data-size": d,
    "data-variant": h,
    ...p,
    children: [n, f]
  }), e[15] = n, e[16] = l.size, e[17] = l.variant, e[18] = r, e[19] = c, e[20] = u, e[21] = p, e[22] = f, e[23] = a, e[24] = g) : g = e[24], g;
}
function FDS(t) {
  const e = rWr(9);
  let n, i, r;
  e[0] !== t ? ({
    value: r,
    fill: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? !1 : i;
  let o;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {},
    1: {
      className: "ui-78zum5 ui-1kd3hbs ui-euugli ui-2lwn1j ui-1iyjqo2 ui-dt5ytf"
    }
  }, e[4] = o) : o = e[4];
  const a = o[!!s << 0];
  let l;
  return e[5] !== n || e[6] !== a || e[7] !== r ? (l = Nwn(BMa, {
    ...n,
    value: r,
    "data-component": "tabs-panel",
    "data-value": r,
    ...a
  }), e[5] = n, e[6] = a, e[7] = r, e[8] = l) : l = e[8], l;
}
var Obi,
  aCp,
  lCp,
  UMa,
  cCp,
  uCp,
  jMa,
  lC,
  $Ma = L({
    "Tabs.js"() {
      "use strict";

      E(), Za(), $8(), Nwp(), Jwp(), rCp(), Fwp(), RDS(), Obi = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kB7OPa: "ui-9f619",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        wrap: {
          kwnvtZ: "ui-1a02dak",
          $$css: !0
        },
        scroll: {
          k1xSpc: "ui-78zum5",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          kXHlph: "ui-w2csxc",
          kORKVm: "ui-10wlt62",
          k5wCbM: "ui-1rohswg",
          kAnDOJ: "ui-6ehuon",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-g31tg3",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-43mhey",
          keoZOQ: "ui-1f5salc",
          km5ZXQ: "ui-9s89bp",
          k1K539: "ui-xp2yxc",
          koQZXg: "ui-1l8xd8c",
          katHQp: "ui-1ulo7a8",
          kOuLrU: "ui-fk6m8",
          $$css: !0
        },
        underline: {
          k1xSpc: "ui-78zum5",
          kVAEAm: "ui-1n2onr6",
          kGNEyG: "ui-1qjc9v5",
          kzqmXN: "ui-h8yej3",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          $$css: !0
        }
      }, aCp = {
        sm: {
          kOIVth: "ui-137clkk",
          $$css: !0
        },
        md: {
          kOIVth: "ui-pkkfsy",
          $$css: !0
        }
      }, lCp = {
        sm: {
          kOIVth: "ui-1oot3zn",
          $$css: !0
        },
        md: {
          kOIVth: "ui-1jlwbde",
          $$css: !0
        }
      }, UMa = {
        base: {
          kysU6D: "ui-jyslct",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kVAEAm: "ui-1n2onr6",
          kmuXW: "ui-2lah0s",
          khDVqt: "ui-uxw1ft",
          kMv6JI: "ui-jb2p0i",
          k63SB2: "ui-1pd3egz",
          kMwMTN: "ui-19aaqeu ui-1qp4pc4 ui-1gfq6vl",
          kWkggS: "ui-jbqb8w",
          ksu8eU: "ui-ng3xce",
          kaIpWk: "ui-1i4c3av",
          kkrTdU: "ui-1ypdohk ui-mh7c9n",
          kSiTet: "ui-1hc1fzr ui-1szrgyu",
          kFalU9: "ui-ggy1nq",
          kOIVth: "ui-11twubx",
          kMnn75: "ui-krqix3",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          k1ekBW: "ui-1gbuem2",
          kIyJzY: "ui-g3p6pi ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        default: {
          kWkggS: "ui-jbqb8w ui-q24i1q ui-x05fgs",
          $$css: !0
        },
        filter: {
          kaIpWk: "ui-1e1y6u3",
          kAzted: "ui-4jlmx6",
          kMwMTN: "ui-19aaqeu ui-1t93vz6 ui-t6ogrd",
          kWkggS: "ui-jbqb8w ui-1834tr1 ui-d9g367",
          k63SB2: "ui-1yl5bsf",
          $$css: !0
        },
        underline: {
          kaIpWk: "ui-2u8bby",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-19aaqeu ui-1qp4pc4 ui-1gfq6vl",
          $$css: !0
        }
      }, cCp = {
        sm: {
          kLKAdn: "ui-493x5y",
          kpe85a: "ui-17v7654",
          kGO01o: "ui-b6dno7",
          kE3dHu: "ui-1lfpczk",
          $$css: !0
        },
        md: {
          kLKAdn: "ui-1gv78wz",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1cea8gx",
          kE3dHu: "ui-yab65l",
          $$css: !0
        },
        lg: {
          kLKAdn: "ui-1to6kjf",
          kpe85a: "ui-16b7oty",
          kGO01o: "ui-5wifs",
          kE3dHu: "ui-o7x2bt",
          $$css: !0
        }
      }, uCp = {
        sm: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-14ndyrl",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1e7ydrk",
          $$css: !0
        },
        md: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-14ndyrl",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1e7ydrk",
          $$css: !0
        },
        lg: {
          kLKAdn: "ui-oyc9vk",
          kpe85a: "ui-14ndyrl",
          kGO01o: "ui-2lprc",
          kE3dHu: "ui-1e7ydrk",
          $$css: !0
        }
      }, jMa = PDS(null), lC = {
        Root: NDS,
        List: LDS,
        Item: ODS,
        Panel: FDS
      };
    }
  });
import { jsxs as sWr, jsx as L2e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as BDS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function UDS() {
  return {
    root: [WMa.base, WMa.tabsWrap],
    tabs: [GMa.base, GMa.wrap],
    dropdownChevron: dCp.base,
    actions: oWr.actions,
    search: oWr.search,
    right: oWr.right
  };
}
function HMa(t, e) {
  return t.length <= e ? t : `${t.slice(0, e - 1)}\u2026`;
}
function jDS(t) {
  const e = BDS(10),
    {
      tabs: n,
      selectedTabId: i,
      onTabChange: r,
      search: s,
      rightElement: o
    } = t,
    {
      ref: a,
      width: l
    } = kHt(),
    c = l < OTa;
  let u;
  if (e[0] !== c || e[1] !== r || e[2] !== a || e[3] !== o || e[4] !== s || e[5] !== i || e[6] !== n) {
    let d;
    e[8] !== i ? (d = w => w.id === i, e[8] = i, e[9] = d) : d = e[9];
    const h = n.find(d),
      p = UDS(),
      f = yr({
        rootClass: "ui-filter-tab-bar",
        stylexStyles: p.root,
        className: "ui-filter-tab-bar--tabs-wrap"
      }),
      g = yn(p.tabs),
      _ = yn(p.dropdownChevron),
      b = yn(p.actions),
      y = yn(p.search),
      S = yn(p.right),
      k = {
        className: "ui-jyslct ui-6s0dn4 ui-l56j7k ui-1a6rlst ui-972fbf ui-1ejq31n ui-1b4hy2t ui-gfja2r ui-11pwa6s ui-1ws9gjp ui-1qhh985 ui-1sy0etr ui-1tnzt7h ui-yj58a3 ui-1b16gh4 ui-1pjslub ui-exx8yu ui-17v7654 ui-18d9i69 ui-1lfpczk ui-1e1y6u3 ui-jb2p0i ui-y5h43f ui-1yl5bsf ui-19ji09o ui-18cvvyg ui-1ypdohk ui-s2xxs2 ui-gv8wjl ui-11udeeo ui-uxw1ft ui-1k57tk5 ui-1l9t207 ui-1x65lqo ui-1t137rt ui-hlp2gg ui-i5y0ii ui-1uczgqu ui-1xwnvu1 ui-z2lg3n ui-1gnnqk1 ui-r9r2s9 ui-1xk3k8f ui-pk4wdd ui-8pshft ui-3ctksj ui-1tfasdq ui-qvire7 ui-3nfvp2 ui-11twubx ui-2lah0s"
      };
    u = sWr("div", {
      ref: a,
      className: f.className,
      style: f.style,
      children: [c ? sWr(mn, {
        children: [L2e(mn.Trigger, {
          children: sWr("button", {
            type: "button",
            className: pi("ui-filter-tab-bar__tab ui-filter-tab-bar__tab--selected ui-filter-tab-bar__tab--dropdown-trigger", k.className),
            style: k.style,
            "data-filter-tab": !0,
            "aria-label": "Filter by scope",
            children: [h ? HMa(h.label, aWr) : "All", L2e($t, {
              name: "chevron-down",
              size: "sm",
              className: pi("ui-filter-tab-bar__dropdown-chevron", _.className),
              style: _.style
            })]
          })
        }), L2e(mn.Content, {
          "aria-label": "Select filter",
          children: L2e(mn.RadioGroup, {
            "aria-label": "Select filter",
            onValueChange: r,
            value: i,
            children: n.map(HDS)
          })
        })]
      }) : L2e("div", {
        className: pi("ui-filter-tab-bar__tabs ui-filter-tab-bar__tabs--wrap", g.className),
        style: g.style,
        children: L2e(lC.Root, {
          value: i,
          onValueChange: r,
          size: "sm",
          variant: "filter",
          children: L2e(lC.List, {
            "aria-label": "Filter by scope",
            wrap: !0,
            children: n.map($DS)
          })
        })
      }), (s || o) && sWr("div", {
        className: pi("ui-filter-tab-bar__actions", b.className),
        style: b.style,
        children: [s && L2e(ww, {
          type: "text",
          placeholder: s.placeholder ?? "Search...",
          value: s.value,
          onChange: w => s.onChange(w.target.value),
          "aria-label": s["aria-label"],
          size: "md",
          className: pi("ui-filter-tab-bar__search", y.className),
          style: y.style
        }), o && L2e("div", {
          className: pi("ui-filter-tab-bar__right", S.className),
          style: S.style,
          children: o
        })]
      })]
    }), e[0] = c, e[1] = r, e[2] = a, e[3] = o, e[4] = s, e[5] = i, e[6] = n, e[7] = u;
  } else u = e[7];
  return u;
}
function $DS(t) {
  return L2e(lC.Item, {
    value: t.id,
    "data-filter-tab": !0,
    children: L2e("span", {
      className: "ui-filter-tab-bar__tab",
      children: HMa(t.label, aWr)
    })
  }, t.id);
}
function HDS(t) {
  return L2e(mn.RadioItem, {
    closeOnSelect: !0,
    value: t.id,
    children: HMa(t.label, aWr)
  }, t.id);
}
var WMa,
  GMa,
  dCp,
  oWr,
  aWr,
  WDS = L({
    "FilterTabBar.js"() {
      "use strict";

      E(), Za(), U8r(), rv(), Zu(), n$(), xd(), $Ma(), est(), WMa = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-1oot3zn",
          k1K539: "ui-1qaq26d",
          kZKoxP: "ui-1e94bgo",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-yab65l",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        tabsWrap: {
          kGNEyG: "ui-1cy8zhl",
          kZKoxP: "ui-t7dq6l",
          $$css: !0
        }
      }, GMa = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        wrap: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          $$css: !0
        }
      }, dCp = {
        base: {
          kmuXW: "ui-2lah0s",
          koQZXg: "ui-a5n6uc",
          $$css: !0
        }
      }, oWr = {
        actions: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          kjj79g: "ui-13a6bvl",
          $$css: !0
        },
        search: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-1i9suas",
          ks0D6T: "ui-1ncir08",
          $$css: !0
        },
        right: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, aWr = 20;
    }
  });
import { jsx as Pwe, jsxs as hCp, Fragment as GDS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as qDS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zDS(t, e) {
  return {
    root: [Fbi.base, e === "lg" ? Fbi.sizeLg : Fbi.sizeMd, t === "floating" ? Fbi.variantFloating : null],
    input: pCp.base,
    count: mCp.base,
    extraControls: fCp.base
  };
}
function TWt(t) {
  const e = qDS(53),
    {
      inputRef: n,
      query: i,
      onQueryChange: r,
      onKeyDown: s,
      onFocusChange: o,
      matchCountLabel: a,
      extraControls: l,
      onPrevious: c,
      onNext: u,
      onClose: d,
      navigationDisabled: h,
      previousShortcut: p,
      nextShortcut: f,
      closeShortcut: g,
      placeholder: _,
      inputAriaLabel: b,
      variant: y,
      size: S,
      countStyle: k,
      showNavigation: w
    } = t,
    T = h === void 0 ? !1 : h,
    I = _ === void 0 ? "Find..." : _,
    A = b === void 0 ? "Find" : b,
    P = y === void 0 ? "floating" : y,
    M = S === void 0 ? "md" : S,
    N = w === void 0 ? !0 : w;
  let O;
  e[0] !== r ? (O = ae => {
    r(ae.target.value);
  }, e[0] = r, e[1] = O) : O = e[1];
  const U = O;
  let j;
  e[2] !== o ? (j = ae => {
    if (!o) return;
    const de = ae.relatedTarget;
    de instanceof Node && ae.currentTarget.contains(de) || o(!0);
  }, e[2] = o, e[3] = j) : j = e[3];
  const $ = j;
  let H;
  e[4] !== o ? (H = ae => {
    if (!o) return;
    const de = ae.relatedTarget;
    de instanceof Node && ae.currentTarget.contains(de) || o(!1);
  }, e[4] = o, e[5] = H) : H = e[5];
  const W = H,
    z = VDS;
  let K, G, Y, Q, X, ee, te, ie;
  if (e[6] !== k || e[7] !== l || e[8] !== W || e[9] !== $ || e[10] !== U || e[11] !== A || e[12] !== n || e[13] !== a || e[14] !== s || e[15] !== I || e[16] !== i || e[17] !== M || e[18] !== P) {
    const ae = zDS(P, M),
      de = yr({
        rootClass: "ui-floating-search-bar",
        stylexStyles: ae.root,
        className: "floating-search-bar"
      }),
      ue = yn(ae.input),
      pe = yn(ae.count, k),
      me = yn(ae.extraControls);
    K = de.className, G = de.style, Y = W, Q = $, e[27] === Symbol.for("react.memo_cache_sentinel") ? (X = Pwe($t, {
      name: "magnifying-glass",
      size: "base",
      color: "quaternary",
      "aria-hidden": "true"
    }), e[27] = X) : X = e[27], ee = Pwe(ww, {
      ref: n,
      type: "text",
      variant: "unfilled",
      size: "md",
      className: pi("floating-search-bar__input", ue.className),
      style: ue.style,
      placeholder: I,
      value: i,
      onChange: U,
      onKeyDown: s,
      spellCheck: !1,
      autoComplete: "off",
      "aria-label": A
    }), te = a ? Pwe("span", {
      className: pi("floating-search-bar__count", pe.className),
      style: pe.style,
      children: a
    }) : null, ie = l ? Pwe("div", {
      className: pi("floating-search-bar__extra-controls", me.className),
      style: me.style,
      children: l
    }) : null, e[6] = k, e[7] = l, e[8] = W, e[9] = $, e[10] = U, e[11] = A, e[12] = n, e[13] = a, e[14] = s, e[15] = I, e[16] = i, e[17] = M, e[18] = P, e[19] = K, e[20] = G, e[21] = Y, e[22] = Q, e[23] = X, e[24] = ee, e[25] = te, e[26] = ie;
  } else K = e[19], G = e[20], Y = e[21], Q = e[22], X = e[23], ee = e[24], te = e[25], ie = e[26];
  let re;
  e[28] !== T || e[29] !== f || e[30] !== u || e[31] !== c || e[32] !== p || e[33] !== N ? (re = N ? hCp(GDS, {
    children: [Pwe(Cs, {
      placement: "bottom",
      sameAxisOnly: !0,
      content: Pwe(to, {
        title: "Previous",
        shortcut: p
      }),
      children: Pwe(co, {
        icon: "chevron-up",
        size: "md",
        iconSize: "base",
        "aria-label": "Previous",
        onClick: c,
        onMouseDown: z,
        disabled: T
      })
    }), Pwe(Cs, {
      placement: "bottom",
      sameAxisOnly: !0,
      content: Pwe(to, {
        title: "Next",
        shortcut: f
      }),
      children: Pwe(co, {
        icon: "chevron-down",
        size: "md",
        iconSize: "base",
        "aria-label": "Next",
        onClick: u,
        onMouseDown: z,
        disabled: T
      })
    })]
  }) : null, e[28] = T, e[29] = f, e[30] = u, e[31] = c, e[32] = p, e[33] = N, e[34] = re) : re = e[34];
  let se;
  e[35] !== g ? (se = Pwe(to, {
    title: "Close",
    shortcut: g
  }), e[35] = g, e[36] = se) : se = e[36];
  let oe;
  e[37] !== d ? (oe = Pwe(co, {
    icon: "close",
    size: "md",
    iconSize: "base",
    "aria-label": "Close",
    onClick: d,
    onMouseDown: z
  }), e[37] = d, e[38] = oe) : oe = e[38];
  let le;
  e[39] !== se || e[40] !== oe ? (le = Pwe(Cs, {
    placement: "bottom",
    sameAxisOnly: !0,
    content: se,
    children: oe
  }), e[39] = se, e[40] = oe, e[41] = le) : le = e[41];
  let ce;
  return e[42] !== K || e[43] !== G || e[44] !== Y || e[45] !== Q || e[46] !== X || e[47] !== ee || e[48] !== te || e[49] !== ie || e[50] !== re || e[51] !== le ? (ce = hCp("div", {
    className: K,
    style: G,
    onBlur: Y,
    onFocus: Q,
    children: [X, ee, te, ie, re, le]
  }), e[42] = K, e[43] = G, e[44] = Y, e[45] = Q, e[46] = X, e[47] = ee, e[48] = te, e[49] = ie, e[50] = re, e[51] = le, e[52] = ce) : ce = e[52], ce;
}
function VDS(t) {
  t.preventDefault();
}
var Fbi,
  pCp,
  mCp,
  fCp,
  KDS = L({
    "FloatingSearchBar.js"() {
      "use strict";

      E(), Za(), rv(), Zu(), xd(), est(), tL(), nL(), Fbi = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-5cdhqx",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          $$css: !0
        },
        sizeMd: {
          kZKoxP: "ui-eojmab",
          kpe85a: "ui-g31tg3",
          kE3dHu: "ui-o7x2bt",
          $$css: !0
        },
        sizeLg: {
          kZKoxP: "ui-f2gx5w",
          kpe85a: "ui-1yxiud8",
          kE3dHu: "ui-1jpuwqu",
          $$css: !0
        },
        variantFloating: {
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kaIpWk: "ui-1m7fhj7",
          kWkggS: "ui-f1vpex",
          kGVxlE: "ui-14cu5b6",
          $$css: !0
        }
      }, pCp = {
        base: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k7Eaqz: "ui-euugli",
          koQZXg: "ui-dpwr4b",
          $$css: !0
        }
      }, mCp = {
        base: {
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-yab65l",
          kMwMTN: "ui-4b2ntj",
          kGuDYH: "ui-1wm8ruf",
          khDVqt: "ui-uxw1ft",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, fCp = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        }
      };
    }
  });
import { jsx as Bbi, jsxs as YDS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gCp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as qMa, useState as Ubi, useEffect as zMa, memo as XDS } from "./react-runtime/react/esm-index-production.js";