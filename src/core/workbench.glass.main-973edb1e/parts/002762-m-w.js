function m$w({
  hostThemeType: t
}) {
  const e = Qe(LG),
    n = t ?? "light",
    [i, r] = Xrc({
      kind: "loading"
    }),
    [s, o] = Xrc(null),
    a = p$w(s);
  SOv(() => {
    let d = !0;
    return e.getPrepaidClient().then(async h => {
      const p = await import("./workbench.xai-commerce-prepaid.js");
      return await p.applyCursorCommerceCopy(Qrc, p.CURSOR_DASHBOARD_COPY), {
        prepaidClient: h,
        commerce: p
      };
    }).then(({
      prepaidClient: h,
      commerce: p
    }) => {
      d && r({
        kind: "ready",
        prepaidClient: h,
        CursorCreditsCard: p.CursorCreditsCard
      });
    }, () => {
      d && r({
        kind: "hidden"
      });
    }), () => {
      d = !1;
    };
  }, [e]);
  const l = d$w(d => {
    e.openBillingEdgeUrl(d);
  }, [e]);
  if (i.kind !== "ready") return null;
  const {
    CursorCreditsCard: c,
    prepaidClient: u
  } = i;
  return HDs(Cg, {
    bodyBackground: "none",
    title: kOv,
    children: HDs("div", {
      "data-block-global-shortcuts": a ? "Escape" : void 0,
      "data-component": "plan-usage-credits-card",
      ref: o,
      children: HDs(c, {
        locale: Qrc,
        onOpenUrl: l,
        prepaidClient: u,
        returnUrl: e.billingDashboardUrl(),
        themeType: n
      })
    })
  });
}
var kOv,
  Qrc,
  f$w = L({
    "plan-usage-credits-section.react.js"() {
      "use strict";

      E(), Rt(), qn(), LV(), Yrc(), yen(), Nc(), kOv = "Credits", Qrc = "en";
    }
  }),
  Zrc,
  K6n,
  WDs,
  Jrc = L({
    "plan-usage-progress.js"() {
      "use strict";

      E(), Zrc = {
        height: "var(--cursor-spacing-2)",
        borderRadius: "var(--cursor-radius-full)",
        "--cursor-radius-xs": "var(--cursor-radius-full)",
        "--cursor-stroke-secondary": "var(--cursor-bg-tertiary)"
      }, K6n = {
        ...Zrc,
        "--cursor-bg-accent": "var(--cursor-bg-blue-primary)"
      }, WDs = {
        ...Zrc,
        "--cursor-text-secondary": "var(--cursor-text-tertiary)"
      };
    }
  });
