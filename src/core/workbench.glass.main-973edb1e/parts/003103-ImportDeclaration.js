import { memo as zcT, useRef as PIc, useSyncExternalStore as b3_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as U$i, Fragment as VcT, jsxs as KcT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YcT() {}
var MIc,
  DIc,
  NIc,
  y3_ = L({
    "pr-diff-list-view.react.js"() {
      "use strict";

      E(), Rt(), pu(), _3_(), _Xe(), MIc = "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j", DIc = "glass-h8yej3 glass-78zum5 glass-dt5ytf glass-exx8yu glass-1xpa7k glass-1egpv2n glass-1uhho1l glass-xhr3t glass-jbqb8w", NIc = zcT(function (e) {
        const n = qcT(47),
          {
            diffs: i,
            model: r,
            findCommandBridgeEnabled: s,
            findRequestId: o,
            onFindRequested: a,
            totalDiffCount: l,
            onScrollAreaRef: c,
            renderDiffCard: u
          } = e,
          d = o === void 0 ? 0 : o,
          h = yb("diff_tab_viewport_virtualization", l > 0);
        xIc(r, s && !h);
        let p, f;
        n[0] !== r ? (p = K => {
          const G = r.onDidChangeFind(K);
          return () => G.dispose();
        }, f = () => r.getFindSnapshot(), n[0] = r, n[1] = p, n[2] = f) : (p = n[1], f = n[2]), b3_(p, f);
        let g;
        n[3] !== r ? (g = K => {
          const G = r.onDidChange(K);
          return () => G.dispose();
        }, n[3] = r, n[4] = g) : g = n[4];
        let _;
        n[5] !== r.rows ? (_ = () => r.rows, n[5] = r.rows, n[6] = _) : _ = n[6];
        const b = b3_(g, _);
        let y;
        if (n[7] !== i) {
          y = new Map();
          for (const K of i) y.set(S3e(K), K);
          n[7] = i, n[8] = y;
        } else y = n[8];
        const S = y;
        let k;
        n[9] !== S || n[10] !== r || n[11] !== u ? (k = (K, G, Y) => {
          const Q = S.get(K.id);
          return Q ? u(Q, r, Y) : null;
        }, n[9] = S, n[10] = r, n[11] = u, n[12] = k) : k = n[12];
        const w = k,
          T = PIc(null);
        let I;
        n[13] === Symbol.for("react.memo_cache_sentinel") ? (I = new Map(), n[13] = I) : I = n[13];
        const A = PIc(I),
          P = PIc(void 0);
        let M;
        n[14] !== r || n[15] !== c ? (M = K => {
          P.current?.dispose(), P.current = void 0, T.current = K?.viewportElement ?? null, r.onViewportChanged(K?.viewportElement ?? void 0), c(K), K?.viewportElement && (P.current = r.bindScrollPort({
            scrollToIndex: (G, Y) => {
              const Q = r.rows[G];
              (Q ? A.current.get(Q.id) : void 0)?.scrollIntoView({
                block: Y?.align === "center" ? "center" : "nearest"
              });
            },
            preExtendForGrowth: YcT
          }));
        }, n[14] = r, n[15] = c, n[16] = M) : M = n[16];
        const N = M;
        let O;
        n[17] === Symbol.for("react.memo_cache_sentinel") ? (O = (K, G) => {
          G ? A.current.set(K, G) : A.current.delete(K);
        }, n[17] = O) : O = n[17];
        const U = O;
        if (h) {
          let K;
          return n[18] !== s || n[19] !== d || n[20] !== r || n[21] !== a || n[22] !== c || n[23] !== w ? (K = U$i(RIc, {
            className: MIc,
            findCommandBridgeEnabled: s,
            findFocusRequestId: d,
            itemsClassName: DIc,
            model: r,
            onFindRequested: a,
            onScrollAreaRef: c,
            renderRow: w,
            rowClassName: "pr-tab-file-list__row"
          }), n[18] = s, n[19] = d, n[20] = r, n[21] = a, n[22] = c, n[23] = w, n[24] = K) : K = n[24], K;
        }
        let j;
        n[25] !== s || n[26] !== d || n[27] !== r || n[28] !== a ? (j = U$i(AIc, {
          commandBridgeEnabled: s,
          focusRequestId: d,
          highlightContainerRef: T,
          model: r,
          onFindRequested: a
        }), n[25] = s, n[26] = d, n[27] = r, n[28] = a, n[29] = j) : j = n[29];
        let $;
        if (n[30] !== S || n[31] !== r || n[32] !== u || n[33] !== b) {
          let K;
          n[35] !== S || n[36] !== r || n[37] !== u ? (K = G => {
            const Y = S.get(G.id);
            if (!Y) return null;
            const Q = G.id;
            return U$i("div", {
              className: "pr-tab-file-list__row",
              ref: X => U(Q, X),
              children: u(Y, r, r.getSearchStateForRow(Q))
            }, Q);
          }, n[35] = S, n[36] = r, n[37] = u, n[38] = K) : K = n[38], $ = b.map(K), n[30] = S, n[31] = r, n[32] = u, n[33] = b, n[34] = $;
        } else $ = n[34];
        let H;
        n[39] !== $ ? (H = U$i("div", {
          className: DIc,
          children: $
        }), n[39] = $, n[40] = H) : H = n[40];
        let W;
        n[41] !== N || n[42] !== H ? (W = U$i(Uf, {
          className: MIc,
          ref: N,
          children: H
        }), n[41] = N, n[42] = H, n[43] = W) : W = n[43];
        let z;
        return n[44] !== j || n[45] !== W ? (z = KcT(VcT, {
          children: [j, W]
        }), n[44] = j, n[45] = W, n[46] = z) : z = n[46], z;
      });
    }
  });
import { c as XcT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function LIc(t) {
  const e = XcT(8),
    n = $y(t, Ql),
    i = Qe(fb),
    r = Qe(Pr),
    s = Qe($1),
    o = $y(t, Zr),
    a = $y(t, Lc),
    l = $y(t, eb);
  let c;
  e: {
    if (n === void 0 || o === void 0 || a === void 0 || l === void 0) {
      c = void 0;
      break e;
    }
    let u;
    e[0] !== i || e[1] !== n || e[2] !== o || e[3] !== s || e[4] !== r || e[5] !== a || e[6] !== l ? (u = {
      aiService: n,
      adminSettingsService: i,
      experimentService: r,
      cloudEnvironmentTemplateService: s,
      analyticsService: o,
      logService: a,
      openerService: l
    }, e[0] = i, e[1] = n, e[2] = o, e[3] = s, e[4] = r, e[5] = a, e[6] = l, e[7] = u) : u = e[7], c = u;
  }
  return c;
}
var OIc = L({
  "use-open-preferred-pull-request-externally-services.react.js"() {
    "use strict";

    E(), xS(), Ss(), jc(), Jy(), bs(), Cu(), Bb(), Yn();
  }
});
function A8s(t, {
  prUrl: e,
  analyticsSource: n
}) {
  f6i({
    prUrl: e,
    aiService: t.aiService,
    adminSettingsService: t.adminSettingsService,
    experimentService: t.experimentService,
    cloudEnvironmentTemplateService: t.cloudEnvironmentTemplateService,
    analyticsService: t.analyticsService,
    analyticsSource: n,
    preferStaleUserDestination: !0,
    openPullRequestUrl: async i => {
      await t.openerService.open(i, {
        openExternal: !0
      });
    }
  }).catch(i => {
    t.logService.error("[openPreferredPullRequestExternally] Failed to open PR in external browser:", i);
  });
}
function QcT(t, e) {
  A8s({
    aiService: t.get(Ql),
    adminSettingsService: t.get(fb),
    experimentService: t.get(Pr),
    cloudEnvironmentTemplateService: t.get($1),
    analyticsService: t.get(Zr),
    logService: t.get(Lc),
    openerService: t.get(eb)
  }, e);
}
var R8s = L({
  "open-preferred-pull-request-externally.js"() {
    "use strict";

    E(), xS(), Ime(), Ss(), jc(), Jy(), bs(), Cu(), Bb();
  }
});
function ZcT({
  prUrl: t,
  tabKind: e,
  errorKind: n
}) {
  const i = lI(t)?.provider === "origin",
    r = i ? {
      ...FIc[e],
      ...S3_[e]
    } : FIc[e];
  switch (n) {
    case "rate_limited":
      return {
        message: r.rateLimited,
        showGithubConnect: !1
      };
    case "timeout":
      return {
        message: r.timeout,
        showGithubConnect: !1
      };
    case "unauthenticated":
      return {
        message: r.unauthenticated,
        showGithubConnect: !i
      };
    case "generic":
      return {
        message: r.generic,
        showGithubConnect: !1
      };
    default:
      return n;
  }
}
var FIc,
  S3_,
  JcT = L({
    "pr-tab-load-error-presentation.js"() {
      "use strict";

      E(), zo(), FIc = {
        diffs: {
          generic: "We couldn't load this PR's diff. Try again, or view the PR on the web.",
          rateLimited: "GitHub is rate-limiting diff requests right now. Try again in a moment, or view the PR on the web.",
          timeout: "Loading this PR's diff is taking longer than expected. Try again, or view the PR on the web.",
          unauthenticated: "Connect GitHub to view this PR's diff, or view the PR on the web."
        },
        checks: {
          generic: "We couldn't load this PR's checks. Try again, or view the PR on the web.",
          rateLimited: "GitHub is rate-limiting checks right now. Try again in a moment, or view the PR on the web.",
          timeout: "Loading this PR's checks is taking longer than expected. Try again, or view the PR on the web.",
          unauthenticated: "Connect GitHub to view this PR's checks, or view the PR on the web."
        },
        commits: {
          generic: "We couldn't load this PR's commits. Try again, or view the PR on the web.",
          rateLimited: "GitHub is rate-limiting commit requests right now. Try again in a moment, or view the PR on the web.",
          timeout: "Loading this PR's commits is taking longer than expected. Try again, or view the PR on the web.",
          unauthenticated: "Connect GitHub to view this PR's commits, or view the PR on the web."
        },
        reviews: {
          generic: "We couldn't load this PR's review activity. Try again, or view the PR on the web.",
          rateLimited: "GitHub is rate-limiting review activity right now. Try again in a moment, or view the PR on the web.",
          timeout: "Loading this PR's review activity is taking longer than expected. Try again, or view the PR on the web.",
          unauthenticated: "Connect GitHub to view this PR's review activity, or view the PR on the web."
        }
      }, S3_ = {
        diffs: {
          rateLimited: "Diff requests are rate-limited right now. Try again in a moment, or view the PR on the web.",
          unauthenticated: "You don't have access to this PR's diff. Try again, or view the PR on the web."
        },
        checks: {
          rateLimited: "Check requests are rate-limited right now. Try again in a moment, or view the PR on the web.",
          unauthenticated: "You don't have access to this PR's checks. Try again, or view the PR on the web."
        },
        commits: {
          rateLimited: "Commit requests are rate-limited right now. Try again in a moment, or view the PR on the web.",
          unauthenticated: "You don't have access to this PR's commits. Try again, or view the PR on the web."
        },
        reviews: {
          rateLimited: "Review activity requests are rate-limited right now. Try again in a moment, or view the PR on the web.",
          unauthenticated: "You don't have access to this PR's review activity. Try again, or view the PR on the web."
        }
      };
    }
  });
import { c as euT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as k3_, useEffect as w3_, useMemo as tuT, useRef as C3_, useState as nuT } from "./react-runtime/react/esm-index-production.js";
import { jsx as GMt, Fragment as iuT, jsxs as T3_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function j$i(t) {
  if (!t) return "generic";
  const e = wkv(t);
  if (e) return e;
  const n = `${t.name} ${t.message}`.toLowerCase();
  return n.includes("rate limit") || n.includes("rate-limit") || n.includes("rate_limited") || n.includes("too many requests") || n.includes("resource exhausted") || n.includes("resource_exhausted") || n.includes("quota-path limiter") || n.includes("http 429") ? "rate_limited" : n.includes("timeout") || n.includes("timed out") || n.includes("etimedout") ? "timeout" : n.includes("unauthenticated") || n.includes("unauthorized") || n.includes("permission denied") || n.includes("permission_denied") || n.includes("http 401") || n.includes("http 403") ? "unauthenticated" : "generic";
}
function ruT(t) {
  if (t.mergeStatusDegradedByRateLimit === !0) return !0;
  const e = t.filesLoadState;
  return (e?.status === "error" || e?.status === "retrying") && e.error.kind === "rate_limited" ? !0 : (t.errors ?? []).some(n => n !== void 0 && j$i(n) === "rate_limited");
}
function suT(t) {
  const e = Qe(Zr),
    n = Qe(Lc),
    i = Qe($1),
    r = tuT(() => awk(t.prUrl), [t.prUrl]),
    s = jo(t.onRetry),
    o = k3_(() => i.data.value.githubConnected !== !0 ? !1 : (s.current?.(), !0), [i]),
    a = uyc({
      selectedTargetRepoUrl: r ?? t.prUrl,
      onRefresh: o
    }),
    l = PUi({
      githubRepo: r,
      source: "diff",
      onStarted: a
    }),
    c = k3_(() => {
      l.busy || (e.trackEvent("glass.pr_tab.load_error_connect_github_clicked", {
        errorKind: t.errorKind,
        surface: "full_panel",
        tabKind: t.tabKind
      }), l.connect().catch(u => {
        n.error("[PrTabLoadErrorPanel] Failed to start GitHub connect flow:", u);
      }));
    }, [e, l, n, t.errorKind, t.tabKind]);
  return GMt(Fn, {
    disabled: l.busy,
    onClick: c,
    variant: "primary",
    children: l.busy ? "Connecting\u2026" : "Connect GitHub"
  });
}
function P8s(t) {
  const e = euT(36),
    n = Qe(Zr),
    {
      workspace: i
    } = _f(),
    r = LIc(i),
    s = C3_(void 0),
    [o, a] = nuT(!1),
    l = C3_(void 0);
  let c, u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = () => () => {
    l.current !== void 0 && (clearTimeout(l.current), l.current = void 0);
  }, u = [], e[0] = c, e[1] = u) : (c = e[0], u = e[1]), w3_(c, u);
  let d, h;
  e[2] !== n || e[3] !== t.errorKind || e[4] !== t.tabKind ? (d = () => {
    const P = `${t.tabKind}:${t.errorKind}`;
    s.current !== P && (s.current = P, n.trackEvent("glass.pr_tab.load_error_shown", {
      errorKind: t.errorKind,
      surface: "full_panel",
      tabKind: t.tabKind
    }));
  }, h = [n, t.errorKind, t.tabKind], e[2] = n, e[3] = t.errorKind, e[4] = t.tabKind, e[5] = d, e[6] = h) : (d = e[5], h = e[6]), w3_(d, h);
  let p;
  e[7] !== n || e[8] !== r || e[9] !== t.errorKind || e[10] !== t.prUrl || e[11] !== t.tabKind ? (p = () => {
    n.trackEvent("glass.pr_tab.load_error_view_on_web_clicked", {
      errorKind: t.errorKind,
      surface: "full_panel",
      tabKind: t.tabKind
    }), r !== void 0 && A8s(r, {
      prUrl: t.prUrl,
      analyticsSource: "glass_pr_tab_load_error"
    });
  }, e[7] = n, e[8] = r, e[9] = t.errorKind, e[10] = t.prUrl, e[11] = t.tabKind, e[12] = p) : p = e[12];
  const f = p,
    g = t.isRetrying === !0;
  let _;
  e[13] !== t.errorKind || e[14] !== t.prUrl || e[15] !== t.tabKind ? (_ = ZcT({
    errorKind: t.errorKind,
    prUrl: t.prUrl,
    tabKind: t.tabKind
  }), e[13] = t.errorKind, e[14] = t.prUrl, e[15] = t.tabKind, e[16] = _) : _ = e[16];
  const b = _,
    y = t.message ?? b.message;
  let S;
  e[17] !== y ? (S = GMt(yp.Header, {
    children: GMt(yp.Description, {
      children: y
    })
  }), e[17] = y, e[18] = S) : S = e[18];
  let k;
  e[19] !== n || e[20] !== o || e[21] !== g || e[22] !== b.showGithubConnect || e[23] !== t ? (k = b.showGithubConnect ? GMt(suT, {
    errorKind: t.errorKind,
    onRetry: t.onRetry,
    prUrl: t.prUrl,
    tabKind: t.tabKind
  }) : t.onRetry ? GMt(Fn, {
    disabled: g || o,
    onClick: () => {
      o || g || (n.trackEvent("glass.pr_tab.load_error_retry_clicked", {
        errorKind: t.errorKind,
        surface: "full_panel",
        tabKind: t.tabKind
      }), a(!0), l.current = setTimeout(() => {
        l.current = void 0, a(!1), t.onRetry?.();
      }, E3_));
    },
    variant: "primary",
    children: g || o ? "Retrying\u2026" : "Retry"
  }) : null, e[19] = n, e[20] = o, e[21] = g, e[22] = b.showGithubConnect, e[23] = t, e[24] = k) : k = e[24];
  let w;
  e[25] !== f ? (w = GMt(Fn, {
    onClick: f,
    variant: "secondary",
    children: "View on Web"
  }), e[25] = f, e[26] = w) : w = e[26];
  let T;
  e[27] !== k || e[28] !== w ? (T = GMt(yp.Content, {
    children: T3_(iuT, {
      children: [k, w]
    })
  }), e[27] = k, e[28] = w, e[29] = T) : T = e[29];
  let I;
  e[30] !== S || e[31] !== T ? (I = T3_(yp.Root, {
    children: [S, T]
  }), e[30] = S, e[31] = T, e[32] = I) : I = e[32];
  let A;
  return e[33] !== t.primaryModifierHoverClassTargetProps || e[34] !== I ? (A = GMt("div", {
    ...t.primaryModifierHoverClassTargetProps,
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-5yr21d glass-6ikm8r glass-10wlt62",
    children: I
  }), e[33] = t.primaryModifierHoverClassTargetProps, e[34] = I, e[35] = A) : A = e[35], A;
}
var E3_,
  BIc = L({
    "pr-tab-load-error-panel.react.js"() {
      "use strict";

      E(), Rt(), xS(), nS(), JQl(), Ss(), dyc(), MUi(), OIc(), Yn(), Cu(), R8s(), Xg(), JcT(), E3_ = 5e3;
    }
  });
import { c as ouT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as auT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function luT(t) {
  const e = ouT(6),
    n = t.loadState.status === "retrying";
  let i;
  return e[0] !== t.loadState.error.kind || e[1] !== t.onRetry || e[2] !== t.prUrl || e[3] !== t.primaryModifierHoverClassTargetProps || e[4] !== n ? (i = auT(P8s, {
    errorKind: t.loadState.error.kind,
    isRetrying: n,
    onRetry: t.onRetry,
    primaryModifierHoverClassTargetProps: t.primaryModifierHoverClassTargetProps,
    prUrl: t.prUrl,
    tabKind: "diffs"
  }), e[0] = t.loadState.error.kind, e[1] = t.onRetry, e[2] = t.prUrl, e[3] = t.primaryModifierHoverClassTargetProps, e[4] = n, e[5] = i) : i = e[5], i;
}
var cuT = L({
  "pr-direct-files-load-error-panel.react.js"() {
    "use strict";

    E(), BIc();
  }
});
function UIc(t) {
  const e = t?.trim().replace(/^@/, "").toLowerCase();
  return e && e.length > 0 ? e : void 0;
}
function uuT(t) {
  const e = new Set();
  for (const n of t.values()) for (const i of n) {
    const r = UIc(i);
    r && e.add(r);
  }
  return e;
}
function I3_(t, e) {
  return !t || !e || e.size === 0 ? !1 : e.has(t.trim().toLowerCase());
}
var jIc = L({
  "pr-codeowner-handles.js"() {
    "use strict";

    E();
  }
});
function duT(t) {
  if (!(typeof t != "object" || t === null || Array.isArray(t))) return {
    showNotOwnedFiles: M8s(t, "showNotOwnedFiles"),
    showDeletedFiles: M8s(t, "showDeletedFiles"),
    showViewedFiles: M8s(t, "showViewedFiles"),
    showTestFiles: M8s(t, "showTestFiles")
  };
}
function huT(t) {
  const e = t.trim();
  return e.length === 0 ? [] : e.split(/\s+/).map(n => n.toLowerCase());
}
function puT(t) {
  return D3_.test(t);
}
function muT(t, e = D8s) {
  return e.some(n => t[n] === !1);
}
function fuT({
  hiddenCount: t,
  visibleCount: e
}) {
  return t > 0 && e > 0;
}
function x3_(t) {
  return `${t} ${t === 1 ? "file" : "files"} hidden by filters`;
}
function A3_(t) {
  return t.status === "deleted" ? t.renamedFromPath || t.fullPath || t.path : t.fullPath || t.path;
}
function guT(t, e) {
  for (const n of b8s(t)) {
    const i = e.get(n);
    if (i !== void 0) return i;
  }
  return t.codeowners;
}
function vuT({
  owners: t,
  viewerLogins: e
}) {
  if (t === void 0 || t.length === 0 || e.length === 0) return !1;
  const n = new Set();
  for (const i of e) {
    const r = UIc(i);
    r !== void 0 && n.add(r);
  }
  if (n.size === 0) return !1;
  for (const i of t) {
    const r = UIc(i);
    if (r !== void 0 && n.has(r)) return !0;
  }
  return !1;
}
function _uT(t) {
  return {
    path: t.path,
    status: t.status,
    searchHaystack: M3_([t.path, t.renamedFromPath]),
    testPath: t.status === "deleted" && t.renamedFromPath || t.path
  };
}
function R3_({
  file: t,
  filterTokens: e,
  flags: n,
  extras: i
}) {
  if (e.length > 0 && !e.every(s => t.searchHaystack.includes(s)) || n.showDeletedFiles === !1 && t.status === "deleted" || n.showViewedFiles === !1 && i?.viewedStatus === "viewed") return !1;
  const r = i?.viewerLogins;
  return !(n.showNotOwnedFiles === !1 && r !== void 0 && r.length > 0 && i?.codeownersReady === !0 && !vuT({
    owners: i.owners,
    viewerLogins: r
  }) || n.showTestFiles === !1 && puT(t.testPath));
}
function buT({
  files: t,
  filterTokens: e,
  flags: n
}) {
  const i = t.filter(r => R3_({
    file: r,
    filterTokens: e,
    flags: n
  }));
  return {
    visibleFiles: i,
    hiddenCount: t.length - i.length
  };
}
function P3_(t) {
  return t.hiddenCount > 0 ? t.visiblePaths : void 0;
}
function yuT({
  diff: t,
  filterTokens: e,
  flags: n,
  viewedStatus: i,
  viewerLogins: r,
  ownersByPath: s,
  codeownersReady: o
}) {
  return R3_({
    file: kuT(t),
    filterTokens: e,
    flags: n,
    extras: {
      viewedStatus: i,
      viewerLogins: r,
      owners: guT(t, s),
      codeownersReady: o
    }
  });
}
function SuT({
  diffs: t,
  filterTokens: e,
  flags: n,
  getViewStatus: i,
  viewerLogins: r,
  ownersByPath: s,
  codeownersReady: o
}) {
  const a = t.filter(l => yuT({
    diff: l,
    filterTokens: e,
    flags: n,
    viewedStatus: i?.(S3e(l)),
    viewerLogins: r,
    ownersByPath: s,
    codeownersReady: o
  }));
  return {
    visibleDiffs: a,
    hiddenCount: t.length - a.length
  };
}
function M8s(t, e) {
  if (!Object.hasOwn(t, e)) return $$i[e];
  const n = Object.getOwnPropertyDescriptor(t, e)?.value;
  return typeof n == "boolean" ? n : $$i[e];
}
function kuT(t) {
  return {
    path: A3_(t),
    status: t.status,
    searchHaystack: M3_([t.path, t.fullPath, t.renamedFromPath]),
    testPath: A3_(t)
  };
}
function M3_(t) {
  return t.filter(e => typeof e == "string" && e.length > 0).join(`
`).toLowerCase();
}
var $$i,
  D3_,
  D8s,
  N3_,
  kBn = L({
    "pr-file-tree-filters.js"() {
      "use strict";

      E(), y8s(), jIc(), _Xe(), $$i = {
        showNotOwnedFiles: !0,
        showDeletedFiles: !0,
        showViewedFiles: !0,
        showTestFiles: !0
      }, D3_ = /(?:^|\/)(?:__tests__|tests?|specs?)\/|[._](?:test|spec)\.[^/]*$|(?:^|\/)test_[^/]*\.py$/i, D8s = ["showNotOwnedFiles", "showDeletedFiles", "showViewedFiles", "showTestFiles"], N3_ = ["showDeletedFiles", "showTestFiles"];
    }
  });
import { c as L3_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as wuT } from "./react-runtime/react/esm-index-production.js";
import { jsx as BEe, jsxs as wBn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function O3_(t) {
  const e = L3_(44),
    {
      searchQuery: n,
      onSearchQueryChange: i,
      flags: r,
      onFlagChange: s,
      areDisplayFiltersActive: o,
      hiddenCount: a,
      visibleCount: l,
      onReset: c,
      visibleFlags: u
    } = t,
    d = u === void 0 ? D8s : u,
    h = wuT(null);
  let p;
  e[0] !== i ? (p = $ => {
    i($.currentTarget.value);
  }, e[0] = i, e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] !== i ? (g = () => {
    i(""), h.current?.focus();
  }, e[2] = i, e[3] = g) : g = e[3];
  const _ = g;
  let b;
  e[4] !== _ || e[5] !== n.length ? (b = $ => {
    $.key === "Escape" && n.length > 0 && _();
  }, e[4] = _, e[5] = n.length, e[6] = b) : b = e[6];
  const y = b;
  let S;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (S = BEe(Fu.Icon, {
    "aria-hidden": !0,
    name: "search"
  }), e[7] = S) : S = e[7];
  let k;
  e[8] !== f || e[9] !== y || e[10] !== n ? (k = BEe(Fu.Input, {
    ref: h,
    "aria-label": "Search files",
    autoComplete: "off",
    onChange: f,
    onKeyDown: y,
    placeholder: "Search files",
    spellCheck: !1,
    value: n
  }), e[8] = f, e[9] = y, e[10] = n, e[11] = k) : k = e[11];
  let w;
  e[12] !== _ || e[13] !== n.length ? (w = n.length > 0 ? BEe(Fu.IconButton, {
    "aria-label": "Clear search",
    icon: "close",
    onClick: _,
    title: "Clear search"
  }) : null, e[12] = _, e[13] = n.length, e[14] = w) : w = e[14];
  let T;
  e[15] !== k || e[16] !== w ? (T = BEe("div", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli",
    children: wBn(Fu.Root, {
      size: "md",
      children: [S, k, w]
    })
  }), e[15] = k, e[16] = w, e[17] = T) : T = e[17];
  const I = o ? "accent" : "tertiary";
  let A;
  e[18] !== I ? (A = BEe(mn.Trigger, {
    children: BEe(co, {
      "aria-haspopup": "menu",
      "aria-label": "Filter files",
      tone: I,
      icon: "list-filter",
      size: "md",
      iconSize: "base",
      title: "Filter files",
      variant: "ghost"
    })
  }), e[18] = I, e[19] = A) : A = e[19];
  let P;
  if (e[20] !== r || e[21] !== s || e[22] !== d) {
    let $;
    e[24] !== d ? ($ = W => d.includes(W.flag), e[24] = d, e[25] = $) : $ = e[25];
    let H;
    e[26] !== r || e[27] !== s ? (H = W => BEe(mn.CheckboxItem, {
      checked: r[W.flag],
      onChange: z => s(W.flag, z),
      children: W.label
    }, W.flag), e[26] = r, e[27] = s, e[28] = H) : H = e[28], P = F3_.filter($).map(H), e[20] = r, e[21] = s, e[22] = d, e[23] = P;
  } else P = e[23];
  let M;
  e[29] !== P ? (M = BEe(mn.Content, {
    "aria-label": "File filters",
    offset: 2,
    placement: "left-start",
    children: BEe(mn.Section, {
      title: "Show:",
      children: P
    })
  }), e[29] = P, e[30] = M) : M = e[30];
  let N;
  e[31] !== A || e[32] !== M ? (N = wBn(mn, {
    children: [A, M]
  }), e[31] = A, e[32] = M, e[33] = N) : N = e[33];
  let O;
  e[34] !== N || e[35] !== T ? (O = wBn("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli",
    children: [T, N]
  }), e[34] = N, e[35] = T, e[36] = O) : O = e[36];
  let U;
  e[37] !== a || e[38] !== c || e[39] !== l ? (U = fuT({
    hiddenCount: a,
    visibleCount: l
  }) ? wBn("div", {
    "data-component": "pr-file-tree-filters-banner",
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa",
    children: [BEe(Jt, {
      color: "tertiary",
      size: "xs",
      children: x3_(a)
    }), BEe(Fn, {
      tone: "secondary",
      onClick: c,
      size: "sm",
      variant: "text",
      children: "Reset"
    })]
  }) : null, e[37] = a, e[38] = c, e[39] = l, e[40] = U) : U = e[40];
  let j;
  return e[41] !== O || e[42] !== U ? (j = wBn("div", {
    "data-component": "pr-file-tree-filters-chrome",
    className: "glass-78zum5 glass-dt5ytf glass-1c4vz4f glass-2lah0s glass-11twubx glass-13ly8rp glass-1yxiud8 glass-cnij5n glass-yab65l",
    children: [O, U]
  }), e[41] = O, e[42] = U, e[43] = j) : j = e[43], j;
}
function N8s(t) {
  const e = L3_(9),
    {
      hiddenCount: n,
      onReset: i
    } = t;
  let r;
  e[0] !== n ? (r = x3_(n), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== r ? (s = BEe(Jt, {
    color: "tertiary",
    size: "sm",
    children: r
  }), e[2] = r, e[3] = s) : s = e[3];
  let o;
  e[4] !== i ? (o = i !== void 0 ? BEe(Fn, {
    onClick: i,
    size: "sm",
    variant: "ghost",
    children: "Reset"
  }) : null, e[4] = i, e[5] = o) : o = e[5];
  let a;
  return e[6] !== s || e[7] !== o ? (a = wBn("div", {
    "data-component": "pr-file-tree-filters-empty",
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-ehausa glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-2b8uid",
    children: [s, o]
  }), e[6] = s, e[7] = o, e[8] = a) : a = e[8], a;
}
var F3_,
  $Ic = L({
    "pr-file-tree-filters-chrome.react.js"() {
      "use strict";

      E(), Rt(), kBn(), F3_ = [{
        flag: "showNotOwnedFiles",
        label: "Files not owned by you"
      }, {
        flag: "showDeletedFiles",
        label: "Deleted files"
      }, {
        flag: "showViewedFiles",
        label: "Files marked as viewed"
      }, {
        flag: "showTestFiles",
        label: "Test files"
      }];
    }
  });
function CuT({
  folders: t,
  trackedGitRepos: e,
  repoPath: n,
  fallbackRepoPath: i,
  repoUrl: r,
  prBranchName: s
}) {
  const o = d => {
      const h = d?.trim();
      if (h) return t.find(p => p.uri.fsPath === h || p.uri.path === h)?.uri;
    },
    a = o(n);
  if (a) return a;
  const l = o(i),
    c = [];
  if (r) for (const d of e) {
    if (!sTt(d.repoUrl, r)) continue;
    const h = o(d.repoPath);
    h && c.push({
      uri: h,
      activeBranchName: d.activeBranchName?.trim() || void 0
    });
  }
  if (l && c.some(d => Xc(d.uri, l))) return l;
  const u = s?.trim();
  if (u) {
    const d = c.find(h => h.activeBranchName === u);
    if (d) return d.uri;
  }
  return c.length > 0 ? c[0].uri : l;
}
var TuT = L({
    "pr-repo-root.js"() {
      "use strict";

      E(), Rr(), nS();
    }
  }),
  HIc = L({
    "use-pull-request-metadata.react.js"() {
      "use strict";

      E(), m$g();
    }
  });
function EuT(t) {
  switch (t) {
    case "APPROVED":
      return "success";
    case "CHANGES_REQUESTED":
      return "failure";
    case "REVIEW_REQUIRED":
      return "pending";
    default:
      return null;
  }
}
function IuT(t) {
  return (t.reviewers?.length ?? 0) > 0 || (t.reviewCount ?? 0) > 0 || (t.requestedReviewers?.length ?? 0) > 0 || t.reviewDecision !== void 0;
}
function xuT(t) {
  return !t || IuT(t) ? !1 : t.reviewCount === 0 && t.reviewers !== void 0 && t.requestedReviewers !== void 0;
}
function B3_(t, e, n) {
  const i = ap(t?.trim() || e?.prUrl),
    r = n && ap(n.prUrl) === i ? n.fields : void 0,
    s = {
      reviewers: e?.reviewers ?? [],
      reviewCount: e?.reviewCount ?? 0,
      requestedReviewers: e?.requestedReviewers ?? [],
      reviewDecision: e?.reviewDecision
    };
  return !r || xuT(e) ? s : {
    reviewers: s.reviewers.length > 0 ? s.reviewers : r.reviewers,
    reviewCount: s.reviewCount > 0 ? s.reviewCount : r.reviewCount,
    requestedReviewers: s.requestedReviewers.length > 0 ? s.requestedReviewers : r.requestedReviewers,
    reviewDecision: s.reviewDecision ?? r.reviewDecision
  };
}
function AuT(t, e) {
  if (!e) return e;
  const n = ap(t?.prUrl) === ap(e.prUrl) && !!t,
    i = B3_(e.prUrl, e, n && t ? {
      prUrl: t.prUrl ?? e.prUrl ?? "",
      fields: {
        reviewers: t.reviewers ?? [],
        reviewCount: t.reviewCount ?? 0,
        requestedReviewers: t.requestedReviewers ?? [],
        reviewDecision: t.reviewDecision
      }
    } : void 0);
  return i.reviewers === e.reviewers && i.reviewCount === (e.reviewCount ?? 0) && i.requestedReviewers === e.requestedReviewers && i.reviewDecision === e.reviewDecision ? e : {
    ...e,
    reviewers: i.reviewers,
    reviewCount: i.reviewCount,
    requestedReviewers: i.requestedReviewers,
    reviewDecision: i.reviewDecision
  };
}
var WIc = L({
  "pr-reviews-tab-chrome.js"() {
    "use strict";

    E(), nS();
  }
});
import { c as RuT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useMemo as PuT, useRef as MuT } from "./react-runtime/react/esm-index-production.js";
function GIc(t, e) {
  const n = RuT(6),
    {
      resolvedAgentReference: i
    } = _f(),
    r = zu(i.pullRequestStates);
  let s;
  if (n[0] !== t || n[1] !== r || n[2] !== e) {
    let l;
    n[4] !== t ? (l = u => u.branchName === t, n[4] = t, n[5] = l) : l = n[5];
    const c = r.filter(l);
    s = e?.trim() ? c.find(u => sTt(u.repoUrl, e)) : c[0], n[0] = t, n[1] = r, n[2] = e, n[3] = s;
  } else s = n[3];
  const a = s?.pullRequestState ?? i.pullRequestState;
  return zu(a);
}
function DuT(t) {
  return t?.status === "resolved" ? t.value : t?.fallback;
}
function NuT(t, e, n, i) {
  const r = oOi({
      prUrl: e,
      enabled: i
    }),
    s = kTs(r.state, e),
    o = MuT(void 0),
    a = PuT(() => {
      const c = e?.trim();
      if (!c) return;
      if (!n || !r.state && r.isLoading) return Mp.pending();
      const u = DuT(n);
      if (n.status === "pending" && u === void 0) return Mp.pending();
      const d = s ?? {
          prUrl: c,
          branchName: "",
          baseBranch: "",
          diffs: []
        },
        h = o.current,
        p = h?.prUrl === c ? h.filesResponse : void 0,
        f = p !== void 0 && Skl(p, u) ? p : u;
      if (h?.prUrl === c && h.lifecycle === s && h.filesResponse === f) return h.state;
      const g = Mp.resolved(AuT(h?.state?.type === "resolved" ? h.state.value : void 0, Xp0(d, f)));
      return o.current = {
        prUrl: c,
        lifecycle: s,
        filesResponse: f,
        state: g
      }, g;
    }, [n, r.state, r.isLoading, s, e]),
    l = e?.trim() && a === void 0 ? s : void 0;
  return {
    state: e ? a : t,
    loadingLifecycle: l
  };
}
var qIc = L({
  "use-pr-tab-pull-request-state.react.js"() {
    "use strict";

    E(), nS(), xlt(), Ug(), KV(), HIc(), kd(), Xg(), WIc();
  }
});
import { c as LuT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as OuT, useSyncExternalStore as FuT } from "./react-runtime/react/esm-index-production.js";
import { jsx as yXe } from "./react-runtime/react/esm-jsx-runtime-production.js";