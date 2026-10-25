function iIu(e) {
  const t = SFv(26),
    {
      children: n,
      variant: i
    } = e;
  let r, s, o, a, c;
  if (t[0] !== i) {
    const b = kFv({
      variant: i
    });
    o = qr({
      rootClass: "ui-mention-menu-side-preview",
      stylexStyles: b.root,
      className: i === "glass" ? "ui-mention-menu-side-preview--glass" : void 0
    }), a = Pn(b.submenuLi), r = Pn(b.pan), s = Pn(b.panInner), c = Pn(b.body), t[0] = i, t[1] = r, t[2] = s, t[3] = o, t[4] = a, t[5] = c;
  } else r = t[1], s = t[2], o = t[3], a = t[4], c = t[5];
  const l = c,
    u = i === "glass" ? "md" : "sm";
  let h;
  t[6] !== n || t[7] !== l.className || t[8] !== l.style ? (h = OMn("div", {
    className: l.className,
    style: l.style,
    children: n
  }), t[6] = n, t[7] = l.className, t[8] = l.style, t[9] = h) : h = t[9];
  let p;
  t[10] !== s.className || t[11] !== s.style || t[12] !== h ? (p = OMn("div", {
    className: s.className,
    style: s.style,
    children: h
  }), t[10] = s.className, t[11] = s.style, t[12] = h, t[13] = p) : p = t[13];
  let g;
  t[14] !== r.className || t[15] !== r.style || t[16] !== p ? (g = OMn("div", {
    className: r.className,
    style: r.style,
    children: p
  }), t[14] = r.className, t[15] = r.style, t[16] = p, t[17] = g) : g = t[17];
  let f;
  t[18] !== a.className || t[19] !== a.style || t[20] !== g ? (f = OMn("li", {
    role: "presentation",
    className: a.className,
    style: a.style,
    children: g
  }), t[18] = a.className, t[19] = a.style, t[20] = g, t[21] = f) : f = t[21];
  let v;
  return t[22] !== o.className || t[23] !== u || t[24] !== f ? (v = OMn(pgu, {
    "aria-label": "Mention preview",
    className: o.className,
    contentPadding: s6t["--cursor-spacing-1-5"],
    maxHeight: 320,
    size: u,
    width: "min(480px, calc(100vw - 32px))",
    children: f
  }), t[22] = o.className, t[23] = u, t[24] = f, t[25] = v) : v = t[25], v;
}
var pkt,
  wFv = W({
    "menu-mention-side-preview-content.js"() {
      "use strict";

      I(), Ac(), v1n(), R6e(), K5s(), yh(), pkt = {
        submenuLi: {
          k1xSpc: "ui-1lliihq",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kmVPX3: "ui-1717udv",
          kH6xsr: "ui-3ct3a4",
          $$css: !0
        },
        root: {
          kB7OPa: "ui-9f619",
          kfzvcC: "ui-47corl",
          kMwMTN: "ui-1wd3ewq",
          kMv6JI: "ui-1acoasx",
          kWkggS: "ui-f1vpex",
          krdFHd: "ui-3fg8bf",
          kfmiAY: "ui-1wzgoe6",
          kT0f0o: "ui-97jxch",
          kVL7Gh: "ui-6owtq5",
          kGVxlE: "ui-1ep8fdt",
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        },
        glass: {
          krdFHd: "ui-1mcp4wu",
          kfmiAY: "ui-7q5j1o",
          kT0f0o: "ui-wm5vyo",
          kVL7Gh: "ui-13eng5i",
          $$css: !0
        },
        pan: {
          kfzvcC: "ui-67bb7w",
          ks0D6T: "ui-qkhxdl",
          kskxy: "ui-1iuus0c",
          kXHlph: "ui-w2csxc",
          kORKVm: "ui-10wlt62",
          kZeWKH: "ui-ish69e",
          kaIpWk: "ui-1pjcqnp",
          $$css: !0
        },
        panInner: {
          k7Eaqz: "ui-k8lq53",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          $$css: !0
        },
        body: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kzqmXN: "ui-ezivpi",
          k7Eaqz: "ui-gqtt45",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          $$css: !0
        }
      };
    }
  });
