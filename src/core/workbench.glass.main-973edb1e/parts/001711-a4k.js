function a4k({
  status: t,
  hasUnreadMessages: e
}) {
  if (t === "needs_attention") return "needs-attention";
  if (t === "error") return "error";
  if (e === !0) return "done-unseen";
}
var l4k = L({
  "agent-leading-status.js"() {
    "use strict";

    E();
  }
});
import { jsxs as bhf, jsx as gos } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as c4k } from "./react-runtime/react/esm-compiler-runtime-production.js";
function u4k(t) {
  const e = c4k(11),
    {
      label: n,
      rating: i,
      onRatingChange: r
    } = t;
  let s;
  e[0] !== n ? (s = bhf("span", {
    children: ["Routed to ", n]
  }), e[0] = n, e[1] = s) : s = e[1];
  const o = i ?? null;
  let a;
  e[2] !== r || e[3] !== i ? (a = u => {
    r(i === u ? void 0 : u);
  }, e[2] = r, e[3] = i, e[4] = a) : a = e[4];
  let l;
  e[5] !== o || e[6] !== a ? (l = gos(bne, {
    delay: iwn,
    children: gos("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx",
      children: gos(yw, {
        iconButtonSize: "sm",
        children: gos(Ljr, {
          feedback: {
            selectedSentiment: o,
            onSentiment: a
          },
          thumbsDownTooltipTitle: "Bad Routing",
          thumbsUpTooltipTitle: "Good Routing"
        })
      })
    })
  }), e[5] = o, e[6] = a, e[7] = l) : l = e[7];
  let c;
  return e[8] !== s || e[9] !== l ? (c = bhf("div", {
    "data-slot": "auto-routing-result-display",
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-h8yej3 cursor-ui-1pbdsak cursor-ui-1fgieo2 cursor-ui-1e4uaio cursor-ui-raizn5 cursor-ui-1u83ck7",
    children: [s, l]
  }), e[8] = s, e[9] = l, e[10] = c) : c = e[10], c;
}
var d4k = L({
  "AgentHostAutoRoutingRow.js"() {
    "use strict";

    E(), Rt();
  }
});
import { jsx as T2, jsxs as RPe, Fragment as vos } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as IVt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as _os, useEffect as h4k } from "./react-runtime/react/esm-index-production.js";
function xVt(t, e) {
  const n = [t, e.className].filter(Boolean).join(" ");
  return n === "" ? e : {
    ...e,
    className: n
  };
}
function PIi(t) {
  const e = IVt(28),
    [n, i] = _os(!1),
    r = t.showChevron ?? !0,
    s = t.open,
    o = t.loading || void 0;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = xVt("ui-collapsible solid-collapsible", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf"
  }), e[0] = a) : a = e[0];
  const l = t.open,
    c = t.onToggle;
  let u, d;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = () => i(!0), d = () => i(!1), e[1] = u, e[2] = d) : (u = e[1], d = e[2]);
  let h;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (h = xVt("ui-collapsible-header", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-jbqb8w cursor-ui-1heor9g cursor-ui-1ypdohk cursor-ui-jb2p0i cursor-ui-hwpfco cursor-ui-1vwwtox cursor-ui-dpxx8g"
  }), e[3] = h) : h = e[3];
  const p = t.loading === !0 ? "solid-collapsible-shimmer" : "";
  let f;
  e[4] !== t.loading || e[5] !== p ? (f = xVt(p, {
    0: {
      className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-6s0dn4 cursor-ui-19aaqeu cursor-ui-o1l8bm cursor-ui-2lah0s"
    },
    1: {
      className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-6s0dn4 cursor-ui-19aaqeu cursor-ui-o1l8bm cursor-ui-2lah0s cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
    }
  }[!!t.loading << 0]), e[4] = t.loading, e[5] = p, e[6] = f) : f = e[6];
  let g;
  e[7] !== t.title || e[8] !== f ? (g = T2("span", {
    ...f,
    children: t.title
  }), e[7] = t.title, e[8] = f, e[9] = g) : g = e[9];
  let _;
  e[10] !== n || e[11] !== t.open || e[12] !== r ? (_ = r && T2("span", {
    ...xVt("ui-collapsible-chevron", {
      0: {
        className: "cursor-ui-1kde42o cursor-ui-4b2ntj cursor-ui-g01cxk cursor-ui-p33vsb cursor-ui-4f0zl0 cursor-ui-1bt1wk1"
      },
      2: {
        className: "cursor-ui-1kde42o cursor-ui-p33vsb cursor-ui-1bt1wk1 cursor-ui-19aaqeu cursor-ui-1hc1fzr cursor-ui-17o9ct7"
      },
      1: {
        className: "cursor-ui-1kde42o cursor-ui-4b2ntj cursor-ui-g01cxk cursor-ui-p33vsb cursor-ui-4f0zl0 cursor-ui-1bt1wk1 cursor-ui-1iffjtl"
      },
      3: {
        className: "cursor-ui-1kde42o cursor-ui-p33vsb cursor-ui-1bt1wk1 cursor-ui-19aaqeu cursor-ui-1hc1fzr cursor-ui-17o9ct7 cursor-ui-1iffjtl"
      }
    }[!!(n || t.open) << 1 | !!t.open << 0]),
    children: T2($t, {
      "aria-hidden": !0,
      name: "chevron-right",
      size: "sm"
    })
  }), e[10] = n, e[11] = t.open, e[12] = r, e[13] = _) : _ = e[13];
  let b;
  e[14] !== t.onToggle || e[15] !== t.open || e[16] !== g || e[17] !== _ ? (b = RPe("button", {
    "aria-expanded": l,
    onClick: c,
    onMouseEnter: u,
    onMouseLeave: d,
    type: "button",
    ...h,
    children: [g, _]
  }), e[14] = t.onToggle, e[15] = t.open, e[16] = g, e[17] = _, e[18] = b) : b = e[18];
  let y;
  e[19] !== t.children || e[20] !== t.contentTypography || e[21] !== t.open ? (y = t.open && t.children !== void 0 && T2("div", {
    ...xVt("ui-collapsible-content", {
      0: {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol cursor-ui-1vdilah cursor-ui-1hc1fzr"
      },
      1: {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol cursor-ui-1vdilah cursor-ui-1hc1fzr cursor-ui-hwpfco cursor-ui-1vwwtox"
      }
    }[!!t.contentTypography << 0]),
    children: t.children
  }), e[19] = t.children, e[20] = t.contentTypography, e[21] = t.open, e[22] = y) : y = e[22];
  let S;
  return e[23] !== t.open || e[24] !== o || e[25] !== b || e[26] !== y ? (S = RPe("div", {
    "data-open": s,
    "data-expandable": "true",
    "data-loading": o,
    ...a,
    children: [b, y]
  }), e[23] = t.open, e[24] = o, e[25] = b, e[26] = y, e[27] = S) : S = e[27], S;
}
function Hsl(t) {
  const e = IVt(8),
    {
      message: n,
      tone: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "cursor-ui-78zum5 cursor-ui-167g77z cursor-ui-1y1aw1k cursor-ui-cicffo cursor-ui-wib8y2 cursor-ui-1lqa7cf cursor-ui-18hk3q6 cursor-ui-aivnq7 cursor-ui-qvbcrl cursor-ui-8slwbi cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-1muuk8f cursor-ui-1lwr8j2 cursor-ui-6nivw1 cursor-ui-102cs4x cursor-ui-k5ndsm"
    },
    1: {
      className: "cursor-ui-78zum5 cursor-ui-167g77z cursor-ui-1y1aw1k cursor-ui-cicffo cursor-ui-wib8y2 cursor-ui-1lqa7cf cursor-ui-18hk3q6 cursor-ui-aivnq7 cursor-ui-qvbcrl cursor-ui-8slwbi cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-qnmwfc cursor-ui-cf6eh4 cursor-ui-10a0z64 cursor-ui-xw8qd cursor-ui-1hq4fii"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(i === "error") << 0];
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "cursor-ui-euugli cursor-ui-1iyjqo2 cursor-ui-1vwwtox cursor-ui-18a2aav"
    },
    1: {
      className: "cursor-ui-euugli cursor-ui-1iyjqo2 cursor-ui-1vwwtox cursor-ui-jvea20"
    }
  }, e[1] = o) : o = e[1];
  const a = o[(i === "error") << 0];
  let l;
  e[2] !== n || e[3] !== a ? (l = T2("span", {
    ...a,
    children: n
  }), e[2] = n, e[3] = a, e[4] = l) : l = e[4];
  let c;
  return e[5] !== s || e[6] !== l ? (c = T2("div", {
    ...s,
    children: l
  }), e[5] = s, e[6] = l, e[7] = c) : c = e[7], c;
}
function p4k(t) {
  const e = IVt(26),
    {
      bucket: n,
      copyText: i,
      onToggle: r,
      open: s
    } = t,
    o = n.status === "warning",
    a = n.status === "error",
    l = n.warnings.length > 0 || n.error !== void 0,
    c = n.commands.length > 0 || l,
    u = n.isActive ? "solid-collapsible-shimmer" : "";
  let d;
  e[0] !== n.isActive || e[1] !== a || e[2] !== u ? (d = xVt(u, {
    0: {
      className: "cursor-ui-euugli cursor-ui-1mzt3pk cursor-ui-19aaqeu"
    },
    2: {
      className: "cursor-ui-euugli cursor-ui-1mzt3pk cursor-ui-jvea20"
    },
    1: {
      className: "cursor-ui-euugli cursor-ui-1mzt3pk cursor-ui-19aaqeu cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
    },
    3: {
      className: "cursor-ui-euugli cursor-ui-1mzt3pk cursor-ui-jvea20 cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
    }
  }[!!a << 1 | !!n.isActive << 0]), e[0] = n.isActive, e[1] = a, e[2] = u, e[3] = d) : d = e[3];
  let h;
  e[4] !== n.label || e[5] !== d ? (h = T2("span", {
    ...d,
    children: n.label
  }), e[4] = n.label, e[5] = d, e[6] = h) : h = e[6];
  let p;
  e[7] !== o ? (p = o && T2("span", {
    className: "cursor-ui-18a2aav",
    children: "with warnings"
  }), e[7] = o, e[8] = p) : p = e[8];
  let f;
  e[9] !== n.durationLabel || e[10] !== n.showDuration ? (f = n.showDuration && n.durationLabel !== void 0 && T2("span", {
    className: "cursor-ui-4b2ntj",
    children: n.durationLabel
  }), e[9] = n.durationLabel, e[10] = n.showDuration, e[11] = f) : f = e[11];
  let g;
  e[12] !== h || e[13] !== p || e[14] !== f ? (g = RPe("span", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-6s0dn4 cursor-ui-17d4w8g",
    children: [h, p, f]
  }), e[12] = h, e[13] = p, e[14] = f, e[15] = g) : g = e[15];
  const _ = g;
  let b;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (b = xVt("cloud-waterfall-row", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol cursor-ui-o1l8bm cursor-ui-1i21sxh"
  }), e[16] = b) : b = e[16];
  let y;
  return e[17] !== n.commands || e[18] !== n.error || e[19] !== n.warnings || e[20] !== i || e[21] !== c || e[22] !== r || e[23] !== s || e[24] !== _ ? (y = T2("div", {
    ...b,
    children: c ? T2(PIi, {
      onToggle: r,
      open: s,
      title: _,
      children: RPe("div", {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol",
        children: [n.error !== void 0 && T2(Hsl, {
          message: n.error.message,
          tone: "error"
        }), n.warnings.map(m4k), n.commands.length > 0 && T2(dFa, {
          commands: n.commands,
          copyText: i,
          stderrSameColorAsStdout: !0
        })]
      })
    }) : _
  }), e[17] = n.commands, e[18] = n.error, e[19] = n.warnings, e[20] = i, e[21] = c, e[22] = r, e[23] = s, e[24] = _, e[25] = y) : y = e[25], y;
}
function m4k(t) {
  return T2(Hsl, {
    message: t.message,
    tone: "warning"
  }, t.key);
}
function bos(t) {
  const e = IVt(14),
    {
      ariaLabel: n,
      children: i,
      href: r,
      onOpen: s,
      showExternalIcon: o
    } = t;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "cursor-ui-euugli cursor-ui-b3r6kr cursor-ui-lyipyv cursor-ui-uxw1ft"
  }, e[0] = a) : a = e[0];
  const l = a;
  let c;
  e[1] !== r || e[2] !== s ? (c = () => s(r), e[1] = r, e[2] = s, e[3] = c) : c = e[3];
  let u;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    ...l.style,
    textDecoration: "underline",
    textDecorationColor: "var(--cursor-stroke-secondary, var(--cursor-stroke-tertiary, var(--vscode-textLink-foreground)))",
    textUnderlineOffset: "2px"
  }, e[4] = u) : u = e[4];
  let d;
  e[5] !== i ? (d = T2("span", {
    className: l.className,
    style: u,
    children: i
  }), e[5] = i, e[6] = d) : d = e[6];
  let h;
  e[7] !== o ? (h = o === !0 && T2($t, {
    "aria-hidden": !0,
    name: "arrow-right-up",
    size: 10
  }), e[7] = o, e[8] = h) : h = e[8];
  let p;
  return e[9] !== n || e[10] !== c || e[11] !== d || e[12] !== h ? (p = RPe("button", {
    "aria-label": n,
    onClick: c,
    title: n,
    type: "button",
    className: "cursor-ui-3nfvp2 cursor-ui-193iq5w cursor-ui-6s0dn4 cursor-ui-195vfkc cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-jbqb8w cursor-ui-1wd3ewq cursor-ui-1ypdohk cursor-ui-jb2p0i cursor-ui-1qlqyl8 cursor-ui-15bjb6t",
    children: [d, h]
  }), e[9] = n, e[10] = c, e[11] = d, e[12] = h, e[13] = p) : p = e[13], p;
}
function f4k(t) {
  const e = IVt(16),
    {
      model: n,
      onOpen: i
    } = t;
  let r;
  e[0] !== n.environmentHref || e[1] !== n.namedTitle || e[2] !== i ? (r = n.namedTitle !== void 0 ? n.environmentHref !== void 0 ? T2(bos, {
    ariaLabel: `View environment details for ${n.namedTitle}`,
    href: n.environmentHref,
    onOpen: i,
    children: n.namedTitle
  }) : T2("span", {
    className: "cursor-ui-1wd3ewq",
    children: n.namedTitle
  }) : n.environmentHref !== void 0 ? T2(bos, {
    ariaLabel: "View environment details",
    href: n.environmentHref,
    onOpen: i,
    children: "environment"
  }) : "environment", e[0] = n.environmentHref, e[1] = n.namedTitle, e[2] = i, e[3] = r) : r = e[3];
  const s = r,
    o = n.namedTitle !== void 0 ? "environment to " : "";
  let a;
  e[4] !== n.buildHref || e[5] !== i ? (a = n.buildHref !== void 0 && RPe(vos, {
    children: [" using ", T2(bos, {
      ariaLabel: "View build details",
      href: n.buildHref,
      onOpen: i,
      showExternalIcon: !0,
      children: "build"
    })]
  }), e[4] = n.buildHref, e[5] = i, e[6] = a) : a = e[6];
  let l;
  e[7] !== n.environmentBuildsHref || e[8] !== n.noBuildSummary || e[9] !== i ? (l = n.noBuildSummary !== void 0 && RPe(vos, {
    children: [", ", n.noBuildSummary.prefix, n.environmentBuildsHref !== void 0 ? T2(bos, {
      ariaLabel: "View environment builds",
      href: n.environmentBuildsHref,
      onOpen: i,
      showExternalIcon: !0,
      children: "builds"
    }) : "builds", n.noBuildSummary.suffix, n.noBuildSummary.usedDefaultImage ? ", using default image" : null]
  }), e[7] = n.environmentBuildsHref, e[8] = n.noBuildSummary, e[9] = i, e[10] = l) : l = e[10];
  let c;
  return e[11] !== s || e[12] !== o || e[13] !== a || e[14] !== l ? (c = T2("div", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-1cy8zhl cursor-ui-1jnr06f cursor-ui-19aaqeu cursor-ui-hwpfco cursor-ui-1vwwtox cursor-ui-o1l8bm",
    children: RPe("span", {
      className: "cursor-ui-euugli cursor-ui-1iyjqo2 cursor-ui-j0a0fe",
      children: ["Set ", o, s, a, l]
    })
  }), e[11] = s, e[12] = o, e[13] = a, e[14] = l, e[15] = c) : c = e[15], c;
}
function g4k(t) {
  return `${t} ${t === 1 ? "warning" : "warnings"}`;
}
function v4k(t) {
  const e = IVt(61),
    {
      copyText: n,
      environmentLine: i,
      internalTimings: r,
      isPreparingRequest: s,
      isVmReady: o,
      onOpenExternal: a,
      startupWarnings: l,
      view: c
    } = t,
    u = o === void 0 ? !1 : o,
    d = l === void 0 ? [] : l,
    h = !u && c.overallStatus === "setting-up",
    p = d.length > 0,
    f = c.overallStatus === "failed",
    {
      onBeforeTranscriptDisclosureChange: g
    } = VI(),
    [_, b] = _os(void 0),
    y = _ ?? (f || p);
  let S;
  e[0] !== f || e[1] !== p || e[2] !== g ? (S = () => {
    g?.(), b(pe => !(pe ?? (f || p)));
  }, e[0] = f, e[1] = p, e[2] = g, e[3] = S) : S = e[3];
  const k = S;
  let w;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (w = {}, e[4] = w) : w = e[4];
  const [T, I] = _os(w);
  let A;
  e[5] !== g ? (A = (pe, me) => {
    g?.(), I(fe => ({
      ...fe,
      [pe]: !(fe[pe] ?? me)
    }));
  }, e[5] = g, e[6] = A) : A = e[6];
  const P = A,
    M = d.map(b4k).join(" "),
    [N, O] = _os("");
  let U, j;
  e[7] !== M ? (U = () => {
    O(M);
  }, j = [M], e[7] = M, e[8] = U, e[9] = j) : (U = e[8], j = e[9]), h4k(U, j);
  let $;
  e[10] !== N ? ($ = T2("div", {
    "aria-live": "polite",
    role: "status",
    className: "cursor-ui-10l6tqk cursor-ui-1i1rx1s cursor-ui-jm9jq1 cursor-ui-b3r6kr cursor-ui-1hyvwdk cursor-ui-uxw1ft",
    children: N
  }), e[10] = N, e[11] = $) : $ = e[11];
  const H = $,
    W = !s && c.overallStatus === "setting-up",
    z = c.totalWarningCount + d.length;
  let K;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    0: {
      className: "cursor-ui-19aaqeu"
    },
    1: {
      className: "cursor-ui-jvea20"
    }
  }, e[12] = K) : K = e[12];
  const G = K[!!f << 0],
    Y = s ? "Preparing request" : c.headerLabel;
  let Q;
  e[13] !== G || e[14] !== Y ? (Q = T2("span", {
    ...G,
    children: Y
  }), e[13] = G, e[14] = Y, e[15] = Q) : Q = e[15];
  let X;
  e[16] !== W || e[17] !== z ? (X = !W && z > 0 && T2("span", {
    className: "cursor-ui-18a2aav",
    children: g4k(z)
  }), e[16] = W, e[17] = z, e[18] = X) : X = e[18];
  let ee;
  e[19] !== W || e[20] !== c.totalDurationLabel ? (ee = !W && c.totalDurationLabel !== void 0 && T2("span", {
    className: "cursor-ui-4b2ntj",
    children: c.totalDurationLabel
  }), e[19] = W, e[20] = c.totalDurationLabel, e[21] = ee) : ee = e[21];
  let te;
  e[22] !== Q || e[23] !== X || e[24] !== ee ? (te = RPe("span", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-6s0dn4 cursor-ui-17d4w8g",
    children: [Q, X, ee]
  }), e[22] = Q, e[23] = X, e[24] = ee, e[25] = te) : te = e[25];
  const ie = te;
  if (!(c.hasContent || r !== void 0 || i !== void 0 || p)) {
    let pe;
    e[26] === Symbol.for("react.memo_cache_sentinel") ? (pe = {
      0: {
        className: "cursor-ui-19aaqeu"
      },
      2: {
        className: "cursor-ui-jvea20"
      },
      1: {
        className: "cursor-ui-19aaqeu cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
      },
      3: {
        className: "cursor-ui-jvea20 cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
      }
    }, e[26] = pe) : pe = e[26];
    const me = pe[!!f << 1 | !!(s || h) << 0];
    let fe;
    e[27] !== ie || e[28] !== me ? (fe = T2("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1jnr06f cursor-ui-hwpfco cursor-ui-1vwwtox",
      children: T2("span", {
        ...me,
        children: ie
      })
    }), e[27] = ie, e[28] = me, e[29] = fe) : fe = e[29];
    let be;
    return e[30] !== H || e[31] !== fe ? (be = RPe(vos, {
      children: [H, fe]
    }), e[30] = H, e[31] = fe, e[32] = be) : be = e[32], be;
  }
  const se = s || h;
  let oe;
  e[33] !== d ? (oe = d.map(_4k), e[33] = d, e[34] = oe) : oe = e[34];
  let le;
  e[35] !== i || e[36] !== a ? (le = i !== void 0 && a !== void 0 && T2(f4k, {
    model: i,
    onOpen: a
  }), e[35] = i, e[36] = a, e[37] = le) : le = e[37];
  let ce;
  if (e[38] !== T || e[39] !== n || e[40] !== P || e[41] !== c.buckets) {
    let pe;
    e[43] !== T || e[44] !== n || e[45] !== P ? (pe = me => {
      const fe = T[me.spanId] ?? me.initiallyOpen;
      return T2(p4k, {
        bucket: me,
        copyText: n,
        onToggle: () => P(me.spanId, me.initiallyOpen),
        open: fe
      }, me.spanId);
    }, e[43] = T, e[44] = n, e[45] = P, e[46] = pe) : pe = e[46], ce = c.buckets.map(pe), e[38] = T, e[39] = n, e[40] = P, e[41] = c.buckets, e[42] = ce;
  } else ce = e[42];
  let ae;
  e[47] !== r || e[48] !== oe || e[49] !== le || e[50] !== ce ? (ae = RPe("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol",
    children: [oe, le, r, ce]
  }), e[47] = r, e[48] = oe, e[49] = le, e[50] = ce, e[51] = ae) : ae = e[51];
  let de;
  e[52] !== y || e[53] !== ie || e[54] !== se || e[55] !== ae || e[56] !== k ? (de = T2(PIi, {
    contentTypography: !0,
    loading: se,
    onToggle: k,
    open: y,
    title: ie,
    children: ae
  }), e[52] = y, e[53] = ie, e[54] = se, e[55] = ae, e[56] = k, e[57] = de) : de = e[57];
  let ue;
  return e[58] !== H || e[59] !== de ? (ue = RPe(vos, {
    children: [H, de]
  }), e[58] = H, e[59] = de, e[60] = ue) : ue = e[60], ue;
}
function _4k(t) {
  return T2(Hsl, {
    message: t.message,
    tone: "warning"
  }, t.key);
}
function b4k(t) {
  return t.message;
}
function y4k(t) {
  const e = IVt(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = T2("div", {
    className: "cursor-ui-1pbdsak cursor-ui-1fgieo2",
    children: T2("div", {
      className: "cursor-ui-4b2ntj",
      children: n
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var S4k = L({
  "AgentHostEnvironmentStatusRow.js"() {
    "use strict";

    E(), Rt();
  }
});
import { jsx as yhf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as k4k } from "./react-runtime/react/esm-compiler-runtime-production.js";
function w4k(t) {
  const e = k4k(7),
    {
      copyToClipboard: n,
      message: i,
      stepGap: r,
      stopShellCommand: s,
      waitSeconds: o
    } = t;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = [], e[0] = a) : a = e[0];
  let l;
  return e[1] !== n || e[2] !== i || e[3] !== r || e[4] !== s || e[5] !== o ? (l = yhf("div", {
    "data-cloud-optimistic-planning-row": "",
    children: yhf(E_p, {
      copyToClipboard: n,
      loading: !0,
      showSimulatedThinking: !0,
      simulatedThinkingMessage: i,
      simulatedThinkingWaitSeconds: o,
      stepGap: r,
      steps: a,
      stopShellCommand: s
    })
  }), e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = l) : l = e[6], l;
}
var C4k = L({
    "AgentHostOptimisticPlanningRow.js"() {
      "use strict";

      E(), Rt();
    }
  }),
  Shf,
  T4k = L({
    "cloud-agent-stream-error-presentation.js"() {
      "use strict";

      E(), Shf = "Retrying automatically";
    }
  });
import { jsx as ele, jsxs as MIi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Wsl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as E4k } from "./react-runtime/react/esm-index-production.js";
function I4k(t) {
  const e = Wsl(10),
    {
      action: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    0: {
      className: "cursor-ui-78zum5 cursor-ui-ozqiw3 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1jnr06f cursor-ui-isnujt cursor-ui-11iknt3 cursor-ui-1ug7bdz cursor-ui-2b5lcy cursor-ui-1lzl9kk cursor-ui-1nhu2vm cursor-ui-1orjc0r cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-9f619 cursor-ui-1ypdohk cursor-ui-jb2p0i cursor-ui-fifm61 cursor-ui-1d3mw78 cursor-ui-uxw1ft cursor-ui-1v8p93f cursor-ui-he5wa1 cursor-ui-16stqrj cursor-ui-1g4hjc cursor-ui-18wphcr cursor-ui-ekwuk8 cursor-ui-1c87s1m"
    },
    1: {
      className: "cursor-ui-78zum5 cursor-ui-ozqiw3 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1jnr06f cursor-ui-isnujt cursor-ui-11iknt3 cursor-ui-1ug7bdz cursor-ui-2b5lcy cursor-ui-1lzl9kk cursor-ui-1nhu2vm cursor-ui-1orjc0r cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-9f619 cursor-ui-1ypdohk cursor-ui-jb2p0i cursor-ui-fifm61 cursor-ui-1d3mw78 cursor-ui-uxw1ft cursor-ui-1v8p93f cursor-ui-he5wa1 cursor-ui-16stqrj cursor-ui-1g4hjc cursor-ui-1u01kyz cursor-ui-jbqb8w cursor-ui-1iuyybk cursor-ui-1wd3ewq"
    }
  }, e[0] = i) : i = e[0];
  const r = i[(n.variant === "outline") << 0];
  let s;
  e[1] !== n.label ? (s = ele("span", {
    className: "cursor-ui-euugli cursor-ui-b3r6kr cursor-ui-lyipyv",
    children: n.label
  }), e[1] = n.label, e[2] = s) : s = e[2];
  let o;
  e[3] !== n.external ? (o = n.external === !0 && ele($t, {
    "aria-hidden": !0,
    name: "arrow-right-up",
    size: 12
  }), e[3] = n.external, e[4] = o) : o = e[4];
  let a;
  return e[5] !== n.onActivate || e[6] !== r || e[7] !== s || e[8] !== o ? (a = MIi("button", {
    onClick: n.onActivate,
    type: "button",
    ...r,
    children: [s, o]
  }), e[5] = n.onActivate, e[6] = r, e[7] = s, e[8] = o, e[9] = a) : a = e[9], a;
}
function x4k(t) {
  const e = Wsl(28),
    {
      error: n
    } = t,
    [i, r] = E4k(!1);
  let s;
  e[0] !== n || e[1] !== i ? (s = () => {
    n.onRetry === void 0 || n.isRetryDisabled === !0 || i || (r(!0), Promise.resolve(n.onRetry()).finally(() => {
      r(!1);
    }));
  }, e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== n.isExpired ? (a = n.isExpired === !0 && ele($t, {
    "aria-hidden": !0,
    name: "clock",
    size: "sm"
  }), e[3] = n.isExpired, e[4] = a) : a = e[4];
  let l;
  e[5] !== n.title ? (l = ele("span", {
    children: n.title
  }), e[5] = n.title, e[6] = l) : l = e[6];
  let c;
  e[7] !== a || e[8] !== l ? (c = MIi("div", {
    className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-17d4w8g cursor-ui-1wd3ewq cursor-ui-1vwwtox",
    children: [a, l]
  }), e[7] = a, e[8] = l, e[9] = c) : c = e[9];
  let u;
  e[10] !== n.errorMessage ? (u = n.errorMessage !== void 0 && ele("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-6s0dn4 cursor-ui-1iasaxs cursor-ui-4b2ntj cursor-ui-1wx7ac5 cursor-ui-1penmkt cursor-ui-1mzt3pk",
    children: ele("div", {
      children: n.errorMessage
    })
  }), e[10] = n.errorMessage, e[11] = u) : u = e[11];
  let d;
  e[12] !== n.isRetryDisabled || e[13] !== n.onRetry || e[14] !== n.recoveryMessage || e[15] !== o || e[16] !== i ? (d = (n.recoveryMessage !== void 0 || n.onRetry !== void 0) && MIi("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-6s0dn4 cursor-ui-167g77z cursor-ui-1iasaxs cursor-ui-2b8uid",
    children: [n.recoveryMessage !== void 0 && ele("div", {
      className: "cursor-ui-4b2ntj cursor-ui-1wx7ac5 cursor-ui-37zpob",
      children: n.recoveryMessage
    }), n.onRetry !== void 0 && ele(Fn, {
      disabled: n.isRetryDisabled === !0 || i,
      onClick: o,
      size: "sm",
      tone: "monochrome",
      variant: "primary",
      children: i ? "Retrying..." : "Retry"
    })]
  }), e[12] = n.isRetryDisabled, e[13] = n.onRetry, e[14] = n.recoveryMessage, e[15] = o, e[16] = i, e[17] = d) : d = e[17];
  let h;
  e[18] !== n.retryHint ? (h = n.retryHint !== void 0 && ele("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-6s0dn4 cursor-ui-1iasaxs cursor-ui-4b2ntj cursor-ui-1wx7ac5 cursor-ui-1penmkt cursor-ui-1mzt3pk",
    children: ele("div", {
      children: n.retryHint
    })
  }), e[18] = n.retryHint, e[19] = h) : h = e[19];
  let p;
  e[20] !== n.action ? (p = n.action !== void 0 && ele("div", {
    className: "cursor-ui-1gslohp",
    children: ele(I4k, {
      action: n.action
    })
  }), e[20] = n.action, e[21] = p) : p = e[21];
  let f;
  return e[22] !== c || e[23] !== u || e[24] !== d || e[25] !== h || e[26] !== p ? (f = MIi("div", {
    "data-component": "cloud-agent-terminal-error",
    role: "status",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-6s0dn4 cursor-ui-1jnr06f cursor-ui-h8yej3 cursor-ui-1y1aw1k cursor-ui-wib8y2 cursor-ui-2b8uid",
    children: [c, u, d, h, p]
  }), e[22] = c, e[23] = u, e[24] = d, e[25] = h, e[26] = p, e[27] = f) : f = e[27], f;
}
function khf(t) {
  const e = Wsl(2),
    {
      error: n
    } = t;
  let i;
  return e[0] !== n ? (i = ele("div", {
    "data-cloud-agent-stream-error-row": "",
    className: "cursor-ui-1pbdsak cursor-ui-1fgieo2",
    children: ele("div", {
      className: "composer-react-transcript-status-muted-outer",
      children: ele("div", {
        className: "composer-react-transcript-status-muted-inner",
        children: n.kind === "transient" ? MIi("div", {
          "data-component": "cloud-agent-transient-error",
          role: "status",
          className: "cursor-ui-4b2ntj cursor-ui-1vwwtox cursor-ui-1mzt3pk cursor-ui-1iorvi4 cursor-ui-jkvuk6",
          children: [n.errorMessage, " ", Shf, "..."]
        }) : ele(x4k, {
          error: n
        })
      })
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var A4k = L({
  "AgentHostStreamErrorRow.js"() {
    "use strict";

    E(), Rt(), T4k();
  }
});
function R4k(t) {
  const {
    app: e,
    pending: n,
    latest: i,
    failure: r
  } = t;
  if (e === void 0 && n === void 0 && i === void 0) return;
  const s = n?.kind === "create" ? void 0 : e,
    o = s?.url || (n?.kind === "update" ? n.targetUrl : "") || (n === void 0 && r === void 0 ? t.publishedUrl : ""),
    a = s ?? n ?? i,
    l = a?.slug ?? "",
    c = a?.visibility ?? "private",
    u = s?.teamName ?? n?.teamName ?? i?.teamName;
  return {
    title: P4k(l),
    slug: l,
    apex: a?.apex ?? "",
    url: o,
    visibility: c,
    visibilityChoices: M4k({
      behindAppsGate: a?.behindAppsGate ?? !1,
      teamName: u,
      visibility: c
    }),
    teamName: u,
    status: t.publishing ? "publishing" : n !== void 0 ? n.kind === "update" || o !== "" ? "changes" : "unpublished" : r !== void 0 ? "failed" : o !== "" ? t.dirty ? "changes" : "live" : "unpublished",
    pending: n,
    published: s !== void 0 || o !== "" || n?.kind === "update",
    autoPublish: s?.autoPublish ?? n?.autoPublish ?? !1,
    failureMessage: r?.message,
    previewImageArtifactPath: (n ?? i)?.previewImageArtifactPath
  };
}
function P4k(t) {
  return t.split("-").filter(e => e !== "").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function M4k({
  behindAppsGate: t,
  teamName: e,
  visibility: n
}) {
  return t ? e === void 0 && n !== "team" ? ["private", "public"] : ["private", "team", "public"] : ["public"];
}
function D4k(t, {
  browserOpen: e,
  canOpen: n,
  unseen: i
}) {
  if (t === void 0 || e) return {
    kind: "hidden"
  };
  if (t.status === "publishing") return {
    kind: "publishing"
  };
  if (t.status === "failed") return {
    kind: "failed"
  };
  if (n) return {
    kind: "open-app",
    changes: t.status === "changes",
    unseen: i
  };
  switch (t.status) {
    case "changes":
      return {
        kind: "republish"
      };
    case "unpublished":
    case "live":
      return {
        kind: "publish"
      };
  }
}
function N4k(t) {
  switch (t.status) {
    case "unpublished":
      return {
        tone: "neutral",
        label: "Unpublished"
      };
    case "publishing":
      return {
        tone: "neutral",
        label: "Publishing\u2026"
      };
    case "failed":
      return {
        tone: "failed",
        label: "Publish failed"
      };
    case "changes":
      return t.autoPublish ? {
        tone: "live",
        label: "Auto-publish on"
      } : {
        tone: "changes",
        label: "New changes"
      };
    case "live":
      return {
        tone: "live",
        label: t.autoPublish ? "Auto-publish on" : "No new changes"
      };
  }
}
function whf(t, {
  includeSettings: e = !1
} = {}) {
  return t.published ? [...(t.url === "" ? [] : ["visit", "copy-link"]), ...(e ? ["settings"] : []), "unpublish"] : [];
}
function L4k(t) {
  return t.status === "publishing" ? {
    kind: "busy"
  } : t.status === "failed" ? {
    kind: "ask-agent",
    reason: "failed"
  } : t.pending !== void 0 ? {
    kind: "confirm",
    label: t.published ? "Republish" : "Publish"
  } : t.published ? t.status === "changes" ? {
    kind: "redeploy"
  } : {
    kind: "visit"
  } : {
    kind: "ask-agent",
    reason: "publish-again"
  };
}
function Chf(t) {
  switch (t.kind) {
    case "confirm":
      return t.label;
    case "ask-agent":
      return "Publish";
    case "redeploy":
      return "Republish";
    case "visit":
      return "Visit App";
    case "busy":
      return "Publishing\u2026";
  }
}
function O4k(t, e = Gsl) {
  return (e || t.autoPublish) && (t.published || t.pending !== void 0);
}
function F4k(t) {
  return {
    title: "Unpublish app?",
    description: `The app goes offline at ${t.slug}.${t.apex}.`,
    confirmLabel: "Unpublish"
  };
}
function B4k({
  host: t,
  publishesNow: e
}) {
  return {
    title: "Turn on Auto-Publish?",
    description: `Agent changes will publish to ${t} automatically. Turn it off anytime in Publish Settings.`,
    emphasis: t,
    confirmLabel: e ? "Publish and Turn On" : "Turn On"
  };
}
function U4k(t) {
  return [...(t.kind === "update" ? [`Publishes ${t.changeSummary !== "" ? t.changeSummary : "a new version from this agent"} to the live app.`] : []), ...(t.declaresDatabase ? ["This app gets a Postgres database."] : [])];
}
function j4k(t, e) {
  switch (t) {
    case "private":
      return "Private to you";
    case "team":
      return e === void 0 ? "Your team" : `Anyone on ${e}`;
    case "public":
      return "Anyone with the link";
  }
}
function Thf(t) {
  return t.status === "publishing" || t.status === "failed" ? t.status : t.pending !== void 0 ? "review" : t.status === "live" || t.status === "changes" ? "live" : "publish-again";
}
function $4k(t) {
  return t.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/-{2,}/g, "-").slice(0, xhf);
}
function Ehf(t) {
  return t.replace(/^-+|-+$/g, "");
}
function H4k(t) {
  const e = Ehf(t);
  if (e.length === 0) return "Give the app a name.";
  if (!Ahf.test(e)) return "Use lowercase letters, digits and hyphens.";
}
var Gsl,
  qsl,
  yos,
  Ihf,
  xhf,
  Ahf,
  Sos = L({
    "app-publish-model.js"() {
      "use strict";

      E(), Gsl = !1, qsl = {
        visit: "Visit App",
        "copy-link": "Copy Link",
        settings: "Publish Settings",
        unpublish: "Unpublish"
      }, yos = {
        private: "lock",
        team: "people",
        public: "globe"
      }, Ihf = {
        private: "Private",
        team: "Team",
        public: "Public"
      }, xhf = 52, Ahf = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
    }
  });
import { jsx as zsl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as W4k } from "./react-runtime/react/esm-compiler-runtime-production.js";
function G4k(t) {
  const e = W4k(17),
    {
      choices: n,
      teamName: i,
      value: r,
      onValueChange: s,
      disabled: o,
      id: a
    } = t,
    l = o === void 0 ? !1 : o;
  let c;
  if (e[0] !== n || e[1] !== i) {
    let _;
    e[3] !== i ? (_ = b => ({
      value: b,
      label: j4k(b, i),
      leading: zsl($t, {
        "aria-hidden": !0,
        name: yos[b],
        size: "sm"
      })
    }), e[3] = i, e[4] = _) : _ = e[4], c = n.map(_), e[0] = n, e[1] = i, e[2] = c;
  } else c = e[2];
  const u = c,
    d = l || u.length < 2,
    h = yos[r];
  let p;
  e[5] !== h ? (p = zsl($t, {
    "aria-hidden": !0,
    name: h,
    size: "sm"
  }), e[5] = h, e[6] = p) : p = e[6];
  let f;
  e[7] !== s || e[8] !== r ? (f = _ => {
    _ !== null && _ !== r && s(_);
  }, e[7] = s, e[8] = r, e[9] = f) : f = e[9];
  let g;
  return e[10] !== a || e[11] !== u || e[12] !== d || e[13] !== p || e[14] !== f || e[15] !== r ? (g = zsl(F1, {
    "aria-label": "Who can access",
    disabled: d,
    id: a,
    leading: p,
    matchAnchorWidth: !0,
    onValueChange: f,
    options: u,
    size: "md",
    value: r
  }), e[10] = a, e[11] = u, e[12] = d, e[13] = p, e[14] = f, e[15] = r, e[16] = g) : g = e[16], g;
}
var q4k = L({
  "AppPublishAccessSelect.js"() {
    "use strict";

    E(), Rt(), Sos();
  }
});
import { jsx as AVt, jsxs as kos, Fragment as z4k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Rhf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function V4k(t) {
  const e = Rhf(15),
    {
      confirmation: n
    } = t,
    {
      description: i,
      emphasis: r
    } = n;
  let s, o, a;
  if (e[0] !== i || e[1] !== r) {
    a = Symbol.for("react.early_return_sentinel");
    e: {
      if (s = r === void 0 || r === "" ? -1 : i.indexOf(r), r === void 0 || s < 0) {
        a = i;
        break e;
      }
      o = i.slice(0, s);
    }
    e[0] = i, e[1] = r, e[2] = s, e[3] = o, e[4] = a;
  } else s = e[2], o = e[3], a = e[4];
  if (a !== Symbol.for("react.early_return_sentinel")) return a;
  let l;
  e[5] !== r ? (l = AVt(Jt, {
    color: "primary",
    size: "sm",
    weight: "medium",
    children: r
  }), e[5] = r, e[6] = l) : l = e[6];
  let c;
  e[7] !== s || e[8] !== i || e[9] !== r.length ? (c = i.slice(s + r.length), e[7] = s, e[8] = i, e[9] = r.length, e[10] = c) : c = e[10];
  let u;
  return e[11] !== o || e[12] !== l || e[13] !== c ? (u = kos(z4k, {
    children: [o, l, c]
  }), e[11] = o, e[12] = l, e[13] = c, e[14] = u) : u = e[14], u;
}