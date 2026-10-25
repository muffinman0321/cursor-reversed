function Wjt(t, e) {
  return n => {
    t?.(n), n.defaultPrevented || e(n);
  };
}
var bga = L({
  "composeEventHandlers.js"() {
    "use strict";

    E();
  }
});
function I41(t) {
  const e = PFh.exec(t);
  return e ? {
    originalStartLine: Number(e[1]),
    modifiedStartLine: Number(e[2])
  } : {};
}
function IFh(t) {
  return t.startsWith("diff ") || t.startsWith("index ") || t.startsWith("--- ") || t.startsWith("+++ ");
}
function xFh(t) {
  const e = t.split(/\r?\n/),
    n = [],
    i = [];
  let r = !1,
    s = !1,
    o,
    a;
  for (const l of e) {
    if (l.startsWith("@@")) {
      r = !0, s = !0;
      const d = I41(l);
      o ?? (o = d.originalStartLine), a ?? (a = d.modifiedStartLine);
      continue;
    }
    if (r && IFh(l) && (r = !1), !r || l.startsWith("\\ No newline at end of file")) continue;
    const c = l.charAt(0),
      u = l.length > 0 ? l.slice(1) : "";
    switch (c) {
      case "+":
        i.push(u);
        break;
      case "-":
        n.push(u);
        break;
      case " ":
        n.push(u), i.push(u);
        break;
      default:
        n.push(l), i.push(l);
        break;
    }
  }
  if (!s) {
    const l = [],
      c = [];
    for (const u of e) {
      if (u.startsWith("\\ No newline at end of file") || u.startsWith("@@") || IFh(u)) continue;
      const d = u.charAt(0),
        h = u.length > 0 ? u.slice(1) : "";
      switch (d) {
        case "+":
          c.push(h);
          break;
        case "-":
          l.push(h);
          break;
        case " ":
          l.push(h), c.push(h);
          break;
        default:
          l.push(u), c.push(u);
          break;
      }
    }
    return {
      original: l.join(`
`),
      modified: c.join(`
`),
      originalStartLine: o,
      modifiedStartLine: a
    };
  }
  return {
    original: n.join(`
`),
    modified: i.join(`
`),
    originalStartLine: o,
    modifiedStartLine: a
  };
}
function AFh(t) {
  const e = t.lastIndexOf(".");
  return e === -1 || e === t.length - 1 ? "" : t.slice(e + 1);
}
function RFh(t) {
  const e = t.split(/\r?\n/),
    n = 50;
  for (let i = 0; i < Math.min(e.length, n); i++) {
    const r = e[i];
    if (r.startsWith("diff --git ")) {
      const s = MFh.exec(r),
        o = s?.[2] ?? s?.[1];
      if (o) {
        const a = AFh(o);
        if (a) return a;
      }
    }
    if (r.startsWith("+++ ") || r.startsWith("--- ")) {
      const s = r.slice(4).trim();
      if (s === "/dev/null") continue;
      const o = s.startsWith("a/") || s.startsWith("b/") ? s.slice(2) : s;
      if (o.length > 0) {
        const a = AFh(o);
        if (a) return a;
      }
    }
  }
  return "text";
}
var PFh,
  MFh,
  DFh = L({
    "parse-unified-diff.js"() {
      "use strict";

      E(), PFh = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/, MFh = /^diff --git a\/(.+?) b\/(.+)$/;
    }
  });
function yga(t) {
  return t === OFh || t === FFh;
}
function Sga(t, e, n) {
  for (let i = e; i < n; i++) if (!yga(t.charCodeAt(i))) return !1;
  return !0;
}
function x41(t) {
  for (let e = 0; e < t.length; e++) if (!yga(t.charCodeAt(e))) return !1;
  return !0;
}
function kga(t, e, n) {
  let i = 0;
  for (let r = e; r < n && yga(t.charCodeAt(r)); r++) i++;
  return i;
}
function NFh(t, e, n) {
  return e > n && t.charCodeAt(e - 1) === UFh ? e - 1 : e;
}
function A41(t) {
  const e = t.length;
  let n = Number.POSITIVE_INFINITY,
    i = 0;
  for (let r = 0; r < e; r++) {
    if (t.charCodeAt(r) !== BFh) continue;
    const s = NFh(t, r, i);
    if (!Sga(t, i, s)) {
      const o = kga(t, i, s);
      if (o < n && (n = o, n === 0)) return 0;
    }
    i = r + 1;
  }
  if (i < e) {
    const r = NFh(t, e, i);
    if (!Sga(t, i, r)) {
      const s = kga(t, i, r);
      s < n && (n = s);
    }
  }
  return n;
}
function R41(t) {
  const e = t.length;
  if (e === 0) return t;
  if (!t.includes(`
`)) {
    if (Sga(t, 0, e)) return t;
    const r = kga(t, 0, e);
    return r === 0 ? t : t.slice(r);
  }
  const n = A41(t);
  if (n === Number.POSITIVE_INFINITY || n === 0) return t;
  const i = t.split(`
`);
  for (let r = 0; r < i.length; r++) {
    const s = i[r],
      o = s.endsWith("\r"),
      a = o ? s.slice(0, -1) : s;
    x41(a) || (i[r] = a.slice(n) + (o ? "\r" : ""));
  }
  return i.join(`
`);
}
function LFh(t, e, n) {
  return e && !n ? t : R41(t);
}
var OFh,
  FFh,
  BFh,
  UFh,
  P41 = L({
    "trim-leading-whitespace.js"() {
      "use strict";

      E(), OFh = 32, FFh = 9, BFh = 10, UFh = 13;
    }
  });