async function CFv() {
  await m2i();
}
var TFv = W({
  "preload-math.js"() {
    "use strict";

    I(), aGl();
  }
});
function EFv() {
  return typeof document < "u" && typeof document.createElement == "function";
}
function nUi(e, t) {
  return e <= t + aIu;
}
function rIu(e, t) {
  if (!t(0)) return -1;
  let n = 0,
    i = e;
  for (; n < i;) {
    const r = Math.ceil((n + i) / 2);
    t(r) ? n = r : i = r - 1;
  }
  return n;
}
function sIu(e) {
  return e.replace(/\s+/g, " ").trim();
}
function FMn(e, t) {
  const n = sIu(e);
  if (n === "") return 0;
  if (!EFv()) return n.length;
  const i = t7t(n, t);
  return T3i(i);
}
function oIu(e, t) {
  const n = Math.floor(t / 2);
  return e.head(n) + D7s + e.tail(t - n);
}
function IFv(e, t, n) {
  let i = e;
  for (; i.length > 1 && (i.endsWith("/") || i.endsWith("\\"));) i = i.slice(0, -1);
  const r = cOs(i),
    s = r.findLastIndex(Aiu);
  if (s < 0) return null;
  if (nUi(FMn(i, n), t)) return i;
  const o = D7s + r.slice(s).join(""),
    a = l => r.slice(0, l).join("") + o,
    c = rIu(s, l => nUi(FMn(a(l), n), t));
  return c < 0 ? null : a(c);
}
function xFv(e, t, n) {
  const i = sIu(e);
  if (i === "" || t <= 0) return "";
  if (nUi(FMn(i, n), t)) return i;
  const r = IFv(i, t, n);
  if (r !== null) return r;
  const s = xiu(i),
    o = rIu(i.length, a => nUi(FMn(oIu(s, a), n), t));
  return o < 0 ? "" : oIu(s, o);
}
var D7s,
  aIu,
  AFv = W({
    "pretextMiddleTruncate.js"() {
      "use strict";

      I(), E3i(), uOs(), D7s = "\u2026", aIu = .5;
    }
  });
import { jsx as cIu, jsxs as RFv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as MFv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as lIu, useState as uIu, useLayoutEffect as DFv } from "./react-runtime/react/esm-index-production.js";
function P7s(e) {
  const t = MFv(22),
    {
      text: n,
      shrinkToContent: i
    } = e,
    r = i === void 0 ? !1 : i,
    s = lIu(null),
    o = lIu(null),
    [a, c] = uIu(n),
    [l, u] = uIu(null);
  let h, p;
  t[0] !== r || t[1] !== n ? (h = () => {
    const M = s.current,
      D = o.current;
    if (M === null || D === null) return;
    const L = D.ownerDocument.defaultView;
    if (L === null) return;
    const O = () => {
      const B = L.getComputedStyle(D).font;
      if (r) {
        const q = Math.ceil(FMn(n, B));
        u(z => z === q ? z : q);
      } else u(null);
      const G = M.clientWidth;
      if (G <= 0) return;
      const j = xFv(n, G, B);
      c(q => q === j ? q : j);
    };
    O();
    const F = L.ResizeObserver;
    if (F === void 0) return L.addEventListener("resize", O), () => L.removeEventListener("resize", O);
    const H = new F(O);
    return H.observe(M), () => H.disconnect();
  }, p = [n, r], t[0] = r, t[1] = n, t[2] = h, t[3] = p) : (h = t[2], p = t[3]), DFv(h, p);
  const g = a !== n;
  let f;
  t[4] !== g || t[5] !== n ? (f = M => {
    g && (M.clipboardData.setData("text/plain", n), M.preventDefault());
  }, t[4] = g, t[5] = n, t[6] = f) : f = t[6];
  const v = f;
  let b;
  t[7] !== l || t[8] !== r ? (b = Pn(Z$t.root, r ? Z$t.shrinkToContent : Z$t.fill, r && l !== null ? Z$t.pinnedWidth(l) : null), t[7] = l, t[8] = r, t[9] = b) : b = t[9];
  let y;
  t[10] !== g || t[11] !== n ? (y = g ? cIu("span", {
    className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-6ikm8r ui-10wlt62 ui-1hyvwdk ui-jlip5 ui-kyw5k8 ui-87ps6o",
    children: n
  }) : null, t[10] = g, t[11] = n, t[12] = y) : y = t[12];
  const w = g ? !0 : void 0;
  let E;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (E = Pn(rEl({
    color: void 0,
    size: "inherit",
    truncate: void 0,
    variant: "default",
    weight: "regular"
  }), Z$t.text), t[13] = E) : E = t[13];
  let x;
  t[14] !== a || t[15] !== v || t[16] !== w ? (x = cIu("span", {
    ref: o,
    "aria-hidden": w,
    onCopy: v,
    ...E,
    children: a
  }), t[14] = a, t[15] = v, t[16] = w, t[17] = x) : x = t[17];
  let A;
  return t[18] !== b || t[19] !== y || t[20] !== x ? (A = RFv("span", {
    ref: s,
    ...b,
    children: [y, x]
  }), t[18] = b, t[19] = y, t[20] = x, t[21] = A) : A = t[21], A;
}
var Z$t,
  PFv = W({
    "MiddleTruncateText.js"() {
      "use strict";

      I(), Ac(), AFv(), cEl(), Z$t = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        },
        fill: {
          k1xSpc: "ui-78zum5",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          $$css: !0
        },
        shrinkToContent: {
          k1xSpc: "ui-1lliihq",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-s83m0k",
          $$css: !0
        },
        pinnedWidth: e => [{
          kzqmXN: e != null ? "ui-5lhr3w" : e,
          $$css: !0
        }, {
          "--x-width": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e)
        }],
        text: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          k9WMMc: "ui-dpxx8g",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          $$css: !0
        }
      };
    }
  });
