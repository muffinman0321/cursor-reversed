function yPv(e) {
  const t = RG(7),
    {
      children: n,
      faviconUrl: i,
      icon: r,
      ref: s
    } = e;
  let o;
  t[0] !== n || t[1] !== i || t[2] !== r ? (o = n ?? AA(bPv, {
    faviconUrl: i,
    icon: r
  }, i), t[0] = n, t[1] = i, t[2] = r, t[3] = o) : o = t[3];
  let a;
  return t[4] !== s || t[5] !== o ? (a = AA("span", {
    ref: s,
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-1pwdyn5 ui-1vatr1o ui-1lbmi28",
    children: o
  }), t[4] = s, t[5] = o, t[6] = a) : a = t[6], a;
}
function SPv(e) {
  const t = RG(5),
    {
      children: n,
      grow: i,
      ref: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-1lliihq ui-1c4vz4f ui-5wqa0o ui-dl72j9 ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1heor9g ui-11wthnw ui-1ja60sm"
    },
    1: {
      className: "ui-1lliihq ui-5wqa0o ui-dl72j9 ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1heor9g ui-11wthnw ui-1ja60sm ui-1iyjqo2"
    }
  }, t[0] = s) : s = t[0];
  const o = s[!!i << 0];
  let a;
  return t[1] !== n || t[2] !== r || t[3] !== o ? (a = AA("span", {
    ref: r,
    ...o,
    children: n
  }), t[1] = n, t[2] = r, t[3] = o, t[4] = a) : a = t[4], a;
}
function kPv(e) {
  const t = RG(3),
    {
      children: n,
      ref: i
    } = e;
  let r;
  return t[0] !== n || t[1] !== i ? (r = AA("span", {
    ref: i,
    className: "ui-1lliihq ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-4b2ntj ui-y5h43f ui-19ji09o",
    children: n
  }), t[0] = n, t[1] = i, t[2] = r) : r = t[2], r;
}
function wPv(e) {
  const t = RG(14),
    {
      icon: n,
      title: i,
      body: r,
      action: s,
      ref: o
    } = e;
  let a;
  t[0] !== n ? (a = n ? AA(ki, {
    "aria-hidden": "true",
    color: "tertiary",
    name: n,
    size: "lg",
    className: "ui-1lbmi28"
  }) : null, t[0] = n, t[1] = a) : a = t[1];
  let c;
  t[2] !== i ? (c = AA("div", {
    className: "ui-19aaqeu ui-1wm8ruf ui-spwq11 ui-o1l8bm",
    children: i
  }), t[2] = i, t[3] = c) : c = t[3];
  let l;
  t[4] !== r ? (l = r ? AA("div", {
    className: "ui-4b2ntj ui-y5h43f ui-19ji09o",
    children: r
  }) : null, t[4] = r, t[5] = l) : l = t[5];
  let u;
  t[6] !== s ? (u = s ? AA("div", {
    className: "ui-78zum5 ui-l56j7k",
    children: s
  }) : null, t[6] = s, t[7] = u) : u = t[7];
  let h;
  return t[8] !== o || t[9] !== a || t[10] !== c || t[11] !== l || t[12] !== u ? (h = j$t("div", {
    ref: o,
    className: "ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-euugli ui-1y1no57 ui-t9g0qb ui-1jkygx ui-20eq2h ui-1o7kk3e ui-ehausa ui-2b8uid ui-4b2ntj",
    children: [a, c, l, u]
  }), t[8] = o, t[9] = a, t[10] = c, t[11] = l, t[12] = u, t[13] = h) : h = t[13], h;
}
var a1u,
  c1u,
  AMn,
  l1u,
  u1u,
  d1u,
  RMn,
  Jde,
  CPv = W({
    "SurfaceSidebar.js"() {
      "use strict";

      I(), Ac(), nPv(), RM(), ip(), xM(), a1u = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, c1u = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, AMn = "ui-surface-sidebar-sticky-mask-refresh", l1u = "globe", u1u = r1u, d1u = {
        root: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-ehausa",
          kmuXW: "ui-2lah0s",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-b6dno7",
          kE3dHu: "ui-yab65l",
          $$css: !0
        }
      }, RMn = {
        root: {
          k1xSpc: "ui-78zum5",
          kVAEAm: "ui-1n2onr6",
          kGNEyG: "ui-6s0dn4",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-pwgvza",
          kIxVMA: "ui-1vb4fzf",
          ksF3WI: "ui-14gibnr",
          kYm2EN: "ui-1u51yxl",
          kqGeR4: "ui-10a2chs",
          kWkggS: "ui-jbqb8w ui-1pjwk9d ui-16iue8j ui-9m1kzz",
          kMwMTN: "ui-19aaqeu ui-yse9zh ui-12a3r7o",
          kSiTet: "ui-1hc1fzr ui-1txktq0",
          kfSwDN: "ui-87ps6o",
          k1ekBW: "ui-7h6xqb",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-wji4o3",
          $$css: !0
        },
        toneAgent: {
          kWkggS: "ui-jbqb8w ui-f5fm8p ui-6sdl7v ui-10c5kzx",
          kMwMTN: "ui-1izesbo ui-1tvprg4 ui-qypma1",
          $$css: !0
        },
        actionsControl: {
          kfzvcC: "ui-67bb7w ui-7gqb9v ui-1czf3md",
          k33iCy: "ui-587xzo",
          $$css: !0
        }
      }, Jde = Object.assign(oPv, {
        Header: aPv,
        HeaderTitle: cPv,
        HeaderActions: lPv,
        HeaderRow: uPv,
        Section: dPv,
        Scroll: hPv,
        Group: pPv,
        GroupEmpty: mPv,
        CollapsibleGroup: gPv,
        Row: fPv,
        RowButton: vPv,
        RowLeading: yPv,
        RowTitle: SPv,
        RowSecondary: kPv,
        RowActions: _Pv,
        Empty: wPv
      });
    }
  });
