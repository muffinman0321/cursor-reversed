function V0T(t) {
  const e = q0T(62),
    {
      canClosePr: n,
      canEditTitle: i,
      canLinkPr: r,
      canReopenPr: s,
      canUnlinkPr: o,
      editPrTitleShortcut: a,
      isSavingPullRequestTitle: l,
      knownPrUrl: c,
      onBeginEditTitle: u,
      onClosePr: d,
      onCopyPrUrl: h,
      onLinkPr: p,
      onReopenPr: f,
      onUnlinkPr: g,
      onViewOnWeb: _
    } = t,
    {
      editorPanelAnalytics: b,
      onOpenDiffFind: y,
      onRefreshDiffs: S,
      areAllDiffsCollapsed: k,
      onToggleAllDiffs: w,
      refreshDiffShortcut: T,
      toggleAllDiffsLabel: I,
      toggleAllDiffsShortcut: A
    } = _Hi(),
    [P, M] = z0T(!0);
  let N;
  e[0] !== b ? (N = de => {
    de && (M(!0), TBn(b, {
      menuKind: "header_kebab"
    }));
  }, e[0] = b, e[1] = N) : N = e[1];
  const O = N;
  let U;
  e[2] !== y ? (U = () => {
    M(!1), y();
  }, e[2] = y, e[3] = U) : U = e[3];
  const j = U;
  let $;
  e[4] !== b || e[5] !== S ? ($ = () => {
    wN(b, {
      controlGroup: "kebab_menu",
      actionSource: "menu_item",
      action: "refresh_changes"
    }), S();
  }, e[4] = b, e[5] = S, e[6] = $) : $ = e[6];
  const H = $;
  let W;
  e[7] !== b || e[8] !== h ? (W = () => {
    wN(b, {
      controlGroup: "kebab_menu",
      actionSource: "menu_item",
      action: "copy_url"
    }), h();
  }, e[7] = b, e[8] = h, e[9] = W) : W = e[9];
  const z = W;
  let K;
  e[10] !== k || e[11] !== b || e[12] !== w || e[13] !== I ? (K = () => {
    !I || !w || (wN(b, {
      controlGroup: "kebab_menu",
      actionSource: "menu_item",
      action: k ? "expand_all_files" : "collapse_all_files"
    }), w());
  }, e[10] = k, e[11] = b, e[12] = w, e[13] = I, e[14] = K) : K = e[14];
  const G = K;
  let Y;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (Y = WEe(mn.Trigger, {
    children: WEe(co, {
      "aria-label": "Editor Options",
      icon: "ellipsis",
      size: "md",
      iconSize: "base"
    })
  }), e[15] = Y) : Y = e[15];
  let Q;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (Q = WEe(Ekc, {
    showAutoSave: !1,
    showDiffIgnoreWhitespace: !0,
    showDiffViewMode: !0,
    showDiffWordWrap: !0,
    showEditingPreferences: !1,
    showFormatOnSave: !1,
    showLineNumbers: !1,
    showWordWrap: !1
  }), e[16] = Q) : Q = e[16];
  let X;
  e[17] !== G || e[18] !== w || e[19] !== I || e[20] !== A ? (X = I && w && WEe(mn.Item, {
    onSelect: G,
    trailing: A,
    children: I
  }), e[17] = G, e[18] = w, e[19] = I, e[20] = A, e[21] = X) : X = e[21];
  let ee;
  e[22] !== j ? (ee = WEe(mn.Item, {
    onSelect: j,
    children: "Find in Diff"
  }), e[22] = j, e[23] = ee) : ee = e[23];
  let te;
  e[24] !== H || e[25] !== T ? (te = WEe(mn.Item, {
    onSelect: H,
    trailing: T,
    children: "Refresh Changes"
  }), e[24] = H, e[25] = T, e[26] = te) : te = e[26];
  let ie;
  e[27] !== c || e[28] !== _ ? (ie = c && WEe(mn.Item, {
    onSelect: _,
    children: "View on Web"
  }), e[27] = c, e[28] = _, e[29] = ie) : ie = e[29];
  let re;
  e[30] !== z || e[31] !== c ? (re = c && WEe(mn.Item, {
    onSelect: z,
    children: "Copy URL"
  }), e[30] = z, e[31] = c, e[32] = re) : re = e[32];
  let se;
  e[33] !== i || e[34] !== a || e[35] !== l || e[36] !== c || e[37] !== u ? (se = c && WEe(mn.Item, {
    disabled: l || !i,
    onSelect: u,
    trailing: a,
    children: "Edit Title"
  }), e[33] = i, e[34] = a, e[35] = l, e[36] = c, e[37] = u, e[38] = se) : se = e[38];
  let oe;
  e[39] !== te || e[40] !== ie || e[41] !== re || e[42] !== se || e[43] !== X || e[44] !== ee ? (oe = HUs(mn.Section, {
    children: [X, ee, te, ie, re, se]
  }), e[39] = te, e[40] = ie, e[41] = re, e[42] = se, e[43] = X, e[44] = ee, e[45] = oe) : oe = e[45];
  let le;
  e[46] !== n || e[47] !== r || e[48] !== s || e[49] !== o || e[50] !== d || e[51] !== p || e[52] !== f || e[53] !== g ? (le = (n || s || o || r) && HUs(mn.Section, {
    children: [n && WEe(mn.Item, {
      onSelect: d,
      children: "Close PR"
    }), s && WEe(mn.Item, {
      onSelect: f,
      children: "Reopen PR"
    }), o && WEe(mn.Item, {
      onSelect: g,
      children: "Unlink PR"
    }), r && WEe(mn.Item, {
      onSelect: p,
      children: "Link PR"
    })]
  }), e[46] = n, e[47] = r, e[48] = s, e[49] = o, e[50] = d, e[51] = p, e[52] = f, e[53] = g, e[54] = le) : le = e[54];
  let ce;
  e[55] !== oe || e[56] !== le ? (ce = HUs(mn.Content, {
    "aria-label": "Editor Options",
    maxWidth: kI,
    minWidth: GM,
    children: [Q, oe, le]
  }), e[55] = oe, e[56] = le, e[57] = ce) : ce = e[57];
  let ae;
  return e[58] !== O || e[59] !== P || e[60] !== ce ? (ae = HUs(mn, {
    onOpenChange: O,
    returnFocusOnSelect: P,
    children: [Y, ce]
  }), e[58] = O, e[59] = P, e[60] = ce, e[61] = ae) : ae = e[61], ae;
}
var K0T = L({
  "pr-tab-header-menu.react.js"() {
    "use strict";

    E(), Rt(), Xx(), Akc(), L7e(), bHi();
  }
});
function Y0T(t) {
  const e = t.prStateTitle?.trim() || t.lifecycleTitle?.trim() || t.tabPrTitle?.trim();
  return e || (t.isPrStateLoading ? void 0 : "Pull Request");
}
function X0T(t) {
  if (t.lifecycle.kind === "known" || t.lifecycle.kind === "stale") return t.lifecycle.status;
  switch (t.tabPrStatusIcon) {
    case "git-pull-request":
      return "open";
    case "git-merge":
      return "merged";
    case "git-pull-request-closed":
      return "closed";
    case "git-pull-request-draft":
      return "draft";
    case "git-branch":
      return t.hasKnownPr ? void 0 : "branch";
    case void 0:
      return;
    default:
      return t.tabPrStatusIcon;
  }
}
function Q0T(t) {
  return t.kind === "known" || t.kind === "stale" ? t.title : void 0;
}
var Z0T = L({
  "pr-tab-loading.js"() {
    "use strict";

    E();
  }
});
import { c as TRc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as WUs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function J0T() {
  const t = TRc(2);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = pi("diff-tab-header-branch__badge", "glass-6w0ztc glass-1uhom3u glass-3lc368 glass-176vbx1 glass-1sbju2s glass-4hg4is glass-a4qsjk"), t[0] = e) : e = t[0];
  let n;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = WUs(DD, {
    "aria-hidden": !0,
    className: e,
    size: "sm",
    variant: "filled",
    children: WUs("span", {
      className: "glass-lshs6z",
      children: "Open"
    })
  }), t[1] = n) : n = t[1], n;
}
function ewT() {
  const t = TRc(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = WUs("span", {
    "aria-hidden": !0,
    className: "glass-1rg5ohu glass-qcqck4 glass-1e1y6u3 glass-176vbx1 glass-1sbju2s glass-4hg4is glass-a4qsjk glass-lxlvht glass-11njtxf",
    style: {
      width: "16ch"
    }
  }), t[0] = e) : e = t[0], e;
}
function $4_() {
  const t = TRc(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = WUs("span", {
    "aria-hidden": !0,
    className: "glass-1rg5ohu glass-qcqck4 glass-1e1y6u3 glass-176vbx1 glass-1sbju2s glass-4hg4is glass-a4qsjk glass-lxlvht glass-11njtxf",
    style: {
      width: "1.25em",
      minWidth: "1.25em"
    }
  }), t[0] = e) : e = t[0], e;
}
var ERc = L({
  "pr-tab-skeletons.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as twT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as H4_, jsxs as nwT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EHi(t) {
  const e = twT(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = nwT("span", {
    className: "glass-wz0xwf glass-6s0dn4 glass-619ttb",
    children: [H4_("span", {
      "aria-hidden": !0,
      className: "glass-175mniq glass-1yl5bsf glass-lshs6z glass-47corl",
      children: n
    }), H4_("span", {
      className: "glass-175mniq glass-20ajya",
      children: n
    })]
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var iwT = L({
  "diff-tab-view-tab-label.react.js"() {
    "use strict";

    E();
  }
});
function W4_(t) {
  return (t.pendingCount ?? 0) > 0 ? !0 : (t.checks ?? IRc).some(e => e.status === "running" || e.status === "queued" || e.status === "pending");
}
function G4_(t) {
  const {
      isLoading: e,
      checkStatus: n
    } = t,
    i = (n?.successCount ?? 0) > 0,
    r = (n?.neutralCount ?? 0) > 0,
    s = (n?.skippedCount ?? 0) > 0,
    o = n?.checks?.some(a => a.status === "cancelled") ?? !1;
  return e && !n ? {
    label: aDt,
    indicator: "spinner"
  } : n && (n.totalCount ?? 0) > 0 ? (n.failureCount ?? 0) > 0 ? {
    label: GUs,
    indicator: "failure"
  } : W4_(n) ? {
    label: aDt,
    indicator: "progress"
  } : o && !i && !r ? {
    label: aDt,
    indicator: "cancelled"
  } : i ? {
    label: qUs,
    indicator: "success"
  } : r ? {
    label: aDt,
    indicator: "neutral"
  } : s ? {
    label: aDt,
    indicator: "skipped"
  } : {
    label: aDt,
    indicator: "cancelled"
  } : {
    label: aDt,
    indicator: null
  };
}
function rwT(t) {
  if (!t || (t.totalCount ?? 0) <= 0) return;
  const n = `${(t.successCount ?? 0) + (t.neutralCount ?? 0) + (t.skippedCount ?? 0)}/${t.totalCount}`;
  return (t.failureCount ?? 0) === 0 && W4_(t) ? `${n} Running` : n;
}
function swT(t, e) {
  return e === void 0 ? t : `${t} ${e}`;
}
function owT(t) {
  if (!t || (t.totalCount ?? 0) <= 0) return [];
  const e = t.failureCount ?? 0,
    n = t.successCount ?? 0,
    i = t.neutralCount ?? 0,
    r = t.skippedCount ?? 0;
  let s = 0,
    o = 0,
    a = 0;
  const l = t.checks ?? IRc;
  if (l.length > 0) {
    for (const h of l) h.status === "running" ? s++ : h.status === "queued" || h.status === "pending" ? o++ : h.status === "cancelled" && a++;
    const d = e + n + i + r + s + o + a;
    d < (t.totalCount ?? 0) && (o += (t.totalCount ?? 0) - d);
  } else o = t.pendingCount ?? 0;
  const c = [],
    u = (d, h, p) => {
      p > 0 && c.push({
        id: d,
        label: h,
        count: p
      });
    };
  return u("failure", "failing", e), u("neutral", "neutral", i), u("queued", "pending", o), u("skipped", "skipped", r), u("success", "successful", n), u("running", "running", s), u("cancelled", "canceled", a), c;
}
function awT(t) {
  if (t.length === 0) return "";
  if (t.length === 1) {
    const i = t[0],
      r = i.count === 1 ? "check" : "checks";
    return `${i.count} ${i.label} ${r}`;
  }
  const e = t.slice(0, -1).map(i => `${i.count} ${i.label}`),
    n = t[t.length - 1];
  return `${e.join(", ")}, ${n.count} ${n.label} checks`;
}
function lwT(t) {
  if (t.isLoading && !t.checkStatus) return {
    title: "Loading Checks"
  };
  const e = owT(t.checkStatus),
    n = awT(e);
  if (n.length === 0) return;
  const i = t.checkStatus?.failureCount ?? 0,
    r = t.checkStatus?.pendingCount ?? 0,
    {
      label: s
    } = G4_(t);
  let o;
  return i > 0 && r > 0 ? o = "Checks Awaiting Conflict Resolution" : s === qUs ? o = qUs : s === GUs ? o = GUs : r > 0 || e.some(a => a.id === "running") ? o = "Checks In Progress" : o = s, {
    title: o,
    subtitle: n
  };
}
var aDt,
  GUs,
  qUs,
  IRc,
  q4_ = L({
    "glass-pr-checks-tab-chrome.js"() {
      "use strict";

      E(), aDt = "Checks", GUs = "Checks Failed", qUs = "All Checks Passed", IRc = [];
    }
  });
import { c as cwT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as IHi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xRc(t) {
  const e = cwT(37),
    {
      checkStatus: n,
      size: i
    } = t,
    r = i === void 0 ? 12 : i,
    s = n.totalCount ?? 0,
    o = n.failureCount ?? 0,
    a = n.successCount ?? 0;
  let l = 0,
    c = 0;
  const u = n.checks ?? [];
  if (u.length > 0) {
    for (const G of u) G.status === "running" ? l++ : (G.status === "queued" || G.status === "pending") && c++;
    const K = o + a + l + c;
    K < s && (c = c + (s - K));
  } else {
    const K = n.pendingCount ?? 0;
    l = n.runningCount ?? 0, c = n.queuedCount ?? 0;
    const G = K - l - c;
    G > 0 && (c = c + G);
  }
  if (s === 0) {
    let K;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (K = {
      0: {
        className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-l56j7k glass-1d74i34 glass-ncpac4"
      },
      1: {
        className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-l56j7k glass-1m1144u glass-6anfts"
      }
    }, e[0] = K) : K = e[0];
    const G = K[(r === 24) << 0];
    let Y;
    return e[1] !== G ? (Y = IHi("span", {
      ...G
    }), e[1] = G, e[2] = Y) : Y = e[2], Y;
  }
  const d = r + 2,
    h = 2 * Math.PI * 6;
  let p;
  e[3] !== o ? (p = {
    kind: "failure",
    count: o
  }, e[3] = o, e[4] = p) : p = e[4];
  let f;
  e[5] !== a ? (f = {
    kind: "success",
    count: a
  }, e[5] = a, e[6] = f) : f = e[6];
  let g;
  e[7] !== l ? (g = {
    kind: "running",
    count: l
  }, e[7] = l, e[8] = g) : g = e[8];
  let _;
  e[9] !== c ? (_ = {
    kind: "queued",
    count: c
  }, e[9] = c, e[10] = _) : _ = e[10];
  let b;
  e[11] !== p || e[12] !== f || e[13] !== g || e[14] !== _ ? (b = [p, f, g, _].filter(uwT), e[11] = p, e[12] = f, e[13] = g, e[14] = _, e[15] = b) : b = e[15];
  const y = b;
  if (y.length === 0) {
    let K;
    e[16] === Symbol.for("react.memo_cache_sentinel") ? (K = {
      0: {
        className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-l56j7k glass-1d74i34 glass-ncpac4"
      },
      1: {
        className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-l56j7k glass-1m1144u glass-6anfts"
      }
    }, e[16] = K) : K = e[16];
    const G = K[(r === 24) << 0];
    let Y;
    return e[17] !== G ? (Y = IHi("span", {
      ...G
    }), e[17] = G, e[18] = Y) : Y = e[18], Y;
  }
  const S = Math.max(2, y.length),
    k = S > 1 ? Math.min(3, h / S * .2) : 0,
    w = (h - 2.5 * y.length) / y.length,
    T = Math.max(0, Math.min(Math.max(3, k), w)),
    I = T * y.length,
    A = Math.max(0, h - I),
    P = Math.min(2.5, A / y.length),
    M = Math.max(0, A - P * y.length),
    N = T > 0 ? "round" : "butt";
  let O;
  if (e[19] !== A || e[20] !== T || e[21] !== y || e[22] !== P || e[23] !== M || e[24] !== s) {
    O = [];
    let K = T / 2;
    for (const G of y) {
      const Y = s > 0 ? P + M * G.count / s : A;
      O.push({
        kind: G.kind,
        length: Y,
        offset: K
      }), K = K + (Y + T);
    }
    e[19] = A, e[20] = T, e[21] = y, e[22] = P, e[23] = M, e[24] = s, e[25] = O;
  } else O = e[25];
  const U = `${a} passed, ${o} failed, ${l} running, ${c} queued`;
  let j;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (j = {
    0: {
      className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-l56j7k glass-b3r6kr glass-1d74i34 glass-ncpac4"
    },
    1: {
      className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-l56j7k glass-b3r6kr glass-1m1144u glass-6anfts"
    }
  }, e[26] = j) : j = e[26];
  const $ = j[(r === 24) << 0];
  let H;
  e[27] !== O || e[28] !== N ? (H = O.map((K, G) => IHi("circle", {
    cx: "8",
    cy: "8",
    r: 6,
    strokeWidth: 2,
    strokeDasharray: `${K.length} ${h - K.length}`,
    strokeDashoffset: -K.offset,
    strokeLinecap: N,
    fill: "none",
    ...Ma(VBn.ringCircle, z4_[K.kind])
  }, G)), e[27] = O, e[28] = N, e[29] = H) : H = e[29];
  let W;
  e[30] !== d || e[31] !== H ? (W = IHi("svg", {
    fill: "none",
    height: d,
    viewBox: "0 0 16 16",
    width: d,
    className: "glass-2lah0s",
    children: H
  }), e[30] = d, e[31] = H, e[32] = W) : W = e[32];
  let z;
  return e[33] !== W || e[34] !== U || e[35] !== $ ? (z = IHi("span", {
    "aria-label": U,
    role: "img",
    ...$,
    children: W
  }), e[33] = W, e[34] = U, e[35] = $, e[36] = z) : z = e[36], z;
}
function uwT(t) {
  return t.count > 0;
}
var VBn,
  z4_,
  ARc = L({
    "ci-checks-ring.react.js"() {
      "use strict";

      E(), nf(), VBn = {
        ringCircle: {
          k3aq6I: "glass-9tu13d",
          k3nNDw: "glass-1g0ag68",
          $$css: !0
        },
        failureStroke: {
          kjVXCG: "glass-102fs0m",
          $$css: !0
        },
        successStroke: {
          kjVXCG: "glass-1vig8v3",
          $$css: !0
        },
        runningStroke: {
          kjVXCG: "glass-1j1pp3j",
          $$css: !0
        },
        queuedStroke: {
          kjVXCG: "glass-175q4b7",
          $$css: !0
        }
      }, z4_ = {
        failure: VBn.failureStroke,
        queued: VBn.queuedStroke,
        running: VBn.runningStroke,
        success: VBn.successStroke
      };
    }
  });
import { c as dwT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Wce } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hwT(t) {
  const e = dwT(9),
    {
      indicator: n,
      checkStatus: i
    } = t;
  switch (n) {
    case null:
      return null;
    case "spinner":
      {
        let r;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Wce("span", {
          "data-status": "loading",
          className: "glass-6s0dn4 glass-78zum5 glass-4b2ntj",
          children: Wce(Ig, {
            indeterminate: !0,
            size: "xs",
            variant: "ring"
          })
        }), e[0] = r) : r = e[0], r;
      }
    case "progress":
      {
        if (i === void 0) {
          let s;
          return e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = Wce("span", {
            "data-status": "loading",
            className: "glass-6s0dn4 glass-78zum5 glass-4b2ntj",
            children: Wce(Ig, {
              indeterminate: !0,
              size: "xs",
              variant: "ring"
            })
          }), e[1] = s) : s = e[1], s;
        }
        let r;
        return e[2] !== i ? (r = Wce("span", {
          "data-status": "progress",
          className: "glass-6s0dn4 glass-78zum5",
          children: Wce(xRc, {
            checkStatus: i,
            size: 12
          })
        }), e[2] = i, e[3] = r) : r = e[3], r;
      }
    case "failure":
      {
        let r;
        return e[4] === Symbol.for("react.memo_cache_sentinel") ? (r = Wce("span", {
          "data-status": "failure",
          className: "glass-6s0dn4 glass-78zum5 glass-1jh5svw",
          children: Wce($t, {
            name: "x",
            size: "sm"
          })
        }), e[4] = r) : r = e[4], r;
      }
    case "success":
      {
        let r;
        return e[5] === Symbol.for("react.memo_cache_sentinel") ? (r = Wce("span", {
          "data-status": "success",
          className: "glass-6s0dn4 glass-78zum5 glass-1w5rjie",
          children: Wce($t, {
            name: "check",
            size: "sm"
          })
        }), e[5] = r) : r = e[5], r;
      }
    case "cancelled":
      {
        let r;
        return e[6] === Symbol.for("react.memo_cache_sentinel") ? (r = Wce("span", {
          "data-status": "cancelled",
          className: "glass-6s0dn4 glass-78zum5 glass-4b2ntj",
          children: Wce($t, {
            name: "x-circle",
            size: "sm"
          })
        }), e[6] = r) : r = e[6], r;
      }
    case "neutral":
      {
        let r;
        return e[7] === Symbol.for("react.memo_cache_sentinel") ? (r = Wce("span", {
          "data-status": "neutral",
          className: "glass-6s0dn4 glass-78zum5 glass-4b2ntj",
          children: Wce($t, {
            name: "minus",
            size: "sm"
          })
        }), e[7] = r) : r = e[7], r;
      }
    case "skipped":
      {
        let r;
        return e[8] === Symbol.for("react.memo_cache_sentinel") ? (r = Wce("span", {
          "data-status": "skipped",
          className: "glass-6s0dn4 glass-78zum5 glass-4b2ntj",
          children: Wce($t, {
            name: "minus-circle",
            size: "sm"
          })
        }), e[8] = r) : r = e[8], r;
      }
    default:
      {
        const r = n;
        throw new Error(`Unexpected checks tab indicator: ${String(r)}`);
      }
  }
}
var pwT = L({
  "glass-pr-checks-tab-leading-chrome.react.js"() {
    "use strict";

    E(), Rt(), ARc();
  }
});
import { c as mwT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as fwT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function RRc(t) {
  const e = mwT(8),
    {
      ariaLabel: n,
      children: i,
      content: r,
      disabled: s,
      openDelay: o,
      surfaceStyle: a,
      width: l
    } = t,
    c = l === void 0 ? "max-content" : l;
  let u;
  return e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a || e[6] !== c ? (u = fwT(vB, {
    "aria-label": n,
    content: r,
    disabled: s,
    maxHeight: "min(70dvh, 560px)",
    openDelay: o,
    placement: "bottom",
    scrollbarVisibility: "hover",
    surfaceStyle: a,
    width: c,
    children: i
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = c, e[7] = u) : u = e[7], u;
}
var PRc = L({
  "glass-pr-subtab-tooltip.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as gwT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as xHi, jsxs as V4_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vwT(t) {
  const e = gwT(18),
    {
      checkStatus: n,
      isLoading: i,
      children: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i ? (s = lwT({
    isLoading: i,
    checkStatus: n
  }), e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  if (o === void 0) return r;
  let a;
  e[3] !== n ? (a = n ? xHi("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1c4vz4f glass-2lah0s glass-dl72j9",
    children: xHi(xRc, {
      checkStatus: n,
      size: 24
    })
  }) : null, e[3] = n, e[4] = a) : a = e[4];
  let l;
  e[5] !== o.title ? (l = xHi(Jt, {
    size: "sm",
    weight: "regular",
    color: "primary",
    children: o.title
  }), e[5] = o.title, e[6] = l) : l = e[6];
  let c;
  e[7] !== o.subtitle ? (c = o.subtitle !== void 0 ? xHi(Jt, {
    size: "sm",
    weight: "regular",
    color: "tertiary",
    children: o.subtitle
  }) : null, e[7] = o.subtitle, e[8] = c) : c = e[8];
  let u;
  e[9] !== l || e[10] !== c ? (u = V4_("div", {
    className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-euugli",
    children: [l, c]
  }), e[9] = l, e[10] = c, e[11] = u) : u = e[11];
  let d;
  e[12] !== a || e[13] !== u ? (d = V4_("div", {
    "data-component": "glass-pr-checks-tab-tooltip",
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-uxw1ft glass-euugli",
    children: [a, u]
  }), e[12] = a, e[13] = u, e[14] = d) : d = e[14];
  let h;
  return e[15] !== r || e[16] !== d ? (h = xHi(RRc, {
    ariaLabel: "Pull request checks",
    content: d,
    surfaceStyle: K4_.tooltipSurface,
    children: r
  }), e[15] = r, e[16] = d, e[17] = h) : h = e[17], h;
}
var K4_,
  _wT = L({
    "glass-pr-checks-tab-tooltip.react.js"() {
      "use strict";

      E(), Rt(), ARc(), q4_(), PRc(), K4_ = {
        tooltipSurface: {
          ks0D6T: "glass-1x1rfll",
          $$css: !0
        }
      };
    }
  });
import { c as MRc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as OU, jsxs as KBn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bwT(t) {
  return t.reviewerRowCount === 0 && t.unresolvedCommentCount === 0;
}
function ywT(t) {
  const e = MRc(34),
    {
      reviewers: n,
      requestedReviewers: i,
      codeownerHandles: r,
      authorLogin: s,
      prUrl: o,
      unresolvedComments: a,
      children: l
    } = t;
  let c, u, d, h, p, f, g, _, b, y;
  if (e[0] !== s || e[1] !== r || e[2] !== o || e[3] !== i || e[4] !== n || e[5] !== a) {
    d = wwT({
      reviewers: n,
      requestedReviewers: i,
      codeownerHandles: r,
      authorLogin: s,
      prUrl: o
    });
    let T;
    e[16] !== a ? (T = a ?? [], e[16] = a, e[17] = T) : T = e[17], y = T;
    const I = y.length;
    u = I > 0;
    const A = bwT({
      reviewerRowCount: d.length,
      unresolvedCommentCount: I
    });
    c = RRc, g = "Pull request reviews", _ = A, b = X4_, h = "glass-pr-reviews-tab-tooltip", p = "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli", f = d.length > 0 && KBn("section", {
      className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
      children: [OU("div", {
        className: "glass-euugli",
        children: OU(Jt, {
          color: "primary",
          size: "sm",
          weight: "regular",
          children: TwT(d)
        })
      }), OU("ul", {
        className: "glass-78zum5 glass-dt5ytf glass-e8uvvx glass-1ghz6dp glass-1717udv glass-pkkfsy glass-euugli",
        children: d.map(kwT)
      })]
    }), e[0] = s, e[1] = r, e[2] = o, e[3] = i, e[4] = n, e[5] = a, e[6] = c, e[7] = u, e[8] = d, e[9] = h, e[10] = p, e[11] = f, e[12] = g, e[13] = _, e[14] = b, e[15] = y;
  } else c = e[6], u = e[7], d = e[8], h = e[9], p = e[10], f = e[11], g = e[12], _ = e[13], b = e[14], y = e[15];
  let S;
  e[18] !== u || e[19] !== d || e[20] !== y ? (S = u && KBn("section", {
    ...{
      0: {
        className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli"
      },
      1: {
        className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli glass-1e66mq1"
      }
    }[(d.length > 0) << 0],
    children: [OU("div", {
      className: "glass-euugli",
      children: OU(Jt, {
        color: "primary",
        size: "sm",
        weight: "regular",
        children: "Unresolved Comments"
      })
    }), OU("ul", {
      className: "glass-78zum5 glass-dt5ytf glass-e8uvvx glass-1ghz6dp glass-1717udv glass-pkkfsy glass-euugli",
      children: y.map(SwT)
    })]
  }), e[18] = u, e[19] = d, e[20] = y, e[21] = S) : S = e[21];
  let k;
  e[22] !== h || e[23] !== p || e[24] !== f || e[25] !== S ? (k = KBn("div", {
    "data-component": h,
    className: p,
    children: [f, S]
  }), e[22] = h, e[23] = p, e[24] = f, e[25] = S, e[26] = k) : k = e[26];
  let w;
  return e[27] !== c || e[28] !== l || e[29] !== g || e[30] !== _ || e[31] !== b || e[32] !== k ? (w = OU(c, {
    ariaLabel: g,
    disabled: _,
    width: b,
    content: k,
    children: l
  }), e[27] = c, e[28] = l, e[29] = g, e[30] = _, e[31] = b, e[32] = k, e[33] = w) : w = e[33], w;
}
function SwT(t) {
  const e = j7e({
    login: t.authorLogin,
    name: t.authorName
  });
  return KBn("li", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli",
    children: [OU(rG, {
      alt: e,
      fallback: e.slice(0, 1).toUpperCase(),
      size: "sm",
      src: t.avatarUrl
    }), OU("span", {
      title: t.authorLogin,
      className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1wm8ruf glass-spwq11 glass-19aaqeu",
      children: e
    }), KBn("span", {
      "aria-label": `${t.resolvedCount} of ${t.totalCount} comments resolved`,
      className: "glass-2lah0s glass-1wm8ruf glass-4b2ntj glass-ss6m8b glass-17v7654",
      title: `${t.resolvedCount} of ${t.totalCount} comments resolved`,
      children: [t.resolvedCount, "/", t.totalCount]
    })]
  }, t.authorLogin);
}
function kwT(t) {
  return KBn("li", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli",
    children: [OU(rG, {
      alt: t.displayName,
      fallback: t.displayName.slice(0, 1).toUpperCase(),
      size: "sm",
      src: t.avatarUrl
    }), OU("span", {
      title: t.tooltipName,
      className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1wm8ruf glass-spwq11 glass-19aaqeu",
      children: t.displayName
    }), t.outcome && OU(EwT, {
      outcome: t.outcome
    }), t.isCodeowner && OU(IwT, {
      afterOutcome: !!t.outcome
    })]
  }, t.key);
}
function wwT({
  reviewers: t,
  requestedReviewers: e,
  codeownerHandles: n,
  authorLogin: i,
  prUrl: r
}) {
  const s = new Map();
  for (const h of t) h.login && Y4_(h.state) !== void 0 && s.set(h.login, h);
  const o = new Set(),
    a = h => {
      const p = h?.trim().toLowerCase();
      p && o.add(p);
    },
    l = [];
  for (const h of e) h.login && (s.has(h.login) || (a(h.login), l.push({
    key: `pending:${h.login}`,
    displayName: h.name?.trim() || h.login,
    tooltipName: h.kind === "TEAM" ? `${h.login} (team)` : void 0,
    avatarUrl: h.avatarUrl,
    outcome: "pending",
    isCodeowner: I3_(h.login, n)
  })));
  const c = [];
  for (const h of t) {
    if (!h.login) continue;
    const p = Y4_(h.state);
    p !== void 0 && (a(h.login), c.push({
      key: `completed:${h.login}`,
      displayName: h.name?.trim() || h.login,
      tooltipName: void 0,
      avatarUrl: h.avatarUrl,
      outcome: p,
      isCodeowner: I3_(h.login, n)
    }));
  }
  const u = i?.trim().toLowerCase(),
    d = [];
  if (n && n.size > 0) for (const h of n) o.has(h) || u && h === u || d.push(CwT(h, r));
  return [...c.filter(h => h.outcome === "approved"), ...l, ...c.filter(h => h.outcome === "changes_requested"), ...d, ...c.filter(h => h.outcome === "commented")];
}
function CwT(t, e) {
  const n = t.includes("/"),
    i = `@${t}`;
  return {
    key: `codeowner:${t}`,
    displayName: t,
    tooltipName: n ? `${t} (team)` : void 0,
    avatarUrl: jD_(i, e),
    outcome: void 0,
    isCodeowner: !0
  };
}
function Y4_(t) {
  switch (t?.toUpperCase()) {
    case "APPROVED":
      return "approved";
    case "CHANGES_REQUESTED":
      return "changes_requested";
    case "COMMENTED":
      return "commented";
    case "DISMISSED":
      return;
    default:
      return;
  }
}
function TwT(t) {
  const e = t.filter(i => i.outcome !== void 0);
  return e.length === 0 ? "Code Owners" : e.every(i => i.outcome === "pending") ? "Pending Reviews" : "Reviews";
}
function EwT(t) {
  const e = MRc(4),
    {
      outcome: n
    } = t;
  switch (n) {
    case "pending":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = OU("span", {
          "aria-label": "Pending",
          "data-outcome": "pending",
          className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm glass-n3f2na",
          children: OU("span", {
            "aria-hidden": !0,
            className: "glass-1rg5ohu glass-1ftt334 glass-1ycjhwn glass-1i4c3av glass-twfq29"
          })
        }), e[0] = i) : i = e[0], i;
      }
    case "approved":
      {
        let i;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = OU("span", {
          "aria-label": "Approved",
          "data-outcome": "approved",
          className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm glass-1w5rjie",
          children: OU($t, {
            name: "check",
            size: 12
          })
        }), e[1] = i) : i = e[1], i;
      }
    case "changes_requested":
      {
        let i;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = OU("span", {
          "aria-label": "Changes requested",
          "data-outcome": "changes_requested",
          className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm glass-1jh5svw",
          children: OU($t, {
            name: "x",
            size: 12
          })
        }), e[2] = i) : i = e[2], i;
      }
    case "commented":
      {
        let i;
        return e[3] === Symbol.for("react.memo_cache_sentinel") ? (i = OU("span", {
          "aria-label": "Commented",
          "data-outcome": "commented",
          className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm glass-4b2ntj",
          children: OU($t, {
            name: "chat-bubble",
            size: 12
          })
        }), e[3] = i) : i = e[3], i;
      }
  }
}
function IwT(t) {
  const e = MRc(4),
    {
      afterOutcome: n
    } = t,
    i = n === void 0 ? !1 : n;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm glass-4b2ntj"
    },
    1: {
      className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm glass-4b2ntj glass-1orldvo"
    }
  }, e[0] = r) : r = e[0];
  const s = r[!!i << 0];
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = OU($t, {
    name: "shield-check",
    size: 12
  }), e[1] = o) : o = e[1];
  let a;
  return e[2] !== s ? (a = OU("span", {
    "aria-label": "Code owner",
    title: "Code owner",
    ...s,
    children: o
  }), e[2] = s, e[3] = a) : a = e[3], a;
}
var X4_,
  xwT = L({
    "glass-pr-reviews-tab-tooltip.react.js"() {
      "use strict";

      E(), Rt(), PRc(), WD_(), CXe(), jIc(), X4_ = 240;
    }
  });