import * as dIu from "./react-runtime/react/esm-index-production.js";
function L7s() {
  const e = dIu.useContext(iUi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: NumberFieldRootContext is missing. NumberField parts must be placed within <NumberField.Root>." : G_(43));
  return e;
}
var iUi,
  rUi = W({
    "NumberFieldRootContext.js"() {
      I(), Ey(), iUi = dIu.createContext(void 0), process.env.NODE_ENV !== "production" && (iUi.displayName = "NumberFieldRootContext");
    }
  }),
  BMn,
  sUi = W({
    "stateAttributesMapping.js"() {
      I(), rX(), BMn = {
        inputValue: () => null,
        value: () => null,
        ...Nse
      };
    }
  });
function hIu(e) {
  return xIu.test(e);
}
function pIu(e, t) {
  const [n, i = "0"] = String(e).split("e");
  return +`${n}e${Number(i) + t}`;
}
function mIu(e, t) {
  return mxn(e, t).formatToParts(NIu);
}
function N7s(e, t) {
  const n = mIu(e, t),
    i = {};
  n.forEach(s => {
    i[s.type] = s.value;
  });
  let r = ".";
  return mxn(e).formatToParts(.1).forEach(s => {
    s.type === "decimal" && (r = s.value);
  }), {
    ...i,
    decimal: r
  };
}
function Q$t(e, t, n) {
  let i = e.replace(DIu, "").trim();
  i = i.replace(O7s, "-").replace(F7s, "+");
  let r = !1;
  const s = (D, L) => (L === "-" && (r = !0), "");
  i = i.replace(/([+-])\s*$/, s).replace(/^\s*([+-])/, s);
  let o = t;
  o === void 0 && (EIu.test(i) ? o = "ar" : IIu.test(i) && (o = "zh"));
  const {
      group: a,
      decimal: c,
      currency: l,
      exponentSeparator: u
    } = N7s(o, n),
    h = mxn(o, n).formatToParts(1).filter(D => D.type === "unit").map(D => J$t(D.value)),
    p = h.length ? new RegExp(h.join("|"), "g") : null;
  let g = null;
  a && (/\p{Zs}/u.test(a) ? g = /\p{Zs}/gu : a === "'" || a === "\u2019" ? g = /['\u2019]/g : g = new RegExp(J$t(a), "g"));
  let v = [[g, ""], [new RegExp(J$t(c), "g"), "."], [/[\uFF0E\u066B]/g, "."], [/[\uFF0C\u066C]/g, ""], [l ? new RegExp(J$t(l), "g") : null, ""], [p, ""], [CIu, ""], [TIu, ""], [u ? new RegExp(J$t(u), "g") : null, "e"], [fIu, D => String(D.charCodeAt(0) % 16)], [vIu, D => String(Math.max(gIu.indexOf(D) - 1, 0))]].reduce((D, [L, O]) => L ? D.replace(L, O) : D, i);
  const b = v.lastIndexOf(".");
  if (b !== -1 && (v = `${v.slice(0, b).replace(/\./g, "")}.${v.slice(b + 1).replace(/\./g, "")}`), /^[-+]?Infinity$/i.test(i) || i.includes("\u221E")) return null;
  const y = (r ? "-" : "") + v;
  let w = parseFloat(y);
  const E = n?.style,
    x = E === "unit" && n?.unit === "percent",
    A = kIu.test(e) || E === "percent";
  return wIu.test(e) ? w = pIu(w, -3) : !x && A && (w = pIu(w, -2)), Number.isFinite(w) ? w : null;
}
var gIu,
  fIu,
  vIu,
  _Iu,
  bIu,
  yIu,
  SIu,
  kIu,
  wIu,
  CIu,
  TIu,
  EIu,
  IIu,
  xIu,
  AIu,
  RIu,
  MIu,
  DIu,
  PIu,
  LIu,
  J$t,
  O7s,
  F7s,
  oUi,
  B7s,
  NIu,
  aUi = W({
    "parse.js"() {
      I(), gxn(), gIu = "\u96F6\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D", fIu = /[\u0660-\u0669\u06F0-\u06F9\uFF10-\uFF19]/g, vIu = /[\u96F6\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D]/g, _Iu = ["%", "\u066A", "\uFF05", "\uFE6A"], bIu = ["\u2030", "\u0609"], yIu = "\uFF0E", SIu = "\uFF0C", kIu = /[%\u066A\uFF05\uFE6A]/, wIu = /[\u2030\u0609]/, CIu = /[%\u066A\uFF05\uFE6A]/g, TIu = /[\u2030\u0609]/g, EIu = /[\u0660-\u0669\u06F0-\u06F9]/, IIu = /[\u96F6\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D]/, xIu = /[0-9\u0660-\u0669\u06F0-\u06F9\uFF10-\uFF19\u96F6\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D]/, AIu = [".", ",", yIu, SIu, "\u066B", "\u066C"], RIu = /\p{Zs}/u, MIu = /\p{Cf}/u, DIu = /\p{Cf}/gu, PIu = ["+", "\uFF0B", "\uFE62"], LIu = ["-", "\u2212", "\uFF0D", "\u2012", "\u2013", "\u2014", "\uFE63"], J$t = e => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), O7s = /[-\u2212\uFF0D\u2012\u2013\u2014\uFE63]/gu, F7s = /[+\uFF0B\uFE62]/gu, oUi = /[-\u2212\uFF0D\u2012\u2013\u2014\uFE63]/, B7s = /[+\uFF0B\uFE62]/, NIu = 11111.1;
    }
  });
function U7s(e) {
  return e?.maximumFractionDigits != null || e?.minimumFractionDigits != null || e?.maximumSignificantDigits != null || e?.minimumSignificantDigits != null || e?.roundingIncrement != null || e?.roundingMode != null || e?.roundingPriority != null;
}
function OIu(e, t) {
  if (!Number.isFinite(e)) return e;
  if (!U7s(t)) {
    const s = parseFloat(e.toPrecision(15)),
      o = Math.abs(s - e),
      a = Math.min(Number.EPSILON * Math.max(1, Math.abs(e)), BIu);
    return o <= a ? s : e;
  }
  const n = mxn("en-US", {
      ...t,
      signDisplay: "auto",
      currencySign: "standard",
      notation: t.notation === "compact" ? "standard" : t.notation,
      useGrouping: !1
    }),
    i = n.format(e),
    r = Q$t(i, "en-US", t);
  return r === null ? e : n.format(r) === i ? r : e;
}
function LFv(e, t, n, i) {
  const r = Math.abs(n),
    s = Math.sign(n),
    o = r * FIu * s,
    a = e - t + o;
  if (i) return t + Math.round(a / n) * n;
  const c = s > 0 ? Math.floor(a / r) : Math.ceil(a / r);
  return t + c * r;
}
function NFv(e, t, n, i, r, s, o, a, c) {
  if (e === null) return e;
  let l = e;
  if (t != null && o && t !== 0) {
    const h = a || n === Number.MIN_SAFE_INTEGER ? r : n;
    l = LFv(l, h, t, a);
  }
  if (c && (l = o4e(l, n, i)), t == null && !U7s(s)) return l;
  const u = OIu(l, s);
  return c ? o4e(u, n, i) : u;
}
var FIu,
  BIu,
  UIu = W({
    "validate.js"() {
      I(), RRi(), gxn(), aUi(), FIu = 1e-10, BIu = 1e-10;
    }
  });
import * as $1e from "./react-runtime/react/esm-index-production.js";
import { jsxs as OFv, jsx as FFv } from "./react-runtime/react/esm-jsx-runtime-production.js";
var $7s,
  BFv = W({
    "NumberFieldRoot.js"() {
      I(), ede(), n_e(), ay(), of(), SDe(), nSl(), Hve(), AZe(), O6(), gxn(), rUi(), mG(), d_e(), Y6e(), sUi(), mp(), aUi(), UIu(), Zy(), i_(), X6e(), fN(), $7s = $1e.forwardRef(function (t, n) {
        const {
            id: i,
            min: r,
            max: s,
            smallStep: o = .1,
            step: a = 1,
            largeStep: c = 10,
            required: l = !1,
            disabled: u = !1,
            readOnly: h = !1,
            form: p,
            name: g,
            defaultValue: f = null,
            value: v,
            onValueChange: b,
            onValueCommitted: y,
            allowWheelScrub: w = !1,
            snapOnStep: E = !1,
            allowOutOfRange: x = !1,
            format: A,
            locale: M,
            render: D,
            className: L,
            inputRef: O,
            style: F,
            ...H
          } = t,
          {
            setDirty: B,
            validityData: G,
            disabled: j,
            setFilled: q,
            name: z,
            state: Y,
            validation: Z
          } = nq(),
          {
            clearErrors: X
          } = u_e(),
          K = j || u,
          Q = z ?? g,
          te = a === "any" ? 1 : a,
          [ee, ne] = $1e.useState(!1),
          oe = r ?? Number.MIN_SAFE_INTEGER,
          ce = s ?? Number.MAX_SAFE_INTEGER,
          le = r ?? 0,
          ue = A?.style,
          de = $1e.useRef(null),
          pe = xse(O, Z.inputRef),
          fe = K6e({
            id: i
          }),
          [me, Ce] = Nee({
            controlled: v,
            default: f,
            name: "NumberField",
            state: "value"
          }),
          ye = vN(me);
        Bl(() => {
          q(me !== null);
        }, [q, me]);
        const ke = tSl(),
          Re = vN(A),
          Ne = $1e.useRef(!1),
          Ke = Dl((at, Je) => {
            Ne.current = !1, y?.(at, Je);
          }),
          qe = $1e.useRef(!0),
          je = $1e.useRef(null),
          [it, Ge] = $1e.useState(() => D8t(me, M, A)),
          [Xe, Be] = $1e.useState("numeric"),
          dt = Dl(() => {
            const at = mIu(M, A),
              Je = new Set(AIu),
              ht = Ht => Ht.forEach(Pt => Je.add(Pt)),
              Ot = at.find(Ht => Ht.type === "decimal")?.value ?? N7s(M, A).decimal;
            Je.add(Ot), at.forEach(Ht => {
              Ht.type === "integer" || Ht.type === "fraction" || Ht.type === "exponentInteger" || Ht.type === "compact" || (ht(Array.from(Ht.value)), RIu.test(Ht.value) && Je.add(" "));
            });
            const Tt = ue === "percent" || ue === "unit" && A?.unit === "percent",
              Wt = ue === "percent" || ue === "unit" && A?.unit === "permille";
            return Tt && ht(_Iu), Wt && ht(bIu), ht(PIu), (oe < 0 || x) && ht(LIu), Je;
          }),
          et = Dl(at => at?.altKey ? o : at?.shiftKey ? c : te),
          Qe = Dl((at, Je) => {
            const ht = Je.event,
              Ot = Je.direction,
              Tt = Je.reason.startsWith("input-") || Je.reason === nL,
              Wt = !x || !Tt,
              Ht = NFv(at, Ot ? et(ht) * Ot : void 0, oe, ce, le, Re.current, E, ht?.altKey ?? !1, Wt),
              Pt = Ht !== me || Tt && (at !== me || qe.current === !1);
            if (Pt) {
              if (b?.(Ht, Je), Je.isCanceled) return !1;
              Ce(Ht), B(Ht !== G.initialValue), Ne.current = !0;
            }
            return je.current = Ht, qe.current && Ge(D8t(Ht, M, A)), ke(), Pt;
          }),
          lt = Dl((at, {
            direction: Je,
            currentValue: ht,
            event: Ot,
            reason: Tt
          }) => {
            const Wt = ht ?? ye.current,
              Ht = Ot;
            return typeof Wt != "number" ? Qe(0, ih(Tt, Ht)) : Qe(Wt + at * Je, ih(Tt, Ht, void 0, {
              direction: Je
            }));
          });
        Bl(function () {
          if (!qe.current) return;
          const Je = D8t(me, M, A);
          Je !== it && Ge(Je);
        }), Bl(function () {
          if (!S_t) return;
          let Je = "text";
          oe >= 0 && (Je = "decimal"), Be(Je);
        }, [oe]);
        const xe = Dl(() => {
          const at = de.current;
          if (!at) return;
          const Je = at.value.length;
          at.setSelectionRange(Je, Je), at.focus();
        });
        $1e.useEffect(function () {
          const Je = de.current;
          if (K || h || !w || !Je) return;
          function ht(Ot) {
            if (Ot.ctrlKey || eq($k(de.current)) !== de.current) return;
            const Tt = Math.abs(Ot.deltaX) > Math.abs(Ot.deltaY),
              Wt = Ot.shiftKey && Tt ? Ot.deltaX : Ot.deltaY;
            if (Wt === 0 || !Ot.shiftKey && Tt) return;
            Ot.preventDefault(), qe.current = !0;
            const Ht = et(Ot);
            lt(Ht, {
              direction: Wt > 0 ? -1 : 1,
              event: Ot,
              reason: Lys
            }) && Ke(je.current, R_t(Lys, Ot));
          }
          return VS(Je, "wheel", ht);
        }, [w, lt, K, h, et, Ke, je, ye]);
        const rt = $1e.useMemo(() => ({
            ...Y,
            disabled: K,
            readOnly: h,
            required: l,
            value: me,
            inputValue: it,
            scrubbing: ee
          }), [Y, K, h, l, me, it, ee]),
          Ue = $1e.useMemo(() => ({
            inputRef: de,
            focusInput: xe,
            minWithDefault: oe,
            maxWithDefault: ce,
            id: fe,
            setValue: Qe,
            incrementValue: lt,
            getStepAmount: et,
            allowInputSyncRef: qe,
            formatOptionsRef: Re,
            valueRef: ye,
            lastChangedValueRef: je,
            hasPendingCommitRef: Ne,
            name: Q,
            nameProp: g,
            inputMode: Xe,
            getAllowedNonNumericKeys: dt,
            min: r,
            max: s,
            setInputValue: Ge,
            locale: M,
            setIsScrubbing: ne,
            state: rt,
            onValueCommitted: Ke
          }), [de, xe, oe, ce, fe, Qe, lt, et, Re, ye, Q, g, Xe, dt, r, s, Ge, M, rt, Ke]),
          mt = pp("div", t, {
            ref: n,
            state: rt,
            props: H,
            stateAttributesMapping: BMn
          });
        return OFv(iUi.Provider, {
          value: Ue,
          children: [mt, FFv("input", {
            ...Z.getValidationProps(K, {
              onFocus() {
                xe();
              },
              onChange(at) {
                if (at.nativeEvent.defaultPrevented || K || h) return;
                const Je = at.currentTarget.valueAsNumber,
                  ht = Number.isNaN(Je) ? null : Je,
                  Ot = ih(nL, at.nativeEvent);
                Qe(ht, Ot), X(Q), Z.change(je.current ?? ht);
              }
            }),
            ref: pe,
            type: "number",
            form: p,
            name: Q,
            value: me ?? "",
            min: r,
            max: s,
            step: a,
            disabled: K,
            readOnly: h,
            required: l,
            "aria-hidden": !0,
            tabIndex: -1,
            style: Q ? T_t : xZe,
            suppressHydrationWarning: !0
          })]
        });
      }), process.env.NODE_ENV !== "production" && ($7s.displayName = "NumberFieldRoot");
    }
  });
import * as UFv from "./react-runtime/react/esm-index-production.js";
var H7s,
  $Fv = W({
    "NumberFieldGroup.js"() {
      I(), rUi(), sUi(), mp(), H7s = UFv.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            style: s,
            ...o
          } = t,
          {
            state: a
          } = L7s();
        return pp("div", t, {
          ref: n,
          state: a,
          props: [{
            role: "group"
          }, o],
          stateAttributesMapping: BMn
        });
      }), process.env.NODE_ENV !== "production" && (H7s.displayName = "NumberFieldGroup");
    }
  });
