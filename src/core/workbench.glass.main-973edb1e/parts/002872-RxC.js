function RxC(t) {
  switch (t) {
    case "explicit":
      return "theme";
    case "highContrast":
      return "high_contrast_theme";
    case "light":
      return "light_theme";
    case "dark":
      return "dark_theme";
    case "lightHighContrast":
      return "light_high_contrast_theme";
    case "darkHighContrast":
      return "dark_high_contrast_theme";
    default:
      {
        const e = t;
        throw new Error(`Unexpected theme slot: ${e}`);
      }
  }
}
function To_(t, e, n) {
  switch (e) {
    case "explicit":
      t.applyThemeBySettingsId(n);
      return;
    case "highContrast":
      t.setHighContrastThemeSettingsId(n);
      return;
    default:
      t.setThemeSettingsIdForBucket(e, n);
  }
}
var dFs = L({
  "theme-slot.js"() {
    "use strict";

    E(), xr_();
  }
});
import { c as PxC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as MxC, useState as DxC } from "./react-runtime/react/esm-index-production.js";
import { jsx as DPt, jsxs as hFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fvc(t) {
  return t === "light" || t === "lightHighContrast";
}
function NxC(t) {
  let e = 0,
    n = 0;
  for (const i of t) i.source === "built-in" && (fvc(i.bucket) ? e++ : n++);
  return Math.max(e, n, 1) + 2;
}
function LxC({
  twoRows: t,
  isCustom: e,
  bucket: n,
  columns: i
}) {
  return t ? e ? [Yme.lightRow, Yme.fromColumn(i - 1)] : fvc(n) ? Yme.lightRow : Yme.darkRow : null;
}
function OxC({
  twoRows: t,
  hasCustom: e,
  columns: n
}) {
  return t ? e ? [Yme.darkRow, Yme.fromColumn(n - 1)] : [Yme.spanBothRows, Yme.spanTwoColumns, Yme.fromColumn(n - 1)] : e ? null : Yme.spanTwoColumns;
}
function FxC(t) {
  const e = PxC(19),
    {
      allThemes: n,
      label: i,
      onBrowseThemes: r,
      onSelect: s,
      selectedSettingsId: o,
      slot: a
    } = t,
    l = Qe(gre);
  let c;
  e[0] !== a ? (c = re => V8i(a, re), e[0] = a, e[1] = c) : c = e[1];
  let u;
  e[2] !== n ? (u = re => n.filter(se => se.source === "built-in" && se.bucket === re), e[2] = n, e[3] = u) : u = e[3];
  const d = Ao_.filter(c).flatMap(u);
  let h;
  e[4] !== o ? (h = re => re.settingsId === o, e[4] = o, e[5] = h) : h = e[5];
  const f = d.some(h) ? void 0 : n.find(re => re.settingsId === o),
    [g, _] = DxC(f?.settingsId);
  f && f.settingsId !== g && _(f.settingsId);
  const b = f ?? n.find(re => re.settingsId === g),
    y = V8i(a, "light") && V8i(a, "dark"),
    S = d.filter(BxC).length,
    k = b ? y ? S : d.length : -1,
    w = b ? [...d.slice(0, k), b, ...d.slice(k)] : d;
  let T;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (T = [], e[6] = T) : T = e[6];
  const I = MxC(T);
  let A;
  e[7] !== o ? (A = re => re.settingsId === o, e[7] = o, e[8] = A) : A = e[8];
  const P = w.findIndex(A),
    M = Math.max(P, 0),
    N = re => {
      const se = w[re];
      se && s(se.settingsId);
    },
    O = re => {
      const se = I.current.findIndex(le => le === re.target);
      if (se === -1) return;
      let oe;
      e: switch (re.key) {
        case "ArrowRight":
        case "ArrowDown":
          {
            oe = (se + 1) % w.length;
            break e;
          }
        case "ArrowLeft":
        case "ArrowUp":
          {
            oe = (se - 1 + w.length) % w.length;
            break e;
          }
        case "Home":
          {
            oe = 0;
            break e;
          }
        case "End":
          {
            oe = w.length - 1;
            break e;
          }
        default:
          return;
      }
      re.preventDefault(), I.current[oe]?.focus(), N(oe);
    },
    U = b !== void 0,
    j = NxC(n),
    $ = Ma(Yme.grid, Yme.columns(j)),
    H = "dialog",
    W = `Custom ${i}`,
    z = "theme-preview-card-manage",
    K = "button",
    G = Ma(Yme.tile, OxC({
      twoRows: y,
      hasCustom: U,
      columns: j
    }), xo_);
  let Y;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (Y = {
    0: {
      className: "glass-78zum5 glass-493x5y glass-14ndyrl glass-b6dno7 glass-1e7ydrk glass-dh2fpr glass-1pkpdue glass-1de99jn glass-1y3gkto glass-1t137rt glass-7lzcgi glass-1w1c4ud glass-shfolx glass-7pq1vu glass-sagj69 glass-6ekqhr glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-bsl7fq glass-13747pv glass-1c1kw7f glass-jbqb8w glass-1nrb89n"
    },
    1: {
      className: "glass-78zum5 glass-493x5y glass-14ndyrl glass-b6dno7 glass-1e7ydrk glass-dh2fpr glass-1pkpdue glass-1de99jn glass-1y3gkto glass-1t137rt glass-7lzcgi glass-1w1c4ud glass-shfolx glass-7pq1vu glass-sagj69 glass-6ekqhr glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-bsl7fq glass-13747pv glass-1c1kw7f glass-jbqb8w glass-1nrb89n glass-kbb5z"
    }
  }, e[9] = Y) : Y = e[9];
  const Q = Y[!!(y && !U) << 0];
  let X;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (X = hFs("span", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-11twubx glass-13e3tqs glass-4b2ntj glass-1wm8ruf glass-spwq11 glass-2b8uid",
    children: [DPt($t, {
      "aria-hidden": !0,
      color: "tertiary",
      name: "brush"
    }), DPt("span", {
      children: "Custom Theme"
    })]
  }), e[10] = X) : X = e[10];
  let ee;
  e[11] !== Q ? (ee = DPt("span", {
    ...Q,
    children: X
  }), e[11] = Q, e[12] = ee) : ee = e[12];
  let te;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (te = DPt("span", {
    "aria-hidden": !0,
    className: "glass-euugli glass-43mhey glass-j0a0fe glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-lshs6z",
    children: "\xA0"
  }), e[13] = te) : te = e[13];
  let ie;
  return e[14] !== r || e[15] !== G || e[16] !== ee || e[17] !== W ? (ie = hFs("button", {
    "aria-haspopup": H,
    "aria-label": W,
    "data-component": z,
    onClick: r,
    type: K,
    ...G,
    children: [ee, te]
  }), e[14] = r, e[15] = G, e[16] = ee, e[17] = W, e[18] = ie) : ie = e[18], hFs("div", {
    ...$,
    children: [DPt("div", {
      "aria-label": i,
      onKeyDown: O,
      role: "radiogroup",
      className: "glass-jp7ctv",
      children: w.map((re, se) => {
        const oe = se === P,
          le = se === k;
        return hFs("button", {
          "aria-checked": oe,
          "data-component": le ? "theme-preview-card-custom" : "theme-preview-card",
          onClick: () => N(se),
          ref: ce => {
            I.current[se] = ce;
          },
          role: "radio",
          tabIndex: se === M ? 0 : -1,
          type: "button",
          ...Ma(Yme.tile, LxC({
            twoRows: y,
            isCustom: le,
            bucket: re.bucket,
            columns: j
          }), Io_),
          children: [DPt("span", {
            ...{
              0: {
                className: "glass-78zum5 glass-1cy8zhl glass-493x5y glass-14ndyrl glass-b6dno7 glass-1e7ydrk glass-dh2fpr glass-1y0btm7 glass-9r1u3d glass-1c1kw7f glass-1pkpdue glass-1de99jn glass-1y3gkto glass-1t137rt glass-7lzcgi glass-1w1c4ud glass-shfolx glass-7pq1vu glass-sagj69 glass-6ekqhr"
              },
              1: {
                className: "glass-78zum5 glass-1cy8zhl glass-493x5y glass-14ndyrl glass-b6dno7 glass-1e7ydrk glass-dh2fpr glass-1y0btm7 glass-1pkpdue glass-1de99jn glass-1y3gkto glass-1t137rt glass-7lzcgi glass-1w1c4ud glass-shfolx glass-7pq1vu glass-sagj69 glass-6ekqhr glass-s82o1a glass-13vmixr"
              }
            }[!!oe << 0],
            children: DPt(LTC, {
              tokens: l.getThemeTokenStyle(re.settingsId)
            })
          }), DPt("span", {
            ...{
              0: {
                className: "glass-euugli glass-43mhey glass-j0a0fe glass-19aaqeu glass-1wm8ruf glass-spwq11"
              },
              1: {
                className: "glass-euugli glass-43mhey glass-j0a0fe glass-1wm8ruf glass-spwq11 glass-1wd3ewq glass-k50ysn"
              }
            }[!!oe << 0],
            children: re.name
          })]
        }, re.settingsId);
      })
    }), ie]
  });
}
function BxC(t) {
  return fvc(t.bucket);
}
var Eo_,
  Io_,
  xo_,
  Ao_,
  Yme,
  UxC = L({
    "theme-preview-cards.react.js"() {
      "use strict";

      E(), Rt(), nf(), Yn(), kEe(), dFs(), bgc(), Eo_ = {
        kumcoG: "glass-qketvx",
        $$css: !0
      }, Io_ = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, xo_ = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, Ao_ = ["light", "lightHighContrast", "dark", "darkHighContrast"], Yme = {
        grid: {
          k1xSpc: "glass-rvj5dj",
          k1C7PZ: "glass-4r3nzd",
          khm7nJ: "glass-1ve4jlx",
          kzqmXN: "glass-h8yej3",
          $$css: !0
        },
        columns: t => [Eo_, {
          "--x-gridTemplateColumns": `repeat(${t}, minmax(0, 1fr))` != null ? `repeat(${t}, minmax(0, 1fr))` : void 0
        }],
        tile: {
          k1xSpc: "glass-rvj5dj",
          k9llMU: "glass-1clt5hq",
          kpJH7q: "glass-qti54a",
          khm7nJ: "glass-fbz45d",
          k7Eaqz: "glass-euugli",
          keoZOQ: "glass-dj266r",
          km5ZXQ: "glass-1yf7rl7",
          k1K539: "glass-at24cr",
          koQZXg: "glass-j3b58b",
          kLKAdn: "glass-exx8yu",
          kpe85a: "glass-1xpa7k",
          kGO01o: "glass-18d9i69",
          kE3dHu: "glass-1uhho1l",
          kMzoRj: "glass-c342km",
          kWkggS: "glass-jbqb8w",
          kMwMTN: "glass-1heor9g",
          kMv6JI: "glass-jb2p0i",
          k9WMMc: "glass-dpxx8g",
          kkrTdU: "glass-1ypdohk",
          k3XXqK: "glass-1t137rt",
          $$css: !0
        },
        fromColumn: t => [{
          kEXP64: String(t) != null ? "glass-15kxzb9" : String(t),
          $$css: !0
        }, {
          "--x-gridColumnStart": String(t) != null ? String(t) : void 0
        }],
        spanBothRows: {
          k1lYIM: "glass-1agbcgv",
          kpJH7q: "glass-2iptx5",
          $$css: !0
        },
        lightRow: {
          k1lYIM: "glass-1agbcgv",
          $$css: !0
        },
        darkRow: {
          k1lYIM: "glass-1vnunu7",
          $$css: !0
        },
        spanTwoColumns: {
          kWZpDQ: "glass-49hn82",
          $$css: !0
        }
      };
    }
  });