function x5r(t) {
  if (!t) return {};
  const e = {};
  t & 1 && (e.fontStyle = "italic"), t & 2 && (e.fontWeight = "bold");
  const n = [];
  return t & 4 && n.push("underline"), t & 8 && n.push("line-through"), n.length > 0 && (e.textDecoration = n.join(" ")), e;
}
function rrt(t) {
  return t.split(/\r\n|\r|\n/).map(e => [{
    content: e,
    col: 0
  }]);
}
var srt = L({
  "code-token.js"() {
    "use strict";

    E();
  }
});
function M41(t) {
  if (!(t instanceof TypeError)) return null;
  const e = jFh.exec(t.message)?.[1];
  return e !== void 0 && URL.canParse(e) ? e : null;
}
function D41(t, e) {
  let n = null,
    i = null,
    r = 0;
  return async () => {
    if (n !== null) return n.value;
    try {
      if (i === null) return n = {
        value: e(await t())
      }, n.value;
      const s = new URL(i);
      r += 1, s.searchParams.set("retry", String(r));
      const o = await import(s.href);
      return n = {
        value: e(o)
      }, n.value;
    } catch (s) {
      throw i = M41(s) ?? i, s;
    }
  };
}
var jFh,
  N41 = L({
    "retrying-import.js"() {
      "use strict";

      E(), jFh = /dynamically imported module: (\S+)$/;
    }
  });
import { lazy as L41 } from "./react-runtime/react/esm-index-production.js";
function $Fh(t, e) {
  const n = D41(t, a => ({
    module: a,
    component: {
      default: e(a)
    }
  }));
  let i = null;
  const r = async () => (i = await n(), i.module),
    s = async () => {
      for (let a = 1;; a++) try {
        return await n();
      } catch (l) {
        if (a >= HFh) throw l;
        await O41(WFh * 2 ** (a - 1));
      }
    };
  return {
    Component: L41(() => i === null ? s().then(a => (i = a, a.component)) : F41(i.component)),
    preload: r
  };
}
function O41(t) {
  return new Promise(e => {
    setTimeout(e, t);
  });
}
function F41(t) {
  return Object.assign(Promise.resolve(t), {
    then(e) {
      return Promise.resolve(e?.(t));
    }
  });
}
var HFh,
  WFh,
  GFh = L({
    "preloadable-lazy.js"() {
      "use strict";

      E(), N41(), HFh = 3, WFh = 500;
    }
  });
import * as qFh from "./react-runtime/react/esm-index-production.js";
function B41() {
  return qFh.useContext(wga);
}
var wga,
  U41 = L({
    "ToggleGroupContext.js"() {
      E(), wga = qFh.createContext(void 0), process.env.NODE_ENV !== "production" && (wga.displayName = "ToggleGroupContext");
    }
  });