function HFv() {
  const e = oF(GIu.create).current;
  return DAi(e.disposeEffect), e;
}
var $Iu,
  HIu,
  WIu,
  W7s,
  GIu,
  WFv = W({
    "useInterval.js"() {
      I(), R$(), PAi(), lF(), $Iu = Object.defineProperty, HIu = (e, t, n) => t in e ? $Iu(e, t, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : e[t] = n, WIu = (e, t, n) => HIu(e, typeof t != "symbol" ? t + "" : t, n), W7s = 0, GIu = class EXm extends i_e {
        constructor() {
          super(...arguments), WIu(this, "clear", () => {
            this.currentId !== W7s && (clearInterval(this.currentId), this.currentId = W7s);
          });
        }
        static create() {
          return new EXm();
        }
        start(t, n) {
          this.clear(), this.currentId = setInterval(() => {
            n();
          }, t);
        }
      };
    }
  });
import * as zPe from "./react-runtime/react/esm-index-production.js";
function eHt(e) {
  return e === "touch" || e === "pen";
}
function GFv(e) {
  const {
      disabled: t,
      tick: n,
      onStop: i,
      tickDelay: r = jIu,
      startDelay: s = VIu,
      scrollDistance: o = qIu,
      elementRef: a
    } = e,
    c = tL(),
    l = HFv(),
    u = tL(),
    h = zPe.useRef(!1),
    p = zPe.useRef(0),
    g = zPe.useRef({
      x: 0,
      y: 0
    }),
    f = zPe.useRef(!1),
    v = zPe.useRef(!1),
    b = zPe.useRef(""),
    y = zPe.useRef(Bw),
    w = zPe.useRef(Bw),
    E = Dl(() => {
      u.clear(), c.clear(), l.clear(), y.current(), p.current = 0;
    });
  function x(D) {
    E();
    const L = a.current;
    if (!L) return;
    const O = kA(L);
    function F(H) {
      H.preventDefault();
    }
    if (y.current = VS(O, "contextmenu", F), w.current(), w.current = VS(O, "pointerup", H => {
      h.current = !1, E(), i?.(H);
    }, {
      once: !0
    }), !n(D)) {
      E();
      return;
    }
    c.start(s, () => {
      l.start(r, () => {
        n(D) || E();
      });
    });
  }
  zPe.useEffect(() => () => {
    E(), w.current();
  }, [E]), zPe.useEffect(() => {
    t && (h.current = !1, f.current = !1, b.current = "", E());
  }, [t, E]);
  const A = {
      onTouchStart() {
        f.current = !0;
      },
      onTouchEnd() {
        f.current = !1;
      },
      onPointerDown(D) {
        if (D.defaultPrevented || D.button || t) return;
        b.current = D.pointerType, v.current = !1, h.current = !0, g.current = {
          x: D.clientX,
          y: D.clientY
        }, eHt(D.pointerType) ? u.start(zIu, () => {
          const O = p.current;
          p.current = 0, h.current && O < KIu ? (x(D.nativeEvent), v.current = !0) : (v.current = !1, E());
        }) : (D.preventDefault(), x(D.nativeEvent));
      },
      onPointerUp(D) {
        eHt(D.pointerType) && (h.current = !1);
      },
      onPointerMove(D) {
        if (t || !eHt(D.pointerType) || !h.current) return;
        p.current += 1;
        const {
            x: L,
            y: O
          } = g.current,
          F = L - D.clientX,
          H = O - D.clientY;
        F ** 2 + H ** 2 > o ** 2 && E();
      },
      onMouseEnter(D) {
        D.defaultPrevented || t || !h.current || f.current || eHt(b.current) || x(D.nativeEvent);
      },
      onMouseLeave() {
        f.current || E();
      },
      onMouseUp() {
        f.current || E();
      }
    },
    M = Dl(D => D.defaultPrevented ? !0 : eHt(b.current) ? v.current : D.detail !== 0);
  return {
    pointerHandlers: A,
    shouldSkipClick: M
  };
}
var jIu,
  VIu,
  qIu,
  zIu,
  KIu,
  jFv = W({
    "usePressAndHold.js"() {
      I(), ede(), e0(), lF(), WFv(), ay(), Uw(), jIu = 60, VIu = 400, qIu = 8, zIu = 50, KIu = 3;
    }
  });
function YIu(e, t, n) {
  const {
      render: i,
      className: r,
      disabled: s = !1,
      nativeButton: o = !0,
      style: a,
      ...c
    } = e,
    {
      allowInputSyncRef: l,
      formatOptionsRef: u,
      getStepAmount: h,
      id: p,
      incrementValue: g,
      inputRef: f,
      focusInput: v,
      maxWithDefault: b,
      minWithDefault: y,
      setValue: w,
      state: E,
      valueRef: x,
      locale: A,
      lastChangedValueRef: M,
      onValueCommitted: D
    } = L7s(),
    {
      disabled: L,
      readOnly: O,
      value: F,
      inputValue: H
    } = E,
    B = F != null && (n ? F >= b : F <= y),
    G = s || L || B,
    j = n ? uSl : dSl;
  function q(te) {
    const ee = !l.current;
    if (l.current = !0, !ee) {
      M.current = x.current;
      return;
    }
    const ne = Q$t(H, A, u.current);
    if (ne !== null) {
      const oe = ih(j, te);
      w(ne, oe), oe.isCanceled || (x.current = ne);
    }
  }
  const {
      pointerHandlers: z,
      shouldSkipClick: Y
    } = GFv({
      disabled: G || O,
      elementRef: f,
      tick(te) {
        const ee = h(te);
        return g(ee, {
          direction: n ? 1 : -1,
          event: te,
          reason: j
        });
      },
      onStop(te) {
        const ee = M.current ?? x.current;
        D(ee, R_t(j, te));
      }
    }),
    Z = {
      disabled: G,
      "aria-label": n ? "Increase" : "Decrease",
      "aria-controls": p,
      tabIndex: -1,
      style: XIu,
      ...z,
      onClick(te) {
        const ee = G || O;
        if (te.defaultPrevented || ee || Y(te)) return;
        q(te.nativeEvent);
        const ne = h(te),
          oe = x.current;
        g(ne, {
          direction: n ? 1 : -1,
          event: te.nativeEvent,
          reason: j
        });
        const ce = M.current ?? x.current;
        ce !== oe && D(ce, R_t(j, te.nativeEvent));
      },
      onPointerDown(te) {
        te.defaultPrevented || O || te.button || G || (q(te.nativeEvent), M.current = null, eHt(te.pointerType) || v(), z.onPointerDown(te));
      }
    },
    {
      getButtonProps: X,
      buttonRef: K
    } = D$({
      disabled: G || O,
      native: o,
      focusableWhenDisabled: !0
    }),
    Q = {
      ...E,
      disabled: G
    };
  return pp("button", e, {
    ref: [t, K],
    state: Q,
    props: [Z, c, X],
    stateAttributesMapping: BMn
  });
}
var XIu,
  ZIu = W({
    "useNumberFieldStepperButton.js"() {
      I(), mp(), jFv(), aUi(), Zy(), rUi(), sUi(), i_(), P$(), XIu = {
        WebkitUserSelect: "none",
        userSelect: "none"
      };
    }
  });
import * as VFv from "./react-runtime/react/esm-index-production.js";
var G7s,
  qFv = W({
    "NumberFieldIncrement.js"() {
      I(), ZIu(), G7s = VFv.forwardRef(function (t, n) {
        return YIu(t, n, !0);
      }), process.env.NODE_ENV !== "production" && (G7s.displayName = "NumberFieldIncrement");
    }
  });
import * as zFv from "./react-runtime/react/esm-index-production.js";
var j7s,
  KFv = W({
    "NumberFieldDecrement.js"() {
      I(), ZIu(), j7s = zFv.forwardRef(function (t, n) {
        return YIu(t, n, !1);
      }), process.env.NODE_ENV !== "production" && (j7s.displayName = "NumberFieldDecrement");
    }
  });
import * as V7s from "./react-runtime/react/esm-index-production.js";