import { c as zUs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as AwT, useRef as RwT, useState as PwT } from "./react-runtime/react/esm-index-production.js";
import { jsx as q7e, jsxs as YBn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function MwT(t) {
  const e = zUs(5),
    {
      children: n,
      diffs: i
    } = t;
  if (i.length === 0) return n;
  let r;
  e[0] !== i ? (r = () => q7e(DwT, {
    diffs: i
  }), e[0] = i, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n || e[3] !== r ? (s = q7e(RRc, {
    ariaLabel: "Changed files",
    content: r,
    surfaceStyle: Z4_.tooltipSurface,
    children: n
  }), e[2] = n, e[3] = r, e[4] = s) : s = e[4], s;
}
function DwT(t) {
  const e = zUs(17),
    {
      diffs: n
    } = t;
  let i, r, s, o, a;
  if (e[0] !== n) {
    const d = n.slice(0, Q4_);
    i = n.length - d.length, o = "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-dzyupr glass-rr3qkc glass-euugli", e[6] === Symbol.for("react.memo_cache_sentinel") ? (a = q7e("div", {
      className: "glass-euugli glass-1wd3ewq glass-1wm8ruf glass-spwq11",
      children: "Changed Files"
    }), e[6] = a) : a = e[6], r = "glass-78zum5 glass-dt5ytf glass-pkkfsy", s = d.map(NwT), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a;
  } else i = e[1], r = e[2], s = e[3], o = e[4], a = e[5];
  let l;
  e[7] !== r || e[8] !== s ? (l = q7e("div", {
    className: r,
    children: s
  }), e[7] = r, e[8] = s, e[9] = l) : l = e[9];
  let c;
  e[10] !== i ? (c = i > 0 ? YBn("div", {
    className: "glass-4b2ntj glass-1wm8ruf glass-spwq11",
    children: ["+", i, " more file", i === 1 ? "" : "s"]
  }) : null, e[10] = i, e[11] = c) : c = e[11];
  let u;
  return e[12] !== o || e[13] !== a || e[14] !== l || e[15] !== c ? (u = YBn("div", {
    className: o,
    children: [a, l, c]
  }), e[12] = o, e[13] = a, e[14] = l, e[15] = c, e[16] = u) : u = e[16], u;
}
function NwT(t) {
  const e = t.fullPath || t.path,
    n = t.status === "renamed" && t.renamedFromPath ? `${t.renamedFromPath} -> ${e}` : e;
  return YBn("div", {
    className: "glass-rvj5dj glass-yftypr glass-6s0dn4 glass-lg1q0c glass-17wnvr4",
    children: [q7e("span", {
      "aria-hidden": !0,
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-4b2ntj",
      children: q7e(I4, {
        name: e,
        size: "xs"
      })
    }), q7e("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-h8yej3 glass-euugli",
      children: q7e(LwT, {
        path: e,
        title: n
      })
    }), q7e(OwT, {
      diff: t
    })]
  }, S3e(t));
}
function LwT(t) {
  const e = zUs(8),
    {
      path: n,
      title: i
    } = t,
    r = RwT(null),
    [s, o] = PwT();
  let a, l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = () => {
    const p = r.current;
    if (!p) return;
    const f = () => {
      const _ = getComputedStyle(p),
        b = {
          font: v0n(_),
          maxWidth: p.clientWidth
        };
      o(y => y?.font === b.font && y.maxWidth === b.maxWidth ? y : b);
    };
    if (f(), typeof ResizeObserver > "u") return;
    const g = new ResizeObserver(f);
    return g.observe(p), () => g.disconnect();
  }, l = [], e[0] = a, e[1] = l) : (a = e[0], l = e[1]), AwT(a, l);
  let c;
  e[2] !== s || e[3] !== n ? (c = s ? JTa({
    text: n,
    maxWidth: s.maxWidth,
    font: s.font
  }) : n, e[2] = s, e[3] = n, e[4] = c) : c = e[4];
  const u = c,
    d = u === n && i === n ? void 0 : i;
  let h;
  return e[5] !== u || e[6] !== d ? (h = q7e("span", {
    ref: r,
    title: d,
    className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-uxw1ft",
    children: u
  }), e[5] = u, e[6] = d, e[7] = h) : h = e[7], h;
}