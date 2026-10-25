import { jsx as yOs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as nXf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as iXf, useContext as rXf } from "./react-runtime/react/esm-index-production.js";
function sXf() {
  return rXf(wOs);
}
function SOs(e) {
  const t = nXf(4),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = qr({
    rootClass: "agent-transcript-activity-muted-outer",
    stylexStyles: kOs.outer
  }), t[0] = i) : i = t[0];
  const r = i;
  let s;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = qr({
    rootClass: "agent-transcript-activity-muted-inner",
    stylexStyles: kOs.inner
  }), t[1] = s) : s = t[1];
  const o = s;
  let a;
  return t[2] !== n ? (a = yOs("div", {
    className: r.className,
    style: r.style,
    children: yOs("div", {
      className: o.className,
      style: o.style,
      children: yOs(wOs.Provider, {
        value: !0,
        children: n
      })
    })
  }), t[2] = n, t[3] = a) : a = t[3], a;
}
var kOs,
  wOs,
  COs = W({
    "activity-muted-scope.js"() {
      "use strict";

      I(), yh(), kOs = {
        outer: {
          "--cursor-text-secondary": "ui-141d2oo",
          $$css: !0
        },
        inner: {
          "--cursor-text-tertiary": "ui-7osuvz",
          $$css: !0
        }
      }, wOs = iXf(!1);
    }
  });