import * as j41 from "./react-runtime/react/esm-index-production.js";
function zFh(t = {}) {
  const {
      highlightItemOnHover: e,
      highlightedIndex: n,
      onHighlightedIndexChange: i
    } = UMr(),
    {
      ref: r,
      index: s
    } = dWe(t),
    o = n === s,
    a = j41.useRef(null),
    l = Ioe(r, a);
  return {
    compositeProps: {
      tabIndex: o ? 0 : -1,
      onFocus() {
        i(s);
      },
      onMouseMove() {
        const u = a.current;
        if (!e || !u) return;
        const d = u.hasAttribute("disabled") || u.ariaDisabled === "true";
        !o && !d && u.focus();
      }
    },
    compositeRef: l,
    index: s
  };
}
var VFh = L({
  "useCompositeItem.js"() {
    E(), e_e(), Uui(), hWe();
  }
});
function Cga(t) {
  const {
      render: e,
      className: n,
      style: i,
      state: r = SA,
      props: s = Dz,
      refs: o = Dz,
      metadata: a,
      stateAttributesMapping: l,
      tag: c = "div",
      ...u
    } = t,
    {
      compositeProps: d,
      compositeRef: h
    } = zFh({
      metadata: a
    });
  return Dm(c, t, {
    state: r,
    ref: [h, ...o],
    props: [d, ...s, u],
    stateAttributesMapping: l
  });
}
var Tga = L({
  "CompositeItem.js"() {
    E(), kE(), Nm(), VFh();
  }
});
import * as Ega from "./react-runtime/react/esm-index-production.js";
import { jsx as $41 } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Iga,
  H41 = L({
    "Toggle.js"() {
      E(), r_e(), BMr(), b2(), Nm(), U41(), Lz(), Tga(), WS(), Kb(), Iga = Ega.forwardRef(function (e, n) {
        const {
            className: i,
            defaultPressed: r = !1,
            disabled: s = !1,
            form: o,
            onPressedChange: a,
            pressed: l,
            render: c,
            type: u,
            value: d,
            nativeButton: h = !0,
            style: p,
            ...f
          } = e,
          g = pR(d || void 0),
          _ = B41(),
          b = _?.value ?? [],
          y = (s || _?.disabled) ?? !1;
        process.env.NODE_ENV !== "production" && Ega.useEffect(() => {
          _ && d === void 0 && _.isValueInitialized && gSt("A `<Toggle>` component rendered in a `<ToggleGroup>` has no explicit `value` prop.", "This will cause issues between the Toggle Group and Toggle values.", "Provide the `<Toggle>` with a `value` prop matching the `<ToggleGroup>` values prop type.");
        }, [_, d, _?.isValueInitialized]);
        const [S, k] = fne({
            controlled: _ ? g !== void 0 && b.indexOf(g) > -1 : l,
            default: r,
            name: "Toggle",
            state: "pressed"
          }),
          {
            getButtonProps: w,
            buttonRef: T
          } = Nz({
            disabled: y,
            native: h
          }),
          I = {
            disabled: y,
            pressed: S
          },
          A = [T, n],
          P = [{
            "aria-pressed": S,
            onClick(O) {
              const U = !S,
                j = fp(ZN, O.nativeEvent);
              a?.(U, j), !j.isCanceled && (g && _?.setGroupValue?.(g, U, j), !j.isCanceled && k(U));
            }
          }, f, w],
          M = Dm("button", e, {
            enabled: !_,
            state: I,
            ref: A,
            props: P
          }),
          N = Ega.useMemo(() => ({
            disabled: y,
            focusableWhenDisabled: !1
          }), [y]);
        return _ ? $41(Cga, {
          tag: "button",
          render: c,
          className: i,
          style: p,
          metadata: N,
          state: I,
          refs: A,
          props: P
        }) : M;
      }), process.env.NODE_ENV !== "production" && (Iga.displayName = "Toggle");
    }
  }),
  KFh,
  Bmi,
  YFh,
  XFh,
  Umi,
  W41 = L({
    "icon-button.stylex.js"() {
      "use strict";

      E(), YMr(), Gui(), VMr(), KFh = {
        root: {
          kysU6D: "ui-jyslct",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kB7OPa: "ui-9f619",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kMzoRj: "ui-c342km",
          ksu8eU: "ui-ng3xce",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kkrTdU: "ui-1ypdohk ui-1j1ks5o",
          kSiTet: null,
          kfzvcC: "ui-67bb7w ui-7gqb9v",
          kVAEAm: "ui-1fxuinm",
          $$css: !0
        }
      }, Bmi = {
        sm: {
          kzqmXN: "ui-16bvwqk",
          $$css: !0
        },
        md: {
          kzqmXN: "ui-1eu7oa3",
          $$css: !0
        },
        lg: {
          kzqmXN: "ui-jst10v",
          $$css: !0
        },
        xl: {
          kzqmXN: "ui-mjrt60",
          $$css: !0
        }
      }, YFh = {
        rounded: {
          kaIpWk: "ui-1i4c3av",
          $$css: !0
        }
      }, XFh = {
        sm: {
          keoZOQ: "ui-vqhhvk",
          k71WvV: "ui-1bk7dnq",
          k1K539: "ui-1dy9ubm",
          keTefX: "ui-1fesk1l",
          $$css: !0
        },
        md: {
          keoZOQ: "ui-kv60qn",
          k71WvV: "ui-xku7nj",
          k1K539: "ui-1hi8m59",
          keTefX: "ui-13srazm",
          $$css: !0
        },
        lg: {
          keoZOQ: "ui-4xtw7q",
          k71WvV: "ui-7quaee",
          k1K539: "ui-eci9o5",
          keTefX: "ui-1na8g2l",
          $$css: !0
        },
        xl: {
          keoZOQ: "ui-1fm9hdn",
          k71WvV: "ui-tyhy2u",
          k1K539: "ui-foffu7",
          keTefX: "ui-1tnioq7",
          $$css: !0
        }
      }, Umi = {
        root: [KFh.root, Wui.root],
        size: {
          sm: [NRe.sm, H6e.sm, Bmi.sm],
          md: [NRe.md, H6e.md, Bmi.md],
          lg: [NRe.lg, H6e.lg, Bmi.lg],
          xl: [NRe.xl, H6e.xl, Bmi.xl]
        },
        contentFrame: XFh,
        rounded: YFh.rounded
      };
    }
  }),
  xga,
  QFh,
  ZFh = L({
    "IconButton.types.js"() {
      "use strict";

      E(), xga = "md", QFh = "ghost";
    }
  });
