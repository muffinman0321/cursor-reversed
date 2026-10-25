function yUt(e, t) {
  return n => {
    e?.(n), n.defaultPrevented || t(n);
  };
}
var nOl = W({
  "composeEventHandlers.js"() {
    "use strict";

    I();
  }
});
function I0f(e) {
  const t = sOl.exec(e);
  return t ? {
    originalStartLine: Number(t[1]),
    modifiedStartLine: Number(t[2])
  } : {};
}
function iOl(e) {
  return e.startsWith("diff ") || e.startsWith("index ") || e.startsWith("--- ") || e.startsWith("+++ ");
}
function x0f(e) {
  const t = e.split(/\r?\n/),
    n = [],
    i = [];
  let r = !1,
    s = !1,
    o,
    a;
  for (const c of t) {
    if (c.startsWith("@@")) {
      r = !0, s = !0;
      const h = I0f(c);
      o ?? (o = h.originalStartLine), a ?? (a = h.modifiedStartLine);
      continue;
    }
    if (r && iOl(c) && (r = !1), !r || c.startsWith("\\ No newline at end of file")) continue;
    const l = c.charAt(0),
      u = c.length > 0 ? c.slice(1) : "";
    switch (l) {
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
        n.push(c), i.push(c);
        break;
    }
  }
  if (!s) {
    const c = [],
      l = [];
    for (const u of t) {
      if (u.startsWith("\\ No newline at end of file") || u.startsWith("@@") || iOl(u)) continue;
      const h = u.charAt(0),
        p = u.length > 0 ? u.slice(1) : "";
      switch (h) {
        case "+":
          l.push(p);
          break;
        case "-":
          c.push(p);
          break;
        case " ":
          c.push(p), l.push(p);
          break;
        default:
          c.push(u), l.push(u);
          break;
      }
    }
    return {
      original: c.join(`
`),
      modified: l.join(`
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
function rOl(e) {
  const t = e.lastIndexOf(".");
  return t === -1 || t === e.length - 1 ? "" : e.slice(t + 1);
}
function A0f(e) {
  const t = e.split(/\r?\n/),
    n = 50;
  for (let i = 0; i < Math.min(t.length, n); i++) {
    const r = t[i];
    if (r.startsWith("diff --git ")) {
      const s = oOl.exec(r),
        o = s?.[2] ?? s?.[1];
      if (o) {
        const a = rOl(o);
        if (a) return a;
      }
    }
    if (r.startsWith("+++ ") || r.startsWith("--- ")) {
      const s = r.slice(4).trim();
      if (s === "/dev/null") continue;
      const o = s.startsWith("a/") || s.startsWith("b/") ? s.slice(2) : s;
      if (o.length > 0) {
        const a = rOl(o);
        if (a) return a;
      }
    }
  }
  return "text";
}
var sOl,
  oOl,
  R0f = W({
    "parse-unified-diff.js"() {
      "use strict";

      I(), sOl = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/, oOl = /^diff --git a\/(.+?) b\/(.+)$/;
    }
  });
function HEs(e) {
  return e === lOl || e === uOl;
}
function WEs(e, t, n) {
  for (let i = t; i < n; i++) if (!HEs(e.charCodeAt(i))) return !1;
  return !0;
}
function M0f(e) {
  for (let t = 0; t < e.length; t++) if (!HEs(e.charCodeAt(t))) return !1;
  return !0;
}
function GEs(e, t, n) {
  let i = 0;
  for (let r = t; r < n && HEs(e.charCodeAt(r)); r++) i++;
  return i;
}
function aOl(e, t, n) {
  return t > n && e.charCodeAt(t - 1) === hOl ? t - 1 : t;
}
function D0f(e) {
  const t = e.length;
  let n = Number.POSITIVE_INFINITY,
    i = 0;
  for (let r = 0; r < t; r++) {
    if (e.charCodeAt(r) !== dOl) continue;
    const s = aOl(e, r, i);
    if (!WEs(e, i, s)) {
      const o = GEs(e, i, s);
      if (o < n && (n = o, n === 0)) return 0;
    }
    i = r + 1;
  }
  if (i < t) {
    const r = aOl(e, t, i);
    if (!WEs(e, i, r)) {
      const s = GEs(e, i, r);
      s < n && (n = s);
    }
  }
  return n;
}
function P0f(e) {
  const t = e.length;
  if (t === 0) return e;
  if (!e.includes(`
`)) {
    if (WEs(e, 0, t)) return e;
    const r = GEs(e, 0, t);
    return r === 0 ? e : e.slice(r);
  }
  const n = D0f(e);
  if (n === Number.POSITIVE_INFINITY || n === 0) return e;
  const i = e.split(`
`);
  for (let r = 0; r < i.length; r++) {
    const s = i[r],
      o = s.endsWith("\r"),
      a = o ? s.slice(0, -1) : s;
    M0f(a) || (i[r] = a.slice(n) + (o ? "\r" : ""));
  }
  return i.join(`
`);
}
function cOl(e, t, n) {
  return t && !n ? e : P0f(e);
}
var lOl,
  uOl,
  dOl,
  hOl,
  L0f = W({
    "trim-leading-whitespace.js"() {
      "use strict";

      I(), lOl = 32, uOl = 9, dOl = 10, hOl = 13;
    }
  });
function jEs(e) {
  if (!e) return {};
  const t = {};
  e & 1 && (t.fontStyle = "italic"), e & 2 && (t.fontWeight = "bold");
  const n = [];
  return e & 4 && n.push("underline"), e & 8 && n.push("line-through"), n.length > 0 && (t.textDecoration = n.join(" ")), t;
}
function wbt(e) {
  return e.split(/\r\n|\r|\n/).map(t => [{
    content: t,
    col: 0
  }]);
}
var Cbt = W({
  "code-token.js"() {
    "use strict";

    I();
  }
});
function N0f(e) {
  if (!(e instanceof TypeError)) return null;
  const t = pOl.exec(e.message)?.[1];
  return t !== void 0 && URL.canParse(t) ? t : null;
}
function O0f(e, t) {
  let n = null,
    i = null,
    r = 0;
  return async () => {
    if (n !== null) return n.value;
    try {
      if (i === null) return n = {
        value: t(await e())
      }, n.value;
      const s = new URL(i);
      r += 1, s.searchParams.set("retry", String(r));
      const o = await import(s.href);
      return n = {
        value: t(o)
      }, n.value;
    } catch (s) {
      throw i = N0f(s) ?? i, s;
    }
  };
}
var pOl,
  F0f = W({
    "retrying-import.js"() {
      "use strict";

      I(), pOl = /dynamically imported module: (\S+)$/;
    }
  });
import { lazy as B0f } from "./react-runtime/react/esm-index-production.js";
function mOl(e, t) {
  const n = O0f(e, a => ({
    module: a,
    component: {
      default: t(a)
    }
  }));
  let i = null;
  const r = async () => (i = await n(), i.module),
    s = async () => {
      for (let a = 1;; a++) try {
        return await n();
      } catch (c) {
        if (a >= gOl) throw c;
        await U0f(fOl * 2 ** (a - 1));
      }
    };
  return {
    Component: B0f(() => i === null ? s().then(a => (i = a, a.component)) : $0f(i.component)),
    preload: r
  };
}
function U0f(e) {
  return new Promise(t => {
    setTimeout(t, e);
  });
}
function $0f(e) {
  return Object.assign(Promise.resolve(e), {
    then(t) {
      return Promise.resolve(t?.(e));
    }
  });
}
var gOl,
  fOl,
  vOl = W({
    "preloadable-lazy.js"() {
      "use strict";

      I(), F0f(), gOl = 3, fOl = 500;
    }
  });
import * as _Ol from "./react-runtime/react/esm-index-production.js";
function H0f() {
  return _Ol.useContext(VEs);
}
var VEs,
  W0f = W({
    "ToggleGroupContext.js"() {
      I(), VEs = _Ol.createContext(void 0), process.env.NODE_ENV !== "production" && (VEs.displayName = "ToggleGroupContext");
    }
  });
import * as G0f from "./react-runtime/react/esm-index-production.js";
function bOl(e = {}) {
  const {
      highlightItemOnHover: t,
      highlightedIndex: n,
      onHighlightedIndexChange: i
    } = sIi(),
    {
      ref: r,
      index: s
    } = c4e(e),
    o = n === s,
    a = G0f.useRef(null),
    c = xse(r, a);
  return {
    compositeProps: {
      tabIndex: o ? 0 : -1,
      onFocus() {
        i(s);
      },
      onMouseMove() {
        const u = a.current;
        if (!t || !u) return;
        const h = u.hasAttribute("disabled") || u.ariaDisabled === "true";
        !o && !h && u.focus();
      }
    },
    compositeRef: c,
    index: s
  };
}
var yOl = W({
  "useCompositeItem.js"() {
    I(), Hve(), oCn(), l4e();
  }
});
function SOl(e) {
  const {
      render: t,
      className: n,
      style: i,
      state: r = BE,
      props: s = ZU,
      refs: o = ZU,
      metadata: a,
      stateAttributesMapping: c,
      tag: l = "div",
      ...u
    } = e,
    {
      compositeProps: h,
      compositeRef: p
    } = bOl({
      metadata: a
    });
  return pp(l, e, {
    state: r,
    ref: [p, ...o],
    props: [h, ...s, u],
    stateAttributesMapping: c
  });
}
var kOl = W({
  "CompositeItem.js"() {
    I(), e0(), mp(), yOl();
  }
});
import * as qEs from "./react-runtime/react/esm-index-production.js";
import { jsx as j0f } from "./react-runtime/react/esm-jsx-runtime-production.js";
var zEs,
  V0f = W({
    "Toggle.js"() {
      I(), n_e(), rIi(), TR(), mp(), W0f(), P$(), kOl(), Zy(), i_(), zEs = qEs.forwardRef(function (t, n) {
        const {
            className: i,
            defaultPressed: r = !1,
            disabled: s = !1,
            form: o,
            onPressedChange: a,
            pressed: c,
            render: l,
            type: u,
            value: h,
            nativeButton: p = !0,
            style: g,
            ...f
          } = t,
          v = CR(h || void 0),
          b = H0f(),
          y = b?.value ?? [],
          w = (s || b?.disabled) ?? !1;
        process.env.NODE_ENV !== "production" && qEs.useEffect(() => {
          b && h === void 0 && b.isValueInitialized && tZe("A `<Toggle>` component rendered in a `<ToggleGroup>` has no explicit `value` prop.", "This will cause issues between the Toggle Group and Toggle values.", "Provide the `<Toggle>` with a `value` prop matching the `<ToggleGroup>` values prop type.");
        }, [b, h, b?.isValueInitialized]);
        const [E, x] = Nee({
            controlled: b ? v !== void 0 && y.indexOf(v) > -1 : c,
            default: r,
            name: "Toggle",
            state: "pressed"
          }),
          {
            getButtonProps: A,
            buttonRef: M
          } = D$({
            disabled: w,
            native: p
          }),
          D = {
            disabled: w,
            pressed: E
          },
          L = [M, n],
          O = [{
            "aria-pressed": E,
            onClick(B) {
              const G = !E,
                j = ih(nL, B.nativeEvent);
              a?.(G, j), !j.isCanceled && (v && b?.setGroupValue?.(v, G, j), !j.isCanceled && x(G));
            }
          }, f, A],
          F = pp("button", t, {
            enabled: !b,
            state: D,
            ref: L,
            props: O
          }),
          H = qEs.useMemo(() => ({
            disabled: w,
            focusableWhenDisabled: !1
          }), [w]);
        return b ? j0f(SOl, {
          tag: "button",
          render: l,
          className: i,
          style: g,
          metadata: H,
          state: D,
          refs: L,
          props: O
        }) : F;
      }), process.env.NODE_ENV !== "production" && (zEs.displayName = "Toggle");
    }
  }),
  wOl,
  QTn,
  COl,
  TOl,
  JTn,
  q0f = W({
    "icon-button.stylex.js"() {
      "use strict";

      I(), fIi(), dCn(), mIi(), wOl = {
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
      }, QTn = {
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
      }, COl = {
        rounded: {
          kaIpWk: "ui-1i4c3av",
          $$css: !0
        }
      }, TOl = {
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
      }, JTn = {
        root: [wOl.root, uCn.root],
        size: {
          sm: [qve.sm, T0e.sm, QTn.sm],
          md: [qve.md, T0e.md, QTn.md],
          lg: [qve.lg, T0e.lg, QTn.lg],
          xl: [qve.xl, T0e.xl, QTn.xl]
        },
        contentFrame: TOl,
        rounded: COl.rounded
      };
    }
  }),
  EOl,
  IOl,
  z0f = W({
    "IconButton.types.js"() {
      "use strict";

      I(), EOl = "md", IOl = "ghost";
    }
  });
function xOl(e, t) {
  if (e !== void 0 && YEi(e)) return Pn(YEs.root, Ydl(e), t);
  const n = Pn(YEs.root, t);
  return e === void 0 ? n : {
    ...n,
    style: {
      ...n.style,
      "--icon-size": typeof e == "number" ? `${e}px` : e
    }
  };
}
function AOl(e, t, n, i, r) {
  if (process.env.NODE_ENV === "production" || i || r) return;
  const s = `${e}-${typeof t == "string" ? t : "custom"}-${n}`;
  if (KEs.has(s)) return;
  KEs.add(s);
  const o = e === "IconButton" ? "button" : "toggle";
  console.warn(`[${e}] Icon-only ${o} with icon="${typeof t == "string" ? t : "custom"}" is missing an accessible name. Add aria-label or aria-labelledby to ensure screen reader users can understand the ${o}'s purpose.`);
}
function K0f({
  variant: e,
  rounded: t,
  frame: n,
  size: i,
  tone: r,
  indicatorDot: s
}) {
  return {
    "data-variant": e,
    "data-rounded": t || void 0,
    "data-frame": n,
    "data-size": i,
    "data-tone": r,
    "data-fg-channel": "icon",
    "data-indicator-dot": s || void 0
  };
}
function ROl({
  enforcedRootStyle: e,
  frame: t,
  indicatorDot: n,
  rootStyle: i,
  rounded: r,
  size: s,
  tone: o,
  variant: a
}) {
  const c = mfs(a, o);
  return {
    dataAttrs: K0f({
      frame: t,
      indicatorDot: n,
      rounded: r,
      size: s,
      tone: o,
      variant: a
    }),
    rootAttrs: Pn(JTn.root, jve.appearance, c.applyControlTone && dIi.foreground, c.applyControlTone && o !== void 0 && ffs[o], a === "ghost" && (o === "secondary" || o === "tertiary") && ghl[o], c.applyFilledColors && jve.colors, c.applyNonFilledBackground && Fvt.background, (a === "outline" || a === "ghost") && hIi(o) && bfs[o], a === "outline" && Fvt.outline, a === "outline" && hIi(o) && yfs[o], a === "media" && jve.media, jve.press, s !== "xs" && JTn.size[s], r && JTn.rounded, t === "content" && s !== "xs" && JTn.contentFrame[s], e, i)
  };
}
function MOl({
  size: e,
  iconSize: t,
  disabled: n,
  variant: i,
  tone: r,
  frame: s,
  enforced: o
}) {
  const a = e ?? o?.iconButtonSize ?? EOl,
    c = i ?? o?.iconButtonVariant ?? IOl,
    l = a === "xs" ? void 0 : kfs[a];
  return {
    size: a,
    innerIconSize: t ?? o?.iconButtonIconSize ?? l,
    disabled: n ?? o?.disabled,
    variant: c,
    frame: s ?? o?.iconButtonFrame ?? "container",
    tone: aCn(r ?? o?.iconButtonTone ?? (c === "primary" ? cCn : void 0))
  };
}
var KEs,
  YEs,
  DOl = W({
    "IconButton.chrome.js"() {
      "use strict";

      I(), Ac(), gfs(), vfs(), _fs(), q0f(), Sfs(), _hl(), lCn(), ip(), z0f(), KEs = new Set(), YEs = {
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
import { jsx as Tbt, jsxs as Y0f } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as POl } from "./react-runtime/react/esm-compiler-runtime-production.js";
function LOl(e, t, n, i) {
  return typeof e == "string" ? Tbt(ki, {
    "aria-hidden": "true",
    name: e,
    rootStyle: i,
    size: n,
    variant: t
  }) : Tbt("span", {
    ...xOl(n),
    "aria-hidden": "true",
    children: e
  });
}
function X0f(e) {
  const t = POl(19),
    {
      icon: n,
      pressedIcon: i,
      pressed: r,
      iconVariant: s,
      iconSize: o,
      iconStyle: a
    } = e,
    c = !r || void 0;
  let l;
  t[0] !== n || t[1] !== o || t[2] !== a || t[3] !== s ? (l = LOl(n, s, o, a), t[0] = n, t[1] = o, t[2] = a, t[3] = s, t[4] = l) : l = t[4];
  let u;
  t[5] !== c || t[6] !== l ? (u = Tbt("span", {
    className: "ui-1ms6mhf ui-gkxs2y ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1g0ag68 ui-g01cxk ui-6rycqq ui-fimr68 ui-1owdx9d ui-tea3wc ui-1qzdkne ui-nejef0 ui-4wkmsb ui-7pq1vu ui-6ekqhr",
    "data-swap-active": c,
    children: l
  }), t[5] = c, t[6] = l, t[7] = u) : u = t[7];
  const h = r || void 0;
  let p;
  t[8] !== o || t[9] !== a || t[10] !== s || t[11] !== i ? (p = LOl(i, s, o, a), t[8] = o, t[9] = a, t[10] = s, t[11] = i, t[12] = p) : p = t[12];
  let g;
  t[13] !== h || t[14] !== p ? (g = Tbt("span", {
    className: "ui-1ms6mhf ui-gkxs2y ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1g0ag68 ui-g01cxk ui-6rycqq ui-fimr68 ui-1owdx9d ui-tea3wc ui-1qzdkne ui-nejef0 ui-4wkmsb ui-7pq1vu ui-6ekqhr",
    "data-swap-active": h,
    children: p
  }), t[13] = h, t[14] = p, t[15] = g) : g = t[15];
  let f;
  return t[16] !== u || t[17] !== g ? (f = Y0f("span", {
    className: "ui-rvj5dj ui-6s0dn4 ui-1o2pa38 ui-c8icb0 ui-47corl ui-1heor9g",
    "aria-hidden": "true",
    children: [u, g]
  }), t[16] = u, t[17] = g, t[18] = f) : f = t[18], f;
}
function SUt(e) {
  const t = POl(52);
  let n, i, r, s, o, a, c, l, u, h, p, g, f, v, b;
  t[0] !== e ? ({
    icon: o,
    pressedIcon: p,
    iconVariant: g,
    variant: b,
    rounded: u,
    frame: s,
    size: h,
    iconSize: a,
    tone: v,
    rootStyle: l,
    iconStyle: c,
    disabled: r,
    "aria-label": n,
    "aria-labelledby": i,
    ...f
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p, t[12] = g, t[13] = f, t[14] = v, t[15] = b) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11], g = t[12], f = t[13], v = t[14], b = t[15]);
  const y = p === void 0 ? o : p,
    w = g === void 0 ? "outline" : g,
    E = uDe();
  let x, A, M, D, L, O;
  if (t[16] !== n || t[17] !== i || t[18] !== r || t[19] !== E || t[20] !== s || t[21] !== o || t[22] !== a || t[23] !== l || t[24] !== u || t[25] !== h || t[26] !== f || t[27] !== v || t[28] !== b) {
    const {
      size: B,
      innerIconSize: G,
      disabled: j,
      variant: q,
      tone: z,
      frame: Y
    } = MOl({
      disabled: r,
      enforced: E,
      frame: s,
      iconSize: a,
      size: h,
      tone: v,
      variant: b
    });
    M = G, A = j, AOl("ToggleIconButton", o, q, n, i), D = ROl({
      enforcedRootStyle: E?.iconButtonRootStyle,
      frame: Y,
      rootStyle: l,
      rounded: u,
      size: B,
      tone: z,
      variant: q
    }), x = zEs, L = f, O = ri("ui-icon-button", D.rootAttrs.className), t[16] = n, t[17] = i, t[18] = r, t[19] = E, t[20] = s, t[21] = o, t[22] = a, t[23] = l, t[24] = u, t[25] = h, t[26] = f, t[27] = v, t[28] = b, t[29] = x, t[30] = A, t[31] = M, t[32] = D, t[33] = L, t[34] = O;
  } else x = t[29], A = t[30], M = t[31], D = t[32], L = t[33], O = t[34];
  let F;
  t[35] !== E?.iconButtonIconStyle || t[36] !== o || t[37] !== c || t[38] !== w || t[39] !== M || t[40] !== y ? (F = (B, G) => Tbt("button", {
    ...B,
    "data-pressed": void 0,
    children: Tbt(X0f, {
      icon: o,
      iconSize: M,
      iconStyle: [E?.iconButtonIconStyle, c],
      iconVariant: w,
      pressed: G.pressed,
      pressedIcon: y
    })
  }), t[35] = E?.iconButtonIconStyle, t[36] = o, t[37] = c, t[38] = w, t[39] = M, t[40] = y, t[41] = F) : F = t[41];
  let H;
  return t[42] !== x || t[43] !== n || t[44] !== i || t[45] !== A || t[46] !== D.dataAttrs || t[47] !== D.rootAttrs.style || t[48] !== L || t[49] !== O || t[50] !== F ? (H = Tbt(x, {
    ...L,
    className: O,
    style: D.rootAttrs.style,
    ...D.dataAttrs,
    "aria-label": n,
    "aria-labelledby": i,
    "data-component": "toggle-icon-button",
    disabled: A,
    render: F
  }), t[42] = x, t[43] = n, t[44] = i, t[45] = A, t[46] = D.dataAttrs, t[47] = D.rootAttrs.style, t[48] = L, t[49] = O, t[50] = F, t[51] = H) : H = t[51], H;
}
var kUt = W({
  "ToggleIconButton.js"() {
    "use strict";

    I(), Tf(), DOl(), ip(), xM(), V0f();
  }
});
function Z0f(e, t, n, i) {
  const r = t ? NOl : 0;
  switch (e) {
    case void 0:
      return {
        sync: !t,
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
        if (t) return {
          tokenization: {
            kind: "worker",
            debounceMs: r,
            onRefusal: "plain"
          }
        };
        const s = e === "worker" ? null : n;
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
var NOl,
  Q0f = W({
    "code-block-tokenization.js"() {
      "use strict";

      I(), NOl = 120;
    }
  });
import "./react-runtime/react/esm-jsx-runtime-production.js";
import "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as J0f, useContext as e1f } from "./react-runtime/react/esm-index-production.js";
function iQe() {
  return e1f(FOl);
}
var OOl,
  FOl,
  wUt = W({
    "file-icon-variant-context.js"() {
      "use strict";

      I(), OOl = "seti", FOl = J0f(OOl);
    }
  });
function t1f(e) {
  return new Set([new URL(e.portalBaseUrl).hostname, new URL(e.portalWwwBaseUrl).hostname]);
}
var BOl,
  n1f = W({
    "cursor-web-base-urls.js"() {
      "use strict";

      I(), BOl = {
        portalBaseUrl: "https://cursor.com",
        portalWwwBaseUrl: "https://www.cursor.com"
      };
    }
  });
function UOl(e) {
  return GOl.test(e);
}
function qPi(e) {
  return e.startsWith("bc-") && UOl(e.slice(3));
}
function $Ol(e) {
  return e === "changes" || e === "desktop";
}
function i1f(e) {
  return e.startsWith("/") && e.slice(1).split("/").every(t => t !== "" && t !== "." && t !== "..");
}
function XEs({
  path: e,
  startLine: t,
  endLine: n
}) {
  if (!i1f(e)) return "invalid";
  if (t === void 0) return n === void 0 ? {
    path: e
  } : "invalid";
  const i = QEs.test(t) ? Number(t) : NaN,
    r = n === void 0 ? void 0 : QEs.test(n) ? Number(n) : NaN;
  return !Number.isSafeInteger(i) || i < 1 || r !== void 0 && (!Number.isSafeInteger(r) || r < i) ? "invalid" : r === void 0 ? {
    path: e,
    startLine: i
  } : {
    path: e,
    startLine: i,
    endLine: r
  };
}
function r1f(e) {
  const t = e.split("&").map(c => {
      const l = c.indexOf("=");
      return l < 0 ? {
        key: c,
        value: void 0
      } : {
        key: c.slice(0, l),
        value: c.slice(l + 1)
      };
    }),
    n = t.filter(({
      key: c
    }) => c === "file"),
    i = t.filter(({
      key: c
    }) => c === "L"),
    [r] = n,
    [s] = i;
  if (r === void 0) return;
  if (n.length > 1 || i.length > 1 || n.length + i.length < t.length || r.value === void 0) return "invalid";
  let o;
  try {
    o = decodeURIComponent(r.value);
  } catch {
    return "invalid";
  }
  if (s === void 0) return XEs({
    path: o
  });
  const a = jOl.exec(s.value ?? "");
  return a?.[1] === void 0 ? "invalid" : XEs({
    path: o,
    startLine: a[1],
    endLine: a[2]
  });
}
function s1f(e) {
  if (e.get("app") !== "files" || !e.has("path")) return;
  const [t, ...n] = e.getAll("path"),
    [i, ...r] = e.getAll("startLine"),
    [s, ...o] = e.getAll("endLine");
  return t === void 0 || n.length + r.length + o.length > 0 ? "invalid" : XEs({
    path: t,
    startLine: i,
    endLine: s
  });
}
function HOl(e, t) {
  const n = s1f(t);
  return n !== void 0 ? n === "invalid" ? {
    kind: "cloud",
    id: e
  } : {
    kind: "cloud",
    id: e,
    file: n
  } : WOl(e, t);
}
function WOl(e, t) {
  const n = t.get("app");
  return n === "code" ? {
    kind: "cloud",
    id: e,
    view: "changes"
  } : n === "desktop" ? {
    kind: "cloud",
    id: e,
    view: "desktop"
  } : {
    kind: "cloud",
    id: e
  };
}
function o1f(e) {
  for (const t of ["selectedBcId", "id"]) {
    const n = e.get(t);
    if (n !== null && qPi(n)) return n;
  }
}
function a1f(e) {
  try {
    const t = new URL(e.trim(), ZEs);
    if (t.origin !== new URL(ZEs).origin || t.search.length > 0) return;
    const n = t.pathname.split("/").filter(Boolean);
    if (n.length !== 1 && n.length !== 2 || t.pathname !== `/${n.join("/")}`) return;
    const [i, r] = n,
      s = t.hash.startsWith("#") ? t.hash.slice(1) : t.hash;
    if (i === void 0 || r !== void 0 && s.length > 0) return;
    const o = r1f(s);
    if (o !== void 0) return {
      id: i,
      file: o
    };
    const a = r || s || void 0;
    return a !== void 0 && !$Ol(a) ? void 0 : a === void 0 ? {
      id: i
    } : {
      id: i,
      view: a
    };
  } catch {
    return;
  }
}
function c1f(e, t) {
  try {
    const n = e.trim(),
      i = n.startsWith("/agents") ? `${t.portalBaseUrl}${n}` : n,
      r = new URL(i);
    if (r.protocol !== "https:" || !t1f(t).has(r.hostname) || r.port.length > 0) return;
    const s = r.pathname.split("/").filter(Boolean);
    if (s.length === 1 && s[0] === "agents") {
      if (r.pathname !== "/agents") return;
      const c = o1f(r.searchParams);
      return c === void 0 ? void 0 : HOl(c, r.searchParams);
    }
    if (s.length !== 2 || s[0] !== "agents" || r.pathname !== `/${s.join("/")}`) return;
    const o = s[1];
    if (o === void 0 || !qPi(o)) return;
    const a = r.searchParams.get("child-id");
    return a !== null && qPi(a) ? WOl(a, r.searchParams) : HOl(o, r.searchParams);
  } catch {
    return;
  }
}
function l1f(e, t = BOl) {
  const n = c1f(e, t);
  if (n !== void 0) return n;
  const i = a1f(e);
  if (i === void 0) return;
  const {
    id: r,
    view: s,
    file: o
  } = i;
  if (qPi(r)) return o !== void 0 ? o === "invalid" ? {
    kind: "cloud",
    id: r
  } : {
    kind: "cloud",
    id: r,
    file: o
  } : s === void 0 ? {
    kind: "cloud",
    id: r
  } : $Ol(s) ? {
    kind: "cloud",
    id: r,
    view: s
  } : void 0;
  if (UOl(r) && s === void 0 && o === void 0) return {
    kind: "local",
    id: r
  };
}
var GOl,
  ZEs,
  jOl,
  QEs,
  u1f = W({
    "agent-links.js"() {
      "use strict";

      I(), n1f(), GOl = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, ZEs = "https://agent-link.invalid/", jOl = /^(\d+)(?:-(\d+))?$/, QEs = /^\d+$/;
    }
  });
function d1f(e) {
  switch (e.toLowerCase()) {
    case JEs:
      return tIs;
    case eIs:
      return nIs;
    default:
      return;
  }
}
function h1f(e) {
  const t = e.toLowerCase();
  return VOl.some(n => n === t);
}
var JEs,
  eIs,
  VOl,
  tIs,
  nIs,
  qOl = W({
    "pull-request-review-links.js"() {
      "use strict";

      I(), JEs = "review.cursor.com", eIs = "review.stg.cursor.com", VOl = [JEs, eIs], tIs = "cursor.com", nIs = "staging.cursor.com";
    }
  });
function p1f(e) {
  const t = CUt.find(n => n.stage === e);
  if (t === void 0) throw new Error(`unknown Origin stage: ${e}`);
  return t;
}
var CUt,
  m1f,
  g1f,
  f1f,
  zPi,
  zOl = W({
    "origin-stages.js"() {
      "use strict";

      I(), qOl(), CUt = [{
        stage: "prod",
        gitHost: "origin.cursor.com",
        apiHost: "api.origin.cursor.com",
        internalHost: "origin-prod.internal.cursor.com",
        prIdentityHost: tIs
      }, {
        stage: "staging",
        gitHost: "origin-staging.cursor.com",
        apiHost: "api.origin-staging.cursor.com",
        internalHost: "origin-staging.internal.cursor.com",
        prIdentityHost: nIs
      }, {
        stage: "test",
        gitHost: "origin-test.cursor.com",
        apiHost: "api.origin-test.cursor.com",
        internalHost: "origin-test.internal.cursor.com",
        prIdentityHost: void 0
      }], m1f = new Map(CUt.map(e => [e.gitHost, e.apiHost])), g1f = new Map(CUt.map(e => [e.apiHost, e.gitHost])), f1f = new Map(CUt.map(e => [e.apiHost, e.internalHost])), zPi = new Map(CUt.flatMap(e => e.prIdentityHost === void 0 ? [] : [[e.prIdentityHost, e.gitHost]]));
    }
  });
function KOl(e) {
  const t = e?.trim();
  return t || void 0;
}
function YOl(e) {
  const t = [],
    n = new Set(),
    i = r => {
      r !== void 0 && !n.has(r) && (n.add(r), t.push(r));
    };
  for (const r of e) i(KOl(r.publisher?.logoUrl));
  for (const r of e) i(KOl(r.logoUrl));
  return t;
}
function v1f(e) {
  return YOl(e)[0];
}
var _1f = W({
  "plugin-brand-icon.js"() {
    "use strict";

    I();
  }
});
function iIs(e) {
  return XOl.test(e);
}
function rIs(e) {
  if (e.includes("://")) return e;
  const t = e.match(/^[^@/]+@([^:]+):(.+)$/);
  return t === null ? e : `https://${t[1]}/${t[2]}`;
}
var XOl,
  ZOl = W({
    "repo-label.js"() {
      "use strict";

      I(), XOl = /^[^@/]+@[^:]+:.+$/;
    }
  });
function QOl(e) {
  return !e.includes("<automation_") && !e.includes("</automation_") ? e : e.replace(JOl, "").replace(eFl, "");
}
var JOl,
  eFl,
  b1f = W({
    "automation-sentinel-tags.js"() {
      "use strict";

      I(), JOl = /<automation_(?:trigger_info|external_input|teammate_input)\b[^>]*>\n?/g, eFl = /\n?<\/automation_(?:trigger_info|external_input|teammate_input)\b[^>]*>/g;
    }
  });
function y1f(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function S1f(e) {
  return y1f(e.replace(/^\/+/, "").replace(/\/+$/, ""));
}
function k1f(e) {
  const t = [];
  for (const n of e.replace(/\\/g, "/").split("/")) if (!(n === "" || n === ".")) {
    if (n === "..") {
      t.pop();
      continue;
    }
    t.push(n);
  }
  return t.join("/");
}
function tFl(e) {
  const t = k1f(e);
  return sFl.test(t) || oFl.test(t) || aFl.test(t);
}
var nFl,
  iFl,
  rFl,
  sFl,
  oFl,
  aFl,
  cFl = W({
    "canvas-path.js"() {
      "use strict";

      I(), nFl = "user|automation", iFl = "/cursor/stores", rFl = "canvases", sFl = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i, oFl = new RegExp(`^${S1f(iFl)}/(?:${nFl})/${rFl}/(?:[^/]+/)?[^/]+\\.canvas\\.tsx$`), aFl = /(?:^|\/)[^/]+\/files\/canvases\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/source\.canvas\.tsx$/i;
    }
  });
function w1f(e) {
  return e.normalize("NFC").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[-_/.:]+/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
}