import { jsx as h1u } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as TPv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function p1u(e) {
  const t = TPv(6),
    {
      children: n,
      layout: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-2lwn1j ui-1odjw0f ui-185mbhu ui-1vlzqir ui-16vt6tx ui-1xlntvz ui-1kb82z ui-kh2ocl ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-h8yej3"
    },
    1: {
      className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-h8yej3 ui-2lwn1j ui-1odjw0f ui-185mbhu ui-1vlzqir ui-16vt6tx ui-1xlntvz ui-1kb82z ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-1vjfegm ui-1ua6jya"
    }
  }, t[0] = r) : r = t[0];
  const s = r[(i === "overlay") << 0];
  let o;
  t[1] !== n ? (o = h1u("div", {
    "data-component": "tab-empty-state-content",
    className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-1dbef6d ui-h8yej3 ui-7kya4p ui-euugli",
    children: n
  }), t[1] = n, t[2] = o) : o = t[2];
  let a;
  return t[3] !== s || t[4] !== o ? (a = h1u("div", {
    "data-component": "tab-empty-state",
    ...s,
    children: o
  }), t[3] = s, t[4] = o, t[5] = a) : a = t[5], a;
}
var m1u = W({
  "TabEmptyStateFrame.js"() {
    "use strict";

    I();
  }
});
import { jsx as EPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as IPv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function xPv(e) {
  const t = IPv(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = EPv(p1u, {
    layout: "inline",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var APv = W({
  "TabEmptyStateInline.js"() {
    "use strict";

    I(), m1u();
  }
});
import { jsx as RPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as MPv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function DPv(e) {
  const t = MPv(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = RPv(p1u, {
    layout: "overlay",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var PPv = W({
  "TabEmptyStateOverlay.js"() {
    "use strict";

    I(), m1u();
  }
});
import { jsx as l8s, jsxs as LPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NPv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function OPv(e) {
  const t = NPv(12),
    {
      value: n,
      onValueChange: i,
      onSubmit: r,
      placeholder: s,
      "aria-label": o
    } = e;
  let a;
  t[0] !== i ? (a = g => {
    i(g.target.value);
  }, t[0] = i, t[1] = a) : a = t[1];
  const c = a;
  let l;
  t[2] !== r || t[3] !== n ? (l = g => {
    g.nativeEvent.isComposing || g.nativeEvent.keyCode === 229 || g.key !== "Enter" || r === void 0 || (g.preventDefault(), r(n));
  }, t[2] = r, t[3] = n, t[4] = l) : l = t[4];
  const u = l;
  let h;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (h = l8s(m_.Icon, {
    name: "search"
  }), t[5] = h) : h = t[5];
  let p;
  return t[6] !== o || t[7] !== c || t[8] !== u || t[9] !== s || t[10] !== n ? (p = l8s("div", {
    "data-component": "tab-empty-state-search",
    className: "ui-kh2ocl ui-14atkfc ui-euugli ui-4so5ww ui-1uokl23",
    children: LPv(m_.Root, {
      rootStyle: g1u.searchInput,
      shape: "pill",
      size: "lg",
      variant: "default",
      children: [h, l8s(m_.Input, {
        "aria-label": o,
        onChange: c,
        onKeyDown: u,
        placeholder: s,
        value: n
      })]
    })
  }), t[6] = o, t[7] = c, t[8] = u, t[9] = s, t[10] = n, t[11] = p) : p = t[11], p;
}
var g1u,
  FPv = W({
    "TabEmptyStateSearch.js"() {
      "use strict";

      I(), Sde(), g1u = {
        searchInput: {
          "--ui-input-group-padding-inline": "ui-1nphaac",
          kOIVth: "ui-yk9oa5",
          $$css: !0
        }
      };
    }
  });
import { jsx as BPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as UPv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $Pv(e) {
  const t = UPv(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = BPv("div", {
    "data-component": "tab-empty-state-sections",
    className: "ui-9f619 ui-78zum5 ui-dt5ytf ui-1jlwbde ui-h8yej3 ui-euugli ui-13ly8rp ui-g31tg3 ui-1xlntvz ui-43mhey",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var HPv = W({
    "TabEmptyStateSections.js"() {
      "use strict";

      I();
    }
  }),
  M4i,
  WPv = W({
    "TabEmptyState.js"() {
      "use strict";

      I(), APv(), PPv(), FPv(), HPv(), M4i = {
        Inline: xPv,
        Overlay: DPv,
        Search: OPv,
        Sections: $Pv
      };
    }
  });
import { jsx as u8s, jsxs as GPv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jPv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function VPv() {
  return {
    root: _1u.base,
    body: y1u.base,
    warning: S1u.base
  };
}
function f1u(e, t, n) {
  for (const i of t.replace(/\r\n?/g, `
`).split(`
`)) e.push({
    text: i,
    kind: n
  });
}
function qPv(e) {
  return [{
    content: e.text,
    col: 0,
    className: `ui-update-logs__line ui-update-logs__line--${e.kind}`,
    color: b1u[e.kind]
  }];
}
function zPv(e, t) {
  const n = [];
  return e.forEach((i, r) => {
    i.truncated && f1u(n, w1u, "truncated"), i.lines.forEach(s => {
      const o = t && s.kind === "stderr" ? "stdout" : s.kind;
      f1u(n, s.text, o);
    }), r < e.length - 1 && n.push({
      text: "",
      kind: "stdout"
    });
  }), {
    code: n.map(i => i.text).join(`
`),
    tokens: n.map(qPv)
  };
}
function v1u(e) {
  const t = jPv(26),
    {
      commands: n,
      warning: i,
      copyText: r,
      stderrSameColorAsStdout: s
    } = e,
    o = s === void 0 ? !1 : s;
  let a;
  t[0] !== n ? (a = n ?? [], t[0] = n, t[1] = a) : a = t[1];
  let c;
  t[2] !== a ? (c = a.flatMap(KPv), t[2] = a, t[3] = c) : c = t[3];
  const l = c;
  let u;
  t[4] !== l || t[5] !== o ? (u = zPv(l, o), t[4] = l, t[5] = o, t[6] = u) : u = t[6];
  const h = u,
    p = l.length > 0;
  if (!p && !i) return null;
  let g, f, v;
  if (t[7] === Symbol.for("react.memo_cache_sentinel")) {
    const A = VPv();
    f = qr({
      rootClass: "ui-update-logs",
      stylexStyles: A.root
    }), g = Pn(A.body), v = Pn(A.warning), t[7] = g, t[8] = f, t[9] = v;
  } else g = t[7], f = t[8], v = t[9];
  const b = v;
  let y;
  t[10] !== i || t[11] !== b ? (y = i != null && i.length > 0 && u8s("div", {
    className: b.className,
    style: b.style,
    children: i
  }), t[10] = i, t[11] = b, t[12] = y) : y = t[12];
  let w;
  t[13] !== r || t[14] !== p || t[15] !== h ? (w = p && u8s(LEn, {
    className: "language-text",
    copyText: r,
    showIndentGuides: !1,
    scrollMaxHeight: k1u,
    tokens: h.tokens,
    children: h.code
  }), t[13] = r, t[14] = p, t[15] = h, t[16] = w) : w = t[16];
  let E;
  t[17] !== g.className || t[18] !== g.style || t[19] !== y || t[20] !== w ? (E = GPv("div", {
    className: g.className,
    style: g.style,
    children: [y, w]
  }), t[17] = g.className, t[18] = g.style, t[19] = y, t[20] = w, t[21] = E) : E = t[21];
  let x;
  return t[22] !== f.className || t[23] !== f.style || t[24] !== E ? (x = u8s("div", {
    className: f.className,
    style: f.style,
    children: E
  }), t[22] = f.className, t[23] = f.style, t[24] = E, t[25] = x) : x = t[25], x;
}
function KPv(e) {
  const t = e.lines.filter(YPv);
  return t.length === 0 ? [] : [{
    ...e,
    lines: t
  }];
}
function YPv(e) {
  return e.text.length > 0;
}
var _1u,
  b1u,
  y1u,
  S1u,
  k1u,
  w1u,
  XPv = W({
    "UpdateLogs.js"() {
      "use strict";

      I(), Ac(), NEn(), R6e(), yh(), _1u = {
        base: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          kXwgrk: "ui-dt5ytf",
          kqGvvJ: "ui-dpki88",
          $$css: !0
        }
      }, b1u = {
        command: Wve["--cursor-text-primary"],
        stdout: Wve["--cursor-text-secondary"],
        stderr: Wve["--cursor-text-red-primary"],
        truncated: Wve["--cursor-text-tertiary"]
      }, y1u = {
        base: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-ehausa",
          $$css: !0
        }
      }, S1u = {
        base: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1o7kk3e",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-ir0gdo",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-5kewl7",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-1207m0j",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1bs3a6d",
          kIxVMA: "ui-1njmyyh",
          ksF3WI: "ui-y7i79c",
          kYm2EN: "ui-1talola",
          kqGeR4: "ui-famn59",
          kWkggS: "ui-co3edn",
          kMwMTN: "ui-1izesbo",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          $$css: !0
        }
      }, k1u = 256, w1u = "[truncated]";
    }
  });
import { c as ckt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as ZPv, useSyncExternalStore as QPv, useState as JPv, useEffect as eLv } from "./react-runtime/react/esm-index-production.js";
function D4i(e, t, n) {
  const i = ckt(5),
    r = n === void 0 ? Object.is : n,
    s = ZPv(void 0);
  let o;
  i[0] !== r || i[1] !== t ? (o = () => {
    const u = t();
    return s.current?.read === t && r(s.current.value, u) ? s.current.value : (s.current = {
      read: t,
      value: u
    }, u);
  }, i[0] = r, i[1] = t, i[2] = o) : o = i[2];
  const a = o;
  let c;
  return i[3] !== e ? (c = u => {
    const h = e?.(u);
    return () => h?.dispose();
  }, i[3] = e, i[4] = c) : c = i[4], QPv(c, a, a);
}
function tLv(e) {
  if (e !== void 0) return e.serverLineId === void 0 ? {
    bubbleId: e.lineId
  } : {
    bubbleId: e.lineId,
    serverBubbleId: e.serverLineId
  };
}
function C1u(e, t) {
  return e?.lineId === t?.lineId && e?.serverLineId === t?.serverLineId;
}
function nLv(e, t) {
  return e.length === t.length && e.every((n, i) => {
    const r = t[i];
    return r !== void 0 && n.callId === r.callId && C1u(n.anchor, r.anchor);
  });
}
function iLv(e, t) {
  return e === void 0 || t === void 0 ? e === t : e.callId === t.callId && e.agentId === t.agentId && C1u(e.anchor, t.anchor) && e.startedAtMs === t.startedAtMs && e.connectedAtMs === t.connectedAtMs && e.endedAtMs === t.endedAtMs && e.lastHeardAtMs === t.lastHeardAtMs && e.turnCount === t.turnCount && e.chunkEstimatesPx.length === t.chunkEstimatesPx.length && e.chunkEstimatesPx.every((n, i) => n === t.chunkEstimatesPx[i]);
}
function rLv(e, t) {
  if (e === void 0 || t === void 0) return e === t;
  switch (e.phase) {
    case "connecting":
      return t.phase === "connecting";
    case "live":
      return t.phase === "live" && t.connectedAtMs === e.connectedAtMs;
    case "ended":
      return t.phase === "ended" && t.durationMs === e.durationMs;
    default:
      return e;
  }
}
function T1u(e, t) {
  const n = ckt(3);
  let i;
  e: {
    if (e === void 0 || t === void 0) {
      i = void 0;
      break e;
    }
    let r;
    n[0] !== t || n[1] !== e ? (r = s => e.onDidChangeCalls(o => {
      o === t && s();
    }), n[0] = t, n[1] = e, n[2] = r) : r = n[2], i = r;
  }
  return i;
}
function sLv(e, t) {
  const n = ckt(3);
  let i;
  n[0] !== t || n[1] !== e ? (i = () => {
    const s = e === void 0 || t === void 0 ? [] : e.getCalls(t);
    return s.length === 0 ? x1u : s.map(oLv);
  }, n[0] = t, n[1] = e, n[2] = i) : i = n[2];
  const r = i;
  return D4i(T1u(e, t), r, nLv);
}
function oLv(e) {
  const {
    callId: t,
    anchor: n
  } = e;
  return {
    callId: t,
    anchor: n
  };
}
function E1u(e, t) {
  const n = ckt(4),
    {
      agentId: i,
      callId: r
    } = t;
  let s;
  n[0] !== i || n[1] !== r || n[2] !== e ? (s = () => e?.getCall({
    agentId: i,
    callId: r
  }), n[0] = i, n[1] = r, n[2] = e, n[3] = s) : s = n[3];
  const o = s;
  return D4i(T1u(e, i), o, iLv);
}
function I1u(e, t) {
  const n = ckt(9);
  let i;
  n[0] !== t || n[1] !== e ? (i = t === void 0 ? void 0 : e?.staleAtMs(t), n[0] = t, n[1] = e, n[2] = i) : i = n[2];
  const r = i;
  let s;
  e: {
    if (e === void 0) {
      s = void 0;
      break e;
    }
    let l;
    n[3] !== e || n[4] !== r ? (l = u => {
      const h = e.onDidChangeState(u),
        p = r === void 0 ? void 0 : setTimeout(u, Math.max(0, r - Date.now()));
      return {
        dispose: () => {
          h.dispose(), clearTimeout(p);
        }
      };
    }, n[3] = e, n[4] = r, n[5] = l) : l = n[5], s = l;
  }
  const o = s;
  let a;
  return n[6] !== t || n[7] !== e ? (a = () => t === void 0 ? void 0 : e?.deriveCardState(t), n[6] = t, n[7] = e, n[8] = a) : a = n[8], D4i(o, a, rLv);
}
function aLv(e, t) {
  return e.length === t.length && e.every((n, i) => {
    const r = t[i];
    return r !== void 0 && n.itemId === r.itemId && n.speaker === r.speaker && n.text === r.text;
  });
}
function cLv(e, t) {
  const n = ckt(5);
  let i;
  n[0] !== t || n[1] !== e ? (i = () => {
    const a = e?.getState();
    return a?.phase === "live" && a.callId === t ? a.turns : void 0;
  }, n[0] = t, n[1] = e, n[2] = i) : i = n[2];
  const r = i;
  let s;
  return n[3] !== e ? (s = e && (a => e.onDidChangeState(a)), n[3] = e, n[4] = s) : s = n[4], D4i(s, r);
}
function lLv(e) {
  return "pendingChunk" in e;
}
function uLv(e, t) {
  return e === void 0 ? t : t.map((n, i) => {
    const r = e[i];
    return r !== void 0 && aLv([r], [n]) ? r : n;
  });
}
function dLv(e, t) {
  const n = ckt(32),
    i = cLv(e, t.callId),
    {
      agentId: r,
      callId: s,
      turnCount: o,
      chunkEstimatesPx: a
    } = t,
    c = e?.turnsPerChunk ?? 1,
    l = a.length - 1;
  let u;
  n[0] !== r || n[1] !== s || n[2] !== l || n[3] !== e ? (u = () => {
    const M = new Map();
    for (const D of [l - 1, l]) e !== void 0 && D >= 0 && M.set(D, e.getCallTurns({
      agentId: r,
      callId: s
    }, D));
    return M.size === 0 ? A1u : M;
  }, n[0] = r, n[1] = s, n[2] = l, n[3] = e, n[4] = u) : u = n[4];
  const [h, p] = JPv(u);
  let g;
  n[5] !== r || n[6] !== s || n[7] !== e ? (g = M => {
    if (e === void 0) return;
    const D = e.getCallTurns({
      agentId: r,
      callId: s
    }, M);
    p(L => {
      const O = L.get(M),
        F = uLv(O, D);
      if (O !== void 0 && O.length === F.length && F.every((B, G) => B === O[G])) return L;
      const H = new Map(L);
      return H.set(M, F), H;
    });
  }, n[5] = r, n[6] = s, n[7] = e, n[8] = g) : g = n[8];
  const f = g;
  let v, b;
  n[9] !== r || n[10] !== s || n[11] !== f || n[12] !== e ? (v = () => {
    if (e === void 0) return;
    const M = e.onDidChangeCallTurns(D => {
      D.agentId === r && D.callId === s && f(D.chunk);
    });
    return () => M.dispose();
  }, b = [r, s, f, e], n[9] = r, n[10] = s, n[11] = f, n[12] = e, n[13] = v, n[14] = b) : (v = n[13], b = n[14]), eLv(v, b);
  let y;
  if (n[15] !== a || n[16] !== c || n[17] !== o) {
    let M;
    n[19] !== c || n[20] !== o ? (M = (D, L) => ({
      pendingChunk: L,
      estimatePx: D / Math.max(1, Math.min(c, o - L * c))
    }), n[19] = c, n[20] = o, n[21] = M) : M = n[21], y = a.map(M), n[15] = a, n[16] = c, n[17] = o, n[18] = y;
  } else y = n[18];
  const w = y;
  let E;
  if (n[22] !== h || n[23] !== w || n[24] !== c || n[25] !== o) {
    E = [];
    for (let M = 0; M < o; M++) {
      const D = Math.floor(M / c),
        L = h.get(D)?.[M - D * c] ?? w[D];
      L !== void 0 && E.push(L);
    }
    n[22] = h, n[23] = w, n[24] = c, n[25] = o, n[26] = E;
  } else E = n[26];
  const x = E;
  if (i !== void 0) {
    let M;
    return n[27] !== i ? (M = {
      entries: i,
      loadChunk: R1u
    }, n[27] = i, n[28] = M) : M = n[28], M;
  }
  let A;
  return n[29] !== x || n[30] !== f ? (A = {
    entries: x,
    loadChunk: f
  }, n[29] = x, n[30] = f, n[31] = A) : A = n[31], A;
}
var x1u,
  A1u,
  R1u,
  M1u = W({
    "voice-calls-source.js"() {
      "use strict";

      I(), x1u = [], A1u = new Map(), R1u = e => {};
    }
  });
import { jsx as hLv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pLv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as mLv } from "./react-runtime/react/esm-index-production.js";
function D1u() {
  return Math.floor(Date.now() / h8s) * h8s;
}
function P1u() {
  q$t = setTimeout(() => {
    q$t = void 0, V$t.size !== 0 && (L4i = Date.now(), P1u(), V$t.forEach(e => e()));
  }, d8s - Date.now() % d8s);
}
function gLv(e) {
  return V$t.add(e), q$t === void 0 && (L4i = D1u(), P1u()), () => {
    V$t.delete(e), V$t.size === 0 && (clearTimeout(q$t), q$t = void 0);
  };
}
function L1u() {
  return q$t === void 0 ? D1u() : L4i;
}
function P4i(e) {
  const t = pLv(4),
    {
      connectedAtMs: n
    } = e,
    r = (mLv(gLv, L1u, L1u) - n) / 1e3;
  let s;
  t[0] !== r ? (s = h1e(r), t[0] = r, t[1] = s) : s = t[1];
  let o;
  return t[2] !== s ? (o = hLv("span", {
    className: "ui-ss6m8b",
    "data-component": "voice-call-clock",
    children: s
  }), t[2] = s, t[3] = o) : o = t[3], o;
}
var d8s,
  h8s,
  V$t,
  q$t,
  L4i,
  N4i = W({
    "VoiceCallClock.js"() {
      "use strict";

      I(), GIn(), d8s = 1e3, h8s = 100, V$t = new Set(), L4i = 0;
    }
  });
import { jsxs as O4i, Fragment as fLv, jsx as PUe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as N1u } from "./react-runtime/react/esm-compiler-runtime-production.js";
function O1u(e) {
  const t = N1u(4),
    {
      status: n
    } = e;
  switch (n.phase) {
    case "connecting":
      return "Connecting";
    case "live":
      {
        let i;
        return t[0] !== n.connectedAtMs ? (i = O4i(fLv, {
          children: ["Ongoing \xB7 ", PUe(P4i, {
            connectedAtMs: n.connectedAtMs
          })]
        }), t[0] = n.connectedAtMs, t[1] = i) : i = t[1], i;
      }
    case "ended":
      {
        let i;
        return t[2] !== n.durationMs ? (i = n.durationMs === void 0 ? "Ended" : `Ended \xB7 ${h1e(n.durationMs / 1e3)}`, t[2] = n.durationMs, t[3] = i) : i = t[3], i;
      }
    default:
      return n;
  }
}
function vLv(e) {
  const t = N1u(15),
    {
      status: n,
      onOpenTranscript: i
    } = e;
  let r;
  t[0] !== i ? (r = p => {
    p.stopPropagation(), i?.();
  }, t[0] = i, t[1] = r) : r = t[1];
  const s = r;
  let o;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (o = PUe(Qu.HeaderTitle, {
    title: "Voice call",
    children: O4i("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-16dsc37",
      children: [PUe(ki, {
        "aria-hidden": !0,
        name: "waveform",
        size: "sm"
      }), "Voice call"]
    })
  }), t[2] = o) : o = t[2];
  let a;
  t[3] !== n ? (a = O4i(Qu.HeaderContent, {
    children: [o, PUe(Qu.HeaderDescription, {
      children: PUe(O1u, {
        status: n
      })
    })]
  }), t[3] = n, t[4] = a) : a = t[4];
  const c = i === void 0;
  let l;
  t[5] !== s || t[6] !== c ? (l = PUe(Qu.HeaderTrailing, {
    children: PUe(Sr, {
      disabled: c,
      frame: "content",
      onClick: s,
      size: "sm",
      tone: "secondary",
      variant: "text",
      children: "View transcript"
    })
  }), t[5] = s, t[6] = c, t[7] = l) : l = t[7];
  let u;
  t[8] !== i || t[9] !== a || t[10] !== l ? (u = PUe(Qu.Root, {
    surface: "bubble",
    children: O4i(Qu.Header, {
      inset: 12,
      onClick: i,
      children: [a, l]
    })
  }), t[8] = i, t[9] = a, t[10] = l, t[11] = u) : u = t[11];
  let h;
  return t[12] !== n.phase || t[13] !== u ? (h = PUe("div", {
    "data-call-phase": n.phase,
    "data-component": "voice-call-card",
    children: u
  }), t[12] = n.phase, t[13] = u, t[14] = h) : h = t[14], h;
}
var F1u = W({
  "VoiceCallCard.js"() {
    "use strict";

    I(), GIn(), N4i(), Ade(), ip(), pw();
  }
});
import { jsx as B1u } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _Lv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bLv() {
  const e = _Lv(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = B1u("svg", {
    "aria-hidden": "true",
    fill: "currentColor",
    height: "1em",
    viewBox: "0 0 16 16",
    width: "1em",
    xmlns: "http://www.w3.org/2000/svg",
    children: B1u("path", {
      d: U1u
    })
  }), e[0] = t) : t = e[0], t;
}
var U1u,
  yLv = W({
    "VoiceCallMicSlashIcon.js"() {
      "use strict";

      I(), U1u = "M13.0131 5.3867C13.1907 5.3868 13.3332 5.4575 13.4399 5.5996C13.5464 5.7062 13.5999 5.8306 13.6 5.9727L13.6 7.5195C13.6 8.2662 13.4577 8.9778 13.1733 9.6533C12.8888 10.3288 12.48 10.9335 11.9467 11.4668C11.449 12 10.8442 12.4089 10.1332 12.6934C9.6712 12.9066 9.1731 13.0308 8.6401 13.0664L8.6401 14.9863C8.6401 15.1641 8.5684 15.3246 8.4262 15.4668C8.3196 15.5732 8.177 15.626 7.9994 15.626C7.822 15.6259 7.6619 15.5732 7.5199 15.4668C7.4133 15.3246 7.3598 15.1641 7.3598 14.9863L7.3598 13.0664C6.8267 13.0308 6.3286 12.9065 5.8666 12.6934C5.6672 12.6136 5.4749 12.5222 5.2895 12.4229L6.2074 11.5049C6.2534 11.5278 6.2994 11.5514 6.3461 11.5732C6.8793 11.7865 7.4307 11.8925 7.9994 11.8926C8.5682 11.8926 9.1195 11.7865 9.6527 11.5732C10.186 11.3244 10.6665 11.0043 11.0932 10.6133C11.5198 10.1866 11.8398 9.7061 12.0531 9.1729C12.2664 8.6396 12.3725 8.0883 12.3725 7.5195L12.3725 5.9727C12.3726 5.8307 12.4262 5.7061 12.5326 5.5996C12.6748 5.4575 12.8354 5.3868 13.0131 5.3867ZM13.6459 1.4463C13.8411 1.2511 14.1577 1.2511 14.3529 1.4463C14.5482 1.6416 14.5482 1.9581 14.3529 2.1533L2.3324 14.1738C2.1372 14.3691 1.8207 14.3691 1.6254 14.1738C1.4302 13.9786 1.4302 13.662 1.6254 13.4668L13.6459 1.4463ZM2.9858 5.3867C3.1634 5.3867 3.3059 5.4576 3.4125 5.5996C3.5546 5.7062 3.6263 5.8306 3.6264 5.9727L3.6264 7.5195C3.6264 8.0884 3.7334 8.6395 3.9467 9.1729C4.0626 9.4626 4.2112 9.7359 4.3901 9.9941L3.5121 10.8721C3.2395 10.4952 3.0102 10.0895 2.8266 9.6533C2.5422 8.9778 2.3998 8.2662 2.3998 7.5195L2.3998 5.9727C2.3999 5.8307 2.4535 5.7062 2.56 5.5996C2.6665 5.4578 2.8084 5.3869 2.9858 5.3867ZM10.6127 7.5195C10.6127 8.2306 10.3462 8.8534 9.8129 9.3867C9.3152 9.8843 8.7104 10.1328 7.9994 10.1328C7.8664 10.1328 7.7366 10.121 7.6098 10.1035L10.6127 7.1006L10.6127 7.5195ZM7.9994 0.373C8.7104 0.373 9.3152 0.6397 9.8129 1.1729C10.3462 1.6706 10.6127 2.2752 10.6127 2.9863L10.6127 3.7725L9.3861 4.999L9.3861 2.9863C9.3861 2.6308 9.2438 2.3108 8.9594 2.0264C8.7105 1.7421 8.3904 1.5996 7.9994 1.5996C7.6085 1.5997 7.2701 1.742 6.9858 2.0264C6.7371 2.3107 6.6127 2.6309 6.6127 2.9863L6.6127 7.5195C6.6127 7.5987 6.6199 7.6763 6.6322 7.752L5.6645 8.7197C5.4798 8.3525 5.3861 7.9527 5.3861 7.5195L5.3861 2.9863C5.3862 2.2753 5.6355 1.6706 6.1332 1.1729C6.6664 0.6398 7.2886 0.3731 7.9994 0.373Z";
    }
  }),
  F4i,
  SLv = W({
    "css-named-colors.js"() {
      "use strict";

      I(), F4i = {
        aliceblue: "#f0f8ff",
        antiquewhite: "#faebd7",
        aqua: "#00ffff",
        aquamarine: "#7fffd4",
        azure: "#f0ffff",
        beige: "#f5f5dc",
        bisque: "#ffe4c4",
        black: "#000000",
        blanchedalmond: "#ffebcd",
        blue: "#0000ff",
        blueviolet: "#8a2be2",
        brown: "#a52a2a",
        burlywood: "#deb887",
        cadetblue: "#5f9ea0",
        chartreuse: "#7fff00",
        chocolate: "#d2691e",
        coral: "#ff7f50",
        cornflowerblue: "#6495ed",
        cornsilk: "#fff8dc",
        crimson: "#dc143c",
        cyan: "#00ffff",
        darkblue: "#00008b",
        darkcyan: "#008b8b",
        darkgoldenrod: "#b8860b",
        darkgray: "#a9a9a9",
        darkgreen: "#006400",
        darkgrey: "#a9a9a9",
        darkkhaki: "#bdb76b",
        darkmagenta: "#8b008b",
        darkolivegreen: "#556b2f",
        darkorange: "#ff8c00",
        darkorchid: "#9932cc",
        darkred: "#8b0000",
        darksalmon: "#e9967a",
        darkseagreen: "#8fbc8f",
        darkslateblue: "#483d8b",
        darkslategray: "#2f4f4f",
        darkslategrey: "#2f4f4f",
        darkturquoise: "#00ced1",
        darkviolet: "#9400d3",
        deeppink: "#ff1493",
        deepskyblue: "#00bfff",
        dimgray: "#696969",
        dimgrey: "#696969",
        dodgerblue: "#1e90ff",
        firebrick: "#b22222",
        floralwhite: "#fffaf0",
        forestgreen: "#228b22",
        fuchsia: "#ff00ff",
        gainsboro: "#dcdcdc",
        ghostwhite: "#f8f8ff",
        gold: "#ffd700",
        goldenrod: "#daa520",
        gray: "#808080",
        green: "#008000",
        greenyellow: "#adff2f",
        grey: "#808080",
        honeydew: "#f0fff0",
        hotpink: "#ff69b4",
        indianred: "#cd5c5c",
        indigo: "#4b0082",
        ivory: "#fffff0",
        khaki: "#f0e68c",
        lavender: "#e6e6fa",
        lavenderblush: "#fff0f5",
        lawngreen: "#7cfc00",
        lemonchiffon: "#fffacd",
        lightblue: "#add8e6",
        lightcoral: "#f08080",
        lightcyan: "#e0ffff",
        lightgoldenrodyellow: "#fafad2",
        lightgray: "#d3d3d3",
        lightgreen: "#90ee90",
        lightgrey: "#d3d3d3",
        lightpink: "#ffb6c1",
        lightsalmon: "#ffa07a",
        lightseagreen: "#20b2aa",
        lightskyblue: "#87cefa",
        lightslategray: "#778899",
        lightslategrey: "#778899",
        lightsteelblue: "#b0c4de",
        lightyellow: "#ffffe0",
        lime: "#00ff00",
        limegreen: "#32cd32",
        linen: "#faf0e6",
        magenta: "#ff00ff",
        maroon: "#800000",
        mediumaquamarine: "#66cdaa",
        mediumblue: "#0000cd",
        mediumorchid: "#ba55d3",
        mediumpurple: "#9370db",
        mediumseagreen: "#3cb371",
        mediumslateblue: "#7b68ee",
        mediumspringgreen: "#00fa9a",
        mediumturquoise: "#48d1cc",
        mediumvioletred: "#c71585",
        midnightblue: "#191970",
        mintcream: "#f5fffa",
        mistyrose: "#ffe4e1",
        moccasin: "#ffe4b5",
        navajowhite: "#ffdead",
        navy: "#000080",
        oldlace: "#fdf5e6",
        olive: "#808000",
        olivedrab: "#6b8e23",
        orange: "#ffa500",
        orangered: "#ff4500",
        orchid: "#da70d6",
        palegoldenrod: "#eee8aa",
        palegreen: "#98fb98",
        paleturquoise: "#afeeee",
        palevioletred: "#db7093",
        papayawhip: "#ffefd5",
        peachpuff: "#ffdab9",
        peru: "#cd853f",
        pink: "#ffc0cb",
        plum: "#dda0dd",
        powderblue: "#b0e0e6",
        purple: "#800080",
        rebeccapurple: "#663399",
        red: "#ff0000",
        rosybrown: "#bc8f8f",
        royalblue: "#4169e1",
        saddlebrown: "#8b4513",
        salmon: "#fa8072",
        sandybrown: "#f4a460",
        seagreen: "#2e8b57",
        seashell: "#fff5ee",
        sienna: "#a0522d",
        silver: "#c0c0c0",
        skyblue: "#87ceeb",
        slateblue: "#6a5acd",
        slategray: "#708090",
        slategrey: "#708090",
        snow: "#fffafa",
        springgreen: "#00ff7f",
        steelblue: "#4682b4",
        tan: "#d2b48c",
        teal: "#008080",
        thistle: "#d8bfd8",
        tomato: "#ff6347",
        turquoise: "#40e0d0",
        violet: "#ee82ee",
        wheat: "#f5deb3",
        white: "#ffffff",
        whitesmoke: "#f5f5f5",
        yellow: "#ffff00",
        yellowgreen: "#9acd32"
      };
    }
  });
function p8s(e) {
  const t = e.replace("#", "").trim();
  if (!/^[\da-f]+$/i.test(t)) throw new Error(`Invalid hex: ${e}`);
  if (t.length === 8) return {
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: parseInt(t.slice(6, 8), 16) / 255
  };
  if (t.length === 6) return {
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  };
  if (t.length === 3) return {
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  };
  throw new Error(`Invalid hex: ${e}`);
}
function $1u(e) {
  const t = e.r.toString(16).padStart(2, "0"),
    n = e.g.toString(16).padStart(2, "0"),
    i = e.b.toString(16).padStart(2, "0");
  return `#${t}${n}${i}`.toUpperCase();
}
function kLv(e) {
  const t = Math.round(Math.min(1, Math.max(0, e.a)) * 255).toString(16).padStart(2, "0");
  return `${$1u(e)}${t}`.toUpperCase();
}
function LUe(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function m8s(e) {
  const t = Math.abs(e);
  return t <= .0031308 ? e * 12.92 : (e < 0 ? -1 : 1) * (1.055 * t ** (1 / 2.4) - .055);
}
function wLv(e) {
  return e < 1 - V1u;
}
function CLv(e) {
  const t = e.h * Math.PI / 180;
  return H1u(e.l, e.c * Math.cos(t), e.c * Math.sin(t), e.a);
}
function H1u(e, t, n, i) {
  const r = e + .3963377774 * t + .2158037573 * n,
    s = e - .1055613458 * t - .0638541728 * n,
    o = e - .0894841775 * t - 1.291485548 * n,
    a = r * r * r,
    c = s * s * s,
    l = o * o * o,
    u = 4.0767416621 * a - 3.3077115913 * c + .2309699292 * l,
    h = -1.2684380046 * a + 2.6097574011 * c - .3413193965 * l,
    p = -.0041960863 * a - .7034186147 * c + 1.707614701 * l;
  return {
    r: Math.round(LUe(m8s(u), 0, 1) * 255),
    g: Math.round(LUe(m8s(h), 0, 1) * 255),
    b: Math.round(LUe(m8s(p), 0, 1) * 255),
    a: LUe(i, 0, 1)
  };
}
function NUe(e, t) {
  const n = e.endsWith("%"),
    i = n ? e.slice(0, -1) : e;
  return g8s.test(i) ? n ? Number(i) / 100 * t : Number(i) : Number.NaN;
}
function W1u(e) {
  const t = /[a-z]*$/i.exec(e)?.[0] ?? "",
    n = e.slice(0, e.length - t.length),
    i = t.toLowerCase();
  return Object.hasOwn(f8s, i) && g8s.test(n) ? Number(n) * f8s[i] : Number.NaN;
}
function TLv(e) {
  const t = j1u.exec(e.trim());
  if (t === null) return null;
  const n = t[1].toLowerCase();
  if (!Object.hasOwn(v8s, n)) return null;
  const i = t[2].trim();
  let r, s;
  if (i.includes(",")) r = i.split(",").map(l => l.trim()), s = r.length === 4 ? r.pop() : void 0;else {
    const [l = "", u, ...h] = i.split("/");
    if (h.length > 0) return null;
    r = l.trim().split(/\s+/), s = u?.trim();
  }
  const [o, a, c] = r;
  return r.length !== 3 || o === void 0 || a === void 0 || c === void 0 ? null : {
    name: v8s[n],
    channels: [o, a, c],
    alpha: s === void 0 ? 1 : NUe(s, 1)
  };
}
function ELv({
  channels: e,
  alpha: t
}) {
  const n = NUe(e[0], 1),
    i = NUe(e[1], .4),
    r = W1u(e[2]);
  return [n, i, r, t].every(Number.isFinite) ? {
    l: n,
    c: i,
    h: r,
    a: t
  } : null;
}
function ILv(e) {
  const {
    channels: t,
    alpha: n
  } = e;
  switch (e.name) {
    case "rgb":
      {
        const [i, r, s] = t.map(o => Math.round(LUe(NUe(o, 255), 0, 255)));
        return [i, r, s, n].every(Number.isFinite) ? {
          r: i,
          g: r,
          b: s,
          a: LUe(n, 0, 1)
        } : null;
      }
    case "hsl":
      {
        const i = W1u(t[0]),
          r = LUe(NUe(t[1], 100) / 100, 0, 1),
          s = LUe(NUe(t[2], 100) / 100, 0, 1);
        return [i, r, s, n].every(Number.isFinite) ? {
          ...p8s(ALv({
            h: (i % 360 + 360) % 360,
            s: r,
            l: s
          })),
          a: LUe(n, 0, 1)
        } : null;
      }
    case "oklab":
      {
        const i = NUe(t[0], 1),
          r = NUe(t[1], .4),
          s = NUe(t[2], .4);
        return [i, r, s, n].every(Number.isFinite) ? H1u(i, r, s, n) : null;
      }
    case "oklch":
      {
        const i = ELv(e);
        return i === null ? null : CLv(i);
      }
    default:
      {
        const i = e.name;
        throw new Error(`Unknown color function: ${String(i)}`);
      }
  }
}