function JFh(t, e) {
  if (t !== void 0 && xMr(t)) return yn(Rga.root, ggh(t), e);
  const n = yn(Rga.root, e);
  return t === void 0 ? n : {
    ...n,
    style: {
      ...n.style,
      "--icon-size": typeof t == "number" ? `${t}px` : t
    }
  };
}
function e4h(t, e, n, i, r) {
  if (process.env.NODE_ENV === "production" || i || r) return;
  const s = `${t}-${typeof e == "string" ? e : "custom"}-${n}`;
  if (Aga.has(s)) return;
  Aga.add(s);
  const o = t === "IconButton" ? "button" : "toggle";
  console.warn(`[${t}] Icon-only ${o} with icon="${typeof e == "string" ? e : "custom"}" is missing an accessible name. Add aria-label or aria-labelledby to ensure screen reader users can understand the ${o}'s purpose.`);
}
function G41({
  variant: t,
  rounded: e,
  frame: n,
  size: i,
  tone: r,
  indicatorDot: s
}) {
  return {
    "data-variant": t,
    "data-rounded": e || void 0,
    "data-frame": n,
    "data-size": i,
    "data-tone": r,
    "data-fg-channel": "icon",
    "data-indicator-dot": s || void 0
  };
}
function t4h({
  enforcedRootStyle: t,
  frame: e,
  indicatorDot: n,
  rootStyle: i,
  rounded: r,
  size: s,
  tone: o,
  variant: a
}) {
  const l = Cia(a, o);
  return {
    dataAttrs: G41({
      frame: e,
      indicatorDot: n,
      rounded: r,
      size: s,
      tone: o,
      variant: a
    }),
    rootAttrs: yn(Umi.root, MRe.appearance, l.applyControlTone && GMr.foreground, l.applyControlTone && o !== void 0 && Eia[o], a === "ghost" && (o === "secondary" || o === "tertiary") && Ugh[o], l.applyFilledColors && MRe.colors, l.applyNonFilledBackground && nUt.background, (a === "outline" || a === "ghost") && qMr(o) && Aia[o], a === "outline" && nUt.outline, a === "outline" && qMr(o) && Ria[o], a === "media" && MRe.media, MRe.press, s !== "xs" && Umi.size[s], r && Umi.rounded, e === "content" && s !== "xs" && Umi.contentFrame[s], t, i)
  };
}
function n4h({
  size: t,
  iconSize: e,
  disabled: n,
  variant: i,
  tone: r,
  frame: s,
  enforced: o
}) {
  const a = t ?? o?.iconButtonSize ?? xga,
    l = i ?? o?.iconButtonVariant ?? QFh,
    c = a === "xs" ? void 0 : Mia[a];
  return {
    size: a,
    innerIconSize: e ?? o?.iconButtonIconSize ?? c,
    disabled: n ?? o?.disabled,
    variant: l,
    frame: s ?? o?.iconButtonFrame ?? "container",
    tone: $ui(r ?? o?.iconButtonTone ?? (l === "primary" ? Hui : void 0))
  };
}
var Aga,
  Rga,
  i4h = L({
    "IconButton.chrome.js"() {
      "use strict";

      E(), Za(), Tia(), Iia(), xia(), W41(), Pia(), Hgh(), vyn(), xd(), ZFh(), Aga = new Set(), Rga = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-1oai4fc",
          kZKoxP: "ui-higkf7",
          kGuDYH: "ui-1tachi3",
          kLWn49: "ui-o5v014",
          $$css: !0
        }
      };
    }
  });
