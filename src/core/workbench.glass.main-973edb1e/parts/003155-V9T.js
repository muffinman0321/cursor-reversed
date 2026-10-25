function V9T({
  announcement: t,
  available: e,
  content: n,
  eventKey: i,
  onDismiss: r
}) {
  return {
    actions: {
      cancel: {
        run: r
      }
    },
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "grok-bot-contextual-banner",
    presentation: {
      type: "informative"
    }
  };
}
var K9T = L({
  "glass-grok-bot-contextual-banner.react.js"() {
    "use strict";

    E(), Rt(), l3g();
  }
});
import { c as ZW_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Y9T } from "./react-runtime/react/esm-index-production.js";
import { jsx as ept, jsxs as JW_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eG_(t) {
  const e = ZW_(22),
    {
      result: n
    } = t,
    {
      nudge: i,
      onAccept: r,
      onDismiss: s,
      onShown: o
    } = n;
  let a, l;
  e[0] !== o ? (a = () => {
    o();
  }, l = [o], e[0] = o, e[1] = a, e[2] = l) : (a = e[1], l = e[2]), Y9T(a, l);
  let c;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = ept(gi.BannerLeading, {
    children: ept($t, {
      "aria-hidden": !0,
      name: "gauge",
      size: "lg"
    })
  }), e[3] = c) : c = e[3];
  let u;
  e[4] !== i.label ? (u = ept(gi.BannerTitle, {
    children: i.label
  }), e[4] = i.label, e[5] = u) : u = e[5];
  let d;
  e[6] !== i.description ? (d = i.description !== void 0 && i.description.trim().length > 0 ? ept(gi.BannerDescription, {
    children: i.description
  }) : null, e[6] = i.description, e[7] = d) : d = e[7];
  let h;
  e[8] !== u || e[9] !== d ? (h = JW_(gi.BannerContent, {
    children: [u, d]
  }), e[8] = u, e[9] = d, e[10] = h) : h = e[10];
  let p;
  e[11] !== r ? (p = b => {
    b.stopPropagation(), r();
  }, e[11] = r, e[12] = p) : p = e[12];
  let f;
  e[13] !== i.ctaLabel || e[14] !== p ? (f = ept(gi.BannerActions, {
    children: ept(Fn, {
      variant: "primary",
      onClick: p,
      children: i.ctaLabel
    })
  }), e[13] = i.ctaLabel, e[14] = p, e[15] = f) : f = e[15];
  let g;
  e[16] !== s ? (g = ept(gi.BannerCloseButton, {
    "aria-label": "Dismiss",
    onClick: s
  }), e[16] = s, e[17] = g) : g = e[17];
  let _;
  return e[18] !== h || e[19] !== f || e[20] !== g ? (_ = ept(gi.Root, {
    children: JW_(gi.Banner, {
      children: [c, h, f, g]
    })
  }), e[18] = h, e[19] = f, e[20] = g, e[21] = _) : _ = e[21], _;
}
function X9T(t) {
  const e = ZW_(2),
    {
      result: n
    } = t;
  let i;
  return e[0] !== n ? (i = ept(eG_, {
    result: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function tG_({
  announcement: t,
  available: e,
  content: n,
  eventKey: i,
  onDismiss: r
}) {
  return {
    actions: {
      cancel: {
        run: r
      }
    },
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "third-party-usage-nudge",
    presentation: {
      type: "informative"
    }
  };
}
var nG_ = L({
  "glass-third-party-usage-nudge.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as W$s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as Q9T, useRef as Z9T } from "./react-runtime/react/esm-index-production.js";
import { jsx as hH, jsxs as Nee } from "./react-runtime/react/esm-jsx-runtime-production.js";
function J9T(t) {
  return new Date(t).toLocaleDateString(void 0, {
    month: "short",
    day: "numeric"
  });
}
function hDc(t) {
  const e = W$s(10),
    {
      percentage: n,
      variant: i
    } = t,
    r = i === void 0 ? "default" : i,
    s = Math.min(n, 100),
    o = s < 100,
    a = o ? 3 : 0,
    l = r === "muted";
  let c;
  e[0] !== s || e[1] !== l || e[2] !== a ? (c = s > 0 && hH("div", {
    ...{
      0: {
        className: "glass-5yr21d glass-1my5qk1 glass-13isjzs glass-xrbq2n glass-1bqoo3p glass-6ekqhr glass-12xlsnj"
      },
      1: {
        className: "glass-5yr21d glass-xa9ouo glass-13isjzs glass-xrbq2n glass-1bqoo3p glass-6ekqhr glass-12xlsnj"
      }
    }[!!l << 0],
    style: {
      width: `calc(${s}% - ${a}px)`
    }
  }), e[0] = s, e[1] = l, e[2] = a, e[3] = c) : c = e[3];
  let u;
  e[4] !== o || e[5] !== l ? (u = o ? hH("div", {
    ...{
      0: {
        className: "glass-5yr21d glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-59yu97 glass-13isjzs"
      },
      1: {
        className: "glass-5yr21d glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-i07v4r glass-13isjzs"
      }
    }[!!l << 0]
  }) : null, e[4] = o, e[5] = l, e[6] = u) : u = e[6];
  let d;
  return e[7] !== c || e[8] !== u ? (d = Nee("div", {
    className: "glass-h8yej3 glass-wbbb81 glass-78zum5 glass-1ns6icm glass-b3r6kr",
    children: [c, u]
  }), e[7] = c, e[8] = u, e[9] = d) : d = e[9], d;
}
function eBT(t) {
  const e = W$s(20),
    {
      planUsage: n,
      isAutoModelSelected: i
    } = t,
    r = n ? i ? n.totalPercentUsed ?? 0 : n.apiPercentUsed ?? 0 : 0,
    s = DR("auto_spillover_ui_config", "autoTitle"),
    o = DR("auto_spillover_ui_config", "apiTitle");
  let a;
  e[0] !== o || e[1] !== s || e[2] !== i ? (a = i ? yNo(s || Sbt.autoTitle) : SNo(o || Sbt.apiTitle), e[0] = o, e[1] = s, e[2] = i, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== r || e[5] !== n ? (c = n ? r > 0 ? `${Math.max(1, Math.round(r))}%` : "0%" : "-%", e[4] = r, e[5] = n, e[6] = c) : c = e[6];
  const u = c;
  let d;
  e[7] !== l ? (d = hH("span", {
    className: "glass-19aaqeu",
    children: l
  }), e[7] = l, e[8] = d) : d = e[8];
  let h;
  e[9] !== u ? (h = hH("span", {
    className: "glass-2lah0s",
    children: Nee("span", {
      className: "glass-19aaqeu",
      children: [u, " used"]
    })
  }), e[9] = u, e[10] = h) : h = e[10];
  let p;
  e[11] !== d || e[12] !== h ? (p = Nee("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-h8yej3",
    children: [d, h]
  }), e[11] = d, e[12] = h, e[13] = p) : p = e[13];
  const f = i ? "default" : "muted";
  let g;
  e[14] !== r || e[15] !== f ? (g = hH(hDc, {
    percentage: r,
    variant: f
  }), e[14] = r, e[15] = f, e[16] = g) : g = e[16];
  let _;
  return e[17] !== p || e[18] !== g ? (_ = hH("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-11wthnw glass-20ajya",
    children: Nee("div", {
      className: "glass-78zum5 glass-dt5ytf glass-pkkfsy",
      children: [p, g]
    })
  }), e[17] = p, e[18] = g, e[19] = _) : _ = e[19], _;
}
function tBT(t) {
  const e = W$s(51),
    {
      planUsage: n,
      spendLimitUsage: i,
      planName: r
    } = t;
  let s;
  e[0] !== r ? (s = r && r.trim().length > 0 ? `Included in ${r.trim()} Plan` : "Included", e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  if (e[2] !== o || e[3] !== n || e[4] !== i) {
    const l = [];
    if (n && n.limit > 0) {
      const c = Math.min(n.used / n.limit * 100, 100);
      let u;
      e[6] !== o ? (u = hH("span", {
        className: "glass-19aaqeu",
        children: o
      }), e[6] = o, e[7] = u) : u = e[7];
      let d;
      e[8] !== n.used ? (d = oDe(n.used), e[8] = n.used, e[9] = d) : d = e[9];
      let h;
      e[10] !== d ? (h = Nee("span", {
        className: "glass-19aaqeu",
        children: ["$", d]
      }), e[10] = d, e[11] = h) : h = e[11];
      let p;
      e[12] !== n.limit ? (p = oDe(n.limit), e[12] = n.limit, e[13] = p) : p = e[13];
      let f;
      e[14] !== p ? (f = Nee("span", {
        className: "glass-4b2ntj",
        children: [" ", "/ $", p]
      }), e[14] = p, e[15] = f) : f = e[15];
      let g;
      e[16] !== h || e[17] !== f ? (g = Nee("span", {
        className: "glass-2lah0s",
        children: [h, f]
      }), e[16] = h, e[17] = f, e[18] = g) : g = e[18];
      let _;
      e[19] !== u || e[20] !== g ? (_ = Nee("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-h8yej3",
        children: [u, g]
      }), e[19] = u, e[20] = g, e[21] = _) : _ = e[21];
      let b;
      e[22] !== c ? (b = hH(hDc, {
        percentage: c
      }), e[22] = c, e[23] = b) : b = e[23];
      let y;
      e[24] !== b || e[25] !== _ ? (y = Nee("div", {
        className: "glass-78zum5 glass-dt5ytf glass-pkkfsy",
        children: [_, b]
      }, "plan"), e[24] = b, e[25] = _, e[26] = y) : y = e[26], l.push(y);
    }
    if (i && typeof i.limit == "number" && i.limit > 0) {
      const c = Math.min(i.percentage, 100);
      let u;
      e[27] === Symbol.for("react.memo_cache_sentinel") ? (u = hH("span", {
        className: "glass-19aaqeu",
        children: "On-Demand"
      }), e[27] = u) : u = e[27];
      let d;
      e[28] !== i.used ? (d = oDe(i.used), e[28] = i.used, e[29] = d) : d = e[29];
      let h;
      e[30] !== d ? (h = Nee("span", {
        className: "glass-19aaqeu",
        children: ["$", d]
      }), e[30] = d, e[31] = h) : h = e[31];
      let p;
      e[32] !== i.limit ? (p = oDe(i.limit), e[32] = i.limit, e[33] = p) : p = e[33];
      let f;
      e[34] !== p ? (f = Nee("span", {
        className: "glass-4b2ntj",
        children: [" ", "/ $", p]
      }), e[34] = p, e[35] = f) : f = e[35];
      let g;
      e[36] !== h || e[37] !== f ? (g = Nee("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-h8yej3",
        children: [u, Nee("span", {
          className: "glass-2lah0s",
          children: [h, f]
        })]
      }), e[36] = h, e[37] = f, e[38] = g) : g = e[38];
      let _;
      e[39] !== c ? (_ = hH(hDc, {
        percentage: c,
        variant: "muted"
      }), e[39] = c, e[40] = _) : _ = e[40];
      let b;
      e[41] !== g || e[42] !== _ ? (b = Nee("div", {
        className: "glass-78zum5 glass-dt5ytf glass-pkkfsy",
        children: [g, _]
      }, "spend"), e[41] = g, e[42] = _, e[43] = b) : b = e[43], l.push(b);
    }
    if (n?.bonus) {
      let c;
      e[44] !== n.bonus ? (c = oDe(n.bonus), e[44] = n.bonus, e[45] = c) : c = e[45];
      let u;
      e[46] !== c ? (u = Nee("span", {
        className: "glass-1w5rjie",
        children: ["+$", c, " free usage"]
      }), e[46] = c, e[47] = u) : u = e[47];
      let d;
      e[48] === Symbol.for("react.memo_cache_sentinel") ? (d = hH("span", {
        className: "glass-4b2ntj",
        children: " on us"
      }), e[48] = d) : d = e[48];
      let h;
      e[49] !== u ? (h = Nee("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-11twubx",
        children: [u, d]
      }, "bonus"), e[49] = u, e[50] = h) : h = e[50], l.push(h);
    }
    a = hH("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-11wthnw glass-20ajya",
      children: l
    }), e[2] = o, e[3] = n, e[4] = i, e[5] = a;
  } else a = e[5];
  return a;
}
function nBT(t) {
  const e = W$s(33),
    {
      model: n,
      composerModelName: i,
      onViewPlanAndLimits: r,
      onViewSpilloverDetails: s
    } = t,
    o = i === void 0 ? "" : i,
    a = Z9T(null),
    l = G7i(),
    {
      planName: c,
      planUsage: u,
      spendLimitUsage: d
    } = n;
  let h;
  e[0] !== n.hasAutoSpillover || e[1] !== n.hasTieredSelfServeTeamSpillover || e[2] !== n.membershipType ? (h = kTi({
    hasAutoSpillover: n.hasAutoSpillover,
    hasTieredSelfServeTeamSpillover: n.hasTieredSelfServeTeamSpillover,
    membershipType: n.membershipType
  }), e[0] = n.hasAutoSpillover, e[1] = n.hasTieredSelfServeTeamSpillover, e[2] = n.membershipType, e[3] = h) : h = e[3];
  const p = h;
  let f;
  e[4] !== o || e[5] !== n.autoBucketModels ? (f = n.autoBucketModels.includes(o), e[4] = o, e[5] = n.autoBucketModels, e[6] = f) : f = e[6];
  const g = f,
    _ = r ?? iG_;
  let b;
  e[7] !== l || e[8] !== _ || e[9] !== s ? (b = () => {
    if (s === void 0) {
      _();
      return;
    }
    l?.(), s();
  }, e[7] = l, e[8] = _, e[9] = s, e[10] = b) : b = e[10];
  const y = b,
    S = s !== void 0 ? "View more details" : "View Plan and Limits";
  let k, w;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (k = () => {
    const H = H1(() => {
      a.current?.focus({
        preventScroll: !0
      });
    });
    return () => {
      H.dispose();
    };
  }, w = [], e[11] = k, e[12] = w) : (k = e[11], w = e[12]), Q9T(k, w);
  let T;
  e[13] !== u ? (T = u?.billingCycleEnd ? `Usage \xB7 Resets ${J9T(u.billingCycleEnd)}` : "Usage", e[13] = u, e[14] = T) : T = e[14];
  const I = T;
  let A;
  e[15] !== I ? (A = hH(gi.HeaderContent, {
    children: hH(gi.HeaderTitle, {
      tone: "muted",
      children: I
    })
  }), e[15] = I, e[16] = A) : A = e[16];
  let P;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (P = hH(gi.HeaderTrailing, {
    children: hH(yEe, {})
  }), e[17] = P) : P = e[17];
  let M;
  e[18] !== A ? (M = Nee(gi.Header, {
    children: [A, P]
  }), e[18] = A, e[19] = M) : M = e[19];
  let N;
  e[20] !== g || e[21] !== p || e[22] !== c || e[23] !== u || e[24] !== d ? (N = hH(gi.Body, {
    children: p ? hH(eBT, {
      isAutoModelSelected: g,
      planUsage: u
    }) : hH(tBT, {
      planName: c,
      planUsage: u,
      spendLimitUsage: d
    })
  }), e[20] = g, e[21] = p, e[22] = c, e[23] = u, e[24] = d, e[25] = N) : N = e[25];
  const O = p ? y : _,
    U = p ? S : "View Plan and Limits";
  let j;
  e[26] !== O || e[27] !== U ? (j = hH(gi.Footer, {
    secondaryAction: hH(Fn, {
      onClick: O,
      size: "sm",
      children: U
    })
  }), e[26] = O, e[27] = U, e[28] = j) : j = e[28];
  let $;
  return e[29] !== M || e[30] !== N || e[31] !== j ? ($ = Nee(gi.Root, {
    ref: a,
    tabIndex: -1,
    children: [M, N, j]
  }), e[29] = M, e[30] = N, e[31] = j, e[32] = $) : $ = e[32], $;
}
function iBT({
  available: t,
  composerModelName: e = "",
  eventKey: n,
  model: i,
  onViewPlanAndLimits: r,
  onViewSpilloverDetails: s
}) {
  return {
    available: t,
    content: hH(nBT, {
      composerModelName: e,
      model: i,
      onViewPlanAndLimits: r,
      onViewSpilloverDetails: s
    }),
    eventKey: n,
    id: G$s,
    presentation: {
      anchor: () => null,
      autoOpen: !1,
      trigger: "external",
      type: "anchored"
    }
  };
}
var iG_,
  G$s,
  rBT = L({
    "glass-usage-details-tray.react.js"() {
      "use strict";

      E(), _a(), Rt(), CR(), Hm(), WTe(), y7(), Ace(), iG_ = () => {}, G$s = "usage-details";
    }
  });
import { c as sBT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function rG_(t) {
  const e = t?.label.trim();
  return e !== void 0 && e.length > 0 ? e : void 0;
}
function oBT(t, e) {
  const n = sBT(21),
    i = $y(e, iu),
    r = $y(e, el),
    {
      cursorAuthService: s,
      uiOverlayService: o,
      openerService: a,
      cursorCredsService: l
    } = g_c(),
    c = t?.secondaryButton,
    u = t?.primaryButton;
  let d;
  e: {
    if (c === void 0 && u === void 0) {
      d = sG_;
      break e;
    }
    const h = c?.action;
    let p;
    n[0] !== i || n[1] !== h ? (p = h?.case === "clientAction" && i !== void 0 ? () => {
      const w = h.value.args;
      BCl({
        commandService: i
      }, h.value.commandId, Object.keys(w).length > 0 ? w : void 0);
    } : void 0, n[0] = i, n[1] = h, n[2] = p) : p = n[2];
    const f = p,
      g = u?.action;
    let _;
    n[3] !== s || n[4] !== l || n[5] !== r || n[6] !== a || n[7] !== g || n[8] !== o ? (_ = g?.case === "upgrade" && r !== void 0 ? nvs({
      cursorAuthService: s,
      uiOverlayService: o,
      openerService: a,
      cursorCredsService: l,
      notificationService: r
    }, g.value) : void 0, n[3] = s, n[4] = l, n[5] = r, n[6] = a, n[7] = g, n[8] = o, n[9] = _) : _ = n[9];
    const b = _;
    let y;
    n[10] !== f || n[11] !== c ? (y = f === void 0 ? void 0 : rG_(c), n[10] = f, n[11] = c, n[12] = y) : y = n[12];
    let S;
    n[13] !== b || n[14] !== u ? (S = b === void 0 ? void 0 : rG_(u), n[13] = b, n[14] = u, n[15] = S) : S = n[15];
    let k;
    n[16] !== f || n[17] !== b || n[18] !== y || n[19] !== S ? (k = {
      secondaryLabel: y,
      onSecondaryAction: f,
      upgradeLabel: S,
      onUpgrade: b
    }, n[16] = f, n[17] = b, n[18] = y, n[19] = S, n[20] = k) : k = n[20], d = k;
  }
  return d;
}
var sG_,
  aBT = L({
    "use-weekly-limit-status-actions.react.js"() {
      "use strict";

      E(), CTe(), v_c(), Yn(), Dp(), xc(), sG_ = {
        secondaryLabel: void 0,
        onSecondaryAction: void 0,
        upgradeLabel: void 0,
        onUpgrade: void 0
      };
    }
  });
import { c as CWi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as tpt, jsxs as oG_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lBT(t) {
  const e = CWi(3),
    n = $y(t, eb),
    i = Qe(Fv);
  let r;
  return e[0] !== i || e[1] !== n ? (r = () => {
    if (n === void 0) return;
    const s = `${i.getSettingsUrl()}?tab=spending`;
    n.open(s, {
      openExternal: !0
    });
  }, e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function cBT() {
  const t = CWi(7),
    e = Qe(v$),
    n = Qe(ts),
    i = zl(e, dBT),
    r = dJt(Mpe, "group"),
    s = _l("limit_hit_ui_kill_switch"),
    o = zl(n, uBT);
  let a;
  t[0] !== r || t[1] !== o || t[2] !== s ? (a = PCe({
    group: r,
    killSwitch: s,
    isEnterprise: o
  }), t[0] = r, t[1] = o, t[2] = s, t[3] = a) : a = t[3];
  const l = a;
  let c;
  return t[4] !== l || t[5] !== i ? (c = {
    isTreatment: l,
    status: i
  }, t[4] = l, t[5] = i, t[6] = c) : c = t[6], c;
}
function uBT(t) {
  return t.reactiveMembershipType() === Ur.ENTERPRISE;
}
function dBT(t) {
  return t.status() ?? null;
}
function hBT(t) {
  const e = CWi(3),
    {
      onSetLimit: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = oG_(gi.BannerContent, {
    children: [tpt(gi.BannerTitle, {
      children: q$s
    }), tpt(gi.BannerDescription, {
      children: hG_
    })]
  }), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = tpt(gi.Root, {
    "data-component": "usage-limit-policy-tray",
    children: oG_(gi.Banner, {
      children: [i, tpt(gi.BannerActions, {
        children: tpt(Fn, {
          variant: "primary",
          onClick: s => {
            s.stopPropagation(), n();
          },
          children: pG_
        })
      })]
    })
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
function aG_(t, e) {
  return t && e != null;
}
function lG_(t) {
  const e = CWi(31),
    n = lBT(t),
    i = $y(t, Zr),
    r = Qe(v$),
    {
      isTreatment: s,
      status: o
    } = cBT(),
    a = oBT(o, t);
  if (XEi(o?.stage)) {
    const l = o?.trayLabel || dG_;
    let c;
    e[0] !== l || e[1] !== a.onSecondaryAction || e[2] !== a.onUpgrade || e[3] !== a.secondaryLabel || e[4] !== a.upgradeLabel ? (c = {
      title: l,
      secondaryActionLabel: a.secondaryLabel,
      onSecondaryAction: a.onSecondaryAction,
      upgradeLabel: a.upgradeLabel,
      onUpgrade: a.onUpgrade
    }, e[0] = l, e[1] = a.onSecondaryAction, e[2] = a.onUpgrade, e[3] = a.secondaryLabel, e[4] = a.upgradeLabel, e[5] = c) : c = e[5];
    let u;
    e[6] !== t || e[7] !== c ? (u = tpt($H_, {
      agentWorkspace: t,
      source: c
    }), e[6] = t, e[7] = c, e[8] = u) : u = e[8];
    let d;
    return e[9] !== u || e[10] !== l ? (d = {
      announcement: l,
      content: u
    }, e[9] = u, e[10] = l, e[11] = d) : d = e[11], d;
  }
  if (s) {
    if (o === null) return null;
    if (Qil(o.stage)) {
      const l = o.trayLabel ?? q$s;
      let c;
      e[12] !== o ? (c = tpt(O$s, {
        status: o
      }), e[12] = o, e[13] = c) : c = e[13];
      let u;
      e[14] !== i || e[15] !== o || e[16] !== r ? (u = YDg({
        analyticsService: i,
        status: o,
        surface: "glass",
        usageLimitPolicyStatusService: r
      }), e[14] = i, e[15] = o, e[16] = r, e[17] = u) : u = e[17];
      let d;
      return e[18] !== l || e[19] !== c || e[20] !== u ? (d = {
        announcement: l,
        content: c,
        dismiss: u
      }, e[18] = l, e[19] = c, e[20] = u, e[21] = d) : d = e[21], d;
    }
    if (o.isInSlowPool === !0) {
      const l = o.trayLabel ?? mG_,
        c = o.ctaLabel ?? fG_;
      let u;
      e[22] !== o || e[23] !== c || e[24] !== l ? (u = tpt(O$s, {
        status: {
          ...o,
          ctaLabel: c,
          dismissible: !1,
          stage: Nk.SLOW_POOL,
          trayLabel: l
        }
      }), e[22] = o, e[23] = c, e[24] = l, e[25] = u) : u = e[25];
      let d;
      return e[26] !== u || e[27] !== l ? (d = {
        announcement: l,
        content: u
      }, e[26] = u, e[27] = l, e[28] = d) : d = e[28], d;
    }
    return null;
  }
  if (o?.isInSlowPool === !0) {
    let l;
    return e[29] !== n ? (l = {
      announcement: q$s,
      content: tpt(hBT, {
        onSetLimit: n
      })
    }, e[29] = n, e[30] = l) : l = e[30], l;
  }
  return null;
}
function pBT(t) {
  return t === null ? [] : Sss(t.stage) ? [Wks(t.stage)] : t.isInSlowPool === !0 ? ["slow-pool"] : [];
}
function cG_(t) {
  const e = CWi(3),
    n = Qe(v$),
    i = zl(n, mBT);
  if (!t) {
    let s;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = [], e[0] = s) : s = e[0], s;
  }
  let r;
  return e[1] !== i ? (r = pBT(i), e[1] = i, e[2] = r) : r = e[2], r;
}
function mBT(t) {
  return t.status() ?? null;
}
function uG_({
  eventKey: t,
  notice: e
}) {
  const n = e?.dismiss;
  return {
    actions: n && {
      cancel: {
        run: n
      }
    },
    announcement: e?.announcement,
    available: e !== null,
    content: e?.content,
    eventKey: t,
    id: "usage-limit-policy",
    presentation: {
      type: "informative"
    }
  };
}
var dG_,
  q$s,
  hG_,
  pG_,
  mG_,
  fG_,
  pDc = L({
    "glass-usage-limit-policy-tray.react.js"() {
      "use strict";

      E(), Rt(), Mu(), Hm(), zct(), Ebe(), qDg(), pG(), Ss(), s_(), Rs(), y7(), pu(), Yn(), zf(), Bb(), aBT(), HH_(), WH_(), dG_ = "Weekly usage limit reached", q$s = "Usage limit reached", hG_ = "You've reached your limit. Responses may be slower. Upgrade for more usage.", pG_ = "Set new limit", mG_ = "Usage limit reached, but you can continue at reduced speeds.", fG_ = "Get More Usage";
    }
  }),
  mDc,
  z$s,
  gG_ = L({
    "glass-local-canvas-service.js"() {
      "use strict";

      E(), Un(), kt(), Mle(), mDc = gl("glassLocalCanvasService"), z$s = class {
        constructor(t) {
          this.canvasService = t;
        }
        ensureManagedCanvasFile(t, e) {
          return this.canvasService.ensureManagedCanvasFile(t, e);
        }
        writeManagedCanvasDataFile(t, e) {
          return this.canvasService.writeManagedCanvasDataFile(t, e);
        }
        openCanvasPath(t, e) {
          return this.canvasService.openCanvasPath(t, e);
        }
      }, z$s = Ae([F(0, a5)], z$s), Cn(mDc, z$s, 1, 1);
    }
  });
function fBT(t) {
  if (t.contextTokensUsed !== 0) return;
  const e = pws(t.promptTokenBreakdown);
  if (e !== void 0 && e.totalTokensUsed > 0 && e.contextWindowSize > 0) return {
    used: e.totalTokensUsed,
    limit: e.contextWindowSize
  };
}
function gBT(t, e) {
  const n = t?.find(a => a.id === "context")?.value;
  if (n === void 0) return;
  const i = e.parameterDefinitions?.find(a => a.id === "context")?.parameterType?.enumParameter?.values ?? [],
    r = i.find(a => a.value === n);
  if (r === void 0) return;
  const s = e.contextTokenLimitForMaxMode,
    o = e.contextTokenLimit;
  return typeof s == "number" && r.displayName === V$s(s) ? !0 : typeof o == "number" && r.displayName === V$s(o) ? !1 : i.at(-1)?.value === n;
}
function vBT(t, e) {
  const n = gBT(t, e);
  if (n !== void 0) return n;
  const i = e.variants;
  if (t === void 0 || i === void 0) return;
  const r = new Map(t.map(o => [o.id, o.value]));
  return i.find(o => o.parameterValues.length === r.size && o.parameterValues.every(a => r.get(a.id) === a.value))?.isMaxMode;
}
function vG_(t, e) {
  const n = t.modelConfig?.selectedModels;
  if (!n || n.length !== 1) return;
  const i = n[0];
  if (i === void 0 || i.modelId.trim() === "default") return;
  const r = e.find(a => a.name === i.modelId);
  if (r === void 0) return;
  const o = vBT(i.parameters, r) ?? t.modelConfig?.maxMode ? r.contextTokenLimitForMaxMode ?? r.contextTokenLimit : r.contextTokenLimit;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? o : void 0;
}
function _G_(t) {
  if (t !== void 0) return `${Math.round(t)}%`;
}
function _BT(t, e) {
  if (!t) return;
  const n = t.contextTokensUsed,
    i = t.contextTokenLimit;
  if (typeof n == "number" && Number.isFinite(n) && n >= 0 && typeof i == "number" && Number.isFinite(i) && i > 0) {
    const r = fBT(t) ?? {
      used: n,
      limit: i
    };
    return {
      used: r.used,
      limit: vG_(t, e) ?? r.limit
    };
  }
}
function bBT(t, e) {
  if (!t?.promptTokenBreakdown) return;
  const n = vG_(t, e);
  return pws(n === void 0 ? t.promptTokenBreakdown : {
    ...t.promptTokenBreakdown,
    maxTokens: n
  });
}
function yBT(t, e, n) {
  if (t?.promptTokenBreakdown, t?.modelConfig?.selectedModels, t?.modelConfig?.maxMode, !!n) return bBT(t, e);
}
function V$s(t) {
  if (!Number.isFinite(t) || t < 0) return "0";
  if (t < 1e3) return String(Math.round(t));
  const e = (i, r) => i >= 100 ? `${Math.round(i)}${r}` : `${i.toFixed(1).replace(/\.0$/, "")}${r}`;
  if (t < 1e6) {
    const i = t / 1e3;
    return i >= 100 && Math.round(i) >= 1e3 ? e(t / 1e6, "M") : e(i, "K");
  }
  const n = t / 1e6;
  return n >= 100 && Math.round(n) >= 1e3 ? `${Math.round(t / 1e9)}B` : e(n, "M");
}
var fDc = L({
  "composer-instance-display.js"() {
    "use strict";

    E(), J4g();
  }
});
import { jsx as SBT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kBT({
  available: t,
  eventKey: e,
  model: n,
  onCategorySelect: i,
  onSeeMore: r
}) {
  return {
    available: t,
    content: ({
      close: s
    }) => n === void 0 ? null : SBT(I9g, {
      ...n,
      onCategorySelect: i,
      onDismiss: s,
      onSeeMore: r
    }),
    eventKey: e,
    id: "context-usage",
    presentation: {
      anchor: () => null,
      autoOpen: !1,
      trigger: "external",
      type: "anchored"
    }
  };
}
var wBT = L({
  "glass-context-usage-managed-tray.react.js"() {
    "use strict";

    E(), x9g();
  }
});
import { c as bG_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as CBT } from "./react-runtime/react/esm-index-production.js";
function TBT(t) {
  const e = bG_(6),
    n = Qe(ts);
  let i;
  e[0] !== t || e[1] !== n ? (i = a => {
    if (!t) return EBT;
    const l = n.onDidPotentiallyChangePrivacyMode(() => a());
    return () => l.dispose();
  }, e[0] = t, e[1] = n, e[2] = i) : i = e[2];
  const r = i;
  let s;
  e[3] !== t || e[4] !== n ? (s = () => t ? n.granularPrivacyModeRawEnum() : uu.NO_STORAGE, e[3] = t, e[4] = n, e[5] = s) : s = e[5];
  const o = s;
  return CBT(r, o, o);
}
function EBT() {}
function IBT(t) {
  const e = bG_(24),
    {
      scopeKey: n
    } = t,
    i = m2c(),
    {
      contextUsageCanvasWorkspace: r,
      followupTargetAgentReference: s,
      selectedAgentId: o
    } = i.target,
    a = _l("context_usage_canvas"),
    l = _l("cloud_agent_context_usage_report"),
    c = TBT(a),
    u = FX(r, Vu),
    d = FX(r, H1l),
    h = FX(r, el),
    p = FX(r, Zr),
    f = FX(r, Om),
    g = ji(r, a5),
    _ = Qe(mDc),
    b = ji(r, J_),
    y = zl(s.composerDataHandle, ABT),
    S = o !== void 0 && y;
  let k;
  e[0] !== S || e[1] !== f ? (k = W => yBT(W?.data, f.getAvailableDefaultModels(), S), e[0] = S, e[1] = f, e[2] = k) : k = e[2];
  const w = zl(s.composerDataHandle, k);
  let T;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (T = [], e[3] = T) : T = e[3];
  let I;
  e[4] !== n ? (I = {
    prefix: "context-usage",
    scopeKey: n,
    stableIds: T
  }, e[4] = n, e[5] = I) : I = e[5];
  const A = tE(I),
    P = s.header.source === "cloud" ? s.header.id : void 0,
    M = P === void 0 ? g : _;
  let N;
  e[6] !== d || e[7] !== p || e[8] !== c || e[9] !== M || e[10] !== P || e[11] !== s.composerDataHandle || e[12] !== s.header.name || e[13] !== w || e[14] !== h || e[15] !== u || e[16] !== b ? (N = W => {
    const z = W === void 0 ? hws : W;
    return Y4g({
      model: w,
      composer: s.composerDataHandle.data,
      composerHandle: s.composerDataHandle,
      chatName: s.header.name.value,
      source: P === void 0 ? {
        kind: "local",
        storageService: u,
        workspaceRoots: b.getWorkspace().folders.map(xBT)
      } : {
        kind: "cloud",
        bcId: P,
        agentClientService: d
      },
      canvasService: M,
      notificationService: h,
      privacyMode: c,
      analytics: {
        service: p,
        viewMode: "glass"
      },
      focusCategoryId: z
    });
  }, e[6] = d, e[7] = p, e[8] = c, e[9] = M, e[10] = P, e[11] = s.composerDataHandle, e[12] = s.header.name, e[13] = w, e[14] = h, e[15] = u, e[16] = b, e[17] = N) : N = e[17];
  const O = N,
    U = a && K4g({
      privacyMode: c,
      isCloudAgent: P !== void 0,
      cloudAgentReportEnabled: l
    }),
    j = U ? O : void 0,
    $ = U ? O : void 0;
  let H;
  return e[18] !== S || e[19] !== A || e[20] !== w || e[21] !== j || e[22] !== $ ? (H = kBT({
    available: S,
    eventKey: A,
    model: w,
    onCategorySelect: j,
    onSeeMore: $
  }), e[18] = S, e[19] = A, e[20] = w, e[21] = j, e[22] = $, e[23] = H) : H = e[23], H;
}
function xBT(t) {
  return {
    path: t.uri.fsPath,
    name: t.name
  };
}
function ABT(t) {
  return !!t?.data.promptTokenBreakdown;
}
var RBT = L({
  "use-context-usage-followup-surface.react.js"() {
    "use strict";

    E(), aI(), Mle(), VFl(), d4f(), Ss(), Rs(), qf(), pu(), Yn(), zf(), gG_(), xc(), fu(), Sd(), fDc(), n7n(), tQ(), wBT();
  }
});
import { c as yG_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as PBT } from "./react-runtime/react/esm-index-production.js";
import { jsx as _1e, jsxs as TWi, Fragment as MBT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DBT(t) {
  const e = yG_(21),
    {
      goalTrayState: n,
      scopeKey: i
    } = t,
    {
      goal: r
    } = n;
  let s;
  e[0] !== r ? (s = r === void 0 ? [] : [r.id], e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] !== i || e[3] !== s ? (o = {
    prefix: "goal",
    scopeKey: i,
    stableIds: s
  }, e[2] = i, e[3] = s, e[4] = o) : o = e[4];
  const a = tE(o);
  let l;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = D("glass.goalTray.pill", "Goal"), e[5] = l) : l = e[5];
  const c = l,
    u = r !== void 0;
  let d;
  e[6] !== r || e[7] !== n.canMutate || e[8] !== n.isEditing || e[9] !== n.onClear || e[10] !== n.onPause || e[11] !== n.onResume || e[12] !== n.onStartEdit ? (d = r === void 0 ? null : _1e(NBT, {
    canMutate: n.canMutate,
    goal: r,
    isEditing: n.isEditing,
    onClear: n.onClear,
    onPause: n.onPause,
    onResume: n.onResume,
    onStartEdit: n.onStartEdit
  }), e[6] = r, e[7] = n.canMutate, e[8] = n.isEditing, e[9] = n.onClear, e[10] = n.onPause, e[11] = n.onResume, e[12] = n.onStartEdit, e[13] = d) : d = e[13];
  let h;
  e[14] !== r?.objective ? (h = {
    anchor: f => {
      const {
        expanded: g,
        toggle: _
      } = f;
      return _1e(eXe, {
        "aria-expanded": g,
        "aria-label": c,
        className: "agent-panel-composer-pill",
        color: "primary",
        "data-component": "glass-goal-pill",
        onClick: _,
        selected: g,
        title: r?.objective,
        variant: "ghost",
        children: c
      });
    },
    autoOpen: !0,
    type: "anchored"
  }, e[14] = r?.objective, e[15] = h) : h = e[15];
  let p;
  return e[16] !== a || e[17] !== u || e[18] !== d || e[19] !== h ? (p = {
    available: u,
    content: d,
    eventKey: a,
    id: "goal",
    presentation: h
  }, e[16] = a, e[17] = u, e[18] = d, e[19] = h, e[20] = p) : p = e[20], p;
}
function NBT(t) {
  const e = yG_(43),
    {
      goal: n,
      isEditing: i,
      canMutate: r,
      onStartEdit: s,
      onPause: o,
      onResume: a,
      onClear: l
    } = t,
    [c, u] = PBT(LBT),
    d = n.accrualAnchorMs !== void 0;
  let h;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    u(Date.now());
  }, e[0] = h) : h = e[0], RDe(h, d ? SG_ : null);
  let p;
  e[1] !== n.accrualAnchorMs || e[2] !== n.workedMs || e[3] !== c ? (p = n.workedMs === void 0 ? void 0 : KLi({
    nowMs: KTi(n.workedMs, n.accrualAnchorMs, c),
    startTimeMs: 0
  }), e[1] = n.accrualAnchorMs, e[2] = n.workedMs, e[3] = c, e[4] = p) : p = e[4];
  const f = p;
  let g;
  e[5] !== n.isPaused ? (g = n.isPaused ? D("glass.goalTray.headerPaused", "Goal paused") : D("glass.goalTray.header", "Goal active"), e[5] = n.isPaused, e[6] = g) : g = e[6];
  const _ = g;
  let b;
  e[7] !== n.isPaused ? (b = n.isPaused ? D("glass.goalTray.resume", "Resume goal") : D("glass.goalTray.pause", "Pause goal"), e[7] = n.isPaused, e[8] = b) : b = e[8];
  const y = b,
    S = `${_}: ${n.objective}`;
  let k;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = _1e(gi.HeaderLeading, {
    children: _1e(gi.HeaderIcon, {
      children: _1e($t, {
        "aria-hidden": !0,
        color: "tertiary",
        name: "target",
        size: "base"
      })
    })
  }), e[9] = k) : k = e[9];
  let w;
  e[10] !== f ? (w = f !== void 0 ? _1e(Jt, {
    color: "tertiary",
    children: f
  }) : null, e[10] = f, e[11] = w) : w = e[11];
  let T;
  e[12] !== _ || e[13] !== w ? (T = TWi(gi.HeaderTitle, {
    children: [_, w]
  }), e[12] = _, e[13] = w, e[14] = T) : T = e[14];
  let I;
  e[15] !== n.objective ? (I = _1e(to, {
    title: n.objective
  }), e[15] = n.objective, e[16] = I) : I = e[16];
  let A;
  e[17] !== n.objective ? (A = _1e(gi.HeaderDescription, {
    truncate: !0,
    children: n.objective
  }), e[17] = n.objective, e[18] = A) : A = e[18];
  let P;
  e[19] !== A || e[20] !== I ? (P = _1e(Cs, {
    content: I,
    maxWidth: 360,
    children: A
  }), e[19] = A, e[20] = I, e[21] = P) : P = e[21];
  let M;
  e[22] !== P || e[23] !== T ? (M = TWi(gi.HeaderContent, {
    children: [T, P]
  }), e[22] = P, e[23] = T, e[24] = M) : M = e[24];
  let N;
  e[25] !== r || e[26] !== n.isPaused || e[27] !== i || e[28] !== l || e[29] !== o || e[30] !== a || e[31] !== s || e[32] !== y ? (N = !i && r ? TWi(MBT, {
    children: [_1e(gi.HeaderActionButton, {
      "aria-label": D("glass.goalTray.edit", "Edit goal"),
      dataAttributes: {
        "data-goal-action": "edit"
      },
      icon: "pencil",
      onClick: s,
      tooltip: D("glass.goalTray.edit", "Edit goal")
    }), _1e(gi.HeaderActionButton, {
      "aria-label": y,
      dataAttributes: {
        "data-goal-action": n.isPaused ? "resume" : "pause"
      },
      icon: n.isPaused ? "play-circle" : "pause-circle",
      onClick: n.isPaused ? a : o,
      tooltip: y
    }), _1e(gi.HeaderActionButton, {
      "aria-label": D("glass.goalTray.clear", "Clear goal"),
      dataAttributes: {
        "data-goal-action": "clear"
      },
      icon: "trash",
      onClick: l,
      tooltip: D("glass.goalTray.clear", "Clear goal")
    })]
  }) : null, e[25] = r, e[26] = n.isPaused, e[27] = i, e[28] = l, e[29] = o, e[30] = a, e[31] = s, e[32] = y, e[33] = N) : N = e[33];
  let O;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (O = _1e(yEe, {}), e[34] = O) : O = e[34];
  let U;
  e[35] !== N ? (U = TWi(gi.HeaderTrailing, {
    children: [N, O]
  }), e[35] = N, e[36] = U) : U = e[36];
  let j;
  e[37] !== M || e[38] !== U ? (j = TWi(gi.Header, {
    children: [k, M, U]
  }), e[37] = M, e[38] = U, e[39] = j) : j = e[39];
  let $;
  return e[40] !== j || e[41] !== S ? ($ = _1e(gi.Root, {
    "aria-label": S,
    "data-goal-row": "true",
    size: "content",
    children: j
  }), e[40] = j, e[41] = S, e[42] = $) : $ = e[42], $;
}
function LBT() {
  return Date.now();
}
var SG_,
  OBT = L({
    "goal-tray.react.js"() {
      "use strict";

      E(), TP(), Rt(), Lt(), XQt(), PDe(), tQ(), tXe(), Ace(), SG_ = 1e3;
    }
  });
import { c as FBT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Lin } from "./react-runtime/react/esm-jsx-runtime-production.js";
function BBT({
  announcement: t,
  available: e,
  content: n,
  eventKey: i,
  onDismiss: r
}) {
  return {
    actions: r === void 0 ? void 0 : {
      cancel: {
        run: r
      }
    },
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "new-repo-flow",
    presentation: {
      type: "informative"
    }
  };
}