import { c as pFs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Mce, jsxs as jxC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $xC(t, e) {
  const {
      activeHighContrastSlot: n
    } = e,
    i = n === void 0 ? void 0 : `Your system is in high contrast, so your ${mvc(e.detectColorScheme ? n : "highContrast")} is in use. This applies when it turns off`;
  switch (t) {
    case "explicit":
      return i ?? "Choose which theme to use";
    case "light":
      return i ?? "Choose the theme used when your system is in light mode";
    case "dark":
      return i ?? "Choose the theme used when your system is in dark mode";
    case "highContrast":
      return n === void 0 ? "Choose the theme used when your system is in high contrast mode" : mFs;
    case "lightHighContrast":
      return n === t ? mFs : "Choose the theme used when your system is in light high contrast mode";
    case "darkHighContrast":
      return n === t ? mFs : "Choose the theme used when your system is in dark high contrast mode";
    default:
      {
        const r = t;
        throw new Error(`Unexpected theme slot: ${r}`);
      }
  }
}
function HxC(t) {
  const e = pFs(28),
    {
      onSettingChanged: n
    } = t,
    {
      openPalette: i
    } = wee(),
    r = Qe(gre),
    s = nFs(r);
  let o;
  e[0] !== n || e[1] !== r ? (o = y => {
    n("follow_system_color_scheme", y), r.setDetectColorScheme(y);
  }, e[0] = n, e[1] = r, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] !== n || e[4] !== r ? (l = y => {
    n("sync_theme_with_ide", y), r.setSyncWithIde(y);
  }, e[3] = n, e[4] = r, e[5] = l) : l = e[5];
  const c = l;
  let u;
  e[6] !== i ? (u = () => {
    i({
      request: {
        kind: "theme-management"
      }
    });
  }, e[6] = i, e[7] = u) : u = e[7];
  const d = u;
  let h;
  e[8] !== a || e[9] !== s.detectColorScheme || e[10] !== s.detectColorSchemeManaged ? (h = Mce(Ys.Entry, {
    description: "Match the active theme to your OS dark/light setting",
    label: "Follow System Color Scheme",
    children: Mce(Tv, {
      checked: s.detectColorScheme,
      disabled: s.detectColorSchemeManaged,
      onCheckedChange: a
    })
  }), e[8] = a, e[9] = s.detectColorScheme, e[10] = s.detectColorSchemeManaged, e[11] = h) : h = e[11];
  let p, f;
  e[12] !== n || e[13] !== s || e[14] !== r ? (p = Mce(Ro_, {
    onSettingChanged: n,
    state: s,
    themeService: r
  }), f = AxC(s).map(y => Mce(WxC, {
    onSettingChanged: n,
    slot: y,
    state: s,
    themeService: r
  }, y)), e[12] = n, e[13] = s, e[14] = r, e[15] = p, e[16] = f) : (p = e[15], f = e[16]);
  let g;
  e[17] !== d ? (g = Mce(Ys.Entry, {
    description: "Create your own themes, tweak the vibe, and import your favorites",
    label: "Manage Themes",
    children: Mce(Fn, {
      "aria-label": "Open Manage Themes",
      onClick: d,
      size: "md",
      variant: "outline",
      children: "Open"
    })
  }), e[17] = d, e[18] = g) : g = e[18];
  let _;
  e[19] !== c || e[20] !== s.syncWithIde ? (_ = Mce(Ys.Entry, {
    description: "Keep theme and follow-system settings matched with the IDE window",
    label: "Sync Theme with IDE",
    children: Mce(Tv, {
      checked: s.syncWithIde,
      onCheckedChange: c
    })
  }), e[19] = c, e[20] = s.syncWithIde, e[21] = _) : _ = e[21];
  let b;
  return e[22] !== h || e[23] !== p || e[24] !== f || e[25] !== g || e[26] !== _ ? (b = Mce(Cg, {
    children: jxC(Ys.Root, {
      accessibleLabel: "Theme",
      children: [h, p, f, g, _]
    })
  }), e[22] = h, e[23] = p, e[24] = f, e[25] = g, e[26] = _, e[27] = b) : b = e[27], b;
}
function WxC(t) {
  const e = pFs(31),
    {
      onSettingChanged: n,
      slot: i,
      state: r,
      themeService: s
    } = t,
    {
      openPalette: o
    } = wee();
  let a;
  e[0] !== i ? (a = mvc(i), e[0] = i, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== n || e[3] !== i ? (c = k => n(RxC(i), qfc(k)), e[2] = n, e[3] = i, e[4] = c) : c = e[4];
  const u = c;
  let d;
  e[5] !== i || e[6] !== r ? (d = Co_(i, r), e[5] = i, e[6] = r, e[7] = d) : d = e[7];
  const h = d;
  let p;
  e[8] !== h || e[9] !== i || e[10] !== s || e[11] !== u ? (p = k => {
    i !== "highContrast" && k === h || (u(k), To_(s, i, k));
  }, e[8] = h, e[9] = i, e[10] = s, e[11] = u, e[12] = p) : p = e[12];
  const f = p;
  let g;
  e[13] !== o || e[14] !== i || e[15] !== u ? (g = () => {
    o({
      request: {
        kind: "theme-selection",
        slot: i,
        onPicked: u
      }
    });
  }, e[13] = o, e[14] = i, e[15] = u, e[16] = g) : g = e[16];
  const _ = g;
  let b;
  e[17] !== i || e[18] !== r ? (b = $xC(i, r), e[17] = i, e[18] = r, e[19] = b) : b = e[19];
  let y;
  e[20] !== _ || e[21] !== f || e[22] !== l || e[23] !== h || e[24] !== i || e[25] !== r.allThemes ? (y = Mce(FxC, {
    allThemes: r.allThemes,
    label: l,
    onBrowseThemes: _,
    onSelect: f,
    selectedSettingsId: h,
    slot: i
  }), e[20] = _, e[21] = f, e[22] = l, e[23] = h, e[24] = i, e[25] = r.allThemes, e[26] = y) : y = e[26];
  let S;
  return e[27] !== l || e[28] !== b || e[29] !== y ? (S = Mce(Ys.Entry, {
    description: b,
    label: l,
    rootStyle: Po_.tilesEntry,
    supplemental: y
  }), e[27] = l, e[28] = b, e[29] = y, e[30] = S) : S = e[30], S;
}
function Ro_(t) {
  const e = pFs(7),
    {
      onSettingChanged: n,
      state: i,
      themeService: r
    } = t;
  let s;
  e[0] !== n || e[1] !== r ? (s = l => {
    n("follow_system_high_contrast", l), r.setDetectHighContrast(l);
  }, e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  return e[3] !== o || e[4] !== i.detectHighContrast || e[5] !== i.detectHighContrastManaged ? (a = Mce(Ys.Entry, {
    description: "Switch to a high contrast theme when your OS is in a high contrast mode",
    label: "Follow System High Contrast",
    children: Mce(Tv, {
      checked: i.detectHighContrast,
      disabled: i.detectHighContrastManaged,
      onCheckedChange: o
    })
  }), e[3] = o, e[4] = i.detectHighContrast, e[5] = i.detectHighContrastManaged, e[6] = a) : a = e[6], a;
}
function GxC(t) {
  const e = pFs(4),
    {
      onSettingChanged: n
    } = t,
    i = Qe(gre),
    r = nFs(i);
  let s;
  return e[0] !== n || e[1] !== r || e[2] !== i ? (s = Mce(Cg, {
    title: "High Contrast",
    children: Mce(Ys.Root, {
      accessibleLabel: "High Contrast",
      children: Mce(Ro_, {
        onSettingChanged: n,
        state: r,
        themeService: i
      })
    })
  }), e[0] = n, e[1] = r, e[2] = i, e[3] = s) : s = e[3], s;
}
var mFs,
  Po_,
  qxC = L({
    "theme-selection-section.react.js"() {
      "use strict";

      E(), Rt(), Ygc(), Yn(), kEe(), B8i(), dFs(), fK(), UxC(), mFs = "In use now, because your system is in high contrast", Po_ = {
        tilesEntry: {
          khm7nJ: "glass-1ve4jlx",
          $$css: !0
        }
      };
    }
  });
import { c as zxC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as Mo_ } from "./react-runtime/react/esm-index-production.js";
function h4n() {
  const t = zxC(11),
    e = Qe(WYe);
  let n;
  t[0] !== e ? (n = u => {
    const d = e.onDidChange(u);
    return () => {
      d.dispose();
    };
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e ? (r = () => e.getFontSize({
    type: "normal"
  }), t[2] = e, t[3] = r) : r = t[3];
  const s = Mo_(i, r);
  let o;
  t[4] !== e ? (o = () => e.getFontSize({
    type: "code"
  }), t[4] = e, t[5] = o) : o = t[5];
  const a = Mo_(i, o);
  let l;
  t[6] !== a || t[7] !== s ? (l = sFs({
    uiFontSizePx: s,
    codeFontSizePx: a
  }), t[6] = a, t[7] = s, t[8] = l) : l = t[8];
  let c;
  return t[9] !== l ? (c = {
    code: l
  }, t[9] = l, t[10] = c) : c = t[10], c;
}
var p4n = L({
  "use-glass-typography.react.js"() {
    "use strict";

    E(), Ntn(), aFs(), Yn();
  }
});
function Do_(t) {
  return No_.test(t) ? t : `"${t.replace(/"/g, '\\"')}"`;
}
function gvc(t) {
  const e = t.trim();
  if (e.length < 2) return e;
  const n = e[0],
    i = e[e.length - 1];
  return n === '"' && i === '"' || n === "'" && i === "'" ? e.slice(1, -1) : e;
}
function VxC(t, e) {
  const n = new Set(),
    i = [];
  for (const r of t) {
    const s = r.trim();
    !s || n.has(s) || (n.add(s), i.push(s));
  }
  return i.sort((r, s) => r.localeCompare(s, void 0, {
    sensitivity: "base"
  })), i.map(r => ({
    family: r,
    isMonospace: e(r)
  }));
}
async function KxC() {
  return fFs === void 0 && (fFs = pZo().then(t => VxC(t, XxC)).then(t => (t.length === 0 && (fFs = void 0), t))), fFs;
}
function YxC() {
  return gFs !== void 0 || (gFs = document.createElement("canvas").getContext("2d") ?? null), gFs;
}
function XxC(t) {
  const e = YxC();
  if (e === null) return !1;
  e.font = `16px ${Do_(t)}`;
  const n = Oo_.map(r => e.measureText(r).width),
    i = n[0] ?? 0;
  return i > 0 && n.every(r => r > 0 && Math.abs(r - i) <= Lo_);
}
var No_,
  Lo_,
  Oo_,
  fFs,
  gFs,
  Fo_ = L({
    "installed-font-families.js"() {
      "use strict";

      E(), u8t(), No_ = /^-?[A-Za-z_][A-Za-z0-9_-]*$/, Lo_ = .01, Oo_ = ["i", "l", "W", "M", "1"];
    }
  });
function QxC({
  defaultLabel: t,
  fonts: e,
  kind: n,
  persistedValue: i
}) {
  if (e === void 0) return [];
  const r = i === void 0 ? void 0 : gvc(i),
    s = [{
      kind: "default",
      key: "default",
      label: t,
      commitValue: "",
      fontFamilyCss: Xli
    }],
    o = e.some(u => u.family === r);
  i !== void 0 && r !== void 0 && !o && s.push({
    kind: "current",
    key: "current",
    label: r,
    commitValue: i,
    fontFamilyCss: i
  });
  const a = [{
    id: "pinned",
    items: s
  }];
  if (n === "ui") return e.length > 0 && a.push({
    id: "all",
    items: vvc("all", e),
    title: "All Fonts"
  }), a;
  const l = e.filter(u => u.isMonospace);
  l.length > 0 && a.push({
    id: "monospace",
    items: vvc("monospace", l),
    title: "Monospace"
  });
  const c = e.filter(u => !u.isMonospace);
  return c.length > 0 && a.push({
    id: "other",
    items: vvc("other", c),
    title: "Other Fonts"
  }), a;
}
function vvc(t, e) {
  return e.map(n => {
    const i = Do_(n.family);
    return {
      kind: "installed",
      key: `${t}:${n.family}`,
      label: n.family,
      commitValue: i,
      fontFamilyCss: i
    };
  });
}
function ZxC(t, e) {
  const n = t.flatMap(r => r.items);
  if (e === void 0) return n.find(r => r.kind === "default") ?? null;
  const i = gvc(e);
  return n.find(r => r.kind === "installed" && r.label === i) ?? n.find(r => r.kind === "current") ?? null;
}
var JxC = L({
  "font-family-picker-model.js"() {
    "use strict";

    E(), u8t(), Fo_();
  }
});
import { c as Bo_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as eAC, useRef as tAC, useState as Uo_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as v7e, jsxs as jo_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $o_(t) {
  const e = Bo_(40),
    {
      ariaLabel: n,
      kind: i,
      defaultLabel: r,
      persistedValue: s,
      onCommit: o,
      loadFontFamilies: a
    } = t,
    l = a === void 0 ? KxC : a,
    [c, u] = Uo_(!1),
    [d, h] = Uo_(void 0),
    p = tAC(0);
  let f, g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = () => () => {
    p.current = p.current + 1;
  }, g = [], e[0] = f, e[1] = g) : (f = e[0], g = e[1]), eAC(f, g);
  let _;
  e[2] !== l ? (_ = z => {
    if (u(z), !z) {
      p.current = p.current + 1;
      return;
    }
    const K = p.current = p.current + 1;
    h(void 0), l().then(G => {
      K === p.current && h(G);
    });
  }, e[2] = l, e[3] = _) : _ = e[3];
  const b = _;
  let y;
  e[4] !== r || e[5] !== d || e[6] !== i || e[7] !== s ? (y = QxC({
    defaultLabel: r,
    fonts: d,
    kind: i,
    persistedValue: s
  }), e[4] = r, e[5] = d, e[6] = i, e[7] = s, e[8] = y) : y = e[8];
  const S = y;
  let k;
  e[9] !== S || e[10] !== s ? (k = ZxC(S, s), e[9] = S, e[10] = s, e[11] = k) : k = e[11];
  const w = k;
  let T;
  e[12] !== c || e[13] !== o ? (T = z => {
    c && z !== null && (o(z.commitValue), u(!1));
  }, e[12] = c, e[13] = o, e[14] = T) : T = e[14];
  const I = T,
    A = d !== void 0;
  let P;
  e[15] !== r || e[16] !== s ? (P = s !== void 0 ? v7e(Ho_, {
    fontFamilyCss: s,
    children: gvc(s)
  }) : r, e[15] = r, e[16] = s, e[17] = P) : P = e[17];
  let M;
  e[18] !== P ? (M = v7e(Ua.Trigger, {
    children: v7e(gne, {
      size: "md",
      className: "glass-x0rg4r",
      children: P
    })
  }), e[18] = P, e[19] = M) : M = e[19];
  let N;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (N = v7e(Ua.Input, {
    "aria-label": "Search fonts",
    leading: null,
    placeholder: "Search fonts"
  }), e[20] = N) : N = e[20];
  const O = A ? null : "Loading fonts...";
  let U;
  e[21] !== O ? (U = v7e(Ua.Status, {
    children: O
  }), e[21] = O, e[22] = U) : U = e[22];
  let j;
  e[23] !== A ? (j = A ? v7e(Ua.List, {
    children: nAC
  }) : null, e[23] = A, e[24] = j) : j = e[24];
  let $;
  e[25] !== A ? ($ = A ? v7e(Ua.EmptyState, {
    children: "No matching fonts"
  }) : null, e[25] = A, e[26] = $) : $ = e[26];
  let H;
  e[27] !== n || e[28] !== U || e[29] !== j || e[30] !== $ ? (H = jo_(Ua.Content, {
    "aria-label": n,
    maxHeight: Go_,
    placement: "bottom-end",
    width: Wo_,
    children: [N, U, j, $]
  }), e[27] = n, e[28] = U, e[29] = j, e[30] = $, e[31] = H) : H = e[31];
  let W;
  return e[32] !== S || e[33] !== b || e[34] !== I || e[35] !== c || e[36] !== w || e[37] !== H || e[38] !== M ? (W = jo_(Ua.Root, {
    groups: S,
    itemToStringLabel: iAC,
    mode: "selection",
    onOpenChange: b,
    onValueChange: I,
    open: c,
    value: w,
    virtualization: qo_,
    children: [M, H]
  }), e[32] = S, e[33] = b, e[34] = I, e[35] = c, e[36] = w, e[37] = H, e[38] = M, e[39] = W) : W = e[39], W;
}
function nAC(t) {
  return v7e(Ua.Item, {
    trailing: v7e(Ua.ItemIndicator, {}),
    value: t,
    children: v7e(Ho_, {
      fontFamilyCss: t.fontFamilyCss,
      children: t.label
    })
  }, t.key);
}
function iAC(t) {
  return t.label;
}
function Ho_(t) {
  const e = Bo_(6),
    {
      children: n,
      fontFamilyCss: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft"
  }, e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] !== i ? (o = i !== void 0 ? {
    ...s.style,
    fontFamily: i
  } : s.style, e[1] = i, e[2] = o) : o = e[2];
  const a = o;
  let l;
  return e[3] !== n || e[4] !== a ? (l = v7e("span", {
    className: s.className,
    style: a,
    children: n
  }), e[3] = n, e[4] = a, e[5] = l) : l = e[5], l;
}
var Wo_,
  Go_,
  qo_,
  rAC = L({
    "font-family-picker.react.js"() {
      "use strict";

      E(), Rt(), Fo_(), JxC(), Wo_ = 280, Go_ = 320, qo_ = {
        getItemKey: t => t.key
      };
    }
  });
import { c as zo_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Xme, jsxs as sAC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Vo_(t) {
  const e = zo_(22),
    {
      ariaLabel: n,
      defaultValue: i,
      displayService: r,
      max: s,
      min: o,
      onSettingChanged: a,
      settingId: l,
      type: c,
      value: u
    } = t,
    d = grc(u);
  let h;
  e[0] !== r || e[1] !== d || e[2] !== a || e[3] !== l || e[4] !== c ? (h = S => {
    if (S === null) return;
    r.setFontSize({
      type: c,
      fontSizePx: S
    });
    const k = r.getFontSize({
      type: c
    });
    d.setValue(k), a(l, k);
  }, e[0] = r, e[1] = d, e[2] = a, e[3] = l, e[4] = c, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== r || e[7] !== d || e[8] !== a || e[9] !== l || e[10] !== c ? (f = () => {
    r.resetFontSize({
      type: c
    });
    const S = r.getFontSize({
      type: c
    });
    d.setValue(S), a(l, S);
  }, e[6] = r, e[7] = d, e[8] = a, e[9] = l, e[10] = c, e[11] = f) : f = e[11];
  const g = f,
    _ = d.value === i ? void 0 : g;
  let b;
  e[12] !== d ? (b = S => {
    S !== null && d.setValue(S);
  }, e[12] = d, e[13] = b) : b = e[13];
  let y;
  return e[14] !== n || e[15] !== p || e[16] !== d.value || e[17] !== s || e[18] !== o || e[19] !== _ || e[20] !== b ? (y = Xme(AKr, {
    "aria-label": n,
    max: s,
    min: o,
    onResetValue: _,
    onValueChange: b,
    onValueCommitted: p,
    step: 1,
    value: d.value
  }), e[14] = n, e[15] = p, e[16] = d.value, e[17] = s, e[18] = o, e[19] = _, e[20] = b, e[21] = y) : y = e[21], y;
}
function oAC(t) {
  const e = zo_(43),
    {
      displayConfiguration: n,
      displayService: i,
      fontSmoothingAntialiased: r,
      onFontSmoothingAntialiasedChange: s,
      onSettingChanged: o
    } = t,
    {
      code: a
    } = h4n();
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = ["font size", "window scale", "zoom", "ui scale"], e[0] = l) : l = e[0];
  let c, u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = Ydt.at(-1), u = Ydt.at(0), e[1] = c, e[2] = u) : (c = e[1], u = e[2]);
  let d;
  e[3] !== n.uiFontSizePx || e[4] !== i || e[5] !== o ? (d = Xme(Ys.Entry, {
    description: "Font size for the Cursor user interface",
    label: "UI Font Size",
    searchAliases: l,
    children: Xme(Vo_, {
      ariaLabel: "UI Font Size",
      defaultValue: RPt,
      displayService: i,
      max: c,
      min: u,
      onSettingChanged: o,
      settingId: "ui_font_size",
      type: "normal",
      value: n.uiFontSizePx
    })
  }), e[3] = n.uiFontSizePx, e[4] = i, e[5] = o, e[6] = d) : d = e[6];
  let h;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (h = ["font size", "editor font", "diff font", "code scale"], e[7] = h) : h = e[7];
  let p, f;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (p = Dtn.at(-1), f = Dtn.at(0), e[8] = p, e[9] = f) : (p = e[8], f = e[9]);
  let g;
  e[10] !== n.codeFontSizePx || e[11] !== i || e[12] !== o ? (g = Xme(Ys.Entry, {
    description: "Font size for code editors and diffs",
    label: "Code Font Size",
    searchAliases: h,
    children: Xme(Vo_, {
      ariaLabel: "Code Font Size",
      defaultValue: PPt,
      displayService: i,
      max: p,
      min: f,
      onSettingChanged: o,
      settingId: "code_font_size",
      type: "code",
      value: n.codeFontSizePx
    })
  }), e[10] = n.codeFontSizePx, e[11] = i, e[12] = o, e[13] = g) : g = e[13];
  let _;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (_ = ["font family", "typeface", "ui font", "sans serif"], e[14] = _) : _ = e[14];
  let b;
  e[15] !== i || e[16] !== o ? (b = P => {
    o("ui_font_family", P), i.setFontFamily({
      type: "normal",
      fontFamily: P
    });
  }, e[15] = i, e[16] = o, e[17] = b) : b = e[17];
  let y;
  e[18] !== n.uiFontFamily || e[19] !== b ? (y = Xme(Ys.Entry, {
    description: "Override the Cursor user interface typeface",
    label: "UI Font Family",
    searchAliases: _,
    children: Xme($o_, {
      ariaLabel: "UI Font Family",
      defaultLabel: "System font",
      kind: "ui",
      onCommit: b,
      persistedValue: n.uiFontFamily
    })
  }), e[18] = n.uiFontFamily, e[19] = b, e[20] = y) : y = e[20];
  let S;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (S = ["font family", "monospace", "editor font", "code font", "diff font"], e[21] = S) : S = e[21];
  let k;
  e[22] !== i || e[23] !== o ? (k = P => {
    o("code_font_family", P), i.setFontFamily({
      type: "code",
      fontFamily: P
    });
  }, e[22] = i, e[23] = o, e[24] = k) : k = e[24];
  let w;
  e[25] !== n.codeFontFamily || e[26] !== k ? (w = Xme(Ys.Entry, {
    description: "Override the font for code editors and diffs",
    label: "Code Font Family",
    searchAliases: S,
    children: Xme($o_, {
      ariaLabel: "Code Font Family",
      defaultLabel: "System monospace",
      kind: "code",
      onCommit: k,
      persistedValue: n.codeFontFamily
    })
  }), e[25] = n.codeFontFamily, e[26] = k, e[27] = w) : w = e[27];
  let T;
  e[28] !== a.fontSizePx || e[29] !== a.gutterFontSizePx || e[30] !== a.lineHeightPx ? (T = Xme(Ys.Preview, {
    children: Xme("div", {
      className: "glass-h8yej3 glass-euugli glass-w2csxc glass-1bl94mz glass-1jkygx glass-usxwy5 glass-1o7kk3e",
      "aria-label": "Sample diff preview for the code font",
      role: "figure",
      children: Xme(Tgi, {
        coloredLineNumbers: !0,
        contextLines: 3,
        expandableUnchanged: !0,
        fontSizePx: a.fontSizePx,
        gutterFontSizePx: a.gutterFontSizePx,
        language: "typescript",
        lineHeightPx: a.lineHeightPx,
        modified: Yo_,
        original: Ko_,
        showLineNumbers: "partial",
        showPlusMinus: !1,
        sync: !1,
        wordWrap: !1
      })
    })
  }), e[28] = a.fontSizePx, e[29] = a.gutterFontSizePx, e[30] = a.lineHeightPx, e[31] = T) : T = e[31];
  let I;
  e[32] !== r || e[33] !== s || e[34] !== o ? (I = vr ? Xme(Ys.Entry, {
    description: "Use native macOS font anti-aliasing",
    label: "Font Smoothing",
    searchAliases: ["font smoothing", "antialiasing", "sharp text", "crisp text", "subpixel"],
    children: Xme(Tv, {
      checked: r,
      onCheckedChange: P => {
        o("font_smoothing_antialiased", P), s(P);
      }
    })
  }) : null, e[32] = r, e[33] = s, e[34] = o, e[35] = I) : I = e[35];
  let A;
  return e[36] !== y || e[37] !== w || e[38] !== T || e[39] !== I || e[40] !== d || e[41] !== g ? (A = Xme(Cg, {
    title: "Typography",
    children: sAC(Ys.Root, {
      accessibleLabel: "Typography",
      children: [d, g, y, w, T, I]
    })
  }), e[36] = y, e[37] = w, e[38] = T, e[39] = I, e[40] = d, e[41] = g, e[42] = A) : A = e[42], A;
}
var Ko_,
  Yo_,
  aAC = L({
    "typography-settings-section.react.js"() {
      "use strict";

      E(), Rt(), Ri(), p4n(), c4n(), ivc(), rAC(), tLv(), Ko_ = "return a + b;", Yo_ = `const result = a + b;
return result;`;
    }
  });
import { c as Xo_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Qo_, useRef as lAC, useState as Zo_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as aw, Fragment as cAC, jsxs as m4n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _vc(t) {
  return `${t.hue}:${t.intensity}`;
}
function Jo_(t) {
  const e = f4n.length - 1,
    n = Math.min(e, Math.max(0, Math.round(t))),
    i = e - n;
  return f4n[i] ?? cFs;
}