import { jsx as Gjt, jsxs as q41 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as r4h } from "./react-runtime/react/esm-compiler-runtime-production.js";
function s4h(t, e, n, i) {
  return typeof t == "string" ? Gjt($t, {
    "aria-hidden": "true",
    name: t,
    rootStyle: i,
    size: n,
    variant: e
  }) : Gjt("span", {
    ...JFh(n),
    "aria-hidden": "true",
    children: t
  });
}
function z41(t) {
  const e = r4h(19),
    {
      icon: n,
      pressedIcon: i,
      pressed: r,
      iconVariant: s,
      iconSize: o,
      iconStyle: a
    } = t,
    l = !r || void 0;
  let c;
  e[0] !== n || e[1] !== o || e[2] !== a || e[3] !== s ? (c = s4h(n, s, o, a), e[0] = n, e[1] = o, e[2] = a, e[3] = s, e[4] = c) : c = e[4];
  let u;
  e[5] !== l || e[6] !== c ? (u = Gjt("span", {
    className: "ui-1ms6mhf ui-gkxs2y ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1g0ag68 ui-g01cxk ui-6rycqq ui-fimr68 ui-1owdx9d ui-tea3wc ui-1qzdkne ui-nejef0 ui-4wkmsb ui-7pq1vu ui-6ekqhr",
    "data-swap-active": l,
    children: c
  }), e[5] = l, e[6] = c, e[7] = u) : u = e[7];
  const d = r || void 0;
  let h;
  e[8] !== o || e[9] !== a || e[10] !== s || e[11] !== i ? (h = s4h(i, s, o, a), e[8] = o, e[9] = a, e[10] = s, e[11] = i, e[12] = h) : h = e[12];
  let p;
  e[13] !== d || e[14] !== h ? (p = Gjt("span", {
    className: "ui-1ms6mhf ui-gkxs2y ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1g0ag68 ui-g01cxk ui-6rycqq ui-fimr68 ui-1owdx9d ui-tea3wc ui-1qzdkne ui-nejef0 ui-4wkmsb ui-7pq1vu ui-6ekqhr",
    "data-swap-active": d,
    children: h
  }), e[13] = d, e[14] = h, e[15] = p) : p = e[15];
  let f;
  return e[16] !== u || e[17] !== p ? (f = q41("span", {
    className: "ui-rvj5dj ui-6s0dn4 ui-1o2pa38 ui-c8icb0 ui-47corl ui-1heor9g",
    "aria-hidden": "true",
    children: [u, p]
  }), e[16] = u, e[17] = p, e[18] = f) : f = e[18], f;
}
function s2e(t) {
  const e = r4h(52);
  let n, i, r, s, o, a, l, c, u, d, h, p, f, g, _;
  e[0] !== t ? ({
    icon: o,
    pressedIcon: h,
    iconVariant: p,
    variant: _,
    rounded: u,
    frame: s,
    size: d,
    iconSize: a,
    tone: g,
    rootStyle: c,
    iconStyle: l,
    disabled: r,
    "aria-label": n,
    "aria-labelledby": i,
    ...f
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f, e[14] = g, e[15] = _) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13], g = e[14], _ = e[15]);
  const b = h === void 0 ? o : h,
    y = p === void 0 ? "outline" : p,
    S = $6e();
  let k, w, T, I, A, P;
  if (e[16] !== n || e[17] !== i || e[18] !== r || e[19] !== S || e[20] !== s || e[21] !== o || e[22] !== a || e[23] !== c || e[24] !== u || e[25] !== d || e[26] !== f || e[27] !== g || e[28] !== _) {
    const {
      size: O,
      innerIconSize: U,
      disabled: j,
      variant: $,
      tone: H,
      frame: W
    } = n4h({
      disabled: r,
      enforced: S,
      frame: s,
      iconSize: a,
      size: d,
      tone: g,
      variant: _
    });
    T = U, w = j, e4h("ToggleIconButton", o, $, n, i), I = t4h({
      enforcedRootStyle: S?.iconButtonRootStyle,
      frame: W,
      rootStyle: c,
      rounded: u,
      size: O,
      tone: H,
      variant: $
    }), k = Iga, A = f, P = pi("ui-icon-button", I.rootAttrs.className), e[16] = n, e[17] = i, e[18] = r, e[19] = S, e[20] = s, e[21] = o, e[22] = a, e[23] = c, e[24] = u, e[25] = d, e[26] = f, e[27] = g, e[28] = _, e[29] = k, e[30] = w, e[31] = T, e[32] = I, e[33] = A, e[34] = P;
  } else k = e[29], w = e[30], T = e[31], I = e[32], A = e[33], P = e[34];
  let M;
  e[35] !== S?.iconButtonIconStyle || e[36] !== o || e[37] !== l || e[38] !== y || e[39] !== T || e[40] !== b ? (M = (O, U) => Gjt("button", {
    ...O,
    "data-pressed": void 0,
    children: Gjt(z41, {
      icon: o,
      iconSize: T,
      iconStyle: [S?.iconButtonIconStyle, l],
      iconVariant: y,
      pressed: U.pressed,
      pressedIcon: b
    })
  }), e[35] = S?.iconButtonIconStyle, e[36] = o, e[37] = l, e[38] = y, e[39] = T, e[40] = b, e[41] = M) : M = e[41];
  let N;
  return e[42] !== k || e[43] !== n || e[44] !== i || e[45] !== w || e[46] !== I.dataAttrs || e[47] !== I.rootAttrs.style || e[48] !== A || e[49] !== P || e[50] !== M ? (N = Gjt(k, {
    ...A,
    className: P,
    style: I.rootAttrs.style,
    ...I.dataAttrs,
    "aria-label": n,
    "aria-labelledby": i,
    "data-component": "toggle-icon-button",
    disabled: w,
    render: M
  }), e[42] = k, e[43] = n, e[44] = i, e[45] = w, e[46] = I.dataAttrs, e[47] = I.rootAttrs.style, e[48] = A, e[49] = P, e[50] = M, e[51] = N) : N = e[51], N;
}
var qjt = L({
  "ToggleIconButton.js"() {
    "use strict";

    E(), rv(), i4h(), xd(), uR(), H41();
  }
});
function V41(t, e, n, i) {
  const r = e ? o4h : 0;
  switch (t) {
    case void 0:
      return {
        sync: !e,
        asyncDebounceMs: r
      };
    case "sync":
      return {
        tokenization: {
          kind: "inline"
        }
      };
    case "async":
    case "worker":
      {
        if (e) return {
          tokenization: {
            kind: "worker",
            debounceMs: r,
            onRefusal: "plain"
          }
        };
        const s = t === "worker" ? null : n;
        return {
          tokenization: {
            kind: "inline-when-warm",
            ...(s === void 0 ? {} : {
              scheduleWarmup: s
            }),
            ...(i === void 0 ? {} : {
              scheduleApply: i
            })
          }
        };
      }
  }
}
var o4h,
  K41 = L({
    "code-block-tokenization.js"() {
      "use strict";

      E(), o4h = 120;
    }
  });
