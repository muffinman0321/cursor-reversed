function R2_(t) {
  const e = hsT(15),
    n = Qe(Ql),
    i = Qe(ts),
    r = t.teamId;
  let s;
  e[0] !== r ? (s = Hy.teamBackgroundAgentSettings(r), e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] !== n || e[3] !== i || e[4] !== r ? (o = async u => {
    const {
      signal: d
    } = u;
    if (r === void 0) return null;
    const h = await n.dashboardClient(),
      [p, f] = await Promise.all([h.getTeamBackgroundAgentSettings(new dJr({
        teamId: r
      }), {
        signal: d
      }), i.getTeams({
        signal: d
      })]),
      g = f.find(b => b.id === r),
      _ = p.settings;
    return _ === void 0 ? null : {
      egressProtectionMode: psT(_.egressProtectionMode ?? vpe.UNSPECIFIED),
      isTeamAdmin: g?.role === k2.OWNER || g?.role === k2.FREE_OWNER,
      lockEgressProtectionMode: _.lockEgressProtectionMode,
      restrictTeamEnvironmentWritesToAdmins: _.restrictTeamEnvironmentWritesToAdmins,
      restrictTeamSecretsToAdmins: _.restrictTeamSecretsToAdmins
    };
  }, e[2] = n, e[3] = i, e[4] = r, e[5] = o) : o = e[5];
  let a;
  e[6] !== i || e[7] !== t.enabled || e[8] !== r ? (a = t.enabled && r !== void 0 && i.isAuthenticated(), e[6] = i, e[7] = t.enabled, e[8] = r, e[9] = a) : a = e[9];
  let l;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (l = rS(2), e[10] = l) : l = e[10];
  let c;
  return e[11] !== s || e[12] !== o || e[13] !== a ? (c = {
    queryKey: s,
    queryFn: o,
    enabled: a,
    refetchOnWindowFocus: !1,
    retry: l,
    staleTime: 3e5
  }, e[11] = s, e[12] = o, e[13] = a, e[14] = c) : c = e[14], em(c);
}
var P2_ = L({
  "use-glass-environment-team-background-agent-settings.react.js"() {
    "use strict";

    E(), xh(), Mu(), jc(), pf(), Rs(), n5n(), Yn();
  }
});
import { c as M2_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function msT(t) {
  const e = __c(t.githubMirrorInfo);
  if (e === void 0) return null;
  const n = t.repository?.githubNodeId?.trim() || void 0;
  return {
    owner: e.owner,
    repo: e.repo,
    url: e.repoUrl,
    mirrorGithubNodeId: n
  };
}
function fsT(t) {
  const e = M2_(25),
    {
      teamName: n,
      repoName: i,
      enabled: r
    } = t,
    s = r === void 0 ? !0 : r,
    o = Qe(Ql),
    a = Qe(ts),
    {
      authId: l
    } = fN(),
    {
      teamId: c
    } = wDe(),
    u = _l("cloud_agent_origin_repos");
  let d;
  e[0] !== a || e[1] !== l || e[2] !== s || e[3] !== u || e[4] !== i || e[5] !== c || e[6] !== n ? (d = s && u && l !== "" && c !== void 0 && a.isAuthenticated() && n.trim().length > 0 && i.trim().length > 0, e[0] = a, e[1] = l, e[2] = s, e[3] = u, e[4] = i, e[5] = c, e[6] = n, e[7] = d) : d = e[7];
  const h = d,
    p = c ?? 0;
  let f;
  e[8] !== l || e[9] !== i || e[10] !== p || e[11] !== n ? (f = ["glass-origin-repo-github-mirror", l, p, n, i], e[8] = l, e[9] = i, e[10] = p, e[11] = n, e[12] = f) : f = e[12];
  const g = f;
  let _;
  e[13] !== o || e[14] !== i || e[15] !== n ? (_ = w => {
    const {
      signal: T
    } = w;
    return aV(async I => (await o.originClient()).getRepoWithMirrorInfo(new Jxt({
      identifier: new Ic({
        org: n,
        name: i
      })
    }), {
      signal: I
    }), {
      timeoutMs: N2_,
      signal: T
    });
  }, e[13] = o, e[14] = i, e[15] = n, e[16] = _) : _ = e[16];
  let b;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (b = rS(2), e[17] = b) : b = e[17];
  let y;
  e[18] !== h || e[19] !== g || e[20] !== _ ? (y = {
    queryKey: g,
    enabled: h,
    queryFn: _,
    select: msT,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: b
  }, e[18] = h, e[19] = g, e[20] = _, e[21] = y) : y = e[21];
  const S = em(y);
  let k;
  return e[22] !== h || e[23] !== S ? (k = {
    ...S,
    canQuery: h
  }, e[22] = h, e[23] = S, e[24] = k) : k = e[24], k;
}
function D2_(t, e) {
  if (e.length === 0) return t;
  const n = new Set(t.map(tf).filter(Boolean)),
    i = e.filter(r => {
      const s = tf(r);
      return s.length > 0 && !n.has(s);
    });
  return i.length === 0 ? t : [...t, ...i];
}
function Q7s(t) {
  const e = M2_(18);
  let n;
  e[0] !== t ? (n = bpe(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n,
    r = i?.owner ?? "",
    s = i?.name ?? "",
    o = i !== void 0;
  let a;
  e[2] !== r || e[3] !== s || e[4] !== o ? (a = {
    teamName: r,
    repoName: s,
    enabled: o
  }, e[2] = r, e[3] = s, e[4] = o, e[5] = a) : a = e[5];
  const l = fsT(a);
  l.data?.mirrorGithubNodeId, l.data?.url;
  let c;
  e: {
    if (i === void 0) {
      let g;
      e[6] !== t ? (g = qes({
        primaryRepoUrl: t
      }), e[6] = t, e[7] = g) : g = e[7];
      let _;
      e[8] !== g ? (_ = {
        candidateRepoUrls: g,
        isGithubMirrorPending: !1
      }, e[8] = g, e[9] = _) : _ = e[9], c = _;
      break e;
    }
    const u = l.data?.url,
      d = l.data?.mirrorGithubNodeId,
      h = l.canQuery && (!l.isFetched || l.isLoading);
    let p;
    e[10] !== u || e[11] !== t ? (p = qes({
      primaryRepoUrl: t,
      githubMirrorRepoUrl: u
    }), e[10] = u, e[11] = t, e[12] = p) : p = e[12];
    let f;
    e[13] !== u || e[14] !== h || e[15] !== d || e[16] !== p ? (f = {
      candidateRepoUrls: p,
      githubMirrorRepoUrl: u,
      mirrorGithubNodeId: d,
      isGithubMirrorPending: h
    }, e[13] = u, e[14] = h, e[15] = d, e[16] = p, e[17] = f) : f = e[17], c = f;
  }
  return c;
}
var N2_,
  Z7s = L({
    "use-resolved-github-mirror.react.js"() {
      "use strict";

      E(), zo(), xh(), j$(), qle(), Kg(), jc(), pf(), Rs(), pu(), HM(), zYe(), Yn(), CKe(), N2_ = 3e4;
    }
  });
function L2_(t) {
  try {
    const e = new URL(t);
    return `${e.host}${e.pathname}`.replace(/\/$/, "");
  } catch {
    return t.replace(/\/$/, "");
  }
}
function gsT(t) {
  const e = t.owner.trim(),
    n = t.name.trim(),
    i = e.length > 0 && n.length > 0 ? `github.com/${e}/${n}` : t.htmlUrl,
    r = L2_(t.htmlUrl || i);
  return {
    label: e.length > 0 && n.length > 0 ? `${e}/${n}` : J5v(r),
    url: r
  };
}
function O2_({
  primaryOptions: t,
  fallbackOptions: e,
  pinnedRepoUrls: n = []
}) {
  const i = new Set(n.map(tf)),
    r = new Map();
  for (const s of [...t, ...e]) {
    const o = L2_(s.url);
    if (o.trim().length === 0) continue;
    const a = tf(s.url);
    r.has(a) || r.set(a, {
      option: {
        label: s.label,
        url: o
      },
      pinned: i.has(a)
    });
  }
  return [...r.values()].sort((s, o) => s.pinned !== o.pinned ? s.pinned ? -1 : 1 : s.option.label.localeCompare(o.option.label)).map(s => s.option);
}
var vsT = L({
  "environment-setup-repo-options.js"() {
    "use strict";

    E(), S_(), e5n();
  }
});
import { c as _sT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as $Tc } from "./react-runtime/react/esm-index-production.js";
function J7s(t) {
  let e = aBn.get(t);
  return e === void 0 && (e = {
    interactionState: null,
    listeners: new Set(),
    savedOverride: null,
    saveReady: !1
  }, aBn.set(t, e)), e;
}
function HTc(t) {
  for (const e of [...t.listeners]) e();
}
function bsT(t) {
  return aBn.get(t)?.interactionState ?? null;
}
function ysT(t, e) {
  const n = J7s(t),
    i = e(n.interactionState);
  i !== n.interactionState && (n.interactionState = i, HTc(n));
}
function SsT(t) {
  return aBn.get(t)?.savedOverride ?? null;
}
function ksT(t, e) {
  const n = J7s(t);
  n.savedOverride = e, HTc(n);
}
function wsT(t) {
  return aBn.get(t)?.saveReady === !0;
}
function CsT(t) {
  const e = J7s(t);
  e.saveReady || (e.saveReady = !0, HTc(e));
}
function F2_(t) {
  const e = _sT(21);
  let n;
  e[0] !== t ? (n = k => {
    const w = J7s(t);
    return w.listeners.add(k), () => {
      w.listeners.delete(k);
    };
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => bsT(t), e[2] = t, e[3] = r) : r = e[3];
  const s = r,
    o = $Tc(i, s, s);
  let a;
  e[4] !== t ? (a = () => wsT(t), e[4] = t, e[5] = a) : a = e[5];
  const l = a,
    c = $Tc(i, l, l);
  let u;
  e[6] !== t ? (u = () => SsT(t), e[6] = t, e[7] = u) : u = e[7];
  const d = u,
    h = $Tc(i, d, d);
  let p;
  e[8] !== t ? (p = k => {
    ksT(t, k);
  }, e[8] = t, e[9] = p) : p = e[9];
  const f = p;
  let g;
  e[10] !== t ? (g = k => {
    ysT(t, k);
  }, e[10] = t, e[11] = g) : g = e[11];
  const _ = g;
  let b;
  e[12] !== t ? (b = () => {
    CsT(t);
  }, e[12] = t, e[13] = b) : b = e[13];
  const y = b;
  let S;
  return e[14] !== c || e[15] !== y || e[16] !== h || e[17] !== o || e[18] !== f || e[19] !== _ ? (S = {
    hasBeenSaveReady: c,
    markSaveReady: y,
    savedOverrideState: h,
    scriptInteractionState: o,
    setSavedOverrideState: f,
    setScriptInteractionState: _
  }, e[14] = c, e[15] = y, e[16] = h, e[17] = o, e[18] = f, e[19] = _, e[20] = S) : S = e[20], S;
}
var aBn,
  B2_ = L({
    "environment-setup-run-state.react.js"() {
      "use strict";

      E(), aBn = new Map();
    }
  });
function U2_(t) {
  const e = n8s.get(t);
  return n8s.delete(t), e;
}
function TsT(t) {
  n8s.set(t.agentId, t.target), Ut.dispatchEvent(new CustomEvent(t8s, {
    detail: t
  }));
}
function e8s(t) {
  Ut.dispatchEvent(new CustomEvent(WTc, {
    detail: t
  }));
}
var t8s,
  WTc,
  n8s,
  i8s = L({
    "environment-setup-tab-requests.js"() {
      "use strict";

      E(), Ns(), t8s = "glass-environment-setup-target-requested", WTc = "glass-environment-setup-blocking-action-completed", n8s = new Map();
    }
  });
function EsT(t) {
  switch (t?.outcome) {
    case RIn.APPLIED:
      return "applied";
    case RIn.NOT_APPLICABLE:
      return "not_applicable";
    case RIn.STORED_NOT_APPLIED:
      return "stored_not_applied";
    case RIn.FAILED:
      return "failed";
    default:
      return "unspecified";
  }
}
function IsT(t) {
  return t instanceof Error && t.message.trim().length > 0 ? t.message : j2_;
}
var GTc,
  j2_,
  xsT = L({
    "environment-setup-live-egress-reapply.js"() {
      "use strict";

      E(), Hu(), GTc = {
        saved: "Successfully saved network settings",
        stored_not_applied: "Network settings saved \u2014 they take effect when the VM restarts",
        reapply_failed: "Network settings saved, but the running VM wasn't updated. Retry to push the saved policy to the running VM."
      }, j2_ = "Failed to update network access settings";
    }
  });
import { useCallback as AsT, useEffect as RsT, useEffectEvent as PsT, useRef as $2_, useState as r8s } from "./react-runtime/react/esm-index-production.js";
function s8s(t) {
  return {
    allowlist: [...t.allowlist],
    mode: t.mode
  };
}
function H2_(t, e) {
  return t.mode === e.mode && Mff(t.allowlist, e.allowlist);
}
function MsT(t) {
  const {
      resolvedAgentReference: e,
      workspace: n
    } = t,
    i = ji(n, el),
    r = i5n(),
    s = OGw(),
    o = e.header.id,
    [a, l] = r8s({
      bcId: o,
      draft: null,
      persisted: null
    }),
    [c, u] = r8s(void 0),
    [d, h] = r8s(0),
    p = AsT(() => {
      h(H => H + 1);
    }, []),
    f = $2_(!1),
    g = $2_(null),
    [_, b] = r8s(void 0),
    y = {
      bcId: o,
      draft: null,
      persisted: null
    },
    S = H => H.bcId === o ? H : y,
    k = S(a),
    w = {
      allowlist: t.documentAllowlist,
      mode: t.documentMode
    },
    T = k.persisted ?? w,
    I = k.draft ?? T,
    A = k.draft !== null && !H2_(k.draft, T),
    P = H => {
      u(void 0);
      const W = H2_(H, T) ? null : s8s(H);
      l(z => ({
        ...S(z),
        bcId: o,
        draft: W
      }));
    },
    M = (H, W) => {
      if (g.current?.close(), g.current = null, b(void 0), H === "reapply_failed") {
        const z = i.notify({
          severity: ii.Warning,
          message: GTc.reapply_failed
        });
        g.current = z, b({
          edit: W,
          handle: z
        });
        return;
      }
      i.notify({
        severity: ii.Info,
        message: GTc[H],
        toastDurationMs: 5e3,
        closeNotificationOnToastDismiss: !0
      });
    },
    N = () => {
      const H = e.workspaceFactory.workspace.value;
      if (H === void 0) return;
      t9(H, dh).resetWorkspaceTerminalTabs(o);
    },
    O = async H => {
      const W = await t.resolveLiveSaveDraftEnvironment(),
        z = await s.mutateAsync({
          environmentJson: MWw({
            allowlist: H.allowlist,
            baseEnvironmentJson: W.environmentJson,
            mode: H.mode
          }),
          environmentPublicId: W.publicId,
          repoConfig: t.environmentRepoConfig,
          repoUrl: t.primaryRepoUrl,
          sourceBcId: o,
          target: b3s(W)
        });
      return EsT(z.liveEgressReapply);
    },
    U = async H => {
      if (f.current) return;
      const W = k.draft;
      u(void 0), l(z => ({
        ...S(z),
        bcId: o,
        draft: s8s(H)
      })), f.current = !0;
      try {
        let z;
        try {
          z = await O(H);
        } catch (G) {
          l(Y => ({
            ...S(Y),
            bcId: o,
            draft: W
          })), u(IsT(G));
          return;
        }
        l({
          bcId: o,
          draft: null,
          persisted: s8s(H)
        });
        const K = NWw({
          allowlist: H.allowlist,
          mode: H.mode,
          outcome: z,
          requestedEgressDomains: t.suggestedEgressDomains,
          trigger: H.trigger
        });
        K.resetTerminalSessions && N(), K.completeEgressBlockingAction && e8s({
          agentId: o,
          itemKey: "egress"
        }), M(K.notificationKind, H);
      } finally {
        f.current = !1;
      }
    },
    j = PsT(H => {
      U(H);
    });
  RsT(() => {
    _ !== void 0 && _.handle.updateActions({
      primary: [new rl("glass.environmentSetup.retryLiveEgressReapply", "Retry", "", !0, () => {
        j(_.edit);
      })]
    });
  }, [_]);
  const $ = H => {
    if (r && !t.isLockedByAdmin) {
      U(H);
      return;
    }
    P(H);
  };
  return {
    allowlist: I.allowlist,
    errorMessage: c,
    focusRequestVersion: d,
    isDirty: A,
    mode: I.mode,
    onCancelEdits: () => {
      u(void 0), l(H => ({
        ...S(H),
        bcId: o,
        draft: null
      }));
    },
    onClearMode: () => {
      $({
        allowlist: [],
        mode: void 0,
        trigger: "mode_clear"
      });
    },
    onMarkPersistedAfterPaneSave: () => {
      const H = r ? s8s(I) : null;
      l({
        bcId: o,
        draft: null,
        persisted: H
      });
    },
    onRequestFocus: p,
    onSaveAllowlist: H => {
      $({
        allowlist: [...H],
        mode: I.mode,
        trigger: "allowlist_save"
      });
    },
    onSelectMode: H => {
      $({
        allowlist: H === "allow_all" ? [] : [...I.allowlist],
        mode: H,
        trigger: "mode_change"
      });
    }
  };
}
var DsT = L({
  "use-environment-setup-egress-state.react.js"() {
    "use strict";

    E(), lp(), _2t(), gu(), r5n(), vdt(), Yn(), xc(), a3(), xsT(), i8s();
  }
});
import { c as NsT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as W2_, useMemo as Hce, useState as _3e, useSyncExternalStore as LsT } from "./react-runtime/react/esm-index-production.js";