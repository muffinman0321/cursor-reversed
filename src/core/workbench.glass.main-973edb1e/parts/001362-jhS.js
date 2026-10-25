function jhS(t, e, n) {
  switch (n) {
    case "K":
      UhS(t, iUr(e, 0));
      return;
    case "G":
      t.cursor = nUr(iUr(e, 1) - 1);
      return;
    case "C":
      t.cursor = nUr(t.cursor + Math.max(1, iUr(e, 1)));
      return;
    case "D":
      t.cursor = Math.max(0, t.cursor - Math.max(1, iUr(e, 1)));
      return;
  }
}
function $hS(t, e, n) {
  for (let i = e + 2; i < t.length; i++) {
    const r = t.charCodeAt(i);
    if (r >= 64 && r <= 126) return jhS(n, t.slice(e + 2, i), t.charAt(i)), i;
  }
  return t.length - 1;
}
function HhS(t, e) {
  for (let n = e + 2; n < t.length; n++) {
    if (t.charCodeAt(n) === 7) return n;
    if (t.charCodeAt(n) === 27 && t[n + 1] === "\\") return n + 1;
  }
  return t.length - 1;
}
function WhS(t, e, n) {
  const i = t[e + 1];
  return i === "[" ? $hS(t, e, n) : i === "]" ? HhS(t, e) : Math.min(i === "(" || i === ")" ? e + 2 : e + 1, t.length - 1);
}
function GhS(t) {
  const e = {
    lines: [[]],
    row: 0,
    cursor: 0
  };
  for (let n = 0; n < t.length; n++) {
    const i = t.charAt(n);
    switch (i) {
      case "\r":
        e.cursor = 0;
        break;
      case `
`:
        e.row = e.lines.length, e.lines.push([]), e.cursor = 0;
        break;
      case "\b":
        e.cursor = Math.max(0, e.cursor - 1);
        break;
      case "\x1B":
        n = WhS(t, n, e);
        break;
      case "	":
        vcp(e, i);
        break;
      default:
        i >= " " && vcp(e, i);
    }
  }
  return e.lines.map(n => n.join("")).join(`
`);
}
var _cp,
  qhS = L({
    "terminal-output-display.js"() {
      "use strict";

      E(), _cp = 1e4;
    }
  });
import { jsx as uEa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zhS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as VhS, useContext as KhS } from "./react-runtime/react/esm-index-production.js";
function YhS() {
  return KhS(pEa);
}
function dEa(t) {
  const e = zhS(4),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yr({
    rootClass: "agent-transcript-activity-muted-outer",
    stylexStyles: hEa.outer
  }), e[0] = i) : i = e[0];
  const r = i;
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = yr({
    rootClass: "agent-transcript-activity-muted-inner",
    stylexStyles: hEa.inner
  }), e[1] = s) : s = e[1];
  const o = s;
  let a;
  return e[2] !== n ? (a = uEa("div", {
    className: r.className,
    style: r.style,
    children: uEa("div", {
      className: o.className,
      style: o.style,
      children: uEa(pEa.Provider, {
        value: !0,
        children: n
      })
    })
  }), e[2] = n, e[3] = a) : a = e[3], a;
}
var hEa,
  pEa,
  mEa = L({
    "activity-muted-scope.js"() {
      "use strict";

      E(), Zu(), hEa = {
        outer: {
          "--cursor-text-secondary": "ui-141d2oo",
          $$css: !0
        },
        inner: {
          "--cursor-text-tertiary": "ui-7osuvz",
          $$css: !0
        }
      }, pEa = VhS(!1);
    }
  });