import { jsx as Y41 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as X41 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Q41, useContext as Z41 } from "./react-runtime/react/esm-index-production.js";
function Pga(t) {
  const e = X41(3),
    {
      variant: n,
      children: i
    } = t,
    r = n;
  let s;
  return e[0] !== i || e[1] !== r ? (s = Y41(Mga.Provider, {
    value: r,
    children: i
  }), e[0] = i, e[1] = r, e[2] = s) : s = e[2], s;
}
function AWe() {
  return Z41(Mga);
}
var a4h,
  Mga,
  RSn = L({
    "file-icon-variant-context.js"() {
      "use strict";

      E(), a4h = "seti", Mga = Q41(a4h);
    }
  });
function J41(t) {
  return new Set([new URL(t.portalBaseUrl).hostname, new URL(t.portalWwwBaseUrl).hostname]);
}
var l4h,
  e91 = L({
    "cursor-web-base-urls.js"() {
      "use strict";

      E(), l4h = {
        portalBaseUrl: "https://cursor.com",
        portalWwwBaseUrl: "https://www.cursor.com"
      };
    }
  });
function c4h(t) {
  return p4h.test(t);
}
function A5r(t) {
  return t.startsWith("bc-") && c4h(t.slice(3));
}
function u4h(t) {
  return t === "changes" || t === "desktop";
}
function t91(t) {
  return t.startsWith("/") && t.slice(1).split("/").every(e => e !== "" && e !== "." && e !== "..");
}
function Dga({
  path: t,
  startLine: e,
  endLine: n
}) {
  if (!t91(t)) return "invalid";
  if (e === void 0) return n === void 0 ? {
    path: t
  } : "invalid";
  const i = Lga.test(e) ? Number(e) : NaN,
    r = n === void 0 ? void 0 : Lga.test(n) ? Number(n) : NaN;
  return !Number.isSafeInteger(i) || i < 1 || r !== void 0 && (!Number.isSafeInteger(r) || r < i) ? "invalid" : r === void 0 ? {
    path: t,
    startLine: i
  } : {
    path: t,
    startLine: i,
    endLine: r
  };
}
function n91(t) {
  const e = t.split("&").map(l => {
      const c = l.indexOf("=");
      return c < 0 ? {
        key: l,
        value: void 0
      } : {
        key: l.slice(0, c),
        value: l.slice(c + 1)
      };
    }),
    n = e.filter(({
      key: l
    }) => l === "file"),
    i = e.filter(({
      key: l
    }) => l === "L"),
    [r] = n,
    [s] = i;
  if (r === void 0) return;
  if (n.length > 1 || i.length > 1 || n.length + i.length < e.length || r.value === void 0) return "invalid";
  let o;
  try {
    o = decodeURIComponent(r.value);
  } catch {
    return "invalid";
  }
  if (s === void 0) return Dga({
    path: o
  });
  const a = m4h.exec(s.value ?? "");
  return a?.[1] === void 0 ? "invalid" : Dga({
    path: o,
    startLine: a[1],
    endLine: a[2]
  });
}
function i91(t) {
  if (t.get("app") !== "files" || !t.has("path")) return;
  const [e, ...n] = t.getAll("path"),
    [i, ...r] = t.getAll("startLine"),
    [s, ...o] = t.getAll("endLine");
  return e === void 0 || n.length + r.length + o.length > 0 ? "invalid" : Dga({
    path: e,
    startLine: i,
    endLine: s
  });
}
function d4h(t, e) {
  const n = i91(e);
  return n !== void 0 ? n === "invalid" ? {
    kind: "cloud",
    id: t
  } : {
    kind: "cloud",
    id: t,
    file: n
  } : h4h(t, e);
}
function h4h(t, e) {
  const n = e.get("app");
  return n === "code" ? {
    kind: "cloud",
    id: t,
    view: "changes"
  } : n === "desktop" ? {
    kind: "cloud",
    id: t,
    view: "desktop"
  } : {
    kind: "cloud",
    id: t
  };
}
function r91(t) {
  for (const e of ["selectedBcId", "id"]) {
    const n = t.get(e);
    if (n !== null && A5r(n)) return n;
  }
}
function s91(t) {
  try {
    const e = new URL(t.trim(), Nga);
    if (e.origin !== new URL(Nga).origin || e.search.length > 0) return;
    const n = e.pathname.split("/").filter(Boolean);
    if (n.length !== 1 && n.length !== 2 || e.pathname !== `/${n.join("/")}`) return;
    const [i, r] = n,
      s = e.hash.startsWith("#") ? e.hash.slice(1) : e.hash;
    if (i === void 0 || r !== void 0 && s.length > 0) return;
    const o = n91(s);
    if (o !== void 0) return {
      id: i,
      file: o
    };
    const a = r || s || void 0;
    return a !== void 0 && !u4h(a) ? void 0 : a === void 0 ? {
      id: i
    } : {
      id: i,
      view: a
    };
  } catch {
    return;
  }
}
function o91(t, e) {
  try {
    const n = t.trim(),
      i = n.startsWith("/agents") ? `${e.portalBaseUrl}${n}` : n,
      r = new URL(i);
    if (r.protocol !== "https:" || !J41(e).has(r.hostname) || r.port.length > 0) return;
    const s = r.pathname.split("/").filter(Boolean);
    if (s.length === 1 && s[0] === "agents") {
      if (r.pathname !== "/agents") return;
      const l = r91(r.searchParams);
      return l === void 0 ? void 0 : d4h(l, r.searchParams);
    }
    if (s.length !== 2 || s[0] !== "agents" || r.pathname !== `/${s.join("/")}`) return;
    const o = s[1];
    if (o === void 0 || !A5r(o)) return;
    const a = r.searchParams.get("child-id");
    return a !== null && A5r(a) ? h4h(a, r.searchParams) : d4h(o, r.searchParams);
  } catch {
    return;
  }
}
function a91(t, e = l4h) {
  const n = o91(t, e);
  if (n !== void 0) return n;
  const i = s91(t);
  if (i === void 0) return;
  const {
    id: r,
    view: s,
    file: o
  } = i;
  if (A5r(r)) return o !== void 0 ? o === "invalid" ? {
    kind: "cloud",
    id: r
  } : {
    kind: "cloud",
    id: r,
    file: o
  } : s === void 0 ? {
    kind: "cloud",
    id: r
  } : u4h(s) ? {
    kind: "cloud",
    id: r,
    view: s
  } : void 0;
  if (c4h(r) && s === void 0 && o === void 0) return {
    kind: "local",
    id: r
  };
}
var p4h,
  Nga,
  m4h,
  Lga,
  l91 = L({
    "agent-links.js"() {
      "use strict";

      E(), e91(), p4h = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, Nga = "https://agent-link.invalid/", m4h = /^(\d+)(?:-(\d+))?$/, Lga = /^\d+$/;
    }
  });
