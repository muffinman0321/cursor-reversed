var _4m = {
    height: "var(--cursor-spacing-2)",
    borderRadius: "var(--cursor-radius-full)",
    "--cursor-radius-xs": "var(--cursor-radius-full)",
    "--cursor-stroke-secondary": "var(--cursor-bg-tertiary)"
  },
  BJn = {
    ..._4m,
    "--cursor-bg-accent": "var(--cursor-bg-blue-primary)"
  },
  kNa = {
    ..._4m,
    "--cursor-text-secondary": "var(--cursor-text-tertiary)"
  };
I(), mi();
import { c as UJn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Oje, jsxs as ERr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var U6k = {
  title: {
    kzQI83: "glass-1iyjqo2",
    kmuXW: "glass-s83m0k",
    kCS8Yb: "glass-1r8uery",
    k7Eaqz: "glass-enig1u",
    $$css: !0
  }
};
function $6k(e) {
  const t = UJn(12),
    {
      sectionTitle: n,
      trailing: i,
      note: r,
      dataComponent: s,
      children: o
    } = e;
  let a;
  t[0] !== o || t[1] !== s ? (a = Oje("div", {
    className: "glass-9f619 glass-h8yej3 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e",
    "data-component": s,
    children: o
  }), t[0] = o, t[1] = s, t[2] = a) : a = t[2];
  let c;
  t[3] !== n || t[4] !== a || t[5] !== i ? (c = Oje(Vv, {
    title: n,
    trailing: i,
    children: a
  }), t[3] = n, t[4] = a, t[5] = i, t[6] = c) : c = t[6];
  let l;
  t[7] !== r ? (l = r !== void 0 ? Oje("div", {
    className: "glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e",
    children: Oje($s, {
      as: "p",
      color: "tertiary",
      size: "sm",
      children: r
    })
  }) : null, t[7] = r, t[8] = l) : l = t[8];
  let u;
  return t[9] !== c || t[10] !== l ? (u = ERr("div", {
    className: "glass-78zum5 glass-dt5ytf",
    children: [c, l]
  }), t[9] = c, t[10] = l, t[11] = u) : u = t[11], u;
}
function H6k(e) {
  const t = UJn(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = Oje("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function W6k(e) {
  const t = UJn(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = Oje($s, {
    color: "primary",
    rootStyle: U6k.title,
    size: "md",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function G6k(e) {
  const t = UJn(5),
    {
      title: n,
      children: i
    } = e;
  let r;
  t[0] !== n ? (r = Oje(W6k, {
    children: n
  }), t[0] = n, t[1] = r) : r = t[1];
  let s;
  return t[2] !== i || t[3] !== r ? (s = ERr("div", {
    className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-ehausa glass-t6xkjb",
    children: [r, i]
  }), t[2] = i, t[3] = r, t[4] = s) : s = t[4], s;
}
function j6k(e) {
  const t = UJn(10),
    {
      value: n,
      unit: i,
      children: r
    } = e;
  let s;
  t[0] !== n ? (s = Oje($s, {
    color: "primary",
    numeric: !0,
    size: "3xl",
    children: n
  }), t[0] = n, t[1] = s) : s = t[1];
  let o;
  t[2] !== i ? (o = Oje($s, {
    color: "secondary",
    size: "md",
    children: i
  }), t[2] = i, t[3] = o) : o = t[3];
  let a;
  t[4] !== s || t[5] !== o ? (a = ERr("div", {
    className: "glass-78zum5 glass-1a02dak glass-1pha0wt glass-17wnvr4",
    children: [s, o]
  }), t[4] = s, t[5] = o, t[6] = a) : a = t[6];
  let c;
  return t[7] !== r || t[8] !== a ? (c = ERr("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx",
    children: [a, r]
  }), t[7] = r, t[8] = a, t[9] = c) : c = t[9], c;
}
import { jsx as LL, jsxs as XH, Fragment as IRr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var V6k = "Weekly usage limit",
  q6k = "Monthly usage limit";
function z6k(e) {
  switch (e) {
    case "weekly":
      return V6k;
    case "monthly":
      return q6k;
    default:
      return BQp;
  }
}
function K6k({
  resetDateMillis: e,
  showsCreditsSection: t
}) {
  return `Included usage with your subscription.${e ? ` Resets ${yoa(e)}.` : ""}${t ? " Used before your credits." : ""}`;
}
var Y6k = {
  breakdownToggle: {
    kSGwAc: "glass-qcrz7y",
    keoZOQ: "glass-1om1abp",
    $$css: !0
  }
};
function wNa(e) {
  const t = SNa(23),
    {
      description: n,
      footnote: i,
      muted: r,
      percentage: s,
      title: o
    } = e,
    a = r === void 0 ? !1 : r;
  let c;
  t[0] !== n || t[1] !== o ? (c = n === void 0 ? o : XH("span", {
    className: "glass-78zum5 glass-zhf20h glass-dt5ytf glass-137clkk glass-euugli",
    children: [LL("span", {
      children: o
    }), XH("span", {
      className: "glass-4b2ntj",
      children: [LL("span", {
        className: "glass-1s85apg glass-kdx0rw",
        children: " \xB7 "
      }), n]
    })]
  }), t[0] = n, t[1] = o, t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] !== s ? (u = Math.round(s), t[3] = s, t[4] = u) : u = t[4];
  let h;
  t[5] !== u ? (h = XH("span", {
    className: "glass-fifm61 glass-19aaqeu",
    children: [u, "% used"]
  }), t[5] = u, t[6] = h) : h = t[6];
  let p;
  t[7] !== l || t[8] !== h ? (p = LL(to.Entry, {
    label: l,
    children: h
  }), t[7] = l, t[8] = h, t[9] = p) : p = t[9];
  const g = a ? "secondary" : "primary",
    f = a ? kNa : BJn,
    v = s / 100;
  let b;
  t[10] !== g || t[11] !== f || t[12] !== v || t[13] !== o ? (b = LL(xx, {
    "aria-label": o,
    color: g,
    style: f,
    value: v,
    variant: "bar"
  }), t[10] = g, t[11] = f, t[12] = v, t[13] = o, t[14] = b) : b = t[14];
  let y;
  t[15] !== i ? (y = i !== void 0 ? LL("div", {
    className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
    children: i
  }) : null, t[15] = i, t[16] = y) : y = t[16];
  let w;
  t[17] !== y || t[18] !== b ? (w = LL(to.Preview, {
    children: XH("div", {
      className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-h8yej3 glass-pkkfsy glass-exx8yu glass-1jkygx glass-usxwy5 glass-1o7kk3e",
      children: [b, y]
    })
  }), t[17] = y, t[18] = b, t[19] = w) : w = t[19];
  let E;
  return t[20] !== w || t[21] !== p ? (E = XH(IRr, {
    children: [p, w]
  }), t[20] = w, t[21] = p, t[22] = E) : E = t[22], E;
}
function X6k(e) {
  const t = SNa(21),
    {
      hasIncludedUsage: n,
      isLoadingUsageData: i,
      percentage: r,
      period: s,
      planName: o,
      resetDateMillis: a,
      showsCreditsSection: c
    } = e;
  let l;
  t[0] !== s ? (l = z6k(s), t[0] = s, t[1] = l) : l = t[1];
  const u = l;
  let h;
  t[2] !== a || t[3] !== c ? (h = K6k({
    resetDateMillis: a,
    showsCreditsSection: c
  }), t[2] = a, t[3] = c, t[4] = h) : h = t[4];
  const p = `Included in ${o}`;
  let g;
  t[5] !== i ? (g = i ? LL(xx, {
    "aria-label": "Loading usage",
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, t[5] = i, t[6] = g) : g = t[6];
  let f;
  t[7] !== u ? (f = LL(G6k, {
    title: u
  }), t[7] = u, t[8] = f) : f = t[8];
  let v;
  t[9] !== n || t[10] !== r || t[11] !== u ? (v = n ? XH(IRr, {
    children: [LL(j6k, {
      unit: "used",
      value: `${Math.round(r)}%`
    }), LL(xx, {
      "aria-label": u,
      style: BJn,
      value: r / 100,
      variant: "bar"
    })]
  }) : null, t[9] = n, t[10] = r, t[11] = u, t[12] = v) : v = t[12];
  let b;
  t[13] !== f || t[14] !== v ? (b = XH(H6k, {
    children: [f, v]
  }), t[13] = f, t[14] = v, t[15] = b) : b = t[15];
  let y;
  return t[16] !== h || t[17] !== p || t[18] !== g || t[19] !== b ? (y = LL($6k, {
    dataComponent: "plan-usage-included-usage-limit",
    note: h,
    sectionTitle: p,
    trailing: g,
    children: b
  }), t[16] = h, t[17] = p, t[18] = g, t[19] = b, t[20] = y) : y = t[20], y;
}
function b4m(e) {
  const t = SNa(49),
    {
      apiDescription: n,
      apiPercentage: i,
      apiTitle: r,
      autoBeyondLimitDescription: s,
      autoDescription: o,
      autoPercentage: a,
      autoTitle: c,
      hasApiBreakdown: l,
      hasAutoBreakdown: u,
      hasIncludedUsage: h,
      includedPercentage: p,
      includedUsagePeriod: g,
      isLoadingUsageData: f,
      planName: v,
      resetDateMillis: b,
      shouldShowApiUsageBreakdown: y,
      showsCreditsSection: w,
      usageDisplay: E
    } = e,
    x = w === void 0 ? !1 : w,
    [A, M] = B6k(!1);
  if (E === "unified") {
    let q;
    return t[0] !== h || t[1] !== p || t[2] !== g || t[3] !== f || t[4] !== v || t[5] !== b || t[6] !== x ? (q = LL(X6k, {
      hasIncludedUsage: h,
      isLoadingUsageData: f,
      percentage: p,
      period: g,
      planName: v,
      resetDateMillis: b,
      showsCreditsSection: x
    }), t[0] = h, t[1] = p, t[2] = g, t[3] = f, t[4] = v, t[5] = b, t[6] = x, t[7] = q) : q = t[7], q;
  }
  const D = `Included in ${v}`;
  let L;
  t[8] !== f ? (L = f ? LL(xx, {
    "aria-label": "Loading usage",
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, t[8] = f, t[9] = L) : L = t[9];
  const O = `Included in ${v}`;
  let F;
  t[10] !== n || t[11] !== i || t[12] !== r || t[13] !== s || t[14] !== o || t[15] !== a || t[16] !== c || t[17] !== h || t[18] !== E ? (F = h && E === "split" ? XH(IRr, {
    children: [LL(wNa, {
      description: o,
      footnote: s,
      percentage: a,
      title: c
    }), LL(wNa, {
      footnote: n,
      muted: !0,
      percentage: i,
      title: r
    })]
  }) : null, t[10] = n, t[11] = i, t[12] = r, t[13] = s, t[14] = o, t[15] = a, t[16] = c, t[17] = h, t[18] = E, t[19] = F) : F = t[19];
  let H;
  t[20] !== o || t[21] !== a || t[22] !== c || t[23] !== h || t[24] !== E ? (H = h && E === "cursorModelsOnly" ? LL(wNa, {
    description: o,
    percentage: a,
    title: c
  }) : null, t[20] = o, t[21] = a, t[22] = c, t[23] = h, t[24] = E, t[25] = H) : H = t[25];
  let B;
  t[26] !== n || t[27] !== i || t[28] !== r || t[29] !== o || t[30] !== a || t[31] !== c || t[32] !== l || t[33] !== u || t[34] !== h || t[35] !== p || t[36] !== A || t[37] !== y || t[38] !== E ? (B = h && E === "total" ? XH(IRr, {
    children: [LL(to.Entry, {
      label: "Total",
      children: XH("span", {
        className: "glass-fifm61 glass-19aaqeu",
        children: [Math.round(p), "% used"]
      })
    }), LL(to.Preview, {
      children: XH("div", {
        className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-h8yej3 glass-pkkfsy glass-exx8yu glass-1jkygx glass-usxwy5 glass-1o7kk3e",
        children: [LL(xx, {
          "aria-label": "Total included usage",
          style: BJn,
          value: p / 100,
          variant: "bar"
        }), LL(Sr, {
          "aria-expanded": A,
          frame: "content",
          onClick: () => M(Z6k),
          rootStyle: Y6k.breakdownToggle,
          size: "md",
          variant: "text",
          trailingIcon: A ? "chevron-up" : "chevron-down",
          children: y ? `${Math.round(a)}% ${c} and ${Math.round(i)}% ${r} used` : `${Math.round(a)}% ${c} used`
        }), A ? XH("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-1om1abp glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e",
          children: [u ? XH("div", {
            className: "glass-78zum5 glass-dt5ytf glass-11twubx",
            children: [XH("div", {
              className: "glass-78zum5 glass-1qughib glass-1j6dyjg glass-19aaqeu",
              children: [LL("span", {
                children: c
              }), XH("span", {
                className: "glass-1yl5bsf",
                children: [Math.round(a), "% used"]
              })]
            }), LL(xx, {
              "aria-label": c,
              style: BJn,
              value: a / 100,
              variant: "bar"
            }), LL("div", {
              className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
              children: o
            })]
          }) : null, y && l ? XH("div", {
            className: "glass-78zum5 glass-dt5ytf glass-11twubx",
            children: [XH("div", {
              className: "glass-78zum5 glass-1qughib glass-1j6dyjg glass-19aaqeu",
              children: [LL("span", {
                children: r
              }), XH("span", {
                className: "glass-1yl5bsf",
                children: [Math.round(i), "% used"]
              })]
            }), LL(xx, {
              "aria-label": r,
              color: "secondary",
              style: kNa,
              value: i / 100,
              variant: "bar"
            }), LL("div", {
              className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
              children: n
            })]
          }) : null]
        }) : null]
      })
    })]
  }) : null, t[26] = n, t[27] = i, t[28] = r, t[29] = o, t[30] = a, t[31] = c, t[32] = l, t[33] = u, t[34] = h, t[35] = p, t[36] = A, t[37] = y, t[38] = E, t[39] = B) : B = t[39];
  let G;
  t[40] !== O || t[41] !== F || t[42] !== H || t[43] !== B ? (G = XH(to.Root, {
    accessibleLabel: O,
    children: [F, H, B]
  }), t[40] = O, t[41] = F, t[42] = H, t[43] = B, t[44] = G) : G = t[44];
  let j;
  return t[45] !== D || t[46] !== L || t[47] !== G ? (j = LL(Vv, {
    title: D,
    trailing: L,
    children: G
  }), t[45] = D, t[46] = L, t[47] = G, t[48] = j) : j = t[48], j;
}
function Z6k(e) {
  return !e;
}
I(), mi();
import { c as Q6k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Bj, jsxs as uon, Fragment as y4m } from "./react-runtime/react/esm-jsx-runtime-production.js";
var J6k = [{
    value: "fixed",
    label: "Fixed"
  }, {
    value: "unlimited",
    label: "Unlimited"
  }, {
    value: "disabled",
    label: "Disabled"
  }],
  S4m = "Usage past your limit is billed later as on-demand.",
  e4k = "Requests stop at this limit. Overage from requests already running isn't billed unless the limit is raised this billing cycle.",
  t4k = {
    fontSize: 12,
    height: 24,
    letterSpacing: "normal",
    lineHeight: "16px",
    minHeight: 24,
    paddingLeft: 6,
    paddingRight: 6
  },
  n4k = {
    limitModeLabel: {
      kGuDYH: "glass-fifm61",
      kb6lSQ: "glass-1i21sxh",
      kLWn49: "glass-1d3mw78",
      $$css: !0
    }
  };
function i4k(e) {
  const t = Q6k(25),
    {
      cannotEnableOnDemand: n,
      hasUnsavedLimitChanges: i,
      isHandlingUpgrade: r,
      isLoadingLimit: s,
      isSavingLimit: o,
      isTeamManagedLimit: a,
      limitInputValue: c,
      limitMode: l,
      onDemandPercentage: u,
      onDemandUpgradeButtonText: h,
      onDemandUpgradeClick: p,
      onDemandUsed: g,
      onLimitInputChange: f,
      onLimitModeChange: v,
      onSaveLimit: b,
      savedDisplayLimit: y,
      savedLimitMode: w
    } = e;
  let E;
  t[0] !== s ? (E = s ? Bj(xx, {
    "aria-label": "Loading on-demand limit",
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, t[0] = s, t[1] = E) : E = t[1];
  let x;
  t[2] !== n || t[3] !== i || t[4] !== r || t[5] !== s || t[6] !== o || t[7] !== a || t[8] !== c || t[9] !== l || t[10] !== u || t[11] !== h || t[12] !== p || t[13] !== g || t[14] !== f || t[15] !== v || t[16] !== b || t[17] !== y || t[18] !== w ? (x = s ? null : n ? Bj(to.Entry, {
    description: "Enable on-demand usage to go beyond your plan's included usage. Requires a paid plan.",
    label: "On-Demand Usage",
    children: uon(Sr, {
      disabled: r,
      onClick: p,
      size: "md",
      variant: "primary",
      children: [h, r ? Bj(kde, {
        indeterminate: !0,
        size: "xs"
      }) : null]
    })
  }) : uon(y4m, {
    children: [w === "disabled" ? Bj(to.Entry, {
      description: "On-demand spending is currently disabled",
      label: "On-Demand Spending",
      children: Bj("span", {
        className: "glass-fifm61 glass-1yl5bsf glass-1wd3ewq",
        children: g > 0 ? `$${uAt(g)}` : "Disabled"
      })
    }) : uon(y4m, {
      children: [Bj(to.Entry, {
        description: w === "unlimited" ? S4m : void 0,
        label: "On-Demand",
        children: Bj("span", {
          className: "glass-fifm61 glass-19aaqeu",
          children: w === "unlimited" ? `$${uAt(g)}` : `$${uAt(g)} / $${uAt(y ?? 0)}`
        })
      }), w === "fixed" ? Bj(to.Preview, {
        children: uon("div", {
          className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-h8yej3 glass-pkkfsy glass-exx8yu glass-1jkygx glass-usxwy5 glass-1o7kk3e",
          children: [Bj(xx, {
            "aria-label": "On-demand usage",
            color: "secondary",
            style: kNa,
            value: u / 100,
            variant: "bar"
          }), Bj("div", {
            className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
            children: a ? S4m : e4k
          })]
        })
      }) : null]
    }), a ? Bj(to.Entry, {
      description: "Spend limits for team plans are managed by team admins in the dashboard",
      label: "Monthly Limit"
    }) : Bj(to.Entry, {
      description: "Set a fixed amount or make it unlimited.",
      label: "Monthly Limit",
      searchAliases: ["monthly", "monthly limit", "limit", "spend limit", "spending limit", "hard limit", "on-demand limit"],
      children: uon("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-1oot3zn",
        children: [Bj(_1, {
          "aria-label": "Mode",
          className: "glass-1m56yxe",
          labelStyle: n4k.limitModeLabel,
          onValueChange: D => {
            D !== null && v(D);
          },
          options: J6k,
          placement: "top-end",
          size: "md",
          value: l,
          variant: "outline"
        }), l === "fixed" ? Bj("div", {
          className: "glass-1dmp6jm",
          children: Bj(tte, {
            "aria-label": "Monthly limit amount",
            min: "1",
            onChange: D => f(D.currentTarget.value),
            size: "md",
            type: "number",
            value: c
          })
        }) : null, uon(Sr, {
          disabled: o || !i,
          onClick: b,
          size: "md",
          style: t4k,
          variant: i ? "primary" : "secondary",
          children: [o ? Bj(kde, {
            indeterminate: !0,
            size: "xs"
          }) : null, "Save"]
        })]
      })
    })]
  }), t[2] = n, t[3] = i, t[4] = r, t[5] = s, t[6] = o, t[7] = a, t[8] = c, t[9] = l, t[10] = u, t[11] = h, t[12] = p, t[13] = g, t[14] = f, t[15] = v, t[16] = b, t[17] = y, t[18] = w, t[19] = x) : x = t[19];
  let A;
  t[20] !== x ? (A = Bj(to.Root, {
    accessibleLabel: "On-Demand Usage",
    children: x
  }), t[20] = x, t[21] = A) : A = t[21];
  let M;
  return t[22] !== E || t[23] !== A ? (M = Bj(Vv, {
    title: "On-Demand Usage",
    trailing: E,
    children: A
  }), t[22] = E, t[23] = A, t[24] = M) : M = t[24], M;
}
I(), mi();
import { c as CNa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as oO, jsxs as mK } from "./react-runtime/react/esm-jsx-runtime-production.js";
var r4k = {
  handOff: {
    kind: "checkout",
    tier: "pro"
  },
  name: "Pro",
  amount: 20,
  price: "$20/mo",
  description: "Entry-level plan with access to premium models, unlimited Tab completions, and more."
};
function s4k(e) {
  const t = CNa(2);
  let n;
  return t[0] !== e ? (n = e.isFreeUser ? oO(o4k, {
    ...e
  }) : oO(a4k, {
    ...e
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function o4k(e) {
  const t = CNa(14),
    {
      hasIncludedUsage: n,
      includedPercentage: i,
      isHandlingUpgrade: r,
      isLoadingUsageData: s,
      nextUpgrade: o,
      onUpgrade: a,
      resetDateMillis: c,
      showsUnifiedBilling: l
    } = e,
    u = o !== null && o.handOff.kind === "dashboardAction" ? o : l ? null : r4k,
    h = l ? BQp : "Included Usage",
    p = !l || n || s;
  let g;
  t[0] !== i || t[1] !== s || t[2] !== h || t[3] !== c || t[4] !== p || t[5] !== l ? (g = p ? mK("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-193iq5w glass-1ciwos8 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-ehausa glass-lm99nl glass-1dcy8l4 glass-1upd4za glass-1d76mj glass-3n1r3t glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx",
    children: [mK("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa",
      children: [oO("span", {
        className: "glass-4z9k3i glass-1yl5bsf glass-1wd3ewq",
        children: h
      }), mK("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-fifm61 glass-1yl5bsf glass-1wd3ewq",
        children: [s ? oO(xx, {
          "aria-label": "Loading usage",
          indeterminate: !0,
          size: "xs",
          variant: "ring"
        }) : null, mK("span", {
          children: [Math.round(i), "%"]
        })]
      })]
    }), oO(xx, {
      "aria-label": h,
      style: BJn,
      value: i / 100,
      variant: "bar"
    }), l ? oO("div", {
      className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
      children: vHy
    }) : null, c ? mK("div", {
      className: "glass-fifm61 glass-4b2ntj",
      children: ["Resets ", THy(c)]
    }) : null]
  }) : null, t[0] = i, t[1] = s, t[2] = h, t[3] = c, t[4] = p, t[5] = l, t[6] = g) : g = t[6];
  let f;
  t[7] !== r || t[8] !== a || t[9] !== u ? (f = u !== null ? mK("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-193iq5w glass-1ciwos8 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-ehausa glass-lm99nl glass-1dcy8l4 glass-1upd4za glass-1d76mj glass-3n1r3t glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx",
    children: [mK("div", {
      className: "glass-78zum5 glass-1pha0wt glass-pkkfsy",
      children: [oO("span", {
        className: "glass-4z9k3i glass-1yl5bsf glass-1wd3ewq",
        children: u.name
      }), u.price ? oO("span", {
        className: "glass-fifm61 glass-19aaqeu",
        children: u.price
      }) : null]
    }), oO("div", {
      className: "glass-1iyjqo2 glass-fifm61 glass-1d3mw78 glass-19aaqeu",
      children: u.description
    }), oO("div", {
      className: "glass-78zum5 glass-1om1abp",
      children: mK(Sr, {
        disabled: r,
        onClick: () => a(u.handOff),
        size: "md",
        variant: "outline",
        children: ["Upgrade to ", u.name, r ? oO(kde, {
          indeterminate: !0,
          size: "xs"
        }) : null]
      })
    })]
  }) : null, t[7] = r, t[8] = a, t[9] = u, t[10] = f) : f = t[10];
  let v;
  return t[11] !== g || t[12] !== f ? (v = mK("div", {
    className: "glass-78zum5 glass-1qjc9v5 glass-1a02dak glass-1oot3zn",
    children: [g, f]
  }), t[11] = g, t[12] = f, t[13] = v) : v = t[13], v;
}
function a4k(e) {
  const t = CNa(35),
    {
      daysRemainingOnTrial: n,
      isHandlingUpgrade: i,
      isTrialing: r,
      nextUpgrade: s,
      onManagePlan: o,
      onStartTrial: a,
      onUpgrade: c,
      planInfo: l,
      showsUnifiedBilling: u,
      trialStartButtonText: h
    } = e;
  let p;
  t[0] !== l ? (p = yHy(l), t[0] = l, t[1] = p) : p = t[1];
  const g = p;
  let f;
  t[2] !== s || t[3] !== u ? (f = s === null ? void 0 : u ? _Hy(s.name) : s.name, t[2] = s, t[3] = u, t[4] = f) : f = t[4];
  const v = f;
  let b;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (b = oO("div", {
    className: "glass-198axqt glass-1j6dyjg glass-1yl5bsf glass-tvhhri glass-bac8wx glass-4b2ntj",
    children: "Current Plan"
  }), t[5] = b) : b = t[5];
  let y;
  t[6] !== l.planName ? (y = oO("div", {
    className: "glass-osj86m glass-1kjrdcj glass-1wd3ewq",
    children: l.planName
  }), t[6] = l.planName, t[7] = y) : y = t[7];
  let w;
  t[8] !== l.price ? (w = l.price ? oO("div", {
    className: "glass-if65rj glass-19aaqeu",
    children: l.price
  }) : null, t[8] = l.price, t[9] = w) : w = t[9];
  let E;
  t[10] !== y || t[11] !== w ? (E = mK("div", {
    className: "glass-78zum5 glass-1pha0wt glass-pkkfsy",
    children: [y, w]
  }), t[10] = y, t[11] = w, t[12] = E) : E = t[12];
  let x;
  t[13] !== n || t[14] !== r || t[15] !== g ? (x = r && n !== void 0 ? mK("div", {
    className: "glass-1iyjqo2 glass-r9ek0c glass-fifm61 glass-19aaqeu",
    children: [n, " day", n === 1 ? "" : "s", " left"]
  }) : g !== void 0 ? oO("div", {
    className: "glass-1iyjqo2 glass-r9ek0c glass-fifm61 glass-19aaqeu",
    children: g
  }) : oO("div", {
    className: "glass-1iyjqo2"
  }), t[13] = n, t[14] = r, t[15] = g, t[16] = x) : x = t[16];
  let A;
  t[17] !== i || t[18] !== r || t[19] !== o || t[20] !== a || t[21] !== h ? (A = oO("div", {
    className: "glass-78zum5 glass-1x419k1",
    children: r ? mK(Sr, {
      disabled: i,
      onClick: a,
      size: "md",
      variant: "outline",
      children: [h, i ? oO(kde, {
        indeterminate: !0,
        size: "xs"
      }) : null]
    }) : oO(Sr, {
      onClick: o,
      size: "md",
      variant: "outline",
      children: "Adjust Plan"
    })
  }), t[17] = i, t[18] = r, t[19] = o, t[20] = a, t[21] = h, t[22] = A) : A = t[22];
  let M;
  t[23] !== E || t[24] !== x || t[25] !== A ? (M = mK("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-1u2d2a2 glass-193iq5w glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-1ciwos8 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6",
    children: [b, E, x, A]
  }), t[23] = E, t[24] = x, t[25] = A, t[26] = M) : M = t[26];
  let D;
  t[27] !== i || t[28] !== s || t[29] !== v || t[30] !== c ? (D = s !== null ? mK("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-1u2d2a2 glass-193iq5w glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-162gavy glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-16x6bb0 glass-35emhj glass-18ygewo glass-zlwti",
    children: [oO("div", {
      className: "glass-198axqt glass-1j6dyjg glass-1yl5bsf glass-tvhhri glass-bac8wx glass-4b2ntj",
      children: "Upgrade Available"
    }), mK("div", {
      className: "glass-78zum5 glass-1pha0wt glass-pkkfsy",
      children: [oO("div", {
        className: "glass-osj86m glass-1kjrdcj glass-1wd3ewq",
        children: v
      }), s.price ? oO("div", {
        className: "glass-if65rj glass-19aaqeu",
        children: s.price
      }) : null]
    }), oO("div", {
      className: "glass-1iyjqo2 glass-r9ek0c glass-fifm61 glass-19aaqeu",
      children: s.description
    }), oO("div", {
      className: "glass-78zum5 glass-1x419k1",
      children: mK(Sr, {
        disabled: i,
        onClick: () => c(s.handOff),
        size: "md",
        variant: "primary",
        children: ["Upgrade", i ? oO(kde, {
          indeterminate: !0,
          size: "xs"
        }) : null]
      })
    })]
  }) : null, t[27] = i, t[28] = s, t[29] = v, t[30] = c, t[31] = D) : D = t[31];
  let L;
  return t[32] !== D || t[33] !== M ? (L = mK("div", {
    className: "glass-78zum5 glass-1qjc9v5 glass-1a02dak glass-1jlwbde",
    children: [M, D]
  }), t[32] = D, t[33] = M, t[34] = L) : L = t[34], L;
}
I(), mg();
var c4k = new PZt({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: !1,
      retry: !1,
      staleTime: 3e4
    }
  }
});
q7n(), Ec(), Xn(), tr(), lo(), sE();
import { jsx as Fje, jsxs as l4k } from "./react-runtime/react/esm-jsx-runtime-production.js";
var u4k = "/dashboard/spending?modal=plan-selection",
  d4k = "/dashboard/billing",
  h4k = !1;
function p4k(e) {
  const t = hNa(3),
    {
      legacyScrollGutter: n,
      hostThemeType: i
    } = e,
    r = n === void 0 ? !1 : n;
  let s;
  return t[0] !== i || t[1] !== r ? (s = Fje(O$o, {
    client: c4k,
    children: Fje(f4k, {
      hostThemeType: i,
      legacyScrollGutter: r
    })
  }), t[0] = i, t[1] = r, t[2] = s) : s = t[2], s;
}
function m4k(e, t, n) {
  return e !== null && e.authId === t && e.hardLimit === n.hardLimit && e.inputValue === n.inputValue;
}
function g4k(e) {
  const t = hNa(3),
    n = g4m();
  let i;
  return t[0] !== e || t[1] !== n ? (i = Fje(b4m, {
    ...e,
    showsCreditsSection: n
  }), t[0] = e, t[1] = n, t[2] = i) : i = t[2], i;
}