import { c as oXf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function aXf(e, t) {
  if (t.length === 0) return e;
  const i = t.slice(0, 8),
    r = t.length - i.length;
  return [e, "", "Will allow:", ...i.map(s => `- ${s}`), ...(r > 0 ? [`- ${r} more...`] : [])].join(`
`);
}
function cXf(e) {
  const t = oXf(24),
    {
      allowlistOptions: n,
      defaultSelectedOptionIds: i,
      selectedAllowlistIdSet: r,
      hasAllowlistDropdown: s,
      allowlistCandidates: o,
      keybindingLabel: a
    } = e,
    c = a === void 0 ? "\u21E7\u23CE" : a;
  let l;
  t[0] !== n ? (l = new Map(n.map(dXf)), t[0] = n, t[1] = l) : l = t[1];
  const u = l;
  let h;
  if (t[2] !== n || t[3] !== i) {
    let A;
    t[5] !== i ? (A = M => i.includes(M.id), t[5] = i, t[6] = A) : A = t[6], h = n.filter(A), t[2] = n, t[3] = i, t[4] = h;
  } else h = t[4];
  const p = h;
  let g;
  if (t[7] !== n || t[8] !== r) {
    let A;
    t[10] !== r ? (A = M => r.has(M.id), t[10] = r, t[11] = A) : A = t[11], g = n.filter(A), t[7] = n, t[8] = r, t[9] = g;
  } else g = t[9];
  const f = g;
  let v;
  e: {
    const A = s && f.length > 0 ? f : p;
    if (A.length > 0) {
      let L;
      t[12] !== A ? (L = A.map(uXf), t[12] = A, t[13] = L) : L = t[13], v = L;
      break e;
    }
    let M;
    t[14] !== o ? (M = o ?? [], t[14] = o, t[15] = M) : M = t[15];
    let D;
    t[16] !== M ? (D = M.map(lXf), t[16] = M, t[17] = D) : D = t[17], v = D;
  }
  const b = v,
    y = s ? `Always run selected commands (${c})` : `Always run these commands (${c})`;
  let w;
  t[18] !== b || t[19] !== y ? (w = aXf(y, b), t[18] = b, t[19] = y, t[20] = w) : w = t[20];
  const E = w;
  let x;
  return t[21] !== E || t[22] !== u ? (x = {
    allowlistDisplayIndentById: u,
    allowlistButtonTooltip: E
  }, t[21] = E, t[22] = u, t[23] = x) : x = t[23], x;
}
function lXf(e) {
  return e.label;
}
function uXf(e) {
  return e.label;
}
function dXf(e) {
  return [e.id, e.indentLevel];
}
var hXf = W({
  "useAllowlistTooltip.js"() {
    "use strict";

    I();
  }
});
import { c as pXf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Giu(e) {
  const t = e.sandboxBacked === !0 ? "-sandbox" : e.sandboxBacked === !1 ? "-no-sandbox" : "";
  return `autorun-${e.mode}${t}`;
}
function jiu(e) {
  return !e || e.availableAutorunModes.length <= 1 ? [] : [{
    kind: "radio",
    label: "Auto-Run",
    items: e.availableAutorunModes.map(t => ({
      id: Giu(t),
      label: t.label,
      description: t.description,
      checked: $2s(t, e.autorunMode, e.sandboxAutoRunSettingEnabled),
      disabled: t.disabled,
      onSelect: () => {
        t.disabled || e.onSetAutorunMode(t.mode, t.sandboxBacked);
      }
    }))
  }];
}
function Viu(e, t) {
  const n = pXf(34),
    i = gOs();
  let r;
  n[0] !== e || n[1] !== i ? (r = () => {
    i?.onApprovalDecision(e, "run");
  }, n[0] = e, n[1] = i, n[2] = r) : r = n[2];
  const s = r;
  let o;
  n[3] !== e || n[4] !== i ? (o = () => {
    i?.onApprovalDecision(e, "skip");
  }, n[3] = e, n[4] = i, n[5] = o) : o = n[5];
  const a = o;
  let c;
  n[6] !== t?.allowlistCandidates || n[7] !== e || n[8] !== i ? (c = v => {
    if (!i) return;
    const b = v ?? t?.allowlistCandidates?.map(mXf) ?? [];
    i.onAddToAllowlist(e, b), i.onApprovalDecision(e, "allowlist");
  }, n[6] = t?.allowlistCandidates, n[7] = e, n[8] = i, n[9] = c) : c = n[9], t?.allowlistCandidates;
  const l = c;
  t?.allowlistCandidates;
  let u;
  e: {
    if (!i) {
      let b;
      n[10] === Symbol.for("react.memo_cache_sentinel") ? (b = [], n[10] = b) : b = n[10], u = b;
      break e;
    }
    let v;
    if (n[11] !== t?.allowlistCandidates || n[12] !== e || n[13] !== i) {
      if (v = [], i.availableAutorunModes.length > 1) {
        let y;
        n[15] !== i ? (y = i.availableAutorunModes.map(E => ({
          id: Giu(E),
          label: E.label,
          description: E.description,
          checked: $2s(E, i.autorunMode, i.sandboxAutoRunSettingEnabled),
          disabled: E.disabled,
          onSelect: () => {
            E.disabled || i.onSetAutorunMode(E.mode, E.sandboxBacked);
          }
        })), n[15] = i, n[16] = y) : y = n[16];
        let w;
        n[17] !== y ? (w = {
          kind: "radio",
          label: "Change run mode",
          items: y
        }, n[17] = y, n[18] = w) : w = n[18], v.push(w);
      }
      const b = t?.allowlistCandidates;
      if (b && b.length > 0 && (i.autorunMode === _w.USE_ALLOWLIST || i.autorunMode === _w.SMART_AUTO)) {
        let y;
        if (n[19] !== e || n[20] !== b || n[21] !== i) {
          let E;
          n[23] !== e || n[24] !== i ? (E = x => ({
            id: `allowlist-${x.id}`,
            label: x.label,
            description: x.description,
            onSelect: () => i.onAddToAllowlist(e, [x.id])
          }), n[23] = e, n[24] = i, n[25] = E) : E = n[25], y = b.map(E), n[19] = e, n[20] = b, n[21] = i, n[22] = y;
        } else y = n[22];
        let w;
        n[26] !== y ? (w = {
          kind: "actions",
          label: "Always run",
          items: y
        }, n[26] = y, n[27] = w) : w = n[27], v.push(w);
      }
      n[11] = t?.allowlistCandidates, n[12] = e, n[13] = i, n[14] = v;
    } else v = n[14];
    u = v;
  }
  const h = u;
  if (!i || !t || t.status !== "pending") return null;
  const g = (t.allowlistCandidates?.length ?? 0) > 0 && (i.autorunMode === _w.USE_ALLOWLIST || i.autorunMode === _w.SMART_AUTO) ? l : null;
  let f;
  return n[28] !== t.status || n[29] !== h || n[30] !== s || n[31] !== a || n[32] !== g ? (f = {
    status: t.status,
    run: s,
    skip: a,
    addToAllowlist: g,
    menuSections: h
  }, n[28] = t.status, n[29] = h, n[30] = s, n[31] = a, n[32] = g, n[33] = f) : f = n[33], f;
}
function mXf(e) {
  return e.id;
}
var qiu = W({
    "useToolApproval.js"() {
      "use strict";

      I(), A3i(), X8t();
    }
  }),
  ziu,
  Kiu,
  gXf = W({
    "ButtonGroup.types.js"() {
      "use strict";

      I(), ziu = "md", Kiu = "outline";
    }
  });
import { jsx as TOs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fXf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as vXf, isValidElement as _Xf } from "./react-runtime/react/esm-index-production.js";
function bXf(e, {
  disabled: t,
  rounded: n,
  size: i,
  tone: r,
  variant: s
}) {
  const o = vXf.toArray(e),
    a = [],
    c = s === "outline",
    l = s,
    u = c ? "ghost" : s,
    h = s === "primary" ? r : void 0,
    p = s === "outline" ? "monochrome" : h,
    g = c && !t;
  for (const [f, v] of o.entries()) {
    const b = f === 0,
      y = f > 0,
      w = f === o.length - 1;
    y && !c && a.push(TOs("span", {
      "aria-hidden": !0,
      "data-component": "button-group-divider",
      "data-variant": s,
      "data-tone": s === "primary" ? r : void 0,
      ...Pn(c8.divider, s === "secondary" && c8.dividerSecondary, s === "primary" && c8.dividerPrimaryOverlay, s === "primary" && (r === "monochrome" ? c8.dividerMonochrome : c8.dividerDefault), s === "media" && c8.mediaDivider)
    }, `button-group-divider-${f}`));
    const E = [c8.control, t && c8.controlGroupDisabled, c && c8.outlineSegment, c && b && c8.outlineSegmentFirst, c && w && c8.outlineSegmentLast, g && c8.outlineSegmentPartialDisabled, g && b && c8.outlineSegmentFirstPartialDisabled],
      x = _Xf(v) && v.key !== null ? v.key : f;
    a.push(TOs(LI, {
      buttonRootStyle: E,
      buttonSize: i,
      buttonVariant: l,
      buttonTone: h,
      buttonRounded: n,
      disabled: t,
      iconButtonRootStyle: E,
      iconButtonSize: i,
      iconButtonVariant: u,
      iconButtonTone: p,
      children: v
    }, `button-group-segment-${x}`));
  }
  return a;
}
function Yiu(e) {
  const t = fXf(48);
  let n, i, r, s, o, a, c, l, u, h, p;
  t[0] !== e ? ({
    children: n,
    size: a,
    variant: c,
    tone: l,
    rounded: u,
    fullWidth: h,
    rootStyle: o,
    disabled: i,
    componentName: p,
    rootClassName: r,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l, t[9] = u, t[10] = h, t[11] = p) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8], u = t[9], h = t[10], p = t[11]);
  const g = a === void 0 ? ziu : a,
    f = c === void 0 ? Kiu : c,
    v = l === void 0 ? cCn : l,
    b = u === void 0 ? !1 : u,
    y = h === void 0 ? !1 : h,
    w = p === void 0 ? "button-group" : p,
    E = uDe(),
    x = i ?? E?.disabled;
  let A, M, D, L, O, F, H, B, G, j, q, z;
  if (t[12] !== n || t[13] !== w || t[14] !== y || t[15] !== x || t[16] !== r || t[17] !== s || t[18] !== o || t[19] !== b || t[20] !== g || t[21] !== v || t[22] !== f) {
    const Z = aCn(v),
      X = f === "primary",
      K = Pn(c8.root, qve[g], T0e[g], f === "outline" && c8.outlineClip, f === "media" && c8.media, b && c8.rounded, y && c8.fullWidth, x && c8.disabled, o);
    j = s, q = "group", z = w, A = g, M = f, D = X ? Z : void 0, L = b || void 0, O = y || void 0, F = x || void 0, H = K, B = ri(r, K.className), G = bXf(n, {
      disabled: x,
      rounded: b,
      size: g,
      tone: Z,
      variant: f
    }), t[12] = n, t[13] = w, t[14] = y, t[15] = x, t[16] = r, t[17] = s, t[18] = o, t[19] = b, t[20] = g, t[21] = v, t[22] = f, t[23] = A, t[24] = M, t[25] = D, t[26] = L, t[27] = O, t[28] = F, t[29] = H, t[30] = B, t[31] = G, t[32] = j, t[33] = q, t[34] = z;
  } else A = t[23], M = t[24], D = t[25], L = t[26], O = t[27], F = t[28], H = t[29], B = t[30], G = t[31], j = t[32], q = t[33], z = t[34];
  let Y;
  return t[35] !== A || t[36] !== M || t[37] !== D || t[38] !== L || t[39] !== O || t[40] !== F || t[41] !== H || t[42] !== B || t[43] !== G || t[44] !== j || t[45] !== q || t[46] !== z ? (Y = TOs("div", {
    ...j,
    role: q,
    "data-component": z,
    "data-size": A,
    "data-variant": M,
    "data-tone": D,
    "data-rounded": L,
    "data-full-width": O,
    "data-disabled": F,
    ...H,
    className: B,
    children: G
  }), t[35] = A, t[36] = M, t[37] = D, t[38] = L, t[39] = O, t[40] = F, t[41] = H, t[42] = B, t[43] = G, t[44] = j, t[45] = q, t[46] = z, t[47] = Y) : Y = t[47], Y;
}
var c8,
  EOs,
  Xiu,
  Ziu,
  Qiu = W({
    "ButtonGroup.js"() {
      "use strict";

      I(), Ac(), fIi(), dCn(), Tf(), lCn(), gXf(), xM(), c8 = {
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
      }, EOs = Yiu, Xiu = Object.assign(EOs, {
        Root: EOs
      }), Ziu = Yiu;
    }
  });
import { jsxs as l8, jsx as xm, Fragment as yXf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Mde } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as i7t, useLayoutEffect as SXf, createContext as kXf, useContext as wXf, useEffect as CXf, useImperativeHandle as TXf, Children as EXf, isValidElement as IXf } from "./react-runtime/react/esm-index-production.js";
function xXf(e) {
  return [dru, hg.root, e.pending ? hg.pending : null, e.expandable ? hg.expandable : null];
}
function AXf() {
  return hg.card;
}
function RXf(e) {
  return [hg.accordionBody, e.pending ? hg.accordionBodyPending : null];
}
function MXf() {
  return hg.prompt;
}
function DXf() {
  return hg.iconSwap;
}
function PXf() {
  return hg.iconDefault;
}
function LXf() {
  return hg.iconHover;
}
function NXf() {
  return hg.descriptionRow;
}
function OXf() {
  return hg.description;
}
function FXf() {
  return hg.summary;
}
function BXf() {
  return hg.lineDetails;
}
function UXf() {
  return hg.lineDescription;
}
function $Xf() {
  return hg.lineSummary;
}
function HXf(e = "none") {
  return [hg.command, e === "with-menu" ? hg.commandWithMenu : null, e === "with-stop" ? hg.commandWithStop : null];
}
function WXf() {
  return hg.terminalCommandRow;
}
function GXf() {
  return hg.terminalCommandText;
}
function jXf() {
  return hg.bodyMenu;
}
function VXf(e) {
  switch (e) {
    case "command":
      return hg.tokenCommand;
    case "flag":
      return hg.tokenFlag;
    case "string":
      return hg.tokenString;
    case "operator":
      return hg.tokenOperator;
    case "variable":
      return hg.tokenVariable;
    case "text":
      return hg.tokenText;
    case "whitespace":
      return hg.tokenWhitespace;
  }
}
function Jiu() {
  return hg.output;
}
function qXf(e) {
  return [hg.outputPreview, e.clickable ? hg.outputPreviewClickable : null, e.topFade ? hg.outputPreviewTopFade : null];
}
function zXf() {
  return [hg.output, hg.outputPreviewText];
}
function KXf() {
  return hg.expandedScrollArea;
}
function YXf() {
  return [hru, hg.headerActionsAnchor];
}
function XXf(e) {
  return [hg.headerActionsSpacer, e.withStop ? hg.headerActionsSpacerWithStop : null];
}
function ZXf() {
  return hg.headerActions;
}
function QXf(e) {
  return [hg.approvalRow, e.collapsed ? hg.approvalRowCollapsed : null];
}
function JXf() {
  return hg.approvalRowLeft;
}
function eZf() {
  return hg.modeDropdownTrigger;
}
function tZf() {
  return hg.modeDropdownLabel;
}
function nZf() {
  return hg.skipButton;
}
function iZf(e) {
  return [hg.approvalRowRight, e.squeezable ? hg.approvalRowRightSqueezable : null, e.collapsed ? hg.approvalRowRightCollapsed : null];
}
function eru() {
  return hg.allowlistButtonWrapper;
}
function tru() {
  return hg.allowlistButton;
}
function rZf() {
  return hg.allowlistButtonLabel;
}
function sZf(e) {
  return [hg.runButton, e.primary ? hg.runButtonPrimary : null];
}
function oZf() {
  return hg.allowlistMenuRow;
}
function aZf() {
  return hg.allowlistMenuIndent;
}
function cZf() {
  return hg.allowlistMenuLabel;
}
function lZf() {
  return hg.allowlistFooterButton;
}
function uZf() {
  return hg.glassStop;
}
function dZf() {
  return hg.glassStopMark;
}
function nru() {
  return hg.allowlistTooltip;
}
function hZf(e) {
  const t = [];
  let n = !0;
  for (const i of e.matchAll(pru)) {
    const r = i[0],
      s = i.index ?? 0;
    if (/^\s+$/.test(r)) {
      t.push({
        type: "whitespace",
        text: r,
        start: s
      });
      continue;
    }
    r[0] === '"' || r[0] === "'" ? (t.push({
      type: "string",
      text: r,
      start: s
    }), n = !1) : r[0] === "$" ? (t.push({
      type: "variable",
      text: r,
      start: s
    }), n = !1) : /^(&&|\|\||[|;])$/.test(r) ? (t.push({
      type: "operator",
      text: r,
      start: s
    }), n = !0) : r[0] === ">" || r[0] === "<" ? t.push({
      type: "operator",
      text: r,
      start: s
    }) : r[0] === "-" && r.length > 1 && /\w/.test(r[1]) ? (t.push({
      type: "flag",
      text: r,
      start: s
    }), n = !1) : n ? (t.push({
      type: "command",
      text: r,
      start: s
    }), n = !1) : t.push({
      type: "text",
      text: r,
      start: s
    });
  }
  return t;
}
function IOs(e) {
  const t = Mde(12),
    {
      command: n,
      padding: i
    } = e,
    r = i === void 0 ? "none" : i;
  let s;
  t[0] !== n ? (s = hZf(n), t[0] = n, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] !== r ? (a = Pn(HXf(r)), t[2] = r, t[3] = a) : a = t[3];
  const c = a;
  let l;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (l = Pn(MXf()), t[4] = l) : l = t[4];
  const u = l,
    h = c.className,
    p = c.style;
  let g;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (g = l8("span", {
    className: u.className,
    style: u.style,
    children: ["$", " "]
  }), t[5] = g) : g = t[5];
  let f;
  t[6] !== o ? (f = o.map(pZf), t[6] = o, t[7] = f) : f = t[7];
  let v;
  return t[8] !== c.className || t[9] !== c.style || t[10] !== f ? (v = l8("code", {
    className: h,
    style: p,
    children: [g, f]
  }), t[8] = c.className, t[9] = c.style, t[10] = f, t[11] = v) : v = t[11], v;
}
function pZf(e) {
  return xm("span", {
    className: qr({
      rootClass: `ui-shell-tool-call__token--${e.type}`,
      stylexStyles: VXf(e.type)
    }).className,
    children: e.text
  }, `${e.start}-${e.type}`);
}
function mZf({
  description: e,
  loading: t,
  isPending: n,
  commandSummary: i,
  inMutedScope: r
}) {
  const s = t && !n ? "Running" : "Ran",
    o = XNs(e);
  return {
    action: s,
    details: l8("span", {
      className: Pn(BXf()).className,
      children: [xm("span", {
        className: qr({
          rootClass: "ui-shell-tool-call__line-description",
          stylexStyles: UXf()
        }).className,
        children: o
      }), i && xm("span", {
        className: qr({
          rootClass: "ui-shell-tool-call__line-summary",
          stylexStyles: [$Xf(), r ? hg.lineSummaryHiddenInMutedScope : null]
        }).className,
        children: i
      })]
    })
  };
}
function gZf(e) {
  const t = Mde(10);
  let n;
  t[0] !== e ? (n = e === void 0 ? {} : e, t[0] = e, t[1] = n) : n = t[1];
  let i, r, s;
  if (t[2] !== n) {
    const {
      ariaLabel: l,
      onClick: u,
      ...h
    } = n;
    i = l, r = h, s = p => {
      p.stopPropagation(), u?.(p);
    }, t[2] = n, t[3] = i, t[4] = r, t[5] = s;
  } else i = t[3], r = t[4], s = t[5];
  const o = s,
    a = i ?? "Shell command options";
  let c;
  return t[6] !== r || t[7] !== o || t[8] !== a ? (c = xm(rp, {
    ...r,
    icon: "ellipsis",
    size: "sm",
    variant: "ghost",
    "aria-label": a,
    onClick: o
  }), t[6] = r, t[7] = o, t[8] = a, t[9] = c) : c = t[9], c;
}
function fZf(e) {
  const t = Mde(31);
  let n, i, r, s;
  t[0] !== e ? ({
    label: r,
    className: i,
    onClick: s,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  let o, a, c, l, u, h, p;
  if (t[5] !== n || t[6] !== i || t[7] !== s) {
    const b = Pn(eZf()).className;
    let y;
    t[15] === Symbol.for("react.memo_cache_sentinel") ? (y = Pn(tZf()), t[15] = y) : y = t[15], c = y;
    let w;
    t[16] !== s ? (w = E => {
      E.stopPropagation(), s?.(E);
    }, t[16] = s, t[17] = w) : w = t[17], a = w, o = Sr, l = n, u = "text", h = "sm", p = ri(b, i), t[5] = n, t[6] = i, t[7] = s, t[8] = o, t[9] = a, t[10] = c, t[11] = l, t[12] = u, t[13] = h, t[14] = p;
  } else o = t[8], a = t[9], c = t[10], l = t[11], u = t[12], h = t[13], p = t[14];
  const g = `Autorun mode: ${r}`;
  let f;
  t[18] !== r || t[19] !== c.className || t[20] !== c.style ? (f = xm("span", {
    className: c.className,
    style: c.style,
    children: r
  }), t[18] = r, t[19] = c.className, t[20] = c.style, t[21] = f) : f = t[21];
  let v;
  return t[22] !== o || t[23] !== a || t[24] !== l || t[25] !== u || t[26] !== h || t[27] !== p || t[28] !== g || t[29] !== f ? (v = xm(o, {
    ...l,
    variant: u,
    size: h,
    className: p,
    "aria-label": g,
    onClick: a,
    trailingIcon: "chevron-down",
    children: f
  }), t[22] = o, t[23] = a, t[24] = l, t[25] = u, t[26] = h, t[27] = p, t[28] = g, t[29] = f, t[30] = v) : v = t[30], v;
}
function vZf(e) {
  return e.menuSections.map((t, n) => {
    switch (t.kind) {
      case "radio":
        {
          const i = t.items.find(r => r.checked)?.id;
          return xm(Pi.Section, {
            title: t.label,
            children: xm(Pi.RadioGroup, {
              "aria-label": t.label ?? "Options",
              value: i ?? "",
              onValueChange: r => {
                t.items.find(s => s.id === r)?.onSelect();
              },
              children: t.items.map(r => xm(Pi.RadioItem, {
                value: r.id,
                disabled: r.disabled,
                closeOnSelect: !0,
                description: r.description,
                children: r.label
              }, r.id))
            })
          }, t.label ?? n);
        }
      case "actions":
        return xm(Pi.Section, {
          title: t.label,
          children: t.items.map(i => xm(Pi.Item, {
            onSelect: () => i.onSelect(),
            disabled: i.disabled,
            description: i.description,
            children: i.label
          }, i.id))
        }, t.label ?? n);
      default:
        return t;
    }
  });
}
function xOs(e) {
  const t = Mde(16),
    n = e.includeCommandActions ?? !0;
  let i;
  t[0] !== e.triggerLabel ? (i = xm(Pi.Trigger, {
    children: e.triggerLabel ? xm(fZf, {
      label: e.triggerLabel
    }) : xm(gZf, {})
  }), t[0] = e.triggerLabel, t[1] = i) : i = t[1];
  const r = e.triggerLabel ? "Autorun mode options" : "Shell command options";
  let s;
  t[2] !== e.menuSections ? (s = e.menuSections.length > 0 ? xm(vZf, {
    menuSections: e.menuSections
  }) : null, t[2] = e.menuSections, t[3] = s) : s = t[3];
  let o;
  t[4] !== n || t[5] !== e.onCopy || t[6] !== e.onOpenExternalTerminal || t[7] !== e.showOpenExternalTerminal ? (o = n ? l8(Pi.Section, {
    children: [e.showOpenExternalTerminal ? xm(Pi.Item, {
      onSelect: e.onOpenExternalTerminal,
      children: "Open in Terminal Pane"
    }) : null, xm(Pi.Item, {
      onSelect: e.onCopy,
      children: "Copy Command"
    })]
  }) : null, t[4] = n, t[5] = e.onCopy, t[6] = e.onOpenExternalTerminal, t[7] = e.showOpenExternalTerminal, t[8] = o) : o = t[8];
  let a;
  t[9] !== r || t[10] !== s || t[11] !== o ? (a = l8(Pi.Content, {
    "aria-label": r,
    children: [s, o]
  }), t[9] = r, t[10] = s, t[11] = o, t[12] = a) : a = t[12];
  let c;
  return t[13] !== i || t[14] !== a ? (c = l8(Pi, {
    children: [i, a]
  }), t[13] = i, t[14] = a, t[15] = c) : c = t[15], c;
}
function _Zf(e) {
  const t = Mde(6);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = Pn(lZf()), t[0] = n) : n = t[0];
  const i = n.className;
  let r;
  t[1] !== e ? (r = o => {
    o.stopPropagation(), e.onAction();
  }, t[1] = e, t[2] = r) : r = t[2];
  let s;
  return t[3] !== e.disabled || t[4] !== r ? (s = xm(Sr, {
    variant: "primary",
    size: "sm",
    disabled: e.disabled,
    className: i,
    rootStyle: hg.ctaActionLabel,
    onClick: r,
    children: "Always Run"
  }), t[3] = e.disabled, t[4] = r, t[5] = s) : s = t[5], s;
}
function iru(e) {
  const t = Mde(15),
    {
      labelParts: n,
      maxWidth: i
    } = e,
    {
      ref: r,
      width: s
    } = f3i(),
    [o, a] = i7t(null),
    [c, l] = i7t(null),
    [u, h] = i7t(0);
  let p;
  t[0] !== r ? (p = D => {
    a(D), r(D);
  }, t[0] = r, t[1] = p) : p = t[1];
  const g = p;
  let f, v;
  t[2] !== o ? (f = () => {
    if (o === null) return;
    const D = window.getComputedStyle(o),
      L = bZf;
    let O = 0;
    const F = o.closest("button");
    if (F instanceof HTMLElement) {
      const H = window.getComputedStyle(F);
      O = 0 + (L(H.paddingLeft) + L(H.paddingRight) + L(H.borderLeftWidth) + L(H.borderRightWidth));
      const B = F.querySelector(".ui-button__kbs");
      if (B instanceof HTMLElement) {
        const G = window.getComputedStyle(B);
        O = O + (B.offsetWidth + L(G.marginLeft) + L(G.marginRight));
      }
    }
    l(I3i(D)), h(O);
  }, v = [o], t[2] = o, t[3] = f, t[4] = v) : (f = t[3], v = t[4]), SXf(f, v);
  const b = i !== void 0 ? i - u : 0,
    y = b > 0 ? b : s;
  let w;
  e: {
    if (c === null || y <= 0) {
      w = n.fullLabel;
      break e;
    }
    let D;
    t[5] !== y || t[6] !== c || t[7] !== n.command || t[8] !== n.prefix || t[9] !== n.suffix ? (D = RYf({
      text: n.command,
      maxWidth: y,
      font: c,
      prefix: n.prefix,
      suffix: n.suffix
    }), t[5] = y, t[6] = c, t[7] = n.command, t[8] = n.prefix, t[9] = n.suffix, t[10] = D) : D = t[10], w = D;
  }
  const E = w;
  let x;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (x = Pn(rZf()), t[11] = x) : x = t[11];
  const A = x;
  let M;
  return t[12] !== E || t[13] !== g ? (M = xm("span", {
    ref: g,
    className: A.className,
    style: A.style,
    children: E
  }), t[12] = E, t[13] = g, t[14] = M) : M = t[14], M;
}
function bZf(e) {
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : 0;
}
function yZf({
  text: e,
  maxLines: t,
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
  for (let s = e.length - 1; s >= 0; s--) {
    const o = e.charCodeAt(s),
      a = o === 10,
      c = o === 13 && e.charCodeAt(s + 1) !== 10;
    if ((a || c) && (r++, r === t)) return i(e.slice(s + 1), !0);
  }
  return i(e, !1);
}
function $xn(e) {
  const t = wXf(AOs);
  if (t === null) throw new Error(`${e} must be used within ShellToolCall.Root`);
  return t;
}