function c91(t) {
  switch (t.toLowerCase()) {
    case Oga:
      return Bga;
    case Fga:
      return Uga;
    default:
      return;
  }
}
function u91(t) {
  const e = t.toLowerCase();
  return f4h.some(n => n === e);
}
var Oga,
  Fga,
  f4h,
  Bga,
  Uga,
  g4h = L({
    "pull-request-review-links.js"() {
      "use strict";

      E(), Oga = "review.cursor.com", Fga = "review.stg.cursor.com", f4h = [Oga, Fga], Bga = "cursor.com", Uga = "staging.cursor.com";
    }
  });
function d91(t) {
  const e = PSn.find(n => n.stage === t);
  if (e === void 0) throw new Error(`unknown Origin stage: ${t}`);
  return e;
}
var PSn,
  h91,
  p91,
  m91,
  R5r,
  v4h = L({
    "origin-stages.js"() {
      "use strict";

      E(), g4h(), PSn = [{
        stage: "prod",
        gitHost: "origin.cursor.com",
        apiHost: "api.origin.cursor.com",
        internalHost: "origin-prod.internal.cursor.com",
        prIdentityHost: Bga
      }, {
        stage: "staging",
        gitHost: "origin-staging.cursor.com",
        apiHost: "api.origin-staging.cursor.com",
        internalHost: "origin-staging.internal.cursor.com",
        prIdentityHost: Uga
      }, {
        stage: "test",
        gitHost: "origin-test.cursor.com",
        apiHost: "api.origin-test.cursor.com",
        internalHost: "origin-test.internal.cursor.com",
        prIdentityHost: void 0
      }], h91 = new Map(PSn.map(t => [t.gitHost, t.apiHost])), p91 = new Map(PSn.map(t => [t.apiHost, t.gitHost])), m91 = new Map(PSn.map(t => [t.apiHost, t.internalHost])), R5r = new Map(PSn.flatMap(t => t.prIdentityHost === void 0 ? [] : [[t.prIdentityHost, t.gitHost]]));
    }
  });