import { c as W9i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as pdt, jsxs as GDs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function g$w(t) {
  const e = W9i(12),
    {
      sectionTitle: n,
      trailing: i,
      note: r,
      dataComponent: s,
      children: o
    } = t;
  let a;
  e[0] !== o || e[1] !== s ? (a = pdt("div", {
    className: "glass-9f619 glass-h8yej3 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e",
    "data-component": s,
    children: o
  }), e[0] = o, e[1] = s, e[2] = a) : a = e[2];
  let l;
  e[3] !== n || e[4] !== a || e[5] !== i ? (l = pdt(Cg, {
    title: n,
    trailing: i,
    children: a
  }), e[3] = n, e[4] = a, e[5] = i, e[6] = l) : l = e[6];
  let c;
  e[7] !== r ? (c = r !== void 0 ? pdt("div", {
    className: "glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e",
    children: pdt(Jt, {
      as: "p",
      color: "tertiary",
      size: "sm",
      children: r
    })
  }) : null, e[7] = r, e[8] = c) : c = e[8];
  let u;
  return e[9] !== l || e[10] !== c ? (u = GDs("div", {
    className: "glass-78zum5 glass-dt5ytf",
    children: [l, c]
  }), e[9] = l, e[10] = c, e[11] = u) : u = e[11], u;
}
function v$w(t) {
  const e = W9i(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = pdt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function _$w(t) {
  const e = W9i(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = pdt(Jt, {
    color: "primary",
    rootStyle: wOv.title,
    size: "md",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function b$w(t) {
  const e = W9i(5),
    {
      title: n,
      children: i
    } = t;
  let r;
  e[0] !== n ? (r = pdt(_$w, {
    children: n
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = GDs("div", {
    className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-ehausa glass-t6xkjb",
    children: [r, i]
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function y$w(t) {
  const e = W9i(10),
    {
      value: n,
      unit: i,
      children: r
    } = t;
  let s;
  e[0] !== n ? (s = pdt(Jt, {
    color: "primary",
    numeric: !0,
    size: "3xl",
    children: n
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== i ? (o = pdt(Jt, {
    color: "secondary",
    size: "md",
    children: i
  }), e[2] = i, e[3] = o) : o = e[3];
  let a;
  e[4] !== s || e[5] !== o ? (a = GDs("div", {
    className: "glass-78zum5 glass-1a02dak glass-1pha0wt glass-17wnvr4",
    children: [s, o]
  }), e[4] = s, e[5] = o, e[6] = a) : a = e[6];
  let l;
  return e[7] !== r || e[8] !== a ? (l = GDs("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx",
    children: [a, r]
  }), e[7] = r, e[8] = a, e[9] = l) : l = e[9], l;
}
var wOv,
  S$w = L({
    "plan-usage-summary-card.react.js"() {
      "use strict";

      E(), Rt(), wOv = {
        title: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1r8uery",
          k7Eaqz: "glass-enig1u",
          $$css: !0
        }
      };
    }
  });
import { c as esc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as k$w } from "./react-runtime/react/esm-index-production.js";
import { jsx as S5, jsxs as XX, Fragment as qDs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function w$w(t) {
  switch (t) {
    case "weekly":
      return TOv;
    case "monthly":
      return EOv;
    default:
      return $4l;
  }
}
function C$w({
  resetDateMillis: t,
  showsCreditsSection: e
}) {
  return `Included usage with your subscription.${t ? ` Resets ${B4l(t)}.` : ""}${e ? " Used before your credits." : ""}`;
}
function tsc(t) {
  const e = esc(23),
    {
      description: n,
      footnote: i,
      muted: r,
      percentage: s,
      title: o
    } = t,
    a = r === void 0 ? !1 : r;
  let l;
  e[0] !== n || e[1] !== o ? (l = n === void 0 ? o : XX("span", {
    className: "glass-78zum5 glass-zhf20h glass-dt5ytf glass-137clkk glass-euugli",
    children: [S5("span", {
      children: o
    }), XX("span", {
      className: "glass-4b2ntj",
      children: [S5("span", {
        className: "glass-1s85apg glass-kdx0rw",
        children: " \xB7 "
      }), n]
    })]
  }), e[0] = n, e[1] = o, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== s ? (u = Math.round(s), e[3] = s, e[4] = u) : u = e[4];
  let d;
  e[5] !== u ? (d = XX("span", {
    className: "glass-fifm61 glass-19aaqeu",
    children: [u, "% used"]
  }), e[5] = u, e[6] = d) : d = e[6];
  let h;
  e[7] !== c || e[8] !== d ? (h = S5(Ys.Entry, {
    label: c,
    children: d
  }), e[7] = c, e[8] = d, e[9] = h) : h = e[9];
  const p = a ? "secondary" : "primary",
    f = a ? WDs : K6n,
    g = s / 100;
  let _;
  e[10] !== p || e[11] !== f || e[12] !== g || e[13] !== o ? (_ = S5(Ig, {
    "aria-label": o,
    color: p,
    style: f,
    value: g,
    variant: "bar"
  }), e[10] = p, e[11] = f, e[12] = g, e[13] = o, e[14] = _) : _ = e[14];
  let b;
  e[15] !== i ? (b = i !== void 0 ? S5("div", {
    className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
    children: i
  }) : null, e[15] = i, e[16] = b) : b = e[16];
  let y;
  e[17] !== b || e[18] !== _ ? (y = S5(Ys.Preview, {
    children: XX("div", {
      className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-h8yej3 glass-pkkfsy glass-exx8yu glass-1jkygx glass-usxwy5 glass-1o7kk3e",
      children: [_, b]
    })
  }), e[17] = b, e[18] = _, e[19] = y) : y = e[19];
  let S;
  return e[20] !== y || e[21] !== h ? (S = XX(qDs, {
    children: [h, y]
  }), e[20] = y, e[21] = h, e[22] = S) : S = e[22], S;
}
function T$w(t) {
  const e = esc(21),
    {
      hasIncludedUsage: n,
      isLoadingUsageData: i,
      percentage: r,
      period: s,
      planName: o,
      resetDateMillis: a,
      showsCreditsSection: l
    } = t;
  let c;
  e[0] !== s ? (c = w$w(s), e[0] = s, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] !== a || e[3] !== l ? (d = C$w({
    resetDateMillis: a,
    showsCreditsSection: l
  }), e[2] = a, e[3] = l, e[4] = d) : d = e[4];
  const h = `Included in ${o}`;
  let p;
  e[5] !== i ? (p = i ? S5(Ig, {
    "aria-label": "Loading usage",
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, e[5] = i, e[6] = p) : p = e[6];
  let f;
  e[7] !== u ? (f = S5(b$w, {
    title: u
  }), e[7] = u, e[8] = f) : f = e[8];
  let g;
  e[9] !== n || e[10] !== r || e[11] !== u ? (g = n ? XX(qDs, {
    children: [S5(y$w, {
      unit: "used",
      value: `${Math.round(r)}%`
    }), S5(Ig, {
      "aria-label": u,
      style: K6n,
      value: r / 100,
      variant: "bar"
    })]
  }) : null, e[9] = n, e[10] = r, e[11] = u, e[12] = g) : g = e[12];
  let _;
  e[13] !== f || e[14] !== g ? (_ = XX(v$w, {
    children: [f, g]
  }), e[13] = f, e[14] = g, e[15] = _) : _ = e[15];
  let b;
  return e[16] !== d || e[17] !== h || e[18] !== p || e[19] !== _ ? (b = S5(g$w, {
    dataComponent: "plan-usage-included-usage-limit",
    note: d,
    sectionTitle: h,
    trailing: p,
    children: _
  }), e[16] = d, e[17] = h, e[18] = p, e[19] = _, e[20] = b) : b = e[20], b;
}
function COv(t) {
  const e = esc(49),
    {
      apiDescription: n,
      apiPercentage: i,
      apiTitle: r,
      autoBeyondLimitDescription: s,
      autoDescription: o,
      autoPercentage: a,
      autoTitle: l,
      hasApiBreakdown: c,
      hasAutoBreakdown: u,
      hasIncludedUsage: d,
      includedPercentage: h,
      includedUsagePeriod: p,
      isLoadingUsageData: f,
      planName: g,
      resetDateMillis: _,
      shouldShowApiUsageBreakdown: b,
      showsCreditsSection: y,
      usageDisplay: S
    } = t,
    k = y === void 0 ? !1 : y,
    [w, T] = k$w(!1);
  if (S === "unified") {
    let $;
    return e[0] !== d || e[1] !== h || e[2] !== p || e[3] !== f || e[4] !== g || e[5] !== _ || e[6] !== k ? ($ = S5(T$w, {
      hasIncludedUsage: d,
      isLoadingUsageData: f,
      percentage: h,
      period: p,
      planName: g,
      resetDateMillis: _,
      showsCreditsSection: k
    }), e[0] = d, e[1] = h, e[2] = p, e[3] = f, e[4] = g, e[5] = _, e[6] = k, e[7] = $) : $ = e[7], $;
  }
  const I = `Included in ${g}`;
  let A;
  e[8] !== f ? (A = f ? S5(Ig, {
    "aria-label": "Loading usage",
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, e[8] = f, e[9] = A) : A = e[9];
  const P = `Included in ${g}`;
  let M;
  e[10] !== n || e[11] !== i || e[12] !== r || e[13] !== s || e[14] !== o || e[15] !== a || e[16] !== l || e[17] !== d || e[18] !== S ? (M = d && S === "split" ? XX(qDs, {
    children: [S5(tsc, {
      description: o,
      footnote: s,
      percentage: a,
      title: l
    }), S5(tsc, {
      footnote: n,
      muted: !0,
      percentage: i,
      title: r
    })]
  }) : null, e[10] = n, e[11] = i, e[12] = r, e[13] = s, e[14] = o, e[15] = a, e[16] = l, e[17] = d, e[18] = S, e[19] = M) : M = e[19];
  let N;
  e[20] !== o || e[21] !== a || e[22] !== l || e[23] !== d || e[24] !== S ? (N = d && S === "cursorModelsOnly" ? S5(tsc, {
    description: o,
    percentage: a,
    title: l
  }) : null, e[20] = o, e[21] = a, e[22] = l, e[23] = d, e[24] = S, e[25] = N) : N = e[25];
  let O;
  e[26] !== n || e[27] !== i || e[28] !== r || e[29] !== o || e[30] !== a || e[31] !== l || e[32] !== c || e[33] !== u || e[34] !== d || e[35] !== h || e[36] !== w || e[37] !== b || e[38] !== S ? (O = d && S === "total" ? XX(qDs, {
    children: [S5(Ys.Entry, {
      label: "Total",
      children: XX("span", {
        className: "glass-fifm61 glass-19aaqeu",
        children: [Math.round(h), "% used"]
      })
    }), S5(Ys.Preview, {
      children: XX("div", {
        className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-h8yej3 glass-pkkfsy glass-exx8yu glass-1jkygx glass-usxwy5 glass-1o7kk3e",
        children: [S5(Ig, {
          "aria-label": "Total included usage",
          style: K6n,
          value: h / 100,
          variant: "bar"
        }), S5(Fn, {
          "aria-expanded": w,
          frame: "content",
          onClick: () => T(E$w),
          rootStyle: IOv.breakdownToggle,
          size: "md",
          variant: "text",
          trailingIcon: w ? "chevron-up" : "chevron-down",
          children: b ? `${Math.round(a)}% ${l} and ${Math.round(i)}% ${r} used` : `${Math.round(a)}% ${l} used`
        }), w ? XX("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-1om1abp glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e",
          children: [u ? XX("div", {
            className: "glass-78zum5 glass-dt5ytf glass-11twubx",
            children: [XX("div", {
              className: "glass-78zum5 glass-1qughib glass-1j6dyjg glass-19aaqeu",
              children: [S5("span", {
                children: l
              }), XX("span", {
                className: "glass-1yl5bsf",
                children: [Math.round(a), "% used"]
              })]
            }), S5(Ig, {
              "aria-label": l,
              style: K6n,
              value: a / 100,
              variant: "bar"
            }), S5("div", {
              className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
              children: o
            })]
          }) : null, b && c ? XX("div", {
            className: "glass-78zum5 glass-dt5ytf glass-11twubx",
            children: [XX("div", {
              className: "glass-78zum5 glass-1qughib glass-1j6dyjg glass-19aaqeu",
              children: [S5("span", {
                children: r
              }), XX("span", {
                className: "glass-1yl5bsf",
                children: [Math.round(i), "% used"]
              })]
            }), S5(Ig, {
              "aria-label": r,
              color: "secondary",
              style: WDs,
              value: i / 100,
              variant: "bar"
            }), S5("div", {
              className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
              children: n
            })]
          }) : null]
        }) : null]
      })
    })]
  }) : null, e[26] = n, e[27] = i, e[28] = r, e[29] = o, e[30] = a, e[31] = l, e[32] = c, e[33] = u, e[34] = d, e[35] = h, e[36] = w, e[37] = b, e[38] = S, e[39] = O) : O = e[39];
  let U;
  e[40] !== P || e[41] !== M || e[42] !== N || e[43] !== O ? (U = XX(Ys.Root, {
    accessibleLabel: P,
    children: [M, N, O]
  }), e[40] = P, e[41] = M, e[42] = N, e[43] = O, e[44] = U) : U = e[44];
  let j;
  return e[45] !== I || e[46] !== A || e[47] !== U ? (j = S5(Cg, {
    title: I,
    trailing: A,
    children: U
  }), e[45] = I, e[46] = A, e[47] = U, e[48] = j) : j = e[48], j;
}
function E$w(t) {
  return !t;
}
var TOv,
  EOv,
  IOv,
  I$w = L({
    "plan-usage-included-section.react.js"() {
      "use strict";

      E(), Rt(), WTe(), Jrc(), S$w(), TOv = "Weekly usage limit", EOv = "Monthly usage limit", IOv = {
        breakdownToggle: {
          kSGwAc: "glass-qcrz7y",
          keoZOQ: "glass-1om1abp",
          $$css: !0
        }
      };
    }
  });
import { c as x$w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as cee, jsxs as Y6n, Fragment as xOv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function A$w(t) {
  const e = x$w(25),
    {
      cannotEnableOnDemand: n,
      hasUnsavedLimitChanges: i,
      isHandlingUpgrade: r,
      isLoadingLimit: s,
      isSavingLimit: o,
      isTeamManagedLimit: a,
      limitInputValue: l,
      limitMode: c,
      onDemandPercentage: u,
      onDemandUpgradeButtonText: d,
      onDemandUpgradeClick: h,
      onDemandUsed: p,
      onLimitInputChange: f,
      onLimitModeChange: g,
      onSaveLimit: _,
      savedDisplayLimit: b,
      savedLimitMode: y
    } = t;
  let S;
  e[0] !== s ? (S = s ? cee(Ig, {
    "aria-label": "Loading on-demand limit",
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, e[0] = s, e[1] = S) : S = e[1];
  let k;
  e[2] !== n || e[3] !== i || e[4] !== r || e[5] !== s || e[6] !== o || e[7] !== a || e[8] !== l || e[9] !== c || e[10] !== u || e[11] !== d || e[12] !== h || e[13] !== p || e[14] !== f || e[15] !== g || e[16] !== _ || e[17] !== b || e[18] !== y ? (k = s ? null : n ? cee(Ys.Entry, {
    description: "Enable on-demand usage to go beyond your plan's included usage. Requires a paid plan.",
    label: "On-Demand Usage",
    children: Y6n(Fn, {
      disabled: r,
      onClick: h,
      size: "md",
      variant: "primary",
      children: [d, r ? cee(CB, {
        indeterminate: !0,
        size: "xs"
      }) : null]
    })
  }) : Y6n(xOv, {
    children: [y === "disabled" ? cee(Ys.Entry, {
      description: "On-demand spending is currently disabled",
      label: "On-Demand Spending",
      children: cee("span", {
        className: "glass-fifm61 glass-1yl5bsf glass-1wd3ewq",
        children: p > 0 ? `$${oDe(p)}` : "Disabled"
      })
    }) : Y6n(xOv, {
      children: [cee(Ys.Entry, {
        description: y === "unlimited" ? nsc : void 0,
        label: "On-Demand",
        children: cee("span", {
          className: "glass-fifm61 glass-19aaqeu",
          children: y === "unlimited" ? `$${oDe(p)}` : `$${oDe(p)} / $${oDe(b ?? 0)}`
        })
      }), y === "fixed" ? cee(Ys.Preview, {
        children: Y6n("div", {
          className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-h8yej3 glass-pkkfsy glass-exx8yu glass-1jkygx glass-usxwy5 glass-1o7kk3e",
          children: [cee(Ig, {
            "aria-label": "On-demand usage",
            color: "secondary",
            style: WDs,
            value: u / 100,
            variant: "bar"
          }), cee("div", {
            className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
            children: a ? nsc : ROv
          })]
        })
      }) : null]
    }), a ? cee(Ys.Entry, {
      description: "Spend limits for team plans are managed by team admins in the dashboard",
      label: "Monthly Limit"
    }) : cee(Ys.Entry, {
      description: "Set a fixed amount or make it unlimited.",
      label: "Monthly Limit",
      searchAliases: ["monthly", "monthly limit", "limit", "spend limit", "spending limit", "hard limit", "on-demand limit"],
      children: Y6n("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-1oot3zn",
        children: [cee(F1, {
          "aria-label": "Mode",
          className: "glass-1m56yxe",
          labelStyle: MOv.limitModeLabel,
          onValueChange: I => {
            I !== null && g(I);
          },
          options: AOv,
          placement: "top-end",
          size: "md",
          value: c,
          variant: "outline"
        }), c === "fixed" ? cee("div", {
          className: "glass-1dmp6jm",
          children: cee(ww, {
            "aria-label": "Monthly limit amount",
            min: "1",
            onChange: I => f(I.currentTarget.value),
            size: "md",
            type: "number",
            value: l
          })
        }) : null, Y6n(Fn, {
          disabled: o || !i,
          onClick: _,
          size: "md",
          style: POv,
          variant: i ? "primary" : "secondary",
          children: [o ? cee(CB, {
            indeterminate: !0,
            size: "xs"
          }) : null, "Save"]
        })]
      })
    })]
  }), e[2] = n, e[3] = i, e[4] = r, e[5] = s, e[6] = o, e[7] = a, e[8] = l, e[9] = c, e[10] = u, e[11] = d, e[12] = h, e[13] = p, e[14] = f, e[15] = g, e[16] = _, e[17] = b, e[18] = y, e[19] = k) : k = e[19];
  let w;
  e[20] !== k ? (w = cee(Ys.Root, {
    accessibleLabel: "On-Demand Usage",
    children: k
  }), e[20] = k, e[21] = w) : w = e[21];
  let T;
  return e[22] !== S || e[23] !== w ? (T = cee(Cg, {
    title: "On-Demand Usage",
    trailing: S,
    children: w
  }), e[22] = S, e[23] = w, e[24] = T) : T = e[24], T;
}
var AOv,
  nsc,
  ROv,
  POv,
  MOv,
  R$w = L({
    "plan-usage-on-demand-section.react.js"() {
      "use strict";

      E(), Rt(), WTe(), Jrc(), AOv = [{
        value: "fixed",
        label: "Fixed"
      }, {
        value: "unlimited",
        label: "Unlimited"
      }, {
        value: "disabled",
        label: "Disabled"
      }], nsc = "Usage past your limit is billed later as on-demand.", ROv = "Requests stop at this limit. Overage from requests already running isn't billed unless the limit is raised this billing cycle.", POv = {
        fontSize: 12,
        height: 24,
        letterSpacing: "normal",
        lineHeight: "16px",
        minHeight: 24,
        paddingLeft: 6,
        paddingRight: 6
      }, MOv = {
        limitModeLabel: {
          kGuDYH: "glass-fifm61",
          kb6lSQ: "glass-1i21sxh",
          kLWn49: "glass-1d3mw78",
          $$css: !0
        }
      };
    }
  });
import { c as isc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as c9, jsxs as are } from "./react-runtime/react/esm-jsx-runtime-production.js";
function P$w(t) {
  const e = isc(2);
  let n;
  return e[0] !== t ? (n = t.isFreeUser ? c9(M$w, {
    ...t
  }) : c9(D$w, {
    ...t
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function M$w(t) {
  const e = isc(14),
    {
      hasIncludedUsage: n,
      includedPercentage: i,
      isHandlingUpgrade: r,
      isLoadingUsageData: s,
      nextUpgrade: o,
      onUpgrade: a,
      resetDateMillis: l,
      showsUnifiedBilling: c
    } = t,
    u = o !== null && o.handOff.kind === "dashboardAction" ? o : c ? null : DOv,
    d = c ? $4l : "Included Usage",
    h = !c || n || s;
  let p;
  e[0] !== i || e[1] !== s || e[2] !== d || e[3] !== l || e[4] !== h || e[5] !== c ? (p = h ? are("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-193iq5w glass-1ciwos8 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-ehausa glass-lm99nl glass-1dcy8l4 glass-1upd4za glass-1d76mj glass-3n1r3t glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx",
    children: [are("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa",
      children: [c9("span", {
        className: "glass-4z9k3i glass-1yl5bsf glass-1wd3ewq",
        children: d
      }), are("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-fifm61 glass-1yl5bsf glass-1wd3ewq",
        children: [s ? c9(Ig, {
          "aria-label": "Loading usage",
          indeterminate: !0,
          size: "xs",
          variant: "ring"
        }) : null, are("span", {
          children: [Math.round(i), "%"]
        })]
      })]
    }), c9(Ig, {
      "aria-label": d,
      style: K6n,
      value: i / 100,
      variant: "bar"
    }), c ? c9("div", {
      className: "glass-1j6dyjg glass-37zpob glass-4b2ntj",
      children: Z7g
    }) : null, l ? are("div", {
      className: "glass-fifm61 glass-4b2ntj",
      children: ["Resets ", K40(l)]
    }) : null]
  }) : null, e[0] = i, e[1] = s, e[2] = d, e[3] = l, e[4] = h, e[5] = c, e[6] = p) : p = e[6];
  let f;
  e[7] !== r || e[8] !== a || e[9] !== u ? (f = u !== null ? are("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-193iq5w glass-1ciwos8 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-ehausa glass-lm99nl glass-1dcy8l4 glass-1upd4za glass-1d76mj glass-3n1r3t glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx",
    children: [are("div", {
      className: "glass-78zum5 glass-1pha0wt glass-pkkfsy",
      children: [c9("span", {
        className: "glass-4z9k3i glass-1yl5bsf glass-1wd3ewq",
        children: u.name
      }), u.price ? c9("span", {
        className: "glass-fifm61 glass-19aaqeu",
        children: u.price
      }) : null]
    }), c9("div", {
      className: "glass-1iyjqo2 glass-fifm61 glass-1d3mw78 glass-19aaqeu",
      children: u.description
    }), c9("div", {
      className: "glass-78zum5 glass-1om1abp",
      children: are(Fn, {
        disabled: r,
        onClick: () => a(u.handOff),
        size: "md",
        variant: "outline",
        children: ["Upgrade to ", u.name, r ? c9(CB, {
          indeterminate: !0,
          size: "xs"
        }) : null]
      })
    })]
  }) : null, e[7] = r, e[8] = a, e[9] = u, e[10] = f) : f = e[10];
  let g;
  return e[11] !== p || e[12] !== f ? (g = are("div", {
    className: "glass-78zum5 glass-1qjc9v5 glass-1a02dak glass-1oot3zn",
    children: [p, f]
  }), e[11] = p, e[12] = f, e[13] = g) : g = e[13], g;
}
function D$w(t) {
  const e = isc(35),
    {
      daysRemainingOnTrial: n,
      isHandlingUpgrade: i,
      isTrialing: r,
      nextUpgrade: s,
      onManagePlan: o,
      onStartTrial: a,
      onUpgrade: l,
      planInfo: c,
      showsUnifiedBilling: u,
      trialStartButtonText: d
    } = t;
  let h;
  e[0] !== c ? (h = W40(c), e[0] = c, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== s || e[3] !== u ? (f = s === null ? void 0 : u ? $40(s.name) : s.name, e[2] = s, e[3] = u, e[4] = f) : f = e[4];
  const g = f;
  let _;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = c9("div", {
    className: "glass-198axqt glass-1j6dyjg glass-1yl5bsf glass-tvhhri glass-bac8wx glass-4b2ntj",
    children: "Current Plan"
  }), e[5] = _) : _ = e[5];
  let b;
  e[6] !== c.planName ? (b = c9("div", {
    className: "glass-osj86m glass-1kjrdcj glass-1wd3ewq",
    children: c.planName
  }), e[6] = c.planName, e[7] = b) : b = e[7];
  let y;
  e[8] !== c.price ? (y = c.price ? c9("div", {
    className: "glass-if65rj glass-19aaqeu",
    children: c.price
  }) : null, e[8] = c.price, e[9] = y) : y = e[9];
  let S;
  e[10] !== b || e[11] !== y ? (S = are("div", {
    className: "glass-78zum5 glass-1pha0wt glass-pkkfsy",
    children: [b, y]
  }), e[10] = b, e[11] = y, e[12] = S) : S = e[12];
  let k;
  e[13] !== n || e[14] !== r || e[15] !== p ? (k = r && n !== void 0 ? are("div", {
    className: "glass-1iyjqo2 glass-r9ek0c glass-fifm61 glass-19aaqeu",
    children: [n, " day", n === 1 ? "" : "s", " left"]
  }) : p !== void 0 ? c9("div", {
    className: "glass-1iyjqo2 glass-r9ek0c glass-fifm61 glass-19aaqeu",
    children: p
  }) : c9("div", {
    className: "glass-1iyjqo2"
  }), e[13] = n, e[14] = r, e[15] = p, e[16] = k) : k = e[16];
  let w;
  e[17] !== i || e[18] !== r || e[19] !== o || e[20] !== a || e[21] !== d ? (w = c9("div", {
    className: "glass-78zum5 glass-1x419k1",
    children: r ? are(Fn, {
      disabled: i,
      onClick: a,
      size: "md",
      variant: "outline",
      children: [d, i ? c9(CB, {
        indeterminate: !0,
        size: "xs"
      }) : null]
    }) : c9(Fn, {
      onClick: o,
      size: "md",
      variant: "outline",
      children: "Adjust Plan"
    })
  }), e[17] = i, e[18] = r, e[19] = o, e[20] = a, e[21] = d, e[22] = w) : w = e[22];
  let T;
  e[23] !== S || e[24] !== k || e[25] !== w ? (T = are("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-1u2d2a2 glass-193iq5w glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-1ciwos8 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6",
    children: [_, S, k, w]
  }), e[23] = S, e[24] = k, e[25] = w, e[26] = T) : T = e[26];
  let I;
  e[27] !== i || e[28] !== s || e[29] !== g || e[30] !== l ? (I = s !== null ? are("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-1u2d2a2 glass-193iq5w glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-162gavy glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-16x6bb0 glass-35emhj glass-18ygewo glass-zlwti",
    children: [c9("div", {
      className: "glass-198axqt glass-1j6dyjg glass-1yl5bsf glass-tvhhri glass-bac8wx glass-4b2ntj",
      children: "Upgrade Available"
    }), are("div", {
      className: "glass-78zum5 glass-1pha0wt glass-pkkfsy",
      children: [c9("div", {
        className: "glass-osj86m glass-1kjrdcj glass-1wd3ewq",
        children: g
      }), s.price ? c9("div", {
        className: "glass-if65rj glass-19aaqeu",
        children: s.price
      }) : null]
    }), c9("div", {
      className: "glass-1iyjqo2 glass-r9ek0c glass-fifm61 glass-19aaqeu",
      children: s.description
    }), c9("div", {
      className: "glass-78zum5 glass-1x419k1",
      children: are(Fn, {
        disabled: i,
        onClick: () => l(s.handOff),
        size: "md",
        variant: "primary",
        children: ["Upgrade", i ? c9(CB, {
          indeterminate: !0,
          size: "xs"
        }) : null]
      })
    })]
  }) : null, e[27] = i, e[28] = s, e[29] = g, e[30] = l, e[31] = I) : I = e[31];
  let A;
  return e[32] !== I || e[33] !== T ? (A = are("div", {
    className: "glass-78zum5 glass-1qjc9v5 glass-1a02dak glass-1jlwbde",
    children: [T, I]
  }), e[32] = I, e[33] = T, e[34] = A) : A = e[34], A;
}
var DOv,
  N$w = L({
    "plan-usage-plan-cards.react.js"() {
      "use strict";

      E(), Rt(), WTe(), Jrc(), DOv = {
        handOff: {
          kind: "checkout",
          tier: "pro"
        },
        name: "Pro",
        amount: 20,
        price: "$20/mo",
        description: "Entry-level plan with access to premium models, unlimited Tab completions, and more."
      };
    }
  }),
  NOv,
  L$w = L({
    "plan-usage-query-client.js"() {
      "use strict";

      E(), xh(), NOv = new ece({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: !1,
            retry: !1,
            staleTime: 3e4
          }
        }
      });
    }
  });
import { c as rsc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as O$w, useState as zDs } from "./react-runtime/react/esm-index-production.js";
import { jsx as mdt, jsxs as F$w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LOv(t) {
  const e = rsc(3),
    {
      legacyScrollGutter: n,
      hostThemeType: i
    } = t,
    r = n === void 0 ? !1 : n;
  let s;
  return e[0] !== i || e[1] !== r ? (s = mdt(kCs, {
    client: NOv,
    children: mdt(j$w, {
      hostThemeType: i,
      legacyScrollGutter: r
    })
  }), e[0] = i, e[1] = r, e[2] = s) : s = e[2], s;
}
function B$w(t, e, n) {
  return t !== null && t.authId === e && t.hardLimit === n.hardLimit && t.inputValue === n.inputValue;
}
function U$w(t) {
  const e = rsc(3),
    n = Krc();
  let i;
  return e[0] !== t || e[1] !== n ? (i = mdt(COv, {
    ...t,
    showsCreditsSection: n
  }), e[0] = t, e[1] = n, e[2] = i) : i = e[2], i;
}