import { c as XhS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function QhS(t, e) {
  if (e.length === 0) return t;
  const i = e.slice(0, 8),
    r = e.length - i.length;
  return [t, "", "Will allow:", ...i.map(s => `- ${s}`), ...(r > 0 ? [`- ${r} more...`] : [])].join(`
`);
}
function ZhS(t) {
  const e = XhS(24),
    {
      allowlistOptions: n,
      defaultSelectedOptionIds: i,
      selectedAllowlistIdSet: r,
      hasAllowlistDropdown: s,
      allowlistCandidates: o,
      keybindingLabel: a
    } = t,
    l = a === void 0 ? "\u21E7\u23CE" : a;
  let c;
  e[0] !== n ? (c = new Map(n.map(tpS)), e[0] = n, e[1] = c) : c = e[1];
  const u = c;
  let d;
  if (e[2] !== n || e[3] !== i) {
    let w;
    e[5] !== i ? (w = T => i.includes(T.id), e[5] = i, e[6] = w) : w = e[6], d = n.filter(w), e[2] = n, e[3] = i, e[4] = d;
  } else d = e[4];
  const h = d;
  let p;
  if (e[7] !== n || e[8] !== r) {
    let w;
    e[10] !== r ? (w = T => r.has(T.id), e[10] = r, e[11] = w) : w = e[11], p = n.filter(w), e[7] = n, e[8] = r, e[9] = p;
  } else p = e[9];
  const f = p;
  let g;
  e: {
    const w = s && f.length > 0 ? f : h;
    if (w.length > 0) {
      let A;
      e[12] !== w ? (A = w.map(epS), e[12] = w, e[13] = A) : A = e[13], g = A;
      break e;
    }
    let T;
    e[14] !== o ? (T = o ?? [], e[14] = o, e[15] = T) : T = e[15];
    let I;
    e[16] !== T ? (I = T.map(JhS), e[16] = T, e[17] = I) : I = e[17], g = I;
  }
  const _ = g,
    b = s ? `Always run selected commands (${l})` : `Always run these commands (${l})`;
  let y;
  e[18] !== _ || e[19] !== b ? (y = QhS(b, _), e[18] = _, e[19] = b, e[20] = y) : y = e[20];
  const S = y;
  let k;
  return e[21] !== S || e[22] !== u ? (k = {
    allowlistDisplayIndentById: u,
    allowlistButtonTooltip: S
  }, e[21] = S, e[22] = u, e[23] = k) : k = e[23], k;
}
function JhS(t) {
  return t.label;
}
function epS(t) {
  return t.label;
}
function tpS(t) {
  return [t.id, t.indentLevel];
}
var npS = L({
  "useAllowlistTooltip.js"() {
    "use strict";

    E();
  }
});
import { c as ipS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bcp(t) {
  const e = t.sandboxBacked === !0 ? "-sandbox" : t.sandboxBacked === !1 ? "-no-sandbox" : "";
  return `autorun-${t.mode}${e}`;
}
function fEa(t) {
  return !t || t.availableAutorunModes.length <= 1 ? [] : [{
    kind: "radio",
    label: "Auto-Run",
    items: t.availableAutorunModes.map(e => ({
      id: bcp(e),
      label: e.label,
      description: e.description,
      checked: M8r(e, t.autorunMode, t.sandboxAutoRunSettingEnabled),
      disabled: e.disabled,
      onSelect: () => {
        e.disabled || t.onSetAutorunMode(e.mode, e.sandboxBacked);
      }
    }))
  }];
}
function gEa(t, e) {
  const n = ipS(34),
    i = J8r();
  let r;
  n[0] !== t || n[1] !== i ? (r = () => {
    i?.onApprovalDecision(t, "run");
  }, n[0] = t, n[1] = i, n[2] = r) : r = n[2];
  const s = r;
  let o;
  n[3] !== t || n[4] !== i ? (o = () => {
    i?.onApprovalDecision(t, "skip");
  }, n[3] = t, n[4] = i, n[5] = o) : o = n[5];
  const a = o;
  let l;
  n[6] !== e?.allowlistCandidates || n[7] !== t || n[8] !== i ? (l = g => {
    if (!i) return;
    const _ = g ?? e?.allowlistCandidates?.map(rpS) ?? [];
    i.onAddToAllowlist(t, _), i.onApprovalDecision(t, "allowlist");
  }, n[6] = e?.allowlistCandidates, n[7] = t, n[8] = i, n[9] = l) : l = n[9], e?.allowlistCandidates;
  const c = l;
  e?.allowlistCandidates;
  let u;
  e: {
    if (!i) {
      let _;
      n[10] === Symbol.for("react.memo_cache_sentinel") ? (_ = [], n[10] = _) : _ = n[10], u = _;
      break e;
    }
    let g;
    if (n[11] !== e?.allowlistCandidates || n[12] !== t || n[13] !== i) {
      if (g = [], i.availableAutorunModes.length > 1) {
        let b;
        n[15] !== i ? (b = i.availableAutorunModes.map(S => ({
          id: bcp(S),
          label: S.label,
          description: S.description,
          checked: M8r(S, i.autorunMode, i.sandboxAutoRunSettingEnabled),
          disabled: S.disabled,
          onSelect: () => {
            S.disabled || i.onSetAutorunMode(S.mode, S.sandboxBacked);
          }
        })), n[15] = i, n[16] = b) : b = n[16];
        let y;
        n[17] !== b ? (y = {
          kind: "radio",
          label: "Change run mode",
          items: b
        }, n[17] = b, n[18] = y) : y = n[18], g.push(y);
      }
      const _ = e?.allowlistCandidates;
      if (_ && _.length > 0 && (i.autorunMode === t0.USE_ALLOWLIST || i.autorunMode === t0.SMART_AUTO)) {
        let b;
        if (n[19] !== t || n[20] !== _ || n[21] !== i) {
          let S;
          n[23] !== t || n[24] !== i ? (S = k => ({
            id: `allowlist-${k.id}`,
            label: k.label,
            description: k.description,
            onSelect: () => i.onAddToAllowlist(t, [k.id])
          }), n[23] = t, n[24] = i, n[25] = S) : S = n[25], b = _.map(S), n[19] = t, n[20] = _, n[21] = i, n[22] = b;
        } else b = n[22];
        let y;
        n[26] !== b ? (y = {
          kind: "actions",
          label: "Always run",
          items: b
        }, n[26] = b, n[27] = y) : y = n[27], g.push(y);
      }
      n[11] = e?.allowlistCandidates, n[12] = t, n[13] = i, n[14] = g;
    } else g = n[14];
    u = g;
  }
  const d = u;
  if (!i || !e || e.status !== "pending") return null;
  const p = (e.allowlistCandidates?.length ?? 0) > 0 && (i.autorunMode === t0.USE_ALLOWLIST || i.autorunMode === t0.SMART_AUTO) ? c : null;
  let f;
  return n[28] !== e.status || n[29] !== d || n[30] !== s || n[31] !== a || n[32] !== p ? (f = {
    status: e.status,
    run: s,
    skip: a,
    addToAllowlist: p,
    menuSections: d
  }, n[28] = e.status, n[29] = d, n[30] = s, n[31] = a, n[32] = p, n[33] = f) : f = n[33], f;
}
function rpS(t) {
  return t.id;
}
var vEa = L({
    "useToolApproval.js"() {
      "use strict";

      E(), eUr(), u0n();
    }
  }),
  _Ea,
  bEa,
  ycp = L({
    "ButtonGroup.types.js"() {
      "use strict";

      E(), _Ea = "md", bEa = "outline";
    }
  });
import { jsx as yEa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as spS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as opS, isValidElement as apS } from "./react-runtime/react/esm-index-production.js";
function lpS(t, {
  disabled: e,
  rounded: n,
  size: i,
  tone: r,
  variant: s
}) {
  const o = opS.toArray(t),
    a = [],
    l = s === "outline",
    c = s,
    u = l ? "ghost" : s,
    d = s === "primary" ? r : void 0,
    h = s === "outline" ? "monochrome" : d,
    p = l && !e;
  for (const [f, g] of o.entries()) {
    const _ = f === 0,
      b = f > 0,
      y = f === o.length - 1;
    b && !l && a.push(yEa("span", {
      "aria-hidden": !0,
      "data-component": "button-group-divider",
      "data-variant": s,
      "data-tone": s === "primary" ? r : void 0,
      ...yn(Vz.divider, s === "secondary" && Vz.dividerSecondary, s === "primary" && Vz.dividerPrimaryOverlay, s === "primary" && (r === "monochrome" ? Vz.dividerMonochrome : Vz.dividerDefault), s === "media" && Vz.mediaDivider)
    }, `button-group-divider-${f}`));
    const S = [Vz.control, e && Vz.controlGroupDisabled, l && Vz.outlineSegment, l && _ && Vz.outlineSegmentFirst, l && y && Vz.outlineSegmentLast, p && Vz.outlineSegmentPartialDisabled, p && _ && Vz.outlineSegmentFirstPartialDisabled],
      k = apS(g) && g.key !== null ? g.key : f;
    a.push(yEa(yw, {
      buttonRootStyle: S,
      buttonSize: i,
      buttonVariant: c,
      buttonTone: d,
      buttonRounded: n,
      disabled: e,
      iconButtonRootStyle: S,
      iconButtonSize: i,
      iconButtonVariant: u,
      iconButtonTone: h,
      children: g
    }, `button-group-segment-${k}`));
  }
  return a;
}
function Scp(t) {
  const e = spS(48);
  let n, i, r, s, o, a, l, c, u, d, h;
  e[0] !== t ? ({
    children: n,
    size: a,
    variant: l,
    tone: c,
    rounded: u,
    fullWidth: d,
    rootStyle: o,
    disabled: i,
    componentName: h,
    rootClassName: r,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11]);
  const p = a === void 0 ? _Ea : a,
    f = l === void 0 ? bEa : l,
    g = c === void 0 ? Hui : c,
    _ = u === void 0 ? !1 : u,
    b = d === void 0 ? !1 : d,
    y = h === void 0 ? "button-group" : h,
    S = $6e(),
    k = i ?? S?.disabled;
  let w, T, I, A, P, M, N, O, U, j, $, H;
  if (e[12] !== n || e[13] !== y || e[14] !== b || e[15] !== k || e[16] !== r || e[17] !== s || e[18] !== o || e[19] !== _ || e[20] !== p || e[21] !== g || e[22] !== f) {
    const z = $ui(g),
      K = f === "primary",
      G = yn(Vz.root, NRe[p], H6e[p], f === "outline" && Vz.outlineClip, f === "media" && Vz.media, _ && Vz.rounded, b && Vz.fullWidth, k && Vz.disabled, o);
    j = s, $ = "group", H = y, w = p, T = f, I = K ? z : void 0, A = _ || void 0, P = b || void 0, M = k || void 0, N = G, O = pi(r, G.className), U = lpS(n, {
      disabled: k,
      rounded: _,
      size: p,
      tone: z,
      variant: f
    }), e[12] = n, e[13] = y, e[14] = b, e[15] = k, e[16] = r, e[17] = s, e[18] = o, e[19] = _, e[20] = p, e[21] = g, e[22] = f, e[23] = w, e[24] = T, e[25] = I, e[26] = A, e[27] = P, e[28] = M, e[29] = N, e[30] = O, e[31] = U, e[32] = j, e[33] = $, e[34] = H;
  } else w = e[23], T = e[24], I = e[25], A = e[26], P = e[27], M = e[28], N = e[29], O = e[30], U = e[31], j = e[32], $ = e[33], H = e[34];
  let W;
  return e[35] !== w || e[36] !== T || e[37] !== I || e[38] !== A || e[39] !== P || e[40] !== M || e[41] !== N || e[42] !== O || e[43] !== U || e[44] !== j || e[45] !== $ || e[46] !== H ? (W = yEa("div", {
    ...j,
    role: $,
    "data-component": H,
    "data-size": w,
    "data-variant": T,
    "data-tone": I,
    "data-rounded": A,
    "data-full-width": P,
    "data-disabled": M,
    ...N,
    className: O,
    children: U
  }), e[35] = w, e[36] = T, e[37] = I, e[38] = A, e[39] = P, e[40] = M, e[41] = N, e[42] = O, e[43] = U, e[44] = j, e[45] = $, e[46] = H, e[47] = W) : W = e[47], W;
}
var Vz,
  SEa,
  rUr,
  kcp,
  kEa = L({
    "ButtonGroup.js"() {
      "use strict";

      E(), Za(), YMr(), Gui(), rv(), vyn(), ycp(), uR(), Vz = {
        root: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-1qjc9v5",
          kVAEAm: "ui-1n2onr6",
          kVQacm: "ui-7giv3",
          $$css: !0
        },
        fullWidth: {
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        disabled: {
          kSiTet: "ui-byyjgo",
          $$css: !0
        },
        rounded: {
          kaIpWk: "ui-1i4c3av",
          $$css: !0
        },
        outlineClip: {
          kOmJVX: "ui-9y5y3v",
          $$css: !0
        },
        outlineSegment: {
          kHypHr: "ui-x83zyx",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-2kampu",
          ke9TFa: "ui-10w94by",
          k8ry5P: "ui-18b5jzi",
          kBCPoo: "ui-15nuqqu",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-1jfuf7k",
          k2ei4v: "ui-pilrb4",
          kVhnKS: "ui-1t7ytsu",
          kGJrpR: "ui-19smxde",
          $$css: !0
        },
        outlineSegmentFirst: {
          krdFHd: "ui-1fmog5m",
          kVL7Gh: "ui-o1y3bh",
          $$css: !0
        },
        outlineSegmentLast: {
          ke9TFa: "ui-1lun4ml",
          kfmiAY: "ui-u25z0z",
          kT0f0o: "ui-140muxe",
          $$css: !0
        },
        outlineSegmentPartialDisabled: {
          kSiTet: "ui-1x77wit",
          kMwMTN: "ui-gl2jp8 ui-3j2133",
          kLZC3w: "ui-2kampu ui-1s1kt",
          kBCPoo: "ui-15nuqqu ui-1km9pfp",
          kL6WhQ: "ui-1jfuf7k ui-vq7s85",
          $$css: !0
        },
        outlineSegmentFirstPartialDisabled: {
          kGJrpR: "ui-19smxde ui-o74tac",
          $$css: !0
        },
        media: {
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          k6WDB: "ui-1hvsj6t",
          k5JduY: "ui-1s928wv",
          kwXMNM: "ui-1j6awrg",
          k3foIR: "ui-1m1drc7",
          kLxBhq: "ui-nbfe2x",
          k8Iv0R: "ui-1xrz1ek",
          kH8cDV: "ui-17cx49",
          kDVEDD: "ui-itxdhh",
          kUfP38: "ui-1k48kgn",
          kbMawA: "ui-1g394pt",
          kloYau: "ui-2q1x1w",
          $$css: !0
        },
        divider: {
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-1i1rx1s",
          kSGwAc: "ui-kh2ocl",
          kmuXW: "ui-2lah0s",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        dividerSecondary: {
          kWkggS: "ui-1qmjd7y",
          $$css: !0
        },
        dividerPrimaryOverlay: {
          koQZXg: "ui-1vidcv1",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          $$css: !0
        },
        dividerDefault: {
          kWkggS: "ui-y8abr8",
          $$css: !0
        },
        dividerMonochrome: {
          kWkggS: "ui-kb1otn",
          $$css: !0
        },
        mediaDivider: {
          kWkggS: "ui-5bwer9",
          keoZOQ: "ui-vijh9v",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-1ty9z65",
          koQZXg: "ui-h9i6ac",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        control: {
          kZKoxP: "ui-5yr21d",
          kAzted: "ui-2lwn1j",
          kMzoRj: "ui-c342km",
          ksu8eU: "ui-ng3xce",
          kVAM5u: "ui-9r1u3d",
          kaIpWk: "ui-2u8bby",
          kInvED: "ui-1wfwxd8 ui-1bqaal",
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1swf91x ui-16iypot",
          k3aq6I: "ui-1c071of",
          k3nNDw: "ui-1g0ag68",
          k6sLGO: "ui-1dwv3re",
          k1ekBW: "ui-1gbuem2",
          k6WDB: "ui-12q7ttv",
          $$css: !0
        },
        controlGroupDisabled: {
          kSiTet: "ui-1x77wit",
          $$css: !0
        }
      }, SEa = Scp, rUr = Object.assign(SEa, {
        Root: SEa
      }), kcp = Scp;
    }
  });
import { jsxs as Kz, jsx as Fg, Fragment as cpS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vwe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as b0n, useLayoutEffect as upS, createContext as dpS, useContext as hpS, useEffect as ppS, useImperativeHandle as mpS, Children as fpS, isValidElement as gpS } from "./react-runtime/react/esm-index-production.js";
function wcp(t) {
  return [dup, Ev.root, t.pending ? Ev.pending : null, t.expandable ? Ev.expandable : null];
}
function Ccp() {
  return Ev.card;
}
function Tcp(t) {
  return [Ev.accordionBody, t.pending ? Ev.accordionBodyPending : null];
}
function Ecp() {
  return Ev.prompt;
}
function Icp() {
  return Ev.iconSwap;
}
function xcp() {
  return Ev.iconDefault;
}
function Acp() {
  return Ev.iconHover;
}
function Rcp() {
  return Ev.descriptionRow;
}
function Pcp() {
  return Ev.description;
}
function Mcp() {
  return Ev.summary;
}
function Dcp() {
  return Ev.lineDetails;
}
function Ncp() {
  return Ev.lineDescription;
}
function Lcp() {
  return Ev.lineSummary;
}
function Ocp(t = "none") {
  return [Ev.command, t === "with-menu" ? Ev.commandWithMenu : null, t === "with-stop" ? Ev.commandWithStop : null];
}
function Fcp() {
  return Ev.terminalCommandRow;
}
function Bcp() {
  return Ev.terminalCommandText;
}
function Ucp() {
  return Ev.bodyMenu;
}
function jcp(t) {
  switch (t) {
    case "command":
      return Ev.tokenCommand;
    case "flag":
      return Ev.tokenFlag;
    case "string":
      return Ev.tokenString;
    case "operator":
      return Ev.tokenOperator;
    case "variable":
      return Ev.tokenVariable;
    case "text":
      return Ev.tokenText;
    case "whitespace":
      return Ev.tokenWhitespace;
  }
}
function wEa() {
  return Ev.output;
}
function $cp(t) {
  return [Ev.outputPreview, t.clickable ? Ev.outputPreviewClickable : null, t.topFade ? Ev.outputPreviewTopFade : null];
}
function Hcp() {
  return [Ev.output, Ev.outputPreviewText];
}
function Wcp() {
  return Ev.expandedScrollArea;
}
function Gcp() {
  return [hup, Ev.headerActionsAnchor];
}
function qcp(t) {
  return [Ev.headerActionsSpacer, t.withStop ? Ev.headerActionsSpacerWithStop : null];
}
function zcp() {
  return Ev.headerActions;
}
function Vcp(t) {
  return [Ev.approvalRow, t.collapsed ? Ev.approvalRowCollapsed : null];
}
function Kcp() {
  return Ev.approvalRowLeft;
}
function Ycp() {
  return Ev.modeDropdownTrigger;
}
function Xcp() {
  return Ev.modeDropdownLabel;
}
function Qcp() {
  return Ev.skipButton;
}
function Zcp(t) {
  return [Ev.approvalRowRight, t.squeezable ? Ev.approvalRowRightSqueezable : null, t.collapsed ? Ev.approvalRowRightCollapsed : null];
}
function CEa() {
  return Ev.allowlistButtonWrapper;
}
function TEa() {
  return Ev.allowlistButton;
}
function Jcp() {
  return Ev.allowlistButtonLabel;
}
function eup(t) {
  return [Ev.runButton, t.primary ? Ev.runButtonPrimary : null];
}
function tup() {
  return Ev.allowlistMenuRow;
}
function nup() {
  return Ev.allowlistMenuIndent;
}
function iup() {
  return Ev.allowlistMenuLabel;
}
function rup() {
  return Ev.allowlistFooterButton;
}
function sup() {
  return Ev.glassStop;
}
function oup() {
  return Ev.glassStopMark;
}
function EEa() {
  return Ev.allowlistTooltip;
}
function vpS(t) {
  const e = [];
  let n = !0;
  for (const i of t.matchAll(pup)) {
    const r = i[0],
      s = i.index ?? 0;
    if (/^\s+$/.test(r)) {
      e.push({
        type: "whitespace",
        text: r,
        start: s
      });
      continue;
    }
    r[0] === '"' || r[0] === "'" ? (e.push({
      type: "string",
      text: r,
      start: s
    }), n = !1) : r[0] === "$" ? (e.push({
      type: "variable",
      text: r,
      start: s
    }), n = !1) : /^(&&|\|\||[|;])$/.test(r) ? (e.push({
      type: "operator",
      text: r,
      start: s
    }), n = !0) : r[0] === ">" || r[0] === "<" ? e.push({
      type: "operator",
      text: r,
      start: s
    }) : r[0] === "-" && r.length > 1 && /\w/.test(r[1]) ? (e.push({
      type: "flag",
      text: r,
      start: s
    }), n = !1) : n ? (e.push({
      type: "command",
      text: r,
      start: s
    }), n = !1) : e.push({
      type: "text",
      text: r,
      start: s
    });
  }
  return e;
}
function IEa(t) {
  const e = vwe(12),
    {
      command: n,
      padding: i
    } = t,
    r = i === void 0 ? "none" : i;
  let s;
  e[0] !== n ? (s = vpS(n), e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== r ? (a = yn(Ocp(r)), e[2] = r, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = yn(Ecp()), e[4] = c) : c = e[4];
  const u = c,
    d = l.className,
    h = l.style;
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = Kz("span", {
    className: u.className,
    style: u.style,
    children: ["$", " "]
  }), e[5] = p) : p = e[5];
  let f;
  e[6] !== o ? (f = o.map(_pS), e[6] = o, e[7] = f) : f = e[7];
  let g;
  return e[8] !== l.className || e[9] !== l.style || e[10] !== f ? (g = Kz("code", {
    className: d,
    style: h,
    children: [p, f]
  }), e[8] = l.className, e[9] = l.style, e[10] = f, e[11] = g) : g = e[11], g;
}
function _pS(t) {
  return Fg("span", {
    className: yr({
      rootClass: `ui-shell-tool-call__token--${t.type}`,
      stylexStyles: jcp(t.type)
    }).className,
    children: t.text
  }, `${t.start}-${t.type}`);
}
function bpS({
  description: t,
  loading: e,
  isPending: n,
  commandSummary: i,
  inMutedScope: r
}) {
  const s = e && !n ? "Running" : "Ran",
    o = r8r(t);
  return {
    action: s,
    details: Kz("span", {
      className: yn(Dcp()).className,
      children: [Fg("span", {
        className: yr({
          rootClass: "ui-shell-tool-call__line-description",
          stylexStyles: Ncp()
        }).className,
        children: o
      }), i && Fg("span", {
        className: yr({
          rootClass: "ui-shell-tool-call__line-summary",
          stylexStyles: [Lcp(), r ? Ev.lineSummaryHiddenInMutedScope : null]
        }).className,
        children: i
      })]
    })
  };
}
function ypS(t) {
  const e = vwe(10);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  let i, r, s;
  if (e[2] !== n) {
    const {
      ariaLabel: c,
      onClick: u,
      ...d
    } = n;
    i = c, r = d, s = h => {
      h.stopPropagation(), u?.(h);
    }, e[2] = n, e[3] = i, e[4] = r, e[5] = s;
  } else i = e[3], r = e[4], s = e[5];
  const o = s,
    a = i ?? "Shell command options";
  let l;
  return e[6] !== r || e[7] !== o || e[8] !== a ? (l = Fg(co, {
    ...r,
    icon: "ellipsis",
    size: "sm",
    variant: "ghost",
    "aria-label": a,
    onClick: o
  }), e[6] = r, e[7] = o, e[8] = a, e[9] = l) : l = e[9], l;
}
function SpS(t) {
  const e = vwe(31);
  let n, i, r, s;
  e[0] !== t ? ({
    label: r,
    className: i,
    onClick: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  let o, a, l, c, u, d, h;
  if (e[5] !== n || e[6] !== i || e[7] !== s) {
    const _ = yn(Ycp()).className;
    let b;
    e[15] === Symbol.for("react.memo_cache_sentinel") ? (b = yn(Xcp()), e[15] = b) : b = e[15], l = b;
    let y;
    e[16] !== s ? (y = S => {
      S.stopPropagation(), s?.(S);
    }, e[16] = s, e[17] = y) : y = e[17], a = y, o = Fn, c = n, u = "text", d = "sm", h = pi(_, i), e[5] = n, e[6] = i, e[7] = s, e[8] = o, e[9] = a, e[10] = l, e[11] = c, e[12] = u, e[13] = d, e[14] = h;
  } else o = e[8], a = e[9], l = e[10], c = e[11], u = e[12], d = e[13], h = e[14];
  const p = `Autorun mode: ${r}`;
  let f;
  e[18] !== r || e[19] !== l.className || e[20] !== l.style ? (f = Fg("span", {
    className: l.className,
    style: l.style,
    children: r
  }), e[18] = r, e[19] = l.className, e[20] = l.style, e[21] = f) : f = e[21];
  let g;
  return e[22] !== o || e[23] !== a || e[24] !== c || e[25] !== u || e[26] !== d || e[27] !== h || e[28] !== p || e[29] !== f ? (g = Fg(o, {
    ...c,
    variant: u,
    size: d,
    className: h,
    "aria-label": p,
    onClick: a,
    trailingIcon: "chevron-down",
    children: f
  }), e[22] = o, e[23] = a, e[24] = c, e[25] = u, e[26] = d, e[27] = h, e[28] = p, e[29] = f, e[30] = g) : g = e[30], g;
}
function kpS(t) {
  return t.menuSections.map((e, n) => {
    switch (e.kind) {
      case "radio":
        {
          const i = e.items.find(r => r.checked)?.id;
          return Fg(mn.Section, {
            title: e.label,
            children: Fg(mn.RadioGroup, {
              "aria-label": e.label ?? "Options",
              value: i ?? "",
              onValueChange: r => {
                e.items.find(s => s.id === r)?.onSelect();
              },
              children: e.items.map(r => Fg(mn.RadioItem, {
                value: r.id,
                disabled: r.disabled,
                closeOnSelect: !0,
                description: r.description,
                children: r.label
              }, r.id))
            })
          }, e.label ?? n);
        }
      case "actions":
        return Fg(mn.Section, {
          title: e.label,
          children: e.items.map(i => Fg(mn.Item, {
            onSelect: () => i.onSelect(),
            disabled: i.disabled,
            description: i.description,
            children: i.label
          }, i.id))
        }, e.label ?? n);
      default:
        return e;
    }
  });
}
function xEa(t) {
  const e = vwe(16),
    n = t.includeCommandActions ?? !0;
  let i;
  e[0] !== t.triggerLabel ? (i = Fg(mn.Trigger, {
    children: t.triggerLabel ? Fg(SpS, {
      label: t.triggerLabel
    }) : Fg(ypS, {})
  }), e[0] = t.triggerLabel, e[1] = i) : i = e[1];
  const r = t.triggerLabel ? "Autorun mode options" : "Shell command options";
  let s;
  e[2] !== t.menuSections ? (s = t.menuSections.length > 0 ? Fg(kpS, {
    menuSections: t.menuSections
  }) : null, e[2] = t.menuSections, e[3] = s) : s = e[3];
  let o;
  e[4] !== n || e[5] !== t.onCopy || e[6] !== t.onOpenExternalTerminal || e[7] !== t.showOpenExternalTerminal ? (o = n ? Kz(mn.Section, {
    children: [t.showOpenExternalTerminal ? Fg(mn.Item, {
      onSelect: t.onOpenExternalTerminal,
      children: "Open in Terminal Pane"
    }) : null, Fg(mn.Item, {
      onSelect: t.onCopy,
      children: "Copy Command"
    })]
  }) : null, e[4] = n, e[5] = t.onCopy, e[6] = t.onOpenExternalTerminal, e[7] = t.showOpenExternalTerminal, e[8] = o) : o = e[8];
  let a;
  e[9] !== r || e[10] !== s || e[11] !== o ? (a = Kz(mn.Content, {
    "aria-label": r,
    children: [s, o]
  }), e[9] = r, e[10] = s, e[11] = o, e[12] = a) : a = e[12];
  let l;
  return e[13] !== i || e[14] !== a ? (l = Kz(mn, {
    children: [i, a]
  }), e[13] = i, e[14] = a, e[15] = l) : l = e[15], l;
}
function wpS(t) {
  const e = vwe(6);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = yn(rup()), e[0] = n) : n = e[0];
  const i = n.className;
  let r;
  e[1] !== t ? (r = o => {
    o.stopPropagation(), t.onAction();
  }, e[1] = t, e[2] = r) : r = e[2];
  let s;
  return e[3] !== t.disabled || e[4] !== r ? (s = Fg(Fn, {
    variant: "primary",
    size: "sm",
    disabled: t.disabled,
    className: i,
    rootStyle: Ev.ctaActionLabel,
    onClick: r,
    children: "Always Run"
  }), e[3] = t.disabled, e[4] = r, e[5] = s) : s = e[5], s;
}
function aup(t) {
  const e = vwe(15),
    {
      labelParts: n,
      maxWidth: i
    } = t,
    {
      ref: r,
      width: s
    } = kHt(),
    [o, a] = b0n(null),
    [l, c] = b0n(null),
    [u, d] = b0n(0);
  let h;
  e[0] !== r ? (h = I => {
    a(I), r(I);
  }, e[0] = r, e[1] = h) : h = e[1];
  const p = h;
  let f, g;
  e[2] !== o ? (f = () => {
    if (o === null) return;
    const I = window.getComputedStyle(o),
      A = CpS;
    let P = 0;
    const M = o.closest("button");
    if (M instanceof HTMLElement) {
      const N = window.getComputedStyle(M);
      P = 0 + (A(N.paddingLeft) + A(N.paddingRight) + A(N.borderLeftWidth) + A(N.borderRightWidth));
      const O = M.querySelector(".ui-button__kbs");
      if (O instanceof HTMLElement) {
        const U = window.getComputedStyle(O);
        P = P + (O.offsetWidth + A(U.marginLeft) + A(U.marginRight));
      }
    }
    c(v0n(I)), d(P);
  }, g = [o], e[2] = o, e[3] = f, e[4] = g) : (f = e[3], g = e[4]), upS(f, g);
  const _ = i !== void 0 ? i - u : 0,
    b = _ > 0 ? _ : s;
  let y;
  e: {
    if (l === null || b <= 0) {
      y = n.fullLabel;
      break e;
    }
    let I;
    e[5] !== b || e[6] !== l || e[7] !== n.command || e[8] !== n.prefix || e[9] !== n.suffix ? (I = JTa({
      text: n.command,
      maxWidth: b,
      font: l,
      prefix: n.prefix,
      suffix: n.suffix
    }), e[5] = b, e[6] = l, e[7] = n.command, e[8] = n.prefix, e[9] = n.suffix, e[10] = I) : I = e[10], y = I;
  }
  const S = y;
  let k;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (k = yn(Jcp()), e[11] = k) : k = e[11];
  const w = k;
  let T;
  return e[12] !== S || e[13] !== p ? (T = Fg("span", {
    ref: p,
    className: w.className,
    style: w.style,
    children: S
  }), e[12] = S, e[13] = p, e[14] = T) : T = e[14], T;
}
function CpS(t) {
  const e = Number.parseFloat(t);
  return Number.isFinite(e) ? e : 0;
}
function TpS({
  text: t,
  maxLines: e,
  maxChars: n
}) {
  const i = (s, o) => s.length <= n ? {
    text: s,
    hasHiddenContent: o
  } : {
    text: s.slice(s.length - n),
    hasHiddenContent: !0
  };
  let r = 0;
  for (let s = t.length - 1; s >= 0; s--) {
    const o = t.charCodeAt(s),
      a = o === 10,
      l = o === 13 && t.charCodeAt(s + 1) !== 10;
    if ((a || l) && (r++, r === e)) return i(t.slice(s + 1), !0);
  }
  return i(t, !1);
}
function Yvi(t) {
  const e = hpS(LEa);
  if (e === null) throw new Error(`${t} must be used within ShellToolCall.Root`);
  return e;
}