function _4h(t) {
  const e = t?.trim();
  return e || void 0;
}
function b4h(t) {
  const e = [],
    n = new Set(),
    i = r => {
      r !== void 0 && !n.has(r) && (n.add(r), e.push(r));
    };
  for (const r of t) i(_4h(r.publisher?.logoUrl));
  for (const r of t) i(_4h(r.logoUrl));
  return e;
}
function f91(t) {
  return b4h(t)[0];
}
var g91 = L({
  "plugin-brand-icon.js"() {
    "use strict";

    E();
  }
});
function jga(t) {
  return y4h.test(t);
}
function $ga(t) {
  if (t.includes("://")) return t;
  const e = t.match(/^[^@/]+@([^:]+):(.+)$/);
  return e === null ? t : `https://${e[1]}/${e[2]}`;
}
var y4h,
  S4h = L({
    "repo-label.js"() {
      "use strict";

      E(), y4h = /^[^@/]+@[^:]+:.+$/;
    }
  });
function k4h(t) {
  return !t.includes("<automation_") && !t.includes("</automation_") ? t : t.replace(w4h, "").replace(C4h, "");
}
var w4h,
  C4h,
  v91 = L({
    "automation-sentinel-tags.js"() {
      "use strict";

      E(), w4h = /<automation_(?:trigger_info|external_input|teammate_input)\b[^>]*>\n?/g, C4h = /\n?<\/automation_(?:trigger_info|external_input|teammate_input)\b[^>]*>/g;
    }
  });
function _91(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function b91(t) {
  return _91(t.replace(/^\/+/, "").replace(/\/+$/, ""));
}
function y91(t) {
  const e = [];
  for (const n of t.replace(/\\/g, "/").split("/")) if (!(n === "" || n === ".")) {
    if (n === "..") {
      e.pop();
      continue;
    }
    e.push(n);
  }
  return e.join("/");
}
function T4h(t) {
  const e = y91(t);
  return A4h.test(e) || R4h.test(e) || P4h.test(e);
}
var E4h,
  I4h,
  x4h,
  A4h,
  R4h,
  P4h,
  M4h = L({
    "canvas-path.js"() {
      "use strict";

      E(), E4h = "user|automation", I4h = "/cursor/stores", x4h = "canvases", A4h = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i, R4h = new RegExp(`^${b91(I4h)}/(?:${E4h})/${x4h}/(?:[^/]+/)?[^/]+\\.canvas\\.tsx$`), P4h = /(?:^|\/)[^/]+\/files\/canvases\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/source\.canvas\.tsx$/i;
    }
  });
function S91(t) {
  return t.normalize("NFC").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[-_/.:]+/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
}